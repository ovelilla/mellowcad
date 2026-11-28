import { Vec2 } from "../../geometry/Vec2"
import { Vec3, dot3 } from "../../geometry/Vec3"
import { axesToWorld, worldToAxes } from "../../geometry/ocs"
import {
  SweepPath,
  pathBanks,
  pathLength,
  pathStartTangent,
  profileMoved,
  sweepAlongPath,
  sweepPlacement,
} from "../../geometry/pathSweeps"
import { PlanarProfile } from "../../geometry/sweeps"
import type { Brep } from "../../geometry/solids"
import { Entity, EntityId } from "../../domain/entities"
import { WORLD_UCS } from "../../domain/ucs"
import {
  createSweptSolid,
  profileBase,
  sweepProfile,
  sweptFaces,
} from "../../domain/sweptSolids"
import { commonBase, pathFrom, sweepPathOf } from "../../domain/sweepPaths"
import {
  AddEntitiesCommand,
  ReplaceEntitiesCommand,
} from "../commands/entityCommands"
import { evaluateExpression } from "../input/expression"
import {
  isCoordinateExpression,
  parseCoordinate,
} from "../input/coordinateInput"
import type { PromptId } from "../../locales/types"
import type { MessageId } from "../EngineText"
import { ScenePrimitive } from "../../scene/types"
import {
  CommandOption,
  CommandOptionOutcome,
  HeldVariables,
  PointerInput,
  QuestionInput,
  RibbonMacro,
  Tool,
  ToolContext,
  ToolQuestion,
} from "./Tool"
import { withCurrentProperties } from "./currentProperties"
import { ONE_OBJECT_MODES, ObjectSelector } from "./objectSelection"
import { SweepSettings, sweepSettings } from "./sweepSettings"

/** A profile SWEEP took, its object, and its base ({@link profileBase}). */
interface Profile {
  readonly id: EntityId
  readonly profile: PlanarProfile
  readonly base: Vec3
}

type SweepState =
  | { readonly phase: "select" }
  | { readonly phase: "mode" }
  | { readonly phase: "path" }
  | { readonly phase: "align" }
  | { readonly phase: "base" }
  | { readonly phase: "scale" }
  | { readonly phase: "referenceStart" }
  | { readonly phase: "referenceEnd"; readonly start: number }
  | { readonly phase: "twist" }
  | { readonly phase: "expression"; readonly of: "scale" | "twist" }
  | {
      readonly phase: "erase"
      readonly made: readonly Entity[]
      readonly used: readonly EntityId[]
    }

/**
 * AutoCAD's SWEEP, as 2027's console asks it (sweep/s01–s70), in every
 * command language: EXTRUDE's first line, `Select objects to sweep or
 * [MOde]:` sifted as EXTRUDE's set is (s68), then `Select sweep path or
 * [Alignment/Base point/Scale/Twist]:`, a single object's pick (`*Invalid
 * selection*` and its modes, s02; a pick on nothing AUto's window, s69;
 * Enter ends it, nothing made). Alignment asks `Align sweep object
 * perpendicular to path before sweep [Yes/No]<Yes>:`, Base point `Specify
 * base point:`, Scale `Enter scale factor or [Reference/Expression]
 * <1.0000>:` (`Value must be positive and nonzero.`; Reference two lengths,
 * the factor the first over the second, s45–s47), Twist `Enter twist angle
 * or allow banking for a non-planar sweep path [Bank/EXpression]<0.0000>:`
 * (Bank turns banking on, the default then `<Bank>`, an angle off: s06);
 * each answer is this run's default, the next run starting afresh (s69).
 * The path refused: the profile itself (`Profile curve may not be selected
 * as path curve.`, s15), what is no curve (s49–s51, s67), each asked again.
 * Each profile becomes a solid of the current layer and properties, all
 * laid along the path as one (s66), a region's faces one each; one the
 * kernel cannot make says `Unable to sweep 1 selected objects.` (s02, s09)
 * and the command ends. DELOBJ erases the profiles (1) and the path too (2,
 * 3), keeps them (0) or asks (negative: s52–s54). One undo step. The rail
 * runs 3D Tools' macro ({@link SweepTool.ribbonMacro}).
 *
 * WHY no SUrface, a spline-fit polyline as the path, and Bank along a curve
 * in space: AutoCAD makes a surface of the first, and runs the others by
 * laws no probe has pinned yet (s113; s84, s86, s88). The options are asked
 * and kept as AutoCAD asks them; the sweep then says it was unable, as
 * AutoCAD says it of what it cannot sweep.
 */
export class SweepTool implements Tool {
  readonly id = "sweep"

  private state: SweepState = { phase: "select" }
  private profiles: readonly Profile[] = []
  /** This run's Alignment, Base point, Scale, Twist and Bank (s69: none carried to the next run). */
  private align = true
  private base: Vec3 | null = null
  private scale = 1
  /** Degrees. */
  private twist = 0
  private bank = false
  private lastScreen: Vec2 | null = null
  private readonly selector = new ObjectSelector({
    done: (ctx) => this.closeSet(ctx),
    question: () => "sweepSelectOr",
    noneFound: "sweepNothingSelected",
  })
  private readonly pathPick = new ObjectSelector({
    takes: () => "sweepPath",
    done: () => {},
    question: () => "sweepPathOr",
    modes: ONE_OBJECT_MODES,
    one: {
      // WHY the WCS's origin: what a mode finds has no pick, and AutoCAD
      // runs the path from its end nearer 0,0,0 then (s40–s44: Last; a
      // window's or a fence's **unverified**).
      take: (entity, ctx) => this.takePath(entity, null, ctx),
      newest: true,
      pick: (point, ctx) => {
        const hit = ctx.pick(point)
        if (hit) this.takePath(hit, point, ctx)
        else this.pathPick.startWindow(point, ctx)
      },
    },
  })

  constructor(private readonly settings: SweepSettings = sweepSettings()) {}

  /**
   * 3D Tools' Sweep (acad.cuix ID_Sweep2): `^C^C^R_sweep;`, no MOde
   * answered. Typed, SWEEP asks as typed.
   */
  ribbonMacro(): RibbonMacro {
    return { command: "SWEEP", answers: [] }
  }

  heldVariables(): Partial<HeldVariables> {
    return {
      DELOBJ: {
        read: () => this.settings.delobj,
        write: (value) => {
          this.settings.delobj = value
        },
      },
    }
  }

  onActivate(ctx: ToolContext): void {
    ctx.setCursor("crosshair")
    this.profiles = []
    this.align = true
    this.base = null
    this.scale = 1
    this.twist = 0
    this.bank = false
    this.state = { phase: "select" }
    ctx.report(
      ctx.text.message("sweepDensity", {
        isolines: ctx.document.getSettings().isolines,
      })
    )
    this.selector.start()
    if (this.selector.preselect(ctx)) this.closeSet(ctx)
  }

  onDeactivate(ctx: ToolContext): void {
    this.state = { phase: "select" }
    this.profiles = []
    this.selector.start()
    this.pathPick.start()
    ctx.dynamicInput.close()
  }

  question(): PromptId | ToolQuestion {
    switch (this.state.phase) {
      case "select":
        return this.selector.question()
      case "mode":
        return { id: "closedProfilesMode", enter: "closedProfilesSolid" }
      case "path":
        return this.pathPick.question()
      case "align":
        return "sweepAlign"
      case "base":
        return "sweepBasePoint"
      case "scale":
        return { id: "sweepScaleOr", enter: this.scale }
      case "referenceStart":
        return { id: "sweepReferenceStart", enter: 1 }
      case "referenceEnd":
        return { id: "sweepReferenceEnd", enter: 1 }
      case "twist":
        // WHY a length: the console writes the twist's default with the
        // linear units (`<45.0000>`, s69), as its table's `%.16q0` does.
        return this.bank
          ? "sweepTwistBankOr"
          : { id: "sweepTwistOr", enter: this.twist }
      case "expression":
        return "enterExpression"
      case "erase":
        return "eraseDefiningObjects"
    }
  }

  defaultOption(): string | null {
    const phase = this.state.phase
    if (phase === "align") return this.align ? "Yes" : "No"
    if (phase === "twist" && this.bank) return "Bank"
    if (phase === "erase") return this.settings.erase ? "Yes" : "No"
    return null
  }

  takes(): QuestionInput | null {
    switch (this.state.phase) {
      case "select":
        return this.selector.takes()
      case "path":
        return this.pathPick.takes()
      case "mode":
      case "align":
      case "erase":
        return "keyword"
      case "base":
        return { refusal: "invalidPoint" }
      case "scale":
        return { refusal: "requiresNumber", values: { keyword: "yes" } }
      case "referenceStart":
      case "referenceEnd":
        return "distance"
      case "twist":
        return {
          refusal: "requiresAngle",
          values: { points: "two", keyword: "yes" },
        }
      case "expression":
        return null
    }
  }

  /**
   * WHY SUrface is offered and left unhandled: its words are AutoCAD's
   * prompt's, and the option is refused as one not built is (EXTRUDE's).
   */
  commandOptions(): readonly CommandOption[] {
    switch (this.state.phase) {
      case "select":
        return this.selector.inMode()
          ? this.selector.commandOptions()
          : [{ id: "MOde" }, ...this.selector.commandOptions()]
      case "mode":
        return [{ id: "SOlid" }, { id: "SUrface" }]
      case "path":
        return this.pathPick.inMode()
          ? this.pathPick.commandOptions()
          : [
              { id: "Alignment" },
              { id: "Base" },
              { id: "Scale" },
              { id: "Twist" },
              ...this.pathPick.commandOptions(),
            ]
      case "align":
      case "erase":
        return [{ id: "Yes" }, { id: "No" }]
      case "scale":
        return [{ id: "Reference" }, { id: "Expression" }]
      case "twist":
        return [{ id: "Bank" }, { id: "EXpression" }]
      default:
        return []
    }
  }

  invokeOption(id: string, ctx: ToolContext): CommandOptionOutcome {
    const state = this.state
    switch (state.phase) {
      case "select":
        if (id === "MOde" && !this.selector.inMode()) {
          this.state = { phase: "mode" }
          this.openKeywords(ctx)
          return "continue"
        }
        return this.selector.invokeOption(id, ctx) ? "continue" : "unhandled"
      case "mode":
        if (id !== "SOlid") return "unhandled"
        this.state = { phase: "select" }
        ctx.dynamicInput.close()
        return "continue"
      case "path":
        if (!this.pathPick.inMode()) {
          switch (id) {
            case "Alignment":
              this.state = { phase: "align" }
              this.openKeywords(ctx)
              return "continue"
            case "Base":
              this.state = { phase: "base" }
              this.openPoint(ctx)
              return "continue"
            case "Scale":
              this.state = { phase: "scale" }
              this.openValue(ctx, "sweepScaleOr", "number", this.scale)
              return "continue"
            case "Twist":
              this.askTwist(ctx)
              return "continue"
          }
        }
        return this.pathPick.invokeOption(id, ctx) ? "continue" : "unhandled"
      case "align":
        if (id !== "Yes" && id !== "No") return "unhandled"
        this.align = id === "Yes"
        this.askPath(ctx)
        return "continue"
      case "scale":
        if (id === "Reference") {
          this.state = { phase: "referenceStart" }
          this.openValue(ctx, "sweepReferenceStart", "distance", 1)
          return "continue"
        }
        if (id === "Expression") {
          this.state = { phase: "expression", of: "scale" }
          this.openExpression(ctx)
          return "continue"
        }
        return "unhandled"
      case "twist":
        if (id === "Bank") {
          this.bank = true
          this.askPath(ctx)
          return "continue"
        }
        if (id === "EXpression") {
          this.state = { phase: "expression", of: "twist" }
          this.openExpression(ctx)
          return "continue"
        }
        return "unhandled"
      case "erase":
        if (id !== "Yes" && id !== "No") return "unhandled"
        this.settings.erase = id === "Yes"
        this.finish(state.made, id === "Yes" ? state.used : [], ctx)
        return "end"
      default:
        return "unhandled"
    }
  }

  onEnter(ctx: ToolContext): boolean {
    const state = this.state
    switch (state.phase) {
      case "select":
        return this.selector.onEnter(ctx)
      case "mode":
        this.state = { phase: "select" }
        ctx.dynamicInput.close()
        return true
      case "path":
        if (this.pathPick.inMode()) return this.pathPick.onEnter(ctx)
        // Enter ends SWEEP, nothing made (the brief's research, s69).
        return false
      case "align":
        this.askPath(ctx)
        return true
      case "twist":
        // `<Bank>` keeps it; a number's default is the value box's.
        if (this.bank) {
          this.askPath(ctx)
          return true
        }
        return false
      case "erase":
        this.finish(state.made, this.settings.erase ? state.used : [], ctx)
        ctx.endCommand()
        return true
      default:
        return false
    }
  }

  answerTyped(text: string, ctx: ToolContext): boolean {
    if (this.state.phase === "select") {
      return this.selector.answerTyped(text, ctx)
    }
    if (this.state.phase === "path") return this.pathPick.answerTyped(text, ctx)
    return false
  }

  cycleLasso(ctx: ToolContext): boolean {
    return this.state.phase === "select" && this.selector.cycleLasso(ctx)
  }

  wantsSnap(): boolean {
    switch (this.state.phase) {
      case "select":
        return this.selector.wantsSnap()
      case "path":
        return this.pathPick.wantsSnap()
      case "base":
        return true
      default:
        return false
    }
  }

  onPointerMove(input: PointerInput, ctx: ToolContext): void {
    this.lastScreen = input.screen
    if (this.state.phase === "select") {
      this.selector.onPointerMove(input, ctx)
      return
    }
    if (this.state.phase === "path") {
      this.pathPick.onPointerMove(input, ctx)
      return
    }
    ctx.dynamicInput.setPosition(input.screen)
    ctx.requestRender()
  }

  onPointerDown(input: PointerInput, ctx: ToolContext): void {
    if (this.state.phase === "select") {
      this.selector.onPointerDown(input, ctx)
      return
    }
    if (this.state.phase === "path") {
      this.pathPick.onPointerDown(input, ctx)
      return
    }
    if (input.button !== 0) return
    if (this.state.phase === "base") this.takeBase(input.point, ctx)
  }

  onPointerUp(input: PointerInput, ctx: ToolContext): void {
    if (this.state.phase === "select") this.selector.onPointerUp(input, ctx)
    else if (this.state.phase === "path") this.pathPick.onPointerUp(input, ctx)
  }

  /**
   * The set as it closes; at the path, the pick's rollover alone: AutoCAD
   * previews no solid as the cursor rests on a path, in plan or in a 3D view
   * (desktop sweep/d01).
   */
  buildOverlay(ctx: ToolContext): ScenePrimitive[] {
    const state = this.state
    if (state.phase === "select") return this.selector.buildOverlay(ctx)
    if (state.phase === "path") return this.pathPick.buildOverlay(ctx)
    return []
  }

  /**
   * The set closed: sifted as EXTRUDE's is, a self-intersecting curve said
   * first, then what is no profile, each once, then one count (s68); with
   * nothing left it is asked again.
   */
  private closeSet(ctx: ToolContext): void {
    const profiles: Profile[] = []
    let crossing = 0
    let refused = 0
    for (const id of ctx.selection.toArray()) {
      const entity = ctx.document.get(id)
      const profile = entity ? sweepProfile(entity) : null
      const base = entity ? profileBase(entity) : null
      if (profile === "crosses") crossing++
      else if (profile === null || profile === "open" || base === null) {
        refused++
      } else profiles.push({ id, profile, base })
    }
    if (crossing + refused > 0) {
      const lines = [
        ...(crossing > 0 ? [ctx.text.message("sweepSelfIntersecting")] : []),
        ...(refused > 0 ? [ctx.text.message("sweepRefusedType")] : []),
        ctx.text.message("sweepRemoved", { count: crossing + refused }),
      ]
      ctx.report(lines.join("\n"), "error")
    }
    ctx.selection.clear()
    if (profiles.length === 0) {
      this.selector.start()
      this.state = { phase: "select" }
      ctx.requestRender()
      return
    }
    this.profiles = profiles
    this.askPath(ctx)
  }

  private askPath(ctx: ToolContext): void {
    this.state = { phase: "path" }
    this.pathPick.start()
    ctx.dynamicInput.close()
    ctx.requestRender()
  }

  private askTwist(ctx: ToolContext): void {
    this.state = { phase: "twist" }
    if (this.bank) this.openKeywordsOrValue(ctx)
    else this.openValue(ctx, "sweepTwistOr", "angle", this.twist)
  }

  /**
   * The path picked: refused and asked again when it is a profile or no
   * curve (s15, s49–s51, s67); else swept, run from its end nearer `pick`.
   */
  private takePath(entity: Entity, pick: Vec3 | null, ctx: ToolContext): void {
    const refusal = this.pathRefusal(entity)
    if (refusal) {
      ctx.report(refusal.map((id) => ctx.text.message(id)).join("\n"), "error")
      this.askPath(ctx)
      return
    }
    const made = this.solids(entity, pick, ctx)
    if (made.failed > 0) {
      ctx.report(
        [
          ...made.unable,
          ctx.text.message("sweepUnable", { count: made.failed }),
        ].join("\n"),
        "error"
      )
    }
    const erased = this.erased(entity, made.swept)
    if (made.solids.length > 0 && this.settings.delobj < 0) {
      this.state = { phase: "erase", made: made.solids, used: erased }
      this.openKeywords(ctx)
      return
    }
    this.finish(made.solids, made.solids.length > 0 ? erased : [], ctx)
    ctx.endCommand()
  }

  /**
   * What DELOBJ erases of what made a solid: nothing (0), the profiles (±1),
   * the path too (±2, ±3: s52–s54, s71, s72). A profile that made none is
   * kept, as the help's "defining geometry" says (**unverified**: no probe
   * swept two profiles of which one failed).
   */
  private erased(path: Entity, swept: readonly EntityId[]): EntityId[] {
    const delobj = Math.abs(this.settings.delobj)
    if (delobj === 0 || swept.length === 0) return []
    return delobj >= 2 ? [...swept, path.id] : [...swept]
  }

  private pathRefusal(entity: Entity): MessageId[] | null {
    if (this.profiles.some(({ id }) => id === entity.id)) {
      return ["sweepProfileAsPath"]
    }
    const path = sweepPathOf(entity)
    if (path === null) return ["sweepPathInvalid"]
    if (path === "type") return ["sweepPathType", "sweepPathInvalid"]
    return null
  }

  /**
   * The solids each profile makes along the path, and what could not be
   * made: a path, a scale or a twist the kernel does not hold yet (Missing),
   * a profile it could not sweep there; not aligned, a path leaving the
   * profile along its plane says so first (s02, s09).
   */
  private solids(
    entity: Entity,
    pick: Vec3 | null,
    ctx: ToolContext
  ): {
    solids: Entity[]
    swept: EntityId[]
    unable: string[]
    failed: number
  } {
    const of = sweepPathOf(entity)
    const none = {
      solids: [],
      swept: [],
      unable: [],
      failed: this.profiles.length,
    }
    if (of === null || of === "type" || of === "later") return none
    const path = pick
      ? pathFrom(of, pick, true)
      : pathFrom(of, worldOrigin(ctx), false)
    const first = this.profiles[0].profile
    // Said before a scale or a twist is refused (s02: Scale 2, Twist 90).
    if (!this.align) {
      const t = pathStartTangent(path)
      if (Math.abs(dot3(t, first.axes.z)) <= 1e-9) {
        return { ...none, unable: [ctx.text.message("sweepCoplanar")] }
      }
    }
    // WHY refused: banking along a curve in space follows a law no probe
    // pinned (s84, s86, s88: the ends as without it, the middle tilted).
    if (this.bank && pathBanks(path) === "unknown") return none
    const from = this.base
      ? onPlane(this.base, first)
      : commonBase(this.profiles)
    const { turn, shift } = sweepPlacement(first.axes, from, path, this.align)
    const solids: Entity[] = []
    let failed = 0
    const swept: EntityId[] = []
    for (const { id, profile } of this.profiles) {
      const breps = sweptFaces(profile).map((face) =>
        sweepAlongPath(
          profileMoved(face, turn, shift),
          path,
          this.scale,
          (this.twist * Math.PI) / 180
        )
      )
      if (breps.some((brep) => brep === null)) {
        failed++
        continue
      }
      for (const brep of breps) {
        if (brep) solids.push(this.solid(brep, path, ctx))
      }
      swept.push(id)
    }
    return { solids, swept, unable: [], failed }
  }

  private solid(brep: Brep, path: SweepPath, ctx: ToolContext): Entity {
    const solid = createSweptSolid(
      brep,
      {
        kind: "sweep",
        // LIST's length is 0 along a closed path (s56, s57).
        length: path.closed ? 0 : pathLength(path),
        rotation: 0,
        scale: this.scale,
        twist: (this.twist * Math.PI) / 180,
        // Off along a planar path, whatever was asked (s66); on along a 3D
        // polyline when asked, which changes nothing there (s80).
        bank: this.bank && pathBanks(path) !== "planar",
      },
      ctx.document.getCurrentLayerId()
    )
    return withCurrentProperties(solid, ctx)
  }

  private takeBase(point: Vec3, ctx: ToolContext): void {
    this.base = point
    this.askPath(ctx)
  }

  /** A factor, positive (s02); then the path again. */
  private takeScale(value: number, ctx: ToolContext): void {
    if (!(value > 0)) {
      ctx.report(ctx.text.message("positiveNonzero"), "error")
      return
    }
    this.scale = value
    this.askPath(ctx)
  }

  /** An angle turns banking off (s06); then the path again. */
  private takeTwist(degrees: number, ctx: ToolContext): void {
    this.twist = degrees
    this.bank = false
    this.askPath(ctx)
  }

  /** Reference's lengths: the factor is the first over the second (s45: 2 then 10 is 0.2; s46: 10 then 5 is 2). */
  private takeReference(length: number, ctx: ToolContext): void {
    const state = this.state
    if (!(length > 0)) {
      ctx.report(ctx.text.message("positiveNonzero"), "error")
      return
    }
    if (state.phase === "referenceStart") {
      this.state = { phase: "referenceEnd", start: length }
      this.openValue(ctx, "sweepReferenceEnd", "distance", 1)
      return
    }
    if (state.phase === "referenceEnd") {
      this.scale = state.start / length
      this.askPath(ctx)
    }
  }

  private finish(
    made: readonly Entity[],
    erase: readonly EntityId[],
    ctx: ToolContext
  ): void {
    this.state = { phase: "select" }
    ctx.dynamicInput.close()
    if (made.length === 0) return
    ctx.execute(
      erase.length > 0
        ? new ReplaceEntitiesCommand(erase, made)
        : new AddEntitiesCommand(made)
    )
  }

  private openKeywords(ctx: ToolContext): void {
    ctx.dynamicInput.open({ fields: [], commit: () => {} })
    ctx.dynamicInput.setPosition(this.lastScreen ?? { x: 0, y: 0 })
    ctx.requestRender()
  }

  /** Twist with banking on: `<Bank>` is Enter's, an angle typed the box's. */
  private openKeywordsOrValue(ctx: ToolContext): void {
    ctx.dynamicInput.open({
      fields: [{ id: "value", prompt: "sweepTwistBankOr", kind: "angle" }],
      coordinateAsNumber: true,
      commit: (values, commitCtx) => {
        if (Number.isFinite(values.value)) {
          this.takeTwist(values.value, commitCtx)
        }
      },
      commitRaw: (commitCtx) => {
        if (commitCtx.dynamicInput.hasTypedText()) return false
        this.askPath(commitCtx)
        return true
      },
    })
    ctx.dynamicInput.setPosition(this.lastScreen ?? { x: 0, y: 0 })
    ctx.requestRender()
  }

  private openPoint(ctx: ToolContext): void {
    ctx.dynamicInput.open({
      fields: [{ id: "point", prompt: "sweepBasePoint", kind: "coordinate" }],
      commit: () => {},
      commitRaw: (commitCtx) => this.commitTypedPoint(commitCtx),
    })
    ctx.dynamicInput.setPosition(this.lastScreen ?? { x: 0, y: 0 })
    ctx.requestRender()
  }

  /** A value's box: a number typed, or, for a length or an angle, two points; Enter its default. */
  private openValue(
    ctx: ToolContext,
    prompt: PromptId,
    kind: "number" | "distance" | "angle",
    value: number
  ): void {
    ctx.dynamicInput.open({
      fields: [{ id: "value", prompt, kind }],
      coordinateAsNumber: kind === "angle",
      commit: (values, commitCtx) => {
        if (Number.isFinite(values.value)) {
          this.takeValue(values.value, commitCtx)
        }
      },
      commitRaw: (commitCtx) => {
        if (commitCtx.dynamicInput.hasTypedText()) return false
        this.takeValue(value, commitCtx)
        return true
      },
    })
    ctx.dynamicInput.setDefault("value", value)
    ctx.dynamicInput.setPosition(this.lastScreen ?? { x: 0, y: 0 })
    ctx.requestRender()
  }

  private takeValue(value: number, ctx: ToolContext): void {
    switch (this.state.phase) {
      case "scale":
        this.takeScale(value, ctx)
        return
      case "referenceStart":
      case "referenceEnd":
        this.takeReference(value, ctx)
        return
      case "twist":
        this.takeTwist(value, ctx)
        return
    }
  }

  /**
   * `Enter expression:`: a value answers the prompt it was asked from (a
   * factor refused asks it again), Enter goes back to it, as EXTRUDE's and
   * REVOLVE's do (**unverified** for SWEEP).
   */
  private openExpression(ctx: ToolContext): void {
    ctx.dynamicInput.open({
      fields: [{ id: "expression", prompt: "enterExpression", kind: "text" }],
      commit: () => {},
      commitRaw: (commitCtx) => {
        const state = this.state
        if (state.phase !== "expression") return true
        const text = commitCtx.dynamicInput.getText("expression").trim()
        const back = () => {
          if (state.of === "twist") this.askTwist(commitCtx)
          else {
            this.state = { phase: "scale" }
            this.openValue(commitCtx, "sweepScaleOr", "number", this.scale)
          }
        }
        if (text === "") {
          back()
          return true
        }
        const value = evaluateExpression(text)
        if (value === null) {
          commitCtx.report(commitCtx.text.message("expressionSyntax"), "error")
          return true
        }
        back()
        this.takeValue(value, commitCtx)
        return true
      },
    })
    ctx.dynamicInput.setPosition(this.lastScreen ?? { x: 0, y: 0 })
    ctx.requestRender()
  }

  private commitTypedPoint(ctx: ToolContext): boolean {
    if (!ctx.dynamicInput.hasTypedText()) {
      ctx.report(ctx.text.message("invalidPoint"), "error")
      return true
    }
    const field = ctx.dynamicInput.getActiveFieldId()
    const text = field === null ? "" : ctx.dynamicInput.getText(field).trim()
    if (!isCoordinateExpression(text)) return false
    const point = parseCoordinate(text, {
      lastPoint: ctx.lastPoint,
      relativeByDefault: false,
      ucs: ctx.ucs,
      elevation: ctx.elevation,
    })
    if (!point) return false
    this.takeBase(point, ctx)
    return true
  }
}

/** The WCS's origin in the tool's frame: where a mode's find is taken as picked (s44). */
function worldOrigin(ctx: ToolContext): Vec3 {
  return (ctx.ucs.wcs ?? WORLD_UCS).origin
}

/** Base point's point in the first profile's plane (off it **unverified**: projected along its normal). */
function onPlane(point: Vec3, profile: PlanarProfile): Vec3 {
  const local = worldToAxes(profile.axes, point)
  return axesToWorld(profile.axes, { ...local, z: profile.elevation })
}
