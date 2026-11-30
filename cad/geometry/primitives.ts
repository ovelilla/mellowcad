import { Vec2, V } from "./Vec2"

/**
 * Pure geometric algorithms on primitive shapes (segments, circles, rays),
 * dependency-free so hit-testing, snapping, tracking and tools can share them.
 */

/** An infinite line expressed as a point and a (unit) direction vector. */
export interface Ray {
  readonly origin: Vec2
  readonly dir: Vec2
}

export interface ClosestResult {
  readonly point: Vec2
  /** Distance from the query point to `point`, in world units. */
  readonly distance: number
  /**
   * Parametric position along the geometry when meaningful:
   * - segment: 0..1 from start to end
   * - circle: angle in radians
   */
  readonly t: number
}

/**
 * Sine of the smallest angle two lines may form and still be considered to
 * cross. Below it they are parallel for every practical purpose, and the
 * crossing would sit ~1e9 times the geometry's own size away — a point that
 * fillet, chamfer, trim/extend and the offset corner joins would then build
 * from, silently producing nonsense instead of declining.
 */
const PARALLEL_SINE_EPSILON = 1e-9

export function closestPointOnSegment(
  a: Vec2,
  b: Vec2,
  p: Vec2
): ClosestResult {
  const ab = V.sub(b, a)
  const lenSq = V.lengthSq(ab)
  if (lenSq === 0) {
    return { point: a, distance: V.distance(a, p), t: 0 }
  }
  let t = V.dot(V.sub(p, a), ab) / lenSq
  t = Math.max(0, Math.min(1, t))
  const point = V.add(a, V.scale(ab, t))
  return { point, distance: V.distance(point, p), t }
}

/**
 * Closest point on the *infinite* line through `a` and `b`. Unlike
 * {@link closestPointOnSegment}, `t` is not clamped, which is what
 * perpendicular snapping needs.
 */
export function closestPointOnInfiniteLine(
  a: Vec2,
  b: Vec2,
  p: Vec2
): ClosestResult {
  const ab = V.sub(b, a)
  const lenSq = V.lengthSq(ab)
  if (lenSq === 0) {
    return { point: a, distance: V.distance(a, p), t: 0 }
  }
  const t = V.dot(V.sub(p, a), ab) / lenSq
  const point = V.add(a, V.scale(ab, t))
  return { point, distance: V.distance(point, p), t }
}

export function closestPointOnCircle(
  center: Vec2,
  radius: number,
  p: Vec2
): ClosestResult {
  const d = V.sub(p, center)
  const len = V.length(d)
  if (len === 0) {
    // Degenerate: query point is the center. Pick an arbitrary point.
    const point = { x: center.x + radius, y: center.y }
    return { point, distance: radius, t: 0 }
  }
  const dir = V.scale(d, 1 / len)
  const point = V.add(center, V.scale(dir, radius))
  return {
    point,
    distance: Math.abs(len - radius),
    t: Math.atan2(dir.y, dir.x),
  }
}

/**
 * Offsets the segment `a`→`b` perpendicularly by `distance`, towards whichever
 * side the point `side` (typically the cursor) lies on — the core of AutoCAD's
 * OFFSET for a line. The result stays parallel to and the same length as the
 * original, shifted along the segment's unit normal; the sign of the shift is
 * the side `side` falls on, decided by the cross product of the direction with
 * `side - a`. Returns `null` for a degenerate (zero-length) segment.
 */
export function offsetSegment(
  a: Vec2,
  b: Vec2,
  distance: number,
  side: Vec2
): { readonly a: Vec2; readonly b: Vec2 } | null {
  const dir = V.sub(b, a)
  const len = V.length(dir)
  if (len < 1e-9) return null
  const unit = V.scale(dir, 1 / len)
  const normal = V.perpendicular(unit)
  const sign = V.cross(unit, V.sub(side, a)) >= 0 ? 1 : -1
  const shift = V.scale(normal, distance * sign)
  return { a: V.add(a, shift), b: V.add(b, shift) }
}

/**
 * Intersection of the two *infinite* lines through the given segment endpoints,
 * together with the parameters `t` (along `a1`→`a2`) and `u` (along `b1`→`b2`).
 * Returns `null` when the lines are parallel. A parameter in `[0, 1]` means the
 * point falls within that segment; outside means it lies on the segment's
 * extension. This underpins both the real and the "apparent" (extended)
 * intersection object snaps.
 */
export function infiniteLineIntersection(
  a1: Vec2,
  a2: Vec2,
  b1: Vec2,
  b2: Vec2
): { readonly point: Vec2; readonly t: number; readonly u: number } | null {
  const r = V.sub(a2, a1)
  const s = V.sub(b2, b1)
  const denom = V.cross(r, s)
  // `|cross| = |r|·|s|·sin θ`, so dividing out the magnitudes makes this a test
  // on the angle alone — the same tolerance holds for a drawing in millimetres
  // and one in kilometres. A zero-length segment falls out here too.
  if (Math.abs(denom) <= PARALLEL_SINE_EPSILON * V.length(r) * V.length(s)) {
    return null
  }
  const qp = V.sub(b1, a1)
  const t = V.cross(qp, s) / denom
  const u = V.cross(qp, r) / denom
  return { point: V.add(a1, V.scale(r, t)), t, u }
}

/**
 * Intersection points between two line segments.
 * Returns 0 or 1 points (segments are treated as finite).
 */
export function segmentSegmentIntersection(
  a1: Vec2,
  a2: Vec2,
  b1: Vec2,
  b2: Vec2
): Vec2 | null {
  const x = infiniteLineIntersection(a1, a2, b1, b2)
  if (!x) return null
  if (x.t < 0 || x.t > 1 || x.u < 0 || x.u > 1) return null
  return x.point
}

/** A resolved fillet: the arc tangent to two lines and where it touches them. */
export interface FilletResult {
  /** Intersection of the two (infinite) lines — the corner being rounded. */
  readonly corner: Vec2
  /** Centre of the fillet arc (equals `corner` when `radius` is 0). */
  readonly center: Vec2
  /** The realised arc radius (0 when the lines are merely joined at the corner). */
  readonly radius: number
  /** Tangent point on the first / second line, where each line is trimmed to. */
  readonly tangent1: Vec2
  readonly tangent2: Vec2
  /** Unit ray from the corner toward each line's kept (picked) side. */
  readonly direction1: Vec2
  readonly direction2: Vec2
  /** Arc angles about `center`, CCW `startAngle`→`endAngle` (the minor arc). */
  readonly startAngle: number
  readonly endAngle: number
}

/**
 * The fillet (rounded corner) of radius `radius` between the two lines `a1`→`a2`
 * and `b1`→`b2` — AutoCAD's FILLET. `pick1`/`pick2` are the points where the
 * user clicked each line; they select which of the four corners to round (the
 * arc sits in the wedge between the rays pointing from the corner toward the
 * picks). The lines are meant to be trimmed/extended to `tangent1`/`tangent2`.
 *
 * Returns `null` when the lines are parallel (no corner) or the picked rays are
 * coincident/opposite (no wedge to inscribe an arc in). With `radius` 0 the arc
 * collapses to the corner (`tangent1 = tangent2 = center = corner`), i.e. the
 * lines simply meet at the intersection.
 */
export function filletLines(
  a1: Vec2,
  a2: Vec2,
  b1: Vec2,
  b2: Vec2,
  pick1: Vec2,
  pick2: Vec2,
  radius: number
): FilletResult | null {
  const crossing = infiniteLineIntersection(a1, a2, b1, b2)
  if (!crossing) return null // parallel — no corner to fillet
  const corner = crossing.point

  const direction1 = keptDirection(a1, a2, corner, pick1)
  const direction2 = keptDirection(b1, b2, corner, pick2)
  if (!direction1 || !direction2) return null // degenerate (zero-length) line

  const half = Math.acos(clamp(V.dot(direction1, direction2), -1, 1)) / 2
  const sinHalf = Math.sin(half)
  if (sinHalf < 1e-9) return null // picked rays coincide (same line)

  if (radius <= 0) {
    return {
      corner,
      center: corner,
      radius: 0,
      tangent1: corner,
      tangent2: corner,
      direction1,
      direction2,
      startAngle: 0,
      endAngle: 0,
    }
  }

  const bisectorSum = V.add(direction1, direction2)
  if (V.length(bisectorSum) < 1e-9) return null // rays opposite (collinear)
  const tanHalf = Math.tan(half)
  if (tanHalf < 1e-9) return null

  const tangentDistance = radius / tanHalf
  const tangent1 = V.add(corner, V.scale(direction1, tangentDistance))
  const tangent2 = V.add(corner, V.scale(direction2, tangentDistance))
  const center = V.add(
    corner,
    V.scale(V.normalize(bisectorSum), radius / sinHalf)
  )

  let startAngle = Math.atan2(tangent1.y - center.y, tangent1.x - center.x)
  let endAngle = Math.atan2(tangent2.y - center.y, tangent2.x - center.x)
  // Keep the minor arc (its sweep is π − wedge, always < π) with the CCW
  // start→end invariant every ArcEntity relies on.
  if (normalizeAngle(endAngle - startAngle) > Math.PI) {
    ;[startAngle, endAngle] = [endAngle, startAngle]
  }

  return {
    corner,
    center,
    radius,
    tangent1,
    tangent2,
    direction1,
    direction2,
    startAngle,
    endAngle,
  }
}

/** The half circle capping two parallel lines (see {@link capParallelLines}). */
export interface ParallelCap {
  /** The first line's end the cap leaves from. */
  readonly end: Vec2
  /** Straight across on the second line: where its end on that side moves. */
  readonly across: Vec2
  /** Which end of the second line moves to `across`. */
  readonly moved: "start" | "end"
  readonly center: Vec2
  readonly radius: number
  /** CCW `startAngle`→`endAngle`: the half bulging out past `end`. */
  readonly startAngle: number
  readonly endAngle: number
}

/**
 * The half circle AutoCAD's FILLET joins two parallel lines with, whatever
 * the radius: from the end of the first line `a1`→`a2` nearer `from` (its
 * end `a2` on a tie) straight across to the second `b1`→`b2`, whose end on
 * that side moves there — extended or trimmed —, the first left as it is.
 * `collinear` when the two lie on one line, `turnsBack` where the second's
 * other end lies at or past the cap, `null` when they are not parallel.
 */
export function capParallelLines(
  a1: Vec2,
  a2: Vec2,
  b1: Vec2,
  b2: Vec2,
  from: Vec2
): ParallelCap | "collinear" | "turnsBack" | null {
  const r = V.sub(a2, a1)
  const s = V.sub(b2, b1)
  const scale = V.length(r) * V.length(s)
  if (scale === 0 || Math.abs(V.cross(r, s)) > PARALLEL_SINE_EPSILON * scale) {
    return null
  }
  const end = V.distance(from, a1) < V.distance(from, a2) ? a1 : a2
  const out = V.normalize(V.sub(end, end === a1 ? a2 : a1))
  const across = closestPointOnInfiniteLine(b1, b2, end).point
  const radius = V.distance(end, across) / 2
  if (radius <= PARALLEL_SINE_EPSILON * V.length(r)) return "collinear"
  const moved = V.dot(s, out) >= 0 ? "end" : "start"
  const kept = moved === "end" ? b1 : b2
  if (V.dot(V.sub(kept, end), out) >= 0) return "turnsBack"
  const center = V.midpoint(end, across)
  const angleOf = (p: Vec2) => Math.atan2(p.y - center.y, p.x - center.x)
  // The arc starts where turning CCW heads out past `end`.
  const fromAcross = V.cross(V.sub(across, center), out) > 0
  const [first, last] = fromAcross ? [across, end] : [end, across]
  return {
    end,
    across,
    moved,
    center,
    radius,
    startAngle: angleOf(first),
    endAngle: angleOf(last),
  }
}

/** A resolved chamfer: where each line is cut and the corner it replaces. */
export interface ChamferResult {
  /** Intersection of the two (infinite) lines — the corner being cut off. */
  readonly corner: Vec2
  /** Cut point on the first / second line, measured from the corner. */
  readonly point1: Vec2
  readonly point2: Vec2
  /** Unit ray from the corner toward each line's kept (picked) side. */
  readonly direction1: Vec2
  readonly direction2: Vec2
}

/**
 * The chamfer (bevel) between two lines — AutoCAD's CHAMFER distance method.
 * `distance1`/`distance2` are measured from the corner along each line's kept
 * side; the segment `point1`→`point2` is the bevel, and the lines are meant to
 * be trimmed/extended to those points. `pick1`/`pick2` choose which of the four
 * corners is cut, exactly as in {@link filletLines}.
 *
 * Returns `null` when the lines are parallel or collinear (no corner to cut).
 * Both distances 0 collapses the bevel to the corner, joining the lines.
 */
export function chamferLines(
  a1: Vec2,
  a2: Vec2,
  b1: Vec2,
  b2: Vec2,
  pick1: Vec2,
  pick2: Vec2,
  distance1: number,
  distance2: number
): ChamferResult | null {
  // A zero-radius fillet resolves exactly the geometry a chamfer needs: the
  // corner plus the unit ray along each line's picked side.
  const wedge = filletLines(a1, a2, b1, b2, pick1, pick2, 0)
  if (!wedge) return null
  const { corner, direction1, direction2 } = wedge
  // Opposite rays mean the picked sides are collinear: no wedge to cut.
  if (V.length(V.add(direction1, direction2)) < 1e-9) return null

  return {
    corner,
    point1: V.add(corner, V.scale(direction1, Math.max(0, distance1))),
    point2: V.add(corner, V.scale(direction2, Math.max(0, distance2))),
    direction1,
    direction2,
  }
}

/** Unit direction of a line, flipped to point from `corner` toward `pick`. */
function keptDirection(
  a: Vec2,
  b: Vec2,
  corner: Vec2,
  pick: Vec2
): Vec2 | null {
  const dir = V.sub(b, a)
  const len = V.length(dir)
  if (len < 1e-9) return null
  const unit = V.scale(dir, 1 / len)
  return V.dot(V.sub(pick, corner), unit) >= 0 ? unit : V.scale(unit, -1)
}

function clamp(value: number, min: number, max: number): number {
  return value < min ? min : value > max ? max : value
}

/** Intersection points between two circles (0, 1 or 2 points). */
export function circleCircleIntersection(
  c0: Vec2,
  r0: number,
  c1: Vec2,
  r1: number
): Vec2[] {
  const d = V.distance(c0, c1)
  if (d === 0) return [] // concentric
  if (d > r0 + r1) return [] // too far apart
  if (d < Math.abs(r0 - r1)) return [] // one inside the other
  const a = (r0 * r0 - r1 * r1 + d * d) / (2 * d)
  const hSq = r0 * r0 - a * a
  const h = hSq > 0 ? Math.sqrt(hSq) : 0
  const dir = V.scale(V.sub(c1, c0), 1 / d)
  const mid = V.add(c0, V.scale(dir, a))
  const perp = V.perpendicular(dir)
  if (h === 0) return [mid]
  return [V.add(mid, V.scale(perp, h)), V.sub(mid, V.scale(perp, h))]
}

/**
 * The circle passing through three points (the circumscribed circle), or `null`
 * when the points are collinear (no finite circle exists). Used by the CIRCLE
 * command's 3-Point mode.
 */
export function circleFrom3Points(
  a: Vec2,
  b: Vec2,
  c: Vec2
): { center: Vec2; radius: number } | null {
  const d = 2 * (a.x * (b.y - c.y) + b.x * (c.y - a.y) + c.x * (a.y - b.y))
  if (Math.abs(d) < 1e-9) return null
  const aSq = a.x * a.x + a.y * a.y
  const bSq = b.x * b.x + b.y * b.y
  const cSq = c.x * c.x + c.y * c.y
  const center: Vec2 = {
    x: (aSq * (b.y - c.y) + bSq * (c.y - a.y) + cSq * (a.y - b.y)) / d,
    y: (aSq * (c.x - b.x) + bSq * (a.x - c.x) + cSq * (b.x - a.x)) / d,
  }
  return { center, radius: V.distance(center, a) }
}

/** The point on a circle of `center`/`radius` at the given `angle` (radians). */
export function polarPoint(center: Vec2, radius: number, angle: number): Vec2 {
  return {
    x: center.x + Math.cos(angle) * radius,
    y: center.y + Math.sin(angle) * radius,
  }
}

/**
 * Converts a polyline *bulge* (AutoCAD's arc-segment encoding, `tan(θ/4)` where
 * θ is the signed included angle) into a concrete arc from `p0` to `p1`. The
 * result is expressed the way {@link closestPointOnArc} and the arc entity use
 * it: a CCW sweep from `startAngle` to `endAngle` that traces the segment. A
 * positive bulge curves counter-clockwise, a negative one clockwise; the two
 * angles are ordered so the CCW sweep always covers exactly the segment's arc.
 */
export function bulgeToArc(
  p0: Vec2,
  p1: Vec2,
  bulge: number
): { center: Vec2; radius: number; startAngle: number; endAngle: number } {
  const k = (1 - bulge * bulge) / (2 * bulge)
  const cx = (p0.x + p1.x) / 2 + ((p0.y - p1.y) / 2) * k
  const cy = (p0.y + p1.y) / 2 + ((p1.x - p0.x) / 2) * k
  const center = { x: cx, y: cy }
  const radius = Math.hypot(p0.x - cx, p0.y - cy)
  const a0 = Math.atan2(p0.y - cy, p0.x - cx)
  const a1 = Math.atan2(p1.y - cy, p1.x - cx)
  // For a CCW arc the segment runs p0→p1; for a CW one it is the same curve
  // swept the other way, so swap the ends to keep a valid CCW description.
  return bulge > 0
    ? { center, radius, startAngle: a0, endAngle: a1 }
    : { center, radius, startAngle: a1, endAngle: a0 }
}

/**
 * The bulge (`tan(θ/4)`) of the circular arc from `p0` to `p1` that bulges to
 * pass `through` — the inverse used by the polyline curvature grip. The sign
 * follows the same convention as {@link bulgeToArc}. The value comes from the
 * perpendicular component of `through` about the chord midpoint (its sagitta
 * over the half-chord), so it stays stable as the grip is dragged off the
 * perpendicular bisector. Returns 0 for a degenerate chord.
 */
export function bulgeThroughPoint(p0: Vec2, p1: Vec2, through: Vec2): number {
  const chord = V.sub(p1, p0)
  const len = V.length(chord)
  if (len < 1e-9) return 0
  const unit = V.scale(chord, 1 / len)
  // The right-hand normal matches bulgeToArc's sign: a positive bulge places
  // the arc on this side of the chord (for p0→p1 along +x that is −y).
  const normal: Vec2 = { x: unit.y, y: -unit.x }
  const sagitta = V.dot(V.sub(through, V.midpoint(p0, p1)), normal)
  return sagitta / (len / 2)
}

/** Normalises an angle (radians) into the `[0, 2π)` range. */
export function normalizeAngle(angle: number): number {
  const twoPi = Math.PI * 2
  const r = angle % twoPi
  if (r >= 0) return r
  const shifted = r + twoPi
  // A vanishingly small negative angle is absorbed by the addition and lands on
  // exactly 2π, which is outside the half-open range callers rely on.
  return shifted < twoPi ? shifted : 0
}

/** Normalises an angle (degrees) into the `[0, 360)` range. */
export function normalizeDegrees(degrees: number): number {
  const r = degrees % 360
  if (r >= 0) return r
  const shifted = r + 360
  // As in normalizeAngle: a vanishingly small negative angle is absorbed by the
  // addition and would otherwise land on exactly 360.
  return shifted < 360 ? shifted : 0
}

/**
 * Whether `angle` falls within the arc that sweeps counter-clockwise from
 * `startAngle` to `endAngle`. A degenerate zero sweep is treated as a full
 * circle (every angle is inside).
 */
export function angleWithinSweep(
  startAngle: number,
  endAngle: number,
  angle: number
): boolean {
  let sweep = normalizeAngle(endAngle - startAngle)
  if (sweep < 1e-9) sweep = Math.PI * 2
  return normalizeAngle(angle - startAngle) <= sweep + 1e-9
}

/**
 * Closest point on an arc (the portion of a circle sweeping CCW from
 * `startAngle` to `endAngle`). If the foot of the perpendicular onto the full
 * circle lies within the sweep it is returned; otherwise the nearer of the two
 * arc endpoints is. `t` carries the angle (radians) as for {@link
 * closestPointOnCircle}.
 */
export function closestPointOnArc(
  center: Vec2,
  radius: number,
  startAngle: number,
  endAngle: number,
  p: Vec2
): ClosestResult {
  const onCircle = closestPointOnCircle(center, radius, p)
  if (angleWithinSweep(startAngle, endAngle, onCircle.t)) return onCircle
  const start = polarPoint(center, radius, startAngle)
  const end = polarPoint(center, radius, endAngle)
  const ds = V.distance(start, p)
  const de = V.distance(end, p)
  return ds <= de
    ? { point: start, distance: ds, t: startAngle }
    : { point: end, distance: de, t: endAngle }
}

/**
 * A point on the ellipse centred at `center` whose semi-major axis is the
 * vector `majorAxis` and whose semi-minor axis is `ratio` times as long, at
 * parameter `t`:
 *
 *     p(t) = c + a·cos t + b·sin t,  b = perpendicular(a) · ratio
 *
 * This is AutoCAD's own parametrisation (the ELLIPSE entity stores exactly
 * `c`, `a` and `ratio`, and its start/end *parameters* are this `t`). Note `t`
 * is **not** the angle the point subtends at the centre unless `ratio` is 1 —
 * see {@link ellipseParamFromAngle}.
 */
export function ellipsePoint(
  center: Vec2,
  majorAxis: Vec2,
  ratio: number,
  t: number
): Vec2 {
  const minor = V.scale(V.perpendicular(majorAxis), ratio)
  return {
    x: center.x + majorAxis.x * Math.cos(t) + minor.x * Math.sin(t),
    y: center.y + majorAxis.y * Math.cos(t) + minor.y * Math.sin(t),
  }
}

/**
 * The parameter of the point where the ray leaving the centre at `angle`
 * (radians, measured from the major axis) meets the ellipse: `tan t = tan(angle)
 * / ratio`. This is the conversion AutoCAD's elliptical-arc prompts need — they
 * ask for an *angle* while the entity stores a parameter.
 */
export function ellipseParamFromAngle(ratio: number, angle: number): number {
  return Math.atan2(Math.sin(angle) / ratio, Math.cos(angle))
}

/** Inverse of {@link ellipseParamFromAngle}. */
export function ellipseAngleFromParam(ratio: number, t: number): number {
  return Math.atan2(Math.sin(t) * ratio, Math.cos(t))
}

/**
 * How finely the parameter range is scanned before refining. The closest point
 * on an ellipse has **no closed form** — it reduces to a quartic — so it is
 * solved numerically, and an iteration needs a starting point already in the
 * right basin: the squared distance can have up to four stationary points.
 */
const ELLIPSE_CLOSEST_SAMPLES = 48

/** Cap on the Newton steps, so a pathological query cannot spin. */
const ELLIPSE_CLOSEST_ITERATIONS = 12

/**
 * Closest point on an ellipse, or on the portion of it sweeping from
 * `startParam` to `endParam` when both are given (an elliptical arc). `t`
 * carries the ellipse parameter.
 *
 * Solved by scanning {@link ELLIPSE_CLOSEST_SAMPLES} parameters and refining
 * the best with Newton's method on `d²(t)'`, capped at
 * {@link ELLIPSE_CLOSEST_ITERATIONS} steps and clamped to the swept range. The
 * refinement is kept only when it actually improves on the sample, so a step
 * that escapes towards a maximum cannot make the answer worse than the scan.
 */
export function closestPointOnEllipse(
  center: Vec2,
  majorAxis: Vec2,
  ratio: number,
  p: Vec2,
  startParam?: number,
  endParam?: number
): ClosestResult {
  const a = V.length(majorAxis)
  if (a < 1e-12) {
    return { point: center, distance: V.distance(center, p), t: 0 }
  }
  const axis = V.scale(majorAxis, 1 / a)
  const normal = V.perpendicular(axis)
  const b = a * ratio
  const offset = V.sub(p, center)
  // The query point in the ellipse's own frame, where it is axis-aligned.
  const x = V.dot(offset, axis)
  const y = V.dot(offset, normal)

  const bounded = startParam !== undefined && endParam !== undefined
  const start = bounded ? startParam : 0
  let sweep = bounded ? normalizeAngle(endParam - startParam) : Math.PI * 2
  if (sweep < 1e-9) sweep = Math.PI * 2

  const squaredDistance = (t: number): number => {
    const dx = a * Math.cos(t) - x
    const dy = b * Math.sin(t) - y
    return dx * dx + dy * dy
  }

  let best = start
  let bestSq = Infinity
  for (let i = 0; i <= ELLIPSE_CLOSEST_SAMPLES; i++) {
    const t = start + (sweep * i) / ELLIPSE_CLOSEST_SAMPLES
    const sq = squaredDistance(t)
    if (sq < bestSq) {
      bestSq = sq
      best = t
    }
  }

  let t = best
  for (let i = 0; i < ELLIPSE_CLOSEST_ITERATIONS; i++) {
    const sin = Math.sin(t)
    const cos = Math.cos(t)
    const slope = (b * b - a * a) * sin * cos + a * x * sin - b * y * cos
    const curvature =
      (b * b - a * a) * Math.cos(2 * t) + a * x * cos + b * y * sin
    if (Math.abs(curvature) < 1e-12) break
    let next = t - slope / curvature
    if (!Number.isFinite(next)) break
    if (bounded) next = Math.min(Math.max(next, start), start + sweep)
    const converged = Math.abs(next - t) < 1e-12
    t = next
    if (converged) break
  }
  if (squaredDistance(t) > bestSq) t = best

  const point = ellipsePoint(center, majorAxis, ratio, t)
  return { point, distance: V.distance(point, p), t }
}

/** Halvings of a bracket: past 60 a double no longer narrows. */
const BISECTIONS = 60

/**
 * The parameters in `[start, start + sweep]` where `f` is zero or changes
 * sign, each sign change bisected to full precision: where a curve with no
 * closed-form intersection (an ellipse with a circle) crosses an edge given
 * implicitly. A touch that does not change sign is missed, and so are two
 * crossings within one of the `samples` steps. `settled`, when given, may say
 * of the samples from `i` on that up to `to` they all have one sign, none
 * zero: they are passed unread, as they would change nothing.
 */
export function signChanges(
  f: (t: number) => number,
  start: number,
  sweep: number,
  samples: number,
  settled?: (i: number) => { readonly to: number; readonly sign: number } | null
): number[] {
  const roots: number[] = []
  let t0 = start
  let f0 = f(t0)
  for (let i = 1; i <= samples; i++) {
    const run = settled?.(i - 1)
    if (run && run.sign === Math.sign(f0) && run.to > i - 1) {
      // Only the sign of `f0` is read from here on.
      i = run.to
      t0 = start + (sweep * i) / samples
      f0 = run.sign
      continue
    }
    const t1 = start + (sweep * i) / samples
    const f1 = f(t1)
    if (f0 === 0) {
      roots.push(t0)
    } else if (f0 * f1 < 0) {
      let a = t0
      let b = t1
      let fa = f0
      for (let k = 0; k < BISECTIONS; k++) {
        const m = (a + b) / 2
        const fm = f(m)
        if (fa * fm <= 0) {
          b = m
        } else {
          a = m
          fa = fm
        }
      }
      roots.push((a + b) / 2)
    }
    t0 = t1
    f0 = f1
  }
  if (f0 === 0) roots.push(t0)
  return roots
}

/**
 * The arc passing through three points, oriented so it runs from `a` through
 * `b` to `c`. Returns the circumscribed circle's centre/radius plus the start
 * and end angles of a CCW sweep (they are swapped when the natural order is
 * clockwise). `null` when the points are collinear.
 */
export function arcFrom3Points(
  a: Vec2,
  b: Vec2,
  c: Vec2
): {
  center: Vec2
  radius: number
  startAngle: number
  endAngle: number
} | null {
  const circle = circleFrom3Points(a, b, c)
  if (!circle) return null
  const { center, radius } = circle
  const angA = Math.atan2(a.y - center.y, a.x - center.x)
  const angB = Math.atan2(b.y - center.y, b.x - center.x)
  const angC = Math.atan2(c.y - center.y, c.x - center.x)
  // If b lies on the CCW path from a to c, the arc is CCW a→c; otherwise the
  // sweep through b runs the other way, expressed as the CCW arc c→a.
  const sweepToC = normalizeAngle(angC - angA)
  const sweepToB = normalizeAngle(angB - angA)
  return sweepToB <= sweepToC
    ? { center, radius, startAngle: angA, endAngle: angC }
    : { center, radius, startAngle: angC, endAngle: angA }
}

/**
 * The two tangent points on a circle from an external point `p`. Empty when
 * `p` lies on or inside the circle (no tangent exists). Each tangent line
 * touches the circle at a right angle to its radius — used by the tangent
 * object snap.
 */
export function tangentPointsFromPoint(
  p: Vec2,
  center: Vec2,
  radius: number
): Vec2[] {
  const d = V.sub(p, center)
  const dist = V.length(d)
  if (dist <= radius) return []
  const half = Math.acos(radius / dist)
  const base = Math.atan2(d.y, d.x)
  return [base + half, base - half].map((angle) => ({
    x: center.x + Math.cos(angle) * radius,
    y: center.y + Math.sin(angle) * radius,
  }))
}

/**
 * The lines tangent to two circles, as their pairs of tangent points (on the
 * first, on the second): the two outer ones, then the two that cross between
 * the circles. Fewer when the circles overlap or one holds the other.
 */
export function tangentLinesOfCircles(
  c1: Vec2,
  r1: number,
  c2: Vec2,
  r2: number
): [Vec2, Vec2][] {
  const d = V.sub(c2, c1)
  const dist = V.length(d)
  if (dist < 1e-12) return []
  const v = V.scale(d, 1 / dist)
  const out: [Vec2, Vec2][] = []
  for (const side of [1, -1]) {
    const c = (r1 - side * r2) / dist
    if (c * c > 1) continue
    const h = Math.sqrt(Math.max(0, 1 - c * c))
    for (const turn of [1, -1]) {
      const n = { x: v.x * c - turn * h * v.y, y: v.y * c + turn * h * v.x }
      out.push([V.add(c1, V.scale(n, r1)), V.add(c2, V.scale(n, side * r2))])
    }
  }
  return out
}

/**
 * How near a line may pass a circle's rim, either side, and still touch it
 * once: a share of r², as `r² − h²` is measured (h the centre's distance from
 * the line). WHY: a tangent the engine computes — LINE from `_TAN` to `_TAN`
 * — lands within a double's last bits of the circle, outside as often as
 * inside, and AutoCAD's TRIM, EXTEND and Intersection snap all find the point
 * it touches; with an exact test TRIM's Quick mode found no edge and erased
 * the whole circle.
 */
const TANGENT_TOLERANCE = 1e-9

/**
 * Where the infinite line `a` + t(`b` − `a`) meets a circle, by t: none, the
 * one point it touches, or two. Tangent within {@link TANGENT_TOLERANCE}.
 */
function lineCircleParams(
  a: Vec2,
  b: Vec2,
  center: Vec2,
  radius: number
): number[] {
  const d = V.sub(b, a)
  const f = V.sub(a, center)
  const A = V.dot(d, d)
  if (A === 0) return []
  const B = 2 * V.dot(f, d)
  const C = V.dot(f, f) - radius * radius
  // r² − h², what the discriminant measures: B² − 4AC = 4A(r² − h²).
  const gap = (B * B - 4 * A * C) / (4 * A)
  const tolerance = TANGENT_TOLERANCE * radius * radius
  const mid = -B / (2 * A)
  if (gap < -tolerance) return []
  if (gap <= tolerance) return [mid]
  const half = Math.sqrt(gap / A)
  return [mid - half, mid + half]
}

/** Intersection points between a line segment and a circle (0, 1 or 2). */
export function segmentCircleIntersection(
  a: Vec2,
  b: Vec2,
  center: Vec2,
  radius: number
): Vec2[] {
  const d = V.sub(b, a)
  return lineCircleParams(a, b, center, radius)
    .filter((t) => t >= 0 && t <= 1)
    .map((t) => V.add(a, V.scale(d, t)))
}

/**
 * Intersection points between a line segment and an arc — the subset of the
 * segment/circle intersections whose angle falls within the arc's CCW sweep
 * from `startAngle` to `endAngle`.
 */
export function segmentArcIntersection(
  a: Vec2,
  b: Vec2,
  center: Vec2,
  radius: number,
  startAngle: number,
  endAngle: number
): Vec2[] {
  return segmentCircleIntersection(a, b, center, radius).filter((p) =>
    angleWithinSweep(
      startAngle,
      endAngle,
      Math.atan2(p.y - center.y, p.x - center.x)
    )
  )
}

/**
 * Parametric intersections (t along the *infinite* line through `a`→`b`, where
 * 0 = `a` and 1 = `b`) with a circle — 0, 1 or 2 values, unbounded so points on
 * the segment's extension are included. Unlike {@link segmentCircleIntersection}
 * the `t` values are not clamped to the segment, which is what EXTEND needs to
 * find a circular boundary that lies past an endpoint.
 */
export function lineCircleIntersectionParams(
  a: Vec2,
  b: Vec2,
  center: Vec2,
  radius: number
): number[] {
  return lineCircleParams(a, b, center, radius)
}

/** Intersection of two infinite rays (lines), or `null` when (near) parallel. */
export function intersectRays(a: Ray, b: Ray): Vec2 | null {
  const denom = V.cross(a.dir, b.dir)
  if (Math.abs(denom) < 1e-12) return null
  const diff = V.sub(b.origin, a.origin)
  const t = V.cross(diff, b.dir) / denom
  return V.add(a.origin, V.scale(a.dir, t))
}

export function projectPointOntoRay(p: Vec2, ray: Ray): Vec2 {
  const t = V.dot(V.sub(p, ray.origin), ray.dir)
  return V.add(ray.origin, V.scale(ray.dir, t))
}

/** A line (infinite, through `a` and `b`) or a circle a circle can touch. */
export type TangentTarget =
  | { readonly kind: "line"; readonly a: Vec2; readonly b: Vec2 }
  | { readonly kind: "circle"; readonly center: Vec2; readonly radius: number }

/** A circle tangent to two targets: its centre and where it touches each. */
export interface TangentCircle {
  readonly center: Vec2
  readonly touchFirst: Vec2
  readonly touchSecond: Vec2
}

/**
 * Every circle of radius `r` tangent to both targets. Its centre lies at `r`
 * from each — on a line's two parallels, on a circle's concentric circles of
 * radius `R + r` and `|R − r|` — so the centres are where those loci cross.
 */
export function circlesTangentToBoth(
  first: TangentTarget,
  second: TangentTarget,
  r: number
): TangentCircle[] {
  if (!(r > 0)) return []
  const out: TangentCircle[] = []
  for (const a of centreLoci(first, r)) {
    for (const b of centreLoci(second, r)) {
      for (const center of lociCrossings(a, b)) {
        const touchFirst = touchPoint(first, center, r)
        const touchSecond = touchPoint(second, center, r)
        if (touchFirst && touchSecond) {
          out.push({ center, touchFirst, touchSecond })
        }
      }
    }
  }
  return out
}

function centreLoci(target: TangentTarget, r: number): TangentTarget[] {
  if (target.kind === "circle") {
    const inner = Math.abs(target.radius - r)
    return [
      { ...target, radius: target.radius + r },
      ...(inner > 1e-12 ? [{ ...target, radius: inner }] : []),
    ]
  }
  const dir = V.sub(target.b, target.a)
  const len = V.length(dir)
  if (len < 1e-12) return []
  const shift = V.scale(V.perpendicular(dir), r / len)
  return [-1, 1].map((sign) => ({
    kind: "line" as const,
    a: V.add(target.a, V.scale(shift, sign)),
    b: V.add(target.b, V.scale(shift, sign)),
  }))
}

function lociCrossings(a: TangentTarget, b: TangentTarget): Vec2[] {
  if (a.kind === "line" && b.kind === "line") {
    const hit = infiniteLineIntersection(a.a, a.b, b.a, b.b)
    return hit ? [hit.point] : []
  }
  if (a.kind === "circle" && b.kind === "circle") {
    return circleCircleIntersection(a.center, a.radius, b.center, b.radius)
  }
  if (a.kind === "circle") return lociCrossings(b, a)
  if (b.kind !== "circle") return []
  const d = V.sub(a.b, a.a)
  return lineCircleIntersectionParams(a.a, a.b, b.center, b.radius).map((t) =>
    V.add(a.a, V.scale(d, t))
  )
}

function touchPoint(
  target: TangentTarget,
  center: Vec2,
  r: number
): Vec2 | null {
  if (target.kind === "line") {
    return closestPointOnInfiniteLine(target.a, target.b, center).point
  }
  const away = V.sub(center, target.center)
  const len = V.length(away)
  if (len < 1e-12) return null
  // The near side, unless the target lies inside the new circle (r > R on
  // the inner locus), which it then touches on its far side.
  const near = V.add(target.center, V.scale(away, target.radius / len))
  const far = V.sub(target.center, V.scale(away, target.radius / len))
  return Math.abs(V.distance(center, near) - r) <=
    Math.abs(V.distance(center, far) - r)
    ? near
    : far
}

/**
 * What a circle of a tangent construction must meet: pass through a point,
 * touch a line (infinite) or a circle, or have its centre on a line — CIRCLE's
 * Perpendicular to a line among 3P's points (probes circle/p337d, p10).
 */
export type CircleConstraint =
  | { readonly kind: "point"; readonly point: Vec2 }
  | TangentTarget
  | { readonly kind: "centerOn"; readonly a: Vec2; readonly b: Vec2 }

/** A circle meeting its constraints, and where it meets each, in their order. */
export interface ConstrainedCircle {
  readonly center: Vec2
  readonly radius: number
  /** The point itself, the touch on a line or a circle, the centre on a line. */
  readonly touches: readonly Vec2[]
}

/**
 * Every circle meeting three constraints — Apollonius' problem. A point is a
 * circle of radius 0 and each circle is touched from outside or inside, so
 * with `Q = x² + y² − r²` every constraint is linear in (x, y, r, Q): a circle
 * `Q − 2c·(x, y) ∓ 2Rr + |c|² − R² = 0`, a line `n·(x, y) + d = ±r`, a centre
 * on a line `n·(x, y) + d = 0`. Each of the sign sets leaves a line of
 * solutions, which `Q`'s own definition cuts in at most two.
 */
export function circlesMeetingThree(
  constraints: readonly [CircleConstraint, CircleConstraint, CircleConstraint]
): ConstrainedCircle[] {
  // Solved about the constraints' own middle and size, so the thresholds
  // below are relative to the drawing, whatever its units.
  const anchors = constraints.flatMap(anchorsOf)
  const origin = V.scale(
    anchors.reduce((sum, q) => V.add(sum, q), V.zero()),
    1 / anchors.length
  )
  const scale = Math.max(
    1e-12,
    ...anchors.map((q) => V.distance(q, origin)),
    ...constraints.map((c) => (c.kind === "circle" ? c.radius : 0))
  )
  const local = constraints.map((c) => toLocal(c, origin, scale))
  const found: { center: Vec2; radius: number }[] = []
  for (const signs of signSets(local)) {
    const rows = local.map((c, i) => constraintRow(c, signs[i]))
    for (const [x, y, r] of solveRows(rows)) {
      if (!(r > 1e-9)) continue
      const center = { x, y }
      if (!local.every((c, i) => meetsLocal(c, signs[i], center, r))) continue
      if (
        found.some(
          (f) =>
            V.distance(f.center, center) < 1e-9 && Math.abs(f.radius - r) < 1e-9
        )
      ) {
        continue
      }
      found.push({ center, radius: r })
    }
  }
  return found.map(({ center, radius }) => {
    const world = {
      center: V.add(origin, V.scale(center, scale)),
      radius: radius * scale,
    }
    return {
      ...world,
      touches: constraints.map((c) =>
        constraintTouch(c, world.center, world.radius)
      ),
    }
  })
}

/**
 * Of the fitting circles, the one whose touches lie nearest the picks: the
 * least sum of squared distances, AutoCAD's choice in Ttr, Tan-Tan-Tan and
 * 2P's (45 console cases fit it, the plain sum not; CIRCLE-D30). Among equal
 * ones, the first.
 */
export function nearestToPicks<T>(
  fits: readonly T[],
  picks: readonly Vec2[],
  touches: (fit: T) => readonly Vec2[]
): T | null {
  let best: T | null = null
  let bestReach = Infinity
  for (const fit of fits) {
    const reach = touches(fit).reduce((sum, touch, i) => {
      const gap = V.distance(touch, picks[i])
      return sum + gap * gap
    }, 0)
    if (reach < bestReach) {
      best = fit
      bestReach = reach
    }
  }
  return best
}

/** One end of a diameter: what it lies on, and where that was picked. */
export interface DiameterEnd {
  readonly constraint: CircleConstraint
  readonly pick: Vec2
}

/**
 * The circle on a diameter between two constraints — CIRCLE's 2P with a
 * deferred Tangent. A circle touched at a diameter's end has the diameter
 * square to it there, so the diameter lies on the line through the two
 * centres (a point's own, a circle's), and an end on a line is the foot from
 * the other end's centre. A circle's end is the crossing nearer its pick
 * (probes circle/p08, p09, p334, p370, p374). Null for two lines, concentric
 * circles or one point twice.
 */
export function circleOnDiameter(
  first: DiameterEnd,
  second: DiameterEnd
): { center: Vec2; radius: number } | null {
  const a = first.constraint
  const b = second.constraint
  if (a.kind === "centerOn" || b.kind === "centerOn") return null
  let ends: [Vec2, Vec2] | null
  if (a.kind === "line" && b.kind === "line") ends = null
  else if (a.kind === "line") {
    const flipped = lineEnd(a, second)
    ends = flipped && [flipped[1], flipped[0]]
  } else if (b.kind === "line") ends = lineEnd(b, first)
  else {
    const from = centreOf(a)
    const to = centreOf(b)
    const along = V.sub(to, from)
    const length = V.length(along)
    if (length < 1e-12) return null
    const u = V.scale(along, 1 / length)
    ends = [diameterEnd(first, u), diameterEnd(second, u)]
  }
  if (!ends) return null
  const radius = V.distance(ends[0], ends[1]) / 2
  if (!(radius > 1e-12)) return null
  return { center: V.midpoint(ends[0], ends[1]), radius }
}

/** The ends when one lies on `line`: [the other's, the foot on the line]. */
function lineEnd(
  line: { readonly a: Vec2; readonly b: Vec2 },
  other: DiameterEnd
): [Vec2, Vec2] | null {
  const c = other.constraint
  if (c.kind !== "point" && c.kind !== "circle") return null
  const centre = centreOf(c)
  const foot = closestPointOnInfiniteLine(line.a, line.b, centre).point
  if (c.kind === "point") return [c.point, foot]
  const toward = V.sub(foot, centre)
  const length = V.length(toward)
  const u =
    length > 1e-12
      ? V.scale(toward, 1 / length)
      : V.normalize(V.perpendicular(V.sub(line.b, line.a)))
  return [diameterEnd(other, u), foot]
}

/** A point's end is itself; a circle's, its crossing with the line along `u`. */
function diameterEnd(end: DiameterEnd, u: Vec2): Vec2 {
  const c = end.constraint
  if (c.kind !== "circle") return centreOf(c)
  const back = V.sub(c.center, V.scale(u, c.radius))
  const ahead = V.add(c.center, V.scale(u, c.radius))
  const gapBack = V.distance(back, end.pick)
  const gapAhead = V.distance(ahead, end.pick)
  if (Math.abs(gapBack - gapAhead) > 1e-9 * Math.max(1, c.radius)) {
    return gapBack < gapAhead ? back : ahead
  }
  // WHY counter-clockwise from the pick: a pick square to the line of
  // centres is as near both, and AutoCAD then takes the crossing the pick
  // reaches first turning counter-clockwise (probes circle/p02, p334e, p334f).
  const turn = (q: Vec2) =>
    normalizeAngle(
      angleOf(V.sub(q, c.center)) - angleOf(V.sub(end.pick, c.center))
    ) || 2 * Math.PI
  return turn(back) <= turn(ahead) ? back : ahead
}

function angleOf(v: Vec2): number {
  return Math.atan2(v.y, v.x)
}

function centreOf(c: CircleConstraint): Vec2 {
  switch (c.kind) {
    case "point":
      return c.point
    case "circle":
      return c.center
    default:
      return c.a
  }
}

/** The points that place a constraint, to centre and size the problem on. */
function anchorsOf(c: CircleConstraint): Vec2[] {
  switch (c.kind) {
    case "point":
      return [c.point]
    case "circle":
      return [c.center]
    default:
      return [c.a, c.b]
  }
}

function toLocal(
  c: CircleConstraint,
  origin: Vec2,
  scale: number
): CircleConstraint {
  const at = (q: Vec2) => V.scale(V.sub(q, origin), 1 / scale)
  switch (c.kind) {
    case "point":
      return { kind: "point", point: at(c.point) }
    case "circle":
      return { kind: "circle", center: at(c.center), radius: c.radius / scale }
    default:
      return { kind: c.kind, a: at(c.a), b: at(c.b) }
  }
}

/** Outside and inside for a circle, both sides for a line, one way else. */
function signSets(constraints: readonly CircleConstraint[]): number[][] {
  let sets: number[][] = [[]]
  for (const c of constraints) {
    const signs =
      c.kind === "line" || (c.kind === "circle" && c.radius > 0) ? [1, -1] : [1]
    sets = sets.flatMap((set) => signs.map((sign) => [...set, sign]))
  }
  return sets
}

/**
 * A constraint as `[x, y, r, Q, constant]`, the coefficients of a linear
 * equation in x, y, r and `Q = x² + y² − r²` (see {@link circlesMeetingThree}).
 */
function constraintRow(c: CircleConstraint, sign: number): number[] {
  if (c.kind === "point" || c.kind === "circle") {
    const centre = centreOf(c)
    const radius = c.kind === "circle" ? c.radius : 0
    return [
      -2 * centre.x,
      -2 * centre.y,
      -2 * sign * radius,
      1,
      centre.x * centre.x + centre.y * centre.y - radius * radius,
    ]
  }
  const n = V.normalize(V.perpendicular(V.sub(c.b, c.a)))
  return [n.x, n.y, c.kind === "line" ? -sign : 0, 0, -V.dot(n, c.a)]
}

/**
 * The (x, y, r) of three rows: three of the four unknowns solved in terms of
 * the fourth, the best-conditioned choice, and that put into `Q`'s definition.
 */
function solveRows(rows: readonly number[][]): [number, number, number][] {
  let best: { free: number; cols: number[]; det: number } | null = null
  for (let free = 0; free < 4; free++) {
    const cols = [0, 1, 2, 3].filter((j) => j !== free)
    const det = det3(rows.map((row) => cols.map((j) => row[j])))
    if (!best || Math.abs(det) > Math.abs(best.det)) best = { free, cols, det }
  }
  if (!best || Math.abs(best.det) < 1e-10) return []
  const { free, cols } = best
  const m = rows.map((row) => cols.map((j) => row[j]))
  const base = cramer(
    m,
    rows.map((row) => -row[4])
  )
  const slope = cramer(
    m,
    rows.map((row) => -row[free])
  )
  // Each unknown as base + slope·t, t being the free one.
  const unknown = (k: number): [number, number] =>
    k === free ? [0, 1] : [base[cols.indexOf(k)], slope[cols.indexOf(k)]]
  const [[xa, xb], [ya, yb], [ra, rb], [qa, qb]] = [0, 1, 2, 3].map(unknown)
  // x² + y² − r² − Q = 0, a quadratic in t.
  const qA = xb * xb + yb * yb - rb * rb
  const qB = 2 * (xa * xb + ya * yb - ra * rb) - qb
  const qC = xa * xa + ya * ya - ra * ra - qa
  const roots: number[] = []
  if (Math.abs(qA) < 1e-12) {
    if (Math.abs(qB) > 1e-12) roots.push(-qC / qB)
  } else {
    const disc = qB * qB - 4 * qA * qC
    if (disc < -1e-9 * Math.max(1, qB * qB)) return []
    const root = Math.sqrt(Math.max(0, disc))
    // The far root by the formula, the near one from their product C / A:
    // (−B ± √disc) / 2A cancels in the near one when they lie 10¹⁰ apart, a
    // small circle beside a large one off a nearly square line, 10⁻⁶ off
    // (primitives.test.ts). In the formula's order, − then +. A double root
    // (disc rounded up to 0) is −B / 2A twice: C / q there would carry C's
    // rounding unbounded.
    const q = -(qB + (qB < 0 ? -root : root)) / 2
    const far = q / qA
    const near = disc > 0 ? qC / q : far
    roots.push(...(qB < 0 ? [near, far] : [far, near]))
  }
  return roots.map((t) => [xa + xb * t, ya + yb * t, ra + rb * t])
}

function det3(m: readonly number[][]): number {
  return (
    m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) -
    m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) +
    m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0])
  )
}

function cramer(m: readonly number[][], rhs: readonly number[]): number[] {
  const det = det3(m)
  return [0, 1, 2].map(
    (j) =>
      det3(m.map((row, i) => row.map((v, k) => (k === j ? rhs[i] : v)))) / det
  )
}

/** Whether a solution meets its constraint with the sign it was solved for. */
function meetsLocal(
  c: CircleConstraint,
  sign: number,
  center: Vec2,
  r: number
): boolean {
  const tolerance = 1e-7 * Math.max(1, r, V.length(center))
  if (c.kind === "point" || c.kind === "circle") {
    const radius = c.kind === "circle" ? c.radius : 0
    return (
      Math.abs(V.distance(center, centreOf(c)) - Math.abs(r + sign * radius)) <=
      tolerance
    )
  }
  const n = V.normalize(V.perpendicular(V.sub(c.b, c.a)))
  const offset = V.dot(n, V.sub(center, c.a))
  return Math.abs(offset - (c.kind === "line" ? sign * r : 0)) <= tolerance
}

function constraintTouch(
  c: CircleConstraint,
  center: Vec2,
  radius: number
): Vec2 {
  switch (c.kind) {
    case "point":
      return c.point
    case "centerOn":
      return center
    default:
      return touchPoint(c, center, radius) ?? center
  }
}
