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
import {
  BSplineCurve,
  bsplineBreakpoints,
  bsplineDomain,
  bsplinePoint,
} from "./nurbs"
import { Rule, gaussRule } from "./quadrature"
import { EdgeTrace, edgeTrace } from "./brepCurves"
import { relaxedOnBoth, sameSurface, surfaceLevel } from "./surfaces"
import {
  motionCloses,
  railBreaks,
  railSweepParams,
  cornerSeeds,
  withMotionMemo,
} from "./railSweeps"
import {
  nurbsSurfaceBreaks,
  nurbsSurfaceDomain,
  nurbsSurfaceParams,
  nurbsSurfacePeriods,
  nurbsSurfacePoint,
} from "./nurbsSurfaces"
import { MODEL_TOLERANCE } from "./planarCurves"
import {
  pathLoftBreaks,
  pathLoftParams,
  pathLoftPeriods,
} from "./pathLoftSurfaces"
import {
  Curved,
  FaceSample,
  Param,
  parameters,
  ruleOf,
  surfaceFrame,
  surfacePoint,
  sweptCurveDerivative,
  sweptCurveSecond,
  sweptCurvePoint,
} from "./faceDomains"
import type {
  Brep,
  BrepEdge,
  BrepFace,
  BrepLoop,
  BrepSurface,
  FaceDomain,
  SweptCurve,
} from "./solids"

/**
 * A curved face as a region of its surface's parameters `(u, v)`
 * (`surfaceFrame`): each of its edges mapped there, and what closes the
 * region where its loops do not — a pole the face reaches, or, round a
 * surface closed both ways (a doughnut), the part of a cut across it that
 * lies inside. What Green's theorem integrates over and what a point is
 * found inside of.
 */

const TURN = 2 * Math.PI

export interface UV {
  readonly u: number
  readonly v: number
}

/** The period of each parameter, null for one that does not close. */
export interface Periods {
  readonly u: number | null
  readonly v: number | null
}

/** Whether a swept profile closes on itself, and its period then. */
function profilePeriod(c: SweptCurve): number | null {
  if (c.kind === "ellipse") return TURN
  const { start, end } = bsplineDomain(c.curve)
  const a = sweptCurvePoint(c, start)
  const b = sweptCurvePoint(c, end)
  const size = c.curve.controlPoints.reduce(
    (m, p) => Math.max(m, Math.abs(p.x), Math.abs(p.y), Math.abs(p.z)),
    1
  )
  return length3(sub3(a, b)) <= 1e-9 * size ? end - start : null
}

export function surfacePeriods(s: Curved): Periods {
  switch (s.kind) {
    case "cylinder":
    case "cone":
    case "sphere":
      return { u: TURN, v: null }
    case "torus":
      return { u: TURN, v: s.majorRadius > s.minorRadius ? TURN : null }
    case "revolution":
      return { u: TURN, v: profilePeriod(s.profile) }
    case "extrusion":
      return { u: profilePeriod(s.profile), v: null }
    case "sweep":
      return {
        u: profilePeriod(s.profile),
        v: motionCloses(s.motion, MODEL_TOLERANCE)
          ? s.motion.range[1] - s.motion.range[0]
          : null,
      }
    case "nurbs":
      return nurbsSurfacePeriods(s.surface, MODEL_TOLERANCE)
    case "pathLoft":
      return pathLoftPeriods(s.net)
  }
}

/** `x` brought within half a period of `near`. */
function nearest(x: number, near: number, period: number | null): number {
  if (period === null) return x
  return x - period * Math.round((x - near) / period)
}

/** Iterations that close in on a profile's nearest point: Gauss–Newton from a near seed converges in a few. */
const PROJECTION_STEPS = 40

/** Samples of a profile searched for the seed nearest a point. */
const PROJECTION_SEEDS = 64

/** Halvings a Gauss–Newton step is cut by until it brings the point nearer. */
const PROJECTION_HALVINGS = 30

/**
 * The parameter of a profile's point nearest `q` under the linear map `m`
 * (`m(x) − m(0)` is linear): an ellipse's exactly, from its axes; a
 * spline's by Gauss–Newton from `near`, or the nearest of a few samples.
 */
function closestOnProfile(
  c: SweptCurve,
  m: (x: Vec3) => Vec3,
  q: Vec3,
  near: number | null,
  period: number | null
): number {
  const o = m({ x: 0, y: 0, z: 0 })
  const lin = (x: Vec3) => sub3(m(x), o)
  if (c.kind === "ellipse") {
    const a = lin(c.majorAxis)
    const b = lin(c.minorAxis)
    const r = sub3(q, m(c.center))
    const aa = dot3(a, a)
    const ab = dot3(a, b)
    const bb = dot3(b, b)
    const ar = dot3(a, r)
    const br = dot3(b, r)
    const det = aa * bb - ab * ab
    const x = (ar * bb - br * ab) / det
    const y = (aa * br - ab * ar) / det
    return Math.atan2(y, x)
  }
  const { start, end } = bsplineDomain(c.curve)
  const at = (t: number) => m(sweptCurvePoint(c, t))
  const seeded = () => {
    const samples = profileSamples(c, start, end)
    let t = start
    let best = Infinity
    for (let k = 0; k <= PROJECTION_SEEDS; k++) {
      const s = start + ((end - start) * k) / PROJECTION_SEEDS
      const d = length3(sub3(m(samples[k]), q))
      if (d < best) {
        best = d
        t = s
      }
    }
    return t
  }
  const place = (x: number) =>
    period === null ? Math.min(end, Math.max(start, x)) : x
  const wrap = (x: number) =>
    period === null ? x : start + ((((x - start) % period) + period) % period)
  const gap = (x: number) => {
    const r = sub3(at(wrap(x)), q)
    return dot3(r, r)
  }
  const descend = (from: number): number => {
    let u = place(from)
    let e = gap(u)
    for (let step = 0; step < PROJECTION_STEPS; step++) {
      const w = wrap(u)
      const r = sub3(at(w), q)
      const d = lin(sweptCurveDerivative(c, w))
      const dd = dot3(d, d)
      if (!(dd > 0)) break
      // Newton's step where the distance is convex there, else
      // Gauss–Newton's. WHY: from a point off the profile Gauss–Newton
      // closes in only linearly, the slower the nearer the point lies to the
      // centre of curvature, and spent all its steps in two of every three
      // points a trimming cylinder's meetings asked (s122's sweep, 7 s).
      const bend = dd + dot3(r, lin(sweptCurveSecond(c, w)))
      let delta = dot3(r, d) / (bend > 0 ? bend : dd)
      if (Math.abs(delta) <= 1e-15 * Math.max(1, Math.abs(end - start))) {
        u = place(u - delta)
        break
      }
      // WHY: from a point farther off than the profile's radius of curvature,
      // Gauss–Newton overshoots the nearest point and hops between the ends
      // — a swept face's level then flips sign far from it, a false crossing
      // for `pointInSolid`. A step is halved until it brings the point nearer.
      let next = place(u - delta)
      let f = gap(next)
      for (let k = 0; f > e && k < PROJECTION_HALVINGS; k++) {
        delta /= 2
        next = place(u - delta)
        f = gap(next)
      }
      if (f > e) break
      u = next
      e = f
    }
    return u
  }
  const u = descend(near === null ? seeded() : near)
  // WHY: past a corner of the profile (where a clamped spline closes on
  // itself; JOIN's corners inside are faces apart, `splitAtCorners`) the
  // point lies on the other branch, and Gauss–Newton from this side stops
  // where that branch is nearest to it: an edge followed through the corner
  // was read back along the wrong piece and the side of an extruded JOIN
  // came out negative (−1252.78 for 3758.33). The samples at the corner tie,
  // and the first took a point inside a prism of a spline drawn back to its
  // start for one outside it. A point the descent does not reach is looked
  // for from either side of each corner too, and the nearest answer kept.
  const seeds = cornerSeeds(c)
  if (seeds.length === 0) return u
  const reach =
    1e-9 *
    c.curve.controlPoints.reduce(
      (m, p) => Math.max(m, Math.abs(p.x), Math.abs(p.y), Math.abs(p.z)),
      1
    )
  let best = u
  let least = gap(u)
  if (least <= reach * reach) return u
  for (const seed of seeds) {
    const other = descend(seed)
    const g = gap(other)
    if (g < least) {
      best = other
      least = g
    }
  }
  return best
}

const sampledProfiles = new WeakMap<SweptCurve, Vec3[]>()

/**
 * A spline profile's {@link PROJECTION_SEEDS} samples, made once per curve.
 * WHY: every point a swept surface's level is asked at searched them afresh,
 * most of the time a trimming cylinder's meetings took (s122's sweep, 7 s).
 */
function profileSamples(c: SweptCurve, start: number, end: number): Vec3[] {
  let found = sampledProfiles.get(c)
  if (!found) {
    found = Array.from({ length: PROJECTION_SEEDS + 1 }, (_, k) =>
      sweptCurvePoint(c, start + ((end - start) * k) / PROJECTION_SEEDS)
    )
    sampledProfiles.set(c, found)
  }
  return found
}

/** A revolution's profile lies in one half-plane off its axis: the way out to it. */
const outward = new WeakMap<Curved, Vec3>()

function revolutionOut(s: Extract<Curved, { kind: "revolution" }>): Vec3 {
  const found = outward.get(s)
  if (found) return found
  let best: Vec3 = { x: 0, y: 0, z: 0 }
  const c = s.profile
  const [lo, hi] =
    c.kind === "ellipse"
      ? [0, TURN]
      : [bsplineDomain(c.curve).start, bsplineDomain(c.curve).end]
  for (let k = 0; k <= 16; k++) {
    const q = sub3(sweptCurvePoint(c, lo + ((hi - lo) * k) / 16), s.origin)
    const w = sub3(q, scale3(s.axis, dot3(q, s.axis)))
    if (length3(w) > length3(best)) best = w
  }
  // WHY taken off the axis again: a profile 1,030 along it and 0.03 off it
  // loses its offset to the subtraction's rounding, the way out 1.7e-12 off
  // square to the axis; its circles' edges then read v 2.2e-8 inside the
  // face, and a revolve of 7e-7 came 3.7e-14 short (sweeps.test.ts, seed
  // 90905575; a second reading's finding).
  best = sub3(best, scale3(s.axis, dot3(best, s.axis)))
  const out = scale3(best, 1 / length3(best))
  outward.set(s, out)
  return out
}

/**
 * The parameters of a point on the surface (or its nearest there), the
 * angle within half a turn of `near`'s when given: round the axis from the
 * surface's X, along or over it as `surfaceFrame` runs.
 */
export function surfaceParams(s: Curved, p: Vec3, near?: UV): UV {
  const periods = surfacePeriods(s)
  let u: number
  let v: number
  switch (s.kind) {
    case "cylinder":
    case "cone": {
      const d = sub3(p, s.kind === "cylinder" ? s.origin : s.apex)
      const y = cross3(s.axis, s.xAxis)
      v = dot3(d, s.axis)
      u = Math.atan2(dot3(d, y) / s.ratio, dot3(d, s.xAxis))
      break
    }
    case "sphere":
    case "torus": {
      const d = sub3(p, s.center)
      const y = cross3(s.axis, s.xAxis)
      const x = dot3(d, s.xAxis)
      const yy = dot3(d, y)
      u = Math.atan2(yy, x)
      const R = s.kind === "sphere" ? 0 : s.majorRadius
      v = Math.atan2(dot3(d, s.axis), Math.hypot(x, yy) - R)
      break
    }
    case "revolution": {
      const e = revolutionOut(s)
      const turn = cross3(s.axis, e)
      const d = sub3(p, s.origin)
      const h = dot3(d, s.axis)
      const w = sub3(d, scale3(s.axis, h))
      u = Math.atan2(dot3(w, turn), dot3(w, e))
      const meridian = (x: Vec3): Vec3 => {
        const q = sub3(x, s.origin)
        return { x: dot3(q, e), y: dot3(q, s.axis), z: 0 }
      }
      v = closestOnProfile(
        s.profile,
        meridian,
        { x: length3(w), y: h, z: 0 },
        near?.v ?? null,
        periods.v
      )
      break
    }
    case "extrusion": {
      const flat = (x: Vec3) =>
        sub3(x, scale3(s.direction, dot3(x, s.direction)))
      u = closestOnProfile(s.profile, flat, flat(p), near?.u ?? null, periods.u)
      v = dot3(sub3(p, sweptCurvePoint(s.profile, u)), s.direction)
      break
    }
    case "sweep": {
      const found = railSweepParams(
        s.profile,
        s.motion,
        p,
        near ?? null,
        periods
      )
      u = found.u
      v = found.v
      break
    }
    case "nurbs": {
      const found = nurbsSurfaceParams(s.surface, p, near ?? null, periods)
      u = found.u
      v = found.v
      break
    }
    case "pathLoft": {
      const found = pathLoftParams(s.net, s.motion, p, near ?? null, periods)
      u = found.u
      v = found.v
      break
    }
  }
  if (near) {
    u = nearest(u, near.u, periods.u)
    v = nearest(v, near.v, periods.v)
  }
  return { u, v }
}

/** A stretch of a coedge mapped to the face's parameters, run its face's way. */
export interface EdgeRun {
  readonly kind: "edge"
  readonly edge: number
  readonly trace: EdgeTrace
  /** The edge's parameter where the stretch starts and ends. */
  readonly from: number
  readonly to: number
  /** Samples along it, the angles unwrapped as it runs. */
  readonly samples: readonly (UV & { readonly t: number })[]
  /** Along which parameter it holds still: a ruling, a parallel. */
  readonly iso: "u" | "v" | null
}

/**
 * Where a loop runs through a pole in 3D, it runs along the pole's line in
 * `(u, v)`, from the meridian it came up by to the one it leaves by.
 */
export interface PoleRun {
  readonly kind: "pole"
  readonly v: number
  readonly from: number
  readonly to: number
}

export type Run = EdgeRun | PoleRun

export interface MappedLoop {
  readonly runs: readonly Run[]
  /** How often it turns round each closed parameter, in whole periods. */
  readonly winding: UV
  /** Whether an end of it was put on a pole only by lying on its point ({@link mapStretch}), not by the surface pinching where it was read. */
  readonly snapped: boolean
}

export interface FaceRegion {
  readonly surface: Curved
  readonly domain: FaceDomain
  /** +1 when the face's outside is `∂u × ∂v`, −1 when it faces the other way. */
  readonly sense: 1 | -1
  readonly periods: Periods
  readonly loops: readonly MappedLoop[]
  /** Where each `v` is integrated from: a pole when the face has one. */
  readonly vRef: number
  /** The pole at the far end of `v` the face reaches, which no loop bounds. */
  readonly top: number | null
  /**
   * A face round a surface closed both ways: the cut `v = cut` the region is
   * unrolled at, and the runs of `u` along it inside the face.
   */
  readonly cut: {
    readonly v: number
    readonly runs: readonly (readonly [number, number])[]
  } | null
}

/**
 * Where a face without a domain lies (a primitive's, solid/c01, h01, r05):
 * a whole turn round its axis, between its loops' heights along it, over a
 * sphere from pole to pole, round a doughnut's tube, or over an apple's or a
 * lemon's arc of it.
 */
export function primitiveDomain(brep: Brep, face: BrepFace): FaceDomain | null {
  const s = face.surface
  switch (s.kind) {
    case "cylinder":
    case "cone": {
      const vs = face.loops.map(
        (loop) =>
          surfaceParams(s, brep.vertices[brep.edges[loop[0].edge].start]).v
      )
      if (vs.length === 0) return null
      // A cone's rulings start opposite its X (solid/d04), a cylinder's at its seam.
      const u0 = s.kind === "cone" ? Math.PI : 0
      return { u: [u0, u0 + TURN], v: [Math.min(...vs), Math.max(...vs)] }
    }
    case "sphere":
      // Its meridians, and a torus' tube circles, start opposite its X (d06).
      return { u: [Math.PI, 3 * Math.PI], v: [-Math.PI / 2, Math.PI / 2] }
    case "torus": {
      const R = s.majorRadius
      const r = s.minorRadius
      if (R > r) return { u: [Math.PI, 3 * Math.PI], v: [-Math.PI, Math.PI] }
      const half = Math.acos(Math.max(-1, Math.min(1, -R / r)))
      return { u: [Math.PI, 3 * Math.PI], v: [-half, half] }
    }
    default:
      return null
  }
}

/** Samples of a stretch mapped: enough that no step between two turns half a period. */
function sampleCount(trace: EdgeTrace, from: number, to: number): number {
  if (trace.angular) {
    return Math.max(8, Math.ceil(Math.abs(to - from) / (TURN / 64)))
  }
  return 16
}

/** Whether the surface pinches to a point along `u` at `v`: a pole, an apex. */
function pinched(s: Curved, v: number, u: number): boolean {
  const { du, dv } = surfaceFrame(s, u, v)
  return length3(du) <= 1e-9 * Math.max(length3(dv), 1e-300)
}

/** Samples round a pole a leaving angle is first sought among. */
const LEAVING_SAMPLES = 64

/**
 * The `u` a curve leaving the pole at `v` along `d` has there: where the
 * surface's `out · ∂v`, the way off the pole, points along `d` (at a pinch
 * `∂u` vanishes, so a point just off it is the pole plus `∂v` times the
 * step). The best of samples round `near`, half a period each way, then the
 * root of the sine between them and `d` about the pole's normal, by
 * bisection: a cosine's peak pins it only to the root of the rounding, and
 * that times a meridian's column was 1e-6 of a cap. Null where nothing
 * points within a degree of it.
 */
function leavingAngle(
  s: Curved,
  v: number,
  d: Vec3,
  out: number,
  near: number,
  period: number | null
): number | null {
  const P = period ?? 2 * Math.PI
  const way = (u: number) => normalize3(scale3(surfaceFrame(s, u, v).dv, out))
  const normal = (() => {
    const a = way(near)
    const b = way(near + P / 4)
    return a && b ? normalize3(cross3(a, b)) : null
  })()
  if (!normal) return null
  const sine = (u: number) => {
    const w = way(u)
    return w ? dot3(cross3(w, d), normal) : 0
  }
  const cosine = (u: number) => {
    const w = way(u)
    return w ? dot3(w, d) : -2
  }
  const step = P / LEAVING_SAMPLES
  let best = near
  let bestFit = cosine(near)
  for (let k = -LEAVING_SAMPLES / 2; k <= LEAVING_SAMPLES / 2; k++) {
    const u = near + k * step
    const f = cosine(u)
    if (f > bestFit) {
      best = u
      bestFit = f
    }
  }
  let a = best - step
  let b = best + step
  const fa = sine(a)
  if (fa * sine(b) > 0) return null
  for (let i = 0; i < POLE_STEPS; i++) {
    const m = (a + b) / 2
    if (sine(m) * fa > 0) a = m
    else b = m
  }
  const u = (a + b) / 2
  return cosine(u) >= Math.cos(Math.PI / 180) ? u : null
}

/** The face's poles: the ends of its `v` where the surface pinches, round a closed `u`. */
function facePoles(s: Curved, domain: FaceDomain, periods: Periods): number[] {
  if (periods.u === null || periods.v !== null) return []
  const lo = Math.min(domain.v[0], domain.v[1])
  const hi = Math.max(domain.v[0], domain.v[1])
  return [lo, hi].filter((v) => pinched(s, v, domain.u[0]))
}

/** How near a pole, as a share of the coordinates' size, a vertex is on it: their rounding, 64 units in the last place. */
const POLE_ROUNDING = 64 * Number.EPSILON

/** The points where a face's region pinches: a pole of its surface, an apex, at an end of its `v`. */
export function regionPoles(region: FaceRegion): Vec3[] {
  const { surface: s, domain, periods } = region
  return facePoles(s, domain, periods).map((v) =>
    surfacePoint(s, domain.u[0], v)
  )
}

/** Golden sections that pin where an edge passes nearest a pole. */
const POLE_STEPS = 80

/** Where along `[from, to]` the edge passes through one of the points, its ends left out. */
function passages(
  trace: EdgeTrace,
  from: number,
  to: number,
  points: readonly Vec3[],
  tolerance: number
): number[] {
  if (points.length === 0) return []
  const n = sampleCount(trace, from, to)
  const ts = Array.from(
    { length: n + 1 },
    (_, i) => from + ((to - from) * i) / n
  )
  const out: number[] = []
  for (const q of points) {
    const d = ts.map((t) => length3(sub3(trace.point(t), q)))
    for (let i = 1; i < n; i++) {
      if (d[i] > d[i - 1] || d[i] > d[i + 1]) continue
      let a = ts[i - 1]
      let b = ts[i + 1]
      for (let step = 0; step < POLE_STEPS; step++) {
        const m1 = b - (b - a) / GOLDEN
        const m2 = a + (b - a) / GOLDEN
        if (
          length3(sub3(trace.point(m1), q)) < length3(sub3(trace.point(m2), q))
        )
          b = m2
        else a = m1
      }
      const t = (a + b) / 2
      if (length3(sub3(trace.point(t), q)) <= tolerance) out.push(t)
    }
  }
  return out.sort((x, y) => (to > from ? x - y : y - x))
}

const GOLDEN = (1 + Math.sqrt(5)) / 2

/** The share of its period an edge's `u` may run between two points it is followed through. */
const FOLLOW_SHARE = 1 / 8

/** Halvings at most in following an edge's angle, as `PIECE_HALVINGS`. */
const FOLLOW_HALVINGS = 40

/** How far off its edge's point, as a share of its distance from the origin, a sample's point on the face may lie. */
const FOLLOW_OFF = 1e-6

/** Halvings at most where the point found is not the edge's: a closer start that does not reach it is no branch error. */
const FOLLOW_OFF_HALVINGS = 8

/**
 * Whether the face's point at `uv` is the edge's `q`. WHY: a spline
 * profile's nearest point found from the last sample's is the nearest of
 * its branch: twenty control points over sixteen samples, an extruded
 * side's edge read its end at u 14.24 of 17, which a column from the base
 * measured as nought and one from halfway up as 4.6 % of the prism.
 */
function onFace(s: Curved, uv: UV, q: Vec3): boolean {
  const { p } = surfaceFrame(s, uv.u, uv.v)
  return length3(sub3(p, q)) <= FOLLOW_OFF * Math.max(1, length3(q))
}

/**
 * The parameters at `t`, the angle carried on from `uv0` at `t0` through
 * halvings where it runs more than {@link FOLLOW_SHARE} of `period` at once,
 * or where the point found is not the edge's ({@link onFace}), a `u` that
 * does not close read as it comes. Within half
 * a turn of the last sample's is no answer where an edge passes a pole
 * between two samples, turning nearly half a turn round it either way:
 * read the wrong way, a cap round a pole lost the whole sphere (a plane
 * 10⁻⁵ of the radius past its pole: solidEdits.test.ts).
 */
function followed(
  s: Curved,
  trace: EdgeTrace,
  t0: number,
  uv0: UV,
  t: number,
  period: number | null,
  depth: number
): UV {
  const q = trace.point(t)
  const uv = surfaceParams(s, q, uv0)
  if (depth >= FOLLOW_HALVINGS) return uv
  const jumps =
    period !== null && Math.abs(uv.u - uv0.u) > FOLLOW_SHARE * period
  // Off the edge's point, halved only where a search from afar finds it on
  // the face: a point the face does not pass through (a revolution's axis
  // beside a cylinder) is no branch taken wrong; nor from a start off the
  // face itself, which no nearer start mends (each later sample would pay
  // the whole tree of halvings: a second reading's finding).
  if (
    !jumps &&
    (depth >= FOLLOW_OFF_HALVINGS ||
      onFace(s, uv, q) ||
      !onFace(s, uv0, trace.point(t0)) ||
      !onFace(s, surfaceParams(s, q), q))
  ) {
    return uv
  }
  const m = (t0 + t) / 2
  const mid = followed(s, trace, t0, uv0, m, period, depth + 1)
  return followed(s, trace, m, mid, t, period, depth + 1)
}

/**
 * The edge's trace with its ends on its vertices. WHY: a marched meeting's
 * spline only comes within its fit of the corner it runs to (`FIT` in
 * `surfaceMeetings.ts`), and a run read from its own end left the loop open
 * in the face's parameters by that much, times the column integral there:
 * two sweeps' walls crossing, a wall 6e-6 off (ssi/i34).
 */
function endsOnVertices(brep: Brep, e: BrepEdge, trace: EdgeTrace): EdgeTrace {
  if (e.curve.kind !== "spline") return trace
  const a = brep.vertices[e.start]
  const b = brep.vertices[e.end]
  return {
    ...trace,
    point: (t) => (t === trace.t0 ? a : t === trace.t1 ? b : trace.point(t)),
  }
}

/**
 * A stretch of an edge sampled in the face's parameters, a pole's angle
 * taken from its neighbour; `row`, the surface's own row the edge is
 * ({@link boundaryRow}), read at the edge's parameter with no search. An end that is the edge's own vertex and lies
 * on one of the face's poles (`poles`, each its `v` and point, within
 * `near`, the rounding of the coordinates) is on it, at its `v`. WHY: read
 * from the sample before it, the search stops within its rounding of the
 * point, and 1e4 from the origin a loft's apex came 3.7e-10 off its pole in
 * `v`, no pinch there: the loop did not run along the pole, and joined the
 * next meridian half a turn on, a box through the loft's axis leaving its
 * half 12 % short (the 7d-13's second reading of 16/12). Only within the
 * rounding, and only at a vertex: a vertex or a cut 1e-7 to 1e-4 beside the
 * pole, taken as on it, ran the loop round the pole either way and came
 * out up to 1e16 off, or never ended (a second reading's finding).
 */
function mapStretch(
  s: Curved,
  edge: number,
  trace: EdgeTrace,
  from: number,
  to: number,
  poles: readonly { readonly v: number; readonly at: Vec3 }[],
  near: number,
  row: { readonly v: number; readonly turn: number | null } | null = null
): EdgeRun & {
  readonly ends: readonly [boolean, boolean]
  readonly snapped: boolean
} {
  const n = sampleCount(trace, from, to)
  if (row !== null) {
    return {
      kind: "edge",
      edge,
      trace,
      from,
      to,
      samples: Array.from({ length: n + 1 }, (_, i) => {
        const t = i === n ? to : from + ((to - from) * i) / n
        return { t, u: row.turn === null ? t : row.turn - t, v: row.v }
      }),
      iso: "v",
      ends: [false, false],
      snapped: false,
    }
  }
  let snapped = false
  const samples: { t: number; u: number; v: number }[] = []
  const pole: boolean[] = []
  const period = surfacePeriods(s).u
  let prev: UV | undefined
  let prevT = from
  for (let i = 0; i <= n; i++) {
    // The last exactly `to`: the trace's end is its vertex there.
    const t = i === n ? to : from + ((to - from) * i) / n
    const found = prev
      ? followed(s, trace, prevT, prev, t, period, 0)
      : surfaceParams(s, trace.point(t))
    const vertex = (i === 0 || i === n) && (t === trace.t0 || t === trace.t1)
    const onPole = vertex
      ? poles.find((x) => length3(sub3(trace.point(t), x.at)) <= near)
      : undefined
    const uv = onPole ? { u: found.u, v: onPole.v } : found
    if (onPole && !pinched(s, found.v, found.u)) snapped = true
    samples.push({ t, ...uv })
    pole.push(onPole !== undefined || pinched(s, uv.v, uv.u))
    if (!pole[i]) {
      prev = uv
      prevT = t
    } else if (prev) prev = { u: prev.u, v: uv.v }
  }
  const firstSound = pole.findIndex((x) => !x)
  for (let i = 0; i < firstSound; i++) samples[i].u = samples[firstSound].u
  for (let i = 1; i < samples.length; i++) {
    if (pole[i]) samples[i].u = samples[i - 1].u
  }
  // An end on a pole: the angle it leaves the pole at, the limit of its `u`
  // there, never its neighbour's. WHY: a meeting marched through a ball's
  // pole turns its `u` fast near it, and the pole's run of the loop, from
  // the neighbour's, left a sliver of the cap out (ssi/i36, 29 of 174).
  const sign = to >= from ? 1 : -1
  for (const [i, j, way] of [
    [0, 1, sign],
    [n, n - 1, -sign],
  ] as const) {
    if (!pole[i] || n === 0 || pole[j]) continue
    const d = normalize3(scale3(trace.derivative(samples[i].t), way))
    if (!d) continue
    const out = Math.sign(samples[j].v - samples[i].v)
    if (out === 0) continue
    const u = leavingAngle(s, samples[i].v, d, out, samples[j].u, period)
    if (u !== null) samples[i].u = u
  }
  const spread = (k: "u" | "v", size: number) =>
    samples.every((x) => Math.abs(x[k] - samples[0][k]) <= 1e-9 * size)
  const vSize =
    s.kind === "cylinder" || s.kind === "cone"
      ? Math.max(1, ...samples.map((x) => Math.abs(x.v)))
      : 1
  let iso: "u" | "v" | null = null
  if (spread("v", vSize)) iso = "v"
  else if (spread("u", 1)) iso = "u"
  return {
    kind: "edge",
    edge,
    trace,
    from,
    to,
    samples,
    iso,
    ends: [pole[0], pole[n]],
    snapped,
  }
}

function shifted(run: EdgeRun, du: number, dv: number): EdgeRun {
  if (du === 0 && dv === 0) return run
  return {
    ...run,
    samples: run.samples.map((x) => ({ t: x.t, u: x.u + du, v: x.v + dv })),
  }
}

/**
 * The loops mapped, each stretch carried on from the last's end: through a
 * pole along its line, round the way that keeps the face on the loop's left
 * (at the top of `v` towards −u, at the bottom towards +u, as the region
 * runs), else to the nearest of the angle's turns.
 */
function mapLoops(
  s: Curved,
  brep: Brep,
  face: BrepFace,
  domain: FaceDomain,
  sense: 1 | -1,
  periods: Periods
): MappedLoop[] {
  const poles = facePoles(s, domain, periods)
  const lo = Math.min(domain.v[0], domain.v[1])
  const hi = Math.max(domain.v[0], domain.v[1])
  const polePoints = poles.map((v) => surfacePoint(s, domain.u[0], v))
  const scale = brep.vertices.reduce(
    (m, p) => Math.max(m, Math.abs(p.x), Math.abs(p.y), Math.abs(p.z)),
    1
  )
  const near = POLE_ROUNDING * scale
  const ends = poles.map((v, i) => ({ v, at: polePoints[i] }))
  return face.loops.map((loop) => {
    const stretches: (EdgeRun & {
      ends: readonly [boolean, boolean]
      snapped: boolean
    })[] = []
    for (const c of loop) {
      const e = brep.edges[c.edge]
      if (e.curve.kind === "point") continue
      const trace = endsOnVertices(brep, e, edgeTrace(brep, e))
      const from = c.reversed ? trace.t1 : trace.t0
      const to = c.reversed ? trace.t0 : trace.t1
      const cuts = [
        from,
        ...passages(trace, from, to, polePoints, 1e-9 * scale),
        to,
      ]
      const row = s.kind === "nurbs" ? boundaryRow(e, s) : null
      for (let i = 1; i < cuts.length; i++) {
        stretches.push(
          mapStretch(s, c.edge, trace, cuts[i - 1], cuts[i], ends, near, row)
        )
      }
    }
    const runs: Run[] = []
    const P = periods.u
    let end: UV | null = null
    let endPinched = false
    const join = (next: UV): { du: number; pole: PoleRun | null } => {
      if (!end) return { du: 0, pole: null }
      if (endPinched && P !== null) {
        const top = Math.abs(end.v - hi) < Math.abs(end.v - lo)
        const raw = next.u - end.u
        const way = top ? -sense : sense
        const length = (((way * raw) % P) + P) % P
        const step = way * length
        return {
          du: end.u + step - next.u,
          pole:
            length > 1e-12
              ? { kind: "pole", v: end.v, from: end.u, to: end.u + step }
              : null,
        }
      }
      // WHY along the pinched row on an open surface too: two stretches
      // meeting on it meet at its one point, so the loop runs along the row
      // between their `u`s; left open, the loop's Green reference off that
      // row lost a sixteenth of a pyramid's side (a loft's face at a point,
      // POint, loft/l43, leaves it by one rail and comes back by another).
      if (
        endPinched &&
        P === null &&
        Math.abs(next.v - end.v) <= 1e-12 &&
        Math.abs(next.u - end.u) > 1e-12
      ) {
        return {
          du: 0,
          pole: { kind: "pole", v: end.v, from: end.u, to: next.u },
        }
      }
      const du = P === null ? 0 : nearest(next.u, end.u, P) - next.u
      return { du, pole: null }
    }
    let first: UV | null = null
    for (const stretch of stretches) {
      const start = stretch.samples[0]
      const { du, pole } = join(start)
      const dv =
        end && periods.v !== null
          ? nearest(start.v, end.v, periods.v) - start.v
          : 0
      if (pole) runs.push(pole)
      const run = shifted(stretch, du, dv)
      runs.push(run)
      first ??= run.samples[0]
      end = run.samples[run.samples.length - 1]
      endPinched = stretch.ends[1]
    }
    if (first && end && endPinched) {
      // Closing through a pole: the loop's start, a whole number of turns on.
      const { pole } = join(first)
      if (pole) runs.push(pole)
    }
    let du = 0
    let dvSum = 0
    for (const run of runs) {
      if (run.kind === "pole") {
        du += run.to - run.from
        continue
      }
      const a = run.samples[0]
      const b = run.samples[run.samples.length - 1]
      du += b.u - a.u
      dvSum += b.v - a.v
    }
    const turns = (total: number, period: number | null) =>
      period === null ? 0 : Math.round(total / period)
    return {
      runs,
      winding: { u: turns(du, periods.u), v: turns(dvSum, periods.v) },
      snapped: stretches.some((x) => x.snapped),
    }
  })
}

/** `−∮ (v − from) du` round the loops: the area they bound in the parameters, as they run. */
function loopsArea(
  loops: readonly MappedLoop[],
  from: number,
  reduce: (v: number) => number
): number {
  let sum = 0
  for (const loop of loops) {
    for (const run of loop.runs) {
      if (run.kind === "pole") {
        sum -= (reduce(run.v) - from) * (run.to - run.from)
        continue
      }
      for (let i = 1; i < run.samples.length; i++) {
        const a = run.samples[i - 1]
        const b = run.samples[i]
        sum -= (reduce((a.v + b.v) / 2) - from) * (b.u - a.u)
      }
    }
  }
  return sum
}

/** The area a region's loops alone bound in its parameters, the region's way round. */
export function regionLoopsArea(region: FaceRegion): number {
  const { cut, periods } = region
  const P = periods.v
  const reduce =
    cut && P !== null
      ? (v: number) => cut.v + ((((v - cut.v) % P) + P) % P)
      : (v: number) => v
  return region.sense * loopsArea(region.loops, region.vRef, reduce)
}

const regions = new WeakMap<BrepFace, { brep: Brep; region: FaceRegion }>()

/**
 * The curved face's region in its parameters, null on a plane. A domain run
 * backwards either way turns the face inwards (`sense` −1): its loops, run
 * counter-clockwise about its outside, then run clockwise in `(u, v)`.
 */
export function faceRegion(brep: Brep, face: BrepFace): FaceRegion | null {
  const found = regions.get(face)
  if (found && found.brep === brep) return found.region
  const s = face.surface
  if (s.kind === "plane") return null
  const domain = face.domain ?? primitiveDomain(brep, face)
  if (!domain) return null
  const sense: 1 | -1 =
    Math.sign(domain.u[1] - domain.u[0]) *
      Math.sign(domain.v[1] - domain.v[0]) <
    0
      ? -1
      : 1
  const periods = surfacePeriods(s)
  const closedBothWays = periods.v !== null && periods.u !== null
  const loops = mapLoops(
    s,
    brep,
    closedBothWays ? withoutSeams(face) : face,
    domain,
    sense,
    periods
  )
  const lo = Math.min(domain.v[0], domain.v[1])
  const hi = Math.max(domain.v[0], domain.v[1])
  let region: FaceRegion
  if (closedBothWays) {
    region = cutRegion(brep, face, s, domain, sense, periods, loops)
  } else {
    const poles = facePoles(s, domain, periods)
    const poleLo = poles.includes(lo)
    const poleHi = poles.includes(hi)
    const vRef = poleLo ? lo : poleHi ? hi : domain.v[0]
    let top: number | null = null
    // WHY at the top alone too: a full turn of a spline that ends on the
    // axis (REVOLVE's profile run to it) reaches a pole only at its top, its
    // one loop the rim below; with no top every point of it read outside its
    // own face, and each boolean of it was refused (a box through it, 168 of
    // 168 in seven placements; two such sharing a stretch from the axis).
    if (poleHi) {
      const winding = sense * loops.reduce((sum, l) => sum + l.winding.u, 0)
      const area = sense * loopsArea(loops, vRef, (v) => v)
      if (winding === 1 || (winding === 0 && area <= 0)) top = hi
    }
    region = { surface: s, domain, sense, periods, loops, vRef, top, cut: null }
  }
  regions.set(face, { brep, region })
  return region
}

/**
 * The face with each edge it runs both ways left out, its loops split where
 * one was: a revolution's seam turned whole (revolve/r04, sweeps/p308). On a
 * surface closed both ways its two runs lie a period apart and bound
 * nothing, but read where the periods wrap they could cancel the face or
 * count it whole; what is left (a ring the seam's end traces, run each way)
 * is what the face had without its seam.
 */
function withoutSeams(face: BrepFace): BrepFace {
  const loops: BrepLoop[] = []
  for (const loop of face.loops) {
    const twice = (edge: number) =>
      loop.some((c) => c.edge === edge && !c.reversed) &&
      loop.some((c) => c.edge === edge && c.reversed)
    if (!loop.some((c) => twice(c.edge))) {
      loops.push(loop)
      continue
    }
    // From just after a seam, so no run is split across the loop's start.
    const at = loop.findIndex((c) => twice(c.edge))
    let run: BrepLoop[number][] = []
    for (let k = 1; k <= loop.length; k++) {
      const c = loop[(at + k) % loop.length]
      if (twice(c.edge)) {
        if (run.length > 0) loops.push(run)
        run = []
      } else run.push(c)
    }
    if (run.length > 0) loops.push(run)
  }
  return { ...face, loops }
}

/**
 * A face round a surface closed both ways, unrolled at `v = cut`: the cut is
 * put where no vertex and no parallel of the face lies, and the runs of it
 * inside the face found where the loops cross it — entering it where one
 * crosses downwards (the face on an edge's left), leaving where one crosses
 * upwards; crossed nowhere, it lies inside when the loops alone bound no
 * area (a doughnut's face, which no loop bounds).
 */
function cutRegion(
  brep: Brep,
  face: BrepFace,
  s: Curved,
  domain: FaceDomain,
  sense: 1 | -1,
  periods: Periods,
  loops: readonly MappedLoop[]
): FaceRegion {
  const P = periods.v as number
  const Pu = periods.u as number
  // Every sample, not each run's first: a long edge (a marched meeting round
  // a ring cut by a box askew) spans much of `v`, and a cut through the
  // loops where they could have been missed measured a union 4e-4 short.
  const marks: number[] = []
  for (const loop of loops) {
    for (const run of loop.runs) {
      if (run.kind === "edge") for (const q of run.samples) marks.push(q.v)
    }
  }
  const base = Math.min(domain.v[0], domain.v[1])
  let cut = base
  if (marks.length > 0) {
    const sorted = marks
      .map((v) => (((v - base) % P) + P) % P)
      .sort((a, b) => a - b)
    let best = -1
    for (let i = 0; i < sorted.length; i++) {
      const next = i + 1 < sorted.length ? sorted[i + 1] : sorted[0] + P
      if (next - sorted[i] > best) {
        best = next - sorted[i]
        cut = base + (sorted[i] + next) / 2
      }
    }
  }
  const reduce = (v: number) => cut + ((((v - cut) % P) + P) % P)
  const crossings: { u: number; down: boolean }[] = []
  for (const loop of loops) {
    for (const c of loop.runs) {
      if (c.kind === "pole" || c.iso === "v") continue
      for (const x of cutCrossings(
        s,
        c,
        cut,
        P,
        measuredPoints(brep, face, s, c)
      )) {
        crossings.push({ u: x.u, down: sense * x.dv < 0 })
      }
    }
  }
  const runs: [number, number][] = []
  if (crossings.length === 0) {
    if (sense * loopsArea(loops, cut, reduce) <= 0) {
      runs.push([domain.u[0], domain.u[0] + Pu])
    }
  } else {
    const at = crossings
      .map((x) => ({ ...x, u: ((x.u % Pu) + Pu) % Pu }))
      .sort((a, b) => a.u - b.u)
    at.forEach((x, i) => {
      if (!x.down) return
      const next = at[(i + 1) % at.length]
      const end = next.u > x.u ? next.u : next.u + Pu
      runs.push([x.u, end])
    })
  }
  return {
    surface: s,
    domain,
    sense,
    periods,
    loops,
    vRef: cut,
    top: null,
    cut: { v: cut, runs },
  }
}

/** Bisections that pin where a coedge crosses a line of its face's parameters. */
const CROSSING_STEPS = 60

/**
 * Where a coedge crosses `v ≡ cut`: the edge's parameter, `u` there and
 * which way `v` runs. A marched edge's crossing is its meeting's, as
 * {@link meetingNodes} measures it from there (`pointAt`). WHY: found on its
 * spline, a quarter of the tolerance off the meeting, the cut's runs and the
 * edge's own measure parted by that much times a whole column round the
 * tube: a sweep's torus round a corner 2.6e-7 off its volume, and a box
 * taking that corner away 1e-6 off vol(A ∪ B) = vol(A) + vol(B) − vol(A ∩ B).
 */
function cutCrossings(
  s: Curved,
  c: EdgeRun,
  cut: number,
  P: number,
  pointAt: (t: number) => Vec3 = (t) => c.trace.point(t)
): { t: number; u: number; dv: number }[] {
  const out: { t: number; u: number; dv: number }[] = []
  const band = (v: number) => Math.floor((v - cut) / P)
  for (let i = 1; i < c.samples.length; i++) {
    const a = c.samples[i - 1]
    const b = c.samples[i]
    if (band(a.v) === band(b.v)) continue
    const level = cut + P * Math.max(band(a.v), band(b.v))
    let lo = a.t
    let hi = b.t
    let near: UV = a
    for (let step = 0; step < CROSSING_STEPS; step++) {
      const m = (lo + hi) / 2
      const uv = surfaceParams(s, pointAt(m), near)
      if ((uv.v - level) * (a.v - level) > 0) {
        lo = m
        near = uv
      } else hi = m
    }
    const t = (lo + hi) / 2
    out.push({
      t,
      u: surfaceParams(s, pointAt(t), near).u,
      dv: b.v - a.v,
    })
  }
  return out
}

/** A coedge's points as its face measures them: on the meeting with the face across a marched edge, else on its curve. */
function measuredPoints(
  brep: Brep,
  face: BrepFace,
  s: Curved,
  c: EdgeRun
): (t: number) => Vec3 {
  const edge = brep.edges[c.edge]
  const other =
    edge.curve.kind === "spline" ? meetingSurface(brep, face, c.edge) : null
  if (!other) return (t) => c.trace.point(t)
  // Each point's parameters start the next one's search, as along the edge.
  const hint: { a?: UV; b?: UV } = {}
  return (t) => meetingPoint(brep, edge, c.trace, s, other, t, hint)
}

/**
 * Where a loop's columns may start instead of the region's `vRef`: halfway
 * up its own span of `v`. WHY: each point of a loop integrates a column up
 * to it, and from the rail's start that is the whole rail for a loop near
 * its end (a spring of five turns cut in half: 24 s a half's MASSPROP);
 * from a ball's pole, for a lens a thousandth deep at its equator, columns
 * of 10³ whose sum round the loop is 10⁻⁶, which Gauss along the loop left
 * up to 4e-5 out, and up to 47 % with the loop starting at its sharp tip (a
 * rod of 0.02 grazing the ball, by where it lay round it). Green holds from
 * any height for a loop that does not turn round `u`, and one that does adds
 * the band below (`faceSamples`). Null where `vRef` stays. From a base or a
 * pole every run along it adds a column of nought, so what was wrong there
 * showed only from halfway (an extruded side's edge read on the wrong branch
 * of its profile, {@link onFace}; a marched edge turning round a cone's apex
 * within a span, {@link meetingNodes}). WHY not a cone's, still: a bar whose
 * side runs 1e-4 past the axis takes the apex away, and the loop left round
 * it, from halfway, came 1.06e-7 off (2e-12 from the apex; the gate's seed,
 * 7d-7): within 6e-4 of the apex its marched edge turns `u` half round, and
 * the rule along it missed 1e-6 of that turn, nought times the columns from
 * the apex. Each piece of that rule checked against `u`'s run and halved,
 * the seed came exact, but a bar whose side passes 1e-5 from the apex still
 * came 1.4e-7 off from halfway (2e-11 from the apex; the 7d-8's second
 * reading): there `u` turns within 1e-5, and {@link PIECE_UNEVENNESS} stops
 * halving a piece with its peak inside, Gauss on it 1e-4 of its run short
 * (7.6e-7 of `u` over a group). At 1e-6 of a turn that bar came exact from
 * halfway (3.9e-11), but of 300 such bars 22 more were refused than from
 * the apex, none made better, in three times the time (7d-9): kept. A face
 * that reaches a pole at its top too: a ball's round a cone tangent at its
 * apex, its columns from its other pole as long as the ball, came up to
 * 3.5e-8 off where the face inside the loop came exact (a second reading's
 * finding, the 7d-9); from the loop's own height, exact (6e-11).
 */
function loopReference(region: FaceRegion, loop: MappedLoop): number | null {
  if (region.surface.kind === "cone") return null
  if (region.cut) return cutLoopReference(region, region.cut.v, loop)
  if (region.periods.v !== null) return null
  if (loop.winding.u !== 0 && region.periods.u === null) return null
  let lo = Infinity
  let hi = -Infinity
  for (const run of loop.runs) {
    if (run.kind === "pole") return null
    for (const x of run.samples) {
      lo = Math.min(lo, x.v)
      hi = Math.max(hi, x.v)
    }
  }
  return Number.isFinite(lo) ? (lo + hi) / 2 : null
}

/**
 * {@link loopReference} on a face round a surface closed both ways: halfway
 * up the loop's own span of `v` as the cut unrolls it, for a loop that turns
 * round neither parameter. Moved from the cut, its sum changes by
 * `−∮ C(u) du`, `C` a column from the cut to that height, nought round a
 * loop that does not turn round `u` even where it crosses the cut, whose
 * runs keep their whole columns from it. WHY: the cut lies in the widest gap between
 * the loops, so for a small loop it is across the tube, and from there each
 * column runs half round it: a doughnut of 10 and 3 a box takes a cap 1e-5
 * thick from by its outside came −1.6e-6 where the cap is 2e-9, and 4.9 %
 * off at 1e-4 on one of 5 and 3 (the 7d-12).
 */
function cutLoopReference(
  region: FaceRegion,
  cut: number,
  loop: MappedLoop
): number | null {
  if (loop.winding.u !== 0 || loop.winding.v !== 0) return null
  const P = region.periods.v as number
  const reduce = (v: number) => cut + ((((v - cut) % P) + P) % P)
  let lo = Infinity
  let hi = -Infinity
  for (const run of loop.runs) {
    if (run.kind === "pole") return null
    for (const x of run.samples) {
      const v = reduce(x.v)
      lo = Math.min(lo, v)
      hi = Math.max(hi, v)
    }
  }
  return Number.isFinite(lo) ? (lo + hi) / 2 : null
}

/** A spline's or a rail's rule on `[a, b]`, either inside its domain or, round a closed one, folded into it. */
function foldedRule(
  param: Param,
  a: number,
  b: number,
  exact: boolean,
  period: number | null
): Rule {
  if (
    typeof param === "string" ||
    param.kind === "ellipse" ||
    period === null
  ) {
    return ruleOf(param, a, b, exact)
  }
  const start =
    param.kind === "rail"
      ? param.motion.range[0]
      : param.kind === "knots"
        ? param.breaks[0]
        : bsplineDomain(param.curve).start
  if (b < a) {
    return foldedRule(param, b, a, exact, period).map(({ t, w }) => ({
      t,
      w: -w,
    }))
  }
  const out: { t: number; w: number }[] = []
  let x = a
  while (x < b - 1e-15 * period) {
    const k = Math.floor((x - start) / period + 1e-12)
    const top = Math.min(b, start + (k + 1) * period)
    const shift = k * period
    for (const node of ruleOf(param, x - shift, top - shift, exact)) {
      out.push(node)
    }
    x = top
  }
  return out
}

/** Gauss pieces along a coedge's own parameter: what no rule of the surface is exact for. */
function edgePieces(c: EdgeRun): number {
  const span = Math.abs(c.to - c.from)
  if (c.trace.angular) return Math.max(2, Math.ceil(span / (Math.PI / 8)))
  return 8
}

/**
 * How unevenly, as a share of its period, a Gauss piece of an edge may run
 * along a closed `u`: its two halves' runs may differ by no more. An edge
 * that passes near a pole turns nearly half a turn there over a stretch as
 * short as its distance from the pole, where `−H du`, H the column from the
 * far pole, is sharp and large: pieces even along the edge missed it by up
 * to a fifth of a sphere's volume (a sphere sliced, or cut by a box's face,
 * just off its north pole: solidEdits.test.ts). Halved where they run
 * unevenly, the pieces grade down to the passage, where Gauss is exact
 * again, and stay whole where `u` runs evenly, as round a parallel.
 */
const PIECE_UNEVENNESS = 1 / 4096

/** Halvings at most: down to 2⁻⁴⁰ of a piece, past where `passages` sees the pole itself. */
const PIECE_HALVINGS = 40

/**
 * Gauss's rule on `parts` pieces of `[a, b]` along the coedge, each halved
 * while it runs unevenly along `u` ({@link PIECE_UNEVENNESS}).
 */
function edgeRule(
  s: Curved,
  c: EdgeRun,
  a: number,
  b: number,
  parts: number,
  period: number | null
): Rule {
  if (period === null) return gaussRule(a, b, parts)
  // At a pole `u` is no angle (where a stretch through one starts or ends):
  // NaN, which halves nothing.
  const u = (t: number) => {
    const uv = surfaceParams(s, c.trace.point(t))
    return pinched(s, uv.v, uv.u) ? NaN : uv.u
  }
  return unevenRule(a, b, parts, u, period)
}

/**
 * Gauss's rule on `parts` pieces of `[a, b]`, each halved while `u(x)`, a
 * closed angle of `period`, runs unevenly over it ({@link PIECE_UNEVENNESS}).
 */
function unevenRule(
  a: number,
  b: number,
  parts: number,
  u: (x: number) => number,
  period: number
): Rule {
  const run = (u0: number, u1: number) => nearest(u1, u0, period) - u0
  const rule: { t: number; w: number }[] = []
  const piece = (
    t0: number,
    u0: number,
    t1: number,
    u1: number,
    depth: number
  ) => {
    const m = (t0 + t1) / 2
    const um = u(m)
    if (
      depth < PIECE_HALVINGS &&
      Math.abs(run(u0, um) - run(um, u1)) > PIECE_UNEVENNESS * period
    ) {
      piece(t0, u0, m, um, depth + 1)
      piece(m, um, t1, u1, depth + 1)
      return
    }
    rule.push(...gaussRule(t0, t1))
  }
  const step = (b - a) / parts
  for (let k = 0; k < parts; k++) {
    const t0 = a + step * k
    const t1 = k === parts - 1 ? b : t0 + step
    piece(t0, u(t0), t1, u(t1), 0)
  }
  return rule
}

function splineSpans(curve: BSplineCurve, a: number, b: number): number[] {
  const lo = Math.min(a, b)
  const hi = Math.max(a, b)
  const cuts = [
    lo,
    ...bsplineBreakpoints(curve).filter((k) => k > lo && k < hi),
    hi,
  ]
  return a <= b ? cuts : cuts.reverse()
}

/** The unwrapped parameters a coedge's samples give at `t`, between the two nearest. */
function sampledAt(c: EdgeRun, t: number): UV {
  const n = c.samples.length - 1
  if (n === 0) return c.samples[0]
  const f = ((t - c.from) / (c.to - c.from)) * n
  const i = Math.max(0, Math.min(n - 1, Math.floor(f)))
  const a = c.samples[i]
  const b = c.samples[i + 1]
  const k = f - i
  return { u: a.u + (b.u - a.u) * k, v: a.v + (b.v - a.v) * k }
}

/**
 * The face's samples by Green's theorem in its parameters,
 * `∬ g du dv = −∮ H du` with `H(u, v) = ∫ g(u, t) dt` from `vRef` to `v`:
 * round each loop, a parallel (`v` still) along `u` by the surface's own
 * rule, which a face swept between them (a domain's rectangle) integrates as
 * exactly as their product did; a ruling (`u` still) adds nothing; any other
 * edge by Gauss on its own parameter. The pole at the top of a face that
 * reaches it, or the runs of the cut inside a face round a doughnut, close
 * the region. Each sample's `n` is the outward normal times the area there,
 * so a face's flux is `Σ w (p − a)·n` and its area `Σ w |n|` (`exact`
 * false, for a root no rule is exact for).
 */
export function faceSamples(
  brep: Brep,
  face: BrepFace,
  exact: boolean
): FaceSample[] {
  return withMotionMemo(() => faceSamplesNow(brep, face, exact))
}

function faceSamplesNow(
  brep: Brep,
  face: BrepFace,
  exact: boolean
): FaceSample[] {
  const region = faceRegion(brep, measuredFace(brep, face))
  if (!region) return []
  const { surface: s, sense, periods, vRef, cut } = region
  const [pu, pv] = parameters(s)
  // Round a pole a marched edge's `u` may turn half a turn within a span,
  // as an analytic edge's does ({@link edgeRule}).
  const poleTurn =
    periods.u !== null && facePoles(s, region.domain, periods).length > 0
      ? periods.u
      : null
  const out: FaceSample[] = []
  const reduce = cut
    ? (v: number) => {
        const P = periods.v as number
        return cut.v + ((((v - cut.v) % P) + P) % P)
      }
    : (v: number) => v
  const column = (u: number, from: number, to: number, weight: number) => {
    for (const { t, w } of foldedRule(pv, from, to, exact, periods.v)) {
      const { p, du, dv } = surfaceFrame(s, u, t)
      out.push({ p, n: scale3(cross3(du, dv), sense), w: weight * w })
    }
  }
  // A loop's node: −H du there, the region's way round when `sense` is −1,
  // H integrated up from the loop's own reference.
  let ref = vRef
  const node = (u: number, v: number, weight: number) =>
    column(u, ref, reduce(v), -sense * weight)
  for (const loop of region.loops) {
    ref = loopReference(region, loop) ?? vRef
    if (ref !== vRef && loop.winding.u !== 0) {
      // Up from `ref`, not `vRef`, the loop leaves out −k ∮ H(u, ref) du
      // round its k turns: the band between them, whole.
      const P = periods.u as number
      for (const { t, w } of foldedRule(
        pu,
        region.domain.u[0],
        region.domain.u[0] + P,
        exact,
        periods.u
      )) {
        column(t, vRef, ref, -sense * loop.winding.u * w)
      }
    }
    for (const c of loop.runs) {
      if (c.kind === "pole") {
        for (const { t, w } of foldedRule(pu, c.from, c.to, exact, periods.u)) {
          node(t, c.v, w)
        }
        continue
      }
      if (c.iso === "u") continue
      if (c.iso === "v") {
        const first = c.samples[0]
        const last = c.samples[c.samples.length - 1]
        for (const { t, w } of foldedRule(
          pu,
          first.u,
          last.u,
          exact,
          periods.u
        )) {
          node(t, first.v, w)
        }
        continue
      }
      const stops = [c.from]
      if (cut) {
        const ts = cutCrossings(
          s,
          c,
          cut.v,
          periods.v as number,
          measuredPoints(brep, face, s, c)
        ).map((x) => x.t)
        // WHY sorted the run's way: its samples already run so, and turned
        // back again the stops of a coedge run against its edge crossed:
        // a piece then spanned a crossing, its columns a whole turn apart
        // either side of it, and the rest of a doughnut a plane takes a cap
        // from came up to 1.3e-4 of the cap off (the 7d-10's gate's seed).
        ts.sort((x, y) => (c.to > c.from ? x - y : y - x))
        stops.push(...ts)
      }
      stops.push(c.to)
      const edge = brep.edges[c.edge]
      const curve = edge.curve
      const other =
        curve.kind === "spline" ? meetingSurface(brep, face, c.edge) : null
      const at = (t: number, q: Vec3, d: Vec3, w: number, known?: UV) => {
        // `known`: the parameters the meeting's point was found at, taken
        // round to the run's (a general sweep's or a NURBS's search costs).
        const near = sampledAt(c, t)
        const uv = known
          ? {
              u: nearest(known.u, near.u, periods.u),
              v: nearest(known.v, near.v, periods.v),
            }
          : surfaceParams(s, q, near)
        const { du, dv } = frameThrough(s, uv, q)
        const uu = dot3(du, du)
        const uvv = dot3(du, dv)
        const vv = dot3(dv, dv)
        const det = uu * vv - uvv * uvv
        if (!(Math.abs(det) > 0)) return
        const rate = (dot3(du, d) * vv - dot3(dv, d) * uvv) / det
        node(uv.u, uv.v, w * rate)
        // WHY: a node off the surface (the meeting's spline, which both
        // faces take by a touch, up to its fit off either) bounds the face
        // where it lies, while its column ends at the surface's point of its
        // parameters: each face missed the wall between them, along the run,
        // and the two faces' feet are two curves. A bar a hair over a
        // torus's top whose cap ends short of the touch, 1e4 from the
        // origin: each face's Green 1.4e-9 and 1.9e-9 off its own Stokes,
        // what they share 1.7e-9 off, closed (at x0.01, 9e-8 of k³). The
        // wall, a sample of its own.
        const foot = surfaceFrame(s, uv.u, uv.v).p
        const up = sub3(q, foot)
        if (up.x !== 0 || up.y !== 0 || up.z !== 0) {
          out.push({ p: scale3(add3(q, foot), 0.5), n: cross3(up, d), w })
        }
      }
      for (let i = 1; i < stops.length; i++) {
        const a = stops[i - 1]
        const b = stops[i]
        if (curve.kind === "spline") {
          const spans = splineSpans(curve.curve, a, b)
          if (other) {
            for (const n of meetingNodes(
              brep,
              edge,
              c.trace,
              s,
              other,
              spans,
              (t) => surfaceParams(s, c.trace.point(t), sampledAt(c, t)),
              pieceOf(s, periods),
              sampledAt(c, spans[0]),
              (x, y) => edgeRule(s, c, x, y, 2, periods.u),
              poleTurn
            )) {
              at(n.t, n.p, n.d, n.w, n.known)
            }
            continue
          }
          for (const { t, w } of spans
            .slice(1)
            .flatMap((y, k) => edgeRule(s, c, spans[k], y, 2, periods.u))) {
            at(t, c.trace.point(t), c.trace.derivative(t), w)
          }
          continue
        }
        const share = Math.abs(b - a) / Math.abs(c.to - c.from)
        for (const { t, w } of edgeRule(
          s,
          c,
          a,
          b,
          Math.max(1, Math.ceil(edgePieces(c) * share)),
          periods.u
        )) {
          at(t, c.trace.point(t), c.trace.derivative(t), w)
        }
      }
    }
  }
  const P = periods.u ?? 0
  // Up from the pole to itself, at the top alone, a column adds nothing.
  if (region.top !== null && region.top !== vRef) {
    for (const { t, w } of foldedRule(
      pu,
      region.domain.u[0],
      region.domain.u[0] + P,
      exact,
      periods.u
    )) {
      column(t, vRef, region.top, w)
    }
  }
  if (cut) {
    const Pv = periods.v as number
    for (const [a, b] of cut.runs) {
      for (const { t, w } of foldedRule(pu, a, b, exact, periods.u)) {
        column(t, cut.v, cut.v + Pv, w)
      }
    }
  }
  return out
}

/**
 * Below this share of its coordinates' size a node's height off its face's
 * surface is rounding, a few of their last bits. WHY not 1e-12: 1e4 from the
 * origin it left most of a neck's nodes as they were, a bar and a ball open
 * by 2.3e-10 where 2e-11 (a second reading's finding).
 */
const OFF_SURFACE = 1e-15

/** The step, in the surface's parameters, the normal's derivatives are taken across. */
const NORMAL_STEP = 1e-5

/**
 * The surface's frame at `uv` as the surface parallel to it through `q`
 * has it, `q` its height `h` off along the normal `n`: `du + h ∂n/∂u` and
 * `dv + h ∂n/∂v`, the normal's derivatives by central differences. WHY: a
 * node off the surface (on the spline through a touch's neck, up to its fit
 * off the meeting) is placed at its foot, `uv`, and its column's width is
 * the spline's run there, which in the surface's own frame is (1 − hκ) of
 * the foot's: over a stretch on the spline the columns came short of where
 * the next nodes lay, and a torus with a bar a hair from tangent at its top
 * united exact but open by 1.9e-9 (exact about its touch only; the 7d-13's).
 */
function frameThrough(s: Curved, uv: UV, q: Vec3): { du: Vec3; dv: Vec3 } {
  const frame = surfaceFrame(s, uv.u, uv.v)
  const n = normalize3(cross3(frame.du, frame.dv))
  if (!n) return frame
  const h = dot3(sub3(q, frame.p), n)
  const size = Math.max(1, Math.abs(q.x), Math.abs(q.y), Math.abs(q.z))
  if (!(Math.abs(h) > OFF_SURFACE * size)) return frame
  const normal = (u: number, v: number) => {
    const f = surfaceFrame(s, u, v)
    return normalize3(cross3(f.du, f.dv))
  }
  const e = NORMAL_STEP
  const u0 = normal(uv.u - e, uv.v)
  const u1 = normal(uv.u + e, uv.v)
  const v0 = normal(uv.u, uv.v - e)
  const v1 = normal(uv.u, uv.v + e)
  if (!u0 || !u1 || !v0 || !v1) return frame
  // Across a cone's apex or a sphere's pole the normal turns over: there
  // the difference is no derivative (a second reading's finding).
  if (!(dot3(u0, u1) > 0 && dot3(v0, v1) > 0)) return frame
  return {
    du: add3(frame.du, scale3(sub3(u1, u0), h / (2 * e))),
    dv: add3(frame.dv, scale3(sub3(v1, v0), h / (2 * e))),
  }
}

/**
 * How near a sphere's pole, as the sine of the angle from its axis, a face's
 * edges may come before it is measured about another. 0.6 since the 7d-8,
 * for a ball tangent at a cone's apex whose face came 1.4e-6 off about its
 * own axis with its loop passing the pole at a sine of 0.34, exact about an
 * axis clear by 0.6: the cause was the loop's cusp at the apex, which such
 * a face is now measured about an axis of its own for ({@link cuspAxis}),
 * not the pole (a rod's loop passing at that sine is exact about either,
 * 2e-12). Left at 0.6: nothing else was measured between.
 */
const POLE_CLEARANCE = 0.6

/** Samples along each edge a sphere's face is checked for its poles' clearance at. */
const CLEARANCE_SAMPLES = 32

/**
 * The face as it is measured: a sphere's turned onto another axis when an
 * edge of it comes near a pole of its own (a rod's meeting with a ball
 * through both poles, ssi/i36), the one of a few that leaves its edges
 * farthest from its poles. WHY: the area and the flux are the sphere's
 * whatever its axis, but its parameters fold at a pole, where along the
 * edge `u` turns half round and its rate there divides the rounding of the
 * point by its distance from the pole squared (a cap 9e-4 over, the 7d-2);
 * about an axis clear of every edge, nothing folds where the loops run.
 */
export function measuredFace(brep: Brep, face: BrepFace): BrepFace {
  const memo = measured.get(face)
  if (memo && memo.brep === brep) return memo.face
  const found = measuredNow(brep, face)
  measured.set(face, { brep, face: found })
  return found
}

const measured = new WeakMap<BrepFace, { brep: Brep; face: BrepFace }>()

function measuredNow(brep: Brep, face: BrepFace): BrepFace {
  const s = face.surface
  if (s.kind !== "sphere" || face.loops.length === 0) return face
  const points: Vec3[] = []
  for (const loop of face.loops) {
    for (const c of loop) {
      const e = brep.edges[c.edge]
      if (e.curve.kind === "point") {
        points.push(brep.vertices[e.start])
        continue
      }
      const trace = edgeTrace(brep, e)
      for (let i = 0; i <= CLEARANCE_SAMPLES; i++) {
        points.push(
          trace.point(
            trace.t0 + ((trace.t1 - trace.t0) * i) / CLEARANCE_SAMPLES
          )
        )
      }
    }
  }
  const dirs = points.flatMap((p) => normalize3(sub3(p, s.center)) ?? [])
  const clearance = (axis: Vec3) =>
    Math.min(...dirs.map((d) => length3(cross3(d, axis))))
  const y = cross3(s.axis, s.xAxis)
  // Any X square to it: the frame's handedness, and so the face's side, is kept.
  const frame = (axis: Vec3, clear: number) => {
    const other = Math.abs(dot3(axis, s.xAxis)) < 0.9 ? s.xAxis : y
    const xAxis = normalize3(sub3(other, scale3(axis, dot3(other, axis))))
    return xAxis ? { axis, xAxis, clear } : null
  }
  const cusp = cuspAxis(brep, face)
  let best =
    cusp && clearance(cusp) >= CUSP_CLEARANCE
      ? frame(cusp, clearance(cusp))
      : null
  if (!best) {
    best = { axis: s.axis, xAxis: s.xAxis, clear: clearance(s.axis) }
    if (best.clear >= POLE_CLEARANCE) return face
    for (const [a, b, c] of CANDIDATE_AXES) {
      const axis = normalize3({
        x: s.xAxis.x * a + y.x * b + s.axis.x * c,
        y: s.xAxis.y * a + y.y * b + s.axis.y * c,
        z: s.xAxis.z * a + y.z * b + s.axis.z * c,
      })
      if (!axis) continue
      const clear = clearance(axis)
      if (clear > best.clear) best = frame(axis, clear) ?? best
    }
  }
  if (best.axis === s.axis) return face
  // The whole sphere's domain about the new axis, each way as the face's
  // ran: a domain stopping short of a pole (a turned segment's) is the old
  // axis's latitudes, and read about the new one it lost a whole ball.
  const d = face.domain
  const flip = (r: readonly [number, number] | undefined) =>
    r !== undefined && r[1] < r[0]
  const u: [number, number] = flip(d?.u)
    ? [3 * Math.PI, Math.PI]
    : [Math.PI, 3 * Math.PI]
  const v: [number, number] = flip(d?.v)
    ? [Math.PI / 2, -Math.PI / 2]
    : [-Math.PI / 2, Math.PI / 2]
  return {
    ...face,
    surface: { ...s, axis: best.axis, xAxis: best.xAxis },
    domain: { u, v },
  }
}

/** How near its poles, as a sine, a face's edges may come about the axis its cusp sets. */
const CUSP_CLEARANCE = 0.25

/** How nearly back on itself, as the cosine of the turn, a loop runs at a vertex that is a cusp. */
const CUSP_TURN = -0.99

/**
 * The axis about which a sphere's face whose loop turns back on itself at a
 * cone's apex ({@link atApex}) runs along a parallel there, `n × d` with `d`
 * the way the loop leaves it, ahead of a clearer axis; null for a face with
 * no such cusp. WHY: a ball tangent at a
 * cone's apex to one of its rulings meets it in a loop that leaves the apex
 * along that ruling either way, its two branches apart only as the 3/2
 * power of the distance, nearer than the spline's fit within 1e-4 of it,
 * where the meeting's points fall on one branch or the other. About an axis
 * whose meridian runs along the cusp the branches part in `u`, and the
 * points' mix left the rule's ∮ du 7e-7 short of its turn: the face 2e-7
 * off its flux, the columns' height times that (1.4e-6 with the loop
 * passing its own pole at a sine of 0.34, what {@link POLE_CLEARANCE} was
 * raised for). Along a parallel they part in `v`, `u` runs alike on both,
 * and the face came exact (2e-10).
 */
function cuspAxis(brep: Brep, face: BrepFace): Vec3 | null {
  const s = face.surface
  if (s.kind !== "sphere") return null
  for (const loop of face.loops) {
    const runs = loop.flatMap((c) => {
      const e = brep.edges[c.edge]
      if (e.curve.kind === "point") return []
      const trace = edgeTrace(brep, e)
      const [t0, t1] = c.reversed ? [trace.t1, trace.t0] : [trace.t0, trace.t1]
      const sign = c.reversed ? -1 : 1
      return [
        {
          at: trace.point(t0),
          leave: normalize3(scale3(trace.derivative(t0), sign)),
          arrive: normalize3(scale3(trace.derivative(t1), sign)),
        },
      ]
    })
    for (let i = 0; i < runs.length; i++) {
      const before = runs[(i + runs.length - 1) % runs.length]
      const { at, leave } = runs[i]
      if (!leave || !before.arrive) continue
      if (dot3(leave, before.arrive) > CUSP_TURN || !atApex(brep, at)) continue
      const n = normalize3(sub3(at, s.center))
      const axis = n && normalize3(cross3(n, leave))
      if (axis) return axis
    }
  }
  return null
}

/**
 * Whether a cone's apex of the solid lies at `p`. WHY only there: a ball's
 * face whose two loops touch where two rods tangent to each other cut it
 * turns back on itself too, and measured about its cusp's axis it came
 * 4.3e-8 off where about the clearest one it was exact (a second reading's
 * finding).
 */
function atApex(brep: Brep, p: Vec3): boolean {
  return brep.faces.some(
    (f) =>
      f.surface.kind === "cone" &&
      length3(sub3(f.surface.apex, p)) <= 10 * MODEL_TOLERANCE
  )
}

/** How far from a cusp, as a share of its edge's chord box, the edge is measured on its spline. */
const CUSP_REACH = 1e-4

/**
 * The vertex a closed edge turns back on itself at, and how far round it
 * the edge is measured on its spline, if it does. WHY: there the meeting's
 * two branches run nearer than the spline's fit, and Newton's point in the
 * plane square to a chord fell on one or the other: about the axis its
 * cusp sets ({@link cuspAxis}) a ball's face still came up to 1.6e-8 off
 * where its columns were long (the union with a cone tangent at its apex),
 * by `u`'s second-order part. On the spline, which keeps to one, both faces
 * bound the same curve there, within its fit times that stretch: at most
 * 8.6e-9, most within 1e-11.
 */
function cuspOf(
  brep: Brep,
  edge: BrepEdge
): { at: Vec3; reach: number } | null {
  if (edge.start !== edge.end || edge.curve.kind !== "spline") return null
  const trace = edgeTrace(brep, edge)
  const a = normalize3(trace.derivative(trace.t0))
  const b = normalize3(trace.derivative(trace.t1))
  if (!a || !b || dot3(a, b) >= CUSP_TURN) return null
  if (!atApex(brep, brep.vertices[edge.start])) return null
  const ps = edge.curve.curve.controlPoints
  const extent = (k: "x" | "y" | "z") =>
    Math.max(...ps.map((p) => p[k])) - Math.min(...ps.map((p) => p[k]))
  return {
    at: brep.vertices[edge.start],
    reach: CUSP_REACH * Math.hypot(extent("x"), extent("y"), extent("z")),
  }
}

/**
 * How far, as the distance times the sine the normals part by there, the
 * spans measured on the spline reach for each unit the surfaces lie apart
 * at an end where they touch: past a neck √(gap / κ) across, its square
 * 10⁸ times over, up to {@link TOUCH_NECK}. WHY by the gap: where they keep
 * touching along a stretch (a sweep's torus and the cylinder filling its
 * corner, s64) there is no neck and the meeting's points are good to the
 * end, where the spline is not: taken on it 0.045 along, a box at the
 * corner came 6.1e-5 off (an isolated touch, its gap nought too, is
 * {@link TOUCH_RISE}'s). And
 * no threshold of the gap tells a neck from an exact touch's rounding: a
 * ball and a bar 1e-14 apart, the spline left out, came 6.2e-9 off.
 */
const TOUCH_GAP_REACH = 1e8

/** How near to parallel, as the sine of their angle, two surfaces' normals are at an edge's end where they touch. */
const TOUCH_END = 1e-4

/**
 * How far from such an end the spans are measured on the spline: while the
 * distance times the sine the normals part by stays within this many
 * tolerances. The surfaces' gap there at most the tolerance, their neck is
 * √(gap / κ) across, the sine growing as κ times the distance: some thirty
 * necks. WHY not ten: three necks left a rod's side 3.4e-9 off its flux
 * where the meeting's points ran on past the neck (a sweep's find).
 */
const TOUCH_NECK = 1000

/** The sine two surfaces' normals part by at `p` (`near`, its parameters on `s`); Infinity where either has none. */
function normalsSine(
  s: Curved,
  other: BrepSurface,
  p: Vec3,
  near?: UV
): number {
  const na = normalize3(surfaceLevel(s, p, near).gradient)
  const nb = normalize3(surfaceLevel(other, p).gradient)
  return na && nb ? length3(cross3(na, nb)) : Infinity
}

/** How far apart, as that sine, the breaks either side of an interior touch must part before it is sought between them. */
const TOUCH_SEEK = 1e-3

/**
 * How near parallel, as that sine, the normals must come at a break, the
 * least of its neighbours', for a touch to be sought round it: the sweeps'
 * tubes and tori touching between breaks read 2.3e-3 to 6.6e-2 there. WHY no
 * more asked of the dip (a neighbour twice as far apart, the first version):
 * a touch inside an end's span or a long one, the sine 0.024 and 0.039 at
 * that span's breaks, was missed, 2.3e-7 off at 1e5 from the origin (its
 * second reading's finding).
 */
const TOUCH_DIP = 0.15

/**
 * Golden-section steps after which a search whose sine has not fallen to
 * half the break's is given up. WHY: an edge where the surfaces meet at
 * one angle all along (a cap's rim) dips by rounding at random breaks; a
 * touch narrows to 0.618²⁵ of the bracket by then, and one lying nearer
 * its break is that break.
 */
const TOUCH_PROBE = 25

/**
 * How far either side of an interior touch, as that sine, both faces take
 * the spline, bent onto the meeting where it ends ({@link touchReach}).
 * WHY the spline: there the meeting's tangent is no good, while the spline
 * lies within its fit of the meeting, and the two faces, nearly tangent,
 * bound the same curve whichever point of the spline they take. WHY not by
 * the gap, as at an end: the touch is exact, its gap nought, and the
 * meeting's points near it were each face's own (3.9e-8 off, 1e-10 open).
 * WHY not wider: at 1e-2 the spline's fit showed (8e-11), and 1e-4 measured
 * as 1e-3.
 */
const TOUCH_SPLINE = 1e-3

/**
 * How much less than {@link TOUCH_SPLINE} the normals may part by halfway
 * to where they reach it, from an edge's end where they touch, for the end
 * to be taken as an isolated touch: they grow from it as the distance does,
 * half there (5e-4 at every one of 928 ends in the suites: a second
 * reading's count; a touch of the third order would read just 1/8). A
 * stretch where the surfaces keep touching would stay near nought; none
 * reaches here today (s64's corner, a ball tangent along a bar's or a
 * cone's round, a torus inside a cylinder: not marched, or refused).
 */
const TOUCH_RISE = 8

/** Golden-section steps that pin an interior touch along the spline. */
const TOUCH_STEPS = 80

/**
 * Where, strictly between the run's ends, the surfaces of an edge's faces
 * touch, their normals parallel ({@link TOUCH_END}): the run is parted
 * there, and each part measured on the spline from it while the sine stays
 * within {@link TOUCH_SPLINE}. WHY: near the touch the meeting's tangent,
 * the normals' cross product, is ill-conditioned: a Gauss point 6e-5 from
 * where a sweep's straight tube and its torus touch, their edge running
 * through it (their union's, the cut between them gone), took a tangent
 * 1e-5 off and the face 5e-7 off its flux (a ring on a turn's inside, s122's
 * family: the union refused, or the torus' halves united 6e-7 off). The
 * boolean cuts a meeting it marches at such a node; an edge each solid
 * brought is not. A stretch where they keep touching, the sine within
 * {@link TOUCH_SEEK} to an end of the run, is no node and left alone.
 */
function interiorTouches(
  trace: EdgeTrace,
  spans: readonly number[],
  s: Curved,
  other: BrepSurface,
  uvAt: (t: number) => UV
): number[] {
  const n = spans.length
  if (n < 2) return []
  const sine = (t: number) => normalsSine(s, other, trace.point(t), uvAt(t))
  const values = spans.map(sine)
  const out: number[] = []
  const first = trace.point(spans[0])
  const last = trace.point(spans[n - 1])
  for (let k = 0; k < n; k++) {
    if (k > 0 && !(values[k] < values[k - 1])) continue
    if (k < n - 1 && !(values[k] <= values[k + 1])) continue
    if (values[k] > TOUCH_DIP) continue
    let lo = k
    let hi = k
    while (lo > 0 && values[lo] <= TOUCH_SEEK) lo--
    while (hi < n - 1 && values[hi] <= TOUCH_SEEK) hi++
    if (lo === hi) {
      lo = Math.max(0, k - 1)
      hi = Math.min(n - 1, k + 1)
    }
    if (values[lo] <= TOUCH_SEEK || values[hi] <= TOUCH_SEEK) continue
    let a = spans[lo]
    let b = spans[hi]
    const g = (Math.sqrt(5) - 1) / 2
    let x1 = b - g * (b - a)
    let x2 = a + g * (b - a)
    let f1 = sine(x1)
    let f2 = sine(x2)
    for (let step = 0; step < TOUCH_STEPS; step++) {
      // A dip that does not fall: two surfaces meeting at one angle all
      // along, its breaks apart by rounding alone, sought no further.
      if (step === TOUCH_PROBE && Math.min(f1, f2) > values[k] / 2) break
      if (f1 <= f2) {
        b = x2
        x2 = x1
        f2 = f1
        x1 = b - g * (b - a)
        f1 = sine(x1)
      } else {
        a = x1
        x1 = x2
        f1 = f2
        x2 = a + g * (b - a)
        f2 = sine(x2)
      }
    }
    // The break itself, where the touch lies nearer it than the search went.
    const best = Math.min(f1, f2)
    const t = values[k] <= best ? spans[k] : f1 <= f2 ? x1 : x2
    if (Math.min(best, values[k]) > TOUCH_END) continue
    const p = trace.point(t)
    if (
      length3(sub3(p, first)) <= MODEL_TOLERANCE ||
      length3(sub3(p, last)) <= MODEL_TOLERANCE ||
      out.some((x) => length3(sub3(trace.point(x), p)) <= MODEL_TOLERANCE)
    ) {
      continue
    }
    out.push(t)
  }
  const rising = spans[n - 1] > spans[0]
  return out.sort((x, y) => (rising ? x - y : y - x))
}

/**
 * The spline's breaks split where the meeting is measured: on the spline
 * from an end where the surfaces touch through the neck their meeting may
 * make there, as wide as their gap there asks ({@link TOUCH_GAP_REACH},
 * {@link TOUCH_NECK}), cut by bisection where it ends, and on the meeting
 * between (`inner`). WHY: surfaces taken to touch within the
 * tolerance may cross by less, and their meeting there is no node but a
 * neck: a rod 1.5e-9 past tangent inside another's side meets it in two
 * branches 4e-5 apart by the node, where Newton's points landed on the neck,
 * `u` along the edge ran unevenly and the rule left 4.5e-5 of its turn out:
 * the rod's side 3.8e-5 of its area short, the union 4.4e-5 off measured
 * about a far vertex (exact about the node, by chance; a second reading's
 * finding). There the surfaces lie within the tolerance of each other, so
 * the spline is on both. WHY no further: the spline lies only within its fit
 * of the meeting, and taken over whole spans, or until the normals parted
 * by 0.05, a rod nearly tangent inside a bar of 2.6 came 4.5e-8 off. And
 * from an isolated touch ({@link TOUCH_RISE}) at least as far as an
 * interior one's ({@link TOUCH_SPLINE}). WHY: where the surfaces touch
 * exactly their gap is nought, no neck, and each face took its own point
 * of the meeting by Newton there, ill-conditioned by the touch: a bar
 * across a torus touching its top twice (i28) came open by a pinhole at
 * each, its union 3.7e-8 off measured about one.
 */
function touchReach(
  trace: EdgeTrace,
  spans: readonly number[],
  s: Curved,
  other: BrepSurface,
  nodes: ReadonlySet<number> = new Set()
): { before: number[]; inner: number[]; after: number[] } {
  const apart = (p: Vec3) => {
    const na = normalize3(surfaceLevel(s, p).gradient)
    const nb = normalize3(surfaceLevel(other, p).gradient)
    return na && nb ? length3(cross3(na, nb)) : Infinity
  }
  // How far apart the surfaces lie at the end, along their common normal.
  const gapOf = (end: Vec3): number => {
    const la = surfaceLevel(s, end)
    const lb = surfaceLevel(other, end)
    const ga = length3(la.gradient)
    const gb = length3(lb.gradient)
    if (!(ga > 0 && gb > 0)) return 0
    const way = dot3(la.gradient, lb.gradient) < 0 ? -1 : 1
    return Math.abs(la.value / ga - (way * lb.value) / gb)
  }
  const within = (t: number, end: Vec3, reach: number) => {
    const p = trace.point(t)
    return length3(sub3(p, end)) * apart(p) <= reach
  }
  // The breaks from `breaks[0]` while `near` holds, and the one where it ends.
  const walk = (
    breaks: readonly number[],
    near: (t: number) => boolean
  ): number[] => {
    let k = 1
    while (k < breaks.length && near(breaks[k])) k++
    if (k === breaks.length) return [...breaks]
    let a = breaks[k - 1]
    let b = breaks[k]
    for (let step = 0; step < 50; step++) {
      const m = (a + b) / 2
      if (near(m)) a = m
      else b = m
    }
    return [...breaks.slice(0, k), a]
  }
  const onSpline = (t: number) => apart(trace.point(t)) <= TOUCH_SPLINE
  // From `breaks[0]`, a touch, the breaks within its neck and the one where it ends.
  const through = (breaks: readonly number[]): number[] => {
    if (nodes.has(breaks[0])) return walk(breaks, onSpline)
    const end = trace.point(breaks[0])
    if (apart(end) > TOUCH_END) return []
    const reach = Math.min(
      TOUCH_NECK * MODEL_TOLERANCE,
      TOUCH_GAP_REACH * gapOf(end)
    )
    const byGap = (t: number) => reach > 0 && within(t, end, reach)
    // An isolated touch: halfway to where the normals part by
    // TOUCH_SPLINE they part by about half that, as they grow from it.
    const spline = walk(breaks, onSpline)
    const last = spline[spline.length - 1]
    const mid = trace.point((breaks[0] + last) / 2)
    if (apart(mid) >= TOUCH_SPLINE / TOUCH_RISE) {
      return reach > 0 ? walk(breaks, (t) => onSpline(t) || byGap(t)) : spline
    }
    if (!(reach > 0)) return []
    return walk(breaks, byGap)
  }
  const before = through(spans)
  // WHY by the last break, not the count: a neck ending inside the last
  // span is as many breaks as the spline has, and the rest of that span was
  // left out of the face's measure (an edge of one span, s64's tube swept
  // along a path turned in space: a union 4.8e-6 open, refused).
  if (before[before.length - 1] === spans[spans.length - 1]) {
    return { before, inner: [], after: [] }
  }
  const after = through([...spans].reverse()).reverse()
  const from = before.length > 0 ? before[before.length - 1] : spans[0]
  const to = after.length > 0 ? after[0] : spans[spans.length - 1]
  const rising = spans[spans.length - 1] > spans[0]
  // Necks from both ends that meet: the spline all along.
  if (rising ? !(to > from) : !(to < from)) {
    return { before: [...spans], inner: [], after: [] }
  }
  const inner = [
    from,
    ...spans.filter((t) => (rising ? t > from && t < to : t < from && t > to)),
    to,
  ]
  return { before, inner, after }
}

/** Axes tried, in the sphere's own frame (x, y, axis): its three and the diagonals between them. */
const CANDIDATE_AXES: readonly (readonly [number, number, number])[] = [
  [1, 0, 0],
  [0, 1, 0],
  [1, 1, 0],
  [1, -1, 0],
  [1, 0, 1],
  [1, 0, -1],
  [0, 1, 1],
  [0, 1, -1],
  [1, 1, 1],
  [1, 1, -1],
  [1, -1, 1],
  [1, -1, -1],
]

/**
 * A point of a meeting's own curve, `d` its derivative along the rule's
 * coordinate there, `w` the rule's weight, `known` the parameters on the
 * first surface it was found at.
 */
export interface MeetingNode {
  readonly t: number
  readonly p: Vec3
  readonly d: Vec3
  readonly w: number
  readonly known?: UV
}

/**
 * A rule along two surfaces' meeting over the spline's `spans` (its breaks
 * from the run's start to its end), on the curve itself, not its spline:
 * the spline only comes within its fit of it (`surfaceMeetings.ts`). By a
 * coordinate along a chord, a few spans at a time — the curve is smooth
 * across them, and a marched one has hundreds; `aside` for a group the chord
 * does not follow. Both faces of the edge measure the same curve, the
 * meeting, so the solid they bound closes to the rules' accuracy (a plane's
 * cap measured on the spline and the curved face on the meeting left it open
 * by the fit times the cap's reach: a volume off by 6e-7 that changed with
 * the point it was taken about). On a face with a pole (`poleTurn`, its
 * `u`'s period) each piece is halved where `u` runs unevenly over it, as
 * {@link edgeRule} does: a bar a thousandth beside a cone's apex turned the
 * cone's `u` half a turn within a span, and with columns from halfway up
 * the cone less the bar came 5.8e-7 short.
 */
function meetingNodes(
  brep: Brep,
  edge: BrepEdge,
  trace: EdgeTrace,
  s: Curved,
  other: BrepSurface,
  spans: readonly number[],
  uvAt: (t: number) => UV,
  piece: (at: UV) => string,
  start: UV | undefined,
  aside: (a: number, b: number) => Rule,
  poleTurn: number | null = null
): MeetingNode[] {
  const touches = interiorTouches(trace, spans, s, other, uvAt)
  if (touches.length === 0) {
    return meetingNodesOn(
      brep,
      edge,
      trace,
      s,
      other,
      spans,
      uvAt,
      piece,
      start,
      aside,
      poleTurn
    )
  }
  const rising = spans[spans.length - 1] > spans[0]
  const cuts = [spans[0], ...touches, spans[spans.length - 1]]
  const nodes = new Set(touches)
  const out: MeetingNode[] = []
  for (let k = 1; k < cuts.length; k++) {
    const [a, b] = [cuts[k - 1], cuts[k]]
    const part = [
      a,
      ...spans.filter((x) => (rising ? x > a && x < b : x < a && x > b)),
      b,
    ]
    out.push(
      ...meetingNodesOn(
        brep,
        edge,
        trace,
        s,
        other,
        part,
        uvAt,
        piece,
        k === 1 ? start : uvAt(a),
        aside,
        poleTurn,
        nodes
      )
    )
  }
  return out
}

/** {@link meetingNodes} over spans whose meeting has no node between their ends. */
function meetingNodesOn(
  brep: Brep,
  edge: BrepEdge,
  trace: EdgeTrace,
  s: Curved,
  other: BrepSurface,
  spans: readonly number[],
  uvAt: (t: number) => UV,
  piece: (at: UV) => string,
  start: UV | undefined,
  aside: (a: number, b: number) => Rule,
  poleTurn: number | null = null,
  nodes: ReadonlySet<number> = new Set()
): MeetingNode[] {
  const out: MeetingNode[] = []
  // Each point's parameters start the next one's search.
  const hint: { a?: UV; b?: UV } = { a: start }
  const cusp = cuspOf(brep, edge)
  const { before, inner, after } = touchReach(trace, spans, s, other, nodes)
  // Where the spline gives way to the meeting off its breaks, it is bent
  // onto the meeting's point there across the spans on either side: the
  // loop comes closed, both faces taking the same curve.
  const joins = new Map<number, Vec3>()
  const bends: { at: number; from: number; to: number; by: Vec3 }[] = []
  for (const [t, k] of [
    [inner[0], 0],
    [inner[inner.length - 1], inner.length - 1],
  ] as const) {
    if (t === undefined || spans.includes(t)) continue
    const m = joinPoint(brep, edge, trace, s, other, t, hint)
    joins.set(t, m)
    const by = sub3(m, trace.point(t))
    const near = k === 0 ? before[before.length - 2] : after[1]
    const far = inner.length > 1 ? inner[k === 0 ? 1 : inner.length - 2] : t
    bends.push({ at: t, from: near, to: far, by })
  }
  const curve = (t: number): { p: Vec3; d: Vec3 } => {
    let p = trace.point(t)
    let d = trace.derivative(t)
    for (const { at, from, to, by } of bends) {
      for (const end of [from, to]) {
        const lo = Math.min(at, end)
        const hi = Math.max(at, end)
        if (!(t >= lo && t <= hi && hi > lo)) continue
        const k = (t - end) / (at - end)
        p = add3(p, scale3(by, k))
        d = add3(d, scale3(by, 1 / (at - end)))
        break
      }
    }
    return { p, d }
  }
  // WHY: the trace's ends lie on the edge's vertices (`endsOnVertices`),
  // its spline only within its fit of them, and its derivative is the
  // spline's: a stretch measured along the spline from an end (by a touch)
  // ran from the spline's own end, and the loop came open by the fit times
  // the face's column: a bar a hair over a torus's top whose cap ends just
  // short of the touch, its lune a hundredth of the tolerance high, the
  // torus less the bar 5.6e-8 off and open by 7.3e-6 (the spline 1.2e-7 off
  // its vertex). Bent onto the vertex across that stretch, as onto the
  // meeting where it gives way to it.
  const endOff = (t: number): Vec3 | null => {
    if ((t !== trace.t0 && t !== trace.t1) || edge.curve.kind !== "spline")
      return null
    const off = sub3(trace.point(t), bsplinePoint(edge.curve.curve, t))
    return off.x === 0 && off.y === 0 && off.z === 0 ? null : off
  }
  // `onto`: the meeting's points the stretch's neighbours end at, which it
  // is bent onto too.
  const alongSpline = (
    a: number,
    b: number,
    onto?: readonly [Vec3, Vec3]
  ): MeetingNode[] => {
    const ends = [
      [endOff(a), a, b],
      [endOff(b), b, a],
    ] as const
    const at = (t: number) => {
      let { p, d } = curve(t)
      for (const [off, from, to] of ends) {
        if (!off) continue
        p = add3(p, scale3(off, (to - t) / (to - from)))
        d = add3(d, scale3(off, -1 / (to - from)))
      }
      return { p, d }
    }
    // Against the curve already bent onto an end's vertex (`endOff`), which
    // is that end's `onto`: against `at`, the bend undid it (a second
    // reading's finding, forced: the bar tangent inside a torus's top of
    // cd296cb5 1.2e-7 off, open by 1.2e-6).
    const by =
      onto &&
      ([a, b] as const).map((t, j) => {
        const off = ends[j][0]
        return sub3(onto[j], off ? sub3(at(t).p, off) : at(t).p)
      })
    return aside(a, b).map(({ t, w }) => {
      let { p, d } = at(t)
      if (by) {
        const k = (t - a) / (b - a)
        p = add3(p, add3(scale3(by[0], 1 - k), scale3(by[1], k)))
        d = add3(d, scale3(sub3(by[1], by[0]), 1 / (b - a)))
      }
      return { t, p, d, w }
    })
  }
  for (const breaks of [before, after]) {
    for (let k = 1; k < breaks.length; k++) {
      out.push(...alongSpline(breaks[k - 1], breaks[k]))
    }
  }
  for (const [g0, g1] of inner.length > 1
    ? spanGroups(trace, inner, uvAt, piece)
    : []) {
    const r0 =
      joins.get(inner[g0]) ??
      meetingPoint(brep, edge, trace, s, other, inner[g0], hint)
    const r1 =
      joins.get(inner[g1]) ??
      meetingPoint(brep, edge, trace, s, other, inner[g1], hint)
    const chord = sub3(r1, r0)
    const size = length3(chord)
    const along = size > 0 ? scale3(chord, 1 / size) : chord
    // A span that turns too far (a cap's arch, square to its chord at its
    // ends), or whose chord does not run along it, along its own parameter,
    // as any spline's. WHY the chord: a sliver of a span left where the
    // curve was cut at a corner (4e-12 long) has for its chord the corner's
    // own error, square to the curve, and the points found across it lay on
    // the curve's other branch: the loop came open in the face's parameters
    // (a loft's waist beside a box's side, 1e-4 of a face's flux).
    // So a closed edge of one span, its chord nought (an extruded Bézier's).
    // WHY bent onto `r0` and `r1`: the groups either side end there, on the
    // meeting, and the spline only within its fit of it: the loop came open
    // by that fit, both faces alike, a whole column's worth each (a bar
    // tangent outside a torus 1e4 from the origin, the bar first, its lens's
    // far end turning 0.35 over a group: the union open by 1.6e-6, the
    // spline 6e-7 off the meeting there).
    if (
      !(size > 0) ||
      turnOf(trace, inner[g0], inner[g1]) > GROUP_TURN ||
      !runsAlong(trace, inner[g0], along) ||
      !runsAlong(trace, inner[g1], along)
    ) {
      out.push(...alongSpline(inner[g0], inner[g1], [r0, r1]))
      continue
    }
    // The spline's spans along the chord, to start each point from.
    const ts = inner.slice(g0, g1 + 1)
    const sigmas = ts.map((t, j) =>
      j === 0
        ? dot3(along, r0)
        : j === ts.length - 1
          ? dot3(along, r1)
          : dot3(along, trace.point(t))
    )
    const tAt = (sigma: number) => {
      let j = 1
      while (
        j < ts.length - 1 &&
        (sigma - sigmas[j]) * (sigmas[ts.length - 1] - sigmas[0]) > 0
      )
        j++
      const k = (sigma - sigmas[j - 1]) / (sigmas[j] - sigmas[j - 1])
      return ts[j - 1] + (Number.isFinite(k) ? k : 0) * (ts[j] - ts[j - 1])
    }
    const s0 = sigmas[0]
    const s1 = sigmas[ts.length - 1]
    const parts = g1 - g0 > 1 ? 1 : 2
    const ruleOn = (a: number, b: number): Rule =>
      poleTurn === null
        ? gaussRule(a, b, parts)
        : unevenRule(
            a,
            b,
            parts,
            (sigma) => {
              const uv = uvAt(tAt(sigma))
              return pinched(s, uv.v, uv.u) ? NaN : uv.u
            },
            poleTurn
          )
    // A run from where the spline gives way to the meeting by a touch.
    const touches: number[] = []
    if (before.length > 1 && g0 === 0) {
      touches.push(dot3(along, trace.point(spans[0])))
    }
    if (after.length > 1 && g1 === inner.length - 1) {
      touches.push(dot3(along, trace.point(spans[spans.length - 1])))
    }
    // A run whose edge ends short of a touch: the touch beyond its end,
    // where the normals' sine, small there and falling towards it, would
    // reach nought ({@link TOUCH_BEYOND}).
    for (const [end, own] of [
      [s0, g0 === 0 && before.length <= 1],
      [s1, g1 === inner.length - 1 && after.length <= 1],
    ] as const) {
      if (!own || !(s1 !== s0)) continue
      const step = TOUCH_BEYOND_STEP * (end === s0 ? s1 - s0 : s0 - s1)
      const at = normalsSine(s, other, trace.point(tAt(end)))
      const inside = normalsSine(s, other, trace.point(tAt(end + step)))
      if (!(at < TOUCH_BEYOND && inside > at)) continue
      touches.push(end - (at / (inside - at)) * step)
    }
    const cuts = towardTouches(s0, s1, touches)
    const nodeAt = (sigma: number, w: number): MeetingNode => {
      const t = tAt(sigma)
      // Within reach of a cusp both faces take the spline, which keeps to a
      // branch ({@link cuspOf}).
      if (cusp && length3(sub3(trace.point(t), cusp.at)) <= cusp.reach) {
        const d = trace.derivative(t)
        return { t, p: trace.point(t), d: scale3(d, 1 / dot3(along, d)), w }
      }
      const relaxed = relaxedOnBoth(
        s,
        other,
        trace.point(t),
        along,
        sigma,
        hint
      )
      if (relaxed) Object.assign(hint, relaxed.near)
      if (relaxed && Math.abs(dot3(along, relaxed.tangent)) > 0) {
        return {
          t,
          p: relaxed.point,
          d: scale3(relaxed.tangent, 1 / dot3(along, relaxed.tangent)),
          w,
          known: relaxed.near.a,
        }
      }
      const d = trace.derivative(t)
      return { t, p: trace.point(t), d: scale3(d, 1 / dot3(along, d)), w }
    }
    // WHY only between surfaces of closed forms: a loft's or a sweep's
    // points of the meeting are found by a search of its own, whose error
    // is no rounding, and put back a loft's waist with a box came 1.2e-8 off
    // where it had been within 1.2e-10 (4e-8 turned).
    const closedForm = analytic(s) && analytic(other)
    const floor =
      MEETING_ROUNDING *
      Math.max(...[r0, r1].flatMap((r) => [r.x, r.y, r.z].map(Math.abs)))
    // Each piece, then the meeting's point where it ends, Newton starting
    // each from the last.
    let from: RuleEnd = { t: inner[g0], p: r0 }
    for (let k = 1; k < cuts.length; k++) {
      const nodes = ruleOn(cuts[k - 1], cuts[k]).map(({ t, w }) => nodeAt(t, w))
      const to: RuleEnd =
        k === cuts.length - 1 ? { t: inner[g1], p: r1 } : nodeAt(cuts[k], 0)
      // WHY uncapped at an apex: a meeting passing a cone's apex closer
      // than the tolerance is cut there, its vertex the apex, while the rule
      // follows the meeting round it: the rule's last piece missed its chord
      // by the meeting's distance from the apex (a ball 1e-8 clear of it,
      // the cone's and the ball's faces each open by 5e-8 and the union
      // 8.3e-9 off, closed or not by where their misses fell).
      const apex = atApex(brep, from.p) || atApex(brep, to.p)
      out.push(
        ...(closedForm
          ? runClosed(nodes, from, to, apex ? Infinity : floor)
          : nodes)
      )
      from = to
    }
  }
  return out
}

/** A point of the meeting a piece of its rule runs from or to. */
interface RuleEnd {
  readonly t: number
  readonly p: Vec3
  readonly known?: UV
}

/**
 * A piece's nodes with what their `Σ w d` misses of its chord, from `from`
 * to `to`, put back at its two ends, half at each: any piece's, up to
 * {@link MEETING_NOISE} of its chord. WHY: where the normals' sine is small
 * (by a touch, along surfaces nearly tangent), Newton leaves each point of
 * the meeting off it across by its levels' rounding over the sine (1e-12 at
 * a sine of 1e-3), and each node's tangent is the field's there, not the run
 * of the points beside it: the rule misses its chord by that noise, which no
 * finer rule removes (four times the points: 1.2e-10), and a face multiplies
 * its miss along `u` by a whole column (on a torus Green less Stokes is
 * −½ρ(v_ref)² du) or a plane by its lever: a box's face tangent to a torus's
 * inner equator (13.79, 8.80), what they share 5.9e-10 off and open by
 * 5.8e-10, its torus's face Green 1.3e-10 off its own Stokes, wherever the
 * spline gave way to the meeting (1e-4 to 3e-3 of the sine). Put back at the
 * ends, the noise counts only by how much the face's measure changes across
 * the piece: 1.6e-11.
 */
function runClosed(
  nodes: MeetingNode[],
  from: RuleEnd,
  to: RuleEnd,
  floor: number
): MeetingNode[] {
  const chord = sub3(to.p, from.p)
  let { x, y, z } = chord
  for (const { d, w } of nodes) {
    x -= w * d.x
    y -= w * d.y
    z -= w * d.z
  }
  if (Math.hypot(x, y, z) > MEETING_NOISE * length3(chord) + floor) {
    return nodes
  }
  const d = { x, y, z }
  return [
    ...nodes,
    { t: from.t, p: from.p, d, w: 0.5, known: from.known },
    { t: to.t, p: to.p, d, w: 0.5, known: to.known },
  ]
}

/** Whether the surface's level is a closed form ({@link runClosed}). */
function analytic(s: BrepSurface): boolean {
  switch (s.kind) {
    case "plane":
    case "cylinder":
    case "cone":
    case "sphere":
    case "torus":
      return true
    default:
      return false
  }
}

const meetings = new WeakMap<Brep, Map<number, BrepFace[]>>()

/** The faces whose loops run along an edge. */
function facesOf(brep: Brep, edge: number): readonly BrepFace[] {
  let map = meetings.get(brep)
  if (!map) {
    map = new Map()
    for (const f of brep.faces) {
      for (const loop of f.loops) {
        for (const c of loop) {
          const list = map.get(c.edge)
          if (list) list.push(f)
          else map.set(c.edge, [f])
        }
      }
    }
    meetings.set(brep, map)
  }
  return map.get(edge) ?? []
}

/** The surface of the face across an edge from `face`. */
function meetingSurface(
  brep: Brep,
  face: BrepFace,
  edge: number
): BrepSurface | null {
  const other = facesOf(brep, edge).find((f) => f !== face)?.surface ?? null
  // Two faces of one surface left apart across an edge (an extruded
  // spline's side cut by a box's slanted face where another solid lay on
  // part of it) have no meeting there to find points on: the edge's own
  // curve is the measure.
  if (other && sameSurface(other, face.surface, MODEL_TOLERANCE)) return null
  if (other && nurbsRow(brep, edge, other)) return null
  return other
}

/** A NURBS's boundary row an edge is: its `v`, and `u` at the edge's `t`, `t` itself or `turn − t`. */
interface BoundaryRow {
  readonly v: number
  readonly turn: number | null
}

/** The NURBS's boundary row each edge was found to be, or null, by edge. */
const boundaryRows = new WeakMap<
  BrepEdge,
  Map<BrepSurface, BoundaryRow | null>
>()

/** Places along an edge read against a NURBS's row. */
const ROW_SAMPLES = 16

/**
 * The NURBS's first or last row along `v` that the edge is, or null: its
 * curve's point at each parameter the row's at the same one, to the
 * rounding of their evaluation, or at the one as far from the other end of
 * `u`, as a reflected solid's runs (`brepMapped` turns the surface's `u`
 * and leaves the edge its own). Where a fillet or a chamfer meets the face
 * it was cut back from (`rollingBall.ts`, whose contact curves are its
 * net's outer rows, or a piece of them along an open run).
 * WHY at the same parameter, not the surface searched for the edge's
 * points: the row is the edge's own curve, and its `v` read back from its
 * points strays by the search's error over the face's width, 3.7e-9 1e4
 * from the origin and 6e-7 beside a tight turn. Past 1e-9 the edge was no
 * row of its face, which then measured it as the meeting of two surfaces
 * tangent all along it, nodes 370 off and a volume of 1e106: a bar's
 * oblique cut filleted 0.5, 1e4 out, where the same fillet measured right
 * at the origin and 1e5 out; and a filleted solid mirrored, at the origin
 * too, 7.7e51 (the 7d-13's point 2 and its second readings).
 */
function boundaryRow(
  e: BrepEdge,
  s: Extract<BrepSurface, { kind: "nurbs" }>
): BoundaryRow | null {
  if (e.curve.kind !== "spline") return null
  let rows = boundaryRows.get(e)
  if (!rows) {
    rows = new Map()
    boundaryRows.set(e, rows)
  }
  let found = rows.get(s)
  if (found === undefined) {
    const curve = e.curve.curve
    const { start, end } = bsplineDomain(curve)
    const { u, v } = nurbsSurfaceDomain(s.surface)
    const [u0, u1] = [Math.min(u[0], u[1]), Math.max(u[0], u[1])]
    const runs = (at: number, turn: number | null) => {
      for (let i = 0; i <= ROW_SAMPLES; i++) {
        const t = start + ((end - start) * i) / ROW_SAMPLES
        const p = bsplinePoint(curve, t)
        const on = nurbsSurfacePoint(
          s.surface,
          turn === null ? t : turn - t,
          at
        )
        if (length3(sub3(on, p)) > 1e-12 * Math.max(1, length3(p))) {
          return false
        }
      }
      return true
    }
    found = null
    if (start >= u0 && end <= u1) {
      for (const turn of [null, u0 + u1]) {
        const at = v.find((x) => runs(x, turn))
        if (at !== undefined) {
          found = { v: at, turn }
          break
        }
      }
    }
    rows.set(s, found)
  }
  return found
}

/**
 * Whether the edge is a row of the NURBS across it ({@link boundaryRow}).
 * WHY: the face across measures that row exactly, so this face's curve is
 * the edge's own; found again on the meeting of the two surfaces it was
 * tens of seconds a MASSPROP (a chamfer, at an angle to the face), and none
 * at all where the fillet touches the face tangent, which Newton cannot
 * find a point of.
 */
function nurbsRow(brep: Brep, edge: number, across: BrepSurface): boolean {
  return (
    across.kind === "nurbs" && boundaryRow(brep.edges[edge], across) !== null
  )
}

/** Each brep's plane edges measured on their meetings, from start to end, by edge. */
const planeMeetings = new WeakMap<Brep, Map<number, MeetingNode[] | null>>()

/**
 * A plane face's coedge measured on the marched meeting with the curved
 * face across it, as that face measures it ({@link meetingNodes}), from
 * the coedge's start to its end; null for an edge that is no such meeting:
 * a line or arc, or a spline that is the meeting itself (an extrusion's
 * profile carried onto the plane, a revolution's profile in a plane through
 * its axis, `planeMeets`).
 */
export function planeMeetingNodes(
  brep: Brep,
  face: BrepFace,
  coedge: { readonly edge: number; readonly reversed: boolean }
): MeetingNode[] | null {
  let memo = planeMeetings.get(brep)
  if (!memo) {
    memo = new Map()
    planeMeetings.set(brep, memo)
  }
  let nodes = memo.get(coedge.edge)
  if (nodes === undefined) {
    nodes = withMotionMemo(() => planeMeetingNow(brep, face, coedge.edge))
    memo.set(coedge.edge, nodes)
  }
  // Run the other way, the same points with the weights of the other way.
  return nodes && coedge.reversed
    ? nodes.map((n) => ({ ...n, w: -n.w }))
    : nodes
}

function planeMeetingNow(
  brep: Brep,
  face: BrepFace,
  edge: number
): MeetingNode[] | null {
  const e = brep.edges[edge]
  if (e.curve.kind !== "spline" || face.surface.kind !== "plane") return null
  const across = facesOf(brep, edge).find((f) => f !== face)
  if (!across?.domain) return null
  const s = across.surface
  if (s.kind === "plane" || !marchedWithPlane(s, face.surface)) return null
  if (nurbsRow(brep, edge, s)) return null
  const trace = endsOnVertices(brep, e, edgeTrace(brep, e))
  let last: UV | undefined
  return meetingNodes(
    brep,
    e,
    trace,
    s,
    face.surface,
    splineSpans(e.curve.curve, trace.t0, trace.t1),
    (t) => (last = surfaceParams(s, trace.point(t), last)),
    pieceOf(s, surfacePeriods(s)),
    undefined,
    (a, b) => gaussRule(a, b, 2)
  )
}

/** Whether a plane's meeting with the surface is marched, its spline a fit: no closed form gives it (`planeMeets`). */
function marchedWithPlane(
  s: Curved,
  plane: Extract<BrepSurface, { kind: "plane" }>
): boolean {
  switch (s.kind) {
    case "torus":
    case "sweep":
    case "nurbs":
    case "pathLoft":
      return true
    case "revolution": {
      const through =
        Math.abs(dot3(plane.normal, s.axis)) <= 1e-12 &&
        Math.abs(dot3(sub3(s.origin, plane.origin), plane.normal)) <=
          MODEL_TOLERANCE
      return !through
    }
    default:
      return false
  }
}

/**
 * Which smooth piece of the surface's parameters a point lies in: a general
 * sweep's profile and rail knots, a NURBS's; the analytic ones are one
 * piece. WHY: a rule across a knot integrates a kink (a closed spline swept
 * along a spline, cut by a box, 9e-5 off).
 */
function pieceOf(s: Curved, periods: Periods): (at: UV) => string {
  let us: readonly number[] | null = null
  let vs: readonly number[] | null = null
  if (s.kind === "nurbs") {
    const b = nurbsSurfaceBreaks(s.surface)
    us = b.u
    vs = b.v
  } else if (s.kind === "pathLoft") {
    const b = pathLoftBreaks(s.net, s.motion)
    us = b.u
    vs = b.v
  } else if (s.kind === "sweep") {
    if (s.profile.kind === "spline") us = bsplineBreakpoints(s.profile.curve)
    vs = railBreaks(s.motion.rail, s.motion.range[0], s.motion.range[1])
  }
  const index = (
    x: number,
    breaks: readonly number[] | null,
    P: number | null
  ) => {
    if (!breaks || breaks.length < 2) return 0
    const lo = breaks[0]
    const y = P === null ? x : lo + ((((x - lo) % P) + P) % P)
    let k = 0
    while (k + 1 < breaks.length - 1 && y >= breaks[k + 1]) k++
    return k
  }
  return (at) => `${index(at.u, us, periods.u)}:${index(at.v, vs, periods.v)}`
}

/**
 * How much farther from a touch each cut of a run from it lies than the one
 * before ({@link towardTouches}). WHY not 2: at 2, measuring (volume and
 * opening) took 7 % to 47 % longer than ungraded in tori with a bar or a box
 * by a touch, the most for a bar tangent to a torus's top and bottom, up to
 * 11 pieces a group (second readings' counts); at 4 half the pieces, as
 * exact (the bar below 7.3e-12 off), and measuring them 8 % faster.
 */
const TOUCH_GRADE = 4

/**
 * A run's coordinates from `s0` to `s1` cut where the distance from each
 * of `touches` (the touch's own coordinate, beyond the nearer end) grows
 * {@link TOUCH_GRADE} times: each piece up to three times as long as its
 * distance from the touch (the one across the middle between two touches up
 * to six times). WHY: by a touch
 * the meeting, where its branches cross, is far from any polynomial along
 * the chord, and one rule over eight spans from where the spline gives way
 * to it (the normals' sine 1e-3, within a hundredth of the touch) to 5.46
 * along missed 2e-11 of the chord's own run: a bar tangent to a torus's
 * top and bottom whose caps cut the torus, the torus's face between the
 * four touches 3.1e-10 off its own Stokes measure, the union 3.8e-9 off.
 * Twice the points everywhere left 1.7e-9; graded by 2, 3.6e-11, by
 * {@link TOUCH_GRADE}, 7.3e-12.
 */
function towardTouches(
  s0: number,
  s1: number,
  touches: readonly number[]
): number[] {
  const cuts = [s0, s1]
  for (const st of touches) {
    const near = Math.abs(s0 - st) <= Math.abs(s1 - st) ? s0 : s1
    const end = touches.length > 1 ? (s0 + s1) / 2 : near === s0 ? s1 : s0
    const from = Math.abs(near - st)
    const to = Math.abs(end - st)
    const way = Math.sign(end - st)
    if (!(from > 0)) continue
    for (let d = TOUCH_GRADE * from; d < to; d *= TOUCH_GRADE) {
      cuts.push(st + way * d)
    }
  }
  const rising = s1 >= s0
  return [...new Set(cuts)].sort((a, b) => (rising ? a - b : b - a))
}

/**
 * How small, as the normals' sine, at the end of a run of a meeting and
 * falling towards it, the run is taken to end short of a touch, and graded
 * towards where the sine would reach nought beyond it ({@link
 * towardTouches}). WHY: a bar 1e-11 thinner than a torus's tube, tangent to
 * its top and bottom, its caps ending 0.027 short of the touches: its
 * meeting runs from cap to cap bending fast towards them, no touch on the
 * run to grade it towards, and one rule over eight spans to each cap missed
 * 1.3e-10 of the chord's run of 2.35 (the others 4e-13), the torus's face
 * 3.6e-10 off its own Stokes, the six booleans up to 5.9e-10 off and open by
 * 9.5e-10 (mirrored 5.5e-10). Graded so, 1.4e-12 (with 3e-2, 4.5e-13).
 * Not by halving a rule wherever it misses its chord, tried: that lowered
 * the rules' error a result's opening is read against (`solidBooleans.ts`'s
 * `MAX_OPENING`) where faults hid under it, refused before only by that
 * error (a ball 1e-8 clear of a cone's apex, turned, made 2.2e-9 off; a bar
 * a hair over a torus's top, mirrored, 2.4e-8).
 */
const TOUCH_BEYOND = 1e-2

/** The share of a run, from its end, across which the sine's fall towards a touch beyond it is read ({@link TOUCH_BEYOND}). */
const TOUCH_BEYOND_STEP = 0.02

/**
 * The most, of a piece's chord, its rule's miss is taken for noise and put
 * back at its ends ({@link runClosed}). WHY a cap: a miss past it is no
 * rounding but the rule off the meeting, which the faces' opening must
 * still see (put back uncapped on lofts' meetings too, lofts 1e5 from the
 * origin refused for their opening came closed, 1.5e-7 to 2.4e-7 off). No
 * cap tells noise from error everywhere: by a cone's apex the misses run
 * from 1e-10 to 1e-5 of a chord, and some of a meeting's pieces are put
 * back and others not (a second reading's count).
 */
const MEETING_NOISE = 1e-7

/**
 * The rounding of a meeting's points, of their largest coordinate, which a
 * piece's miss may reach before it is taken for more than noise ({@link
 * MEETING_NOISE}): 1e4 from the origin, groups that miss up to three times
 * the coordinates' last bit.
 */
const MEETING_ROUNDING = 8 * Number.EPSILON

/** Spans of a meeting's spline integrated together, at most this many. */
const GROUP_SPANS = 8

/** How far the curve may turn across a group, in radians: a chord's coordinate along it stays monotone and the rule smooth. */
const GROUP_TURN = 0.35

/** How far a curve's tangent turns from `a` to `b`, in radians. */
function turnOf(trace: EdgeTrace, a: number, b: number): number {
  const d0 = normalize3(trace.derivative(a))
  const d1 = normalize3(trace.derivative(b))
  return d0 && d1
    ? Math.acos(Math.min(1, Math.max(-1, dot3(d0, d1))))
    : Infinity
}

/** Whether the curve at `t` runs within {@link GROUP_TURN} of `along`, either way. */
function runsAlong(trace: EdgeTrace, t: number, along: Vec3): boolean {
  const d = normalize3(trace.derivative(t))
  return d !== null && Math.abs(dot3(d, along)) >= Math.cos(GROUP_TURN)
}

/** The spline's spans gathered into runs `[first, last]` of its breaks (`spans`), each turning little. */
function spanGroups(
  trace: EdgeTrace,
  spans: readonly number[],
  uvAt: (t: number) => UV,
  piece: (at: UV) => string
): [number, number][] {
  // WHY the face's parameters too: near a pole they turn fast where the
  // curve in space does not, and one rule across the spans there misses
  // it (a rod's meeting 0.1 from a ball's pole, 0.02 off).
  const uv = spans.map(uvAt)
  const step = (k: number) => ({
    u: uv[k + 1].u - uv[k].u,
    v: uv[k + 1].v - uv[k].v,
  })
  const alike = (k: number) => {
    const a = step(k)
    const b = step(k + 1)
    const la = Math.hypot(a.u, a.v)
    const lb = Math.hypot(b.u, b.v)
    if (!(la > 0 && lb > 0)) return false
    const cos = (a.u * b.u + a.v * b.v) / (la * lb)
    return cos >= Math.cos(GROUP_TURN) && lb <= 1.5 * la && la <= 1.5 * lb
  }
  // WHY no longer than its spans beside it allow: past a sharp turn the
  // march's spans are refined fine and then 27 times longer at once, and one
  // rule over eight of those from 0.013 beside the turn's tip (a bar's side
  // passing 3e-5 from a cone's apex) left 2e-9 of `u`'s run out: the bar's
  // side 1.7e-8 off its area along X, the cone first (a second reading's
  // finding, before the 7d-9). One span alone there came exact (5e-13).
  const length = (k: number) =>
    k >= 0 && k < spans.length - 1
      ? Math.abs(spans[k + 1] - spans[k])
      : Infinity
  const within = (from: number, to: number) => {
    const run = Math.abs(spans[to + 1] - spans[from])
    return run <= GROUP_SPANS * Math.min(length(from - 1), length(to + 1))
  }
  const out: [number, number][] = []
  let from = 0
  while (from < spans.length - 1) {
    let to = from + 1
    while (
      to < spans.length - 1 &&
      to - from < GROUP_SPANS &&
      turnOf(trace, spans[from], spans[to + 1]) <= GROUP_TURN &&
      alike(to - 1) &&
      within(from, to) &&
      piece(uv[to + 1]) === piece(uv[from])
    ) {
      to++
    }
    out.push([from, to])
    from = to
  }
  return out
}

/**
 * The point of two surfaces' meeting at a spline's parameter: its vertex at
 * an end, else the spline's point carried onto both, square to the spline.
 */
function meetingPoint(
  brep: Brep,
  edge: { start: number; end: number },
  trace: EdgeTrace,
  a: Curved,
  b: BrepSurface,
  t: number,
  hint: { a?: UV; b?: UV }
): Vec3 {
  if (t === trace.t0) return brep.vertices[edge.start]
  if (t === trace.t1) return brep.vertices[edge.end]
  const p = trace.point(t)
  const d = trace.derivative(t)
  const size = length3(d)
  if (!(size > 0)) return p
  const along = scale3(d, 1 / size)
  const found = relaxedOnBoth(a, b, p, along, dot3(along, p), hint)
  if (found) Object.assign(hint, found.near)
  return found?.point ?? p
}

/**
 * {@link meetingPoint} where the spline gives way to the meeting, kept only
 * where it lies nearer the spline's point than that point lies to the edge's
 * nearer end: the spline and the meeting both run from that vertex, and part
 * by less along so short a stretch. WHY: where the surfaces touch, their normals parallel,
 * Newton wanders: 1.3e-11 along from an end of s64's tube turned in space it
 * landed 5.6e-5 off, 6.7e-5 for the other face, which then bounded no one
 * curve, and the tube came 5.6e-4 off. Taken once for both faces it is still
 * off both surfaces (6.2e-7 of the tube). Not by a distance of its own:
 * the spline's fit grows with SCALE, and Newton by a neck often does not
 * settle where its point is good (both second readings' findings).
 */
function joinPoint(
  brep: Brep,
  edge: BrepEdge,
  trace: EdgeTrace,
  a: Curved,
  b: BrepSurface,
  t: number,
  hint: { a?: UV; b?: UV }
): Vec3 {
  const p = trace.point(t)
  const m = meetingPoint(brep, edge, trace, a, b, t, hint)
  const from = Math.min(
    length3(sub3(p, brep.vertices[edge.start])),
    length3(sub3(p, brep.vertices[edge.end]))
  )
  return length3(sub3(m, p)) <= from ? m : p
}

/** A curved face's area and its flux `∫ (x − about) · n dA`, by its samples: only the one asked for, each a pass of its own. */
export function faceRegionMeasures(
  brep: Brep,
  face: BrepFace,
  about: Vec3,
  need: "area" | "flux"
): { area: number; flux: number } {
  let flux = 0
  let area = 0
  if (need === "flux") {
    for (const { p, n, w } of faceSamples(brep, face, true)) {
      flux += dot3(sub3(p, about), n) * w
    }
  } else {
    for (const { n, w } of faceSamples(brep, face, false)) {
      area += length3(n) * w
    }
  }
  return { area, flux }
}

/**
 * Whether `at` lies inside the face's region, by the parity of the loops
 * crossed by a ray up `v` from it: to the top of the parameters, where the
 * face goes on when it reaches a pole no loop bounds, or round a doughnut to
 * the cut, inside where a run of it is. Where a sampled crossing comes near,
 * it is pinned on the edge itself, unless `sampled` (a mesh's cells, whose
 * steps the edges drawn over them cover: pinning searched the surface for
 * each, seconds a solid). A point on an edge is not asked here.
 */
export function regionContains(
  region: FaceRegion,
  at: UV,
  sampled = false
): boolean {
  const { periods, cut, surface: s } = region
  const Pu = periods.u
  const Pv = periods.v
  let u0 = at.u
  // On a sample's own line (a ruling's, a seam's) the half-open count would
  // turn on rounding: the ray is moved off it.
  for (let tries = 0; tries < 8; tries++) {
    let hit = false
    for (const loop of region.loops) {
      for (const run of loop.runs) {
        const us =
          run.kind === "pole" ? [run.from, run.to] : run.samples.map((x) => x.u)
        if (us.some((u) => Math.abs(nearest(u, u0, Pu) - u0) <= 1e-10))
          hit = true
      }
    }
    if (!hit) break
    u0 += 3.7e-9
  }
  const reduce =
    cut && Pv !== null
      ? (v: number) => cut.v + ((((v - cut.v) % Pv) + Pv) % Pv)
      : (v: number) => v
  const v0 = reduce(at.v)
  let count = 0
  const across = (a: number, b: number): number | null => {
    const x = nearest(u0, (a + b) / 2, Pu)
    return (a <= x && x < b) || (b <= x && x < a) ? x : null
  }
  for (const loop of region.loops) {
    for (const run of loop.runs) {
      if (run.kind === "pole") {
        if (across(run.from, run.to) !== null && reduce(run.v) > v0) count++
        continue
      }
      const ss = run.samples
      for (let i = 1; i < ss.length; i++) {
        const a = ss[i - 1]
        const b = ss[i]
        const x = across(a.u, b.u)
        if (x === null) continue
        let v = a.v + ((b.v - a.v) * (x - a.u)) / (b.u - a.u)
        const spread = Math.abs(b.v - a.v) + Math.abs(b.u - a.u)
        if (!sampled && Math.abs(reduce(v) - v0) <= spread) {
          // Near the point: the edge's own crossing of `u = x`.
          let lo = a.t
          let hi = b.t
          let near: UV = a
          for (let step = 0; step < CROSSING_STEPS; step++) {
            const m = (lo + hi) / 2
            const uv = surfaceParams(s, run.trace.point(m), near)
            if ((uv.u - x) * (a.u - x) > 0) {
              lo = m
              near = uv
            } else hi = m
          }
          v = surfaceParams(s, run.trace.point((lo + hi) / 2), near).v
        }
        if (reduce(v) > v0) count++
      }
    }
  }
  let top = region.top !== null
  if (cut && Pu !== null) {
    top = sampledCutRuns(region).some(([a, b]) => {
      const x = a + ((((u0 - a) % Pu) + Pu) % Pu)
      return x < b
    })
  }
  return (count % 2 === 1) !== top
}

const cutRuns = new WeakMap<
  FaceRegion,
  readonly (readonly [number, number])[]
>()

/**
 * The runs of a region's cut inside it as {@link regionContains} counts its
 * loops: where their samples' chords cross the cut. WHY: the cut's own runs
 * end where the edges themselves cross it, past the chords near a loop's
 * extreme of `u`, and between the two every point of that strip of `u`, at
 * any `v`, was counted inside (a thin circle's corner cut on a torus, a
 * strip 2e-4 wide: a sweep's pieces sorted wrongly, the union refused).
 */
function sampledCutRuns(
  region: FaceRegion
): readonly (readonly [number, number])[] {
  const found = cutRuns.get(region)
  if (found) return found
  const cut = region.cut!
  const P = region.periods.v as number
  const Pu = region.periods.u as number
  const band = (v: number) => Math.floor((v - cut.v) / P)
  const crossings: { u: number; down: boolean }[] = []
  for (const loop of region.loops) {
    for (const run of loop.runs) {
      if (run.kind === "pole" || run.iso === "v") continue
      const ss = run.samples
      for (let i = 1; i < ss.length; i++) {
        const a = ss[i - 1]
        const b = ss[i]
        if (band(a.v) === band(b.v)) continue
        const level = cut.v + P * Math.max(band(a.v), band(b.v))
        const u = a.u + ((b.u - a.u) * (level - a.v)) / (b.v - a.v)
        crossings.push({ u, down: region.sense * (b.v - a.v) < 0 })
      }
    }
  }
  let runs: readonly (readonly [number, number])[] = cut.runs
  if (crossings.length > 0) {
    const at = crossings
      .map((x) => ({ ...x, u: ((x.u % Pu) + Pu) % Pu }))
      .sort((a, b) => a.u - b.u)
    const out: [number, number][] = []
    at.forEach((x, i) => {
      if (!x.down) return
      const next = at[(i + 1) % at.length]
      out.push([x.u, next.u > x.u ? next.u : next.u + Pu])
    })
    runs = out
  }
  cutRuns.set(region, runs)
  return runs
}

/** Stretches an iso line is sampled in for where it leaves and enters a face. */
const ISO_STRETCHES = 48

/** Bisections that pin where an iso line crosses an edge. */
const ISO_STEPS = 40

/**
 * The runs of the line of the face's parameters `along` held at `at`, from
 * `from` to `to` and that way round, that lie inside the face: its stretches'
 * middles tested, and where they change, the crossing pinned between them.
 */
export function isoRuns(
  region: FaceRegion,
  along: "u" | "v",
  at: number,
  from: number,
  to: number
): (readonly [number, number])[] {
  const point = (t: number): UV =>
    along === "v" ? { u: at, v: t } : { u: t, v: at }
  const n = ISO_STRETCHES
  const step = (to - from) / n
  const inside = Array.from({ length: n }, (_, i) =>
    regionContains(region, point(from + step * (i + 0.5)))
  )
  // Where two stretches disagree, the edge between their middles.
  const edge = (i: number): number => {
    let lo = from + step * (i + 0.5)
    let hi = from + step * (i + 1.5)
    const was = inside[i]
    for (let k = 0; k < ISO_STEPS; k++) {
      const m = (lo + hi) / 2
      if (regionContains(region, point(m)) === was) lo = m
      else hi = m
    }
    return (lo + hi) / 2
  }
  const out: [number, number][] = []
  let start: number | null = inside[0] ? from : null
  for (let i = 0; i + 1 < n; i++) {
    if (inside[i] === inside[i + 1]) continue
    const t = edge(i)
    if (inside[i]) {
      out.push([start as number, t])
      start = null
    } else start = t
  }
  if (start !== null) out.push([start, to])
  return out
}
