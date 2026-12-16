import fc from "fast-check"
import { afterEach, describe, expect, it, vi } from "vitest"

import { eulerHolds } from "../../test/breps"
import { SOLIDS_TIME_LIMIT, withTimeLimit } from "../../test/timeLimit"

import { Vec3, length3, normalize3, sub3 } from "./Vec3"
import {
  Brep,
  BrepSurface,
  boxBrep,
  brepIsClosed,
  brepMapped,
  brepOpening,
  brepVolume,
  roundBrep,
  sphereBrep,
  torusBrep,
} from "./solids"
import { brepMoments } from "./massProperties"
import { SolidBooleanError, brepBoolean } from "./solidBooleans"
import { brepSection, brepSliced } from "./solidEdits"
import { facesArea } from "./planarRegions"
import { marchedMeeting } from "./surfaceMeetings"
import { SpaceCurve, spaceTrace, surfacesMeet } from "./intersections"
import { curveTrace, traceMeetings, traceNearest } from "./brepCurves"
import { surfaceLevel } from "./surfaces"
import { Curved, surfaceFrame } from "./faceDomains"
import { bsplineDomain, bsplinePoint } from "./nurbs"
import { LoftSection, loftBrep } from "./lofts"
import { extrusionBrep, revolutionBrep } from "./sweeps"
import { MODEL_TOLERANCE } from "./planarCurves"
import { gaussRule } from "./quadrature"

// WHY: each test builds solids whose meetings are marched and measured, a
// few seconds alone; under the gate's coverage, beside every other file, one
// took past the default 30 s (i30, 4.6 s alone).
vi.setConfig({ testTimeout: 90_000 })

const X: Vec3 = { x: 1, y: 0, z: 0 }
const Y: Vec3 = { x: 0, y: 1, z: 0 }
const Z: Vec3 = { x: 0, y: 0, z: 1 }

/**
 * A number spread evenly over `[min, max]`, not by its bits as `fc.double`
 * draws, near 0 most runs; `noBias`, as `fc.integer` draws one in seven within
 * a thousandth of its ends.
 */
const within = (min: number, max: number) =>
  fc
    .noBias(fc.integer({ min: 0, max: 1 << 20 }))
    .map((i) => min + ((max - min) * i) / (1 << 20))

const upright = () => roundBrep({ x: 0, y: 0, z: -10 }, Z, X, 5, 5, 20, 1)
const across = (y: number, r = 3) =>
  roundBrep({ x: -10, y, z: 0 }, X, Y, r, r, 20, 1)

function volumes(a: Brep, b: Brep) {
  const u = brepBoolean("union", a, b)!
  const i = brepBoolean("intersect", a, b)!
  const d = brepBoolean("subtract", a, b)!
  for (const r of [u, i, d]) {
    expect(brepIsClosed(r)).toBe(true)
    expect(eulerHolds(r)).toBe(true)
  }
  return { u: brepVolume(u), i: brepVolume(i), d: brepVolume(d) }
}

/** The area two discs of radii `p` and `q` share, their centres `d` apart. */
function lens(p: number, q: number, d: number): number {
  if (!(p > 0 && q > 0) || d >= p + q) return 0
  if (d <= Math.abs(p - q)) return Math.PI * Math.min(p, q) ** 2
  // Clamped: rounding past ±1 gives NaN, and the adaptive rule halves forever.
  const cl = (x: number) => Math.min(1, Math.max(-1, x))
  const a = Math.acos(cl((d * d + p * p - q * q) / (2 * d * p)))
  const b = Math.acos(cl((d * d + q * q - p * p) / (2 * d * q)))
  return p * p * (a - Math.sin(2 * a) / 2) + q * q * (b - Math.sin(2 * b) / 2)
}

/** ∫ f over [a, b], each piece halved while its rule and its halves' differ by more than `tol`. */
function adaptive(f: (x: number) => number, a: number, b: number, tol = 1e-13) {
  const on = (x: number, y: number) =>
    gaussRule(x, y).reduce((s, { t, w }) => s + w * f(t), 0)
  const piece = (
    x: number,
    y: number,
    whole: number,
    depth: number
  ): number => {
    const m = (x + y) / 2
    const left = on(x, m)
    const right = on(m, y)
    if (Math.abs(left + right - whole) <= tol || depth > 40) return left + right
    return piece(x, m, left, depth + 1) + piece(m, y, right, depth + 1)
  }
  return piece(a, b, on(a, b), 0)
}

/**
 * What a torus of radii `R` and `r` about Z shares with a bar of radius `q`
 * along Y through `(cx, ·, cz)`, `y` within ±`L`: across Z, the run of `y`
 * in both over each `x` of the bar's chord, cut where the tube's walls and
 * the bar's ends cross it, and those cuts' heights found by bisection.
 */
function torusBarShared(
  R: number,
  r: number,
  cx: number,
  cz: number,
  q: number,
  L: number
): number {
  const walls = (z: number) => {
    const h = Math.sqrt(Math.max(0, r * r - z * z))
    const w = Math.sqrt(Math.max(0, q * q - (z - cz) ** 2))
    const lo = R - h
    const hi = R + h
    const ends = [hi, lo].map((k) => Math.sqrt(Math.max(0, k * k - L * L)))
    return { lo, hi, x0: cx - w, x1: cx + w, cuts: [lo, hi, ...ends] }
  }
  const slice = (z: number) => {
    const { lo, hi, x0, x1, cuts } = walls(z)
    const run = (x: number) => {
      const out = Math.min(Math.sqrt(Math.max(0, hi * hi - x * x)), L)
      const into = Math.sqrt(Math.max(0, lo * lo - x * x))
      return 2 * Math.max(0, out - into)
    }
    const xs = [x0, x1, ...cuts.filter((k) => k > x0 && k < x1)].sort(
      (a, b) => a - b
    )
    let sum = 0
    for (let i = 1; i < xs.length; i++) {
      sum += adaptive(run, xs[i - 1], xs[i], 1e-14)
    }
    return sum
  }
  const z0 = Math.max(-r, cz - q)
  const z1 = Math.min(r, cz + q)
  const sides = (z: number) => {
    const { x0, x1, cuts } = walls(z)
    return cuts.flatMap((k) => [k > x0, k > x1])
  }
  const zs = [z0, z1]
  if (z0 < 0 && z1 > 0) zs.push(0)
  const steps = 400
  for (let i = 1; i <= steps; i++) {
    const a0 = z0 + ((z1 - z0) * (i - 1)) / steps
    const b0 = z0 + ((z1 - z0) * i) / steps
    const before = sides(a0)
    const after = sides(b0)
    before.forEach((side, j) => {
      if (side === after[j]) return
      let [a, b] = [a0, b0]
      for (let k = 0; k < 80; k++) {
        const m = (a + b) / 2
        if (sides(m)[j] === side) a = m
        else b = m
      }
      zs.push((a + b) / 2)
    })
  }
  zs.sort((a, b) => a - b)
  let sum = 0
  for (let i = 1; i < zs.length; i++) {
    if (zs[i] > zs[i - 1]) sum += adaptive(slice, zs[i - 1], zs[i], 1e-13)
  }
  return sum
}

/**
 * What a cone of radius `r` and height `h` on Z shares with a ball of radius
 * `rho` at `c` on the XZ plane: its sections across Z, the lens of the
 * cone's disc and the ball's, over `z = c.z + ρ sin θ` (the ball's poles no
 * square-root ends then).
 */
function ballConeShared(r: number, h: number, rho: number, c: Vec3): number {
  return adaptive(
    (theta) => {
      const z = c.z + rho * Math.sin(theta)
      if (z <= 0 || z >= h) return 0
      return (
        lens((r * (h - z)) / h, rho * Math.cos(theta), c.x) *
        rho *
        Math.cos(theta)
      )
    },
    -Math.PI / 2,
    Math.PI / 2
  )
}

/** A turn by `angle` about `axis`, by Rodrigues' formula. */
function rotation(angle: number, axis: Vec3): (p: Vec3) => Vec3 {
  const n = normalize3(axis)!
  const c = Math.cos(angle)
  const s = Math.sin(angle)
  return (p) => {
    const d = (p.x * n.x + p.y * n.y + p.z * n.z) * (1 - c)
    return {
      x: p.x * c + (n.y * p.z - n.z * p.y) * s + n.x * d,
      y: p.y * c + (n.z * p.x - n.x * p.z) * s + n.y * d,
      z: p.z * c + (n.x * p.y - n.y * p.x) * s + n.z * d,
    }
  }
}

function circle(z: number, r: number): LoftSection {
  return {
    kind: "ellipse",
    center: { x: 0, y: 0, z },
    majorAxis: { x: r, y: 0, z: 0 },
    minorAxis: { x: 0, y: r, z: 0 },
  }
}

const loft = () =>
  loftBrep([circle(0, 10), circle(20, 5), circle(40, 10)], {
    law: "smooth",
    noTwist: true,
    alignDirection: true,
    simplify: true,
  }).brep!

describe("the general meeting of two surfaces (phase 7d)", () => {
  it("is a C1 cubic of double knots on both surfaces, as ACIS keeps it (ssi/i01's MPDUMP)", () => {
    const a = upright().faces.find((f) => f.surface.kind === "cylinder")!
    const b = across(1.5).faces.find((f) => f.surface.kind === "cylinder")!
    const box = {
      min: { x: -5, y: -5, z: -3 },
      max: { x: 5, y: 5, z: 3 },
    }
    const met = marchedMeeting(a.surface, b.surface, box, MODEL_TOLERANCE)
    if (typeof met === "string") throw new Error(met)
    expect(met).toHaveLength(2)
    for (const { curve, closed } of met) {
      expect(closed).toBe(true)
      expect(curve.degree).toBe(3)
      expect(curve.weights).toBeUndefined()
      const inner = curve.knots.slice(4, -4)
      for (let k = 0; k < inner.length; k += 2) {
        expect(inner[k + 1]).toBe(inner[k])
      }
      const { start, end } = bsplineDomain(curve)
      for (let i = 0; i <= 400; i++) {
        const p = bsplinePoint(curve, start + ((end - start) * i) / 400)
        expect(Math.abs(surfaceLevel(a.surface, p).value)).toBeLessThan(
          MODEL_TOLERANCE
        )
        expect(Math.abs(surfaceLevel(b.surface, p).value)).toBeLessThan(
          MODEL_TOLERANCE
        )
      }
    }
  })

  it("combines two cylinders whose axes miss (ssi/i01, i02, i20)", () => {
    // WHY these and not MASSPROP's 1882.6729, 253.6307, 1317.1780: the
    // exact overlap, ∫ 2√(25 − y²) · 2√(9 − (y − 1.5)²) dy, as MPDUMP's B-rep
    // volumes give it (1882.6607175798, 253.6222867010, 1317.1740401193):
    // MASSPROP integrates a face bounded by ACIS's fitted curve roughly, as
    // with k05.
    const { u, i, d } = volumes(upright(), across(1.5))
    expect(u).toBeCloseTo(1882.6607177, 6)
    expect(i).toBeCloseTo(253.6222868, 6)
    expect(d).toBeCloseTo(1317.17404, 5)
  })

  it("combines a cylinder crossing another askew (ssi/i03, i04)", () => {
    const slant = normalize3({ x: 20, y: 0, z: 8 })!
    const tilted = roundBrep(
      { x: -10, y: 1.5, z: -4 },
      slant,
      Y,
      3,
      3,
      Math.sqrt(464),
      1
    )
    // WHY not MPDUMP's 1906.6845365 and 273.1595526: the overlap is i01's
    // over the axis' slope, 253.6222868 / (20 / √464), exactly; ACIS's
    // fitted curve leaves its B-rep 2e-5 off.
    const { u, i } = volumes(upright(), tilted)
    expect(i).toBeCloseTo(273.1595626, 6)
    expect(u).toBeCloseTo(1906.6845553, 6)
  })

  it("combines a cone and a cylinder (ssi/i05, i06)", () => {
    const cone = roundBrep({ x: 0, y: 0, z: 0 }, Z, X, 6, 6, 12, 0)
    const bar = roundBrep({ x: -10, y: 1, z: 4 }, X, Y, 2, 2, 20, 1)
    // The overlap integrated round the bar's section, 93.5667469; MPDUMP
    // 610.1500003 and 358.8226035.
    const { u, d } = volumes(cone, bar)
    expect(u).toBeCloseTo(610.1500075, 6)
    expect(d).toBeCloseTo(358.8225952, 6)
  })

  it("takes a cylinder through a torus' tube twice, four loops (ssi/i24)", () => {
    const torus = torusBrep({ x: 0, y: 0, z: 0 }, Z, X, 10, 3)
    const rod = roundBrep({ x: -15, y: 0, z: 0 }, X, Y, 2, 2, 30, 1)
    const r = brepBoolean("subtract", torus, rod)!
    expect(brepIsClosed(r)).toBe(true)
    // MPDUMP 1633.8504030.
    expect(brepVolume(r)).toBeCloseTo(1633.8504028, 6)
  })

  it("cuts loops that touch where the surfaces do (ssi/i26: a cylinder tangent inside another)", () => {
    // The overlap with the axis 2 off, 3 + 2 = 5: the curve is a figure
    // of eight whose loops touch at (0, 5, 0), exactly 1896.5365756;
    // MPDUMP 1896.5365738.
    const r = brepBoolean("union", upright(), across(2))!
    expect(brepIsClosed(r)).toBe(true)
    expect(brepVolume(r)).toBeCloseTo(1896.5365756, 6)
    expect(
      r.vertices.some((v) => Math.abs(v.y - 5) < 1e-6 && Math.abs(v.x) < 1e-6)
    ).toBe(true)
  })

  it("unites solids touching at a point of two curved faces (ssi/i19, i22)", () => {
    const tangent = brepBoolean("union", upright(), across(8))!
    expect(brepVolume(tangent)).toBeCloseTo(Math.PI * (25 + 9) * 20, 6)
    const ball = brepBoolean(
      "union",
      upright(),
      sphereBrep({ x: 0, y: 8, z: 0 }, Z, X, 3)
    )!
    expect(brepVolume(ball)).toBeCloseTo(500 * Math.PI + 36 * Math.PI, 6)
  })

  it("slices and sections a torus askew (ssi/i07, i08)", () => {
    const torus = torusBrep({ x: 0, y: 0, z: 0 }, Z, X, 10, 3)
    const plane = {
      origin: { x: 0, y: 0, z: 1 },
      normal: normalize3({ x: 0, y: 0.5, z: 0.8660254 })!,
    }
    const { front, back } = brepSliced(torus, plane)
    expect(brepIsClosed(front!) && brepIsClosed(back!)).toBe(true)
    // MPDUMP 785.6066501 and 990.9221421; together 2π² · 10 · 9.
    expect(brepVolume(front!)).toBeCloseTo(785.60665, 5)
    expect(brepVolume(back!)).toBeCloseTo(990.92214, 5)
    expect(brepVolume(front!) + brepVolume(back!)).toBeCloseTo(
      2 * Math.PI ** 2 * 90,
      6
    )
    // WHY not AREA's 120.4603: the section integrated across the plane,
    // 120.4580632; ACIS's region is bounded by its fitted curves.
    const section = brepSection(torus, plane)!
    expect(facesArea(section.faces)).toBeCloseTo(120.4580632, 6)
  })

  it("combines a loft's NURBS face with a bar across its seam (ssi/i15, i16)", () => {
    const solid = loft()
    const bar = roundBrep({ x: -15, y: 0, z: 20 }, X, Y, 3, 3, 30, 1)
    // MPDUMP 6441.5225846 and 5593.2925678; the bar's hole crosses the
    // loft's seam (i15), its parameters taken round.
    const { u, d } = volumes(solid, bar)
    expect(u).toBeCloseTo(6441.5225842, 6)
    expect(d).toBeCloseTo(5593.2925678, 6)
  })

  it("slices and sections a loft's NURBS face, and stands it on a box (ssi/i17, i18, i21)", () => {
    const solid = loft()
    const plane = {
      origin: { x: 0, y: 0, z: 20 },
      normal: normalize3({ x: 0, y: 0.4, z: 1 })!,
    }
    const { front, back } = brepSliced(solid, plane)
    // MPDUMP 2932.1531434 each: halves turned onto each other.
    expect(brepVolume(front!)).toBeCloseTo(2932.1531434, 5)
    expect(brepVolume(back!)).toBeCloseTo(2932.1531434, 5)
    // WHY not AREA's 85.5216: the loft is turned round its axis, so the
    // section is ∫ 2√(r(z)² − y²) dy · √1.16 with r(z) its Hermite meridian,
    // 85.4521112; ACIS's region is bounded by its fitted curves.
    expect(facesArea(brepSection(solid, plane)!.faces)).toBeCloseTo(
      85.4521112,
      6
    )
    // Standing on a box's top: the meeting is the loft's own rim.
    const stand = boxBrep(
      { x: -20, y: -20, z: -10 },
      { x: 40, y: 0, z: 0 },
      { x: 0, y: 40, z: 0 },
      { x: 0, y: 0, z: 10 }
    )
    const both = brepBoolean("union", solid, stand)!
    expect(brepIsClosed(both)).toBe(true)
    expect(brepVolume(both)).toBeCloseTo(5864.3062867 + 16000, 6)
  })

  it("unites a cylinder tangent to a box's sides along its edges as ACIS does (union/s04, ssi/i32)", () => {
    // The cut leaves the box's side at its top edge tangent to it: which way
    // it turns there is the chord's to say, not the tangent's.
    const box = boxBrep(
      { x: 0, y: 0, z: 0 },
      { x: 10, y: 0, z: 0 },
      { x: 0, y: 10, z: 0 },
      { x: 0, y: 0, z: 10 }
    )
    const rod = roundBrep({ x: 5, y: 5, z: 10 }, X, Y, 5, 5, 10, 1)
    const u = brepBoolean("union", box, rod)!
    // MPDUMP: 1589.0486225480863, V11 E17 F9 in one shell.
    expect(brepVolume(u)).toBeCloseTo(1589.0486225480863, 9)
    expect([u.vertices.length, u.edges.length, u.faces.length]).toEqual([
      11, 17, 9,
    ])
    const { i, d } = volumes(box, rod)
    // Half the rod's 5 inside the box: 25π / 2 · 5.
    expect(i).toBeCloseTo((125 * Math.PI) / 2, 9)
    expect(d).toBeCloseTo(1000 - (125 * Math.PI) / 2, 9)
  })

  it("unites a cylinder standing on an extruded spline circle, a face of each where they lie on each other (ssi/i35)", () => {
    const w = Math.SQRT1_2
    const circle = {
      degree: 2,
      knots: [0, 0, 0, 0.25, 0.25, 0.5, 0.5, 0.75, 0.75, 1, 1, 1],
      controlPoints: [
        { x: 5, y: 0, z: 0 },
        { x: 5, y: 5, z: 0 },
        { x: 0, y: 5, z: 0 },
        { x: -5, y: 5, z: 0 },
        { x: -5, y: 0, z: 0 },
        { x: -5, y: -5, z: 0 },
        { x: 0, y: -5, z: 0 },
        { x: 5, y: -5, z: 0 },
        { x: 5, y: 0, z: 0 },
      ],
      weights: [1, w, 1, w, 1, w, 1, w, 1],
    }
    const prism = extrusionBrep(
      {
        axes: { x: X, y: Y, z: Z },
        elevation: 0,
        faces: [
          { loops: [[{ kind: "spline", curve: circle, from: 0, to: 1 }]] },
        ],
      },
      { x: 0, y: 0, z: 10 }
    )!
    const rod = roundBrep({ x: 0, y: 0, z: 5 }, Z, X, 5, 5, 10, 1)
    const u = brepBoolean("union", rod, prism)!
    // MPDUMP 1178.0972451881603 (its fitted curves'): 25π · 15 exactly. The
    // cylinder's face from 5 up, the extrusion's below, as ACIS keeps them.
    expect(brepVolume(u)).toBeCloseTo(375 * Math.PI, 9)
    expect(u.faces.map((f) => f.surface.kind).sort()).toEqual([
      "cylinder",
      "extrusion",
      "plane",
      "plane",
    ])
    const { i, d } = volumes(rod, prism)
    expect(i).toBeCloseTo(125 * Math.PI, 9)
    expect(d).toBeCloseTo(125 * Math.PI, 9)
  })

  it("marches through a ball's poles and a cone's apex, cut there as ACIS cuts them (ssi/i36–i39)", () => {
    // Exact, by an integral of their own over the rod's disc: the ball's
    // ∫∫ 2√(25 − ρ²), the cone's ∫∫ 10(1 − ρ/5). WHY these and not MPDUMP's
    // (173.8949730, 349.7038026, 68.7748172, 193.0245706): its fitted curves.
    const ball = sphereBrep({ x: 0, y: 0, z: 0 }, Z, X, 5)
    const rod = roundBrep({ x: 3, y: 0, z: -10 }, Z, X, 3, 3, 20, 1)
    const cone = roundBrep({ x: 0, y: 0, z: 0 }, Z, X, 5, 5, 10, 0)
    const bar = roundBrep({ x: 2, y: 0, z: -1 }, Z, X, 2, 2, 12, 1)
    const count = (r: Brep) => [
      r.vertices.length,
      r.edges.length,
      r.faces.length,
    ]
    for (const [a, b, i, d, both, less] of [
      // i36, i37: two edges from pole to pole, V2 E2 F2 each.
      [ball, rod, 173.894973093, 349.703802505, [2, 2, 2], [2, 2, 2]],
      // i38, i39: one closed edge whose vertex is the apex, V2 E2 F3 and V3 E3 F3.
      [cone, bar, 68.774817255, 193.024570544, [2, 2, 3], [3, 3, 3]],
    ] as const) {
      const common = brepBoolean("intersect", a, b)!
      const rest = brepBoolean("subtract", a, b)!
      for (const r of [common, rest]) {
        expect(brepIsClosed(r)).toBe(true)
        expect(eulerHolds(r)).toBe(true)
      }
      expect(brepVolume(common)).toBeCloseTo(i, 7)
      expect(brepVolume(rest)).toBeCloseTo(d, 7)
      expect(count(common)).toEqual(both)
      expect(count(rest)).toEqual(less)
    }
    // A thin rod through both poles meets the ball in two loops, each
    // through one pole: taken out, the ball's face keeps both holes (each
    // read as an outline round its pole, the whole sphere twice).
    const thin = roundBrep({ x: 0.75, y: 0, z: -10 }, Z, X, 0.75, 0.75, 20, 1)
    const v = volumes(ball, thin)
    expect(v.i).toBeCloseTo(17.3694105, 6)
    expect(v.d).toBeCloseTo((500 / 3) * Math.PI - 17.3694105, 6)
  })

  it("measures a turned ball's segment whose top comes near its pole about its own latitudes (a second reading's finding)", () => {
    // Its arc from the south pole up to latitude t, the top flat, turned
    // round the axis: π(25h − h³/3 + 250/3) whole, h = 5 sin t. WHY: about
    // another axis its domain, the old one's latitudes, left a whole ball
    // out (500π/3 short).
    const O: Vec3 = { x: 0, y: 0, z: 0 }
    for (const [t, turn] of [
      [1.396, 2 * Math.PI],
      [1.0, Math.PI / 2],
      [1.55, Math.PI],
    ]) {
      const h = 5 * Math.sin(t)
      const c = 5 * Math.cos(t)
      const segment = revolutionBrep(
        {
          axes: { x: X, y: Y, z: Z },
          elevation: 0,
          faces: [
            {
              loops: [
                [
                  {
                    kind: "arc",
                    center: { x: 0, y: 0 },
                    radius: 5,
                    startAngle: -Math.PI / 2,
                    sweep: t + Math.PI / 2,
                  },
                  { kind: "line", start: { x: c, y: h }, end: { x: 0, y: h } },
                  { kind: "line", start: { x: 0, y: h }, end: { x: 0, y: -5 } },
                ],
              ],
            },
          ],
        },
        O,
        Y,
        X,
        0,
        turn
      )!
      const whole = Math.PI * (25 * h - h ** 3 / 3 + 250 / 3)
      expect(brepVolume(segment)).toBeCloseTo((whole * turn) / (2 * Math.PI), 7)
    }
  })

  it("combines a ball tangent at a cone's apex to one of its rulings, either first, exact (ssi/i52–i55)", () => {
    // MASSPROP 2.5133, 0.8π exactly, what they share; the union and the
    // cone less the ball, 306.1182 and 259.2861, ACIS's 1e-3 off. WHY:
    // refused before, the meeting's loop crossing itself where the surfaces
    // touch at the apex, a pass through that node either side of the loop's
    // start put there twice (a loop of no size), and first, nodes all along
    // the two branches leaving the apex (minutes).
    const cone = roundBrep({ x: 0, y: 0, z: 0 }, Z, X, 5, 5, 10, 0)
    const ball = sphereBrep({ x: 2, y: 0, z: 9 }, Z, X, Math.sqrt(5))
    const shared = 0.8 * Math.PI
    const vc = (250 * Math.PI) / 3
    const vb = (4 * Math.PI * 5 ** 1.5) / 3
    const started = performance.now()
    for (const [a, b, va] of [
      [cone, ball, vc],
      [ball, cone, vb],
    ] as const) {
      const measured = (op: "union" | "intersect" | "subtract") => {
        const r = brepBoolean(op, a, b)!
        expect(brepIsClosed(r)).toBe(true)
        expect(eulerHolds(r)).toBe(true)
        return brepVolume(r)
      }
      expect(measured("intersect")).toBeCloseTo(shared, 9)
      expect(measured("union")).toBeCloseTo(vc + vb - shared, 9)
      expect(measured("subtract")).toBeCloseTo(va - shared, 9)
    }
    // WHY 15 s: 0.6 s alone; under the gate's coverage with every worker
    // busy several times that, and minutes is what it guards against.
    expect(performance.now() - started).toBeLessThan(15_000)
  })

  it("makes a ball tangent at another cone's apex exact or refuses it, never a wrong figure (the 7d-8's sweep)", () => {
    // Cones of radius r and height h, balls of radius ρ centred at
    // (ρh/L, 0, h − ρr/L), L = √(r² + h²): through the apex, tangent there
    // to the ruling along +X. Each figure against what they share by
    // sections across Z, the lens of two discs. WHY: of 100 such pairs, 19
    // were combined, 11 of them off vol(A ∪ B) = vol(A) + vol(B) − vol(A ∩ B)
    // by up to 2.3e-6, closed and Euler's: a node the march found 3.8e-4
    // from the apex put on the loop in its place (the third), the ball's
    // face measured with its loop passing its pole at a sine of 0.34 (the
    // first), or nearly tangent to the cone all round (the second). The
    // third and fourth, refused in the 7d-8 (the ball's face 1e-6 off, or a
    // sliver of the cone between the cusp's branches with no point inside),
    // are made since the 7d-9 (the cusp's axis and spline in `faceRegions.ts`,
    // and `withNodes`); the sixth's union 1.1e-8 off without the spline; the
    // fifth is still refused.
    for (const [r, h, rho, made] of [
      [4.646365927532315, 10.715893670450896, 2.551579798804596, true],
      [4.342469602357596, 7.222558373585343, 0.5285869643557817, true],
      [3.368253424298018, 11.641341783106327, 2.465769012225792, true],
      [3.029332894133404, 9.735867601353675, 1.3544911599019542, true],
      [5.073220730759203, 10.104587087407708, 1.5656550872372463, false],
      [4.016319229267538, 6.645957929547876, 3.827056991169229, true],
    ] as const) {
      const L = Math.hypot(r, h)
      const c = { x: (rho * h) / L, y: 0, z: h - (rho * r) / L }
      const cone = roundBrep({ x: 0, y: 0, z: 0 }, Z, X, r, r, h, 0)
      const ball = sphereBrep(c, Z, X, rho)
      const shared = ballConeShared(r, h, rho, c)
      const vc = (Math.PI * r * r * h) / 3
      const vb = (4 * Math.PI * rho ** 3) / 3
      for (const [a, b, va] of [
        [cone, ball, vc],
        [ball, cone, vb],
      ] as const) {
        const measured = (op: "union" | "intersect" | "subtract") => {
          const result = brepBoolean(op, a, b)!
          expect(brepIsClosed(result)).toBe(true)
          expect(eulerHolds(result)).toBe(true)
          return brepVolume(result)
        }
        if (!made) {
          expect(() => measured("union")).toThrow(SolidBooleanError)
          continue
        }
        expect(measured("intersect")).toBeCloseTo(shared, 9)
        expect(measured("union")).toBeCloseTo(vc + vb - shared, 8)
        expect(measured("subtract")).toBeCloseTo(va - shared, 8)
      }
    }
  })

  it("combines a ball tangent at a cone's apex turned and at x1,000, every boolean exact, the loop's corner there no node (the 7d-13's)", () => {
    // WHY: the loop leaves the apex along one ruling either way, its two
    // branches within the fit of each other for a way, and pairs of their
    // spans were found as dozens of nodes: past `MAX_NODES` the meeting
    // was refused, turned 0.7 about (1, 2, 3) or at x1,000, though those
    // corners are dropped as no node a step later. Exact once they are not
    // counted.
    const [r, h, rho] = [
      5.079288729466498, 6.693224983289838, 3.109488992486149,
    ]
    const L = Math.hypot(r, h)
    const c = { x: (rho * h) / L, y: 0, z: h - (rho * r) / L }
    const shared = ballConeShared(r, h, rho, c)
    const vc = (Math.PI * r * r * h) / 3
    const vb = (4 * Math.PI * rho ** 3) / 3
    const turn = rotation(0.7, { x: 1, y: 2, z: 3 })
    for (const [k, place, dir] of [
      [1, turn, turn],
      [
        1000,
        (p: Vec3) => ({ x: 1000 * p.x, y: 1000 * p.y, z: 1000 * p.z }),
        (d: Vec3) => d,
      ],
    ] as const) {
      const placed = (s: Brep) => brepMapped(s, place, dir, false, k)
      const cone = placed(roundBrep({ x: 0, y: 0, z: 0 }, Z, X, r, r, h, 0))
      const ball = placed(sphereBrep(c, Z, X, rho))
      const k3 = k * k * k
      for (const [a, b, va] of [
        [cone, ball, vc],
        [ball, cone, vb],
      ] as const) {
        const measured = (op: "union" | "intersect" | "subtract") => {
          const result = brepBoolean(op, a, b)!
          expect(brepIsClosed(result)).toBe(true)
          return brepVolume(result) / k3
        }
        expect(measured("intersect")).toBeCloseTo(shared, 9)
        expect(measured("union")).toBeCloseTo(vc + vb - shared, 9)
        expect(measured("subtract")).toBeCloseTo(va - shared, 9)
      }
    }
  })

  it("combines a ball tangent at a cone's apex 1e5 from the origin, every boolean exact, its loop's cut beside its seam no stretch (the 7d-13's)", () => {
    // WHY: the loop's one cut, the apex, fell a hair along from its seam,
    // and split there it left a part shorter than the tolerance, its ends
    // one vertex: taken for the apex's point, it cut the ball's face both
    // ways and no assembly closed it (the union, refused).
    const [r, h, rho] = [
      4.862392425537109, 9.006580352783203, 3.1913700103759766,
    ]
    const L = Math.hypot(r, h)
    const c = { x: (rho * h) / L, y: 0, z: h - (rho * r) / L }
    const shared = ballConeShared(r, h, rho, c)
    const vc = (Math.PI * r * r * h) / 3
    const vb = (4 * Math.PI * rho ** 3) / 3
    const placed = (s: Brep) =>
      brepMapped(
        s,
        (p) => ({ x: p.x + 0.83e5, y: p.y - 0.61e5, z: p.z + 0.37e5 }),
        (d) => d,
        false
      )
    const cone = placed(roundBrep({ x: 0, y: 0, z: 0 }, Z, X, r, r, h, 0))
    const ball = placed(sphereBrep(c, Z, X, rho))
    for (const [a, b, va] of [
      [cone, ball, vc],
      [ball, cone, vb],
    ] as const) {
      const measured = (op: "union" | "intersect" | "subtract") => {
        const result = brepBoolean(op, a, b)!
        expect(brepIsClosed(result)).toBe(true)
        return brepVolume(result)
      }
      expect(measured("intersect")).toBeCloseTo(shared, 9)
      expect(measured("union")).toBeCloseTo(vc + vb - shared, 9)
      expect(measured("subtract")).toBeCloseTo(va - shared, 9)
    }
  })

  it("combines a ball whose pole lies on the apex of a cone aslant its axis, either first, in seven placements, exact (the 7d-13's second reading)", () => {
    // WHY: the apex on the ball's pole folded both surfaces' parameters at
    // one point, and the search for loops refused every boolean; marched on
    // the ball turned about another axis, the same meeting, exact.
    const rho = 5
    const ball = sphereBrep({ x: 0, y: 0, z: rho }, Z, X, rho)
    for (const [slope, tilt] of [
      [0.3, 1e-3],
      [0.3, 0.5],
      [0.6, 0.4],
      [0.15, 1.3],
    ] as const) {
      // A cone long enough that the ball ends inside it: what they share is
      // the ball's chords from the pole within the cone, (2ρ cos γ)³ / 3 a
      // unit of solid angle, γ from the ball's axis.
      const a = { x: Math.sin(tilt), y: 0, z: Math.cos(tilt) }
      const e = { x: Math.cos(tilt), y: 0, z: -Math.sin(tilt) }
      let shared = 0
      const n = 256
      for (const { t, w } of gaussRule(0, slope, 24)) {
        for (let k = 0; k < n; k++) {
          const turn = (2 * Math.PI * k) / n
          const up = Math.cos(t) * a.z + Math.sin(t) * Math.cos(turn) * e.z
          shared +=
            (w * 2 * Math.PI * Math.sin(t) * (2 * rho * up) ** 3) / (3 * n)
        }
      }
      const h = 40
      const r = h * Math.tan(slope)
      const cone = roundBrep(
        { x: h * a.x, y: 0, z: h * a.z },
        { x: -a.x, y: 0, z: -a.z },
        { x: 0, y: 1, z: 0 },
        r,
        r,
        h,
        0
      )
      const vb = (4 * Math.PI * rho ** 3) / 3
      const vc = (Math.PI * r * r * h) / 3
      const turn = rotation(1.1, { x: 1, y: 2, z: 3 })
      const mirror = (p: Vec3) => turn({ x: p.x, y: -p.y, z: p.z })
      for (const [place, dir, reflects, k] of [
        [(p: Vec3) => p, (d: Vec3) => d, false, 1],
        [turn, turn, false, 1],
        [mirror, mirror, true, 1],
        [
          (p: Vec3) => ({ x: 0.01 * p.x, y: 0.01 * p.y, z: 0.01 * p.z }),
          (d: Vec3) => d,
          false,
          0.01,
        ],
        [
          (p: Vec3) => ({ x: 1000 * p.x, y: 1000 * p.y, z: 1000 * p.z }),
          (d: Vec3) => d,
          false,
          1000,
        ],
        [
          (p: Vec3) => {
            const q = turn(p)
            return { x: q.x + 1e4, y: q.y - 7e3, z: q.z + 4e3 }
          },
          turn,
          false,
          1,
        ],
        [
          (p: Vec3) => {
            const q = turn(p)
            return { x: q.x + 1e5, y: q.y - 7e4, z: q.z + 4e4 }
          },
          turn,
          false,
          1,
        ],
      ] as const) {
        const placed = (s: Brep) => brepMapped(s, place, dir, reflects, k)
        const [b, c] = [placed(ball), placed(cone)]
        const k3 = k * k * k
        const measured = (
          op: "union" | "intersect" | "subtract",
          x: Brep,
          y: Brep
        ) => {
          const result = brepBoolean(op, x, y)!
          expect(brepIsClosed(result)).toBe(true)
          return brepVolume(result) / k3
        }
        for (const [x, y] of [
          [b, c],
          [c, b],
        ]) {
          expect(measured("union", x, y)).toBeCloseTo(vb + vc - shared, 8)
          expect(measured("intersect", x, y)).toBeCloseTo(shared, 8)
        }
        expect(measured("subtract", b, c)).toBeCloseTo(vb - shared, 8)
        expect(measured("subtract", c, b)).toBeCloseTo(vc - shared, 8)
      }
    }
    // WHY 240 s: 168 booleans, 23 s alone, several times that under the
    // gate's coverage beside every other file.
  }, 240_000)

  it("combines a ball whose pole lies near the apex of a cone aslant its axis, not on it, exact", () => {
    // WHY: the ball was turned for the march only with the apex on its
    // pole; 1e-6 to 1e-3 off it, inside or beside the ball, the march
    // refused as on it, and every boolean with it.
    const rho = 5
    const center = { x: 0, y: 0, z: rho }
    const ball = sphereBrep(center, Z, X, rho)
    const [slope, tilt] = [0.3, 0.5]
    const a = { x: Math.sin(tilt), y: 0, z: Math.cos(tilt) }
    const e = { x: Math.cos(tilt), y: 0, z: -Math.sin(tilt) }
    const turn = rotation(0.7, { x: 1, y: 2, z: 3 })
    for (const apex of [
      { x: 1e-5, y: 0, z: 0 },
      { x: 1e-3, y: 0, z: 0 },
      { x: 0, y: 0, z: 1e-5 },
    ]) {
      // What they share by rays from the apex: the cube of each chord's
      // reach in the ball, a third, over the cone's solid angle.
      const p = sub3(apex, center)
      const off = p.x * p.x + p.y * p.y + p.z * p.z - rho * rho
      let shared = 0
      for (const { t, w } of gaussRule(0, slope, 48)) {
        for (const { t: f, w: wf } of gaussRule(0, 2 * Math.PI, 128)) {
          const [c, s] = [Math.cos(t), Math.sin(t) * Math.cos(f)]
          const d = {
            x: c * a.x + s * e.x,
            y: Math.sin(t) * Math.sin(f),
            z: c * a.z + s * e.z,
          }
          const b = d.x * p.x + d.y * p.y + d.z * p.z
          const root = Math.sqrt(Math.max(0, b * b - off))
          const [t1, t2] = [Math.max(0, -b - root), Math.max(0, -b + root)]
          shared += (w * wf * Math.sin(t) * (t2 ** 3 - t1 ** 3)) / 3
        }
      }
      const h = 40
      const r = h * Math.tan(slope)
      const cone = roundBrep(
        { x: apex.x + h * a.x, y: 0, z: apex.z + h * a.z },
        { x: -a.x, y: 0, z: -a.z },
        { x: 0, y: 1, z: 0 },
        r,
        r,
        h,
        0
      )
      const vb = (4 * Math.PI * rho ** 3) / 3
      for (const placed of [
        (s: Brep) => s,
        (s: Brep) => brepMapped(s, turn, turn, false, 1),
      ]) {
        const [x, y] = [placed(ball), placed(cone)]
        for (const [op, want] of [
          ["intersect", shared],
          ["subtract", vb - shared],
        ] as const) {
          const made = brepBoolean(op, x, y)!
          expect(brepIsClosed(made)).toBe(true)
          expect(Math.abs(brepVolume(made) - want)).toBeLessThan(5e-10 * want)
        }
      }
    }
  })

  it("makes a bar whose side passes just past a cone's apex exact or refuses it, either first (a second reading's finding)", () => {
    // A bar of 2 at 1.999999 from the axis, the apex 1e-6 inside its side:
    // the bar first, its union, intersection and difference came 9.18e-3
    // off, closed and Euler's (before this session too); the cone first,
    // exact. What they share by sections across Z, the lens of two discs.
    const cone = roundBrep({ x: 0, y: 0, z: 0 }, Z, X, 5, 5, 10, 0)
    const bar = roundBrep({ x: 1.999999, y: 0, z: -1 }, Z, X, 2, 2, 12, 1)
    const shared = adaptive(
      (z) => lens(0.5 * (10 - z), 2, 1.999999),
      0,
      10,
      1e-12
    )
    for (const [a, b, va] of [
      [cone, bar, brepVolume(cone)],
      [bar, cone, brepVolume(bar)],
    ] as const) {
      let made: number[]
      try {
        made = (["intersect", "union", "subtract"] as const).map((op) => {
          const r = brepBoolean(op, a, b)!
          expect(brepIsClosed(r)).toBe(true)
          return brepVolume(r)
        })
      } catch (e) {
        expect(e).toBeInstanceOf(SolidBooleanError)
        continue
      }
      expect(made[0]).toBeCloseTo(shared, 8)
      expect(made[1]).toBeCloseTo(
        brepVolume(cone) + brepVolume(bar) - shared,
        8
      )
      expect(made[2]).toBeCloseTo(va - shared, 8)
    }
  })

  it("combines a level bar whose side passes 3.3e-6 beside a cone's apex, either first, exact (the 7d-8's second reading)", () => {
    // WHY: the meeting is a loop whose tip, by the apex, bends with a radius
    // of 9.5e-7; the march, its turn per step capped even at its shortest,
    // was lost there both ways, and the loop, open with no edge on its ends,
    // was dropped: no intersection, the union and differences as if apart.
    // What they share by sections across Z: the cone's disc beyond the
    // bar's strip, two circular segments.
    const r = 2.3226990401744843
    const h = 8.128236649557948
    const cy = 1.5494743855988806
    const R = 1.549471075925976
    const len = 4 * r + 10
    const cone = roundBrep({ x: 0, y: 0, z: 0 }, Z, X, r, r, h, 0)
    const bar = roundBrep({ x: -len / 2, y: cy, z: h }, X, Y, R, R, len, 1)
    const segment = (rho: number, c: number) =>
      c >= rho
        ? 0
        : rho * rho * Math.acos(c / rho) - c * Math.sqrt(rho * rho - c * c)
    const section = (z: number) => {
      const rho = (r / h) * (h - z)
      const w = Math.sqrt(Math.max(0, R * R - (z - h) ** 2))
      return segment(rho, cy - w) - segment(rho, cy + w)
    }
    const shared =
      adaptive(section, h - R, h - 1e-4, 1e-15) +
      adaptive(section, h - 1e-4, h, 1e-15)
    for (const [a, b, va] of [
      [cone, bar, brepVolume(cone)],
      [bar, cone, brepVolume(bar)],
    ] as const) {
      const measured = (op: "union" | "intersect" | "subtract") => {
        const result = brepBoolean(op, a, b)!
        expect(brepIsClosed(result)).toBe(true)
        expect(eulerHolds(result)).toBe(true)
        return brepVolume(result)
      }
      expect(measured("intersect")).toBeCloseTo(shared, 11)
      expect(measured("union")).toBeCloseTo(
        brepVolume(cone) + brepVolume(bar) - shared,
        9
      )
      expect(measured("subtract")).toBeCloseTo(va - shared, 9)
    }
  })

  it("combines a cone whose apex pokes 2.5e-6 through a level bar's side as touching there, either first", () => {
    // The loop round the cone's tip is within ten tolerances all round, a
    // point of contact: refused while it was a curve (no point of its
    // patches clear of the other's boundary). What they share, 8e-18.
    const r = 3.399558291770518
    const h = 10.094745835289359
    const R = 2.7028886161744596
    const d = R - 2.503965689244785e-6
    const beta = 1.4472041249693173
    const len = 4 * r + 10
    const cone = roundBrep({ x: 0, y: 0, z: 0 }, Z, X, r, r, h, 0)
    const bar = roundBrep(
      { x: -len / 2, y: d * Math.cos(beta), z: h + d * Math.sin(beta) },
      X,
      Y,
      R,
      R,
      len,
      1
    )
    for (const [a, b] of [
      [cone, bar],
      [bar, cone],
    ] as const) {
      const union = brepBoolean("union", a, b)!
      expect(brepIsClosed(union)).toBe(true)
      expect(brepVolume(union)).toBeCloseTo(
        brepVolume(cone) + brepVolume(bar),
        9
      )
      expect(brepVolume(brepBoolean("subtract", a, b)!)).toBeCloseTo(
        brepVolume(a),
        9
      )
      const shared = brepBoolean("intersect", a, b)
      expect(shared ? brepVolume(shared) : 0).toBeCloseTo(0, 12)
    }
  })

  it("refuses a level bar whose side passes 5.5e-7 past a cone's apex, either first, never as if apart (the 7d-9's second reading)", () => {
    // The march, past the apex's tight turn, closed its loop there through
    // points Newton never settled, 4.7e-5 off the cone, and the stretch off
    // both surfaces was passed over: the cone first, no intersection and the
    // union and difference 1.6e-6 off (they share 1.5948014e-6).
    const cone = roundBrep(
      { x: 0, y: 0, z: 0 },
      Z,
      X,
      3.6507005130697507,
      3.6507005130697507,
      10.005155121926219,
      0
    )
    const bar = roundBrep(
      { x: -12.301401026139501, y: 0.7446790363636573, z: 10.217028201686766 },
      X,
      Y,
      0.7742337599649327,
      0.7742337599649327,
      24.602802052279003,
      1
    )
    for (const [a, b] of [
      [cone, bar],
      [bar, cone],
    ] as const) {
      for (const op of ["intersect", "union", "subtract"] as const) {
        expect(() => brepBoolean(op, a, b)).toThrow(SolidBooleanError)
      }
    }
  })

  it("combines a cone with a slanted rod whose caps' conics reach the cone's other nappe (the 7d-9's second reading)", () => {
    // A plane's conic on the cone runs on past the apex, on the nappe the
    // cone's level does not hold: off both surfaces and outside both faces,
    // passed over. Refused for a while (4ec06491), as a meeting gone wrong.
    // What they share by sections across Z (the second reading's), 2.6127814.
    const cone = roundBrep({ x: 0, y: 0, z: 0 }, Z, X, 2, 2, 4, 0)
    const axis = normalize3({ x: 1, y: 0.2, z: 1 })!
    const across = normalize3({ x: -axis.z, y: 0, z: axis.x })!
    const rod = roundBrep(
      { x: -1, y: 0.3, z: 0.5 },
      axis,
      across,
      0.6,
      0.6,
      5,
      1
    )
    const [i, u, d] = (["intersect", "union", "subtract"] as const).map(
      (op) => {
        const r = brepBoolean(op, cone, rod)!
        expect(brepIsClosed(r)).toBe(true)
        expect(eulerHolds(r)).toBe(true)
        return brepVolume(r)
      }
    )
    expect(i).toBeCloseTo(2.6127813512, 7)
    expect(u).toBeCloseTo(brepVolume(cone) + brepVolume(rod) - i, 9)
    expect(d).toBeCloseTo(brepVolume(cone) - i, 9)
  })

  it("measures a ball cut by two tangent rods about its clearest axis, its cusp no cone's apex (the 7d-9's second reading)", () => {
    // The ball's two loops touch where the rods do, a cusp; about the axis
    // a cusp at an apex sets, the union came 4.3e-8 off. Figures by
    // sections across Z (the second reading's).
    const ball = sphereBrep(
      { x: 0, y: 0, z: 0 },
      { x: 0.9913506512358237, y: 0, z: 0.13123980453470752 },
      { x: 0.13123980453470752, y: 0, z: -0.9913506512358237 },
      2
    )
    const b = roundBrep(
      { x: 0.3862006299634233, y: 0, z: -3 },
      Z,
      X,
      1.164122694823891,
      1.164122694823891,
      6,
      1
    )
    const holed = brepBoolean(
      "subtract",
      ball,
      roundBrep(
        { x: -1.788519993101363, y: 0, z: -3 },
        Z,
        X,
        1.0105979282408952,
        1.0105979282408952,
        6,
        1
      )
    )!
    for (const [op, exact] of [
      ["intersect", 15.094794593002408],
      ["union", 39.49743852254785],
      ["subtract", 13.952866253342947],
    ] as const) {
      const r = brepBoolean(op, holed, b)!
      expect(brepIsClosed(r)).toBe(true)
      expect(brepVolume(r)).toBeCloseTo(exact, 9)
    }
  })

  it("combines a bar tangent inside another's side, 1.5e-9 past, either first, exact (the 7d-9's second reading)", () => {
    // The X bar's side reaches 1.49e-9 past the Z bar's: within the
    // tolerance a node, where the meeting is a neck 4e-5 across. WHY: the Z
    // bar first, the union and difference came 4.4e-5 off, closed and
    // Euler's: Newton's points on the neck left 4.5e-5 of `u`'s turn out of
    // the X bar's side (`touchReach`). What they share by sections across X,
    // the X bar's disc between y = ±w; the same by slices across Y.
    const rb = 1.6086059650829216
    const ra = 1.0209017015512412
    const y0 = 0.5877042650199327
    const zBar = roundBrep(
      { x: 0, y: 0, z: -4.041803403102483 },
      Z,
      X,
      rb,
      rb,
      8.083606806204966,
      1
    )
    const xBar = roundBrep(
      { x: -5.217211930165844, y: y0, z: 0 },
      X,
      Y,
      ra,
      ra,
      10.434423860331687,
      1
    )
    const beyond = (R: number, d: number) => {
      const a = Math.acos(Math.max(-1, Math.min(1, d / R)))
      return R * R * (a - Math.sin(a) * Math.cos(a))
    }
    const section = (x: number) => {
      const w = Math.sqrt(Math.max(0, rb * rb - x * x))
      return Math.PI * ra * ra - beyond(ra, w - y0) - beyond(ra, y0 + w)
    }
    const k = Math.sqrt(rb * rb - (ra - y0) ** 2)
    const shared =
      adaptive(section, -rb, -k, 1e-15) +
      adaptive(section, -k, 0, 1e-15) +
      adaptive(section, 0, k, 1e-15) +
      adaptive(section, k, rb, 1e-15)
    for (const [a, b] of [
      [zBar, xBar],
      [xBar, zBar],
    ] as const) {
      const measured = (op: "union" | "intersect" | "subtract") => {
        const r = brepBoolean(op, a, b)!
        expect(brepIsClosed(r)).toBe(true)
        expect(eulerHolds(r)).toBe(true)
        return brepVolume(r)
      }
      expect(measured("intersect")).toBeCloseTo(shared, 9)
      expect(measured("union")).toBeCloseTo(
        brepVolume(zBar) + brepVolume(xBar) - shared,
        9
      )
      expect(measured("subtract")).toBeCloseTo(brepVolume(a) - shared, 9)
    }
  })

  it("combines a bar whose side passes a hair beside both poles of a ball, either first, exact, 1e5 from the origin too (the 7d-13's second reading)", () => {
    // WHY: the meeting was cut at each pole within the tolerance of both
    // surfaces, though the bar passes 2.6e-7 beside them, and each face,
    // reading that vertex on its own surface, left a pinhole there: the bar
    // first, the union 1.2e-7 off, closed. What they share by the ball's
    // latitudes, the disc and the bar's circle.
    const [R, q, delta] = [
      2.0600723326206207, 1.077372045489028, 2.622591021165355e-7,
    ]
    const d = q + delta
    const slice = (t: number) => lens(R * Math.cos(t), q, d) * R * Math.cos(t)
    const cuts = [-Math.PI / 2, 0, Math.PI / 2]
    for (const k of [d - q, d + q]) {
      if (k > 0 && k < R) cuts.push(Math.acos(k / R), -Math.acos(k / R))
    }
    cuts.sort((a, b) => a - b)
    let shared = 0
    for (let i = 1; i < cuts.length; i++) {
      shared += adaptive(slice, cuts[i - 1], cuts[i], 1e-15)
    }
    const vb = (4 * Math.PI * R ** 3) / 3
    const vr = Math.PI * q * q * (2 * R + 2)
    for (const o of [
      { x: 0, y: 0, z: 0 },
      { x: 15475.6, y: 1e5, z: -10932.7 },
    ]) {
      const ball = sphereBrep(o, Z, X, R)
      const bar = roundBrep(
        { x: o.x + d, y: o.y, z: o.z - R - 1 },
        Z,
        X,
        q,
        q,
        2 * R + 2,
        1
      )
      for (const [a, b, va] of [
        [ball, bar, vb],
        [bar, ball, vr],
      ] as const) {
        const measured = (op: "union" | "intersect" | "subtract") => {
          const r = brepBoolean(op, a, b)!
          expect(brepIsClosed(r)).toBe(true)
          return brepVolume(r)
        }
        expect(measured("intersect")).toBeCloseTo(shared, 9)
        expect(measured("union")).toBeCloseTo(vb + vr - shared, 9)
        expect(measured("subtract")).toBeCloseTo(va - shared, 9)
      }
    }
  })

  it("makes a bar a hair past tangent inside a ball exact or refuses it, either first (the 7d-9's second reading)", () => {
    // Within 1e-3 of the touch the ball and the bar lie within the
    // tolerance of each other. WHY: 1.6e-9 past, the ball first, the union
    // and differences came 1e-5 off, closed and Euler's: Newton's points on
    // the neck by the node (`touchReach`), and what is left refused unless
    // its faces close (`touchesAt`); 1e-14 past, the bar first, 6.2e-9 off
    // with the neck's spline left out below a threshold of the gap (a
    // second reading's finding). What they share by sections across Z, the
    // lens of the two discs.
    const rb = 2.230330982711166
    const q = 0.7664842484487798
    const psi = 3.4348187698973764
    const axis = normalize3({
      x: 0.17149643304783646,
      y: 0.6552715212326016,
      z: 0.7356685441918671,
    })!
    const ball = sphereBrep(
      { x: 0, y: 0, z: 0 },
      axis,
      normalize3({ x: axis.z, y: 0, z: -axis.x })!,
      rb
    )
    let made = 0
    for (const delta of [1.6424944651170385e-9, 1e-10, 1e-14]) {
      const d = rb - q + delta
      const bar = roundBrep(
        { x: d * Math.cos(psi), y: d * Math.sin(psi), z: -3 },
        Z,
        X,
        q,
        q,
        6,
        1
      )
      const section = (z: number) =>
        lens(Math.sqrt(Math.max(0, rb * rb - z * z)), q, d)
      const top = Math.sqrt(rb * rb - (d - q) ** 2)
      const cuts = [-rb, -top, -1e-3, -1e-5, 0, 1e-5, 1e-3, top, rb]
      let shared = 0
      for (let i = 1; i < cuts.length; i++) {
        shared += adaptive(section, cuts[i - 1], cuts[i], 1e-15)
      }
      for (const [a, b] of [
        [ball, bar],
        [bar, ball],
      ] as const) {
        for (const [op, want] of [
          ["intersect", shared],
          ["union", brepVolume(ball) + brepVolume(bar) - shared],
          ["subtract", brepVolume(a) - shared],
        ] as const) {
          let r: Brep
          try {
            r = brepBoolean(op, a, b)!
          } catch (e) {
            expect(e).toBeInstanceOf(SolidBooleanError)
            continue
          }
          made++
          expect(brepIsClosed(r)).toBe(true)
          expect(brepVolume(r)).toBeCloseTo(want, 9)
        }
      }
    }
    expect(made).toBeGreaterThan(0)
  })

  it("closes a torus with a bar a hair from tangent at its top, every boolean either first exact and closed (the 7d-13's)", () => {
    // WHY: from the touch's ends both faces take the spline through its
    // neck, each node up to the spline's fit off its surface, and its
    // column's width was read in the surface's own frame, (1 − hκ) of the
    // foot's: exact about the touch, open by 1.9e-9 to 5.9e-9.
    const [R, r, q, cz, cx, L] = [
      6.4117497857660055, 1.9681599675611319, 0.9835616048988338,
      0.9845983626777404, 4.802356823488303, 8.901226454686453,
    ]
    const torus = torusBrep({ x: 0, y: 0, z: 0 }, Z, X, R, r)
    const bar = roundBrep({ x: cx, y: -L, z: cz }, Y, X, q, q, 2 * L, 1)
    const shared = torusBarShared(R, r, cx, cz, q, L)
    for (const [a, b] of [
      [torus, bar],
      [bar, torus],
    ] as const) {
      for (const op of ["union", "intersect", "subtract"] as const) {
        const made = brepBoolean(op, a, b)!
        const want =
          op === "union"
            ? brepVolume(a) + brepVolume(b) - shared
            : op === "intersect"
              ? shared
              : brepVolume(a) - shared
        const v = brepVolume(made)
        expect(Math.abs(v - want)).toBeLessThan(5e-10)
        expect(brepOpening(made) * v).toBeLessThan(5e-10)
      }
    }
  })

  it.each([
    [
      6.620616193860769,
      1.457221508026123,
      0.7522785685889629,
      1.457221508026123 - 0.7522785685889629 + 1e-11,
      6.294582085373369,
      9.757299181073904,
    ],
    [
      9.183927550911903, 4.379821312831782, 2.803835510652453,
      -1.5759858021792743, 8.500639906841027, 14.946077459635456,
    ],
    [10, 3, 2, 1, 9.9, 14],
  ])(
    "cuts a torus's meeting with a bar where it crosses itself at a touch, every boolean either first exact and closed (the 7d-13's: R %s, r %s, q %s, z %s, x %s, L %s)",
    (R, r, q, cz, cx, L) => {
      // WHY: marched straight through each touch, a hair from tangent, the
      // loop crosses itself there; the search for where two of its spans
      // pass nearest moved one parameter at a time and stalled in the
      // valley between spans that cross, 7.5e-4 apart where they crossed
      // 7e-8 apart: no node, and the loop, uncut, bounded each face as if
      // wound round it. The first, 1e-11 past tangent at the top: all six
      // 0.16 of 16 off, closed; the second, 5e-14 short of tangent at the bottom, the
      // bar first, 1.6 of 471; the third, a bar poking 1.7e-3 out of the
      // top, 4.1e-3 off.
      const torus = torusBrep({ x: 0, y: 0, z: 0 }, Z, X, R, r)
      const bar = roundBrep({ x: cx, y: -L, z: cz }, Y, X, q, q, 2 * L, 1)
      const shared = torusBarShared(R, r, cx, cz, q, L)
      for (const [a, b] of [
        [torus, bar],
        [bar, torus],
      ] as const) {
        for (const op of ["union", "intersect", "subtract"] as const) {
          const made = brepBoolean(op, a, b)!
          const want =
            op === "union"
              ? brepVolume(a) + brepVolume(b) - shared
              : op === "intersect"
                ? shared
                : brepVolume(a) - shared
          const v = brepVolume(made)
          expect(Math.abs(v - want)).toBeLessThan(5e-10)
          expect(brepOpening(made) * v).toBeLessThan(5e-10)
        }
      }
    }
  )

  it("refuses a bar 3.5e-10 past tangent under a torus open where two of their meeting's curves cross at the touch (the 7d-13's)", () => {
    // WHY: the torus's meeting with the bar's side is two curves crossing
    // at the touch, each cut there once, no end of either: the result was
    // not measured again, and the union, the intersection and the
    // difference came open by up to 1.7e-3, the intersection 9e-5 off.
    // Exact or refused.
    const cz = -(3.6902713436633348 - 2.119217874971021) - 3.5e-10
    const [R, r, q, cx, L] = [
      10.31577278370969, 3.6902713436633348, 2.119217874971021,
      7.983362307232718, 8.261166438967809,
    ]
    const torus = torusBrep({ x: 0, y: 0, z: 0 }, Z, X, R, r)
    const bar = roundBrep({ x: cx, y: -L, z: cz }, Y, X, q, q, 2 * L, 1)
    const shared = torusBarShared(R, r, cx, cz, q, L)
    for (const [a, b] of [
      [torus, bar],
      [bar, torus],
    ] as const) {
      for (const op of ["union", "intersect", "subtract"] as const) {
        let made: Brep
        try {
          made = brepBoolean(op, a, b)!
        } catch (e) {
          expect(e).toBeInstanceOf(SolidBooleanError)
          continue
        }
        const want =
          op === "union"
            ? brepVolume(a) + brepVolume(b) - shared
            : op === "intersect"
              ? shared
              : brepVolume(a) - shared
        const v = brepVolume(made)
        expect(Math.abs(v - want)).toBeLessThan(5e-10)
        expect(brepOpening(made) * v).toBeLessThan(5e-10)
      }
    }
  })

  it.each([
    [
      "6e-10 past tangent under",
      10.31577278370969,
      3.6902713436633348,
      2.119217874971021,
      7.983362307232718,
      -1.5710534692995515,
      8.261166438967809,
      false,
    ],
    [
      "2e-11 short of tangent at the top of, mirrored,",
      8.263915500836447,
      5.61435623546131,
      3.8688700912329455,
      6.240714440713474,
      1.7454861442074847,
      8.444607034847039,
      true,
    ],
  ] as const)(
    "refuses a bar %s a torus where its march crossed the neck between their meeting's branches, never a wrong figure (the 7d-13's)",
    (_, R, r, q, cx, cz, L, mirrored) => {
      // WHY: there the surfaces cross by less than the tolerance and their
      // meeting by each touch is two branches 1e-4 apart; the spans from
      // the node, split on either branch, zigzagged across the neck: the
      // union and the difference came 5.9e-8 off (the second 1.08e-6),
      // open by 1.4e-9 of their volume, no more than a sound result's.
      const map = (s: Brep) =>
        mirrored
          ? brepMapped(
              s,
              (p) => ({ x: -p.x, y: p.y, z: p.z }),
              (d) => ({ x: -d.x, y: d.y, z: d.z }),
              true
            )
          : s
      const torus = map(torusBrep({ x: 0, y: 0, z: 0 }, Z, X, R, r))
      const bar = map(roundBrep({ x: cx, y: -L, z: cz }, Y, X, q, q, 2 * L, 1))
      const shared = torusBarShared(R, r, cx, cz, q, L)
      for (const [a, b] of [
        [torus, bar],
        [bar, torus],
      ] as const) {
        for (const op of ["union", "intersect", "subtract"] as const) {
          let made: Brep
          try {
            made = brepBoolean(op, a, b)!
          } catch (e) {
            expect(e).toBeInstanceOf(SolidBooleanError)
            continue
          }
          const want =
            op === "union"
              ? brepVolume(a) + brepVolume(b) - shared
              : op === "intersect"
                ? shared
                : brepVolume(a) - shared
          expect(Math.abs(brepVolume(made) - want)).toBeLessThan(5e-10)
        }
      }
    }
  )

  it("refuses a torus and a bar 5e-11 short of tangent at its top built at a hundredth of the size, never one of them whole (the 7d-13's second reading)", () => {
    // WHY: there the tolerance is a ten-thousandth of their size, and the
    // pairs of passes found beside each touch were two nodes Newton took to
    // one point: before they were merged, the meeting cut at both, nothing
    // was cut, and the union came the bar alone, the intersection the whole
    // torus, closed.
    const [R, r, q, cx, L] = [
      0.06620616193860769, 0.01457221508026123, 0.007522785685889629,
      0.06294582085373369, 0.09757299181073904,
    ]
    const cz = r - q - 5e-11
    const torus = torusBrep({ x: 0, y: 0, z: 0 }, Z, X, R, r)
    const bar = roundBrep({ x: cx, y: -L, z: cz }, Y, X, q, q, 2 * L, 1)
    const shared = torusBarShared(R, r, cx, cz, q, L)
    for (const [a, b] of [
      [torus, bar],
      [bar, torus],
    ] as const) {
      for (const op of ["union", "intersect", "subtract"] as const) {
        let made: Brep
        try {
          made = brepBoolean(op, a, b)!
        } catch (e) {
          expect(e).toBeInstanceOf(SolidBooleanError)
          continue
        }
        const want =
          op === "union"
            ? brepVolume(a) + brepVolume(b) - shared
            : op === "intersect"
              ? shared
              : brepVolume(a) - shared
        expect(Math.abs(brepVolume(made) / want - 1)).toBeLessThan(1e-10)
      }
    }
  })

  it("refuses a bar 1e-11 over a torus's top at x0.01 and 1e5 from the origin where each cap's lune is a few tolerances high, never a wrong figure (the 7d-13's)", () => {
    // WHY: the bar ends short of where it would touch the torus, and the
    // lune of each cap left outside the torus is 4.2 tolerances high there:
    // the plane's cut of the torus across the cap and the cap's own rim
    // between the same two vertices, their middles within ten tolerances,
    // were taken for one piece, the cap left uncut and sorted inside whole:
    // the union lost both lunes, the intersection kept them (1.29e-4 off at
    // 1e5, 2.8e-7 of the intersection; the lunes, opposite, cancelled in the
    // opening). At the origin they are 350 tolerances high, cut, and exact.
    const [R, r, q, cx, L] = [
      12.699477516114712, 6.816572462841137, 3.250690526582755,
      10.417855291672527, 7.162744755856693,
    ]
    const cz = r - q + 1e-11
    const shared = torusBarShared(R, r, cx, cz, q, L)
    // Off as measured at the size drawn: at 1e5 the rounding of a sound
    // result is some 5e-9 (the tolerance there 1e-4).
    for (const [k, o, off] of [
      [0.01, { x: 0, y: 0, z: 0 }, 5e-10],
      [1, { x: 0.83e5, y: -0.61e5, z: 0.37e5 }, 1e-8],
    ] as const) {
      const placed = (s: Brep) =>
        brepMapped(
          s,
          (p) => ({ x: k * p.x + o.x, y: k * p.y + o.y, z: k * p.z + o.z }),
          (d) => d,
          false,
          k
        )
      const torus = placed(torusBrep({ x: 0, y: 0, z: 0 }, Z, X, R, r))
      const bar = placed(
        roundBrep({ x: cx, y: -L, z: cz }, Y, X, q, q, 2 * L, 1)
      )
      for (const [a, b] of [
        [torus, bar],
        [bar, torus],
      ] as const) {
        for (const op of ["union", "intersect", "subtract"] as const) {
          let made: Brep
          try {
            made = brepBoolean(op, a, b)!
          } catch (e) {
            expect(e).toBeInstanceOf(SolidBooleanError)
            continue
          }
          const want =
            (op === "union"
              ? brepVolume(a) + brepVolume(b) - shared * k ** 3
              : op === "intersect"
                ? shared * k ** 3
                : brepVolume(a) - shared * k ** 3) /
            k ** 3
          expect(Math.abs(brepVolume(made) / k ** 3 - want)).toBeLessThan(off)
        }
      }
    }
  })

  it.each([
    [
      "1e5 from the origin (R 14.4)",
      1,
      { x: 0.83e5, y: -0.61e5, z: 0.37e5 },
      [
        14.3752644630149, 3.8799973921753157, 12.528268139831143,
        1.9001066249074767, 1.9798907672700758, 7.047555705229106,
      ],
    ],
    [
      "1e5 from the origin (R 12.9)",
      1,
      { x: 0.83e5, y: -0.61e5, z: 0.37e5 },
      [
        12.936322041787207, 4.102339875153863, 9.416346980201743,
        1.2143297541811744, 2.8880101209743962, 8.869037096718285,
      ],
    ],
    [
      "at x1,000",
      1000,
      { x: 0, y: 0, z: 0 },
      [
        14.850398237351328, 7.414751432497269, 13.171272085471594,
        4.590562859733627, 2.8241885727646427, 6.8590827569668855,
      ],
    ],
  ] as const)(
    "refuses a bar a hair over a torus's top whose cap ends by the touch, its lune under the tolerance, %s, never one of them whole (the 7d-13's)",
    (_, k, o, [R, r, cx, cz, q, L]) => {
      // WHY: across the cap's lune, 4e-4 of the tolerance high, the
      // meeting's two branches lie within the tolerance of each other; one
      // was cut at the cap's crossing and the other, passing its own 1.2
      // tolerances off (or its crossing taken at the cap's top, 3.5 off),
      // ran on uncut, and the torus's face, its cuts ending nowhere, was
      // dropped whole: the union empty, the intersection the whole bar,
      // the torus less the bar its negative (up to 1.6e4 off). At x0.01 the
      // branches run touch to touch together and are exact.
      const placed = (s: Brep) =>
        brepMapped(
          s,
          (p) => ({ x: k * p.x + o.x, y: k * p.y + o.y, z: k * p.z + o.z }),
          (d) => d,
          false,
          k
        )
      const torus = placed(torusBrep({ x: 0, y: 0, z: 0 }, Z, X, R, r))
      const bar = placed(
        roundBrep({ x: cx, y: -L, z: cz }, Y, X, q, q, 2 * L, 1)
      )
      const shared = torusBarShared(R, r, cx, cz, q, L) * k ** 3
      for (const [a, b] of [
        [torus, bar],
        [bar, torus],
      ] as const) {
        for (const op of ["union", "intersect", "subtract"] as const) {
          let made: Brep | null
          try {
            made = brepBoolean(op, a, b)
          } catch (e) {
            expect(e).toBeInstanceOf(SolidBooleanError)
            continue
          }
          const want =
            op === "union"
              ? brepVolume(a) + brepVolume(b) - shared
              : op === "intersect"
                ? shared
                : brepVolume(a) - shared
          // Off as measured at the size drawn: 1e5 from the origin a sound
          // result's rounding is some 5e-9 (the tolerance there 1e-4).
          const off = k === 1 ? 1e-8 : 5e-10
          const v = brepVolume(made!)
          expect(Math.abs(v - want) / k ** 3).toBeLessThan(off)
          expect((brepOpening(made!) * v) / k ** 3).toBeLessThan(off)
        }
      }
    }
  )

  it("measures a bar a hair over a torus's top whose cap ends just short of the touch, its lune a hundredth of the tolerance high, exact or refused, turned and mirrored too (the 7d-13's)", () => {
    // WHY: by the touch both faces measure the meeting along its spline,
    // whose trace ends on the edge's vertex while its derivative is the
    // spline's own, 1.2e-7 off it: each face's loop came open by that, times
    // its column, and the torus less the bar 5.6e-8 off, open by 7.3e-6.
    const [R, r, cx, q, L] = [
      12.699477516114712, 6.816572462841137, 10.417855291672527,
      3.250690526582755, 7.261931358250141,
    ]
    const turn = rotation(0.7, { x: 1, y: 2, z: 3 })
    const maps = [
      (s: Brep) => s,
      (s: Brep) => brepMapped(s, turn, turn, false),
      (s: Brep) =>
        brepMapped(
          s,
          (p) => ({ x: -p.x, y: p.y, z: p.z }),
          (d) => ({ x: -d.x, y: d.y, z: d.z }),
          true
        ),
    ]
    let made = 0
    for (const g of [1e-11, -1e-11]) {
      const cz = r - q + g
      const shared = torusBarShared(R, r, cx, cz, q, L)
      for (const map of maps) {
        const torus = map(torusBrep({ x: 0, y: 0, z: 0 }, Z, X, R, r))
        const bar = map(
          roundBrep({ x: cx, y: -L, z: cz }, Y, X, q, q, 2 * L, 1)
        )
        for (const [a, b] of [
          [torus, bar],
          [bar, torus],
        ] as const) {
          for (const op of ["union", "intersect", "subtract"] as const) {
            let result: Brep
            try {
              result = brepBoolean(op, a, b)!
            } catch (e) {
              expect(e).toBeInstanceOf(SolidBooleanError)
              continue
            }
            made++
            const want =
              op === "union"
                ? brepVolume(a) + brepVolume(b) - shared
                : op === "intersect"
                  ? shared
                  : brepVolume(a) - shared
            const v = brepVolume(result)
            expect(Math.abs(v - want)).toBeLessThan(5e-10)
            expect(brepOpening(result) * v).toBeLessThan(5e-10)
          }
        }
      }
    }
    expect(made).toBeGreaterThan(0)
  })

  it("measures a bar 1e-9 over a torus's top whose cap ends 5.4e-6 short of the touch, 1e4 from the origin and at x0.01, exact or refused, each face walled up to the meeting's spline (the 7d-13's second reading)", () => {
    // WHY: by the touch both faces take the meeting's spline, up to 3.2e-8
    // off either surface here, and each face's columns reached only its
    // nodes' feet on its own surface: Green 1.4e-9 and 1.9e-9 off Stokes,
    // what they share 1.7e-9 off 1e4 from the origin, closed (refused before
    // only for the spline's ends, off their vertices); at x0.01 up to 9e-8
    // of k³ off.
    const [R, r, cx, q, L] = [
      12.440199255943298, 7.316892147064209, 9.724676769454714,
      1.5357828868997387, 7.758162506379332,
    ]
    const cz = r - q + 1e-9
    const shared = torusBarShared(R, r, cx, cz, q, L)
    let made = 0
    for (const [k, o] of [
      [1, { x: 1547.56, y: 1e4, z: -1093.27 }],
      [0.01, { x: 0, y: 0, z: 0 }],
    ] as const) {
      const placed = (s: Brep) =>
        brepMapped(
          s,
          (p) => ({ x: k * p.x + o.x, y: k * p.y + o.y, z: k * p.z + o.z }),
          (d) => d,
          false,
          k
        )
      const torus = placed(torusBrep({ x: 0, y: 0, z: 0 }, Z, X, R, r))
      const bar = placed(
        roundBrep({ x: cx, y: -L, z: cz }, Y, X, q, q, 2 * L, 1)
      )
      for (const [a, b] of [
        [torus, bar],
        [bar, torus],
      ] as const) {
        for (const op of ["union", "intersect", "subtract"] as const) {
          let result: Brep
          try {
            result = brepBoolean(op, a, b)!
          } catch (e) {
            expect(e).toBeInstanceOf(SolidBooleanError)
            continue
          }
          made++
          const want =
            op === "union"
              ? brepVolume(a) + brepVolume(b) - shared * k ** 3
              : op === "intersect"
                ? shared * k ** 3
                : brepVolume(a) - shared * k ** 3
          const v = brepVolume(result)
          expect(Math.abs(v - want) / k ** 3).toBeLessThan(5e-10)
          expect((brepOpening(result) * v) / k ** 3).toBeLessThan(5e-10)
        }
      }
    }
    expect(made).toBeGreaterThan(0)
  })

  it("combines a ball 1e-8 clear of a cone's apex, tangent to a ruling, either first, exact and closed, turned and mirrored too (the 7d-13's)", () => {
    // WHY: the meeting passes the apex closer than the tolerance and is cut
    // there, its vertex the apex, while the rule of its last piece follows
    // the meeting round it: it missed its chord by the meeting's distance
    // from the apex, each face open by 5e-8, five of six 8.3e-9 off and
    // open by 1.3e-7; turned, all refused for their opening.
    const [r, h, rho] = [
      4.570197300701402, 5.328088886667974, 3.7863741003506584,
    ]
    const n = Math.hypot(r, h)
    const c = { x: ((rho + 1e-8) * h) / n, y: 0, z: h - ((rho + 1e-8) * r) / n }
    const shared = ballConeShared(r, h, rho, c)
    const turn = rotation(0.7, { x: 1, y: 2, z: 3 })
    for (const map of [
      (s: Brep) => s,
      (s: Brep) => brepMapped(s, turn, turn, false),
      (s: Brep) =>
        brepMapped(
          s,
          (p) => ({ x: -p.x, y: p.y, z: p.z }),
          (d) => ({ x: -d.x, y: d.y, z: d.z }),
          true
        ),
    ]) {
      const cone = map(roundBrep({ x: 0, y: 0, z: 0 }, Z, X, r, r, h, 0))
      const ball = map(sphereBrep(c, Z, X, rho))
      for (const [a, b] of [
        [cone, ball],
        [ball, cone],
      ] as const) {
        for (const op of ["union", "intersect", "subtract"] as const) {
          const result = brepBoolean(op, a, b)!
          const want =
            op === "union"
              ? brepVolume(a) + brepVolume(b) - shared
              : op === "intersect"
                ? shared
                : brepVolume(a) - shared
          const v = brepVolume(result)
          expect(Math.abs(v - want)).toBeLessThan(5e-10)
          expect(brepOpening(result) * v).toBeLessThan(5e-10)
        }
      }
    }
  })

  it("combines a bar tangent to a mirrored torus's top and bottom, either first, exact and closed, its meeting's seams settled (the 7d-13's)", () => {
    // WHY: the first point of each closed loop, the march's seed, is left
    // within a thousandth of the tolerance of both surfaces, and it is the
    // curve's seam, a vertex once the loop is cut at its touches: 2.2e-10 off
    // the meeting here, the two faces' edges ending there each on its own
    // point of the meeting, and the union the torus first came 1.1e-9 off,
    // open by 2.6e-9 (exact as drawn and turned, whose seams fell on it).
    const [R, r, cx, L] = [
      7.657295216340572, 2.571703434277916, 4.657687287366581,
      14.439772153187059,
    ]
    const q = 2.571703434277918
    const mirror = (s: Brep) =>
      brepMapped(
        s,
        (p) => ({ x: -p.x, y: p.y, z: p.z }),
        (d) => ({ x: -d.x, y: d.y, z: d.z }),
        true
      )
    const torus = mirror(torusBrep({ x: 0, y: 0, z: 0 }, Z, X, R, r))
    const bar = mirror(roundBrep({ x: cx, y: -L, z: 0 }, Y, X, q, q, 2 * L, 1))
    const shared = torusBarShared(R, r, cx, 0, q, L)
    for (const [a, b] of [
      [torus, bar],
      [bar, torus],
    ] as const) {
      for (const op of ["union", "intersect", "subtract"] as const) {
        const made = brepBoolean(op, a, b)!
        const want =
          op === "union"
            ? brepVolume(a) + brepVolume(b) - shared
            : op === "intersect"
              ? shared
              : brepVolume(a) - shared
        const v = brepVolume(made)
        expect(Math.abs(v - want)).toBeLessThan(5e-10)
        expect(brepOpening(made) * v).toBeLessThan(5e-10)
      }
    }
  })

  it("combines a bar tangent to a torus's top and bottom 1e5 from the origin, the bar first, within its rounding there (the 7d-13's)", () => {
    // WHY: the meeting's cuts beside its touches lie only within a few of
    // their last bits of a knot there, 1.6e-11 off, and its stretches kept
    // a span of one point at the touch, its derivative nought: the walk
    // round the bar's side read no way out of the touch and joined three
    // of its patches, the torus's lost (the intersection 220 of 2,553 off,
    // closed; the union refused). Here the tolerance is 1e-4; what the
    // torus first gave there, 5e-9, is that rounding's.
    const [R, r, cx, L] = [
      12.95194906881079, 6.878458494240086, 10.74710914469131,
      9.344739173460429,
    ]
    const o = { x: 0.83e5, y: -0.61e5, z: 0.37e5 }
    const far = (s: Brep) =>
      brepMapped(
        s,
        (p) => ({ x: p.x + o.x, y: p.y + o.y, z: p.z + o.z }),
        (d) => d,
        false
      )
    const torus = far(torusBrep({ x: 0, y: 0, z: 0 }, Z, X, R, r))
    const bar = far(roundBrep({ x: cx, y: -L, z: 0 }, Y, X, r, r, 2 * L, 1))
    const shared = torusBarShared(R, r, cx, 0, r, L)
    for (const op of ["union", "intersect", "subtract"] as const) {
      const made = brepBoolean(op, bar, torus)!
      const want =
        op === "union"
          ? brepVolume(bar) + brepVolume(torus) - shared
          : op === "intersect"
            ? shared
            : brepVolume(bar) - shared
      const v = brepVolume(made)
      expect(Math.abs(v - want)).toBeLessThan(1e-8)
      expect(brepOpening(made) * v).toBeLessThan(3e-8)
    }
  })

  it("combines a bar tangent outside a torus 1e4 from the origin, either first, exact and closed, its meeting cut at the neck between its two lenses (the 7d-13's)", () => {
    // WHY: the bar dips into the tube either side of y = 0 and touches it
    // between, 1.2e-9 inside: one loop, a figure of eight the march crossed
    // straight at the neck in spans of 0.64 and 0.51. Its two passes there,
    // 1.2e-6 apart (the tolerance 1e-5), lie 5.25 and 6.61 apart along it,
    // within ten of those spans, and were taken for one turn of it: no node,
    // the two lobes uncut and run opposite ways, and all six lost what the
    // two share (9.7e-4), closed. At the origin its spans are short, the
    // node found, and the booleans refused.
    const [R, r, q, cx, cz, L] = [
      10.092863582773134, 5.659142452253152, 0.9284563868853983,
      9.876558531344045, 6.584046671615115, 16.457775219602375,
    ]
    const o = { x: 1547.56, y: 1e4, z: -1093.27 }
    const far = (s: Brep) =>
      brepMapped(
        s,
        (p) => ({ x: p.x + o.x, y: p.y + o.y, z: p.z + o.z }),
        (d) => d,
        false
      )
    const torus = far(torusBrep({ x: 0, y: 0, z: 0 }, Z, X, R, r))
    const bar = far(roundBrep({ x: cx, y: -L, z: cz }, Y, X, q, q, 2 * L, 1))
    const shared = torusBarShared(R, r, cx, cz, q, L)
    for (const [a, b] of [
      [torus, bar],
      [bar, torus],
    ] as const) {
      for (const op of ["union", "intersect", "subtract"] as const) {
        const made = brepBoolean(op, a, b)!
        const want =
          op === "union"
            ? brepVolume(a) + brepVolume(b) - shared
            : op === "intersect"
              ? shared
              : brepVolume(a) - shared
        const v = brepVolume(made)
        expect(Math.abs(v - want)).toBeLessThan(5e-10)
        expect(brepOpening(made) * v).toBeLessThan(5e-10)
      }
    }
  })

  it("refuses a bar tangent outside a torus at a hundredth of the size whose lenses are a few tolerances deep, never a wrong figure (the 7d-13's)", () => {
    // WHY: there the tolerance (1e-6) is a five-thousandth of the bar's
    // radius and each lens 3.1 tolerances deep, the surfaces within it of
    // each other over a third of each lens's length: cut at its neck, the
    // intersection came 3e-4 of itself off. Refused, as uncut before.
    const [R, r, q, cx, cz, L] = [
      8.42465773737058, 5.64341043587774, 0.45725287285167726, 8.3587555802386,
      6.100307335712641, 9.489983027635237,
    ]
    const k = 0.01
    const small = (s: Brep) =>
      brepMapped(
        s,
        (p) => ({ x: k * p.x, y: k * p.y, z: k * p.z }),
        (d) => d,
        false,
        k
      )
    const torus = small(torusBrep({ x: 0, y: 0, z: 0 }, Z, X, R, r))
    const bar = small(roundBrep({ x: cx, y: -L, z: cz }, Y, X, q, q, 2 * L, 1))
    const shared = torusBarShared(R, r, cx, cz, q, L) * k ** 3
    for (const [a, b] of [
      [torus, bar],
      [bar, torus],
    ] as const) {
      for (const op of ["union", "intersect", "subtract"] as const) {
        let made: Brep
        try {
          made = brepBoolean(op, a, b)!
        } catch (e) {
          expect(e).toBeInstanceOf(SolidBooleanError)
          continue
        }
        const want =
          op === "union"
            ? brepVolume(a) + brepVolume(b) - shared
            : op === "intersect"
              ? shared
              : brepVolume(a) - shared
        expect(Math.abs(brepVolume(made) - want) / k ** 3).toBeLessThan(5e-10)
      }
    }
  })

  it("refuses a bar tangent outside a torus 2.5e-9 inside it whose nodes fail, never its lenses lost (the 7d-13's)", () => {
    // WHY: the bar dips 5.6e-5 into the tube either side of y = 0; the
    // march followed the meeting and its nodes failed, "unsupported", and
    // the faces' samples, which miss lenses 0.009 wide, read them apart:
    // passed uncut, the six booleans came as if apart, 4.5e-7 off, at the
    // origin, 1e4 from it and at x1,000.
    const [R, r, q, cx, cz, L] = [
      7.966325345914811, 3.106389961785859, 0.7321268964188204,
      7.945602781381381, 3.838460919029268, 10.59456661987647,
    ]
    const shared = torusBarShared(R, r, cx, cz, q, L)
    for (const [k, o] of [
      [1, { x: 0, y: 0, z: 0 }],
      [1, { x: 1547.56, y: 1e4, z: -1093.27 }],
      [1000, { x: 0, y: 0, z: 0 }],
    ] as const) {
      const placed = (s: Brep) =>
        brepMapped(
          s,
          (p) => ({ x: k * p.x + o.x, y: k * p.y + o.y, z: k * p.z + o.z }),
          (d) => d,
          false,
          k
        )
      const torus = placed(torusBrep({ x: 0, y: 0, z: 0 }, Z, X, R, r))
      const bar = placed(
        roundBrep({ x: cx, y: -L, z: cz }, Y, X, q, q, 2 * L, 1)
      )
      for (const [a, b] of [
        [torus, bar],
        [bar, torus],
      ] as const) {
        for (const op of ["union", "intersect", "subtract"] as const) {
          let made: Brep | null
          try {
            made = brepBoolean(op, a, b)
          } catch (e) {
            expect(e).toBeInstanceOf(SolidBooleanError)
            continue
          }
          const want =
            op === "union"
              ? brepVolume(a) + brepVolume(b) - shared * k ** 3
              : op === "intersect"
                ? shared * k ** 3
                : brepVolume(a) - shared * k ** 3
          const v = made ? brepVolume(made) : 0
          expect(Math.abs(v - want) / k ** 3).toBeLessThan(5e-10)
        }
      }
    }
  })

  it.each([
    [
      "1e-9 inside it at y = 0, its meeting zigzagging across the bridge between its lenses",
      [
        7.966325345914811, 3.106389961785859, 0.7321268964188204,
        7.945602781381381, 3.8384609205205735, 10.59456661987647,
      ],
      [1, -1],
    ],
    [
      "at x0.01, its lenses 2.4 tolerances deep, crossed at their neck in long spans",
      [
        8.743628330295905, 4.95292506646702, 0.6727426081646383,
        8.691278341334787, 5.625424096592637, 9.3704056396405,
      ],
      [0.01],
    ],
  ] as const)(
    "refuses a bar tangent outside a torus %s, never its lenses lost (the 7d-13's)",
    (_, [R, r, q, cx, cz, L], scales) => {
      // WHY: the meeting crossed itself with no node, its lobes running
      // opposite ways: each face took the outside of the loop and the six
      // booleans came as if apart (4.5e-7 off at the origin, the bar first,
      // and mirrored, the torus first; 6.8e-6 of k³ at x0.01).
      const shared = torusBarShared(R, r, cx, cz, q, L)
      for (const k of scales) {
        // A negative scale: mirrored, x -> -x.
        const placed = (s: Brep) =>
          k < 0
            ? brepMapped(
                s,
                (p) => ({ x: -p.x, y: p.y, z: p.z }),
                (d) => ({ x: -d.x, y: d.y, z: d.z }),
                true
              )
            : brepMapped(
                s,
                (p) => ({ x: k * p.x, y: k * p.y, z: k * p.z }),
                (d) => d,
                false,
                k
              )
        const m = Math.abs(k)
        const torus = placed(torusBrep({ x: 0, y: 0, z: 0 }, Z, X, R, r))
        const bar = placed(
          roundBrep({ x: cx, y: -L, z: cz }, Y, X, q, q, 2 * L, 1)
        )
        for (const [a, b] of [
          [torus, bar],
          [bar, torus],
        ] as const) {
          for (const op of ["union", "intersect", "subtract"] as const) {
            let made: Brep | null
            try {
              made = brepBoolean(op, a, b)
            } catch (e) {
              expect(e).toBeInstanceOf(SolidBooleanError)
              continue
            }
            const want =
              op === "union"
                ? brepVolume(a) + brepVolume(b) - shared * m ** 3
                : op === "intersect"
                  ? shared * m ** 3
                  : brepVolume(a) - shared * m ** 3
            const v = made ? brepVolume(made) : 0
            expect(Math.abs(v - want) / m ** 3).toBeLessThan(5e-10)
          }
        }
      }
    }
  )

  it("refuses a bar tangent outside a torus 1e4 from the origin, the bar first, never a TypeError (the 7d-13's second reading)", () => {
    // WHY: a loop of a patch whose region came out with no loop of its own
    // was read as one: a TypeError, the same before the 7d-13, no refusal.
    const [R, r, q, cx, cz, L] = [
      8.743628330295905, 4.95292506646702, 0.6727426081646383,
      8.685488846160682, 5.62536723908126, 9.3704056396405,
    ]
    const o = { x: 1547.56, y: 1e4, z: -1093.27 }
    const far = (s: Brep) =>
      brepMapped(
        s,
        (p) => ({ x: p.x + o.x, y: p.y + o.y, z: p.z + o.z }),
        (d) => d,
        false
      )
    const torus = far(torusBrep({ x: 0, y: 0, z: 0 }, Z, X, R, r))
    const bar = far(roundBrep({ x: cx, y: -L, z: cz }, Y, X, q, q, 2 * L, 1))
    const shared = torusBarShared(R, r, cx, cz, q, L)
    for (const op of ["union", "intersect", "subtract"] as const) {
      let made: Brep | null
      try {
        made = brepBoolean(op, bar, torus)
      } catch (e) {
        expect(e).toBeInstanceOf(SolidBooleanError)
        continue
      }
      const want =
        op === "union"
          ? brepVolume(bar) + brepVolume(torus) - shared
          : op === "intersect"
            ? shared
            : brepVolume(bar) - shared
      expect(Math.abs((made ? brepVolume(made) : 0) - want)).toBeLessThan(5e-10)
    }
  })

  it("closes a bar tangent outside a torus 1e4 from the origin, the bar first, its turning group bent onto the meeting (the 7d-13's)", () => {
    // WHY: a group whose curve turns past `GROUP_TURN` (the lens's far end)
    // is measured on the meeting's spline, which ended 6e-7 off the meeting's
    // points the groups either side end at: both faces' loops came open by
    // it, the union and the bar less the torus open by 1.6e-6 and 1.3e-7,
    // 2.1e-10 off.
    const [R, r, q, cx, cz, L] = [
      10.092863582773134, 5.659142452253152, 0.9284563868853983,
      9.893902298288788, 6.584593599661048, 16.457775219602375,
    ]
    const o = { x: 1547.56, y: 1e4, z: -1093.27 }
    const far = (s: Brep) =>
      brepMapped(
        s,
        (p) => ({ x: p.x + o.x, y: p.y + o.y, z: p.z + o.z }),
        (d) => d,
        false
      )
    const torus = far(torusBrep({ x: 0, y: 0, z: 0 }, Z, X, R, r))
    const bar = far(roundBrep({ x: cx, y: -L, z: cz }, Y, X, q, q, 2 * L, 1))
    const shared = torusBarShared(R, r, cx, cz, q, L)
    for (const [a, b] of [
      [bar, torus],
      [torus, bar],
    ] as const) {
      for (const op of ["union", "intersect", "subtract"] as const) {
        const result = brepBoolean(op, a, b)!
        const want =
          op === "union"
            ? brepVolume(a) + brepVolume(b) - shared
            : op === "intersect"
              ? shared
              : brepVolume(a) - shared
        const v = brepVolume(result)
        expect(Math.abs(v - want)).toBeLessThan(5e-10)
        expect(brepOpening(result) * v).toBeLessThan(5e-10)
      }
    }
  })

  it("combines a bar tangent to a torus's top and bottom whose caps cut the torus, either first, exact and closed, its meeting measured graded towards each touch (the 7d-13's)", () => {
    // WHY: one rule over the first eight spans past where the spline gives
    // way to the meeting by a touch (the normals' sine 1e-3, 9.6e-3 from it)
    // to 5.46 along missed 2e-11 of the chord's own run, the meeting
    // bending fast by the touch: the torus's face between the four touches
    // read Green 3.1e-10 off its edges' Stokes, the union 3.8e-9 off, open
    // by 2.8e-9.
    const [R, r, cx, L] = [
      14.580172856803983, 7.495667890635808, 9.176306086267399,
      14.699113366157937,
    ]
    const q = 7.495667890635857
    const torus = torusBrep({ x: 0, y: 0, z: 0 }, Z, X, R, r)
    const bar = roundBrep({ x: cx, y: -L, z: 0 }, Y, X, q, q, 2 * L, 1)
    const shared = torusBarShared(R, r, cx, 0, q, L)
    for (const [a, b] of [
      [torus, bar],
      [bar, torus],
    ] as const) {
      for (const op of ["union", "intersect", "subtract"] as const) {
        const made = brepBoolean(op, a, b)!
        const want =
          op === "union"
            ? brepVolume(a) + brepVolume(b) - shared
            : op === "intersect"
              ? shared
              : brepVolume(a) - shared
        const v = brepVolume(made)
        expect(Math.abs(v - want)).toBeLessThan(5e-10)
        expect(brepOpening(made) * v).toBeLessThan(5e-10)
      }
    }
  })

  it("combines a bar 1e-11 thinner than a torus's tube, tangent to its top and bottom, its caps just short of the touches, either first, exact and closed, mirrored too (the 7d-13's)", () => {
    // WHY: its meeting runs from cap to cap past four touches 0.027 beyond
    // the caps, bending fast towards them, and one rule over eight spans to
    // each cap missed 1.3e-10 of its chord's run of 2.35 (no touch on the
    // run to grade it towards): the torus's face Green 3.6e-10 off its own
    // Stokes, all six up to 5.9e-10 off and open by 9.5e-10, mirrored 5.5e-10.
    const [R, r, cx, L] = [7.0905, 4.7778, 6.9047, 1.5855]
    const q = r - 1e-11
    const shared = torusBarShared(R, r, cx, 0, q, L)
    for (const mirrored of [false, true]) {
      const map = (s: Brep) =>
        mirrored
          ? brepMapped(
              s,
              (p) => ({ x: -p.x, y: p.y, z: p.z }),
              (d) => ({ x: -d.x, y: d.y, z: d.z }),
              true
            )
          : s
      const torus = map(torusBrep({ x: 0, y: 0, z: 0 }, Z, X, R, r))
      const bar = map(roundBrep({ x: cx, y: -L, z: 0 }, Y, X, q, q, 2 * L, 1))
      for (const [a, b] of [
        [torus, bar],
        [bar, torus],
      ] as const) {
        for (const op of ["union", "intersect", "subtract"] as const) {
          const made = brepBoolean(op, a, b)!
          const want =
            op === "union"
              ? brepVolume(a) + brepVolume(b) - shared
              : op === "intersect"
                ? shared
                : brepVolume(a) - shared
          const v = brepVolume(made)
          expect(Math.abs(v - want)).toBeLessThan(1e-10)
          expect(brepOpening(made) * v).toBeLessThan(1e-10)
        }
      }
    }
  })

  it("measures a box whose face is tangent to a torus's inner equator, either first, exact, its meeting's rule put back on its chords by the touch (the 7d-13's)", () => {
    // WHY: by the touch Newton leaves each point of the meeting off it across
    // by the levels' rounding over the normals' sine (1e-12 at 1e-3), and
    // each node's tangent is the field's there: the rule missed its chord by
    // that noise, which no finer rule removes, and the torus's face, measured
    // by columns as long as the tube, multiplied its miss along `u`: Green
    // 1.3e-10 off its own Stokes, what they share 5.9e-10 off, wherever the
    // spline gave way to the meeting. What they share by the torus's sections
    // across Z, the annulus's part beyond the face.
    const [R, r] = [13.791673360392451, 8.79989583377927]
    const a = R - r - 1e-15
    const beyond = (rho: number) =>
      a >= rho
        ? 0
        : rho * rho * Math.acos(a / rho) - a * Math.sqrt(rho * rho - a * a)
    const shared = adaptive(
      (z) => {
        const h = Math.sqrt(Math.max(0, r * r - z * z))
        return beyond(R + h) - beyond(R - h)
      },
      -r,
      r,
      1e-14
    )
    const w = R + r + 1
    const torus = torusBrep({ x: 0, y: 0, z: 0 }, Z, X, R, r)
    const box = boxBrep(
      { x: a, y: -w, z: -r - 1 },
      { x: w - a, y: 0, z: 0 },
      { x: 0, y: 2 * w, z: 0 },
      { x: 0, y: 0, z: 2 * r + 2 }
    )
    for (const [p, q] of [
      [torus, box],
      [box, torus],
    ] as const) {
      for (const op of ["union", "intersect", "subtract"] as const) {
        const made = brepBoolean(op, p, q)!
        const want =
          op === "union"
            ? brepVolume(p) + brepVolume(q) - shared
            : op === "intersect"
              ? shared
              : brepVolume(p) - shared
        expect(Math.abs(brepVolume(made) - want)).toBeLessThan(1e-10)
      }
    }
  })

  it("measures a bar across a torus touching its top twice, every boolean either first exact and closed (i28, the 7d-13's)", () => {
    // WHY: where the surfaces touch exactly, their gap nought, no neck was
    // measured on the spline from the ends of the edges there, and each
    // face took its own point of the meeting by Newton, ill-conditioned by
    // the touch: the solid came open by a pinhole at each, measured about
    // one: the union the bar first 3.7e-8 off, the intersection the torus
    // first 5.3e-8, all six open by 1.7e-7 to 5.8e-7.
    const torus = torusBrep({ x: 0, y: 0, z: 0 }, Z, X, 10, 3)
    const bar = roundBrep({ x: 8, y: -10, z: 1 }, Y, X, 2, 2, 20, 1)
    const shared = torusBarShared(10, 3, 8, 1, 2, 10)
    for (const [a, b] of [
      [torus, bar],
      [bar, torus],
    ] as const) {
      for (const op of ["union", "intersect", "subtract"] as const) {
        const made = brepBoolean(op, a, b)!
        const want =
          op === "union"
            ? brepVolume(a) + brepVolume(b) - shared
            : op === "intersect"
              ? shared
              : brepVolume(a) - shared
        const v = brepVolume(made)
        expect(Math.abs(v - want)).toBeLessThan(5e-10)
        expect(brepOpening(made) * v).toBeLessThan(5e-10)
      }
    }
  })

  it("refuses a bar a hair past tangent inside a ball at x1,000 less the ball, which came closed at twice its volume (the 7d-13's)", () => {
    // WHY: their meeting, a loop round the bar above the ball's middle and
    // one below it, leaves two paths a hair apart between the same
    // vertices beside the touch, where the bar pokes 4e-9 out; split along
    // them, the bar's side came as two faces, one bounded by its top's
    // circle alone, the whole side again: closed, open by 0.27 of its
    // volume and twice what it should be. A face whose patches use a piece
    // unevenly is measured once more, refused unless it closes (the 7d-13's
    // second reading's find, its bar running 1,000 past the ball).
    const [rb, q, psi] = [
      4869.21984795481, 1600.7246955018577, 3.093273579786421,
    ]
    const d = rb - q + 3.996660441252468e-9
    const ball = sphereBrep({ x: 0, y: 0, z: 0 }, Z, X, rb)
    const bar = roundBrep(
      { x: d * Math.cos(psi), y: d * Math.sin(psi), z: -rb - 1000 },
      Z,
      X,
      q,
      q,
      2 * rb + 2000,
      1
    )
    expect(() => brepBoolean("subtract", bar, ball)).toThrow(SolidBooleanError)
  })

  it("cuts a bar a hair inside a ball at x0.01 where they touch once, the bar first, every boolean exact (the 7d-13's)", () => {
    // WHY: two pairs of the meeting's passes beside the touch were found
    // 1.3e-4 apart, further than nodes are matched, and Newton took both to
    // the touch: the curve, cut at two points 7e-18 apart, gave a piece of
    // no length and no loop, and nothing was cut: the union was the two
    // whole, the difference the whole bar, the intersection nothing (1.2e-5
    // of 3.3e-5 off). By the ball's latitudes, as below.
    const s = 0.01
    const [rb, q, psi] = [1.7, 1.2, 4.1]
    const d = rb - q - 1e-9
    const slice = (t: number) => lens(rb * Math.cos(t), q, d) * rb * Math.cos(t)
    const cuts = [-Math.PI / 2, 0, Math.PI / 2]
    for (const k of [d - q, d + q, q - d]) {
      if (Math.abs(k) < rb) cuts.push(Math.acos(k / rb), -Math.acos(k / rb))
    }
    cuts.sort((x, y) => x - y)
    let shared = 0
    for (let i = 1; i < cuts.length; i++) {
      shared += adaptive(slice, cuts[i - 1], cuts[i], 1e-15)
    }
    shared *= s ** 3
    const small = (b: Brep) =>
      brepMapped(
        b,
        (p) => ({ x: s * p.x, y: s * p.y, z: s * p.z }),
        (v) => v,
        false,
        s
      )
    const ball = small(sphereBrep({ x: 0, y: 0, z: 0 }, Z, X, rb))
    const bar = small(
      roundBrep(
        { x: d * Math.cos(psi), y: d * Math.sin(psi), z: -rb - 1 },
        Z,
        X,
        q,
        q,
        2 * rb + 2,
        1
      )
    )
    for (const op of ["union", "intersect", "subtract"] as const) {
      const made = brepBoolean(op, bar, ball)!
      const want =
        op === "union"
          ? brepVolume(bar) + brepVolume(ball) - shared
          : op === "intersect"
            ? shared
            : brepVolume(bar) - shared
      const v = brepVolume(made)
      expect(Math.abs(v / want - 1)).toBeLessThan(1e-10)
      expect(brepOpening(made)).toBeLessThan(1e-10)
    }
  })

  it("measures a bar a hair inside a ball about the node where they touch, either first, exact (the 7d-13's)", () => {
    // WHY: within the tolerance round the touch each face ends on the
    // meeting as its own surface reads it, and the result is open there by
    // a pinhole; the bar first, measured about a vertex of its cap 4.2 away,
    // the union came 7.5e-10 off and the difference 8.3e-10 (5 of 1,200 in
    // a sweep, to 2e-7 at 1e5 from the origin). What they share by the
    // ball's latitudes, cut where the discs touch or one holds the other.
    const rb = 2.182105108629912
    const q = 1.3604156580275397
    const psi = 2.992221755669477
    const d = rb - q - 2.98765444816654e-11
    const ball = sphereBrep({ x: 0, y: 0, z: 0 }, Z, X, rb)
    const bar = roundBrep(
      { x: d * Math.cos(psi), y: d * Math.sin(psi), z: -rb - 1 },
      Z,
      X,
      q,
      q,
      2 * rb + 2,
      1
    )
    const slice = (t: number) => lens(rb * Math.cos(t), q, d) * rb * Math.cos(t)
    const cuts = [-Math.PI / 2, 0, Math.PI / 2]
    for (const k of [d - q, d + q, q - d]) {
      if (Math.abs(k) < rb) cuts.push(Math.acos(k / rb), -Math.acos(k / rb))
    }
    cuts.sort((a, b) => a - b)
    let shared = 0
    for (let i = 1; i < cuts.length; i++) {
      shared += adaptive(slice, cuts[i - 1], cuts[i], 1e-15)
    }
    for (const [a, b] of [
      [ball, bar],
      [bar, ball],
    ] as const) {
      const measured = (op: "union" | "intersect" | "subtract") => {
        const r = brepBoolean(op, a, b)!
        expect(brepIsClosed(r)).toBe(true)
        return brepVolume(r)
      }
      expect(measured("intersect")).toBeCloseTo(shared, 9)
      expect(measured("union")).toBeCloseTo(
        brepVolume(ball) + brepVolume(bar) - shared,
        9
      )
      expect(measured("subtract")).toBeCloseTo(brepVolume(a) - shared, 9)
    }
    // A slot across the ball's side, its straight sides tangent to its
    // round ends: those smooth edges are no touch, and either first the
    // union is measured about the node.
    const joined = brepBoolean("union", bar, ball)!
    const [c, h, r] = [rb, 0.5, 0.3]
    const slot = extrusionBrep(
      {
        axes: { x: X, y: Y, z: Z },
        elevation: -0.4,
        faces: [
          {
            loops: [
              [
                {
                  kind: "line",
                  start: { x: c - h, y: -r },
                  end: { x: c + h, y: -r },
                },
                {
                  kind: "arc",
                  center: { x: c + h, y: 0 },
                  radius: r,
                  startAngle: -Math.PI / 2,
                  sweep: Math.PI,
                },
                {
                  kind: "line",
                  start: { x: c + h, y: r },
                  end: { x: c - h, y: r },
                },
                {
                  kind: "arc",
                  center: { x: c - h, y: 0 },
                  radius: r,
                  startAngle: Math.PI / 2,
                  sweep: Math.PI,
                },
              ],
            ],
          },
        ],
      },
      { x: 0, y: 0, z: 0.8 }
    )!
    const both =
      brepVolume(joined) +
      brepVolume(slot) -
      brepVolume(brepBoolean("intersect", slot, ball)!)
    for (const [a, b] of [
      [joined, slot],
      [slot, joined],
    ] as const) {
      expect(brepVolume(brepBoolean("union", a, b)!)).toBeCloseTo(both, 9)
    }
  })

  it("combines a bar of 2 whose side passes 3e-5 from a cone's apex, either first, exact (the 7d-9's second reading)", () => {
    // WHY: the cone first, the intersection came 9e-9 off: one rule over
    // eight spans 27 times longer than the one before them, 0.013 beside the
    // meeting's sharp tip by the apex, left 2e-9 of `u`'s run out of the
    // bar's side (`spanGroups`). What they share by sections across Z.
    const cone = roundBrep({ x: 0, y: 0, z: 0 }, Z, X, 5, 5, 10, 0)
    for (const e of [3e-5, -3e-5]) {
      const bar = roundBrep({ x: 2 + e, y: 0, z: -1 }, Z, X, 2, 2, 12, 1)
      const section = (z: number) => lens(0.5 * (10 - z), 2, 2 + e)
      const cuts = [0, 10 - 2 * (4 + e), 10 - 2 * Math.abs(e), 10 - 1e-6, 10]
      let shared = 0
      for (let i = 1; i < cuts.length; i++) {
        shared += adaptive(section, cuts[i - 1], cuts[i], 1e-15)
      }
      for (const [a, b] of [
        [cone, bar],
        [bar, cone],
      ] as const) {
        const measured = (op: "union" | "intersect" | "subtract") =>
          brepVolume(brepBoolean(op, a, b)!)
        expect(measured("intersect")).toBeCloseTo(shared, 9)
        expect(measured("union")).toBeCloseTo(
          brepVolume(cone) + brepVolume(bar) - shared,
          9
        )
        expect(measured("subtract")).toBeCloseTo(brepVolume(a) - shared, 9)
      }
    }
  })

  it("combines big balls tangent at a cone's apex, either first, within 1e-9 (the 7d-9's second reading)", () => {
    // WHY: their unions and differences came up to 3.5e-8 off, what they
    // share exact: the ball's face round the cone reaches a pole of the axis
    // it is measured about, and its columns, from that pole up to its loop,
    // were as long as the ball (`loopReference`). The ball by the formula of
    // the sweep above; what they share by sections, by θ round the ball.
    for (const [r, h, rho] of [
      [4.570197300701402, 5.328088886667974, 3.7863741003506584],
      [2.8016509020375087, 5.5939517228351905, 3.9136781245394374],
      [4.035129351750948, 5.605285302418052, 3.8038845981692426],
    ] as const) {
      const L = Math.hypot(r, h)
      const c = { x: (rho * h) / L, y: 0, z: h - (rho * r) / L }
      const cone = roundBrep({ x: 0, y: 0, z: 0 }, Z, X, r, r, h, 0)
      const ball = sphereBrep(c, Z, X, rho)
      const shared = ballConeShared(r, h, rho, c)
      const vc = (Math.PI * r * r * h) / 3
      const vb = (4 * Math.PI * rho ** 3) / 3
      for (const [a, b, va] of [
        [cone, ball, vc],
        [ball, cone, vb],
      ] as const) {
        const measured = (op: "union" | "intersect" | "subtract") =>
          brepVolume(brepBoolean(op, a, b)!)
        expect(measured("intersect")).toBeCloseTo(shared, 9)
        expect(measured("union")).toBeCloseTo(vc + vb - shared, 9)
        expect(measured("subtract")).toBeCloseTo(va - shared, 9)
      }
    }
  })

  it("refuses a ball tangent at a cone's apex whose faces were all sorted outside, never an empty intersection (a sweep's find)", () => {
    // The ball by the formula above. WHY: the ball first, its meeting by
    // the apex doubled by a loop 0.0094 long, the intersection came back
    // empty where they share 0.21 (before the 7d-9 too).
    const [r, h, rho] = [
      2.7246461627073586, 10.270976600935683, 2.3936066353926435,
    ]
    const L = Math.hypot(r, h)
    const c = { x: (rho * h) / L, y: 0, z: h - (rho * r) / L }
    const cone = roundBrep({ x: 0, y: 0, z: 0 }, Z, X, r, r, h, 0)
    const ball = sphereBrep(c, Z, X, rho)
    expect(ballConeShared(r, h, rho, c)).toBeCloseTo(0.2124, 3)
    for (const [a, b] of [
      [ball, cone],
      [cone, ball],
    ] as const) {
      for (const op of ["intersect", "subtract"] as const) {
        let made: Brep | null
        try {
          made = brepBoolean(op, a, b)
        } catch (e) {
          expect(e).toBeInstanceOf(SolidBooleanError)
          continue
        }
        expect(made).not.toBeNull()
      }
    }
  })

  it("refuses a ball a hair inside the tangent position at a cone's apex at once, either first (the 7d-8's second reading)", () => {
    // The apex 2.2e-9 inside the ball: the meeting's two branches run
    // beside each other along the ruling, the surfaces nearly tangent, in a
    // track of 33,664 points whose every pair of near spans was searched
    // for a node (past 70 s; another past 14 minutes). Past
    // `MAX_NODE_PAIRS` such pairs the surfaces are taken to touch along a
    // curve, as past eight nodes: refused.
    const cone = roundBrep(
      { x: 0, y: 0, z: 0 },
      Z,
      X,
      2.1637798314914107,
      2.1637798314914107,
      6.136570263653994,
      0
    )
    const ball = sphereBrep(
      { x: 1.812455711008722, y: 0, z: 5.4974909498913735 },
      Z,
      X,
      1.9218267564894633
    )
    const started = performance.now()
    for (const [a, b] of [
      [cone, ball],
      [ball, cone],
    ] as const) {
      expect(() => brepBoolean("union", a, b)).toThrow(SolidBooleanError)
    }
    // WHY 15 s: 1.3 s alone; under the gate's coverage with every worker
    // busy several times that, and minutes is what it guards against.
    expect(performance.now() - started).toBeLessThan(15_000)
  })

  it("measures a meeting that runs near a ball's pole exactly (a second reading's finding)", () => {
    // The overlap by rings round the ball's axis: ∫ r · 2α(r) · 2√(25 − r²) dr.
    for (const [r, exact] of [
      [2.9, 165.11296842],
      [2.95, 169.49142571],
      [2.97, 171.24987966],
      [2.999, 173.80666159],
      [2.99999, 173.89408993],
    ]) {
      const both = brepBoolean(
        "intersect",
        sphereBrep({ x: 0, y: 0, z: 0 }, Z, X, 5),
        roundBrep({ x: 3, y: 0, z: -10 }, Z, X, r, r, 20, 1)
      )!
      expect(brepIsClosed(both)).toBe(true)
      expect(brepVolume(both)).toBeCloseTo(exact, 6)
    }
  })

  it("measures a plane's closed edge of one span on the edge itself (a second reading's finding)", () => {
    // A closed cubic Bézier, (0, 0) (12, 0) (0, 12) (0, 0): its area 21.6.
    // WHY: its cap was read as a meeting with the prism's side, one group
    // from its vertex to itself, a chord of nought, and dropped: 144.
    const bezier = {
      degree: 3,
      knots: [0, 0, 0, 0, 1, 1, 1, 1],
      controlPoints: [
        { x: 0, y: 0, z: 0 },
        { x: 12, y: 0, z: 0 },
        { x: 0, y: 12, z: 0 },
        { x: 0, y: 0, z: 0 },
      ],
    }
    const prism = extrusionBrep(
      {
        axes: { x: X, y: Y, z: Z },
        elevation: 0,
        faces: [
          { loops: [[{ kind: "spline", curve: bezier, from: 0, to: 1 }]] },
        ],
      },
      { x: 0, y: 0, z: 10 }
    )!
    expect(brepVolume(prism)).toBeCloseTo(216, 9)
    // Cut by a box, a cap of the spline left on each half.
    const box = boxBrep(
      { x: 2, y: -1, z: -1 },
      { x: 20, y: 0, z: 0 },
      { x: 0, y: 20, z: 0 },
      { x: 0, y: 0, z: 12 }
    )
    const { i, d } = volumes(prism, box)
    expect(i + d).toBeCloseTo(216, 9)
  })

  it("measures the lens a loft's waist leaves beside a box's side (ssi/i43–i45)", () => {
    // The box's sides at y = ±5.04 clear the waist, of radius 5, by 0.04:
    // in its face x = 0 the loft's meridian, r(z) = 5 + (z − 20)²/80, leaves
    // a lens 3.58 long and 0.04 wide. WHY not MASSPROP's 414.2643, 6474.1989
    // and 5450.0291 (which do not even add up: by 0.036): ACIS's fitted
    // curves; the exact intersection is ∫ A(z) dz over the box's heights,
    // A(z) = c√(r² − c²) + r² asin(c/r) where r > c = 5.04, else πr²/2. Its
    // meeting was found once the seeds read the points beside a thin box;
    // then a sliver of a span at the lens' corner, and the box's planes
    // measured on their splines while the loft was measured on the meeting,
    // left the three 1e-4 to 6e-7 off.
    const solid = loft()
    const box = boxBrep(
      { x: 0, y: -5.04, z: 13.7 },
      { x: 10.08, y: 0, z: 0 },
      { x: 0, y: 10.08, z: 0 },
      { x: 0, y: 0, z: 10.08 }
    )
    const { u, i, d } = volumes(solid, box)
    expect(i).toBeCloseTo(414.2505635, 6)
    expect(u).toBeCloseTo(6474.2482352, 6)
    expect(d).toBeCloseTo(5450.0557232, 6)
    // A box whose face x = 0 runs through the axis, past the waist: that
    // face's flux about the origin is nought, so only its closing shows, and
    // the union and the difference came out 6e-7 off where the cap was
    // measured on the spline and the loft on the meeting.
    const past = boxBrep(
      { x: 0, y: -5.45, z: 25.2 },
      { x: 12, y: 0, z: 0 },
      { x: 0, y: 10.9, z: 0 },
      { x: 0, y: 0, z: 3 }
    )
    const v = volumes(solid, past)
    expect(v.i).toBeCloseTo(145.428129, 6)
    expect(v.u).toBeCloseTo(6111.2781577, 6)
    expect(v.d).toBeCloseTo(5718.8781577, 6)
  })

  it("finds a thin rod's meeting with a loft, a loop between the loft's grid lines (a second reading's finding)", () => {
    const solid = loft()
    for (const z of [20.4, 21.2]) {
      const rod = roundBrep({ x: -15, y: 0.1, z }, X, Y, 0.3, 0.3, 30, 1)
      const common = brepBoolean("intersect", solid, rod)!
      expect(common).not.toBeNull()
      const union = brepBoolean("union", solid, rod)!
      expect(brepVolume(common)).toBeGreaterThan(2.5)
      expect(brepVolume(union)).toBeCloseTo(
        brepVolume(solid) + brepVolume(rod) - brepVolume(common),
        6
      )
    }
  })

  it("leaves a closed form's cut of an extruded spline as it was (a second reading's finding)", () => {
    const profile = {
      degree: 3,
      knots: [0, 0, 0, 0, 1, 2, 3, 4, 5, 6, 6, 6, 6],
      controlPoints: [
        { x: 5, y: 0, z: 0 },
        { x: 4, y: 3, z: 0 },
        { x: 0, y: 4, z: 0 },
        { x: -3, y: 5, z: 0 },
        { x: -5, y: 0, z: 0 },
        { x: -4, y: -3, z: 0 },
        { x: 0, y: -4, z: 0 },
        { x: 3, y: -5, z: 0 },
        { x: 5, y: 0, z: 0 },
      ],
    }
    const prism = extrusionBrep(
      {
        axes: { x: X, y: Y, z: Z },
        elevation: 0,
        faces: [
          { loops: [[{ kind: "spline", curve: profile, from: 0, to: 6 }]] },
        ],
      },
      { x: 0, y: 0, z: 10 }
    )!
    const { front, back } = brepSliced(prism, {
      origin: { x: 0, y: 0, z: 5 },
      normal: normalize3({ x: 1, y: 0.2, z: 0.3 })!,
    })
    // What the closed form gave before the general meeting.
    expect(brepVolume(front!)).toBeCloseTo(307.4259849, 6)
    expect(brepVolume(front!) + brepVolume(back!)).toBeCloseTo(
      brepVolume(prism),
      9
    )
  })

  it("unites a ring with a box askew round it (a property's counterexample)", () => {
    // WHY: the ring's face left with two holes was unrolled across them, at
    // a cut chosen by its edges' first points only, and measured 4e-4 short.
    const ring = torusBrep({ x: 0, y: 0, z: 0 }, X, Y, 10.7641, 0.7653)
    const o = {
      x: -0.21287922861483537,
      y: 0.2135644490244698,
      z: -20.35467537172562,
    }
    const at = (x: number, y: number, z: number) => ({
      x: x / 100 - o.x,
      y: y / 100 - o.y,
      z: z / 100 - o.z,
    })
    const box = boxBrep(
      o,
      at(-826.4497114765547, 1525.3039927517896, -1065.1131265634322),
      at(31.008160545006376, -1833.8264676085319, 883.2645973659255),
      at(774.1536280700648, 329.8789197591894, -1853.6190079750556)
    )
    const { u, i, d } = volumes(ring, box)
    const vr = brepVolume(ring)
    expect(u).toBeCloseTo(vr + brepVolume(box) - i, 6)
    expect(d).toBeCloseTo(vr - i, 9)
  })

  it("holds vol(A ∪ B) = vol(A) + vol(B) − vol(A ∩ B) for cylinders crossing askew", () => {
    withTimeLimit(SOLIDS_TIME_LIMIT, () =>
      fc.assert(
        fc.property(
          fc.double({ min: 1, max: 4, noNaN: true }),
          fc.double({ min: -2.5, max: 2.5, noNaN: true }),
          fc.double({ min: -0.6, max: 0.6, noNaN: true }),
          fc.double({ min: -1, max: 1, noNaN: true }),
          (r, offset, slope, rise) => {
            const a = upright()
            const axis = normalize3({ x: 1, y: 0, z: slope })!
            const b = roundBrep(
              { x: -10, y: offset, z: rise - 10 * slope },
              axis,
              Y,
              r,
              r,
              20 / axis.x,
              1
            )
            let v: { u: number; i: number; d: number }
            try {
              v = volumes(a, b)
            } catch (e) {
              // A refusal leaves the solids as they were: rare, safe.
              if (e instanceof SolidBooleanError) return
              throw e
            }
            const va = brepVolume(a)
            const vb = brepVolume(b)
            expect(v.u).toBeCloseTo(va + vb - v.i, 6)
            expect(v.d).toBeCloseTo(va - v.i, 6)
          }
        ),
        { numRuns: 12 }
      )
    )
  })
})

describe("the identity of volumes across lofts, tangencies and faces lying on each other (phase 7d-2)", () => {
  /** Closed, Euler's, and vol(A ∪ B) = vol(A) + vol(B) − vol(A ∩ B); a refusal is allowed, never a wrong figure. */
  let made = 0
  let refused = 0
  const holds = (a: Brep, b: Brep) => {
    // Nothing left (faces only touching, a solid taken whole) is none.
    const measured = (r: Brep | null) => {
      if (!r) return 0
      expect(brepIsClosed(r)).toBe(true)
      expect(eulerHolds(r)).toBe(true)
      return brepVolume(r)
    }
    let v: { u: number; i: number; d: number }
    try {
      v = {
        u: measured(brepBoolean("union", a, b)),
        i: measured(brepBoolean("intersect", a, b)),
        d: measured(brepBoolean("subtract", a, b)),
      }
    } catch (e) {
      if (e instanceof SolidBooleanError) {
        refused++
        return
      }
      throw e
    }
    made++
    const va = brepVolume(a)
    const vb = brepVolume(b)
    expect(v.u).toBeCloseTo(va + vb - v.i, 6)
    expect(v.d).toBeCloseTo(va - v.i, 6)
  }
  // Not held by refusing: most pairs are combined (at least as many as
  // refused where a test says `tied`).
  let tied = false
  afterEach(() => {
    if (tied) expect(made).toBeGreaterThanOrEqual(refused)
    else expect(made).toBeGreaterThan(refused)
    made = 0
    refused = 0
    tied = false
  })

  it("holds for a loft and a box, flush with its ends or through it", () => {
    const solid = loft()
    withTimeLimit(SOLIDS_TIME_LIMIT, () =>
      fc.assert(
        fc.property(
          fc.constantFrom(0, 40, 13.7),
          fc.double({ min: -14, max: 6, noNaN: true }),
          fc.double({ min: 2, max: 12, noNaN: true }),
          fc.boolean(),
          (z, x, size, up) => {
            // Its top or bottom on the loft's end plane, or across it.
            const box = boxBrep(
              { x, y: -size / 2, z: up ? z : z - size },
              { x: size, y: 0, z: 0 },
              { x: 0, y: size, z: 0 },
              { x: 0, y: 0, z: size }
            )
            holds(solid, box)
          }
        ),
        { numRuns: 8 }
      )
    )
  })

  it("holds for a loft and a box whose side its waist clears by a hair, or crosses", () => {
    const solid = loft()
    withTimeLimit(SOLIDS_TIME_LIMIT, () =>
      fc.assert(
        fc.property(
          fc.double({ min: 8, max: 32, noNaN: true }),
          fc.double({ min: -14, max: 6, noNaN: true }),
          // Its sides at y = ±w/2, about the waist's radius of 5.
          fc.double({ min: 9.9, max: 11, noNaN: true }),
          fc.double({ min: 2, max: 12, noNaN: true }),
          (z, x, w, h) => {
            const box = boxBrep(
              { x, y: -w / 2, z },
              { x: 12, y: 0, z: 0 },
              { x: 0, y: w, z: 0 },
              { x: 0, y: 0, z: h }
            )
            holds(solid, box)
          }
        ),
        { numRuns: 8 }
      )
    )
  })

  it("holds for rods through a ball's poles or beside them, tilted or not", () => {
    const ball = sphereBrep({ x: 0, y: 0, z: 0 }, Z, X, 5)
    withTimeLimit(SOLIDS_TIME_LIMIT, () =>
      fc.assert(
        fc.property(
          fc.double({ min: 0.5, max: 4.5, noNaN: true }),
          // Its side through the axis, or off it. WHY not within the
          // tolerance: a pole that near the rod is taken to lie on it, its
          // volume astray by that much times the face (1e-6: 1.3e-5).
          fc.constantFrom(0, 0, 1e-9, 1e-4, 1e-3, 0.01, -1e-4, -0.01),
          fc.constantFrom(0, 0, 0.1, 0.3),
          (r, delta, tilt) => {
            const axis = normalize3({ x: tilt, y: 0, z: 1 })!
            const rod = roundBrep(
              { x: r + delta - 10 * axis.x, y: 0, z: -10 * axis.z },
              axis,
              normalize3({ x: 1, y: 0, z: -tilt })!,
              r,
              r,
              20,
              1
            )
            holds(ball, rod)
          }
        ),
        { numRuns: 8 }
      )
    )
  })

  it("holds for bars through a cone's apex or beside it, tilted or not", () => {
    // WHY 16 runs and `tied`: about 1 in 6 is refused (a vertical bar
    // beside the apex), and over 8 runs "more made than refused" failed one
    // gate in 25 (4 refused); over 16, at least as many made fails one in
    // some 2,500.
    tied = true
    const cone = roundBrep({ x: 0, y: 0, z: 0 }, Z, X, 5, 5, 10, 0)
    withTimeLimit(SOLIDS_TIME_LIMIT, () =>
      fc.assert(
        fc.property(
          within(0.5, 3),
          // WHY not a millionth beside it: the curve comes back past the
          // apex in hundreds of tiny spans, seconds a pair.
          fc.constantFrom(0, 0, 1e-9, 1e-4, 1e-3, 0.01, -1e-4, -0.01),
          fc.constantFrom(0, 0, 0.1, 0.3),
          within(11, 14),
          (r, delta, tilt, h) => {
            const axis = normalize3({ x: tilt, y: 0, z: 1 })!
            const bar = roundBrep(
              { x: r + delta - axis.x, y: 0, z: -axis.z },
              axis,
              normalize3({ x: 1, y: 0, z: -tilt })!,
              r,
              r,
              h,
              1
            )
            holds(cone, bar)
          }
        ),
        { numRuns: 16 }
      )
    )
  })

  it("holds for a cylinder lying in a box's face, tangent to its sides or not", () => {
    withTimeLimit(SOLIDS_TIME_LIMIT, () =>
      fc.assert(
        fc.property(
          fc.double({ min: 2, max: 8, noNaN: true }),
          fc.constantFrom(0, 1, 0.37),
          // In quarters: a cap on the box's end or well off it. WHY: one
          // within the model's tolerance of it (7.5e-9) is taken to lie on
          // it, and the volumes stray by that much times the area.
          fc.integer({ min: -16, max: 16 }).map((k) => k / 4),
          fc.integer({ min: 12, max: 60 }).map((k) => k / 4),
          (w, tight, start, length) => {
            const box = boxBrep(
              { x: 0, y: 0, z: 0 },
              { x: 10, y: 0, z: 0 },
              { x: 0, y: 2 * w, z: 0 },
              { x: 0, y: 0, z: 10 }
            )
            // Its axis on the box's top, its radius the half width: tangent
            // to both sides along their top edges (ssi/i32).
            const r = tight === 1 ? w : tight === 0 ? w / 2 : w * 0.37
            const rod = roundBrep(
              { x: start, y: w, z: 10 },
              X,
              Y,
              r,
              r,
              length,
              1
            )
            holds(box, rod)
          }
        ),
        { numRuns: 8 }
      )
    )
  })

  it("holds for a cylinder and an extruded spline circle lying on it, case by case", () => {
    const w = Math.SQRT1_2
    const circle = {
      degree: 2,
      knots: [0, 0, 0, 0.25, 0.25, 0.5, 0.5, 0.75, 0.75, 1, 1, 1],
      controlPoints: [
        { x: 5, y: 0, z: 0 },
        { x: 5, y: 5, z: 0 },
        { x: 0, y: 5, z: 0 },
        { x: -5, y: 5, z: 0 },
        { x: -5, y: 0, z: 0 },
        { x: -5, y: -5, z: 0 },
        { x: 0, y: -5, z: 0 },
        { x: 5, y: -5, z: 0 },
        { x: 5, y: 0, z: 0 },
      ],
      weights: [1, w, 1, w, 1, w, 1, w, 1],
    }
    const prism = extrusionBrep(
      {
        axes: { x: X, y: Y, z: Z },
        elevation: 0,
        faces: [
          { loops: [[{ kind: "spline", curve: circle, from: 0, to: 1 }]] },
        ],
      },
      { x: 0, y: 0, z: 10 }
    )!
    // A table, not a property: each pair inverts the spline's profile at
    // every point it sorts, which under the gate's coverage outran the
    // properties' time. Below, flush with, across, inside and over each end,
    // the cylinder's seam turned round the spline's start.
    for (const [base, height, turn] of [
      [-8, 20, 0.3],
      [0, 10, 0],
      [5, 10, 1.2],
      [2, 3, 2.5],
      [-3, 8, 4],
      [8, 5, 0.7],
      [-8, 2, 5.5],
      [0, 2, 3.1],
    ]) {
      const x = { x: Math.cos(turn), y: Math.sin(turn), z: 0 }
      holds(roundBrep({ x: 0, y: 0, z: base }, Z, x, 5, 5, height, 1), prism)
    }
  })
})

describe("the loops of a meeting between both surfaces' grid lines (phase 7d-4)", () => {
  /**
   * The lens a rod of radius `r` leaves in a solid of revolution about Z of
   * radius `R(z)`, the rod running square to the axis at `d` from it and
   * height `z0`: across the rod by its section's angle, along it in closed
   * form, ∫ 2√(R² − x²) dx = x√(R² − x²) + R² asin(x / R).
   */
  function grazed(R: (z: number) => number, d: number, z0: number, r: number) {
    const reach = (th: number) =>
      R(z0 + r * Math.sin(th)) - d + r * Math.cos(th)
    let best = 0
    let most = -Infinity
    for (let i = 0; i <= 2000; i++) {
      const th = -Math.PI / 2 + (Math.PI * i) / 2000
      if (reach(th) > most) [best, most] = [th, reach(th)]
    }
    if (!(most > 0)) return 0
    const edge = (a: number, b: number) => {
      for (let k = 0; k < 200; k++) {
        const m = (a + b) / 2
        if (reach(m) > 0 === reach(a) > 0) a = m
        else b = m
      }
      return (a + b) / 2
    }
    const lo = reach(-Math.PI / 2) > 0 ? -Math.PI / 2 : edge(-Math.PI / 2, best)
    const hi = reach(Math.PI / 2) > 0 ? Math.PI / 2 : edge(best, Math.PI / 2)
    return integral(
      (th) => {
        const w = r * Math.cos(th)
        const Rz = R(z0 + r * Math.sin(th))
        const x0 = d - w
        const x1 = Math.min(d + w, Rz)
        if (!(x1 > x0)) return 0
        const F = (x: number) =>
          x * Math.sqrt(Math.max(0, Rz * Rz - x * x)) +
          Rz * Rz * Math.asin(Math.min(1, x / Rz))
        return (F(x1) - F(x0)) * w
      },
      lo,
      hi
    )
  }

  /** ∫ f over [a, b] by Gauss–Legendre of 8 points on each of 400 pieces. */
  function integral(f: (x: number) => number, a: number, b: number) {
    const x = [
      0.1834346424956498, 0.525532409916329, 0.7966664774136267,
      0.9602898564975363,
    ]
    const w = [
      0.362683783378362, 0.3137066458778873, 0.2223810344533745,
      0.1012285362903763,
    ]
    const n = 400
    const h = (b - a) / n
    let sum = 0
    for (let i = 0; i < n; i++) {
      const m = a + (i + 0.5) * h
      for (let k = 0; k < 4; k++) {
        sum += (w[k] * (f(m - (x[k] * h) / 2) + f(m + (x[k] * h) / 2)) * h) / 2
      }
    }
    return sum
  }

  /**
   * The loft's radius at a height: its sections are coaxial circles, so it
   * is a solid of revolution, read off a meridian of its face by Newton on
   * the height.
   */
  function loftRadius(solid: Brep) {
    const face = solid.faces.find((f) => f.surface.kind === "nurbs")!
    const s = face.surface as Curved
    const [u] = face.domain!.u
    const [v0, v1] = face.domain!.v
    return (z: number) => {
      let v = v0 + ((v1 - v0) * z) / 40
      for (let k = 0; k < 30; k++) {
        const { p, dv } = surfaceFrame(s, u, v)
        const step = (p.z - z) / dv.z
        v -= step
        if (Math.abs(step) <= 1e-15 * (v1 - v0)) break
      }
      const { p } = surfaceFrame(s, u, v)
      return Math.hypot(p.x, p.y)
    }
  }

  /** A rod of radius `r` and 40 long, square to Z at `d` from it, height `z`, across the ray at `phi`. */
  function rodAt(phi: number, d: number, z: number, r: number) {
    const out = { x: Math.cos(phi), y: Math.sin(phi), z: 0 }
    const along = { x: -Math.sin(phi), y: Math.cos(phi), z: 0 }
    const base = {
      x: d * out.x - 20 * along.x,
      y: d * out.y - 20 * along.y,
      z,
    }
    return roundBrep(base, along, out, r, r, 40, 1)
  }

  it("finds a thin rod grazing a loft off its grid lines, where the union came out as if they did not touch", () => {
    const solid = loft()
    // A rod of 0.05 a thousandth into the waist, at 0.37 rad round it: a
    // loop 0.2 long between rows 1.7 apart and columns 0.65 apart.
    const rod = rodAt(0.37, 5.049, 20.013, 0.05)
    const common = brepBoolean("intersect", solid, rod)!
    expect(common).not.toBeNull()
    expect(brepIsClosed(common)).toBe(true)
    expect(eulerHolds(common)).toBe(true)
    const exact = grazed(loftRadius(solid), 5.049, 20.013, 0.05)
    expect(exact).toBeGreaterThan(1e-6)
    expect(Math.abs(brepVolume(common) - exact)).toBeLessThan(5e-8)
    const union = brepBoolean("union", solid, rod)!
    expect(brepVolume(union)).toBeCloseTo(
      brepVolume(solid) + brepVolume(rod) - brepVolume(common),
      9
    )
  })

  it("finds a plane's loop on a loft's bulge off its grid lines, where only the loft's own grid is searched", () => {
    // Circles of 5, 10 and 5: its bulge, 10 across at 20 high. A box's face
    // a ten thousandth into it, 0.37 rad round: a plane has no grid of its own.
    const bulge = loftBrep([circle(0, 5), circle(20, 10), circle(40, 5)], {
      law: "smooth",
      noTwist: true,
      alignDirection: true,
      simplify: true,
    }).brep!
    const R = loftRadius(bulge)
    const d = R(20) - 1e-4
    const phi = 0.37
    const out = { x: Math.cos(phi), y: Math.sin(phi), z: 0 }
    const across = { x: -Math.sin(phi), y: Math.cos(phi), z: 0 }
    const box = boxBrep(
      {
        x: d * out.x - 5 * across.x,
        y: d * out.y - 5 * across.y,
        z: 15,
      },
      { x: 5 * out.x, y: 5 * out.y, z: 0 },
      { x: 10 * across.x, y: 10 * across.y, z: 0 },
      { x: 0, y: 0, z: 10 }
    )
    const common = brepBoolean("intersect", bulge, box)!
    expect(common).not.toBeNull()
    expect(brepIsClosed(common)).toBe(true)
    expect(eulerHolds(common)).toBe(true)
    // The lens: across each height, the circle's segment past the plane.
    const segment = (z: number) => {
      const r = R(z)
      return r > d ? r * r * Math.acos(d / r) - d * Math.sqrt(r * r - d * d) : 0
    }
    let lo = 20
    let hi = 20
    while (segment(lo - 0.01) > 0) lo -= 0.01
    while (segment(hi + 0.01) > 0) hi += 0.01
    const edge = (inside: number, outside: number) => {
      for (let k = 0; k < 60; k++) {
        const m = (inside + outside) / 2
        if (segment(m) > 0) inside = m
        else outside = m
      }
      return inside
    }
    const exact = integral(segment, edge(lo, lo - 0.01), edge(hi, hi + 0.01))
    expect(exact).toBeGreaterThan(5e-7)
    expect(Math.abs(brepVolume(common) - exact)).toBeLessThan(5e-8)
  })

  it("follows a thin rod's loop on a ball from its sharp tip, round once (a property's counterexample)", () => {
    // WHY: marched from the lens's end, where its two branches run closer
    // than a step, the march missed its start coming back and went round
    // again, and the passes were taken for nodes: refused after 12 s.
    const ball = sphereBrep({ x: 0, y: 0, z: 0 }, Z, X, 10)
    const R = (z: number) => Math.sqrt(Math.max(0, 100 - z * z))
    const [phi, depth, r, lift] = [
      0.00007789746188481772, 0.0010003042221069336, 0.020002937316894533,
      -0.023030567169189456,
    ]
    const d = R(lift) + r - depth
    const common = brepBoolean("intersect", ball, rodAt(phi, d, lift, r))!
    expect(brepIsClosed(common)).toBe(true)
    expect(eulerHolds(common)).toBe(true)
    const exact = grazed(R, d, lift, r)
    expect(Math.abs(brepVolume(common) - exact)).toBeLessThan(
      2e-3 * exact + 5e-8
    )
  })

  it("measures a thin rod's lens the same all round a ball, from the loop's own height (a property's counterexample)", () => {
    // WHY: the ball's face integrated its columns up from its pole, 10³
    // each where the lens is 10⁻⁶, by Gauss along a loop marched from its
    // sharp tip, which left out up to 47 % of it by where it lay round the
    // ball (seed 766618943: 9.68e-7 where it is 1.396e-6) and gave 54 times
    // it at 21π/32; the loop marched from where it runs straightest, still
    // 4e-5. The lens is the same all round.
    const ball = sphereBrep({ x: 0, y: 0, z: 0 }, Z, X, 10)
    const R = (z: number) => Math.sqrt(Math.max(0, 100 - z * z))
    const [depth, r, lift] = [
      0.0010004148483276367, 0.02000053405761719, -0.03447303771972657,
    ]
    const d = R(lift) + r - depth
    const exact = grazed(R, d, lift, r)
    expect(exact).toBeCloseTo(1.3962566e-6, 12)
    const phis = [2.1524566746888305, (21 * Math.PI) / 32]
    for (let k = 0; k < 16; k++) phis.push((k * Math.PI) / 8)
    for (const phi of phis) {
      const common = brepBoolean("intersect", ball, rodAt(phi, d, lift, r))!
      expect(brepIsClosed(common)).toBe(true)
      expect(eulerHolds(common)).toBe(true)
      expect(Math.abs(brepVolume(common) - exact)).toBeLessThan(1e-6 * exact)
    }
  })

  it("follows a thin lens's loop from its tip, lost one way, wavering there or never closing on it (a sweep's finds and seed -654663186)", () => {
    // WHY: from the lens's tip, the surfaces nearly tangent there, the march
    // one way was lost at once and the other went round more than once; or
    // it went round once and, back at its tip, crossed between the branches
    // a hundred times before it closed: nodes all along, refused; or, a
    // lens a ten-thousandth deep, it went round until its points ran out.
    const ball = sphereBrep({ x: 0, y: 0, z: 0 }, Z, X, 10)
    const R = (z: number) => Math.sqrt(Math.max(0, 100 - z * z))
    for (const [phi, depth, r, lift] of [
      [
        2.0617, 0.0010004148483276367, 0.02000053405761719,
        -0.03447303771972657,
      ],
      [
        2.5273292218408367, 0.0009303312301635742, 0.02000347137451172,
        0.049999046325683597,
      ],
      [
        0.00005992112452678286, 0.00010025663375854492, 0.02,
        -0.04999856948852539,
      ],
    ]) {
      const d = R(lift) + r - depth
      const common = brepBoolean("intersect", ball, rodAt(phi, d, lift, r))!
      expect(brepIsClosed(common)).toBe(true)
      expect(eulerHolds(common)).toBe(true)
      const exact = grazed(R, d, lift, r)
      expect(Math.abs(brepVolume(common) - exact)).toBeLessThan(1e-6 * exact)
    }
  })

  it("finds a thin rod's loop on a ball or a loft wherever it grazes it, exact by an integral of its own", () => {
    const solid = loft()
    const ball = sphereBrep({ x: 0, y: 0, z: 0 }, Z, X, 10)
    const radius = loftRadius(solid)
    withTimeLimit(SOLIDS_TIME_LIMIT, () =>
      fc.assert(
        fc.property(
          fc.boolean(),
          within(0, 2 * Math.PI),
          within(1e-4, 0.03),
          within(0.02, 0.3),
          within(-0.05, 0.05),
          (onBall, phi, depth, r, lift) => {
            const R = onBall
              ? (z: number) => Math.sqrt(Math.max(0, 100 - z * z))
              : radius
            const z = onBall ? lift : 20 + lift
            const d = R(z) + r - depth
            const rod = rodAt(phi, d, z, r)
            const other = onBall ? ball : solid
            const common = brepBoolean("intersect", other, rod)
            expect(common).not.toBeNull()
            expect(brepIsClosed(common!)).toBe(true)
            expect(eulerHolds(common!)).toBe(true)
            const exact = grazed(R, d, z, r)
            // Down to a ten-thousandth deep, a lens of 2e-8: each face
            // measured from its loop's own height, within a millionth of it
            // (6.2e-8 the worst of 1,200 swept); a loop missed would leave
            // nothing.
            expect(Math.abs(brepVolume(common!) - exact)).toBeLessThanOrEqual(
              1e-6 * exact
            )
          }
        ),
        { numRuns: 6 }
      )
    )
  })
})

describe("a cone cut beside its apex", () => {
  it("holds the identity of volumes for a bar taking a cone's apex away by 1e-4 (the gate's 7d-7 seed)", () => {
    // Measured from halfway up its loop the cone's face came 1.06e-7 off;
    // from its apex, 2e-12.
    const r = 0.6567056504486893
    const cone = roundBrep({ x: 0, y: 0, z: 0 }, Z, X, 5, 5, 10, 0)
    const bar = roundBrep(
      { x: r - 1e-4, y: 0, z: -1 },
      Z,
      X,
      r,
      r,
      13.654922444067875,
      1
    )
    const [u, i, d] = (["union", "intersect", "subtract"] as const).map((op) =>
      brepVolume(brepBoolean(op, cone, bar)!)
    )
    expect(u).toBeCloseTo(brepVolume(cone) + brepVolume(bar) - i, 9)
    expect(d).toBeCloseTo(brepVolume(cone) - i, 9)
  })

  it("measures a cone less a bar a thousandth beside its apex exact (the gate's seed -143611804)", () => {
    // The cut turns the cone's angle half a turn within a span of its
    // marched edge: with the cone measured from the loop's own height, not
    // its apex, the difference came 5.8e-7 short.
    const r = 2.6588455405179383
    const c = r + 0.001
    const cone = roundBrep({ x: 0, y: 0, z: 0 }, Z, X, 5, 5, 10, 0)
    const bar = roundBrep({ x: c, y: 0, z: -1 }, Z, X, r, r, 11, 1)
    // ∫ the lens of the cone's section, 5(1 − z/10) round the axis, and the
    // bar's, r round c, up to where they part at 0.001; graded towards
    // there, where the lens closes as a root.
    const lens = (r1: number) => {
      const at = (a: number, b: number) =>
        Math.acos(Math.min(1, (c * c + a * a - b * b) / (2 * c * a)))
      const k = (-c + r1 + r) * (c + r1 - r) * (c - r1 + r) * (c + r1 + r)
      return (
        r1 * r1 * at(r1, r) + r * r * at(r, r1) - Math.sqrt(Math.max(0, k)) / 2
      )
    }
    const top = 10 * (1 - (c - r) / 5)
    const cuts = [
      0,
      ...Array.from({ length: 41 }, (_, k) => top - top * 2 ** -k * 0.999999),
      top,
    ]
    let inside = 0
    for (let k = 1; k < cuts.length; k++) {
      for (const { t, w } of gaussRule(cuts[k - 1], cuts[k], 8)) {
        inside += w * lens(5 * (1 - t / 10))
      }
    }
    const cut = brepBoolean("subtract", cone, bar)!
    expect(brepIsClosed(cut)).toBe(true)
    expect(eulerHolds(cut)).toBe(true)
    expect(brepVolume(cut)).toBeCloseTo((250 * Math.PI) / 3 - inside, 9)
    expect(brepVolume(brepBoolean("intersect", cone, bar)!)).toBeCloseTo(
      inside,
      9
    )
  })
})

describe("the 7d-10's second readings' figures, exact or refused (7d-11)", () => {
  /** What two bars square to each other share, the Z one of `rb` and the X one of `ra` at y = `y0`: across Y, a rectangle 2wa by 2wb. */
  const barsShared = (rb: number, ra: number, y0: number) => {
    const lo = Math.max(-rb, y0 - ra)
    const hi = Math.min(rb, y0 + ra)
    const f = (s: number) =>
      4 *
      Math.sqrt(Math.max(0, ra * ra - (s - y0) ** 2)) *
      Math.sqrt(Math.max(0, rb * rb - s * s))
    const cuts = [lo, y0, 0, hi].sort((a, b) => a - b)
    let sum = 0
    for (let i = 1; i < cuts.length; i++) {
      sum += adaptive(f, cuts[i - 1], cuts[i], 1e-15)
    }
    return sum
  }
  const bars = (rb: number, ra: number, y0: number, lz: number, lx: number) =>
    [
      roundBrep({ x: 0, y: 0, z: -lz / 2 }, Z, X, rb, rb, lz, 1),
      roundBrep({ x: -lx / 2, y: y0, z: 0 }, X, Y, ra, ra, lx, 1),
    ] as const

  it("combines two bars square to each other with radii 6e-6 apart, either first, exact", () => {
    // WHY: each loop of their quartic bends within 2e-3 of the thinner
    // one's angle where it passes the other, and fitted through points even
    // in that angle the spline cut the bend toward the other loop, 0.012
    // away: what they share came 2.44e-4 short, either first.
    const [rb, ra] = [2.7812034119851887, 2.7811970792923866]
    const [zBar, xBar] = bars(rb, ra, 0, 8.799520297810211, 9.900229721562937)
    const shared = barsShared(rb, ra, 0)
    for (const [a, b] of [
      [zBar, xBar],
      [xBar, zBar],
    ] as const) {
      const { u, i, d } = volumes(a, b)
      expect(i).toBeCloseTo(shared, 9)
      expect(u).toBeCloseTo(brepVolume(zBar) + brepVolume(xBar) - shared, 9)
      expect(d).toBeCloseTo(brepVolume(a) - shared, 9)
    }
  })

  it("combines two bars whose axes cross 0.16 rad from parallel, radii 1e-8 apart, either first, exact (a second reading's finding)", () => {
    // WHY: one step of the turn left a chord 1.2 long beside the bend's of
    // 2.5e-4, and the cubic through them overshot 1e-3 off the surfaces:
    // what they share came 1.1e-7 of it over (`QUARTIC_GRADE`). Across Z,
    // their strips' parallelogram, 4 wa wb / sin s.
    const s = 0.16
    const d = 1e-8
    const L = (2.8 * (2 - d)) / Math.sin(s)
    const a = roundBrep({ x: -L / 2, y: 0, z: 0 }, X, Y, 1, 1, L, 1)
    const b = roundBrep(
      { x: (-L / 2) * Math.cos(s), y: (-L / 2) * Math.sin(s), z: 0 },
      { x: Math.cos(s), y: Math.sin(s), z: 0 },
      Z,
      1 - d,
      1 - d,
      L,
      1
    )
    const r = 1 - d
    const f = (t: number) =>
      (4 *
        Math.sqrt(Math.max(0, 1 - t * t)) *
        Math.sqrt(Math.max(0, r * r - t * t))) /
      Math.sin(s)
    const shared = adaptive(f, -r, 0, 1e-15) + adaptive(f, 0, r, 1e-15)
    for (const [x, y] of [
      [a, b],
      [b, a],
    ] as const) {
      const { u, i, d: diff } = volumes(x, y)
      expect(i / shared).toBeCloseTo(1, 11)
      expect(u).toBeCloseTo(brepVolume(a) + brepVolume(b) - shared, 7)
      expect(diff).toBeCloseTo(brepVolume(x) - shared, 7)
    }
  })

  it("refuses two bars whose radii, or whose axes, are apart by less than the tolerance yet more than a trace", () => {
    // WHY: taken as one radius, or as axes that cross, the faces are
    // measured to curves off the other surface by that much times their
    // area: radii 1e-10 apart came 4.5e-9 off, axes 5.7e-7 apart 1.55e-5
    // (a sweep's find; 1.06e-8 at 1e-10, the 7d-10's second reading).
    for (const [rb, ra, y0] of [
      [2.857442236621864, 2.857442236621864 - 1.0333200961554212e-10, 0],
      [3.9179962013149634, 3.9179962013149634, -5.665750539165151e-7],
    ]) {
      const [zBar, xBar] = bars(rb, ra, y0, 12, 12)
      for (const [a, b] of [
        [zBar, xBar],
        [xBar, zBar],
      ] as const) {
        expect(() => brepBoolean("intersect", a, b)).toThrow(SolidBooleanError)
      }
    }
    // Axes within 0.005 rad of parallel, radii apart: refused.
    const flat = (s: number) => [
      roundBrep({ x: -1000, y: 0, z: 0 }, X, Y, 1, 1, 2000, 1),
      roundBrep(
        { x: -1000 * Math.cos(s), y: -1000 * Math.sin(s), z: 0 },
        { x: Math.cos(s), y: Math.sin(s), z: 0 },
        Z,
        1 - 1e-6,
        1 - 1e-6,
        2000,
        1
      ),
    ]
    const [p, q] = flat(0.001)
    expect(() => brepBoolean("intersect", p, q)).toThrow(SolidBooleanError)
    // A trace apart, one radius and crossing: still the ellipses, exact.
    const [zBar, xBar] = bars(2.5, 2.5 - 1e-13, 1e-13, 12, 12)
    expect(volumes(zBar, xBar).i).toBeCloseTo(barsShared(2.5, 2.5, 0), 9)
  })

  it("measures a bar whose side passes 1.6e-9 inside a cone's apex about the apex, either first, exact or refused", () => {
    // WHY: their faces leave a pinhole at the apex, where the meeting crosses
    // itself, and measured about the bar's first vertex the union came
    // 3.3e-7 off, the bar first (`brepMeasurePoint`). What they share by
    // sections across Z.
    const e = -1.6225634404729418e-9
    const cone = roundBrep({ x: 0, y: 0, z: 0 }, Z, X, 5, 5, 10, 0)
    const bar = roundBrep({ x: 2 + e, y: 0, z: -1 }, Z, X, 2, 2, 12, 1)
    const section = (z: number) => lens(0.5 * (10 - z), 2, 2 + e)
    const cuts = [0, 10 - 2 * (4 + e), 10 - 2 * Math.abs(e), 10 - 1e-6, 10]
    let shared = 0
    for (let i = 1; i < cuts.length; i++) {
      shared += adaptive(section, cuts[i - 1], cuts[i], 1e-15)
    }
    let made = 0
    for (const [a, b] of [
      [cone, bar],
      [bar, cone],
    ] as const) {
      for (const [op, want] of [
        ["intersect", shared],
        ["union", brepVolume(cone) + brepVolume(bar) - shared],
        ["subtract", brepVolume(a) - shared],
      ] as const) {
        let r: Brep
        try {
          r = brepBoolean(op, a, b)!
        } catch (err) {
          expect(err).toBeInstanceOf(SolidBooleanError)
          continue
        }
        made++
        expect(brepIsClosed(r)).toBe(true)
        expect(brepVolume(r)).toBeCloseTo(want, 9)
      }
    }
    expect(made).toBeGreaterThan(1)
  })

  it("measures two such unions apart each about its own apex, either first (the 7d-12's second reading)", () => {
    // WHY: measured about the first one's apex, the other's pinhole moved
    // the volume with the distance between them: 6.9e-5 off 1,000 apart,
    // 8.3e-5 the other first, and MASSPROP's alike (`brepMeasureParts`).
    const e = -1.6225634404729418e-9
    const cone = roundBrep({ x: 0, y: 0, z: 0 }, Z, X, 5, 5, 10, 0)
    const bar = roundBrep({ x: 2 + e, y: 0, z: -1 }, Z, X, 2, 2, 12, 1)
    const one = brepBoolean("union", bar, cone)!
    const each = brepVolume(one)
    for (const t of [
      { x: 1000, y: 0, z: 0 },
      { x: 50, y: 50, z: 0 },
    ]) {
      const other = brepMapped(
        one,
        (p) => ({ x: p.x + t.x, y: p.y + t.y, z: p.z + t.z }),
        (d) => d,
        false
      )
      for (const [a, b] of [
        [one, other],
        [other, one],
      ] as const) {
        const both = brepBoolean("union", a, b)!
        expect(brepVolume(both)).toBeCloseTo(2 * each, 9)
        expect(brepMoments(both).measure).toBeCloseTo(2 * each, 9)
      }
    }
  })
})

describe("a torus and a cylinder of its tube's radius that touch it (the 7d-13's)", () => {
  // Turned in space, as SWEEP turned makes them: a spine of 20, a tube of 2.
  const m = [
    [0.2910449525423887, -0.7741651500476845, 0.5621042216984721],
    [-0.7489676419262155, 0.1811943377653229, 0.6373508322025402],
    [-0.595264904850843, -0.6064956161535154, -0.527088949456811],
  ]
  const turn = (v: Vec3): Vec3 => ({
    x: m[0][0] * v.x + m[0][1] * v.y + m[0][2] * v.z,
    y: m[1][0] * v.x + m[1][1] * v.y + m[1][2] * v.z,
    z: m[2][0] * v.x + m[2][1] * v.y + m[2][2] * v.z,
  })
  const torus: BrepSurface = {
    kind: "torus",
    center: turn({ x: 60, y: 0, z: 0 }),
    axis: turn(Z),
    xAxis: turn(X),
    majorRadius: 20,
    minorRadius: 2,
  }
  const cylinder = (origin: Vec3, axis: Vec3): BrepSurface => ({
    kind: "cylinder",
    origin: turn(origin),
    axis: turn(axis),
    xAxis: turn(Z),
    radius: 2,
    ratio: 1,
  })
  const box = {
    min: { x: -200, y: -200, z: -200 },
    max: { x: 200, y: 200, z: 200 },
  }
  const top = turn({ x: 40, y: 0, z: 2 })
  const bottom = turn({ x: 40, y: 0, z: -2 })

  /** The most a curve's points lie off either surface, of 400 along it. */
  function off(c: SpaceCurve, s: BrepSurface): number {
    const trace = spaceTrace(c, box)
    let most = 0
    for (let i = 0; i <= 400; i++) {
      const q = trace.point(trace.t0 + ((trace.t1 - trace.t0) * i) / 400)
      for (const on of [torus, s]) {
        most = Math.max(most, Math.abs(surfaceLevel(on, q).value))
      }
    }
    return most
  }

  it("meets the one along the spine's tangent in the tube's circle and a loop through its top and bottom", () => {
    const along = cylinder({ x: 40, y: -7, z: 0 }, Y)
    const meeting = surfacesMeet(torus, along, box, MODEL_TOLERANCE)
    if (typeof meeting === "string") throw new Error(meeting)
    expect(meeting.map((c) => c.kind)).toEqual(["circle", "spline"])
    const [circle, loop] = meeting
    expect(off(circle, along)).toBeLessThan(1e-12)
    // Within a marched meeting's own fit, a quarter of the tolerance (2.1e-7
    // where it bends round the cylinder's side, beyond the faces in SWEEP).
    expect(off(loop, along)).toBeLessThan(MODEL_TOLERANCE / 4)
    const trace = spaceTrace(loop, box)
    for (const q of [top, bottom]) {
      expect(traceNearest(trace, q).distance).toBeLessThan(1e-12)
    }
    expect(surfacesMeet(along, torus, box, MODEL_TOLERANCE)).toEqual(meeting)
  })

  it("fits that loop within a quarter of the tolerance however large the torus", () => {
    // Through a set number of points a spine of 2000 and a tube of 200 left
    // it 2.1e-5 off (a second reading's finding): the fit is checked.
    const big: BrepSurface = {
      ...torus,
      center: turn({ x: 3000, y: 0, z: 0 }),
      majorRadius: 2000,
      minorRadius: 200,
    }
    const along: BrepSurface = {
      kind: "cylinder",
      origin: turn({ x: 1000, y: -700, z: 0 }),
      axis: turn(Y),
      xAxis: turn(Z),
      radius: 200,
      ratio: 1,
    }
    const wide = {
      min: { x: -9000, y: -9000, z: -9000 },
      max: { x: 9000, y: 9000, z: 9000 },
    }
    const meeting = surfacesMeet(big, along, wide, MODEL_TOLERANCE)
    if (typeof meeting === "string") throw new Error(meeting)
    expect(meeting.map((c) => c.kind)).toEqual(["circle", "spline"])
    const trace = spaceTrace(meeting[1], wide)
    let most = 0
    for (let i = 0; i <= 4000; i++) {
      const q = trace.point(trace.t0 + ((trace.t1 - trace.t0) * i) / 4000)
      for (const on of [big, along]) {
        most = Math.max(most, Math.abs(surfaceLevel(on, q).value))
      }
    }
    expect(most).toBeLessThan(MODEL_TOLERANCE / 4)
  })

  it("meets the one along a radius in two loops by each end that cross at the tube's top and bottom", () => {
    const radial = cylinder({ x: 30, y: 0, z: 0 }, X)
    const meeting = surfacesMeet(torus, radial, box, MODEL_TOLERANCE)
    if (typeof meeting === "string") throw new Error(meeting)
    expect(meeting.map((c) => c.kind)).toEqual([
      "spline",
      "spline",
      "spline",
      "spline",
    ])
    for (const loop of meeting) expect(off(loop, radial)).toBeLessThan(1e-8)
    // A pair by each end of the radius: through the tube's top and bottom
    // there, where they cross.
    const traces = meeting.map((c) => spaceTrace(c, box))
    for (const x of [40, 80]) {
      const ends = [turn({ x, y: 0, z: 2 }), turn({ x, y: 0, z: -2 })]
      const pair = traces.filter((trace) =>
        ends.every((q) => traceNearest(trace, q).distance < 1e-12)
      )
      expect(pair).toHaveLength(2)
      const crossings = traceMeetings(pair[0], pair[1], MODEL_TOLERANCE).map(
        (t) => pair[0].point(t)
      )
      expect(crossings).toHaveLength(2)
      for (const q of crossings) {
        expect(
          Math.min(...ends.map((end) => length3(sub3(q, end))))
        ).toBeLessThan(1e-12)
      }
    }
  })
})

describe("a cylinder a hair off an extruded rational circle (ssi/i35, the 7d-13's)", () => {
  // The circle of 5 as a rational spline from `turn`.
  const w = Math.SQRT1_2
  const circleFrom = (turn: number) => ({
    degree: 2,
    knots: [0, 0, 0, 0.25, 0.25, 0.5, 0.5, 0.75, 0.75, 1, 1, 1],
    controlPoints: [0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => {
      const a = turn + (k * Math.PI) / 4
      const s = k % 2 === 1 ? Math.SQRT2 : 1
      return { x: 5 * s * Math.cos(a), y: 5 * s * Math.sin(a), z: 0 }
    }),
    weights: [1, w, 1, w, 1, w, 1, w, 1],
  })

  it("reads a spline's edge on [0, 1] along it, never as a segment", () => {
    // WHY: its ends' derivatives bit-equal, it was taken for a segment: a
    // closed one, leaving its start as it comes back to it, read a point on
    // it 10 away; an open Bézier, SPLINE's of five control points, whose
    // ends' derivatives are its chord, 0.35 (a second reading's finding).
    const O = { x: 0, y: 0, z: 0 }
    const trace = curveTrace(O, O, {
      start: 0,
      end: 0,
      curve: { kind: "spline", curve: circleFrom(0.9630297303280645) },
    })
    for (let k = 0; k < 24; k++) {
      const a = (k * Math.PI) / 12
      const q = { x: 5 * Math.cos(a), y: 5 * Math.sin(a), z: 0 }
      expect(traceNearest(trace, q).distance).toBeLessThan(1e-12)
    }
    const bezier = {
      degree: 4,
      knots: [0, 0, 0, 0, 0, 1, 1, 1, 1, 1],
      controlPoints: [
        [4, 0],
        [3, 0],
        [1, 2],
        [1, 0],
        [0, 0],
      ].map(([x, y]) => ({ x, y, z: 0 })),
    }
    const open = curveTrace({ x: 4, y: 0, z: 0 }, O, {
      start: 0,
      end: 1,
      curve: { kind: "spline", curve: bezier },
    })
    for (const t of [0.1, 0.3, 0.5, 0.7, 0.9]) {
      const q = bsplinePoint(bezier, t)
      expect(traceNearest(open, q).distance).toBeLessThan(1e-12)
    }
  })

  // The circle extruded 10 high from `turn`, and a cylinder from 5 to 15 of
  // 5 + δ, its seam at `seam`: what they share and each less the other.
  const pair = (delta: number, turn: number, seam: number) => {
    const prism = extrusionBrep(
      {
        axes: { x: X, y: Y, z: Z },
        elevation: 0,
        faces: [
          {
            loops: [
              [{ kind: "spline", curve: circleFrom(turn), from: 0, to: 1 }],
            ],
          },
        ],
      },
      { x: 0, y: 0, z: 10 }
    )!
    const r = 5 + delta
    const xAxis = { x: Math.cos(seam), y: Math.sin(seam), z: 0 }
    const rod = roundBrep({ x: 0, y: 0, z: 5 }, Z, xAxis, r, r, 10, 1)
    const shared = 5 * Math.PI * Math.min(25, r * r)
    return {
      prism,
      rod,
      shared,
      prismLess: 250 * Math.PI - shared,
      rodLess: 10 * Math.PI * r * r - shared,
    }
  }
  const cases = [
    [2e-10, 0, 0],
    [-2e-10, 0, 0],
    [1.9e-9, 0.3, 1.1],
    [-1.8663963745180587e-9, 0.9630297303280645, 2.03155248169818],
    [-1e-11, 0, 0],
  ] as const
  /** Its volume, exact (5e-10) and closed: measured about any point alike. */
  const exact = (r: Brep | null, want: number) => {
    expect(r).not.toBeNull()
    expect(brepIsClosed(r!)).toBe(true)
    expect(eulerHolds(r!)).toBe(true)
    expect(brepVolume(r!)).toBeCloseTo(want, 9)
    expect(brepOpening(r!) * want).toBeLessThan(5e-10)
  }

  it("intersects and subtracts them exactly, either first, the sheet between them refused", () => {
    // WHY: the cap a meeting runs along the edge of was cut by that edge,
    // and the result's other face took it, the rational circle's 1e-11 to
    // 1e-8 off the plane's cut of the cylinder: a third of the sheet off,
    // or measured right only about a point at the cap's height (open by
    // its ring all the same, `brepOpening`).
    for (const [delta, turn, seam] of cases) {
      const { prism, rod, shared, prismLess, rodLess } = pair(delta, turn, seam)
      exact(brepBoolean("intersect", rod, prism), shared)
      exact(brepBoolean("intersect", prism, rod), shared)
      // The difference that is the sheet alone, thinner than the tolerance.
      if (delta > 0) {
        exact(brepBoolean("subtract", prism, rod), prismLess)
        expect(() => brepBoolean("subtract", rod, prism)).toThrow(
          SolidBooleanError
        )
      } else {
        exact(brepBoolean("subtract", rod, prism), rodLess)
        expect(() => brepBoolean("subtract", prism, rod)).toThrow(
          SolidBooleanError
        )
      }
    }
  })

  it("intersects and subtracts two such circles drawn from other points, exact and closed, either first, or refuses them", () => {
    // B, 5 + δ wide and 5 to 15 high, on A, 5 wide and 0 to 10. WHY: each
    // cap was cut by the other's side along that side's own circle, from
    // its own first point, never taken for the cap's edge: the cap kept its
    // circle, the side its own, and the solid came open, 4.7e-8 to 8e-7 of
    // its volume (measured right only about a point at the cap), and the
    // union made, 9.4e-8 off.
    const prism = (turn: number, r: number, z: number) =>
      extrusionBrep(
        {
          axes: { x: X, y: Y, z: Z },
          elevation: z,
          faces: [
            {
              loops: [
                [
                  {
                    kind: "spline",
                    curve: {
                      ...circleFrom(turn),
                      controlPoints: circleFrom(turn).controlPoints.map(
                        (p) => ({ x: (p.x * r) / 5, y: (p.y * r) / 5, z: 0 })
                      ),
                    },
                    from: 0,
                    to: 1,
                  },
                ],
              ],
            },
          ],
        },
        { x: 0, y: 0, z: 10 }
      )!
    for (const [ta, tb, delta] of [
      [2.675361153267824, 6.250656915532937, -9.018893730981423e-10],
      [6.084497781858072, 1.7662253995887838, 7.637875317146278e-9],
    ] as const) {
      const r = 5 + delta
      const a = prism(ta, 5, 0)
      const b = prism(tb, r, 5)
      const shared = 5 * Math.PI * Math.min(25, r * r)
      exact(brepBoolean("intersect", a, b), shared)
      exact(brepBoolean("intersect", b, a), shared)
      // The difference holding the sheet between their sides, refused.
      const [wider, narrower, alone] =
        delta > 0 ? [b, a, 250 * Math.PI] : [a, b, 10 * Math.PI * r * r]
      expect(() => brepBoolean("subtract", wider, narrower)).toThrow(
        SolidBooleanError
      )
      exact(brepBoolean("subtract", narrower, wider), alone - shared)
      expect(() => brepBoolean("union", a, b)).toThrow(SolidBooleanError)
      expect(() => brepBoolean("union", b, a)).toThrow(SolidBooleanError)
    }
  })

  it("refuses their union, either first, and a cone's on a cylinder its base a hair wider", () => {
    // WHY: the step between their sides, thinner than the tolerance, is no
    // face, and joined on either circle the union came out a third or two
    // thirds of the sheet off, open by the step's ring; a cone on a
    // cylinder 1e-11 to 1e-6 narrower or wider, 6.4e-10 to 6.1e-5.
    for (const [delta, turn, seam] of cases) {
      const { prism, rod } = pair(delta, turn, seam)
      expect(() => brepBoolean("union", rod, prism)).toThrow(SolidBooleanError)
      expect(() => brepBoolean("union", prism, rod)).toThrow(SolidBooleanError)
    }
    const base = roundBrep({ x: 0, y: 0, z: 0 }, Z, X, 5, 5, 10, 1)
    for (const delta of [
      1.2e-11, -2.8e-11, 7.3e-10, -1.6e-9, 4.1e-8, -1.9e-7,
    ]) {
      const r = 5 + delta
      const cone = roundBrep({ x: 0, y: 0, z: 10 }, Z, X, r, r, 6, 0)
      expect(() => brepBoolean("union", base, cone)).toThrow(SolidBooleanError)
      expect(() => brepBoolean("union", cone, base)).toThrow(SolidBooleanError)
      exact(brepBoolean("subtract", base, cone), 250 * Math.PI)
      exact(brepBoolean("subtract", cone, base), 2 * Math.PI * r * r)
    }
  })
})
