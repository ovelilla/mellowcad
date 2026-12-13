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
 * - A point (POint) starts or ends the loft, before a closed section or
 *   after one (loft/l35–l50): its row is the point repeated, its end no cap.
 *   Straight (G0, a bulge of 0, l41, or Ruled, l48) it is a cone's or a
 *   pyramid's apex; with G1, the default, the side leaves it flat, square to
 *   the next section's normal: its tangent is the bulge magnitude times the
 *   section point's offset from the section's centre for a circle or an
 *   ellipse (l42, l46, l64: 0.5 makes the middle row a quarter of the
 *   radius), and twice that times the section point projected on the
 *   point's plane, from the point, for a polygon (l43, l44: exact, 1000 and
 *   560; the irregular quadrilateral of l44 says the point, not a centre).
 *   The two make the parabola through that tangent (l42, l66's end point
 *   mirrored). A point beside more sections, or one at each end, is not
 *   built (see {@link LoftRefusal}).
 *
 * In this kernel the surface is a true NURBS: every section of a loft is
 * given the same rational form along its parameter (an ellipse's four
 * quarters from its start, a side's line), so the Hermite's points across
 * them are the sections' own control points combined, each column sharing
 * its weight. A circle's take-off at a point is the scaled copy of its row,
 * so that holds there too. ACIS fits a circle lofted to a point (its curve
 * strays up to 4.9e-4 from the circle in l42), and MASSPROP measures the fit:
 * 641.4406 where the exact surface holds 641.4085.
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
  /** POint's: only first or last, beside a closed section. */
  | { readonly kind: "point"; readonly point: Vec3 }

/** How the loft leaves a point: LOFT's COntinuity and Bulge magnitude (G1 and 0.5 at first). */
export interface LoftTip {
  readonly continuity: "G0" | "G1"
  readonly bulge: number
}

export interface LoftOptions {
  /** LOFTNORMALS 0 or 1. */
  readonly law: "ruled" | "smooth"
  /** LOFTPARAM's bits 1, 2 and 4. */
  readonly noTwist: boolean
  readonly alignDirection: boolean
  readonly simplify: boolean
  /** A point's take-off at the start or the end; G1 and 0.5 when left out. */
  readonly startTip?: LoftTip
  readonly endTip?: LoftTip
}

/**
 * Why no solid: sections of different kinds or corner counts, matched by a
 * law no probe pinned (l03, l09, l10, l16–l18: a circle split at points one
 * of which no rule reproduces); smooth through three or more whose
 * corresponding points lie unequally far apart, spaced by a law no probe
 * pinned (l14: 0.63747 where their mean distance gives 0.63546); a point
 * with more than one section, by a surface no probe pinned (l37, l45, l65);
 * or no sound solid.
 */
export type LoftRefusal = "mixed" | "spacing" | "pointed" | "unable"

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
  | {
      readonly kind: "point"
      readonly center: Vec3
      /** The next section's, or the one before's at the end. */
      readonly normal: Vec3
    }

type PlacedCurve = Exclude<Placed, { kind: "point" }>

const SQRT1_2 = Math.SQRT1_2

/** The rational quarters of a whole ellipse from its start, as every ellipse of one loft shares them. */
export const QUARTERS = [0, 0, 0, 0.25, 0.25, 0.5, 0.5, 0.75, 0.75, 1, 1, 1]
export const QUARTER_WEIGHTS = [
  1,
  SQRT1_2,
  1,
  SQRT1_2,
  1,
  SQRT1_2,
  1,
  SQRT1_2,
  1,
]

function ellipseNet(s: Placed): Vec3[] {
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

export function newellNormal(points: readonly Vec3[]): Vec3 | null {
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
export function frameOf(
  s: Exclude<LoftSection, { kind: "point" }>
): { center: Vec3; normal: Vec3 } | null {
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
 * last's (No twist). A point takes the normal of the section beside it; the
 * first curve is the one the others start from.
 */
function placed(
  sections: readonly LoftSection[],
  options: LoftOptions
): Placed[] | null {
  const frames = sections.map((s) =>
    s.kind === "point" ? { center: s.point, normal: null } : frameOf(s)
  )
  if (frames.some((f) => f === null)) return null
  const fs = frames as { center: Vec3; normal: Vec3 | null }[]
  const out: (PlacedCurve | null)[] = []
  let previous: PlacedCurve | null = null
  const last = sections.length - 1
  for (let k = 0; k < sections.length; k++) {
    const s = sections[k]
    const own = fs[k].normal
    if (s.kind === "point" || own === null) {
      out.push(null)
      continue
    }
    // WHY the way it goes, not the last's normal: a section turned a
    // quarter or more from the last would run round backwards, the side
    // folded flat onto itself.
    const goes =
      k < last
        ? sub3(fs[k + 1].center, fs[k].center)
        : sub3(fs[k].center, fs[k - 1].center)
    const along = dot3(own, normalize3(goes) ?? { x: 0, y: 0, z: 0 })
    let way: number =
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
      const first = out.find((p) => p !== null)
      if (first && options.noTwist) {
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
      previous = {
        kind: "ellipse",
        center: s.center,
        normal,
        a: add3(scale3(s.majorAxis, c), scale3(minor, sn)),
        b: add3(scale3(s.majorAxis, -sn), scale3(minor, c)),
        major: ma >= mi ? s.majorAxis : scale3(minor, 1),
        ratio: Math.min(ma, mi) / Math.max(ma, mi),
      }
      out.push(previous)
      continue
    }
    let corners: Vec3[] =
      way > 0 ? [...s.corners] : [s.corners[0], ...s.corners.slice(1).reverse()]
    if (previous && previous.kind === "polygon" && options.noTwist) {
      const before = previous
      const n = corners.length
      const apart = (shift: number) => {
        let sum = 0
        for (let i = 0; i < n; i++) {
          sum += length3(sub3(corners[(i + shift) % n], before.corners[i]))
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
    previous = { kind: "polygon", center: fs[k].center, normal, corners }
    out.push(previous)
  }
  const placedAll: Placed[] = []
  for (let k = 0; k < out.length; k++) {
    const p = out[k]
    const beside = out[k === 0 ? 1 : k - 1]
    if (p) placedAll.push(p)
    else if (beside) {
      placedAll.push({
        kind: "point",
        center: fs[k].center,
        normal: beside.normal,
      })
    } else return null
  }
  return placedAll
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
    const curve = a.kind === "point" ? b : a
    const lengths: number[] = []
    if (curve.kind === "ellipse") {
      for (let i = 0; i < SPACING_SAMPLES; i++) {
        const t = (2 * Math.PI * i) / SPACING_SAMPLES
        const at = (s: Placed) =>
          s.kind === "ellipse"
            ? add3(
                s.center,
                add3(scale3(s.a, Math.cos(t)), scale3(s.b, Math.sin(t)))
              )
            : s.center
        lengths.push(length3(sub3(at(b), at(a))))
      }
    } else if (curve.kind === "polygon") {
      const n = curve.corners.length
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n
        const corner = (s: Placed) =>
          s.kind === "polygon" ? s.corners[i] : s.center
        const mid = (s: Placed) =>
          s.kind === "polygon"
            ? scale3(add3(s.corners[i], s.corners[j]), 0.5)
            : s.center
        lengths.push(length3(sub3(corner(b), corner(a))))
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
 * knots at the sections (as ACIS's seam edges have them, l05). A point's
 * take-off, in `tips` by section, replaces Bessel's there; with two
 * sections the other end is the parabola's through it (l42).
 */
function hermiteNet(
  rows: readonly (readonly Vec3[])[],
  t: readonly number[],
  tips: ReadonlyMap<number, readonly Vec3[]>
): { knots: number[]; columns: Vec3[][] } {
  const n = rows.length
  const tangents = n > 2 ? besselTangents(t) : null
  const knots = [t[0], t[0], t[0], t[0]]
  for (let k = 1; k < n - 1; k++) knots.push(t[k], t[k])
  knots.push(t[n - 1], t[n - 1], t[n - 1], t[n - 1])
  const columns = rows[0].map((_, i) => {
    const point = (k: number) => rows[k][i]
    const tangent = (k: number): Vec3 => {
      const tip = tips.get(k)
      if (tip) return tip[i]
      if (!tangents) {
        const other = tips.get(n - 1 - k)!
        return sub3(scale3(sub3(point(1), point(0)), 2), other[i])
      }
      return tangents[k].reduce<Vec3>(
        (s, w, j) => add3(s, scale3(rows[j][i], w)),
        { x: 0, y: 0, z: 0 }
      )
    }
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
  t: readonly number[] | null,
  tips: ReadonlyMap<number, readonly Vec3[]> = new Map()
): NurbsSurface {
  const net =
    t === null
      ? {
          knots: [0, 0, 1, 1],
          columns: rows[0].map((_, i) => rows.map((r) => r[i])),
        }
      : hermiteNet(rows, t, tips)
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

/**
 * The cone a point on an ellipse's axis makes with it, joined straight
 * (Simplify: l42's G0, l48's Ruled); else null, a NURBS (l47, off the axis:
 * ACIS's own surface there, MPDUMP's ExternalSurface, of the same volume).
 */
function coneTo(
  apex: Vec3,
  e: Extract<Placed, { kind: "ellipse" }>
): BrepSurface | null {
  const a0 = length3(e.a)
  const b0 = length3(e.b)
  if (Math.abs(dot3(e.a, e.b)) > 1e-9 * a0 * b0) return null
  const d = sub3(e.center, apex)
  const h = dot3(d, e.normal)
  if (Math.abs(h) <= MODEL_TOLERANCE) return null
  if (length3(sub3(d, scale3(e.normal, h))) > MODEL_TOLERANCE) return null
  return {
    kind: "cone",
    apex,
    axis: scale3(e.normal, Math.sign(h)),
    xAxis: scale3(e.a, 1 / a0),
    slope: a0 / Math.abs(h),
    ratio: b0 / a0,
  }
}

/** A point's bulge magnitude where it leaves the side tangent (G1), else 0: G0 and a bulge of 0 are straight (l41). */
function takeOff(tip: LoftTip | undefined): number {
  const { continuity, bulge } = tip ?? { continuity: "G1", bulge: 0.5 }
  return continuity === "G1" && bulge > 0 ? bulge : 0
}

/**
 * A point's take-off for each control point of the section beside it, in
 * the loft's parameter, leaving the point (`sign` 1) or reaching it (-1).
 */
function takeOffRow(
  tip: Extract<Placed, { kind: "point" }>,
  beside: PlacedCurve,
  row: readonly Vec3[],
  bulge: number,
  sign: number
): Vec3[] {
  if (beside.kind === "ellipse") {
    return row.map((p) => scale3(sub3(p, beside.center), sign * bulge))
  }
  const n = beside.normal
  return row.map((p) => {
    const flat = sub3(p, scale3(n, dot3(sub3(p, tip.center), n)))
    return scale3(sub3(flat, tip.center), 2 * sign * bulge)
  })
}

function sectionCurve(s: Placed): BrepCurve[] {
  if (s.kind === "point") return [{ kind: "point" }]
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
  const last = sections.length - 1
  const curves = sections.filter((s) => s.kind !== "point")
  // A point only ends the loft, and never with no curve to reach (l40).
  if (
    curves.length === 0 ||
    sections.some((s, k) => s.kind === "point" && k !== 0 && k !== last)
  ) {
    return { refusal: "unable" }
  }
  // WHY a point beside one section only: past it ACIS's surface is not the
  // Hermite its own columns give (l45: 4316.26 where the column through the
  // start makes 4375.25 turned round, l65 −0.19 %, l37 −0.52 %).
  if (curves.length < sections.length && sections.length > 2) {
    return { refusal: "pointed" }
  }
  const kind = curves[0].kind
  if (curves.some((s) => s.kind !== kind)) return { refusal: "mixed" }
  if (kind === "polygon") {
    const n = (curves[0] as { corners: readonly Vec3[] }).corners.length
    if (curves.some((s) => s.kind === "polygon" && s.corners.length !== n)) {
      return { refusal: "mixed" }
    }
  }
  const at = placed(sections, options)
  if (!at) return { refusal: "unable" }
  const smoothLaw = options.law === "smooth"
  const startBulge =
    smoothLaw && at[0].kind === "point" ? takeOff(options.startTip) : 0
  const endBulge =
    smoothLaw && at[last].kind === "point" ? takeOff(options.endTip) : 0
  const smooth = smoothLaw && (at.length > 2 || startBulge > 0 || endBulge > 0)
  let t = smooth ? (at.length > 2 ? chordParameters(at) : [0, 1]) : null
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
  // Each section that bounds a face: its vertices and its edges; a point's
  // one vertex, and in a round loft a point edge (as a cone's apex).
  const bounding = new Set(spans.flat())
  const vertices = new Map<number, number[]>()
  const edges = new Map<number, number[]>()
  for (const k of [...bounding].sort((x, y) => x - y)) {
    const s = at[k]
    const starts =
      s.kind === "polygon"
        ? s.corners
        : s.kind === "point"
          ? [s.center]
          : [add3(s.center, s.a)]
    const vs = starts.map((p) => b.vertex(p))
    vertices.set(k, vs)
    const sectionCurves =
      s.kind === "point" && kind === "polygon" ? [] : sectionCurve(s)
    edges.set(
      k,
      sectionCurves.map((curve, i) =>
        b.edge(vs[i], vs[(i + 1) % vs.length], curve)
      )
    )
  }
  // The take-offs a smooth loft's points give, by section, for a row beside it.
  const tipsFor = (
    rowOf: (s: Placed) => readonly Vec3[]
  ): Map<number, Vec3[]> => {
    const tips = new Map<number, Vec3[]>()
    const add = (k: number, beside: number, bulge: number, sign: number) => {
      const tip = at[k]
      const curve = at[beside]
      if (bulge > 0 && tip.kind === "point" && curve.kind !== "point") {
        tips.set(k, takeOffRow(tip, curve, rowOf(curve), bulge, sign))
      }
    }
    if (smooth) {
      add(0, 1, startBulge, 1)
      add(last, last - 1, endBulge, -1)
    }
    return tips
  }
  const sides: (() => void)[] = []
  for (const [k0, k1] of spans) {
    const run = at.slice(k0, k1 + 1)
    const params = smooth ? t : null
    const bottom = edges.get(k0)!
    const top = edges.get(k1)!
    if (kind === "ellipse") {
      const loops: BrepLoop[] = [
        [{ edge: bottom[0], reversed: false }],
        [{ edge: top[0], reversed: run[run.length - 1].kind !== "point" }],
      ]
      const ellipses = run.filter(
        (s): s is Extract<Placed, { kind: "ellipse" }> => s.kind === "ellipse"
      )
      const tip = run.find((s) => s.kind === "point")
      const round = !options.simplify
        ? null
        : !tip
          ? roundThrough(ellipses)
          : !params && ellipses.length === 1
            ? coneTo(tip.center, ellipses[0])
            : null
      if (round) {
        sides.push(() => b.face(round, loops))
        continue
      }
      const surface = acrossSurface(
        run.map(ellipseNet),
        {
          degree: 2,
          knots: QUARTERS,
          weights: QUARTER_WEIGHTS,
        },
        params,
        tipsFor(ellipseNet)
      )
      sides.push(() =>
        b.face({ kind: "nurbs", surface }, loops, { u: [0, 1], v: [0, 1] })
      )
      continue
    }
    const n = (curves[0] as { corners: readonly Vec3[] }).corners.length
    const side = (s: Placed, i: number): Vec3[] =>
      s.kind === "polygon"
        ? [s.corners[i], s.corners[(i + 1) % n]]
        : [s.center, s.center]
    const surfaces = Array.from({ length: n }, (_, i) =>
      acrossSurface(
        run.map((s) => side(s, i)),
        { degree: 1, knots: [0, 0, 1, 1] },
        params,
        tipsFor((s) => side(s, i))
      )
    )
    const lower = vertices.get(k0)!
    const upper = vertices.get(k1)!
    const corner = (vs: readonly number[], i: number) => vs[i % vs.length]
    const rails = surfaces.map((surface, i) =>
      b.edge(
        corner(lower, i),
        corner(upper, i),
        params
          ? { kind: "spline", curve: nurbsIsoCurve(surface, "v", 0) }
          : { kind: "line" }
      )
    )
    surfaces.forEach((surface, i) => {
      // WHY a point edge of its own on each face at a point: the face's
      // loop must still close round its parameters' square, not a triangle.
      const apexEdge = (vs: readonly number[]) =>
        b.edge(vs[0], vs[0], { kind: "point" })
      const loop: BrepLoop = [
        {
          edge: bottom.length > 0 ? bottom[i] : apexEdge(lower),
          reversed: false,
        },
        { edge: rails[(i + 1) % n], reversed: false },
        { edge: top.length > 0 ? top[i] : apexEdge(upper), reversed: true },
        { edge: rails[i], reversed: true },
      ]
      const net = surface.points.flat()
      const columns = surface.points
      const quad = [
        columns[0][0],
        columns[1][0],
        columns[1][columns[1].length - 1],
        columns[0][columns[0].length - 1],
      ]
      const normal = newellNormal(quad)
      if (options.simplify && normal && onPlane(net, normal)) {
        const origin = quad.reduce((s, p) => add3(s, scale3(p, 0.25)), {
          x: 0,
          y: 0,
          z: 0,
        })
        sides.push(() => b.face({ kind: "plane", origin, normal }, [loop]))
        return
      }
      sides.push(() =>
        b.face({ kind: "nurbs", surface }, [loop], { u: [0, 1], v: [0, 1] })
      )
    })
  }
  for (const side of sides) side()
  const first = at[0]
  const end = at[last]
  if (first.kind !== "point") {
    b.face(
      {
        kind: "plane",
        origin: b.vertices[vertices.get(0)![0]],
        normal: scale3(first.normal, -1),
      },
      [[...edges.get(0)!].reverse().map((edge) => ({ edge, reversed: true }))]
    )
  }
  if (end.kind !== "point") {
    b.face(
      {
        kind: "plane",
        origin: b.vertices[vertices.get(last)![0]],
        normal: end.normal,
      },
      [edges.get(last)!.map((edge) => ({ edge, reversed: false }))]
    )
  }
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
