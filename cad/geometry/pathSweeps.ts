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
function pieceTangent(p: PathPiece, t: number): Vec3 {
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
 * end alike (s29, s31).
 */
export function alignedAxes(tangent: Vec3): Axes3 {
  const t = normalize3(tangent)!
  const level = Math.abs(t.x) <= 1e-12 && Math.abs(t.y) <= 1e-12
  const x = level
    ? { x: 1, y: 0, z: 0 }
    : normalize3(t.y > 1e-12 ? cross3(t, WORLD_Z) : cross3(WORLD_Z, t))!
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
    const to = alignedAxes(tangent)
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
  let head = cutStart ? Math.min(cutStart.split, angle) : 0
  let tail = cutEnd ? Math.max(angle - cutEnd.split, 0) : angle
  if (cutStart && cutEnd && head > tail) {
    // Parted once, where both trims are done and neither tool reaches past.
    const lo = Math.max(cutStart.reach, angle - cutEnd.split)
    const hi = Math.min(angle - cutEnd.reach, cutStart.split)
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
 * section reaches the inside without reaching the path (a profile laid on
 * the turn's inside, a ring round the path), refused (Missing: s120 and
 * s122, 481.9313 and 810.9587, which no walls ending where they cross
 * reproduced within 1e-3). Read at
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
 * sides times its height, to MASSPROP's last digit; a circle's 1e-3 off,
 * ACIS's fitted surface there). Those crossings, for every distance and
 * height, make the cylinder along the corner's axis of the parabola where
 * the distance from the segment's line equals the distance from the arc's
 * circle: in the segment's frame (`u` along it from the corner, `w` to the
 * inside) `w = ((u − uc)² + wc² − R²) / (2 (wc + σR))`, the arc's centre at
 * `(uc, wc)`, σ 1 where it lies on the arc's outside of the turn. The
 * segment keeps what lies below it, the arc what lies above.
 * `undefined` where the profile is not wholly on the inside (the other
 * rules, {@link cornerSection}); null where a point of it runs out of either
 * piece before its offsets cross, the corner joins two arcs or a side of the
 * profile runs slanted or curved across the path's plane, refused.
 */
function insideCut(
  corner: Corner,
  before: AnalyticPiece,
  after: AnalyticPiece,
  profile: PlanarProfile
): InsideCut | null | undefined {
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
  // WHY: only walls across the path's plane or along it (planes and
  // cylinders round the arc) meet the parabola's cylinder in closed form; a
  // curved or slanted side's (a torus, a cone round the arc) along curves
  // marched for each piece apart, which the trimmed pieces, lying on each
  // other there, would not unite on (s122's circle, a triangle).
  const square = profile.faces.every((face) =>
    face.loops.every((loop) =>
      loop.every((c) => {
        if (c.kind !== "line") return false
        const along = sub3(
          axesToWorld(profile.axes, c.end),
          axesToWorld(profile.axes, c.start)
        )
        const size = length3(along)
        return (
          Math.abs(dot3(along, corner.axis)) <= 1e-9 * size ||
          length3(cross3(along, corner.axis)) <= 1e-9 * size
        )
      })
    )
  )
  if (!square) return null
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
  return {
    before: lineFirst ? above : below,
    after: lineFirst ? below : above,
    reach: reachAngle,
    split: (reachAngle + farAngle) / 2,
  }
}

/**
 * What trims the pieces either side of a corner ({@link insideCut}): how far
 * round its arc from the corner the trim reaches, and where the arc may be
 * parted for it, short of where its offsets come back to the segment's side
 * of the parabola, which the tool would cut too.
 */
interface InsideCut {
  readonly before: Brep
  readonly after: Brep
  readonly reach: number
  readonly split: number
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
 * arc trimmed where the offsets cross ({@link insideCut}, s120, s125). Null
 * where the kernel cannot make it: a profile across an arc's axis, a turn
 * back, a profile reaching the inside of a turn beside an arc without
 * reaching the path and not wholly there ({@link cornerSection}), one wholly
 * there that is curved or slanted.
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
