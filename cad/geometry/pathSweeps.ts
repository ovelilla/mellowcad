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
 * edge of both (`marchedMeeting`'s `apart`). Null where the kernel cannot
 * make it: a profile across an arc's axis, a turn back, a profile reaching
 * the inside of a turn beside an arc without reaching the path
 * ({@link cornerSection}).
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
    for (let i = 0; i < n; i++) {
      const before = corners[i]
      const after = i + 1 < n ? corners[i + 1] : path.closed ? corners[0] : null
      if (
        !add(pieceSolid(pieces[i] as AnalyticPiece, starts[i], before, after))
      ) {
        return null
      }
      if (before && !before.mitre) {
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
