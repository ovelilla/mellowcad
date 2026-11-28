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
import {
  BSplineCurve,
  bsplineBreakpoints,
  bsplineDifferentials,
  bsplineDomain,
  bsplinePoint,
} from "./nurbs"
import type { Brep, RailCurve, SweepMotion, SweptCurve } from "./solids"

/**
 * The general sweep (SWEEP's, sweep/s79–s113): a profile laid at the start
 * of a piece of path, the rail, and carried along it by a frame that turns
 * with the rail's tangent, growing by a scale and turning by a twist on the
 * way. Exact where ACIS fits a NurbSurface to it (s05, s83): the point at
 * `v` of the rail places a point `p` of the profile at
 *
 *   C(v) + s(v) · R(v) (p − C(v₀))
 *
 * with `R(v)` the frame's turn — round the rail's plane on a planar rail,
 * rotation-minimizing on one in space (s83: the end face within 10⁻⁴,
 * s87's volume to 2·10⁻⁴) — after the twist round the start's tangent, and
 * the scale and the twist linear in the rail's own parameter (s91's CV
 * spline: 0.777 of both where x = 35, half its length; s99's ellipse:
 * −50.9° of −90° at t = 60° of 106.1°), from 1 and 0 at its start to
 * `motion.scale` and `motion.twist` at its end. A line runs on `[0, 1]`, an
 * ellipse (a circle's arc among them) by its angle, a spline on its knots.
 */

const differentials = new WeakMap<
  BSplineCurve,
  ReturnType<typeof bsplineDifferentials>
>()

function splineDifferentials(curve: BSplineCurve) {
  let found = differentials.get(curve)
  if (!found) {
    found = bsplineDifferentials(curve)
    differentials.set(curve, found)
  }
  return found
}

export function railPoint(rail: RailCurve, t: number): Vec3 {
  switch (rail.kind) {
    case "line":
      return add3(rail.start, scale3(sub3(rail.end, rail.start), t))
    case "ellipse":
      return add3(
        rail.center,
        add3(
          scale3(rail.majorAxis, Math.cos(t)),
          scale3(rail.minorAxis, Math.sin(t))
        )
      )
    case "spline":
      return bsplinePoint(rail.curve, t)
  }
}

export function railFirst(rail: RailCurve, t: number): Vec3 {
  switch (rail.kind) {
    case "line":
      return sub3(rail.end, rail.start)
    case "ellipse":
      return add3(
        scale3(rail.majorAxis, -Math.sin(t)),
        scale3(rail.minorAxis, Math.cos(t))
      )
    case "spline":
      return splineDifferentials(rail.curve).first(t)
  }
}

function railSecond(rail: RailCurve, t: number): Vec3 {
  switch (rail.kind) {
    case "line":
      return { x: 0, y: 0, z: 0 }
    case "ellipse":
      return add3(
        scale3(rail.majorAxis, -Math.cos(t)),
        scale3(rail.minorAxis, -Math.sin(t))
      )
    case "spline":
      return splineDifferentials(rail.curve).second(t)
  }
}

/** The rail's whole parameter range: a line's `[0, 1]`, an ellipse's turn, a spline's domain. */
export function railDomain(rail: RailCurve): readonly [number, number] {
  if (rail.kind === "line") return [0, 1]
  if (rail.kind === "ellipse") return [0, 2 * Math.PI]
  const { start, end } = bsplineDomain(rail.curve)
  return [start, end]
}

/** The unit direction the rail runs in at `t`. */
export function railTangent(rail: RailCurve, t: number): Vec3 {
  const d = railFirst(rail, t)
  if (length3(d) > 1e-12 * railReach(rail)) return normalize3(d)!
  // No speed there (a CV spline's first points repeated): the way it
  // leaves, read a hair inside its domain.
  const [lo, hi] = railDomain(rail)
  const step = 1e-7 * (hi - lo)
  const inside = t - lo < hi - t ? t + step : t - step
  return normalize3(railFirst(rail, inside)) ?? { x: 1, y: 0, z: 0 }
}

/** How far the rail's points reach from the origin, at least 1. */
function railReach(rail: RailCurve): number {
  const points =
    rail.kind === "line"
      ? [rail.start, rail.end]
      : rail.kind === "ellipse"
        ? [rail.center]
        : rail.curve.controlPoints
  let size = 1
  for (const p of points) {
    size = Math.max(size, Math.abs(p.x), Math.abs(p.y), Math.abs(p.z))
  }
  return size
}

/** A quarter of a quarter turn: an ellipse's pieces, smooth to integrate and sample. */
const ELLIPSE_PIECE = Math.PI / 8

/**
 * Where `[a, b]` of the rail is cut into pieces each smooth throughout: a
 * spline's knots inside it, an ellipse every {@link ELLIPSE_PIECE}; run from
 * `a` to `b` either way.
 */
export function railBreaks(
  rail: RailCurve,
  a: number,
  b: number
): readonly number[] {
  const lo = Math.min(a, b)
  const hi = Math.max(a, b)
  let inner: number[] = []
  if (rail.kind === "spline") {
    inner = bsplineBreakpoints(rail.curve).filter(
      (k) => k > lo + 1e-12 && k < hi - 1e-12
    )
  } else if (rail.kind === "ellipse") {
    const n = Math.ceil((hi - lo) / ELLIPSE_PIECE - 1e-9)
    inner = Array.from(
      { length: n - 1 },
      (_, i) => lo + ((hi - lo) * (i + 1)) / n
    )
  }
  const cuts = [lo, ...inner, hi]
  return a <= b ? cuts : cuts.reverse()
}

/** Below this, measured against the rail's size, control points lie on one plane. */
const PLANAR = 1e-9

/**
 * The normal of the plane the rail lies in, null for a straight one, which
 * never turns the frame; undefined for one in space (a 3D spline), whose
 * frame is rotation-minimizing.
 */
export function railPlane(rail: RailCurve): Vec3 | null | undefined {
  if (planes.has(rail)) return planes.get(rail)
  const found = measuredPlane(rail)
  planes.set(rail, found)
  return found
}

const planes = new WeakMap<RailCurve, Vec3 | null | undefined>()

function measuredPlane(rail: RailCurve): Vec3 | null | undefined {
  if (rail.kind === "line") return null
  if (rail.kind === "ellipse") {
    return normalize3(cross3(rail.majorAxis, rail.minorAxis))
  }
  const points = rail.curve.controlPoints
  const o = points[0]
  let n: Vec3 = { x: 0, y: 0, z: 0 }
  let size = 0
  for (let i = 1; i < points.length; i++) {
    size = Math.max(size, length3(sub3(points[i], o)))
    if (i + 1 < points.length) {
      n = add3(n, cross3(sub3(points[i], o), sub3(points[i + 1], o)))
    }
  }
  // The control polygon's own turn can cancel round a closed one: its
  // largest single cross product says which way the plane faces instead.
  if (!(length3(n) > 1e-12 * size * size)) {
    for (let i = 1; i + 1 < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const c = cross3(sub3(points[i], o), sub3(points[j], o))
        if (length3(c) > length3(n)) n = c
      }
    }
  }
  const unit = normalize3(n)
  if (!unit || !(length3(n) > 1e-12 * size * size)) return null
  const flat = points.every(
    (p) => Math.abs(dot3(sub3(p, o), unit)) <= PLANAR * Math.max(1, size)
  )
  return flat ? unit : undefined
}

/** `d` turned `angle` radians right-handed round the unit `axis`. */
function turned(d: Vec3, axis: Vec3, angle: number): Vec3 {
  const c = Math.cos(angle)
  const s = Math.sin(angle)
  return add3(
    add3(scale3(d, c), scale3(cross3(axis, d), s)),
    scale3(axis, dot3(axis, d) * (1 - c))
  )
}

/**
 * The frame at a point of the rail: how it has turned a direction since the
 * rail's start (`turn`), its angular velocity per unit of the parameter
 * (`omega`), and the rail's tangent there.
 */
interface FrameAt {
  readonly tangent: Vec3
  readonly turn: (d: Vec3) => Vec3
  readonly omega: Vec3
}

/** The rotation-minimizing frame's angular velocity, `T × dT/dv`, and the unit tangent. */
function spin(rail: RailCurve, v: number): { tangent: Vec3; omega: Vec3 } {
  const d1 = railFirst(rail, v)
  const speed = length3(d1)
  if (!(speed > 0)) return { tangent: { x: 1, y: 0, z: 0 }, omega: ZERO }
  const tangent = scale3(d1, 1 / speed)
  const d2 = railSecond(rail, v)
  const bend = scale3(sub3(d2, scale3(tangent, dot3(d2, tangent))), 1 / speed)
  return { tangent, omega: cross3(tangent, bend) }
}

const ZERO: Vec3 = { x: 0, y: 0, z: 0 }

/**
 * How far the tangent may turn over one step of the rotation-minimizing
 * frame's integration: RK4 and the Hermite between its nodes err by its
 * fourth power, 2·10⁻¹⁰ of a radian, past what MASSPROP's figures read.
 */
const FRAME_STEP = 1 / 256

/** Samples each smooth piece of a rail is read at for how far its tangent turns. */
const TURN_SAMPLES = 16

interface FrameTable {
  readonly v: readonly number[]
  readonly x: readonly Vec3[]
  readonly dx: readonly Vec3[]
  readonly x0: Vec3
  readonly t0: Vec3
}

const tables = new WeakMap<SweepMotion, FrameTable>()

/**
 * The rotation-minimizing frame along a rail in space, as a table of one of
 * its axes, X ⟂ T: integrated by RK4 from the start, `X' = ω × X`, in steps
 * over which the tangent turns {@link FRAME_STEP} at most, each piece's own.
 */
function frameTable(m: SweepMotion): FrameTable {
  const found = tables.get(m)
  if (found) return found
  const [a, b] = m.range
  const t0 = railTangent(m.rail, a)
  const x0 = arbitraryAxis(t0)!.x
  const vs: number[] = [a]
  const xs: Vec3[] = [x0]
  const breaks = railBreaks(m.rail, a, b)
  const f = (v: number, x: Vec3) => cross3(spin(m.rail, v).omega, x)
  let x = x0
  for (let k = 1; k < breaks.length; k++) {
    const p = breaks[k - 1]
    const q = breaks[k]
    let turn = 0
    let prev = railTangent(m.rail, p)
    for (let i = 1; i <= TURN_SAMPLES; i++) {
      const t = railTangent(m.rail, p + ((q - p) * i) / TURN_SAMPLES)
      turn += Math.acos(Math.max(-1, Math.min(1, dot3(prev, t))))
      prev = t
    }
    const n = Math.max(4, Math.ceil(turn / FRAME_STEP))
    const h = (q - p) / n
    for (let i = 0; i < n; i++) {
      const v = p + h * i
      const k1 = f(v, x)
      const k2 = f(v + h / 2, add3(x, scale3(k1, h / 2)))
      const k3 = f(v + h / 2, add3(x, scale3(k2, h / 2)))
      const k4 = f(v + h, add3(x, scale3(k3, h)))
      x = add3(
        x,
        scale3(add3(add3(k1, scale3(k2, 2)), add3(scale3(k3, 2), k4)), h / 6)
      )
      const w = i === n - 1 ? q : v + h
      const t = railTangent(m.rail, w)
      x = normalize3(sub3(x, scale3(t, dot3(x, t)))) ?? x
      vs.push(w)
      xs.push(x)
    }
  }
  const table = {
    v: vs,
    x: xs,
    dx: vs.map((v, i) => f(v, xs[i])),
    x0,
    t0,
  }
  tables.set(m, table)
  return table
}

/** The table's X at `v`, by the cubic Hermite between its two nodes, square to the tangent there. */
function tableX(table: FrameTable, v: number, tangent: Vec3): Vec3 {
  const { v: vs, x, dx } = table
  let lo = 0
  let hi = vs.length - 1
  const up = vs[hi] >= vs[0]
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1
    if (up ? vs[mid] <= v : vs[mid] >= v) lo = mid
    else hi = mid
  }
  const h = vs[hi] - vs[lo]
  const s = h === 0 ? 0 : (v - vs[lo]) / h
  const s2 = s * s
  const s3 = s2 * s
  const h00 = 2 * s3 - 3 * s2 + 1
  const h10 = s3 - 2 * s2 + s
  const h01 = -2 * s3 + 3 * s2
  const h11 = s3 - s2
  const raw = add3(
    add3(scale3(x[lo], h00), scale3(dx[lo], h10 * h)),
    add3(scale3(x[hi], h01), scale3(dx[hi], h11 * h))
  )
  return normalize3(sub3(raw, scale3(tangent, dot3(raw, tangent)))) ?? x[lo]
}

/** The frame at `v` without the twist: round the rail's plane, or rotation-minimizing in space. */
function frameAt(m: SweepMotion, v: number): FrameAt {
  const plane = railPlane(m.rail)
  const { tangent, omega } = spin(m.rail, v)
  if (plane === null) return { tangent, turn: (d) => d, omega: ZERO }
  const t0 = railTangent(m.rail, m.range[0])
  if (plane !== undefined) {
    const angle = Math.atan2(
      dot3(cross3(t0, tangent), plane),
      dot3(t0, tangent)
    )
    return {
      tangent,
      turn: (d) => turned(d, plane, angle),
      omega: scale3(plane, dot3(omega, plane)),
    }
  }
  const table = frameTable(m)
  const x = tableX(table, v, tangent)
  const y = cross3(tangent, x)
  const y0 = cross3(table.t0, table.x0)
  return {
    tangent,
    turn: (d) =>
      add3(
        add3(scale3(tangent, dot3(d, table.t0)), scale3(x, dot3(d, table.x0))),
        scale3(y, dot3(d, y0))
      ),
    omega,
  }
}

/** The motion at `v`: where it carries the profile's base, by how much it scales and how it turns a direction. */
export interface MotionAt {
  readonly origin: Vec3
  /** `dC/dv`, the rail's velocity. */
  readonly velocity: Vec3
  readonly tangent: Vec3
  readonly scale: number
  readonly growth: number
  /** The whole turn since the start, the twist with it. */
  readonly turn: (d: Vec3) => Vec3
  /** Its angular velocity per unit of `v`, the twist's along the tangent with it. */
  readonly omega: Vec3
}

export function motionAt(m: SweepMotion, v: number): MotionAt {
  const [a, b] = m.range
  const span = b - a
  const share = (v - a) / span
  const twist = m.twist * share
  const frame = frameAt(m, v)
  const t0 = railTangent(m.rail, a)
  return {
    origin: railPoint(m.rail, v),
    velocity: railFirst(m.rail, v),
    tangent: frame.tangent,
    scale: 1 + (m.scale - 1) * share,
    growth: (m.scale - 1) / span,
    turn: twist === 0 ? frame.turn : (d) => frame.turn(turned(d, t0, twist)),
    omega: add3(frame.omega, scale3(frame.tangent, m.twist / span)),
  }
}

/** Where the motion carries the profile's point `p` (laid at the rail's start) at `v`. */
export function motionPoint(m: SweepMotion, p: Vec3, v: number): Vec3 {
  const at = motionAt(m, v)
  const q = sub3(p, railPoint(m.rail, m.range[0]))
  return add3(at.origin, scale3(at.turn(q), at.scale))
}

/** How fast the point `p` moves along `v` there. */
export function motionVelocity(m: SweepMotion, p: Vec3, v: number): Vec3 {
  const at = motionAt(m, v)
  const q = sub3(p, railPoint(m.rail, m.range[0]))
  const r = at.turn(q)
  return add3(
    at.velocity,
    add3(scale3(r, at.growth), scale3(cross3(at.omega, r), at.scale))
  )
}

/** A direction of the profile at the start, as the motion carries it at `v`: turned and scaled. */
export function motionDirection(m: SweepMotion, d: Vec3, v: number): Vec3 {
  const at = motionAt(m, v)
  return scale3(at.turn(d), at.scale)
}

export function sweptPoint(c: SweptCurve, t: number): Vec3 {
  if (c.kind === "spline") return bsplinePoint(c.curve, t)
  return add3(
    c.center,
    add3(scale3(c.majorAxis, Math.cos(t)), scale3(c.minorAxis, Math.sin(t)))
  )
}

function sweptFirst(c: SweptCurve, t: number): Vec3 {
  if (c.kind === "spline") return splineDifferentials(c.curve).first(t)
  return add3(
    scale3(c.majorAxis, -Math.sin(t)),
    scale3(c.minorAxis, Math.cos(t))
  )
}

/** The general sweep's point at `(u, v)`, the profile's `u` carried to the rail's `v`, and its derivatives. */
export function railSweepFrame(
  profile: SweptCurve,
  m: SweepMotion,
  u: number,
  v: number
): { p: Vec3; du: Vec3; dv: Vec3 } {
  const at = motionAt(m, v)
  const q = sub3(sweptPoint(profile, u), railPoint(m.rail, m.range[0]))
  const r = at.turn(q)
  return {
    p: add3(at.origin, scale3(r, at.scale)),
    du: scale3(at.turn(sweptFirst(profile, u)), at.scale),
    dv: add3(
      at.velocity,
      add3(scale3(r, at.growth), scale3(cross3(at.omega, r), at.scale))
    ),
  }
}

/**
 * Whether the motion brings the profile back onto itself at its end: a
 * closed rail in a plane, its frame turned a whole turn, with no scale and
 * a twist of whole turns — a closed path's sweep, which has no caps.
 */
export function motionCloses(m: SweepMotion, tolerance: number): boolean {
  const [a, b] = m.range
  const [lo, hi] = railDomain(m.rail)
  if (m.rail.kind === "line") return false
  const whole = Math.abs(b - a - (hi - lo)) <= 1e-12 * Math.max(1, hi - lo)
  if (!whole) return false
  if (length3(sub3(railPoint(m.rail, a), railPoint(m.rail, b))) > tolerance) {
    return false
  }
  if (Math.abs(m.scale - 1) > 1e-12) return false
  const turns = m.twist / (2 * Math.PI)
  if (Math.abs(turns - Math.round(turns)) > 1e-12) return false
  if (railPlane(m.rail) === undefined) return false
  const t0 = railTangent(m.rail, a)
  const t1 = railTangent(m.rail, b)
  return length3(sub3(t0, t1)) <= 1e-9
}

/** Cubic pieces a trajectory is drawn by, at least, per smooth piece of its rail. */
const TRAJECTORY_PIECES = 8

/**
 * The trajectory of the profile's point `p` from `from` to `to` as a NURBS
 * for drawing and snapping: cubic Hermite pieces through its exact points
 * and velocities, more where the frame turns, so it strays from the
 * trajectory by far less than the model's tolerance. The B-rep's edge keeps
 * the exact curve; this is only how it is shown.
 */
export function trajectoryCurve(
  m: SweepMotion,
  p: Vec3,
  from: number,
  to: number
): BSplineCurve {
  const lo = Math.min(from, to)
  const hi = Math.max(from, to)
  const breaks = railBreaks(m.rail, lo, hi)
  const knots: number[] = []
  const controlPoints: Vec3[] = []
  const cuts: number[] = [breaks[0]]
  for (let k = 1; k < breaks.length; k++) {
    const a = breaks[k - 1]
    const b = breaks[k]
    const t0 = railTangent(m.rail, a)
    const t1 = railTangent(m.rail, b)
    const bend = Math.acos(Math.max(-1, Math.min(1, dot3(t0, t1))))
    const twist = Math.abs((m.twist * (b - a)) / (m.range[1] - m.range[0]))
    const n = Math.max(
      TRAJECTORY_PIECES,
      Math.ceil((bend + twist) / (Math.PI / 32))
    )
    for (let i = 1; i <= n; i++) cuts.push(a + ((b - a) * i) / n)
  }
  knots.push(cuts[0], cuts[0], cuts[0], cuts[0])
  controlPoints.push(motionPoint(m, p, cuts[0]))
  for (let i = 1; i < cuts.length; i++) {
    const a = cuts[i - 1]
    const b = cuts[i]
    const h = b - a
    const pa = motionPoint(m, p, a)
    const pb = motionPoint(m, p, b)
    controlPoints.push(
      add3(pa, scale3(motionVelocity(m, p, a), h / 3)),
      sub3(pb, scale3(motionVelocity(m, p, b), h / 3)),
      pb
    )
    if (i < cuts.length - 1) knots.push(b, b, b)
  }
  const last = cuts[cuts.length - 1]
  knots.push(last, last, last, last)
  if (to < from) {
    // Run the other way: the same points, the knots mirrored.
    return {
      degree: 3,
      knots: knots.map((k) => lo + hi - k).reverse(),
      controlPoints: [...controlPoints].reverse(),
    }
  }
  return { degree: 3, knots, controlPoints }
}

/** The profile's whole parameter range: an ellipse's turn, a spline's domain. */
export function sweptDomain(c: SweptCurve): readonly [number, number] {
  if (c.kind === "ellipse") return [0, 2 * Math.PI]
  const { start, end } = bsplineDomain(c.curve)
  return [start, end]
}

/** Samples each way the nearest point of a general sweep is first looked for among. */
const PARAM_SEEDS = 24

interface SeedGrid {
  readonly motion: SweepMotion
  /** Row by row along the profile, `columns` points along the rail in each. */
  readonly points: readonly Vec3[]
  readonly uv: readonly (readonly [number, number])[]
  readonly columns: number
}

const seedGrids = new WeakMap<SweptCurve, SeedGrid>()

/**
 * The surface's points on a grid of {@link PARAM_SEEDS} steps along the
 * profile and as many along each smooth piece of the rail, made once per
 * surface: a point is first sought among them, as each costs the frame.
 */
function seedGrid(profile: SweptCurve, m: SweepMotion): SeedGrid {
  const found = seedGrids.get(profile)
  if (found && found.motion === m) return found
  const [u0, u1] = sweptDomain(profile)
  const [v0, v1] = m.range
  const vs = railBreaks(m.rail, v0, v1)
  const along: number[] = []
  for (let k = 1; k < vs.length; k++) {
    for (let i = k === 1 ? 0 : 1; i <= PARAM_SEEDS; i++) {
      along.push(vs[k - 1] + ((vs[k] - vs[k - 1]) * i) / PARAM_SEEDS)
    }
  }
  const points: Vec3[] = []
  const uv: [number, number][] = []
  for (let i = 0; i <= PARAM_SEEDS; i++) {
    const su = u0 + ((u1 - u0) * i) / PARAM_SEEDS
    for (const sv of along) {
      points.push(railSweepFrame(profile, m, su, sv).p)
      uv.push([su, sv])
    }
  }
  const grid = { motion: m, points, uv, columns: along.length }
  seedGrids.set(profile, grid)
  return grid
}

/**
 * `x` brought into `[lo, lo + period)`: a closed profile's or rail's
 * parameter, which a spline is evaluated only inside of (past its domain it
 * runs on as a polynomial, not round again).
 */
function wrapped(x: number, lo: number, period: number): number {
  return lo + ((((x - lo) % period) + period) % period)
}

/** Gauss–Newton steps that close in on it from there: a handful from a near seed. */
const PARAM_STEPS = 60

/** Halvings a step is cut by until it brings the point nearer, as `closestOnProfile`'s. */
const PARAM_HALVINGS = 30

/**
 * The parameters of the general sweep's point nearest `q`: from `near`, or
 * the nearest of a grid of samples, by Gauss–Newton on `|S(u, v) − q|²`, a
 * step halved until it brings the point nearer, each parameter kept in its
 * range unless it closes (`periods`).
 */
export function railSweepParams(
  profile: SweptCurve,
  m: SweepMotion,
  q: Vec3,
  near: { u: number; v: number } | null,
  periods: { u: number | null; v: number | null }
): { u: number; v: number } {
  const [u0, u1] = sweptDomain(profile)
  const [v0, v1] = m.range
  const placeU = (u: number) =>
    periods.u === null
      ? Math.min(u1, Math.max(u0, u))
      : wrapped(u, u0, periods.u)
  const placeV = (v: number) =>
    periods.v === null
      ? Math.min(v1, Math.max(v0, v))
      : wrapped(v, v0, periods.v)
  const gap = (u: number, v: number) => {
    const r = sub3(railSweepFrame(profile, m, u, v).p, q)
    return dot3(r, r)
  }
  let u: number
  let v: number
  if (near) {
    u = placeU(near.u)
    v = placeV(near.v)
  } else {
    const grid = seedGrid(profile, m)
    let best = Infinity
    u = u0
    v = v0
    for (let k = 0; k < grid.points.length; k++) {
      const r = sub3(grid.points[k], q)
      const d = dot3(r, r)
      if (d < best) {
        best = d
        u = grid.uv[k][0]
        v = grid.uv[k][1]
      }
    }
  }
  let e = gap(u, v)
  for (let step = 0; step < PARAM_STEPS; step++) {
    const { p, du, dv } = railSweepFrame(profile, m, u, v)
    const r = sub3(p, q)
    const uu = dot3(du, du)
    const uv = dot3(du, dv)
    const vv = dot3(dv, dv)
    const det = uu * vv - uv * uv
    if (!(Math.abs(det) > 1e-300)) break
    const ru = dot3(r, du)
    const rv = dot3(r, dv)
    let su = (ru * vv - rv * uv) / det
    let sv = (uu * rv - uv * ru) / det
    let nu = placeU(u - su)
    let nv = placeV(v - sv)
    let f = gap(nu, nv)
    for (let k = 0; f > e && k < PARAM_HALVINGS; k++) {
      su /= 2
      sv /= 2
      nu = placeU(u - su)
      nv = placeV(v - sv)
      f = gap(nu, nv)
    }
    if (f > e) break
    const moved = Math.abs(nu - u) + Math.abs(nv - v)
    u = nu
    v = nv
    e = f
    if (moved <= 1e-15 * (1 + Math.abs(u) + Math.abs(v))) break
  }
  return { u, v }
}

/** Samples each way a general sweep's face is searched by for where a world coordinate is greatest. */
const EXTREME_GRID = 24

/** Rounds of golden sections, along `u` then `v`, that close in on it from the best sample. */
const EXTREME_ROUNDS = 12

const EXTREME_STEPS = 50

const GOLDEN = (1 + Math.sqrt(5)) / 2

/**
 * Where the general sweep's face over `domain` reaches furthest along each
 * world axis, either way: the best of a grid of samples, closed in by golden
 * sections along each parameter in turn. A tube bulges past its edges
 * between them (a circle swept along a spline), which its edges' own
 * extremes miss.
 */
export function railSweepExtremes(
  profile: SweptCurve,
  m: SweepMotion,
  domain: { u: readonly [number, number]; v: readonly [number, number] }
): Vec3[] {
  const ulo = Math.min(...domain.u)
  const uhi = Math.max(...domain.u)
  const vlo = Math.min(...domain.v)
  const vhi = Math.max(...domain.v)
  const at = (u: number, v: number) => railSweepFrame(profile, m, u, v).p
  const us = Array.from(
    { length: EXTREME_GRID + 1 },
    (_, i) => ulo + ((uhi - ulo) * i) / EXTREME_GRID
  )
  const breaks = railBreaks(m.rail, vlo, vhi)
  const vs: number[] = [vlo]
  for (let k = 1; k < breaks.length; k++) {
    for (let i = 1; i <= 8; i++) {
      vs.push(breaks[k - 1] + ((breaks[k] - breaks[k - 1]) * i) / 8)
    }
  }
  const grid = us.map((u) => vs.map((v) => at(u, v)))
  const out: Vec3[] = []
  const section = (
    f: (x: number) => number,
    lo: number,
    hi: number,
    x: number,
    step: number
  ) => {
    let a = Math.max(lo, x - step)
    let b = Math.min(hi, x + step)
    for (let i = 0; i < EXTREME_STEPS; i++) {
      const m1 = b - (b - a) / GOLDEN
      const m2 = a + (b - a) / GOLDEN
      if (f(m1) > f(m2)) b = m2
      else a = m1
    }
    const y = (a + b) / 2
    return f(y) >= f(x) ? y : x
  }
  for (const k of ["x", "y", "z"] as const) {
    for (const sign of [1, -1]) {
      let bi = 0
      let bj = 0
      for (let i = 0; i < us.length; i++) {
        for (let j = 0; j < vs.length; j++) {
          if (sign * grid[i][j][k] > sign * grid[bi][bj][k]) {
            bi = i
            bj = j
          }
        }
      }
      let u = us[bi]
      let v = vs[bj]
      const du = (uhi - ulo) / EXTREME_GRID
      const dv = Math.max(
        Math.abs(vs[Math.min(bj + 1, vs.length - 1)] - vs[bj]),
        Math.abs(vs[bj] - vs[Math.max(bj - 1, 0)])
      )
      for (let r = 0; r < EXTREME_ROUNDS; r++) {
        u = section((x) => sign * at(x, v)[k], ulo, uhi, u, du)
        v = section((y) => sign * at(u, y)[k], vlo, vhi, v, dv)
      }
      out.push(at(u, v))
    }
  }
  return out
}

/** Samples each way a general sweep's face is read at for a fold. */
const FOLD_SAMPLES = 16

/**
 * Whether a general sweep folds over itself: a point of its profile carried
 * backwards along the rail somewhere (`∂v · T ≤ 0`), as one laid past the
 * rail's centre of curvature is — the profile across an arc's axis, which
 * REVOLVE and AutoCAD's SWEEP refuse. Read on a grid of each face's domain
 * ({@link FOLD_SAMPLES} each way, more along a rail of several pieces): a
 * fold narrower than a step goes unseen.
 */
export function railSweepFolds(brep: Brep): boolean {
  for (const face of brep.faces) {
    const s = face.surface
    if (s.kind !== "sweep" || !face.domain) continue
    const { u, v } = face.domain
    const vs = railBreaks(s.motion.rail, v[0], v[1])
    for (let i = 0; i <= FOLD_SAMPLES; i++) {
      const uu = u[0] + ((u[1] - u[0]) * i) / FOLD_SAMPLES
      for (let k = 1; k < vs.length; k++) {
        for (let j = k === 1 ? 0 : 1; j <= FOLD_SAMPLES; j++) {
          const vv = vs[k - 1] + ((vs[k] - vs[k - 1]) * j) / FOLD_SAMPLES
          const { dv } = railSweepFrame(s.profile, s.motion, uu, vv)
          if (!(dot3(dv, railFirst(s.motion.rail, vv)) > 0)) return true
        }
      }
    }
  }
  return false
}

/** How far past a grid cell's triangles a line is still tried there, as a share of the cell. */
const CELL_SLACK = 0.25

/** Newton steps on `S(u, v) = o + t w` from a cell's crossing. */
const LINE_STEPS = 30

/**
 * Where the line `o + t w`, `t` from `from` to `to`, meets the general
 * sweep's surface over its whole domain: each cell of the seed grid crossed
 * (its two triangles, widened by {@link CELL_SLACK}) gives a start, closed
 * in by Newton on `S(u, v) − (o + t w)`; a start that leaves the domain or
 * meets nothing is dropped, and meetings within the tolerance are one. What
 * Hidden's rays and a point's place in a solid ask, which a sampled level
 * along the line answered a thousand times slower.
 */
export function railSweepLineHits(
  profile: SweptCurve,
  m: SweepMotion,
  o: Vec3,
  w: Vec3,
  from: number,
  to: number,
  tolerance: number,
  periods: { u: number | null; v: number | null }
): number[] {
  const grid = seedGrid(profile, m)
  const { points, uv, columns } = grid
  const rows = points.length / columns
  const [u0, u1] = sweptDomain(profile)
  const [v0, v1] = m.range
  const ww = dot3(w, w)
  if (!(ww > 0)) return []
  const out: number[] = []
  const tryFrom = (u: number, v: number, t: number) => {
    for (let k = 0; k < LINE_STEPS; k++) {
      const { p, du, dv } = railSweepFrame(profile, m, u, v)
      const r = sub3(p, add3(o, scale3(w, t)))
      if (length3(r) <= tolerance * 1e-3) break
      // Solve [du dv −w] (δu, δv, δt) = −r by Cramer's rule.
      const nw = scale3(w, -1)
      const det = dot3(du, cross3(dv, nw))
      if (!(Math.abs(det) > 1e-300)) return
      const du1 = -dot3(r, cross3(dv, nw)) / det
      const dv1 = -dot3(du, cross3(r, nw)) / det
      const dt1 = -dot3(du, cross3(dv, r)) / det
      u += du1
      v += dv1
      t += dt1
      if (!Number.isFinite(u + v + t)) return
      if (periods.u !== null) u = wrapped(u, u0, periods.u)
      if (periods.v !== null) v = wrapped(v, v0, periods.v)
    }
    if (periods.u === null && (u < u0 - 1e-9 || u > u1 + 1e-9)) return
    if (periods.v === null && (v < v0 - 1e-9 || v > v1 + 1e-9)) return
    const p = railSweepFrame(profile, m, u, v).p
    if (length3(sub3(p, add3(o, scale3(w, t)))) > tolerance) return
    if (t < from - tolerance || t > to + tolerance) return
    if (!out.some((x) => Math.abs(x - t) * Math.sqrt(ww) <= tolerance)) {
      out.push(t)
    }
  }
  const triangle = (a: number, b: number, c: number) => {
    const pa = points[a]
    const e1 = sub3(points[b], pa)
    const e2 = sub3(points[c], pa)
    const h = cross3(w, e2)
    const det = dot3(e1, h)
    if (!(Math.abs(det) > 1e-300)) return
    const s = sub3(o, pa)
    const bu = dot3(s, h) / det
    const q = cross3(s, e1)
    const bv = dot3(w, q) / det
    const lo = -CELL_SLACK
    const hi = 1 + CELL_SLACK
    if (bu < lo || bv < lo || bu + bv > hi) return
    const t = dot3(e2, q) / det
    const lerp = (i: 0 | 1) =>
      uv[a][i] + (uv[b][i] - uv[a][i]) * bu + (uv[c][i] - uv[a][i]) * bv
    tryFrom(lerp(0), lerp(1), t)
  }
  for (let i = 0; i + 1 < rows; i++) {
    for (let j = 0; j + 1 < columns; j++) {
      const a = i * columns + j
      const b = a + 1
      const c = a + columns
      const d = c + 1
      triangle(a, b, d)
      triangle(a, d, c)
    }
  }
  return out.sort((x, y) => x - y)
}
