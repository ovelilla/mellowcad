import {
  Vec3,
  add3,
  cross3,
  dot3,
  length3,
  normalize3,
  scale3,
  sub3,
} from "./Vec3"
import { arbitraryAxis } from "./ocs"
import { sweptCorners } from "./railSweeps"
import {
  BSplineCurve,
  bsplineBreakpoints,
  bsplineDomain,
  bsplineJoined,
  bsplineReversed,
  bsplineSegment,
} from "./nurbs"
import { normalizeAngle } from "./primitives"
import {
  EdgeTrace,
  curveTrace,
  edgeTrace,
  traceMeetings,
  traceNearest,
} from "./brepCurves"
import { surfaceFrame, surfacePoint } from "./faceDomains"
import {
  FaceRegion,
  UV,
  faceRegion,
  regionPoles,
  measuredFace,
  primitiveDomain,
  regionContains,
  regionLoopsArea,
  surfaceParams,
  surfacePeriods,
} from "./faceRegions"
import { MODEL_TOLERANCE } from "./planarCurves"
import { loopArea, pointInFaces } from "./planarRegions"
import {
  FacePlace,
  boxesOverlap,
  faceAxisReach,
  faceBeyond,
  faceBox,
  faceNormal,
  facePlace,
  inBox,
  lineSurfaceHits,
  pointInSolid,
  solidBox,
} from "./brepQueries"
import {
  FaceReach,
  SpaceCurve,
  onBoth,
  lyingApart,
  partlyLying,
  spaceTrace,
  surfacesMeet,
} from "./intersections"
import {
  curveSurfaceHits,
  onThree,
  sameSurface,
  surfaceLevel,
} from "./surfaces"
import {
  Box3,
  Brep,
  BrepCurve,
  BrepEdge,
  BrepFace,
  BrepLoop,
  BrepSurface,
  FaceDomain,
  boxOfPoints,
  brepIsClosed,
  brepOpening,
  planarFace,
  sweptSpan,
  unsigned0,
  unsignedDomain,
} from "./solids"
import type { Vec2 } from "./Vec2"

/**
 * UNION, SUBTRACT and INTERSECT of two solids' B-reps, as ACIS combines
 * them: every edge of each cut where it pierces the other's faces, every
 * pair of faces that meet cut along their meeting (`intersections.ts`), a
 * face lying on the other's surface imprinted with the other's edges; each
 * face split by its cuts into pieces, each piece sorted by a point of it —
 * inside the other solid, outside it, or on a face of it facing the same way
 * or the other — and kept by the operation; the pieces sewn on their shared
 * edges, and faces of one surface that meet merged again, edges of one curve
 * joined (union/k02: two boxes side by side unite into one box of six faces).
 */

export type SolidOperation = "union" | "intersect" | "subtract"

/** Why a boolean could not be made: a pair of surfaces with no closed form here, or a result that does not close. */
export class SolidBooleanError extends Error {
  constructor(readonly reason: "unsupported" | "failed") {
    super(reason)
    this.name = "SolidBooleanError"
  }
}

/** Points within the model's tolerance are one vertex; a grid finds them in constant time. */
class Points {
  readonly points: Vec3[] = []
  private readonly cells = new Map<string, number[]>()

  constructor(private readonly tolerance: number) {}

  private key(x: number, y: number, z: number) {
    return `${x},${y},${z}`
  }

  find(p: Vec3): number {
    const s = this.tolerance * 4
    const cx = Math.floor(p.x / s)
    const cy = Math.floor(p.y / s)
    const cz = Math.floor(p.z / s)
    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        for (let dz = -1; dz <= 1; dz++) {
          for (const i of this.cells.get(this.key(cx + dx, cy + dy, cz + dz)) ??
            []) {
            if (length3(sub3(this.points[i], p)) <= this.tolerance) return i
          }
        }
      }
    }
    return -1
  }

  add(p: Vec3): number {
    const found = this.find(p)
    if (found >= 0) return found
    const s = this.tolerance * 4
    const index = this.points.length
    this.points.push(p)
    const key = this.key(
      Math.floor(p.x / s),
      Math.floor(p.y / s),
      Math.floor(p.z / s)
    )
    const bucket = this.cells.get(key)
    if (bucket) bucket.push(index)
    else this.cells.set(key, [index])
    return index
  }
}

/** A piece of an edge or of a meeting curve, between two vertices of the pool. */
interface Piece {
  readonly start: number
  readonly end: number
  readonly curve: BrepCurve
  readonly mid: Vec3
}

/** A face's use of a piece. */
interface Use {
  readonly piece: number
  readonly reversed: boolean
}

/** A face of one solid split into its pieces, or left whole. */
interface Patch {
  readonly solid: 0 | 1
  readonly face: BrepFace
  readonly surface: BrepSurface
  readonly domain: FaceDomain | undefined
  readonly loops: Use[][]
}

/** The tolerance a pair of solids is combined at: the model's, as large as their coordinates need. */
function toleranceOf(a: Brep, b: Brep): number {
  let size = 1
  for (const box of [solidBox(a), solidBox(b)]) {
    for (const p of [box.min, box.max]) {
      size = Math.max(size, Math.abs(p.x), Math.abs(p.y), Math.abs(p.z))
    }
  }
  return MODEL_TOLERANCE * Math.max(1, size / 1000)
}

/** Pieces of one curve, cut where the points that lie on it are. */
function piecesOf(
  trace: EdgeTrace,
  from: number,
  to: number,
  cuts: number[],
  closed: boolean,
  tolerance: number
): [number, number][] {
  const lo = Math.min(from, to)
  const hi = Math.max(from, to)
  const at = cuts.filter((t) => t > lo && t < hi).sort((x, y) => x - y)
  const stops: number[] = [lo]
  for (const t of at) {
    if (
      length3(sub3(trace.point(t), trace.point(stops[stops.length - 1]))) >
        tolerance &&
      length3(sub3(trace.point(t), trace.point(hi))) > tolerance
    ) {
      stops.push(t)
    }
  }
  stops.push(hi)
  void closed
  const out: [number, number][] = []
  for (let i = 1; i < stops.length; i++) out.push([stops[i - 1], stops[i]])
  return out
}

/** The two surfaces an edge's faces meet along, null where it has not two or they are one. */
function edgeSurfaces(
  brep: Brep,
  edge: number
): [BrepSurface, BrepSurface] | null {
  const found = brep.faces.filter((f) =>
    f.loops.some((loop) => loop.some((c) => c.edge === edge))
  )
  if (found.length !== 2) return null
  const [f, g] = found
  return sameSurface(f.surface, g.surface, MODEL_TOLERANCE)
    ? null
    : [f.surface, g.surface]
}

/** The curve of an edge's stretch from `a` to `b` of its own parameter. */
function stretchCurve(curve: BrepCurve, a: number, b: number): BrepCurve {
  if (curve.kind === "swept") {
    const [t0, t1] = sweptSpan(curve)
    return a <= t0 && b >= t1 ? curve : { ...curve, span: [a, b] }
  }
  if (curve.kind !== "spline") return curve
  const { start, end } = bsplineDomain(curve.curve)
  if (a <= start && b >= end) return curve
  return { kind: "spline", curve: splineStretch(curve.curve, a, b) }
}

/**
 * A spline's stretch from `a` to `b`, an end within rounding of a knot taken
 * at the knot. WHY: cut at 3.0000000000000004 beside the knot 3 (where two
 * extruded splines part), the stretch kept a span 4e-16 wide at its end,
 * its derivative there nonsense, and the walk round a face left that way.
 */
function splineStretch(c: BSplineCurve, a: number, b: number): BSplineCurve {
  const near = roundingStep(c)
  const snap = (x: number) => {
    for (const k of bsplineBreakpoints(c)) {
      if (Math.abs(x - k) <= Math.max(1e-12 * Math.max(1, Math.abs(k)), near))
        return k
    }
    return x
  }
  const [x, y] = [snap(a), snap(b)]
  // A stretch narrower than that, both ends on one knot, is cut as it is.
  return x === y ? bsplineSegment(c, a, b) : bsplineSegment(c, x, y)
}

/**
 * Below this share of its coordinates' size a step along a curve is their
 * rounding, some 45 to 90 of their last bits. WHY not 1e-15: snapped cuts
 * lay up to 0.93 of that step from their knots, others 1.1 of it unsnapped
 * (its second reading); far under the tolerance still (1e-9 at 1e5 from the
 * origin, where it is 1e-4).
 */
const STRETCH_ROUNDING = 1e-14

/**
 * The step of a spline's parameter its points move by about
 * {@link STRETCH_ROUNDING} of their coordinates' size, at its mean speed.
 * WHY: a cut found on a meeting 1e5 from the origin lies only within a few
 * of its last bits of a knot, 1.6e-11 off where 1e-12 of the parameter was
 * snapped: the span left between was one point, the derivative at the
 * stretch's end nought, and the walk round a bar tangent to a torus top
 * and bottom, reading no way out of the touch, joined three patches into
 * one (220 of 2,553 off, closed).
 */
function roundingStep(c: BSplineCurve): number {
  const { start, end } = bsplineDomain(c)
  let size = 0
  let run = 0
  c.controlPoints.forEach((p, i) => {
    size = Math.max(size, Math.abs(p.x), Math.abs(p.y), Math.abs(p.z))
    if (i > 0) run += length3(sub3(p, c.controlPoints[i - 1]))
  })
  const speed = run / (end - start)
  return speed > 0 ? (STRETCH_ROUNDING * size) / speed : 0
}

/** A closed spline run from `t` round to `t` again: the same curve, its first point moved. */
function closedFrom(c: BSplineCurve, t: number): BSplineCurve {
  const { start, end } = bsplineDomain(c)
  const u =
    bsplineBreakpoints(c).find(
      (k) => Math.abs(t - k) <= 1e-12 * Math.max(1, Math.abs(k))
    ) ?? t
  if (u <= start || u >= end) return c
  return bsplineJoined([splineStretch(c, u, end), splineStretch(c, start, u)])
}

/** A meeting curve's stretch as an edge's curve. */
function meetingCurve(c: SpaceCurve, a: number, b: number): BrepCurve {
  switch (c.kind) {
    case "line":
      return { kind: "line" }
    case "circle":
      return {
        kind: "circle",
        center: c.center,
        normal: c.normal,
        radius: c.radius,
      }
    case "ellipse":
      return {
        kind: "ellipse",
        center: c.center,
        normal: c.normal,
        majorAxis: c.majorAxis,
        ratio: c.ratio,
      }
    case "spline": {
      const { start, end } = bsplineDomain(c.curve)
      if (a <= start && b >= end) return { kind: "spline", curve: c.curve }
      return { kind: "spline", curve: splineStretch(c.curve, a, b) }
    }
  }
}

/** A curve an edge piece may take, and the surfaces it lies on: its own edge's faces'. */
interface Variant {
  /** Null where it cannot be run the made piece's way (a swept edge). */
  readonly curve: BrepCurve | null
  readonly natives: readonly BrepSurface[]
  /** How far it lies from the piece's first curve, at most. */
  readonly apart: number
}

/** Where along an edge's curve {@link otherVariant} reads how far it lies from a piece. */
const VARIANT_FRACTIONS = [0.1, 0.25, 0.5, 0.75, 0.9]

/**
 * An edge's curve found on a piece already made, run the piece's way, and
 * how far it lies from the piece. WHY not at its mid alone: two splines one
 * of whose control points was nudged part away from it, and read there
 * they were one.
 */
function otherVariant(
  points: readonly Vec3[],
  made: Piece,
  start: number,
  end: number,
  curve: BrepCurve,
  mid: Vec3
): { curve: BrepCurve | null; apart: number } | null {
  if (made.curve.kind === "point" || curve.kind === "point") return null
  const there = curveTrace(points[made.start], points[made.end], made)
  const near = traceNearest(there, mid)
  const own = curveTrace(points[start], points[end], { start, end, curve })
  const at = traceNearest(own, mid)
  const against = dot3(there.derivative(near.t), own.derivative(at.t)) < 0
  let apart = near.distance
  for (const f of VARIANT_FRACTIONS) {
    const p = own.point(own.t0 + (own.t1 - own.t0) * f)
    apart = Math.max(apart, traceNearest(there, p).distance)
  }
  return { curve: against ? reversedCurve(curve) : curve, apart }
}

/** The curve run the other way, null where its kind cannot say so. */
function reversedCurve(curve: BrepCurve): BrepCurve | null {
  switch (curve.kind) {
    case "line":
    case "point":
      return curve
    case "spline":
      return { kind: "spline", curve: bsplineReversed(curve.curve) }
    case "circle":
    case "ellipse":
      return { ...curve, normal: unsigned0(scale3(curve.normal, -1)) }
    case "swept":
      return null
  }
}

/**
 * The working B-rep with each edge piece on the curve of the edge whose
 * faces the kept faces using it lie on. WHY: two edges, one of each solid,
 * between the same ends and within ten tolerances, are one piece, the
 * first's curve; where they part by more than a trace that curve lies off
 * the other's faces. Two extruded splines reaching their shared end nearly
 * along one tangent cross again 0.075 from it, a sheet under 1e-6 wide
 * between: the union's face there lay on B, its edges on A, and three
 * operations of six came off by a third of the sheet (4.2e-7), closed and
 * Euler's. Where no curve is every such face's own and two of those faces
 * fold back onto each other there (the sheet itself kept, a face on each
 * side of it), refused. Where they meet at an angle, the first is kept, as
 * before: SWEEP's pieces on a turn's inside, a cylinder's face and a
 * torus', meet along the cut each was trimmed by, each curve a fit of it,
 * and refused they were not made; two distinct curves a hair apart there
 * (a cylinder on one 3e-7 wider) stay off by the sheet between them.
 */
function nativeCurves(
  work: Brep,
  kept: readonly { patch: Patch; flip: boolean }[],
  variants: ReadonlyMap<number, readonly Variant[]>,
  solids: readonly [Brep, Brep],
  tolerance: number
): Brep {
  const users = new Map<number, { patch: Patch; flip: boolean }[]>()
  for (const use of kept) {
    for (const loop of use.patch.loops) {
      for (const u of loop) {
        if ((variants.get(u.piece)?.length ?? 0) < 2) continue
        const list = users.get(u.piece)
        if (list) list.push(use)
        else users.set(u.piece, [use])
      }
    }
  }
  if (users.size === 0) return work
  const box = boxOfPoints([
    ...Object.values(solidBox(solids[0])),
    ...Object.values(solidBox(solids[1])),
  ])!
  const size = length3(sub3(box.max, box.min))
  const edges = [...work.edges]
  for (const [piece, faces] of users) {
    const options = variants.get(piece)!
    const native = (v: Variant, s: BrepSurface) =>
      v.natives.some((n) => n === s || sameSurface(n, s, tolerance))
    const fits = options.filter((v) =>
      faces.every(
        ({ patch }) =>
          native(v, patch.surface) ||
          !options.some((w) => native(w, patch.surface))
      )
    )
    const fit = fits.find((v) => v.curve !== null)
    if (fit) {
      if (fit !== options[0])
        edges[piece] = { ...edges[piece], curve: fit.curve! }
      continue
    }
    const edge = work.edges[piece]
    const trace = curveTrace(
      work.vertices[edge.start],
      work.vertices[edge.end],
      edge
    )
    // A sheet whose area is under the volume's rounding is no sheet: two
    // splines leaving a shared end 2e-7 rad apart, the wedge between them
    // kept by a difference, 5.5e-21 of their size squared, exact as it was.
    // WHY along the trace: a closed piece's ends are one point, and two
    // rings one pulled out 1e-8 came 3.2e-7 off by its chord (a second
    // reading's finding).
    const apart = Math.max(...options.map((v) => v.apart))
    let length = 0
    for (let i = 1; i <= SHEET_SAMPLES; i++) {
      const at = (k: number) =>
        trace.point(trace.t0 + ((trace.t1 - trace.t0) * k) / SHEET_SAMPLES)
      length += length3(sub3(at(i), at(i - 1)))
    }
    if (apart * length <= SHEET_NEGLIGIBLE * size * size) continue
    const mid = trace.point((trace.t0 + trace.t1) / 2)
    const normals = faces.map(({ patch, flip }) =>
      scale3(faceNormal(solids[patch.solid], patch.face, mid), flip ? -1 : 1)
    )
    for (let i = 0; i < faces.length; i++) {
      for (let j = i + 1; j < faces.length; j++) {
        if (dot3(normals[i], normals[j]) < -FOLDED_COSINE) {
          throw new SolidBooleanError("unsupported")
        }
      }
    }
    // Two curves on one surface no face using the piece lies on bound a
    // step between those faces along it, which no face here holds. WHY
    // refused: a cylinder on an extruded rational circle 1e-11 to 1e-8
    // wider, their union's faces joined on one of the circles, came out a
    // third or two thirds of the sheet off and open by its ring. Only past
    // how far either curve lies off its own surfaces: SWEEP's pieces on a
    // corner's inside between two arcs, two tori cut by one plane, meet on
    // fits of one curve 4.4e-9 apart, each 3.5e-9 to 4.7e-9 off its tori.
    const used = (s: BrepSurface) =>
      faces.some(({ patch }) => sameSurface(patch.surface, s, tolerance))
    const off = options.map((v) => variantOff(work, edge, v))
    for (let i = 0; i < options.length; i++) {
      for (let j = i + 1; j < options.length; j++) {
        const gap =
          i === 0
            ? options[j].apart
            : Math.abs(options[j].apart - options[i].apart)
        if (gap <= STEP_MARGIN * (off[i] + off[j])) continue
        if (options[i].natives.some((s) => !used(s) && native(options[j], s))) {
          throw new SolidBooleanError("unsupported")
        }
      }
    }
  }
  return { ...work, edges }
}

/**
 * Faces whose outward normals are opposite within this, as a cosine, where
 * they share an edge fold back onto each other: a sheet between them.
 * Two extruded splines' sides at their crossing 0.075 from a shared end are
 * 6e-5 rad from it.
 */
const FOLDED_COSINE = Math.cos(0.1)

/** The share of the solids' size squared under which a sheet {@link nativeCurves} finds folded is left as it is: the volume's rounding. */
const SHEET_NEGLIGIBLE = 1e-18

/** Chords a piece's length is read along by {@link nativeCurves}. */
const SHEET_SAMPLES = 16

/**
 * How many times farther than either lies off its own surfaces two curves
 * of a piece must part for {@link nativeCurves} to take them as two: a
 * fit's offset off its surfaces is of the order of its offset off the
 * curve it fits.
 */
const STEP_MARGIN = 10

/**
 * How far a piece's variant lies off its surfaces, at most, where
 * {@link otherVariant} reads it; infinite where it has no curve of its own.
 */
function variantOff(work: Brep, edge: BrepEdge, v: Variant): number {
  if (!v.curve) return Infinity
  const trace = curveTrace(work.vertices[edge.start], work.vertices[edge.end], {
    start: edge.start,
    end: edge.end,
    curve: v.curve,
  })
  let most = 0
  for (const f of VARIANT_FRACTIONS) {
    const q = trace.point(trace.t0 + (trace.t1 - trace.t0) * f)
    for (const s of v.natives) {
      const level = surfaceLevel(s, q)
      const size = length3(level.gradient)
      most = Math.max(most, size > 0 ? Math.abs(level.value) / size : Infinity)
    }
  }
  return most
}

/**
 * Whether a piece already made runs against one asked for from `start` along
 * `curve`: from its other end, or round a closed curve the other way (a
 * circle or an ellipse about the opposite normal).
 */
function runsAgainst(piece: Piece, start: number, curve: BrepCurve): boolean {
  if (piece.start !== piece.end) return piece.start !== start
  const a = piece.curve
  if (
    (a.kind === "circle" || a.kind === "ellipse") &&
    (curve.kind === "circle" || curve.kind === "ellipse")
  ) {
    return dot3(a.normal, curve.normal) < 0
  }
  return false
}

function isClosedCurve(c: SpaceCurve): boolean {
  return (
    c.kind === "circle" ||
    c.kind === "ellipse" ||
    (c.kind === "spline" && c.closed)
  )
}

/** The face's domain, a primitive's made explicit, run the other way when `flip`. */
function domainOf(
  brep: Brep,
  face: BrepFace,
  flip: boolean
): FaceDomain | undefined {
  if (face.surface.kind === "plane") return undefined
  const d = face.domain ?? primitiveDomain(brep, face) ?? undefined
  if (!d) return undefined
  return flip ? { u: [d.u[1], d.u[0]], v: [d.v[0], d.v[1]] } : d
}

/**
 * The boolean of `a` and `b`: their union, their intersection, or `a` less
 * `b`. Null when nothing is left (INTERSECT's empty result, a SUBTRACT that
 * takes all); a union of solids apart is one B-rep of several shells, as
 * ACIS's is of several lumps (union/k03). Throws {@link SolidBooleanError}.
 */
export function brepBoolean(op: SolidOperation, a: Brep, b: Brep): Brep | null {
  const tolerance = toleranceOf(a, b)
  const solids = [a, b] as const
  if (!boxesOverlap(solidBox(a), solidBox(b), tolerance)) {
    if (op === "union") return joined(a, b)
    if (op === "intersect") return null
    return a
  }
  const pool = new Points(tolerance)
  const pieces: Piece[] = []
  const pieceIndex = new Map<string, number[]>()
  // How far apart two curves between the same ends lie, each one's middle
  // from the other: within ten tolerances one curve marched twice, its
  // points spaced apart, or an edge and the meeting that runs along it (an
  // extruded spline's, in its own parameter, and a plane's section of it).
  // Infinity where their ends do not tell.
  const stretchApart = (
    made: Piece,
    start: number,
    end: number,
    curve: BrepCurve,
    mid: Vec3
  ): number => {
    if (made.curve.kind === "point" || curve.kind === "point") return Infinity
    // A closed one's way round is not told by its ends: left to its mid.
    if (start === end) return Infinity
    const along = (s: number, e: number, c: BrepCurve) =>
      curveTrace(pool.points[s], pool.points[e], { start: s, end: e, curve: c })
    return Math.max(
      traceNearest(along(made.start, made.end, made.curve), mid).distance,
      traceNearest(along(start, end, curve), made.mid).distance
    )
  }
  // Each edge's piece, with the surfaces its faces lie on and, where an
  // edge of the other solid was found on it more than a trace apart, that
  // one's curve and surfaces too ({@link nativeCurves}).
  const variants = new Map<number, Variant[]>()
  // A piece found again (an edge of each solid on one curve) is the one
  // already made, which may run the other way: the use says so.
  const pieceUse = (
    start: number,
    end: number,
    curve: BrepCurve,
    mid: Vec3,
    natives?: readonly BrepSurface[]
  ): Use => {
    const key = start < end ? `${start}:${end}` : `${end}:${start}`
    for (const i of pieceIndex.get(key) ?? []) {
      const near = length3(sub3(pieces[i].mid, mid)) <= tolerance * 10
      const apart =
        near && natives ? 0 : stretchApart(pieces[i], start, end, curve, mid)
      if (near || apart <= tolerance * 10) {
        // WHY refused past half the tolerance, a stretch of a meeting (one
        // with no `natives`): it and a piece between the same ends that part
        // by more are two curves, each fitted within a quarter of it to its
        // own, and the sliver between them, under ten tolerances wide, too
        // thin to sort: a bar 1e-11 over a torus's top at 1e5 from the
        // origin, each cap's lune outside the torus 4.2 tolerances high, the
        // cut across the cap was taken for the cap's own rim, the cap left
        // whole and sorted inside: the union lost both lunes and the
        // intersection kept them (1.29e-4 off, the two cancelling in the
        // opening; such lunes half a tolerance to seven high came up to
        // 2.6e-4 off). Kept apart, the lune's patch was refused when sorted.
        // One curve's stretch found again lies within 0.22 of the tolerance
        // (the suites); edges fitted at a coarser one (a solid cut 1e4 from
        // the origin and moved back) may part by more, refused too. Two
        // edges' pieces that far apart are not asked: two cylinders' rims a
        // few tolerances apart on one plane, merged, combine exactly (a
        // second reading's finding).
        if (!natives && apart > tolerance / 2 && apart < Infinity) {
          throw new SolidBooleanError("unsupported")
        }
        const own = variants.get(i)
        if (natives && own) {
          const variant = otherVariant(
            pool.points,
            pieces[i],
            start,
            end,
            curve,
            mid
          )
          if (variant && variant.apart > SIDE_FLOOR * tolerance) {
            own.push({ curve: variant.curve, natives, apart: variant.apart })
          }
        }
        return { piece: i, reversed: runsAgainst(pieces[i], start, curve) }
      }
    }
    const index = pieces.length
    pieces.push({ start, end, curve, mid })
    if (natives) variants.set(index, [{ curve, natives, apart: 0 }])
    const list = pieceIndex.get(key)
    if (list) list.push(index)
    else pieceIndex.set(key, [index])
    return { piece: index, reversed: false }
  }
  // A meeting that runs along a face's edge is cut by that edge's piece; its
  // own curve, exact on both surfaces, is a variant of the piece where its
  // stretch runs between the piece's ends. WHY: a cylinder on an extruded
  // rational circle 1e-11 to 1e-8 narrower, their intersection's top cap
  // bounded by the circle's edge and not the plane's cut of the cylinder,
  // came out a third of the sheet between them off.
  const meetingVariant = (
    piece: number,
    curve: SpaceCurve,
    trace: EdgeTrace,
    p0: number,
    p1: number,
    mid: Vec3,
    natives: readonly BrepSurface[]
  ): void => {
    const own = variants.get(piece)
    const made = pieces[piece]
    if (!own || made.curve.kind === "point") return
    const near = (p: Vec3, v: number) =>
      length3(sub3(p, pool.points[v])) <= tolerance
    let ends: [number, number] | null = null
    let along = meetingCurve(curve, p0, p1)
    if (made.start === made.end) {
      // A whole circle or ellipse runs from any point of it; a closed spline
      // from its own first, or opened again where the piece's vertex lies
      // on it. WHY: two extruded rational circles a hair apart, drawn from
      // other points, cut each other's caps with their own curve, which was
      // never the piece's: the cap kept the other's circle, the side its
      // own, and the solid came open (up to 8e-7 of it, a union 9.4e-8 off).
      const round = curve.kind === "circle" || curve.kind === "ellipse"
      if (round) {
        if (traceNearest(trace, pool.points[made.start]).distance <= tolerance)
          ends = [made.start, made.end]
      } else if (curve.kind === "spline" && isClosedCurve(curve)) {
        if (
          near(trace.point(p0), made.start) &&
          near(trace.point(p1), made.end)
        )
          ends = [made.start, made.end]
        else {
          const hit = traceNearest(trace, pool.points[made.start])
          if (hit.distance <= tolerance) {
            along = { kind: "spline", curve: closedFrom(curve.curve, hit.t) }
            ends = [made.start, made.end]
          }
        }
      }
    } else if (
      near(trace.point(p0), made.start) &&
      near(trace.point(p1), made.end)
    ) {
      ends = [made.start, made.end]
    } else if (
      near(trace.point(p0), made.end) &&
      near(trace.point(p1), made.start)
    ) {
      ends = [made.end, made.start]
    }
    if (!ends) return
    const variant = otherVariant(
      pool.points,
      made,
      ends[0],
      ends[1],
      along,
      mid
    )
    // The meeting cut at the piece's vertex reaches here once for each
    // stretch of it, the same curve opened there each time: one variant.
    const known = own.some(
      (v) =>
        v.apart === variant?.apart &&
        v.natives.length === natives.length &&
        v.natives.every((s, i) => s === natives[i])
    )
    if (variant && variant.apart > SIDE_FLOOR * tolerance && !known) {
      own.push({ curve: variant.curve, natives, apart: variant.apart })
    }
  }
  const addPiece = (
    start: number,
    end: number,
    curve: BrepCurve,
    mid: Vec3
  ): number => pieceUse(start, end, curve, mid).piece
  const vertexIds = solids.map((s) => s.vertices.map((p) => pool.add(p)))
  const edgeNatives = solids.map((s) => {
    const out = s.edges.map((): BrepSurface[] => [])
    for (const f of s.faces) {
      for (const loop of f.loops)
        for (const c of loop) out[c.edge].push(f.surface)
    }
    return out
  })
  const boxes = solids.map((s) => s.faces.map((f) => faceBox(s, f)))
  // Faces lying on each other along part of them (two extrusions of
  // splines through the same first points, ssi/i62–i64): where they part,
  // the rulings their meeting gives; each edge of either face cut there
  // alone, as along the stretch it lies on the other's surface, which
  // sampling it reads as crossing it anywhere.
  const partly = new Map<string, SpaceCurve[]>()
  const partlyFaces = [new Set<number>(), new Set<number>()]
  a.faces.forEach((f, fi) => {
    b.faces.forEach((g, gi) => {
      const box = overlapOf(boxes[0][fi], boxes[1][gi], tolerance)
      if (!box || !partlyLying(f.surface, g.surface, box, tolerance)) return
      if (lyingApart(f.surface, g.surface, box) > lyingTrace(tolerance)) {
        throw new SolidBooleanError("unsupported")
      }
      const meeting = surfacesMeet(f.surface, g.surface, box, tolerance)
      if (typeof meeting === "string")
        throw new SolidBooleanError("unsupported")
      partly.set(`${fi}:${gi}`, meeting)
      partlyFaces[0].add(fi)
      partlyFaces[1].add(gi)
    })
  })
  const partners = (
    x: 0 | 1,
    edge: number,
    gi: number
  ): SpaceCurve[] | null => {
    if (!partlyFaces[1 - x].has(gi)) return null
    for (const [fi, face] of solids[x].faces.entries()) {
      if (!partlyFaces[x].has(fi)) continue
      if (!face.loops.some((loop) => loop.some((c) => c.edge === edge)))
        continue
      const found = partly.get(x === 0 ? `${fi}:${gi}` : `${gi}:${fi}`)
      if (found) return found
    }
    return null
  }

  // 1. Every edge cut where it pierces the other solid's faces, or crosses
  // the edges of a face it lies on, and where the other's vertices lie on it.
  const edgePieces: Use[][][] = [[], []]
  for (const x of [0, 1] as const) {
    const brep = solids[x]
    const other = solids[1 - x]
    brep.edges.forEach((edge, e) => {
      if (edge.curve.kind === "point") {
        edgePieces[x][e] = [
          pieceUse(
            vertexIds[x][edge.start],
            vertexIds[x][edge.start],
            edge.curve,
            brep.vertices[edge.start]
          ),
        ]
        return
      }
      const trace = edgeTrace(brep, edge)
      const box = traceBoxOf(trace)
      const cuts: number[] = []
      // WHY: a marched edge's spline lies up to its fit (a quarter of the
      // tolerance) off its two surfaces' meeting, and a face crossing it
      // there left the vertex that far off the point the three share: the
      // faces measured round it, on the meeting itself, came 3e-9 off their
      // flux, and a box at a sweep's corner 1e-6 off vol(A ∪ B) = vol(A) +
      // vol(B) − vol(A ∩ B). The crossing is that point, found anew.
      const meets = edge.curve.kind === "spline" ? edgeSurfaces(brep, e) : null
      const crossings = new Map<number, Vec3>()
      other.faces.forEach((g, gi) => {
        if (!boxesOverlap(box, boxes[1 - x][gi], tolerance)) return
        const rulings = partners(x, e, gi)
        if (rulings) {
          const near = boxes[1 - x][gi]
          for (const line of rulings) {
            cuts.push(
              ...traceMeetings(trace, spaceTrace(line, near), tolerance)
            )
          }
          return
        }
        // A segment meets a plane or a quadric in closed form: two crossings
        // closer than the samples apart are not lost.
        const exact =
          edge.curve.kind === "line"
            ? lineSurfaceHits(
                trace.point(0),
                trace.derivative(0),
                0,
                1,
                g.surface,
                tolerance
              )
            : null
        const hits =
          exact ??
          curveSurfaceHits(trace, trace.t0, trace.t1, g.surface, tolerance)
        if (hits === "inside") {
          for (const loop of g.loops) {
            for (const c of loop) {
              const ge = other.edges[c.edge]
              if (ge.curve.kind === "point") continue
              cuts.push(
                ...traceMeetings(trace, edgeTrace(other, ge), tolerance)
              )
            }
          }
          return
        }
        for (const t of hits) {
          const p = trace.point(t)
          if (facePlace(other, g, p, tolerance) === "outside") continue
          cuts.push(t)
          if (meets) {
            const q = onThree([...meets, g.surface], p, tolerance)
            if (q) crossings.set(t, q)
          }
        }
      })
      for (const q of other.vertices) {
        if (!inBox(q, box, tolerance)) continue
        const hit = traceNearest(trace, q)
        if (hit.distance <= tolerance) cuts.push(hit.t)
      }
      const natives = edgeNatives[x][e]
      const closed = edge.start === edge.end
      const stretches = piecesOf(
        trace,
        trace.t0,
        trace.t1,
        cuts,
        closed,
        tolerance
      )
      // The crossing found anew only where it keeps clear of the stops
      // beside it, as `piecesOf` kept its point: within the tolerance of one
      // it would be that vertex, a piece from it back to it.
      const stops = [stretches[0][0], ...stretches.map(([, s]) => s)]
      const placed = (k: number): Vec3 => {
        const t = stops[k]
        const q = crossings.get(t)
        if (!q) return trace.point(t)
        const clear = [stops[k - 1], stops[k + 1]].every(
          (s) => length3(sub3(q, trace.point(s))) > tolerance
        )
        return clear ? q : trace.point(t)
      }
      edgePieces[x][e] = stretches.map(([s0, s1], i) => {
        const first = i === 0
        const last = i === stretches.length - 1
        const start = first ? vertexIds[x][edge.start] : pool.add(placed(i))
        const end = last ? vertexIds[x][edge.end] : pool.add(placed(i + 1))
        return pieceUse(
          start,
          end,
          stretchCurve(edge.curve, s0, s1),
          trace.point((s0 + s1) / 2),
          natives
        )
      })
    })
  }

  // The piece of a face's own edges that runs through `p`, if any.
  const pieceTraces = new Map<number, { trace: EdgeTrace; box: Box3 }>()
  const edgePieceAt = (x: 0 | 1, face: BrepFace, p: Vec3): number | null => {
    for (const loop of face.loops) {
      for (const c of loop) {
        for (const { piece } of edgePieces[x][c.edge]) {
          const made = pieces[piece]
          if (made.curve.kind === "point") continue
          let near = pieceTraces.get(piece)
          if (!near) {
            const trace = curveTrace(
              pool.points[made.start],
              pool.points[made.end],
              { start: made.start, end: made.end, curve: made.curve }
            )
            near = { trace, box: traceBoxOf(trace) }
            pieceTraces.set(piece, near)
          }
          // A piece whose box is far is none: the search along a spline's is
          // what cost (a cylinder on an extruded spline circle, seconds).
          if (!inBox(p, near.box, tolerance * 10)) continue
          if (traceNearest(near.trace, p).distance <= tolerance * 10) {
            return piece
          }
        }
      }
    }
    return null
  }

  // 2. Each pair of faces that meet, cut along their meeting where it lies on both.
  const cuts: Set<number>[][] = solids.map((s) =>
    s.faces.map(() => new Set<number>())
  )
  const same: [number, number][] = []
  // Surfaces that are not one but on which two faces lie on each other (an
  // extruded spline circle and a cylinder, ssi/i35): sorted as one surface,
  // never merged, as ACIS keeps a face of each.
  const lying = new Map<BrepSurface, Set<BrepSurface>>()
  // Whether a meeting was cut where its surfaces touch ({@link touchesAt}).
  let touched = false
  // Whether a meeting runs inside both faces: the solids cross there.
  let crossed = false
  // The pieces of a meeting along which the faces cross.
  const crossing = new Set<number>()
  a.faces.forEach((f, fi) => {
    b.faces.forEach((g, gi) => {
      const box = overlapOf(boxes[0][fi], boxes[1][gi], tolerance)
      if (!box) return
      if (sameSurface(f.surface, g.surface, tolerance)) {
        // WHY refused past a trace: one within the tolerance, the faces are
        // sorted as one surface and what lies between them lost, and more:
        // two prisms whose tops lay 2.2e-7 apart came 6.1e-2 off (the
        // 7d-11's second reading). The same plane twice is 1e-15 apart; only
        // planes, as SWEEP's pieces repeat their tori and cylinders less
        // closely and were refused. WHY only a face bounded by a spline or
        // a swept edge: those prisms' caps; boxes and cylinders stacked or
        // side by side 2e-8 to 5e-7 apart lose only the sheet between them
        // (1e-7 to 6e-6 of some 300), as ACIS merges faces within its
        // tolerance, and refused they could not be combined at all (the
        // 7d-12's second reading of the 7d-11).
        if (
          f.surface.kind === "plane" &&
          f.surface !== g.surface &&
          (boundedByGeneral(a, f) || boundedByGeneral(b, g)) &&
          sameApart(a, f, b, g, box, tolerance)
        ) {
          throw new SolidBooleanError("unsupported")
        }
        same.push([fi, gi])
        return
      }
      const lie = () => {
        if (
          crossesLying(a, f, g, box, tolerance) ||
          crossesLying(b, g, f, box, tolerance)
        ) {
          throw new SolidBooleanError("unsupported")
        }
        same.push([fi, gi])
        for (const [x, y] of [
          [f.surface, g.surface],
          [g.surface, f.surface],
        ]) {
          const set = lying.get(x)
          if (set) set.add(y)
          else lying.set(x, new Set([y]))
        }
      }
      if (partly.has(`${fi}:${gi}`)) lie()
      else if (facesCoincide(a, f, b, g, box, tolerance)) {
        lie()
        return
      }
      // Where the surfaces touch along a curve, the faces may meet only on
      // an edge of both, each running off it on its own side (sweep/s64).
      const apart = (q: Vec3): boolean => {
        const inF = facePlace(a, f, q, tolerance)
        if (inF === "outside") return true
        const inG = facePlace(b, g, q, tolerance)
        return inG === "outside" || (inF === "boundary" && inG === "boundary")
      }
      const meeting = surfacesMeet(
        f.surface,
        g.surface,
        box,
        tolerance,
        apart,
        [cylinderReach(a, f), cylinderReach(b, g)]
      )
      // The search for loops between the seeds' lines refused: thrown
      // whatever the faces' samples say, which miss such a loop as the
      // seeds did (a second reading's finding).
      if (meeting === "unresolved") throw new SolidBooleanError("unsupported")
      if (meeting === "unsupported") {
        if (facesMayMeet(a, f, b, g, tolerance))
          throw new SolidBooleanError("unsupported")
        return
      }
      // Curves of one meeting cross where the surfaces touch (two cylinders
      // of one radius, union/k06): no edge marks it, so it is a vertex here.
      for (let i = 0; i < meeting.length; i++) {
        for (let j = i + 1; j < meeting.length; j++) {
          const ti = spaceTrace(meeting[i], box)
          const tj = spaceTrace(meeting[j], box)
          for (const t of traceMeetings(ti, tj, tolerance)) {
            const q = ti.point(t)
            if (inBox(q, box, tolerance)) pool.add(q)
          }
        }
      }
      for (const curve of meeting) {
        const trace = spaceTrace(curve, box)
        if (!(trace.t1 > trace.t0)) continue
        if (
          !isClosedCurve(curve) &&
          [trace.t0, trace.t1].some((t) =>
            touchesAt(f.surface, g.surface, trace.point(t))
          )
        ) {
          touched = true
        }
        const at: number[] = []
        for (let i = 0; i < pool.points.length; i++) {
          const q = pool.points[i]
          if (!inBox(q, box, tolerance)) continue
          if (!onBoth(f.surface, g.surface, q, tolerance * 10)) continue
          const hit = traceNearest(trace, q)
          if (hit.distance <= tolerance) at.push(hit.t)
        }
        // A cut inside the curve where the surfaces touch is a node too: a
        // touch where two of the meeting's curves cross, each passing it
        // once. WHY: a bar 3.5e-10 past tangent under a torus, its two
        // curves crossing there, no end of either at the touch: the results
        // came open by up to 1.7e-3 and 9e-5 off, measured no more. A closed
        // loop through its own node has it at its ends, as before.
        if (
          at.some(
            (t) =>
              length3(sub3(trace.point(t), trace.point(trace.t0))) >
                tolerance &&
              length3(sub3(trace.point(t), trace.point(trace.t1))) >
                tolerance &&
              touchesAt(f.surface, g.surface, trace.point(t))
          )
        ) {
          touched = true
        }
        const closed = isClosedCurve(curve)
        let stretches: [number, number][]
        if (closed) {
          const sorted = at.sort((x, y) => x - y)
          if (sorted.length === 0) {
            stretches = [[trace.t0, trace.t1]]
          } else {
            stretches = []
            const period = trace.t1 - trace.t0
            const distinct: number[] = []
            for (const t of sorted) {
              if (
                distinct.length === 0 ||
                length3(
                  sub3(
                    trace.point(t),
                    trace.point(distinct[distinct.length - 1])
                  )
                ) > tolerance
              )
                distinct.push(t)
            }
            if (
              distinct.length > 1 &&
              length3(
                sub3(
                  trace.point(distinct[0]),
                  trace.point(distinct[distinct.length - 1])
                )
              ) <= tolerance
            )
              distinct.pop()
            for (let i = 0; i < distinct.length; i++) {
              const s0 = distinct[i]
              const s1 =
                i + 1 < distinct.length ? distinct[i + 1] : distinct[0] + period
              stretches.push([s0, s1])
            }
          }
        } else {
          // WHY: an open curve is cut only between the points on it, so an
          // end inside both faces that no edge marks would drop its stretch
          // unasked: a march lost short of where its loop closes (a bar whose
          // side passes 3.3e-6 beside a cone's apex, combined as if apart
          // where they share 0.0044) is refused instead.
          for (const t of [trace.t0, trace.t1]) {
            const end = trace.point(t)
            if (at.some((x) => length3(sub3(trace.point(x), end)) <= tolerance))
              continue
            if (
              facePlace(a, f, end, tolerance) !== "outside" &&
              facePlace(b, g, end, tolerance) !== "outside"
            )
              throw new SolidBooleanError("unsupported")
          }
          const sorted = [...new Set(at)].sort((x, y) => x - y)
          stretches = []
          for (let i = 1; i < sorted.length; i++) {
            if (
              length3(
                sub3(trace.point(sorted[i]), trace.point(sorted[i - 1]))
              ) > tolerance
            ) {
              stretches.push([sorted[i - 1], sorted[i]])
            }
          }
        }
        for (const [s0, s1] of stretches) {
          const spline = curve.kind === "spline"
          // A closed spline cut across its seam is two stretches of it; cut
          // on its seam (a revolution's seam edge crossing it there), one.
          const split: [number, number][] =
            spline && closed && s1 > trace.t1
              ? [
                  [s0, trace.t1],
                  [trace.t0, s1 - (trace.t1 - trace.t0)],
                ]
              : [[s0, s1]]
          // WHY, of one cut across its seam, not a part whose ends are one
          // vertex and that keeps within the tolerance of it: a ball tangent
          // at a cone's apex 1e5 from the origin, its loop's one cut (the
          // apex) 1.8e-11 along from its seam, left a part 1.6e-11 long,
          // taken for the apex's point and cutting the ball's face there
          // both ways, which no assembly closes (84 of 300 such booleans at
          // 1e5 refused). The other part closes on that vertex.
          const sliver = ([p0, p1]: [number, number]) => {
            const start = pool.find(trace.point(p0))
            return (
              start >= 0 &&
              pool.find(trace.point(p1)) === start &&
              length3(sub3(trace.point((p0 + p1) / 2), trace.point(p0))) <=
                tolerance
            )
          }
          const parts = split.filter(
            (part) =>
              part[1] - part[0] > 1e-12 * (trace.t1 - trace.t0) &&
              (split.length === 1 || !sliver(part))
          )
          for (const [p0, p1] of parts) {
            const mid = trace.point((p0 + p1) / 2)
            const on = onBoth(f.surface, g.surface, mid, tolerance * 10)
            const inF = facePlace(a, f, mid, tolerance)
            const inG = facePlace(b, g, mid, tolerance)
            if (inF === "outside" || inG === "outside") continue
            // WHY refused, not passed over: a stretch of the meeting off
            // the surfaces within the faces is a curve gone wrong, and the
            // faces left uncut along it were sorted as if the solids were
            // apart (a level bar whose side passes 5.5e-7 past a cone's
            // apex: no intersection). Outside them it may be a branch on the
            // cone's other nappe, which a plane's conic has: passed over, as
            // before (a second reading's findings).
            if (!on) throw new SolidBooleanError("unsupported")
            if (inF === "boundary" && inG === "boundary") continue
            // Along an edge of one face (a loft's rim on the plane it stands
            // on, ssi/i21) the meeting is that edge: its piece cuts the
            // other face, as a marched loop would not match it piece for
            // piece (it starts elsewhere and is cut at its own seam).
            const along =
              inF === "boundary"
                ? edgePieceAt(0, f, mid)
                : inG === "boundary"
                  ? edgePieceAt(1, g, mid)
                  : null
            if (along !== null) {
              if (inF === "inside") cuts[0][fi].add(along)
              if (inG === "inside") cuts[1][gi].add(along)
              meetingVariant(along, curve, trace, p0, p1, mid, [
                f.surface,
                g.surface,
              ])
              continue
            }
            const whole = closed && stretches.length === 1 && !spline
            const start = pool.add(trace.point(p0))
            const end = whole ? start : pool.add(trace.point(p1))
            const index = addPiece(start, end, meetingCurve(curve, p0, p1), mid)
            if (inF === "inside") cuts[0][fi].add(index)
            if (inG === "inside") cuts[1][gi].add(index)
            if (
              inF === "inside" &&
              inG === "inside" &&
              normalsApart(f.surface, g.surface, mid) > CROSS_SINE
            ) {
              crossed = true
              crossing.add(index)
            }
          }
        }
      }
    })
  })

  // 3. A face on the other's surface takes the other's edges inside it.
  for (const [fi, gi] of same) {
    for (const [x, own, otherFace] of [
      [0, fi, b.faces[gi]],
      [1, gi, a.faces[fi]],
    ] as const) {
      const solid = solids[x]
      const face = solid.faces[own]
      const otherSolid = solids[1 - x]
      for (const loop of otherFace.loops) {
        for (const c of loop) {
          for (const { piece: index } of edgePieces[1 - x][c.edge]) {
            const piece = pieces[index]
            // Of faces lying on each other only in part, the other's edges
            // past where they part lie off this surface.
            if (
              Math.abs(surfaceLevel(face.surface, piece.mid).value) <=
                10 * tolerance &&
              facePlace(solid, face, piece.mid, tolerance) === "inside"
            ) {
              cuts[x][own].add(index)
            }
          }
        }
      }
      void otherSolid
    }
  }

  // 4. The working B-rep every piece is an edge of; each face split.
  const work: Brep = {
    vertices: pool.points,
    edges: pieces.map((p) => ({ start: p.start, end: p.end, curve: p.curve })),
    faces: [],
  }
  const patches: Patch[] = []
  let uneven = false
  const dropped: number[] = []
  for (const x of [0, 1] as const) {
    solids[x].faces.forEach((face, fi) => {
      const split = splitFace(
        work,
        solids[x],
        x,
        face,
        edgePieces[x],
        [...cuts[x][fi]],
        tolerance,
        dropped
      )
      patches.push(...split)
      if (!cutEvenly(work, split, cuts[x][fi])) uneven = true
    })
  }
  // WHY: a piece along which the faces cross bounds a patch on either side;
  // one a face's cuts drop as ending nowhere (`pruned`) means the meeting
  // was left uncut where it leaves a face. A bar's cap ending by its touch
  // with a torus's top, the lune it leaves under the tolerance high, the
  // meeting's two branches within the tolerance of each other across it:
  // one branch was cut at the cap's crossing and the other, passing its own
  // 1.2 tolerances off, ran uncut from touch to touch (x1,000), or the
  // cap's crossing was taken at its top, 3.5 tolerances off the branch (1e5
  // from the origin): the torus's face, its cuts all dropped, was lost
  // whole, the union empty and the intersection the whole bar. A touch's
  // piece, along which the faces do not cross, is dropped as before.
  if (dropped.some((piece) => crossing.has(piece))) {
    throw new SolidBooleanError("unsupported")
  }

  // 5. Each patch sorted against the other solid and kept by the operation.
  const kept: { patch: Patch; flip: boolean }[] = []
  const onOne = (x: BrepSurface, y: BrepSurface) =>
    sameSurface(x, y, tolerance) || (lying.get(x)?.has(y) ?? false)
  for (const patch of patches) {
    const where = placeOf(
      work,
      patch,
      solids[1 - patch.solid],
      tolerance,
      onOne
    )
    const way = keeps(op, where, patch.solid === 0)
    if (way !== null) kept.push({ patch, flip: way === "reversed" })
  }
  // WHY: solids whose faces cross share some volume and leave some of each
  // out, so neither their intersection nor a difference is empty: a ball
  // tangent at a cone's apex, its meeting there doubled by a loop 0.0094
  // long, was split into patches sorted all outside, the intersection
  // nought where they share 0.21 (a sweep's find, before the 7d-9).
  if (kept.length === 0) {
    if (crossed && op !== "union") throw new SolidBooleanError("failed")
    return null
  }
  const made = assembled(
    nativeCurves(work, kept, variants, solids, tolerance),
    kept,
    tolerance
  )
  if (grazedPole(made)) throw new SolidBooleanError("unsupported")
  if (
    (touched || uneven || apexTouched(a, b, tolerance)) &&
    brepOpening(made) > MAX_OPENING
  ) {
    throw new SolidBooleanError("failed")
  }
  // WHY: a drawing keeps only a closed solid (`drawingFile.ts`), and one
  // whose vertex lies off a face by more than `brepIsClosed` allows, though
  // within the boolean's tolerance, was made and then lost on reopening (a
  // ball's pole on a cone's apex 1e-9 off, x1,000: the 7d-13's second
  // reading).
  if (!brepIsClosed(made)) throw new SolidBooleanError("failed")
  return made
}

/**
 * Whether a face's patches use each piece it was cut along once either way
 * round, as two regions either side of it do. WHY: where the meeting's
 * pieces run a hair apart beside a touch, two paths between the same
 * vertices (a bar 4e-9 past tangent inside a ball at x1,000, within 0.009
 * of each other), one was used by no patch and others once, and the region
 * above lost its loop round the bar: bounded by the cap's circle alone, the
 * whole side again, the bar less the ball came closed at twice its volume,
 * open by 0.27 of it. Such a result is measured once more and refused
 * unless it closes; one that lies on another uses a piece unevenly and
 * closes (a second reading's count: 41 in the suites, open by 6e-14).
 */
function cutEvenly(
  work: Brep,
  patches: readonly Patch[],
  cuts: ReadonlySet<number>
): boolean {
  const ahead = new Map<number, number>()
  const back = new Map<number, number>()
  for (const patch of patches) {
    for (const loop of patch.loops) {
      for (const { piece, reversed } of loop) {
        const count = reversed ? back : ahead
        count.set(piece, (count.get(piece) ?? 0) + 1)
      }
    }
  }
  for (const piece of cuts) {
    if (work.edges[piece].curve.kind === "point") continue
    if (ahead.get(piece) !== 1 || back.get(piece) !== 1) return false
  }
  return true
}

/** How open, as {@link brepOpening} says, a result whose meeting runs through a cone's apex or where its surfaces touch, or whose faces use a piece unevenly, may be measured. */
const MAX_OPENING = 3e-9

/** How near to parallel, as the sine of their angle, two surfaces' normals are where a meeting is cut at a touch. */
const TOUCH_SINE = 1e-4

/**
 * Whether two surfaces touch at `p`, their normals parallel: a node a
 * meeting was cut at. WHY: within the tolerance there the surfaces may
 * cross by less than it or keep apart, and their faces bound no one curve:
 * a ball whose side a bar's reaches 1.6e-9 past tangent inside it, each
 * face within the tolerance of the other over 1e-3 round the touch, came
 * 1e-5 off vol(A ∪ B) = vol(A) + vol(B) − vol(A ∩ B), closed and Euler's
 * (6e-8 with both faces on the spline by the node, `touchReach` in
 * `faceRegions.ts`). Such a result is measured once more and refused unless
 * its faces close.
 */
function touchesAt(a: BrepSurface, b: BrepSurface, p: Vec3): boolean {
  return normalsApart(a, b, p) <= TOUCH_SINE
}

/** The sine of the angle between two surfaces' normals at `p`; Infinity where one has none. */
function normalsApart(a: BrepSurface, b: BrepSurface, p: Vec3): number {
  const na = normalize3(surfaceLevel(a, p).gradient)
  const nb = normalize3(surfaceLevel(b, p).gradient)
  return na !== null && nb !== null ? length3(cross3(na, nb)) : Infinity
}

/**
 * How far apart, as a sine, two surfaces' normals are where their meeting
 * is a crossing: below it, the faces may only touch along it (an extruded
 * spline wholly inside another, touching it where they part, ssi/i62).
 */
const CROSS_SINE = 1e-3

/**
 * Whether a cone's apex of either solid lies on a curved face of the other:
 * a surface through the apex, maybe touching one of its rulings there. WHY:
 * a ball tangent at the apex to a ruling meets the cone in a loop leaving
 * the apex along that ruling either way, the surfaces nearly tangent all
 * along it, and the ball's face, measured on that meeting, came out up to
 * 2e-6 off its flux where it ran past its own pole within a sine of 0.6, or
 * by the apex itself: the union that far off vol(A ∪ B) = vol(A) + vol(B) −
 * vol(A ∩ B), closed and Euler's; a bar of 2 whose side the apex lies 1e-6
 * inside, the bar first, 9.18e-3 off (a second reading's finding). Such a
 * result is measured once more and refused unless its faces close. A bar
 * through the apex (ssi/i38), the apex well inside it, is not asked.
 */
function apexTouched(a: Brep, b: Brep, tolerance: number): boolean {
  for (const [x, y] of [
    [a, b],
    [b, a],
  ] as const) {
    for (const f of x.faces) {
      if (f.surface.kind !== "cone") continue
      const apex = f.surface.apex
      for (const g of y.faces) {
        const k = g.surface.kind
        if (k === "plane") continue
        if (Math.abs(surfaceLevel(g.surface, apex).value) <= 10 * tolerance) {
          return true
        }
      }
    }
  }
  return false
}

/**
 * Whether a vertex of the result that a face's region put on its pole only
 * by lying on its point ({@link MappedLoop}'s `snapped`: a loft's point, a
 * ball's or a turned profile's pole, read off it by rounding far from the
 * origin) lies off the surface of another face there by more than the
 * coordinates' rounding. WHY: a meeting passing within the tolerance of a
 * loft's point is pooled onto it, its edge running to a pole it never
 * reaches, and read through the pole the face came closed and 1.6e-7 off,
 * 1e16 off, or was measured without end (a box 1e-8 to 1e-5 off the loft's
 * axis, 1e4 from the origin: the 7d-13's second reading). The sheet between
 * is thinner than the tolerance: refused, as a lune is. Only where the
 * region snapped: a pole the surface's pinch found, as near the origin, is
 * read as before (asked of every pole, 490 booleans exact before were
 * refused: its second reading).
 */
function grazedPole(made: Brep): boolean {
  const scale = made.vertices.reduce(
    (m, p) => Math.max(m, Math.abs(p.x), Math.abs(p.y), Math.abs(p.z)),
    1
  )
  const near = POLE_ROUNDING * scale
  const users = new Map<number, BrepFace[]>()
  for (const face of made.faces) {
    for (const loop of face.loops) {
      for (const { edge } of loop) {
        const e = made.edges[edge]
        for (const v of [e.start, e.end]) {
          const list = users.get(v) ?? []
          if (!list.includes(face)) list.push(face)
          users.set(v, list)
        }
      }
    }
  }
  for (const face of made.faces) {
    if (face.surface.kind === "plane") continue
    const region = faceRegion(made, face)
    if (!region?.loops.some((l) => l.snapped)) continue
    const poles = regionPoles(region)
    for (const [v, faces] of users) {
      if (!faces.includes(face)) continue
      const p = made.vertices[v]
      if (!poles.some((q) => length3(sub3(p, q)) <= near)) continue
      for (const g of faces) {
        const level = surfaceLevel(g.surface, p)
        const grad = length3(level.gradient)
        if (grad > 0 && Math.abs(level.value) / grad > near) return true
      }
    }
  }
  return false
}

/** How near, as a share of the coordinates' size, a vertex lies on a pole and on the surfaces there: their rounding, 64 units in the last place. */
const POLE_ROUNDING = 64 * Number.EPSILON

/** The box where two boxes overlap, null when they do not. */
function overlapOf(a: Box3, b: Box3, margin: number): Box3 | null {
  if (!boxesOverlap(a, b, margin)) return null
  return {
    min: {
      x: Math.max(a.min.x, b.min.x) - margin,
      y: Math.max(a.min.y, b.min.y) - margin,
      z: Math.max(a.min.z, b.min.z) - margin,
    },
    max: {
      x: Math.min(a.max.x, b.max.x) + margin,
      y: Math.min(a.max.y, b.max.y) + margin,
      z: Math.min(a.max.z, b.max.z) + margin,
    },
  }
}

function traceBoxOf(trace: EdgeTrace): Box3 {
  const points = Array.from({ length: 33 }, (_, i) =>
    trace.point(trace.t0 + ((trace.t1 - trace.t0) * i) / 32)
  )
  const box = boxOfPoints(points)!
  const d = sub3(box.max, box.min)
  const pad = 0.01 * Math.max(d.x, d.y, d.z)
  const v = { x: pad, y: pad, z: pad }
  return { min: sub3(box.min, v), max: add3(box.max, v) }
}

/** Samples each way over a face that a pair of surfaces with no closed form is checked at. */
const MEET_GRID = 24

/** Points of a face: over its domain or its plane's box, those inside it, and along its edges. */
function facePoints(brep: Brep, face: BrepFace, tolerance: number): Vec3[] {
  const points: Vec3[] = []
  for (const loop of face.loops) {
    for (const c of loop) {
      const t = edgeTrace(brep, brep.edges[c.edge])
      for (let i = 0; i <= 32; i++)
        points.push(t.point(t.t0 + ((t.t1 - t.t0) * i) / 32))
    }
  }
  const s = face.surface
  const grid = (at: (i: number, j: number) => Vec3) => {
    for (let i = 0; i <= MEET_GRID; i++) {
      for (let j = 0; j <= MEET_GRID; j++) {
        const q = at(i / MEET_GRID, j / MEET_GRID)
        if (facePlace(brep, face, q, tolerance) !== "outside") points.push(q)
      }
    }
  }
  if (s.kind === "plane") {
    const box = faceBox(brep, face)
    const axes = arbitraryAxis(s.normal)!
    const corners = [box.min, box.max].flatMap((p) => [
      { x: p.x, y: box.min.y, z: box.min.z },
      { x: p.x, y: box.max.y, z: box.max.z },
      { x: p.x, y: box.min.y, z: box.max.z },
      { x: p.x, y: box.max.y, z: box.min.z },
    ])
    const us = corners.map((p) => dot3(sub3(p, s.origin), axes.x))
    const vs = corners.map((p) => dot3(sub3(p, s.origin), axes.y))
    const [u0, u1, v0, v1] = [
      Math.min(...us),
      Math.max(...us),
      Math.min(...vs),
      Math.max(...vs),
    ]
    grid((i, j) =>
      add3(
        s.origin,
        add3(
          scale3(axes.x, u0 + (u1 - u0) * i),
          scale3(axes.y, v0 + (v1 - v0) * j)
        )
      )
    )
  } else {
    const region = faceRegion(brep, face)
    if (region) {
      const { u, v } = region.domain
      grid((i, j) =>
        surfacePoint(
          region.surface,
          u[0] + (u[1] - u[0]) * i,
          v[0] + (v[1] - v[0]) * j
        )
      )
      // And over its loops' own box: a face cut small from a large surface
      // (a sweep's corner trimmed by a cylinder tens across) has no point of
      // its domain's grid inside it.
      let u0 = Infinity
      let u1 = -Infinity
      let v0 = Infinity
      let v1 = -Infinity
      for (const loop of region.loops) {
        for (const run of loop.runs) {
          if (run.kind === "pole") continue
          for (const x of run.samples) {
            u0 = Math.min(u0, x.u)
            u1 = Math.max(u1, x.u)
            v0 = Math.min(v0, x.v)
            v1 = Math.max(v1, x.v)
          }
        }
      }
      if (u1 > u0 && v1 > v0) {
        grid((i, j) =>
          surfacePoint(region.surface, u0 + (u1 - u0) * i, v0 + (v1 - v0) * j)
        )
      }
    }
  }
  return points
}

/**
 * Whether two faces whose surfaces this kernel cannot intersect may still
 * meet: one's points on both sides of the other's surface, or on it. Apart,
 * the pair needs no intersection.
 */
function facesMayMeet(
  a: Brep,
  f: BrepFace,
  b: Brep,
  g: BrepFace,
  tolerance: number
): boolean {
  for (const [solid, face, other, otherSolid] of [
    [a, f, g, b],
    [b, g, f, a],
  ] as const) {
    const box = faceBox(otherSolid, other)
    let sign = 0
    for (const q of facePoints(solid, face, tolerance)) {
      if (!inBox(q, box, tolerance)) continue
      const level = surfaceLevel(other.surface, q).value
      if (Math.abs(level) <= tolerance) return true
      const s = Math.sign(level)
      if (sign !== 0 && s !== sign) return true
      sign = s
    }
  }
  return false
}

/** Kinds whose faces may lie on a face of another kind's surface. */
const GENERAL = new Set<BrepSurface["kind"]>([
  "extrusion",
  "revolution",
  "sweep",
  "nurbs",
  "pathLoft",
])

/** Points of each face's inside, past its edges, that must lie on the other's surface. */
const COINCIDE_INSIDE = 3

/**
 * Whether two faces of surfaces that are not one lie on each other where
 * their boxes overlap (an extruded spline circle and a cylinder: ssi/i35):
 * every point of each there (`facePoints`: its edges, and a grid over it)
 * on the other's surface, a few inside it. Its edges first, which tell most
 * pairs apart at once; only where one is a general surface, which no closed
 * form says is another.
 */
function facesCoincide(
  a: Brep,
  f: BrepFace,
  b: Brep,
  g: BrepFace,
  box: Box3,
  tolerance: number
): boolean {
  if (!GENERAL.has(f.surface.kind) && !GENERAL.has(g.surface.kind)) {
    return false
  }
  // Asked again of the same faces (UNION, then INTERSECT, of one pair): the
  // box is theirs and the tolerance their solids'.
  let known = coincidences.get(f)
  if (!known) coincidences.set(f, (known = new WeakMap()))
  const found = known.get(g)
  if (found !== undefined) return found
  const answer = facesCoincideNow(a, f, b, g, box, tolerance)
  known.set(g, answer)
  return answer
}

const coincidences = new WeakMap<BrepFace, WeakMap<BrepFace, boolean>>()

function facesCoincideNow(
  a: Brep,
  f: BrepFace,
  b: Brep,
  g: BrepFace,
  box: Box3,
  tolerance: number
): boolean {
  const on = (s: BrepSurface, q: Vec3) =>
    Math.abs(surfaceLevel(s, q).value) <= 10 * tolerance
  for (const [solid, face, other] of [
    [a, f, g],
    [b, g, f],
  ] as const) {
    for (const loop of face.loops) {
      for (const c of loop) {
        const t = edgeTrace(solid, solid.edges[c.edge])
        for (let i = 0; i <= 8; i++) {
          const q = t.point(t.t0 + ((t.t1 - t.t0) * i) / 8)
          if (inBox(q, box, tolerance) && !on(other.surface, q)) return false
        }
      }
    }
  }
  for (const [solid, face, other] of [
    [a, f, g],
    [b, g, f],
  ] as const) {
    let inside = 0
    for (const q of facePoints(solid, face, tolerance)) {
      if (!inBox(q, box, tolerance)) continue
      if (!on(other.surface, q)) return false
      // WHY strictly inside: where the faces' boxes overlap only round a
      // curve both reach (a thin circle's trimmed pieces at a sweep's
      // corner, the torus and the cut through that curve), the points of
      // their edges there lie on both surfaces, and the faces were taken
      // to lie on each other: the piece's faces were sorted by the wrong one.
      if (facePlace(solid, face, q, tolerance) === "inside") inside++
    }
    if (inside < COINCIDE_INSIDE) return false
  }
  // WHY refused: lying within ten tolerances of each other but apart by more
  // than a trace ({@link lyingTrace}), the faces are sorted as one surface
  // and the sheet between them is lost: two extruded splines 1.2e-5 apart at
  // most had an empty A − B where it is 2.4e-3 (a sweep's find; the 7d-10's
  // second reading's crossing ones, {@link crossesLying}). Faces that lie on
  // each other indeed (an extruded rational circle and a cylinder, ssi/i35)
  // keep to it.
  for (const [solid, face, other] of [
    [a, f, g],
    [b, g, f],
  ] as const) {
    for (const q of facePoints(solid, face, tolerance)) {
      if (!inBox(q, box, tolerance)) continue
      if (
        Math.abs(surfaceLevel(other.surface, q).value) > lyingTrace(tolerance)
      ) {
        throw new SolidBooleanError("unsupported")
      }
    }
  }
  return true
}

/**
 * How far apart faces that lie on each other may be and be one surface, as
 * a share of the tolerance. WHY not the tolerance: the sheet between faces
 * apart by less is lost all the same, the gap times its area: two extruded
 * splines whose points were nudged 1e-11 to 1e-6, taken to share their whole
 * stretch, came 6.6e-9 to 1.9e-4 off (a sweep's find). Where they share a
 * stretch indeed (ssi/i62) or lie on each other (i35) they are 1e-15 apart.
 * WHY not rounding's, nor a thousandth of the tolerance: SWEEP's pieces on
 * a turn's inside, extrusions of one offset fitted twice, cross 4.8e-10
 * apart (s122), and refused, the sweep was not made (s122, s126, s129–s136
 * still refused at 1e-9). WHY not a share of the distance from the origin:
 * 1,000 away it let nudges of 1e-7 through. Below it, the sheet is lost.
 */
const LYING_TRACE = 1e-2

function lyingTrace(tolerance: number): number {
  return LYING_TRACE * tolerance
}

/**
 * Whether a face runs along a spline or a swept edge anywhere: an extruded
 * spline's cap, a sweep's.
 */
function boundedByGeneral(solid: Brep, face: BrepFace): boolean {
  return face.loops.some((loop) =>
    loop.some((c) => {
      const kind = solid.edges[c.edge].curve.kind
      return kind === "spline" || kind === "swept"
    })
  )
}

/**
 * Whether two plane faces, one plane within the tolerance, lie apart by more
 * than {@link PLANE_TRACE} where a spline or swept edge of either runs inside
 * the other. WHY not their faces' points: every pair of coplanar faces (each
 * prism's base, its straight side) took a grid of each, and the booleans of
 * extruded splines ran past their time under the gate.
 */
function sameApart(
  a: Brep,
  f: BrepFace,
  b: Brep,
  g: BrepFace,
  box: Box3,
  tolerance: number
): boolean {
  for (const [solid, face, otherSolid, other] of [
    [a, f, b, g],
    [b, g, a, f],
  ] as const) {
    if (face.surface.kind !== "plane") continue
    const n = face.surface.normal
    for (const loop of face.loops) {
      for (const c of loop) {
        const edge = solid.edges[c.edge]
        // WHY only a spline's or a swept edge's points, and only inside the
        // other face: where faces bounded so cross, one's edge runs into
        // the other; a straight edge beside a box, or caps that do not
        // overlap at all, combine losing only the sheet (its second
        // reading: a box 2e-10 to 1e-8 by a prism's cap, prisms 0.01
        // apart, refused).
        if (edge.curve.kind !== "spline" && edge.curve.kind !== "swept") {
          continue
        }
        const t = edgeTrace(solid, edge)
        for (let i = 0; i <= SAME_APART_SAMPLES; i++) {
          const p = t.point(t.t0 + ((t.t1 - t.t0) * i) / SAME_APART_SAMPLES)
          if (!inBox(p, box, tolerance)) continue
          // On its own plane first: a marched edge only comes within its
          // fit of it, which is no parting of the planes.
          const q = sub3(p, scale3(n, surfaceLevel(face.surface, p).value))
          if (facePlace(otherSolid, other, q, tolerance) !== "inside") continue
          if (
            Math.abs(surfaceLevel(other.surface, q).value) >
            PLANE_TRACE * tolerance
          ) {
            return true
          }
        }
      }
    }
  }
  return false
}

/**
 * Points along each edge {@link sameApart} reads. WHY not the vertices
 * alone: those of two prisms' caps, one mirrored over the other, lay outside
 * where the caps overlap, and the union came 0.102 off (the 7d-12's second
 * reading of the 7d-11).
 */
const SAME_APART_SAMPLES = 32

/**
 * How far apart two planes may be and be one, as a share of the tolerance,
 * where either is bounded by a spline or a swept edge. WHY below
 * {@link LYING_TRACE}: those prisms' caps 1e-9 to 1e-6 apart, sorted as one
 * plane, lost 0.102 of the union, not the sheet; at 1e-10 only the sheet
 * (1.5e-8). The same plane twice is 1e-15 apart.
 */
const PLANE_TRACE = 1e-4

/**
 * Whether, where two faces lie within ten tolerances of each other with
 * their normals nearly parallel, the first passes the second's surface by
 * more than a trace on both sides: they cross there, at a grazing
 * angle, rather than lie on each other. WHY: taken as lying on each other,
 * their faces are sorted as one surface and the slivers between them on
 * either side are dropped, and their meeting, the normals 3e-7 apart, is
 * nowhere certain: two extruded splines crossing so, 5.4e-6 apart at most,
 * had an empty A − B where it is 5.92e-4 (the 7d-10's second reading).
 * Faces that only part from where they lie on each other keep to one side
 * (ssi/i62); a crossing at a real angle is a meeting like any other.
 */
function crossesLying(
  a: Brep,
  f: BrepFace,
  g: BrepFace,
  box: Box3,
  tolerance: number
): boolean {
  let below = false
  let above = false
  for (const q of facePoints(a, f, tolerance)) {
    if (!inBox(q, box, tolerance)) continue
    const level = surfaceLevel(g.surface, q).value
    if (
      Math.abs(level) <= lyingTrace(tolerance) ||
      Math.abs(level) > 10 * tolerance
    ) {
      continue
    }
    if (normalsApart(f.surface, g.surface, q) > CROSS_SINE) continue
    if (level < 0) below = true
    else above = true
    if (below && above) return true
  }
  return false
}

/** Two solids apart as one of two shells: B's indices after A's. */
function joined(a: Brep, b: Brep): Brep {
  const v = a.vertices.length
  const e = a.edges.length
  return {
    vertices: [...a.vertices, ...b.vertices],
    edges: [
      ...a.edges,
      ...b.edges.map((edge) => ({
        ...edge,
        start: edge.start + v,
        end: edge.end + v,
      })),
    ],
    faces: [
      ...a.faces,
      ...b.faces.map((face) => ({
        ...face,
        loops: face.loops.map((loop) =>
          loop.map((c) => ({ ...c, edge: c.edge + e }))
        ),
      })),
    ],
  }
}

/** Where a patch lies against the other solid. */
type Place = "inside" | "outside" | "same" | "opposite"

/**
 * Which patches the result keeps, and which way round: a face both solids
 * share running the same way is kept once, the first's; running opposite it
 * is where they touch, kept by none but SUBTRACT's first.
 */
function keeps(
  op: SolidOperation,
  place: Place,
  first: boolean
): "forward" | "reversed" | null {
  switch (op) {
    case "union":
      if (place === "outside") return "forward"
      return place === "same" && first ? "forward" : null
    case "intersect":
      if (place === "inside") return "forward"
      return place === "same" && first ? "forward" : null
    case "subtract":
      if (first) {
        return place === "outside" || place === "opposite" ? "forward" : null
      }
      return place === "inside" ? "reversed" : null
  }
}

/**
 * A face's pieces: its own edges cut, in its sense, and the cuts across it
 * both ways, walked into loops — at each vertex the way turning furthest
 * left of the one it came in by, in the face's tangent plane — and the loops
 * gathered into regions of its surface (`gathered`). A face nothing cuts is
 * one patch.
 */
function splitFace(
  work: Brep,
  solid: Brep,
  x: 0 | 1,
  face: BrepFace,
  edgePieces: Use[][],
  cuts: number[],
  tolerance: number,
  dropped: number[]
): Patch[] {
  const domain = domainOf(solid, face, false)
  const boundary: Use[][] = face.loops.map((loop) =>
    loop.flatMap((c): Use[] => {
      const list = edgePieces[c.edge]
      return c.reversed
        ? [...list].reverse().map((u) => ({ ...u, reversed: !u.reversed }))
        : list
    })
  )
  const untouched =
    cuts.length === 0 &&
    face.loops.every((loop) =>
      loop.every((c) => edgePieces[c.edge].length === 1)
    )
  if (untouched) {
    return [{ solid: x, face, surface: face.surface, domain, loops: boundary }]
  }
  // Point loops (an apex) stand apart from the walk.
  const points: Use[][] = []
  const directed: Use[] = []
  for (const loop of boundary) {
    if (loop.length === 1 && work.edges[loop[0].piece].curve.kind === "point")
      points.push(loop)
    else directed.push(...loop)
  }
  const live = pruned(work, directed, cuts)
  for (const c of cuts) {
    if (!live.includes(c) && !directed.some((u) => u.piece === c))
      dropped.push(c)
  }
  for (const piece of live) {
    directed.push({ piece, reversed: false }, { piece, reversed: true })
  }
  const loops = walked(work, face, domain, directed)
  // An apex a cut runs through is a vertex of the cut's own loop: its point
  // loop goes, as ACIS keeps the cone's face with the closed edge alone
  // (ssi/i38, a rod through a cone's apex: V2 E2 F3).
  const ends = new Set(
    loops.flatMap((loop) =>
      loop.flatMap((u) => [work.edges[u.piece].start, work.edges[u.piece].end])
    )
  )
  const apart = points.filter(
    (loop) => !ends.has(work.edges[loop[0].piece].start)
  )
  return gathered(work, x, face, domain, loops, apart, tolerance)
}

/** The cuts left once those ending nowhere (a touch, a meeting clipped short) are dropped, end by end. */
function pruned(
  work: Brep,
  directed: readonly Use[],
  cuts: readonly number[]
): number[] {
  const degree = new Map<number, number>()
  const bump = (v: number, k: number) => degree.set(v, (degree.get(v) ?? 0) + k)
  for (const u of directed) {
    const e = work.edges[u.piece]
    bump(e.start, 1)
    bump(e.end, 1)
  }
  const alive = new Set(
    cuts.filter((c) => !directed.some((u) => u.piece === c))
  )
  for (const c of alive) {
    const e = work.edges[c]
    bump(e.start, 2)
    bump(e.end, 2)
  }
  let changed = true
  while (changed) {
    changed = false
    for (const c of [...alive]) {
      const e = work.edges[c]
      if (e.start === e.end) continue
      if ((degree.get(e.start) ?? 0) <= 2 || (degree.get(e.end) ?? 0) <= 2) {
        alive.delete(c)
        bump(e.start, -2)
        bump(e.end, -2)
        changed = true
      }
    }
  }
  return [...alive]
}

function startOfUse(work: Brep, u: Use): number {
  const e = work.edges[u.piece]
  return u.reversed ? e.end : e.start
}

function endOfUse(work: Brep, u: Use): number {
  const e = work.edges[u.piece]
  return u.reversed ? e.start : e.end
}

/** The way a use leaves its start, and a chord a little along it to break a tie. */
function leaving(work: Brep, u: Use): { tangent: Vec3; chord: Vec3 } {
  const trace = edgeTrace(work, work.edges[u.piece])
  const [from, to] = u.reversed ? [trace.t1, trace.t0] : [trace.t0, trace.t1]
  const sign = u.reversed ? -1 : 1
  return {
    tangent: scale3(trace.derivative(from), sign),
    chord: sub3(trace.point(from + (to - from) * 1e-3), trace.point(from)),
  }
}

function arriving(work: Brep, u: Use): Vec3 {
  const trace = edgeTrace(work, work.edges[u.piece])
  const to = u.reversed ? trace.t0 : trace.t1
  return scale3(trace.derivative(to), u.reversed ? -1 : 1)
}

/** The face's outward normal at a point of its surface, its sense taken from `domain`. */
function normalAt(
  surface: BrepSurface,
  domain: FaceDomain | undefined,
  p: Vec3
): Vec3 {
  if (surface.kind === "plane") return surface.normal
  const uv = surfaceParams(surface, p)
  const { du, dv } = surfaceFrame(surface, uv.u, uv.v)
  const sense =
    domain &&
    Math.sign(domain.u[1] - domain.u[0]) *
      Math.sign(domain.v[1] - domain.v[0]) <
      0
      ? -1
      : 1
  const n = normalize3(cross3(du, dv)) ?? surfaceLevel(surface, p).gradient
  return scale3(n, sense)
}

/**
 * Whether a face's surface folds along a line of it (its profile's corner):
 * there no one tangent plane orders the edges leaving a point.
 */
function creased(s: BrepSurface): boolean {
  return (
    (s.kind === "extrusion" || s.kind === "sweep" || s.kind === "revolution") &&
    sweptCorners(s.profile).length > 0
  )
}

/** Share of a piece's parameter range a step along it is read over, for the way it leaves a point. */
const LEAVING_STEP = 1e-6

/**
 * The angles about the face's outward normal at which pieces leave `p`
 * (their tangent and a chord a little along them) and at which one arrives
 * (back along it). On a creased surface they are read in its parameters, as
 * the domain runs. WHY: across a fold of 135° (where a JOIN of a spline and
 * a line closes, extruded) the two branches of a cut leave the fold's point
 * the same way in either side's tangent plane, and the walk took the far
 * one, leaving the loops open (SLICE refused ssi/i69).
 */
function directionsAt(
  work: Brep,
  surface: BrepSurface,
  domain: FaceDomain | undefined,
  p: Vec3
): {
  back: (u: Use) => number
  leaving: (u: Use) => { tangent: number; chord: number }
  toward: (q: Vec3) => number
} {
  if (surface.kind !== "plane" && creased(surface)) {
    const uv0 = surfaceParams(surface, p)
    const { du, dv } = surfaceFrame(surface, uv0.u, uv0.v)
    if (normalize3(cross3(du, dv))) {
      const sense =
        domain &&
        Math.sign(domain.u[1] - domain.u[0]) *
          Math.sign(domain.v[1] - domain.v[0]) <
          0
          ? -1
          : 1
      const angle = (q: Vec3) => {
        const uv = surfaceParams(surface, q, uv0)
        return Math.atan2(sense * (uv.v - uv0.v), uv.u - uv0.u)
      }
      const along = (u: Use, share: number, fromEnd: boolean) => {
        const trace = edgeTrace(work, work.edges[u.piece])
        const [a, b] =
          u.reversed !== fromEnd ? [trace.t1, trace.t0] : [trace.t0, trace.t1]
        return trace.point(a + (b - a) * share)
      }
      return {
        back: (u) => angle(along(u, LEAVING_STEP, true)),
        leaving: (u) => ({
          tangent: angle(along(u, LEAVING_STEP, false)),
          chord: angle(along(u, 1e-3, false)),
        }),
        toward: angle,
      }
    }
  }
  const n = normalAt(surface, domain, p)
  const ref = arbitraryAxis(n)!.x
  const angleIn = (d: Vec3) => {
    const flat = sub3(d, scale3(n, dot3(d, n)))
    return Math.atan2(dot3(n, cross3(ref, flat)), dot3(ref, flat))
  }
  return {
    back: (u) => angleIn(scale3(arriving(work, u), -1)),
    leaving: (u) => {
      const { tangent, chord } = leaving(work, u)
      return { tangent: angleIn(tangent), chord: angleIn(chord) }
    },
    toward: (q) => angleIn(sub3(q, p)),
  }
}

/** Share of the longer piece the chords that settle a tangent tie run out to. */
const TIE_STEP = 1e-3

/**
 * How far round from the way `arrival` came back a piece leaves the vertex
 * it reaches, measured by points on both as far from it: `TIE_STEP` of the
 * longer's chord (a sliver's far end where it is shorter: at a hundredth of a
 * sliver's 1e-5 the angle would be rounding), each found by halving along its
 * parameter.
 */
function chordTurn(
  work: Brep,
  at: ReturnType<typeof directionsAt>,
  arrival: Use,
  next: Use
): number {
  const ends = (u: Use) => {
    const trace = edgeTrace(work, work.edges[u.piece])
    const [a, b] = u.reversed ? [trace.t1, trace.t0] : [trace.t0, trace.t1]
    return { trace, a, b }
  }
  const back = ends({ piece: arrival.piece, reversed: !arrival.reversed })
  const out = ends(next)
  const p = out.trace.point(out.a)
  const span = (e: typeof out) =>
    length3(sub3(e.trace.point(e.b), e.trace.point(e.a)))
  const d = TIE_STEP * Math.max(span(back), span(out))
  const reach = (e: typeof out): Vec3 => {
    let lo = 0
    let hi = 1
    for (let k = 0; k < 60; k++) {
      const m = (lo + hi) / 2
      const q = e.trace.point(e.a + (e.b - e.a) * m)
      if (length3(sub3(q, p)) < d) lo = m
      else hi = m
    }
    return e.trace.point(e.a + (e.b - e.a) * ((lo + hi) / 2))
  }
  return normalizeAngle(at.toward(reach(out)) - at.toward(reach(back)))
}

/** The directed pieces walked into closed loops. */
function walked(
  work: Brep,
  face: BrepFace,
  domain: FaceDomain | undefined,
  directed: readonly Use[]
): Use[][] {
  const out = new Map<number, number[]>()
  directed.forEach((u, i) => {
    const s = startOfUse(work, u)
    const list = out.get(s)
    if (list) list.push(i)
    else out.set(s, [i])
  })
  const used = directed.map(() => false)
  const loops: Use[][] = []
  for (let start = 0; start < directed.length; start++) {
    if (used[start]) continue
    const loop: Use[] = []
    let current = start
    let closed = false
    while (!used[current]) {
      used[current] = true
      loop.push(directed[current])
      const end = endOfUse(work, directed[current])
      if (end === startOfUse(work, directed[start])) {
        closed = true
        break
      }
      const at = directionsAt(work, face.surface, domain, work.vertices[end])
      const back = at.back(directed[current])
      let best = -1
      let bestTurn: [number, number] = [-1, -1]
      for (const next of out.get(end) ?? []) {
        if (used[next]) continue
        const u = directed[next]
        if (
          u.piece === directed[current].piece &&
          (out.get(end)?.length ?? 0) > 1
        )
          continue
        const { tangent, chord } = at.leaving(u)
        const byTangent = normalizeAngle(tangent - back)
        const byChord = normalizeAngle(chord - back)
        // Leaving back along the way it came (a cut tangent to the edge it
        // ends on, ssi/i32's arc on the box's side) the tangent cannot say
        // whether it turns right round to the left or not at all: the chord
        // can.
        const back0 = Math.min(byTangent, 2 * Math.PI - byTangent) <= 1e-6
        // WHY at one distance: two curves tangent there with one curvature
        // (two splines parting at a knot, C2: ssi/i62) leave by chords that
        // bend off the tangent alike, and only the chords back along the way
        // in, as far out, tell which side the other runs on (a face left
        // whole where the splines' gap was a sliver).
        const turn: [number, number] = [
          back0 ? chordTurn(work, at, directed[current], u) : byTangent,
          byChord,
        ]
        const better =
          Math.abs(turn[0] - bestTurn[0]) > 1e-9
            ? turn[0] > bestTurn[0]
            : turn[1] > bestTurn[1]
        if (best < 0 || better) {
          best = next
          bestTurn = turn
        }
      }
      if (best < 0) break
      current = best
    }
    if (closed) loops.push(loop)
  }
  return loops
}

function toBrepLoop(loop: readonly Use[]): BrepLoop {
  return loop.map((u) => ({ edge: u.piece, reversed: u.reversed }))
}

/** A loop's face alone, to measure it and find points inside it. */
function loneFace(
  surface: BrepSurface,
  domain: FaceDomain | undefined,
  loops: readonly (readonly Use[])[]
): BrepFace {
  return {
    surface,
    loops: loops.map(toBrepLoop),
    ...(domain ? { domain } : {}),
  }
}

/**
 * A point just off the loop, on the side the face lies (its left): what a
 * hole is found inside an outline by, never on an edge both share.
 */
function loopProbe(
  work: Brep,
  surface: BrepSurface,
  domain: FaceDomain | undefined,
  loop: readonly Use[]
): Vec3 {
  const u = loop.reduce((best, x) =>
    pieceSize(work, x.piece) > pieceSize(work, best.piece) ? x : best
  )
  const trace = edgeTrace(work, work.edges[u.piece])
  const t = (trace.t0 + trace.t1) / 2
  const m = trace.point(t)
  const along = scale3(trace.derivative(t), u.reversed ? -1 : 1)
  const left = normalize3(cross3(normalAt(surface, domain, m), along))
  if (!left) return m
  return ontoSurface(
    surface,
    add3(m, scale3(left, 1e-4 * pieceSize(work, u.piece)))
  )
}

function pieceSize(work: Brep, piece: number): number {
  const t = edgeTrace(work, work.edges[piece])
  return (
    length3(sub3(t.point(t.t1), t.point(t.t0))) +
    length3(sub3(t.point((t.t0 + t.t1) / 2), t.point(t.t0)))
  )
}

/**
 * Loops gathered into the regions of the face's surface they bound. On a
 * plane, and on a surface open both ways, each counter-clockwise loop is an
 * outline and each clockwise one a hole of the smallest outline round it. On
 * a surface closed round its axis a loop may wind round it instead: between
 * one winding the region's way and the next back lies a band, and below the
 * first or above the last the face goes on to a pole it reaches; round a
 * doughnut bands run on either way. A hole in no outline and no band lies in
 * what is left of a closed surface.
 */
function gathered(
  work: Brep,
  x: 0 | 1,
  face: BrepFace,
  domain: FaceDomain | undefined,
  loops: Use[][],
  points: Use[][],
  tolerance: number
): Patch[] {
  const surface = face.surface
  const patch = (ls: Use[][]): Patch => ({
    solid: x,
    face,
    surface,
    domain,
    loops: ls,
  })
  if (surface.kind === "plane") {
    const flat = loops.map((loop) => {
      const pf = planarFace(work, loneFace(surface, undefined, [loop]))
      return { loop, area: loopArea(pf.face.loops[0]), pf }
    })
    const outlines = flat
      .filter((l) => l.area > 0)
      .sort((p, q) => p.area - q.area)
    const holes: Use[][][] = outlines.map(() => [])
    for (const l of flat) {
      if (l.area > 0) continue
      const probe = planarPoint(
        l.pf,
        loopProbe(work, surface, undefined, l.loop)
      )
      const pieces = new Set(l.loop.map((u) => u.piece))
      const i = outlines.findIndex(
        (o) =>
          !(
            o.loop.length === l.loop.length &&
            o.loop.every((u) => pieces.has(u.piece))
          ) && pointInFaces(probe, [{ loops: [o.pf.face.loops[0]] }])
      )
      if (i >= 0) holes[i].push(l.loop)
    }
    return outlines.map((o, i) => patch([o.loop, ...holes[i]]))
  }
  // The loops are sorted in a frame whose parameters do not fold where they
  // run (`measuredFace`): through a ball's pole each would bound what lies
  // on its left either way round, an outline each (a rod through both
  // poles taken out: two faces of the whole sphere, its volume twice).
  const measured = measuredFace(work, loneFace(surface, domain, loops))
  const shape = measured.surface.kind === "plane" ? surface : measured.surface
  const frame = measured.domain ?? domain
  const figures = loops.map((loop) => {
    const region = faceRegion(work, loneFace(shape, frame, [loop]))
    // WHY refused: a loop whose region comes out with no loop of its own
    // was read as one, and the boolean threw a TypeError instead of a
    // refusal (a bar tangent outside a torus 1e4 from the origin, the bar
    // first: a second reading's finding).
    if (!region || region.loops.length === 0) {
      throw new SolidBooleanError("failed")
    }
    return {
      loop,
      region,
      area: regionLoopsArea(region),
      winding: region.loops[0].winding,
    }
  })
  const sense = figures[0]?.region.sense ?? 1
  const essential = figures.filter(
    (f) => f.winding.u !== 0 || f.winding.v !== 0
  )
  // WHY a slit is never an outline: a loop that runs each of its pieces
  // once each way (a seam up to a pole and back, split off the cap a cut
  // round the pole bounds) bounds nothing, and its area is rounding, either
  // sign. Read as an outline, its patch had no point inside it: two whole
  // turns of a spline ending on the axis, 1e4 and 1e5 out, refused once the
  // pole was read exactly (the 7d-13's third reading of 16/12).
  const outlines = figures
    .filter(
      (f) =>
        f.winding.u === 0 && f.winding.v === 0 && f.area > 0 && !slit(f.loop)
    )
    .sort((p, q) => p.area - q.area)
  const holes = [
    ...figures
      .filter(
        (f) =>
          f.winding.u === 0 &&
          f.winding.v === 0 &&
          (f.area <= 0 || slit(f.loop))
      )
      .map((f) => f.loop),
    ...points,
  ]
  const groups: Use[][][] = outlines.map((o) => [o.loop])
  // Bands between loops that wind round, ordered along the other way.
  const bands: Use[][][] = []
  if (essential.length > 0) {
    const roundU = essential.some((f) => f.winding.u !== 0)
    const parent = faceRegion(work, { ...face, surface: shape, domain: frame })!
    const ref = parent.domain
    const at = (f: (typeof figures)[number]) =>
      crossingOf(f.region, roundU, roundU ? ref.u[0] + 1e-3 : ref.v[0] + 1e-3)
    // Going up the other way: a loop winding the region's way opens a band.
    const opens = (f: (typeof figures)[number]) =>
      sense * (roundU ? f.winding.u : -f.winding.v) > 0
    // One curve run both ways closes the band below it before it opens the next.
    const order = essential
      .map((f) => ({ f, at: at(f) }))
      .sort((p, q) =>
        Math.abs(p.at - q.at) > 1e-9
          ? p.at - q.at
          : Number(opens(p.f)) - Number(opens(q.f))
      )
    const periodic = roundU
      ? parent.periods.v !== null
      : parent.periods.u !== null
    if (periodic) {
      const start = order.findIndex((o) => opens(o.f))
      for (let k = 0; k < order.length && start >= 0; k++) {
        const o = order[(start + k) % order.length]
        if (!opens(o.f)) continue
        const next = order[(start + k + 1) % order.length]
        bands.push(
          next && !opens(next.f) ? [o.f.loop, next.f.loop] : [o.f.loop]
        )
      }
    } else {
      let open: Use[] | null = null
      let first = true
      for (const o of order) {
        if (opens(o.f)) {
          open = o.f.loop
        } else {
          bands.push(open ? [open, o.f.loop] : first ? [o.f.loop] : [o.f.loop])
          open = null
        }
        first = false
      }
      if (open) bands.push([open])
    }
  }
  const all: Use[][][] = [...groups, ...bands]
  let rest: Use[][] | null = null
  for (const hole of holes) {
    const probe = loopProbe(work, shape, frame, hole)
    let home = -1
    const pieces = new Set(hole.map((u) => u.piece))
    for (let i = 0; i < all.length; i++) {
      // A loop's own reverse bounds what lies on its other side.
      const own = all[i][0]
      if (own.length === hole.length && own.every((u) => pieces.has(u.piece)))
        continue
      const region = faceRegion(work, loneFace(shape, frame, all[i]))
      if (!region) continue
      if (regionContains(region, surfaceParams(shape, probe))) {
        home = i
        break
      }
    }
    if (home >= 0) all[home].push(hole)
    else (rest ??= []).push(hole)
  }
  if (rest) all.push(rest)
  void tolerance
  return all.map(patch)
}

/** Whether the loop runs each of its pieces once each way, and so bounds nothing. */
function slit(loop: readonly Use[]): boolean {
  const ways = new Map<number, number>()
  for (const u of loop) {
    ways.set(u.piece, (ways.get(u.piece) ?? 0) + (u.reversed ? 2 : 1))
  }
  return [...ways.values()].every((k) => k === 3)
}

/** Where a loop crosses the line `u = at` (or `v = at`), along the other parameter. */
function crossingOf(region: FaceRegion, roundU: boolean, at: number): number {
  const P = roundU ? region.periods.u : region.periods.v
  for (const run of region.loops[0].runs) {
    if (run.kind === "pole") continue
    const ss = run.samples
    for (let i = 1; i < ss.length; i++) {
      const a = roundU ? ss[i - 1].u : ss[i - 1].v
      const b = roundU ? ss[i].u : ss[i].v
      const x = P === null ? at : at - P * Math.round((at - (a + b) / 2) / P)
      if ((a <= x && x < b) || (b <= x && x < a)) {
        const k = (x - a) / (b - a)
        const pa = roundU ? ss[i - 1].v : ss[i - 1].u
        const pb = roundU ? ss[i].v : ss[i].u
        const other = roundU ? region.periods.v : region.periods.u
        const value = pa + (pb - pa) * k
        return other === null ? value : ((value % other) + other) % other
      }
    }
  }
  return 0
}

function planarPoint(pf: ReturnType<typeof planarFace>, p: Vec3): Vec2 {
  const q = sub3(p, { x: 0, y: 0, z: 0 })
  return { x: dot3(q, pf.axes.x), y: dot3(q, pf.axes.y) }
}

/**
 * A point well inside the patch: off the middle of one of its pieces, to
 * its left in the face's tangent plane (the face is on a loop's left), at a
 * step halved until the point lies inside and clear of every edge.
 */
function* insidePoints(
  work: Brep,
  patch: Patch,
  tolerance: number
): Generator<Vec3> {
  const face = loneFace(patch.surface, patch.domain, patch.loops)
  const uses = patch.loops
    .flat()
    .filter((u) => work.edges[u.piece].curve.kind !== "point")
  const lengths = uses.map((u) => {
    const t = edgeTrace(work, work.edges[u.piece])
    return (
      length3(sub3(t.point(t.t1), t.point(t.t0))) +
      length3(sub3(t.point((t.t0 + t.t1) / 2), t.point(t.t0)))
    )
  })
  const order = uses.map((_, i) => i).sort((p, q) => lengths[q] - lengths[p])
  const size = Math.max(...lengths, tolerance)
  // Steps off the pieces' middles longer than `floor` and no longer than
  // `ceiling`.
  function* offPieces(floor: number, ceiling: number): Generator<Vec3> {
    for (const i of order.slice(0, 6)) {
      const u = uses[i]
      const trace = edgeTrace(work, work.edges[u.piece])
      for (const share of [0.5, 0.3, 0.7]) {
        const t = trace.t0 + (trace.t1 - trace.t0) * share
        const m = trace.point(t)
        const along = scale3(trace.derivative(t), u.reversed ? -1 : 1)
        const n = normalAt(patch.surface, patch.domain, m)
        const left = normalize3(cross3(n, along))
        if (!left) continue
        for (let step = size * 0.05; step > floor; step /= 3) {
          if (step > ceiling) continue
          const q = ontoSurface(patch.surface, add3(m, scale3(left, step)))
          if (facePlace(work, face, q, tolerance * 5) === "inside") {
            yield q
            break
          }
        }
      }
    }
  }
  yield* offPieces(tolerance * 20, Infinity)
  // No loop to start from (a whole sphere's face), or none that gave one:
  // a point of the surface over its domain that lies inside.
  const region = patch.surface.kind === "plane" ? null : faceRegion(work, face)
  if (region) {
    const { u, v } = region.domain
    for (const [i, j] of [
      [0.5, 0.5],
      [0.25, 0.5],
      [0.75, 0.5],
      [0.5, 0.25],
      [0.5, 0.75],
      [0.3, 0.3],
      [0.7, 0.7],
    ]) {
      const q = surfacePoint(
        region.surface,
        u[0] + (u[1] - u[0]) * i,
        v[0] + (v[1] - v[0]) * j
      )
      if (facePlace(work, face, q, tolerance * 5) === "inside") yield q
    }
  }
  // WHY, and last, so a patch that had a point keeps it: a sliver fifty
  // tolerances wide (two extruded splines that cross again 0.13 from a
  // shared end, 7.3e-5 apart between) fell between the steps 6e-5 and
  // 2e-5, and its patch had no point at all (a property's seed 454001736).
  // Down to the clearance `facePlace` asks.
  yield* offPieces(tolerance * 5, tolerance * 20)
}

function ontoSurface(s: BrepSurface, p: Vec3): Vec3 {
  if (s.kind === "plane")
    return sub3(p, scale3(s.normal, dot3(sub3(p, s.origin), s.normal)))
  const uv: UV = surfaceParams(s, p)
  return surfacePoint(s, uv.u, uv.v)
}

/** Where a patch lies against the other solid, by a point inside it. */
function placeOf(
  work: Brep,
  patch: Patch,
  other: Brep,
  tolerance: number,
  onOne: (a: BrepSurface, b: BrepSurface) => boolean
): Place {
  // A point where the solids only touch (two spheres, solid/s04) is on the
  // other's boundary yet not on a face of its surface: another is tried.
  let tries = 0
  for (const q of insidePoints(work, patch, tolerance)) {
    if (++tries > INSIDE_TRIES) break
    let on: Place | null = null
    for (const g of other.faces) {
      if (!onOne(patch.surface, g.surface)) continue
      // Lying on each other only in part: this point may be past it.
      if (!sameSurface(patch.surface, g.surface, tolerance)) {
        const level = Math.abs(surfaceLevel(g.surface, q).value)
        if (level > 10 * tolerance) continue
        // WHY refused: past where they lie on each other yet within ten
        // tolerances, or along it apart by more than a trace, the faces
        // bound a sheet that sorting them as one surface drops: two extruded
        // splines sharing a stretch, then 1e-5 apart, came 1.2e-3 off, and
        // 1e-7 apart all along 7e-5 (a sweep's find, {@link lyingTrace}).
        if (level > lyingTrace(tolerance)) {
          throw new SolidBooleanError("unsupported")
        }
      }
      const place: FacePlace = facePlace(other, g, q, tolerance)
      if (place === "outside") continue
      if (place === "boundary") break
      const n = normalAt(patch.surface, patch.domain, q)
      on = dot3(n, faceNormal(other, g, q)) > 0 ? "same" : "opposite"
      if (!sameSurface(patch.surface, g.surface, tolerance)) {
        on = sideOf(work, patch, other, g, tolerance) ?? on
      }
      break
    }
    if (on) return on
    const where = pointInSolid(other, q, tolerance)
    if (where !== "boundary") return where
  }
  throw new SolidBooleanError("failed")
}

/** A cylinder's face as its own edges bound it, for a plane's touch on it (`planeCylinder`). */
function cylinderReach(brep: Brep, face: BrepFace): FaceReach | null {
  const along = faceAxisReach(brep, face)
  return (
    along && {
      along,
      beyond: (origin, normal) => faceBeyond(brep, face, origin, normal),
    }
  )
}

/** Points of a patch tried for one clear of the other solid's boundary. */
const INSIDE_TRIES = 12

/** Points of a patch {@link sideOf} reads the other face's surface at. */
const SIDE_POINTS = 8

/**
 * A share of the tolerance under which a patch's offset from a face it lies
 * on, taken as one surface with it, is rounding's: {@link sideOf}.
 */
const SIDE_FLOOR = 1e-6

/**
 * Where a patch lies against a face of the other solid that it lies on,
 * their surfaces apart by less than a trace: outside or inside, where its
 * points all lie off it on one side by more than rounding, else null (one
 * surface). WHY: sorted as one, the first solid's face was kept whichever
 * was outer, and the sheet between was lost: two extruded splines, a
 * control point of one nudged 1e-10 to 1e-8, three operations of six
 * 1.8e-9 to 6.7e-7 off. Facing each other the same: a slab on a spline a
 * hair off, its union filled the slit between them (up to 5.5e-8) and its
 * intersection came back empty where they overlap. Faces crossing each
 * other there stay one surface: SWEEP's pieces on a turn's inside, one
 * offset fitted twice; two extruded splines that cross are parted at the
 * ruling where they do (`parallelMeets`) first.
 */
function sideOf(
  work: Brep,
  patch: Patch,
  other: Brep,
  g: BrepFace,
  tolerance: number
): "outside" | "inside" | null {
  const floor = SIDE_FLOOR * tolerance
  let side: "outside" | "inside" | null = null
  let read = 0
  for (const q of insidePoints(work, patch, tolerance)) {
    if (++read > SIDE_POINTS) break
    const level = surfaceLevel(g.surface, q)
    const size = length3(level.gradient)
    if (!(size > 0)) return null
    const outward = dot3(level.gradient, faceNormal(other, g, q)) > 0 ? 1 : -1
    const off = (outward * level.value) / size
    if (Math.abs(off) <= floor) continue
    const here = off > 0 ? "outside" : "inside"
    if (side !== null && side !== here) return null
    side = here
  }
  return side
}

/**
 * The kept patches sewn into one B-rep on the pieces they share, each used
 * once each way, or twice where solids touch along it ({@link pinched});
 * faces of one surface that meet across a piece merged, and pieces of one
 * curve joined where nothing else meets them.
 */
function assembled(
  base: Brep,
  kept: readonly { patch: Patch; flip: boolean }[],
  tolerance: number
): Brep {
  let work = base
  let faces: Built[] = kept.map(({ patch, flip }) => {
    if (!flip)
      return {
        surface: patch.surface,
        domain: patch.domain,
        loops: patch.loops,
        solid: patch.solid,
      }
    const surface: BrepSurface =
      patch.surface.kind === "plane"
        ? {
            ...patch.surface,
            normal: unsigned0(scale3(patch.surface.normal, -1)),
          }
        : patch.surface
    const domain = patch.domain
      ? {
          u: [patch.domain.u[1], patch.domain.u[0]] as [number, number],
          v: patch.domain.v,
        }
      : undefined
    return {
      surface,
      domain,
      loops: patch.loops.map((loop) =>
        [...loop]
          .reverse()
          .map((u) => ({ piece: u.piece, reversed: !u.reversed }))
      ),
      solid: patch.solid,
    }
  })
  faces = faces.map((face) => seamless(work, face))
  faces = merged(work, faces, tolerance)
  ;({ work, faces } = joinedPieces(work, faces, tolerance))
  // Each piece used as often along as against.
  const along = new Map<number, number>()
  const against = new Map<number, number>()
  for (const face of faces) {
    for (const loop of face.loops) {
      for (const u of loop) {
        const map = u.reversed ? against : along
        map.set(u.piece, (map.get(u.piece) ?? 0) + 1)
      }
    }
  }
  // Solids touching along a line keep it one edge of four faces, as ACIS
  // does (two boxes edge to edge: V14 E23 F12, one shell): used twice each
  // way, the faces round it parting solid from void in turn (`pinched`).
  for (const [piece, n] of along) {
    const point = work.edges[piece].curve.kind === "point"
    if (
      point
        ? n + (against.get(piece) ?? 0) !== 1
        : n !== against.get(piece) || (n !== 1 && n !== 2)
    ) {
      throw new SolidBooleanError("failed")
    }
  }
  for (const [piece, n] of against) {
    if (work.edges[piece].curve.kind !== "point" && n !== along.get(piece)) {
      throw new SolidBooleanError("failed")
    }
  }
  const made = compacted(work, faces)
  if ([...along.values()].some((n) => n === 2) && !pinched(made)) {
    throw new SolidBooleanError("failed")
  }
  // The second solid's faces first, its edges and vertices left as they
  // were: CHAMFEREDGE's first distance runs along the later of an edge's
  // faces (`chamferBase`), which across an edge the boolean made is then the
  // first solid's, the blank's or the one cut, as ACIS's base face is
  // (chamferedge/c26, c27). Only the list is reordered: renumbering the
  // edges moved fitted blends on the result by up to 6e-7 (f16, c13).
  const order = faces
    .map((f, i) => ({ i, first: f.solid === 1 }))
    .sort((x, y) => Number(y.first) - Number(x.first) || x.i - y.i)
  return { ...made, faces: order.map(({ i }) => made.faces[i]) }
}

/**
 * Whether every edge four faces meet at parts solid from void in turn round
 * it: the faces, read at its middle by the way each runs into itself from
 * it, apart and each with the solid on the side of the next that the next
 * leaves void. WHY: a face kept twice, or one kept on the wrong side, uses
 * its edges twice each way too.
 */
function pinched(brep: Brep): boolean {
  const uses = brep.edges.map(
    () => [] as { face: BrepFace; reversed: boolean }[]
  )
  for (const face of brep.faces) {
    for (const loop of face.loops) {
      for (const c of loop) uses[c.edge].push({ face, reversed: c.reversed })
    }
  }
  return brep.edges.every((edge, i) => {
    if (uses[i].length !== 4) return true
    const trace = edgeTrace(brep, edge)
    const t = (trace.t0 + trace.t1) / 2
    const m = trace.point(t)
    const along = normalize3(trace.derivative(t))
    if (!along) return false
    // Round it counter-clockwise: x, y and the edge's way right-handed.
    const { x: e1, y: e2 } = arbitraryAxis(along)!
    const round = uses[i].map(({ face, reversed }) => {
      const n = faceNormal(brep, face, m)
      // A face lies to the left of its loops, seen from outside.
      const into = cross3(n, reversed ? scale3(along, -1) : along)
      const angle = Math.atan2(dot3(into, e2), dot3(into, e1))
      // Whether the solid lies on the side the angle grows to.
      const ahead = dot3(n, cross3(along, into)) < 0
      return { angle, ahead }
    })
    round.sort((p, q) => p.angle - q.angle)
    return round.every((p, k) => {
      const q = round[(k + 1) % round.length]
      const gap = (q.angle - p.angle + 2 * Math.PI) % (2 * Math.PI)
      return gap > 1e-9 && p.ahead !== q.ahead
    })
  })
}

type Built = {
  surface: BrepSurface
  domain: FaceDomain | undefined
  loops: Use[][]
  /** The solid its patch came from, 0 or 1: a merged face keeps the first's. */
  solid?: number
}

/**
 * A face's pieces it runs both ways — where two solids only touch along a
 * line (a cylinder lying on a plane, union/s04), a seam of its own — taken
 * out and the rest walked again.
 */
function seamless(work: Brep, face: Built): Built {
  const along = new Set<number>()
  const against = new Set<number>()
  for (const loop of face.loops) {
    for (const u of loop) (u.reversed ? against : along).add(u.piece)
  }
  const seams = [...along].filter(
    (p) => against.has(p) && work.edges[p].curve.kind !== "point"
  )
  if (seams.length === 0) return face
  const drop = new Set(seams)
  const rest = face.loops.flat().filter((u) => !drop.has(u.piece))
  const loops = walked(
    work,
    loneFace(face.surface, face.domain, face.loops),
    face.domain,
    rest
  )
  return { ...face, loops }
}

/**
 * Faces of one surface, facing one way, that share a piece become one: the
 * shared pieces dropped and the rest walked into loops again (union/k02's
 * flush boxes, whose tops become one face).
 */
function merged(work: Brep, faces: Built[], tolerance: number): Built[] {
  const list = [...faces]
  let changed = true
  while (changed) {
    changed = false
    const owner = new Map<number, number[]>()
    list.forEach((face, i) => {
      for (const loop of face.loops) {
        for (const u of loop) {
          const l = owner.get(u.piece)
          if (l) l.push(i)
          else owner.set(u.piece, [i])
        }
      }
    })
    outer: for (const [, owners] of owner) {
      if (owners.length !== 2 || owners[0] === owners[1]) continue
      const [i, j] = owners
      const f = list[i]
      const g = list[j]
      if (!sameSurface(f.surface, g.surface, tolerance)) continue
      const p = work.vertices[work.edges[f.loops[0][0].piece].start]
      if (
        dot3(
          normalAt(f.surface, f.domain, p),
          normalAt(g.surface, g.domain, p)
        ) <= 0
      )
        continue
      const shared = new Set<number>()
      for (const loop of f.loops) for (const u of loop) shared.add(u.piece)
      const both = new Set<number>()
      for (const loop of g.loops)
        for (const u of loop) if (shared.has(u.piece)) both.add(u.piece)
      const rest = [...f.loops.flat(), ...g.loops.flat()].filter(
        (u) => !both.has(u.piece)
      )
      const domain = spanning(f.surface, f.domain, g.domain, g.surface)
      const loops = walked(
        work,
        loneFace(f.surface, domain, f.loops),
        domain,
        rest
      )
      const together: Built = {
        surface: f.surface,
        domain,
        loops,
        solid: f.solid,
      }
      list.splice(j, 1)
      list.splice(i, 1, together)
      changed = true
      break outer
    }
  }
  return list
}

/**
 * The domain of two faces of one surface merged into one: the first's, its
 * `v` stretched over both, run its way, where `v` does not come round. Two
 * spheres or cylinders `sameSurface` takes for one may be parametrized
 * apart (another axis, its origin elsewhere on it): a sphere's `v` is then
 * its whole latitude, a cylinder's the second's read along the first's
 * axis. WHY: two half balls united, each reaching one pole, merged into a
 * face of no loops whose domain reached only the first's pole, measured as
 * nought; and so a half ball with its mirror image, whose `v` runs from the
 * other pole (the 7d-13's second readings).
 */
function spanning(
  s: BrepSurface,
  f: FaceDomain | undefined,
  g: FaceDomain | undefined,
  other: BrepSurface
): FaceDomain | undefined {
  if (!f || !g || s.kind === "plane" || surfacePeriods(s).v !== null) return f
  let gv: readonly number[] = g.v
  if (s.kind === "sphere") gv = [-Math.PI / 2, Math.PI / 2]
  else if (s.kind === "cylinder" && other.kind === "cylinder") {
    gv = g.v.map((v) =>
      dot3(sub3(add3(other.origin, scale3(other.axis, v)), s.origin), s.axis)
    )
  }
  const lo = Math.min(...f.v, ...gv)
  const hi = Math.max(...f.v, ...gv)
  return { u: f.u, v: f.v[0] <= f.v[1] ? [lo, hi] : [hi, lo] }
}

/** Whether two edges lie on one curve: a line through both, one circle or ellipse either way round. */
function oneCurve(
  vertices: readonly Vec3[],
  p: BrepEdge,
  q: BrepEdge,
  tolerance: number
): boolean {
  const a = p.curve
  const b = q.curve
  const close = (x: Vec3, y: Vec3) => length3(sub3(x, y)) <= tolerance
  const along = (x: Vec3, y: Vec3) =>
    length3(cross3(normalize3(x)!, normalize3(y)!)) <= 1e-9
  if (a.kind === "line" && b.kind === "line") {
    const ends = [p.start, p.end, q.start, q.end].map((v) => vertices[v])
    const d = sub3(ends[1], ends[0])
    return [ends[2], ends[3]].every((x) => {
      const w = sub3(x, ends[0])
      return length3(cross3(w, normalize3(d)!)) <= tolerance
    })
  }
  if (a.kind === "circle" && b.kind === "circle") {
    return (
      close(a.center, b.center) &&
      Math.abs(a.radius - b.radius) <= tolerance &&
      along(a.normal, b.normal)
    )
  }
  if (a.kind === "ellipse" && b.kind === "ellipse") {
    return (
      close(a.center, b.center) &&
      along(a.normal, b.normal) &&
      along(a.majorAxis, b.majorAxis) &&
      Math.abs(length3(a.majorAxis) - length3(b.majorAxis)) <= tolerance &&
      Math.abs(a.ratio - b.ratio) <= 1e-9
    )
  }
  return false
}

/**
 * Pieces of one curve that meet at a vertex nothing else reaches joined
 * into one edge, as ACIS leaves none (union/k02: the flush boxes' edges run
 * whole across where they met).
 */
function joinedPieces(
  work: Brep,
  faces: Built[],
  tolerance: number
): { work: Brep; faces: Built[] } {
  const edges = [...work.edges]
  const list = faces.map((f) => ({ ...f, loops: f.loops.map((l) => [...l]) }))
  const startOf = (u: Use) =>
    u.reversed ? edges[u.piece].end : edges[u.piece].start
  const endOf = (u: Use) =>
    u.reversed ? edges[u.piece].start : edges[u.piece].end
  for (let guard = 0; guard < 10000; guard++) {
    const at = new Map<number, Set<number>>()
    for (const f of list) {
      for (const loop of f.loops) {
        for (const u of loop) {
          const e = edges[u.piece]
          if (e.curve.kind === "point") continue
          for (const v of [e.start, e.end]) {
            let set = at.get(v)
            if (!set) at.set(v, (set = new Set()))
            set.add(u.piece)
          }
        }
      }
    }
    let done = true
    for (const [v, set] of at) {
      if (set.size !== 2) continue
      const [p, q] = [...set]
      const ep = edges[p]
      const eq = edges[q]
      if (ep.start === ep.end || eq.start === eq.end) continue
      if (!oneCurve(work.vertices, ep, eq, tolerance)) continue
      // Where a face runs one into the other, the joined edge runs its way.
      let joined = -1
      let way: Use | null = null
      for (const f of list) {
        for (const loop of f.loops) {
          for (let i = 0; i < loop.length; i++) {
            const u1 = loop[i]
            const u2 = loop[(i + 1) % loop.length]
            if (
              (joined < 0 && u1.piece === p && u2.piece === q) ||
              (joined < 0 && u1.piece === q && u2.piece === p)
            ) {
              if (endOf(u1) !== v) continue
              const c = edges[u1.piece].curve
              const curve: BrepCurve =
                u1.reversed && (c.kind === "circle" || c.kind === "ellipse")
                  ? { ...c, normal: unsigned0(scale3(c.normal, -1)) }
                  : c
              joined = edges.length
              way = u1
              edges.push({ start: startOf(u1), end: endOf(u2), curve })
            }
          }
        }
      }
      if (joined < 0) continue
      for (const f of list) {
        f.loops = f.loops.map((loop) => {
          for (let i = 0; i < loop.length; i++) {
            const u1 = loop[i]
            const j = (i + 1) % loop.length
            const u2 = loop[j]
            const pair =
              (u1.piece === p && u2.piece === q) ||
              (u1.piece === q && u2.piece === p)
            if (!pair || endOf(u1) !== v) continue
            // Its way is the first face's: a loop closed on one vertex says none.
            const forward =
              u1.piece === way!.piece && u1.reversed === way!.reversed
            const use: Use = { piece: joined, reversed: !forward }
            const out = loop.filter((_, k) => k !== i && k !== j)
            out.splice(Math.min(i, out.length), 0, use)
            return j === 0 ? [use, ...loop.slice(1, i)] : out
          }
          return loop
        })
      }
      done = false
      break
    }
    if (done) break
  }
  return { work: { ...work, edges }, faces: list }
}

/** The used vertices and pieces numbered afresh. */
function compacted(work: Brep, faces: readonly Built[]): Brep {
  const edgeMap = new Map<number, number>()
  const vertexMap = new Map<number, number>()
  const vertices: Vec3[] = []
  const edges: BrepEdge[] = []
  const vertex = (v: number) => {
    let found = vertexMap.get(v)
    if (found === undefined) {
      found = vertices.length
      vertices.push(unsigned0(work.vertices[v]))
      vertexMap.set(v, found)
    }
    return found
  }
  const edge = (piece: number) => {
    let found = edgeMap.get(piece)
    if (found === undefined) {
      const e = work.edges[piece]
      found = edges.length
      edges.push({ start: vertex(e.start), end: vertex(e.end), curve: e.curve })
      edgeMap.set(piece, found)
    }
    return found
  }
  return {
    vertices,
    edges,
    faces: faces.map((face) => ({
      surface: face.surface,
      loops: face.loops.map((loop) =>
        loop.map((u) => ({ edge: edge(u.piece), reversed: u.reversed }))
      ),
      ...(face.domain ? { domain: unsignedDomain(face.domain) } : {}),
    })),
  }
}
