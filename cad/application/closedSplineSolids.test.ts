import fc from "fast-check"
import { afterEach, describe, expect, it, vi } from "vitest"

import { type CadHarness, createHarness } from "../../test/harness"
import { eulerHolds } from "../../test/breps"
import { SOLIDS_TIME_LIMIT, withTimeLimit } from "../../test/timeLimit"
import {
  type Brep,
  boxBrep,
  brepIsClosed,
  brepVolume,
} from "../geometry/solids"
import { SolidBooleanError, brepBoolean } from "../geometry/solidBooleans"
import { brepSliced } from "../geometry/solidEdits"
import { pointInSolid } from "../geometry/brepQueries"
import {
  type BSplineCurve,
  bsplineBreakpoints,
  bsplineDerivative,
  bsplinePoint,
} from "../geometry/nurbs"
import { gaussRule } from "../geometry/quadrature"
import { splineCurve } from "../domain/splines"
import type { Solid3dEntity, SplineEntity } from "../domain/entities"

/**
 * Solids of a clamped spline that closes on itself (ssi/i65–i74): a CV
 * spline JOINed to a line (a corner where they meet and one at its start)
 * or drawn back to its first point (a corner at its start alone), extruded,
 * revolved, swept, cut and combined. WHY: the side face was followed through
 * the corner along the wrong branch and measured −1252.78 for 3758.33,
 * without a word; its sweep −22219 for 58313.86; its SLICE was refused.
 * Each figure is checked against an integral of the spline's own, and
 * AutoCAD's MASSPROP is quoted beside it.
 */

// WHY: each test builds and cuts several solids of spline faces.
vi.setConfig({ testTimeout: 90_000 })

function answer(cad: CadHarness, ...texts: string[]): CadHarness {
  for (const text of texts) {
    cad.runtime.setCommandLineText(text)
    cad.runtime.submitCommandLine()
  }
  return cad
}

const solids = (cad: CadHarness) =>
  cad.entities().filter((e): e is Solid3dEntity => e.type === "solid3d")

function sound(brep: Brep): number {
  expect(brepIsClosed(brep)).toBe(true)
  expect(eulerHolds(brep)).toBe(true)
  return brepVolume(brep)
}

function only(cad: CadHarness): number {
  const all = solids(cad)
  expect(all).toHaveLength(1)
  return sound(all[0].brep)
}

/** The closed spline drawn, as its entity's curve. */
function profileCurve(cad: CadHarness): BSplineCurve {
  const spline = cad
    .entities()
    .find((e): e is SplineEntity => e.type === "spline")
  return splineCurve(spline!)
}

/** `∫ f` round the curve, by Gauss on each of its polynomial pieces: exact for a polynomial one. */
function round(curve: BSplineCurve, f: (t: number) => number, parts = 1) {
  const breaks = bsplineBreakpoints(curve)
  let sum = 0
  for (let k = 1; k < breaks.length; k++) {
    for (const { t, w } of gaussRule(breaks[k - 1], breaks[k], parts)) {
      sum += w * f(t)
    }
  }
  return sum
}

/** The region the closed curve bounds: its area and first moments by Green, its centroid. */
function regionOf(curve: BSplineCurve) {
  const at = (t: number) => ({
    p: bsplinePoint(curve, t),
    d: bsplineDerivative(curve, t),
  })
  const area = round(curve, (t) => {
    const { p, d } = at(t)
    return (p.x * d.y - p.y * d.x) / 2
  })
  // ∬ x dA = ½∮ x² dy and ∬ y dA = −½∮ y² dx, the way the curve runs.
  const mx = round(curve, (t) => {
    const { p, d } = at(t)
    return (p.x * p.x * d.y) / 2
  })
  const my = round(curve, (t) => {
    const { p, d } = at(t)
    return (-p.y * p.y * d.x) / 2
  })
  return {
    area: Math.abs(area),
    centroid: { x: mx / area, y: my / area },
  }
}

/** A spline's length, by Gauss on its pieces cut fine enough for 1e-12. */
function lengthOf(curve: BSplineCurve): number {
  return round(
    curve,
    (t) => {
      const d = bsplineDerivative(curve, t)
      return Math.hypot(d.x, d.y, d.z)
    },
    64
  )
}

/** ssi/i62's first profile: a CV spline over five points, JOINed to the line back. */
function joined(cad: CadHarness): CadHarness {
  answer(cad, "SPLINE", "_M", "_CV", "0,0", "10,10", "20,10", "30,10")
  answer(cad, "40,10", "50,0", "", "LINE", "50,0", "0,0", "")
  return answer(cad, "ZOOM", "_E", "JOIN", "_ALL", "")
}

/** ssi/i66's: a CV spline drawn back to its first point, a corner there alone. */
function drawnBack(cad: CadHarness): CadHarness {
  answer(cad, "SPLINE", "_M", "_CV", "0,0", "10,10", "20,10", "30,0")
  return answer(cad, "20,-10", "10,-10", "0,0", "", "ZOOM", "_E")
}

const TOP = {
  degree: 3,
  knots: [0, 0, 0, 0, 1, 2, 3, 3, 3, 3],
  controlPoints: [
    [0, 0],
    [10, 10],
    [20, 10],
    [30, 10],
    [40, 10],
    [50, 0],
  ].map(([x, y]) => ({ x, y, z: 0 })),
}

/**
 * Under the plane z = 5 − 0.3x − 0.1y (SLICE's 0,0,5 1,0,4.7 0,1,4.9),
 * over the region of `curve` from x = 0 rightwards, each column from
 * `floor(Y)` up to the curve's `Y`: `∫ dx ∫ max(0, c − 0.1y) dy`.
 */
function underPlane(
  curve: BSplineCurve,
  from: number,
  to: number,
  floor: (y: number) => number
): number {
  let sum = 0
  for (const { t, w } of gaussRule(from, to, 4000)) {
    const p = bsplinePoint(curve, t)
    const d = bsplineDerivative(curve, t)
    const c = 5 - 0.3 * p.x
    const lo = floor(p.y)
    const top = Math.min(p.y, c / 0.1)
    if (top <= lo) continue
    const F = (y: number) => c * y - 0.05 * y * y
    sum += w * (F(top) - F(lo)) * d.x
  }
  return sum
}

describe("a JOIN of a CV spline and a line, as a solid (ssi/i65–i71)", () => {
  const area = regionOf(TOP).area

  it("extrudes one of twenty points to the area times the height (a second reading's finding)", () => {
    // WHY: its side measured from halfway up came out 4447.34 for 4662.90,
    // the bottom edge's end read at u 14.24 of 17, on the wrong branch of
    // the profile (from the base that edge adds nought).
    const n = 20
    const ys = Array.from({ length: n }, (_, i) =>
      i === 0 || i === n - 1 ? 0 : 10 + 5 * Math.sin(i)
    )
    const cad = createHarness({})
    const points = ys.map((y, i) => `${(50 * i) / (n - 1)},${y}`)
    answer(cad, "SPLINE", "_M", "_CV", ...points, "", "LINE", "50,0", "0,0")
    answer(cad, "", "ZOOM", "_E", "JOIN", "_ALL", "")
    const area = regionOf(profileCurve(cad)).area
    answer(cad, "EXTRUDE", "_ALL", "", "10")
    expect(only(cad)).toBeCloseTo(area * 10, 8)
    expect(area * 10).toBeCloseTo(4662.9046, 3)
  })

  it("extrudes it, and its region, to the area times the height (i65)", () => {
    // MASSPROP 3758.3333. WHY: −1252.78 before, the side face followed
    // back along the line through the corner where the spline meets it.
    expect(area).toBeCloseTo(4510 / 12, 12)
    const cad = joined(createHarness({}))
    answer(cad, "EXTRUDE", "_ALL", "", "10")
    expect(only(cad)).toBeCloseTo(area * 10, 9)
    const region = joined(createHarness({}))
    answer(region, "REGION", "_ALL", "", "EXTRUDE", "_ALL", "", "10")
    expect(only(region)).toBeCloseTo(area * 10, 9)
  })

  it("revolves it whole and a quarter, by Pappus (i67, i71)", () => {
    // MASSPROP 33908.0074 and 8477.0018, about the line y = −10.
    const { centroid } = regionOf(TOP)
    const whole = 2 * Math.PI * (centroid.y + 10) * area
    const cad = joined(createHarness({}))
    answer(cad, "REVOLVE", "_ALL", "", "0,-10", "50,-10", "")
    expect(only(cad)).toBeCloseTo(whole, 8)
    expect(whole).toBeCloseTo(33908.007375, 6)
    const quarter = joined(createHarness({}))
    answer(quarter, "REVOLVE", "_ALL", "", "0,-10", "50,-10", "90")
    expect(only(quarter)).toBeCloseTo(whole / 4, 8)
  })

  it("sweeps it along a spline, its centroid on the path: area times length (i70)", () => {
    // MASSPROP 58313.8574. WHY: −22219.12 before, its sweep's parameters
    // found along the wrong branch past the corner too.
    const cad = joined(createHarness({}))
    answer(cad, "SPLINE", "100,0,0", "150,30,0", "200,0,0", "250,30,0", "")
    const path = splineCurve(
      cad
        .entities()
        .find(
          (e): e is SplineEntity => e.type === "spline" && e.points[0].x === 100
        )!
    )
    const { centroid } = regionOf(TOP)
    answer(cad, "ZOOM", "_E", "SWEEP", "_ALL", "_R", "_L", "")
    answer(cad, "_B", `${centroid.x},${centroid.y}`, "100,0")
    expect(only(cad)).toBeCloseTo(area * lengthOf(path), 7)
  })

  it("subtracts a rod through its corner (i68)", () => {
    // MASSPROP 3723.5544: the prism less the disc of 3 at the corner, its
    // area the sector up to where the spline leaves it and the spline back.
    const cad = joined(createHarness({}))
    answer(cad, "EXTRUDE", "_ALL", "", "10", "CYLINDER", "0,0,-1", "3", "12")
    answer(cad, "SUBTRACT", "_ALL", "_R", "_L", "", "_L", "")
    let lo = 0
    let hi = 1
    for (let k = 0; k < 100; k++) {
      const m = (lo + hi) / 2
      const p = bsplinePoint(TOP, m)
      if (Math.hypot(p.x, p.y) < 3) lo = m
      else hi = m
    }
    const p = bsplinePoint(TOP, lo)
    let cap = (9 * Math.atan2(p.y, p.x)) / 2
    for (const { t, w } of gaussRule(0, lo, 8)) {
      const q = bsplinePoint(TOP, t)
      const d = bsplineDerivative(TOP, t)
      cap -= (w * (q.x * d.y - q.y * d.x)) / 2
    }
    expect(only(cad)).toBeCloseTo((area - cap) * 10, 8)
    expect((area - cap) * 10).toBeCloseTo(3723.5544362, 6)
  })

  it("slices it across its corner, the halves summing to the whole (i69)", () => {
    // MASSPROP 155.8884 and 3602.3327, which sum to 3758.2211: ACIS's
    // halves are its fit's. WHY: refused before, the cut's two branches
    // leaving the fold's point the same way in either side's tangent plane.
    const cad = joined(createHarness({}))
    answer(cad, "EXTRUDE", "_ALL", "", "10")
    answer(cad, "SLICE", "_L", "", "", "0,0,5", "1,0,4.7", "0,1,4.9", "_B")
    const [a, b] = solids(cad)
      .map((s) => sound(s.brep))
      .sort((x, y) => x - y)
    const below = underPlane(TOP, 0, 3, () => 0)
    expect(a).toBeCloseTo(below, 8)
    expect(below).toBeCloseTo(155.9901574, 6)
    expect(a + b).toBeCloseTo(area * 10, 8)
  })
})

describe("a CV spline drawn back to its first point, as a solid (ssi/i66, i72)", () => {
  it("extrudes it and slices it through its corner", () => {
    const cad = drawnBack(createHarness({}))
    const curve = profileCurve(cad)
    const { area } = regionOf(curve)
    answer(cad, "EXTRUDE", "_ALL", "", "10")
    // MASSPROP 3338.8889.
    expect(only(cad)).toBeCloseTo(area * 10, 9)
    expect(area * 10).toBeCloseTo(3338.8888889, 6)
    answer(cad, "SLICE", "_L", "", "", "0,0,5", "1,0,4.7", "0,1,4.9", "_B")
    const [a, b] = solids(cad)
      .map((s) => sound(s.brep))
      .sort((x, y) => x - y)
    // MASSPROP 385.3059, ACIS's fit. Symmetric about y = 0: its upper
    // half, t from 0 to 2, bounds each column from −Y to Y.
    const below = underPlane(curve, 0, 2, (y) => -y)
    expect(a).toBeCloseTo(below, 8)
    expect(below).toBeCloseTo(385.3066632, 6)
    expect(a + b).toBeCloseTo(area * 10, 8)
  })

  it("tells inside from outside at a sharp tip where it closes, and cuts there", () => {
    // WHY: read past both sides, a point just inside one side of a tip of
    // 157° had the other side's normal against it, and came out outside (a
    // second reading's finding).
    const cad = createHarness({})
    answer(cad, "SPLINE", "_M", "_CV", "0,0", "20,4", "40,4", "40,-4")
    answer(cad, "20,-4", "0,0", "", "ZOOM", "_E", "EXTRUDE", "_ALL", "", "10")
    const [prism] = solids(cad).map((s) => s.brep)
    const va = sound(prism)
    for (const x of [1e-5, 1e-4, 1e-3]) {
      expect(pointInSolid(prism, { x, y: 0, z: 5 }, 1e-6)).toBe("inside")
      expect(pointInSolid(prism, { x: -x, y: 0, z: 5 }, 1e-6)).toBe("outside")
    }
    const box = boxBrep(
      { x: 5e-5, y: -10, z: 2 },
      { x: 30, y: 0, z: 0 },
      { x: 0, y: 20, z: 0 },
      { x: 0, y: 0, z: 4 }
    )
    const vi = sound(brepBoolean("intersect", prism, box)!)
    expect(sound(brepBoolean("subtract", prism, box)!)).toBeCloseTo(va - vi, 8)
    expect(sound(brepBoolean("union", prism, box)!)).toBeCloseTo(
      va + brepVolume(box) - vi,
      8
    )
  })
})

/** A whole number from `lo` to `hi` over `scale`: spread evenly, as fc.double is not. */
const evenly = (lo: number, hi: number, scale = 100) =>
  fc.integer({ min: lo * scale, max: hi * scale }).map((n) => n / scale)

/**
 * A star of control points round the origin, one per sector, at radii from
 * 6 to 10: a closed spline over them bounds one region.
 */
const star = fc
  .integer({ min: 5, max: 7 })
  .chain((n) =>
    fc.tuple(
      fc.array(fc.tuple(evenly(-0.3, 0.3), evenly(6, 10)), {
        minLength: n,
        maxLength: n,
      })
    )
  )
  .map(([cells]) =>
    cells.map(([jitter, r], i) => {
      const a = ((i + 0.5 + jitter) / cells.length) * 2 * Math.PI
      return `${(r * Math.cos(a)).toFixed(4)},${(r * Math.sin(a)).toFixed(4)}`
    })
  )

type Kind = "joined" | "back" | "periodic"

/** The closed spline over the star: JOINed to a line, drawn back to its start, or closed (periodic). */
function drawn(kind: Kind, points: string[]): CadHarness {
  const cad = createHarness({})
  answer(cad, "SPLINE", "_M", "_CV", ...points)
  if (kind === "joined") {
    answer(cad, "", "LINE", points[points.length - 1], points[0], "")
    answer(cad, "ZOOM", "_E", "JOIN", "_ALL", "")
  } else if (kind === "back") {
    answer(cad, points[0], "", "ZOOM", "_E")
  } else {
    answer(cad, "_C", "ZOOM", "_E")
  }
  return cad
}

const kinds = fc.constantFrom<Kind>("joined", "back", "periodic")

describe("solids of closed splines, clamped and periodic (properties)", () => {
  it("extrude to the area times the height and revolve by Pappus", () => {
    withTimeLimit(SOLIDS_TIME_LIMIT, () =>
      fc.assert(
        fc.property(kinds, star, evenly(1, 20), (kind, points, h) => {
          const { area, centroid } = regionOf(profileCurve(drawn(kind, points)))
          const extruded = drawn(kind, points)
          answer(extruded, "EXTRUDE", "_ALL", "", `${h}`)
          expect(only(extruded) / (area * h)).toBeCloseTo(1, 9)
          const revolved = drawn(kind, points)
          answer(revolved, "REVOLVE", "_ALL", "", "-20,-12", "20,-12", "")
          const pappus = 2 * Math.PI * (centroid.y + 12) * area
          expect(only(revolved) / pappus).toBeCloseTo(1, 9)
        }),
        { numRuns: 12 }
      )
    )
  })

  it("sweep along a spline to the area times the length, the centroid on it", () => {
    withTimeLimit(SOLIDS_TIME_LIMIT, () =>
      fc.assert(
        fc.property(kinds, star, evenly(0, 30), (kind, points, rise) => {
          const cad = drawn(kind, points)
          const { area, centroid } = regionOf(profileCurve(cad))
          answer(cad, "SPLINE", "100,0,0", `160,${rise},0`, "220,0,0", "")
          const path = splineCurve(
            cad
              .entities()
              .find(
                (e): e is SplineEntity =>
                  e.type === "spline" && e.points[0].x === 100
              )!
          )
          answer(cad, "ZOOM", "_E", "SWEEP", "_ALL", "_R", "_L", "")
          answer(cad, "_B", `${centroid.x},${centroid.y}`, "100,0")
          expect(only(cad) / (area * lengthOf(path))).toBeCloseTo(1, 8)
        }),
        { numRuns: 8 }
      )
    )
  })
})

describe("booleans and SLICE of closed splines' prisms (properties)", () => {
  let made = 0
  let refused = 0
  afterEach(() => {
    expect(made).toBeGreaterThan(refused)
    made = 0
    refused = 0
  })

  /** A prism of a closed spline over a star, and its start's point. */
  const prism = (kind: Kind, points: string[]) => {
    const cad = drawn(kind, points)
    answer(cad, "EXTRUDE", "_ALL", "", "10")
    const [x0, y0] = points[0].split(",").map(Number)
    return { brep: solids(cad)[0].brep, x0, y0 }
  }

  /** `check` run, a refusal counted. */
  const tried = (check: () => void) => {
    try {
      check()
    } catch (e) {
      if (!(e instanceof SolidBooleanError)) throw e
      refused++
      return
    }
    made++
  }

  // WHY two properties of a few runs: under the gate's coverage, with the
  // machine loaded, a run of three booleans took past 10 s, and twelve with a
  // slice, then five, did not fit the limit.
  it("hold vol(A ∪ B) = vol(A) + vol(B) − vol(A ∩ B) with a box at their start", () => {
    withTimeLimit(SOLIDS_TIME_LIMIT, () =>
      fc.assert(
        fc.property(
          kinds,
          star,
          evenly(-3, 3),
          evenly(-3, 3),
          evenly(1, 6),
          (kind, points, dx, dy, size) => {
            const { brep: a, x0, y0 } = prism(kind, points)
            const box = boxBrep(
              { x: x0 + dx - size / 2, y: y0 + dy - size / 2, z: 3 },
              { x: size, y: 0, z: 0 },
              { x: 0, y: size, z: 0 },
              { x: 0, y: 0, z: size }
            )
            const va = sound(a)
            const vb = brepVolume(box)
            tried(() => {
              const u = brepBoolean("union", a, box)
              const i = brepBoolean("intersect", a, box)
              const d = brepBoolean("subtract", a, box)
              const vi = i ? sound(i) : 0
              expect(sound(u!)).toBeCloseTo(va + vb - vi, 7)
              expect(d ? sound(d) : 0).toBeCloseTo(va - vi, 7)
            })
          }
        ),
        { numRuns: 4 }
      )
    )
  })

  it("slice into halves that sum to the whole through their start", () => {
    withTimeLimit(SOLIDS_TIME_LIMIT, () =>
      fc.assert(
        fc.property(
          kinds,
          star,
          evenly(-0.5, 0.5),
          evenly(-0.5, 0.5),
          (kind, points, nx, ny) => {
            const { brep: a, x0, y0 } = prism(kind, points)
            const va = sound(a)
            tried(() => {
              const { front, back } = brepSliced(a, {
                origin: { x: x0, y: y0, z: 5 },
                normal: { x: nx, y: ny, z: 1 },
              })
              expect(sound(front!) + sound(back!)).toBeCloseTo(va, 7)
            })
          }
        ),
        { numRuns: 5 }
      )
    )
  })
})
