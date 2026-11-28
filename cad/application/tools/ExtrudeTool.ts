import { Vec2 } from "../../geometry/Vec2"
import { Vec3, dot3, length3, scale3, sub3 } from "../../geometry/Vec3"
import { axesToWorld } from "../../geometry/ocs"
import { worldPointToUcs } from "../../domain/ucs"
import { MODEL_TOLERANCE, curveStart } from "../../geometry/planarCurves"
import { PlanarProfile, extrusionBrep } from "../../geometry/sweeps"
import { brepMapped } from "../../geometry/solids"
import {
  pathLength,
  pathStartTangent,
  profileMoved,
  sweepAlongPath,
  sweepPlacement,
} from "../../geometry/pathSweeps"
import { pathFrom, sweepPathOf } from "../../domain/sweepPaths"
import { Entity, EntityId } from "../../domain/entities"
import {
  createSweptSolid,
  profileBase,
  sweepProfile,
  sweptFaces,
} from "../../domain/sweptSolids"
import { normalizeDegrees } from "../../geometry/primitives"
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
import { entityScenePrimitive } from "../SceneBuilder"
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
import { currentColor, withCurrentProperties } from "./currentProperties"
import { pickedHeight, pointAsCursor } from "./heightPick"
import { ONE_OBJECT_MODES, ObjectSelector } from "./objectSelection"
import { SolidDefaults, solidDefaults } from "./solidDefaults"
import { SweepSettings, sweepSettings } from "./sweepSettings"

/** A profile EXTRUDE took, its object, and its base ({@link profileBase}). */
interface Profile {
  readonly id: EntityId
  readonly profile: PlanarProfile
  readonly base: Vec3
}

type ExtrudeState =
  | { readonly phase: "select" }
  | { readonly phase: "mode" }
  | { readonly phase: "height"; readonly cursor: Vec3 }
  | { readonly phase: "taper" }
  | { readonly phase: "expression"; readonly of: "height" | "taper" }
  | { readonly phase: "directionStart" }
  | { readonly phase: "directionEnd"; readonly start: Vec3 }
  | { readonly phase: "path" }
  | {
      readonly phase: "erase"
      readonly made: readonly Entity[]
      readonly used: readonly EntityId[]
    }

const PREVIEW_ID = "extrude-preview"

/**
 * AutoCAD's EXTRUDE, as 2027's console asks it (extrude/x01–x12), in en, es
 * and pt-BR: it says the wire frame density and the creation mode, asks
 * `Select objects to extrude or [MOde]:`, sifts the set as Enter closes it
 * (a self-intersecting curve, then what it cannot sweep, each said once, then
 * one count: x10, x11, sweeps/p146, p162), then `Specify height of extrusion
 * or [Direction/Path/Taper angle/Expression]:`, the last height its default,
 * the primitives' (program-wide, p149; solid-edits/p369, p373). Taper angle
 * asks its angle, under a right angle either way, the last one its default,
 * SOLIDEDIT's extrusion's too, and the height again: the taper is
 * this run's, none unless asked (p335, p336); Direction two points, the
 * profiles extruded along them, untapered (x06); Expression a value. Each
 * closed profile becomes a solid of the current layer and properties (x10),
 * a region's faces one; one a taper cannot take makes nothing, silently
 * (x06). DELOBJ erases the profiles (3, its initial value), keeps them (0) or
 * asks (negative, x07). One undo step. The rail runs the ribbon's macro
 * ({@link ExtrudeTool.ribbonMacro}).
 *
 * Path asks `Select extrusion path or [Taper angle]:` (22301), a single
 * object's pick, and sweeps each profile along it as SWEEP does unaligned,
 * where it lies: the path carried to the profile's base from its end nearer
 * it, whatever the pick (s100, s112; x12's arc, equidistant, from its end:
 * **unverified** here, which starts it then from its start), slanted where
 * it leaves the profile askew (x12: 100.5310), `Solid type = Sweep` (x12).
 * What it cannot take ends the command: the profile itself (`Profile curve
 * may not be selected as path curve.`, s116), what is no curve (`Cannot
 * extrude along this path.`, s117), an XLINE or a RAY (`Path object is not a
 * valid type.` first, s118), a path along the profile's plane (`Path curve
 * is coplanar with or tangent to the plane of the profile curve.` and
 * `Unable to extrude the selected object.`, s97, s98); Enter ends it, nothing
 * made (s115). Its Taper angle asks the taper and the path again (s115).
 *
 * WHY no SUrface and no taper along a path: a surface is an object this
 * engine has none of, and AutoCAD drafts the profile along the path by a law
 * this kernel does not hold (s115: a circle's cone closing at 28.3564 of a
 * path of 30), said as it says what it cannot extrude; an open profile,
 * which AutoCAD makes a surface of, is sifted out with the objects it cannot
 * sweep.
 */
export class ExtrudeTool implements Tool {
  readonly id = "extrude"

  private state: ExtrudeState = { phase: "select" }
  private profiles: readonly Profile[] = []
  /** This run's taper, in degrees: 0 until Taper angle is answered (p335). */
  private taper = 0
  /** The height the mouse gives while the height is asked, which the ghost shows. */
  private rise = 0
  /** {@link rise} as Taper angle was answered: a point's taper is read against it (d05). */
  private taperRise = 0
  private lastScreen: Vec2 | null = null
  private readonly selector = new ObjectSelector({
    done: (ctx) => this.closeSet(ctx),
    question: () => "extrudeSelectOr",
    noneFound: "sweepNothingSelected",
  })
  /** Whether Taper angle was asked at the path's prompt, which it asks again. */
  private taperForPath = false
  private readonly pathPick = new ObjectSelector({
    takes: () => "sweepPath",
    done: () => {},
    question: () => "extrudePathOr",
    modes: ONE_OBJECT_MODES,
    one: {
      take: (entity, ctx) => this.takePath(entity, ctx),
      newest: true,
      pick: (point, ctx) => {
        const hit = ctx.pick(point)
        if (hit) this.takePath(hit, ctx)
        else this.pathPick.startWindow(point, ctx)
      },
    },
  })

  constructor(
    private readonly settings: SweepSettings = sweepSettings(),
    /** The primitives' height, which is EXTRUDE's (solid-edits/p369, p373). */
    private readonly primitives: SolidDefaults = solidDefaults()
  ) {}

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

  /**
   * The ribbon's Extrude (acad.cuix ID_Extrude, Home > Modeling):
   * `^C^C^R_extrude _MO _SO;` (sweeps/p400). Typed, EXTRUDE asks as typed:
   * the runtime answers a macro of the command typed only from the chrome.
   */
  ribbonMacro(): RibbonMacro {
    return { command: "EXTRUDE", answers: ["_MO", "_SO"] }
  }

  onActivate(ctx: ToolContext): void {
    ctx.setCursor("crosshair")
    this.profiles = []
    this.taper = 0
    this.taperForPath = false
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
    ctx.dynamicInput.close()
  }

  question(): PromptId | ToolQuestion {
    const { taper } = this.settings
    const { height } = this.primitives
    switch (this.state.phase) {
      case "select":
        return this.selector.question()
      case "mode":
        // The mode Enter keeps, worded as the prompt words it (pt-BR's
        // `<Sólido>` against its keyword `SÓlido`).
        return { id: "closedProfilesMode", enter: "closedProfilesSolid" }
      case "height":
        return height === null
          ? "extrudeHeightOr"
          : { id: "extrudeHeightDefaultOr", enter: height }
      case "taper":
        return { id: "extrudeTaperOr", enter: { angle: taper } }
      case "expression":
        return "enterExpression"
      case "directionStart":
        return "directionStart"
      case "directionEnd":
        return "directionEnd"
      case "path":
        return this.pathPick.question()
      case "erase":
        return "eraseDefiningObjects"
    }
  }

  defaultOption(): string | null {
    if (this.state.phase === "erase") return this.settings.erase ? "Yes" : "No"
    return null
  }

  takes(): QuestionInput | null {
    switch (this.state.phase) {
      case "select":
        return this.selector.takes()
      case "mode":
      case "erase":
        return "keyword"
      case "height":
      case "taper":
        return {
          refusal: "requiresDistance",
          values: { points: "second", keyword: "yes" },
        }
      case "directionStart":
      case "directionEnd":
        return { refusal: "invalidPoint" }
      case "path":
        return this.pathPick.takes()
      case "expression":
        return null
    }
  }

  /** Direction's points move LASTPOINT, an end refused as parallel too (p112, p153). */
  setsLastPoint(): boolean | null {
    const phase = this.state.phase
    return phase === "directionStart" || phase === "directionEnd" ? true : null
  }

  /**
   * WHY Path and SUrface are offered and left unhandled: their words are
   * AutoCAD's prompt's, and the option is refused as one not built is.
   */
  commandOptions(): readonly CommandOption[] {
    switch (this.state.phase) {
      case "select":
        return this.selector.inMode()
          ? this.selector.commandOptions()
          : [{ id: "MOde" }, ...this.selector.commandOptions()]
      case "mode":
        return [{ id: "SOlid" }, { id: "SUrface" }]
      case "height":
        return [
          { id: "Direction" },
          { id: "Path" },
          { id: "Taper" },
          { id: "Expression" },
        ]
      case "taper":
        return [{ id: "Expression" }]
      case "path":
        return this.pathPick.inMode()
          ? this.pathPick.commandOptions()
          : [{ id: "Taper" }, ...this.pathPick.commandOptions()]
      case "erase":
        return [{ id: "Yes" }, { id: "No" }]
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
      case "height":
        if (id === "Direction") {
          this.state = { phase: "directionStart" }
          this.openPoint(ctx, "directionStart")
          return "continue"
        }
        if (id === "Taper") {
          this.taperRise = this.rise
          this.taperForPath = false
          this.state = { phase: "taper" }
          this.openValue(ctx, "extrudeTaperOr")
          return "continue"
        }
        if (id === "Path") {
          this.askPath(ctx)
          return "continue"
        }
        if (id === "Expression") {
          this.state = { phase: "expression", of: "height" }
          this.openExpression(ctx)
          return "continue"
        }
        return "unhandled"
      case "taper":
        if (id !== "Expression") return "unhandled"
        this.state = { phase: "expression", of: "taper" }
        this.openExpression(ctx)
        return "continue"
      case "path":
        if (id === "Taper" && !this.pathPick.inMode()) {
          this.taperForPath = true
          this.state = { phase: "taper" }
          this.openValue(ctx, "extrudeTaperOr")
          return "continue"
        }
        return this.pathPick.invokeOption(id, ctx) ? "continue" : "unhandled"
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
    if (state.phase === "select") return this.selector.onEnter(ctx)
    if (state.phase === "path") {
      if (this.pathPick.inMode()) return this.pathPick.onEnter(ctx)
      // Enter ends EXTRUDE, nothing made (s115).
      return false
    }
    if (state.phase === "mode") {
      this.state = { phase: "select" }
      ctx.dynamicInput.close()
      return true
    }
    if (state.phase === "erase") {
      this.finish(state.made, this.settings.erase ? state.used : [], ctx)
      ctx.endCommand()
      return true
    }
    return false
  }

  answerTyped(text: string, ctx: ToolContext): boolean {
    if (this.state.phase === "path") return this.pathPick.answerTyped(text, ctx)
    return this.state.phase === "select" && this.selector.answerTyped(text, ctx)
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
      case "height":
      case "taper":
      case "directionStart":
      case "directionEnd":
        return true
      default:
        return false
    }
  }

  getConstraintAnchor(): Vec3 | null {
    const state = this.state
    if (state.phase === "height") return this.base()
    if (state.phase === "directionEnd") return state.start
    return null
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
    if (this.state.phase === "height") {
      this.state = { phase: "height", cursor: input.point }
      this.rise = this.heightAt(input, ctx)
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
    if (this.state.phase === "height") {
      this.takeHeight(this.heightAt(input, ctx), ctx)
      return
    }
    this.takePoint(input.point, ctx)
  }

  onPointerUp(input: PointerInput, ctx: ToolContext): void {
    if (this.state.phase === "select") this.selector.onPointerUp(input, ctx)
    else if (this.state.phase === "path") this.pathPick.onPointerUp(input, ctx)
  }

  /** The set as it closes, then the solids the cursor's height makes. */
  buildOverlay(ctx: ToolContext): ScenePrimitive[] {
    const state = this.state
    if (state.phase === "select") return this.selector.buildOverlay(ctx)
    if (state.phase === "path") return this.pathPick.buildOverlay(ctx)
    if (state.phase !== "height" || this.rise === 0) return []
    const stroke = { color: currentColor(ctx), width: 1 }
    return this.solids(this.rise, null, ctx).flatMap((solid) =>
      entityScenePrimitive(ctx.viewport, solid, stroke)
    )
  }

  /**
   * The set closed: what cannot be swept leaves it as Enter closes it, a
   * self-intersecting curve said first, then what is no profile, each once,
   * then one count (p146, p162); with nothing left it is asked again (x11).
   */
  private closeSet(ctx: ToolContext): void {
    const ids = ctx.selection.toArray()
    const profiles: Profile[] = []
    let crossing = 0
    let refused = 0
    for (const id of ids) {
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
    if (profiles.length === 0) {
      ctx.selection.clear()
      this.selector.start()
      this.state = { phase: "select" }
      ctx.requestRender()
      return
    }
    this.profiles = profiles
    ctx.selection.clear()
    this.askHeight(ctx)
  }

  /**
   * The height prompt opening, which puts LASTPOINT at the base: as the set
   * closes, after a taper and after an expression it refused (p108–p111).
   */
  private askHeight(ctx: ToolContext): void {
    const base = this.base()
    this.state = { phase: "height", cursor: base }
    this.rise = 0
    ctx.setLastPoint(base)
    this.openValue(
      ctx,
      this.primitives.height === null
        ? "extrudeHeightOr"
        : "extrudeHeightDefaultOr"
    )
  }

  /** Where a height is measured from: the first profile's base (p106). */
  private base(): Vec3 {
    return this.profiles[0]?.base ?? { x: 0, y: 0, z: 0 }
  }

  /** The height the mouse gives along the first profile's normal. */
  private heightAt(
    input: Parameters<typeof pickedHeight>[0],
    ctx: ToolContext
  ): number {
    const first = this.profiles[0]
    if (!first) return 0
    return pickedHeight(input, first.base, first.profile.axes.z, ctx.viewport)
  }

  private takePoint(point: Vec3, ctx: ToolContext): void {
    const state = this.state
    switch (state.phase) {
      case "height":
        this.takeHeight(
          this.heightAt(pointAsCursor(point, ctx.viewport), ctx),
          ctx
        )
        return
      case "taper":
        this.takeTaper(this.taperAt(point, ctx), ctx)
        return
      case "directionStart":
        this.state = { phase: "directionEnd", start: point }
        this.openPoint(ctx, "directionEnd")
        return
      case "directionEnd": {
        const offset = sub3(point, state.start)
        if (length3(offset) <= MODEL_TOLERANCE) {
          ctx.report(ctx.text.message("directionCoincident"), "error")
          return
        }
        this.extrude(null, offset, ctx)
        return
      }
    }
  }

  /**
   * `Value must be nonzero.` for none, and the prompt asked again (x03); an
   * expression's 0 is worded as BOX's (es, pt-BR: p132).
   */
  private takeHeight(
    height: number,
    ctx: ToolContext,
    expression = false
  ): void {
    if (height === 0) {
      ctx.report(
        ctx.text.message(
          expression ? "boxValueNonzero" : "extrudeValueNonzero"
        ),
        "error"
      )
      return
    }
    this.primitives.height = height
    this.extrude(height, null, ctx)
  }

  /**
   * A point's taper: atan(((p − start)·Y) / d), start the first profile's,
   * Y the UCS's, d the height the cursor gave as Taper was typed (desktop
   * sweeps/d05). Off the plan **unverified**.
   */
  private taperAt(point: Vec3, ctx: ToolContext): number {
    const first = this.profiles[0]?.profile
    const curve = first?.faces[0]?.loops[0]?.[0]
    if (!first || !curve) return Number.NaN
    const start = worldPointToUcs(
      ctx.ucs,
      axesToWorld(first.axes, { ...curveStart(curve), z: first.elevation })
    )
    const rise = worldPointToUcs(ctx.ucs, point).y - start.y
    return (Math.atan(rise / this.taperRise) * 180) / Math.PI
  }

  /** Degrees, strictly between -90 and 90 (x06); then the height again. */
  private takeTaper(degrees: number, ctx: ToolContext): void {
    if (!(Math.abs(degrees) < 90)) {
      ctx.report(ctx.text.message("taperAngleRange"), "error")
      return
    }
    this.settings.taper = degrees
    this.taper = degrees
    if (this.taperForPath) this.askPath(ctx)
    else this.askHeight(ctx)
  }

  private askPath(ctx: ToolContext): void {
    this.state = { phase: "path" }
    this.pathPick.start()
    ctx.dynamicInput.close()
    ctx.requestRender()
  }

  /** What ends the command at the path's prompt, said: the solid made nothing. */
  private refusePath(ctx: ToolContext, ...ids: MessageId[]): void {
    ctx.report(ids.map((id) => ctx.text.message(id)).join("\n"), "error")
    this.state = { phase: "select" }
    ctx.dynamicInput.close()
    ctx.endCommand()
  }

  /**
   * The path picked: each profile swept along it unaligned where the
   * profile lies, the path carried to its base from its end nearer it.
   */
  private takePath(entity: Entity, ctx: ToolContext): void {
    if (this.profiles.some(({ id }) => id === entity.id)) {
      this.refusePath(ctx, "sweepProfileAsPath")
      return
    }
    const path = sweepPathOf(entity)
    if (path === null) {
      this.refusePath(ctx, "extrudeAlongPath")
      return
    }
    if (path === "type") {
      this.refusePath(ctx, "sweepPathType", "extrudeAlongPath")
      return
    }
    if (path === "later" || this.taper !== 0) {
      this.refusePath(ctx, "extrudeUnable")
      return
    }
    const made: Entity[] = []
    for (const { profile, base } of this.profiles) {
      const run = pathFrom(path, base, false)
      if (Math.abs(dot3(pathStartTangent(run), profile.axes.z)) <= 1e-9) {
        this.refusePath(ctx, "sweepCoplanar", "extrudeUnable")
        return
      }
      const { turn, shift } = sweepPlacement(profile.axes, base, run, false)
      for (const face of sweptFaces(profile)) {
        const brep = sweepAlongPath(profileMoved(face, turn, shift), run, 1, 0)
        if (!brep) {
          this.refusePath(ctx, "extrudeUnable")
          return
        }
        const back = (p: Vec3) => sub3(p, shift)
        const solid = createSweptSolid(
          brepMapped(brep, back, (d) => d, false),
          {
            kind: "sweep",
            length: run.closed ? 0 : pathLength(run),
            rotation: 0,
            scale: 1,
            twist: 0,
            bank: false,
          },
          ctx.document.getCurrentLayerId()
        )
        made.push(withCurrentProperties(solid, ctx))
      }
    }
    // DELOBJ 2 and 3 erase the path too, as SWEEP's (s112: the solid alone left).
    const delobj = this.settings.delobj
    const used = this.profiles.map(({ id }) => id)
    const erased = Math.abs(delobj) >= 2 ? [...used, entity.id] : used
    if (delobj < 0) {
      this.state = { phase: "erase", made, used: erased }
      this.openKeywords(ctx)
      return
    }
    this.finish(made, delobj !== 0 ? erased : [], ctx)
    ctx.endCommand()
  }

  /**
   * The solids: each profile along its normal `height`, tapered by this run's
   * taper, or along `offset` (Direction) untapered, its history still the
   * taper given (x06). The history keeps the height unsigned (p129).
   */
  private solids(
    height: number | null,
    offset: Vec3 | null,
    ctx: ToolContext,
    report = false
  ): Entity[] {
    const made: Entity[] = []
    const taper = (this.taper * Math.PI) / 180
    // A region's faces each make a solid (sweeps/p306).
    for (const profile of this.profiles.flatMap((p) => sweptFaces(p.profile))) {
      const along = offset ?? scale3(profile.axes.z, height ?? 0)
      const brep = extrusionBrep(profile, along, offset ? 0 : taper)
      if (!brep) continue
      const solid = createSweptSolid(
        brep,
        {
          kind: "extrusion",
          height: offset ? length3(offset) : Math.abs(height ?? 0),
          taper,
        },
        ctx.document.getCurrentLayerId(),
        report ? undefined : `${PREVIEW_ID}-${made.length}`
      )
      made.push(report ? withCurrentProperties(solid, ctx) : solid)
    }
    return made
  }

  private extrude(
    height: number | null,
    offset: Vec3 | null,
    ctx: ToolContext
  ): void {
    if (offset) {
      // A direction along a profile's plane extrudes nothing (x11).
      const flat = this.profiles.some(
        ({ profile }) =>
          Math.abs(dot3(offset, profile.axes.z)) <=
          MODEL_TOLERANCE * length3(offset)
      )
      if (flat) {
        ctx.report(ctx.text.message("directionParallel"), "error")
        ctx.dynamicInput.close()
        ctx.endCommand()
        return
      }
    }
    const made = this.solids(height, offset, ctx, true)
    const used = this.profiles.map(({ id }) => id)
    const delobj = this.settings.delobj
    if (made.length > 0 && delobj < 0) {
      this.state = { phase: "erase", made, used }
      this.openKeywords(ctx)
      return
    }
    this.finish(made, made.length > 0 && delobj !== 0 ? used : [], ctx)
    ctx.endCommand()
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

  private openPoint(ctx: ToolContext, prompt: PromptId): void {
    ctx.dynamicInput.open({
      fields: [{ id: "point", prompt, kind: "coordinate" }],
      commit: () => {},
      commitRaw: (commitCtx) => this.commitTypedPoint(commitCtx),
    })
    ctx.dynamicInput.setPosition(this.lastScreen ?? { x: 0, y: 0 })
    ctx.requestRender()
  }

  /**
   * The height's or the taper's box: a number typed is the value, a
   * coordinate a point, and Enter takes the default or is refused as `FOO`
   * is (x03).
   */
  private openValue(ctx: ToolContext, prompt: PromptId): void {
    const taper = this.state.phase === "taper"
    ctx.dynamicInput.open({
      fields: [{ id: "value", prompt, kind: taper ? "angle" : "distance" }],
      commit: (values, commitCtx) => {
        if (!Number.isFinite(values.value)) return
        if (this.state.phase === "taper")
          this.takeTaper(values.value, commitCtx)
        else this.takeHeight(values.value, commitCtx)
      },
      commitRaw: (commitCtx) => {
        if (commitCtx.dynamicInput.hasTypedText()) {
          return this.commitTypedPoint(commitCtx)
        }
        commitCtx.report(
          commitCtx.text.message("requiresDistance", {
            points: "second",
            keyword: "yes",
          }),
          "error"
        )
        return true
      },
    })
    const value = taper ? this.settings.taper : this.primitives.height
    if (value !== null) ctx.dynamicInput.setDefault("value", value)
    ctx.dynamicInput.setPosition(this.lastScreen ?? { x: 0, y: 0 })
    ctx.requestRender()
  }

  /**
   * `Enter expression:`: Enter ends EXTRUDE, nothing made, nothing said
   * (p131); a value reopens the prompt it answers before taking it, so a
   * refused one leaves that prompt asked (p132, p133).
   */
  private openExpression(ctx: ToolContext): void {
    ctx.dynamicInput.open({
      fields: [{ id: "expression", prompt: "enterExpression", kind: "text" }],
      commit: () => {},
      commitRaw: (commitCtx) => {
        const text = commitCtx.dynamicInput.getText("expression").trim()
        if (text === "") {
          this.state = { phase: "select" }
          commitCtx.dynamicInput.close()
          commitCtx.endCommand()
          return true
        }
        const value = evaluateExpression(text)
        if (value === null) {
          commitCtx.report(commitCtx.text.message("expressionSyntax"), "error")
          return true
        }
        const state = this.state
        if (state.phase !== "expression") return true
        if (state.of === "taper") {
          this.state = { phase: "taper" }
          this.openValue(commitCtx, "extrudeTaperOr")
          this.takeTaper(value, commitCtx)
        } else {
          this.askHeight(commitCtx)
          this.takeHeight(value, commitCtx, true)
        }
        return true
      },
    })
    ctx.dynamicInput.setPosition(this.lastScreen ?? { x: 0, y: 0 })
    ctx.requestRender()
  }

  /** A coordinate typed at a point or a distance is the point it names. */
  private commitTypedPoint(ctx: ToolContext): boolean {
    const field = ctx.dynamicInput.getActiveFieldId()
    const text = field === null ? "" : ctx.dynamicInput.getText(field).trim()
    if (!ctx.dynamicInput.hasTypedText()) {
      ctx.report(ctx.text.message("invalidPoint"), "error")
      return true
    }
    if (!isCoordinateExpression(text)) return false
    const base = this.getConstraintAnchor()
    const point = parseCoordinate(text, {
      lastPoint: base ?? ctx.lastPoint,
      relativeByDefault: base !== null,
      ucs: ctx.ucs,
      elevation: ctx.elevation,
    })
    if (!point) return false
    this.takePoint(point, ctx)
    return true
  }
}

/** A taper angle as LIST writes it: degrees round a turn (x03: -30 is `330`). */
export function taperDegrees(taper: number): number {
  return normalizeDegrees((taper * 180) / Math.PI)
}
