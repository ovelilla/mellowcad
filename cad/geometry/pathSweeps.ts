import type { Vec2 } from "./Vec2"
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
import { Axes3, arbitraryAxis, axesToWorld, worldToAxes } from "./ocs"
import {
  MODEL_TOLERANCE,
  PlanarCurve,
  PlanarSimilarity,
  curveBox,
  curveMapped,
  curvePoint,
  rayCrossings,
} from "./planarCurves"
import { Brep, RailCurve, SweepMotion, boxBrep, brepIsClosed } from "./solids"
import { turnedAbout } from "./faceDomains"
import {
  PlanarProfile,
  extrusionBrep,
  railSweepBrep,
  revolutionBrep,
  revolveSide,
} from "./sweeps"
import {
  type BSplineCurve,
  bsplineBreakpoints,
  bsplineDomain,
  bsplineLength,
  bsplineReversed,
} from "./nurbs"
import { gaussRule } from "./quadrature"
import {
  motionCloses,
  railBreaks,
  railFirst,
  railPlane,
  railPoint,
  railSweepFolds,
  railTangent,
} from "./railSweeps"
import { brepBoolean } from "./solidBooleans"

/**
 * A piece of a sweep path in space, run from its start: a segment, an arc
 * turned `angle` radians (up to a whole turn) right-handed about the unit
 * `axis` through `center`, from `start`, or a stretch of a curve the general
 * sweep runs along (an ellipse's or a spline's, `railSweeps.ts`), from
 * `range[0]` of its parameter to `range[1]`, either way.
 */
export type PathPiece =
  | { readonly kind: "line"; readonly start: Vec3; readonly end: Vec3 }
  | {
      readonly kind: "arc"
      readonly center: Vec3
      readonly axis: Vec3
      readonly start: Vec3
      readonly angle: number
    }
  | {
      readonly kind: "rail"
      readonly rail: RailCurve
      readonly range: readonly [number, number]
    }

/** A path SWEEP carries a profile along: its pieces end to end, closed when the last ends where the first starts. */
export interface SweepPath {
  readonly pieces: readonly PathPiece[]
  readonly closed: boolean
}

export function pieceStart(p: PathPiece): Vec3 {
  return p.kind === "rail" ? railPoint(p.rail, p.range[0]) : p.start
}

export function pieceEnd(p: PathPiece): Vec3 {
  if (p.kind === "rail") return railPoint(p.rail, p.range[1])
  return p.kind === "line"
    ? p.end
    : turnedAbout(p.start, p.center, p.axis, p.angle)
}

/** The unit direction the piece runs in at `t` of its way (0 its start, 1 its end). */
export function pieceTangent(p: PathPiece, t: number): Vec3 {
  if (p.kind === "line") return normalize3(sub3(p.end, p.start))!
  if (p.kind === "rail") {
    const [a, b] = p.range
    const d = railTangent(p.rail, a + (b - a) * t)
    return b >= a ? d : scale3(d, -1)
  }
  const at = turnedAbout(p.start, p.center, p.axis, p.angle * t)
  return normalize3(cross3(p.axis, sub3(at, p.center)))!
}

/** Gauss pieces a rail's length is measured on, per smooth piece of it. */
const LENGTH_PARTS = 4

export function pieceLength(p: PathPiece): number {
  if (p.kind === "line") return length3(sub3(p.end, p.start))
  if (p.kind === "rail") {
    const [a, b] = p.range
    if (p.rail.kind === "spline") {
      return bsplineLength(p.rail.curve, Math.min(a, b), Math.max(a, b))
    }
    const cuts = railBreaks(p.rail, Math.min(a, b), Math.max(a, b))
    let sum = 0
    for (let k = 1; k < cuts.length; k++) {
      for (const { t, w } of gaussRule(cuts[k - 1], cuts[k], LENGTH_PARTS)) {
        sum += w * length3(railFirst(p.rail, t))
      }
    }
    return sum
  }
  const r = sub3(p.start, p.center)
  const radius = length3(sub3(r, scale3(p.axis, dot3(r, p.axis))))
  return radius * p.angle
}

export function pathLength(path: SweepPath): number {
  return path.pieces.reduce((sum, p) => sum + pieceLength(p), 0)
}

export function pathStart(path: SweepPath): Vec3 {
  return pieceStart(path.pieces[0])
}

export function pathEnd(path: SweepPath): Vec3 {
  return pieceEnd(path.pieces[path.pieces.length - 1])
}

/** The direction the path leaves its start in. */
export function pathStartTangent(path: SweepPath): Vec3 {
  return pieceTangent(path.pieces[0], 0)
}

/** The path run from its end back to its start. */
export function pathReversed(path: SweepPath): SweepPath {
  const pieces = [...path.pieces].reverse().map((p): PathPiece => {
    if (p.kind === "line") return { kind: "line", start: p.end, end: p.start }
    if (p.kind === "rail") return { ...p, range: [p.range[1], p.range[0]] }
    return { ...p, start: pieceEnd(p), axis: scale3(p.axis, -1) }
  })
  return { pieces, closed: path.closed }
}

/** A rotation of space, as the map of a direction. */
type Turn = (d: Vec3) => Vec3

const IDENTITY: Turn = (d) => d

function turnAbout(axis: Vec3, angle: number): Turn {
  const origin = { x: 0, y: 0, z: 0 }
  return (d) => turnedAbout(d, origin, axis, angle)
}

/**
 * The profile moved rigidly, each point p to `turn(p) + shift`: its axes
 * turned, its loops shifted in its new plane by what `shift` adds there.
 */
export function profileMoved(
  profile: PlanarProfile,
  turn: Turn,
  shift: Vec3
): PlanarProfile {
  const axes: Axes3 = {
    x: turn(profile.axes.x),
    y: turn(profile.axes.y),
    z: turn(profile.axes.z),
  }
  const d = worldToAxes(axes, shift)
  const map: PlanarSimilarity = {
    linear: { xx: 1, xy: 0, yx: 0, yy: 1 },
    translation: { x: d.x, y: d.y },
  }
  return {
    axes,
    elevation: profile.elevation + d.z,
    faces: profile.faces.map((face) => ({
      loops: face.loops.map((loop) => loop.map((c) => curveMapped(c, map))),
    })),
  }
}

/** The profile turned `angle` round the line through `origin` along the unit `axis`. */
function profileTurned(
  profile: PlanarProfile,
  origin: Vec3,
  axis: Vec3,
  angle: number
): PlanarProfile {
  const turn = turnAbout(axis, angle)
  return profileMoved(profile, turn, sub3(origin, turn(origin)))
}

const WORLD_Z: Vec3 = { x: 0, y: 0, z: 1 }

/**
 * The axes SWEEP lays a profile in at the path's start when it aligns it
 * (sweeps/s13, s16–s26, s31–s35, s38, s59): Z along the path's tangent T,
 * X along Z × T if T.y ≤ 0 or T × Z if T.y > 0 (so X never points to −X),
 * the WCS's X when T runs along Z, and Y = T × X. The profile's own OCS axes
 * go to them, whatever it was turned to: a vertical profile and a level one
 * end alike (s29, s31). `arc`: T is an arc's tangent, whose T.y nought along
 * −X counts as above it (below).
 */
export function alignedAxes(tangent: Vec3, arc = false): Axes3 {
  const t = normalize3(tangent)!
  const level = Math.abs(t.x) <= 1e-12 && Math.abs(t.y) <= 1e-12
  // WHY: a line running along −X lays X along −Y (s138), but an arc leaving
  // a point where it runs along −X lays it along +Y, whichever way round it
  // turns and whichever end it starts from (s167, s169, s171, s173, s175,
  // s177; along +X, +Y as a line: s166, s168, s170, s172, s174, s176): its
  // T.y there is the sine of its heading, π's (1.2e-16), never 0. That is
  // s131's turn (its path run back from (60, 20), the profile on the
  // corner's inside as AutoCAD lays it), where it seemed run from its start.
  const above = t.y > 1e-12 || (arc && Math.abs(t.y) <= 1e-12 && t.x < 0)
  const x = level
    ? { x: 1, y: 0, z: 0 }
    : normalize3(above ? cross3(t, WORLD_Z) : cross3(WORLD_Z, t))!
  return { x, y: cross3(t, x), z: t }
}

/**
 * Where SWEEP lays the profiles before it sweeps them: moved rigidly, `base`
 * to the path's start; aligned (Alignment Yes, the default), the first
 * profile's axes to {@link alignedAxes} of the path's tangent there, unless
 * the profile already lies square to the path (its normal along the tangent
 * either way: s25, s27, s29, s30), when it is only moved; not aligned, only
 * moved (s58, s62).
 */
export function sweepPlacement(
  axes: Axes3,
  base: Vec3,
  path: SweepPath,
  align: boolean
): { readonly turn: Turn; readonly shift: Vec3 } {
  const start = pathStart(path)
  const tangent = pathStartTangent(path)
  const square = length3(cross3(axes.z, tangent)) <= 1e-9
  let turn = IDENTITY
  if (align && !square) {
    const to = alignedAxes(tangent, path.pieces[0].kind === "arc")
    turn = (d) => axesToWorld(to, worldToAxes(axes, d))
  }
  return { turn, shift: sub3(start, turn(base)) }
}

/**
 * Where a corner of the path turns the profile: about `axis` through `point`,
 * by `angle`, from `into` to `out`; `mitre`, the bisector plane's normal the
 * way the path runs on, where the pieces either side are both segments.
 */
interface Corner {
  readonly point: Vec3
  readonly axis: Vec3
  readonly angle: number
  readonly into: Vec3
  readonly out: Vec3
  readonly mitre: Vec3 | null
}

/** A turn sharper than this: the path turns back on itself, which no sweep runs (**unverified** in AutoCAD). */
const SHARPEST = Math.PI - 1e-3

/** The corner where `next` leaves `prev`'s end, null where they run on tangent; undefined past a turn back. */
function cornerOf(prev: PathPiece, next: PathPiece): Corner | null | undefined {
  const into = pieceTangent(prev, 1)
  const out = pieceTangent(next, 0)
  const angle = Math.atan2(length3(cross3(into, out)), dot3(into, out))
  if (angle <= 1e-9) return null
  if (angle > SHARPEST) return undefined
  const straight = prev.kind === "line" && next.kind === "line"
  return {
    point: pieceStart(next),
    axis: normalize3(cross3(into, out))!,
    angle,
    into,
    out,
    mitre: straight ? normalize3(add3(into, out))! : null,
  }
}

/** The profile carried to the piece's end, as the path's frame carries it: along a segment, round an arc. */
function profileAtEnd(
  profile: PlanarProfile,
  piece: Exclude<PathPiece, { kind: "rail" }>
): PlanarProfile {
  if (piece.kind === "line") {
    return profileMoved(profile, IDENTITY, sub3(piece.end, piece.start))
  }
  return profileTurned(profile, piece.center, piece.axis, piece.angle)
}

/** How far from `point` the profile reaches, at most: the corners of its loops' boxes. */
function reachFrom(profile: PlanarProfile, point: Vec3): number {
  let reach = 0
  for (const face of profile.faces) {
    for (const loop of face.loops) {
      for (const c of loop) {
        const box = curveBox(c)
        for (const x of [box.min.x, box.max.x]) {
          for (const y of [box.min.y, box.max.y]) {
            const p = axesToWorld(profile.axes, { x, y, z: profile.elevation })
            reach = Math.max(reach, length3(sub3(p, point)))
          }
        }
      }
    }
  }
  return reach
}

/**
 * How far a piece runs on straight past a corner for what it needs there to
 * be in it: past the bisector plane by its reach times the tangent of half
 * the turn, and back across the other piece's walls by its reach times the
 * sine of the turn, which is the more under a right angle.
 */
function prolongation(corner: Corner, reach: number): number {
  return reach * (Math.tan(corner.angle / 2) + 1) + MODEL_TOLERANCE
}

/**
 * The box filling the side of a mitre plane `side` points to near the
 * corner, deep and wide enough for all a piece prolonged past it reaches, and
 * no further, so that a path folding back elsewhere is never cut by it.
 */
function beyondMitre(
  corner: Corner,
  mitre: Vec3,
  side: 1 | -1,
  size: number
): Brep {
  const axes = arbitraryAxis(mitre)!
  const across = side > 0 ? axes.y : scale3(axes.y, -1)
  // Right-handed either way: across, across again, then out.
  const at = add3(
    corner.point,
    add3(scale3(axes.x, -size), scale3(across, -size))
  )
  return boxBrep(
    at,
    scale3(axes.x, 2 * size),
    scale3(across, 2 * size),
    scale3(mitre, side * size)
  )
}

/**
 * The solid one piece sweeps, from its start's profile: an extrusion along a
 * segment, a revolution round an arc. A segment meeting another segment at a
 * corner runs on past it and is cut there by the bisector plane, a mitre
 * whatever the profile: across that plane each prolonged piece is the
 * other's mirror image, so their walls meet on it (s04's ellipse, s55, s75's
 * turn of 120°, s76's rectangle off the path, s77).
 */
function pieceSolid(
  piece: Exclude<PathPiece, { kind: "rail" }>,
  start: PlanarProfile,
  before: Corner | null,
  after: Corner | null
): Brep | null {
  if (piece.kind === "arc") {
    // A revolution turns a profile in a plane through its axis; one laid
    // beside the axis but off it (not aligned: s110) is the general sweep's.
    const n = start.axes.z
    const lift = dot3(sub3(piece.center, scale3(n, start.elevation)), n)
    if (
      Math.abs(dot3(n, piece.axis)) > 1e-9 ||
      Math.abs(lift) > MODEL_TOLERANCE
    ) {
      return null
    }
    const out = revolveSide(start, piece.center, piece.axis)
    if (typeof out === "string") return null
    return revolutionBrep(start, piece.center, piece.axis, out, 0, piece.angle)
  }
  const t = normalize3(sub3(piece.end, piece.start))!
  const reach0 = before?.mitre ? reachFrom(start, piece.start) : 0
  const reach1 = after?.mitre ? reachFrom(start, piece.start) : 0
  const e0 = before?.mitre ? prolongation(before, reach0) : 0
  const e1 = after?.mitre ? prolongation(after, reach1) : 0
  let solid = extrusionBrep(
    profileMoved(start, IDENTITY, scale3(t, -e0)),
    add3(sub3(piece.end, piece.start), scale3(t, e0 + e1))
  )
  if (solid && before?.mitre) {
    const size = 2 * (e0 + reach0) + MODEL_TOLERANCE
    solid = brepBoolean(
      "subtract",
      solid,
      beyondMitre(before, before.mitre, -1, size)
    )
  }
  if (solid && after?.mitre) {
    const size = 2 * (e1 + reach1) + MODEL_TOLERANCE
    solid = brepBoolean(
      "subtract",
      solid,
      beyondMitre(after, after.mitre, 1, size)
    )
  }
  return solid
}

/**
 * The solid one piece sweeps ({@link pieceSolid}), trimmed at either corner
 * where the profile lies wholly on the turn's inside ({@link insideCut}): a
 * segment by the tool there, whole; an arc parted short of where each
 * trim's tool would cut it again (`InsideCut`'s `split`), each end part
 * trimmed only at its own corner. Null where it cannot be made.
 */
function trimmedPiece(
  piece: AnalyticPiece,
  start: PlanarProfile,
  before: Corner | null,
  after: Corner | null,
  cutStart: InsideCut | undefined,
  cutEnd: InsideCut | undefined
): Brep[] | null {
  const whole = pieceSolid(piece, start, before, after)
  if (!whole) return null
  if (!cutStart && !cutEnd) return [whole]
  if (piece.kind === "line") {
    let solid: Brep | null = whole
    if (cutStart) solid = brepBoolean("subtract", solid, cutStart.after)
    if (solid && cutEnd) solid = brepBoolean("subtract", solid, cutEnd.before)
    return solid ? [solid] : null
  }
  const angle = piece.angle
  const first = cutStart?.afterArc
  const last = cutEnd?.beforeArc
  if ((cutStart && !first) || (cutEnd && !last)) return null
  let head = first ? Math.min(first.split, angle) : 0
  let tail = last ? Math.max(angle - last.split, 0) : angle
  if (first && last && head > tail) {
    // Parted once, where both trims are done and neither tool reaches past.
    const lo = Math.max(first.reach, angle - last.split)
    const hi = Math.min(angle - last.reach, first.split)
    if (!(lo < hi)) return null
    head = tail = (lo + hi) / 2
  }
  const side = revolveSide(start, piece.center, piece.axis)
  if (typeof side === "string") return null
  const cuts = [...new Set([0, head, tail, angle])]
    .filter((x) => x >= 0 && x <= angle)
    .sort((x, y) => x - y)
  const parts: Brep[] = []
  for (let i = 1; i < cuts.length; i++) {
    const [a, b] = [cuts[i - 1], cuts[i]]
    if (!(b - a > 0)) continue
    let part: Brep | null = revolutionBrep(
      start,
      piece.center,
      piece.axis,
      side,
      a,
      b - a
    )
    if (cutStart && b <= head) {
      part = brepBoolean("subtract", part, cutStart.after)
    }
    if (part && cutEnd && a >= tail) {
      part = brepBoolean("subtract", part, cutEnd.before)
    }
    if (!part) return null
    parts.push(part)
  }
  return parts
}

/** The heights across the corner's axis a profile's section is read at by {@link cornerSection}. */
const SECTION_SAMPLES = 64

/**
 * How the profile lies across the path at a corner, at every height along
 * its `axis`: `"spans"` where each height's section is one stretch across
 * the path or none, `"outside"` where some height's lies wholly on the
 * corner's outside (s78's rectangle laid from 7,0), what {@link cornerFill}
 * needs to end each piece's walls where they cross; null where a height's
 * section reaches the inside without reaching the path (a ring round the
 * path; one wholly on the inside is {@link insideCut}'s), refused. Read at
 * {@link SECTION_SAMPLES} heights, off its vertices by an odd fraction: a
 * crossing in between, by a profile narrower than a sample's step, goes
 * unseen.
 */
function cornerSection(
  profile: PlanarProfile,
  corner: Corner
): "spans" | "outside" | null {
  const { x, y } = profile.axes
  const up = { x: dot3(corner.axis, x), y: dot3(corner.axis, y) }
  // The turn's inside, as the profile's plane sees it: back along the path.
  const inward = sub3(
    scale3(corner.out, dot3(corner.into, corner.out)),
    corner.into
  )
  const across = { x: -up.y, y: up.x }
  if (across.x * dot3(inward, x) + across.y * dot3(inward, y) < 0) {
    across.x = -across.x
    across.y = -across.y
  }
  const at = worldToAxes(profile.axes, corner.point)
  let lo = Infinity
  let hi = -Infinity
  for (const face of profile.faces) {
    for (const loop of face.loops) {
      for (const c of loop) {
        const box = curveBox(c)
        for (const px of [box.min.x, box.max.x]) {
          for (const py of [box.min.y, box.max.y]) {
            const h = (px - at.x) * up.x + (py - at.y) * up.y
            lo = Math.min(lo, h)
            hi = Math.max(hi, h)
          }
        }
      }
    }
  }
  const curves = profile.faces.flatMap((face) => face.loops.flat())
  let outside = false
  for (let k = 0; k < SECTION_SAMPLES; k++) {
    const h = lo + ((hi - lo) * (k + 0.381966)) / SECTION_SAMPLES
    const origin = { x: at.x + h * up.x, y: at.y + h * up.y }
    const count = (way: { x: number; y: number }): number | null => {
      let n = 0
      for (const c of curves) {
        const hits = rayCrossings(c, origin, way)
        if (hits === null) return null
        n += hits.length
      }
      return n
    }
    const inner = count(across)
    const outer = count({ x: -across.x, y: -across.y })
    if (inner === null || outer === null) continue
    if (inner === outer && inner <= 1) continue
    if (inner !== 0) return null
    outside = true
  }
  return outside ? "outside" : "spans"
}

/**
 * The tools that trim a segment and an arc meeting at a corner where the
 * profile lies wholly on the turn's inside: each point of the profile runs
 * along the path's offset by its own distance from it, the offset segment
 * and the offset arc trimmed where they cross (sweep/s120, s122, s125–s130:
 * a rectangle's volume the area between the trimmed offsets of its two
 * sides times its height, to MASSPROP's last digit; a circle's 5e-3 off,
 * ACIS's fitted surface there). Those crossings, for every distance and
 * height, make the cylinder along the corner's axis of the parabola where
 * the distance from the segment's line equals the distance from the arc's
 * circle: in the segment's frame (`u` along it from the corner, `w` to the
 * inside) `w = ((u − uc)² + wc² − R²) / (2 (wc + σR))`, the arc's centre at
 * `(uc, wc)`, σ 1 where it lies on the arc's outside of the turn. The
 * segment keeps what lies below it, the arc what lies above.
 * `undefined` where the profile is not wholly on the inside (the other
 * rules, {@link cornerSection}); null where a point of it runs out of either
 * piece before its offsets cross or the profile holds a spline, refused.
 * Between two arcs, {@link arcsCut}. A
 * curved or slanted side (s122's circle) meets the parabola's cylinder along
 * a curve each trimmed piece marches apart, a loop with a vertex of its own:
 * the union takes them for one (`brepBoolean`'s pieces of one curve).
 */
function insideCut(
  corner: Corner,
  before: AnalyticPiece,
  after: AnalyticPiece,
  profile: PlanarProfile
): InsideCut | "truncated" | null | undefined {
  const inward = cross3(corner.axis, corner.out)
  let dMin = Infinity
  let dMax = -Infinity
  for (const face of profile.faces) {
    for (const loop of face.loops) {
      for (const c of loop) {
        const box = curveBox(c)
        for (const x of [box.min.x, box.max.x]) {
          for (const y of [box.min.y, box.max.y]) {
            const p = axesToWorld(profile.axes, { x, y, z: profile.elevation })
            const d = dot3(sub3(p, corner.point), inward)
            dMin = Math.min(dMin, d)
            dMax = Math.max(dMax, d)
          }
        }
      }
    }
  }
  if (!(dMin > MODEL_TOLERANCE)) return undefined
  // WHY refused at once, though AutoCAD makes it by this same rule
  // (sweep/s194–s196: Brep.GetVolume within 7e-9 of the rule's integral,
  // its fit): let through, of 294 random splines and rational circles
  // (the 7d-13's, 16/12/2026) 162 were made, 12 of them up to 2.4e-9 off,
  // the pieces' marched edges fit a quarter of the tolerance off; and the
  // rest refused after 3 to 70 s each (beside an arc running on into a
  // segment, every one: a spline's revolution and extrusion meeting tangent
  // are never joined).
  const curved = profile.faces.some((face) =>
    face.loops.some((loop) => loop.some((c) => c.kind === "spline"))
  )
  if (curved) return null
  if (before.kind === "arc" && after.kind === "arc") {
    const reach = reachFrom(profile, corner.point)
    return arcsCut(corner, before, after, dMin, dMax, reach)
  }
  const lineFirst = before.kind === "line"
  const line = lineFirst ? before : after
  const arc = lineFirst ? after : before
  if (line.kind !== "line" || arc.kind !== "arc") return null
  if (length3(cross3(arc.axis, corner.axis)) > 1e-9) return null
  const C = corner.point
  const t = lineFirst ? corner.into : corner.out
  const n = cross3(corner.axis, t)
  const length = length3(sub3(line.end, line.start))
  const toCenter = sub3(arc.center, C)
  const R = length3(toCenter)
  const tangent = lineFirst ? corner.out : corner.into
  const sigma = dot3(toCenter, cross3(corner.axis, tangent)) < 0 ? 1 : -1
  const uc = dot3(toCenter, t)
  const wc = dot3(toCenter, n)
  const k = wc + sigma * R
  if (!(sigma * k > MODEL_TOLERANCE)) return null
  const level = (u: number) => ((u - uc) ** 2 + wc * wc - R * R) / (2 * k)
  // Where the offset by each extreme distance leaves the segment for the
  // arc: on the segment, and on the arc, short of its other end.
  let reachU = 0
  let reachAngle = 0
  let farAngle = Infinity
  for (const d of [dMin, dMax]) {
    const q = 2 * d * k + R * R - wc * wc
    if (!(q > 0)) return null
    const roots = [uc - Math.sqrt(q), uc + Math.sqrt(q)].filter((u) =>
      lineFirst ? u > -length && u < 0 : u > 0 && u < length
    )
    if (roots.length !== 1) return null
    const u = roots[0]
    // How far round the arc from the corner the offset meets the segment's
    // line at `w`, measured the way the arc runs away from the corner.
    const round = (w: number) => {
      const p = add3(C, add3(scale3(t, w), scale3(n, d)))
      const a0 = sub3(C, arc.center)
      const a1 = sub3(p, arc.center)
      const turn = Math.atan2(dot3(arc.axis, cross3(a0, a1)), dot3(a0, a1))
      const along = lineFirst ? turn : -turn
      return along > 0 ? along : along + 2 * Math.PI
    }
    const along = round(u)
    if (!(along < arc.angle)) return null
    reachU = Math.max(reachU, Math.abs(u))
    reachAngle = Math.max(reachAngle, along)
    // The other crossing, off the segment: past it the arc's offset lies on
    // the segment's side of the parabola again, which it keeps.
    farAngle = Math.min(farAngle, round(2 * uc - u))
  }
  if (!(farAngle > reachAngle)) return null
  // What either piece loses lies within `size` of the corner: the segment
  // back to where its farthest offset crosses, the arc round as far. Past
  // it each keeps its side of the parabola anyway.
  const reach = reachFrom(profile, C)
  const size =
    Math.max(reachU, (R + dMax) * reachAngle) + 2 * reach + MODEL_TOLERANCE
  const lo = -size
  const hi = size
  const levels = [level(lo), level(hi), level(Math.min(hi, Math.max(lo, uc)))]
  const top = Math.max(size, ...levels) + size
  const bottom = Math.min(-size, ...levels) - size
  const origin = { x: dot3(C, t), y: dot3(C, n) }
  const at = (u: number, w: number) => ({ x: origin.x + u, y: origin.y + w })
  // The parabola over [lo, hi], a quadratic Bézier: exact.
  const slope = (u: number) => (u - uc) / k
  const parabola = {
    degree: 2,
    knots: [0, 0, 0, 1, 1, 1],
    controlPoints: [
      { ...at(lo, level(lo)), z: 0 },
      { ...at((lo + hi) / 2, level(lo) + (slope(lo) * (hi - lo)) / 2), z: 0 },
      { ...at(hi, level(hi)), z: 0 },
    ],
  }
  const segment = (a: Vec2, b: Vec2): PlanarCurve => ({
    kind: "line",
    start: a,
    end: b,
  })
  const axes: Axes3 = { x: t, y: n, z: corner.axis }
  const tool = (loop: PlanarCurve[]): Brep | null =>
    extrusionBrep(
      {
        axes,
        elevation: dot3(C, corner.axis) - size,
        faces: [{ loops: [loop] }],
      },
      scale3(corner.axis, 2 * size)
    )
  // Above the parabola, which the segment loses; below it, which the arc does.
  const above = tool([
    { kind: "spline", curve: parabola, from: 0, to: 1 },
    segment(at(hi, level(hi)), at(hi, top)),
    segment(at(hi, top), at(lo, top)),
    segment(at(lo, top), at(lo, level(lo))),
  ])
  const below = tool([
    segment(at(lo, bottom), at(hi, bottom)),
    segment(at(hi, bottom), at(hi, level(hi))),
    { kind: "spline", curve: parabola, from: 1, to: 0 },
    segment(at(lo, level(lo)), at(lo, bottom)),
  ])
  if (!above || !below) return null
  const trim = { reach: reachAngle, split: (reachAngle + farAngle) / 2 }
  return {
    before: lineFirst ? above : below,
    after: lineFirst ? below : above,
    ...(lineFirst ? { afterArc: trim } : { beforeArc: trim }),
  }
}

/** Samples along each of the profile's curves the end's check reads. */
const HOLE_SAMPLES = 64

/**
 * Where a path of two arcs turns a corner with the profile wholly on its
 * inside, the first arc's offset shrinking into it and the second's
 * growing: AutoCAD keeps the first piece alone, less the second piece's
 * hole, what lies towards the second arc's centre from its inner wall
 * within its angles, and nothing else of the second piece but that wall
 * (sweep/s158 77.8282, s178 322.2290, s179 169.3996, s187 77.6092: an
 * integral of that region, by sections across the axis, 77.8275931,
 * 322.2257386, 169.3995704 and 77.6072292, MPDUMP's 77.8275937, 322.2257117
 * and 77.6072335). The hole is a sector of the cylinder about the second
 * arc's axis, as high as the profile and of a radius between the most its
 * inner side and the least its outer side reach at any height, less the
 * second piece. For a convex profile those are its reaches at its top and
 * bottom, read exactly: a convex polygon's corners, a whole circle's or
 * ellipse's extremes. WHY not read at heights across it: a dent thinner
 * than their spacing, or a triangle's apex between them, went unread and
 * the volume came 1.5e-5 or 1e-8 off without a word (a second reading's
 * finding). Null for any other profile, where no such radius is (one
 * leaning across itself), where the first piece's end does not lie wholly
 * in the hole, or where both offsets shrink (refused: {@link arcsCut}).
 */
function truncatedCorner(
  first: Extract<AnalyticPiece, { kind: "arc" }>,
  second: Extract<AnalyticPiece, { kind: "arc" }>,
  start: PlanarProfile,
  corner: PlanarProfile,
  end: PlanarProfile
): Brep | null {
  const loops = corner.faces.flatMap((f) => f.loops)
  if (loops.length !== 1) return null
  const loop = loops[0]
  const axis = second.axis
  const toStart = sub3(second.start, second.center)
  const x = normalize3(sub3(toStart, scale3(axis, dot3(toStart, axis))))
  if (!x) return null
  const radial = (p: Vec3) => {
    const q = sub3(p, second.center)
    return {
      r: length3(sub3(q, scale3(axis, dot3(q, axis)))),
      h: dot3(q, axis),
    }
  }
  const at = (p: Vec2) =>
    radial(axesToWorld(corner.axes, { ...p, z: corner.elevation }))
  // The profile in the plane through the second arc's axis, (r, h): a
  // convex polygon's corners, or a whole conic's extremes in h and its run
  // across any height.
  let extremes: { r: number; h: number }[]
  let runAt: (h: number) => [number, number] | null
  let sag = 0
  const only = loop[0]
  if (loop.every((c) => c.kind === "line")) {
    const ring = loop.map((c) => at(curvePoint(c, 0)))
    if (!convexRing(ring)) return null
    extremes = ring
    runAt = (h) => {
      const rs: number[] = []
      for (let k = 0; k < ring.length; k++) {
        const a = ring[k]
        const b = ring[(k + 1) % ring.length]
        // Half open, so a corner on the height counts once.
        if (a.h <= h === b.h <= h) continue
        rs.push(a.r + ((b.r - a.r) * (h - a.h)) / (b.h - a.h))
      }
      return rs.length === 2 ? [Math.min(...rs), Math.max(...rs)] : null
    }
  } else if (
    loop.length === 1 &&
    (only.kind === "arc" || only.kind === "ellipse") &&
    Math.abs(Math.abs(only.sweep) - 2 * Math.PI) < 1e-12
  ) {
    // Round the conic by its own angle t, h = hc + B cos t + C sin t: its
    // extremes where the derivative is nought, any height met twice.
    const from = only.kind === "arc" ? only.startAngle : only.startParam
    const point = (t: number) =>
      at(
        curvePoint(
          only,
          (t - from) / only.sweep - Math.floor((t - from) / only.sweep)
        )
      )
    const hc = (point(0).h + point(Math.PI).h) / 2
    const B = point(0).h - hc
    const C = point(Math.PI / 2).h - hc
    const A = Math.hypot(B, C)
    const phi = Math.atan2(C, B)
    extremes = [point(phi), point(phi + Math.PI)]
    runAt = (h) => {
      const k = (h - hc) / A
      if (!(Math.abs(k) <= 1)) return null
      const d = Math.acos(k)
      const rs = [point(phi + d).r, point(phi - d).r]
      return [Math.min(...rs), Math.max(...rs)]
    }
    const reach =
      only.kind === "arc"
        ? only.radius
        : Math.hypot(only.majorAxis.x, only.majorAxis.y) *
          Math.max(1, only.ratio)
    sag = reach * (1 - Math.cos(Math.PI / HOLE_SAMPLES))
  } else return null
  const lo = Math.min(...extremes.map((p) => p.h))
  const hi = Math.max(...extremes.map((p) => p.h))
  if (!(hi - lo > MODEL_TOLERANCE)) return null
  const reachAt = (h: number) => {
    const rs = extremes
      .filter((p) => Math.abs(p.h - h) <= MODEL_TOLERANCE)
      .map((p) => p.r)
    return [Math.min(...rs), Math.max(...rs)]
  }
  const [inLo, outLo] = reachAt(lo)
  const [inHi, outHi] = reachAt(hi)
  const inner = Math.max(inLo, inHi)
  const outer = Math.min(outLo, outHi)
  if (!(outer >= inner - MODEL_TOLERANCE)) return null
  const radius = (inner + outer) / 2
  // The first piece's end, where it meets the corner, lies in the hole,
  // clear of its wall by more than the end's samples may miss between them.
  const y = cross3(axis, x)
  const within = (p: Vec3) => {
    const q = sub3(p, second.center)
    const turn = Math.atan2(dot3(q, y), dot3(q, x))
    return turn >= 0 && turn <= second.angle
  }
  const outline = end.faces.flatMap((f) =>
    f.loops.flatMap((l) =>
      l.flatMap((c) =>
        Array.from({ length: HOLE_SAMPLES }, (_, k) =>
          axesToWorld(end.axes, {
            ...curvePoint(c, k / HOLE_SAMPLES),
            z: end.elevation,
          })
        )
      )
    )
  )
  const inset = (hi - lo) * 1e-6
  for (const p of outline) {
    const { r, h } = radial(p)
    const run = runAt(Math.min(hi - inset, Math.max(lo + inset, h)))
    if (!run || !(r < run[0] - MODEL_TOLERANCE - sag) || !within(p)) {
      return null
    }
  }
  const piece = pieceSolid(first, start, null, null)
  const kept = pieceSolid(second, corner, null, null)
  if (!piece || !kept) return null
  const centre = { x: dot3(second.center, x), y: dot3(second.center, y) }
  const sector = extrusionBrep(
    {
      axes: { x, y, z: axis },
      elevation: dot3(second.center, axis) + lo,
      faces: [
        {
          loops: [
            [
              {
                kind: "line",
                start: centre,
                end: { x: centre.x + radius, y: centre.y },
              },
              {
                kind: "arc",
                center: centre,
                radius,
                startAngle: 0,
                sweep: second.angle,
              },
              {
                kind: "line",
                start: {
                  x: centre.x + radius * Math.cos(second.angle),
                  y: centre.y + radius * Math.sin(second.angle),
                },
                end: centre,
              },
            ],
          ],
        },
      ],
    },
    scale3(axis, hi - lo)
  )
  if (!sector) return null
  const hole = brepBoolean("subtract", sector, kept)
  return hole ? brepBoolean("subtract", piece, hole) : null
}

/** Whether a ring of points in (r, h) turns one way all round: a convex polygon's corners. */
function convexRing(ring: readonly { r: number; h: number }[]): boolean {
  let sign = 0
  for (let k = 0; k < ring.length; k++) {
    const a = ring[k]
    const b = ring[(k + 1) % ring.length]
    const c = ring[(k + 2) % ring.length]
    const turn = (b.r - a.r) * (c.h - b.h) - (b.h - a.h) * (c.r - b.r)
    if (
      Math.abs(turn) <=
      1e-12 * Math.max(1, Math.abs(a.r), Math.abs(a.h)) ** 2
    )
      continue
    if (sign === 0) sign = Math.sign(turn)
    else if (Math.sign(turn) !== sign) return false
  }
  return sign !== 0
}

/** Where a corner between two arcs trims either arc ({@link arcsCut}). */
interface ArcTrim {
  readonly reach: number
  readonly split: number
}

/** Samples of a conic's stretch checked to run along its chord, as the tools' outline needs. */
const CONIC_SAMPLES = 32

/** Samples of each wedge a piece loses at the corner checked to lie within the tools' outline. */
const WEDGE_SAMPLES = 16

/**
 * The tools that trim two arcs meeting at a corner where the profile lies
 * wholly on the turn's inside, at distances `dMin` to `dMax` from it: each
 * point of the profile runs along each arc's offset by its distance, the two
 * offsets trimmed where they cross, as between a segment and an arc
 * ({@link insideCut}: sweep/s131, s132's circles, s135, s136's rectangles,
 * 421.5763 and 554.8044, to MASSPROP's last digit). The crossings, at every
 * distance, are the points whose distances from the two offset circles'
 * centres differ, or add up, by a constant: a hyperbola where both offsets
 * grow inward (the perpendicular bisector of the centres where the radii
 * are equal, s136), an ellipse where one grows and the other shrinks (s135),
 * their foci the centres. Its stretch, as `d` runs from outside the corner
 * to past the profile, is two rational quadratic Béziers either side of the
 * corner, exact: each through its ends with their tangents and through the
 * conic's point on the line from their chord's middle to the tangents'
 * meeting. Null where an offset runs out of its arc before the crossing or
 * the conic doubles back across its chord.
 */
function arcsCut(
  corner: Corner,
  before: Extract<AnalyticPiece, { kind: "arc" }>,
  after: Extract<AnalyticPiece, { kind: "arc" }>,
  dMin: number,
  dMax: number,
  reach: number
): InsideCut | "truncated" | null {
  const C = corner.point
  const e1 = corner.into
  const e2 = cross3(corner.axis, e1)
  const flat = (p: Vec3): Vec2 => {
    const q = sub3(p, C)
    return { x: dot3(q, e1), y: dot3(q, e2) }
  }
  const sides: {
    arc: Extract<AnalyticPiece, { kind: "arc" }>
    c: Vec2
    R: number
    s: number
    away: number
  }[] = []
  for (const [arc, tangent, away] of [
    [before, corner.into, -1],
    [after, corner.out, 1],
  ] as const) {
    if (length3(cross3(arc.axis, corner.axis)) > 1e-9) return null
    const c = flat(arc.center)
    const inward = cross3(corner.axis, tangent)
    // The offset's radius grows inward where the centre lies outward.
    const s = dot3(sub3(arc.center, C), inward) < 0 ? 1 : -1
    // Round the arc away from the corner, in the corner's frame.
    const turn = dot3(arc.axis, corner.axis) > 0 ? away : -away
    sides.push({ arc, c, R: Math.hypot(c.x, c.y), s, away: turn })
  }
  const [A, B] = sides
  // Where the first arc's offset shrinks into the corner and the second's
  // grows, AutoCAD keeps a solid cut short, its second arc's piece gone
  // ({@link truncatedCorner}). Both shrinking, refused: s185 and its like
  // keep both pieces, each less what lies past the other's outer wall
  // within the other's angles (Brep.GetVolume 90.8371223, that region
  // 90.8370720, ACIS's meetings fitted 4e-4 off; a square's 113.6333576 to
  // 1e-11; MASSPROP's 90.8398 is ACIS's own measure), but of 47 random such
  // corners that cross, AutoCAD keeps that in 22 and else the first piece
  // up to the second's outer wall alone, or sweeps a general surface round
  // the corner, by no rule found;
  // run the other way, the first growing, the rule here (s131, s159, s188),
  // as where both grow (s182, s183).
  if (A.s < 0) return B.s > 0 ? "truncated" : null
  const gap = { x: B.c.x - A.c.x, y: B.c.y - A.c.y }
  const D = Math.hypot(gap.x, gap.y)
  if (!(D > MODEL_TOLERANCE)) return null
  const u = { x: gap.x / D, y: gap.y / D }
  const side = (p: Vec2) => u.x * (p.y - A.c.y) - u.y * (p.x - A.c.x)
  // The corner's side of the centres' line: the crossing that runs from it.
  const way = side({ x: 0, y: 0 }) > 0 ? 1 : -1
  const crossings = (d: number): { near: Vec2; far: Vec2 } | null => {
    const ra = A.R + A.s * d
    const rb = B.R + B.s * d
    if (!(ra > 0 && rb > 0)) return null
    const a = (D * D + ra * ra - rb * rb) / (2 * D)
    const h2 = ra * ra - a * a
    if (!(h2 >= 0)) return null
    const h = Math.sqrt(h2)
    const base = { x: A.c.x + a * u.x, y: A.c.y + a * u.y }
    const at = (k: number) => ({
      x: base.x - k * h * u.y,
      y: base.y + k * h * u.x,
    })
    return { near: at(way), far: at(-way) }
  }
  const along = (S: (typeof sides)[number], p: Vec2) => {
    const a0 = { x: -S.c.x, y: -S.c.y }
    const a1 = { x: p.x - S.c.x, y: p.y - S.c.y }
    const turn =
      S.away * Math.atan2(a0.x * a1.y - a0.y * a1.x, a0.x * a1.x + a0.y * a1.y)
    return turn > 0 ? turn : turn + 2 * Math.PI
  }
  const trims: ArcTrim[] = []
  const fars: boolean[] = []
  for (const S of sides) {
    let reachAngle = 0
    let farAngle = Infinity
    for (const d of [dMin, dMax]) {
      const x = crossings(d)
      if (!x) return null
      const at = along(S, x.near)
      if (!(at < S.arc.angle)) return null
      reachAngle = Math.max(reachAngle, at)
      farAngle = Math.min(farAngle, along(S, x.far))
    }
    if (!(farAngle > reachAngle)) return null
    trims.push({ reach: reachAngle, split: (reachAngle + farAngle) / 2 })
    fars.push(farAngle < S.arc.angle)
  }
  // Offsets that cross again within both arcs run through each other past
  // there: the pieces overlap, which the union counts once where the rule
  // would count it twice, and what AutoCAD makes of it is unprobed (two long
  // arcs turning the corner's way). Refused.
  if (fars.every(Boolean)) return null
  // The conic's level, nought on it, and its normal.
  const level = (p: Vec2) =>
    B.s * Math.hypot(p.x - A.c.x, p.y - A.c.y) -
    A.s * Math.hypot(p.x - B.c.x, p.y - B.c.y) -
    (B.s * A.R - A.s * B.R)
  const tangentAt = (p: Vec2): Vec2 => {
    const da = Math.hypot(p.x - A.c.x, p.y - A.c.y)
    const db = Math.hypot(p.x - B.c.x, p.y - B.c.y)
    const g = {
      x: (B.s * (p.x - A.c.x)) / da - (A.s * (p.x - B.c.x)) / db,
      y: (B.s * (p.y - A.c.y)) / da - (A.s * (p.y - B.c.y)) / db,
    }
    return { x: -g.y, y: g.x }
  }
  // From outside the corner to past the profile, where both offsets last.
  const size = dMax + 2 * reach + MODEL_TOLERANCE
  let d0 = -size
  let d1 = size
  // WHY halfway past the profile, not 0.9 of the radius: a profile
  // reaching past that towards a shrinking offset's centre was refused
  // where its offsets still cross (a second reading's finding).
  for (const S of sides) {
    if (S.s < 0) d1 = Math.min(d1, (S.R + dMax) / 2)
    else d0 = Math.max(d0, -0.9 * S.R)
  }
  // And where the offsets still cross: an ellipse's ends, the circles
  // tangent there. Short of them, its stretch turns less.
  const lasting = (from: number, to: number) => {
    if (crossings(to)) return to
    let ok = from
    let past = to
    for (let k = 0; k < 60; k++) {
      const m = (ok + past) / 2
      if (crossings(m)) ok = m
      else past = m
    }
    return from + 0.9 * (ok - from)
  }
  d1 = lasting(dMax, d1)
  d0 = lasting(0, d0)
  if (!(d1 > dMax + MODEL_TOLERANCE) || !(d0 < 0)) return null
  const onConic = (d: number) => crossings(d)?.near ?? null
  const ends = [d0, 0, d1].map(onConic)
  if (ends.some((p) => !p)) return null
  const [P0, PC, P2] = ends as Vec2[]
  const chord = { x: P2.x - P0.x, y: P2.y - P0.y }
  const span = Math.hypot(chord.x, chord.y)
  if (!(span > 0)) return null
  const e = { x: chord.x / span, y: chord.y / span }
  const f = { x: -e.y, y: e.x }
  // The tools' outline needs the conic to run along its chord throughout.
  let last = -Infinity
  for (let k = 0; k <= CONIC_SAMPLES; k++) {
    const p = onConic(d0 + ((d1 - d0) * k) / CONIC_SAMPLES)
    if (!p) return null
    const x = p.x * e.x + p.y * e.y
    if (!(x > last)) return null
    last = x
  }
  // And what each piece loses, from its section at the corner round its
  // offsets to where they cross, to lie within the outline: between its
  // ends, and nearer the chord than its far side. WHY: an
  // ellipse's offsets part just outside the corner, its stretch ending
  // there, and at a corner sharper than some 145° the wedge one piece loses
  // ran past that end, kept: 132.364 for 125.239, closed, without a word (a
  // second reading's finding). Refused instead.
  const lo = P0.x * e.x + P0.y * e.y
  const hi = P2.x * e.x + P2.y * e.y
  const margin = 1e-6 * size
  for (const S of sides) {
    for (const d of [dMin, (dMin + dMax) / 2, dMax]) {
      const x = crossings(d)
      if (!x) return null
      const r = S.R + S.s * d
      const a0 = Math.atan2(-S.c.y, -S.c.x)
      const upto = along(S, x.near)
      for (let k = 0; k <= WEDGE_SAMPLES; k++) {
        const a = a0 + (S.away * upto * k) / WEDGE_SAMPLES
        const q = { x: S.c.x + r * Math.cos(a), y: S.c.y + r * Math.sin(a) }
        const t = q.x * e.x + q.y * e.y
        const off = (q.x - P0.x) * f.x + (q.y - P0.y) * f.y
        if (!(t > lo + margin && t < hi - margin)) return null
        if (!(Math.abs(off) < 2 * size - margin)) return null
      }
    }
  }
  const bezier = (da: number, db: number): BSplineCurve | null => {
    const p = onConic(da)!
    const q = onConic(db)!
    const dir = { x: q.x - p.x, y: q.y - p.y }
    const orient = (t: Vec2) =>
      t.x * dir.x + t.y * dir.y < 0 ? { x: -t.x, y: -t.y } : t
    const tp = orient(tangentAt(p))
    const tq = orient(tangentAt(q))
    // Where the ends' tangents meet: p + a tp = q − b tq.
    const det = tp.x * tq.y - tp.y * tq.x
    if (!(Math.abs(det) > 1e-12)) return null
    const a = (dir.x * tq.y - dir.y * tq.x) / det
    const b = (tp.x * dir.y - tp.y * dir.x) / det
    if (!(a > 0 && b > 0)) return null
    const m1 = { x: p.x + a * tp.x, y: p.y + a * tp.y }
    const mid = { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 }
    // The conic's point on the line from the chord's middle to `m1`, by
    // halving `d` across it: B(½) = (mid + w m1) / (1 + w).
    const across = (r: Vec2) =>
      (r.x - mid.x) * (m1.y - mid.y) - (r.y - mid.y) * (m1.x - mid.x)
    let lo = da
    let hi = db
    const sign = Math.sign(across(p))
    for (let k = 0; k < 80; k++) {
      const m = (lo + hi) / 2
      if (Math.sign(across(onConic(m)!)) === sign) lo = m
      else hi = m
    }
    const sh = onConic((lo + hi) / 2)!
    const w =
      Math.hypot(sh.x - mid.x, sh.y - mid.y) /
      Math.hypot(m1.x - sh.x, m1.y - sh.y)
    if (!(w > 0 && Number.isFinite(w))) return null
    const lift = (r: Vec2) => ({ x: r.x, y: r.y, z: 0 })
    return {
      degree: 2,
      knots: [0, 0, 0, 1, 1, 1],
      controlPoints: [lift(p), lift(m1), lift(q)],
      weights: [1, w, 1],
    }
  }
  // Equal radii growing alike leave the centres' perpendicular bisector
  // (s132, s136): a segment, its ends' tangents along it.
  const straight =
    Math.abs(level({ x: (P0.x + P2.x) / 2, y: (P0.y + P2.y) / 2 })) <=
      MODEL_TOLERANCE &&
    Math.abs(tangentAt(P0).x * e.y - tangentAt(P0).y * e.x) <=
      1e-12 * Math.hypot(tangentAt(P0).x, tangentAt(P0).y)
  const whole = straight ? null : bezier(d0, d1)
  if (!straight && !whole) return null
  void PC
  // The outline in the profile's plane coordinates of the frame (e1, e2).
  const origin = { x: dot3(C, e1), y: dot3(C, e2) }
  const shiftCurve = (c: BSplineCurve): BSplineCurve => ({
    ...c,
    controlPoints: c.controlPoints.map((p) => ({
      x: p.x + origin.x,
      y: p.y + origin.y,
      z: 0,
    })),
  })
  const at = (p: Vec2): Vec2 => ({ x: p.x + origin.x, y: p.y + origin.y })
  const H = 2 * size
  const up = (p: Vec2, k: number) =>
    at({ x: p.x + k * H * f.x, y: p.y + k * H * f.y })
  const segment = (a: Vec2, b: Vec2): PlanarCurve => ({
    kind: "line",
    start: a,
    end: b,
  })
  const axes: Axes3 = { x: e1, y: e2, z: corner.axis }
  const tool = (loop: PlanarCurve[]): Brep | null =>
    extrusionBrep(
      {
        axes,
        elevation: dot3(C, corner.axis) - size,
        faces: [{ loops: [loop] }],
      },
      scale3(corner.axis, 2 * size)
    )
  const cut = (forward: boolean): PlanarCurve =>
    whole
      ? {
          kind: "spline",
          curve: shiftCurve(whole),
          from: forward ? 0 : 1,
          to: forward ? 1 : 0,
        }
      : forward
        ? segment(at(P0), at(P2))
        : segment(at(P2), at(P0))
  const plus = tool([
    cut(true),
    segment(at(P2), up(P2, 1)),
    segment(up(P2, 1), up(P0, 1)),
    segment(up(P0, 1), at(P0)),
  ])
  const minus = tool([
    segment(at(P0), up(P0, -1)),
    segment(up(P0, -1), up(P2, -1)),
    segment(up(P2, -1), at(P2)),
    cut(false),
  ])
  if (!plus || !minus) return null
  // Each arc loses the side where the other's offsets run on past the
  // crossing: B's, halfway through its profile, halfway to where it is cut
  // again.
  const dm = (dMin + dMax) / 2
  const probe = (S: (typeof sides)[number], T: ArcTrim) => {
    const angle = (T.reach + Math.min(T.split, S.arc.angle)) / 2
    const r = S.R + S.s * dm
    const a0 = Math.atan2(-S.c.y, -S.c.x) + S.away * angle
    return { x: S.c.x + r * Math.cos(a0), y: S.c.y + r * Math.sin(a0) }
  }
  const shoulder = onConic(d1 / 2)!
  const plusSign = Math.sign(
    level({
      x: shoulder.x + 1e-3 * size * f.x,
      y: shoulder.y + 1e-3 * size * f.y,
    })
  )
  const ofB = Math.sign(level(probe(B, trims[1])))
  const ofA = Math.sign(level(probe(A, trims[0])))
  if (!(plusSign !== 0 && ofA !== 0 && ofA === -ofB)) return null
  return {
    before: ofB === plusSign ? plus : minus,
    after: ofA === plusSign ? plus : minus,
    beforeArc: trims[0],
    afterArc: trims[1],
  }
}

/**
 * What trims the pieces either side of a corner ({@link insideCut}), and for
 * an arc either side how far round from the corner the trim reaches and
 * where it may be parted for it, short of where its offsets come back to
 * the other piece's side of the cut, which the tool would cut too.
 */
interface InsideCut {
  readonly before: Brep
  readonly after: Brep
  readonly beforeArc?: ArcTrim
  readonly afterArc?: ArcTrim
}

/**
 * What fills a corner beside an arc: the profile the first piece ends with
 * run straight on past the corner, met by the one the second starts with run
 * straight back before it; joined to the two pieces uncut, each piece's walls
 * end where they cross the other's, on the arc's own surface rather than the
 * bisector plane (s63: the leg's inner wall runs on to the arc's outer
 * cylinder, 17.995 long, where the bisector would leave 17.895), the arc
 * prolonged along its tangent where the corner's outside needs it (s63's
 * faces of 3.7895, s64's cylinder of 8). A profile across the path fills it
 * where the two runs overlap; one off it on the corner's outside (s78), with
 * each run cut on the bisector plane, as two segments meet: past the turn
 * the walls cross there, and where the runs overlap is only the stretch
 * beyond both its edges (668.4956: the two runs' L at each corner, 80, not
 * their square of 32).
 */
function cornerFill(
  corner: Corner,
  ending: PlanarProfile,
  starting: PlanarProfile,
  section: "spans" | "outside"
): Brep | null {
  const reach = Math.max(
    reachFrom(ending, corner.point),
    reachFrom(starting, corner.point)
  )
  const run = prolongation(corner, reach)
  const on = extrusionBrep(ending, scale3(corner.into, run))
  const back = extrusionBrep(
    profileMoved(starting, IDENTITY, scale3(corner.out, -run)),
    scale3(corner.out, run)
  )
  if (!on || !back) return null
  if (section === "spans") return brepBoolean("intersect", on, back)
  const mitre = normalize3(add3(corner.into, corner.out))!
  const size = 2 * (run + reach) + MODEL_TOLERANCE
  const first = brepBoolean("subtract", on, beyondMitre(corner, mitre, 1, size))
  const second = brepBoolean(
    "subtract",
    back,
    beyondMitre(corner, mitre, -1, size)
  )
  if (!first || !second) return null
  return brepBoolean("union", first, second)
}

/**
 * The solid SWEEP makes of a profile already laid at the path's start
 * ({@link sweepPlacement}), as ACIS builds it where its faces are
 * extrusions' and revolutions' (sweeps/s01, s03, s04, s14, s55–s57,
 * s60–s64, s75–s78, s121): a segment extrudes the profile along it (slanted where
 * it is not aligned, s58, s62), an arc turns it round its axis (a torus,
 * s03; a whole circle, s56), carried on to the next piece; at a corner the
 * profile turns round the path's normal there with the path (s55: the second
 * leg's X is the first's turned, not the start's rule again), two segments
 * meet mitred ({@link pieceSolid}), a segment and an arc where their walls
 * cross ({@link cornerFill}); everything is joined by UNION, whose faces of
 * one surface merge (s55: one top across both legs). A closed path has no
 * caps, its last piece meeting its first at a corner where they do (s57,
 * s60). A circle by an arc with a corner (s64, 897.7274) leaves the arc's
 * torus and the corner's cylinder tangent along the profile's circle, an
 * edge of both (`marchedMeeting`'s `apart`); a profile wholly on the turn's
 * inside beside an arc runs each point along its offset, the segment and the
 * arc trimmed where the offsets cross ({@link insideCut}, s120, s122,
 * s125). Null where the kernel cannot make it: a profile across an arc's
 * axis, a turn back, a profile reaching the inside of a turn beside an arc
 * without reaching the path and not wholly there ({@link cornerSection}).
 */
export function pathSweepBrep(
  profile: PlanarProfile,
  path: SweepPath
): Brep | null {
  const pieces = path.pieces
  const n = pieces.length
  if (n === 0) return null
  if (!pieces.every(analytic)) return null
  const starts: PlanarProfile[] = []
  const ends: PlanarProfile[] = []
  const corners: (Corner | null)[] = []
  let current = profile
  for (let i = 0; i < n; i++) {
    let corner: Corner | null = null
    if (i > 0) {
      const found = cornerOf(pieces[i - 1], pieces[i])
      if (found === undefined) return null
      corner = found
      if (corner) {
        current = profileTurned(
          current,
          corner.point,
          corner.axis,
          corner.angle
        )
      }
    }
    corners.push(corner)
    starts.push(current)
    current = profileAtEnd(current, pieces[i] as AnalyticPiece)
    ends.push(current)
  }
  if (path.closed && n > 1) {
    const closing = cornerOf(pieces[n - 1], pieces[0])
    if (closing === undefined) return null
    corners[0] = closing
  }
  try {
    let result: Brep | null = null
    const add = (solid: Brep | null): boolean => {
      if (!solid) return false
      result = result ? brepBoolean("union", result, solid) : solid
      return result !== null
    }
    // Corners beside an arc with the profile wholly on the turn's inside:
    // the pieces either side trimmed, nothing filled.
    const inside: (InsideCut | undefined)[] = []
    for (let i = 0; i < n; i++) {
      const corner = corners[i]
      if (!corner || corner.mitre || (i === 0 && !path.closed)) continue
      const cut = insideCut(
        corner,
        pieces[i === 0 ? n - 1 : i - 1] as AnalyticPiece,
        pieces[i] as AnalyticPiece,
        starts[i]
      )
      if (cut === null) return null
      if (cut === "truncated") {
        if (n !== 2 || path.closed) return null
        const made = truncatedCorner(
          pieces[0] as Extract<AnalyticPiece, { kind: "arc" }>,
          pieces[1] as Extract<AnalyticPiece, { kind: "arc" }>,
          starts[0],
          starts[1],
          ends[0]
        )
        return made && brepIsClosed(made) ? made : null
      }
      inside[i] = cut
    }
    for (let i = 0; i < n; i++) {
      const before = corners[i]
      const next = i + 1 < n ? i + 1 : path.closed ? 0 : -1
      const after = next >= 0 ? corners[next] : null
      const trimmed = trimmedPiece(
        pieces[i] as AnalyticPiece,
        starts[i],
        before,
        after,
        inside[i],
        next >= 0 ? inside[next] : undefined
      )
      if (trimmed === null) return null
      for (const part of trimmed) if (!add(part)) return null
      if (before && !before.mitre && !inside[i]) {
        const section = cornerSection(starts[i], before)
        if (!section) return null
        const ending = ends[i === 0 ? n - 1 : i - 1]
        if (!add(cornerFill(before, ending, starts[i], section))) return null
      }
    }
    return result && brepIsClosed(result) ? result : null
  } catch {
    return null
  }
}

type AnalyticPiece = Exclude<PathPiece, { kind: "rail" }>

function analytic(p: PathPiece): p is AnalyticPiece {
  return p.kind !== "rail"
}

/** A piece as the rail the general sweep runs along: a segment on `[0, 1]`, an arc as a circle by its angle. */
function pieceMotion(p: PathPiece, scale: number, twist: number): SweepMotion {
  switch (p.kind) {
    case "line":
      return {
        rail: { kind: "line", start: p.start, end: p.end },
        range: [0, 1],
        scale,
        twist,
      }
    case "arc": {
      const r = sub3(p.start, p.center)
      const major = sub3(r, scale3(p.axis, dot3(r, p.axis)))
      return {
        rail: {
          kind: "ellipse",
          center: add3(p.center, scale3(p.axis, dot3(r, p.axis))),
          majorAxis: major,
          minorAxis: cross3(p.axis, major),
        },
        range: [0, p.angle],
        scale,
        twist,
      }
    }
    case "rail": {
      const [a, b] = p.range
      if (b >= a) return { rail: p.rail, range: [a, b], scale, twist }
      // Run backwards: the same curve, its parameter turned round.
      const rail: RailCurve =
        p.rail.kind === "spline"
          ? { kind: "spline", curve: bsplineReversed(p.rail.curve) }
          : p.rail.kind === "ellipse"
            ? { ...p.rail, minorAxis: scale3(p.rail.minorAxis, -1) }
            : { kind: "line", start: p.rail.end, end: p.rail.start }
      const flipped =
        p.rail.kind === "spline"
          ? (() => {
              const { start, end } = bsplineDomain(p.rail.curve)
              return [start + end - a, start + end - b] as const
            })()
          : p.rail.kind === "ellipse"
            ? ([-a, -b] as const)
            : ([1 - a, 1 - b] as const)
      return { rail, range: [flipped[0], flipped[1]], scale, twist }
    }
  }
}

/**
 * The solid SWEEP makes of a profile laid at the path's start
 * ({@link sweepPlacement}) with a scale and a twist (radians) at the path's
 * end: along segments and arcs with neither, the analytic pieces of
 * {@link pathSweepBrep}, mitred at their corners; else the general sweep
 * (`railSweepBrep`) along a path that runs smooth — a spline, an ellipse, a
 * chain of segments and arcs tangent to each other (s92) — the scale and the
 * twist spread along it by its length, each piece's share linear in its own
 * parameter (s92: 35° of 90° where a segment of 10 meets its arc of
 * 15.708; s91, s99 along one curve). Null where it cannot be made: a scale
 * or a twist along a path with a corner, which AutoCAD refuses too (s89,
 * s90: `Unable to sweep 1 selected objects.`), a closed path scaled or
 * twisted other than by whole turns, or a corner of a spline's or an
 * ellipse's with anything, whose pieces this kernel cannot yet join.
 */
export function sweepAlongPath(
  profile: PlanarProfile,
  path: SweepPath,
  scale: number,
  twist: number
): Brep | null {
  const plain = scale === 1 && twist === 0
  if (plain && path.pieces.every(analytic)) {
    const made = pathSweepBrep(profile, path)
    if (made) return made
  }
  const pieces = path.pieces
  for (let i = 1; i < pieces.length; i++) {
    if (cornerOf(pieces[i - 1], pieces[i]) !== null) return null
  }
  if (path.closed && pieces.length > 1) {
    if (cornerOf(pieces[pieces.length - 1], pieces[0]) !== null) return null
  }
  if (pieces.some(kinked)) return null
  if (path.closed && pieces.length === 1) {
    const only = pieces[0]
    const into = pieceTangent(only, 1)
    const out = pieceTangent(only, 0)
    if (length3(sub3(into, out)) > KINK) return null
  }
  const lengths = pieces.map(pieceLength)
  const total = lengths.reduce((s, l) => s + l, 0)
  if (!(total > 0)) return null
  const motions: SweepMotion[] = []
  let along = 0
  for (let i = 0; i < pieces.length; i++) {
    const s0 = 1 + ((scale - 1) * along) / total
    along += lengths[i]
    const s1 = 1 + ((scale - 1) * along) / total
    motions.push(pieceMotion(pieces[i], s1 / s0, (twist * lengths[i]) / total))
  }
  // Closed, the motion must bring the profile back onto itself: in a plane,
  // with no scale and whole turns of twist (round a curve in space the
  // rotation-minimizing frame comes back turned, which AutoCAD's sweep there
  // is **unverified**).
  if (path.closed) {
    if (motions.length > 1 || !motionCloses(motions[0], MODEL_TOLERANCE)) {
      return null
    }
  }
  try {
    const brep = railSweepBrep(profile, motions)
    return brep && brepIsClosed(brep) && !railSweepFolds(brep) ? brep : null
  } catch {
    return null
  }
}

/**
 * What Bank can do along the path: nothing on one in a plane (`Bank: Off`
 * in LIST whatever was asked, s66), nothing either along a 3D polyline,
 * whose legs are mitred alike with it or without (s79, s80: one volume, one
 * end face, `Bank: On`); `"unknown"` along a curve in space, where it bends
 * the sweep by a law no probe pinned (s84, s86, s88: the end face as without
 * it, the volume 0.014 % more, the middle's section tilted some 1.4°).
 */
export function pathBanks(path: SweepPath): "planar" | "polyline" | "unknown" {
  const inSpace = path.pieces.some(
    (p) => p.kind === "rail" && railPlane(p.rail) === undefined
  )
  if (inSpace) return "unknown"
  const points: Vec3[] = []
  const normals: Vec3[] = []
  for (const p of path.pieces) {
    points.push(pieceStart(p), pieceEnd(p))
    if (p.kind === "arc") normals.push(p.axis)
    if (p.kind === "rail") {
      const n = railPlane(p.rail)
      if (n) normals.push(n)
    }
  }
  const o = points[0]
  let n: Vec3 | null = normals[0] ?? null
  for (let i = 1; i < points.length && !n; i++) {
    for (let j = i + 1; j < points.length && !n; j++) {
      n = normalize3(cross3(sub3(points[i], o), sub3(points[j], o)))
    }
  }
  if (!n) return "planar"
  const plane = n
  const size = points.reduce((m, p) => Math.max(m, length3(sub3(p, o))), 1)
  const flat =
    points.every((p) => Math.abs(dot3(sub3(p, o), plane)) <= 1e-9 * size) &&
    normals.every((m) => length3(cross3(m, plane)) <= 1e-9)
  return flat ? "planar" : "polyline"
}

/** How far apart, as unit vectors, a curve's tangents either side of a knot may lie and it still run smooth. */
const KINK = 1e-6

/**
 * Whether a spline turns a corner inside: its tangent jumps at a knot (a CV
 * spline of degree 1, or a knot repeated as often as its degree), where the
 * general sweep's frame would turn at once and tear its faces. Refused, as
 * a corner the general sweep cannot mitre (**unverified** in AutoCAD).
 */
function kinked(p: PathPiece): boolean {
  if (p.kind !== "rail" || p.rail.kind !== "spline") return false
  const curve = p.rail.curve
  const [lo, hi] = [Math.min(...p.range), Math.max(...p.range)]
  const step = 1e-9 * (hi - lo)
  return bsplineBreakpoints(curve)
    .filter((k) => k > lo + step && k < hi - step)
    .some((k) => {
      const before = railTangent(p.rail, k - step)
      const after = railTangent(p.rail, k + step)
      return length3(sub3(after, before)) > KINK
    })
}
