import { Vec3, cross3, dot3, length3, normalize3, sub3 } from "./Vec3"
import { V } from "./Vec2"
import { worldToAxes } from "./ocs"
import { MODEL_TOLERANCE, PlanarCurve } from "./planarCurves"
import { LoftSection, frameOf } from "./lofts"
import { LoftPath, planeCrossings } from "./pathLofts"
import { profileMoved } from "./pathSweeps"
import { railBreaks, railFirst, railPoint, railSweepFolds } from "./railSweeps"
import { Brep, SweepMotion, brepIsClosed } from "./solids"
import { PlanarProfile, railSweepBrep } from "./sweeps"

/**
 * LOFT's solid through cross sections along one guide (loft/l113,
 * l118–l125, l145), where the sections are one shape moved: each the first
 * moved by where the guide meets it less where it meets the first. Then
 * the solid is the first section moved along the guide, never turned, each
 * of its points running a copy of the guide: Brep.GetVolume holds Cavalieri's
 * volume to the last digit whatever the guide does (l118's arc bulging off
 * centre, 2000π; l121 a spline through three circles; l122 circles set off
 * each other; l145 a spline out of a plane), and each side's area is the
 * section's edge carried along the guide (l118: 1285.362006888, l120's
 * squares 404.676409251 a side, l123 along an elliptical arc), however the
 * guide was drawn (l124 past the sections, l125 from the last).
 *
 * Sections of different sizes are another surface, not built: the guide
 * still carries each level, which is S(u, v) = G(v) + R(u, v) with R the
 * same whatever the guide's shape or plane (l137, l138, l159). Along the
 * section's normal at the guide R runs by 3v² − 2v³, along its tangent by
 * that plus m(u)·(v − 3v² + 2v³), m a function of the section's parameter
 * alone (l156–l161) with no closed form found; a polygon's levels leave
 * the plane (l141), and several guides blend by weights that run past
 * their neighbours (l140). The entry's Missing holds the figures.
 */

/** Why no solid: the guide misses a section (114036, l131, l132), leaves one along its plane (114011, l136), or the solid is not one this kernel makes. */
export type GuideLoftRefusal = "misses" | "flat" | "unable"

export type GuideLoftResult =
  | { readonly brep: Brep; readonly refusal?: undefined }
  | { readonly brep?: undefined; readonly refusal: GuideLoftRefusal }

type CurveSection = Exclude<LoftSection, { kind: "point" }>

/** How far from the section's curve `p` lies, within its plane and out of it. */
function offSection(s: CurveSection, p: Vec3): number {
  if (s.kind === "ellipse") {
    const d = sub3(p, s.center)
    const a = length3(s.majorAxis)
    const b = length3(s.minorAxis)
    const x = dot3(d, s.majorAxis) / a
    const y = dot3(d, s.minorAxis) / b
    const normal = normalize3(cross3(s.majorAxis, s.minorAxis))!
    const r = Math.hypot(x / a, y / b)
    // Along the ray from the centre, the ellipse lies at 1/r of the way.
    const across =
      r === 0 ? Math.min(a, b) : Math.hypot(x, y) * Math.abs(1 - 1 / r)
    return Math.max(Math.abs(dot3(d, normal)), across)
  }
  let best = Infinity
  const n = s.corners.length
  for (let i = 0; i < n; i++) {
    const a = s.corners[i]
    const ab = sub3(s.corners[(i + 1) % n], a)
    const t = Math.max(0, Math.min(1, dot3(sub3(p, a), ab) / dot3(ab, ab)))
    best = Math.min(
      best,
      length3(
        sub3(p, { x: a.x + ab.x * t, y: a.y + ab.y * t, z: a.z + ab.z * t })
      )
    )
  }
  return best
}

/** Whether `b` moved by `shift` is `a`: the same curve as a set of points, whichever way round or from wherever it starts. */
function sameShape(
  a: CurveSection,
  b: CurveSection,
  shift: Vec3,
  tol: number
): boolean {
  const at = (p: Vec3) => ({
    x: p.x + shift.x,
    y: p.y + shift.y,
    z: p.z + shift.z,
  })
  if (a.kind === "ellipse" && b.kind === "ellipse") {
    if (length3(sub3(at(b.center), a.center)) > tol) return false
    const na = normalize3(cross3(a.majorAxis, a.minorAxis))
    const nb = normalize3(cross3(b.majorAxis, b.minorAxis))
    if (!na || !nb || length3(cross3(na, nb)) > 1e-9) return false
    const ra = [length3(a.majorAxis), length3(a.minorAxis)].sort(
      (x, y) => x - y
    )
    const rb = [length3(b.majorAxis), length3(b.minorAxis)].sort(
      (x, y) => x - y
    )
    if (Math.abs(ra[0] - rb[0]) > tol || Math.abs(ra[1] - rb[1]) > tol) {
      return false
    }
    if (ra[1] - ra[0] <= tol) return true
    // Not a circle: the long axes along each other.
    const long = (s: typeof a) =>
      length3(s.majorAxis) >= length3(s.minorAxis) ? s.majorAxis : s.minorAxis
    return length3(cross3(normalize3(long(a))!, normalize3(long(b))!)) <= 1e-9
  }
  if (a.kind !== "polygon" || b.kind !== "polygon") return false
  const n = a.corners.length
  if (b.corners.length !== n) return false
  // Corner by corner round the outline, either way, from wherever it
  // starts: the same corners joined in another order are another shape.
  const near = (p: Vec3, q: Vec3) => length3(sub3(at(p), q)) <= tol
  const k = a.corners.findIndex((q) => near(b.corners[0], q))
  if (k < 0) return false
  const round = (way: 1 | -1) =>
    b.corners.every((p, i) => near(p, a.corners[(((k + way * i) % n) + n) % n]))
  return round(1) || round(-1)
}

/**
 * The profile's outline started where the guide meets it, `p`, when it is
 * a whole circle or ellipse, so that its side keeps an edge along the guide
 * (l118's MPDUMP: two vertices, the circles and the guide's copy). A
 * polygon is kept as it is, its corners its only vertices even where the
 * guide meets a side between them (l147). Null for a profile of more than
 * one loop, which no section here is.
 */
function startedAt(profile: PlanarProfile, p: Vec3): PlanarProfile | null {
  const face = profile.faces.length === 1 ? profile.faces[0] : null
  const loop = face && face.loops.length === 1 ? face.loops[0] : null
  if (!loop) return null
  const only = loop.length === 1 ? loop[0] : null
  if (only?.kind !== "arc" && only?.kind !== "ellipse") return profile
  const q = worldToAxes(profile.axes, p)
  const d = V.sub({ x: q.x, y: q.y }, only.center)
  let curve: PlanarCurve
  if (only.kind === "arc") {
    curve = { ...only, startAngle: Math.atan2(d.y, d.x) }
  } else {
    const a = V.length(only.majorAxis)
    const x = V.dot(d, only.majorAxis) / a
    const y = V.dot(d, V.perpendicular(only.majorAxis)) / a / only.ratio
    curve = { ...only, startParam: Math.atan2(y, x) }
  }
  return { ...profile, faces: [{ loops: [[curve]] }] }
}

/** Steps each smooth piece of the guide is read at for running along a section's plane. */
const RISE_STEPS = 64

/**
 * LOFT's solid through `sections` (in order, as picked) along `guide`, its
 * first section's region `profile` carried (see the module's comment).
 */
export function loftAlongGuideBrep(
  profile: PlanarProfile,
  sections: readonly LoftSection[],
  guide: LoftPath
): GuideLoftResult {
  const curves = sections.filter((s): s is CurveSection => s.kind !== "point")
  if (curves.length !== sections.length || curves.length < 2) {
    return { refusal: "unable" }
  }
  const size = Math.max(
    1,
    ...curves.map((s) =>
      s.kind === "ellipse"
        ? length3(s.center) + length3(s.majorAxis) + length3(s.minorAxis)
        : Math.max(...s.corners.map(length3))
    )
  )
  const tol = MODEL_TOLERANCE * size
  const stations: number[] = []
  for (const s of curves) {
    const frame = frameOf(s)
    if (!frame) return { refusal: "unable" }
    const meets = planeCrossings(guide, frame.center, frame.normal).filter(
      (t) => offSection(s, railPoint(guide.rail, t)) <= tol
    )
    if (meets.length === 0) return { refusal: "misses" }
    if (meets.length > 1) return { refusal: "unable" }
    stations.push(meets[0])
  }
  const way = Math.sign(stations[1] - stations[0])
  for (let i = 1; i < stations.length; i++) {
    if (Math.sign(stations[i] - stations[i - 1]) !== way || way === 0) {
      return { refusal: "unable" }
    }
  }
  const points = stations.map((t) => railPoint(guide.rail, t))
  for (let i = 1; i < curves.length; i++) {
    if (!sameShape(curves[0], curves[i], sub3(points[0], points[i]), tol)) {
      return { refusal: "unable" }
    }
  }
  const first = way > 0 ? 0 : curves.length - 1
  const lo = stations[first]
  const hi = stations[curves.length - 1 - first]
  // The guide must cross the sections' planes, never run along them: at
  // its ends ACIS says 114011 (l136), and between them the side would fold.
  const normal = frameOf(curves[0])!.normal
  const rise = (t: number) => {
    const d = normalize3(railFirst(guide.rail, t))
    return d ? dot3(d, normal) : 0
  }
  const sign = Math.sign(rise(lo))
  if (Math.abs(rise(lo)) <= 1e-9 || Math.abs(rise(hi)) <= 1e-9) {
    return { refusal: "flat" }
  }
  const breaks = railBreaks(guide.rail, lo, hi)
  for (let k = 1; k < breaks.length; k++) {
    for (let i = 0; i <= RISE_STEPS; i++) {
      const t = breaks[k - 1] + ((breaks[k] - breaks[k - 1]) * i) / RISE_STEPS
      if (!(rise(t) * sign > 1e-9)) return { refusal: "unable" }
    }
  }
  const moved =
    first === 0
      ? profile
      : profileMoved(profile, (d) => d, sub3(points[first], points[0]))
  const start = startedAt(moved, points[first])
  if (!start) return { refusal: "unable" }
  const motion: SweepMotion = {
    rail: guide.rail,
    range: [lo, hi],
    scale: 1,
    twist: 0,
    fixed: true,
  }
  try {
    const brep = railSweepBrep(start, [motion], true)
    return brep && brepIsClosed(brep) && !railSweepFolds(brep)
      ? { brep }
      : { refusal: "unable" }
  } catch {
    return { refusal: "unable" }
  }
}
