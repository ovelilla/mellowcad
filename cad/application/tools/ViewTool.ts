import { Vec2 } from "../../geometry/Vec2"
import { Vec3, zOf } from "../../geometry/Vec3"
import { ucsFromAxes } from "../../domain/ucs"
import { DocumentSettings, NamedView } from "../../domain/units"
import { matchesWildcard } from "../../shared/wildcard"
import { ScenePrimitive } from "../../scene/types"
import { THEME } from "../../scene/theme"
import { UpdateSettingsCommand } from "../commands/settingsCommands"
import {
  isCoordinateExpression,
  parseCoordinate,
} from "../input/coordinateInput"
import { VIEW_PRESETS, ViewPreset, lookFrom } from "./viewPresets"
import { ORTHOGRAPHIC_OPTIONS, findNamed, ucsChange } from "./UcsTool"
import type { PromptId } from "../../locales/types"
import {
  CommandOption,
  CommandOptionOutcome,
  PointerInput,
  QuestionInput,
  Tool,
  ToolContext,
  ToolQuestion,
} from "./Tool"

/** Window's first corner: in the view frame, and the pixel it was given at, where the cursor starts. */
interface Corner {
  readonly view: Vec2
  readonly screen: Vec2
}

type ViewState =
  | { readonly phase: "option" }
  | { readonly phase: "orthographic" }
  | { readonly phase: "list" }
  | { readonly phase: "delete" }
  | { readonly phase: "restore" }
  | { readonly phase: "save"; readonly window: boolean }
  | { readonly phase: "replace"; readonly name: string }
  | { readonly phase: "first"; readonly name: string }
  | {
      readonly phase: "opposite"
      readonly name: string
      readonly first: Corner
      readonly cursor: Vec2
    }

type NamePhase = "list" | "delete" | "restore" | "save"

const ORTHOGRAPHIC: readonly ViewPreset[] = [
  "Top",
  "Bottom",
  "Front",
  "BAck",
  "Left",
  "Right",
]
const ISOMETRIC: readonly ViewPreset[] = ["SWiso", "SEiso", "NEiso", "NWiso"]

/**
 * The first prompt's words that open what is not built here: listed or
 * declared (Categorize, lAyer and Ucs are declared unlisted, view/p315), and
 * refused as any word is (p321–p323).
 */
const UNBUILT = ["sEttings", "Categorize", "lAyer", "Ucs"]

/**
 * A character no view name holds: AutoCAD refuses `A<B`, `V*` and a quote
 * with `Invalid view name.` (view/p373, p376, p385), as a UCS name.
 */
const INVALID_NAME = /[\\<>/?":;*|,=`]/

/** AutoCAD's longest symbol name. */
const MAX_NAME = 255

/** A unit direction's components, apart by rounding only. */
const SAME_DIRECTION = 1e-9

/**
 * AutoCAD's -VIEW, which VIEW runs too (its View Manager is not built): the
 * named views and the preset ones. The first prompt lists
 * `[?/Delete/Orthographic/Restore/Save/sEttings/Window]` and answers the
 * preset names AutoCAD's own menus type there (`_-VIEW _SWISO`) without
 * listing them. A preset fits the drawing's extents; an orthographic one also
 * aligns the UCS's XY plane with the screen, as UCSORTHO's initial 1 does,
 * from the WCS (UCSBASE's initial value), and names it as UCS orthoGraphic
 * does (`*FRONT*`, view/p304–p309).
 *
 * The named views are the drawing's VIEW table (`namedViews`): Save keeps the
 * view shown with the UCS (UCSVIEW 1) and the visual style, Window a window of
 * it with no UCS, Restore brings back what was kept, Delete and `?` take
 * wild cards. It works in the WCS, the presets' reference.
 */
export class ViewTool implements Tool {
  readonly id = "view"
  readonly inWorld = true
  readonly changesView = true

  private state: ViewState = { phase: "option" }
  private lastScreen: Vec2 | null = null

  onActivate(ctx: ToolContext): void {
    ctx.setCursor("crosshair")
    this.ask({ phase: "option" }, ctx)
  }

  onDeactivate(ctx: ToolContext): void {
    this.state = { phase: "option" }
    ctx.dynamicInput.close()
  }

  onPointerMove(input: PointerInput, ctx: ToolContext): void {
    this.lastScreen = input.screen
    ctx.dynamicInput.setPosition(input.screen)
    if (this.state.phase === "opposite") {
      this.state = { ...this.state, cursor: input.screen }
      ctx.requestRender()
    }
  }

  onPointerDown(input: PointerInput, ctx: ToolContext): void {
    if (input.button !== 0) return
    const state = this.state
    const corner = {
      view: ctx.viewport.screenToView(input.screen),
      screen: input.screen,
    }
    if (state.phase === "first") this.enterOpposite(state.name, corner, ctx)
    else if (state.phase === "opposite") {
      this.saveWindow(state.name, state.first, corner, ctx)
    }
  }

  onEnter(ctx: ToolContext): boolean {
    switch (this.state.phase) {
      case "option":
        return false
      case "orthographic":
        if (this.show("Top", ctx)) ctx.endCommand()
        return true
      // A window's corners take no Enter (view/p387).
      case "first":
      case "opposite":
        this.refuseCorner(ctx)
        return true
      default:
        return false
    }
  }

  wantsSnap(): boolean {
    return false
  }

  /**
   * Two keyword prompts of their own, as their keywords are spelled apart:
   * the first one's hidden `RIght`, Orthographic's `Right`.
   */
  question(): PromptId | ToolQuestion {
    const state = this.state
    switch (state.phase) {
      case "option":
        return "viewOption"
      case "orthographic":
        return "viewOrthographic"
      case "list":
        return { id: "viewListNames", enter: { name: "*" }, takesSpaces: true }
      case "delete":
        return { id: "viewDeleteNames", takesSpaces: true }
      case "restore":
        return { id: "viewRestoreName", takesSpaces: true }
      case "save":
        return { id: "viewSaveName", takesSpaces: true }
      // WHY no keyword list: AutoCAD's yes-or-no question lists none, and
      // writes its default as the letter (view/p370).
      case "replace":
        return {
          id: "viewReplace",
          enter: { name: "N" },
          values: { name: state.name },
        }
      case "first":
        return "specifyFirstCorner"
      case "opposite":
        return "specifyOppositeCorner"
    }
  }

  defaultOption(): string | null {
    return this.state.phase === "orthographic" ? "Top" : null
  }

  /** As AutoCAD 2027's console refuses them (view/p370, p387). */
  takes(): QuestionInput | null {
    switch (this.state.phase) {
      case "replace":
        return { refusal: "yesOrNoPlease" }
      case "first":
      case "opposite":
        return { refusal: "invalidWindowSpecification" }
      default:
        return null
    }
  }

  commandOptions(): readonly CommandOption[] {
    switch (this.state.phase) {
      case "orthographic":
        return ORTHOGRAPHIC.map((id) => ({ id }))
      case "option":
        return [
          { id: "?" },
          { id: "Delete" },
          { id: "Orthographic" },
          { id: "Restore" },
          { id: "Save" },
          { id: "sEttings" },
          { id: "Window" },
          ...["Categorize", "lAyer", "Ucs"].map((id) => ({
            id,
            hidden: true as const,
          })),
          ...[...ORTHOGRAPHIC, ...ISOMETRIC].map((id) => ({
            id,
            hidden: true as const,
          })),
        ]
      case "replace":
        return [
          { id: "Yes", hidden: true },
          { id: "No", hidden: true },
        ]
      default:
        return []
    }
  }

  invokeOption(id: string, ctx: ToolContext): CommandOptionOutcome {
    const state = this.state
    if (state.phase === "replace") {
      if (id === "Yes") {
        this.save(this.current(state.name, ctx), ctx, true)
        return "end"
      }
      // No ends -VIEW with nothing saved, as UCS's does.
      return id === "No" ? "end" : "unhandled"
    }
    if (state.phase === "option") {
      if (UNBUILT.includes(id)) return "unhandled"
      const next: Partial<Record<string, ViewState>> = {
        "?": { phase: "list" },
        Delete: { phase: "delete" },
        Orthographic: { phase: "orthographic" },
        Restore: { phase: "restore" },
        Save: { phase: "save", window: false },
        Window: { phase: "save", window: true },
      }
      const opened = next[id]
      if (opened) {
        this.ask(opened, ctx)
        return "continue"
      }
    }
    if (
      (state.phase !== "option" && state.phase !== "orthographic") ||
      !(id in VIEW_PRESETS)
    ) {
      return "unhandled"
    }
    return this.show(id as ViewPreset, ctx) ? "end" : "continue"
  }

  buildOverlay(ctx: ToolContext): ScenePrimitive[] {
    const state = this.state
    if (state.phase !== "opposite") return []
    // Where the first corner is now: a wheel zoom between the corners moves it.
    const { viewport } = ctx
    const a = viewport.worldToScreen(viewport.viewToWorld(state.first.view))
    const b = state.cursor
    return [
      {
        kind: "rect",
        min: { x: Math.min(a.x, b.x), y: Math.min(a.y, b.y) },
        width: Math.abs(b.x - a.x),
        height: Math.abs(b.y - a.y),
        stroke: { color: THEME.rubberBand, width: 1 },
      },
    ]
  }

  private show(preset: ViewPreset, ctx: ToolContext): boolean {
    // Every view here regenerates, the one already shown too (view/p350),
    // which a transparent -VIEW cannot (p324, p334).
    if (ctx.runsTransparently()) {
      ctx.report(ctx.text.message("requiresRegen"))
      return true
    }
    if (!lookFrom(VIEW_PRESETS[preset], ctx)) return false
    ctx.regenerate()
    if (!ORTHOGRAPHIC.includes(preset)) return true
    const ucs = ucsFromAxes(
      { x: 0, y: 0, z: 0 },
      ctx.viewport.right,
      ctx.viewport.up
    )
    // An orthographic view puts ELEVATION back to 0, as UCS World does; an
    // iso view keeps it (probes ucs/p400, p403).
    const patch =
      ucs &&
      ucsChange(
        ctx.document.getSettings(),
        ucs,
        null,
        ORTHOGRAPHIC_OPTIONS[preset],
        { resetsElevation: true }
      )
    if (patch) ctx.execute(new UpdateSettingsCommand(patch))
    return true
  }

  private ask(state: ViewState, ctx: ToolContext): void {
    this.state = state
    switch (state.phase) {
      case "list":
      case "delete":
      case "restore":
      case "save":
        this.openNameField(state.phase, ctx)
        break
      case "first":
      case "opposite":
        ctx.dynamicInput.open({
          fields: [
            {
              id: "point",
              prompt:
                state.phase === "first"
                  ? "specifyFirstCorner"
                  : "specifyOppositeCorner",
              kind: "coordinate",
            },
          ],
          commit: () => {},
          commitRaw: (commitCtx) => this.commitCorner(commitCtx),
        })
        break
      default:
        ctx.dynamicInput.open({ fields: [], commit: () => {} })
    }
    ctx.dynamicInput.setPosition(this.lastScreen ?? { x: 0, y: 0 })
    ctx.requestRender()
  }

  private openNameField(phase: NamePhase, ctx: ToolContext): void {
    const prompt: PromptId =
      phase === "list"
        ? "viewListNames"
        : phase === "delete"
          ? "viewDeleteNames"
          : phase === "restore"
            ? "viewRestoreName"
            : "viewSaveName"
    ctx.dynamicInput.open({
      fields: [{ id: "name", prompt, kind: "text" }],
      commit: () => {},
      commitRaw: (commitCtx) => {
        this.answerName(
          commitCtx.dynamicInput.getText("name").trim(),
          commitCtx
        )
        return true
      },
    })
  }

  private answerName(typed: string, ctx: ToolContext): void {
    const state = this.state
    const table = ctx.document.getSettings().namedViews
    switch (state.phase) {
      case "list":
        listNamedViews(typed === "" ? "*" : typed, ctx)
        return ctx.endCommand()
      case "delete": {
        // Enter deletes nothing and says nothing (view/p378).
        if (typed === "") return ctx.endCommand()
        const patterns = typed.split(",").map((part) => part.trim())
        const keep = table.filter(
          (view) =>
            !patterns.some(
              (pattern) => pattern !== "" && matchesWildcard(view.name, pattern)
            )
        )
        // Deleted silently; none matching is said (view/p319, p377).
        if (keep.length < table.length) {
          ctx.execute(new UpdateSettingsCommand({ namedViews: keep }))
        } else {
          ctx.report(ctx.text.message("noMatchingViewNames"))
        }
        return ctx.endCommand()
      }
      case "restore": {
        if (typed === "") return ctx.endCommand()
        // A wild card is no name: refused before it is looked up (view/p376).
        if (!validName(typed)) {
          ctx.report(ctx.text.message("invalidViewName"), "error")
          return this.ask({ phase: "restore" }, ctx)
        }
        const view = findView(table, typed)
        if (!view) {
          ctx.report(ctx.text.message("viewNotFound", { name: typed }), "error")
          return this.ask({ phase: "restore" }, ctx)
        }
        this.restore(view, ctx)
        return ctx.endCommand()
      }
      case "save": {
        // Enter saves nothing (view/p372).
        if (typed === "") return ctx.endCommand()
        if (!validName(typed)) {
          ctx.report(ctx.text.message("invalidViewName"), "error")
          return this.ask(state, ctx)
        }
        // Window replaces a view of the name without asking (view/p387).
        if (state.window) return this.ask({ phase: "first", name: typed }, ctx)
        if (findView(table, typed)) {
          return this.ask({ phase: "replace", name: typed }, ctx)
        }
        this.save(this.current(typed, ctx), ctx, true)
        return ctx.endCommand()
      }
      default:
        return
    }
  }

  /** The view shown, with the UCS and the visual style, as Save keeps it. */
  private current(name: string, ctx: ToolContext): NamedView {
    const { viewport } = ctx
    const settings = ctx.document.getSettings()
    const scale = viewport.scale
    const middle = { x: viewport.width / 2, y: viewport.height / 2 }
    return {
      name,
      center: viewport.screenToFacing(middle),
      height: viewport.height / scale,
      width: viewport.width / scale,
      direction: viewport.direction,
      right: viewport.right,
      ucs: {
        ucs: settings.ucs,
        name: settings.ucsName,
        orthographic: settings.ucsOrthographic,
      },
      visualStyle: settings.visualStyle,
    }
  }

  /**
   * Keeps `view` in the table; one of its name, whatever its case, is
   * replaced in its place, keeping the name as stored (view/p371: `aBC` over
   * `Abc` lists `"Abc"`). A view saved with the UCS says so (p317).
   */
  private save(view: NamedView, ctx: ToolContext, withUcs: boolean): void {
    const table = ctx.document.getSettings().namedViews
    const stored = findView(table, view.name)
    const entry = { ...view, name: stored?.name ?? view.name }
    ctx.execute(
      new UpdateSettingsCommand({
        namedViews: stored
          ? table.map((old) => (old === stored ? entry : old))
          : [...table, entry],
      })
    )
    if (withUcs) ctx.report(ctx.text.message("viewUcsSaved"))
  }

  /**
   * Brings `view` back: its line of sight and twist, its centre, its height
   * and width fitted in the window (view/p382: 50 by 20 shows 28.3209 high
   * in a 942 by 534 window), its UCS by the name it had, while a UCS of that
   * name is still saved, and its visual style — but a 3D one leaves 2D
   * Wireframe as it is (solid-inquiry/p214, p217; desktop view/d10). A view
   * that turns the line of sight or the twist regenerates (view/p380, p386);
   * transparently it cannot, and changes nothing (p383); one that does not
   * turns leaves the UCS as it is then (below).
   */
  private restore(view: NamedView, ctx: ToolContext): void {
    const { viewport } = ctx
    const turns =
      !sameDirection(viewport.direction, view.direction) ||
      !sameDirection(viewport.right, view.right)
    if (turns && ctx.runsTransparently()) {
      // WHY twice: the console writes it twice here (p383), once at a preset.
      ctx.report(ctx.text.message("requiresRegen"))
      ctx.report(ctx.text.message("requiresRegen"))
      return
    }
    viewport.pushHistory()
    if (!viewport.setView(view.direction, view.right)) return
    const c = viewport.worldToView(view.center)
    viewport.zoomToViewBounds(
      { x: c.x - view.width / 2, y: c.y - view.height / 2 },
      { x: c.x + view.width / 2, y: c.y + view.height / 2 }
    )
    const settings = ctx.document.getSettings()
    // WHY the UCS kept when transparent, where AutoCAD makes it current under
    // the suspended command, which reads its next point in it (view/p389): a
    // tool here holds its points in the UCS plane's frame, so a UCS changed
    // under it would move the points it has (LINE's first one). The view is
    // restored all the same.
    const patch = {
      ...(view.ucs && !ctx.runsTransparently()
        ? ucsPatch(settings, view.ucs)
        : {}),
      ...(view.visualStyle !== settings.visualStyle &&
      (settings.visualStyle !== "2dWireframe" ||
        view.visualStyle === "2dWireframe")
        ? { visualStyle: view.visualStyle }
        : {}),
    }
    if (Object.keys(patch).length > 0) {
      ctx.execute(new UpdateSettingsCommand(patch))
    }
    if (turns || patch.visualStyle !== undefined) ctx.regenerate()
  }

  private enterOpposite(name: string, first: Corner, ctx: ToolContext): void {
    this.ask(
      {
        phase: "opposite",
        name,
        first,
        cursor: this.lastScreen ?? first.screen,
      },
      ctx
    )
  }

  /** A point typed at a corner, read in the UCS. */
  private commitCorner(ctx: ToolContext): boolean {
    const state = this.state
    if (state.phase !== "first" && state.phase !== "opposite") return false
    const text = ctx.dynamicInput.getText("point").trim()
    if (text === "") return false
    const point = isCoordinateExpression(text)
      ? parseCoordinate(text, {
          lastPoint: ctx.lastPoint,
          relativeByDefault: false,
          ucs: ctx.ucs,
          elevation: ctx.elevation,
        })
      : null
    if (point === null) {
      this.refuseCorner(ctx)
      return true
    }
    const corner = {
      view: ctx.viewport.worldToView(point),
      screen: ctx.viewport.worldToScreen(point),
    }
    if (state.phase === "first") this.enterOpposite(state.name, corner, ctx)
    else this.saveWindow(state.name, state.first, corner, ctx)
    return true
  }

  /** `Invalid window specification.`, then the first corner again (view/p387). */
  private refuseCorner(ctx: ToolContext): void {
    const state = this.state
    if (state.phase !== "first" && state.phase !== "opposite") return
    ctx.report(ctx.text.message("invalidWindowSpecification"), "error")
    this.ask({ phase: "first", name: state.name }, ctx)
  }

  /**
   * Saves the window between the corners as the view `name`, looking as the
   * view shown does, with no UCS (view/x090's 72 of 0) and no word; a window
   * of no size is `*Invalid*` and saves nothing, one of no height or no
   * width alone is kept (view/p388).
   */
  private saveWindow(
    name: string,
    a: Corner,
    b: Corner,
    ctx: ToolContext
  ): void {
    const width = Math.abs(b.view.x - a.view.x)
    const height = Math.abs(b.view.y - a.view.y)
    if (width < 1e-9 && height < 1e-9) {
      ctx.report(ctx.text.message("invalid"), "error")
      ctx.endCommand()
      return
    }
    const { viewport } = ctx
    const middle = viewport.viewToWorld({
      x: (a.view.x + b.view.x) / 2,
      y: (a.view.y + b.view.y) / 2,
    })
    const center: Vec3 = { x: middle.x, y: middle.y, z: zOf(middle) }
    const view = this.current(name, ctx)
    this.save({ ...view, center, height, width, ucs: null }, ctx, false)
    ctx.endCommand()
  }
}

function sameDirection(a: Vec3, b: Vec3): boolean {
  return (
    Math.abs(a.x - b.x) <= SAME_DIRECTION &&
    Math.abs(a.y - b.y) <= SAME_DIRECTION &&
    Math.abs(a.z - b.z) <= SAME_DIRECTION
  )
}

function validName(name: string): boolean {
  return name.length <= MAX_NAME && !INVALID_NAME.test(name)
}

/** The view of `name`, whatever its case (view/p371). */
export function findView(
  table: readonly NamedView[],
  name: string
): NamedView | null {
  const key = name.toUpperCase()
  return table.find((view) => view.name.toUpperCase() === key) ?? null
}

/** The patch that makes a named view's UCS current, named as it was while that name is saved. */
function ucsPatch(
  settings: DocumentSettings,
  saved: NonNullable<NamedView["ucs"]>
): Partial<DocumentSettings> {
  const named =
    saved.name === null ? null : findNamed(settings.namedUcs, saved.name)
  return (
    ucsChange(settings, saved.ucs, named?.name ?? null, saved.orthographic) ??
    {}
  )
}

/**
 * The `?` listing, laid out as AutoCAD prints it: each view matching
 * `patterns`, sorted by name whatever the order saved (dxf/x092 lists
 * Front, Iso view, Plan, Twisted, Win), its name quoted in a column of 31 and
 * `M` for model space (view/p214, p377, p384), or `No matching views found.`
 * (p316). WHY no `Press ENTER to continue:`: that is the console's pager,
 * as UCS's listing leaves it out.
 */
function listNamedViews(patterns: string, ctx: ToolContext): void {
  const wanted = patterns.split(",").map((part) => part.trim())
  const matching = ctx.document
    .getSettings()
    .namedViews.filter((view) =>
      wanted.some((pattern) => matchesWildcard(view.name, pattern))
    )
    .sort((a, b) => {
      const x = a.name.toUpperCase()
      const y = b.name.toUpperCase()
      return x < y ? -1 : x > y ? 1 : 0
    })
  const lines = [ctx.text.message("savedViewsHeader"), ""]
  if (matching.length === 0) {
    lines.push(ctx.text.message("noMatchingViews"))
  } else {
    // The column's word padded to 31, where each language's format puts it
    // (pt-BR's `Espaço %-31s`, 26532; view/p370 in each language).
    const column = ctx.text.message("viewNameColumn").padEnd(31)
    lines.push(ctx.text.message("viewListHeader", { column }).trimEnd(), "")
    const model = ctx.text.message("viewModelSpace")
    for (const view of matching) {
      lines.push(`${`"${view.name}"`.padEnd(31)}    ${model}`)
    }
  }
  ctx.report(lines.join("\n"))
}
