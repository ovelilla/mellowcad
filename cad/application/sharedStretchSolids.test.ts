import fc from "fast-check"
import { describe, expect, it, vi } from "vitest"

import { type CadHarness, createHarness } from "../../test/harness"
import { eulerHolds } from "../../test/breps"
import { SOLIDS_TIME_LIMIT, withTimeLimit } from "../../test/timeLimit"
import {
  type Brep,
  type BrepSurface,
  boxBrep,
  brepIsClosed,
  brepMapped,
  brepVolume,
  roundBrep,
  sphereBrep,
} from "../geometry/solids"
import { SolidBooleanError, brepBoolean } from "../geometry/solidBooleans"
import { brepMoments } from "../geometry/massProperties"
import { lyingApart } from "../geometry/intersections"
import { MODEL_TOLERANCE } from "../geometry/planarCurves"
import {
  type BSplineCurve,
  bsplineBreakpoints,
  bsplineDerivative,
  bsplinePoint,
} from "../geometry/nurbs"
import { gaussRule } from "../geometry/quadrature"
import type { Solid3dEntity } from "../domain/entities"

/**
 * Two extrusions of CV splines that share a stretch and then part at a knot
 * (ssi/i62–i64): their side faces lie on each other along it, the splines'
 * contact C2 where they part (the gap grows as the cube). WHY: the booleans
 * failed (`1 boolean operation(s) failed.`), the sections' meeting read as
 * points all along the stretch; AutoCAD combines them, 4646.875 (the union
 * is B), 3758.3333 (the intersection, A) and 888.5417.
 */

// WHY: each test draws, extrudes and combines solids of spline faces.
vi.setConfig({ testTimeout: 90_000 })

function answer(cad: CadHarness, ...texts: string[]): CadHarness {
  for (const text of texts) {
    cad.runtime.setCommandLineText(text)
    cad.runtime.submitCommandLine()
  }
  return cad
}

/**
 * CV points at x = 0, 50/(n − 1), …, 50, the spline JOINed to the line back
 * along y = 0 and extruded; `mirrored`, over y = 12.5: down from y = 25.
 */
function prism(ys: readonly number[], height: number, mirrored = false): Brep {
  const cad = createHarness({})
  const points = ys.map(
    (y, i) => `${(50 * i) / (ys.length - 1)},${mirrored ? 25 - y : y}`
  )
  const base = mirrored ? 25 : 0
  answer(cad, "SPLINE", "_M", "_CV", ...points, "")
  answer(cad, "LINE", `50,${base}`, `0,${base}`, "")
  answer(cad, "ZOOM", "_E", "JOIN", "_ALL", "", "EXTRUDE", "_ALL", "")
  answer(cad, `${height}`)
  const solid = cad
    .entities()
    .find((e): e is Solid3dEntity => e.type === "solid3d")
  return solid!.brep
}

/** The slab from the CV spline through `ys` (at x = 0, 50/(n − 1), …, 50) up to y = 30, extruded. */
function slab(ys: readonly number[], height: number): Brep {
  const cad = createHarness({})
  const points = ys.map((y, i) => `${(50 * i) / (ys.length - 1)},${y}`)
  answer(cad, "SPLINE", "_M", "_CV", ...points, "")
  answer(cad, "PLINE", "50,0", "50,30", "0,30", "0,0", "")
  answer(cad, "ZOOM", "_E", "JOIN", "_ALL", "", "EXTRUDE", "_ALL", "")
  answer(cad, `${height}`)
  const solid = cad
    .entities()
    .find((e): e is Solid3dEntity => e.type === "solid3d")
  return solid!.brep
}

/** The CV spline of degree 3 through `ys`, clamped, its knots one apart, as SPLINE makes it. */
function splineOf(ys: readonly number[]): BSplineCurve {
  const n = ys.length
  const knots = [0, 0, 0, 0]
  for (let i = 1; i < n - 3; i++) knots.push(i)
  knots.push(n - 3, n - 3, n - 3, n - 3)
  return {
    degree: 3,
    knots,
    controlPoints: ys.map((y, i) => ({ x: (50 * i) / (n - 1), y, z: 0 })),
  }
}

/** The area under the spline down to y = 0: −∮ y dx along it, by Gauss on its pieces, exact. */
function areaUnder(curve: BSplineCurve): number {
  const breaks = bsplineBreakpoints(curve)
  let sum = 0
  for (let k = 1; k < breaks.length; k++) {
    for (const { t, w } of gaussRule(breaks[k - 1], breaks[k], 2)) {
      sum += w * bsplinePoint(curve, t).y * bsplineDerivative(curve, t).x
    }
  }
  return sum
}

/**
 * The areas under two CV splines of one count of points, and under the lower
 * of them at each x: their points' x the same, so is x along their common
 * parameter, and the lower one changes only where they cross, sought by
 * bisection; Gauss on each piece between crossings and knots, exact.
 */
function crossedAreas(
  ya: readonly number[],
  yb: readonly number[]
): [number, number, number] {
  const a = splineOf(ya)
  const b = splineOf(yb)
  const gap = (t: number) => bsplinePoint(a, t).y - bsplinePoint(b, t).y
  const breaks = bsplineBreakpoints(a)
  const cuts = [...breaks]
  for (let k = 1; k < breaks.length; k++) {
    const steps = 200
    for (let i = 0; i < steps; i++) {
      let lo = breaks[k - 1] + ((breaks[k] - breaks[k - 1]) * i) / steps
      let hi = breaks[k - 1] + ((breaks[k] - breaks[k - 1]) * (i + 1)) / steps
      // WHY: at the shared ends the gap is nought, and a crossing within
      // a step of one went unseen (0.12 from it, the lower spline taken
      // as one there, 2e-5 off): read just inside.
      if (gap(lo) === 0) lo += 1e-9 * (hi - lo)
      if (gap(hi) === 0) hi -= 1e-9 * (hi - lo)
      if (!(gap(lo) * gap(hi) < 0)) continue
      for (let j = 0; j < 100; j++) {
        const m = (lo + hi) / 2
        if (gap(lo) * gap(m) <= 0) hi = m
        else lo = m
      }
      cuts.push((lo + hi) / 2)
    }
  }
  cuts.sort((p, q) => p - q)
  let sa = 0
  let sb = 0
  let low = 0
  for (let k = 1; k < cuts.length; k++) {
    for (const { t, w } of gaussRule(cuts[k - 1], cuts[k], 2)) {
      const dx = bsplineDerivative(a, t).x
      const ay = bsplinePoint(a, t).y
      const by = bsplinePoint(b, t).y
      sa += w * ay * dx
      sb += w * by * dx
      low += w * Math.min(ay, by) * dx
    }
  }
  return [sa, sb, low]
}

function sound(brep: Brep | null): number {
  if (!brep) return 0
  expect(brepIsClosed(brep)).toBe(true)
  expect(eulerHolds(brep)).toBe(true)
  const volume = brepVolume(brep)
  // MASSPROP's volume is its moments' (domain/massProperties.ts): measured
  // the same way, or a cap's spline read apart came 1.4e-11 off (8.4e-8).
  const moments = brepMoments(brep).measure
  expect(Math.abs(moments - volume)).toBeLessThan(1e-12 * Math.max(1, volume))
  return volume
}

/** ssi/i62's two profiles: the same first four points, the fifth 10 or 20 high. */
const A = [0, 10, 10, 10, 10, 0]
const B = [0, 10, 10, 10, 20, 0]

/**
 * A number spread evenly over `[min, max]`, not by its bits as `fc.double`
 * draws; `noBias`, as `fc.integer` draws one in seven within a thousandth of
 * its ends: two splines' points at the lowest together, a stretch of them a
 * hair apart, one gate's counterexample (9.1e-6 off, the 7d-9).
 */
const within = (min: number, max: number) =>
  fc
    .noBias(fc.integer({ min: 0, max: 1 << 20 }))
    .map((i) => min + ((max - min) * i) / (1 << 20))

describe("two extrusions of splines sharing a stretch (ssi/i62–i64)", () => {
  it("unites, intersects and subtracts them as AutoCAD does (i62–i64)", () => {
    const a = prism(A, 10)
    const b = prism(B, 10)
    const va = 10 * areaUnder(splineOf(A))
    const vb = 10 * areaUnder(splineOf(B))
    expect(va).toBeCloseTo(3758.3333333, 6)
    expect(vb).toBeCloseTo(4646.875, 6)
    for (const [x, y] of [
      [a, b],
      [b, a],
    ]) {
      expect(sound(brepBoolean("union", x, y))).toBeCloseTo(vb, 8)
      expect(sound(brepBoolean("intersect", x, y))).toBeCloseTo(va, 8)
    }
    expect(sound(brepBoolean("subtract", b, a))).toBeCloseTo(vb - va, 8)
    expect(vb - va).toBeCloseTo(888.5416667, 6)
    // A lies wholly in B: nothing is left of it.
    expect(brepBoolean("subtract", a, b)).toBeNull()
  })

  it("unites two lying back to back along their stretch and touching along their shared end, either first, in seven placements, as AutoCAD does (ssi/i79)", () => {
    // WHY: where both splines end the two solids touch along a line, which
    // the union kept used twice each way and refused; AutoCAD unites them,
    // V10 E17 F8, 14111.458333333334 (i79's MPDUMP).
    const a = prism(A, 10)
    const b = slab(B, 10)
    const va = 10 * areaUnder(splineOf(A))
    const vb = 10 * (1500 - areaUnder(splineOf(B)))
    expect(va + vb).toBeCloseTo(14111.458333333, 8)
    const c = Math.cos(0.7)
    const s = Math.sin(0.7)
    const turn = (v: { x: number; y: number; z: number }) => ({
      x: c * v.x - s * v.z,
      y: v.y,
      z: s * v.x + c * v.z,
    })
    const flip = (v: { x: number; y: number; z: number }) => ({
      ...turn(v),
      y: -v.y,
    })
    const same = (v: { x: number; y: number; z: number }) => v
    for (const [map, k, far, reflects] of [
      [same, 1, 0, false],
      [turn, 1, 0, false],
      [flip, 1, 0, true],
      [same, 0.01, 0, false],
      [same, 1000, 0, false],
      [turn, 1, 1e4, false],
      [turn, 1, 1e5, false],
    ] as const) {
      const at = (x: Brep) =>
        brepMapped(
          x,
          (p) => {
            const q = map(p)
            return {
              x: k * q.x + far,
              y: k * q.y - 0.7 * far,
              z: k * q.z + 0.4 * far,
            }
          },
          map,
          reflects,
          k
        )
      const [pa, pb] = [at(a), at(b)]
      for (const [x, y] of [
        [pa, pb],
        [pb, pa],
      ]) {
        const both = brepBoolean("union", x, y)!
        expect(sound(both) / k ** 3).toBeCloseTo(va + vb, 7)
        expect([
          both.vertices.length,
          both.edges.length,
          both.faces.length,
        ]).toEqual([10, 17, 8])
      }
    }
    // The rest at the origin: they never made the line an edge of four.
    expect(brepBoolean("intersect", a, b)).toBeNull()
    expect(brepBoolean("intersect", b, a)).toBeNull()
    expect(sound(brepBoolean("subtract", a, b))).toBeCloseTo(va, 7)
    expect(sound(brepBoolean("subtract", b, a))).toBeCloseTo(vb, 7)
    // WHY 300 s: 14 unions of spline faces, 13 s alone; several times that
    // under the gate's coverage beside every other file.
  }, 300_000)

  it("unites one with the other cut by a slanted box across their stretch (a second reading's finding)", () => {
    // WHY: the union keeps two faces of A's surface across the box's cut; a
    // second reading measured 6839.45 for 6839.41 here, the extrusion's side
    // then measured from halfway up its loop (8674a3c0).
    const a = prism(A, 10)
    const box = boxBrep(
      { x: -10, y: -30, z: -5 },
      { x: 40, y: 0, z: 40 },
      { x: 0, y: 60, z: 0 },
      { x: -20, y: 0, z: 20 }
    )
    const b = brepBoolean("subtract", prism(B, 15), box)!
    // A lies in B: what they share is A less the box.
    const common = sound(brepBoolean("subtract", a, box))
    expect(sound(brepBoolean("intersect", a, b))).toBeCloseTo(common, 8)
    const whole = brepVolume(a) + brepVolume(b) - common
    expect(sound(brepBoolean("union", a, b))).toBeCloseTo(whole, 8)
    expect(sound(brepBoolean("union", b, a))).toBeCloseTo(whole, 8)
  })

  it("combines two that cross between their shared ends exactly, AutoCAD's within its fit (ssi/i75–i78)", () => {
    // Three crossings, no stretch shared. ACIS combines them: the union
    // 4337.0692, 6216.2430 with B 15 high, its fitted curves' figures; what
    // they share 3179.5888, and 3179.6125 with B 15 high (the same solid).
    const pa = [0, 15, 5, 15, 5, 0]
    const pb = [0, 5, 15, 5, 15, 0]
    const [sa, sb, low] = crossedAreas(pa, pb)
    for (const hb of [10, 15]) {
      const a = prism(pa, 10)
      const b = prism(pb, hb)
      const common = 10 * low
      expect(common).toBeCloseTo(3179.5888276, 6)
      expect(sound(brepBoolean("intersect", a, b))).toBeCloseTo(common, 8)
      const whole = 10 * sa + hb * sb - common
      expect(whole).toBeCloseTo(hb === 10 ? 4337.0778391 : 6216.2445057, 6)
      expect(sound(brepBoolean("union", a, b))).toBeCloseTo(whole, 8)
      expect(sound(brepBoolean("subtract", a, b))).toBeCloseTo(
        10 * sa - common,
        8
      )
    }
  })

  it("holds vol(A ∪ B) = vol(A) + vol(B) − vol(A ∩ B), exact, for splines through the same ends that cross between them", () => {
    withTimeLimit(SOLIDS_TIME_LIMIT, () =>
      fc.assert(
        fc.property(
          fc.array(within(2, 25), { minLength: 5, maxLength: 5 }),
          fc.array(within(2, 25), { minLength: 5, maxLength: 5 }),
          within(5, 12),
          fc.integer({ min: -1, max: 1 }),
          (ya, yb, ha, taller) => {
            const hb = ha + 3 * taller
            const pa = [0, ...ya, 0]
            const pb = [0, ...yb, 0]
            const [sa, sb, low] = crossedAreas(pa, pb)
            const a = prism(pa, ha)
            const b = prism(pb, hb)
            const common = Math.min(ha, hb) * low
            expect(sound(brepBoolean("intersect", a, b))).toBeCloseTo(common, 7)
            expect(sound(brepBoolean("union", a, b))).toBeCloseTo(
              ha * sa + hb * sb - common,
              7
            )
            expect(sound(brepBoolean("subtract", b, a))).toBeCloseTo(
              hb * sb - common,
              7
            )
          }
        ),
        { numRuns: 4 }
      )
    )
  })

  it("combines extruded splines that cross again less than a sample from a shared end, exact (the property's seeds -441317574 and 454001736, and a sweep)", () => {
    // WHY: the edge's end lies on the other's side face, and the sample
    // before it was already past the crossing (1.5 from the end, a sample
    // 1.56 on): the ruling there kept one end and was dropped, and each
    // boolean failed with a piece used once. Crossing 0.13 from it, the
    // caps' sliver between, 7.3e-5 wide, then had no point to be sorted by;
    // 0.54 from it, as tall, a point of the sliver 9e-4 off the other's cap
    // was read inside it by a ray along the spline (the intersection failed).
    for (const [ya, yb, ha, hb] of [
      [
        [
          9.097524642944336, 19.913277626037598, 16.07392692565918,
          15.265464782714844, 4.076803207397461,
        ],
        [
          9.109522819519043, 12.949992179870605, 19.745434761047363,
          8.571732521057129, 5.454926490783691,
        ],
        6.584155082702637,
        3.584155082702637,
      ],
      [
        [
          9.091119766235352, 19.90500831604004, 16.07392692565918,
          15.265464782714844, 4.076803207397461,
        ],
        [
          9.109522819519043, 12.949992179870605, 19.745434761047363,
          8.571732521057129, 5.454926490783691,
        ],
        6.584155082702637,
        3.584155082702637,
      ],
      [
        [2, 2, 2, 13.83930492401123, 10.713242530822754],
        [
          2, 17.37194538116455, 7.905362129211426, 3.6881895065307617,
          11.047656059265137,
        ],
        6.820876121520996,
        3.820876121520996,
      ],
      [
        [
          8.880043983459473, 19.9130802154541, 16.07392692565918,
          15.265464782714844, 4.076803207397461,
        ],
        [
          9.109522819519043, 12.949992179870605, 19.745434761047363,
          8.571732521057129, 5.454926490783691,
        ],
        6.584155082702637,
        3.584155082702637,
      ],
      [
        [
          8.50037956237793, 22.515653610229492, 9.852225303649902,
          7.364983558654785, 2.6043615341186523,
        ],
        [
          7.601327896118164, 13.310134887695312, 5.4824323654174805,
          21.654526710510254, 2.44608211517334,
        ],
        8.790754318237305,
        8.790754318237305,
      ],
    ] as const) {
      const pa = [0, ...ya, 0]
      const pb = [0, ...yb, 0]
      const [sa, sb, low] = crossedAreas(pa, pb)
      const a = prism(pa, ha)
      const b = prism(pb, hb)
      const common = Math.min(ha, hb) * low
      expect(sound(brepBoolean("intersect", a, b))).toBeCloseTo(common, 7)
      expect(sound(brepBoolean("union", a, b))).toBeCloseTo(
        ha * sa + hb * sb - common,
        7
      )
      expect(sound(brepBoolean("subtract", b, a))).toBeCloseTo(
        hb * sb - common,
        7
      )
    }
  })

  it("combines extruded splines that leave a shared end along one tangent, either first, exact (the 7d-9's second reading)", () => {
    // Their last or first two control points alike, they part as the square
    // or the cube of the distance and run within the tolerance of each other
    // for a stretch by that end. WHY: where the caps lie in one plane the
    // splines' meeting was sought there, and Newton, wandering along the
    // stretch, stopped at points up to 6.6e-7 apart: the cap's loop went on
    // from one spline to the other past that jump, 1.15e-5 off the volume
    // (and 1.9e-6, a stretch of three alike), closed and Euler's.
    for (const [ya, yb, ha, hb] of [
      [
        [17.64496142277494, 20.960525086382404, 2, 5.176889042370021, 2],
        [12.751193676376715, 20.99137864052318, 2, 2, 2],
        10.066392973065376,
        10.066392973065376,
      ],
      [
        [2, 2, 2, 13.12589483638294, 5.075692534446716],
        [2, 2, 19.70473673567176, 6.085157888242975, 19.946630985941738],
        9.839250533375889,
        6.839250533375889,
      ],
    ] as const) {
      const pa = [0, ...ya, 0]
      const pb = [0, ...yb, 0]
      const [sa, sb, low] = crossedAreas(pa, pb)
      const a = prism(pa, ha)
      const b = prism(pb, hb)
      const common = Math.min(ha, hb) * low
      for (const [x, y, vx] of [
        [a, b, ha * sa],
        [b, a, hb * sb],
      ] as const) {
        expect(sound(brepBoolean("intersect", x, y))).toBeCloseTo(common, 9)
        expect(sound(brepBoolean("union", x, y))).toBeCloseTo(
          ha * sa + hb * sb - common,
          9
        )
        expect(sound(brepBoolean("subtract", x, y))).toBeCloseTo(vx - common, 9)
      }
    }
  })

  it("holds vol(A ∪ B) = vol(A) + vol(B) − vol(A ∩ B), exact, for splines that share their first or last stretch", () => {
    withTimeLimit(SOLIDS_TIME_LIMIT, () =>
      fc.assert(
        fc.property(
          fc.boolean(),
          fc.array(within(2, 25), { minLength: 5, maxLength: 5 }),
          fc.array(within(0.5, 10), { minLength: 2, maxLength: 2 }),
          within(5, 12),
          fc.integer({ min: -1, max: 1 }),
          (first, ys, lifts, ha, taller) => {
            // As tall, or 3 taller or shorter: tops a hair apart would be
            // two planes within the tolerance's reach, another question.
            const hb = ha + 3 * taller
            // Seven points, B above A off the shared four (its lifts no
            // lower), so the splines part where the stretch ends and meet
            // again only at their ends.
            const pa = [0, ...ys, 0]
            const pb = [...pa]
            const off = first ? [4, 5] : [1, 2]
            off.forEach((i, k) => (pb[i] += lifts[k]))
            const a = prism(pa, ha)
            const b = prism(pb, hb)
            const sa = areaUnder(splineOf(pa))
            const sb = areaUnder(splineOf(pb))
            const common = Math.min(ha, hb) * sa
            const u = sound(brepBoolean("union", a, b))
            const i = sound(brepBoolean("intersect", a, b))
            const d = sound(brepBoolean("subtract", b, a))
            expect(i).toBeCloseTo(common, 7)
            expect(u).toBeCloseTo(ha * sa + hb * sb - common, 7)
            expect(d).toBeCloseTo(hb * sb - common, 7)
          }
        ),
        { numRuns: 4 }
      )
    )
  })

  it("combines splines sharing their first two points, of other heights, either first, exact (the 7d-10's second reading)", () => {
    // WHY: A first, the union came 8.4e-8 off: the bottom cap's spline ended
    // 3.6e-8 off a vertex pooled with the other's where they leave the shared
    // end along one tangent, and its ends moved onto the vertices moved its
    // end span, 20 long, with them (`planeFaceArea`).
    const pa = [
      0, 17.107536675408483, 8.326306942850351, 16.030655921436846,
      8.238528612069786, 1.1089707389473915, 0,
    ]
    const pb = [
      0, 17.107536675408483, 19.826578655280173, 13.90976150892675,
      19.586839311756194, 17.271426337771118, 0,
    ]
    const [ha, hb] = [9.123424610355869, 8.764421538915485]
    const [sa, sb, low] = crossedAreas(pa, pb)
    const a = prism(pa, ha)
    const b = prism(pb, hb)
    const common = Math.min(ha, hb) * low
    for (const [x, y, vx] of [
      [a, b, ha * sa],
      [b, a, hb * sb],
    ] as const) {
      expect(sound(brepBoolean("intersect", x, y))).toBeCloseTo(common, 9)
      expect(sound(brepBoolean("union", x, y))).toBeCloseTo(
        ha * sa + hb * sb - common,
        9
      )
      expect(sound(brepBoolean("subtract", x, y))).toBeCloseTo(vx - common, 9)
    }
  })

  it("refuses two prisms whose tops lie 2.2e-7 apart, either first (the 7d-11's second reading)", () => {
    // WHY: one plane within the tolerance, the tops were sorted as one and
    // the union came 6.1e-2 off, closed and Euler's (`sameApart`).
    const a = prism(
      [
        0, 4.832547341745375, 16.20556838134656, 5.0180518730477885,
        6.897479390265528, 15.350684039132382, 18.162943456723728, 0,
      ],
      10.996940649812487
    )
    const b = prism(
      [
        0, 13.023594803185748, 16.06576094079285, 8.479741036704663,
        13.703380953325158, 6.064642803712937, 17.79112909440005, 0,
      ],
      10.99694087297473
    )
    for (const [x, y] of [
      [a, b],
      [b, a],
    ]) {
      expect(() => brepBoolean("union", x, y)).toThrow(SolidBooleanError)
    }
  })

  it("refuses two prisms, one mirrored over the other, whose caps lie 1e-9 to 1e-6 apart, either first", () => {
    // WHY: their caps' vertices lie outside where the caps overlap, which
    // only their edges cross, and sorted as one plane the union came 0.102
    // off at any gap from 1e-9 to 1e-6, not the sheet (`sameApart`, the
    // 7d-12's second reading of the 7d-11). Level, they combine.
    const pa = [
      0, 4.832547341745375, 16.20556838134656, 5.0180518730477885,
      6.897479390265528, 15.350684039132382, 18.162943456723728, 0,
    ]
    const pb = [
      0, 13.023594803185748, 16.06576094079285, 8.479741036704663,
      13.703380953325158, 6.064642803712937, 17.79112909440005, 0,
    ]
    const h = 10.996940649812487
    const a = prism(pa, h)
    for (const dh of [1e-9, 2.2316e-7]) {
      const b = prism(pb, h + dh, true)
      for (const [x, y] of [
        [a, b],
        [b, a],
      ]) {
        expect(() => brepBoolean("union", x, y)).toThrow(SolidBooleanError)
      }
    }
    const level = prism(pb, h, true)
    const u = brepBoolean("union", a, level)!
    const i = brepBoolean("intersect", a, level)!
    expect(
      brepVolume(u) + brepVolume(i) - brepVolume(a) - brepVolume(level)
    ).toBeCloseTo(0, 8)
    // Its second reading: caps that do not overlap, and a box by a prism's
    // straight side, combine as before, losing only the sheet.
    const apart = prism(
      [
        0, 10.766571673211, 15.951211947731238, 11.79372846589407,
        13.897965870983562, 9.348493224447555, 0,
      ],
      12.689628604654981 + 2.2e-7,
      true
    )
    const near = prism(
      [
        0, 2.825479587365996, 2.512780181297412, 12.925435495885795,
        9.6147298738917, 14.61632800396651, 0,
      ],
      12.689628604654981
    )
    expect(brepVolume(brepBoolean("union", near, apart)!)).toBeCloseTo(
      brepVolume(near) + brepVolume(apart),
      9
    )
    const beside = boxBrep(
      { x: 10, y: -5, z: 0 },
      { x: 20, y: 0, z: 0 },
      { x: 0, y: 5, z: 0 },
      { x: 0, y: 0, z: h + 1e-9 }
    )
    expect(brepVolume(brepBoolean("union", a, beside)!)).toBeCloseTo(
      brepVolume(a) + brepVolume(beside),
      6
    )
  })

  it("refuses splines within ten tolerances of each other that cross or part by more than one, either first", () => {
    // WHY: taken to lie on each other, their sides were sorted as one
    // surface and the sheet between them lost: crossing at a grazing angle,
    // 5.4e-6 apart at most, an empty A − B where it is 5.92e-4 (the 7d-10's
    // second reading); apart by 1.2e-5 at most, one side only, 2.4e-3 off
    // (a sweep's find).
    for (const [pa, pb, h] of [
      [
        [
          0, 10.89187028259039, 14.972743288613856, 19.336697458289564,
          18.361816046759486, 10.164821170270443, 0,
        ],
        [
          0, 10.89187028259039, 14.972743288613856, 19.336705566404717,
          18.361816046759486, 10.164813062155288, 0,
        ],
        11.557152858003974,
      ],
      [
        [0, 6.860987366642803, 23.78336348454468, 14.970824367366731, 0],
        [0, 6.8609675677113255, 23.78336348454468, 14.97082345992601, 0],
        9.788048439659178,
      ],
      // Taken to share their whole stretch, 3.8e-8 apart along it on one
      // side: an empty A − B where it is 1.46e-6 (`lyingApart`; the
      // 7d-11's second reading).
      [
        [
          0, 9.364955464397497, 16.04709758153001, 14.973858629286383,
          6.224299986617893, 11.808726635171041, 0,
        ],
        [
          0, 9.364955464401476, 16.04709758153001, 14.97385862928644,
          6.224299986617893, 11.808726597661547, 0,
        ],
        5.250286994284171,
      ],
    ] as const) {
      const a = prism(pa, h)
      const b = prism(pb, h)
      for (const [x, y] of [
        [a, b],
        [b, a],
      ]) {
        for (const op of ["intersect", "subtract"] as const) {
          expect(() => brepBoolean(op, x, y)).toThrow(SolidBooleanError)
        }
      }
    }
  })

  it("reads how far sections part at every piece of their splines, a point nudged between two samples too (the 7d-12's second reading)", () => {
    // WHY: read at 64 samples along the stretch, of 77 pieces, a control
    // point nudged 2e-8 read 8.2e-9 apart, under the trace, where they part
    // by 1.2e-8 (`lyingApart`).
    const n = 80
    const pa = Array.from({ length: n }, (_, i) => 10 + 3 * Math.sin(i / 8))
    const pb = [...pa]
    pb[n - 3] += 5
    pb[5] += 2e-8
    const wall = (ys: readonly number[]): BrepSurface => ({
      kind: "extrusion",
      profile: { kind: "spline", curve: splineOf(ys) },
      direction: { x: 0, y: 0, z: 1 },
    })
    const box = { min: { x: -1, y: -1, z: 0 }, max: { x: 51, y: 30, z: 10 } }
    const apart = lyingApart(wall(pa), wall(pb), box)
    expect(apart).toBeGreaterThan(1e-2 * MODEL_TOLERANCE)
    expect(apart).toBeLessThan(2e-8)
  })

  it("combines extruded splines that reach their shared end nearly along one tangent and cross again by it, either first, exact, or refuses the sheet between them", () => {
    // WHY: their tangents 5e-5 apart there, they cross again 0.07 from the
    // end. With a sheet under 1e-6 wide between, the two edges from the
    // crossing to the end were one piece, the first solid's: where the
    // other's face was kept along it, its edges lay off it, and the union,
    // the intersection the other way round and a difference came 4.2e-7
    // off, closed and Euler's (`nativeCurves`). With one 1e-5 wide, the
    // crossing lay inside the last chord the sections' meeting was sought
    // from: the ruling there lost, every operation 3.3e-6 off
    // (`endCrossings`). The difference that holds the sheet, its faces on
    // both splines, is refused, and every operation where the sheet is too
    // thin to be sorted.
    for (const [pa, pb, h, sheet] of [
      [
        [
          0, 24.846746486146003, 24.089346579508856, 18.82919330475852,
          7.27954212250188, 12.050239642849192, 0,
        ],
        [
          0, 2.935946678277105, 21.765075844712555, 13.739976008888334,
          6.451033198274672, 12.051506839253346, 0,
        ],
        8.645093457307667,
        "B",
      ],
      [
        [
          0, 23.86694149952382, 10.226725845364854, 18.035230129491538,
          13.611136530293152, 24.404668586328626, 0,
        ],
        [
          0, 23.87036161033396, 5.730200174963102, 22.537390248384327,
          5.375715194270015, 9.714652923634276, 0,
        ],
        8.534050741465762,
        "B",
      ],
      [
        [
          0, 14.780236990656704, 15.834059968125075, 23.040734654525295,
          11.844861729070544, 6.362921803258359, 0,
        ],
        [
          0, 14.781229227315634, 16.004718761425465, 9.367280486039817,
          15.546479326672852, 6.357738264630412, 0,
        ],
        6.576798228779808,
        "A",
      ],
      // Their tangents there 2e-7 apart, no sheet: every operation exact.
      // WHY: probed for a crossing by that end, rounding's sign made one up.
      [
        [
          0, 6.818311299430206, 17.060457088518888, 4.717540254816413,
          20.316632500616834, 7.592846379382536, 0,
        ],
        [
          0, 15.110432094195858, 20.334126846166328, 20.43612877256237,
          2.613974311389029, 7.592850739244251, 0,
        ],
        8.188033561222255,
        null,
      ],
      // A sheet 8.7e-7 wide, 0.015 long, too thin to be sorted: every
      // operation refused. WHY: its crossing left out, the sheet was lost,
      // five of them 1.07e-7 off.
      [
        [
          0, 6.199303055647761, 12.684532699873671, 9.177558997645974,
          11.744374151341617, 7.013188618468121, 0,
        ],
        [
          0, 2.3670056655537337, 20.842762438580394, 2.3331365876365453,
          2.8697064470034093, 7.015780425207291, 0,
        ],
        9.722305146045983,
        "both",
      ],
    ] as const) {
      const [sa, sb, low] = crossedAreas(pa, pb)
      const a = prism(pa, h)
      const b = prism(pb, h)
      const common = h * low
      if (sheet === "both") {
        for (const [x, y] of [
          [a, b],
          [b, a],
        ]) {
          for (const op of ["union", "intersect", "subtract"] as const) {
            expect(() => brepBoolean(op, x, y)).toThrow(SolidBooleanError)
          }
        }
        continue
      }
      for (const [x, y] of [
        [a, b],
        [b, a],
      ]) {
        expect(sound(brepBoolean("union", x, y))).toBeCloseTo(
          h * (sa + sb) - common,
          9
        )
        expect(sound(brepBoolean("intersect", x, y))).toBeCloseTo(common, 9)
      }
      if (sheet === null) {
        expect(sound(brepBoolean("subtract", a, b))).toBeCloseTo(
          h * sa - common,
          9
        )
        expect(sound(brepBoolean("subtract", b, a))).toBeCloseTo(
          h * sb - common,
          9
        )
        continue
      }
      const [x, y, rest] =
        sheet === "B" ? [a, b, h * sa - common] : [b, a, h * sb - common]
      expect(sound(brepBoolean("subtract", x, y))).toBeCloseTo(rest, 9)
      expect(() => brepBoolean("subtract", y, x)).toThrow(SolidBooleanError)
    }
  })

  it("combines splines a control point of one nudged under a hundredth of the tolerance, either first, exact, the sheet between them refused", () => {
    // WHY: their sides lying within a trace of each other, sorted as one
    // surface, the first solid's was kept whether it was the outer or the
    // inner, and the union, the intersection and a difference came off by
    // the sheet between, 9.4e-8 and 6.7e-7 here, closed and Euler's
    // (`sideOf`); that side kept, its edges the other's curve, a third of
    // it (`otherVariant`). The difference that is the sheet alone, refused.
    for (const [pa, pb, h] of [
      [
        [
          0, 3.8473103838041425, 13.508547288132831, 10.21995162172243,
          3.5662039837334305, 7.332636219449341, 0,
        ],
        [
          0, 3.8473103917627487, 13.508547288132831, 10.21995162172243,
          3.5662039837334305, 7.332636219449341, 0,
        ],
        11.332560699200258,
      ],
      [
        [
          0, 8.464325291104615, 24.04924584645778, 21.506722428137437,
          8.558438564417884, 22.831983437063172, 0,
        ],
        [
          0, 8.464325291104615, 24.04924584645778, 21.506722428137437,
          8.558438564417884, 22.831983435776962, 0,
        ],
        9.896626728586853,
      ],
      // Nudged 2e-10, the sheet 1.6e-8: kept as the curves' touching, the
      // difference came out at two thirds of it (a second reading's find).
      [
        [
          0, 9.636463600676507, 24.168511950643733, 8.75994356465526,
          4.017723629483953, 14.078576243948191, 0,
        ],
        [
          0, 9.636463600478507, 24.168511950643733, 8.75994356465526,
          4.017723629483953, 14.078576243948191, 0,
        ],
        11.142,
      ],
    ] as const) {
      const va = h * areaUnder(splineOf(pa))
      const vb = h * areaUnder(splineOf(pb))
      const a = prism(pa, h)
      const b = prism(pb, h)
      const [outer, inner] = va > vb ? [a, b] : [b, a]
      for (const [x, y] of [
        [a, b],
        [b, a],
      ]) {
        expect(sound(brepBoolean("union", x, y))).toBeCloseTo(
          Math.max(va, vb),
          9
        )
        expect(sound(brepBoolean("intersect", x, y))).toBeCloseTo(
          Math.min(va, vb),
          9
        )
      }
      expect(brepBoolean("subtract", inner, outer)).toBeNull()
      expect(() => brepBoolean("subtract", outer, inner)).toThrow(
        SolidBooleanError
      )
    }
  })

  // Two control points of B nudged 2e-9 to 1e-9 either way from A's: the
  // splines cross between them, a sheet on either side.
  const CROSSING = [
    [
      [
        0, 12.47123592486605, 13.242131300736219, 5.195472418097779,
        11.286129597108811, 7.693049617111683, 0,
      ],
      [
        0, 12.471235922864695, 13.242131300736219, 5.1954724182504854,
        11.286129597108811, 7.693049617111683, 0,
      ],
      6.081451944541186,
    ],
    [
      [
        0, 8.574818491237238, 6.390092303743586, 2.982783329905942,
        11.829784983070567, 15.578797346679494, 0,
      ],
      [
        0, 8.57481849080248, 6.39009230468632, 2.982783329905942,
        11.829784983070567, 15.578797346679494, 0,
      ],
      10.590789509471506,
    ],
  ] as const

  it("combines splines that cross within a trace of each other, either first, exact, the sheets between them refused", () => {
    // WHY: their sides, within a trace, were sorted as one surface whole,
    // and whichever was kept lost the sheet on one side of the crossing:
    // the unions 6.2e-9 to 8.8e-8 off, the intersections the other way, the
    // differences, each a sheet alone, empty. The ruling where they cross
    // now parts the faces (`parallelMeets`), each part on one side.
    for (const [pa, pb, h] of CROSSING) {
      const [sa, sb, low] = crossedAreas(pa, pb)
      const a = prism(pa, h)
      const b = prism(pb, h)
      for (const [x, y] of [
        [a, b],
        [b, a],
      ]) {
        expect(sound(brepBoolean("union", x, y))).toBeCloseTo(
          h * (sa + sb - low),
          9
        )
        expect(sound(brepBoolean("intersect", x, y))).toBeCloseTo(h * low, 9)
        expect(() => brepBoolean("subtract", x, y)).toThrow(SolidBooleanError)
      }
    }
  })

  it("subtracts a slab lying back to back on a spline a hair off, either way, exact, and refuses the sheet between them", () => {
    // WHY: the slab's side and the prism's top, facing apart within a trace,
    // were taken to lie on each other whole: their union filled the slit
    // between them (6.2e-9 and 5.5e-8), their intersection came back empty
    // where they overlap and the differences kept the overlap. The slit
    // and the overlap thinner than the tolerance are refused (`sideOf`).
    for (const [pa, pb, h] of CROSSING) {
      const [sa, sb, low] = crossedAreas(pa, pb)
      const a = prism(pa, h)
      const b = slab(pb, h)
      // What they share lies where A's spline rises above B's.
      const common = h * (sa - low)
      expect(sound(brepBoolean("subtract", a, b))).toBeCloseTo(
        h * sa - common,
        9
      )
      expect(sound(brepBoolean("subtract", b, a))).toBeCloseTo(
        h * (1500 - sb) - common,
        9
      )
      for (const [x, y] of [
        [a, b],
        [b, a],
      ]) {
        expect(() => brepBoolean("union", x, y)).toThrow(SolidBooleanError)
        expect(() => brepBoolean("intersect", x, y)).toThrow(SolidBooleanError)
      }
    }
  })

  it("combines closed splines drawn from another control point, either first, exact (the 7d-13's second reading)", () => {
    // WHY: read from the seam of the other, where Newton stopped, two such
    // rings lying on each other were 34.6 apart and refused, where they are
    // exact (`closestNear`).
    const ring = (shift: number, pull = 1) => {
      const cad = createHarness({})
      const points = Array.from({ length: 12 }, (_, i) => {
        const j = (i + shift) % 12
        const r = j === 7 ? 20 * pull : 20
        const t = (2 * Math.PI * j) / 12
        return `${r * Math.cos(t)},${r * Math.sin(t)}`
      })
      answer(cad, "SPLINE", "_M", "_CV", ...points, "_C")
      answer(cad, "EXTRUDE", "_L", "", "10")
      return cad
        .entities()
        .find((e): e is Solid3dEntity => e.type === "solid3d")!.brep
    }
    const a = ring(0)
    const whole = brepVolume(a)
    for (const shift of [1, 3]) {
      const b = ring(shift)
      for (const [x, y] of [
        [a, b],
        [b, a],
      ]) {
        expect(sound(brepBoolean("union", x, y))).toBeCloseTo(whole, 9)
        expect(sound(brepBoolean("intersect", x, y))).toBeCloseTo(whole, 9)
        expect(sound(brepBoolean("subtract", x, y))).toBeCloseTo(0, 9)
      }
    }
    // One pulled out 1e-9 at a point: their union and intersection exact,
    // the difference that is the sheet between refused. WHY: its edges a
    // closed piece, whose chord is nought, read as no sheet at all, 3.2e-8
    // off (a second reading's find).
    const pulled = ring(0, 1 + 5e-11)
    const vp = brepVolume(pulled)
    for (const [x, y] of [
      [a, pulled],
      [pulled, a],
    ]) {
      expect(sound(brepBoolean("union", x, y))).toBeCloseTo(vp, 9)
      expect(sound(brepBoolean("intersect", x, y))).toBeCloseTo(whole, 9)
    }
    expect(brepBoolean("subtract", a, pulled)).toBeNull()
    expect(() => brepBoolean("subtract", pulled, a)).toThrow(SolidBooleanError)
    const b = ring(2, 0.8)
    const vb = brepVolume(b)
    for (const [x, y, vx] of [
      [a, b, whole],
      [b, a, vb],
    ] as const) {
      const u = sound(brepBoolean("union", x, y))
      const i = sound(brepBoolean("intersect", x, y))
      expect(u + i).toBeCloseTo(whole + vb, 9)
      expect(sound(brepBoolean("subtract", x, y))).toBeCloseTo(vx - i, 9)
    }
  })
})

describe("two revolutions of splines sharing a stretch (ssi/i80–i82)", () => {
  /** The CV spline through (5 + 2i, h_i), up from (5, 0) to (15, 0), closed by `back` and turned a quarter about Y. */
  function turned(hs: readonly number[], back: readonly string[]): Brep {
    const cad = createHarness({})
    const points = hs.map((h, i) => `${5 + 2 * i},${h}`)
    answer(cad, "SPLINE", "_M", "_CV", ...points, "")
    answer(cad, ...back, "")
    answer(cad, "ZOOM", "_E", "JOIN", "_ALL", "", "REVOLVE", "_ALL", "")
    answer(cad, "_Y", "90")
    return cad.entities().find((e): e is Solid3dEntity => e.type === "solid3d")!
      .brep
  }
  /** A quarter turn of the area under the spline down to h = 0 (Pappus, ∫ ρ h dρ along it by Gauss on its pieces), exact. */
  function underTurned(hs: readonly number[]): number {
    const curve: BSplineCurve = {
      ...splineOf(hs),
      controlPoints: hs.map((h, i) => ({ x: 5 + 2 * i, y: h, z: 0 })),
    }
    const breaks = bsplineBreakpoints(curve)
    let sum = 0
    for (let k = 1; k < breaks.length; k++) {
      for (const { t, w } of gaussRule(breaks[k - 1], breaks[k], 3)) {
        const p = bsplinePoint(curve, t)
        sum += w * p.x * p.y * bsplineDerivative(curve, t).x
      }
    }
    return (Math.PI / 2) * sum
  }

  it("unites, intersects and subtracts them lying back to back or one inside the other, either first, in seven placements, as AutoCAD does (i80–i82)", () => {
    // WHY: their faces lie on each other along the stretch and then part,
    // which the booleans knew only of two extrusions: refused after 9 to
    // 70 s. AutoCAD: back to back 2178.7490468 (V10 E17 F8), one inside
    // the other 767.8030629 and 590.3576195 (i80–i82's MPDUMP).
    const A = [0, 5, 5, 5, 5, 0]
    const B = [0, 5, 5, 5, 10, 0]
    const line = ["LINE", "15,0", "5,0"]
    const a = turned(A, line)
    const b = turned(B, line)
    const top = turned(B, ["PLINE", "15,0", "15,15", "5,15", "5,0"])
    const va = underTurned(A)
    const vb = underTurned(B)
    const vtop = (Math.PI / 2) * ((15 * (15 * 15 - 5 * 5)) / 2) - vb
    expect(va + vtop).toBeCloseTo(2178.7490468, 6)
    expect(vb).toBeCloseTo(767.8030629, 6)
    const c = Math.cos(0.7)
    const sn = Math.sin(0.7)
    type P = { x: number; y: number; z: number }
    const spin = (v: P) => ({
      x: c * v.x - sn * v.z,
      y: v.y,
      z: sn * v.x + c * v.z,
    })
    const flip = (v: P) => ({ ...spin(v), y: -v.y })
    const same = (v: P) => v
    for (const [map, k, far, reflects] of [
      [same, 1, 0, false],
      [spin, 1, 0, false],
      [flip, 1, 0, true],
      [same, 0.01, 0, false],
      [same, 1000, 0, false],
      [spin, 1, 1e4, false],
      [spin, 1, 1e5, false],
    ] as const) {
      const at = (x: Brep) =>
        brepMapped(
          x,
          (p) => {
            const q = map(p)
            return {
              x: k * q.x + far,
              y: k * q.y - 0.7 * far,
              z: k * q.z + 0.4 * far,
            }
          },
          map,
          reflects,
          k
        )
      const [pa, pb, pt] = [at(a), at(b), at(top)]
      const k3 = k ** 3
      const both = brepBoolean("union", pa, pt)!
      expect(sound(both) / k3).toBeCloseTo(va + vtop, 7)
      expect([
        both.vertices.length,
        both.edges.length,
        both.faces.length,
      ]).toEqual([10, 17, 8])
      expect(sound(brepBoolean("union", pb, pa)) / k3).toBeCloseTo(vb, 7)
      expect(sound(brepBoolean("intersect", pa, pb)) / k3).toBeCloseTo(va, 7)
    }
    // The rest at the origin, and either first.
    expect(sound(brepBoolean("union", top, a))).toBeCloseTo(va + vtop, 7)
    expect(sound(brepBoolean("union", a, b))).toBeCloseTo(vb, 7)
    expect(sound(brepBoolean("intersect", b, a))).toBeCloseTo(va, 7)
    expect(brepBoolean("intersect", a, top)).toBeNull()
    expect(sound(brepBoolean("subtract", top, a))).toBeCloseTo(vtop, 7)
    expect(sound(brepBoolean("subtract", b, a))).toBeCloseTo(vb - va, 7)
    expect(brepBoolean("subtract", a, b)).toBeNull()
    // WHY 300 s: 28 booleans of spline faces, 30 s alone, several
    // times that under the gate's coverage beside every other file.
  }, 300_000)
  it("combines two whole turns of splines from the axis sharing a stretch, either first, exact (the 7d-13's second reading)", () => {
    // WHY: refused every way, the face of each reaching the axis's pole at
    // the top of its parameters alone, every point of it read outside it
    // (`faceRegion`'s top); a quarter turn, exact.
    const whole = (hs: readonly number[]) => {
      const cad = createHarness({})
      answer(cad, "SPLINE", "_M", "_CV", ...hs.map((h, i) => `${2 * i},${h}`))
      answer(cad, "", "LINE", "10,0", "0,0", "", "ZOOM", "_E")
      answer(cad, "JOIN", "_ALL", "", "REVOLVE", "_ALL", "", "_Y", "360")
      return cad
        .entities()
        .find((e): e is Solid3dEntity => e.type === "solid3d")!.brep
    }
    // 2π ∫ ρ h dρ along the spline, by Gauss on its pieces: exact.
    const volume = (hs: readonly number[]) => {
      const curve: BSplineCurve = {
        ...splineOf(hs),
        controlPoints: hs.map((h, i) => ({ x: 2 * i, y: h, z: 0 })),
      }
      const breaks = bsplineBreakpoints(curve)
      let sum = 0
      for (let k = 1; k < breaks.length; k++) {
        for (const { t, w } of gaussRule(breaks[k - 1], breaks[k], 3)) {
          const p = bsplinePoint(curve, t)
          sum += w * p.x * p.y * bsplineDerivative(curve, t).x
        }
      }
      return 2 * Math.PI * sum
    }
    const A = [0, 5, 5, 5, 5, 0]
    const B = [0, 5, 5, 5, 10, 0]
    const [a, b] = [whole(A), whole(B)]
    const [va, vb] = [volume(A), volume(B)]
    for (const [x, y] of [
      [a, b],
      [b, a],
    ]) {
      expect(sound(brepBoolean("union", x, y))).toBeCloseTo(vb, 7)
      expect(sound(brepBoolean("intersect", x, y))).toBeCloseTo(va, 7)
    }
    expect(sound(brepBoolean("subtract", b, a))).toBeCloseTo(vb - va, 7)
    expect(brepBoolean("subtract", a, b)).toBeNull()
  })

  it("unites two half balls turned whole from the axis into the ball, either first, one with the ball and with its mirror image", () => {
    // WHY: refused once the faces read inside (above), then nought: the two
    // half balls' faces of one sphere merged into one of no loops kept the
    // first's domain, reaching only its own pole; with its mirror image,
    // nought before as after (the 7d-13's second readings).
    const half = (arc: string[], back: string[]) => {
      const cad = createHarness({})
      answer(cad, "ARC", "_C", ...arc, "PLINE", ...back, "", "ZOOM", "_E")
      answer(cad, "JOIN", "_ALL", "", "REVOLVE", "_ALL", "", "_Y", "360")
      return cad
        .entities()
        .find((e): e is Solid3dEntity => e.type === "solid3d")!.brep
    }
    const up = half(["0,0", "5,0", "0,5"], ["0,5", "0,0", "5,0"])
    const down = half(["0,0", "0,-5", "5,0"], ["5,0", "0,0", "0,-5"])
    const cad = createHarness({})
    answer(cad, "SPHERE", "0,0,0", "5")
    const ball = cad
      .entities()
      .find((e): e is Solid3dEntity => e.type === "solid3d")!.brep
    const whole = (4 / 3) * Math.PI * 125
    // Its mirror image and itself turned half round Z: the same sphere
    // parametrized from the other pole (MIRROR3D's, ROTATE3D's).
    type P = { x: number; y: number; z: number }
    const mirror = (v: P) => ({ x: v.x, y: -v.y, z: v.z })
    const spun = (v: P) => ({ x: -v.x, y: -v.y, z: v.z })
    const mirrored = brepMapped(up, mirror, mirror, true)
    const turned = brepMapped(up, spun, spun, false)
    for (const [x, y] of [
      [up, down],
      [down, up],
      [up, ball],
      [ball, up],
      [up, mirrored],
      [mirrored, up],
      [up, turned],
    ]) {
      expect(sound(brepBoolean("union", x, y))).toBeCloseTo(whole, 7)
    }
  })

  it("combines a whole turn of a spline from the axis with a box through its axis, in seven placements, half of it each way", () => {
    // WHY: refused, 168 of 168 (four profiles either way round, seven
    // placements, six operations): read outside its own face, as above.
    const cad = createHarness({})
    answer(cad, "SPLINE", "_M", "_CV", "0,3", "2,6", "5,2", "7,4", "10,0")
    answer(cad, "", "PLINE", "10,0", "0,0", "0,3", "", "ZOOM", "_E")
    answer(cad, "JOIN", "_ALL", "", "REVOLVE", "_ALL", "", "_Y", "360")
    const turned = cad
      .entities()
      .find((e): e is Solid3dEntity => e.type === "solid3d")!.brep
    const half = brepVolume(turned) / 2
    const slab = boxBrep(
      { x: -20, y: -1, z: 0 },
      { x: 40, y: 0, z: 0 },
      { x: 0, y: 21, z: 0 },
      { x: 0, y: 0, z: 20 }
    )
    const vs = 40 * 21 * 20
    type P = { x: number; y: number; z: number }
    const c = Math.cos(0.7)
    const sn = Math.sin(0.7)
    const spin = (v: P) => ({
      x: c * v.x - sn * v.z,
      y: v.y,
      z: sn * v.x + c * v.z,
    })
    const flip = (v: P) => ({ ...spin(v), y: -v.y })
    const same = (v: P) => v
    for (const [map, k, far, reflects] of [
      [same, 1, 0, false],
      [spin, 1, 0, false],
      [flip, 1, 0, true],
      [same, 0.01, 0, false],
      [same, 1000, 0, false],
      [spin, 1, 1e4, false],
      [spin, 1, 1e5, false],
    ] as const) {
      const at = (x: Brep) =>
        brepMapped(
          x,
          (p) => {
            const q = map(p)
            return {
              x: k * q.x + far,
              y: k * q.y - 0.7 * far,
              z: k * q.z + 0.4 * far,
            }
          },
          map,
          reflects,
          k
        )
      const [t, b] = [at(turned), at(slab)]
      const k3 = k ** 3
      const near = (v: number, want: number) =>
        expect(Math.abs(v / k3 - want)).toBeLessThan(5e-10 * want)
      near(sound(brepBoolean("union", t, b)), vs + half)
      near(sound(brepBoolean("intersect", b, t)), half)
      near(sound(brepBoolean("subtract", t, b)), half)
      near(sound(brepBoolean("subtract", b, t)), vs - half)
    }
  }, 120_000)

  it("combines a whole turn of a spline ending on the axis with a bar along it or a ball on its pole far from the origin, as at the origin", () => {
    // WHY: refused (`placeOf`), once the pole was read exactly far out: a
    // cut round the pole splits off the seam run up to it and back, a loop
    // that bounds nothing, its area rounding (5.8e-24), taken for an outline
    // when that came out positive (the 7d-13's third reading of 16/12).
    const turned = (cv: string[]) => {
      const cad = createHarness({})
      answer(cad, "SPLINE", "_M", "_CV", ...cv, "")
      answer(cad, "PLINE", "5,0", "0,0", "0,8", "", "ZOOM", "_E")
      answer(cad, "JOIN", "_ALL", "", "REVOLVE", "_ALL", "", "_Y", "360")
      return cad
        .entities()
        .find((e): e is Solid3dEntity => e.type === "solid3d")!.brep
    }
    type P = { x: number; y: number; z: number }
    const toZ = (p: P) => ({ x: p.x, y: -p.z, z: p.y })
    const a = turned(["0,8", "2,7.5", "4.5,5", "5,2", "5,0"])
    const b = turned(["0,8", "2,8", "4,6", "5,3", "5,0"])
    const Z = { x: 0, y: 0, z: 1 }
    const X = { x: 1, y: 0, z: 0 }
    const bar = roundBrep({ x: 0, y: 0, z: -7 }, Z, X, 1.5, 1.5, 22, 1)
    const ball = sphereBrep({ x: 0, y: 0, z: 8 }, Z, X, 1.5)
    // Turned 0.7 rad about (1, 2, 3), and moved `far` out.
    const n = Math.sqrt(14)
    const [ax, ay, az] = [1 / n, 2 / n, 3 / n]
    const [c, sn] = [Math.cos(0.7), Math.sin(0.7)]
    const turn = (p: P): P => {
      const d = ax * p.x + ay * p.y + az * p.z
      return {
        x: p.x * c + (ay * p.z - az * p.y) * sn + ax * d * (1 - c),
        y: p.y * c + (az * p.x - ax * p.z) * sn + ay * d * (1 - c),
        z: p.z * c + (ax * p.y - ay * p.x) * sn + az * d * (1 - c),
      }
    }
    const at = (x: Brep, far: number) =>
      brepMapped(
        x,
        (p) => {
          const q = turn(toZ(p))
          return { x: q.x + far, y: q.y - 0.7 * far, z: q.z + 0.4 * far }
        },
        (d) => turn(toZ(d)),
        false,
        1
      )
    for (const [solid, other, far] of [
      [
        a,
        brepMapped(
          bar,
          (p) => ({ x: p.x, y: p.z, z: -p.y }),
          (d) => ({ x: d.x, y: d.z, z: -d.y }),
          false,
          1
        ),
        1e5,
      ],
      [
        b,
        brepMapped(
          ball,
          (p) => ({ x: p.x, y: p.z, z: -p.y }),
          (d) => ({ x: d.x, y: d.z, z: -d.y }),
          false,
          1
        ),
        1e4,
      ],
    ] as const) {
      for (const [op, swapped] of [
        ["union", false],
        ["union", true],
        ["intersect", false],
        ["intersect", true],
        ["subtract", false],
        ["subtract", true],
      ] as const) {
        const run = (d: number) => {
          const [x, y] = [at(solid, d), at(other, d)]
          return sound(swapped ? brepBoolean(op, y, x) : brepBoolean(op, x, y))
        }
        const want = run(0)
        expect(Math.abs(run(far) - want)).toBeLessThan(
          5e-10 * Math.max(1, want)
        )
      }
    }
  })
})
