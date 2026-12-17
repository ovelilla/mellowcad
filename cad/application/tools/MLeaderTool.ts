import { Vec2, V } from "../../geometry/Vec2"
import { Vec3, planar, withZOf } from "../../geometry/Vec3"
import {
  BlockId,
  Entity,
  EntityId,
  MLeaderContent,
  MLeaderContentSource,
  MLeaderEntity,
  MLeaderMaking,
  MLeaderPath,
  MLeaderTextSource,
  MTextEntity,
  STANDARD_MLEADER_STYLE,
  createMText,
  entityElevation,
  nextEntityId,
  findBlockNamed,
  isAnonymousBlock,
  mleaderFromPoints,
  mleaderPlacedBlock,
  mleaderPlacedText,
  mleaderTextBox,
  mleaderTextFromMText,
  mleaderToContent,
  mtextContents,
  mtextCorners,
  mtextFromWorld,
  mtextLayout,
  onPlaneOf,
  readsInPlan,
} from "../../domain/entities"
import { parseNumber } from "../../domain/units"
import { TextStyleId } from "../../domain/textStyles"
import type { PromptId } from "../../locales/types"
import {
  AddEntitiesCommand,
  ReplaceEntitiesCommand,
} from "../commands/entityCommands"
import { DynamicInputSession } from "../input/DynamicInput"
import {
  isCoordinateExpression,
  parseCoordinate,
} from "../input/coordinateInput"
import { entityScenePrimitive } from "../SceneBuilder"
import { ScenePrimitive, StrokeStyle } from "../../scene/types"
import { THEME } from "../../scene/theme"
import type { ContextualEdit } from "../EngineState"
import {
  CommandOption,
  CommandOptionOutcome,
  ContextualTabSource,
  KeyInput,
  PointerInput,
  QuestionInput,
  Tool,
  ToolContext,
  ToolQuestion,
} from "./Tool"
import { withCurrentProperties } from "./currentProperties"

/** Reused so the jig's frames burn no entity ids. */
const PREVIEW_ID = "mleader-preview"
const TEXT_PREVIEW_ID = "mleader-text-preview"

const RUBBER: StrokeStyle = { color: THEME.rubberBand, width: 1 }

/** Which of its points MLEADER asks first: AutoCAD's leader order. */
type Order = "arrowhead" | "landing" | "content"

type ContentType = "mtext" | "block" | "none"

type OptionId =
  "Leader" | "lAnding" | "Content" | "Maxpoints" | "First" | "Second" | "eXit"

type MLeaderState =
  /** The prompt of its order: a leader's first point, or the content's. */
  | { readonly phase: "first" }
  /**
   * The leader's next points, `picks` so far in the order asked; Content
   * first's arrowhead, with none.
   */
  | { readonly phase: "leader"; readonly picks: readonly Vec3[] }
  /** Content first: the text box's opposite corner. */
  | { readonly phase: "opposite"; readonly first: Vec3 }
  /**
   * The in-place editor: the text pre-entered (`pre`), Content first's box
   * (`box`), or the leader's text once its points are given (`end`).
   */
  | {
      readonly phase: "editor"
      readonly purpose: "pre" | "box" | "end"
      readonly picks: readonly Vec3[]
      readonly position: Vec3
      readonly width: number
    }
  | { readonly phase: "options" }
  | { readonly phase: "leaderType" }
  | { readonly phase: "useLanding" }
  | { readonly phase: "landingDistance" }
  | { readonly phase: "contentType" }
  | { readonly phase: "blockName" }
  | { readonly phase: "maxPoints" }
  | { readonly phase: "firstAngle" }
  | { readonly phase: "secondAngle" }
  | { readonly phase: "selectMtext" }

/**
 * AutoCAD 2027's MLEADER (AcDimRes 1201–1261, 33485, 38266, 43047; probes
 * mleader/a1–c4, desktop 2026-12-16), with the Standard multileader style.
 *
 * Its first prompt is its leader order's, kept from run to run: arrowhead
 * first `Specify leader arrowhead location or [pre enter Text/leader Landing
 * first/Content first/Options] <Options>:`, landing first `Specify leader
 * landing location or […leader arrowHead first…]`, Content first `Specify
 * first corner of text or [pre enter Text/select Mtext/leader arrowHead
 * first/leader Landing first/Options]` (a block's `Specify insertion point
 * for block or [leader arrowHead first/leader Landing first/Options]`).
 * Enter is Options; Content first switched to from a leader order offers
 * that order back as its default (a4, a6).
 *
 * The leader's points: `Specify next point:` up to the maximum, the last
 * `Specify leader landing location:` (or `…arrowhead location:` landing
 * first); with no maximum, `Specify next point or [End] <End>:`. Enter there
 * ends the leader at the last point, or, with only the first, the command
 * with nothing made (b1, b2, c3). The first and second angle constraints
 * turn those segments to a multiple of theirs, the point projected (b4:
 * 40,31 from 10,10 at 15° lands at 41.5933,28.2404). A text is then typed in
 * the in-place editor, opened past the landing (desktop): Ctrl+Enter or a
 * click outside it keeps it; Escape keeps the multileader with an empty
 * text, asking first, as MTEXT's, when something was typed (No keeps it
 * empty too). `pre enter Text` types it before the points, and the prompts
 * then drop the keyword, the default turned the other leader order.
 *
 * Content first: the text's box from two corners and the editor, a block's
 * insertion point, or select Mtext's `Select an mtext object:` (the MTEXT
 * replaced, `1 MText object removed, 1 MLeader object added.`), then
 * `Specify leader arrowhead location:`: the leader comes to the content's
 * side nearer it (c1, c2; desktop).
 *
 * Options, `Enter an option [Leader type/leader lAnding/Content
 * type/Maxpoints/First angle/Second angle/eXit options] <eXit options>:`,
 * each option's default the last one taken, set this run's multileader:
 * each run starts from the style again, while each prompt's `<default>` is
 * the last answer given to it (a4, a5, a7, b2, b4). laYer, MLEADERLAYER's,
 * is not offered.
 */
export class MLeaderTool implements Tool {
  readonly id = "mleader"

  private state: MLeaderState = { phase: "first" }
  /** The leader order, kept from run to run as AutoCAD keeps it. */
  private order: Order = "arrowhead"
  /**
   * The keyword last answered at each of its keyword prompts this session,
   * which the prompt offers as its `<default>` (mleader/a4, a6, a7, b3, n01
   * in English and Spanish; desktop), Options where none was.
   */
  private answered = new Map<KeywordPrompt, string>()
  /** What `pre enter Text` typed, or Content first's text, placed. */
  private preText: string | null = null
  private placed: MLeaderContent | null = null
  /** The MTEXT select Mtext took, which the multileader replaces. */
  private sourceText: EntityId | null = null
  private escaped = false
  /** Where Content first's content was placed: the multileader's plane. */
  private planeAt: Vec3 | null = null

  private path: MLeaderPath = STANDARD_MLEADER_STYLE.path
  private dogleg = STANDARD_MLEADER_STYLE.dogleg
  private doglegLength = STANDARD_MLEADER_STYLE.doglegLength
  private contentType: ContentType = "mtext"
  private blockId: BlockId | null = null
  private maxPoints = MAX_POINTS
  private firstAngle = 0
  private secondAngle = 0

  /** What each option's prompt offers as its `<default>`: its last answer. */
  private remembered = {
    blockName: null as string | null,
    maxPoints: MAX_POINTS,
    firstAngle: 0,
    secondAngle: 0,
    doglegLength: STANDARD_MLEADER_STYLE.doglegLength,
  }

  /** Text Editor's height and style for the text being typed. */
  private editHeight: number | null = null
  private editStyleId: TextStyleId | null = null

  private cursor: Vec3 | null = null
  private lastScreen: Vec2 | null = null

  onActivate(ctx: ToolContext): void {
    ctx.setCursor("crosshair")
    ctx.selection.clear()
    this.preText = null
    this.placed = null
    this.planeAt = null
    this.sourceText = null
    this.escaped = false
    this.editHeight = null
    this.editStyleId = null
    const style = STANDARD_MLEADER_STYLE
    this.path = style.path
    this.dogleg = style.dogleg
    this.doglegLength = style.doglegLength
    this.contentType = style.content
    this.blockId = null
    this.maxPoints = MAX_POINTS
    this.firstAngle = 0
    this.secondAngle = 0
    this.enterFirst(ctx)
  }

  onDeactivate(ctx: ToolContext): void {
    const state = this.state
    // Leaving the leader's editor keeps the multileader: with what was typed
    // when another command or a click outside closes it, with an empty text
    // on Escape (desktop 2026-12-16). A pre-entered or Content first text
    // that Escape left goes with the command (unverified).
    if (state.phase === "editor" && state.purpose === "end") {
      const typed = this.escaped ? "" : this.typedContents(ctx)
      this.make(state.picks, typed, ctx)
    }
    this.state = { phase: "first" }
    ctx.dynamicInput.close()
  }

  onKeyDown(input: KeyInput): void {
    if (input.key === "Escape" && this.state.phase === "editor") {
      this.escaped = true
    }
  }

  hasUnsavedText(ctx: ToolContext): boolean {
    return this.state.phase === "editor" && this.typedText(ctx) !== ""
  }

  editorHoldsText(ctx: ToolContext): boolean {
    return this.hasUnsavedText(ctx)
  }

  question(): ToolQuestion | PromptId | null {
    const asked = this.asked()
    const keyword = this.defaultOption()
    const phrase =
      keyword === null
        ? undefined
        : this.state.phase === "options" && keyword === "Content"
          ? "mleaderDefaultContentType"
          : DEFAULT_PHRASES[keyword]
    if (typeof asked !== "string" || !phrase) return asked
    // WHY a phrase of its own: AutoCAD writes a keyword's `<default>` from
    // a string apart from its listed label (AcDimRes 1101–1121), which some
    // languages word otherwise (French's `<Ligne de guidage de la ligne
    // repère>` for `Ligne de guidage de repère`, mleader/n01).
    return { id: asked, enter: phrase }
  }

  private asked(): ToolQuestion | PromptId | null {
    const state = this.state
    switch (state.phase) {
      case "first":
        return this.firstPrompt()
      case "leader":
        return this.leaderPrompt(state.picks)
      case "opposite":
        return "mleaderOppositeCorner"
      case "editor":
        return null
      case "options":
        return "mleaderOption"
      case "leaderType":
        return "mleaderLeaderType"
      case "useLanding":
        return "mleaderUseLanding"
      case "landingDistance":
        // `%.4f` and `%.0f` in AcDimRes 1216, 1219 and 1220, whatever LUPREC
        // and AUPREC: 22.5° shows `<23>` and Enter keeps 22.5.
        return {
          id: "mleaderLandingDistance",
          enter: { name: this.remembered.doglegLength.toFixed(4) },
        }
      case "contentType":
        return "mleaderContentType"
      case "blockName":
        return {
          id: "mleaderBlockName",
          ...(this.remembered.blockName === null
            ? {}
            : { enter: { name: this.remembered.blockName } }),
          takesSpaces: true,
        }
      case "maxPoints":
        return {
          id: "mleaderMaxPoints",
          enter: { name: String(this.remembered.maxPoints) },
        }
      case "firstAngle":
      case "secondAngle": {
        const angle =
          state.phase === "firstAngle"
            ? this.remembered.firstAngle
            : this.remembered.secondAngle
        return {
          id:
            state.phase === "firstAngle"
              ? "mleaderFirstAngle"
              : "mleaderSecondAngle",
          enter: { name: ((angle * 180) / Math.PI).toFixed(0) },
        }
      }
      case "selectMtext":
        return "mleaderSelectMtext"
    }
  }

  private firstPrompt(): PromptId {
    switch (this.activeOrder()) {
      case "arrowhead":
        return this.preText === null
          ? "mleaderArrowheadOr"
          : "mleaderArrowheadOrTyped"
      case "landing":
        return this.preText === null
          ? "mleaderLandingOr"
          : "mleaderLandingOrTyped"
      case "content":
        if (this.contentType === "block") return "mleaderBlockInsertionOr"
        return this.preText === null
          ? "mleaderTextCornerOr"
          : "mleaderTextCornerOrTyped"
    }
  }

  private leaderPrompt(picks: readonly Vec3[]): PromptId | ToolQuestion {
    if (picks.length === 0) return "mleaderArrowhead"
    if (this.maxPoints === 0) {
      return "mleaderNextPointOrEnd"
    }
    if (picks.length < this.pointCount() - 1) return "mleaderNextPoint"
    return this.activeOrder() === "landing"
      ? "mleaderArrowhead"
      : "mleaderLanding"
  }

  /** The points a leader takes: its maximum, at least the two ends. */
  private pointCount(): number {
    return Math.max(this.maxPoints, 2)
  }

  /**
   * Content first where there is no leader to start from: leader type None
   * (a7, c4), and no content to start from, arrowhead first (unverified).
   */
  private activeOrder(): Order {
    if (this.path === "none") return "content"
    if (this.order === "content" && this.contentType === "none") {
      return "arrowhead"
    }
    return this.order
  }

  takes(): QuestionInput | null {
    const state = this.state
    switch (state.phase) {
      case "first":
        return this.activeOrder() === "content"
          ? { refusal: "pointOrKeywordRequired" }
          : { refusal: "invalidInputCapital" }
      case "leader":
        return state.picks.length === 0 || this.maxPoints !== 0
          ? { refusal: "invalidInputCapital" }
          : null
      case "opposite":
        return "point2d"
      case "options":
      case "leaderType":
      case "useLanding":
      case "contentType":
        return "keyword"
      case "landingDistance":
        return "distance"
      case "maxPoints":
        return { refusal: "requiresPositiveIntegerOnly" }
      case "firstAngle":
      case "secondAngle":
        return "angle"
      case "selectMtext":
        return "object"
      default:
        return null
    }
  }

  wantsSnap(): boolean {
    const phase = this.state.phase
    return phase === "first" || phase === "leader" || phase === "opposite"
  }

  getConstraintAnchor(): Vec3 | null {
    const state = this.state
    if (state.phase === "leader") return state.picks.at(-1) ?? null
    if (state.phase === "opposite") return state.first
    return null
  }

  commandOptions(): CommandOption[] {
    const state = this.state
    switch (state.phase) {
      case "first": {
        const text: CommandOption[] =
          this.preText === null ? [{ id: "Text" }] : []
        switch (this.activeOrder()) {
          case "arrowhead":
            return [
              ...text,
              { id: "Landing" },
              { id: "Content" },
              { id: "Options" },
            ]
          case "landing":
            return [
              ...text,
              { id: "arrowHead" },
              { id: "Content" },
              { id: "Options" },
            ]
          case "content":
            return this.contentType === "block"
              ? [{ id: "arrowHead" }, { id: "Landing" }, { id: "Options" }]
              : [
                  ...text,
                  { id: "Mtext" },
                  { id: "arrowHead" },
                  { id: "Landing" },
                  { id: "Options" },
                ]
        }
        return []
      }
      case "leader":
        return state.picks.length > 0 && this.maxPoints === 0
          ? [{ id: "End" }]
          : []
      case "options":
        return OPTIONS.map((id) => ({ id }))
      case "leaderType":
        return [{ id: "Straight" }, { id: "sPline" }, { id: "None" }]
      case "useLanding":
        return [{ id: "Yes" }, { id: "No" }]
      case "contentType":
        return [{ id: "Block" }, { id: "Mtext" }, { id: "None" }]
      default:
        return []
    }
  }

  defaultOption(): string | null {
    const state = this.state
    if (state.phase === "leader") {
      return state.picks.length > 0 && this.maxPoints === 0 ? "End" : null
    }
    if (state.phase === "useLanding") return "Yes"
    const prompt = this.keywordPrompt()
    if (prompt === null) return null
    const offered = this.commandOptions().map((option) => option.id)
    const last = this.answered.get(prompt) ?? FIRST_DEFAULT[prompt]
    // Once the text is typed, an order the prompt offers, else its first:
    // `<leader Landing first>` after pre enter Text (desktop 2026-12-16).
    if (this.preText !== null && this.state.phase === "first") {
      return last !== "Options" && offered.includes(last)
        ? last
        : (offered[0] ?? null)
    }
    return offered.includes(last) ? last : (offered[0] ?? null)
  }

  /** Which keyword prompt is asked, for the default it remembers. */
  private keywordPrompt(): KeywordPrompt | null {
    switch (this.state.phase) {
      case "first": {
        if (this.activeOrder() !== "content") return this.activeOrder()
        return this.contentType === "block" ? "block" : "content"
      }
      case "options":
      case "leaderType":
      case "contentType":
        return this.state.phase
      default:
        return null
    }
  }

  invokeOption(id: string, ctx: ToolContext): CommandOptionOutcome {
    const prompt = this.keywordPrompt()
    // Text is no `<default>` AutoCAD writes (AcDimRes 1101–1121 have none).
    if (
      prompt &&
      id !== "Text" &&
      this.commandOptions().some((option) => option.id === id)
    ) {
      this.answered.set(prompt, id)
    }
    const state = this.state
    switch (state.phase) {
      case "first":
        return this.invokeFirst(id, ctx)
      case "leader":
        if (id !== "End") return "unhandled"
        return this.finishLeader(state.picks, ctx)
      case "options":
        return this.invokeOptionsKeyword(id, ctx)
      case "leaderType": {
        const path = PATH_OF_KEYWORD[id]
        if (!path) return "unhandled"
        this.path = path
        this.enterOptions(ctx)
        return "continue"
      }
      case "useLanding":
        if (id === "No") {
          this.dogleg = false
          this.enterOptions(ctx)
          return "continue"
        }
        if (id !== "Yes") return "unhandled"
        // A spline asks no distance (n01).
        if (this.path === "spline") {
          this.dogleg = true
          this.enterOptions(ctx)
          return "continue"
        }
        this.state = { phase: "landingDistance" }
        this.openValueInput("distance", ctx)
        return "continue"
      case "contentType": {
        const type = CONTENT_OF_KEYWORD[id]
        if (!type) return "unhandled"
        if (type === "block") {
          this.state = { phase: "blockName" }
          this.openNameInput(ctx)
          return "continue"
        }
        this.contentType = type
        this.enterOptions(ctx)
        return "continue"
      }
      default:
        return "unhandled"
    }
  }

  private invokeFirst(id: string, ctx: ToolContext): CommandOptionOutcome {
    switch (id) {
      case "Options":
        this.enterOptions(ctx)
        return "continue"
      case "Text":
        if (this.preText !== null) return "unhandled"
        this.enterEditor("pre", [], this.cursor ?? { x: 0, y: 0, z: 0 }, 0, ctx)
        return "continue"
      case "Mtext":
        if (this.activeOrder() !== "content") return "unhandled"
        this.state = { phase: "selectMtext" }
        ctx.dynamicInput.close()
        return "continue"
      case "arrowHead":
      case "Landing":
      case "Content": {
        const order: Order =
          id === "arrowHead"
            ? "arrowhead"
            : id === "Landing"
              ? "landing"
              : "content"
        this.order = order
        this.enterFirst(ctx)
        return "continue"
      }
      default:
        return "unhandled"
    }
  }

  private invokeOptionsKeyword(
    id: string,
    ctx: ToolContext
  ): CommandOptionOutcome {
    switch (id) {
      case "eXit":
        this.enterFirst(ctx)
        return "continue"
      case "Leader":
        this.state = { phase: "leaderType" }
        this.openKeywords(ctx)
        return "continue"
      case "lAnding":
        this.state = { phase: "useLanding" }
        this.openKeywords(ctx)
        return "continue"
      case "Content":
        this.state = { phase: "contentType" }
        this.openKeywords(ctx)
        return "continue"
      case "Maxpoints":
        this.state = { phase: "maxPoints" }
        this.openValueInput("count", ctx)
        return "continue"
      case "First":
        this.state = { phase: "firstAngle" }
        this.openValueInput("angle", ctx)
        return "continue"
      case "Second":
        this.state = { phase: "secondAngle" }
        this.openValueInput("angle", ctx)
        return "continue"
      default:
        return "unhandled"
    }
  }

  onEnter(ctx: ToolContext): boolean {
    const state = this.state
    switch (state.phase) {
      case "first":
        this.invokeOption(this.defaultOption() ?? "Options", ctx)
        return true
      case "leader":
        if (state.picks.length === 0) {
          // Content first's arrowhead: Enter ends with nothing (unverified).
          return false
        }
        if (this.finishLeader(state.picks, ctx) === "end") ctx.endCommand()
        return true
      case "options":
      case "leaderType":
      case "useLanding":
      case "contentType":
        this.invokeOption(this.defaultOption() ?? "eXit", ctx)
        return true
      case "editor":
        return true
      default:
        return false
    }
  }

  onPointerMove(input: PointerInput, ctx: ToolContext): void {
    this.lastScreen = input.screen
    this.cursor = input.point
    ctx.dynamicInput.setPosition(input.screen)
    ctx.requestRender()
  }

  onPointerDown(input: PointerInput, ctx: ToolContext): void {
    if (input.button !== 0) return
    const state = this.state
    switch (state.phase) {
      case "first":
      case "leader":
      case "opposite":
        this.takePoint(input.point, ctx)
        break
      case "selectMtext":
        this.takeMtext(input.world, ctx)
        break
      case "editor":
        if (!this.insideEditor(input.world, ctx)) this.commitEditor(ctx)
        break
    }
    ctx.requestRender()
  }

  buildOverlay(ctx: ToolContext): ScenePrimitive[] {
    const state = this.state
    const cursor = this.cursor
    switch (state.phase) {
      case "leader": {
        if (!cursor) return []
        if (state.picks.length === 0) {
          // Content first: its content and the leader to the cursor (desktop).
          if (!this.placed) return []
          const jig = this.contentEntity(
            this.placed,
            planar(cursor),
            this.planeAt,
            ctx,
            PREVIEW_ID
          )
          return this.draw(ctx, jig)
        }
        const point = this.constrained(state.picks, cursor)
        const jig = this.leaderEntity([...state.picks, point], null, ctx, true)
        return jig ? this.draw(ctx, jig) : []
      }
      case "opposite": {
        if (!cursor) return []
        const a = state.first
        const corners = [
          a,
          { x: cursor.x, y: a.y },
          cursor,
          { x: a.x, y: cursor.y },
        ]
        return [frame(ctx, corners)]
      }
      case "selectMtext": {
        const hover = cursor ? this.mtextAt(planar(cursor), ctx) : null
        return hover
          ? entityScenePrimitive(
              ctx.viewport,
              hover,
              { color: THEME.entityHover, width: 2 },
              { blocks: ctx.blocks }
            )
          : []
      }
      case "editor": {
        const shown = this.editorEntities(state, ctx)
        const text = this.editorText(state, ctx)
        return [
          ...shown.flatMap((entity) => this.draw(ctx, entity)),
          ...(text ? [frame(ctx, mtextCorners(text))] : []),
        ]
      }
      default:
        return []
    }
  }

  private draw(ctx: ToolContext, entity: Entity): ScenePrimitive[] {
    return entityScenePrimitive(ctx.viewport, entity, RUBBER, {
      blocks: ctx.blocks,
    })
  }

  contextualTab(ctx: ToolContext): ContextualTabSource | null {
    if (this.state.phase !== "editor") return null
    return {
      id: "textEditor",
      fields: [
        { id: "textHeight", value: this.textHeight(), kind: "distance" },
      ],
      textStyle: this.textStyleId(ctx),
      attachment: "tl",
    }
  }

  /**
   * Text Editor's controls on the text being typed: Close Text Editor keeps
   * it as Ctrl+Enter does; a height or a style is the text's.
   */
  editContextual(edit: ContextualEdit, ctx: ToolContext): CommandOptionOutcome {
    if (this.state.phase !== "editor") return "unhandled"
    if ("close" in edit) {
      const state = this.state
      if (state.purpose !== "end") {
        this.commitEditor(ctx)
        return "continue"
      }
      this.make(state.picks, this.typedContents(ctx), ctx)
      return "end"
    }
    if ("field" in edit) {
      if (edit.field !== "textHeight") return "unhandled"
      const height = parseNumber(edit.text)
      if (height === null || !(height > 0)) {
        ctx.report(ctx.text.message("positiveNonzero"), "error")
        return "continue"
      }
      this.editHeight = height
      return "continue"
    }
    if ("textStyle" in edit) {
      if (!ctx.document.getTextStyle(edit.textStyle)) return "unhandled"
      this.editStyleId = edit.textStyle
      return "continue"
    }
    return "unhandled"
  }

  private enterFirst(ctx: ToolContext): void {
    this.state = { phase: "first" }
    this.openPointInput(ctx)
  }

  private enterOptions(ctx: ToolContext): void {
    this.state = { phase: "options" }
    this.openKeywords(ctx)
  }

  private openPointInput(ctx: ToolContext): void {
    ctx.dynamicInput.open({
      fields: [{ id: "point", kind: "coordinate" }],
      commit: () => {},
      commitRaw: (commitCtx) => {
        if (!commitCtx.dynamicInput.hasTypedText()) {
          return this.onEnter(commitCtx)
        }
        const text = commitCtx.dynamicInput.getText("point").trim()
        if (!isCoordinateExpression(text)) return false
        const state = this.state
        const last =
          state.phase === "leader"
            ? state.picks.at(-1)
            : state.phase === "opposite"
              ? state.first
              : undefined
        const point = parseCoordinate(text, {
          lastPoint: last ?? commitCtx.lastPoint,
          relativeByDefault: false,
          ucs: commitCtx.ucs,
          elevation: commitCtx.elevation,
        })
        if (!point) return false
        this.takePoint(point, commitCtx)
        return true
      },
    })
    if (this.lastScreen) ctx.dynamicInput.setPosition(this.lastScreen)
  }

  /** A prompt of keywords alone: their chips, Enter its default. */
  private openKeywords(ctx: ToolContext): void {
    ctx.dynamicInput.open({ fields: [], commit: () => {} })
    ctx.dynamicInput.setPosition(this.lastScreen ?? { x: 0, y: 0 })
  }

  private openValueInput(
    kind: "distance" | "angle" | "count",
    ctx: ToolContext
  ): void {
    const prompt = this.question()
    const id = typeof prompt === "string" ? prompt : (prompt?.id ?? null)
    if (!id) return
    const session: DynamicInputSession = {
      fields: [
        {
          id: "value",
          prompt: id,
          kind: kind === "count" ? "number" : kind,
        },
      ],
      commit: (values, commitCtx) => this.commitValue(values.value, commitCtx),
      commitRaw: (commitCtx) => {
        if (commitCtx.dynamicInput.hasTypedText()) {
          if (kind !== "count") return false
          const typed = commitCtx.dynamicInput.getText("value").trim()
          if (!/^[-+]?\d+$/.test(typed)) return false
          this.commitValue(Number(typed), commitCtx)
          return true
        }
        this.commitValue(null, commitCtx)
        return true
      },
    }
    ctx.dynamicInput.open(session)
    ctx.dynamicInput.setPosition(this.lastScreen ?? { x: 0, y: 0 })
  }

  /** An option's value, or its `<default>` for null (Enter). */
  private commitValue(value: number | null, ctx: ToolContext): void {
    const state = this.state
    switch (state.phase) {
      case "landingDistance": {
        const length = value ?? this.remembered.doglegLength
        if (length < 0) {
          ctx.report(ctx.text.message("valueMustBePositive"), "error")
          return
        }
        this.dogleg = true
        this.doglegLength = length
        this.remembered.doglegLength = length
        this.enterOptions(ctx)
        return
      }
      case "maxPoints": {
        const count = value ?? this.remembered.maxPoints
        if (!Number.isInteger(count)) {
          ctx.report(ctx.text.message("requiresPositiveIntegerOnly"), "error")
          return
        }
        if (count < 0) {
          ctx.report(ctx.text.message("valueMustBePositive"), "error")
          return
        }
        this.maxPoints = count
        this.remembered.maxPoints = count
        this.enterOptions(ctx)
        return
      }
      case "firstAngle":
      case "secondAngle": {
        const first = state.phase === "firstAngle"
        const angle =
          value === null
            ? first
              ? this.remembered.firstAngle
              : this.remembered.secondAngle
            : (value * Math.PI) / 180
        if (first) {
          this.firstAngle = angle
          this.remembered.firstAngle = angle
        } else {
          this.secondAngle = angle
          this.remembered.secondAngle = angle
        }
        this.enterOptions(ctx)
        return
      }
    }
  }

  /** `Enter block name:`, a block of the drawing's, else `Invalid Input.` (a4). */
  private openNameInput(ctx: ToolContext): void {
    ctx.dynamicInput.open({
      fields: [{ id: "name", prompt: "mleaderBlockName", kind: "text" }],
      commit: () => {},
      commitRaw: (commitCtx) => {
        const typed = commitCtx.dynamicInput.getText("name").trim()
        const name = typed === "" ? this.remembered.blockName : typed
        const block =
          name === null || isAnonymousBlock(name)
            ? undefined
            : findBlockNamed(commitCtx.document.getBlocks(), name)
        if (!block) {
          commitCtx.report(
            commitCtx.text.message("invalidInputCapital"),
            "error"
          )
          this.openNameInput(commitCtx)
          return true
        }
        this.remembered.blockName = block.name
        this.blockId = block.id
        this.contentType = "block"
        this.enterOptions(commitCtx)
        return true
      },
    })
    ctx.dynamicInput.setPosition(this.lastScreen ?? { x: 0, y: 0 })
  }

  private takePoint(point: Vec3, ctx: ToolContext): void {
    const state = this.state
    if (state.phase === "first") {
      if (this.activeOrder() !== "content") {
        this.state = { phase: "leader", picks: [point] }
        this.afterPick([point], ctx)
        return
      }
      if (this.contentType === "block" && this.blockId) {
        this.place(mleaderPlacedBlock(this.blockId, point), point, ctx)
        return
      }
      this.state = { phase: "opposite", first: point }
      this.openPointInput(ctx)
      return
    }
    if (state.phase === "opposite") {
      // The first corner is the multileader's plane origin (desktop: 110).
      this.planeAt = state.first
      const box = mleaderTextBox(state.first, point)
      const position = withZOf(box.position, state.first)
      if (this.preText !== null) {
        this.placeText(this.preText, position, box.width, ctx)
        return
      }
      this.enterEditor("box", [], position, box.width, ctx)
      return
    }
    if (state.phase !== "leader") return
    if (state.picks.length === 0) {
      this.makeToContent(point, ctx)
      return
    }
    const picks = [
      ...state.picks,
      withZOf(this.constrained(state.picks, point), state.picks[0]),
    ]
    this.state = { phase: "leader", picks }
    this.afterPick(picks, ctx)
  }

  private afterPick(picks: readonly Vec3[], ctx: ToolContext): void {
    if (this.maxPoints !== 0 && picks.length >= this.pointCount()) {
      if (this.finishLeader(picks, ctx) === "end") ctx.endCommand()
      return
    }
    this.openPointInput(ctx)
  }

  /**
   * The point a segment's angle constraint turns `point` to: the first
   * segment's by the first angle, the second's by the second, onto the
   * nearest multiple, projected (b4).
   */
  private constrained(picks: readonly Vec3[], point: Vec3): Vec3 {
    const from = picks.at(-1)
    if (!from) return point
    const step =
      picks.length === 1
        ? this.firstAngle
        : picks.length === 2
          ? this.secondAngle
          : 0
    if (!(step > 0)) return point
    const offset = V.sub(point, from)
    if (V.length(offset) === 0) return point
    const turned = Math.round(Math.atan2(offset.y, offset.x) / step) * step
    const along = { x: Math.cos(turned), y: Math.sin(turned) }
    return withZOf(V.add(from, V.scale(along, V.dot(offset, along))), point)
  }

  /**
   * The leader's points given: with one only, the command ends with
   * nothing (b1, c3); else the content, or the editor for its text.
   */
  private finishLeader(
    picks: readonly Vec3[],
    ctx: ToolContext
  ): CommandOptionOutcome {
    if (picks.length < 2) {
      this.state = { phase: "first" }
      return "end"
    }
    if (this.contentType === "mtext" && this.preText === null) {
      const leader = this.leaderEntity(picks, null, ctx)
      const end = leader?.kept.base ?? picks[picks.length - 1]
      this.enterEditor("end", picks, withZOf(end, picks[0]), 0, ctx)
      return "continue"
    }
    this.make(picks, this.preText ?? "", ctx)
    return "end"
  }

  private enterEditor(
    purpose: "pre" | "box" | "end",
    picks: readonly Vec3[],
    position: Vec3,
    width: number,
    ctx: ToolContext
  ): void {
    this.escaped = false
    this.state = { phase: "editor", purpose, picks, position, width }
    ctx.dynamicInput.open({
      fields: [{ id: "value", prompt: "text", kind: "paragraphs" }],
      commit: () => {},
      commitRaw: (commitCtx) => this.commitEditor(commitCtx),
    })
    ctx.dynamicInput.setPosition(this.lastScreen ?? { x: 0, y: 0 })
  }

  /** Ctrl+Enter, a click outside, Close Text Editor or the dialog's Yes. */
  private commitEditor(ctx: ToolContext): boolean {
    const state = this.state
    if (state.phase !== "editor") return false
    const contents = this.typedContents(ctx)
    switch (state.purpose) {
      case "end":
        this.make(state.picks, contents, ctx)
        ctx.endCommand()
        return true
      case "pre":
        this.preText = contents
        this.contentType = "mtext"
        this.enterFirst(ctx)
        return true
      case "box":
        this.placeText(contents, state.position, state.width, ctx)
        return true
    }
  }

  private placeText(
    contents: string,
    position: Vec3,
    width: number,
    ctx: ToolContext
  ): void {
    this.place(
      mleaderPlacedText({ ...this.textSource(ctx, contents), width }, position),
      position,
      ctx
    )
  }

  /** Content first's content placed: its leader, or none (leader type None). */
  private place(content: MLeaderContent, at: Vec3, ctx: ToolContext): void {
    this.placed = content
    if (this.path === "none") {
      this.commit(this.contentEntity(content, null, at, ctx), ctx)
      ctx.endCommand()
      return
    }
    this.state = { phase: "leader", picks: [] }
    this.planeAt = this.planeAt ?? at
    this.openPointInput(ctx)
  }

  /** An MTEXT level in the UCS under `world`, which select Mtext takes. */
  private mtextAt(world: Vec2, ctx: ToolContext): MTextEntity | null {
    const picked = ctx.pick(world)
    return picked?.type === "mtext" && readsInPlan(picked) ? picked : null
  }

  private takeMtext(world: Vec2, ctx: ToolContext): void {
    // Anything else is passed over, the prompt asked again (c4).
    const picked = this.mtextAt(world, ctx)
    if (!picked) return
    this.sourceText = picked.id
    const text = mleaderTextFromMText(picked, STANDARD_MLEADER_STYLE.textHeight)
    const at = { ...text.position, z: entityElevation(picked) }
    this.place(text, at, ctx)
  }

  private makeToContent(arrowhead: Vec3, ctx: ToolContext): void {
    const content = this.placed
    if (!content) return
    const entity = this.contentEntity(
      content,
      planar(arrowhead),
      this.planeAt,
      ctx
    )
    this.commit(entity, ctx)
    ctx.endCommand()
  }

  private contentEntity(
    content: MLeaderContent,
    arrowhead: Vec2 | null,
    plane: Vec3 | null,
    ctx: ToolContext,
    id?: string
  ): MLeaderEntity {
    const origin = planar(plane ?? arrowhead ?? content.position)
    const entity = mleaderToContent(content, arrowhead, this.making(), {
      id: id ?? nextEntityId(),
      layerId: ctx.document.getCurrentLayerId(),
      blocks: ctx.blocks,
      planeOrigin: origin,
    })
    return plane ? onPlaneOf(entity, plane) : entity
  }

  /** The multileader its leader's points make, with `contents` if text. */
  private make(
    picks: readonly Vec3[],
    contents: string,
    ctx: ToolContext
  ): void {
    this.state = { phase: "first" }
    const entity = this.leaderEntity(picks, contents, ctx)
    if (!entity) return
    this.commit(entity, ctx)
  }

  private commit(entity: MLeaderEntity, ctx: ToolContext): void {
    const made = withCurrentProperties(entity, ctx)
    this.state = { phase: "first" }
    if (this.sourceText !== null) {
      const removed = this.sourceText
      this.sourceText = null
      ctx.execute(new ReplaceEntitiesCommand([removed], [made]))
      ctx.report(
        ctx.text.message("mleaderMtextReplaced", { removed: 1, added: 1 })
      )
      return
    }
    ctx.execute(new AddEntitiesCommand([made]))
  }

  /**
   * The multileader through `picks` (as asked: landing first's run from
   * the landing), its text `contents`, its block, or none.
   */
  private leaderEntity(
    picks: readonly Vec3[],
    contents: string | null,
    ctx: ToolContext,
    preview = false
  ): MLeaderEntity | null {
    if (picks.length < 2) return null
    const landingFirst = this.activeOrder() === "landing"
    const flat = picks.map((pick) => planar(pick))
    const points = landingFirst ? [...flat].reverse() : flat
    const source: MLeaderContentSource | null =
      this.contentType === "block" && this.blockId && !preview
        ? { kind: "block", blockId: this.blockId }
        : this.contentType === "none" || contents === null
          ? null
          : { kind: "mtext", text: this.textSource(ctx, contents) }
    const entity = mleaderFromPoints(points, this.making(), source, {
      id: preview ? PREVIEW_ID : nextEntityId(),
      layerId: ctx.document.getCurrentLayerId(),
      blocks: ctx.blocks,
      planeOrigin: flat[0],
    })
    return onPlaneOf(entity, picks[0])
  }

  private making(): MLeaderMaking {
    return {
      style: STANDARD_MLEADER_STYLE,
      path: this.path,
      dogleg: this.dogleg,
      doglegLength: this.doglegLength,
    }
  }

  private textHeight(): number {
    return this.editHeight ?? STANDARD_MLEADER_STYLE.textHeight
  }

  private textStyleId(ctx: ToolContext): TextStyleId {
    void ctx
    return this.editStyleId ?? STANDARD_MLEADER_STYLE.textStyleId
  }

  private textSource(ctx: ToolContext, contents: string): MLeaderTextSource {
    return {
      contents,
      height: this.textHeight(),
      width: 0,
      styleId: this.textStyleId(ctx),
    }
  }

  private typedText(ctx: ToolContext): string {
    return ctx.dynamicInput.getText("value")
  }

  private typedContents(ctx: ToolContext): string {
    return mtextContents(this.typedText(ctx))
  }

  /** What the editor shows: the multileader with its text, or the text. */
  private editorEntities(
    state: Extract<MLeaderState, { phase: "editor" }>,
    ctx: ToolContext
  ): Entity[] {
    if (state.purpose === "end") {
      const entity = this.leaderEntity(
        state.picks,
        this.typedContents(ctx),
        ctx,
        true
      )
      return entity ? [entity] : []
    }
    const text = this.editorText(state, ctx)
    return text ? [text] : []
  }

  /** The text being typed, as an MTEXT where it shows. */
  private editorText(
    state: Extract<MLeaderState, { phase: "editor" }>,
    ctx: ToolContext
  ): MTextEntity | null {
    const contents = this.typedContents(ctx)
    if (state.purpose === "end") {
      const entity = this.leaderEntity(state.picks, contents, ctx, true)
      const content = entity?.content
      if (!content || content.kind !== "mtext") return null
      return onPlaneOf(
        createMText(content.position, content.contents, {
          height: content.height,
          width: content.width,
          attachment: content.attachment,
          styleId: content.styleId,
          id: TEXT_PREVIEW_ID,
        }),
        state.picks[0]
      )
    }
    return onPlaneOf(
      createMText(state.position, contents, {
        height: this.textHeight(),
        width: state.width,
        attachment: "tl",
        styleId: this.textStyleId(ctx),
        id: TEXT_PREVIEW_ID,
      }),
      state.position
    )
  }

  private insideEditor(world: Vec2, ctx: ToolContext): boolean {
    const state = this.state
    if (state.phase !== "editor") return false
    const text = this.editorText(state, ctx)
    if (!text) return false
    const { x0, x1, y0, y1 } = mtextLayout(text)
    const local = mtextFromWorld(text, world)
    return local.x >= x0 && local.x <= x1 && local.y >= y0 && local.y <= y1
  }
}

/** MLEADERSTYLE Standard's maximum leader points. */
const MAX_POINTS = 2

/** Each keyword's `<default>`, by its global id (AcDimRes 1101–1121). */
const DEFAULT_PHRASES: Readonly<Record<string, PromptId>> = {
  Landing: "mleaderDefaultLandingFirst",
  arrowHead: "mleaderDefaultArrowheadFirst",
  Content: "mleaderDefaultContentFirst",
  Options: "mleaderDefaultOptions",
  Leader: "mleaderDefaultLeaderType",
  lAnding: "mleaderDefaultLanding",
  Maxpoints: "mleaderDefaultMaxpoints",
  First: "mleaderDefaultFirstAngle",
  Second: "mleaderDefaultSecondAngle",
  eXit: "mleaderDefaultExit",
  End: "mleaderDefaultEnd",
  Yes: "mleaderDefaultYes",
  Straight: "mleaderDefaultStraight",
  sPline: "mleaderDefaultSpline",
  None: "mleaderDefaultNone",
  Block: "mleaderDefaultBlock",
  Mtext: "mleaderDefaultMtext",
}

const OPTIONS: readonly OptionId[] = [
  "Leader",
  "lAnding",
  "Content",
  "Maxpoints",
  "First",
  "Second",
  "eXit",
]

/** A prompt of MLEADER's whose `<default>` is its last answer. */
type KeywordPrompt =
  | "arrowhead"
  | "landing"
  | "content"
  | "block"
  | "options"
  | "leaderType"
  | "contentType"

/** What each offers before it was ever answered: the style's, or Options. */
const FIRST_DEFAULT: Readonly<Record<KeywordPrompt, string>> = {
  arrowhead: "Options",
  landing: "Options",
  content: "Options",
  block: "Options",
  options: "eXit",
  leaderType: "Straight",
  contentType: "Mtext",
}

const PATH_OF_KEYWORD: Readonly<Record<string, MLeaderPath>> = {
  Straight: "straight",
  sPline: "spline",
  None: "none",
}

const CONTENT_OF_KEYWORD: Readonly<Record<string, ContentType>> = {
  Block: "block",
  Mtext: "mtext",
  None: "none",
}

function frame(ctx: ToolContext, corners: readonly Vec2[]): ScenePrimitive {
  return {
    kind: "path",
    points: corners.map((corner) => ctx.viewport.worldToScreen(corner)),
    closed: true,
    stroke: RUBBER,
  }
}
