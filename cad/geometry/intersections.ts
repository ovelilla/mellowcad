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
import { V, Vec2 } from "./Vec2"
import { arbitraryAxis } from "./ocs"
import {
  BSplineCurve,
  bsplineDomain,
  bsplinePoint,
  conicArcCurve,
  interpolateCubic,
} from "./nurbs"
import { EdgeTrace, splineFirst } from "./brepCurves"
import {
  MODEL_TOLERANCE,
  PlanarCurve,
  curveClosest,
  curveDerivative,
  curveMeetings,
  curvePoint,
} from "./planarCurves"
import { curveSurfaceHits, surfaceLevel } from "./surfaces"
import { sweptCurvePoint, turnedAbout } from "./faceDomains"
import { FIT, marchedMeeting } from "./surfaceMeetings"
import type { Box3, BrepSurface, SweptCurve } from "./solids"

/**
 * Where two surfaces meet: in closed form where there is one (the brief's
 * phase 4) — a plane with a plane, a cylinder, a cone, a sphere, a torus
 * square to its axis or through it, an extrusion or a revolution square to
 * its axis or through it; surfaces turned round one axis (their meridians
 * meet in circles); surfaces drawn along one way (their sections meet in
 * rulings); two cylinders whose axes meet — and by marching every other pair
 * (`surfaceMeetings.ts`, phase 7d). `"unsupported"` is left for surfaces that
 * lie along each other where they meet.
 */

/**
 * A curve two surfaces meet in: a whole line (`direction` unit), circle or
 * ellipse, or a spline — a conic's arc that does not close (a parabola's, a
 * hyperbola's branch) cut to the box asked about, a profile carried onto a
 * plane, two cylinders' quartic.
 */
export type SpaceCurve =
  | { readonly kind: "line"; readonly origin: Vec3; readonly direction: Vec3 }
  | {
      readonly kind: "circle"
      readonly center: Vec3
      readonly normal: Vec3
      readonly radius: number
      /** Where its angle starts: its vertex, if nothing cuts it. */
      readonly xAxis: Vec3
    }
  | {
      readonly kind: "ellipse"
      readonly center: Vec3
      readonly normal: Vec3
      readonly majorAxis: Vec3
      readonly ratio: number
    }
  | {
      readonly kind: "spline"
      readonly curve: BSplineCurve
      readonly closed: boolean
    }

export type Meeting = SpaceCurve[] | "unsupported" | "unresolved"

/** A space curve's trace on its own parameter, a line's across `box`. */
export function spaceTrace(c: SpaceCurve, box: Box3): EdgeTrace {
  switch (c.kind) {
    case "line": {
      const [t0, t1] = lineSpan(c.origin, c.direction, box)
      return {
        t0,
        t1,
        angular: false,
        point: (t) => add3(c.origin, scale3(c.direction, t)),
        derivative: () => c.direction,
      }
    }
    case "circle":
    case "ellipse": {
      const major =
        c.kind === "circle" ? scale3(c.xAxis, c.radius) : c.majorAxis
      const minor = scale3(
        cross3(c.normal, major),
        c.kind === "circle" ? 1 : c.ratio
      )
      return {
        t0: 0,
        t1: 2 * Math.PI,
        angular: true,
        point: (t) =>
          add3(
            c.center,
            add3(scale3(major, Math.cos(t)), scale3(minor, Math.sin(t)))
          ),
        derivative: (t) =>
          add3(scale3(major, -Math.sin(t)), scale3(minor, Math.cos(t))),
      }
    }
    case "spline": {
      const { start, end } = bsplineDomain(c.curve)
      return {
        t0: start,
        t1: end,
        angular: false,
        point: (t) => bsplinePoint(c.curve, t),
        derivative: (t) => splineFirst(c.curve, t),
      }
    }
  }
}

/** Where a line runs through a box, a little past it. */
function lineSpan(o: Vec3, d: Vec3, box: Box3): [number, number] {
  let lo = -Infinity
  let hi = Infinity
  const size = length3(sub3(box.max, box.min))
  for (const k of ["x", "y", "z"] as const) {
    if (Math.abs(d[k]) < 1e-300) continue
    const a = (box.min[k] - o[k]) / d[k]
    const b = (box.max[k] - o[k]) / d[k]
    lo = Math.max(lo, Math.min(a, b))
    hi = Math.min(hi, Math.max(a, b))
  }
  if (!(lo <= hi)) return [0, 0]
  return [lo - 0.01 * size - 1, hi + 0.01 * size + 1]
}

const TURN = 2 * Math.PI

function parallel(a: Vec3, b: Vec3): boolean {
  return length3(cross3(a, b)) <= 1e-12
}

function square(a: Vec3, b: Vec3): boolean {
  return Math.abs(dot3(a, b)) <= 1e-12
}

function circleOf(center: Vec3, normal: Vec3, radius: number): SpaceCurve {
  return {
    kind: "circle",
    center,
    normal,
    radius,
    xAxis: arbitraryAxis(normal)!.x,
  }
}

/** An ellipse by two conjugate semi-diameters, on its principal axes. */
function ellipseOf(center: Vec3, a: Vec3, b: Vec3): SpaceCurve {
  // The angle at which the diameters turn into the axes: tan 2t = 2a·b / (a² − b²).
  const t = 0.5 * Math.atan2(2 * dot3(a, b), dot3(a, a) - dot3(b, b))
  let p = add3(scale3(a, Math.cos(t)), scale3(b, Math.sin(t)))
  let q = add3(scale3(a, -Math.sin(t)), scale3(b, Math.cos(t)))
  if (length3(q) > length3(p)) [p, q] = [q, p]
  const normal = normalize3(cross3(a, b))!
  const ratio = Math.min(1, length3(q) / length3(p))
  if (ratio >= 1 - 1e-12) return circleOf(center, normal, length3(p))
  return { kind: "ellipse", center, normal, majorAxis: p, ratio }
}

/**
 * The surfaces' meeting near `box` (the faces' boxes' overlap), the
 * model's `tolerance` deciding tangency. Equal surfaces are not asked here.
 * `apart` says of a point where the surfaces touch whether the faces asked
 * about do not touch there (`marchedMeeting`); `reaches`, each face asked
 * about as its edges bound it, where it is a cylinder's
 * ({@link FaceReach}).
 */
export function surfacesMeet(
  a: BrepSurface,
  b: BrepSurface,
  box: Box3,
  tolerance: number,
  apart?: (p: Vec3) => boolean,
  reaches?: readonly [FaceReach | null, FaceReach | null]
): Meeting {
  const closed = closedFormMeets(a, b, box, tolerance, reaches)
  if (closed !== "unsupported") return closed
  let marched = marchedMeeting(a, b, box, tolerance, apart)
  if (marched === "unsupported" || marched === "unresolved") {
    // WHY: a ball whose pole lies on a cone's apex, its axis aslant the
    // cone's, folds both surfaces' parameters at one point and the search
    // for loops refused it (the 7d-13); the meeting is the same on the ball
    // turned about another axis, its pole away from the apex. Not only on
    // the apex: 1e-6 to 1e-3 off it, the march refused as on it.
    const turned = poleOffApex(a, b, tolerance)
    if (turned) {
      const again = marchedMeeting(turned[0], turned[1], box, tolerance, apart)
      if (again !== "unsupported" && again !== "unresolved") marched = again
    }
  }
  if (marched === "unsupported" || marched === "unresolved") return marched
  return marched.map(({ curve, closed }) => ({
    kind: "spline",
    curve,
    closed,
  }))
}

/**
 * Of a sphere and a cone whose apex lies on or near one of the sphere's
 * poles, the same two with the sphere turned about an axis square to its
 * own, its poles away from the cone; null for any other pair. The turn
 * changes only where the sphere's parameters fold, never the surface, so
 * the meeting found is the same one.
 */
function poleOffApex(
  a: BrepSurface,
  b: BrepSurface,
  tolerance: number
): [BrepSurface, BrepSurface] | null {
  const flip = a.kind === "cone" && b.kind === "sphere"
  const [s, c] = flip ? [b, a] : [a, b]
  if (s.kind !== "sphere" || c.kind !== "cone") return null
  // WHY within a tenth of the radius: where the two folds lie apart the
  // turn rescued none of some 500 retries (a second reading's count), each
  // a third of the refusal's time again, and a cone tangent inside the ball
  // 0.021 rad from its pole, its apex far off, refused before, came out
  // 2.5e-9 off at ×0.01.
  const near = Math.max(tolerance, POLE_NEAR * s.radius)
  const onPole = [1, -1].some(
    (k) =>
      length3(sub3(add3(s.center, scale3(s.axis, k * s.radius)), c.apex)) <=
      near
  )
  if (!onPole) return null
  // WHY the axis whose poles lie furthest off the cone: the march cuts its
  // meeting at the turned sphere's poles too, and a cone through one left
  // a vertex there that ACIS has not (the second reading's finding).
  const { x: e1, y: e2 } = arbitraryAxis(s.axis)!
  const half = Math.atan(c.slope)
  let axis = e1
  let best = -Infinity
  for (let k = 0; k < POLE_TURNS; k++) {
    const turn = (Math.PI * k) / POLE_TURNS
    const n = add3(scale3(e1, Math.cos(turn)), scale3(e2, Math.sin(turn)))
    let gap = Infinity
    for (const sign of [1, -1]) {
      const d = normalize3(
        sub3(add3(s.center, scale3(n, sign * s.radius)), c.apex)
      )
      if (!d) continue
      const angle = Math.acos(Math.max(-1, Math.min(1, dot3(d, c.axis))))
      gap = Math.min(
        gap,
        Math.abs(angle - half),
        Math.abs(Math.PI - half - angle)
      )
    }
    if (gap > best) {
      best = gap
      axis = n
    }
  }
  const turned: BrepSurface = { ...s, axis, xAxis: s.axis }
  return flip ? [c, turned] : [turned, c]
}

/** How near a pole, as a share of the sphere's radius, a cone's apex has {@link poleOffApex} turn the sphere. */
const POLE_NEAR = 0.1

/** Axes square to a sphere's own tried by {@link poleOffApex}, half a turn apart in all. */
const POLE_TURNS = 8

/** The meeting where it has a closed form; `"unsupported"` where it has none here. */
function closedFormMeets(
  a: BrepSurface,
  b: BrepSurface,
  box: Box3,
  tolerance: number,
  reaches?: readonly [FaceReach | null, FaceReach | null]
): Meeting {
  if (a.kind === "plane") return planeMeets(a, b, box, tolerance, reaches?.[1])
  if (b.kind === "plane") return planeMeets(b, a, box, tolerance, reaches?.[0])
  const [torus, cylinder] =
    a.kind === "torus" && b.kind === "cylinder"
      ? [a, b]
      : b.kind === "torus" && a.kind === "cylinder"
        ? [b, a]
        : [null, null]
  if (torus && cylinder) {
    const touch =
      meridianTouch(torus, cylinder, tolerance) ??
      radialTouch(torus, cylinder, tolerance)
    if (touch) return touch
  }
  const axial = coaxialMeets(a, b, box, tolerance)
  if (axial !== null) return axial
  const ruled = parallelMeets(a, b, box, tolerance)
  if (ruled !== null) return ruled
  if (a.kind === "cylinder" && b.kind === "cylinder") {
    return cylindersMeet(a, b, tolerance)
  }
  return "unsupported"
}

type Plane = Extract<BrepSurface, { kind: "plane" }>

/**
 * A cylinder's face as its own edges bound it: `along`, how far along its
 * axis it runs from its surface's origin, and `beyond`, how far past a
 * plane its boundary reaches. WHY beside the box: a face's box is padded by
 * a share of its size for what bulges between its samples, and a plane
 * tilted 3e-5 rad that enters a bar 0.05 long by 7.5e-7 enters its box, 0.4
 * long, by 6e-6; and a face cut aslant ends, on the side the plane grazes,
 * short of where its box does: read as cuts where AutoCAD's tangency
 * leaves the solid whole (`planeCylinder`).
 */
export interface FaceReach {
  readonly along: readonly [number, number]
  readonly beyond: (origin: Vec3, normal: Vec3) => number
}

function planeMeets(
  p: Plane,
  s: BrepSurface,
  box: Box3,
  tolerance: number,
  reach?: FaceReach | null
): Meeting {
  const n = p.normal
  switch (s.kind) {
    case "plane": {
      const d = cross3(n, s.normal)
      const size = length3(d)
      if (size <= 1e-12) return []
      const dir = scale3(d, 1 / size)
      // The point of both nearest the first's origin.
      const c1 = dot3(n, p.origin)
      const c2 = dot3(s.normal, s.origin)
      const k = dot3(n, s.normal)
      const det = 1 - k * k
      const origin = add3(
        scale3(n, (c1 - k * c2) / det),
        scale3(s.normal, (c2 - k * c1) / det)
      )
      return [{ kind: "line", origin, direction: dir }]
    }
    case "sphere": {
      const h = dot3(sub3(s.center, p.origin), n)
      const r2 = s.radius * s.radius - h * h
      if (r2 <= tolerance * tolerance || Math.sqrt(r2) <= tolerance) return []
      return [circleOf(sub3(s.center, scale3(n, h)), n, Math.sqrt(r2))]
    }
    case "cylinder":
    case "cone":
      return planeQuadric(p, s, box, tolerance, reach)
    case "torus": {
      const h = dot3(sub3(p.origin, s.center), s.axis)
      if (parallel(n, s.axis)) {
        const rest = s.minorRadius * s.minorRadius - h * h
        if (rest <= 0 || Math.sqrt(rest) <= tolerance) return []
        const at = add3(s.center, scale3(s.axis, h))
        return [
          s.majorRadius + Math.sqrt(rest),
          s.majorRadius - Math.sqrt(rest),
        ]
          .filter((rho) => rho > tolerance)
          .map((rho) => circleOf(at, s.axis, rho))
      }
      const off = dot3(sub3(s.center, p.origin), n)
      if (square(n, s.axis) && Math.abs(off) <= tolerance) {
        const w = normalize3(cross3(n, s.axis))!
        return [1, -1].map((k) =>
          circleOf(
            add3(s.center, scale3(w, k * s.majorRadius)),
            n,
            s.minorRadius
          )
        )
      }
      return "unsupported"
    }
    case "extrusion": {
      const along = dot3(n, s.direction)
      const c = dot3(n, p.origin)
      // Along the plane within the tolerance over the box: its rulings, as
      // the profile carried onto it would run off to where `along` sends it.
      const reach = length3(sub3(box.max, box.min))
      if (Math.abs(along) * reach > tolerance) {
        // The profile carried along the direction onto the plane: affine.
        const onto = (x: Vec3) =>
          sub3(x, scale3(s.direction, (dot3(n, x) - c) / along))
        const linear = (x: Vec3) =>
          sub3(x, scale3(s.direction, dot3(n, x) / along))
        return [carried(s.profile, onto, linear)]
      }
      return rulings(s.profile, p, s.direction, tolerance)
    }
    case "revolution": {
      if (parallel(n, s.axis)) {
        const level = dot3(sub3(p.origin, s.origin), s.axis)
        const trace = profileTrace(s.profile)
        const hits = curveSurfaceHits(trace, trace.t0, trace.t1, p, tolerance)
        if (hits === "inside") return "unsupported"
        const out: SpaceCurve[] = []
        for (const t of hits) {
          const q = sub3(trace.point(t), s.origin)
          const rho = length3(sub3(q, scale3(s.axis, dot3(q, s.axis))))
          if (rho > tolerance) {
            out.push(
              circleOf(add3(s.origin, scale3(s.axis, level)), s.axis, rho)
            )
          }
        }
        return out
      }
      const off = dot3(sub3(s.origin, p.origin), n)
      if (square(n, s.axis) && Math.abs(off) <= tolerance) {
        const out = profileOut(s.profile, s.origin, s.axis)
        const w = normalize3(cross3(n, s.axis))!
        const turn = Math.atan2(dot3(cross3(out, w), s.axis), dot3(out, w))
        return [turn, turn + Math.PI].map((angle) =>
          carried(
            s.profile,
            (x) => turnedAbout(x, s.origin, s.axis, angle),
            (x) =>
              sub3(
                turnedAbout(add3(s.origin, x), s.origin, s.axis, angle),
                s.origin
              )
          )
        )
      }
      return "unsupported"
    }
    case "sweep":
    case "nurbs":
    case "pathLoft":
      // No closed form: marched (`surfaceMeetings.ts`).
      return "unsupported"
  }
}

/** The way out from a revolution's axis to its profile's half-plane. */
function profileOut(profile: SweptCurve, origin: Vec3, axis: Vec3): Vec3 {
  const t = profileTrace(profile)
  let best: Vec3 = arbitraryAxis(axis)!.x
  let reach = 0
  for (let k = 0; k <= 16; k++) {
    const q = sub3(t.point(t.t0 + ((t.t1 - t.t0) * k) / 16), origin)
    const w = sub3(q, scale3(axis, dot3(q, axis)))
    if (length3(w) > reach) {
      reach = length3(w)
      best = scale3(w, 1 / reach)
    }
  }
  // Taken off the axis again, as `revolutionOut` in faceRegions.ts: far
  // along the axis the subtraction leaves the way out short of square.
  const square = sub3(best, scale3(axis, dot3(best, axis)))
  return scale3(square, 1 / length3(square))
}

function profileTrace(c: SweptCurve): EdgeTrace {
  if (c.kind === "ellipse") {
    return {
      t0: 0,
      t1: TURN,
      angular: true,
      point: (t) => sweptCurvePoint(c, t),
      derivative: (t) =>
        add3(
          scale3(c.majorAxis, -Math.sin(t)),
          scale3(c.minorAxis, Math.cos(t))
        ),
    }
  }
  const { start, end } = bsplineDomain(c.curve)
  return {
    t0: start,
    t1: end,
    angular: false,
    point: (t) => bsplinePoint(c.curve, t),
    derivative: (t) => splineFirst(c.curve, t),
  }
}

/** A profile through an affine map (`linear` its linear part): an ellipse's diameters, a spline's points. */
function carried(
  c: SweptCurve,
  map: (p: Vec3) => Vec3,
  linear: (v: Vec3) => Vec3
): SpaceCurve {
  if (c.kind === "ellipse") {
    return ellipseOf(map(c.center), linear(c.majorAxis), linear(c.minorAxis))
  }
  const curve = { ...c.curve, controlPoints: c.curve.controlPoints.map(map) }
  const { start, end } = bsplineDomain(curve)
  const closed =
    length3(sub3(bsplinePoint(curve, start), bsplinePoint(curve, end))) <=
    1e-9 * Math.max(1, ...curve.controlPoints.map(length3))
  return { kind: "spline", curve, closed }
}

/** The lines along `direction` through where the profile crosses the plane. */
function rulings(
  profile: SweptCurve,
  p: Plane,
  direction: Vec3,
  tolerance: number
): Meeting {
  const trace = profileTrace(profile)
  const hits = curveSurfaceHits(trace, trace.t0, trace.t1, p, tolerance)
  if (hits === "inside") return "unsupported"
  const out: SpaceCurve[] = []
  for (const t of hits) {
    const q = trace.point(t)
    if (
      out.some(
        (c) => c.kind === "line" && length3(sub3(c.origin, q)) <= tolerance
      )
    )
      continue
    out.push({ kind: "line", origin: q, direction })
  }
  return out
}

type Quadric = Extract<BrepSurface, { kind: "cylinder" | "cone" }>

/** A cylinder's or a cone's equation, `x² + (y/k)² − r²` or `− (s t)²`, at a point. */
function quadricValue(s: Quadric, p: Vec3): number {
  const d = sub3(p, s.kind === "cylinder" ? s.origin : s.apex)
  const y = cross3(s.axis, s.xAxis)
  const x = dot3(d, s.xAxis)
  const yy = dot3(d, y) / s.ratio
  const r = s.kind === "cylinder" ? s.radius : s.slope * dot3(d, s.axis)
  return x * x + yy * yy - r * r
}

/**
 * A plane through a cylinder or a cone: square to its axis a circle or an
 * ellipse; along a cylinder's, its rulings; through a cone's apex, the lines
 * it holds there; any other way the conic its equation leaves in the plane —
 * an ellipse, or a parabola's or a hyperbola's arcs across the box, as
 * rational quadratic splines. A cone's other nappe is the equation's, not the
 * surface's: the faces' own test leaves what lies there out.
 */
function planeQuadric(
  p: Plane,
  s: Quadric,
  box: Box3,
  tolerance: number,
  reach?: FaceReach | null
): Meeting {
  const n = p.normal
  const base = s.kind === "cylinder" ? s.origin : s.apex
  const y = cross3(s.axis, s.xAxis)
  if (parallel(n, s.axis)) {
    const h = dot3(sub3(p.origin, base), s.axis)
    const r = s.kind === "cylinder" ? s.radius : s.slope * h
    if (!(r > tolerance)) return []
    const at = add3(base, scale3(s.axis, h))
    return [ellipseOf(at, scale3(s.xAxis, r), scale3(y, r * s.ratio))]
  }
  if (s.kind === "cylinder") {
    return planeCylinder(p, s, box, tolerance, reach)
  }
  const axes = arbitraryAxis(n)!
  const size = Math.max(1, length3(sub3(box.max, box.min)))
  const o = add3(
    p.origin,
    add3(
      scale3(axes.x, dot3(sub3(base, p.origin), axes.x)),
      scale3(axes.y, dot3(sub3(base, p.origin), axes.y))
    )
  )
  const at = (u: number, v: number) =>
    add3(o, add3(scale3(axes.x, u * size), scale3(axes.y, v * size)))
  const Q = (u: number, v: number) => quadricValue(s, at(u, v)) / (size * size)
  // Its restriction to the plane is a quadratic in (u, v): six values fix it.
  const f = Q(0, 0)
  const a = (Q(1, 0) + Q(-1, 0)) / 2 - f
  const dx = (Q(1, 0) - Q(-1, 0)) / 4
  const c = (Q(0, 1) + Q(0, -1)) / 2 - f
  const ey = (Q(0, 1) - Q(0, -1)) / 4
  const b = (Q(1, 1) - a - c - 2 * dx - 2 * ey - f) / 2
  const to3 = (q: Vec2) => at(q.x, q.y)
  const vec3 = (q: Vec2) =>
    add3(scale3(axes.x, q.x * size), scale3(axes.y, q.y * size))
  const tol = tolerance / size
  return conicCurves(a, b, c, dx, ey, f, tol).map((curve) =>
    lift(curve, to3, vec3, n)
  )
}

/**
 * How many times the box's reach a plane's ellipse on a cylinder may be long
 * and still be taken whole: its points are sums of terms that long, and lose
 * that many times the coordinates' rounding (a plane 3e-7 rad off the axis
 * meets it 1e7 out, and a section through its ellipse came 8e-8 off).
 * Beyond, its arcs within the box.
 */
const ELLIPSE_SPAN = 1e3

/** Heights along a cylinder's axis where a plane's cut is checked to run straight. */
const CHORD_CHECKS = 4

/**
 * A plane through a cylinder, not square to its axis, by the cylinder's own
 * parameters, in closed form: the point at `θ` round the axis lies at the
 * height `h(θ) = (n·(o − base) − r R cos(θ − ψ)) / n·a` up it, an ellipse
 * whose conjugate semi-diameters are `r X − r (nX / n·a) a` and
 * `k r Y − k r (nY / n·a) a` about where the plane meets the axis: whole,
 * unless far longer than the box ({@link ELLIPSE_SPAN}), then its arcs within
 * the box's reach along the axis, as rational quadratics whose points are
 * taken there; and
 * where those arcs bow from their chords less than the coordinates' own
 * rounding, the chords. A plane along the axis: its rulings, where the
 * section's line crosses the section, one where it touches it within the
 * tolerance. WHY not the conic of a quadratic fitted in the plane: its
 * degenerate branches depended on where the fit's frame lay (a plane 1e-6 rad
 * off the axis read as lines 3.3e-6 off the cylinder from a frame half the
 * piece up, as its parabola from the foot), a frame far from the box (a piece
 * cut from a cylinder 1e4 long) fitted it 6e-3 off, and lines or a parabola
 * within the tolerance of the arms put a section's area 1e-8 to 1e-6 off (the
 * 7d-13's point 2).
 */
function planeCylinder(
  p: Plane,
  s: Extract<Quadric, { kind: "cylinder" }>,
  box: Box3,
  tolerance: number,
  own?: FaceReach | null
): SpaceCurve[] {
  const n = p.normal
  const a = s.axis
  const X = s.xAxis
  const Y = cross3(a, X)
  const { radius: r, ratio: k } = s
  // WHY: two bars whose axes lie 5e-9 rad apart reach here with the point
  // where they cross at NaN (`cylindersMeet`), which the fitted conic read
  // as nothing and the closed form turned into curves of NaN.
  if (
    ![p.origin, n, s.origin, a, X].every(
      (v) =>
        Number.isFinite(v.x) && Number.isFinite(v.y) && Number.isFinite(v.z)
    )
  ) {
    return []
  }
  const nX = dot3(n, X)
  const nY = dot3(n, Y)
  const na = dot3(n, a)
  // Heights from the point of the axis nearest the box's middle.
  const middle = scale3(add3(box.min, box.max), 0.5)
  const base = add3(s.origin, scale3(a, dot3(sub3(middle, s.origin), a)))
  const level = dot3(sub3(p.origin, base), n)
  const reach = Math.max(
    ...boxCorners3(box).map((c) => Math.abs(dot3(sub3(c, base), a)))
  )
  const R = Math.hypot(nX, k * nY)
  const psi = Math.atan2(k * nY, nX)
  const at = (h: number, theta: number) =>
    add3(
      base,
      add3(
        scale3(a, h),
        add3(scale3(X, r * Math.cos(theta)), scale3(Y, k * r * Math.sin(theta)))
      )
    )
  const across = Math.hypot(nX, nY)
  // How far the plane's line lies outside the section at `h` (inside,
  // below nought).
  const gapAt = (h: number) =>
    ((Math.abs((level - h * na) / r) - R) * r) / across
  // How deep the plane may enter and only touch. WHY the model's own
  // tolerance, not the box's, which grows with the coordinates: AutoCAD's
  // tangency is 1e-6 wherever the solid lies. A plane 9e-7 inside a
  // cylinder of 3, a sliver 4.6e-3 wide, `Slicing plane does not intersect
  // the selected solid`, at the origin and 1e5 from it; 1.05e-6 inside it
  // is cut, and at 1e-6 itself SECTION leaves a region and SLICE says that
  // (slice/s14–s26). Outside, apart is past the box's tolerance, as the
  // boolean reads the faces there.
  const touch = Math.min(tolerance, MODEL_TOLERANCE)
  // Read over the face's own reach, where the box's is longer
  // ({@link FaceReach}).
  const shift = dot3(sub3(base, s.origin), a)
  const low = own ? Math.max(-reach, own.along[0] - shift) : -reach
  const high = own ? Math.min(reach, own.along[1] - shift) : reach
  const [from, to] = low <= high ? [low, high] : [-reach, reach]
  const ends = [gapAt(from), gapAt(to)]
  // How deep the plane enters: past it from the axis' side, the face's own
  // boundary's most; without the face, the section's at those ends, as deep
  // as it is wide where the plane passes through the axis between them.
  const deepest = own
    ? -own.beyond(p.origin, level >= 0 ? n : scale3(n, -1))
    : (level - from * na) * (level - to * na) < 0
      ? (-R * r) / across
      : Math.min(...ends)
  if (deepest >= -touch) {
    // Never deeper than a touch within the face: the ruling it touches,
    // where it keeps within a touch of the side all along; apart for a
    // stretch, nothing. WHY not the arc of its ellipse there: a sliver
    // under the tolerance bounds nothing the boolean can part, and a plane
    // tilted 1e-8 rad that left a bar of 200 whole and exact was refused
    // (a second reading's finding).
    if (Math.max(...ends) > tolerance) return []
    return [
      {
        kind: "line",
        origin: at(0, level >= 0 ? psi : psi + Math.PI),
        direction: a,
      },
    ]
  }
  // The section's crossings at `h`: two, or one where the line passes
  // within the tolerance outside the section or a touch inside it.
  const crossings = (h: number): number[] => {
    const c = (level - h * na) / r
    const gap = gapAt(h)
    if (gap > tolerance) return []
    if (gap >= -touch) return [c >= 0 ? psi : psi + Math.PI]
    const d = Math.acos(Math.max(-1, Math.min(1, c / R)))
    return [psi - d, psi + d]
  }
  // The chords from the box's foot to its top, where the runs bow from
  // them no more than the coordinates' rounding.
  const wide = r * Math.max(1, k)
  const rounding = 64 * Number.EPSILON * (Math.max(reach, wide) + length3(base))
  // What a crossing's own angle is out by: its cosine's last bits, over
  // its sine. WHY: a plane 3e-7 of the radius inside the flat side of an
  // elliptic bar, its normal 6e-17 off square to the axis (a quarter turn's
  // cosine), crosses at 6e-4 rad, where those bits move the point 5e-10 at
  // x1000, past the rounding: read as bowed, its arcs were taken, and the
  // cut refused (a third reading's finding).
  const slackAt = (h: number) => {
    const c = (level - h * na) / (r * R)
    const sine = Math.sqrt(Math.max(0, 1 - c * c))
    return sine > 0 ? (8 * Number.EPSILON * wide) / sine : 0
  }
  const foot = crossings(-reach)
  const top = crossings(reach)
  if (foot.length > 0 && foot.length === top.length) {
    const runs = foot.map((phi, i) => ({
      from: at(-reach, phi),
      to: at(reach, top[i]),
    }))
    const straight = runs.every((run, i) => {
      const dir = normalize3(sub3(run.to, run.from))
      if (!dir) return false
      for (let j = 1; j < CHORD_CHECKS; j++) {
        const h = -reach + (2 * reach * j) / CHORD_CHECKS
        const here = crossings(h)
        if (here.length !== foot.length) return false
        const q = sub3(at(h, here[i]), run.from)
        const off = sub3(q, scale3(dir, dot3(q, dir)))
        if (length3(off) > rounding + slackAt(h)) return false
      }
      return true
    })
    if (straight || na === 0) {
      return runs.map((run) => ({
        kind: "line" as const,
        origin: run.from,
        direction: normalize3(sub3(run.to, run.from)) ?? a,
      }))
    }
  }
  if (na === 0) return []
  // `cos(θ − ψ)` over the box's reach along the axis.
  const lo = (level - reach * Math.abs(na)) / (r * R)
  const hi = (level + reach * Math.abs(na)) / (r * R)
  if (lo > 1 || hi < -1) return []
  if (
    (lo <= -1 && hi >= 1) ||
    wide <= ELLIPSE_SPAN * Math.abs(na) * Math.max(reach, wide)
  ) {
    const centre = add3(base, scale3(a, level / na))
    return [
      ellipseOf(
        centre,
        sub3(scale3(X, r), scale3(a, (r * nX) / na)),
        sub3(scale3(Y, k * r), scale3(a, (k * r * nY) / na))
      ),
    ]
  }
  const point = (theta: number) =>
    at((level - r * R * Math.cos(theta - psi)) / na, theta)
  const near = Math.acos(Math.min(1, hi))
  const far = Math.acos(Math.max(-1, lo))
  const spans: [number, number][] =
    hi >= 1
      ? [[-far, far]]
      : lo <= -1
        ? [[near, 2 * Math.PI - near]]
        : [
            [near, far],
            [-far, -near],
          ]
  return spans.map(([from, to]) => {
    const pieces = Math.max(1, Math.ceil((to - from) / (Math.PI / 2)))
    const step = (to - from) / pieces
    const w = Math.cos(step / 2)
    const controlPoints: Vec3[] = [point(psi + from)]
    const weights = [1]
    const knots = [0, 0, 0]
    for (let i = 0; i < pieces; i++) {
      const t0 = psi + from + step * i
      const ends = [controlPoints[controlPoints.length - 1], point(t0 + step)]
      const mid = point(t0 + step / 2)
      // The span's middle `(P0 + 2w P1 + P2) / (2 + 2w)` is the arc's.
      const p1 = scale3(
        sub3(scale3(mid, 2 + 2 * w), add3(ends[0], ends[1])),
        1 / (2 * w)
      )
      controlPoints.push(p1, ends[1])
      weights.push(w, 1)
      if (i > 0) knots.push(i, i)
    }
    knots.push(pieces, pieces, pieces)
    return {
      kind: "spline" as const,
      curve: { degree: 2, knots, controlPoints, weights },
      closed: false,
    }
  })
}

/** A box's eight corners. */
function boxCorners3(box: Box3): Vec3[] {
  const out: Vec3[] = []
  for (const x of [box.min.x, box.max.x]) {
    for (const y of [box.min.y, box.max.y]) {
      for (const z of [box.min.z, box.max.z]) out.push({ x, y, z })
    }
  }
  return out
}

/** A conic of the plane's own coordinates, before it is carried into space. */
type FlatConic =
  | {
      readonly kind: "ellipse"
      readonly center: Vec2
      readonly a: Vec2
      readonly b: Vec2
    }
  | { readonly kind: "line"; readonly origin: Vec2; readonly direction: Vec2 }
  | {
      readonly kind: "spline"
      readonly points: Vec2[]
      readonly weights: number[]
    }

function lift(
  c: FlatConic,
  to3: (q: Vec2) => Vec3,
  vec3: (q: Vec2) => Vec3,
  normal: Vec3
): SpaceCurve {
  void normal
  switch (c.kind) {
    case "ellipse":
      return ellipseOf(to3(c.center), vec3(c.a), vec3(c.b))
    case "line":
      return {
        kind: "line",
        origin: to3(c.origin),
        direction: normalize3(vec3(c.direction))!,
      }
    case "spline": {
      const spans = (c.points.length - 1) / 2
      const knots = [0, 0, 0]
      for (let i = 1; i < spans; i++) knots.push(i, i)
      knots.push(spans, spans, spans)
      return {
        kind: "spline",
        curve: {
          degree: 2,
          knots,
          controlPoints: c.points.map(to3),
          weights: c.weights,
        },
        closed: false,
      }
    }
  }
}

/** How far a hyperbola's or a parabola's arcs are drawn, the box's own size being 1. */
const CONIC_REACH = 2

/**
 * The real curves of `a u² + 2b uv + c v² + 2d u + 2e v + f = 0`, its
 * coefficients scaled so the box is about a unit: an ellipse; a hyperbola's
 * two branches or its two lines; a parabola, or its parallel lines; nothing
 * where it is imaginary or a single touching point.
 */
function conicCurves(
  a: number,
  b: number,
  c: number,
  d: number,
  e: number,
  f: number,
  tolerance: number
): FlatConic[] {
  const scale = Math.max(Math.abs(a), Math.abs(b), Math.abs(c))
  if (!(scale > 0)) return []
  ;[a, b, c, d, e, f] = [a, b, c, d, e, f].map((x) => x / scale)
  // The quadratic form's axes: eigenvalues λ1 ≥ λ2 along v1, v2.
  const mean = (a + c) / 2
  const spread = Math.hypot((a - c) / 2, b)
  const l1 = mean + spread
  const l2 = mean - spread
  const angle = 0.5 * Math.atan2(2 * b, a - c)
  const v1 = { x: Math.cos(angle), y: Math.sin(angle) }
  const v2 = { x: -v1.y, y: v1.x }
  const det = l1 * l2
  if (Math.abs(det) > 1e-10) {
    const cu = (-d * c + e * b) / (a * c - b * b)
    const cv = (-a * e + b * d) / (a * c - b * b)
    const center = { x: cu, y: cv }
    const f0 = f + d * cu + e * cv
    if (det > 0) {
      if (Math.abs(f0) <= tolerance * Math.abs(l1)) return []
      if (f0 * l1 > 0) return []
      const ra = Math.sqrt(-f0 / l1)
      const rb = Math.sqrt(-f0 / l2)
      return [
        {
          kind: "ellipse",
          center,
          a: { x: v1.x * ra, y: v1.y * ra },
          b: { x: v2.x * rb, y: v2.y * rb },
        },
      ]
    }
    if (Math.abs(f0) <= tolerance * tolerance) {
      // Two lines through the centre, where λ1 x² + λ2 y² = 0.
      const k = Math.sqrt(-l1 / l2)
      return [1, -1].map((s) => ({
        kind: "line" as const,
        origin: center,
        direction: {
          x: v1.x + s * k * v2.x,
          y: v1.y + s * k * v2.y,
        },
      }))
    }
    // A hyperbola, its branches opening along the axis whose term f0 opposes.
    const [p, q, lp, lq] = f0 * l1 < 0 ? [v1, v2, l1, l2] : [v2, v1, l2, l1]
    const ra = Math.sqrt(-f0 / lp)
    const rb = Math.sqrt(f0 / lq)
    const reach = Math.asinh(CONIC_REACH / Math.min(ra, rb)) + 1
    return [1, -1].map((side) =>
      hyperbolaArc(center, scale2(p, side * ra), scale2(q, rb), reach)
    )
  }
  // A parabola: one eigenvalue vanishes, along w; x along the other.
  const [x, w, lx] = Math.abs(l1) >= Math.abs(l2) ? [v1, v2, l1] : [v2, v1, l2]
  const dx = d * x.x + e * x.y
  const dw = d * w.x + e * w.y
  if (Math.abs(dw) <= tolerance) {
    // Parallel lines: lx s² + 2 dx s + f = 0.
    const disc = dx * dx - lx * f
    if (disc < 0) return []
    const roots =
      disc <= tolerance * tolerance
        ? [-dx / lx]
        : [(-dx + Math.sqrt(disc)) / lx, (-dx - Math.sqrt(disc)) / lx]
    return roots.map((s) => ({
      kind: "line" as const,
      origin: { x: x.x * s, y: x.y * s },
      direction: w,
    }))
  }
  // t = −(lx s² + 2 dx s + f) / (2 dw) along w, s along x.
  const vertex = -dx / lx
  const at = (s: number) => {
    const t = -(lx * s * s + 2 * dx * s + f) / (2 * dw)
    return { x: x.x * s + w.x * t, y: x.y * s + w.y * t }
  }
  const slope = (s: number) => -(2 * lx * s + 2 * dx) / (2 * dw)
  const spans = 8
  const lo = vertex - CONIC_REACH * 2
  const hi = vertex + CONIC_REACH * 2
  const points: Vec2[] = [at(lo)]
  const weights = [1]
  for (let i = 0; i < spans; i++) {
    const s0 = lo + ((hi - lo) * i) / spans
    const s1 = lo + ((hi - lo) * (i + 1)) / spans
    const m = (s0 + s1) / 2
    // The tangents' meeting over the middle: t(s0) + t′(s0)(m − s0).
    const t0 = -(lx * s0 * s0 + 2 * dx * s0 + f) / (2 * dw)
    const tm = t0 + slope(s0) * (m - s0)
    points.push({ x: x.x * m + w.x * tm, y: x.y * m + w.y * tm }, at(s1))
    weights.push(1, 1)
  }
  return [{ kind: "spline", points, weights }]
}

function scale2(v: Vec2, k: number): Vec2 {
  return { x: v.x * k, y: v.y * k }
}

/**
 * The branch `center + a cosh τ + b sinh τ` for |τ| ≤ `reach`, as rational
 * quadratic spans: each span's middle point the tangents' meeting,
 * `(a cosh m + b sinh m) / cosh h`, of weight `cosh h`.
 */
function hyperbolaArc(
  center: Vec2,
  a: Vec2,
  b: Vec2,
  reach: number
): FlatConic {
  const spans = Math.max(4, Math.ceil((2 * reach) / 0.5))
  const step = (2 * reach) / spans
  const h = step / 2
  const at = (t: number, k: number) => ({
    x: center.x + k * (a.x * Math.cosh(t) + b.x * Math.sinh(t)),
    y: center.y + k * (a.y * Math.cosh(t) + b.y * Math.sinh(t)),
  })
  const toCenter = (q: Vec2) => ({ x: q.x - center.x, y: q.y - center.y })
  void toCenter
  const points: Vec2[] = [at(-reach, 1)]
  const weights = [1]
  for (let i = 0; i < spans; i++) {
    const m = -reach + step * (i + 0.5)
    const mid = at(m, 1 / Math.cosh(h))
    // `at(m, k)` scales the offset from the centre, not the point.
    const p = {
      x: center.x + (mid.x - center.x),
      y: center.y + (mid.y - center.y),
    }
    points.push(p, at(-reach + step * (i + 1), 1))
    weights.push(Math.cosh(h), 1)
  }
  return { kind: "spline", points, weights }
}

/** A surface's axis, when it is one turned round a line: a sphere's is any through its centre. */
function turnedAxis(
  s: BrepSurface
): { origin: Vec3; axis: Vec3 } | "any" | null {
  switch (s.kind) {
    case "cylinder":
      return s.ratio === 1 ? { origin: s.origin, axis: s.axis } : null
    case "cone":
      return s.ratio === 1 ? { origin: s.apex, axis: s.axis } : null
    case "torus":
      return { origin: s.center, axis: s.axis }
    case "revolution":
      return { origin: s.origin, axis: s.axis }
    case "sphere":
      return "any"
    default:
      return null
  }
}

/**
 * Two surfaces turned round one axis meet in circles: their meridians, in
 * the half-plane of `(ρ, h)` off the axis, meet where the circles lie (a
 * sphere's axis is any through its centre). Null when they share no axis.
 */
function coaxialMeets(
  a: BrepSurface,
  b: BrepSurface,
  box: Box3,
  tolerance: number
): Meeting | null {
  let ax = turnedAxis(a)
  let bx = turnedAxis(b)
  if (ax === null || bx === null) return null
  if (ax === "any" && bx === "any") {
    const s1 = a as Extract<BrepSurface, { kind: "sphere" }>
    const s2 = b as Extract<BrepSurface, { kind: "sphere" }>
    const d = sub3(s2.center, s1.center)
    const axis = normalize3(d)
    if (!axis) return []
    ax = bx = { origin: s1.center, axis }
  } else if (ax === "any") {
    const s1 = a as Extract<BrepSurface, { kind: "sphere" }>
    const other = bx as { origin: Vec3; axis: Vec3 }
    if (!onAxis(s1.center, other, tolerance)) return null
    ax = other
  } else if (bx === "any") {
    const s2 = b as Extract<BrepSurface, { kind: "sphere" }>
    if (!onAxis(s2.center, ax, tolerance)) return null
    bx = ax
  }
  const one = ax as { origin: Vec3; axis: Vec3 }
  const two = bx as { origin: Vec3; axis: Vec3 }
  if (!parallel(one.axis, two.axis) || !onAxis(two.origin, one, tolerance)) {
    return null
  }
  const frame = { origin: one.origin, axis: one.axis }
  const out = arbitraryAxis(frame.axis)!.x
  const reach = length3(sub3(box.max, box.min)) + 1
  const centre = (box.min.x + box.max.x) / 2
  void centre
  const middle = scale3(add3(box.min, box.max), 0.5)
  const hMid = dot3(sub3(middle, frame.origin), frame.axis)
  const ma = meridian(a, frame, out, hMid, reach)
  const mb = meridian(b, frame, out, hMid, reach)
  if (ma === null || mb === null) return "unsupported"
  const circles: SpaceCurve[] = []
  for (const ca of ma) {
    for (const cb of mb) {
      const { meetings, overlaps } = curveMeetings(ca, cb)
      // Two splines' meridians sharing a stretch: the revolutions lie on
      // each other along it (`partlyLying`), and meet at its ends besides.
      if (
        overlaps.length > 0 &&
        (ca.kind !== "spline" ||
          cb.kind !== "spline" ||
          axesApart(a, b, box) === null)
      ) {
        return "unsupported"
      }
      for (const s of [
        ...meetings.map((m) => m.s),
        ...overlaps.flatMap((o) => [o.s0, o.s1]),
        ...overlaps.flatMap((o) =>
          overlapCrossings(ca, cb, o.s0, o.s1, CROSS_FLOOR * tolerance)
        ),
      ]) {
        const q = curvePoint(ca, s)
        if (!(q.x > tolerance)) continue
        if (
          circles.some(
            (c) =>
              c.kind === "circle" &&
              Math.abs(c.radius - q.x) <= tolerance &&
              length3(
                sub3(c.center, add3(frame.origin, scale3(frame.axis, q.y)))
              ) <= tolerance
          )
        )
          continue
        circles.push(
          circleOf(add3(frame.origin, scale3(frame.axis, q.y)), frame.axis, q.x)
        )
      }
    }
  }
  return circles
}

function onAxis(
  p: Vec3,
  line: { origin: Vec3; axis: Vec3 },
  tolerance: number
): boolean {
  const d = sub3(p, line.origin)
  return length3(sub3(d, scale3(line.axis, dot3(d, line.axis)))) <= tolerance
}

/** A turned surface's meridian in `(ρ, h)`: `h` along the frame's axis, ρ out from it towards `out`. */
function meridian(
  s: BrepSurface,
  frame: { origin: Vec3; axis: Vec3 },
  out: Vec3,
  hMid: number,
  reach: number
): PlanarCurve[] | null {
  const h = (p: Vec3) => dot3(sub3(p, frame.origin), frame.axis)
  switch (s.kind) {
    case "cylinder":
      return [
        {
          kind: "line",
          start: { x: s.radius, y: hMid - reach },
          end: { x: s.radius, y: hMid + reach },
        },
      ]
    case "cone": {
      const tip = h(s.apex)
      const up = dot3(s.axis, frame.axis)
      return [
        {
          kind: "line",
          start: { x: 0, y: tip },
          end: { x: s.slope * 2 * reach, y: tip + up * 2 * reach },
        },
      ]
    }
    case "sphere":
      return [
        {
          kind: "arc",
          center: { x: 0, y: h(s.center) },
          radius: s.radius,
          startAngle: -Math.PI / 2,
          sweep: Math.PI,
        },
      ]
    case "torus":
      return [
        {
          kind: "arc",
          center: { x: s.majorRadius, y: h(s.center) },
          radius: s.minorRadius,
          startAngle: 0,
          sweep: TURN,
        },
      ]
    case "revolution": {
      const e = profileOut(s.profile, frame.origin, frame.axis)
      void out
      const curve =
        s.profile.kind === "spline"
          ? s.profile.curve
          : conicArcCurve(
              s.profile.center,
              s.profile.majorAxis,
              s.profile.minorAxis,
              0,
              TURN
            )
      const flat: BSplineCurve = {
        ...curve,
        controlPoints: curve.controlPoints.map((p) => ({
          x: dot3(sub3(p, frame.origin), e),
          y: h(p),
          z: 0,
        })),
      }
      const { start, end } = bsplineDomain(flat)
      return [{ kind: "spline", curve: flat, from: start, to: end }]
    }
    default:
      return null
  }
}

/** A surface drawn along one way, and its section across it. */
function sectionOf(
  s: BrepSurface,
  frame: { origin: Vec3; x: Vec3; y: Vec3; d: Vec3 }
): PlanarCurve | null {
  const flat = (p: Vec3): Vec3 => {
    const q = sub3(p, frame.origin)
    return { x: dot3(q, frame.x), y: dot3(q, frame.y), z: 0 }
  }
  // Along the way, to the section's plane: a point slides back by its height.
  const drop = (p: Vec3) =>
    flat(
      sub3(
        p,
        scale3(
          frame.d,
          dot3(sub3(p, frame.origin), frame.d) / dot3(frame.d, frame.d)
        )
      )
    )
  if (s.kind === "cylinder") {
    const y = cross3(s.axis, s.xAxis)
    const c = drop(s.origin)
    const a = flat(add3(frame.origin, scale3(s.xAxis, s.radius)))
    const b = flat(add3(frame.origin, scale3(y, s.radius * s.ratio)))
    const e = ellipseOf({ x: c.x, y: c.y, z: 0 }, a, b)
    if (e.kind === "circle") {
      return {
        kind: "arc",
        center: { x: c.x, y: c.y },
        radius: e.radius,
        startAngle: 0,
        sweep: TURN,
      }
    }
    if (e.kind !== "ellipse") return null
    return {
      kind: "ellipse",
      center: { x: c.x, y: c.y },
      majorAxis: { x: e.majorAxis.x, y: e.majorAxis.y },
      ratio: e.ratio,
      startParam: 0,
      sweep: e.normal.z >= 0 ? TURN : -TURN,
    }
  }
  if (s.kind === "extrusion") {
    const curve =
      s.profile.kind === "spline"
        ? s.profile.curve
        : conicArcCurve(
            s.profile.center,
            s.profile.majorAxis,
            s.profile.minorAxis,
            0,
            TURN
          )
    const section: BSplineCurve = {
      ...curve,
      controlPoints: curve.controlPoints.map(drop),
    }
    const { start, end } = bsplineDomain(section)
    return { kind: "spline", curve: section, from: start, to: end }
  }
  return null
}

/**
 * Two surfaces drawn along one way — cylinders, extrusions — meet in
 * rulings: lines that way through where their sections across it meet. Null
 * when they are not both so, or not the same way.
 */
function parallelMeets(
  a: BrepSurface,
  b: BrepSurface,
  box: Box3,
  tolerance: number
): Meeting | null {
  const found = parallelSections(a, b, box)
  if (found === null) return null
  if (found === "unsupported") return found
  const { sa, sb, origin, axes, da } = found
  const { meetings, overlaps } = curveMeetings(sa, sb, tolerance)
  // Two splines' sections sharing a stretch: the extrusions lie on each
  // other along it (`partlyLying`), and meet at its ends besides.
  if (overlaps.length > 0 && (sa.kind !== "spline" || sb.kind !== "spline")) {
    return "unsupported"
  }
  const out: SpaceCurve[] = []
  for (const s of [
    ...meetings.map((m) => m.s),
    ...overlaps.flatMap((o) => [o.s0, o.s1]),
    ...overlaps.flatMap((o) =>
      overlapCrossings(sa, sb, o.s0, o.s1, CROSS_FLOOR * tolerance)
    ),
  ]) {
    const q = curvePoint(sa, s)
    const at = add3(origin, add3(scale3(axes.x, q.x), scale3(axes.y, q.y)))
    if (
      out.some(
        (c) => c.kind === "line" && length3(sub3(c.origin, at)) <= tolerance
      )
    )
      continue
    out.push({ kind: "line", origin: at, direction: da })
  }
  return out
}

/**
 * A share of the tolerance under which two sections sharing a stretch lie
 * apart by rounding alone, crossing nowhere: the booleans' `SIDE_FLOOR`.
 */
const CROSS_FLOOR = 1e-6

/**
 * Where, along a stretch two sections share (`s0` to `s1` of `sa`), the
 * second passes from one side of the first to the other, apart by more
 * than `floor` either side: the ruling there parts the faces, each part
 * lying on one side of the other (the booleans' `sideOf`). WHY: two
 * extruded splines, two control points of one nudged 1e-11 to 1e-8 either
 * way, cross within a trace of each other; sorted as one surface whole,
 * the sheet on one side or the other was lost in every operation (8e-10
 * to 8.2e-7) and the differences, the sheets, came back empty.
 */
function overlapCrossings(
  sa: PlanarCurve,
  sb: PlanarCurve,
  s0: number,
  s1: number,
  floor: number
): number[] {
  if (sa.kind !== "spline" || sb.kind !== "spline") return []
  const at = lyingStations(sa, s0, s1)
  let near = curveClosest(sb, curvePoint(sa, at[0])).s
  // Which side of `sa` the nearest point of `sb` lies, by its offset across
  // `sa`'s tangent; nought within the floor.
  const side = (s: number): number => {
    const p = curvePoint(sa, s)
    const found = closestNear(sb, p, near)
    near = found.s
    const q = curvePoint(sb, found.s)
    const d = curveDerivative(sa, s)
    const size = Math.hypot(d.x, d.y)
    if (!(size > 0)) return 0
    return (d.x * (q.y - p.y) - d.y * (q.x - p.x)) / size
  }
  const out: number[] = []
  let last: { s: number; v: number } | null = null
  for (const s of at) {
    const v = side(s)
    if (Math.abs(v) <= floor) continue
    if (last && Math.sign(v) !== Math.sign(last.v)) {
      let lo = last.s
      let hi = s
      const way = Math.sign(last.v)
      near = curveClosest(sb, curvePoint(sa, lo)).s
      for (let step = 0; step < CROSSING_STEPS && hi - lo > 0; step++) {
        const m = (lo + hi) / 2
        if (Math.sign(side(m)) === way) lo = m
        else hi = m
      }
      out.push((lo + hi) / 2)
      near = curveClosest(sb, curvePoint(sa, s)).s
    }
    last = { s, v }
  }
  return out
}

/** Bisections that pin where two sections sharing a stretch cross. */
const CROSSING_STEPS = 60

/** Two surfaces drawn along one way, and their sections across it; null where they are not so. */
function parallelSections(
  a: BrepSurface,
  b: BrepSurface,
  box: Box3
):
  | {
      sa: PlanarCurve
      sb: PlanarCurve
      origin: Vec3
      axes: { x: Vec3; y: Vec3 }
      da: Vec3
    }
  | "unsupported"
  | null {
  const way = (s: BrepSurface) =>
    s.kind === "cylinder" ? s.axis : s.kind === "extrusion" ? s.direction : null
  const da = way(a)
  const db = way(b)
  if (!da || !db || !parallel(da, db)) return null
  const axes = arbitraryAxis(da)!
  const origin = scale3(add3(box.min, box.max), 0.5)
  const frame = { origin, x: axes.x, y: axes.y, d: da }
  const sa = sectionOf(a, frame)
  const sb = sectionOf(b, frame)
  if (!sa || !sb) return "unsupported"
  return { sa, sb, origin, axes, da }
}

/**
 * Two surfaces that lie along each other as their sections do: two
 * extrusions the same way (their sections across it) or two revolutions
 * about one axis (their meridians in `(ρ, h)`), and how far apart their
 * axes are, which the meridians, each read from its own profile, do not
 * show.
 */
function sharedSections(
  a: BrepSurface,
  b: BrepSurface,
  box: Box3
): { sa: PlanarCurve; sb: PlanarCurve; offset: number } | "unsupported" | null {
  if (a.kind === "revolution" && b.kind === "revolution") {
    const offset = axesApart(a, b, box)
    if (offset === null) return null
    const one = turnedAxis(a) as { origin: Vec3; axis: Vec3 }
    const frame = { origin: one.origin, axis: one.axis }
    const out = arbitraryAxis(frame.axis)!.x
    const reach = length3(sub3(box.max, box.min)) + 1
    const middle = scale3(add3(box.min, box.max), 0.5)
    const hMid = dot3(sub3(middle, frame.origin), frame.axis)
    const ma = meridian(a, frame, out, hMid, reach)
    const mb = meridian(b, frame, out, hMid, reach)
    if (ma === null || mb === null || ma.length !== 1 || mb.length !== 1) {
      return "unsupported"
    }
    return { sa: ma[0], sb: mb[0], offset }
  }
  const found = parallelSections(a, b, box)
  if (found === null || found === "unsupported") return found
  return { sa: found.sa, sb: found.sb, offset: 0 }
}

/**
 * How far apart the axes of two revolutions are, where they run within a
 * billionth of the box's size of each other, null where they do not. WHY:
 * taken as one axis further than that, the meridians lay on each other
 * where the surfaces part by twice the offset (the second reading's).
 */
function axesApart(a: BrepSurface, b: BrepSurface, box: Box3): number | null {
  const one = turnedAxis(a)
  const two = turnedAxis(b)
  if (one === null || two === null || one === "any" || two === "any") {
    return null
  }
  if (!parallel(one.axis, two.axis)) return null
  const d = sub3(two.origin, one.origin)
  const offset = length3(sub3(d, scale3(one.axis, dot3(d, one.axis))))
  const size = Math.max(1, length3(sub3(box.max, box.min)))
  return offset <= 1e-9 * size ? offset : null
}

/**
 * Whether two extrusions the same way, or two revolutions about one axis,
 * of different splines, lie on each other along part of them: their
 * sections share a stretch (ssi/i62–i64, two CV splines through the same
 * first four points, parting at a knot; i80–i82, two such revolved).
 * The booleans take them as faces lying on each other there, cut where
 * they part (`parallelMeets`' rulings at the stretch's ends).
 */
export function partlyLying(
  a: BrepSurface,
  b: BrepSurface,
  box: Box3,
  tolerance: number
): boolean {
  const turned = a.kind === "revolution" && b.kind === "revolution"
  if (!turned && (a.kind !== "extrusion" || b.kind !== "extrusion")) {
    return false
  }
  if (a.profile.kind !== "spline" || b.profile.kind !== "spline") return false
  // Faces whose boxes meet only across the way (two prisms stacked, one's
  // top edge the other's bottom) touch along an edge: they lie on nothing.
  if (a.kind === "extrusion") {
    const d = a.direction
    const deep =
      Math.abs(d.x) * (box.max.x - box.min.x) +
      Math.abs(d.y) * (box.max.y - box.min.y) +
      Math.abs(d.z) * (box.max.z - box.min.z)
    if (!(deep > 10 * tolerance)) return false
  }
  const found = sharedSections(a, b, box)
  if (found === null || found === "unsupported") return false
  if (found.sa.kind !== "spline" || found.sb.kind !== "spline") return false
  return curveMeetings(found.sa, found.sb).overlaps.length > 0
}

/** Samples along each stretch two sections share that {@link lyingApart} measures them at, at least. */
const LYING_SAMPLES = 64

/**
 * Samples along each piece of a spline section between two knots, at least.
 * WHY: 64 along a stretch of 147 pieces left most pieces unread, and a
 * control point nudged 3e-8 between two samples read 4.8e-9 apart, under
 * the trace, where they part by 2e-8 (the 7d-12's second reading).
 */
const LYING_PIECE_SAMPLES = 4

/** Golden-section steps that close in on the farthest sample: 0.618³⁰ of the span round it. */
const LYING_REFINE_STEPS = 30

/**
 * How far apart, at most, the sections of two extrusions or revolutions
 * that lie on each other in part ({@link partlyLying}) run along the stretches they share.
 * WHY: those stretches are found where three points lie within the
 * tolerance, and two splines whose points were nudged a few hundred-
 * millionths apart passed as sharing one: the sheet between them was lost
 * (A − B empty where it is 1.46e-6: the 7d-11's second reading). Read at
 * every piece of the spline, each station's nearest point on the whole
 * other section, and closed in on round the farthest.
 */
export function lyingApart(a: BrepSurface, b: BrepSurface, box: Box3): number {
  const found = sharedSections(a, b, box)
  if (found === null || found === "unsupported") return 0
  const { sa, sb, offset } = found
  // Two revolutions' axes apart part their surfaces by up to twice that.
  let most = 2 * offset
  for (const o of curveMeetings(sa, sb).overlaps) {
    const at = lyingStations(sa, o.s0, o.s1)
    const read = at.map((s) => curveClosest(sb, curvePoint(sa, s)))
    let k = 0
    for (let i = 1; i < read.length; i++) {
      if (read[i].distance > read[k].distance) k = i
    }
    let lo = at[Math.max(0, k - 1)]
    let hi = at[Math.min(at.length - 1, k + 1)]
    let near = read[k].s
    const apart = (s: number) => {
      const p = curvePoint(sa, s)
      const found = closestNear(sb, p, near)
      near = found.s
      return found.distance
    }
    let top = read[k].distance
    const g = (Math.sqrt(5) - 1) / 2
    for (let i = 0; i < LYING_REFINE_STEPS && hi - lo > 0; i++) {
      const m1 = hi - g * (hi - lo)
      const m2 = lo + g * (hi - lo)
      const f1 = apart(m1)
      const f2 = apart(m2)
      top = Math.max(top, f1, f2)
      if (f1 > f2) hi = m2
      else lo = m1
    }
    most = Math.max(most, top)
  }
  return most
}

/** Where {@link lyingApart} reads a section between `s0` and `s1`: evenly, and through each piece of a spline. */
function lyingStations(c: PlanarCurve, s0: number, s1: number): number[] {
  const cuts = [s0, s1]
  if (c.kind === "spline") {
    for (const k of new Set(c.curve.knots)) {
      const s = (k - c.from) / (c.to - c.from)
      if (s > s0 && s < s1) cuts.push(s)
    }
  }
  cuts.sort((x, y) => x - y)
  const even = Math.ceil(LYING_SAMPLES / (cuts.length - 1))
  const n = Math.max(LYING_PIECE_SAMPLES, even)
  const at = [s0]
  for (let i = 0; i + 1 < cuts.length; i++) {
    for (let j = 1; j <= n; j++) {
      at.push(cuts[i] + ((cuts[i + 1] - cuts[i]) * j) / n)
    }
  }
  return at
}

/**
 * The point of `c` nearest `p`, by Newton from `s` near it: round the
 * farthest station, from its own nearest point. Where Newton reaches an end
 * of `c` or does not settle, the whole curve's ({@link curveClosest}). WHY:
 * a closed spline's seam is an end Newton cannot pass, and read from the
 * seam two closed extrusions lying on each other were 34.6 apart, refused
 * where they are exact (the 7d-13's second reading).
 */
function closestNear(
  c: PlanarCurve,
  p: Vec2,
  s: number
): { readonly s: number; readonly distance: number } {
  for (let i = 0; i < 8; i++) {
    const d = curveDerivative(c, s)
    const sq = V.lengthSq(d)
    if (!(sq > 0)) break
    const next = s + V.dot(V.sub(p, curvePoint(c, s)), d) / sq
    if (!(next > 0 && next < 1)) break
    if (Math.abs(next - s) <= 1e-15) {
      return { s: next, distance: V.distance(curvePoint(c, next), p) }
    }
    s = next
  }
  return curveClosest(c, p)
}

type Cylinder = Extract<BrepSurface, { kind: "cylinder" }>

/** Points a quartic of two cylinders is fitted through, round each of its loops, before those its bends add. */
const QUARTIC_POINTS = 64

/** Halvings of a step at most: down to 2⁻⁴⁰ of it. */
const QUARTIC_HALVINGS = 40

/**
 * How much longer than one beside it a quartic's chord may be: past it, it
 * is halved. WHY: of axes within 0.2 of parallel, a step of the turn left
 * a chord 1.2 long beside the bend's of 2.5e-4, and the cubic through them
 * overshot 1e-3 off the surfaces: what the bars share 1.2e-7 of it over
 * (radii 6e-9 apart; the second reading of this fix).
 */
const QUARTIC_GRADE = 4

/**
 * Radii as alike as this, as a share of the thicker, are one: the two
 * ellipses. WHY not the tolerance: the ellipses lie on the one cylinder and
 * the other's face is measured to them, so its volume is off by the radii's
 * difference times its area, some 15 Δr r² (1.2e-5 for bars of 2.5 with
 * radii 1e-7 apart, within the tolerance).
 */
const ALIKE_RADII = 1e-12

/**
 * Radii apart by at least this, as a share of the thicker, meet in the
 * quartic's two loops, measured within 1e-11 of r³; between this and
 * {@link ALIKE_RADII}, refused. WHY: nearer, the loops pass each other within
 * a neck the surfaces cross by little, and came up to 1.2e-10 of r³ off
 * (radii 1e-11 apart), where the ellipses are 15 times that.
 */
const APART_RADII = 1e-9

/** The sine of the least angle between two cylinders' axes their quartic is fitted for. */
const SHALLOW_QUARTIC = 0.005

/** How far apart two cylinders' axes may pass, as a share of the thicker radius, and be taken to cross. */
const CROSSING_AXES = 1e-12

/** The angle between two directions, in radians; infinite for a null one. */
function angleBetween(a: Vec3, b: Vec3): number {
  const ua = normalize3(a)
  const ub = normalize3(b)
  return ua && ub
    ? Math.acos(Math.min(1, Math.max(-1, dot3(ua, ub))))
    : Infinity
}

/**
 * Two cylinders whose axes cross: of one radius, the two ellipses in the
 * planes that halve the angle between the axes (union/k06's tee, 7.0711 by
 * 5); else, the thinner one passing through the thicker, two loops round it,
 * each a periodic cubic through points of the quartic on the thinner one's
 * angle — `h(θ)` along its axis where the thicker one's equation holds — as
 * ACIS approximates it by a cubic (union/k05's, 66 control points). Elliptical
 * ones, and axes that miss each other, are unsupported.
 */
function cylindersMeet(a: Cylinder, b: Cylinder, tolerance: number): Meeting {
  if (a.ratio !== 1 || b.ratio !== 1) return "unsupported"
  const n = cross3(a.axis, b.axis)
  const size = length3(n)
  if (size <= 1e-12) return "unsupported"
  const gap = dot3(sub3(b.origin, a.origin), n) / size
  if (Math.abs(gap) > tolerance) return "unsupported"
  // WHY refused, not taken to cross: the curves below lie on axes that do,
  // off the faces by the gap, and the faces measured to them are off by the
  // gap times their area: bars of one radius whose axes pass 5.7e-7 apart
  // came 1.5e-5 off (a sweep's find; the 7d-10's second reading's at 1e-10,
  // 1.06e-8). Past the tolerance they are marched.
  if (Math.abs(gap) > CROSSING_AXES * Math.max(a.radius, b.radius)) {
    return "unresolved"
  }
  // Where the axes cross.
  const w = sub3(b.origin, a.origin)
  const k = dot3(a.axis, b.axis)
  const ta = (dot3(w, a.axis) - k * dot3(w, b.axis)) / (1 - k * k)
  const c = add3(a.origin, scale3(a.axis, ta))
  const apart = Math.abs(a.radius - b.radius) / Math.max(a.radius, b.radius)
  if (apart > ALIKE_RADII && apart < APART_RADII) return "unresolved"
  if (apart <= ALIKE_RADII) {
    const out: SpaceCurve[] = []
    for (const normal of [sub3(a.axis, b.axis), add3(a.axis, b.axis)]) {
      const m = normalize3(normal)
      if (!m) continue
      const section = planeQuadric(
        { kind: "plane", origin: c, normal: m },
        a,
        {
          min: sub3(c, { x: a.radius * 4, y: a.radius * 4, z: a.radius * 4 }),
          max: add3(c, { x: a.radius * 4, y: a.radius * 4, z: a.radius * 4 }),
        },
        tolerance
      )
      if (section === "unsupported" || section === "unresolved") return section
      out.push(...section)
    }
    return out
  }
  // WHY refused: axes within 0.005 rad of parallel make loops thousands of
  // radii long whose spline comes no nearer than 2e-9 to 3.3e-8 of what the
  // bars share (0.004 and 0.001 rad, a second reading's finding).
  if (size < SHALLOW_QUARTIC) return "unresolved"
  const [thin, thick] = a.radius < b.radius ? [a, b] : [b, a]
  const y = cross3(thin.axis, thin.xAxis)
  const beta = dot3(thin.axis, thick.axis)
  const r1 = thick.radius
  const r2 = thin.radius
  // The angle round the thinner one where its loops reach farthest along
  // it, from which each loop starts. WHY: a quarter turn on, it bends where
  // it passes the other loop, and from such a bend, as from the thinner
  // one's X when it lies square to the thicker axis, the loop's start and
  // its end met in the bend and its faces did not close (radii 3e-9 apart).
  const start = Math.atan2(dot3(y, thick.axis), dot3(thin.xAxis, thick.axis))
  const loops: SpaceCurve[] = []
  for (const side of [1, -1]) {
    // The point at the thinner one's angle from `start`, and its derivative there.
    const at = (theta: number) => {
      const cos = Math.cos(start + theta)
      const sin = Math.sin(start + theta)
      const round = add3(scale3(thin.xAxis, r2 * cos), scale3(y, r2 * sin))
      const turn = add3(scale3(thin.xAxis, -r2 * sin), scale3(y, r2 * cos))
      const wa = dot3(round, thick.axis)
      const dwa = dot3(turn, thick.axis)
      const root = Math.sqrt(
        Math.max(0, wa * wa + (1 - beta * beta) * (r1 * r1 - r2 * r2))
      )
      const h = (wa * beta + side * root) / (1 - beta * beta)
      const dh =
        (dwa * beta + (root > 0 ? (side * wa * dwa) / root : 0)) /
        (1 - beta * beta)
      return {
        p: add3(c, add3(round, scale3(thin.axis, h))),
        d: add3(turn, scale3(thin.axis, dh)),
      }
    }
    loops.push(fittedLoop(at))
  }
  return loops
}

type Torus = Extract<BrepSurface, { kind: "torus" }>

/**
 * Points a torus' loop with a cylinder that touches it is fitted through
 * (a multiple of 4, so the touches at a quarter and half the turn are
 * among them). WHY not {@link QUARTIC_POINTS}: through 64, the loops of a
 * circle of 2 swept along a segment square to an arc of 20 left the faces
 * either side 1.5e-9 short of their area, 6e-12 through these.
 */
const TOUCH_POINTS = 256

/** The most points such a loop is fitted through before it is marched instead. */
const MAX_TOUCH_POINTS = 4096

/**
 * A torus and a cylinder of its tube's radius whose axis is the tangent to
 * its spine at a point: they touch all round the tube's circle there, and
 * past it, where `x` runs from the torus' axis to that point and `y` along
 * the tangent, they also meet where `y² = 4R(R − x)` cuts the cylinder, a
 * loop round its side toward the axis that crosses the circle at its top
 * and bottom, `R` the spine's radius (a circle swept by an arc with a
 * corner: the arc's torus and the corner's cylinder, sweep/s64). Null for
 * any other pair, marched. WHY: marched, the touch the two surfaces keep
 * along that circle, rounded once the sweep is turned in space, crossed it
 * back and forth in branches 1e-4 long: SWEEP refused it at 11 turns of 20.
 */
function meridianTouch(
  t: Torus,
  c: Cylinder,
  tolerance: number
): Meeting | null {
  if (c.ratio !== 1) return null
  const R = t.majorRadius
  const r = t.minorRadius
  if (!(R > r)) return null
  if (Math.abs(c.radius - r) > ALIKE_RADII * r) return null
  const scale = Math.max(
    R,
    Math.abs(t.center.x),
    Math.abs(t.center.y),
    Math.abs(t.center.z)
  )
  if (Math.abs(dot3(c.axis, t.axis)) > CROSSING_AXES) return null
  const foot = add3(
    c.origin,
    scale3(c.axis, dot3(sub3(t.center, c.origin), c.axis))
  )
  const out = sub3(foot, t.center)
  if (Math.abs(dot3(out, t.axis)) > CROSSING_AXES * scale) return null
  if (Math.abs(length3(out) - R) > CROSSING_AXES * scale) return null
  const e = normalize3(sub3(out, scale3(t.axis, dot3(out, t.axis))))
  if (!e) return null
  const along = cross3(t.axis, e)
  const spine = add3(t.center, scale3(e, R))
  const circle: SpaceCurve = {
    kind: "circle",
    center: spine,
    normal: along,
    radius: r,
    xAxis: scale3(t.axis, -1),
  }
  // Round the loop by τ: the cylinder's angle π + α from `e`, α = π/2 cos τ,
  // and y = ±2√(Rr cos α) by the sign of sin τ, smooth through the bottom
  // (τ = 0) and the top (τ = π), where it crosses the circle.
  const rise = Math.sqrt(R * r)
  const at = (tau: number) => {
    const sin = Math.sin(tau)
    const cos = Math.cos(tau)
    const alpha = (Math.PI / 2) * cos
    // cos α as sin(π/2 (1 − |cos τ|)), 1 − |cos τ| from the half angle:
    // exact where it vanishes, at the circle.
    const half = Math.min(Math.sin(tau / 2) ** 2, Math.cos(tau / 2) ** 2)
    const ca = tau === 0 || tau === Math.PI ? 0 : Math.sin(Math.PI * half)
    const sa = Math.sin(alpha)
    const root = Math.sqrt(ca)
    const y = (sin < 0 ? -2 : 2) * rise * root
    // |sin τ| / √cos α, which tends to 2/√π at the circle.
    const q = root > 0 ? Math.abs(sin) / root : 2 / Math.sqrt(Math.PI)
    const dAlpha = -(Math.PI / 2) * sin
    const p = add3(
      spine,
      add3(scale3(e, -r * ca), add3(scale3(along, y), scale3(t.axis, -r * sa)))
    )
    const d = add3(
      scale3(e, r * sa * dAlpha),
      add3(
        scale3(along, rise * sa * (Math.PI / 2) * q),
        scale3(t.axis, -r * ca * dAlpha)
      )
    )
    return { p, d }
  }
  const loop = touchLoop(at, t, c, tolerance)
  return loop && [circle, loop]
}

/**
 * A torus and a cylinder of its tube's radius whose axis runs through the
 * torus' centre square to its axis, through the spine at two points: where
 * `x` runs along that axis and `y` square to it in the spine's plane, they
 * meet where `x² = R² ± 2Ry` cuts the cylinder, a pair of loops by each of
 * those points that cross at the tube's top and bottom there, where the
 * surfaces touch, `R` the spine's radius (a circle swept along a segment
 * square to an arc: the segment's cylinder and the arc's torus, sweep/s64).
 * Null for any other pair, and where the loops of either side would meet
 * (`R ≤ 2r`). WHY: marched, the loops stop short of the touch, which the
 * surfaces cannot tell, and are fitted a quarter of the tolerance off: the
 * sweep took twice as long, and the faces either side came 1e-9 off their
 * area (2.6e-7 of 252; 3.5e-12 now).
 */
function radialTouch(t: Torus, c: Cylinder, tolerance: number): Meeting | null {
  if (c.ratio !== 1) return null
  const R = t.majorRadius
  const r = t.minorRadius
  if (!(R > 2 * r)) return null
  if (Math.abs(c.radius - r) > ALIKE_RADII * r) return null
  const scale = Math.max(
    R,
    Math.abs(t.center.x),
    Math.abs(t.center.y),
    Math.abs(t.center.z)
  )
  if (Math.abs(dot3(c.axis, t.axis)) > CROSSING_AXES) return null
  const off = sub3(t.center, c.origin)
  const miss = sub3(off, scale3(c.axis, dot3(off, c.axis)))
  if (length3(miss) > CROSSING_AXES * scale) return null
  const e = normalize3(sub3(c.axis, scale3(t.axis, dot3(c.axis, t.axis))))
  if (!e) return null
  const across = cross3(t.axis, e)
  const loops: SpaceCurve[] = []
  for (const side of [1, -1]) {
    for (const branch of [1, -1]) {
      const at = (phi: number) => {
        const cos = Math.cos(phi)
        const sin = Math.sin(phi)
        const root = Math.sqrt(R * R + 2 * branch * R * r * cos)
        const x = side * root
        const dx = (-side * branch * R * r * sin) / root
        const p = add3(
          t.center,
          add3(
            scale3(e, x),
            add3(scale3(across, r * cos), scale3(t.axis, r * sin))
          )
        )
        const d = add3(
          scale3(e, dx),
          add3(scale3(across, -r * sin), scale3(t.axis, r * cos))
        )
        return { p, d }
      }
      const loop = touchLoop(at, t, c, tolerance)
      if (!loop) return null
      loops.push(loop)
    }
  }
  return loops
}

/**
 * A loop of a torus and a cylinder fitted through ever more points until no
 * span of it lies further off either surface than the march's {@link FIT}
 * of the tolerance; null past {@link MAX_TOUCH_POINTS}. WHY: a fit through a
 * set number of points is off by a share of the solid's size: through 256,
 * 2.1e-7 off for an arc of 20 but 2.1e-5 for one of 2000, past the
 * tolerance where the march it stands in for would have held a quarter of it.
 */
function touchLoop(
  at: (t: number) => { p: Vec3; d: Vec3 },
  t: Torus,
  c: Cylinder,
  tolerance: number
): SpaceCurve | null {
  for (let count = TOUCH_POINTS; count <= MAX_TOUCH_POINTS; count *= 2) {
    const loop = fittedLoop(at, count)
    const { knots } = loop.curve
    let off = 0
    for (let i = 3; i < knots.length - 4 && off <= FIT * tolerance; i++) {
      for (const share of [0.25, 0.5, 0.75]) {
        const p = bsplinePoint(
          loop.curve,
          knots[i] + share * (knots[i + 1] - knots[i])
        )
        off = Math.max(
          off,
          Math.abs(surfaceLevel(t, p).value),
          Math.abs(surfaceLevel(c, p).value)
        )
      }
    }
    if (off <= FIT * tolerance) return loop
  }
  return null
}

/**
 * A closed curve fitted through its points on `[0, 2π]`, `at` giving each
 * point and its derivative, `at(2π)` the same as `at(0)`: a periodic cubic
 * through `count` of them evenly spread, a step halved where the curve turns
 * past `2π / count` and where its chord outgrows one beside it. WHY the
 * turn: of radii nearly alike, a quartic of two cylinders bends sharply
 * where each loop passes the other, within an angle of the thinner one's as
 * small as the square root of their difference (2e-3 for radii 6e-6 apart),
 * and fitted through points even in that angle the spline cut the bend,
 * toward the other loop 0.012 away: what the bars share came 2.44e-4 short
 * (the 7d-10's second reading).
 */
function fittedLoop(
  at: (t: number) => { p: Vec3; d: Vec3 },
  count = QUARTIC_POINTS
): Extract<SpaceCurve, { kind: "spline" }> {
  const thetas: number[] = []
  const step = (t0: number, d0: Vec3, t1: number, d1: Vec3, depth: number) => {
    if (depth >= QUARTIC_HALVINGS || angleBetween(d0, d1) <= TURN / count) {
      return
    }
    const m = (t0 + t1) / 2
    const mid = at(m)
    step(t0, d0, m, mid.d, depth + 1)
    thetas.push(m)
    step(m, mid.d, t1, d1, depth + 1)
  }
  const first = at(0)
  thetas.push(0)
  let before = first
  for (let i = 1; i <= count; i++) {
    const next = at((TURN * i) / count)
    step((TURN * (i - 1)) / count, before.d, (TURN * i) / count, next.d, 0)
    thetas.push((TURN * i) / count)
    before = next
  }
  // Graded: a step whose chord is more than QUARTIC_GRADE times one beside
  // it is halved, until none is.
  let points = thetas.map((t) => at(t).p)
  for (let pass = 0; pass < QUARTIC_HALVINGS; pass++) {
    const chord = points.slice(1).map((p, i) => length3(sub3(p, points[i])))
    const halved: number[] = []
    chord.forEach((size, i) => {
      const beside = Math.min(
        chord[i - 1] ?? Infinity,
        chord[i + 1] ?? Infinity
      )
      if (size > QUARTIC_GRADE * beside) {
        halved.push((thetas[i] + thetas[i + 1]) / 2)
      }
    })
    if (halved.length === 0) break
    thetas.push(...halved)
    thetas.sort((x, y) => x - y)
    points = thetas.map((t) => at(t).p)
  }
  // Parameters by the chords, as ACIS's run along its length; the ends
  // meet with the curve's own tangent, a unit one on that parameter.
  const params = [0]
  for (let i = 1; i < points.length; i++) {
    params.push(params[i - 1] + length3(sub3(points[i], points[i - 1])))
  }
  const tangent = normalize3(first.d)!
  points[points.length - 1] = points[0]
  return {
    kind: "spline",
    curve: interpolateCubic(points, params, tangent, tangent),
    closed: true,
  }
}

/** Whether a point lies on both surfaces, within `tolerance`. */
export function onBoth(
  a: BrepSurface,
  b: BrepSurface,
  p: Vec3,
  tolerance: number
): boolean {
  return (
    Math.abs(surfaceLevel(a, p).value) <= tolerance &&
    Math.abs(surfaceLevel(b, p).value) <= tolerance
  )
}
