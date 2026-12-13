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
import { surfaceFrame } from "./faceDomains"
import { UV, surfaceParams, surfacePeriods } from "./faceRegions"
import { bsplineDomain } from "./nurbs"
import { sweptCorners, sweptDomain } from "./railSweeps"
import { nurbsSurfaceDomain } from "./nurbsSurfaces"
import type { BrepSurface } from "./solids"

/**
 * A surface as a level set: a value that is its signed distance there (or
 * close to it, an elliptical one's), positive on its outside — a plane's
 * normal side, away from an axis, out of a sphere or a tube, `∂u × ∂v` of a
 * swept one (a general sweep's too) — and its gradient. What a curve is cut by and a point measured
 * against.
 */
export function surfaceLevel(
  s: BrepSurface,
  p: Vec3,
  near?: UV
): { value: number; gradient: Vec3; uv?: UV } {
  switch (s.kind) {
    case "plane":
      return { value: dot3(sub3(p, s.origin), s.normal), gradient: s.normal }
    case "cylinder":
    case "cone": {
      const d = sub3(p, s.kind === "cylinder" ? s.origin : s.apex)
      const y = cross3(s.axis, s.xAxis)
      const x = dot3(d, s.xAxis)
      const yy = dot3(d, y)
      const k = s.ratio
      const rho = Math.hypot(x, yy / k)
      const radial =
        rho > 0
          ? add3(scale3(s.xAxis, x / rho), scale3(y, yy / (k * k * rho)))
          : { x: 0, y: 0, z: 0 }
      if (s.kind === "cylinder") {
        return { value: rho - s.radius, gradient: radial }
      }
      const t = dot3(d, s.axis)
      const norm = Math.hypot(1, s.slope)
      return {
        value: (rho - s.slope * t) / norm,
        gradient: scale3(sub3(radial, scale3(s.axis, s.slope)), 1 / norm),
      }
    }
    case "sphere": {
      const d = sub3(p, s.center)
      const r = length3(d)
      return {
        value: r - s.radius,
        gradient: r > 0 ? scale3(d, 1 / r) : s.axis,
      }
    }
    case "torus": {
      const d = sub3(p, s.center)
      const z = dot3(d, s.axis)
      const w = sub3(d, scale3(s.axis, z))
      const rho = length3(w)
      const out = rho > 0 ? scale3(w, 1 / rho) : s.xAxis
      const a = rho - s.majorRadius
      const q = Math.hypot(a, z)
      return {
        value: q - s.minorRadius,
        gradient: q > 0 ? add3(scale3(out, a / q), scale3(s.axis, z / q)) : out,
      }
    }
    case "extrusion":
    case "revolution": {
      const uv = surfaceParams(s, p)
      const { p: foot, du, dv } = surfaceFrame(s, uv.u, uv.v)
      const n = normalize3(cross3(du, dv)) ?? { x: 0, y: 0, z: 1 }
      const off = sub3(p, foot)
      const along = dot3(off, n)
      // Past an end of an open profile the nearest point is the end, and
      // the offset no normal: the distance itself, never a false zero.
      const t = s.kind === "extrusion" ? uv.u : uv.v
      const c = s.profile
      const ends =
        c.kind === "spline" &&
        surfacePeriods(s)[s.kind === "extrusion" ? "u" : "v"] === null
          ? bsplineDomain(c.curve)
          : null
      if (ends && (t <= ends.start || t >= ends.end)) {
        return { value: (along < 0 ? -1 : 1) * length3(off), gradient: n }
      }
      const corner = atCorner(s, s.kind === "extrusion" ? "u" : "v", uv, off)
      if (corner !== null) return { value: corner, gradient: n }
      return { value: along, gradient: n }
    }
    case "sweep":
    case "nurbs":
    case "pathLoft": {
      // `near`: a point of its close by, whose parameters the search starts from.
      const uv = surfaceParams(s, p, near)
      const { p: foot, du, dv } = surfaceFrame(s, uv.u, uv.v)
      const n = normalize3(cross3(du, dv)) ?? { x: 0, y: 0, z: 1 }
      const off = sub3(p, foot)
      const along = dot3(off, n)
      // Past an end of either parameter, as an extrusion's past its profile's.
      const periods = surfacePeriods(s)
      const domain =
        s.kind === "sweep"
          ? { u: sweptDomain(s.profile), v: s.motion.range }
          : s.kind === "pathLoft"
            ? nurbsSurfaceDomain(s.net)
            : nurbsSurfaceDomain(s.surface)
      const [u0, u1] = domain.u
      const [v0, v1] = domain.v
      const past =
        (periods.u === null && (uv.u <= u0 || uv.u >= u1)) ||
        (periods.v === null && (uv.v <= v0 || uv.v >= v1))
      if (past) {
        return { value: (along < 0 ? -1 : 1) * length3(off), gradient: n, uv }
      }
      const corner = s.kind === "sweep" ? atCorner(s, "u", uv, off) : null
      if (corner !== null) return { value: corner, gradient: n, uv }
      return { value: along, gradient: n, uv }
    }
  }
}

/** Share of the profile's domain within which a point's nearest is taken to be a corner of it. */
const CORNER_NEAR = 1e-6

/** Share of the profile's domain either side of a corner its sides' normals are read at. */
const CORNER_SIDE = 1e-7

/**
 * The level of a point whose nearest on the surface is a corner of its
 * profile (`sweptCorners`), null where it is not: past both sides the offset
 * lies between their normals, and neither alone tells the side. Their sign
 * where they agree; where they do not, the side's the point lies over, short
 * of the corner (the nearer of two), else, outside a corner the surface turns from its normal's side
 * round (the region against its normal the two sides' meet), inside one it
 * turns towards. WHY: read by one side's
 * normal, a point beyond a corner of 135° (where a clamped spline drawn back
 * to its start meets it) came out inside, and a box there was kept twice.
 */
function atCorner(
  s: Extract<BrepSurface, { kind: "extrusion" | "revolution" | "sweep" }>,
  along: "u" | "v",
  uv: UV,
  off: Vec3
): number | null {
  const corners = sweptCorners(s.profile)
  if (corners.length === 0) return null
  const [start, end] = sweptDomain(s.profile)
  const span = end - start
  const period = surfacePeriods(s)[along]
  const t = uv[along]
  const at =
    period === null ? t : start + ((((t - start) % period) + period) % period)
  const near = (c: number) =>
    Math.abs(at - c) <= CORNER_NEAR * span ||
    (period !== null &&
      Math.abs(Math.abs(at - c) - period) <= CORNER_NEAR * span)
  const c = corners.find(near)
  if (c === undefined) return null
  const frame = (x: number) => {
    const w = period === null ? Math.min(end, Math.max(start, x)) : x
    return along === "u" ? surfaceFrame(s, w, uv.v) : surfaceFrame(s, uv.u, w)
  }
  const side = CORNER_SIDE * span
  const before = frame(c === start && period !== null ? end - side : c - side)
  const after = frame(c === end && period !== null ? start + side : c + side)
  const n1 = normalize3(cross3(before.du, before.dv))
  const n2 = normalize3(cross3(after.du, after.dv))
  if (!n1 || !n2) return null
  // Read from the corner, not the foot found, which may lie on either side.
  const foot =
    along === "u" ? surfaceFrame(s, at, uv.v) : surfaceFrame(s, uv.u, at)
  const r = sub3(add3(foot.p, off), frame(c).p)
  const a = dot3(r, n1)
  const b = dot3(r, n2)
  const size = length3(off)
  if (a > 0 === b > 0) return a > 0 ? size : -size
  // Over a side, short of the corner, that side's normal tells, the nearer
  // side's over both: near a sharp tip a point just inside one side has the
  // other's normal against it.
  const into = along === "u" ? before.du : before.dv
  const onward = along === "u" ? after.du : after.dv
  const overFirst = dot3(r, into) <= 0
  const overSecond = dot3(r, onward) >= 0
  if (overFirst && (!overSecond || Math.abs(a) <= Math.abs(b))) {
    return a > 0 ? size : -size
  }
  if (overSecond) return b > 0 ? size : -size
  const convex = dot3(onward, n1) < 0
  return convex ? size : -size
}

/** Whether two surfaces are one, either way round, within `tolerance`. */
export function sameSurface(
  a: BrepSurface,
  b: BrepSurface,
  tolerance: number
): boolean {
  const parallel = (x: Vec3, y: Vec3) =>
    length3(cross3(x, y)) <= 1e-9 && Math.abs(dot3(x, y)) > 0
  const close = (x: Vec3, y: Vec3) => length3(sub3(x, y)) <= tolerance
  const onLine = (p: Vec3, o: Vec3, axis: Vec3) => {
    const d = sub3(p, o)
    return length3(sub3(d, scale3(axis, dot3(d, axis)))) <= tolerance
  }
  // Any surface is one with itself: the pieces of a face cut. WHY every
  // kind: two faces of an extruded spline's side, neighbours after a cut,
  // were measured on the surface's "meeting" with itself, ill-conditioned
  // (6839.45 where it is 6839.41, sweeps and NURBS the only kinds told so).
  if (a === b) return true
  if (a.kind === "plane" && b.kind === "plane") {
    return (
      parallel(a.normal, b.normal) &&
      Math.abs(dot3(sub3(b.origin, a.origin), a.normal)) <= tolerance
    )
  }
  if (a.kind === "cylinder" && b.kind === "cylinder") {
    if (!parallel(a.axis, b.axis) || !onLine(b.origin, a.origin, a.axis)) {
      return false
    }
    if (a.ratio === 1 && b.ratio === 1) {
      return Math.abs(a.radius - b.radius) <= tolerance
    }
    // An elliptical one is the same where its axes are.
    const p = add3(b.origin, scale3(b.xAxis, b.radius))
    const q = add3(
      b.origin,
      scale3(cross3(b.axis, b.xAxis), b.radius * b.ratio)
    )
    return (
      Math.abs(surfaceLevel(a, p).value) <= tolerance &&
      Math.abs(surfaceLevel(a, q).value) <= tolerance &&
      Math.abs(a.radius * a.ratio * a.radius - b.radius * b.ratio * b.radius) <=
        tolerance * (a.radius + b.radius)
    )
  }
  if (a.kind === "cone" && b.kind === "cone") {
    return (
      close(a.apex, b.apex) &&
      dot3(a.axis, b.axis) > 1 - 1e-12 &&
      Math.abs(a.slope - b.slope) <= 1e-9 &&
      a.ratio === 1 &&
      b.ratio === 1
    )
  }
  if (a.kind === "sphere" && b.kind === "sphere") {
    return (
      close(a.center, b.center) && Math.abs(a.radius - b.radius) <= tolerance
    )
  }
  if (a.kind === "torus" && b.kind === "torus") {
    return (
      close(a.center, b.center) &&
      parallel(a.axis, b.axis) &&
      Math.abs(a.majorRadius - b.majorRadius) <= tolerance &&
      Math.abs(a.minorRadius - b.minorRadius) <= tolerance
    )
  }
  return false
}

/** Samples an edge is searched by for where it meets a surface, per turn or per edge. */
const ROOT_SAMPLES = 64

/** Bisections that close in on a crossing. */
const ROOT_STEPS = 100

/** Where between a sample on the surface and the next a crossing hidden by it is sought, as fractions of the way. */
const HIDDEN_PROBES = [1e-6, 1e-4, 1e-2, 0.1, 0.25, 0.5, 0.75]

/**
 * Where a curve meets a surface: the parameters at which the level changes
 * sign, or touches zero (a tangency, the level's least within `tolerance`),
 * between `from` and `to`; `"inside"` when every sample lies on it — an edge
 * of the surface's own. A quartic (a torus) meets a line no more often than
 * the samples tell apart.
 */
export function curveSurfaceHits(
  trace: Pick<EdgeTrace, "point" | "derivative">,
  from: number,
  to: number,
  s: BrepSurface,
  tolerance: number,
  samples = ROOT_SAMPLES
): number[] | "inside" {
  const level = (t: number) => surfaceLevel(s, trace.point(t)).value
  const slope = (t: number) =>
    dot3(surfaceLevel(s, trace.point(t)).gradient, trace.derivative(t))
  const ts = Array.from(
    { length: samples + 1 },
    (_, i) => from + ((to - from) * i) / samples
  )
  const fs = ts.map(level)
  if (fs.every((f) => Math.abs(f) <= tolerance)) return "inside"
  const out: number[] = []
  const push = (t: number) => {
    if (!out.some((x) => Math.abs(x - t) <= 1e-12 * Math.max(1, Math.abs(t)))) {
      out.push(t)
    }
  }
  const flat = (f: number) => Math.abs(f) <= tolerance * 1e-3
  // The crossing between `lo`, where the level is `flo`, and `hi`, where it
  // has the other sign.
  const bisected = (lo: number, flo: number, hi: number): void => {
    for (let step = 0; step < ROOT_STEPS && hi !== lo; step++) {
      const m = (lo + hi) / 2
      const fm = level(m)
      if (fm === 0) {
        lo = hi = m
        break
      }
      if (fm * flo > 0) {
        lo = m
        flo = fm
      } else hi = m
    }
    // A swept surface's level jumps where the nearest point of its
    // profile does, far from it: a sign change there is no crossing.
    const t = (lo + hi) / 2
    if (Math.abs(level(t)) <= tolerance * 100) push(t)
  }
  // WHY: a sample on the surface (an edge's end on it) tells nothing of a
  // crossing between it and the next: two extruded splines from one end
  // that cross again 1.5 from it, less than a sample on, lost the ruling
  // there and their booleans failed (a property's seed). Probed from the
  // zero out, nearest first.
  const hidden = (zero: number, other: number, fOther: number): void => {
    for (const k of HIDDEN_PROBES) {
      const t = zero + (other - zero) * k
      const f = level(t)
      if (!flat(f) && f * fOther < 0) {
        bisected(other, fOther, t)
        return
      }
    }
  }
  for (let i = 0; i <= samples; i++) {
    if (flat(fs[i])) {
      push(ts[i])
      if (i < samples && !flat(fs[i + 1])) hidden(ts[i], ts[i + 1], fs[i + 1])
      continue
    }
    if (i < samples && flat(fs[i + 1])) hidden(ts[i + 1], ts[i], fs[i])
    if (i < samples && fs[i] * fs[i + 1] < 0 && !flat(fs[i + 1])) {
      bisected(ts[i], fs[i], ts[i + 1])
      continue
    }
    // A touch: the level's least magnitude between its neighbours, near zero.
    if (i > 0 && i < samples) {
      const a = Math.abs(fs[i - 1])
      const b = Math.abs(fs[i])
      const c = Math.abs(fs[i + 1])
      if (b <= a && b <= c && fs[i - 1] * fs[i] > 0 && fs[i] * fs[i + 1] > 0) {
        let lo = ts[i - 1]
        let hi = ts[i + 1]
        // WHY where the slope vanishes, not where the level is least: at a
        // touch the level is a square, within its rounding over √ε of the
        // curve, where the slope crosses zero once and squarely (a sweep's
        // leg ending on its arc's torus, where they touch at the tube's
        // bottom: the vertex there 2.8e-7 off, the tube 3.2e-9 off once
        // turned in space; 2.6e-13 now).
        let slo = slope(lo)
        if (slo * slope(hi) < 0) {
          for (let step = 0; step < ROOT_STEPS && hi !== lo; step++) {
            const m = (lo + hi) / 2
            const sm = slope(m)
            if (sm === 0) {
              lo = hi = m
              break
            }
            if (sm * slo > 0) {
              lo = m
              slo = sm
            } else hi = m
          }
        } else {
          for (let step = 0; step < ROOT_STEPS; step++) {
            const m1 = hi - (hi - lo) / GOLDEN
            const m2 = lo + (hi - lo) / GOLDEN
            if (Math.abs(level(m1)) < Math.abs(level(m2))) hi = m2
            else lo = m1
          }
        }
        const t = (lo + hi) / 2
        if (Math.abs(level(t)) <= tolerance) push(t)
      }
    }
  }
  return out.sort((a, b) => (to > from ? a - b : b - a))
}

const GOLDEN = (1 + Math.sqrt(5)) / 2

/**
 * The point the three surfaces share near `seed`, by Newton on their
 * levels; null where two of them meet too nearly tangent there, or it does
 * not settle within `reach` of the seed.
 */
export function onThree(
  surfaces: readonly [BrepSurface, BrepSurface, BrepSurface],
  seed: Vec3,
  reach: number
): Vec3 | null {
  let p = seed
  const near: (UV | undefined)[] = [undefined, undefined, undefined]
  for (let step = 0; step < RELAX_STEPS; step++) {
    const levels = surfaces.map((s, i) => surfaceLevel(s, p, near[i]))
    levels.forEach((l, i) => (near[i] = l.uv))
    const [g0, g1, g2] = levels.map((l) => normalize3(l.gradient))
    if (!g0 || !g1 || !g2) return null
    const rows = levels.map((l) => l.gradient)
    const det = dot3(rows[0], cross3(rows[1], rows[2]))
    // Two of them tangent there: the point slides along their touch.
    if (!(Math.abs(dot3(g0, cross3(g1, g2))) > 1e-6)) return null
    const c0 = cross3(rows[1], rows[2])
    const c1 = cross3(rows[2], rows[0])
    const c2 = cross3(rows[0], rows[1])
    const delta = scale3(
      add3(
        add3(scale3(c0, levels[0].value), scale3(c1, levels[1].value)),
        scale3(c2, levels[2].value)
      ),
      1 / det
    )
    p = sub3(p, delta)
    if (!Number.isFinite(p.x + p.y + p.z)) return null
    if (length3(delta) <= 1e-15 * Math.max(1, length3(p))) break
  }
  if (!(length3(sub3(p, seed)) <= reach)) return null
  // Settled on all three, not left bouncing where a level's value and its
  // gradient disagree (past a swept face's ends).
  return surfaces.every(
    (s, i) => Math.abs(surfaceLevel(s, p, near[i]).value) <= reach * 1e-3
  )
    ? p
    : null
}

/**
 * The point on both surfaces nearest `seed`, where `along · p = sigma`
 * holds too: Newton on the two levels and that plane, which pins a point of
 * their intersection curve by a coordinate along it. Null where the
 * surfaces meet too nearly tangent for it to converge.
 */
export function relaxedOnBoth(
  a: BrepSurface,
  b: BrepSurface,
  seed: Vec3,
  along: Vec3,
  sigma: number,
  near?: { readonly a?: UV; readonly b?: UV }
): { point: Vec3; tangent: Vec3; near: { a?: UV; b?: UV } } | null {
  let p = seed
  // Each step's parameters start the next one's search: a general sweep's
  // or a NURBS's from its seed grid is what costs (MASSPROP reads every
  // meeting's Gauss points through here).
  let nearA = near?.a
  let nearB = near?.b
  for (let step = 0; step < RELAX_STEPS; step++) {
    const la = surfaceLevel(a, p, nearA)
    const lb = surfaceLevel(b, p, nearB)
    nearA = la.uv
    nearB = lb.uv
    const r = [la.value, lb.value, dot3(along, p) - sigma]
    const rows = [la.gradient, lb.gradient, along]
    const det = dot3(rows[0], cross3(rows[1], rows[2]))
    if (!(Math.abs(det) > 1e-12)) return null
    // Cramer's rule on the rows: J δ = r.
    const c0 = cross3(rows[1], rows[2])
    const c1 = cross3(rows[2], rows[0])
    const c2 = cross3(rows[0], rows[1])
    const delta = scale3(
      add3(add3(scale3(c0, r[0]), scale3(c1, r[1])), scale3(c2, r[2])),
      1 / det
    )
    p = sub3(p, delta)
    if (length3(delta) <= 1e-15 * Math.max(1, length3(p))) break
  }
  // The last point's own parameters: the step before it moved it.
  const la = surfaceLevel(a, p, nearA)
  const lb = surfaceLevel(b, p, nearB)
  nearA = la.uv
  nearB = lb.uv
  const tangent = cross3(la.gradient, lb.gradient)
  return { point: p, tangent, near: { a: nearA, b: nearB } }
}

/** Newton converges quadratically from a point of a fitted curve; a few steps do. */
const RELAX_STEPS = 12
