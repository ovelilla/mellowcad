import { V, Vec2 } from "../../geometry/Vec2"
import { Vec3, length3, scale3, sub3 } from "../../geometry/Vec3"
import {
  BoxPrimitive,
  WedgePrimitive,
  createLine,
  createPolyline,
  createSolid,
} from "../../domain/entities"
import {
  ucsDirectionToWorld,
  ucsPointToWorld,
  worldPointToUcs,
} from "../../domain/ucs"
import { AddEntityCommand } from "../commands/entityCommands"
import {
  isCoordinateExpression,
  parseCoordinate,
} from "../input/coordinateInput"
import { ScenePrimitive } from "../../scene/types"
import { entityScenePrimitive } from "../SceneBuilder"
import type { MessageId } from "../EngineText"
import type { PromptId } from "../../locales/types"
import {
  CommandOption,
  CommandOptionOutcome,
  KeyInput,
  PointerInput,
  QuestionInput,
  Tool,
  ToolContext,
  ToolQuestion,
} from "./Tool"
import { currentColor, withCurrentProperties } from "./currentProperties"
import { pointAlongCursor } from "./directDistance"
import { pickedHeight, pointAsCursor } from "./heightPick"
import { SolidDefaults, resetTopRadius, solidDefaults } from "./solidDefaults"
import { heightDimension } from "./solidJig"
import { acuteHeading, headingInUcs } from "./ucsHeading"

/**
 * Where the solid's footprint lies, in the UCS: its centre, the way its
 * length runs (a wedge's slope runs down that way), its sides, and the Z it
 * rises from — a corner's, or the centre's when the solid is centred on it in
 * height too.
 */
interface Footprint {
  readonly center: Vec2
  readonly along: Vec2
  readonly length: number
  readonly width: number
  readonly z: number
  readonly centered: boolean
}

type Mode = "corner" | "center"

type BoxToolState =
  | { readonly phase: "first" }
  | { readonly phase: "center" }
  /** The other corner, or the corner from the centre, and Cube's and Length's length. */
  | {
      readonly phase: "other" | "cube" | "length"
      readonly mode: Mode
      readonly base: Vec3
      readonly cursor: Vec3
    }
  | {
      readonly phase: "width"
      readonly mode: Mode
      readonly base: Vec3
      readonly along: Vec2
      readonly length: number
      readonly cursor: Vec3
    }
  | {
      readonly phase: "height" | "twoFirst"
      readonly footprint: Footprint
      readonly from: Vec3
      readonly cursor: Vec3
    }
  | {
      readonly phase: "twoSecond"
      readonly footprint: Footprint
      readonly from: Vec3
      readonly first: Vec3
      readonly cursor: Vec3
    }

const PREVIEW_ID = "box-preview"
const UCS_X: Vec2 = { x: 1, y: 0 }
const UCS_Y: Vec2 = { x: 0, y: 1 }

/** The solid BOX makes, or WEDGE, which asks the same. */
export type BlockKind = "box" | "wedge"

const ZERO_LENGTH: Record<BlockKind, MessageId> = {
  box: "boxZeroLength",
  wedge: "wedgeZeroLength",
}
const ZERO_WIDTH: Record<BlockKind, MessageId> = {
  box: "boxZeroWidth",
  wedge: "wedgeZeroWidth",
}

/**
 * AutoCAD's BOX, as 2027's console asks it (solid/p01–p13), and WEDGE, which
 * asks the same (w01–w09): `Specify first corner or [Center]:`, then `Specify
 * other corner or [Cube/Length]:` and `Specify height or [2Point]:`. Center
 * asks `Specify center:` and `Specify corner or [Cube/Length]:`, the solid
 * then centred on it in height too; a negative cube or length, or one given
 * by a point, is twice as long about it (w09, x07, p356). A corner at another
 * Z sets the height without asking it (p06, p13). The height rises along the
 * UCS's Z, down when negative, from the other corner or, after Length, the
 * far one; a point gives its distance (p06, p10, p124). BOX's cube and length
 * turn towards the cursor or the point given, in plan (p03, p114), its width
 * to their side, a point's square to the length (p124), a typed width's sign
 * unread (p10); WEDGE's run along the UCS's X and its width along its Y, back
 * when typed negative, a point giving the distance alone, in space (w08,
 * p125). A wedge's tall end is at the first corner, or opposite the corner
 * given from its centre (w02, w09). The defaults are the primitives' shared
 * ones ({@link SolidDefaults}).
 */
export class BoxTool implements Tool {
  readonly id: BlockKind

  private state: BoxToolState = { phase: "first" }
  private lastScreen: Vec2 | null = null
  /** The height the mouse gives while the height is asked, which the ghost shows. */
  private rise = 0
  /**
   * This run's copy of the shared defaults, which its answers go into and its
   * prompts offer: the shared ones take it only when a solid is made, so a
   * cancelled run leaves them as they were (desktop primitives/d06).
   */
  private run: SolidDefaults

  constructor(
    private readonly kind: BlockKind = "box",
    private readonly defaults: SolidDefaults = solidDefaults()
  ) {
    this.id = kind
    this.run = { ...defaults }
  }

  onActivate(ctx: ToolContext): void {
    this.run = { ...this.defaults }
    ctx.setCursor("crosshair")
    ctx.selection.clear()
    this.state = { phase: "first" }
    this.openPoint(ctx, "boxFirstCornerOr")
  }

  onDeactivate(ctx: ToolContext): void {
    this.state = { phase: "first" }
    ctx.dynamicInput.close()
  }

  onNewDrawing(): void {
    resetTopRadius(this.defaults)
  }

  onPointerMove(input: PointerInput, ctx: ToolContext): void {
    this.lastScreen = input.screen
    if (this.state.phase !== "first" && this.state.phase !== "center") {
      this.state = { ...this.state, cursor: input.point }
    }
    if (this.state.phase === "height") {
      this.rise = this.heightAt(input, this.state.from, ctx)
    }
    this.showReading(ctx)
    ctx.dynamicInput.setPosition(input.screen)
    ctx.requestRender()
  }

  /**
   * The box reads what the cursor gives: the other corner's length and width
   * as RECTANG's, Length's length and heading, the width, the height's size
   * (desktop primitives/d01, d11; PRIM-D81).
   */
  private showReading(ctx: ToolContext): void {
    const state = this.state
    const live = (field: string, value: number) =>
      ctx.dynamicInput.setLive(field, value)
    switch (state.phase) {
      case "other": {
        if (state.mode !== "corner") return
        const from = worldPointToUcs(ctx.ucs, state.base)
        const to = worldPointToUcs(ctx.ucs, state.cursor)
        live("length", Math.abs(to.x - from.x))
        live("width", Math.abs(to.y - from.y))
        return
      }
      case "cube":
      case "length": {
        const reach =
          this.kind === "box"
            ? this.planDistance(state.base, state.cursor, ctx)
            : this.distanceTo(state.base, state.cursor)
        live("value", state.mode === "center" ? 2 * reach : reach)
        const way = V.sub(state.cursor, state.base)
        if (this.kind === "box" && V.length(way) > 0) {
          live("angle", acuteHeading(headingInUcs(ctx.ucs, way)))
        }
        return
      }
      case "width":
        live(
          "value",
          this.kind === "box"
            ? this.squareToLength(state, state.cursor, ctx)
            : this.distanceTo(this.widthBase(state, ctx), state.cursor)
        )
        return
      case "height":
        live("value", Math.abs(this.rise))
        return
    }
  }

  onPointerDown(input: PointerInput, ctx: ToolContext): void {
    if (input.button !== 0) return
    const state = this.state
    if (state.phase === "height") {
      this.takeHeight(this.heightAt(input, state.from, ctx), ctx)
      return
    }
    // The other corner is dragged in the first's plane; a snap keeps its own Z.
    this.takePoint(
      state.phase === "other" && !input.snap
        ? { ...input.point, z: state.base.z }
        : input.point,
      ctx
    )
  }

  onKeyDown(input: KeyInput, ctx: ToolContext): void {
    if (input.key === "Escape") {
      this.state = { phase: "first" }
      ctx.dynamicInput.close()
      ctx.requestRender()
    }
  }

  question(): PromptId | ToolQuestion {
    const state = this.state
    const { length, width, height } = this.run
    switch (state.phase) {
      case "first":
        return "boxFirstCornerOr"
      case "center":
        return "boxCenter"
      case "other":
        return state.mode === "center" ? "boxCornerOr" : "boxOtherCornerOr"
      case "cube":
      case "length":
        return length === null
          ? "boxLength"
          : { id: "boxLength", enter: length }
      case "width":
        return width === null ? "boxWidth" : { id: "boxWidth", enter: width }
      case "height":
        // German words the two apart: `Höhe angeben oder [2Punkt]:` but
        // `Höhe oder [2Punkt] angeben <10.0000>:` (27565, 27566).
        return height === null
          ? "boxHeightNoDefaultOr"
          : { id: "boxHeightOr", enter: height }
      case "twoFirst":
        return "specifyFirstPoint"
      case "twoSecond":
        return "specifySecondPoint"
    }
  }

  /**
   * Every point prompt says `Point or option keyword required.`, those with
   * no keyword too; every distance `…second point, or option keyword.`, the
   * width's too (p05).
   */
  takes(): QuestionInput | null {
    switch (this.state.phase) {
      case "center":
      case "twoFirst":
      case "twoSecond":
        return { refusal: "pointOrKeywordRequired" }
      case "other":
        // Its box holds a length and a width, and it still takes a point.
        return "point"
      case "cube":
      case "length":
      case "width":
      case "height":
        return {
          refusal: "requiresDistance",
          values: { points: "second", keyword: "yes" },
        }
      default:
        return null
    }
  }

  commandOptions(): readonly CommandOption[] {
    switch (this.state.phase) {
      case "first":
        return [{ id: "Center" }]
      case "other":
        return [{ id: "Cube" }, { id: "Length" }]
      case "height":
        return [{ id: "2Point" }]
      default:
        return []
    }
  }

  invokeOption(id: string, ctx: ToolContext): CommandOptionOutcome {
    const state = this.state
    if (state.phase === "first" && id === "Center") {
      this.state = { phase: "center" }
      this.openPoint(ctx, "boxCenter")
      return "continue"
    }
    if (state.phase === "other" && (id === "Cube" || id === "Length")) {
      this.state = { ...state, phase: id === "Cube" ? "cube" : "length" }
      this.openDistance(ctx, this.run.length)
      return "continue"
    }
    if (state.phase === "height" && id === "2Point") {
      this.state = { ...state, phase: "twoFirst" }
      this.openPoint(ctx, "specifyFirstPoint")
      return "continue"
    }
    return "unhandled"
  }

  /**
   * The centre and 2Point's points set LASTPOINT, though their refusal is
   * the command's (primitives/p341, p342).
   */
  setsLastPoint(): boolean | null {
    switch (this.state.phase) {
      case "center":
      case "twoFirst":
      case "twoSecond":
        return true
      default:
        return null
    }
  }

  wantsSnap(): boolean {
    return true
  }

  getConstraintAnchor(ctx: ToolContext): Vec3 | null {
    const state = this.state
    switch (state.phase) {
      case "other":
      case "cube":
      case "length":
        return state.base
      case "width":
        return this.widthBase(state, ctx)
      case "height":
        return state.from
      case "twoSecond":
        return state.first
      default:
        return null
    }
  }

  /**
   * The other corner is as picked under Ortho, which would make every box
   * flat; `<30` still locks it (desktop primitives/d03 a, b, d).
   */
  ignoresOrtho(): boolean {
    return this.state.phase === "other"
  }

  /** The footprint as the cursor stretches it, then the solid as its height does. */
  buildOverlay(ctx: ToolContext): ScenePrimitive[] {
    const state = this.state
    const stroke = { color: currentColor(ctx), width: 1 }
    if (state.phase === "other") {
      const footprint = this.cornerFootprint(
        state.mode,
        state.base,
        state.cursor,
        ctx
      )
      return footprint ? this.outline(footprint, ctx, stroke) : []
    }
    // BOX's length is a line from the corner, its width the footprint
    // (desktop primitives/d11); WEDGE's, unprobed, show none, as Cube's.
    if (state.phase === "length" && this.kind === "box") {
      const line = createLine(
        state.base,
        { ...state.cursor, z: state.base.z },
        ctx.document.getCurrentLayerId(),
        PREVIEW_ID
      )
      return entityScenePrimitive(ctx.viewport, line, stroke)
    }
    if (state.phase === "width" && this.kind === "box") {
      const width = this.squareToLength(state, state.cursor, ctx)
      if (width === 0) return []
      const { footprint } = this.widthFootprint(state, width, state.cursor, ctx)
      return this.outline(footprint, ctx, stroke)
    }
    if (state.phase === "height") {
      const up = ucsDirectionToWorld(ctx.ucs, { x: 0, y: 0, z: 1 })
      const across = ucsDirectionToWorld(ctx.ucs, { x: 0, y: 1, z: 0 })
      const dimension = heightDimension(
        ctx.viewport,
        state.from,
        scale3(up, 1 / length3(up)),
        this.rise,
        scale3(across, 1 / length3(across))
      )
      if (this.rise === 0) return dimension
      const solid = createSolid(
        this.primitive(state.footprint, this.rise, ctx),
        ctx.document.getCurrentLayerId(),
        PREVIEW_ID
      )
      return [
        ...entityScenePrimitive(ctx.viewport, solid, stroke),
        ...dimension,
      ]
    }
    return []
  }

  private outline(
    footprint: Footprint,
    ctx: ToolContext,
    stroke: { color: string; width: number }
  ): ScenePrimitive[] {
    const outline = createPolyline(
      footprintCorners(footprint).map((p) =>
        ucsPointToWorld(ctx.ucs, { ...p, z: footprint.z })
      ),
      true,
      ctx.document.getCurrentLayerId(),
      undefined,
      PREVIEW_ID
    )
    return entityScenePrimitive(ctx.viewport, outline, stroke)
  }

  private takePoint(point: Vec3, ctx: ToolContext): void {
    const state = this.state
    switch (state.phase) {
      case "first":
      case "center":
        this.state = {
          phase: "other",
          mode: state.phase === "first" ? "corner" : "center",
          base: point,
          cursor: point,
        }
        if (state.phase === "first") this.openCorner(ctx)
        else this.openPoint(ctx, "boxCornerOr")
        return
      case "other":
        this.takeCorner(point, ctx)
        return
      case "cube":
      case "length": {
        // BOX's in plan, WEDGE's in space (p114, p125); from the centre, the
        // point is half the length away (p356, p500).
        const reach =
          this.kind === "box"
            ? this.planDistance(state.base, point, ctx)
            : this.distanceTo(state.base, point)
        this.takeLength(state.mode === "center" ? 2 * reach : reach, point, ctx)
        return
      }
      case "width":
        this.takeWidth(
          this.kind === "box"
            ? this.squareToLength(state, point, ctx)
            : this.distanceTo(this.widthBase(state, ctx), point),
          point,
          ctx
        )
        return
      case "height":
        this.takeHeight(
          this.heightAt(pointAsCursor(point, ctx.viewport), state.from, ctx),
          ctx
        )
        return
      case "twoFirst":
        this.state = { ...state, phase: "twoSecond", first: point }
        this.openPoint(ctx, "specifySecondPoint")
        return
      case "twoSecond": {
        const height = this.distanceTo(state.first, point)
        if (height === 0) {
          // Asked again at the second point (p12).
          ctx.report(ctx.text.message("boxValueNonzero"), "error")
          return
        }
        this.commit(state.footprint, height, ctx)
        return
      }
    }
  }

  private distanceTo(from: Vec3, to: Vec3): number {
    return length3(sub3(to, from))
  }

  private planDistance(from: Vec3, to: Vec3, ctx: ToolContext): number {
    return V.length(
      V.sub(worldPointToUcs(ctx.ucs, to), worldPointToUcs(ctx.ucs, from))
    )
  }

  /**
   * BOX's width given by a point: its distance from the length's line in
   * plan (p124: `0,6` after a length heading 21.85° is 5.5688; p108, p109).
   */
  private squareToLength(
    state: Extract<BoxToolState, { phase: "width" }>,
    point: Vec3,
    ctx: ToolContext
  ): number {
    const base = worldPointToUcs(ctx.ucs, state.base)
    const aim = worldPointToUcs(ctx.ucs, point)
    return Math.abs(V.cross(state.along, V.sub(aim, base)))
  }

  /**
   * The other corner: a footprint on the UCS's axes, refused with no length
   * or width (p06); one at another Z than the first gives the height too.
   */
  private takeCorner(point: Vec3, ctx: ToolContext): void {
    if (this.state.phase !== "other") return
    const { mode, base } = this.state
    const from = worldPointToUcs(ctx.ucs, base)
    const to = worldPointToUcs(ctx.ucs, point)
    if (Math.abs(to.x - from.x) === 0) {
      ctx.report(ctx.text.message(ZERO_LENGTH[this.kind]), "error")
      return
    }
    if (Math.abs(to.y - from.y) === 0) {
      ctx.report(ctx.text.message(ZERO_WIDTH[this.kind]), "error")
      return
    }
    const footprint = this.cornerFootprint(mode, base, point, ctx)
    if (!footprint) return
    const rise = to.z - from.z
    if (rise !== 0) {
      this.commit(footprint, mode === "center" ? 2 * rise : rise, ctx)
      return
    }
    this.askHeight(footprint, point, ctx)
  }

  /**
   * The footprint runs along the UCS's X, turned 180 when the corner lies at
   * a smaller X (p123: BOX's `Rotation: 180`, as WEDGE's, w08): a wedge's
   * slopes down away from the first corner, or towards the corner given from
   * its centre (w09).
   */
  private cornerFootprint(
    mode: Mode,
    base: Vec3,
    corner: Vec3,
    ctx: ToolContext
  ): Footprint | null {
    const from = worldPointToUcs(ctx.ucs, base)
    const to = worldPointToUcs(ctx.ucs, corner)
    const dx = Math.abs(to.x - from.x)
    const dy = Math.abs(to.y - from.y)
    if (dx === 0 || dy === 0) return null
    const centered = mode === "center"
    const back = to.x < from.x
    return {
      center: centered ? from : V.lerp(from, to, 0.5),
      along: back ? V.scale(UCS_X, -1) : UCS_X,
      length: centered ? 2 * dx : dx,
      width: centered ? 2 * dy : dy,
      z: from.z,
      centered,
    }
  }

  /**
   * Cube's or Length's length: typed, BOX's along the cursor, WEDGE's along
   * the UCS's X, either backwards when negative (p10, w08); a point, its
   * distance, BOX's towards it (p03). From the centre a negative one is twice
   * as long (w09, x07), as a point is (p356, p500). The length made is the
   * next one offered (p10).
   */
  private takeLength(length: number, toward: Vec3, ctx: ToolContext): void {
    const state = this.state
    if (state.phase !== "cube" && state.phase !== "length") return
    if (length === 0) {
      ctx.report(ctx.text.message(ZERO_LENGTH[this.kind]), "error")
      return
    }
    const base = worldPointToUcs(ctx.ucs, state.base)
    const aim = worldPointToUcs(ctx.ucs, toward)
    const heading = V.sub(aim, base)
    const along0 =
      this.kind === "box" && V.length(heading) > 0
        ? V.normalize(heading)
        : UCS_X
    const along = length < 0 ? V.scale(along0, -1) : along0
    const centered = state.mode === "center"
    const size = Math.abs(length) * (centered && length < 0 ? 2 : 1)
    this.run.length = size
    if (state.phase === "length") {
      this.state = {
        phase: "width",
        mode: state.mode,
        base: state.base,
        along,
        length: size,
        cursor: state.cursor,
      }
      this.openDistance(ctx, this.run.width)
      return
    }
    // A box's cube is wide to the left of its length (p03, p10); a wedge's
    // towards the UCS's Y, or back with a negative one, as its width is.
    const side =
      this.kind === "box"
        ? V.perpendicular(along)
        : V.scale(UCS_Y, Math.sign(length))
    const footprint: Footprint = {
      center: centered
        ? base
        : V.add(base, V.scale(V.add(along, side), size / 2)),
      along,
      length: size,
      width: size,
      z: base.z,
      centered,
    }
    this.commit(footprint, size, ctx)
  }

  /** Where the width is measured from: the length's far end (its prompt's base point, p02). */
  private widthBase(
    state: Extract<BoxToolState, { phase: "width" }>,
    ctx: ToolContext
  ): Vec3 {
    return this.footprintPoint(state, { x: 0, y: 0 }, ctx)
  }

  /**
   * The point `side` (a width, signed) beside the length's far end, in the
   * world, at the base's Z: the width's base with none, the far corner with
   * the width's (p124).
   */
  private footprintPoint(
    state: Extract<BoxToolState, { phase: "width" }>,
    side: Vec2,
    ctx: ToolContext
  ): Vec3 {
    const half = state.mode === "center" ? 0.5 : 1
    const base = worldPointToUcs(ctx.ucs, state.base)
    const end = V.add(
      base,
      V.scale(V.add(V.scale(state.along, state.length), side), half)
    )
    return ucsPointToWorld(ctx.ucs, { ...end, z: base.z })
  }

  /**
   * Length's width. BOX's lies on the side of the length the cursor or the
   * point is; with the cursor exactly on its line, the right one only past
   * the length's end, else the left (desktop primitives/d03 f: the console's
   * sides there were its cursor's noise, p03, x07, p124); a typed width's sign
   * is not read (p10's -5). WEDGE's lies towards the UCS's Y, back when typed
   * negative, a point giving its distance alone (w08).
   */
  private takeWidth(width: number, toward: Vec3, ctx: ToolContext): void {
    const state = this.state
    if (state.phase !== "width") return
    if (width === 0) {
      ctx.report(ctx.text.message(ZERO_WIDTH[this.kind]), "error")
      return
    }
    this.run.width = Math.abs(width)
    const { footprint, far } = this.widthFootprint(state, width, toward, ctx)
    // The height is measured from the far corner, centre plus half of each
    // from the centre (p124: 11.6619 and 5.8310 at the first point).
    this.askHeight(footprint, far, ctx)
  }

  /** The footprint {@link takeWidth} makes, and its far corner. */
  private widthFootprint(
    state: Extract<BoxToolState, { phase: "width" }>,
    width: number,
    toward: Vec3,
    ctx: ToolContext
  ): { footprint: Footprint; far: Vec3 } {
    const size = Math.abs(width)
    const base = worldPointToUcs(ctx.ucs, state.base)
    let side: Vec2
    if (this.kind === "wedge") {
      side = V.scale(UCS_Y, Math.sign(width))
    } else {
      const off = V.sub(worldPointToUcs(ctx.ucs, toward), base)
      const turn = V.cross(state.along, off)
      const end = state.length * (state.mode === "center" ? 0.5 : 1)
      const left = turn > 0 || (turn === 0 && V.dot(state.along, off) <= end)
      side = V.scale(V.perpendicular(state.along), left ? 1 : -1)
    }
    const centered = state.mode === "center"
    const footprint: Footprint = {
      center: centered
        ? base
        : V.add(
            V.add(base, V.scale(state.along, state.length / 2)),
            V.scale(side, size / 2)
          ),
      along: state.along,
      length: state.length,
      width: size,
      z: base.z,
      centered,
    }
    return {
      footprint,
      far: this.footprintPoint(state, V.scale(side, size), ctx),
    }
  }

  private askHeight(footprint: Footprint, from: Vec3, ctx: ToolContext): void {
    this.state = { phase: "height", footprint, from, cursor: from }
    // The height prompt's base is LASTPOINT: after Length the far corner,
    // from the centre at its Z (primitives/p341, p356, p500).
    ctx.setLastPoint(from)
    this.rise = 0
    this.openDistance(ctx, this.run.height)
    ctx.requestRender()
  }

  /** The height the mouse gives up the UCS's Z from `from`. */
  private heightAt(
    input: Parameters<typeof pickedHeight>[0],
    from: Vec3,
    ctx: ToolContext
  ): number {
    const up = ucsDirectionToWorld(ctx.ucs, { x: 0, y: 0, z: 1 })
    return pickedHeight(input, from, scale3(up, 1 / length3(up)), ctx.viewport)
  }

  /** `Value must be nonzero.` for none, and the prompt asked again (p06). */
  private takeHeight(height: number, ctx: ToolContext): void {
    if (this.state.phase !== "height") return
    if (height === 0) {
      ctx.report(ctx.text.message("boxValueNonzero"), "error")
      return
    }
    this.commit(this.state.footprint, height, ctx)
  }

  private primitive(
    footprint: Footprint,
    height: number,
    ctx: ToolContext
  ): BoxPrimitive | WedgePrimitive {
    const up = Math.sign(height)
    // Centred, its base is half its height back from the centre (p13).
    const z = footprint.centered ? footprint.z - height / 2 : footprint.z
    const toWorld = (d: Vec2 | Vec3) => {
      const w = ucsDirectionToWorld(ctx.ucs, d)
      const n = length3(w)
      return { x: w.x / n, y: w.y / n, z: w.z / n }
    }
    return {
      kind: this.kind,
      position: ucsPointToWorld(ctx.ucs, { ...footprint.center, z }),
      xAxis: toWorld(footprint.along),
      normal: toWorld({ x: 0, y: 0, z: up }),
      length: footprint.length,
      width: footprint.width,
      height: Math.abs(height),
    }
  }

  private commit(footprint: Footprint, height: number, ctx: ToolContext): void {
    this.run.height = height
    Object.assign(this.defaults, this.run)
    const solid = createSolid(
      this.primitive(footprint, height, ctx),
      ctx.document.getCurrentLayerId()
    )
    this.state = { phase: "first" }
    ctx.execute(new AddEntityCommand(withCurrentProperties(solid, ctx)))
    ctx.endCommand()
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
   * The other corner's box, RECTANG's: the length and the width the cursor
   * gives (desktop primitives/d11), a number typed in it a side, the other
   * the cursor's (desktop primitives/d03 c's first run, dynamic input on:
   * `10` with the cursor at 10,5.05 made 10 by 5.0467); a coordinate typed in it is the corner, relative to the
   * first (d11). The command line still answers the corner, a number
   * there a direct distance (`commandLinePoint`).
   */
  private openCorner(ctx: ToolContext): void {
    ctx.dynamicInput.open({
      fields: [
        { id: "length", prompt: "length", kind: "distance" },
        { id: "width", prompt: "width", kind: "distance" },
      ],
      commit: (values, commitCtx) =>
        this.takeSides(values.length, values.width, commitCtx),
      point: (values, pointCtx) =>
        this.sidesCorner(values.length, values.width, pointCtx),
      commitRaw: (commitCtx) => this.commitTypedPoint(commitCtx),
      commandLinePoint: true,
    })
    ctx.dynamicInput.setLive("length", 0)
    ctx.dynamicInput.setLive("width", 0)
    ctx.dynamicInput.setPosition(this.lastScreen ?? { x: 0, y: 0 })
    ctx.requestRender()
  }

  /** The corner `length` by `width` from the first, in the cursor's quadrant. */
  private takeSides(length: number, width: number, ctx: ToolContext): void {
    const corner = this.sidesCorner(length, width, ctx)
    if (corner) this.takeCorner(corner, ctx)
  }

  /** The corner {@link takeSides} takes, or null. */
  private sidesCorner(
    length: number,
    width: number,
    ctx: ToolContext
  ): Vec3 | null {
    const state = this.state
    if (state.phase !== "other") return null
    const from = worldPointToUcs(ctx.ucs, state.base)
    const to = worldPointToUcs(ctx.ucs, state.cursor)
    const sign = (value: number) => (value < 0 ? -1 : 1)
    return ucsPointToWorld(ctx.ucs, {
      x: from.x + sign(to.x - from.x) * length,
      y: from.y + sign(to.y - from.y) * width,
      z: from.z,
    })
  }

  /**
   * A distance's box, `<default>` the last one given if any: a number typed
   * is the value, a coordinate a point measured from the prompt's base, and
   * Enter takes the default or is refused as `FOO` is (p04, p11) — but at
   * WEDGE's width, where it is a width of 0 (w04). BOX's length shows its
   * heading beside it (d11).
   */
  private openDistance(ctx: ToolContext, value: number | null): void {
    const { phase } = this.state
    const heading =
      this.kind === "box" && (phase === "cube" || phase === "length")
    ctx.dynamicInput.open({
      fields: [
        {
          id: "value",
          // Labelled as RECTANG's and CIRCLE's, the box reading the cursor.
          prompt:
            phase === "width"
              ? "width"
              : phase === "height"
                ? "height"
                : "length",
          kind: "distance",
        },
        ...(heading
          ? [{ id: "angle", prompt: "angle" as const, kind: "angle" as const }]
          : []),
      ],
      commit: (values, commitCtx) => {
        if (!Number.isFinite(values.value)) return
        const state = this.state
        const angle = commitCtx.dynamicInput.getText("angle").trim()
        if ((state.phase === "cube" || state.phase === "length") && angle) {
          const toward = pointAlongCursor(commitCtx, state.base, state.cursor, {
            distance: 1,
            angle: values.angle,
          })
          this.takeLength(values.value, toward ?? state.cursor, commitCtx)
          return
        }
        this.takeValue(values.value, commitCtx)
      },
      commitRaw: (commitCtx) => {
        if (commitCtx.dynamicInput.hasTypedText()) {
          return this.commitTypedPoint(commitCtx)
        }
        // The box shows the cursor's reading, Enter the default.
        if (value !== null) {
          this.takeValue(value, commitCtx)
          return true
        }
        if (this.kind === "wedge" && this.state.phase === "width") {
          commitCtx.report(
            commitCtx.text.message(ZERO_WIDTH[this.kind]),
            "error"
          )
          return true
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
    if (value !== null) ctx.dynamicInput.setDefault("value", value)
    // A length typed alone takes the cursor's heading, never none.
    if (heading) ctx.dynamicInput.setLive("angle", 0)
    ctx.dynamicInput.setPosition(this.lastScreen ?? { x: 0, y: 0 })
    ctx.requestRender()
  }

  /** A typed length, width or height. */
  private takeValue(value: number, ctx: ToolContext): void {
    const state = this.state
    switch (state.phase) {
      case "cube":
      case "length":
        this.takeLength(value, state.cursor, ctx)
        return
      case "width":
        this.takeWidth(value, state.cursor, ctx)
        return
      case "height":
        this.takeHeight(value, ctx)
        return
    }
  }

  /** A coordinate typed at any prompt is the point it names; Enter at a point is refused (p11). */
  private commitTypedPoint(ctx: ToolContext): boolean {
    const field = ctx.dynamicInput.getActiveFieldId()
    const text = field === null ? "" : ctx.dynamicInput.getText(field).trim()
    if (!ctx.dynamicInput.hasTypedText()) {
      ctx.report(ctx.text.message("pointOrKeywordRequired"), "error")
      return true
    }
    if (!isCoordinateExpression(text)) return false
    const base = this.getConstraintAnchor(ctx)
    const state = this.state
    const point = parseCoordinate(text, {
      lastPoint: base ?? ctx.lastPoint,
      relativeByDefault: base !== null,
      ucs: ctx.ucs,
      // An other corner with no Z lies at the first's (p07: 50,0,3, then
      // 60,20 still asks the height).
      elevation:
        state.phase === "other"
          ? worldPointToUcs(ctx.ucs, state.base).z
          : ctx.elevation,
    })
    if (!point) return false
    this.takePoint(point, ctx)
    return true
  }
}

/** The footprint's corners in the UCS, round from its first. */
function footprintCorners(footprint: Footprint): Vec2[] {
  const u = V.scale(footprint.along, footprint.length / 2)
  const v = V.scale(V.perpendicular(footprint.along), footprint.width / 2)
  const c = footprint.center
  return [
    V.sub(V.sub(c, u), v),
    V.sub(V.add(c, u), v),
    V.add(V.add(c, u), v),
    V.add(V.sub(c, u), v),
  ]
}
