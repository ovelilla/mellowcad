import { Vec3, add3, cross3, dot3, scale3, sub3 } from "./Vec3"
import {
  BSplineCurve,
  bsplineBreakpoints,
  bsplineDifferentials,
  bsplinePoint,
} from "./nurbs"
import { Rule, gaussRule, polynomialRule, trigRule } from "./quadrature"
import type { BrepSurface, FaceDomain, SweepMotion, SweptCurve } from "./solids"
import {
  motionCloses,
  railBreaks,
  railSweepFrame,
  sweptDomain,
} from "./railSweeps"
import {
  NurbsSurface,
  nurbsSurfaceBreaks,
  nurbsSurfaceDomain,
  nurbsSurfaceFrame,
  nurbsSurfacePeriods,
} from "./nurbsSurfaces"
import { MODEL_TOLERANCE } from "./planarCurves"
import { pathLoftFrame, pathLoftPeriods } from "./pathLoftSurfaces"

/**
 * The faces a sweep makes, by their surface's own parameters: where a point
 * of one lies, its normal there, and the rules that integrate over it. A
 * cylinder, a cone, a sphere and a torus are read as their primitives are; a
 * revolution, an extrusion and a general sweep through the profile they carry.
 */

export type Curved = Exclude<BrepSurface, { kind: "plane" }>

const differentials = new WeakMap<
  BSplineCurve,
  ReturnType<typeof bsplineDifferentials>
>()

function splineDifferentials(curve: BSplineCurve) {
  let found = differentials.get(curve)
  if (!found) {
    found = bsplineDifferentials(curve)
    differentials.set(curve, found)
  }
  return found
}

function splineDerivative(curve: BSplineCurve, u: number): Vec3 {
  return splineDifferentials(curve).first(u)
}

export function sweptCurvePoint(c: SweptCurve, t: number): Vec3 {
  if (c.kind === "spline") return bsplinePoint(c.curve, t)
  return add3(
    c.center,
    add3(scale3(c.majorAxis, Math.cos(t)), scale3(c.minorAxis, Math.sin(t)))
  )
}

export function sweptCurveDerivative(c: SweptCurve, t: number): Vec3 {
  if (c.kind === "spline") return splineDerivative(c.curve, t)
  return add3(
    scale3(c.majorAxis, -Math.sin(t)),
    scale3(c.minorAxis, Math.cos(t))
  )
}

export function sweptCurveSecond(c: SweptCurve, t: number): Vec3 {
  if (c.kind === "spline") return splineDifferentials(c.curve).second(t)
  return add3(
    scale3(c.majorAxis, -Math.cos(t)),
    scale3(c.minorAxis, -Math.sin(t))
  )
}

/** `p` turned `angle` radians round the unit `axis` through `origin`, right-handed. */
export function turnedAbout(
  p: Vec3,
  origin: Vec3,
  axis: Vec3,
  angle: number
): Vec3 {
  const q = sub3(p, origin)
  const h = dot3(q, axis)
  const w = sub3(q, scale3(axis, h))
  return add3(
    origin,
    add3(
      scale3(axis, h),
      add3(scale3(w, Math.cos(angle)), scale3(cross3(axis, w), Math.sin(angle)))
    )
  )
}

/** The point at `(u, v)` of a curved surface and its derivatives there. */
export function surfaceFrame(
  s: Curved,
  u: number,
  v: number
): { p: Vec3; du: Vec3; dv: Vec3 } {
  switch (s.kind) {
    case "cylinder":
    case "cone": {
      const y = cross3(s.axis, s.xAxis)
      const c = Math.cos(u)
      const sn = Math.sin(u)
      const k = s.kind === "cylinder" ? s.radius : s.slope * v
      const round = add3(scale3(s.xAxis, c), scale3(y, s.ratio * sn))
      const turn = add3(scale3(s.xAxis, -sn), scale3(y, s.ratio * c))
      const base = s.kind === "cylinder" ? s.origin : s.apex
      return {
        p: add3(base, add3(scale3(s.axis, v), scale3(round, k))),
        du: scale3(turn, k),
        dv:
          s.kind === "cylinder" ? s.axis : add3(s.axis, scale3(round, s.slope)),
      }
    }
    case "sphere":
    case "torus": {
      const R = s.kind === "sphere" ? 0 : s.majorRadius
      const r = s.kind === "sphere" ? s.radius : s.minorRadius
      const y = cross3(s.axis, s.xAxis)
      const out = add3(scale3(s.xAxis, Math.cos(u)), scale3(y, Math.sin(u)))
      const turn = add3(scale3(s.xAxis, -Math.sin(u)), scale3(y, Math.cos(u)))
      const rho = R + r * Math.cos(v)
      return {
        p: add3(
          s.center,
          add3(scale3(out, rho), scale3(s.axis, r * Math.sin(v)))
        ),
        du: scale3(turn, rho),
        dv: add3(
          scale3(out, -r * Math.sin(v)),
          scale3(s.axis, r * Math.cos(v))
        ),
      }
    }
    case "revolution": {
      // Wrapped as a sweep's (below): a ring's spline turned round.
      const range = profileClosure(s.profile)
      const vv = range ? wrapped(v, range) : v
      const at = sweptCurvePoint(s.profile, vv)
      const p = turnedAbout(at, s.origin, s.axis, u)
      const tangent = turnedAbout(
        add3(s.origin, sweptCurveDerivative(s.profile, vv)),
        s.origin,
        s.axis,
        u
      )
      return {
        p,
        du: cross3(s.axis, sub3(p, s.origin)),
        dv: sub3(tangent, s.origin),
      }
    }
    case "extrusion": {
      // Wrapped as a sweep's (below): a loop run backwards round a closed
      // spline's prism, from its seam the other way, was read past its
      // domain and a half of it sliced came out negative (ssi/i41).
      const range = profileClosure(s.profile)
      const uu = range ? wrapped(u, range) : u
      return {
        p: add3(sweptCurvePoint(s.profile, uu), scale3(s.direction, v)),
        du: sweptCurveDerivative(s.profile, uu),
        dv: s.direction,
      }
    }
    case "sweep":
    case "nurbs": {
      // WHY wrapped: past its domain a spline runs on as a polynomial, not
      // round again, and a loop across a closed face's seam is read there
      // (a hole across a loft's seam, ssi/i15).
      const c = closureOf(s)
      const uu = c.u ? wrapped(u, c.u) : u
      const vv = c.v ? wrapped(v, c.v) : v
      return s.kind === "sweep"
        ? railSweepFrame(s.profile, s.motion, uu, vv)
        : nurbsSurfaceFrame(s.surface, uu, vv)
    }
    case "pathLoft": {
      const c = closureOf(s)
      return pathLoftFrame(s.net, s.motion, c.u ? wrapped(u, c.u) : u, v)
    }
  }
}

type Range = readonly [number, number]

const closures = new WeakMap<
  object,
  { readonly u: Range | null; readonly v: Range | null }
>()

/** The ranges a general sweep or a NURBS closes round, each null where it does not. */
function closureOf(
  s: Extract<Curved, { kind: "sweep" | "nurbs" | "pathLoft" }>
): {
  readonly u: Range | null
  readonly v: Range | null
} {
  const found = closures.get(s)
  if (found) return found
  let out: { u: Range | null; v: Range | null }
  if (s.kind === "pathLoft") {
    out = {
      u: pathLoftPeriods(s.net).u === null ? null : nurbsSurfaceDomain(s.net).u,
      v: null,
    }
  } else if (s.kind === "nurbs") {
    const d = nurbsSurfaceDomain(s.surface)
    const periods = nurbsSurfacePeriods(s.surface, MODEL_TOLERANCE)
    out = {
      u: periods.u === null ? null : d.u,
      v: periods.v === null ? null : d.v,
    }
  } else {
    out = {
      u: profileClosure(s.profile),
      v: motionCloses(s.motion, MODEL_TOLERANCE) ? s.motion.range : null,
    }
  }
  closures.set(s, out)
  return out
}

const profileClosures = new WeakMap<SweptCurve, Range | null>()

/** The domain a spline profile closes round, null where it is open or a conic (whose angle wraps by itself). */
function profileClosure(c: SweptCurve): Range | null {
  if (c.kind !== "spline") return null
  const found = profileClosures.get(c)
  if (found !== undefined) return found
  const u = sweptDomain(c)
  const ends = sub3(sweptCurvePoint(c, u[0]), sweptCurvePoint(c, u[1]))
  const size = Math.max(
    1,
    ...c.curve.controlPoints.map((p) =>
      Math.max(Math.abs(p.x), Math.abs(p.y), Math.abs(p.z))
    )
  )
  const closes =
    Math.abs(ends.x) + Math.abs(ends.y) + Math.abs(ends.z) <= 1e-9 * size
  const out = closes ? u : null
  profileClosures.set(c, out)
  return out
}

/** `x` brought into `[lo, hi)`. */
function wrapped(x: number, [lo, hi]: Range): number {
  if (x >= lo && x <= hi) return x
  const P = hi - lo
  return lo + ((((x - lo) % P) + P) % P)
}

export function surfacePoint(s: Curved, u: number, v: number): Vec3 {
  return surfaceFrame(s, u, v).p
}

/** How each parameter of a surface runs: round a turn, along a line, along a profile, or along a general sweep's rail. */
export type Param =
  | "angle"
  | "linear"
  | SweptCurve
  /** Along a rail, cut too at `breaks` (a path loft's stations). */
  | {
      readonly kind: "rail"
      readonly motion: SweepMotion
      readonly breaks?: readonly number[]
    }
  | {
      readonly kind: "knots"
      readonly breaks: readonly number[]
      readonly rational: boolean
    }

/** How much a rational NURBS's weights may change within a span, as a share, and Gauss's rule be exact on it whole. */
const WEIGHT_SPREAD = 0.01

/**
 * Whether a NURBS's integrands along `along` are rational enough to want
 * Gauss's rule in pieces: its weights change that way, by more than
 * {@link WEIGHT_SPREAD} within some span, at more than the second degree.
 * WHY: a fillet's NurbSurface (`rollingBall.ts`) is a conic across, each
 * span one arc, and along it its weights change by thousandths from place
 * to place; in four pieces each way, MASSPROP of a boss's fillet on a box
 * took 4.2 s, whole 0.44 s, its volume the same to 1e-15.
 */
function needsPieces(s: NurbsSurface, along: "u" | "v"): boolean {
  const w = s.weights
  if (!w) return false
  const degree = along === "u" ? s.degreeU : s.degreeV
  const lines =
    along === "u"
      ? w[0].map((_, j) => w.map((row) => row[j]))
      : w.map((row) => [...row])
  const changes = lines.some((line) => line.some((x) => x !== line[0]))
  if (!changes || degree <= 2) return false
  return lines.some((line) => {
    for (let i = 0; i + degree < line.length; i++) {
      const span = line.slice(i, i + degree + 1)
      if (Math.max(...span) / Math.min(...span) - 1 > WEIGHT_SPREAD) {
        return true
      }
    }
    return false
  })
}

export function parameters(s: Curved): [Param, Param] {
  switch (s.kind) {
    case "cylinder":
    case "cone":
      return ["angle", "linear"]
    case "sphere":
    case "torus":
      return ["angle", "angle"]
    case "revolution":
      return ["angle", s.profile]
    case "extrusion":
      return [s.profile, "linear"]
    case "sweep":
      return [s.profile, { kind: "rail", motion: s.motion }]
    case "pathLoft":
      return [
        {
          kind: "knots",
          breaks: nurbsSurfaceBreaks(s.net).u,
          rational: needsPieces(s.net, "u"),
        },
        {
          kind: "rail",
          motion: s.motion,
          breaks: nurbsSurfaceBreaks(s.net).v,
        },
      ]
    case "nurbs": {
      const breaks = nurbsSurfaceBreaks(s.surface)
      // Rational only the way its weights change: a loft's columns each
      // share one (`lofts.ts`), so along `v` it is a polynomial, and the
      // exact rule there is the cheap one.
      return [
        {
          kind: "knots",
          breaks: breaks.u,
          rational: needsPieces(s.surface, "u"),
        },
        {
          kind: "knots",
          breaks: breaks.v,
          rational: needsPieces(s.surface, "v"),
        },
      ]
    }
  }
}

/**
 * Gauss on each polynomial piece of a spline from `from` to `to`, `parts` to
 * a piece: exact for a polynomial integrand of degree 31 or less, as a
 * profile's flux is (`bsplineIntegral`'s rule); a rational one's, past the
 * double's precision.
 */
function splineRule(
  curve: BSplineCurve,
  from: number,
  to: number,
  parts: number
): Rule {
  if (to < from) {
    return splineRule(curve, to, from, parts).map(({ t, w }) => ({
      t,
      w: -w,
    }))
  }
  const cuts = [
    from,
    ...bsplineBreakpoints(curve).filter((k) => k > from && k < to),
    to,
  ]
  return cuts.slice(1).flatMap((b, i) => gaussRule(cuts[i], b, parts))
}

/** Gauss pieces to each smooth piece of a rail: what no rule is exact for, past the double's precision. */
const RAIL_PARTS = 4

/**
 * Along a general sweep's rail, where the frame turns by no polynomial nor
 * trigonometric law: Gauss on {@link RAIL_PARTS} pieces of each of the
 * rail's smooth pieces (`railBreaks`), its knots' spans or eighths of a turn.
 */
function railRule(
  m: SweepMotion,
  a: number,
  b: number,
  breaks: readonly number[] = []
): Rule {
  if (b < a) {
    return railRule(m, b, a, breaks).map(({ t, w }) => ({ t, w: -w }))
  }
  const cuts = [
    ...new Set([
      ...railBreaks(m.rail, a, b),
      ...breaks.filter((k) => k > a && k < b),
    ]),
  ].sort((x, y) => x - y)
  return cuts.slice(1).flatMap((y, k) => gaussRule(cuts[k], y, RAIL_PARTS))
}

/**
 * Gauss on each knot span of a NURBS surface's parameter from `a` to `b`,
 * `parts` to a span: as a spline profile's (`splineRule`).
 */
function knotsRule(
  breaks: readonly number[],
  a: number,
  b: number,
  parts: number
): Rule {
  if (b < a) {
    return knotsRule(breaks, b, a, parts).map(({ t, w }) => ({ t, w: -w }))
  }
  const cuts = [a, ...breaks.filter((k) => k > a && k < b), b]
  return cuts.slice(1).flatMap((y, k) => gaussRule(cuts[k], y, parts))
}

/** A quarter turn's worth of Gauss pieces: an integrand no rule is exact for. */
const AREA_PIECE = Math.PI / 4

export function ruleOf(
  param: Param,
  a: number,
  b: number,
  exact: boolean
): Rule {
  if (param === "linear") return polynomialRule(a, b)
  if (param !== "angle" && param.kind === "rail") {
    return railRule(param.motion, a, b, param.breaks)
  }
  if (param !== "angle" && param.kind === "knots") {
    return knotsRule(param.breaks, a, b, exact && !param.rational ? 1 : 4)
  }
  if (param === "angle" || param.kind === "ellipse") {
    return exact
      ? trigRule(a, b)
      : gaussRule(a, b, Math.max(1, Math.ceil(Math.abs(b - a) / AREA_PIECE)))
  }
  const rational = !!param.curve.weights
  return splineRule(param.curve, a, b, exact && !rational ? 1 : 4)
}

/** A sample of a face: its point, `∂u × ∂v` there and the rule's weight. */
export interface FaceSample {
  readonly p: Vec3
  readonly n: Vec3
  readonly w: number
}

/**
 * The face's samples: `exact` for an integrand polynomial in its parameters
 * (the flux of 1, p and p pᵀ: every rule here integrates it exactly), else
 * fine enough for one that is not (the area's root).
 */
export function domainSamples(
  s: Curved,
  domain: FaceDomain,
  exact: boolean
): FaceSample[] {
  const [pu, pv] = parameters(s)
  const us = ruleOf(pu, domain.u[0], domain.u[1], exact)
  const vs = ruleOf(pv, domain.v[0], domain.v[1], exact)
  const out: FaceSample[] = []
  for (const a of us) {
    for (const b of vs) {
      const { p, du, dv } = surfaceFrame(s, a.t, b.t)
      out.push({ p, n: cross3(du, dv), w: a.w * b.w })
    }
  }
  return out
}

/**
 * Where ISOLINES' lines cross a range of a turn (sweeps/d01, d02): a whole
 * turn's `count` from its start (ACIS's seam); a part of one, max(1,
 * round(count·span/2π)) spread inside it, its ends left out as edges run
 * there — whatever made the face.
 */
export function turnIsolines(
  range: readonly [number, number],
  count: number
): number[] {
  if (count <= 0) return []
  const [a, b] = range
  const span = Math.abs(b - a)
  if (span < 2 * Math.PI - 1e-12) {
    // Half up: 135° at 4 draws two (d01); the guard keeps 1.5 from rounding down.
    const n = Math.round((count * span) / (2 * Math.PI) + 1e-9)
    return spreadIsolines(range, Math.max(1, n))
  }
  const step = (2 * Math.PI) / count
  return Array.from(
    { length: count },
    (_, k) => a + Math.sign(b - a) * k * step
  )
}

/**
 * Where ISOLINES' lines cross a spline surface's parameter (sweeps/d02,
 * d03): the range split in max(1, count − 3) equal parts, a line at each
 * inner split, and at its start (the seam) when the direction is closed.
 */
export function splitIsolines(
  range: readonly [number, number],
  count: number,
  closed: boolean
): number[] {
  if (count <= 0) return []
  const [a, b] = range
  const parts = Math.max(1, count - 3)
  const out: number[] = []
  for (let k = closed ? 0 : 1; k < parts; k++) {
    out.push(a + ((b - a) * k) / parts)
  }
  return out
}

/** The parameters spread evenly inside a range, `count` of them, its ends left out. */
export function spreadIsolines(
  range: readonly [number, number],
  count: number
): number[] {
  const [a, b] = range
  return Array.from(
    { length: count },
    (_, k) => a + ((b - a) * (k + 1)) / (count + 1)
  )
}
