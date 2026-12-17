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
import { EdgeTrace } from "./brepCurves"
import { BSplineCurve, interpolateCubic } from "./nurbs"
import { NurbsSurface, nurbsSurfacePoint } from "./nurbsSurfaces"
import type { BrepSurface } from "./solids"
import { surfaceLevel } from "./surfaces"

/**
 * The ball FILLETEDGE rolls between two faces where no closed form gives
 * the fillet (filletedge/f08's boss on a cylinder, f11's slanted cut of
 * one, f14's slanted bar on a box): its centre keeps the radius from both
 * surfaces, so it runs along where their offsets meet, touching each along
 * a curve, and the fillet is the tube it sweeps between them. Made, as
 * ACIS makes it, a NurbSurface: across, the ball's arc between its feet, a
 * rational quadratic exact at each place it was put; along, a cubic through
 * those places, on the edge's own parameter, put more thickly until it lies
 * within the fit of the tube everywhere between. CHAMFEREDGE's band there is the same net
 * with a segment across, between the points of each face whose chord from
 * the edge is its distance, in the plane square to the edge (chamferedge/
 * c10, c11: a ruled NurbSurface).
 *
 * WHY not the general sweep of the ball's circle along its centre
 * (`railSweeps.ts`): Green's columns run along `v`, which there is the
 * whole rail, from each of the thousands of points of the contact curves:
 * MASSPROP of f08 ran out of memory. Across, each column is one span.
 */

/** Newton steps that place a rolling ball: from the tangent planes' guess it settles in a handful. */
const BALL_STEPS = 40

/** One face a ball rolls on: its surface, and the face's outward normal near the edge. */
export interface BallSide {
  readonly surface: BrepSurface
  readonly out: Vec3
}

/** Where a rolling ball sits: its centre, and where it touches each side. */
export interface Ball {
  readonly center: Vec3
  readonly feet: readonly [Vec3, Vec3]
}

/**
 * Where a ball rolling between two surfaces sits in the plane through `p`
 * square to `t`: its centre `level` from each along the face's outward
 * normal `out` (−r inside the solid, a convex edge's; +r outside, a
 * concave one's), and where it touches each. Newton on the surfaces'
 * levels, which are distances (a plane's, a cylinder's, a cone's, a
 * sphere's, a torus'; a general surface's from its nearest point), from
 * `guess`; null where it does not settle.
 */
export function ballAt(
  sides: readonly [BallSide, BallSide],
  level: number,
  p: Vec3,
  t: Vec3,
  guess: Vec3
): Ball | null {
  const signs = sides.map(({ surface, out }) =>
    dot3(surfaceLevel(surface, p).gradient, out) < 0 ? -1 : 1
  )
  const size = Math.max(1, Math.abs(level), length3(p))
  let c = guess
  for (let step = 0; ; step++) {
    const [la, lb] = sides.map((x) => surfaceLevel(x.surface, c))
    const ga = scale3(la.gradient, signs[0])
    const gb = scale3(lb.gradient, signs[1])
    const f = [
      signs[0] * la.value - level,
      signs[1] * lb.value - level,
      dot3(sub3(c, p), t),
    ]
    const det = dot3(ga, cross3(gb, t))
    if (!(Math.abs(det) > 1e-12)) return null
    // Cramer's rule on the rows ga, gb, t.
    const dx = scale3(
      add3(
        add3(scale3(cross3(gb, t), f[0]), scale3(cross3(t, ga), f[1])),
        scale3(cross3(ga, gb), f[2])
      ),
      1 / det
    )
    c = sub3(c, dx)
    if (length3(dx) <= 1e-15 * size) break
    if (step === BALL_STEPS) {
      if (length3(dx) > 1e-12 * size) return null
      break
    }
  }
  const [fa, fb] = sides.map(({ surface }) => {
    const l = surfaceLevel(surface, c)
    return sub3(c, scale3(l.gradient, l.value))
  })
  return { center: c, feet: [fa, fb] }
}

/** Of the ball's radius, the step along its centre's curve over which that curve's turn is read. */
const SPINE_STEP = 1e-5

/**
 * The ball rolling between two surfaces whose own arc passes over `p`: its
 * centre where the plane through it and its two feet, square to the curve
 * its centre runs along, holds `p`. Newton from the ball {@link ballAt}
 * puts in the plane square to the edge (`t`), else from `guess`, the third
 * row's slope read along the centre's curve alone: the other two hold the
 * centre to it. Null where it does not settle, or `p` lies at that curve's
 * centre of curvature.
 *
 * WHY: the plane square to the edge through `p` holds three balls where the
 * ball's centre lies beyond the edge's centre of curvature, and the ball
 * `ballAt` puts there runs back along its curve as `p` runs on: 0.3 on the
 * ellipse a plane 1.2 rad off a bar's axis cuts in it, the ball 1.63 from
 * the tip whose radius of curvature is 1.09, the net fitted through
 * sections that ran back 0.8 rad of the turn, and the fillet's volume came
 * 280.7513 or 280.7452 by where the cylinder's origin lay, where it is
 * 280.7317319 (the removed wedge integrated in the planes square to the
 * centre's curve). The centre's curve itself, the offsets' meeting, is
 * smooth there, and the edge on its convex side: its own planes do not
 * fold.
 */
export function ballOver(
  sides: readonly [BallSide, BallSide],
  level: number,
  p: Vec3,
  t: Vec3,
  guess: Vec3
): Ball | null {
  const signs = sides.map(({ surface, out }) =>
    dot3(surfaceLevel(surface, p).gradient, out) < 0 ? -1 : 1
  )
  const size = Math.max(1, Math.abs(level), length3(p))
  const h = SPINE_STEP * Math.abs(level)
  // The surfaces' levels at `c`, and the way its centre's curve runs there.
  const read = (c: Vec3) => {
    const [la, lb] = sides.map((x) => surfaceLevel(x.surface, c))
    const ga = scale3(la.gradient, signs[0])
    const gb = scale3(lb.gradient, signs[1])
    return { la, lb, ga, gb, along: normalize3(cross3(ga, gb)) }
  }
  let c = ballAt(sides, level, p, t, guess)?.center ?? guess
  for (let step = 0; ; step++) {
    const { la, lb, ga, gb, along } = read(c)
    if (!along) return null
    const f = [
      signs[0] * la.value - level,
      signs[1] * lb.value - level,
      dot3(sub3(c, p), along),
    ]
    const ahead = add3(c, scale3(along, h))
    const there = read(ahead).along
    if (!there) return null
    const slope = (dot3(sub3(ahead, p), there) - f[2]) / h
    const row = scale3(along, slope)
    const det = dot3(ga, cross3(gb, row))
    if (!(Math.abs(det) > 1e-12)) return null
    // Cramer's rule on the rows ga, gb and the plane's.
    const dx = scale3(
      add3(
        add3(scale3(cross3(gb, row), f[0]), scale3(cross3(row, ga), f[1])),
        scale3(cross3(ga, gb), f[2])
      ),
      1 / det
    )
    c = sub3(c, dx)
    if (length3(dx) <= 1e-15 * size) break
    if (step === BALL_STEPS) {
      if (length3(dx) > 1e-12 * size) return null
      break
    }
  }
  const [fa, fb] = sides.map(({ surface }) => {
    const l = surfaceLevel(surface, c)
    return sub3(c, scale3(l.gradient, l.value))
  })
  return { center: c, feet: [fa, fb] }
}

/** Newton steps that find a chamfer's foot on a surface: from the tangent plane's guess, a handful. */
const FOOT_STEPS = 40

/**
 * The point of `surface` in the plane through `p` square to `t` whose
 * chord from `p` is `distance` long, nearest `guess`: where CHAMFEREDGE's
 * distance reaches across a curved face (chamferedge/c08, c09: a groove's
 * lip bevelled 1 by 0.5 is a plane 1.1726039 wide, √1.375, the chord's,
 * where the arc's would be 1.1718). Newton on the surface's level, the
 * plane and the sphere of the chord; null where it does not settle.
 */
export function chordFoot(
  surface: BrepSurface,
  p: Vec3,
  t: Vec3,
  distance: number,
  guess: Vec3
): Vec3 | null {
  const size = Math.max(1, distance, length3(p))
  let q = guess
  for (let step = 0; ; step++) {
    const level = surfaceLevel(surface, q)
    const off = sub3(q, p)
    const f = [
      level.value,
      dot3(off, t),
      (dot3(off, off) - distance * distance) / 2,
    ]
    const g = level.gradient
    const det = dot3(g, cross3(t, off))
    if (!(Math.abs(det) > 1e-12 * distance)) return null
    const dx = scale3(
      add3(
        add3(scale3(cross3(t, off), f[0]), scale3(cross3(off, g), f[1])),
        scale3(cross3(g, t), f[2])
      ),
      1 / det
    )
    q = sub3(q, dx)
    if (length3(dx) <= 1e-15 * size) break
    if (step === FOOT_STEPS) {
      if (length3(dx) > 1e-12 * size) return null
      break
    }
  }
  return q
}

/**
 * A blend's cross-section as a rational quadratic: from its foot on A to
 * its foot on B, through the corner their tangents meet at, of that
 * corner's weight — a ball's arc, or a chamfer's segment, its corner its
 * middle and its weight 1.
 */
export interface Section {
  readonly a: Vec3
  readonly corner: Vec3
  readonly b: Vec3
  readonly weight: number
  /** The section's middle. */
  readonly mid: Vec3
  /** A ball's centre: the arc's. */
  readonly center?: Vec3
}

/** The section's point at `v`, from its foot on A (0) to its foot on B (1). */
export function sectionPoint(s: Section, v: number): Vec3 {
  const a = (1 - v) * (1 - v)
  const c = 2 * v * (1 - v) * s.weight
  const b = v * v
  return scale3(
    add3(add3(scale3(s.a, a), scale3(s.corner, c)), scale3(s.b, b)),
    1 / (a + c + b)
  )
}

/** A ball's arc between its feet, or null where it turns half a turn. */
export function arcSection(ball: Ball): Section | null {
  const { center, feet } = ball
  const da = sub3(feet[0], center)
  const db = sub3(feet[1], center)
  const r = (length3(da) + length3(db)) / 2
  const half = normalize3(add3(da, db))
  if (!half || !(r > 0)) return null
  const cos = Math.max(-1, Math.min(1, dot3(da, db) / (r * r)))
  const weight = Math.sqrt((1 + cos) / 2)
  if (!(weight > 1e-6)) return null
  return {
    a: feet[0],
    corner: add3(center, scale3(half, r / weight)),
    b: feet[1],
    weight,
    mid: add3(center, scale3(half, r)),
    center,
  }
}

/** A chamfer's segment between its feet. */
export function lineSection(a: Vec3, b: Vec3): Section {
  const mid = scale3(add3(a, b), 0.5)
  return { a, corner: mid, b, weight: 1, mid }
}

/** Places round a closed edge a blend's section is first put at. */
const ROLL_POINTS = 64

/** The most places before the blend is refused. */
const MAX_ROLL_POINTS = 2048

/** Of the edge's run, the step its ends' derivatives are read over. */
const END_STEP = 1e-4

/** A blend round a closed edge. */
export interface RolledLoop {
  /** Along `u` the edge's parameter, across `v` from 0 at A's foot to 1 at B's, or B's to A's where `flipped`. */
  readonly surface: NurbsSurface
  readonly flipped: boolean
  readonly onA: BSplineCurve
  readonly onB: BSplineCurve
  /** The section at the edge's start, where each curve starts and ends. */
  readonly first: Section
}

/** A row of the net as a homogeneous point: the weighted point and its weight. */
type Row = (s: Section) => { p: Vec3; w: number }

const ROWS: readonly Row[] = [
  (s) => ({ p: s.a, w: 1 }),
  (s) => ({ p: scale3(s.corner, s.weight), w: s.weight }),
  (s) => ({ p: s.b, w: 1 }),
]

/**
 * The blend round the closed edge `trace`, `at(t)` its section at the
 * edge's `t`: the NurbSurface through its sections (above), within `fit` of
 * their feet and middle halfway between any two places; `outwards(p, n)`
 * says whether `n` at the blend's point `p` points out of the solid, and the
 * surface is run so `∂u × ∂v` does. Not `closed`, the blend along `t0` to
 * `t1` alone (an edge's run, past its ends, filletedge/f14). Null where a
 * section cannot be found or it needs more than {@link MAX_ROLL_POINTS}
 * places; `"folded"` where a ball's centre runs back as the edge runs on
 * ({@link ballOver}'s WHY): no net is fitted through those.
 */
export function rolledLoop(
  trace: Pick<EdgeTrace, "t0" | "t1">,
  at: (t: number) => Section | null,
  fit: number,
  outwards: (p: Vec3, n: Vec3) => boolean,
  closed = true
): RolledLoop | "folded" | null {
  const { t0, t1 } = trace
  const ts: number[] = []
  const places: Section[] = []
  for (let k = 0; k < ROLL_POINTS; k++) {
    const t = t0 + ((t1 - t0) * k) / ROLL_POINTS
    const x = at(t)
    if (!x) return null
    ts.push(t)
    places.push(x)
  }
  // Open, the last place is the run's end, not its start again.
  const last = closed ? places[0] : at(t1)
  if (!last) return null
  // Each row's derivative along the edge at its ends, one-sided, of the
  // second order: the edge need not run as fast at its end as at its start.
  const h = END_STEP * (t1 - t0)
  const ends = [t0 + h, t0 + 2 * h, t1 - 2 * h, t1 - h].map(at)
  if (ends.some((x) => !x)) return null
  const [e1, e2, f2, f1] = ends as Section[]
  const e0 = places[0]
  const slope = (row: Row) => {
    const d = (x: Section, y: Section, z: Section, sign: number) => {
      const [a, b, c] = [row(x), row(y), row(z)]
      const k = sign / (2 * h)
      return {
        p: scale3(
          add3(add3(scale3(a.p, -3), scale3(b.p, 4)), scale3(c.p, -1)),
          k
        ),
        w: (-3 * a.w + 4 * b.w - c.w) * k,
      }
    }
    return { start: d(e0, e1, e2, 1), end: d(last, f1, f2, -1) }
  }
  for (;;) {
    if (folds([...places, last])) return "folded"
    const params = [...ts, t1]
    const curves = ROWS.map((row) => {
      const data = [...places, last].map(row)
      const { start, end } = slope(row)
      const point = interpolateCubic(
        data.map((x) => x.p),
        params,
        start.p,
        end.p
      )
      const weight = interpolateCubic(
        data.map((x) => ({ x: x.w, y: 0, z: 0 })),
        params,
        { x: start.w, y: 0, z: 0 },
        { x: end.w, y: 0, z: 0 }
      )
      return { point, weight }
    })
    const surface = netOf(curves)
    if (!surface) return null
    const split: number[] = []
    for (let k = 0; k < ts.length; k++) {
      const tm = (ts[k] + params[k + 1]) / 2
      const x = at(tm)
      if (!x) return null
      const checks: [number, Vec3][] = [
        [0, x.a],
        [0.5, x.mid],
        [1, x.b],
      ]
      if (
        checks.some(
          ([v, q]) => length3(sub3(nurbsSurfacePoint(surface, tm, v), q)) > fit
        )
      ) {
        split.push(k)
      }
    }
    if (split.length === 0) {
      const flipped = !facesOut(surface, trace, outwards)
      return {
        surface: flipped ? reversedV(surface) : surface,
        flipped,
        onA: curves[0].point,
        onB: curves[2].point,
        first: places[0],
      }
    }
    if (ts.length + split.length > MAX_ROLL_POINTS) return null
    for (const k of split.reverse()) {
      const tm = (ts[k] + params[k + 1]) / 2
      const x = at(tm)
      if (!x) return null
      ts.splice(k + 1, 0, tm)
      places.splice(k + 1, 0, x)
    }
  }
}

/**
 * Whether a ball's centre runs back between two of these places: against
 * the way its curve runs there, square to its two feet, as most of them run.
 */
function folds(places: readonly Section[]): boolean {
  const steps: number[] = []
  for (let k = 0; k + 1 < places.length; k++) {
    const { center, a, b } = places[k]
    const next = places[k + 1].center
    if (!center || !next) return false
    const along = normalize3(cross3(sub3(a, center), sub3(b, center)))
    if (along) steps.push(dot3(sub3(next, center), along))
  }
  const forward = steps.reduce((sum, x) => sum + x, 0) < 0 ? -1 : 1
  return steps.some((x) => x * forward < 0)
}

/** The net of three rows, each interpolated as a weighted point and its weight; null where a weight is not positive. */
function netOf(
  curves: readonly { point: BSplineCurve; weight: BSplineCurve }[]
): NurbsSurface | null {
  const count = curves[0].point.controlPoints.length
  const points: Vec3[][] = []
  const weights: number[][] = []
  let rational = false
  for (let i = 0; i < count; i++) {
    const row: Vec3[] = []
    const ws: number[] = []
    for (const c of curves) {
      const w = c.weight.controlPoints[i].x
      if (!(w > 0)) return null
      if (w !== 1) rational = true
      row.push(scale3(c.point.controlPoints[i], 1 / w))
      ws.push(w)
    }
    points.push(row)
    weights.push(ws)
  }
  return {
    degreeU: 3,
    degreeV: 2,
    knotsU: curves[0].point.knots,
    knotsV: [0, 0, 0, 1, 1, 1],
    points,
    ...(rational ? { weights } : {}),
  }
}

/** Whether `∂u × ∂v` points out of the solid, read halfway along and across. */
function facesOut(
  s: NurbsSurface,
  trace: Pick<EdgeTrace, "t0" | "t1">,
  outwards: (p: Vec3, n: Vec3) => boolean
): boolean {
  const u = (trace.t0 + trace.t1) / 2
  const p = nurbsSurfacePoint(s, u, 0.5)
  const step = 1e-6 * (trace.t1 - trace.t0)
  const du = sub3(nurbsSurfacePoint(s, u + step, 0.5), p)
  const dv = sub3(nurbsSurfacePoint(s, u, 0.5 + 1e-6), p)
  return outwards(p, cross3(du, dv))
}

/** The surface run the other way across, `v` from 1 to 0. */
function reversedV(s: NurbsSurface): NurbsSurface {
  return {
    ...s,
    points: s.points.map((row) => [...row].reverse()),
    ...(s.weights
      ? { weights: s.weights.map((row) => [...row].reverse()) }
      : {}),
  }
}
