import { pathLoftBreaks } from "./pathLoftSurfaces"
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
import { BSplineCurve, bsplineBreakpoints } from "./nurbs"
import { Curved, surfaceFrame } from "./faceDomains"
import { nurbsSurfaceBreaks } from "./nurbsSurfaces"
import { railBreaks, sweptDomain } from "./railSweeps"
import { surfaceLevel } from "./surfaces"
import type { UV } from "./faceRegions"
import type { Box3, BrepSurface } from "./solids"

/**
 * Where two surfaces meet when no closed form says (the brief's phase 7d):
 * a general sweep or a NURBS with anything, two cylinders whose axes miss,
 * a cone, a torus or a revolution off another's axis. Each surface is read
 * as its level (`surfaceLevel`, a signed distance or near it), so one
 * method serves every pair:
 *
 * - **Seeds**: the box is cut in halves while a cell may still hold a point
 *   of both surfaces — each level at its centre within its reach, the level
 *   changing no faster than the distance — and from the centre of each cell
 *   left at the finest size Newton finds a point of both.
 * - **Marching**: from a seed, each way along `∇a × ∇b`, a step predicted
 *   along the tangent and corrected onto both surfaces in the plane square to
 *   it (`relaxedOnBoth`), halved where the curve turns too fast or the
 *   corrector strays, lengthened where it runs straight; until the curve
 *   leaves the box, leaves a bounded surface (a sweep's or a NURBS's level
 *   is no longer zero past its patch) or comes back to its start, a loop.
 * - **The curve**: as ACIS keeps it (ssi/i01–i28 in MPDUMP: a non-rational
 *   cubic of double knots, C1, through points of the meeting with its
 *   tangent there, parameter by the chords), each span checked at its middle
 *   against the meeting and split until it lies within a hundredth of the
 *   tolerance. ACIS's own lies 1e-4 off (i01, i03, i07); the volumes are its
 *   B-rep's, the exact ones, which `faceSamples` reads off the meeting
 *   itself, not the spline.
 *
 * Seeds where the surfaces only touch (normals along each other) mark a point
 * of contact, which is no curve; touching over more than a point (surfaces
 * tangent along a curve, or lying on each other) is `"unsupported"`, but
 * where `apart` says the faces asked about do not both reach the touch.
 */

/** Cells across the box's largest side at the finest seeding level: a loop smaller than one may be missed. */
const SEED_CELLS = 96

/** Cells kept at the finest level past which the surfaces are taken to lie on each other. */
const MAX_SEED_CELLS = 40000

/** Newton steps onto both surfaces from a cell's centre. */
const SEED_STEPS = 40

/** The largest turn of the tangent over one step, in radians. */
const MAX_TURN = 0.12

/**
 * The largest turn over the shortest step, where the curve bends tighter
 * than the tolerance. WHY: a bar whose side passes 3.3e-6 beside a cone's
 * apex meets it in a loop whose tip there bends with a radius of 9.5e-7
 * (the cone's slope squared times the tip's depth); a quarter of the
 * tolerance turns 0.26 there, and the march was lost both ways.
 */
const MAX_TIGHT_TURN = 0.6

/** Points one curve may take before the march is given up. */
const MAX_MARCH_POINTS = 20000

/** Spans a curve may be split into while it is checked against the meeting. */
const MAX_FIT_POINTS = 40000

/** How far the curve may lie off the meeting, as a share of the tolerance. */
export const FIT = 0.25

/** The same where one surface is a plane: a region SECTION leaves is measured along the spline. */
const FIT_PLANE = 0.01

/** How near to parallel, as the sine of their angle, the normals are where the surfaces touch. */
const TOUCH = 1e-6

export type MarchedMeeting =
  | readonly { readonly curve: BSplineCurve; readonly closed: boolean }[]
  | "unsupported"
  | "unresolved"

interface Gauge {
  readonly value: number
  readonly gradient: Vec3
}

function level(s: BrepSurface, p: Vec3): Gauge {
  return surfaceLevel(s, p)
}

/** A surface's level found afresh at every point. */
function cold(s: BrepSurface): Level {
  return (p) => level(s, p)
}

/** A surface's level at a point. */
type Level = (p: Vec3) => Gauge

/**
 * A surface's level, a general sweep's or a NURBS's found from the
 * parameters of the last point asked when it lies within `reach`: walking
 * the curve or a grid's row each point is near the last, and the search
 * from the seed grid (`patchParams`) is what costs. Never for the cells'
 * culling, where a nearest point sought from afar may be a farther one.
 */
function warmLevel(s: BrepSurface, reach: number): Level {
  if (s.kind !== "sweep" && s.kind !== "nurbs" && s.kind !== "pathLoft") {
    return (p) => level(s, p)
  }
  let last: { p: Vec3; uv: UV } | null = null
  return (p) => {
    const near = last && length3(sub3(p, last.p)) <= reach ? last.uv : undefined
    const found = surfaceLevel(s, p, near)
    if (found.uv) last = { p, uv: found.uv }
    return found
  }
}

/** Newton steps onto both surfaces in a plane: quadratic from a point near the curve. */
const RELAX_STEPS = 16

/**
 * The point on both surfaces where `along · p = sigma` holds too, from
 * `seed` (`relaxedOnBoth`'s, on levels found from the last point), with each
 * level there; null where the surfaces meet too nearly tangent.
 */
function relaxed(
  la: Level,
  lb: Level,
  seed: Vec3,
  along: Vec3,
  sigma: number
): { point: Vec3; a: Gauge; b: Gauge } | null {
  let p = seed
  for (let step = 0; step < RELAX_STEPS; step++) {
    const ga = la(p)
    const gb = lb(p)
    const c0 = cross3(gb.gradient, along)
    const c1 = cross3(along, ga.gradient)
    const c2 = cross3(ga.gradient, gb.gradient)
    const det = dot3(ga.gradient, c0)
    if (!(Math.abs(det) > 1e-12)) return null
    // Cramer's rule on the rows ∇a, ∇b, along: J δ = r.
    const delta = scale3(
      add3(
        add3(scale3(c0, ga.value), scale3(c1, gb.value)),
        scale3(c2, dot3(along, p) - sigma)
      ),
      1 / det
    )
    p = sub3(p, delta)
    if (!Number.isFinite(p.x + p.y + p.z)) return null
    if (length3(delta) <= 1e-15 * Math.max(1, length3(p))) break
  }
  return { point: p, a: la(p), b: lb(p) }
}

/** The meeting's unit tangent from both levels at a point of it, null where the normals run along each other. */
function tangentOf(a: Gauge, b: Gauge): Vec3 | null {
  const ga = normalize3(a.gradient)
  const gb = normalize3(b.gradient)
  if (!ga || !gb) return null
  const t = cross3(ga, gb)
  if (length3(t) <= TOUCH) return null
  return normalize3(t)
}

/** How much faster than the distance a surface's level may change: an elliptical one's by its ratio. */
function lipschitz(s: BrepSurface): number {
  if ((s.kind === "cylinder" || s.kind === "cone") && s.ratio < 1) {
    return 1 / s.ratio
  }
  return 1
}

/**
 * The point of both surfaces near `start`, by Gauss–Newton's least step;
 * where the normals run along each other (a node), onto each in turn. Null
 * where it does not converge.
 */
function ontoBothWith(
  la: Level,
  lb: Level,
  start: Vec3,
  tolerance: number
): Vec3 | null {
  let p = start
  for (let step = 0; step < SEED_STEPS; step++) {
    const fa = la(p)
    const fb = lb(p)
    if (
      Math.abs(fa.value) <= tolerance * 1e-3 &&
      Math.abs(fb.value) <= tolerance * 1e-3
    ) {
      return p
    }
    const ga = fa.gradient
    const gb = fb.gradient
    const aa = dot3(ga, ga)
    const ab = dot3(ga, gb)
    const bb = dot3(gb, gb)
    const det = aa * bb - ab * ab
    if (det > 1e-12 * aa * bb) {
      // J⁺F = Jᵀ (J Jᵀ)⁻¹ F, J's rows the gradients.
      const x = (bb * fa.value - ab * fb.value) / det
      const y = (aa * fb.value - ab * fa.value) / det
      p = sub3(p, add3(scale3(ga, x), scale3(gb, y)))
    } else {
      p = sub3(p, scale3(ga, fa.value / Math.max(aa, 1e-300)))
      const again = lb(p)
      p = sub3(
        p,
        scale3(
          again.gradient,
          again.value / Math.max(dot3(again.gradient, again.gradient), 1e-300)
        )
      )
    }
    if (!Number.isFinite(p.x + p.y + p.z)) return null
  }
  return Math.abs(la(p).value) <= tolerance &&
    Math.abs(lb(p).value) <= tolerance
    ? p
    : null
}

/** `p` moved into the box along each axis it lies outside it on; `p` itself when inside. */
function clamped(p: Vec3, box: Box3): Vec3 {
  const x = Math.min(box.max.x, Math.max(box.min.x, p.x))
  const y = Math.min(box.max.y, Math.max(box.min.y, p.y))
  const z = Math.min(box.max.z, Math.max(box.min.z, p.z))
  return x === p.x && y === p.y && z === p.z ? p : { x, y, z }
}

function inside(p: Vec3, box: Box3, pad: number): boolean {
  return (
    p.x >= box.min.x - pad &&
    p.x <= box.max.x + pad &&
    p.y >= box.min.y - pad &&
    p.y <= box.max.y + pad &&
    p.z >= box.min.z - pad &&
    p.z <= box.max.z + pad
  )
}

/** Points of both surfaces near the box, one per cell of the finest level a point of both may lie in. */
function seeds(
  a: BrepSurface,
  b: BrepSurface,
  box: Box3,
  tolerance: number
): { points: Vec3[]; leaf: number } | "unsupported" {
  const span = sub3(box.max, box.min)
  const side = Math.max(span.x, span.y, span.z)
  const leaf = side / SEED_CELLS
  const ka = lipschitz(a)
  const kb = lipschitz(b)
  const out: Vec3[] = []
  let cells = 0
  const visit = (min: Vec3, max: Vec3): boolean => {
    const c = scale3(add3(min, max), 0.5)
    const half = scale3(sub3(max, min), 0.5)
    const reach = length3(half)
    if (Math.abs(level(a, c).value) > ka * reach + tolerance) return true
    if (Math.abs(level(b, c).value) > kb * reach + tolerance) return true
    const big = Math.max(half.x, half.y, half.z) * 2
    if (big <= leaf) {
      if (++cells > MAX_SEED_CELLS) return false
      const p = ontoBothWith(cold(a), cold(b), c, tolerance)
      if (p && length3(sub3(p, c)) <= 2 * reach) out.push(p)
      return true
    }
    // Halved along each side still longer than a leaf.
    const cut = (k: "x" | "y" | "z") => max[k] - min[k] > leaf
    const xs = cut("x") ? [min.x, c.x, max.x] : [min.x, max.x]
    const ys = cut("y") ? [min.y, c.y, max.y] : [min.y, max.y]
    const zs = cut("z") ? [min.z, c.z, max.z] : [min.z, max.z]
    for (let i = 0; i + 1 < xs.length; i++) {
      for (let j = 0; j + 1 < ys.length; j++) {
        for (let k = 0; k + 1 < zs.length; k++) {
          if (
            !visit(
              { x: xs[i], y: ys[j], z: zs[k] },
              { x: xs[i + 1], y: ys[j + 1], z: zs[k + 1] }
            )
          ) {
            return false
          }
        }
      }
    }
    return true
  }
  if (!(side > 0)) return { points: [], leaf }
  if (!visit(box.min, box.max)) return "unsupported"
  return { points: out, leaf }
}

type Patch = Extract<BrepSurface, { kind: "sweep" | "nurbs" | "pathLoft" }>

function isPatch(s: BrepSurface): s is Patch {
  return s.kind === "sweep" || s.kind === "nurbs" || s.kind === "pathLoft"
}

/** Steps along each smooth piece of a patch's parameter that seeds are sought on. */
const GRID_STEPS = 12

/** The most grid steps along one parameter. */
const MAX_GRID = 240

const grids = new WeakMap<object, { points: Vec3[][]; uv: UV[][] }>()

/** `breaks` cut into `steps` each, at most {@link MAX_GRID} in all. */
function gridAlong(breaks: readonly number[], steps: number): number[] {
  const per = Math.max(
    1,
    Math.min(steps, Math.floor(MAX_GRID / Math.max(1, breaks.length - 1)))
  )
  const out: number[] = [breaks[0]]
  for (let k = 1; k < breaks.length; k++) {
    for (let i = 1; i <= per; i++) {
      out.push(breaks[k - 1] + ((breaks[k] - breaks[k - 1]) * i) / per)
    }
  }
  return out
}

/** A patch's points on a grid of its parameters, made once per surface. */
function patchGrid(s: Patch): { points: Vec3[][]; uv: UV[][] } {
  const found = grids.get(s)
  if (found) return found
  let us: number[]
  let vs: number[]
  if (s.kind === "nurbs" || s.kind === "pathLoft") {
    const breaks =
      s.kind === "nurbs"
        ? nurbsSurfaceBreaks(s.surface)
        : pathLoftBreaks(s.net, s.motion)
    us = gridAlong(breaks.u, GRID_STEPS)
    vs = gridAlong(breaks.v, GRID_STEPS)
  } else {
    const [u0, u1] = sweptDomain(s.profile)
    const profileBreaks =
      s.profile.kind === "spline"
        ? [
            u0,
            ...bsplineBreakpoints(s.profile.curve).filter(
              (k) => k > u0 && k < u1
            ),
            u1,
          ]
        : [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2, 2 * Math.PI]
    us = gridAlong(profileBreaks, GRID_STEPS)
    const [v0, v1] = s.motion.range
    vs = gridAlong(railBreaks(s.motion.rail, v0, v1), GRID_STEPS)
  }
  const points = us.map((u) => vs.map((v) => surfaceFrame(s, u, v).p))
  const uv = us.map((u) => vs.map((v) => ({ u, v })))
  const grid = { points, uv }
  grids.set(s, grid)
  return grid
}

/**
 * Seeds on a surface's own grid of parameters (the brief's "semillas por
 * subdivisión de los dominios"): the other surface's level at each point of
 * it near the box, and a point of both sought from where it
 * changes sign between two neighbours or nearly vanishes. Two surfaces that
 * run along each other (ssi/i30, two tubes half a unit apart) meet nowhere
 * a cell of space could rule out, which cut the box to its finest level
 * everywhere. A loop between grid lines is missed, so both surfaces' grids
 * are read: a thin rod's meeting with a loft is a small loop on the loft's
 * grid but goes round the rod's (a second reading's finding: missed, the
 * union came out as if the solids did not touch). Points within a step of
 * the grid of the box are read: a sign changing between two points either
 * side of a thin box is a crossing inside it (a plane square to a sweep's
 * rail, its box thinner than a cell: refused, the 7d-2). And where the
 * point of both found from there lies outside the box, it is sought again
 * from its start moved into the box: a face along the rail, its box half a
 * unit thick between rows 2.5 apart, landed beside it (a twisted sweep cut
 * by a box at its rail, refused, the 7d-2).
 */
function gridSeeds(
  points: readonly (readonly Vec3[])[],
  other: BrepSurface,
  la: Level,
  lb: Level,
  box: Box3,
  size: number,
  tolerance: number
): { points: Vec3[]; leaf: number; gauges: (Gauge | null)[][] } {
  const pad = 0.02 * size + 10 * tolerance
  const rows = points.length
  const columns = points[0]?.length ?? 0
  let step = 0
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < columns; j++) {
      for (const [di, dj] of [
        [1, 0],
        [0, 1],
      ]) {
        const q = points[i + di]?.[j + dj]
        if (q) step = Math.max(step, length3(sub3(q, points[i][j])))
      }
    }
  }
  // Along a row each point is near the last: a sweep's or a NURBS's level is
  // found from the last one's parameters, row by row (afresh in thousands of
  // points it took seconds a face).
  const gauges: (Gauge | null)[][] = points.map((row) => {
    const near = warmLevel(other, size / 8)
    return row.map((p) => (inside(p, box, pad + step) ? near(p) : null))
  })
  const values = gauges.map((row) => row.map((g) => g?.value ?? null))
  let leaf = 0
  const out: Vec3[] = []
  const tryFrom = (p: Vec3) => {
    const q = ontoBothWith(la, lb, p, tolerance)
    if (q && inside(q, box, pad)) {
      out.push(q)
      return
    }
    const held = clamped(p, box)
    if (held === p) return
    const r = ontoBothWith(la, lb, held, tolerance)
    if (r && inside(r, box, pad)) out.push(r)
  }
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < columns; j++) {
      const f = values[i][j]
      if (f === null) continue
      if (Math.abs(f) <= tolerance) tryFrom(points[i][j])
      for (const [di, dj] of [
        [1, 0],
        [0, 1],
      ]) {
        const g = values[i + di]?.[j + dj]
        if (g === null || g === undefined) continue
        const p = points[i][j]
        const q = points[i + di][j + dj]
        leaf = Math.max(leaf, length3(sub3(q, p)))
        if (f * g < 0) tryFrom(add3(p, scale3(sub3(q, p), f / (f - g))))
      }
    }
  }
  return { points: out, leaf, gauges }
}

/** Steps along each parameter of an analytic surface's grid over the box. */
const ANALYTIC_GRID = 48

/**
 * A curved analytic surface's points on a grid of its parameters over the
 * part of it the box can hold: a turn round its axis by the box's reach
 * along it. Null for a plane: its grid under a box's face, against a sweep
 * far from most of it, cost seconds a pair for loops the patch's own grid
 * finds but where the plane barely grazes it.
 */
function analyticGrid(
  s: BrepSurface,
  box: Box3
): { points: Vec3[][]; uv: UV[][] } | null {
  const corners: Vec3[] = []
  for (const x of [box.min.x, box.max.x]) {
    for (const y of [box.min.y, box.max.y]) {
      for (const z of [box.min.z, box.max.z]) corners.push({ x, y, z })
    }
  }
  const span = (o: Vec3, d: Vec3): [number, number] => {
    const ts = corners.map((c) => dot3(sub3(c, o), d))
    return [Math.min(...ts), Math.max(...ts)]
  }
  const steps = (lo: number, hi: number) =>
    Array.from(
      { length: ANALYTIC_GRID + 1 },
      (_, i) => lo + ((hi - lo) * i) / ANALYTIC_GRID
    )
  const turn = steps(0, 2 * Math.PI)
  let vs: number[]
  switch (s.kind) {
    case "cylinder":
    case "cone":
      vs = steps(...span(s.kind === "cylinder" ? s.origin : s.apex, s.axis))
      break
    case "sphere":
    case "torus":
      vs = steps(-Math.PI, Math.PI)
      break
    default:
      return null
  }
  return {
    points: turn.map((u) => vs.map((v) => surfaceFrame(s, u, v).p)),
    uv: turn.map((u) => vs.map((v) => ({ u, v }))),
  }
}

/** How many times a grid's cell is halved, at most, while it may hold a loop of the meeting. */
const LOOP_DEPTH = 9

/** Cells looked into for loops past which the pair is refused: surfaces running near each other along a stretch. */
const MAX_LOOP_CELLS = 20000

/** The least cosine between a cell's gradients of the other surface's level along this one that leaves no point inside where it vanishes. */
const LOOP_ALIGNED = 0.5

/** How many times a cell is halved before its samples' spread may clear it. */
const SPREAD_DEPTH = 2

/** How many times the samples' spread a cell's least level must be for that. */
const SPREAD_MARGIN = 4

/** How many times a cell is halved before the faces' `apart` is asked of its points. */
const APART_DEPTH = 1

/** Newton steps towards a point where the normals are parallel. */
const CRITICAL_STEPS = 30

interface LoopSample {
  readonly u: number
  readonly v: number
  readonly p: Vec3
  readonly value: number
  /** The other surface's level's gradient along this one. */
  readonly along: Vec3
}

/**
 * Seeds on the loops of the meeting that lie between a grid's lines, where
 * no sign changes from one point of the grid to the next ({@link
 * gridSeeds}): a thin rod grazing a loft off its grid lines leaves a loop a
 * fifth of a unit long between rows 1.7 apart, and the union came out as if
 * they did not touch. A loop of the meeting small on `s` encloses a point of
 * `s` where the other's level is extreme, its gradient along `s` nil, the
 * normals parallel there. So each cell where the other surface comes within
 * the cell's reach, and whose gradients along `s` do not all run one way
 * (which would leave no such point), is halved, its sign changes seeded,
 * until at the deepest a point of parallel normals is sought by Newton: on
 * the other side of the level from the cell, a loop, seeded where the level
 * vanishes between them; on the other surface, a touch. `"unsupported"`
 * where Newton does not settle, or past {@link MAX_LOOP_CELLS}: a documented
 * cap, never a loop lost unsaid.
 */
function loopSeeds(
  s: Curved,
  other: BrepSurface,
  lipschitzOfOther: number,
  grid: { points: Vec3[][]; uv: UV[][]; gauges: (Gauge | null)[][] },
  poles: readonly Vec3[],
  apart: ((p: Vec3) => boolean) | undefined,
  la: Level,
  lb: Level,
  box: Box3,
  size: number,
  tolerance: number
): Vec3[] | "unresolved" {
  // A level found afresh in each cell of the grid, then from the last point
  // within it: one carried across the grid may settle on a farther foot and
  // clear a cell that holds a loop (a second reading's finding).
  let lo = warmLevel(other, size / 8)
  const sample = (u: number, v: number): LoopSample => {
    const f = surfaceFrame(s, u, v)
    const g = lo(f.p)
    const n = normalize3(cross3(f.du, f.dv))
    const along = n
      ? sub3(g.gradient, scale3(n, dot3(g.gradient, n)))
      : g.gradient
    return { u, v, p: f.p, value: g.value, along }
  }
  const out: Vec3[] = []
  const pad = 0.02 * size + 10 * tolerance
  const seedBetween = (p: LoopSample, q: LoopSample) => {
    // Where the level vanishes between them, halving along the parameters.
    let a = p
    let b = q
    for (let k = 0; k < 40 && Math.abs(a.value) > tolerance; k++) {
      const m = sample((a.u + b.u) / 2, (a.v + b.v) / 2)
      if (Math.sign(m.value) === Math.sign(a.value)) a = m
      else b = m
    }
    const r = ontoBothWith(la, lb, a.p, tolerance)
    if (r && inside(r, box, pad)) out.push(r)
  }
  let cells = 0
  // At the deepest, the point near the cell where the gradient along `s` vanishes.
  const critical = (
    from: LoopSample,
    du: number,
    dv: number,
    reach: number
  ): boolean => {
    // Where the faces asked about do not both reach, no loop of theirs:
    // along a curve where their surfaces touch, an edge of both (s64), a
    // line of such points on which Newton has nothing to settle.
    if (apart?.(from.p)) return true
    // Beside a pole or an apex the levels fold and Newton has nothing to
    // settle on; the march cuts the curve there (`atPoles`).
    const singular = poles.some(
      (pole) => length3(sub3(pole, from.p)) <= 4 * reach + tolerance
    )
    const grad = (x: LoopSample): [number, number] => {
      const f = surfaceFrame(s, x.u, x.v)
      return [dot3(x.along, f.du), dot3(x.along, f.dv)]
    }
    let c = from
    const eu = du * 1e-3
    const ev = dv * 1e-3
    for (let step = 0; ; step++) {
      if (step === CRITICAL_STEPS) return singular
      const g = grad(c)
      const gu = grad(sample(c.u + eu, c.v))
      const gv = grad(sample(c.u, c.v + ev))
      const j00 = (gu[0] - g[0]) / eu
      const j10 = (gu[1] - g[1]) / eu
      const j01 = (gv[0] - g[0]) / ev
      const j11 = (gv[1] - g[1]) / ev
      const det = j00 * j11 - j01 * j10
      if (!(Math.abs(det) > 0)) return singular
      const su = (g[0] * j11 - g[1] * j01) / det
      const sv = (g[1] * j00 - g[0] * j10) / det
      const u = c.u - su
      const v = c.v - sv
      // Gone past the cell's neighbours: the point it heads for lies
      // elsewhere, none near here (along a rod's line on a loft the gradient
      // flips across it, and the cells under it reach the deepest, while
      // its one point of parallel normals lies where the rod grazes).
      if (Math.abs(u - from.u) > 4 * du || Math.abs(v - from.v) > 4 * dv) {
        return true
      }
      c = sample(u, v)
      if (Math.abs(su) <= 1e-9 * du && Math.abs(sv) <= 1e-9 * dv) break
    }
    if (Math.abs(c.value) <= tolerance) out.push(c.p)
    else if (Math.sign(c.value) !== Math.sign(from.value)) seedBetween(from, c)
    return true
  }
  const visit = (
    c00: LoopSample,
    c10: LoopSample,
    c01: LoopSample,
    c11: LoopSample,
    depth: number
  ): boolean => {
    if (++cells > MAX_LOOP_CELLS) return false
    const mid = sample((c00.u + c11.u) / 2, (c00.v + c11.v) / 2)
    const corners = [c00, c10, c01, c11]
    let reach = 0
    for (const c of corners) reach = Math.max(reach, length3(sub3(c.p, mid.p)))
    // Room for the cell bulging between its points.
    reach *= 1.5
    if (!inside(mid.p, box, pad + reach)) return true
    const all = [...corners, mid]
    const far = lipschitzOfOther * reach + tolerance
    if (all.every((x) => Math.abs(x.value) > far)) return true
    if (depth > 0) {
      for (const c of corners) {
        if (c.value * mid.value < 0) seedBetween(mid, c)
      }
    }
    // The level hardly changing over a cell, and well clear of zero there:
    // surfaces running near each other without meeting, the gradient along
    // `s` nil all over, which the Lipschitz bound clears only once a cell is
    // smaller than their gap (two coaxial lofts 0.01 apart ran past the cap;
    // a second reading's finding). A loop needs a dip deeper than the
    // samples' spread, which cells this small cannot hide.
    if (depth >= SPREAD_DEPTH) {
      let spread = 0
      for (const c of corners) {
        spread = Math.max(spread, Math.abs(c.value - mid.value))
      }
      const least = Math.min(...all.map((x) => Math.abs(x.value)))
      const one = all.every((x) => Math.sign(x.value) === Math.sign(mid.value))
      if (one && least > SPREAD_MARGIN * spread + tolerance) return true
    }
    // Where the faces asked about do not both reach, no loop of theirs:
    // along an edge of both where their surfaces touch (s64), the other
    // surface lies within every cell's reach and the gradient runs no way.
    if (apart && depth >= APART_DEPTH && all.every((x) => apart(x.p))) {
      return true
    }
    const way = normalize3(mid.along)
    if (
      way &&
      all.every((x) => {
        const t = normalize3(x.along)
        return t !== null && dot3(t, way) > LOOP_ALIGNED
      })
    ) {
      return true
    }
    const du = (c11.u - c00.u) / 2
    const dv = (c11.v - c00.v) / 2
    if (depth >= LOOP_DEPTH) {
      // A curve crossing the cell, seeded already (one through a ball's
      // pole, where its parameters fold and Newton finds nothing to settle).
      if (all.some((x) => x.value * mid.value <= 0)) return true
      return critical(mid, Math.abs(du), Math.abs(dv), reach)
    }
    const at = (i: number, j: number) => sample(c00.u + i * du, c00.v + j * dv)
    const e10 = at(1, 0)
    const e01 = at(0, 1)
    const e21 = at(2, 1)
    const e12 = at(1, 2)
    return (
      visit(c00, e10, e01, mid, depth + 1) &&
      visit(e10, c10, mid, e21, depth + 1) &&
      visit(e01, mid, c01, e12, depth + 1) &&
      visit(mid, e21, e12, c11, depth + 1)
    )
  }
  const { points, uv, gauges } = grid
  const columns = points[0]?.length ?? 0
  const known = new Map<number, LoopSample>()
  const corner = (i: number, j: number) => {
    const key = i * columns + j
    let x = known.get(key)
    if (!x) {
      x = sample(uv[i][j].u, uv[i][j].v)
      known.set(key, x)
    }
    return x
  }
  for (let i = 0; i + 1 < points.length; i++) {
    for (let j = 0; j + 1 < columns; j++) {
      // Only cells near the box: a long patch's grid runs far from it.
      const ring = [
        points[i][j],
        points[i + 1][j],
        points[i][j + 1],
        points[i + 1][j + 1],
      ]
      let reach = 0
      for (const p of ring) {
        for (const q of ring) reach = Math.max(reach, length3(sub3(p, q)))
      }
      reach *= 1.5
      if (!ring.some((p) => inside(p, box, pad + reach))) continue
      // Every point of the cell lies within its reach of each corner: one
      // corner that far from the other surface clears it, from the levels
      // the grid's seeds read already.
      const far = lipschitzOfOther * reach + tolerance
      const clear = (
        [
          [i, j],
          [i + 1, j],
          [i, j + 1],
          [i + 1, j + 1],
        ] as const
      ).some(([a, b]) => {
        const g = gauges[a][b]
        if (g === null || !(Math.abs(g.value) > far)) return false
        // A level found from the last point may be a farther foot's: one
        // near enough to matter is found again afresh.
        return (
          Math.abs(g.value) > 8 * far ||
          Math.abs(level(other, points[a][b]).value) > far
        )
      })
      if (clear) continue
      lo = warmLevel(other, size / 8)
      known.clear()
      const ok = visit(
        corner(i, j),
        corner(i + 1, j),
        corner(i, j + 1),
        corner(i + 1, j + 1),
        0
      )
      if (!ok) return "unresolved"
    }
  }
  return out
}

interface Track {
  points: Vec3[]
  tangents: Vec3[]
  closed: boolean
  /** Its points spent before it closed or left: round a loop it never closed on. */
  spent?: boolean
}

/**
 * The meeting followed from `start` along `sign` × its tangent: each step
 * predicted along the tangent and corrected onto both surfaces in the plane
 * square to it, until it leaves the box, is lost (past a bounded surface's
 * patch, or where the surfaces touch), closes on `start` or has spent its
 * {@link MAX_MARCH_POINTS}.
 */
function march(
  la: Level,
  lb: Level,
  start: Vec3,
  sign: 1 | -1,
  box: Box3,
  size: number,
  tolerance: number
): Track | null {
  const t0 = tangentOf(la(start), lb(start))
  if (!t0) return null
  const first = scale3(t0, sign)
  const points = [start]
  const tangents = [first]
  const pad = 0.02 * size + 10 * tolerance
  const hMax = size / 24
  const hMin = tolerance / 4
  let h = size / 64
  let travelled = 0
  while (points.length < MAX_MARCH_POINTS) {
    const p = points[points.length - 1]
    const t = tangents[tangents.length - 1]
    // Back to the start: the loop closes there.
    if (points.length > 3 && travelled > 3 * h) {
      const back = sub3(start, p)
      const d = length3(back)
      if (d <= 1.25 * h && dot3(back, t) > 0 && dot3(first, t) > 0) {
        points.push(start)
        tangents.push(first)
        return { points, tangents, closed: true }
      }
    }
    let next: { q: Vec3; tq: Vec3 } | null = null
    while (h >= hMin) {
      const guess = add3(p, scale3(t, h))
      const found = relaxed(la, lb, guess, t, dot3(t, guess))
      if (found) {
        const q = found.point
        const tq0 = tangentOf(found.a, found.b)
        const chord = sub3(q, p)
        const step = length3(chord)
        if (
          Math.abs(found.a.value) <= tolerance * 1e-3 &&
          Math.abs(found.b.value) <= tolerance * 1e-3 &&
          tq0 &&
          step >= 0.5 * h &&
          step <= 1.5 * h &&
          dot3(chord, t) > 0
        ) {
          const tq = dot3(tq0, t) < 0 ? scale3(tq0, -1) : tq0
          const turn = Math.acos(Math.min(1, Math.max(-1, dot3(tq, t))))
          if (turn <= (h / 2 < hMin ? MAX_TIGHT_TURN : MAX_TURN)) {
            next = { q, tq }
            if (turn < MAX_TURN / 3) h = Math.min(hMax, h * 1.5)
            break
          }
        }
      }
      h /= 2
    }
    if (!next) return { points, tangents, closed: false }
    travelled += length3(sub3(next.q, p))
    points.push(next.q)
    tangents.push(next.tq)
    if (!inside(next.q, box, pad)) return { points, tangents, closed: false }
  }
  return { points, tangents, closed: false, spent: true }
}

/** The C1 cubic of double knots through the track's points with its tangents, the parameter by the chords. */
function hermite(
  points: readonly Vec3[],
  tangents: readonly Vec3[]
): BSplineCurve {
  const n = points.length - 1
  const knots = [0, 0, 0, 0]
  const controlPoints: Vec3[] = [points[0]]
  let s = 0
  for (let i = 0; i < n; i++) {
    const d = length3(sub3(points[i + 1], points[i]))
    controlPoints.push(
      add3(points[i], scale3(tangents[i], d / 3)),
      sub3(points[i + 1], scale3(tangents[i + 1], d / 3))
    )
    s += d
    if (i < n - 1) knots.push(s, s)
  }
  controlPoints.push(points[n])
  knots.push(s, s, s, s)
  return { degree: 3, knots, controlPoints }
}

/** The Hermite span's middle, from its ends and unit tangents. */
function spanMiddle(p: Vec3, tp: Vec3, q: Vec3, tq: Vec3): Vec3 {
  const d = length3(sub3(q, p))
  // B(½) = (P0 + 3P1 + 3P2 + P3) / 8.
  return scale3(
    add3(
      add3(p, q),
      scale3(add3(add3(p, scale3(tp, d / 3)), sub3(q, scale3(tq, d / 3))), 3)
    ),
    1 / 8
  )
}

/**
 * How far from a span's middle, as a share of its chord, the meeting's point
 * found under it lies where it is another branch of the meeting. One that
 * crosses the span's own at less than some 45° comes nearer: not told.
 */
const BRANCH_JUMP = 0.5

/**
 * The track's spans split at the meeting's point under each middle until the
 * spline lies within `fit` of the meeting there; null where Newton strays
 * off the surfaces, "unresolved" where a span from one of the `nodes` would
 * be split on another branch of it.
 */
function refined(
  la: Level,
  lb: Level,
  track: Track,
  fit: number,
  nodes?: ReadonlySet<Vec3>
): Track | "unresolved" | null {
  let points = track.points
  let tangents = track.tangents
  for (let round = 0; round < 12; round++) {
    const ps: Vec3[] = [points[0]]
    const ts: Vec3[] = [tangents[0]]
    let split = false
    for (let i = 1; i < points.length; i++) {
      const p = points[i - 1]
      const q = points[i]
      const m = spanMiddle(p, tangents[i - 1], q, tangents[i])
      const along = normalize3(sub3(q, p))
      if (along) {
        const found = relaxed(la, lb, m, along, dot3(along, m))
        // WHY: where Newton does not settle (beside a cone's apex, the
        // march's loop closed there by `atPoles`) its point lay 4.7e-5 off
        // the cone and the spline grew a span 0.12 off both surfaces, which
        // the boolean then left uncut: refused instead.
        if (
          found &&
          (Math.abs(found.a.value) > fit || Math.abs(found.b.value) > fit)
        ) {
          return null
        }
        // WHY: where the surfaces nearly touch, within the tolerance either
        // way, their meeting by the touch is no X but two branches with a
        // neck between (a bar 6e-10 past tangent under a torus: 1e-4 apart,
        // which the march crossed in one span of 0.07), and the node, put
        // where the normals are parallel, lies on neither. The middles of
        // the spans from it settled on one branch or the other, their halves
        // again for twelve rounds: the curve zigzagged across the neck (527
        // points where 210), crossed the other curve at five points beside
        // the node, and the faces came open by 1e-6 of their area: the union
        // 5.9e-8 off, open by 1.4e-9 of its volume, no more than a sound
        // result's (mirrored, 2e-11 short of tangent at its top: 1.08e-6
        // off). Kept unsplit there, the span gave faces where cases refused
        // before hid another fault (a ball turned, 57 off, closed); a span
        // from a node whose middle settles past half its chord, the normals
        // there within a node's sine of parallel, is refused instead.
        // "unresolved": thrown whatever the faces' samples say.
        if (
          nodes &&
          found &&
          (nodes.has(p) || nodes.has(q)) &&
          length3(sub3(found.point, m)) > BRANCH_JUMP * length3(sub3(q, p)) &&
          nearlyTouching(la, lb, m)
        ) {
          return "unresolved"
        }
        if (found && length3(sub3(found.point, m)) > fit) {
          const t0 = tangentOf(found.a, found.b)
          if (t0) {
            ps.push(found.point)
            ts.push(dot3(t0, along) < 0 ? scale3(t0, -1) : t0)
            split = true
          }
        }
      }
      ps.push(q)
      ts.push(tangents[i])
    }
    points = ps
    tangents = ts
    if (points.length > MAX_FIT_POINTS) return null
    if (!split) return { points, tangents, closed: track.closed }
  }
  return { points, tangents, closed: track.closed }
}

/** Whether the surfaces' normals at `p` lie within a node's sine of parallel ({@link NODE_TOUCH}). */
function nearlyTouching(la: Level, lb: Level, p: Vec3): boolean {
  const na = normalize3(la(p).gradient)
  const nb = normalize3(lb(p).gradient)
  return na !== null && nb !== null && length3(cross3(na, nb)) <= NODE_TOUCH
}

/** The widest a loop may be, as tolerances, and be a point of contact. */
const SPECK = 10

/** The largest distance from the first point to another. */
function spread(points: readonly Vec3[]): number {
  return Math.max(...points.map((p) => length3(sub3(p, points[0]))))
}

/** How far `p` lies from the track's polyline. */
function distanceTo(points: readonly Vec3[], p: Vec3): number {
  let best = Infinity
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1]
    const ab = sub3(points[i], a)
    const len = dot3(ab, ab)
    const k = len > 0 ? Math.min(1, Math.max(0, dot3(sub3(p, a), ab) / len)) : 0
    best = Math.min(best, length3(sub3(p, add3(a, scale3(ab, k)))))
  }
  if (points.length === 1) best = length3(sub3(p, points[0]))
  return best
}

/**
 * Whether a closed track came back by its start before it closed there: a
 * loop marched from its sharp tip (a thin rod grazing a ball, its lens's
 * end), where the two branches run closer than a step and the march, back
 * there, missed the start and went round again, two passes of one curve
 * that `withNodes` takes for many nodes.
 */
function passesStart(track: Track): boolean {
  const start = track.points[0]
  const far = Math.max(...track.points.map((p) => length3(sub3(p, start))))
  // Away, back by it, and away again.
  let phase = 0
  for (const p of track.points) {
    const d = length3(sub3(p, start))
    if (phase !== 1 && d > far / 2) {
      if (phase === 2) return true
      phase = 1
    } else if (phase === 1 && d < far / 20) phase = 2
  }
  return false
}

/** How much shorter than its longest a closed track's first step is when it set out from a sharp turn. */
const SHARP_START = 16

/**
 * Whether a closed track set out from a sharp turn, its first step far
 * shorter than its longest: the tip of a thin lens, where back at the start
 * the march, its branches closer than a step, went from one to the other
 * a hundred times before it closed (a rod of 0.02 grazing a ball by a
 * thousandth, at 0.05 above its equator), passes `withNodes` took for nodes.
 */
function sharpStart(track: Track): boolean {
  const { points } = track
  let longest = 0
  for (let i = 0; i + 1 < points.length; i++) {
    longest = Math.max(longest, length3(sub3(points[i + 1], points[i])))
  }
  return (
    points.length > 2 &&
    SHARP_START * length3(sub3(points[1], points[0])) < longest
  )
}

/** The track's point where it runs straightest, its longest step's start: a start the march closes on cleanly. */
function flattest(track: Track): Vec3 {
  let best = 0
  let most = -1
  for (let i = 0; i + 1 < track.points.length; i++) {
    const step = length3(sub3(track.points[i + 1], track.points[i]))
    if (step > most) [best, most] = [i, step]
  }
  return track.points[best]
}

/** The surfaces' meeting near `box`, by marching (above). */
export function marchedMeeting(
  a: BrepSurface,
  b: BrepSurface,
  box: Box3,
  tolerance: number,
  apart?: (p: Vec3) => boolean
): MarchedMeeting {
  const size = Math.max(length3(sub3(box.max, box.min)), tolerance)
  const la = warmLevel(a, size / 8)
  const lb = warmLevel(b, size / 8)
  const poles = [...polesOf(a), ...polesOf(b)]
  // Seeds on each surface's grid of parameters, and the loops between its lines.
  const onGrids = (
    analytic: boolean
  ): { points: Vec3[]; leaf: number } | "unresolved" => {
    const out = { points: [] as Vec3[], leaf: 0 }
    for (const [s, other] of [
      [a, b],
      [b, a],
    ] as const) {
      const grid = isPatch(s) ? patchGrid(s) : analyticGrid(s, box)
      if (!grid || s.kind === "plane") continue
      let gauges: (Gauge | null)[][]
      if (analytic) {
        // The octree's seeds stand for the grid's own.
        gauges = grid.points.map((row) => row.map((p) => level(other, p)))
      } else {
        const more = gridSeeds(grid.points, other, la, lb, box, size, tolerance)
        out.points.push(...more.points)
        out.leaf = Math.max(out.leaf, more.leaf)
        gauges = more.gauges
      }
      const loops = loopSeeds(
        s,
        other,
        lipschitz(other),
        { ...grid, gauges },
        poles,
        apart,
        la,
        lb,
        box,
        size,
        tolerance
      )
      if (loops === "unresolved") return loops
      out.points.push(...loops)
    }
    return out
  }
  let found: { points: Vec3[]; leaf: number } | "unsupported" | "unresolved"
  let fellBack = false
  if (isPatch(a) || isPatch(b)) found = onGrids(false)
  else {
    found = seeds(a, b, box, tolerance)
    if (found !== "unsupported") {
      // One seed per cell of the finest level: two loops in one are one.
      const loops = onGrids(true)
      if (loops === "unresolved") return loops
      found.points.push(...loops.points)
    } else if (apart) {
      // Surfaces tangent along a curve keep each other within every cell's
      // reach far round it (a thin circle swept by an arc with a corner: its
      // torus and the corner's cylinder, the cells past their cap): sought on
      // their grids instead, where the faces' `apart` may still clear them.
      found = onGrids(false)
      fellBack = true
    }
  }
  if (found === "unsupported" || found === "unresolved") return found
  const { points: starts, leaf } = found
  const tracks: Track[] = []
  const touches: Vec3[] = []
  // WHY: past the seeds the surfaces are known to cross; where the march,
  // a span's check or the nodes then fail on what was followed, and the
  // faces asked about both reach a point of it, "unresolved", thrown
  // whatever the faces' samples say. "unsupported" let the boolean ask
  // those samples, which miss a thin lens as the seeds' grid does: a bar
  // tangent outside a torus, 2.5e-9 inside it at y = 0, its lenses either
  // side 5.6e-5 deep, whose nodes failed, passed uncut, the six booleans
  // as if apart (4.5e-7 off), at the origin, 1e4 from it and at x1,000.
  const lost = (...followed: readonly Vec3[][]): MarchedMeeting =>
    apart &&
    [...tracks.map((t) => t.points), ...followed].some((points) =>
      points.some((p) => !apart(p))
    )
      ? "unresolved"
      : "unsupported"
  // A closed track that went round more than once, or set out from a sharp
  // turn, marched again from where it runs straightest; one from a sharp
  // turn kept where that march does not close (a lens deeper than its rod's
  // radius, its corners sharp, whose first march was sound).
  const roundOnce = (track: Track): Track | null => {
    const passes = !!track.spent || passesStart(track)
    if (!passes && !sharpStart(track)) return track
    const again = march(la, lb, flattest(track), 1, box, size, tolerance)
    if (again?.closed && !passesStart(again)) return again
    return passes ? null : track
  }
  // A seed on a curve already followed lies within its polyline's chords.
  const near = Math.max(size * 2e-3, 100 * tolerance)
  for (const start of starts) {
    if (tracks.some((t) => distanceTo(t.points, start) <= near)) continue
    if (touches.some((t) => length3(sub3(t, start)) <= near)) continue
    if (!tangentOf(la(start), lb(start))) {
      touches.push(start)
      continue
    }
    const ahead = march(la, lb, start, 1, box, size, tolerance)
    if (!ahead) return lost([start])
    // WHY spent too: from a lens's tip a ten-thousandth deep the march went
    // round it until its points ran out, missing the start every time.
    if (ahead.closed || ahead.spent) {
      const again = roundOnce(ahead)
      if (!again) return lost(ahead.points)
      tracks.push(again)
      continue
    }
    const behind = march(la, lb, start, -1, box, size, tolerance)
    if (!behind) return lost(ahead.points)
    // WHY: from a lens's sharp tip the march one way may be lost at once,
    // the surfaces nearly tangent there, and the other way go round the
    // loop, more than once, and close on it: a loop all the same (a rod of
    // 0.02 grazing a ball by a thousandth, 31 % of its lens missing before
    // its faces were measured from the loop's own height; then refused).
    if (behind.closed || behind.spent) {
      const again = roundOnce(behind)
      if (!again) return lost(behind.points)
      tracks.push(again)
      continue
    }
    const points = [...behind.points].reverse()
    const tangents = [...behind.tangents].reverse().map((t) => scale3(t, -1))
    points.pop()
    tangents.pop()
    tracks.push({
      points: [...points, ...ahead.points],
      tangents: [...tangents, ...ahead.tangents],
      closed: false,
    })
  }
  // A touch apart from every curve is a point of contact; several apart, or
  // spread along a curve, the surfaces lie along each other. Unless the
  // faces asked about do not both reach it: surfaces tangent along a curve
  // that is an edge of both faces, each on its own side of it, meet nowhere
  // else there (a sweep's torus and the cylinder filling its corner, along
  // the profile's circle where the arc starts: sweep/s64).
  const lone = touches.filter(
    (t) =>
      !tracks.some((track) => distanceTo(track.points, t) <= near) &&
      !apart?.(t)
  )
  if (lone.length > 0) {
    const spread = Math.max(...lone.map((t) => length3(sub3(t, lone[0]))))
    if (spread > 4 * leaf) return "unsupported"
  }
  // The octree ran out where the surfaces keep near each other: grids that
  // saw them touch nowhere may have run past their touching between lines,
  // which would go unasked of the faces (a second reading's finding).
  if (fellBack && touches.length === 0) return lost()
  const fine: Track[] = []
  for (const track of tracks) {
    if (track.points.length < 2) continue
    // A loop within a few tolerances all round is a point of contact, no
    // curve. WHY: once the march went round a bend tighter than the
    // tolerance, the loop round a cone's tip poking 2.5e-6 through a bar's
    // side closed, and its patches, no point of them clear of the other
    // solid's boundary, were refused; lost, it had left the tip whole, a
    // volume of 1e-17.
    if (track.closed && spread(track.points) <= SPECK * tolerance) continue
    // A region in a plane is measured on the spline itself (a solid's face
    // is not: `planeMeetingNodes`).
    const fit = a.kind === "plane" || b.kind === "plane" ? FIT_PLANE : FIT
    const done = refined(la, lb, track, fit * tolerance)
    if (!done || done === "unresolved") return lost(track.points)
    const poles = [...polesOf(a), ...polesOf(b)]
    const apexes = [a, b].flatMap((x) => (x.kind === "cone" ? [x.apex] : []))
    for (const piece of atPoles(la, lb, done, poles, apexes, size, tolerance)) {
      // A span put in to reach a pole is checked against the meeting too.
      const again =
        piece === done ? done : refined(la, lb, piece, fit * tolerance)
      if (!again || again === "unresolved") return lost(piece.points)
      fine.push(again)
    }
  }
  const nodes = new Set<Vec3>()
  const noded = withNodes(la, lb, fine, poles, size, tolerance, nodes)
  if (!noded) return lost()
  // WHY again: a node put on a span cuts it in two the march never checked
  // against the meeting. A rod 7e-12 past tangent inside a bar of 2.6 was
  // marched straight through the node in spans 0.126 long, and the node
  // 6.9e-5 from the touch left a span bowed 1e-2 off the meeting beside it:
  // measured on the spline by the node, the union came 4.5e-8 off.
  const fit = a.kind === "plane" || b.kind === "plane" ? FIT_PLANE : FIT
  const checked: Track[] = []
  for (const track of noded) {
    const again = refined(la, lb, track, fit * tolerance, nodes)
    if (again === "unresolved") return again
    if (!again) return lost(track.points)
    checked.push(again)
  }
  // WHY: where the surfaces run within the tolerance of each other across a
  // neck, the spans' checks settle their middles on either side of it, and
  // the curve may come to cross itself with no node: a bar tangent outside
  // a torus 1e-9 inside it at y = 0, its two lenses joined by a bridge 7e-5
  // wide, whose meeting zigzagged across the bridge. Its lobes then ran
  // opposite ways, each face took the outside of the loop, and the six
  // booleans came as if apart, 4.5e-7 off, closed. Not within reach of a
  // node, a pole or an apex (`withNodes`' reach): a loop leaving a cone's
  // apex along a ruling either way crosses itself 3.6e-5 from it, and a
  // long span from a neck's node may cross a short one beside it (1.2e-2
  // from it at x1,000, the result exact).
  const atNode = (p: Vec3) =>
    [...nodes, ...poles].some(
      (q) => length3(sub3(p, q)) <= Math.max(100 * tolerance, 1e-3 * size)
    )
  for (const track of checked) {
    if (crossesItself(la, track, atNode, tolerance)) return lost(track.points)
  }
  return checked.map((track) => {
    const settled = track.closed
      ? seamSettled(la, lb, track, nodes, poles, tolerance)
      : track
    return {
      curve: hermite(settled.points, settled.tangents),
      closed: settled.closed,
    }
  })
}

/**
 * How far, as tolerances, a curve must run from where it crosses itself,
 * either way round, for the crossing to be no fold of its noise.
 */
const LOOP_AWAY = 100

/** The nearest points of two segments, and the point halfway between them. */
function segmentsNearest(
  p0: Vec3,
  p1: Vec3,
  q0: Vec3,
  q1: Vec3
): { distance: number; point: Vec3 } {
  const d1 = sub3(p1, p0)
  const d2 = sub3(q1, q0)
  const r = sub3(p0, q0)
  const a = dot3(d1, d1)
  const e = dot3(d2, d2)
  const f = dot3(d2, r)
  const clamp = (x: number) => Math.min(1, Math.max(0, x))
  let s = 0
  let t = 0
  if (a <= 0 && e <= 0) {
    s = 0
    t = 0
  } else if (a <= 0) {
    t = clamp(f / e)
  } else {
    const c = dot3(d1, r)
    if (e <= 0) {
      s = clamp(-c / a)
    } else {
      const b = dot3(d1, d2)
      const den = a * e - b * b
      s = den > 0 ? clamp((b * f - c * e) / den) : 0
      t = (b * s + f) / e
      if (t < 0) {
        t = 0
        s = clamp(-c / a)
      } else if (t > 1) {
        t = 1
        s = clamp((b - c) / a)
      }
    }
  }
  const x = add3(p0, scale3(d1, s))
  const y = add3(q0, scale3(d2, t))
  return { distance: length3(sub3(x, y)), point: scale3(add3(x, y), 0.5) }
}

/** Pieces each span of a track is read in by {@link crossesItself}. */
const SELF_PIECES = 8

/**
 * Whether the track's curve, each span read in {@link SELF_PIECES} chords
 * of its own cubic, crosses itself in the plane of the first surface's
 * tangent, two chords within ten tolerances of each other and of spans
 * that share no point, neither span's ends within `at` (a node, a pole):
 * a meeting crosses itself only at a node. WHY its cubic, not the span's
 * chord: the cubic is the edge the solid keeps, and a long span's chord
 * sags off it. An edge crossing itself is refused even where the volume
 * came right: a span 64.5 long across a neck at x1,000 crossed the other
 * pass 3.6e-6 from it, the result exact by its measure on the meeting.
 */
function crossesItself(
  la: Level,
  t: Track,
  at: (p: Vec3) => boolean,
  tolerance: number
): boolean {
  const P = t.points
  const reach = 10 * tolerance
  type Piece = { i: number; a: Vec3; b: Vec3; lo: Vec3; hi: Vec3 }
  const pieces: Piece[] = []
  for (let i = 0; i + 1 < P.length; i++) {
    if (at(P[i]) || at(P[i + 1])) continue
    let a = P[i]
    for (let k = 1; k <= SELF_PIECES; k++) {
      const b =
        k === SELF_PIECES
          ? P[i + 1]
          : spanAt(
              P[i],
              t.tangents[i],
              P[i + 1],
              t.tangents[i + 1],
              k / SELF_PIECES
            ).point
      pieces.push({
        i,
        a,
        b,
        lo: {
          x: Math.min(a.x, b.x) - reach,
          y: Math.min(a.y, b.y) - reach,
          z: Math.min(a.z, b.z) - reach,
        },
        hi: {
          x: Math.max(a.x, b.x) + reach,
          y: Math.max(a.y, b.y) + reach,
          z: Math.max(a.z, b.z) + reach,
        },
      })
      a = b
    }
  }
  // Swept along the track's longest extent: a meeting along a bar keeps
  // nearly one x, and swept along X every piece was asked of every other.
  const extent = (k: "x" | "y" | "z") => {
    let lo = Infinity
    let hi = -Infinity
    for (const p of P) {
      lo = Math.min(lo, p[k])
      hi = Math.max(hi, p[k])
    }
    return hi - lo
  }
  const axis = (["x", "y", "z"] as const).reduce((m, k) =>
    extent(k) > extent(m) ? k : m
  )
  pieces.sort((x, y) => x.lo[axis] - y.lo[axis])
  const last = P.length - 2
  for (let m = 0; m < pieces.length; m++) {
    const A = pieces[m]
    for (
      let k = m + 1;
      k < pieces.length && pieces[k].lo[axis] <= A.hi[axis];
      k++
    ) {
      const B = pieces[k]
      if (
        B.lo.x > A.hi.x ||
        B.hi.x < A.lo.x ||
        B.lo.y > A.hi.y ||
        B.hi.y < A.lo.y ||
        B.lo.z > A.hi.z ||
        B.hi.z < A.lo.z
      ) {
        continue
      }
      const i = Math.min(A.i, B.i)
      const j = Math.max(A.i, B.i)
      if (j <= i + 1 || (t.closed && i === 0 && j === last)) continue
      const { a: a0, b: a1 } = A
      const { a: b0, b: b1 } = B
      const nearest = segmentsNearest(a0, a1, b0, b1)
      if (nearest.distance > reach) continue
      const n = normalize3(la(scale3(add3(a0, a1), 0.5)).gradient)
      if (!n) continue
      const side = (q: Vec3, o: Vec3, d: Vec3) => dot3(cross3(d, sub3(q, o)), n)
      const da = sub3(a1, a0)
      const db = sub3(b1, b0)
      if (!(
        side(b0, a0, da) * side(b1, a0, da) < 0 &&
        side(a0, b0, db) * side(a1, b0, db) < 0
      )) {
        continue
      }
      // A fold of the curve under `LOOP_AWAY` tolerances is its noise, no
      // crossing: the tip of a thin cap, or of a plane's loop on a loft.
      const away = LOOP_AWAY * tolerance
      const runs = (from: number, to: number) => {
        for (let k = from; k <= to; k++)
          if (length3(sub3(P[k], nearest.point)) > away) return true
        return false
      }
      if (
        runs(i + 1, j) &&
        (!t.closed || runs(j + 1, P.length - 1) || runs(0, i))
      ) {
        return true
      }
    }
  }
  return false
}

/**
 * A closed track with its first point, the curve's seam, settled onto both
 * surfaces. WHY: that point is the march's seed, which `ontoBothWith` leaves
 * within a thousandth of the tolerance of them (the others, by Newton, to
 * their rounding), and where the boolean cuts a closed curve anywhere it
 * cuts it at its seam too, a vertex; each face measures an edge's ends on
 * the meeting, in the plane across its own span's chord, and by a seam off
 * the meeting the two edges' ends there were two points: the faces came
 * open (a bar tangent to a torus's top and bottom, mirrored, its seam
 * 2.2e-10 off: 1.1e-9 off, open by 2.6e-9; SWEEP's tubes on a turn's
 * inside, up to 3.1e-9). A node is settled already, and a loop's start at
 * a pole or an apex, where `atPoles` closed it, is that point.
 */
function seamSettled(
  la: Level,
  lb: Level,
  track: Track,
  nodes: ReadonlySet<Vec3>,
  poles: readonly Vec3[],
  tolerance: number
): Track {
  const { points, tangents } = track
  const start = points[0]
  if (nodes.has(start)) return track
  if (startsAtPole(track, poles)) return track
  const along = tangents[0]
  const found = relaxed(la, lb, start, along, dot3(along, start))
  if (!found || length3(sub3(found.point, start)) > tolerance) return track
  // Newton's last step, settled or not: kept only where it is no further off.
  const off = (a: number, b: number) => Math.max(Math.abs(a), Math.abs(b))
  if (
    off(found.a.value, found.b.value) > off(la(start).value, lb(start).value)
  ) {
    return track
  }
  const t = tangentOf(found.a, found.b)
  const tangent = t ? (dot3(t, along) < 0 ? scale3(t, -1) : t) : along
  return {
    points: [found.point, ...points.slice(1, -1), found.point],
    tangents: [tangent, ...tangents.slice(1, -1), tangent],
    closed: true,
  }
}

/**
 * The track cut where it passes through a pole or an apex of either
 * surface, the point put on it: a vertex there, as ACIS makes one (ssi/i36:
 * a rod through both poles of a ball, two edges from pole to pole; i38: a
 * rod through a cone's apex, one closed edge whose vertex is the apex). A
 * loop through one is a loop that starts and ends there. Only a pole on
 * both surfaces is one the curve passes through (a ball's within
 * `POLE_ON` of the meeting's size); one beside the curve is
 * left to the face's measure (`measuredFace` in `faceRegions.ts`).
 */
function atPoles(
  la: Level,
  lb: Level,
  track: Track,
  poles: readonly Vec3[],
  apexes: readonly Vec3[],
  size: number,
  tolerance: number
): Track[] {
  const reach = Math.max(100 * tolerance, 1e-3 * size)
  let points = [...track.points]
  // Each point's tangent coming in and going out: apart only at an apex,
  // where the curve turns from one ruling to another.
  let into = [...track.tangents]
  let out = [...track.tangents]
  const cuts = new Set<Vec3>()
  // WHY a ball's pole only within `POLE_ON` of the meeting's size, an apex
  // within the tolerance: a pole the curve passes beside within the
  // tolerance was cut as one it passes through, and each face, reading the
  // vertex on its own surface, left a pinhole there as wide as the gap: a
  // bar whose side passes 2.6e-7 from both poles of a ball, its union 1.2e-7
  // off, closed (a second reading's finding). Left uncut, the face's measure
  // takes the passage. The pinhole is as wide wherever the solids lie and
  // whatever the tolerance there: a thousandth of the tolerance still cut a
  // pole 1e-7 beside the curve 1e5 from the origin (1.5e-9 off) and 5e-10
  // beside it at x0.01 (3e-9 of the volume). An apex keeps the tolerance: a
  // bar passing a hair past one is exact only cut there (four tests).
  const onBoth = (pole: Vec3) => {
    const far = Math.max(Math.abs(pole.x), Math.abs(pole.y), Math.abs(pole.z))
    const near = apexes.includes(pole)
      ? tolerance
      : Math.max(POLE_ON * size, POLE_ROUNDING * far)
    return Math.abs(la(pole).value) <= near && Math.abs(lb(pole).value) <= near
  }
  let closed = track.closed
  // Lost at an apex both ways, where neither surface's normal says where to
  // go (i38): a loop through it, closed there.
  const last = points.length - 1
  const shut = closed
    ? undefined
    : poles.find(
        (pole) =>
          onBoth(pole) &&
          length3(sub3(points[0], pole)) <= reach &&
          length3(sub3(points[last], pole)) <= reach
      )
  // A track that short at an apex is a speck of it, no curve.
  if (shut && last < 2) return []
  if (shut) {
    for (const k of [0, last]) {
      if (length3(sub3(points[k], shut)) > tolerance) {
        points = k === 0 ? [shut, ...points] : [...points, shut]
        into = k === 0 ? [into[0], ...into] : [...into, into[into.length - 1]]
        out = k === 0 ? [out[0], ...out] : [...out, out[out.length - 1]]
      } else points[k] = shut
    }
    const n = points.length - 1
    out[0] = normalize3(sub3(points[1], shut)) ?? out[0]
    into[n] = normalize3(sub3(shut, points[n - 1])) ?? into[n]
    into[0] = into[n]
    out[n] = out[0]
    closed = true
    cuts.add(shut)
  }
  for (const pole of poles) {
    if (pole === shut) continue
    if (!onBoth(pole)) continue
    if (distanceTo(points, pole) > reach) continue
    let best = { i: 0, d: Infinity }
    for (let i = 1; i < points.length; i++) {
      const d = segmentGap(points[i - 1], points[i], pole, pole)
      if (d < best.d) best = { i, d }
    }
    const { i } = best
    const chord = normalize3(sub3(points[i], points[i - 1]))
    if (!chord) continue
    // Smooth at a sphere's pole: the meeting's own tangent. At an apex the
    // curve comes in along one ruling and leaves along another, each the
    // way from the apex to the curve's next point beside it.
    const smooth = tangentOf(la(pole), lb(pole))
    const along = (t: Vec3 | null, fallback: Vec3) =>
      t ? (dot3(t, chord) < 0 ? scale3(t, -1) : t) : fallback
    const tin = along(smooth, normalize3(sub3(pole, points[i - 1])) ?? chord)
    const tout = along(smooth, normalize3(sub3(points[i], pole)) ?? chord)
    // On a point of the track already: that one moved onto the pole.
    const at = [i - 1, i].find(
      (k) => length3(sub3(points[k], pole)) <= tolerance
    )
    if (at !== undefined) {
      const closing = closed && (at === 0 || at === points.length - 1)
      const ks = closing ? [0, points.length - 1] : [at]
      for (const k of ks) {
        points[k] = pole
        into[k] = tin
        out[k] = tout
      }
    } else {
      // Past an open track's end (lost short of it) it goes on the end, not
      // before it: the curve would turn back.
      const ab = sub3(points[i], points[i - 1])
      const k = dot3(sub3(pole, points[i - 1]), ab) / dot3(ab, ab)
      const at =
        !closed && i === 1 && k <= 0
          ? 0
          : !closed && i === points.length - 1 && k >= 1
            ? points.length
            : i
      points = [...points.slice(0, at), pole, ...points.slice(at)]
      into = [...into.slice(0, at), tin, ...into.slice(at)]
      out = [...out.slice(0, at), tout, ...out.slice(at)]
    }
    cuts.add(pole)
  }
  if (cuts.size === 0) return [track]
  const marks = points.flatMap((p, k) => (cuts.has(p) ? [k] : []))
  const piece = (from: number, to: number): Track => ({
    points: points.slice(from, to + 1),
    tangents: [out[from], ...into.slice(from + 1, to), into[to]],
    closed: false,
  })
  if (!closed) {
    const ends = [
      0,
      ...marks.filter((k) => k > 0 && k < points.length - 1),
      points.length - 1,
    ]
    const pieces: Track[] = []
    for (let k = 1; k < ends.length; k++) {
      if (ends[k] > ends[k - 1]) pieces.push(piece(ends[k - 1], ends[k]))
    }
    return pieces
  }
  // A loop: turned to start at its first cut, then cut at the others.
  const n = points.length - 1
  const first = marks[0] === n ? 0 : marks[0]
  const turned: number[] = []
  for (let k = 0; k <= n; k++) turned.push((first + k) % n)
  points = turned.map((k) => points[k])
  into = turned.map((k) => into[k])
  out = turned.map((k) => out[k])
  const inner = points.flatMap((p, k) =>
    k > 0 && k < n && cuts.has(p) ? [k] : []
  )
  if (inner.length === 0) {
    return [{ ...piece(0, n), closed: true }]
  }
  const ends = [0, ...inner, n]
  const pieces: Track[] = []
  for (let k = 1; k < ends.length; k++) pieces.push(piece(ends[k - 1], ends[k]))
  return pieces
}

/**
 * Whether a track starts at a pole or an apex where {@link atPoles} cut it:
 * on the pole's own point, which it puts there, not one beside it. WHY not
 * within the tolerance: a ball's pole is cut only within `POLE_ON`, and a
 * curve passing beside one may start near it, a loop then taken as closed
 * there, its corner no node, its seam left unsettled.
 */
function startsAtPole(track: Track, poles: readonly Vec3[]): boolean {
  return poles.some((p) => samePoint(p, track.points[0]))
}

function samePoint(p: Vec3, q: Vec3): boolean {
  return p.x === q.x && p.y === q.y && p.z === q.z
}

/** How near both surfaces a ball's pole lies, as a share of the meeting's size, to be cut as on it. */
const POLE_ON = 1e-12

/** The levels' rounding at a pole, as a share of its coordinates: a curve through it is cut there however far out. */
const POLE_ROUNDING = 64 * Number.EPSILON

/** Where a surface's parameters fold: a sphere's poles, a cone's apex. */
function polesOf(s: BrepSurface): Vec3[] {
  if (s.kind === "sphere") {
    return [1, -1].map((k) => add3(s.center, scale3(s.axis, k * s.radius)))
  }
  if (s.kind === "cone") return [s.apex]
  return []
}

/** A Hermite span's point at `s` of `[0, 1]`, and its tangent there. */
function spanAt(
  p: Vec3,
  tp: Vec3,
  q: Vec3,
  tq: Vec3,
  s: number
): { point: Vec3; tangent: Vec3 } {
  const d = length3(sub3(q, p))
  const c1 = add3(p, scale3(tp, d / 3))
  const c2 = sub3(q, scale3(tq, d / 3))
  const r = 1 - s
  const point = add3(
    add3(scale3(p, r * r * r), scale3(c1, 3 * r * r * s)),
    add3(scale3(c2, 3 * r * s * s), scale3(q, s * s * s))
  )
  const tangent = add3(
    add3(scale3(sub3(c1, p), r * r), scale3(sub3(c2, c1), 2 * r * s)),
    scale3(sub3(q, c2), s * s)
  )
  return { point, tangent: normalize3(tangent) ?? tp }
}

/** Samples along each of two spans their nearest approach is first sought among. */
const NODE_SAMPLES = 8

/** How far apart, as a share of a span, two passes are looked at for a node. */
const NODE_REACH = 0.5

/** Nodes of one meeting past which its surfaces are taken to touch along a curve. */
const MAX_NODES = 8

/**
 * Pairs of spans of a meeting near each other, the normals nearly parallel
 * there, past which its surfaces are taken to touch along a curve, as past
 * {@link MAX_NODES}. WHY: a ball a hair inside the tangent position at a
 * cone's apex (2.2e-9) meets it in two branches beside each other along a
 * ruling, a track of 33,664 points whose every near pair was searched for a
 * node: past 70 s, and another past 14 minutes. Those combined in sweeps of
 * such balls asked 410 at most, two of them some 1,600.
 */
const MAX_NODE_PAIRS = 2000

/** How far from parallel, as the sine of their angle, the normals beside a node may be. */
const NODE_APART = 0.5

/** Spans' lengths along one curve two passes of it must lie apart to cross at a node. */
const NODE_LOBE = 10

/** Tolerances deep each lobe of a loop crossing itself at a neck must be, or the meeting is refused. */
const LENS_DEPTH = 10

/** How nearly parallel, as the sine of their angle, the normals are at a node. */
const NODE_TOUCH = 0.05

/** Newton steps onto the point where two surfaces touch. */
const TOUCH_STEPS = 24

/**
 * The point near `seed` where both surfaces pass and their normals run
 * along each other: on the first, the second's normal with no part along
 * it. Newton, its Jacobian by differences; null where it does not settle
 * on both as near as a node's passes are matched (surfaces nearly tangent that cross,
 * or touch along a curve). WHY not any point on both: round a node the
 * surfaces part as the square of the distance, within the tolerance over
 * 4e-5 of it, and a march's point there, on both to 1e-9, lay 1.2e-6 off
 * the node, past the tolerance from the vertex the faces' edges make there
 * (a circle of 1.6955734 swept by an arc with corners: refused).
 */
function touchPoint(
  la: Level,
  lb: Level,
  seed: Vec3,
  tolerance: number
): Vec3 | null {
  const n0 = normalize3(la(seed).gradient)
  const m0 = normalize3(lb(seed).gradient)
  if (!n0 || !m0) return null
  const sign = dot3(n0, m0) < 0 ? -1 : 1
  // The tangent plane's frame, from the axis least along the normal.
  const axes = [
    { x: 1, y: 0, z: 0 },
    { x: 0, y: 1, z: 0 },
    { x: 0, y: 0, z: 1 },
  ]
  const e = axes.reduce((best, ax) =>
    Math.abs(dot3(ax, n0)) < Math.abs(dot3(best, n0)) ? ax : best
  )
  const residual = (p: Vec3): [number, number, number] | null => {
    const ga = la(p)
    const n = normalize3(ga.gradient)
    const m = normalize3(lb(p).gradient)
    if (!n || !m) return null
    const t1 = normalize3(cross3(n, e))
    if (!t1) return null
    const t2 = cross3(n, t1)
    const gap = sub3(n, scale3(m, sign))
    return [ga.value, dot3(t1, gap), dot3(t2, gap)]
  }
  const h = 1e-6 * Math.max(1, length3(seed))
  let p = seed
  for (let step = 0; step < TOUCH_STEPS; step++) {
    const r = residual(p)
    if (!r) return null
    const cols: Vec3[] = []
    for (const ax of axes) {
      const plus = residual(add3(p, scale3(ax, h)))
      const minus = residual(sub3(p, scale3(ax, h)))
      if (!plus || !minus) return null
      cols.push({
        x: (plus[0] - minus[0]) / (2 * h),
        y: (plus[1] - minus[1]) / (2 * h),
        z: (plus[2] - minus[2]) / (2 * h),
      })
    }
    // Rows of J: each residual's gradient; J δ = r by Cramer's rule.
    const rows: Vec3[] = [0, 1, 2].map((i) => {
      const pick = (c: Vec3) => (i === 0 ? c.x : i === 1 ? c.y : c.z)
      return { x: pick(cols[0]), y: pick(cols[1]), z: pick(cols[2]) }
    })
    const c0 = cross3(rows[1], rows[2])
    const det = dot3(rows[0], c0)
    if (!(Math.abs(det) > 0)) return null
    const c1 = cross3(rows[2], rows[0])
    const c2 = cross3(rows[0], rows[1])
    const delta = scale3(
      add3(add3(scale3(c0, r[0]), scale3(c1, r[1])), scale3(c2, r[2])),
      1 / det
    )
    p = sub3(p, delta)
    if (!Number.isFinite(p.x + p.y + p.z)) return null
    if (length3(delta) <= 1e-15 * Math.max(1, length3(p))) break
  }
  if (length3(sub3(p, seed)) > 100 * tolerance) return null
  if (Math.abs(la(p).value) > tolerance * 1e-3) return null
  if (Math.abs(lb(p).value) > tolerance * 1e-3) return null
  return p
}

/**
 * Where the meeting crosses itself — at a point where the surfaces touch,
 * two branches through it (two cylinders tangent inside, ssi/i26: a figure
 * of eight) — the point is put on every pass through it, and a curve that
 * passes it twice is cut there into its loops; the booleans then find it as
 * a vertex where the curves meet. Each node's point goes into `nodes`.
 */
function withNodes(
  la: Level,
  lb: Level,
  tracks: readonly Track[],
  poles: readonly Vec3[],
  size: number,
  tolerance: number,
  nodes?: Set<Vec3>
): Track[] | null {
  type Hit = { track: number; span: number; s: number; loop?: boolean }
  let asked = 0
  const found: { point: Vec3; hits: Hit[] }[] = []
  const span = (t: Track, i: number, s: number) =>
    spanAt(t.points[i], t.tangents[i], t.points[i + 1], t.tangents[i + 1], s)
  // Spans whose boxes, grown by half their length, overlap: swept along X,
  // so a long curve is not checked against itself span by span (a spring's
  // five turns cut by a plane took 6 s here).
  type SpanBox = { x: number; i: number; lo: Vec3; hi: Vec3 }
  const boxes: SpanBox[] = []
  tracks.forEach((t, x) => {
    for (let i = 0; i + 1 < t.points.length; i++) {
      const a = t.points[i]
      const b = t.points[i + 1]
      const pad = NODE_REACH * length3(sub3(b, a))
      boxes.push({
        x,
        i,
        lo: {
          x: Math.min(a.x, b.x) - pad,
          y: Math.min(a.y, b.y) - pad,
          z: Math.min(a.z, b.z) - pad,
        },
        hi: {
          x: Math.max(a.x, b.x) + pad,
          y: Math.max(a.y, b.y) + pad,
          z: Math.max(a.z, b.z) + pad,
        },
      })
    }
  })
  boxes.sort((p, q) => p.lo.x - q.lo.x)
  // How far each point lies along its curve.
  const along = tracks.map((t) => {
    const run = [0]
    for (let i = 1; i < t.points.length; i++) {
      run.push(run[i - 1] + length3(sub3(t.points[i], t.points[i - 1])))
    }
    return run
  })
  for (let k = 0; k < boxes.length; k++) {
    const P = boxes[k]
    for (let l = k + 1; l < boxes.length && boxes[l].lo.x <= P.hi.x; l++) {
      const Q = boxes[l]
      if (
        Q.lo.y > P.hi.y ||
        Q.hi.y < P.lo.y ||
        Q.lo.z > P.hi.z ||
        Q.hi.z < P.lo.z
      ) {
        continue
      }
      const [A, B] = P.x < Q.x || (P.x === Q.x && P.i < Q.i) ? [P, Q] : [Q, P]
      const x = A.x
      const y = B.x
      const i = A.i
      const j = B.i
      const tx = tracks[x]
      const ty = tracks[y]
      // Neighbours on one curve share a point; a closed curve's last span runs into its first.
      if (x === y && j < i + 2) continue
      if (x === y && tx.closed && i === 0 && j === tx.points.length - 2)
        continue
      const a0 = tx.points[i]
      const a1 = tx.points[i + 1]
      const la0 = length3(sub3(a1, a0))
      const b0 = ty.points[j]
      const b1 = ty.points[j + 1]
      const lb0 = length3(sub3(b1, b0))
      const reach = NODE_REACH * Math.max(la0, lb0)
      if (segmentGap(a0, a1, b0, b1) > reach) continue
      // Two passes of one curve a few spans apart along it are one turn of
      // it, no node: the tip of a loop where a rod grazes a loft, its
      // normals nearly parallel all round, its spans short where it turns.
      // WHY not where they cross, the curve far off either way round from
      // them: a loop the march crossed straight through a neck in long
      // spans, a figure of eight. A bar tangent outside a torus 1e4 from the
      // origin dips into the tube either side of the touch, its spans 0.64
      // and 0.51 there and 5.25 and 6.61 apart either way round: taken for one
      // turn, the loop was left uncut, its lobes run opposite ways, and all
      // six booleans lost what the two share (9.7e-4). Not a loop whose
      // start is at a pole, cut and closed there by `atPoles`: its two
      // branches cross by the apex within the fit (`closing`).
      let loop = false
      if (x === y) {
        const run = along[x]
        const between = run[j] - run[i + 1]
        const round = tx.closed ? run[run.length - 1] - between : Infinity
        const lobe = NODE_LOBE * Math.max(la0, lb0, 100 * tolerance)
        if (Math.min(between, round) <= lobe) {
          if (startsAtPole(tx, poles)) continue
          if (!crossingLoop(la, tx, i, j, Math.max(la0, lb0))) {
            // WHY a thin lobe refused where the curve runs on from the
            // crossing less than two spans: a bar tangent outside a torus at
            // x0.01, its lenses 2.4 tolerances deep, marched in spans of
            // 6.5e-3 whose chords cross at the neck, each lobe running on
            // 1.95 of them: taken for one turn, no node, the lobes ran
            // opposite ways and the six booleans lost what the two share
            // (6.8e-6 of k³). Cut there instead, a lobe 180 tolerances deep
            // 1e4 from the origin came 5.3e-6 off where it was refused. The
            // run at least `LOOP_AWAY` tolerances: a thin cap's tip folds
            // across its seam in chords of 3e-7, a lens and no neck.
            if (
              crossingLoop(
                la,
                tx,
                i,
                j,
                Math.max(la0, lb0),
                1,
                LOOP_AWAY * tolerance
              ) &&
              lobeDepth(la, lb, tx, i, j) < LENS_DEPTH * tolerance
            ) {
              return null
            }
            continue
          }
          // WHY the meeting refused where a lobe is a few tolerances deep:
          // the surfaces run within the tolerance of each other along much
          // of its rim, and cut at its neck the meeting is no better than
          // that (the bar at a hundredth of the size, its lenses 3.1
          // tolerances deep: the intersection 3e-4 of itself off, where
          // uncut it was refused).
          if (lobeDepth(la, lb, tx, i, j) < LENS_DEPTH * tolerance) return null
          loop = true
        }
      }
      // Where the surfaces cross well apart from touching, no node: a curve
      // passing a millionth from a cone's apex comes back by its other
      // branch there, hundreds of tiny spans near each other (10 s).
      const apart = (q: Vec3) => {
        const na = normalize3(la(q).gradient)
        const nb = normalize3(lb(q).gradient)
        return (
          na !== null && nb !== null && length3(cross3(na, nb)) > NODE_APART
        )
      }
      if (apart(scale3(add3(a0, a1), 0.5)) && apart(scale3(add3(b0, b1), 0.5)))
        continue
      if (++asked > MAX_NODE_PAIRS) return null
      let best = { s: 0, r: 0, gap: Infinity }
      for (let m = 0; m <= NODE_SAMPLES; m++) {
        for (let n = 0; n <= NODE_SAMPLES; n++) {
          const s = m / NODE_SAMPLES
          const r = n / NODE_SAMPLES
          const gap = length3(sub3(span(tx, i, s).point, span(ty, j, r).point))
          if (gap < best.gap) best = { s, r, gap }
        }
      }
      // Closed in on by halving the step round the best pair.
      for (let step = 1 / NODE_SAMPLES; step > 1e-12; step /= 2) {
        for (const [ds, dr] of [
          [step, 0],
          [-step, 0],
          [0, step],
          [0, -step],
        ]) {
          const s = Math.min(1, Math.max(0, best.s + ds))
          const r = Math.min(1, Math.max(0, best.r + dr))
          const gap = length3(sub3(span(tx, i, s).point, span(ty, j, r).point))
          if (gap < best.gap) best = { s, r, gap }
        }
      }
      best = nearestPasses(tx, i, ty, j, best)
      if (best.gap > 100 * tolerance) continue
      const c = scale3(
        add3(span(tx, i, best.s).point, span(ty, j, best.r).point),
        0.5
      )
      const ga = normalize3(la(c).gradient)
      const gb = normalize3(lb(c).gradient)
      if (!ga || !gb || length3(cross3(ga, gb)) > NODE_TOUCH) continue
      // Two passes at a span's end share the point already.
      const hits: Hit[] = [
        { track: x, span: i, s: best.s, loop },
        { track: y, span: j, s: best.r, loop },
      ]
      const near = found.find(
        (f) => length3(sub3(f.point, c)) <= 100 * tolerance
      )
      if (near) near.hits.push(...hits)
      else found.push({ point: c, hits })
    }
  }
  if (found.length === 0) return [...tracks]
  // Each node's point on both surfaces, put on every pass through it: on a
  // point of the track where the pass is at a span's end, else between.
  const moved = tracks.map(() => new Map<number, Vec3>())
  const inserts = tracks.map(
    () => [] as { span: number; s: number; point: Vec3 }[]
  )
  const spanLength = (h: Hit) =>
    length3(
      sub3(tracks[h.track].points[h.span + 1], tracks[h.track].points[h.span])
    )
  const endOf = (h: Hit) =>
    h.s <= 1e-9 ? h.span : h.s >= 1 - 1e-9 ? h.span + 1 : null
  // A closed track's own start and end, both at an apex or a pole where
  // `atPoles` cut and closed it, are no node: the loop's corner there, its
  // two passes either side of its start. WHY: a ball tangent at a cone's
  // apex to one of its rulings meets it in a loop leaving the apex along
  // that ruling either way; taken for a node, the touch Newton found beside
  // the apex, 3.8e-4 along the ruling where the cone's level folds, went on
  // the loop in its place, and the faces round it no longer closed: the
  // union 2.3e-6 off vol(A ∪ B) = vol(A) + vol(B) − vol(A ∩ B).
  const reach = Math.max(100 * tolerance, 1e-3 * size)
  const cutPoles = poles.filter((pole) =>
    tracks.some((t) => t.closed && samePoint(t.points[0], pole))
  )
  const atPole = (q: Vec3) =>
    cutPoles.some((pole) => length3(sub3(pole, q)) <= reach)
  // WHY within `reach` along it, not only at its first and last points: the
  // loop leaves the apex along one ruling either way, its two branches
  // apart only as the 3/2 power of the distance, and where they run nearer
  // than the fit with the normals nearly parallel a pair of their spans
  // 1.5e-4 from the apex was taken for a node: the loop cut there left a
  // sliver of the cone between the branches, apex to node and back, with no
  // point inside it clear of its edges (refused, a ball tangent at the apex
  // of other cones, 1 of 3).
  const closing = (h: Hit) => {
    const t = tracks[h.track]
    if (!t.closed || !startsAtPole(t, poles)) return false
    const run = along[h.track]
    const at = run[h.span] + h.s * (run[h.span + 1] - run[h.span])
    return at <= reach || run[run.length - 1] - at <= reach
  }
  const kept = found.filter(
    (node) => !(atPole(node.point) && node.hits.every(closing))
  )
  // Nodes all along a curve are surfaces touching along it, not crossing
  // (a ball tangent at a cone's apex to one of its rulings: hundreds of
  // pieces, minutes): refused, as a tangency along a curve is. WHY counted
  // past a loop's corner at an apex, no node: there its branches run
  // within the fit for some way, and pairs of their spans were found as
  // dozens of "nodes", all of them that corner, refusing a quarter of the
  // booleans of balls tangent at the apex of other cones, exact since.
  if (kept.length > MAX_NODES) return null
  // Each node's point on both surfaces; nodes whose points are one, one.
  // WHY: two pairs of passes beside one touch may be found further apart
  // than nodes are matched, and Newton takes both to the touch: put on the
  // curve twice, 7e-18 apart, they cut a piece of no length out of it, the
  // rest no loop, and nothing of a bar a hair inside a ball at x0.01, the
  // bar first, was cut: their union the two whole, their intersection
  // nothing (1.2e-5 of 3.3e-5 off).
  const settled: { point: Vec3; hits: Hit[] }[] = []
  for (const node of kept) {
    const point =
      touchPoint(la, lb, node.point, tolerance) ??
      ontoBothWith(la, lb, node.point, tolerance) ??
      node.point
    const same = settled.find((x) => length3(sub3(x.point, point)) <= tolerance)
    if (same) same.hits.push(...node.hits)
    else settled.push({ point, hits: [...node.hits] })
  }
  for (const { point, hits } of settled) {
    nodes?.add(point)
    // One pass through the node, found from two pairs of spans either side
    // of a point of it, is one: put there twice, it cut a loop of no size
    // out of the curve at the node.
    const passes: Hit[][] = []
    const byPlace = [...hits].sort(
      (p, q) => p.track - q.track || p.span - q.span || p.s - q.s
    )
    const place = (h: Hit) => along[h.track][h.span] + h.s * spanLength(h)
    const near = (a: Hit, b: Hit) => {
      const reach = NODE_LOBE * Math.max(spanLength(a), spanLength(b))
      let apart = Math.abs(place(b) - place(a))
      // Round a closed track a pass may straddle its start.
      const round = along[a.track][along[a.track].length - 1]
      if (tracks[a.track].closed) apart = Math.min(apart, round - apart)
      if (apart > Math.max(reach, 100 * tolerance)) return false
      if (!a.loop && !b.loop) return true
      // A loop's two passes through its neck, the curve far off between
      // them either way round, are two, however few spans apart.
      const [p, q] = a.span <= b.span ? [a, b] : [b, a]
      const t = tracks[a.track]
      const far = 2 * Math.max(spanLength(a), spanLength(b))
      const off = (from: number, to: number) =>
        t.points.slice(from, to + 1).some((x) => length3(sub3(x, point)) > far)
      return !(
        off(p.span + 1, q.span) &&
        (off(q.span + 1, t.points.length - 1) || off(0, p.span))
      )
    }
    for (const h of byPlace) {
      const last = passes[passes.length - 1]?.at(-1)
      if (last && last.track === h.track && near(last, h)) {
        passes[passes.length - 1].push(h)
      } else passes.push([h])
    }
    // A closed track's first pass and its last, either side of its start.
    for (let k = passes.length - 1; k > 0; k--) {
      const h = passes[k][0]
      if (!tracks[h.track].closed) continue
      const head = passes.findIndex((x) => x[0].track === h.track)
      const isLast =
        k + 1 === passes.length || passes[k + 1][0].track !== h.track
      if (head < k && isLast && near(passes[head][0], passes[k].at(-1)!)) {
        passes[head].push(...passes.splice(k, 1)[0])
      }
    }
    for (const pass of passes) {
      const h = pass.find((x) => endOf(x) !== null) ?? pass[0]
      const end = endOf(h)
      if (end !== null) {
        moved[h.track].set(end, point)
        continue
      }
      const list = inserts[h.track]
      if (list.some((x) => x.span === h.span && Math.abs(x.s - h.s) <= 1e-6)) {
        continue
      }
      list.push({ span: h.span, s: h.s, point })
    }
  }
  const out: Track[] = []
  tracks.forEach((track, k) => {
    const list = inserts[k].sort((p, q) => p.span - q.span || p.s - q.s)
    const points: Vec3[] = []
    const tangents: Vec3[] = []
    const at: { index: number; point: Vec3 }[] = []
    const last = track.points.length - 1
    let next = 0
    for (let i = 0; i <= last; i++) {
      // A closed track's last point is its first.
      const onto =
        moved[k].get(i) ??
        (track.closed && i === last ? moved[k].get(0) : undefined)
      points.push(onto ?? track.points[i])
      tangents.push(track.tangents[i])
      if (onto) at.push({ index: points.length - 1, point: onto })
      while (next < list.length && list[next].span === i) {
        const { s, point } = list[next++]
        points.push(point)
        tangents.push(span(track, i, s).tangent)
        at.push({ index: points.length - 1, point })
      }
    }
    out.push(...cutAtSelfCrossings({ ...track, points, tangents }, at))
  })
  return out
}

/** A track cut into loops and pieces where it passes one node twice. */
function cutAtSelfCrossings(
  track: Track,
  nodes: readonly { index: number; point: Vec3 }[]
): Track[] {
  const twice = nodes.filter((n, i) =>
    nodes.some((m, j) => j !== i && m.point === n.point)
  )
  if (twice.length < 2) return [track]
  const cuts = [...new Set(twice.map((n) => n.index))].sort((p, q) => p - q)
  const slice = (from: number, to: number): Track => ({
    points: track.points.slice(from, to + 1),
    tangents: track.tangents.slice(from, to + 1),
    closed: false,
  })
  const out: Track[] = []
  const last = track.points.length - 1
  if (track.closed) {
    // Round from the last cut through the start to the first.
    for (let i = 0; i + 1 < cuts.length; i++)
      out.push(slice(cuts[i], cuts[i + 1]))
    const wrap: Track = {
      points: [
        ...track.points.slice(cuts[cuts.length - 1]),
        ...track.points.slice(1, cuts[0] + 1),
      ],
      tangents: [
        ...track.tangents.slice(cuts[cuts.length - 1]),
        ...track.tangents.slice(1, cuts[0] + 1),
      ],
      closed: false,
    }
    out.push(wrap)
  } else {
    let from = 0
    for (const c of cuts) {
      if (c > from) out.push(slice(from, c))
      from = c
    }
    if (from < last) out.push(slice(from, last))
  }
  // A piece from a node back to it is a loop; one of a single point (a
  // closed track's start and end both the node, a ball's loop through a
  // cone's apex) is none: an edge of no length, a face round it with no
  // inside.
  return out
    .filter((t) => t.points.length > 1)
    .map((t) =>
      length3(sub3(t.points[0], t.points[t.points.length - 1])) === 0
        ? { ...t, closed: true }
        : t
    )
}

/**
 * Whether spans `i` and `j` of one closed track cross each other in the
 * tangent plane, each chord parting the other's ends, and the curve runs
 * on from them, either way round, further than `runs` times `reach` (their
 * longer span) and than `floor`: a figure of eight's neck, not the tip of
 * one turn.
 */
function crossingLoop(
  la: Level,
  t: Track,
  i: number,
  j: number,
  reach: number,
  runs = 2,
  floor = 0
): boolean {
  if (!t.closed) return false
  const a0 = t.points[i]
  const a1 = t.points[i + 1]
  const b0 = t.points[j]
  const b1 = t.points[j + 1]
  const n = normalize3(la(scale3(add3(a0, a1), 0.5)).gradient)
  if (!n) return false
  const side = (p: Vec3, o: Vec3, d: Vec3) => dot3(cross3(d, sub3(p, o)), n)
  const da = sub3(a1, a0)
  const db = sub3(b1, b0)
  if (!(side(b0, a0, da) * side(b1, a0, da) < 0)) return false
  if (!(side(a0, b0, db) * side(a1, b0, db) < 0)) return false
  const c = scale3(add3(add3(a0, a1), add3(b0, b1)), 0.25)
  const far = (from: number, to: number) => {
    for (let k = from; k <= to; k++)
      if (length3(sub3(t.points[k], c)) > Math.max(runs * reach, floor))
        return true
    return false
  }
  const last = t.points.length - 1
  return far(i + 1, j) && (far(j + 1, last) || far(0, i))
}

/**
 * How deep the thinner of the two lobes of a closed track parted at spans
 * `i` and `j` is: across each, the most the second surface stands off the
 * first halfway between points as many points along its rim from either end.
 */
function lobeDepth(
  la: Level,
  lb: Level,
  t: Track,
  i: number,
  j: number
): number {
  const last = t.points.length - 1
  const rims = [
    t.points.slice(i + 1, j + 1),
    [...t.points.slice(j + 1, last), ...t.points.slice(0, i + 1)],
  ]
  const off = (p: Vec3) => {
    let q = p
    for (let k = 0; k < 4; k++) {
      const a = la(q)
      const g = dot3(a.gradient, a.gradient)
      if (!(g > 0)) return 0
      q = sub3(q, scale3(a.gradient, a.value / g))
    }
    const b = lb(q)
    const gb = length3(b.gradient)
    return gb > 0 ? Math.abs(b.value) / gb : 0
  }
  let thinnest = Infinity
  for (const rim of rims) {
    const m = rim.length
    let deepest = 0
    for (let k = 1; k < 16; k++) {
      const a = Math.floor((k * (m - 1)) / 32)
      deepest = Math.max(
        deepest,
        off(scale3(add3(rim[a], rim[m - 1 - a]), 0.5))
      )
    }
    thinnest = Math.min(thinnest, deepest)
  }
  return thinnest
}

/** Gauss–Newton steps that close in on where two spans pass nearest. */
const PASS_STEPS = 12

/**
 * Where span `i` of `tx` and span `j` of `ty` pass nearest, from `from`
 * (their parameters and gap): Gauss–Newton on the two cubics, each span
 * kept to [0, 1]. WHY: the halving search moves one parameter at a time,
 * once a step, and two spans that cross at an angle lie nearest along a
 * diagonal valley of the gap it zigzags in: a torus with a bar 1e-11 past
 * tangent at its top, its meeting marched straight through each touch,
 * stalled 7.5e-4 apart where the spans crossed 7e-8 apart, no node was
 * put, and the loop crossing itself at both touches bounded each face as
 * if wound round it: all six booleans 0.16 of 16 off, closed.
 */
function nearestPasses(
  tx: Track,
  i: number,
  ty: Track,
  j: number,
  from: { s: number; r: number; gap: number }
): { s: number; r: number; gap: number } {
  const at = (t: Track, k: number, s: number) =>
    spanAt(t.points[k], t.tangents[k], t.points[k + 1], t.tangents[k + 1], s)
      .point
  const rate = (t: Track, k: number, s: number) => {
    const lo = Math.max(0, s - 1e-6)
    const hi = Math.min(1, s + 1e-6)
    return scale3(sub3(at(t, k, hi), at(t, k, lo)), 1 / (hi - lo))
  }
  const clamp = (x: number) => Math.min(1, Math.max(0, x))
  let best = from
  for (let step = 0; step < PASS_STEPS; step++) {
    const a = rate(tx, i, best.s)
    const b = rate(ty, j, best.r)
    const e = sub3(at(ty, j, best.r), at(tx, i, best.s))
    const aa = dot3(a, a)
    const bb = dot3(b, b)
    const ab = dot3(a, b)
    const det = aa * bb - ab * ab
    // Spans along each other: no one nearest pair to close in on.
    if (!(det > 1e-12 * aa * bb)) break
    const ae = dot3(a, e)
    const be = dot3(b, e)
    const s = clamp(best.s + (ae * bb - ab * be) / det)
    const r = clamp(best.r + (ab * ae - aa * be) / det)
    const gap = length3(sub3(at(tx, i, s), at(ty, j, r)))
    if (!(gap < best.gap)) break
    best = { s, r, gap }
  }
  return best
}

/** The least distance between two segments, by sampling: enough to tell which spans to look at. */
function segmentGap(a0: Vec3, a1: Vec3, b0: Vec3, b1: Vec3): number {
  let best = Infinity
  for (let i = 0; i <= 4; i++) {
    const p = add3(a0, scale3(sub3(a1, a0), i / 4))
    best = Math.min(best, distanceTo([b0, b1], p))
    const q = add3(b0, scale3(sub3(b1, b0), i / 4))
    best = Math.min(best, distanceTo([a0, a1], q))
  }
  return best
}
