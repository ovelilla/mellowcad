import { Vec3, add3, scale3, sub3 } from "./Vec3"
import type { BSplineCurve } from "./nurbs"
import {
  PatchPeriods,
  SurfacePatch,
  patchExtremes,
  patchLineHits,
  patchParams,
} from "./surfacePatches"

/**
 * A tensor-product NURBS surface: `points[i][j]` the i-th control point
 * along `u` and the j-th along `v`, `weights` likewise (absent, all 1).
 * `knotsU.length === points.length + degreeU + 1`, and as many along `v`;
 * its domain is each knot vector's `[knots[degree], knots[length − degree −
 * 1]]`, as a curve's (`BSplineCurve`). The face's outside is where `∂u × ∂v`
 * points, as every swept surface's.
 */
export interface NurbsSurface {
  readonly degreeU: number
  readonly degreeV: number
  readonly knotsU: readonly number[]
  readonly knotsV: readonly number[]
  readonly points: readonly (readonly Vec3[])[]
  readonly weights?: readonly (readonly number[])[]
}

export function nurbsSurfaceDomain(s: NurbsSurface): {
  readonly u: readonly [number, number]
  readonly v: readonly [number, number]
} {
  return {
    u: [s.knotsU[s.degreeU], s.knotsU[s.knotsU.length - s.degreeU - 1]],
    v: [s.knotsV[s.degreeV], s.knotsV[s.knotsV.length - s.degreeV - 1]],
  }
}

/** The knot span holding `t`: `knots[span] <= t < knots[span + 1]`, clamped to the domain. */
function findSpan(knots: readonly number[], p: number, t: number): number {
  const last = knots.length - p - 2
  if (t >= knots[last + 1]) {
    let span = last
    while (span > p && knots[span] >= knots[span + 1]) span--
    return span
  }
  if (t <= knots[p]) {
    let span = p
    while (span < last && knots[span] >= knots[span + 1]) span++
    return span
  }
  let low = p
  let high = last + 1
  while (high - low > 1) {
    const mid = (low + high) >> 1
    if (t < knots[mid]) high = mid
    else low = mid
  }
  return low
}

/**
 * The `p + 1` basis functions non-zero on `span` at `t` and their first
 * derivatives (Piegl & Tiller A2.3, to the first order).
 */
function basisAndDerivative(
  knots: readonly number[],
  p: number,
  span: number,
  t: number
): { n: number[]; d: number[] } {
  // ndu[j][r] (flat, at j·w + r): the basis of degree j (upper triangle)
  // and the knot differences (lower), as the algorithm keeps them. Typed
  // arrays: this runs for every point MASSPROP or a meeting reads.
  const w = p + 1
  const ndu = new Float64Array(w * w)
  const left = new Float64Array(w)
  const right = new Float64Array(w)
  ndu[0] = 1
  for (let j = 1; j <= p; j++) {
    left[j] = t - knots[span + 1 - j]
    right[j] = knots[span + j] - t
    let saved = 0
    for (let r = 0; r < j; r++) {
      const k = right[r + 1] + left[j - r]
      ndu[j * w + r] = k
      const temp = k === 0 ? 0 : ndu[r * w + j - 1] / k
      ndu[r * w + j] = saved + right[r + 1] * temp
      saved = left[j - r] * temp
    }
    ndu[j * w + j] = saved
  }
  const n = new Array<number>(w)
  for (let j = 0; j <= p; j++) n[j] = ndu[j * w + p]
  const d = new Array<number>(w).fill(0)
  if (p > 0) {
    for (let r = 0; r <= p; r++) {
      let v = 0
      if (r >= 1) {
        const den = ndu[p * w + r - 1]
        if (den !== 0) v += ndu[(r - 1) * w + p - 1] / den
      }
      if (r <= p - 1) {
        const den = ndu[p * w + r]
        if (den !== 0) v -= ndu[r * w + p - 1] / den
      }
      d[r] = v * p
    }
  }
  return { n, d }
}

/** The bases each knot vector was last asked for, by the parameter: at most {@link BASES_KEPT}. */
const bases = new WeakMap<
  readonly number[],
  Map<number, { p: number; span: number; basis: { n: number[]; d: number[] } }>
>()

/** Bases kept per knot vector: a column's Gauss points along it, and more. */
const BASES_KEPT = 1024

/**
 * The basis at `t` and its span, found once per parameter. WHY: Green's
 * columns run along `v` at one `u`, each through the same Gauss points
 * along `v`, so all but a few of a face's points ask for a basis found
 * before: a fillet's MASSPROP (`rollingBall.ts`) spent most of its time
 * finding them again.
 */
function basisAt(
  knots: readonly number[],
  p: number,
  t: number
): { span: number; basis: { n: number[]; d: number[] } } {
  let kept = bases.get(knots)
  if (!kept) {
    kept = new Map()
    bases.set(knots, kept)
  }
  const hit = kept.get(t)
  if (hit && hit.p === p) return hit
  const span = findSpan(knots, p, t)
  const found = { p, span, basis: basisAndDerivative(knots, p, span, t) }
  if (kept.size >= BASES_KEPT) kept.clear()
  kept.set(t, found)
  return found
}

/**
 * The surface's point at `(u, v)` and its first derivatives: from its
 * homogeneous form for a rational one (Piegl & Tiller §4.5), S = A / W, so
 * S_u = (A_u − W_u S) / W and S_v likewise.
 */
export function nurbsSurfaceFrame(
  s: NurbsSurface,
  u: number,
  v: number
): { p: Vec3; du: Vec3; dv: Vec3 } {
  const p = s.degreeU
  const q = s.degreeV
  const { span: su, basis: bu } = basisAt(s.knotsU, p, u)
  const { span: sv, basis: bv } = basisAt(s.knotsV, q, v)
  let ax = 0
  let ay = 0
  let az = 0
  let aw = 0
  let ux = 0
  let uy = 0
  let uz = 0
  let uw = 0
  let vx = 0
  let vy = 0
  let vz = 0
  let vw = 0
  for (let a = 0; a <= p; a++) {
    const i = su - p + a
    const row = s.points[i]
    const wrow = s.weights?.[i]
    for (let b = 0; b <= q; b++) {
      const j = sv - q + b
      const pt = row[j]
      const w = wrow ? wrow[j] : 1
      const n = bu.n[a] * bv.n[b] * w
      const nu = bu.d[a] * bv.n[b] * w
      const nv = bu.n[a] * bv.d[b] * w
      ax += n * pt.x
      ay += n * pt.y
      az += n * pt.z
      aw += n
      ux += nu * pt.x
      uy += nu * pt.y
      uz += nu * pt.z
      uw += nu
      vx += nv * pt.x
      vy += nv * pt.y
      vz += nv * pt.z
      vw += nv
    }
  }
  const point = { x: ax / aw, y: ay / aw, z: az / aw }
  return {
    p: point,
    du: scale3(sub3({ x: ux, y: uy, z: uz }, scale3(point, uw)), 1 / aw),
    dv: scale3(sub3({ x: vx, y: vy, z: vz }, scale3(point, vw)), 1 / aw),
  }
}

export function nurbsSurfacePoint(s: NurbsSurface, u: number, v: number): Vec3 {
  return nurbsSurfaceFrame(s, u, v).p
}

/** The distinct knot values inside a direction's domain, its ends included: where its polynomial pieces meet. */
function breaksOf(knots: readonly number[], p: number): number[] {
  const start = knots[p]
  const end = knots[knots.length - p - 1]
  const out = [start]
  for (const k of knots) {
    if (k > out[out.length - 1] && k < end) out.push(k)
  }
  if (end > start) out.push(end)
  return out
}

export function nurbsSurfaceBreaks(s: NurbsSurface): {
  readonly u: readonly number[]
  readonly v: readonly number[]
} {
  return { u: breaksOf(s.knotsU, s.degreeU), v: breaksOf(s.knotsV, s.degreeV) }
}

const patches = new WeakMap<NurbsSurface, SurfacePatch>()

/** The surface as a patch of its parameters, its pieces its knots' spans (`surfacePatches.ts`). */
export function nurbsPatch(s: NurbsSurface): SurfacePatch {
  const found = patches.get(s)
  if (found) return found
  const d = nurbsSurfaceDomain(s)
  const breaks = nurbsSurfaceBreaks(s)
  const patch: SurfacePatch = {
    frame: (u, v) => nurbsSurfaceFrame(s, u, v),
    u: d.u,
    v: d.v,
    uBreaks: breaks.u,
    vBreaks: breaks.v,
  }
  patches.set(s, patch)
  return patch
}

/** The parameters of the surface's point nearest `q`, from `near` or its seed grid. */
export function nurbsSurfaceParams(
  s: NurbsSurface,
  q: Vec3,
  near: { u: number; v: number } | null,
  periods: PatchPeriods
): { u: number; v: number } {
  return patchParams(nurbsPatch(s), s, s, q, near, periods)
}

export function nurbsSurfaceExtremes(
  s: NurbsSurface,
  domain: { u: readonly [number, number]; v: readonly [number, number] }
): Vec3[] {
  return patchExtremes(nurbsPatch(s), domain)
}

export function nurbsSurfaceLineHits(
  s: NurbsSurface,
  o: Vec3,
  w: Vec3,
  from: number,
  to: number,
  tolerance: number,
  periods: PatchPeriods,
  params?: { u: number; v: number }[]
): number[] {
  return patchLineHits(
    nurbsPatch(s),
    s,
    s,
    o,
    w,
    from,
    to,
    tolerance,
    periods,
    params
  )
}

/** A direction's period: its domain's length where its first and last rows of points coincide, else null. */
export function nurbsSurfacePeriods(
  s: NurbsSurface,
  tolerance: number
): PatchPeriods {
  const d = nurbsSurfaceDomain(s)
  const same = (a: Vec3, b: Vec3) =>
    Math.abs(a.x - b.x) + Math.abs(a.y - b.y) + Math.abs(a.z - b.z) <= tolerance
  const rows = s.points
  const closesU = rows[0].every((p, j) => same(p, rows[rows.length - 1][j]))
  const closesV = rows.every((row) => same(row[0], row[row.length - 1]))
  // Only a clamped one closes so: its ends are its first and last points.
  const clamped = (knots: readonly number[], p: number) =>
    knots.slice(0, p + 1).every((k) => k === knots[0]) &&
    knots.slice(-p - 1).every((k) => k === knots[knots.length - 1])
  return {
    u: closesU && clamped(s.knotsU, s.degreeU) ? d.u[1] - d.u[0] : null,
    v: closesV && clamped(s.knotsV, s.degreeV) ? d.v[1] - d.v[0] : null,
  }
}

/**
 * The curve the surface runs along one parameter at a fixed value of the
 * other: `"u"` the curve along `u` at `v = at`, `"v"` along `v` at `u = at`.
 * Exact, a rational one's too: the other direction's basis folds the
 * homogeneous points into one row.
 */
export function nurbsIsoCurve(
  s: NurbsSurface,
  along: "u" | "v",
  at: number
): BSplineCurve {
  const alongU = along === "u"
  const p = alongU ? s.degreeV : s.degreeU
  const knots = alongU ? s.knotsV : s.knotsU
  const span = findSpan(knots, p, at)
  const { n } = basisAndDerivative(knots, p, span, at)
  const count = alongU ? s.points.length : s.points[0].length
  const controlPoints: Vec3[] = []
  const weights: number[] = []
  for (let k = 0; k < count; k++) {
    let x: Vec3 = { x: 0, y: 0, z: 0 }
    let w = 0
    for (let a = 0; a <= p; a++) {
      const i = span - p + a
      const pt = alongU ? s.points[k][i] : s.points[i][k]
      const wt = s.weights ? (alongU ? s.weights[k][i] : s.weights[i][k]) : 1
      x = add3(x, scale3(pt, n[a] * wt))
      w += n[a] * wt
    }
    controlPoints.push(scale3(x, 1 / w))
    weights.push(w)
  }
  const rational = s.weights && weights.some((w) => Math.abs(w - 1) > 1e-15)
  return {
    degree: alongU ? s.degreeU : s.degreeV,
    knots: alongU ? s.knotsU : s.knotsV,
    controlPoints,
    ...(rational ? { weights } : {}),
  }
}

/** The surface with its points mapped by an affine `f`: a rational one stays exact, as a curve's does. */
export function nurbsSurfaceMapped(
  s: NurbsSurface,
  f: (p: Vec3) => Vec3
): NurbsSurface {
  return { ...s, points: s.points.map((row) => row.map(f)) }
}

/** The surface run the other way along `u`, its knots mirrored: `∂u × ∂v` turned round. */
export function nurbsSurfaceReversedU(s: NurbsSurface): NurbsSurface {
  const a = s.knotsU[0]
  const b = s.knotsU[s.knotsU.length - 1]
  return {
    ...s,
    knotsU: s.knotsU.map((k) => a + b - k).reverse(),
    points: [...s.points].reverse(),
    ...(s.weights ? { weights: [...s.weights].reverse() } : {}),
  }
}

/** Whether a surface read from a file is one: its knots, its net and its weights agree and are finite. */
export function isNurbsSurface(s: NurbsSurface): boolean {
  const { degreeU: p, degreeV: q, knotsU, knotsV, points, weights } = s
  if (!Number.isInteger(p) || !Number.isInteger(q) || p < 1 || q < 1) {
    return false
  }
  if (!Array.isArray(points) || points.length <= p) return false
  const columns = Array.isArray(points[0]) ? points[0].length : 0
  if (columns <= q) return false
  const knotsFit = (knots: readonly number[], count: number, degree: number) =>
    Array.isArray(knots) &&
    knots.length === count + degree + 1 &&
    knots.every(
      (k, i) => Number.isFinite(k) && (i === 0 || k >= knots[i - 1])
    ) &&
    knots[knots.length - degree - 1] > knots[degree]
  if (!knotsFit(knotsU, points.length, p) || !knotsFit(knotsV, columns, q)) {
    return false
  }
  const finite = (x: Vec3) =>
    Number.isFinite(x.x) && Number.isFinite(x.y) && Number.isFinite(x.z)
  if (
    !points.every(
      (row) => Array.isArray(row) && row.length === columns && row.every(finite)
    )
  ) {
    return false
  }
  return (
    !weights ||
    (weights.length === points.length &&
      weights.every(
        (row) =>
          row.length === columns && row.every((w) => w > 0 && w < Infinity)
      ))
  )
}
