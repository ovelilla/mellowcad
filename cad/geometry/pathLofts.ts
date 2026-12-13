import { Vec3, add3, dot3, length3, scale3, sub3 } from "./Vec3"
import { MODEL_TOLERANCE } from "./planarCurves"
import { NurbsSurface, nurbsIsoCurve } from "./nurbsSurfaces"
import { pathLoftFrame, pathLoftTrack } from "./pathLoftSurfaces"
import {
  motionDirection,
  motionStart,
  motionUnturned,
  railBreaks,
  railFirst,
  railPlane,
  railPoint,
  railTangent,
} from "./railSweeps"
import {
  Brep,
  BrepCurve,
  BrepLoop,
  BrepSurface,
  RailCurve,
  SweepMotion,
  brepBox,
  brepIsClosed,
  brepVolume,
} from "./solids"
import { Builder } from "./sweeps"
import { LoftSection, QUARTERS, QUARTER_WEIGHTS, frameOf } from "./lofts"

/**
 * LOFT's solid along a path (loft/l69–l112), exact where ACIS fits a
 * NurbSurface to it (Brep.GetVolume and MASSPROP agree to 10⁻¹⁵ with the
 * surface below: l70's quarter torus 250π², l71, l73, l83, l94):
 *
 * - Each section sits where the path crosses its plane, its station `t` in
 *   the path's own parameter (an arc's angle, a line's [0, 1], a spline's
 *   knots: l86, a spline's sections measured linear in its parameter, not
 *   its length; an elliptical arc's eccentric angle, l108). The solid runs
 *   between the first and the last station, whatever the path does past
 *   them (l75), either way along it (l105). The path lies in a plane (see
 *   the WHY in {@link loftAlongBrep}); a polyline of several segments is
 *   the caller's to refuse (`loftPathOf`).
 * - The path's frame (SWEEP's: round a planar path's plane, `railSweeps.ts`)
 *   carries each section back to the path's start, where they are matched
 *   as LOFT matches them without a path, but from the last: an ellipse
 *   where its centre sees the last one's start (l85, l104: the seam is the
 *   last section's start), a polygon at the turn of its corners nearest the
 *   next one's (l100).
 * - Between them each point of the sections moves by the quintic Hermite in
 *   the path's parameter (C2): at a section inside, the slope of the chord
 *   between its neighbours and half the second difference of the parabola
 *   through the three, `(s_k − s_{k−1}) / (t_{k+1} − t_{k−1})` with `s` the
 *   chords' slopes; at the first and the last, the chord's slope and no
 *   bend (l73, l78–l84, l94: their Gram matrix exact, denominator 27720).
 *   Two sections move straight (l71: a radius linear along the arc).
 *   LOFTNORMALS' Ruled changes nothing (l90).
 * - A point (POint) at the path's start or end is a section of no size
 *   there, moved straight: COntinuity and Bulge magnitude play no part
 *   (l102: a cone bent round the arc, 250π²/3).
 *
 * The surface, `pathLoft` (`solids.ts`): the quintic net through the
 * sections as carried back to the start, a NURBS, each row carried on by
 * the path's frame to its own station. Along a line the frame never turns,
 * so the whole is a NURBS: the line's run added to every point of the net.
 */

/** The stretch of a path the loft may run along, in the path's own parameter. */
export interface LoftPath {
  readonly rail: RailCurve
  readonly range: readonly [number, number]
}

/**
 * Why no solid along the path: sections of different kinds or corner
 * counts (`lofts.ts`); a section whose plane the path does not cross
 * (114024, l77), or the sections not in the path's order (114026, l107); a
 * plane the path crosses twice, or no sound solid.
 */
export type PathLoftRefusal = "mixed" | "misses" | "order" | "unable"

export type PathLoftResult =
  | { readonly brep: Brep; readonly refusal?: undefined }
  | { readonly brep?: undefined; readonly refusal: PathLoftRefusal }

/** The general sweep's motion of a path loft: its frame alone, no scale, no twist. */
function bare(rail: RailCurve, range: readonly [number, number]): SweepMotion {
  return { rail, range: [range[0], range[1]], scale: 1, twist: 0 }
}

/** Steps each smooth piece of the path is read at for where it crosses a plane. */
const CROSSING_STEPS = 64

/** Halvings that pin a crossing to the parameter's last bits. */
const CROSSING_HALVINGS = 80

/**
 * Where the path crosses the plane through `center` square to `normal`,
 * within its range: its parameters, each once (an end on the plane counts).
 */
export function planeCrossings(
  path: LoftPath,
  center: Vec3,
  normal: Vec3
): number[] {
  const [a, b] = path.range
  const level = (t: number) =>
    dot3(sub3(railPoint(path.rail, t), center), normal)
  const size = Math.max(
    1,
    length3(sub3(railPoint(path.rail, a), center)),
    length3(sub3(railPoint(path.rail, b), center))
  )
  const flat = MODEL_TOLERANCE * 1e-3 * size
  const ts: number[] = []
  for (const [p, q] of pairs(railBreaks(path.rail, a, b))) {
    for (let i = 0; i < CROSSING_STEPS; i++) {
      ts.push(p + ((q - p) * i) / CROSSING_STEPS)
    }
  }
  ts.push(b)
  const out: number[] = []
  const add = (t: number) => {
    if (!out.some((x) => Math.abs(x - t) <= 1e-9 * Math.max(1, Math.abs(t)))) {
      out.push(t)
    }
  }
  let previous = level(ts[0])
  if (Math.abs(previous) <= flat) add(ts[0])
  for (let i = 1; i < ts.length; i++) {
    const value = level(ts[i])
    if (Math.abs(value) <= flat) add(ts[i])
    else if (
      Math.abs(previous) > flat &&
      Math.sign(value) !== Math.sign(previous)
    ) {
      let lo = ts[i - 1]
      let hi = ts[i]
      let at = previous
      for (let k = 0; k < CROSSING_HALVINGS && hi - lo > 0; k++) {
        const mid = (lo + hi) / 2
        if (mid <= lo || mid >= hi) break
        const m = level(mid)
        if (Math.sign(m) === Math.sign(at)) {
          lo = mid
          at = m
        } else hi = mid
      }
      add(Math.abs(level(lo)) <= Math.abs(level(hi)) ? lo : hi)
    }
    previous = value
  }
  return out.sort((x, y) => x - y)
}

function pairs(xs: readonly number[]): [number, number][] {
  const out: [number, number][] = []
  for (let i = 1; i < xs.length; i++) out.push([xs[i - 1], xs[i]])
  return out
}

/** A section carried back to the path's start, running the loft's way round. */
type Local =
  | {
      readonly kind: "ellipse"
      readonly center: Vec3
      readonly normal: Vec3
      /** Conjugate semi-diameters from its start, as `lofts.ts` places one. */
      readonly a: Vec3
      readonly b: Vec3
    }
  | {
      readonly kind: "polygon"
      readonly center: Vec3
      readonly normal: Vec3
      readonly corners: readonly Vec3[]
    }
  | { readonly kind: "point"; readonly center: Vec3 }

/**
 * The quintic Hermite's slope and bend at each station for values `x` there
 * (see the module's comment), componentwise.
 */
function hermiteData(
  t: readonly number[],
  x: readonly Vec3[]
): { m: Vec3[]; a: Vec3[] } {
  const n = t.length
  const zero = { x: 0, y: 0, z: 0 }
  const slopes = t
    .slice(1)
    .map((tk, k) => scale3(sub3(x[k + 1], x[k]), 1 / (tk - t[k])))
  const m: Vec3[] = []
  const a: Vec3[] = []
  for (let k = 0; k < n; k++) {
    if (k === 0 || k === n - 1) {
      m.push(slopes[k === 0 ? 0 : n - 2])
      a.push(zero)
      continue
    }
    const w = t[k + 1] - t[k - 1]
    m.push(scale3(sub3(x[k + 1], x[k - 1]), 1 / w))
    a.push(scale3(sub3(slopes[k], slopes[k - 1]), 1 / w))
  }
  return { m, a }
}

/** The quintic Bézier pieces of one column through the stations, shared knots of multiplicity 5. */
function quinticColumn(t: readonly number[], x: readonly Vec3[]): Vec3[] {
  const { m, a } = hermiteData(t, x)
  const out: Vec3[] = [x[0]]
  for (let k = 0; k + 1 < t.length; k++) {
    const h = t[k + 1] - t[k]
    out.push(
      add3(x[k], scale3(m[k], h / 5)),
      add3(add3(x[k], scale3(m[k], (2 * h) / 5)), scale3(a[k], (h * h) / 20)),
      add3(
        sub3(x[k + 1], scale3(m[k + 1], (2 * h) / 5)),
        scale3(a[k + 1], (h * h) / 20)
      ),
      sub3(x[k + 1], scale3(m[k + 1], h / 5)),
      x[k + 1]
    )
  }
  return out
}

function quinticKnots(t: readonly number[]): number[] {
  const n = t.length
  const knots = new Array<number>(6).fill(t[0])
  for (let k = 1; k < n - 1; k++) knots.push(t[k], t[k], t[k], t[k], t[k])
  knots.push(...new Array<number>(6).fill(t[n - 1]))
  return knots
}

/**
 * The net across `rows` (each section's control points along `u`, in the
 * start's frame) at the stations `t`, its `u` as `along`'s.
 */
function quinticNet(
  rows: readonly (readonly Vec3[])[],
  t: readonly number[],
  along: {
    degree: number
    knots: readonly number[]
    weights?: readonly number[]
  }
): NurbsSurface {
  const columns = rows[0].map((_, i) =>
    quinticColumn(
      t,
      rows.map((r) => r[i])
    )
  )
  const { weights } = along
  return {
    degreeU: along.degree,
    degreeV: 5,
    knotsU: [...along.knots],
    knotsV: quinticKnots(t),
    points: columns,
    ...(weights
      ? { weights: columns.map((column, i) => column.map(() => weights[i])) }
      : {}),
  }
}

/**
 * The net along a line as a NURBS of its own: every point moved on by the
 * line's run from its start, linear in `v`, which a quintic piece holds as
 * its values at fifths of the span.
 */
function alongLine(net: NurbsSurface, m: SweepMotion): NurbsSurface {
  const start = motionStart(m)
  const knots = net.knotsV
  const n = net.points[0].length
  const run = (v: number) => sub3(railPoint(m.rail, v), start)
  return {
    ...net,
    points: net.points.map((column) =>
      column.map((p, j) => {
        // Point j of a piece is the line's at j/5 along it (j = 5 its end).
        const piece = Math.min(Math.floor(j / 5), (n - 1) / 5 - 1)
        const lo = knots[5 + piece * 5]
        const hi = knots[5 + piece * 5 + 5]
        const share = (j - piece * 5) / 5
        return add3(p, run(lo + (hi - lo) * share))
      })
    ),
  }
}

/** An ellipse's rational control points from its start, as `lofts.ts` lays every section of one loft. */
function ellipseRow(s: Local): Vec3[] {
  if (s.kind === "point") return QUARTER_WEIGHTS.map(() => s.center)
  if (s.kind !== "ellipse") return []
  const { center: c, a, b } = s
  const at = (x: number, y: number) => add3(c, add3(scale3(a, x), scale3(b, y)))
  return [
    at(1, 0),
    at(1, 1),
    at(0, 1),
    at(-1, 1),
    at(-1, 0),
    at(-1, -1),
    at(0, -1),
    at(1, -1),
    at(1, 0),
  ]
}

/** LOFT's solid through `sections` in order along `path` (see the module's comment). */
export function loftAlongBrep(
  sections: readonly LoftSection[],
  path: LoftPath
): PathLoftResult {
  if (sections.length < 2) return { refusal: "unable" }
  // WHY a path in a plane only: along one in space ACIS's frame is neither
  // SWEEP's rotation-minimizing one nor Frenet's (l99: ellipses at a 3D
  // spline's ends, 2621.7698 where the rotation-minimizing frame makes
  // 2634.4849, as if the end turned 5° back; Frenet's turns 168°).
  if (railPlane(path.rail) === undefined) return { refusal: "unable" }
  const last = sections.length - 1
  const curves = sections.filter((s) => s.kind !== "point")
  if (
    curves.length === 0 ||
    sections.some((s, k) => s.kind === "point" && k !== 0 && k !== last)
  ) {
    return { refusal: "unable" }
  }
  // WHY a point beside one section only: the only one probed (l102), and
  // without a path ACIS's surface past a point is no Hermite of its own
  // columns (`lofts.ts`, l45).
  if (curves.length < sections.length && sections.length > 2) {
    return { refusal: "unable" }
  }
  const kind = curves[0].kind
  if (curves.some((s) => s.kind !== kind)) return { refusal: "mixed" }
  const count =
    kind === "polygon"
      ? (curves[0] as { corners: readonly Vec3[] }).corners.length
      : 0
  if (curves.some((s) => s.kind === "polygon" && s.corners.length !== count)) {
    return { refusal: "mixed" }
  }
  // Each section's station: where the path crosses its plane, a point
  // where the path passes through it, at an end.
  const frames = sections.map((s) => (s.kind === "point" ? null : frameOf(s)))
  if (frames.some((f, k) => f === null && sections[k].kind !== "point")) {
    return { refusal: "unable" }
  }
  const stations: number[] = []
  for (let k = 0; k <= last; k++) {
    const s = sections[k]
    if (s.kind === "point") {
      const ends = path.range.filter(
        (t) =>
          length3(sub3(railPoint(path.rail, t), s.point)) <= MODEL_TOLERANCE
      )
      if (ends.length !== 1) return { refusal: "unable" }
      stations.push(ends[0])
      continue
    }
    const f = frames[k]!
    const found = planeCrossings(path, f.center, f.normal)
    if (found.length === 0) return { refusal: "misses" }
    if (found.length > 1) return { refusal: "unable" }
    stations.push(found[0])
  }
  const rising = stations[last] > stations[0]
  for (let k = 1; k <= last; k++) {
    const step = stations[k] - stations[k - 1]
    if (!(rising ? step > 0 : step < 0)) return { refusal: "order" }
  }
  const m = bare(path.rail, [
    Math.min(stations[0], stations[last]),
    Math.max(stations[0], stations[last]),
  ])
  const start = motionStart(m)
  // Every section runs round the way the rail's parameter rises, whichever
  // way the loft goes along it: its face's outside is then `∂u × ∂v`.
  const travel = railTangent(m.rail, m.range[0])
  const back = (p: Vec3, k: number) =>
    add3(
      start,
      motionUnturned(m, sub3(p, railPoint(m.rail, stations[k])), stations[k])
    )
  const backDirection = (d: Vec3, k: number) =>
    motionUnturned(m, d, stations[k])
  const locals: (Local | null)[] = sections.map(() => null)
  // From the last, which keeps its own start (l104).
  let after: Local | null = null
  for (let k = last; k >= 0; k--) {
    const s = sections[k]
    if (s.kind === "point") {
      locals[k] = { kind: "point", center: back(s.point, k) }
      continue
    }
    const f = frames[k]!
    const own = backDirection(f.normal, k)
    const along = dot3(own, travel)
    if (Math.abs(along) <= 1e-9) return { refusal: "unable" }
    const way = Math.sign(along)
    const normal = scale3(own, way)
    const center = back(f.center, k)
    if (s.kind === "ellipse") {
      const major = backDirection(s.majorAxis, k)
      const minor = scale3(backDirection(s.minorAxis, k), way)
      let theta = 0
      const reference = locals[last]
      if (reference && k !== last) {
        const seam =
          reference.kind === "ellipse"
            ? reference.a
            : reference.kind === "polygon"
              ? sub3(reference.corners[0], reference.center)
              : null
        if (seam) {
          const d = sub3(seam, scale3(normal, dot3(seam, normal)))
          theta = Math.atan2(
            dot3(d, minor) / dot3(minor, minor),
            dot3(d, major) / dot3(major, major)
          )
        }
      }
      const c = Math.cos(theta)
      const sn = Math.sin(theta)
      after = {
        kind: "ellipse",
        center,
        normal,
        a: add3(scale3(major, c), scale3(minor, sn)),
        b: add3(scale3(major, -sn), scale3(minor, c)),
      }
      locals[k] = after
      continue
    }
    const drawn = s.corners.map((p) => back(p, k))
    let corners = way > 0 ? drawn : [drawn[0], ...drawn.slice(1).reverse()]
    if (after && after.kind === "polygon") {
      const next = after
      const n = corners.length
      const apart = (shift: number) => {
        let sum = 0
        for (let i = 0; i < n; i++) {
          sum += length3(sub3(corners[(i + shift) % n], next.corners[i]))
        }
        return sum
      }
      let best = 0
      let bestSum = apart(0)
      for (let shift = 1; shift < n; shift++) {
        const sum = apart(shift)
        if (sum < bestSum - 1e-12 * Math.max(1, bestSum)) {
          bestSum = sum
          best = shift
        }
      }
      const kept = corners
      corners = kept.map((_, i) => kept[(i + best) % n])
    }
    after = { kind: "polygon", center, normal, corners }
    locals[k] = after
  }
  // Built along the rail's parameter, the stations rising.
  const order = rising
    ? locals.map((_, k) => k)
    : locals.map((_, k) => last - k)
  const placed = order.map((k) => locals[k]!)
  const t = order.map((k) => stations[k])
  // A section's own curve in the drawing, its station's: the local one
  // carried there (each lies where it was drawn).
  const forth = (p: Vec3, k: number) =>
    add3(railPoint(m.rail, t[k]), motionDirection(m, sub3(p, start), t[k]))
  const forthDirection = (d: Vec3, k: number) => motionDirection(m, d, t[k])
  const n = placed.length - 1
  const line = m.rail.kind === "line"
  const b = new Builder()
  // Only the end sections bound a face: the ones between lie inside it.
  const bounding = (k: number) => k === 0 || k === n
  const vertexRows = placed.map((s, k) => {
    if (!bounding(k)) return []
    const starts =
      s.kind === "polygon"
        ? s.corners
        : s.kind === "point"
          ? [s.center]
          : [add3(s.center, s.a)]
    return starts.map((p) => b.vertex(forth(p, k)))
  })
  const sectionEdges = placed.map((s, k): number[] => {
    if (!bounding(k)) return []
    const vs = vertexRows[k]
    if (s.kind === "point") {
      return kind === "polygon" ? [] : [b.edge(vs[0], vs[0], { kind: "point" })]
    }
    if (s.kind === "polygon") {
      return s.corners.map((_, i) =>
        b.edge(vs[i], vs[(i + 1) % vs.length], { kind: "line" })
      )
    }
    const a = forthDirection(s.a, k)
    const bb = forthDirection(s.b, k)
    const normal = forthDirection(s.normal, k)
    const center = forth(s.center, k)
    return [b.edge(vs[0], vs[0], ellipseCurve(center, normal, a, bb))]
  })
  const surfaceOf = (net: NurbsSurface): BrepSurface =>
    line
      ? { kind: "nurbs", surface: alongLine(net, m) }
      : { kind: "pathLoft", net, motion: m }
  const domain = {
    u: [0, 1] as [number, number],
    v: [t[0], t[n]] as [number, number],
  }
  const sides: (() => void)[] = []
  if (kind === "ellipse") {
    const net = quinticNet(placed.map(ellipseRow), t, {
      degree: 2,
      knots: QUARTERS,
      weights: QUARTER_WEIGHTS,
    })
    const loops: BrepLoop[] = [
      [{ edge: sectionEdges[0][0], reversed: false }],
      [{ edge: sectionEdges[n][0], reversed: placed[n].kind !== "point" }],
    ]
    sides.push(() => b.face(surfaceOf(net), loops, domain))
  } else {
    const side = (s: Local, i: number): Vec3[] =>
      s.kind === "polygon"
        ? [s.corners[i], s.corners[(i + 1) % count]]
        : [s.center, s.center]
    const nets = Array.from({ length: count }, (_, i) =>
      quinticNet(
        placed.map((s) => side(s, i)),
        t,
        { degree: 1, knots: [0, 0, 1, 1] }
      )
    )
    const lower = vertexRows[0]
    const upper = vertexRows[n]
    const corner = (vs: readonly number[], i: number) => vs[i % vs.length]
    const rails = nets.map((net, i): number => {
      const curve: BrepCurve = line
        ? {
            kind: "spline",
            curve: nurbsIsoCurve(alongLine(net, m), "v", 0),
          }
        : {
            kind: "swept",
            motion: m,
            point: net.points[0][0],
            track: pathLoftTrack(net, 0),
          }
      return b.edge(corner(lower, i), corner(upper, i), curve)
    })
    const bottom = sectionEdges[0]
    const top = sectionEdges[n]
    nets.forEach((net, i) => {
      const apexEdge = (vs: readonly number[]) =>
        b.edge(vs[0], vs[0], { kind: "point" })
      const loop: BrepLoop = [
        {
          edge: bottom.length > 0 ? bottom[i] : apexEdge(lower),
          reversed: false,
        },
        { edge: rails[(i + 1) % count], reversed: false },
        { edge: top.length > 0 ? top[i] : apexEdge(upper), reversed: true },
        { edge: rails[i], reversed: true },
      ]
      sides.push(() => b.face(surfaceOf(net), [loop], domain))
    })
  }
  for (const side of sides) side()
  const first = placed[0]
  const end = placed[n]
  if (first.kind !== "point") {
    b.face(
      {
        kind: "plane",
        origin: b.vertices[vertexRows[0][0]],
        normal: scale3(forthDirection(first.normal, 0), -1),
      },
      [[...sectionEdges[0]].reverse().map((edge) => ({ edge, reversed: true }))]
    )
  }
  if (end.kind !== "point") {
    b.face(
      {
        kind: "plane",
        origin: b.vertices[vertexRows[n][0]],
        normal: forthDirection(end.normal, n),
      },
      [sectionEdges[n].map((edge) => ({ edge, reversed: false }))]
    )
  }
  const brep = b.brep()
  const box = brep.vertices.length > 0 ? brepBox(brep) : null
  const size = box
    ? Math.max(
        box.max.x - box.min.x,
        box.max.y - box.min.y,
        box.max.z - box.min.z
      )
    : 0
  if (
    !brepIsClosed(brep) ||
    !(brepVolume(brep) > 1e-9 * size ** 3) ||
    folds(brep)
  ) {
    return { refusal: "unable" }
  }
  return { brep }
}

/**
 * The edge of an ellipse given by two conjugate semi-diameters `a` and `b`
 * (a circle's when they are as long and square): its axes are the
 * principal ones, found by turning the pair to where it is square.
 */
function ellipseCurve(center: Vec3, normal: Vec3, a: Vec3, b: Vec3): BrepCurve {
  const la = length3(a)
  const lb = length3(b)
  if (
    Math.abs(dot3(a, b)) <= 1e-12 * la * lb &&
    Math.abs(la - lb) <= 1e-12 * la
  ) {
    return { kind: "circle", center, normal, radius: la }
  }
  // The angle φ where a cos φ + b sin φ is longest: tan 2φ = 2 a·b / (a·a − b·b).
  const phi = 0.5 * Math.atan2(2 * dot3(a, b), dot3(a, a) - dot3(b, b))
  const major = add3(scale3(a, Math.cos(phi)), scale3(b, Math.sin(phi)))
  const minor = add3(scale3(a, -Math.sin(phi)), scale3(b, Math.cos(phi)))
  const lmaj = length3(major)
  const lmin = length3(minor)
  if (lmaj >= lmin) {
    return {
      kind: "ellipse",
      center,
      normal,
      majorAxis: major,
      ratio: lmin / lmaj,
    }
  }
  return {
    kind: "ellipse",
    center,
    normal,
    majorAxis: minor,
    ratio: lmaj / lmin,
  }
}

/** Samples each way a path loft's face is read at for a fold. */
const FOLD_SAMPLES = 16

/**
 * Whether a side folds over itself: a point of it carried backwards along
 * the path somewhere (`∂v · C′ ≤ 0`), as one past the path's centre of
 * curvature is — a section wider than the arc's radius. WHY refused: the
 * closed B-rep crosses itself and every later boolean reads it wrong; SWEEP
 * refuses the same (`railSweepFolds`), AutoCAD makes a solid there (l108's
 * first run, circles of 10 along an elliptical arc bent 7.2 round, its
 * MASSPROP and Brep.GetVolume apart).
 */
function folds(brep: Brep): boolean {
  for (const face of brep.faces) {
    const s = face.surface
    if (s.kind !== "pathLoft" || !face.domain) continue
    const { u, v } = face.domain
    const vs = railBreaks(s.motion.rail, v[0], v[1])
    for (let i = 0; i <= FOLD_SAMPLES; i++) {
      const uu = u[0] + ((u[1] - u[0]) * i) / FOLD_SAMPLES
      for (let k = 1; k < vs.length; k++) {
        for (let j = k === 1 ? 0 : 1; j <= FOLD_SAMPLES; j++) {
          const vv = vs[k - 1] + ((vs[k] - vs[k - 1]) * j) / FOLD_SAMPLES
          const { dv } = pathLoftFrame(s.net, s.motion, uu, vv)
          if (!(dot3(dv, railFirst(s.motion.rail, vv)) > 0)) return true
        }
      }
    }
  }
  return false
}
