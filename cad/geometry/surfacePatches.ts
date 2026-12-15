import { Vec3, add3, cross3, dot3, length3, scale3, sub3 } from "./Vec3"

/**
 * A surface the kernel reads only through its points and first derivatives
 * over a rectangle of its parameters: a general sweep's (`railSweeps.ts`) or
 * a NURBS's (`nurbsSurfaces.ts`). What no closed form answers for them —
 * the nearest point, where a line meets them, how far they reach — is found
 * here, the same way for both.
 */
export interface SurfacePatch {
  readonly frame: (u: number, v: number) => { p: Vec3; du: Vec3; dv: Vec3 }
  readonly u: readonly [number, number]
  readonly v: readonly [number, number]
  /** Where each parameter's smooth pieces meet, its ends included, in order. */
  readonly uBreaks: readonly number[]
  readonly vBreaks: readonly number[]
  /**
   * Values of `u` just either side of where it turns a corner (`cornerSeeds`):
   * descent from a near point may stop on the wrong side of one.
   */
  readonly corners?: readonly number[]
}

/** A parameter's period where the surface closes on itself that way, else null. */
export interface PatchPeriods {
  readonly u: number | null
  readonly v: number | null
}

/** Samples along each smooth piece of a parameter that a point is first sought among. */
const PARAM_SEEDS = 24

interface SeedGrid {
  readonly tag: object
  /** Row by row along `u`, `columns` points along `v` in each. */
  readonly points: readonly Vec3[]
  readonly uv: readonly (readonly [number, number])[]
  readonly columns: number
}

const seedGrids = new WeakMap<object, SeedGrid>()

/** `breaks` cut into `steps` equal parts each, the cuts shared once. */
function along(breaks: readonly number[], steps: number): number[] {
  const out: number[] = []
  for (let k = 1; k < breaks.length; k++) {
    for (let i = k === 1 ? 0 : 1; i <= steps; i++) {
      out.push(breaks[k - 1] + ((breaks[k] - breaks[k - 1]) * i) / steps)
    }
  }
  return out
}

/**
 * The surface's points on a grid of {@link PARAM_SEEDS} steps along each
 * smooth piece of each parameter, made once per surface (`key`, remade when
 * `tag` changes): a point is first sought among them, as each costs a
 * frame.
 */
function seedGrid(key: object, tag: object, patch: SurfacePatch): SeedGrid {
  const found = seedGrids.get(key)
  if (found && found.tag === tag) return found
  const us = along(patch.uBreaks, PARAM_SEEDS)
  const vs = along(patch.vBreaks, PARAM_SEEDS)
  const points: Vec3[] = []
  const uv: [number, number][] = []
  for (const su of us) {
    for (const sv of vs) {
      points.push(patch.frame(su, sv).p)
      uv.push([su, sv])
    }
  }
  const grid = { tag, points, uv, columns: vs.length }
  seedGrids.set(key, grid)
  return grid
}

/**
 * `x` brought into `[lo, lo + period)`: a closed parameter, which a spline
 * is evaluated only inside of (past its domain it runs on as a polynomial,
 * not round again).
 */
function wrapped(x: number, lo: number, period: number): number {
  return lo + ((((x - lo) % period) + period) % period)
}

/** Gauss–Newton steps that close in on it from there: a handful from a near seed. */
const PARAM_STEPS = 60

/** Halvings a step is cut by until it brings the point nearer, as `closestOnProfile`'s. */
const PARAM_HALVINGS = 30

/**
 * The parameters of the surface's point nearest `q`: from `near`, or the
 * nearest of the seed grid, by Gauss–Newton on `|S(u, v) − q|²`, a step
 * halved until it brings the point nearer, each parameter kept in its range
 * unless it closes (`periods`).
 */
export function patchParams(
  patch: SurfacePatch,
  key: object,
  tag: object,
  q: Vec3,
  near: { u: number; v: number } | null,
  periods: PatchPeriods
): { u: number; v: number } {
  const [u0, u1] = patch.u
  const [v0, v1] = patch.v
  const placeU = (u: number) =>
    periods.u === null
      ? Math.min(u1, Math.max(u0, u))
      : wrapped(u, u0, periods.u)
  const placeV = (v: number) =>
    periods.v === null
      ? Math.min(v1, Math.max(v0, v))
      : wrapped(v, v0, periods.v)
  const gap = (u: number, v: number) => {
    const r = sub3(patch.frame(u, v).p, q)
    return dot3(r, r)
  }
  // The nearest seed, the first of equals: block by block, past a block
  // whose box lies further than the nearest yet. WHY: Hidden asks a sweep's
  // face for a point's parameters for every ray, and read the whole grid
  // each time.
  const seeded = (): [number, number] => {
    const grid = seedGrid(key, tag, patch)
    let best = Infinity
    let index = -1
    const read = (k: number) => {
      const r = sub3(grid.points[k], q)
      const d = dot3(r, r)
      if (d < best || (d === best && k < index)) {
        best = d
        index = k
      }
    }
    const found = gridBlocks(grid)
    if (found.length === 0) {
      for (let k = 0; k < grid.points.length; k++) read(k)
    }
    const rows = grid.points.length / grid.columns
    for (const block of found) {
      if (boxGap(q, block.min, block.max) > best) continue
      // Its own rows and columns: the last is the next block's first.
      const i1 = block.i1 === rows - 1 ? block.i1 : block.i1 - 1
      const j1 = block.j1 === grid.columns - 1 ? block.j1 : block.j1 - 1
      for (let i = block.i0; i <= i1; i++) {
        for (let j = block.j0; j <= j1; j++) read(i * grid.columns + j)
      }
    }
    return index < 0 ? [u0, v0] : [grid.uv[index][0], grid.uv[index][1]]
  }
  const descend = (u: number, v: number): { u: number; v: number } => {
    let e = gap(u, v)
    for (let step = 0; step < PARAM_STEPS; step++) {
      const { p, du, dv } = patch.frame(u, v)
      const r = sub3(p, q)
      const uu = dot3(du, du)
      const uv = dot3(du, dv)
      const vv = dot3(dv, dv)
      const det = uu * vv - uv * uv
      if (!(Math.abs(det) > 1e-300)) break
      const ru = dot3(r, du)
      const rv = dot3(r, dv)
      let su = (ru * vv - rv * uv) / det
      let sv = (uu * rv - uv * ru) / det
      // Converged: a step this short moves the point by rounding alone, and
      // halving it until it does better costs a frame each time.
      if (
        length3(add3(scale3(du, su), scale3(dv, sv))) <=
        1e-13 * (1 + length3(p))
      ) {
        break
      }
      let nu = placeU(u - su)
      let nv = placeV(v - sv)
      let f = gap(nu, nv)
      for (let k = 0; f > e && k < PARAM_HALVINGS; k++) {
        su /= 2
        sv /= 2
        nu = placeU(u - su)
        nv = placeV(v - sv)
        f = gap(nu, nv)
      }
      if (f > e) break
      const moved = Math.abs(nu - u) + Math.abs(nv - v)
      u = nu
      v = nv
      e = f
      if (moved <= 1e-15 * (1 + Math.abs(u) + Math.abs(v))) break
    }
    return { u, v }
  }
  const found = near
    ? descend(placeU(near.u), placeV(near.v))
    : descend(...seeded())
  // WHY: past a corner of the profile (where a clamped spline closes on
  // itself) the point lies on the other branch, and descent from this side
  // stops where that branch is nearest to it (`closestOnProfile`'s,
  // faceRegions.ts).
  const reach = 1e-9 * (1 + length3(q))
  if (!patch.corners?.length || gap(found.u, found.v) <= reach * reach) {
    return found
  }
  let best = found
  let least = gap(found.u, found.v)
  for (const [u, v] of patch.corners.map((u) => [u, found.v] as const)) {
    const other = descend(u, v)
    const g = gap(other.u, other.v)
    if (g < least) {
      best = other
      least = g
    }
  }
  return best
}

/** Samples a parameter whose surface runs in one piece is searched at for where a world coordinate is greatest. */
const EXTREME_GRID = 24

/** Samples to each smooth piece of a parameter cut in several. */
const EXTREME_PIECE = 8

/** Rounds of golden sections, along `u` then `v`, that close in on it from the best sample. */
const EXTREME_ROUNDS = 12

const EXTREME_STEPS = 50

const GOLDEN = (1 + Math.sqrt(5)) / 2

/** The breaks of `breaks` inside `[lo, hi]`, its ends at `lo` and `hi`. */
function breaksWithin(
  breaks: readonly number[],
  lo: number,
  hi: number
): number[] {
  return [lo, ...breaks.filter((b) => b > lo + 1e-12 && b < hi - 1e-12), hi]
}

/**
 * Where the surface over `domain` reaches furthest along each world axis,
 * either way: the best of a grid of samples, closed in by golden sections
 * along each parameter in turn. A tube bulges past its edges between them
 * (a circle swept along a spline, a loft through a wider section), which its
 * edges' own extremes miss.
 */
export function patchExtremes(
  patch: SurfacePatch,
  domain: { u: readonly [number, number]; v: readonly [number, number] }
): Vec3[] {
  const ulo = Math.min(...domain.u)
  const uhi = Math.max(...domain.u)
  const vlo = Math.min(...domain.v)
  const vhi = Math.max(...domain.v)
  const at = (u: number, v: number) => patch.frame(u, v).p
  const uCuts = breaksWithin(patch.uBreaks, ulo, uhi)
  const us =
    uCuts.length === 2
      ? Array.from(
          { length: EXTREME_GRID + 1 },
          (_, i) => ulo + ((uhi - ulo) * i) / EXTREME_GRID
        )
      : along(uCuts, EXTREME_PIECE)
  const vs = along(breaksWithin(patch.vBreaks, vlo, vhi), EXTREME_PIECE)
  const grid = us.map((u) => vs.map((v) => at(u, v)))
  const out: Vec3[] = []
  const section = (
    f: (x: number) => number,
    lo: number,
    hi: number,
    x: number,
    step: number
  ) => {
    let a = Math.max(lo, x - step)
    let b = Math.min(hi, x + step)
    for (let i = 0; i < EXTREME_STEPS; i++) {
      const m1 = b - (b - a) / GOLDEN
      const m2 = a + (b - a) / GOLDEN
      if (f(m1) > f(m2)) b = m2
      else a = m1
    }
    const y = (a + b) / 2
    return f(y) >= f(x) ? y : x
  }
  const spacing = (xs: readonly number[], j: number) =>
    Math.max(
      Math.abs(xs[Math.min(j + 1, xs.length - 1)] - xs[j]),
      Math.abs(xs[j] - xs[Math.max(j - 1, 0)])
    )
  for (const k of ["x", "y", "z"] as const) {
    for (const sign of [1, -1]) {
      let bi = 0
      let bj = 0
      for (let i = 0; i < us.length; i++) {
        for (let j = 0; j < vs.length; j++) {
          if (sign * grid[i][j][k] > sign * grid[bi][bj][k]) {
            bi = i
            bj = j
          }
        }
      }
      let u = us[bi]
      let v = vs[bj]
      const du = spacing(us, bi)
      const dv = spacing(vs, bj)
      for (let r = 0; r < EXTREME_ROUNDS; r++) {
        u = section((x) => sign * at(x, v)[k], ulo, uhi, u, du)
        v = section((y) => sign * at(u, y)[k], vlo, vhi, v, dv)
      }
      out.push(at(u, v))
    }
  }
  return out
}

/** How far past a grid cell's triangles a line is still tried there, as a share of the cell. */
const CELL_SLACK = 0.25

/** Newton steps on `S(u, v) = o + t w` from a cell's crossing. */
const LINE_STEPS = 30

/**
 * Where the line `o + t w`, `t` from `from` to `to`, meets the surface over
 * its whole patch: each cell of the seed grid crossed (its two triangles,
 * widened by {@link CELL_SLACK}) gives a start, closed in by Newton on
 * `S(u, v) − (o + t w)`; a start that leaves the patch or meets nothing is
 * dropped, and meetings within the tolerance are one. `params`, when given,
 * gets each meeting's parameters, in the same order. What Hidden's rays and
 * a point's place in a solid ask, which a sampled level along the line
 * answered a thousand times slower.
 */
export function patchLineHits(
  patch: SurfacePatch,
  key: object,
  tag: object,
  o: Vec3,
  w: Vec3,
  from: number,
  to: number,
  tolerance: number,
  periods: PatchPeriods,
  params?: { u: number; v: number }[]
): number[] {
  const grid = seedGrid(key, tag, patch)
  const { points, uv, columns } = grid
  const [u0, u1] = patch.u
  const [v0, v1] = patch.v
  const ww = dot3(w, w)
  if (!(ww > 0)) return []
  const speed = Math.sqrt(ww)
  const out: number[] = []
  const at: { u: number; v: number }[] = []
  const tryFrom = (u: number, v: number, t: number) => {
    for (let k = 0; k < LINE_STEPS; k++) {
      const { p, du, dv } = patch.frame(u, v)
      const r = sub3(p, add3(o, scale3(w, t)))
      if (length3(r) <= tolerance * 1e-3) break
      // Solve [du dv −w] (δu, δv, δt) = −r by Cramer's rule.
      const nw = scale3(w, -1)
      const det = dot3(du, cross3(dv, nw))
      if (!(Math.abs(det) > 1e-300)) return
      const du1 = -dot3(r, cross3(dv, nw)) / det
      const dv1 = -dot3(du, cross3(r, nw)) / det
      const dt1 = -dot3(du, cross3(dv, r)) / det
      u += du1
      v += dv1
      t += dt1
      if (!Number.isFinite(u + v + t)) return
      if (periods.u !== null) u = wrapped(u, u0, periods.u)
      if (periods.v !== null) v = wrapped(v, v0, periods.v)
    }
    if (periods.u === null && (u < u0 - 1e-9 || u > u1 + 1e-9)) return
    if (periods.v === null && (v < v0 - 1e-9 || v > v1 + 1e-9)) return
    const p = patch.frame(u, v).p
    if (length3(sub3(p, add3(o, scale3(w, t)))) > tolerance) return
    if (t < from - tolerance || t > to + tolerance) return
    if (!out.some((x) => Math.abs(x - t) * Math.sqrt(ww) <= tolerance)) {
      out.push(t)
      at.push({ u, v })
    }
  }
  // WHY by components: Hidden's rays try a block's every triangle, and the
  // vectors made for each were most of its time; the same sums in the same
  // order as `sub3`, `cross3` and `dot3`, to the bit.
  const triangle = (a: number, b: number, c: number) => {
    const pa = points[a]
    const pb = points[b]
    const pc = points[c]
    const e1x = pb.x - pa.x
    const e1y = pb.y - pa.y
    const e1z = pb.z - pa.z
    const e2x = pc.x - pa.x
    const e2y = pc.y - pa.y
    const e2z = pc.z - pa.z
    const hx = w.y * e2z - w.z * e2y
    const hy = w.z * e2x - w.x * e2z
    const hz = w.x * e2y - w.y * e2x
    const det = e1x * hx + e1y * hy + e1z * hz
    if (!(Math.abs(det) > 1e-300)) return
    const sx = o.x - pa.x
    const sy = o.y - pa.y
    const sz = o.z - pa.z
    const bu = (sx * hx + sy * hy + sz * hz) / det
    const qx = sy * e1z - sz * e1y
    const qy = sz * e1x - sx * e1z
    const qz = sx * e1y - sy * e1x
    const bv = (w.x * qx + w.y * qy + w.z * qz) / det
    const lo = -CELL_SLACK
    const hi = 1 + CELL_SLACK
    if (bu < lo || bv < lo || bu + bv > hi) return
    const t = (e2x * qx + e2y * qy + e2z * qz) / det
    // A start closes in within its cell: one past the stretch asked would
    // end where it is refused.
    const reach = Math.hypot(e1x, e1y, e1z) + Math.hypot(e2x, e2y, e2z)
    const slack = (reach + tolerance) / speed
    if (t < from - slack || t > to + slack) return
    const lerp = (i: 0 | 1) =>
      uv[a][i] + (uv[b][i] - uv[a][i]) * bu + (uv[c][i] - uv[a][i]) * bv
    tryFrom(lerp(0), lerp(1), t)
  }
  for (const block of gridBlocks(grid)) {
    // A start in a block's box closes in within a cell of it: so the block
    // is passed when the line is in its box nowhere near `[from, to]`.
    const slack = (block.pad + tolerance) / speed
    if (!lineMeetsBox(o, w, block.min, block.max, from - slack, to + slack)) {
      continue
    }
    for (let i = block.i0; i < block.i1; i++) {
      for (let j = block.j0; j < block.j1; j++) {
        const a = i * columns + j
        const b = a + 1
        const c = a + columns
        const d = c + 1
        triangle(a, b, d)
        triangle(a, d, c)
      }
    }
  }
  const order = out.map((_, i) => i).sort((i, j) => out[i] - out[j])
  params?.push(...order.map((i) => at[i]))
  return order.map((i) => out[i])
}

/** Cells each way a block of the seed grid holds. */
const BLOCK_CELLS = 4

interface GridBlock {
  readonly i0: number
  readonly i1: number
  readonly j0: number
  readonly j1: number
  readonly min: Vec3
  readonly max: Vec3
  /** How far its box is widened past its points. */
  readonly pad: number
}

const blocks = new WeakMap<object, readonly GridBlock[]>()

/**
 * The seed grid's cells in blocks of {@link BLOCK_CELLS} each way, each with
 * the box of its points widened by {@link CELL_SLACK} of its longest cell
 * side: what a line misses, none of its triangles meets. WHY: Hidden's rays
 * tried every triangle of a sweep's grid, a second a view (s05's tube united
 * with a box).
 */
function gridBlocks(grid: {
  points: readonly Vec3[]
  columns: number
}): readonly GridBlock[] {
  const found = blocks.get(grid)
  if (found) return found
  const { points, columns } = grid
  const rows = points.length / columns
  const out: GridBlock[] = []
  for (let i0 = 0; i0 + 1 < rows; i0 += BLOCK_CELLS) {
    const i1 = Math.min(rows - 1, i0 + BLOCK_CELLS)
    for (let j0 = 0; j0 + 1 < columns; j0 += BLOCK_CELLS) {
      const j1 = Math.min(columns - 1, j0 + BLOCK_CELLS)
      const min = { x: Infinity, y: Infinity, z: Infinity }
      const max = { x: -Infinity, y: -Infinity, z: -Infinity }
      let side = 0
      for (let i = i0; i <= i1; i++) {
        for (let j = j0; j <= j1; j++) {
          const p = points[i * columns + j]
          min.x = Math.min(min.x, p.x)
          min.y = Math.min(min.y, p.y)
          min.z = Math.min(min.z, p.z)
          max.x = Math.max(max.x, p.x)
          max.y = Math.max(max.y, p.y)
          max.z = Math.max(max.z, p.z)
          if (i < i1) {
            side = Math.max(
              side,
              length3(sub3(points[(i + 1) * columns + j], p))
            )
          }
          if (j < j1)
            side = Math.max(side, length3(sub3(points[i * columns + j + 1], p)))
        }
      }
      // A triangle widened by the slack (barycentrics from −¼ to 1½) reaches
      // past a corner by ½ of one side and ¼ of the other, a diagonal no
      // longer than two sides: within 1½ of the longest side, padded to 2.
      const pad = 2 * side + 1e-12
      out.push({
        i0,
        i1,
        j0,
        j1,
        min: { x: min.x - pad, y: min.y - pad, z: min.z - pad },
        max: { x: max.x + pad, y: max.y + pad, z: max.z + pad },
        pad,
      })
    }
  }
  blocks.set(grid, out)
  return out
}

/** The square of how far `q` lies from the box, nought inside it. */
function boxGap(q: Vec3, min: Vec3, max: Vec3): number {
  const x = q.x < min.x ? min.x - q.x : q.x > max.x ? q.x - max.x : 0
  const y = q.y < min.y ? min.y - q.y : q.y > max.y ? q.y - max.y : 0
  const z = q.z < min.z ? min.z - q.z : q.z > max.z ? q.z - max.z : 0
  return x * x + y * y + z * z
}

/** Whether the line `o + t w`, `t` from `from` to `to`, passes through the box (slabs). */
function lineMeetsBox(
  o: Vec3,
  w: Vec3,
  min: Vec3,
  max: Vec3,
  from: number,
  to: number
): boolean {
  let lo = from
  let hi = to
  for (const k of ["x", "y", "z"] as const) {
    if (w[k] === 0) {
      if (o[k] < min[k] || o[k] > max[k]) return false
      continue
    }
    const a = (min[k] - o[k]) / w[k]
    const b = (max[k] - o[k]) / w[k]
    lo = Math.max(lo, Math.min(a, b))
    hi = Math.min(hi, Math.max(a, b))
    if (lo > hi) return false
  }
  return true
}
