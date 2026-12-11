import { Vec2, V } from "../../geometry/Vec2"
import { Vec3, length3, normalize3, sub3 } from "../../geometry/Vec3"
import { KnotParameterization } from "../../geometry/nurbs"
import {
  DEFAULT_SPLINE_DEGREE,
  type Entity,
  MAX_SPLINE_DEGREE,
  SplineEntity,
  SplineMethod,
  createSpline,
  entityPointToWorld,
  splineOnItsPlane,
  type EntityId,
} from "../../domain/entities"
import { parseNumber } from "../../domain/units"
import {
  AddEntityCommand,
  ReplaceEntitiesCommand,
} from "../commands/entityCommands"
import { ObjectSelector } from "./objectSelection"
import { fittedPolylineSpline } from "../../domain/splineEditing"
import { SnapType } from "../snapping/types"
import { DynamicInputSession } from "../input/DynamicInput"
import {
  isCoordinateExpression,
  parseCoordinate,
} from "../input/coordinateInput"
import { ScenePrimitive } from "../../scene/types"
import { THEME } from "../../scene/theme"
import { entityScenePrimitive } from "../SceneBuilder"
import type { PromptId } from "../../locales/types"
import {
  CommandOption,
  CommandOptionOutcome,
  type HeldVariables,
  KeyInput,
  PointerInput,
  type RibbonMacro,
  Tool,
  ToolContext,
  ToolQuestion,
  type QuestionInput,
} from "./Tool"
import { acuteHeading, headingInUcs } from "./ucsHeading"
import { pointAlongCursor, showRise } from "./directDistance"
import {
  type CurrentProperties,
  currentColor,
  currentProperties,
  wearingProperties,
} from "./currentProperties"
import { defersOn } from "./deferredSnap"

/**
 * The points picked so far and what has been said about their ends, each at
 * its own Z, as AutoCAD 2027 keeps them (probes spline/p200, p216, p265,
 * p269; a tangent's too, spline3d/s10, s12).
 */
interface Drawn {
  readonly points: readonly Vec3[]
  readonly startTangent: Vec3 | null
  readonly endTangent: Vec3 | null
  readonly closed: boolean
  /**
   * The current layer and properties as they stood when the spline first
   * held two points, which it wears whatever is set later, Undo back to one
   * point included (probes spline/p227, p228, p232, p277). Null before: it
   * also tells the first point's prompt from the one Undo leaves at one
   * point, which keeps the second point's (p125, p128).
   */
  readonly properties: CurrentProperties | null
}

type SplineToolState =
  | { readonly phase: "first" }
  | { readonly phase: "method" }
  | { readonly phase: "knots" }
  | { readonly phase: "degree" }
  /** Object's `Select spline-fit polyline:`. */
  | { readonly phase: "object" }
  | ({ readonly phase: "next" } & Drawn)
  | ({ readonly phase: "startTangent" } & Drawn)
  | ({ readonly phase: "endTangent" } & Drawn)

type DrawingState = Extract<SplineToolState, Drawn>

/**
 * SPLMETHOD, SPLKNOTS and SPLDEGREE: program-wide (rectang/p301), one object
 * the three SPLINE tools share, so the rail's macros and the typed command
 * start from the last spline's settings (spline/p104).
 */
export interface SplineSettings {
  method: SplineMethod
  knots: KnotParameterization
  degree: number
}

/** SPLINE's settings as AutoCAD installs them: Fit, Chord, degree 3. */
export function defaultSplineSettings(): SplineSettings {
  return { method: "fit", knots: "chord", degree: DEFAULT_SPLINE_DEGREE }
}

/** SPLKNOTS' values. */
const SPLKNOTS: readonly KnotParameterization[] = [
  "chord",
  "sqrtChord",
  "uniform",
]

// A fixed id for the curve the cursor shapes: one minted per frame burns
// entity ids (cad-tools.md, previewIds.test.ts).
const PREVIEW_ID = "spline-preview"

/** The 16-bit range AutoCAD's integer input names at the Degree prompt (spline/p111). */
const INTEGER_RANGE = { min: -32768, max: 32767 }

const KNOTS_BY_KEYWORD: Record<string, KnotParameterization> = {
  Chord: "chord",
  "Square root": "sqrtChord",
  Uniform: "uniform",
}

/** How the knot prompt's `<default>` names each, as `Current settings:` does. */
const KNOTS_PHRASE: Record<KnotParameterization, PromptId> = {
  chord: "knotsChord",
  sqrtChord: "knotsSquareRoot",
  uniform: "knotsUniform",
}

/**
 * AutoCAD's SPLINE. The curve accumulates in the tool and becomes one object
 * when the command ends — Enter, Close, or the end tangent — so the whole
 * spline is one undo step, and Escape discards it, as AutoCAD's does.
 *
 * Method, Knots and Degree are {@link SplineSettings}, which `Current
 * settings:` reports at the start and after each change. toLerance and Object
 * are not offered (see `docs/coverage/draw.md`). The rail's Spline Fit and
 * Spline CV are this tool run as the ribbon's macros
 * ({@link SplineTool.ribbonMacro}).
 */
export class SplineTool implements Tool {
  readonly id: string

  private state: SplineToolState = { phase: "first" }

  /**
   * Object's set (pedit/p57, p178; spline/p114): `Select objects:`'s picks
   * and modes, asked `Select spline-fit polyline:`, Enter with none `None
   * found.` and the end.
   */
  private readonly polylines = new ObjectSelector({
    takes: () => "wholeObjects",
    question: () => "selectSplineFitPolyline",
    // es `No se ha encontrado ninguno.`, not EXPLODE's (table 22419, spline/p114).
    noneFound: "noneFoundToConvert",
    done: (ctx) => this.convertPolylines(ctx),
  })
  private cursor: Vec3 | null = null
  /** The cursor unsnapped, where a deferred Tangent's object is picked. */
  private pickWorld: Vec2 | null = null
  private lastScreen: Vec2 | null = null

  constructor(
    id = "spline",
    private readonly macroMethod: SplineMethod | null = null,
    private readonly settings: SplineSettings = defaultSplineSettings()
  ) {
    this.id = id
  }

  heldVariables(): Partial<HeldVariables> {
    const settings = this.settings
    return {
      SPLMETHOD: {
        read: () => (settings.method === "cv" ? 1 : 0),
        write: (value) => {
          settings.method = value === 1 ? "cv" : "fit"
        },
      },
      SPLKNOTS: {
        read: () => SPLKNOTS.indexOf(settings.knots),
        write: (value) => {
          settings.knots = SPLKNOTS[value]
        },
      },
      SPLDEGREE: {
        read: () => settings.degree,
        write: (degree) => {
          settings.degree = degree
        },
      },
    }
  }

  private get method(): SplineMethod {
    return this.settings.method
  }

  private get knots(): KnotParameterization {
    return this.settings.knots
  }

  private get degree(): number {
    return this.settings.degree
  }

  /**
   * The ribbon's Spline Fit and Spline CV (acad.cuix, Home > Draw):
   * `^C^C_^RSPLINE _M _FIT` and `^C^C_^RSPLINE _M _CV`. WHY no typed names
   * for them: AutoCAD has none, and the bare SPLINE keeps the method last
   * used (SPLINE-D7).
   */
  ribbonMacro(): RibbonMacro | null {
    if (this.macroMethod === null) return null
    return {
      command: "SPLINE",
      answers: ["_m", this.macroMethod === "cv" ? "_cv" : "_fit"],
    }
  }

  onActivate(ctx: ToolContext): void {
    ctx.setCursor("crosshair")
    ctx.selection.clear()
    this.enterFirst(ctx)
  }

  /** WHY no toLerance: it is not offered, so not listed. */
  question(): PromptId | ToolQuestion {
    const state = this.state
    switch (state.phase) {
      case "object":
        return this.polylines.question()
      case "first":
        return "specifyFirstPointOr"
      case "method":
        return "enterSplineCreationMethod"
      case "knots":
        return {
          id: "enterKnotParameterization",
          enter: KNOTS_PHRASE[this.knots],
        }
      case "degree":
        return { id: "enterDegreeOfSpline", enter: { count: this.degree } }
      case "next":
        // WHY four ids for one English text: Spanish words the question
        // after two points otherwise (`Precise el punto siguiente o`, 57995,
        // CV 57493), which Undo back to one point keeps (p125, p128); French
        // lists Fit's `Tangence fin` there and ends CV's against the colon
        // (`[annUler]:`, inquiry/p429).
        if (state.points.length <= 2 && twoGiven(state)) {
          return this.method === "cv"
            ? "enterThirdCvPointOr"
            : "enterThirdPointOr"
        }
        return this.commandOptions().length > 0
          ? "enterNextPointOr"
          : "enterNextPoint"
      case "startTangent":
        return "specifyStartTangent"
      case "endTangent":
        return "specifyEndTangent"
    }
  }

  /**
   * The degree is a 16-bit integer (spline/p111); the method and the knots,
   * keywords. CV's one-point prompt declares no keyword, yet refuses as one
   * that does (spline/p127, p138).
   */
  takes(): QuestionInput | null {
    const state = this.state
    switch (state.phase) {
      case "object":
        return this.polylines.takes()
      case "degree":
        return {
          refusal: "requiresIntegerBetweenOrKeyword",
          values: INTEGER_RANGE,
        }
      case "method":
      case "knots":
        return "keyword"
      case "next":
        return this.commandOptions().length === 0
          ? { refusal: "pointOrKeywordRequired" }
          : null
      default:
        return null
    }
  }

  /** CV's one-point prompt is a point prompt for all its own refusal says. */
  setsLastPoint(): boolean | null {
    return this.state.phase === "next" && this.commandOptions().length === 0
      ? true
      : null
  }

  /**
   * A Tangent or Perpendicular at the first point measures from LASTPOINT
   * (probes spline/p242, p243, p274).
   */
  snapsFromLastPoint(): boolean {
    return this.state.phase === "first"
  }

  /**
   * The end tangent's Tangent is deferred on a circle or an arc: the tool
   * works the direction out ({@link endTangentAt}), an end inside the
   * circle taken too (probe spline/p272). WHY not on other objects:
   * unprobed, so they keep the ordinary Tangent from the last point.
   */
  defersSnap(
    kind: SnapType.Tangent | SnapType.Perpendicular,
    entity: Entity | null
  ): boolean {
    return (
      this.state.phase === "endTangent" &&
      kind === SnapType.Tangent &&
      defersOn(kind, entity)
    )
  }

  snapMarker(
    kind: SnapType.Tangent | SnapType.Perpendicular,
    entity: Entity
  ): "deferred" | null {
    return this.defersSnap(kind, entity) ? "deferred" : null
  }

  defaultOption(): string | null {
    switch (this.state.phase) {
      case "method":
        return this.method === "cv" ? "CV" : "Fit"
      default:
        return null
    }
  }

  onDeactivate(ctx: ToolContext): void {
    this.commitPending(ctx)
    this.state = { phase: "first" }
    ctx.dynamicInput.close()
  }

  onKeyDown(input: KeyInput): void {
    if (input.key === "Escape") this.state = { phase: "first" }
  }

  /**
   * The first prompt refuses Enter in its words and asks again (AllowNone
   * false, probe spline/p106; desktop d05); elsewhere {@link acceptDefault}.
   */
  onEnter(ctx: ToolContext): boolean {
    if (this.state.phase === "object") return this.polylines.onEnter(ctx)
    if (this.state.phase === "first") {
      ctx.report(ctx.text.message("pointOrKeywordRequired"), "error")
      return true
    }
    return this.acceptDefault(ctx)
  }

  onPointerMove(input: PointerInput, ctx: ToolContext): void {
    if (this.state.phase === "object") {
      this.polylines.onPointerMove(input, ctx)
      return
    }
    this.lastScreen = input.screen
    this.cursor = input.point
    this.pickWorld = input.world
    const state = this.state
    if ("points" in state) {
      const base = anchorOf(state)
      const offset = V.sub(input.point, base)
      const length = V.length(offset)
      if (!showRise(ctx, base, input.point)) {
        ctx.dynamicInput.setLive("distance", length)
        ctx.dynamicInput.setLive(
          "angle",
          length > 1e-9 ? acuteHeading(headingInUcs(ctx.ucs, offset)) : null
        )
      }
    }
    ctx.dynamicInput.setPosition(input.screen)
    ctx.requestRender()
  }

  onPointerDown(input: PointerInput, ctx: ToolContext): void {
    if (input.button !== 0) return
    const state = this.state
    if (state.phase === "object") {
      this.polylines.onPointerDown(input, ctx)
      ctx.requestRender()
      return
    }
    if (state.phase === "endTangent") {
      this.endWith(
        state,
        this.endTangentAt(
          state,
          this.resolveNext(state, input.point, ctx),
          input.world,
          ctx
        ),
        ctx
      )
      return
    }
    this.placePoint(
      "points" in state
        ? this.resolveNext(state, input.point, ctx)
        : input.point,
      ctx
    )
  }

  commandOptions(): readonly CommandOption[] {
    const state = this.state
    switch (state.phase) {
      case "object":
        return this.polylines.commandOptions()
      case "first":
        return this.method === "fit"
          ? [{ id: "Method" }, { id: "Knots" }, { id: "Object" }]
          : [{ id: "Method" }, { id: "Degree" }, { id: "Object" }]
      case "method":
        return [{ id: "Fit" }, { id: "CV" }]
      case "knots":
        return Object.keys(KNOTS_BY_KEYWORD).map((id) => ({ id }))
      case "degree":
        // Declared, unlisted, each back at the first prompt (spline/p153,
        // p154, p155), Object too.
        return [
          { id: "Method", hidden: true },
          { id: "Degree", hidden: true },
          { id: "Object", hidden: true },
        ]
      case "next": {
        const count = state.points.length
        const second = count >= 2 || twoGiven(state)
        if (this.method === "cv") {
          if (!second) return []
          return count <= 2
            ? [{ id: "Undo" }]
            : [{ id: "Close" }, { id: "Undo" }]
        }
        if (!second) return [{ id: "start Tangency" }]
        return count <= 2
          ? [{ id: "end Tangency" }, { id: "Undo" }]
          : [{ id: "end Tangency" }, { id: "Undo" }, { id: "Close" }]
      }
      default:
        return []
    }
  }

  invokeOption(id: string, ctx: ToolContext): CommandOptionOutcome {
    const state = this.state
    switch (state.phase) {
      case "object":
        return this.polylines.invokeOption(id, ctx) ? "continue" : "unhandled"
      case "first":
        return this.invokeFirstOption(id, ctx)
      case "method":
        if (id !== "Fit" && id !== "CV") return "unhandled"
        this.settings.method = id === "CV" ? "cv" : "fit"
        this.enterFirst(ctx)
        return "continue"
      case "knots": {
        const knots = KNOTS_BY_KEYWORD[id]
        if (!knots) return "unhandled"
        this.settings.knots = knots
        this.enterFirst(ctx)
        return "continue"
      }
      case "degree":
        if (id !== "Method" && id !== "Degree" && id !== "Object") {
          return "unhandled"
        }
        this.enterFirst(ctx)
        return "continue"
      case "next":
        return this.invokeNextOption(state, id, ctx)
      default:
        return "unhandled"
    }
  }

  private invokeFirstOption(
    id: string,
    ctx: ToolContext
  ): CommandOptionOutcome {
    switch (id) {
      case "Method":
        this.state = { phase: "method" }
        this.openKeywordPrompt(ctx)
        return "continue"
      case "Knots":
        if (this.method !== "fit") return "unhandled"
        this.state = { phase: "knots" }
        this.openKeywordPrompt(ctx)
        return "continue"
      case "Degree":
        if (this.method !== "cv") return "unhandled"
        this.state = { phase: "degree" }
        this.openDegreeInput(ctx)
        return "continue"
      case "Object":
        this.state = { phase: "object" }
        ctx.selection.clear()
        ctx.dynamicInput.close()
        this.polylines.start()
        ctx.requestRender()
        return "continue"
      default:
        return "unhandled"
    }
  }

  private invokeNextOption(
    state: Extract<SplineToolState, { phase: "next" }>,
    id: string,
    ctx: ToolContext
  ): CommandOptionOutcome {
    const offered = this.commandOptions().some((option) => option.id === id)
    if (!offered) return "unhandled"
    switch (id) {
      case "start Tangency":
        this.state = { ...state, phase: "startTangent" }
        this.openNextInput(ctx)
        return "continue"
      case "end Tangency":
        // At one point, after Undo, the desktop asks the same prompt again
        // (spline/d12; the console's p148 asks the tangent).
        if (state.points.length < 2) {
          this.openNextInput(ctx)
          return "continue"
        }
        this.state = { ...state, phase: "endTangent" }
        this.openNextInput(ctx)
        return "continue"
      case "Undo":
        // WHY no refusal at one point, against the rule for an Undo keyword:
        // AutoCAD takes it there and does nothing, silently (spline/p125,
        // p128, p146).
        if (state.points.length > 1) {
          this.state = { ...state, points: state.points.slice(0, -1) }
        }
        this.openNextInput(ctx)
        ctx.requestRender()
        return "continue"
      case "Close":
        // Periodic, and the end of the command: AutoCAD 2027 asks no tangent
        // at the closure, whatever its older `Specify tangent:` suggests
        // (spline/p124, p129, p303).
        this.state = { ...state, closed: true, startTangent: null }
        return "end"
      default:
        return "unhandled"
    }
  }

  getConstraintAnchor(): Vec2 | null {
    const state = this.state
    return "points" in state ? anchorOf(state) : null
  }

  /**
   * An amber dashed line from the anchor to the point being given at every
   * point and tangent prompt, alone while one point is held; from two, the
   * ghost in the colour the spline will wear, and a CV spline's frame finely
   * dashed in grey (desktop spline/d01, d02, d07; UseDashedLine at every next
   * and tangent prompt, p01, p02).
   */
  buildOverlay(ctx: ToolContext): ScenePrimitive[] {
    const state = this.state
    if (state.phase === "object") return this.polylines.buildOverlay(ctx)
    const cursor = this.cursor
    if (!cursor || !("points" in state)) return []
    const { viewport } = ctx
    const target = this.resolveNext(state, cursor, ctx)
    const out: ScenePrimitive[] = []
    if (state.points.length >= 2) {
      const preview = this.previewOf(state, target, ctx)
      if (this.method === "cv") {
        out.push({
          kind: "path",
          points: preview.points.map((p) =>
            viewport.worldToScreen(entityPointToWorld(preview, p))
          ),
          closed: false,
          stroke: { color: THEME.crosshair, width: 1, dash: [2, 3] },
        })
      }
      const ghost = {
        color: currentColor(ctx, state.properties ?? undefined),
        width: 1,
      }
      out.push(...entityScenePrimitive(viewport, preview, ghost))
    }
    out.push({
      kind: "segment",
      a: viewport.worldToScreen(anchorOf(state)),
      b: viewport.worldToScreen(target),
      stroke: { color: THEME.dashedRubberBand, width: 1, dash: [2, 3] },
    })
    return out
  }

  /** What the spline would be if `target` were the answer to the current prompt. */
  private previewOf(
    state: DrawingState,
    target: Vec3,
    ctx: ToolContext
  ): SplineEntity {
    switch (state.phase) {
      case "next":
        return this.splineOf(
          {
            ...state,
            points: [...state.points, target],
          },
          ctx,
          PREVIEW_ID
        )
      case "startTangent":
        return this.splineOf(
          { ...state, startTangent: sub3(target, state.points[0]) },
          ctx,
          PREVIEW_ID
        )
      case "endTangent":
        return this.splineOf(
          {
            ...state,
            endTangent: this.endTangentAt(
              state,
              target,
              this.pickWorld ?? target,
              ctx
            ),
          },
          ctx,
          PREVIEW_ID
        )
    }
  }

  /**
   * The end tangent a point at the end tangent's prompt gives, `world` the
   * cursor unsnapped. Under a Tangent on a circle or an arc, AutoCAD's
   * deferred one: the tangent where the circle is nearest the spline's end,
   * pointing the pick's way (probes spline/p250, p262, p263, p270, p272,
   * p273); else the direction to the point. AutoCAD stores it unit, however
   * far the point (spline/p306, p210), where the start tangent keeps the
   * length it was given: each is the curve's derivative there.
   */
  private endTangentAt(
    state: DrawingState,
    point: Vec3,
    world: Vec2,
    ctx: ToolContext
  ): Vec3 {
    const end = lastPoint(state)
    if (ctx.snapOverride() === SnapType.Tangent) {
      const entity = ctx.pick(world, ctx.pickTolerance())
      if (defersOn(SnapType.Tangent, entity) && entity.type !== "line") {
        const radial = V.sub(end, entity.center)
        if (V.length(radial) > 1e-9) {
          const along = V.perpendicular(V.normalize(radial))
          const toward =
            V.dot(along, V.sub(world, end)) < 0 ? V.scale(along, -1) : along
          return { ...toward, z: 0 }
        }
      }
    }
    const offset = sub3(point, end)
    return normalize3(offset) ?? offset
  }

  /** Kept in the plane its points lie in, if any, as AutoCAD keeps one (spline/p223). */
  private splineOf(drawn: Drawn, ctx: ToolContext, id?: string): SplineEntity {
    return splineOnItsPlane(
      createSpline(this.method, drawn.points, {
        id,
        degree: this.degree,
        knots: this.knots,
        closed: drawn.closed,
        startTangent: drawn.startTangent ?? undefined,
        endTangent: drawn.endTangent ?? undefined,
        layerId: drawn.properties?.layerId ?? ctx.document.getCurrentLayerId(),
      })
    )
  }

  /** A pick or a typed point, answering whichever point prompt is open. */
  private placePoint(point: Vec3, ctx: ToolContext): void {
    const state = this.state
    switch (state.phase) {
      case "first":
        this.state = {
          phase: "next",
          points: [point],
          startTangent: null,
          endTangent: null,
          closed: false,
          properties: null,
        }
        this.openNextInput(ctx)
        break
      case "next":
        if (length3(sub3(point, lastPoint(state))) === 0) return
        this.state = {
          ...state,
          points: [...state.points, point],
          properties: state.properties ?? currentProperties(ctx),
        }
        this.openNextInput(ctx)
        break
      case "startTangent": {
        const direction = sub3(point, state.points[0])
        this.state = {
          ...state,
          phase: "next",
          startTangent: length3(direction) > 1e-9 ? direction : null,
        }
        this.openNextInput(ctx)
        break
      }
      case "endTangent":
        this.endWith(state, sub3(point, lastPoint(state)), ctx)
        return
      default:
        return
    }
    ctx.requestRender()
  }

  /**
   * The end tangent given, and the end of the command. LASTPOINT stays the
   * last fit point, not the tangent's (probes spline/p210, p220).
   */
  private endWith(
    state: Extract<SplineToolState, { phase: "endTangent" }>,
    direction: Vec3,
    ctx: ToolContext
  ): void {
    const unit = length3(direction) > 1e-9 ? normalize3(direction) : null
    if (unit) this.state = { ...state, endTangent: unit }
    ctx.setLastPoint(lastPoint(state))
    ctx.endCommand()
  }

  /**
   * Enter with nothing typed: the `<default>` of a sub-prompt (the current
   * setting, a computed tangent, a periodic closure), or the end of the
   * command at a point prompt. Returns whether the command carries on.
   */
  private acceptDefault(ctx: ToolContext): boolean {
    const state = this.state
    switch (state.phase) {
      case "method":
      case "knots":
      case "degree":
        this.enterFirst(ctx)
        return true
      case "startTangent":
        this.state = { ...state, phase: "next" }
        this.openNextInput(ctx)
        return true
      default:
        return false
    }
  }

  onPointerUp(input: PointerInput, ctx: ToolContext): void {
    if (this.state.phase === "object") this.polylines.onPointerUp(input, ctx)
  }

  answerTyped(text: string, ctx: ToolContext): boolean {
    return this.state.phase === "object"
      ? this.polylines.answerTyped(text, ctx)
      : false
  }

  cycleLasso(ctx: ToolContext): boolean {
    return this.state.phase === "object"
      ? this.polylines.cycleLasso(ctx)
      : false
  }

  /**
   * Object's set closed: each spline-fit polyline turned into the spline of
   * its curve in one step, the polyline gone (pedit/p57, p189); anything else
   * said, `Only spline fitted polylines can be converted to splines.` and
   * `Unable to convert the selected object.` (p178), each time. Then the end.
   */
  private convertPolylines(ctx: ToolContext): void {
    const removed: EntityId[] = []
    const made: Entity[] = []
    for (const id of ctx.selection.toArray()) {
      const entity = ctx.document.get(id)
      const spline =
        entity &&
        (entity.type === "polyline" || entity.type === "polyline3d") &&
        fittedPolylineSpline(entity)
      if (spline) {
        removed.push(id)
        made.push(spline)
        continue
      }
      ctx.report(ctx.text.message("onlySplineFittedPolylines"))
      ctx.report(ctx.text.message("unableToConvertSelectedObject"))
    }
    ctx.selection.clear()
    this.state = { phase: "first" }
    if (made.length > 0) ctx.execute(new ReplaceEntitiesCommand(removed, made))
    ctx.endCommand()
  }

  private commitPending(ctx: ToolContext): void {
    const state = this.state
    if (!("points" in state) || state.points.length < 2) return
    const spline = this.splineOf(state, ctx)
    const properties = state.properties ?? currentProperties(ctx)
    this.state = { phase: "first" }
    ctx.execute(new AddEntityCommand(wearingProperties(spline, properties)))
  }

  /** The first point's prompt, after the settings it starts from. */
  private enterFirst(ctx: ToolContext): void {
    ctx.report(
      this.method === "cv"
        ? ctx.text.message("splineSettingsCv", { degree: this.degree })
        : ctx.text.message("splineSettingsFit", { knots: this.knots })
    )
    this.state = { phase: "first" }
    this.openPointInput(ctx, "firstPoint")
  }

  private openPointInput(ctx: ToolContext, prompt: PromptId): void {
    const session: DynamicInputSession = {
      fields: [{ id: "point", prompt, kind: "coordinate" }],
      commit: () => {},
      commitRaw: (commitCtx) => this.commitTypedPoint(commitCtx),
    }
    ctx.dynamicInput.open(session)
    ctx.dynamicInput.setPosition(this.lastScreen ?? { x: 0, y: 0 })
  }

  private commitTypedPoint(ctx: ToolContext): boolean {
    const text = ctx.dynamicInput.getText("point").trim()
    if (text.length === 0) {
      if (!this.onEnter(ctx)) ctx.endCommand()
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
    this.placePoint(point, ctx)
    return true
  }

  /**
   * The next point, asked as LINE and PLINE ask it: a length and an angle
   * from the last one. The tangents too, from the first or the last point
   * (desktop spline/d04-5, d04-6): what is typed gives the point whose offset
   * is the tangent.
   */
  private openNextInput(ctx: ToolContext): void {
    const session: DynamicInputSession = {
      fields: [
        { id: "distance", prompt: "length", kind: "distance" },
        { id: "angle", prompt: "angle", kind: "angle" },
      ],
      commit: (values, commitCtx) => this.commitNext(values, commitCtx),
      point: (values, pointCtx) => this.nextPoint(values, pointCtx),
      commitRaw: (commitCtx) => this.commitRawNext(commitCtx),
    }
    ctx.dynamicInput.open(session)
    ctx.dynamicInput.setLive("distance", 0)
    ctx.dynamicInput.setLive("angle", null)
    ctx.dynamicInput.setPosition(this.lastScreen ?? { x: 0, y: 0 })
  }

  private commitNext(values: Record<string, number>, ctx: ToolContext): void {
    const state = this.state
    if (!("points" in state)) return
    if (this.nothingTyped(ctx)) {
      if (!this.onEnter(ctx)) ctx.endCommand()
      return
    }
    const next = this.nextPoint(values, ctx)
    if (next) this.placePoint(next, ctx)
  }

  /** Where {@link commitNext} puts the next point. */
  private nextPoint(
    values: Record<string, number>,
    ctx: ToolContext
  ): Vec3 | null {
    const state = this.state
    if (!("points" in state) || this.nothingTyped(ctx)) return null
    const { distance, angle } = values
    // A negative length runs backwards along the cursor, as LINE's
    // (spline/p117); 0 gives the last point, which is asked again.
    if (!Number.isFinite(distance)) return null
    const base = anchorOf(state)
    return pointAlongCursor(ctx, base, this.cursor ?? base, {
      distance,
      angle: Number.isFinite(angle) ? angle : null,
    })
  }

  private commitRawNext(ctx: ToolContext): boolean {
    const state = this.state
    if (!("points" in state)) return false
    if (this.nothingTyped(ctx)) {
      if (!this.onEnter(ctx)) ctx.endCommand()
      return true
    }
    const text = ctx.dynamicInput.getText("distance").trim()
    if (!isCoordinateExpression(text)) return false
    const point = parseCoordinate(text, {
      lastPoint: anchorOf(state),
      relativeByDefault: true,
      ucs: ctx.ucs,
      elevation: ctx.elevation,
    })
    if (!point) return false
    this.placePoint(point, ctx)
    return true
  }

  private nothingTyped(ctx: ToolContext): boolean {
    return (
      ctx.dynamicInput.getText("distance").trim() === "" &&
      ctx.dynamicInput.getText("angle").trim() === ""
    )
  }

  /** The point given, a typed length or angle hard-locking the cursor's, as LINE's does. */
  private resolveNext(
    state: DrawingState,
    cursor: Vec3,
    ctx: ToolContext
  ): Vec3 {
    const start = anchorOf(state)
    const text = ctx.dynamicInput.getText("distance").trim()
    if (isCoordinateExpression(text)) {
      return (
        parseCoordinate(text, {
          lastPoint: start,
          relativeByDefault: true,
          ucs: ctx.ucs,
          elevation: ctx.elevation,
        }) ?? cursor
      )
    }
    const typedDistance = typedNumber(ctx, "distance")
    const typedAngle = typedNumber(ctx, "angle")
    if (typedDistance === null && typedAngle === null) return cursor
    return (
      pointAlongCursor(ctx, start, cursor, {
        distance: typedDistance,
        angle: typedAngle,
      }) ?? cursor
    )
  }

  private openDegreeInput(ctx: ToolContext): void {
    const session: DynamicInputSession = {
      fields: [{ id: "degree", prompt: "splineDegree", kind: "number" }],
      commit: (values, commitCtx) =>
        this.commitDegree(values.degree, commitCtx),
      commitRaw: (commitCtx) => {
        if (commitCtx.dynamicInput.getText("degree").trim() !== "") {
          return false
        }
        this.enterFirst(commitCtx)
        return true
      },
    }
    ctx.dynamicInput.open(session)
    ctx.dynamicInput.setDefault("degree", this.degree)
    ctx.dynamicInput.setPosition(this.lastScreen ?? { x: 0, y: 0 })
  }

  /**
   * A whole number outside 1–10 is asked again silently; anything else that
   * is no 16-bit integer refused in its words (spline/p111).
   */
  private commitDegree(value: number, ctx: ToolContext): void {
    if (
      !Number.isInteger(value) ||
      value < INTEGER_RANGE.min ||
      value > INTEGER_RANGE.max
    ) {
      ctx.report(
        ctx.text.message("requiresIntegerBetweenOrKeyword", INTEGER_RANGE),
        "error"
      )
      return
    }
    if (value < 1 || value > MAX_SPLINE_DEGREE) return
    this.settings.degree = value
    this.enterFirst(ctx)
  }

  /** A keyword-only prompt: the options are chips, typed and confirmed; Enter keeps the current one. */
  private openKeywordPrompt(ctx: ToolContext): void {
    ctx.dynamicInput.open({ fields: [], commit: () => {} })
    ctx.dynamicInput.setPosition(this.lastScreen ?? { x: 0, y: 0 })
  }
}

function lastPoint(state: Drawn): Vec3 {
  return state.points[state.points.length - 1]
}

/** What the prompt measures from: the first point at the start tangent, else the last. */
function anchorOf(state: DrawingState): Vec3 {
  return state.phase === "startTangent" ? state.points[0] : lastPoint(state)
}

/** Whether a second point was given, whatever Undo took back since. */
function twoGiven(state: Drawn): boolean {
  return state.properties !== null
}

function typedNumber(ctx: ToolContext, id: string): number | null {
  const text = ctx.dynamicInput.getText(id).trim()
  if (text === "") return null
  const value = parseNumber(text)
  return value !== null && Number.isFinite(value) ? value : null
}
