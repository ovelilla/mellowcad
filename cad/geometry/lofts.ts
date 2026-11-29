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
import { MODEL_TOLERANCE } from "./planarCurves"
import { NurbsSurface, nurbsIsoCurve } from "./nurbsSurfaces"
import {
  Brep,
  BrepCurve,
  BrepLoop,
  BrepSurface,
  brepBox,
  brepIsClosed,
  brepVolume,
} from "./solids"
import { Builder } from "./sweeps"

/**
 * LOFT's solid through closed cross sections (loft/l01–l28), exact where
 * ACIS fits a NurbSurface to it: MPDUMP's NurbSurface has adaptive knots
 * along the sections (l02, l05: a circle in 21 cubic pieces), yet MASSPROP
 * is the exact surface's to 10⁻¹² (l02, l05, l06, l08). That surface:
 *
 * - Across the sections, `Smooth Fit` (LOFTNORMALS 1) is the cubic Hermite
 *   through them, C1 where it meets one: each section's tangent Bessel's,
 *   the derivative of the parabola through it and its neighbours, the first
 *   and last the parabola's through the first or last three; the sections at
 *   chord-length parameters (l05's seam edge: knots 0.19791 and 0.78302 for
 *   chords 10.198, 30.150, 11.180). Two sections are joined straight (l03);
 *   three make the parabola (l02). `Ruled` (0) joins each two straight, a
 *   face to each gap (l23).
 * - Along each section, its own parameter, linear: a circle's or an
 *   ellipse's angle (l02, l12: the eccentric angle), a polygon's sides one
 *   to one, each along its length (l11, l13).
 * - Where each starts: the first at its own start (an ellipse's major axis,
 *   a polygon's first corner, l19); the next ones, with no twist (LOFTPARAM
 *   1), an ellipse where its centre sees the first's start (l12, l19), a
 *   polygon at the turn of its corners nearest the last's (l21: turned 60°
 *   matches as turned −30°).
 * - Simplify (LOFTPARAM 4) makes a face ACIS can make simple simple: coaxial
 *   similar sections a cone or a cylinder (l01, l23, l25), coplanar sides a
 *   plane (l13).
 *
 * In this kernel the surface is a true NURBS: every section of a loft is
 * given the same rational form along its parameter (an ellipse's four
 * quarters from its start, a side's line), so the Hermite's points across
 * them are the sections' own control points combined, each column sharing
 * its weight.
 */

/** A closed cross section: an ellipse (a circle's axes as long) run from `majorAxis` towards `minorAxis`, or a polygon's corners in order. */
export type LoftSection =
  | {
      readonly kind: "ellipse"
      readonly center: Vec3
      readonly majorAxis: Vec3
      readonly minorAxis: Vec3
    }
  | { readonly kind: "polygon"; readonly corners: readonly Vec3[] }

export interface LoftOptions {
  /** LOFTNORMALS 0 or 1. */
  readonly law: "ruled" | "smooth"
  /** LOFTPARAM's bits 1, 2 and 4. */
  readonly noTwist: boolean
  readonly alignDirection: boolean
  readonly simplify: boolean
}

/**
 * Why no solid: sections of different kinds or corner counts, matched by a
 * law no probe pinned (l03, l09, l10, l16–l18: a circle split at points one
 * of which no rule reproduces); smooth through three or more whose
 * corresponding points lie unequally far apart, spaced by a law no probe
 * pinned (l14: 0.63747 where their mean distance gives 0.63546); or no sound
 * solid.
 */
export type LoftRefusal = "mixed" | "spacing" | "unable"

export type LoftResult =
  | { readonly brep: Brep; readonly refusal?: undefined }
  | { readonly brep?: undefined; readonly refusal: LoftRefusal }

/** A section placed for the loft: its frame, running the loft's way round, from its start. */
type Placed =
  | {
      readonly kind: "ellipse"
      readonly center: Vec3
      readonly normal: Vec3
      /** Conjugate semi-diameters from the start: the point at angle φ is `center + a cos φ + b sin φ`. */
      readonly a: Vec3
      readonly b: Vec3
      /** The ellipse's own axes, for its edge. */
      readonly major: Vec3
      readonly ratio: number
    }
  | {
      readonly kind: "polygon"
      readonly center: Vec3
      readonly normal: Vec3
      readonly corners: readonly Vec3[]
    }

const SQRT1_2 = Math.SQRT1_2

/** The rational quarters of a whole ellipse from its start, as every ellipse of one loft shares them. */
const QUARTERS = [0, 0, 0, 0.25, 0.25, 0.5, 0.5, 0.75, 0.75, 1, 1, 1]
const QUARTER_WEIGHTS = [1, SQRT1_2, 1, SQRT1_2, 1, SQRT1_2, 1, SQRT1_2, 1]

function ellipseNet(s: Extract<Placed, { kind: "ellipse" }>): Vec3[] {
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

function newellNormal(points: readonly Vec3[]): Vec3 | null {
  const o = points[0]
  let n: Vec3 = { x: 0, y: 0, z: 0 }
  for (let i = 0; i < points.length; i++) {
    n = add3(
      n,
      cross3(sub3(points[i], o), sub3(points[(i + 1) % points.length], o))
    )
  }
  return normalize3(n)
}

function centroidOf(points: readonly Vec3[]): Vec3 {
  let s: Vec3 = { x: 0, y: 0, z: 0 }
  for (const p of points) s = add3(s, p)
  return scale3(s, 1 / points.length)
}

/** A section's centre and the normal its own way round turns about; null where a polygon is not flat. */
function frameOf(s: LoftSection): { center: Vec3; normal: Vec3 } | null {
  if (s.kind === "ellipse") {
    const normal = normalize3(cross3(s.majorAxis, s.minorAxis))
    return normal ? { center: s.center, normal } : null
  }
  const normal = newellNormal(s.corners)
  if (!normal || s.corners.length < 3) return null
  const center = centroidOf(s.corners)
  const size = Math.max(...s.corners.map((p) => length3(sub3(p, center))))
  const flat = s.corners.every(
    (p) => Math.abs(dot3(sub3(p, center), normal)) <= MODEL_TOLERANCE * size
  )
  return flat ? { center, normal } : null
}

/**
 * The sections run the loft's way round and from their starts: each turned
 * to face the way the loft goes on from it (Align direction) — towards the
 * next section, the last from the one before —, or, where its plane holds
 * that way, as the one before faces; an ellipse started where its centre
 * sees the first's start, a polygon at the turn of its corners nearest the
 * last's (No twist).
 */
function placed(
  sections: readonly LoftSection[],
  options: LoftOptions
): Placed[] | null {
  const frames = sections.map(frameOf)
  if (frames.some((f) => f === null)) return null
  const fs = frames as { center: Vec3; normal: Vec3 }[]
  const out: Placed[] = []
  const last = sections.length - 1
  for (let k = 0; k < sections.length; k++) {
    const s = sections[k]
    const own = fs[k].normal
    const previous = k === 0 ? null : out[k - 1]
    // WHY the way it goes, not the last's normal: a section turned a
    // quarter or more from the last would run round backwards, the side
    // folded flat onto itself.
    const goes =
      k < last
        ? sub3(fs[k + 1].center, fs[k].center)
        : sub3(fs[k].center, fs[k - 1].center)
    const along = dot3(own, normalize3(goes) ?? { x: 0, y: 0, z: 0 })
    let way =
      Math.abs(along) > 1e-9
        ? Math.sign(along)
        : previous
          ? dot3(own, previous.normal) < 0
            ? -1
            : 1
          : 1
    if (way === 0) way = 1
    if (previous && way < 0 && !options.alignDirection) return null
    const normal = scale3(own, way)
    if (s.kind === "ellipse") {
      const minor = scale3(s.minorAxis, way)
      let theta = 0
      if (previous && options.noTwist) {
        const first = out[0]
        const seam =
          first.kind === "ellipse"
            ? first.a
            : sub3(first.corners[0], first.center)
        // The first's start seen from this one's centre, in its plane.
        const d = sub3(seam, scale3(normal, dot3(seam, normal)))
        theta = Math.atan2(
          dot3(d, minor) / dot3(minor, minor),
          dot3(d, s.majorAxis) / dot3(s.majorAxis, s.majorAxis)
        )
      }
      const c = Math.cos(theta)
      const sn = Math.sin(theta)
      const ma = length3(s.majorAxis)
      const mi = length3(s.minorAxis)
      out.push({
        kind: "ellipse",
        center: s.center,
        normal,
        a: add3(scale3(s.majorAxis, c), scale3(minor, sn)),
        b: add3(scale3(s.majorAxis, -sn), scale3(minor, c)),
        major: ma >= mi ? s.majorAxis : scale3(minor, 1),
        ratio: Math.min(ma, mi) / Math.max(ma, mi),
      })
      continue
    }
    let corners =
      way > 0 ? [...s.corners] : [s.corners[0], ...s.corners.slice(1).reverse()]
    if (previous && previous.kind === "polygon" && options.noTwist) {
      const n = corners.length
      const apart = (shift: number) => {
        let sum = 0
        for (let i = 0; i < n; i++) {
          sum += length3(sub3(corners[(i + shift) % n], previous.corners[i]))
        }
        return sum
      }
      // A tie keeps the corners as drawn, the earlier turn after.
      let best = 0
      let bestSum = apart(0)
      for (let shift = 1; shift < n; shift++) {
        const sum = apart(shift)
        if (sum < bestSum - 1e-12 * Math.max(1, bestSum)) {
          bestSum = sum
          best = shift
        }
      }
      corners = corners.map((_, i) => corners[(i + best) % n])
    }
    out.push({ kind: "polygon", center: fs[k].center, normal, corners })
  }
  return out
}

/** Samples along a section the spacing of the next is read at. */
const SPACING_SAMPLES = 16

/**
 * The sections' parameters across the loft: chord lengths, which every
 * corresponding pair of points must agree on (see {@link LoftRefusal}).
 */
function chordParameters(sections: readonly Placed[]): number[] | null {
  const gaps: number[] = []
  for (let k = 1; k < sections.length; k++) {
    const a = sections[k - 1]
    const b = sections[k]
    const lengths: number[] = []
    if (a.kind === "ellipse" && b.kind === "ellipse") {
      for (let i = 0; i < SPACING_SAMPLES; i++) {
        const t = (2 * Math.PI * i) / SPACING_SAMPLES
        const at = (s: typeof a) =>
          add3(
            s.center,
            add3(scale3(s.a, Math.cos(t)), scale3(s.b, Math.sin(t)))
          )
        lengths.push(length3(sub3(at(b), at(a))))
      }
    } else if (a.kind === "polygon" && b.kind === "polygon") {
      const n = a.corners.length
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n
        lengths.push(length3(sub3(b.corners[i], a.corners[i])))
        const mid = (s: typeof a) =>
          scale3(add3(s.corners[i], s.corners[j]), 0.5)
        lengths.push(length3(sub3(mid(b), mid(a))))
      }
    } else return null
    const lo = Math.min(...lengths)
    const hi = Math.max(...lengths)
    if (!(lo > 0) || hi - lo > 1e-9 * hi) return null
    gaps.push((lo + hi) / 2)
  }
  const total = gaps.reduce((x, y) => x + y, 0)
  const t = [0]
  for (const g of gaps) t.push(t[t.length - 1] + g / total)
  t[t.length - 1] = 1
  return t
}

/** Each section's Hermite tangent as weights of the sections: Bessel's, inside and at the ends. */
function besselTangents(t: readonly number[]): number[][] {
  const n = t.length
  const out: number[][] = []
  for (let k = 0; k < n; k++) {
    const w = new Array<number>(n).fill(0)
    // The parabola through sections i, i+1, i+2, differentiated at t[k]:
    // f1 + f12 ((x − ta) + (x − tb)), its divided differences.
    const i = k === 0 ? 0 : k === n - 1 ? n - 3 : k - 1
    const [ta, tb, tc] = [t[i], t[i + 1], t[i + 2]]
    const x = t[k]
    const f1 = [-1 / (tb - ta), 1 / (tb - ta), 0]
    const f2 = [0, -1 / (tc - tb), 1 / (tc - tb)]
    const g = (x - ta + (x - tb)) / (tc - ta)
    for (let j = 0; j < 3; j++) w[i + j] = f1[j] + (f2[j] - f1[j]) * g
    out.push(w)
  }
  return out
}

/**
 * The control net across the sections: for each column of the sections'
 * control points, the cubic B-spline of the Hermite through them, double
 * knots at the sections (as ACIS's seam edges have them, l05).
 */
function hermiteNet(
  rows: readonly (readonly Vec3[])[],
  t: readonly number[]
): { knots: number[]; columns: Vec3[][] } {
  const n = rows.length
  const tangents = besselTangents(t)
  const knots = [t[0], t[0], t[0], t[0]]
  for (let k = 1; k < n - 1; k++) knots.push(t[k], t[k])
  knots.push(t[n - 1], t[n - 1], t[n - 1], t[n - 1])
  const columns = rows[0].map((_, i) => {
    const point = (k: number) => rows[k][i]
    const tangent = (k: number) =>
      tangents[k].reduce<Vec3>((s, w, j) => add3(s, scale3(rows[j][i], w)), {
        x: 0,
        y: 0,
        z: 0,
      })
    const column: Vec3[] = [point(0)]
    for (let k = 0; k < n - 1; k++) {
      const h = t[k + 1] - t[k]
      column.push(
        add3(point(k), scale3(tangent(k), h / 3)),
        sub3(point(k + 1), scale3(tangent(k + 1), h / 3))
      )
    }
    column.push(point(n - 1))
    return column
  })
  return { knots, columns }
}

/** A face's surface across `rows` (its sections' control points along `u`): straight, or the Hermite at `t`. */
function acrossSurface(
  rows: readonly (readonly Vec3[])[],
  along: {
    degree: number
    knots: readonly number[]
    weights?: readonly number[]
  },
  t: readonly number[] | null
): NurbsSurface {
  const net =
    t === null
      ? {
          knots: [0, 0, 1, 1],
          columns: rows[0].map((_, i) => rows.map((r) => r[i])),
        }
      : hermiteNet(rows, t)
  const { weights } = along
  return {
    degreeU: along.degree,
    degreeV: t === null ? 1 : 3,
    knotsU: [...along.knots],
    knotsV: net.knots,
    points: net.columns,
    ...(weights
      ? {
          weights: net.columns.map((column, i) => column.map(() => weights[i])),
        }
      : {}),
  }
}

/** Whether every point lies on the plane through `points[0]` square to `normal`. */
function onPlane(points: readonly Vec3[], normal: Vec3): boolean {
  const o = points[0]
  const size = Math.max(1, ...points.map((p) => length3(sub3(p, o))))
  return points.every(
    (p) => Math.abs(dot3(sub3(p, o), normal)) <= MODEL_TOLERANCE * 1e-3 * size
  )
}

/**
 * The cone or cylinder coaxial similar ellipses lie on, when their sizes
 * grow linearly along the axis (Simplify: l01, l23, l25); else null.
 */
function roundThrough(
  sections: readonly Extract<Placed, { kind: "ellipse" }>[]
): BrepSurface | null {
  const s0 = sections[0]
  const axis = s0.normal
  const a0 = length3(s0.a)
  const b0 = length3(s0.b)
  if (Math.abs(dot3(s0.a, s0.b)) > 1e-9 * a0 * b0) return null
  const xAxis = scale3(s0.a, 1 / a0)
  const heights: number[] = []
  const sizes: number[] = []
  for (const s of sections) {
    if (length3(sub3(s.normal, axis)) > 1e-9) return null
    const d = sub3(s.center, s0.center)
    const z = dot3(d, axis)
    if (length3(sub3(d, scale3(axis, z))) > MODEL_TOLERANCE) return null
    const k = dot3(s.a, xAxis) / a0
    if (!(k > 0)) return null
    if (length3(sub3(s.a, scale3(s0.a, k))) > MODEL_TOLERANCE) return null
    if (length3(sub3(s.b, scale3(s0.b, k))) > MODEL_TOLERANCE) return null
    heights.push(z)
    sizes.push(k)
  }
  const last = sections.length - 1
  const slope = (sizes[last] - sizes[0]) / (heights[last] - heights[0])
  const linear = sizes.every(
    (k, i) => Math.abs(1 + slope * heights[i] - k) <= 1e-9 * Math.max(1, k)
  )
  if (!linear) return null
  const ratio = b0 / a0
  if (Math.abs(slope) * a0 <= 1e-12 * a0) {
    return {
      kind: "cylinder",
      origin: s0.center,
      axis,
      xAxis,
      radius: a0,
      ratio,
    }
  }
  // The apex is where the sizes run out: over the first when they narrow.
  const reach = 1 / Math.abs(slope)
  const narrows = slope < 0
  return {
    kind: "cone",
    apex: add3(s0.center, scale3(axis, narrows ? reach : -reach)),
    axis: narrows ? scale3(axis, -1) : axis,
    xAxis,
    slope: a0 / reach,
    ratio,
  }
}

function sectionCurve(s: Placed): BrepCurve[] {
  if (s.kind === "polygon") return s.corners.map(() => ({ kind: "line" }))
  return [
    s.ratio === 1
      ? {
          kind: "circle",
          center: s.center,
          normal: s.normal,
          radius: length3(s.major),
        }
      : {
          kind: "ellipse",
          center: s.center,
          normal: s.normal,
          majorAxis: s.major,
          ratio: s.ratio,
        },
  ]
}

/** LOFT's solid through `sections` in order (see the module's comment). */
export function loftBrep(
  sections: readonly LoftSection[],
  options: LoftOptions
): LoftResult {
  if (sections.length < 2) return { refusal: "unable" }
  const kind = sections[0].kind
  if (sections.some((s) => s.kind !== kind)) return { refusal: "mixed" }
  if (kind === "polygon") {
    const n = (sections[0] as { corners: readonly Vec3[] }).corners.length
    if (sections.some((s) => s.kind === "polygon" && s.corners.length !== n)) {
      return { refusal: "mixed" }
    }
  }
  const at = placed(sections, options)
  if (!at) return { refusal: "unable" }
  const smooth = options.law === "smooth" && at.length > 2
  let t = smooth ? chordParameters(at) : null
  if (smooth && !t) {
    // Simplify's cone or cylinder takes no spacing: sections that make one
    // are lofted whatever the law that spaces the rest.
    const round =
      options.simplify &&
      at.every((s) => s.kind === "ellipse") &&
      roundThrough(at as Extract<Placed, { kind: "ellipse" }>[])
    if (!round) return { refusal: "spacing" }
    t = at.map((_, k) => k / (at.length - 1))
  }
  // The gaps each face spans: all at once when smooth, one by one when ruled.
  const spans: [number, number][] = smooth
    ? [[0, at.length - 1]]
    : at.slice(1).map((_, k) => [k, k + 1])
  const b = new Builder()
  // Each section that bounds a face: its vertices and its edges.
  const bounding = new Set(spans.flat())
  const vertices = new Map<number, number[]>()
  const edges = new Map<number, number[]>()
  for (const k of [...bounding].sort((x, y) => x - y)) {
    const s = at[k]
    const starts = s.kind === "polygon" ? s.corners : [add3(s.center, s.a)]
    const vs = starts.map((p) => b.vertex(p))
    vertices.set(k, vs)
    const curves = sectionCurve(s)
    edges.set(
      k,
      curves.map((curve, i) => b.edge(vs[i], vs[(i + 1) % vs.length], curve))
    )
  }
  const sides: (() => void)[] = []
  for (const [k0, k1] of spans) {
    const run = at.slice(k0, k1 + 1)
    const params = smooth ? t : null
    const bottom = edges.get(k0)!
    const top = edges.get(k1)!
    if (run[0].kind === "ellipse") {
      const ellipses = run as Extract<Placed, { kind: "ellipse" }>[]
      const loops: BrepLoop[] = [
        [{ edge: bottom[0], reversed: false }],
        [{ edge: top[0], reversed: true }],
      ]
      const round = options.simplify ? roundThrough(ellipses) : null
      if (round) {
        sides.push(() => b.face(round, loops))
        continue
      }
      const surface = acrossSurface(
        ellipses.map(ellipseNet),
        {
          degree: 2,
          knots: QUARTERS,
          weights: QUARTER_WEIGHTS,
        },
        params
      )
      sides.push(() =>
        b.face({ kind: "nurbs", surface }, loops, {
          u: [0, 1],
          v: params ? [0, 1] : [0, 1],
        })
      )
      continue
    }
    const polygons = run as Extract<Placed, { kind: "polygon" }>[]
    const n = polygons[0].corners.length
    const surfaces = polygons[0].corners.map((_, i) =>
      acrossSurface(
        polygons.map((p) => [p.corners[i], p.corners[(i + 1) % n]]),
        { degree: 1, knots: [0, 0, 1, 1] },
        params
      )
    )
    const lower = vertices.get(k0)!
    const upper = vertices.get(k1)!
    const rails = surfaces.map((surface, i) =>
      b.edge(
        lower[i],
        upper[i],
        params
          ? { kind: "spline", curve: nurbsIsoCurve(surface, "v", 0) }
          : { kind: "line" }
      )
    )
    surfaces.forEach((surface, i) => {
      const loops: BrepLoop[] = [
        [
          { edge: bottom[i], reversed: false },
          { edge: rails[(i + 1) % n], reversed: false },
          { edge: top[i], reversed: true },
          { edge: rails[i], reversed: true },
        ],
      ]
      const net = surface.points.flat()
      const du = sub3(net[surface.points[0].length], net[0])
      const dv = sub3(surface.points[0][1], surface.points[0][0])
      const normal = normalize3(cross3(du, dv))
      if (options.simplify && normal && onPlane(net, normal)) {
        sides.push(() =>
          b.face({ kind: "plane", origin: net[0], normal }, loops)
        )
        return
      }
      sides.push(() =>
        b.face({ kind: "nurbs", surface }, loops, { u: [0, 1], v: [0, 1] })
      )
    })
  }
  for (const side of sides) side()
  const first = at[0]
  const last = at[at.length - 1]
  const firstEdges = edges.get(0)!
  const lastEdges = edges.get(at.length - 1)!
  b.face(
    {
      kind: "plane",
      origin: b.vertices[vertices.get(0)![0]],
      normal: scale3(first.normal, -1),
    },
    [[...firstEdges].reverse().map((edge) => ({ edge, reversed: true }))]
  )
  b.face(
    {
      kind: "plane",
      origin: b.vertices[vertices.get(at.length - 1)![0]],
      normal: last.normal,
    },
    [lastEdges.map((edge) => ({ edge, reversed: false }))]
  )
  const brep = b.brep()
  // A side folded onto itself still closes, its volume a hair over 0: the
  // volume is weighed against the box the solid spans.
  const box = brep.vertices.length > 0 ? brepBox(brep) : null
  const size = box
    ? Math.max(
        box.max.x - box.min.x,
        box.max.y - box.min.y,
        box.max.z - box.min.z
      )
    : 0
  if (!brepIsClosed(brep) || !(brepVolume(brep) > 1e-9 * size ** 3)) {
    return { refusal: "unable" }
  }
  return { brep }
}
