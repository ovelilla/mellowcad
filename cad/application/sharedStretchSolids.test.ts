import fc from "fast-check"
import { describe, expect, it, vi } from "vitest"

import { type CadHarness, createHarness } from "../../test/harness"
import { eulerHolds } from "../../test/breps"
import { SOLIDS_TIME_LIMIT, withTimeLimit } from "../../test/timeLimit"
import {
  type Brep,
  boxBrep,
  brepIsClosed,
  brepVolume,
} from "../geometry/solids"
import { brepBoolean } from "../geometry/solidBooleans"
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

/** CV points at x = 0, 50/(n − 1), …, 50, the spline JOINed to the line back along y = 0 and extruded. */
function prism(ys: readonly number[], height: number): Brep {
  const cad = createHarness({})
  const points = ys.map((y, i) => `${(50 * i) / (ys.length - 1)},${y}`)
  answer(cad, "SPLINE", "_M", "_CV", ...points, "", "LINE", "50,0", "0,0", "")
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

function sound(brep: Brep | null): number {
  if (!brep) return 0
  expect(brepIsClosed(brep)).toBe(true)
  expect(eulerHolds(brep)).toBe(true)
  return brepVolume(brep)
}

/** ssi/i62's two profiles: the same first four points, the fifth 10 or 20 high. */
const A = [0, 10, 10, 10, 10, 0]
const B = [0, 10, 10, 10, 20, 0]

/** A number spread evenly over `[min, max]`, not by its bits as `fc.double` draws. */
const within = (min: number, max: number) =>
  fc
    .integer({ min: 0, max: 1 << 20 })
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
})
