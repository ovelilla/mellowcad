import { LoftOptions, LoftTip, loftBrep } from "../../geometry/lofts"
import type { LoftSection } from "../../geometry/lofts"
import { LoftPath, loftAlongBrep } from "../../geometry/pathLofts"
import { loftAlongGuideBrep } from "../../geometry/guideLofts"
import { Vec2 } from "../../geometry/Vec2"
import { Vec3 } from "../../geometry/Vec3"
import { parseCoordinate } from "../input/coordinateInput"
import { Entity, EntityId } from "../../domain/entities"
import { loftPathOf, loftSectionOf } from "../../domain/loftSections"
import { createSweptSolid, sweepProfile } from "../../domain/sweptSolids"
import { sweepPathOf } from "../../domain/sweepPaths"
import { pieceTangent } from "../../geometry/pathSweeps"
import { length3, sub3 } from "../../geometry/Vec3"
import {
  AddEntitiesCommand,
  ReplaceEntitiesCommand,
} from "../commands/entityCommands"
import type { PromptId } from "../../locales/types"
import type { MessageId } from "../EngineText"
import { ScenePrimitive } from "../../scene/types"
import {
  LOFT_NORMALS_TO,
  LoftSettings,
  LoftSettingsDialog,
} from "../EngineState"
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

/** COntinuity and Bulge magnitude as each run starts (l35). */
const DEFAULT_TIP: LoftTip = { continuity: "G1", bulge: 0.5 }

/** Whether LOFT takes the object as a guide's type: any curve (l126: a solid is filtered out; l127: a circle is taken). */
function isGuideType(entity: Entity): boolean {
  const path = sweepPathOf(entity)
  return path !== null && path !== "type"
}

/** How far a guide's unit tangent may jump where two of its pieces meet and still run smooth. */
const KINK = 1e-6

type LoftState =
  | { readonly phase: "select" }
  | { readonly phase: "mode" }
  | { readonly phase: "option"; readonly ids: readonly EntityId[] }
  /** Path's `Select path profile:`, the sections kept. */
  | { readonly phase: "path"; readonly ids: readonly EntityId[] }
  /** Guides' `Select guide profiles or [Join multiple edges]:`, the sections kept. */
  | { readonly phase: "guides"; readonly ids: readonly EntityId[] }
  /** Settings' Loft Settings dialog showing, the sections kept: no prompt until it closes. */
  | { readonly phase: "settings"; readonly ids: readonly EntityId[] }
  /** POint's: the start point while none is in the set yet, else the end, which closes it. */
  | { readonly phase: "point"; readonly end: boolean }
  /** COntinuity's and Bulge magnitude's questions, the start's first. */
  | {
      readonly phase: "continuity" | "bulge"
      readonly ids: readonly EntityId[]
      readonly ends: readonly ("start" | "end")[]
    }
  | {
      readonly phase: "erase"
      readonly made: Entity
      readonly used: readonly EntityId[]
    }

/**
 * AutoCAD's LOFT, as 2027's console asks it (loft/l01–l31), in every
 * command language: `Current wire frame density:  ISOLINES=4, Closed
 * profiles creation mode = Solid`, then `Select cross sections in lofting
 * order or [POint/Join multiple edges/MOde]:`, the set in the order picked.
 * An object LOFT takes no curve of is refused as it is found (`Selected
 * cross section is not a valid type.`), and so is one open among closed
 * sections, or closed among open ones (`Cross-section curves must be all
 * open or all closed.`), each said above the count and `n were filtered
 * out` under it (l26, l29, l32–l34). Enter says ` 2 cross sections selected`; with
 * fewer than two `At least two profiles must be selected.` and the command
 * ends (l04). Then `Enter an option [Guides/Path/Cross sections only/
 * Settings] <Cross sections only>:` (34735, MOde hidden), whose Enter or
 * Cross lofts through the sections by LOFTNORMALS and LOFTPARAM
 * (`geometry/lofts.ts`), one solid on the current layer, with current
 * properties; DELOBJ erases the sections (3 at first, l01), keeps them (0)
 * or asks (negative), as EXTRUDE's. A loft the kernel cannot make says
 * AutoCAD's last line of a failed one, `The selected entities are not
 * valid.` (l30, 33622), and ends. One undo step; the rail runs 3D Tools'
 * macro ({@link LoftTool.ribbonMacro}).
 *
 * POint (loft/l35–l40) asks `Specify loft start point:` while the set holds
 * no section, else `Specify loft end point:`, whose answer closes the set;
 * a point counts as a section (` 2 cross sections selected`), a start point
 * refuses an open curve found after it (`Point may only be used with closed
 * cross sections.`, above the count), and the option prompt then offers
 * `COntinuity` (`Enter loft start continuity [G0/G1] <G1>:`, then the end's
 * with an end point) and `Bulge magnitude` (`Enter loft start bulge
 * magnitude <0.5000>:`, a distance, `Value must be positive.` below 0), each
 * kept for the run only (l35, r1). An end point with no closed curve to
 * reach says why after its answer, after the count and before the last line
 * (l39, l40: AutoCAD's preview failing each time).
 *
 * Path (loft/l69–l109) asks `Select path profile:` (33767), a single
 * object's pick: a section is refused (`Cross-section profile may not be
 * selected as path profile.`, 33745) and what is no curve (`Selected path
 * curve is not a valid type.`), each ending the command; FOO is an invalid
 * selection asked again, Enter ends it, nothing made (l95–l97, l109). The
 * solid runs along it (`geometry/pathLofts.ts`), whatever LOFTNORMALS' Ruled
 * says (l90); a path that misses a section's plane, or crosses the planes
 * out of their order, says ACIS's code twice before the last line (114024,
 * l77; 114026, l107). DELOBJ 2 and 3 erase the path too, 1 keeps it (l98).
 *
 * Guides (loft/l113–l146) asks `Select guide profiles or [Join multiple
 * edges]:` (33618), a set: what is no curve is filtered out as it is found,
 * `Selected guide curve is not a valid type.` run into the count's line
 * (l126); a guide the loft cannot take says ACIS's code above the count
 * as it is found and again at Enter, before the last line — a section or a
 * closed curve 114083 (l116, l127), one missing a section 114036 (l115,
 * l131, l132), a corner 114037 (l135), one leaving the sections along
 * their plane 114011 (l136) — but a section, which at Enter says only
 * `Cross-section profile may not be selected as guide profile.` (33744,
 * l116); Enter with none ends LOFT. The solid along one guide through
 * sections that are one shape moved (`geometry/guideLofts.ts`), whatever
 * LOFTNORMALS says from 1 to 6 (l143); Ruled ignores the guides, the
 * ruled loft through the sections alone, saying no code (l142, l144, l148). LIST counts the guides;
 * DELOBJ 2 and 3 erase them too, 1 keeps them (l129, l130, l146).
 *
 * Settings shows the Loft Settings dialog, the host's to draw
 * ({@link settingsDialog}), as the desktop's does (d01; the console's
 * asks the options again, l153): its OK lofts with what it holds and ends,
 * writing no variable, its Cancel asks the options again. LOFTPARAM's
 * Close, or the dialog's, takes no point (`Point may not be used as cross
 * section when closed option is set.`, l154, l155, d02).
 *
 * WHY Join multiple edges and SUrface are offered and left unhandled: their
 * words are AutoCAD's prompts', and the options are refused as ones not
 * built are (SWEEP's SUrface); edges joined loft into a surface, never a
 * solid (l150, l152), and there are no surfaces here. Sections of
 * different shapes along a guide, or several guides, AutoCAD lofts by laws
 * no probe pinned (l137–l141, l156–l162): each says the last line at
 * Enter. Open sections, which AutoCAD lofts into a surface, LOFTNORMALS 2 to 6 (Normal
 * to and the draft angles) and LOFTPARAM's Close are not built either, nor
 * sections the kernel refuses (`lofts.ts`): each says it cannot, as above.
 */
export class LoftTool implements Tool {
  readonly id = "loft"

  private state: LoftState = { phase: "select" }
  /** Whether the sections a find must match are closed: none yet, null. */
  private closedSet: boolean | null = null
  /** POint's points, at the start and the end. */
  private start: Vec3 | null = null
  private end: Vec3 | null = null
  /** COntinuity and Bulge magnitude, the run's only (l35, r1). */
  private tips: { start: LoftTip; end: LoftTip } = {
    start: DEFAULT_TIP,
    end: DEFAULT_TIP,
  }
  /** The Loft Settings dialog's OK, which this loft takes in the variables' place. */
  private chosen: LoftSettings | null = null
  private lastScreen: Vec2 | null = null
  private readonly pathPick = new ObjectSelector({
    takes: () => "sweepPath",
    done: () => {},
    question: () => "loftPathProfile",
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
  private readonly guidePick = new ObjectSelector({
    done: (ctx) => this.closeGuides(ctx),
    question: () => "loftGuideProfiles",
    refuse: {
      rejects: (entity) => !isGuideType(entity),
      reason: () => "loftGuideType",
      joined: true,
      begin: (ids, ctx) => this.sayGuideCodes(ids, ctx),
      message: "filteredOut",
    },
  })
  private readonly selector = new ObjectSelector({
    done: (ctx) => this.closeSet(ctx),
    question: () => "loftSelectOr",
    // An empty set says only this (l27, l29: no count of sections).
    noneFound: "loftTwoProfiles",
    refuse: {
      rejects: (entity, ctx) => this.refusal(entity, ctx) !== null,
      reason: (entity, ctx) => this.refusal(entity, ctx) ?? "loftInvalidType",
      begin: (ids, ctx) => this.decide(ids, ctx),
      message: "filteredOut",
    },
  })

  constructor(private readonly settings: SweepSettings = sweepSettings()) {}

  /** 3D Tools' Loft (acad.cuix ID_Loft2): `^C^C^R_loft;`, no MOde answered. */
  ribbonMacro(): RibbonMacro {
    return { command: "LOFT", answers: [] }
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
    this.state = { phase: "select" }
    this.closedSet = null
    this.start = null
    this.end = null
    this.tips = { start: DEFAULT_TIP, end: DEFAULT_TIP }
    this.chosen = null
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
    this.closedSet = null
    this.start = null
    this.end = null
    this.tips = { start: DEFAULT_TIP, end: DEFAULT_TIP }
    this.chosen = null
    this.selector.start()
    ctx.dynamicInput.close()
  }

  question(): PromptId | ToolQuestion | null {
    switch (this.state.phase) {
      case "select":
        return this.selector.question()
      case "mode":
        return { id: "closedProfilesMode", enter: "closedProfilesSolid" }
      case "option":
        return "loftOption"
      case "path":
        return this.pathPick.question()
      case "guides":
        return this.guidePick.question()
      case "settings":
        return null
      case "point":
        return this.state.end ? "loftEndPoint" : "loftStartPoint"
      case "continuity":
        return this.state.ends[0] === "start"
          ? "loftStartContinuity"
          : "loftEndContinuity"
      case "bulge":
        return {
          id:
            this.state.ends[0] === "start" ? "loftStartBulge" : "loftEndBulge",
          enter: this.tips[this.state.ends[0]].bulge,
        }
      case "erase":
        return "eraseDefiningObjects"
    }
  }

  defaultOption(): string | null {
    if (this.state.phase === "option") return "Cross"
    if (this.state.phase === "continuity") {
      return this.tips[this.state.ends[0]].continuity
    }
    if (this.state.phase === "erase") return this.settings.erase ? "Yes" : "No"
    return null
  }

  takes(): QuestionInput | null {
    switch (this.state.phase) {
      case "select":
        return this.selector.takes()
      case "path":
        return this.pathPick.takes()
      case "guides":
        return this.guidePick.takes()
      case "settings":
      case "point":
      case "bulge":
        return null
      default:
        return "keyword"
    }
  }

  commandOptions(): readonly CommandOption[] {
    switch (this.state.phase) {
      case "select":
        return this.selector.inMode()
          ? this.selector.commandOptions()
          : [
              { id: "POint" },
              { id: "Join" },
              { id: "MOde" },
              ...this.selector.commandOptions(),
            ]
      case "mode":
        return [{ id: "SOlid" }, { id: "SUrface" }]
      case "option":
        return [
          { id: "Guides" },
          { id: "Path" },
          { id: "Cross" },
          { id: "Settings" },
          ...(this.start || this.end
            ? [{ id: "COntinuity" }, { id: "Bulge" }]
            : []),
          { id: "MOde", hidden: true },
        ]
      case "path":
        return this.pathPick.commandOptions()
      case "guides":
        return this.guidePick.inMode()
          ? this.guidePick.commandOptions()
          : [{ id: "Join" }, ...this.guidePick.commandOptions()]
      case "settings":
      case "point":
      case "bulge":
        return []
      case "continuity":
        return [{ id: "G0" }, { id: "G1" }]
      case "erase":
        return [{ id: "Yes" }, { id: "No" }]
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
        if (id === "POint" && !this.selector.inMode()) {
          const end = this.start !== null || ctx.selection.toArray().length > 0
          this.state = { phase: "point", end }
          this.openPoint(ctx)
          return "continue"
        }
        return this.selector.invokeOption(id, ctx) ? "continue" : "unhandled"
      case "mode":
        if (id !== "SOlid") return "unhandled"
        this.backToSelect(ctx)
        return "continue"
      case "option": {
        const ends = this.ends()
        if ((id === "COntinuity" || id === "Bulge") && ends.length > 0) {
          this.state = {
            phase: id === "Bulge" ? "bulge" : "continuity",
            ids: state.ids,
            ends,
          }
          if (id === "Bulge") this.openBulge(ctx)
          else this.openKeywords(ctx)
          return "continue"
        }
        if (id === "Path") {
          this.askPath(state.ids, ctx)
          return "continue"
        }
        if (id === "Guides") {
          this.askGuides(state.ids, ctx)
          return "continue"
        }
        if (id === "Settings") {
          this.state = { phase: "settings", ids: state.ids }
          ctx.dynamicInput.close()
          ctx.requestRender()
          return "continue"
        }
        if (id !== "Cross") return "unhandled"
        return this.loft(state.ids, ctx) === "asked" ? "continue" : "end"
      }
      case "path":
        return this.pathPick.invokeOption(id, ctx) ? "continue" : "unhandled"
      case "guides":
        return this.guidePick.invokeOption(id, ctx) ? "continue" : "unhandled"
      case "continuity":
        if (id !== "G0" && id !== "G1") return "unhandled"
        this.setTip(state.ends[0], { continuity: id }, ctx)
        return "continue"
      case "settings":
      case "point":
      case "bulge":
        return "unhandled"
      case "erase":
        if (id !== "Yes" && id !== "No") return "unhandled"
        this.settings.erase = id === "Yes"
        this.finish(state.made, id === "Yes" ? state.used : [], ctx)
        return "end"
    }
  }

  onEnter(ctx: ToolContext): boolean {
    const state = this.state
    switch (state.phase) {
      case "select":
        // WHY a start point alone is counted: it is a section (l38, ` 1 cross
        // sections selected` before the refusal), where an empty set says
        // only the refusal.
        if (
          this.start &&
          !this.selector.inMode() &&
          ctx.selection.toArray().length === 0
        ) {
          this.closeSet(ctx)
          return true
        }
        return this.selector.onEnter(ctx)
      case "mode":
        this.backToSelect(ctx)
        return true
      case "option":
        if (this.loft(state.ids, ctx) !== "asked") ctx.endCommand()
        return true
      case "path":
        if (this.pathPick.inMode()) return this.pathPick.onEnter(ctx)
        // Enter ends LOFT, nothing made (l97).
        return false
      case "guides":
        // With none, Enter ends LOFT, nothing made (l117).
        return this.guidePick.onEnter(ctx)
      case "settings":
      case "point":
        return true
      case "continuity":
        this.setTip(state.ends[0], {}, ctx)
        return true
      case "bulge":
        return false
      case "erase":
        this.finish(state.made, this.settings.erase ? state.used : [], ctx)
        ctx.endCommand()
        return true
    }
  }

  answerTyped(text: string, ctx: ToolContext): boolean {
    if (this.state.phase === "path") return this.pathPick.answerTyped(text, ctx)
    if (this.state.phase === "guides") {
      return this.guidePick.answerTyped(text, ctx)
    }
    return this.state.phase === "select" && this.selector.answerTyped(text, ctx)
  }

  cycleLasso(ctx: ToolContext): boolean {
    return this.state.phase === "select" && this.selector.cycleLasso(ctx)
  }

  wantsSnap(): boolean {
    if (this.state.phase === "point") return true
    if (this.state.phase === "path") return this.pathPick.wantsSnap()
    if (this.state.phase === "guides") return this.guidePick.wantsSnap()
    return this.state.phase === "select" && this.selector.wantsSnap()
  }

  onPointerMove(input: PointerInput, ctx: ToolContext): void {
    this.lastScreen = input.screen
    if (this.state.phase === "select") this.selector.onPointerMove(input, ctx)
    else if (this.state.phase === "path")
      this.pathPick.onPointerMove(input, ctx)
    else if (this.state.phase === "guides")
      this.guidePick.onPointerMove(input, ctx)
    else ctx.dynamicInput.setPosition(input.screen)
  }

  onPointerDown(input: PointerInput, ctx: ToolContext): void {
    if (this.state.phase === "select") this.selector.onPointerDown(input, ctx)
    else if (this.state.phase === "path")
      this.pathPick.onPointerDown(input, ctx)
    else if (this.state.phase === "guides")
      this.guidePick.onPointerDown(input, ctx)
    else if (this.state.phase === "point" && input.button === 0) {
      this.takePoint(input.point, ctx)
    }
  }

  onPointerUp(input: PointerInput, ctx: ToolContext): void {
    if (this.state.phase === "select") this.selector.onPointerUp(input, ctx)
    else if (this.state.phase === "path") this.pathPick.onPointerUp(input, ctx)
    else if (this.state.phase === "guides")
      this.guidePick.onPointerUp(input, ctx)
  }

  /** The set's rollover while it is picked; the solid AutoCAD previews (desktop d02, behind the dialog too) is not built. */
  buildOverlay(ctx: ToolContext): ScenePrimitive[] {
    if (this.state.phase === "path") return this.pathPick.buildOverlay(ctx)
    if (this.state.phase === "guides") return this.guidePick.buildOverlay(ctx)
    return this.state.phase === "select" ? this.selector.buildOverlay(ctx) : []
  }

  /**
   * Which kind a find must match: the set's sections', or with none in it
   * the newest section found, which AutoCAD judges the rest by (l26: a line
   * drawn after two circles keeps them out; l32, l33: one drawn before
   * them is kept out).
   */
  private decide(ids: readonly EntityId[], ctx: ToolContext): void {
    const closedOf = (id: EntityId): boolean | null => {
      const entity = ctx.document.get(id)
      const section = entity ? loftSectionOf(entity) : null
      return section === null ? null : section !== "open"
    }
    const held = ctx.selection
      .toArray()
      .map(closedOf)
      .find((closed) => closed !== null)
    if (held !== undefined && held !== null) {
      this.closedSet = held
      return
    }
    const order = new Map(
      ctx.document.getEntities().map((e, i) => [e.id, i] as const)
    )
    const newest = [...ids]
      .filter((id) => closedOf(id) !== null)
      .sort((a, b) => (order.get(b) ?? 0) - (order.get(a) ?? 0))[0]
    this.closedSet = newest === undefined ? null : closedOf(newest)
  }

  /**
   * Why `entity` cannot join the set: no section at all, open after a start
   * point (l38), closed after one with LOFTPARAM's Close (l154), or against
   * closed ones; null when it can.
   */
  private refusal(entity: Entity, ctx: ToolContext): MessageId | null {
    const section = loftSectionOf(entity)
    if (section === null) return "loftInvalidType"
    if (this.start && section === "open") return "loftPointClosed"
    if (this.start && this.closes(ctx)) return "loftPointClosedOption"
    if (this.closedSet === null) return null
    return (section !== "open") === this.closedSet ? null : "loftOpenOrClosed"
  }

  private backToSelect(ctx: ToolContext): void {
    this.state = { phase: "select" }
    ctx.dynamicInput.close()
    ctx.requestRender()
  }

  /**
   * The set closed, in the order picked, a point counting as a section (l04:
   * one section ends the command). An end point with nothing closed to reach
   * says why, before the count and after it (l39, l40).
   */
  private closeSet(ctx: ToolContext): void {
    const ids = ctx.selection.toArray()
    ctx.selection.clear()
    this.closedSet = null
    const trouble = this.pointTrouble(ids, ctx)
    if (trouble && this.end) ctx.report(ctx.text.message(trouble), "error")
    const count = ids.length + this.ends().length
    ctx.report(ctx.text.message("loftSelected", { count }))
    if (count < 2) {
      ctx.report(ctx.text.message("loftTwoProfiles"), "error")
      ctx.endCommand()
      return
    }
    if (trouble) ctx.report(ctx.text.message(trouble), "error")
    this.state = { phase: "option", ids }
    this.openKeywords(ctx)
  }

  /** The points given, start first. */
  private ends(): ("start" | "end")[] {
    return [
      ...(this.start ? ["start" as const] : []),
      ...(this.end ? ["end" as const] : []),
    ]
  }

  /**
   * Why the points cannot be lofted to: no curve at all (l40), open ones
   * (l39), or Close set, in LOFTPARAM or the dialog (l155, desktop loft/d02).
   */
  private pointTrouble(
    ids: readonly EntityId[],
    ctx: ToolContext
  ): MessageId | null {
    if (!this.start && !this.end) return null
    const sections = ids.map((id) => {
      const entity = ctx.document.get(id)
      return entity ? loftSectionOf(entity) : null
    })
    if (sections.length === 0) return "loftNeedsCurve"
    if (sections.some((s) => s === "open")) return "loftPointClosed"
    return this.closes(ctx) ? "loftPointClosedOption" : null
  }

  /** Whether the loft is to close, by LOFTPARAM's Close or the dialog's. */
  private closes(ctx: ToolContext): boolean {
    return (this.law(ctx).param & 8) !== 0
  }

  private takePoint(point: Vec3, ctx: ToolContext): void {
    const state = this.state
    if (state.phase !== "point") return
    ctx.dynamicInput.close()
    if (state.end) {
      this.end = point
      this.state = { phase: "select" }
      this.closeSet(ctx)
      return
    }
    this.start = point
    // WHY said at once: LOFTPARAM's Close takes no point (l154).
    if (this.closes(ctx)) {
      ctx.report(ctx.text.message("loftPointClosedOption"), "error")
    }
    this.backToSelect(ctx)
  }

  /** One of COntinuity's or Bulge magnitude's answers, then the end's or back to the options. */
  private setTip(
    which: "start" | "end",
    change: Partial<LoftTip>,
    ctx: ToolContext
  ): void {
    const state = this.state
    if (state.phase !== "continuity" && state.phase !== "bulge") return
    this.tips = { ...this.tips, [which]: { ...this.tips[which], ...change } }
    const ends = state.ends.slice(1)
    if (ends.length === 0) {
      this.state = { phase: "option", ids: state.ids }
      this.openKeywords(ctx)
      return
    }
    this.state = { ...state, ends }
    if (state.phase === "bulge") this.openBulge(ctx)
    else this.openKeywords(ctx)
  }

  private openPoint(ctx: ToolContext): void {
    const prompt =
      this.state.phase === "point" && this.state.end
        ? "loftEndPoint"
        : "loftStartPoint"
    ctx.dynamicInput.open({
      fields: [{ id: "point", prompt, kind: "coordinate" }],
      commit: () => {},
      commitRaw: (commitCtx) => {
        const text = commitCtx.dynamicInput.getText("point").trim()
        // WHY Enter asks again: the point is not optional (AllowNone false, l35).
        if (text === "") return true
        const point = parseCoordinate(text, {
          lastPoint: commitCtx.lastPoint,
          relativeByDefault: false,
          ucs: commitCtx.ucs,
          elevation: commitCtx.elevation,
        })
        if (!point) return false
        this.takePoint(point, commitCtx)
        return true
      },
    })
    ctx.dynamicInput.setPosition(this.lastScreen ?? { x: 0, y: 0 })
    ctx.requestRender()
  }

  private openBulge(ctx: ToolContext): void {
    const state = this.state
    if (state.phase !== "bulge") return
    const which = state.ends[0]
    ctx.dynamicInput.open({
      fields: [
        {
          id: "bulge",
          prompt: which === "start" ? "loftStartBulge" : "loftEndBulge",
          kind: "distance",
        },
      ],
      commit: (values, commitCtx) => {
        const bulge = values.bulge
        if (!Number.isFinite(bulge)) return
        if (bulge < 0) {
          commitCtx.report(
            commitCtx.text.message("valueMustBePositive"),
            "error"
          )
          return
        }
        this.setTip(which, { bulge }, commitCtx)
      },
    })
    ctx.dynamicInput.setDefault("bulge", this.tips[which].bulge)
    ctx.dynamicInput.setPosition(this.lastScreen ?? { x: 0, y: 0 })
    ctx.requestRender()
  }

  private askGuides(ids: readonly EntityId[], ctx: ToolContext): void {
    this.state = { phase: "guides", ids }
    this.guidePick.start()
    ctx.dynamicInput.close()
    ctx.requestRender()
  }

  /** ACIS's code for each guide found that the loft cannot take, as its preview fails (l115, l116, l127, l131, l135, l136). */
  private sayGuideCodes(ids: readonly EntityId[], ctx: ToolContext): void {
    const state = this.state
    if (state.phase !== "guides") return
    // WHY none with Ruled: the loft ignores its guides, even one short of a
    // section (l148: no code, the cylinder made).
    if (ctx.document.getSettings().loftNormals === 0) return
    for (const id of ids) {
      if (ctx.selection.has(id)) continue
      const entity = ctx.document.get(id)
      const code = entity ? this.guideCode(entity, state.ids, ctx) : null
      if (code !== null) {
        ctx.report(
          ctx.text.message("modelingErrorCode", { code: String(code) }),
          "error"
        )
      }
    }
  }

  /**
   * The code ACIS gives a guide it cannot loft with: a section or a closed
   * curve 114083 (l116, l127), a corner 114037 (l135), one missing a
   * section 114036 (l131, l132), one leaving the sections along their
   * plane 114011 (l136); null for one it takes, or one this kernel cannot
   * read (a polyline of several pieces running smooth, a spline-fit one).
   */
  private guideCode(
    entity: Entity,
    ids: readonly EntityId[],
    ctx: ToolContext
  ): number | null {
    if (ids.includes(entity.id)) return 114083
    const path = sweepPathOf(entity)
    if (path === null || path === "type" || path === "later") return null
    if (path.closed) return 114083
    const pieces = path.pieces
    if (pieces.length > 1) {
      const turns = pieces.some(
        (p, i) =>
          i > 0 &&
          length3(sub3(pieceTangent(pieces[i - 1], 1), pieceTangent(p, 0))) >
            KINK
      )
      return turns ? 114037 : null
    }
    const refusal = this.guided(ids, entity, ctx)?.refusal
    return refusal === "misses" ? 114036 : refusal === "flat" ? 114011 : null
  }

  /** The solid along the guide `guide` through the sections `ids`; null where they are no shapes the kernel lofts along a guide. */
  private guided(
    ids: readonly EntityId[],
    guide: Entity,
    ctx: ToolContext
  ): ReturnType<typeof loftAlongGuideBrep> | null {
    const path = loftPathOf(guide)
    if (typeof path === "string") return null
    const entities = ids.map((id) => ctx.document.get(id))
    const sections: LoftSection[] = []
    for (const entity of entities) {
      const section = entity ? loftSectionOf(entity) : null
      if (!section || section === "open" || section === "later") return null
      sections.push(section)
    }
    const profile = entities[0] ? sweepProfile(entities[0]) : null
    if (!profile || typeof profile === "string") return null
    return loftAlongGuideBrep(profile, sections, path)
  }

  /**
   * The guides closed: a section among them says so and ends (l116); a
   * guide the loft cannot take says its code again and the last line
   * (l115); else the loft along them.
   */
  private closeGuides(ctx: ToolContext): void {
    const state = this.state
    if (state.phase !== "guides") return
    const guides = ctx.selection
      .toArray()
      .map((id) => ctx.document.get(id))
      .filter((e): e is Entity => e !== undefined)
    ctx.selection.clear()
    this.state = { phase: "select" }
    if (guides.some((g) => state.ids.includes(g.id))) {
      ctx.report(ctx.text.message("loftSectionAsGuide"), "error")
      ctx.endCommand()
      return
    }
    const ruled = ctx.document.getSettings().loftNormals === 0
    const code = ruled
      ? undefined
      : guides
          .map((g) => this.guideCode(g, state.ids, ctx))
          .find((c) => c !== null)
    if (code !== undefined && code !== null) {
      ctx.report(
        [
          ctx.text.message("modelingErrorCode", { code: String(code) }),
          ctx.text.message("loftInvalid"),
        ].join("\n"),
        "error"
      )
      ctx.endCommand()
      return
    }
    if (this.loft(state.ids, ctx, null, guides) !== "asked") ctx.endCommand()
  }

  private askPath(ids: readonly EntityId[], ctx: ToolContext): void {
    this.state = { phase: "path", ids }
    this.pathPick.start()
    ctx.dynamicInput.close()
    ctx.requestRender()
  }

  /**
   * The path picked: a section, or no curve, ends the command saying so
   * (l95, l109); else the loft runs along it.
   */
  private takePath(entity: Entity, ctx: ToolContext): void {
    const state = this.state
    if (state.phase !== "path") return
    const refusal: MessageId | null = state.ids.includes(entity.id)
      ? "loftSectionAsPath"
      : loftPathOf(entity) === "type"
        ? "loftPathType"
        : null
    if (refusal) {
      this.state = { phase: "select" }
      ctx.report(ctx.text.message(refusal), "error")
      ctx.endCommand()
      return
    }
    if (this.loft(state.ids, ctx, entity) !== "asked") ctx.endCommand()
  }

  /**
   * The solid through the sections, by the drawing's LOFTNORMALS and
   * LOFTPARAM, along `pathObject` when one was picked: made, DELOBJ's
   * question asked, or said it cannot be.
   */
  private loft(
    ids: readonly EntityId[],
    ctx: ToolContext,
    pathObject: Entity | null = null,
    guides: readonly Entity[] = []
  ): "made" | "asked" | "failed" {
    const { normals, param, tips } = this.law(ctx)
    const trouble = this.pointTrouble(ids, ctx)
    if (trouble) ctx.report(ctx.text.message(trouble), "error")
    // WHY twice from the dialog: its Close fails the preview first (d02).
    if (trouble === "loftPointClosedOption" && this.chosen) {
      ctx.report(ctx.text.message(trouble), "error")
    }
    const sections: LoftSection[] = []
    if (this.start) sections.push({ kind: "point", point: this.start })
    for (const id of ids) {
      const entity = ctx.document.get(id)
      const section = entity ? loftSectionOf(entity) : null
      if (section && section !== "open" && section !== "later") {
        sections.push(section)
      }
    }
    // WHY LOFTNORMALS' Ruled along a path too: the path rules it (l90), where
    // Normal to and the draft angles change the solid (l106, not built).
    const path: LoftPath | "later" | "type" | null = pathObject
      ? loftPathOf(pathObject)
      : null
    const law = normals === 0 ? "ruled" : normals === 1 ? "smooth" : null
    const options: LoftOptions | null =
      law && (param & 8) === 0
        ? {
            law,
            noTwist: (param & 1) !== 0,
            alignDirection: (param & 2) !== 0,
            simplify: (param & 4) !== 0,
            startTip: tips.start,
            endTip: tips.end,
          }
        : null
    if (this.end) sections.push({ kind: "point", point: this.end })
    const whole =
      options && !trouble && sections.length === ids.length + this.ends().length
    // WHY Ruled with guides lofts through the sections alone: AutoCAD's
    // does (l142: a cylinder straight up, l144: the cone), and every law
    // from Smooth Fit to Draft angles carries a shape along one guide alike
    // (l143), where a point or Close is not probed with one.
    const guided =
      guides.length > 0 && law !== "ruled"
        ? guides.length === 1 &&
          !this.start &&
          !this.end &&
          (param & 8) === 0 &&
          !trouble
          ? this.guided(ids, guides[0], ctx)
          : null
        : undefined
    const made =
      guided !== undefined
        ? guided
        : !whole
          ? null
          : path === null
            ? loftBrep(sections, options)
            : typeof path === "string"
              ? null
              : loftAlongBrep(sections, path)
    if (!made?.brep) {
      this.state = { phase: "select" }
      ctx.dynamicInput.close()
      // ACIS's code, twice, as the preview and the loft each fail (l77, l107).
      const code =
        made?.refusal === "misses"
          ? 114024
          : made?.refusal === "order"
            ? 114026
            : null
      const error = code
        ? ctx.text.message("modelingErrorCode", { code: String(code) })
        : null
      ctx.report(
        [
          ...(error ? [error, error] : []),
          ctx.text.message("loftInvalid"),
        ].join("\n"),
        "error"
      )
      return "failed"
    }
    const solid = withCurrentProperties(
      createSweptSolid(
        made.brep,
        {
          kind: "loft",
          sections: sections.length,
          ...(pathObject ? { path: true as const } : {}),
          ...(guides.length > 0 ? { guides: guides.length } : {}),
        },
        ctx.document.getCurrentLayerId()
      ),
      ctx
    )
    // DELOBJ 2 and 3 erase the path and the guides too, 1 keeps them (l98,
    // l129, l130, l146), as SWEEP's path.
    const delobj = Math.abs(this.settings.delobj)
    const kept = [
      ...(pathObject ? [pathObject.id] : []),
      ...guides.map((g) => g.id),
    ]
    const used = delobj === 0 ? [] : delobj >= 2 ? [...ids, ...kept] : [...ids]
    if (this.settings.delobj < 0) {
      this.state = { phase: "erase", made: solid, used }
      this.openKeywords(ctx)
      return "asked"
    }
    this.finish(solid, used, ctx)
    return "made"
  }

  /**
   * LOFTNORMALS, LOFTPARAM and the ends' continuity and bulge this loft
   * takes: the Loft Settings dialog's OK, which writes no variable (desktop
   * loft/d01: Normal to the start made LOFTNORMALS 2's 5069.8203 with
   * LOFTNORMALS still 1; draft angles 30 and 60, magnitudes 1 and 2, the
   * console's 3813.5219 with LOFTANG1 and LOFTMAG1 untouched), else the
   * drawing's and COntinuity's and Bulge magnitude's. G2 at a point lofts
   * as G1 (desktop loft/d02: 2565.762225594191 either way, the same area).
   */
  private law(ctx: ToolContext): {
    normals: number
    param: number
    tips: { start: LoftTip; end: LoftTip }
  } {
    const settings = ctx.document.getSettings()
    const chosen = this.chosen
    if (!chosen) {
      return {
        normals: settings.loftNormals,
        param: settings.loftParam,
        tips: this.tips,
      }
    }
    const normals =
      chosen.surface === "ruled"
        ? 0
        : chosen.surface === "smooth"
          ? 1
          : chosen.surface === "draft"
            ? 6
            : 2 + LOFT_NORMALS_TO.indexOf(chosen.normalTo)
    const param =
      (settings.loftParam & ~24) |
      (chosen.close ? 8 : 0) |
      (chosen.close && chosen.periodic ? 16 : 0)
    const tip = (
      at: boolean,
      continuity: LoftSettings["startContinuity"],
      bulge: number,
      run: LoftTip
    ): LoftTip =>
      !at ? run : { continuity: continuity === "G2" ? "G1" : continuity, bulge }
    const start = tip(
      this.start !== null,
      chosen.startContinuity,
      chosen.startBulge,
      this.tips.start
    )
    const end = tip(
      this.end !== null,
      chosen.endContinuity,
      chosen.endBulge,
      this.tips.end
    )
    return { normals, param, tips: { start, end } }
  }

  /**
   * The Loft Settings dialog while Settings shows it: what it opens on, the
   * drawing's variables and the run's continuity and bulge where an end is a
   * point (G0 and 0 shown where none is, desktop loft/d01), null otherwise.
   */
  settingsDialog(ctx: ToolContext): LoftSettingsDialog | null {
    const state = this.state
    if (state.phase !== "settings") return null
    const settings = ctx.document.getSettings()
    const normals = settings.loftNormals
    const degrees = (radians: number) => (radians * 180) / Math.PI
    return {
      settings: {
        surface:
          normals === 0
            ? "ruled"
            : normals === 1
              ? "smooth"
              : normals === 6
                ? "draft"
                : "normal",
        // WHY All cross sections off Normal to: the list shows it so (d01).
        normalTo:
          normals >= 2 && normals <= 5 ? LOFT_NORMALS_TO[normals - 2] : "all",
        startAngle: degrees(settings.loftAngle1),
        endAngle: degrees(settings.loftAngle2),
        startMagnitude: settings.loftMagnitude1,
        endMagnitude: settings.loftMagnitude2,
        startContinuity: this.start ? this.tips.start.continuity : "G0",
        endContinuity: this.end ? this.tips.end.continuity : "G0",
        startBulge: this.start ? this.tips.start.bulge : 0,
        endBulge: this.end ? this.tips.end.bulge : 0,
        close: (settings.loftParam & 8) !== 0,
        periodic: (settings.loftParam & 16) !== 0,
      },
      // WHY a point counts: a section (l38), for Close's three too (d02).
      canClose: state.ids.length + this.ends().length >= 3,
      tips: { start: this.start !== null, end: this.end !== null },
      anglePrecision: settings.anglePrecision,
    }
  }

  /**
   * The Loft Settings dialog's answer: OK (`choice`) lofts through the
   * sections with it and ends LOFT, as the desktop's does (d01: the sections
   * erased by DELOBJ, `Command:` next); Cancel (null) asks the options again.
   */
  answerSettings(
    choice: LoftSettings | null,
    ctx: ToolContext
  ): CommandOptionOutcome {
    const state = this.state
    if (state.phase !== "settings") return "unhandled"
    if (choice === null) {
      this.state = { phase: "option", ids: state.ids }
      this.openKeywords(ctx)
      return "continue"
    }
    this.chosen = choice
    return this.loft(state.ids, ctx) === "asked" ? "continue" : "end"
  }

  private finish(
    made: Entity,
    erase: readonly EntityId[],
    ctx: ToolContext
  ): void {
    this.state = { phase: "select" }
    ctx.dynamicInput.close()
    ctx.execute(
      erase.length > 0
        ? new ReplaceEntitiesCommand(erase, [made])
        : new AddEntitiesCommand([made])
    )
  }

  private openKeywords(ctx: ToolContext): void {
    ctx.dynamicInput.open({ fields: [], commit: () => {} })
    ctx.requestRender()
  }
}
