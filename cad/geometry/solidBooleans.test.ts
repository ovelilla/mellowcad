import fc from "fast-check"
import { describe, expect, it } from "vitest"

import { solidPair } from "../../test/arbitraries"
import { eulerHolds } from "../../test/breps"
import { SOLIDS_TIME_LIMIT, withTimeLimit } from "../../test/timeLimit"

import { Vec3 } from "./Vec3"
import {
  Brep,
  boxBrep,
  torusBrep,
  brepArea,
  brepIsClosed,
  brepMapped,
  brepVolume,
  roundBrep,
  sphereBrep,
} from "./solids"
import { brepMoments, solidInertia } from "./massProperties"
import { SolidBooleanError, brepBoolean } from "./solidBooleans"
import { conicArcCurve } from "./nurbs"
import { extrusionBrep, revolutionBrep } from "./sweeps"
import { gaussRule } from "./quadrature"

const X: Vec3 = { x: 1, y: 0, z: 0 }
const Y: Vec3 = { x: 0, y: 1, z: 0 }
const Z: Vec3 = { x: 0, y: 0, z: 1 }
const box = (
  x: number,
  y: number,
  z: number,
  dx: number,
  dy: number,
  dz: number
) =>
  boxBrep(
    { x, y, z },
    { x: dx, y: 0, z: 0 },
    { x: 0, y: dy, z: 0 },
    { x: 0, y: 0, z: dz }
  )

/** The overlap of a ball of 5 and a rod of 2.5 whose axis is 3 from its centre, by quadrature round the rod. */
const OFF_CENTRE_ROD = 131.07278939

function counts(b: Brep) {
  return { v: b.vertices.length, e: b.edges.length, f: b.faces.length }
}

describe("booleans of solids", () => {
  it("unites two boxes overlapping at a corner (union/k01: 2375)", () => {
    const r = brepBoolean(
      "union",
      box(0, 0, 0, 10, 10, 10),
      box(5, 5, 5, 10, 10, 15)
    )!
    expect(brepIsClosed(r)).toBe(true)
    expect(brepVolume(r)).toBeCloseTo(2375, 9)
    expect(brepArea(r)).toBeCloseTo(1250, 9)
    expect(counts(r)).toEqual({ v: 20, e: 30, f: 12 })
    const c = solidInertia(brepMoments(r)).centroid
    expect(c.x).toBeCloseTo(8.026315789473685, 9)
    expect(c.z).toBeCloseTo(9.605263157894736, 9)
  })

  it("unites boxes side by side into one box (union/k02)", () => {
    const r = brepBoolean(
      "union",
      box(0, 0, 0, 10, 10, 10),
      box(10, 0, 0, 10, 10, 10)
    )!
    expect(brepIsClosed(r)).toBe(true)
    expect(brepVolume(r)).toBeCloseTo(2000, 9)
    expect(counts(r)).toEqual({ v: 8, e: 12, f: 6 })
  })

  it("unites and takes boxes stacked on a face whose edges run the other way", () => {
    // A box's top and the next one's bottom run their shared edges opposite
    // ways: each solid's coedges keep their own sense on the one piece.
    const b = box(0, 0, 0, 10, 10, 10)
    const r = brepBoolean("union", b, box(0, 0, 10, 10, 10, 3))!
    expect(brepIsClosed(r)).toBe(true)
    expect(brepVolume(r)).toBeCloseTo(1300, 9)
    expect(counts(r)).toEqual({ v: 8, e: 12, f: 6 })
    const d = brepBoolean("subtract", b, box(0, 0, -3, 10, 10, 6))!
    expect(brepVolume(d)).toBeCloseTo(700, 9)
  })

  it("unites boxes apart into one of two shells (union/k03, regions/p343)", () => {
    const r = brepBoolean(
      "union",
      box(0, 0, 0, 10, 10, 10),
      box(20, 0, 0, 10, 10, 10)
    )!
    expect(brepVolume(r)).toBeCloseTo(2000, 9)
    expect(counts(r)).toEqual({ v: 16, e: 24, f: 12 })
    expect(solidInertia(brepMoments(r)).centroid.x).toBeCloseTo(15, 9)
  })

  it("unites boxes touching along an edge into one, the edge one of four faces as ACIS keeps it (union/k09), and combines that again, in seven placements", () => {
    // WHY: each piece of a result had to be used once each way; two solids
    // touching along a line use it twice, and the union was refused.
    const a = box(0, 0, 0, 10, 10, 10)
    const b = box(10, 10, 0, 10, 10, 10)
    // Rows are a rotation, then the scale, the shift and whether it reflects.
    const c = Math.cos(1.1)
    const s = Math.sin(1.1)
    const turn = [
      [c, -s, 0],
      [s * 0.6, c * 0.6, -0.8],
      [s * 0.8, c * 0.8, 0.6],
    ]
    const flip = turn.map(([x, y, z]) => [x, -y, z])
    const one = [
      [1, 0, 0],
      [0, 1, 0],
      [0, 0, 1],
    ]
    const places = [
      [one, 1, 0, false],
      [turn, 1, 0, false],
      [flip, 1, 0, true],
      [one, 0.01, 0, false],
      [one, 1000, 0, false],
      [turn, 1, 1e4, false],
      [turn, 1, 1e5, false],
    ] as const
    for (const [m, k, far, reflects] of places) {
      const rows = m as readonly (readonly number[])[]
      const apply = (v: Vec3): Vec3 => ({
        x: rows[0][0] * v.x + rows[0][1] * v.y + rows[0][2] * v.z,
        y: rows[1][0] * v.x + rows[1][1] * v.y + rows[1][2] * v.z,
        z: rows[2][0] * v.x + rows[2][1] * v.y + rows[2][2] * v.z,
      })
      const at = (b: Brep) =>
        brepMapped(
          b,
          (p) => {
            const q = apply(p)
            return {
              x: k * q.x + far,
              y: k * q.y - 0.7 * far,
              z: k * q.z + 0.4 * far,
            }
          },
          apply,
          reflects,
          k
        )
      const both = brepBoolean("union", at(a), at(b))!
      expect(brepIsClosed(both)).toBe(true)
      expect(counts(both)).toEqual({ v: 14, e: 23, f: 12 })
      const volume = (r: Brep | null) => (r ? brepVolume(r) / k ** 3 : 0)
      expect(volume(both)).toBeCloseTo(2000, 6)
      // A box across the edge, one through it, the top half off, the
      // corner that fills an L, and the pair itself.
      for (const [other, union, common] of [
        [box(5, 5, 2.5, 10, 10, 5), 2250, 250],
        [box(5, 5, -10, 10, 10, 30), 4500, 500],
        [box(0, 0, 5, 20, 20, 10), 5000, 1000],
        [box(10, 0, 0, 10, 10, 10), 3000, 0],
        [both, 2000, 2000],
      ] as const) {
        const o = other === both ? both : at(other)
        const v = brepVolume(o) / k ** 3
        for (const [x, y] of [
          [both, o],
          [o, both],
        ]) {
          expect(volume(brepBoolean("union", x, y))).toBeCloseTo(union, 6)
          expect(volume(brepBoolean("intersect", x, y))).toBeCloseTo(common, 6)
        }
        expect(volume(brepBoolean("subtract", both, o))).toBeCloseTo(
          2000 - common,
          6
        )
        expect(volume(brepBoolean("subtract", o, both))).toBeCloseTo(
          v - common,
          6
        )
      }
    }
    // WHY 120 s: 7 s alone, past the default under the gate's coverage.
  }, 120_000)

  it("drills a cylinder through a box (union/k04, regions/p344)", () => {
    const r = brepBoolean(
      "subtract",
      box(0, 0, 0, 20, 20, 10),
      roundBrep({ x: 10, y: 10, z: -5 }, Z, X, 4, 4, 20, 1)
    )!
    expect(brepIsClosed(r)).toBe(true)
    expect(brepVolume(r)).toBeCloseTo(4000 - Math.PI * 160, 9)
    expect(brepArea(r)).toBeCloseTo(
      2 * 400 - 2 * Math.PI * 16 + 800 + 2 * Math.PI * 4 * 10,
      9
    )
    expect(counts(r)).toEqual({ v: 10, e: 14, f: 7 })
  })

  it("unites two cylinders square to each other (union/k05, k06, k08; regions/p345–p347)", () => {
    const upright = roundBrep({ x: 0, y: 0, z: -10 }, Z, X, 5, 5, 20, 1)
    const thin = roundBrep({ x: -10, y: 0, z: 0 }, X, Y, 3, 3, 20, 1)
    const tee = brepBoolean("union", upright, thin)!
    expect(brepIsClosed(tee)).toBe(true)
    expect(counts(tee)).toEqual({ v: 6, e: 6, f: 7 })
    // WHY not AutoCAD's 1866.8100: MASSPROP integrates a face bounded by
    // ACIS's approximate intersection curve only roughly (its INTERSECT of the
    // same pair, 269.3665, does not add up with it, p347); MPDUMP's B-rep
    // volume, 1866.9126769560326 (p345), is this exact figure to 1e-7:
    // π(25 + 9)·20 less 36 ∫ cos²φ √(25 − 9 sin²φ) dφ.
    expect(brepVolume(tee)).toBeCloseTo(1866.9126769129991, 9)
    expect(brepVolume(tee)).toBeCloseTo(1866.9126769560326, 6)
    const even = brepBoolean(
      "union",
      upright,
      roundBrep({ x: -10, y: 0, z: 0 }, X, Y, 5, 5, 20, 1)
    )!
    expect(brepIsClosed(even)).toBe(true)
    expect(brepVolume(even)).toBeCloseTo(2474.925986923126, 6)
    expect(counts(even)).toEqual({ v: 6, e: 8, f: 8 })
  })

  it("cuts a sphere's upper half off with a box (union/k07, regions/p328)", () => {
    const r = brepBoolean(
      "subtract",
      sphereBrep({ x: 0, y: 0, z: 0 }, Z, X, 10),
      box(-20, -20, 0, 40, 40, 20)
    )!
    expect(brepIsClosed(r)).toBe(true)
    expect(brepVolume(r)).toBeCloseTo(2094.3951023931954, 9)
    expect(counts(r)).toEqual({ v: 1, e: 1, f: 2 })
  })

  it("hold vol(A ∪ B) = vol(A) + vol(B) − vol(A ∩ B) and vol(A − B) = vol(A) − vol(A ∩ B)", () => {
    const tilt = (b: Brep) => b
    const pairs: [string, Brep, Brep][] = [
      ["boxes", box(0, 0, 0, 10, 10, 10), box(3, 4, -2, 5, 12, 6)],
      ["coplanar tops", box(0, 0, 0, 10, 10, 10), box(5, 5, 0, 10, 10, 10)],
      ["box in box", box(0, 0, 0, 10, 10, 10), box(2, 2, 2, 3, 3, 3)],
      [
        "slanted box",
        box(0, 0, 0, 10, 10, 10),
        boxBrep(
          { x: 5, y: -3, z: 2 },
          { x: 6, y: 6, z: 0 },
          { x: -3, y: 3, z: 1 },
          { x: 1, y: -1, z: 6 }
        ),
      ],
      [
        "spheres",
        sphereBrep({ x: 0, y: 0, z: 0 }, Z, X, 5),
        sphereBrep({ x: 3, y: 2, z: 1 }, Z, X, 4),
      ],
      [
        "sphere and box",
        sphereBrep({ x: 5, y: 5, z: 9 }, Z, X, 4),
        box(0, 0, 0, 10, 10, 10),
      ],
      [
        "cylinder through sphere",
        sphereBrep({ x: 0, y: 0, z: 0 }, Z, X, 6),
        roundBrep({ x: 0, y: 0, z: -10 }, Z, X, 3, 3, 20, 1),
      ],
      [
        "cone and box",
        roundBrep({ x: 5, y: 5, z: -2 }, Z, X, 6, 6, 14, 0),
        box(0, 0, 0, 10, 10, 10),
      ],
      [
        "cone and slanted plane",
        roundBrep({ x: 0, y: 0, z: 0 }, Z, X, 6, 6, 12, 0),
        boxBrep(
          { x: -10, y: -10, z: 2 },
          { x: 20, y: 0, z: 4 },
          { x: 0, y: 20, z: 0 },
          { x: 0, y: 0, z: 20 }
        ),
      ],
      [
        "parallel cylinders",
        roundBrep({ x: 0, y: 0, z: 0 }, Z, X, 5, 5, 10, 1),
        roundBrep({ x: 6, y: 1, z: -3 }, Z, X, 3, 3, 10, 1),
      ],
      [
        "cylinder and box aslant",
        roundBrep(
          { x: 5, y: 5, z: -5 },
          normalize({ x: 1, y: 1, z: 3 }),
          normalize({ x: 1, y: -1, z: 0 }),
          3,
          3,
          20,
          1
        ),
        box(0, 0, 0, 10, 10, 10),
      ],
      [
        "tee",
        roundBrep({ x: 0, y: 0, z: -10 }, Z, X, 5, 5, 20, 1),
        roundBrep({ x: -10, y: 0, z: 1 }, X, Y, 3, 3, 20, 1),
      ],
    ]
    void tilt
    for (const [name, A, B] of pairs) {
      const va = brepVolume(A)
      const vb = brepVolume(B)
      const u = brepBoolean("union", A, B)
      const i = brepBoolean("intersect", A, B)
      const d = brepBoolean("subtract", A, B)
      const vu = u ? brepVolume(u) : 0
      const vi = i ? brepVolume(i) : 0
      const vd = d ? brepVolume(d) : 0
      // Euler's count too where they touch: the slanted box's corner lies on
      // the box's front, so the difference's faces meet there twice.
      for (const r of [u, i, d]) {
        if (!r) continue
        expect(brepIsClosed(r), name).toBe(true)
        expect(eulerHolds(r), name).toBe(true)
      }
      expect(vu, name).toBeCloseTo(va + vb - vi, 6)
      expect(vd, name).toBeCloseTo(va - vi, 6)
    }
  })
})

function normalize(v: Vec3): Vec3 {
  const l = Math.hypot(v.x, v.y, v.z)
  return { x: v.x / l, y: v.y / l, z: v.z / l }
}

/** Unions, intersections and differences of the pair add up, and each closes. */
function addsUp(name: string, A: Brep, B: Brep, digits = 6) {
  const va = brepVolume(A)
  const vb = brepVolume(B)
  const u = brepBoolean("union", A, B)
  const i = brepBoolean("intersect", A, B)
  const d = brepBoolean("subtract", A, B)
  for (const r of [u, i, d]) {
    if (!r) continue
    expect(brepIsClosed(r), name).toBe(true)
    expect(eulerHolds(r), name).toBe(true)
  }
  const vi = i ? brepVolume(i) : 0
  expect(u ? brepVolume(u) : 0, name).toBeCloseTo(va + vb - vi, digits)
  expect(d ? brepVolume(d) : 0, name).toBeCloseTo(va - vi, digits)
  return { u, i, d, vi }
}

const O: Vec3 = { x: 0, y: 0, z: 0 }

/** A closed spline loop: the circle of radius `r` round `c` in the XZ plane, as a NURBS. */
function splineCircle(c: Vec3, r: number) {
  const curve = conicArcCurve(
    c,
    { x: r, y: 0, z: 0 },
    { x: 0, y: 0, z: r },
    0,
    2 * Math.PI
  )
  return { curve, end: curve.knots[curve.knots.length - 1] }
}

describe("booleans in each closed form", () => {
  it("cut a torus by planes square to its axis and through it, and by a cylinder round it", () => {
    const torus = torusBrep(O, Z, X, 10, 3)
    const { i } = addsUp("torus/box", torus, box(0, -20, -1, 20, 40, 21))
    // A quarter... no: the half past x = 0, above z = −1.
    expect(i).not.toBeNull()
    addsUp(
      "torus/cylinder",
      torus,
      roundBrep({ x: 0, y: 0, z: -10 }, Z, X, 10, 10, 20, 1)
    )
    addsUp("torus/sphere", torus, sphereBrep({ x: 0, y: 0, z: 2 }, Z, X, 11))
    // Turned whole, π r² 2π R: the cylinder through its hole leaves it whole.
    const ring = brepBoolean(
      "subtract",
      torus,
      roundBrep({ x: 0, y: 0, z: -10 }, Z, X, 6, 6, 20, 1)
    )!
    expect(brepVolume(ring)).toBeCloseTo(2 * Math.PI ** 2 * 10 * 9, 6)
  })

  it("cut a revolution by planes square to its axis and through it, and by a cylinder on it", () => {
    const { curve, end } = splineCircle({ x: 10, y: 0, z: 0 }, 3)
    const turned = revolutionBrep(
      {
        axes: { x: X, y: { x: 0, y: 0, z: 1 }, z: { x: 0, y: -1, z: 0 } },
        elevation: 0,
        faces: [
          {
            loops: [
              [
                {
                  kind: "spline",
                  curve: {
                    ...curve,
                    controlPoints: curve.controlPoints.map((p) => ({
                      x: p.x,
                      y: p.z,
                      z: 0,
                    })),
                  },
                  from: 0,
                  to: end,
                },
              ],
            ],
          },
        ],
      },
      O,
      Z,
      X,
      0,
      2 * Math.PI
    )
    expect(brepIsClosed(turned)).toBe(true)
    addsUp("revolution/box", turned, box(0, -20, -1, 20, 40, 21))
    addsUp(
      "revolution/cylinder",
      turned,
      roundBrep({ x: 0, y: 0, z: -10 }, Z, X, 11, 11, 20, 1)
    )
  })

  it("cut an extruded spline by planes along it and aslant, and by a cylinder along it", () => {
    // Counter-clockwise, as a region's outline runs: the base, then the arch back.
    const arch = {
      degree: 3,
      knots: [0, 0, 0, 0, 1, 1, 1, 1],
      controlPoints: [
        { x: 10, y: 0, z: 0 },
        { x: 10, y: 12, z: 0 },
        { x: 0, y: 12, z: 0 },
        { x: 0, y: 0, z: 0 },
      ],
    }
    const prism = extrusionBrep(
      {
        axes: { x: X, y: Y, z: Z },
        elevation: 0,
        faces: [
          {
            loops: [
              [
                { kind: "line", start: { x: 0, y: 0 }, end: { x: 10, y: 0 } },
                { kind: "spline", curve: arch, from: 0, to: 1 },
              ],
            ],
          },
        ],
      },
      { x: 0, y: 0, z: 10 }
    )!
    addsUp("extrusion/box", prism, box(2, 3, -2, 5, 20, 7))
    addsUp(
      "extrusion/slanted",
      prism,
      boxBrep(
        { x: -5, y: -5, z: 3 },
        { x: 20, y: 0, z: 2 },
        { x: 0, y: 20, z: 1 },
        { x: 0, y: 0, z: 12 }
      )
    )
    addsUp(
      "extrusion/cylinder",
      prism,
      roundBrep({ x: 5, y: 9, z: -5 }, Z, X, 2, 2, 20, 1)
    )
  })

  it("cut a cone in a hyperbola, a parabola and the lines through its apex", () => {
    const cone = roundBrep({ x: 0, y: 0, z: 0 }, Z, X, 6, 6, 12, 0)
    // Along the axis, off it: a hyperbola's branch.
    addsUp("hyperbola", cone, box(1, -10, -1, 10, 20, 15))
    // Along a ruling (the slope's 1:2): a parabola.
    const s = Math.hypot(1, 2)
    addsUp(
      "parabola",
      cone,
      boxBrep(
        { x: -10, y: -10, z: 2 },
        { x: 0, y: 20, z: 0 },
        { x: 20 / s, y: 0, z: 40 / s },
        { x: 20 / s, y: 0, z: -10 / s }
      ),
      5
    )
    // Through the apex: two lines.
    addsUp("apex", cone, box(0, -10, -1, 10, 20, 15))
  })

  it("cut a sphere by a box whose face passes just by its pole, as its cap", () => {
    // Its pole a tenth off the box's top, which passes just by it: the cut's
    // circle turns half a turn round the pole in that stretch. Pieces even
    // along it measured the cap 6 % off (booleans of any solids, seed 2059,
    // where the cap made the union's volume wrong).
    const r = 10
    const axis = normalize({ x: 1, y: 0, z: 0.1 })
    const sphere = sphereBrep(O, axis, normalize({ x: -0.1, y: 0, z: 1 }), r)
    const ball = (4 / 3) * Math.PI * r ** 3
    // Under the pole the box takes it; over it, the sphere keeps it.
    for (const gap of [0.35, 0.05, 0.001, -0.001, -0.05, -0.35]) {
      const level = r * axis.z - gap
      const h = r - level
      const cap = (Math.PI * h * h * (3 * r - h)) / 3
      const slab = box(-20, -20, level, 40, 40, 20)
      const { u, i, d } = addsUp(`${gap}`, sphere, slab)
      const off = (r: Brep, volume: number) => (brepVolume(r) - volume) / ball
      expect(off(i!, cap), `${gap}`).toBeCloseTo(0, 9)
      expect(off(d!, ball - cap), `${gap}`).toBeCloseTo(0, 9)
      expect(off(u!, ball + 32_000 - cap), `${gap}`).toBeCloseTo(0, 9)
    }
  })

  it("close an elliptical cylinder cut by a box's face nearly along its axis", () => {
    // The face 5·10⁻⁵ off the axis meets the cylinder in an ellipse some 10⁴
    // times longer than wide, whose vertices lie on it but read off it as its
    // radius stretched by the minor axis: open, all three (booleans of any
    // solids, seed 1268, at 2·10⁻⁴), and a drawing file would drop them.
    const e = 5e-5
    const cylinder = roundBrep(O, Z, X, 10, 5, 20, 1)
    for (const y of [2, 4]) {
      const slab = boxBrep(
        { x: -20, y, z: -5 },
        { x: 40, y: 0, z: 0 },
        { x: 0, y: 20 * Math.cos(e), z: 20 * Math.sin(e) },
        { x: 0, y: -30 * Math.sin(e), z: 30 * Math.cos(e) }
      )
      addsUp(`${y}`, cylinder, slab)
    }
  })

  it("leave solids apart alone, and march a pair with no closed form (phase 7d)", () => {
    const a = box(0, 0, 0, 1, 1, 1)
    const b = box(5, 5, 5, 1, 1, 1)
    expect(brepBoolean("intersect", a, b)).toBeNull()
    expect(brepBoolean("subtract", a, b)).toBe(a)
    expect(brepBoolean("subtract", a, a)).toBeNull()
    // A ball and a rod off its centre, poking out of it: the overlap
    // ∫∫ 2√(25 − x² − y²) over the rod's disc where the ball is.
    const ball = sphereBrep({ x: 0, y: 0, z: 0 }, Z, X, 5)
    const rod = roundBrep({ x: 3, y: 0, z: -10 }, Z, X, 2.5, 2.5, 20, 1)
    const both = brepBoolean("intersect", ball, rod)!
    expect(brepIsClosed(both)).toBe(true)
    expect(brepVolume(both)).toBeCloseTo(OFF_CENTRE_ROD, 6)
  })

  it("adds up a doughnut less a cap that nearly wraps its tube (the gate's seed 1455761761)", () => {
    // The plane passes just beyond where it touches the tube's inside, and
    // the cap's loop runs nearly round the tube. WHY: what is left of the
    // doughnut came up to 1.3e-4 of the cap off (1.06e-5 of the pair, the
    // gate's): its loop, run against its edge, crossed the cut its face is
    // unrolled at between stops sorted twice, columns a turn apart either
    // side within one rule (`faceSamples`).
    const n = {
      x: 0.4102562047677015,
      y: -0.7663103513787555,
      z: -0.4944272361221313,
    }
    const u = { x: 0, y: n.z, z: -n.y }
    const ul = Math.hypot(u.y, u.z)
    const e1 = { x: 0, y: u.y / ul, z: u.z / ul }
    const e2 = {
      x: n.y * e1.z - n.z * e1.y,
      y: n.z * e1.x - n.x * e1.z,
      z: n.x * e1.y - n.y * e1.x,
    }
    const torus = torusBrep({ x: 0, y: 0, z: 0 }, X, Y, 905.8, 447.08)
    const vt = brepVolume(torus)
    for (const d of [405.864, 407]) {
      const big = 20000
      const at = (s: number, t: number, w: number) => ({
        x: n.x * w + e1.x * s + e2.x * t,
        y: n.y * w + e1.y * s + e2.y * t,
        z: n.z * w + e1.z * s + e2.z * t,
      })
      const beyond = boxBrep(
        at(-big / 2, -big / 2, d),
        at(big, 0, 0),
        at(0, big, 0),
        at(0, 0, big / 10)
      )
      const cap = brepVolume(brepBoolean("intersect", torus, beyond)!)
      const rest = brepBoolean("subtract", torus, beyond)!
      expect(brepIsClosed(rest)).toBe(true)
      expect(eulerHolds(rest)).toBe(true)
      expect((brepVolume(rest) - (vt - cap)) / cap).toBeCloseTo(0, 12)
    }
  })

  it("combines boxes and cylinders a hair apart, stacked or side by side, losing only the sheet between them", () => {
    // WHY: one plane within the tolerance, their faces are sorted as one, as
    // ACIS merges them, and what lies between is lost, the gap times its
    // area. The 7d-11 refused every such pair of planes (`sameApart`); only
    // a face bounded by a spline or a swept edge still is (the 7d-12's
    // second reading of the 7d-11).
    const A = box(0, 0, 0, 10, 10, 10)
    const C = roundBrep({ x: 0, y: 0, z: 0 }, Z, X, 3, 3, 10, 1)
    for (const g of [2e-8, 2.2e-7, 5e-7, -2e-7]) {
      const stacked = box(3, 3, 10 + g, 4, 4, 5)
      const u = brepBoolean("union", A, stacked)!
      expect(brepIsClosed(u)).toBe(true)
      expect(Math.abs(brepVolume(u) - 1080)).toBeLessThan(2 * 16 * Math.abs(g))
      const beside = box(5, 2, 0, 10, 6, 10 + g)
      const i = brepBoolean("intersect", A, beside)!
      expect(Math.abs(brepVolume(i) - 300)).toBeLessThan(2 * 30 * Math.abs(g))
      const ring = roundBrep({ x: 0.5, y: 0, z: 10 + g }, Z, X, 2, 2, 5, 1)
      const on = brepBoolean("union", C, ring)!
      expect(brepIsClosed(on)).toBe(true)
      expect(Math.abs(brepVolume(on) - Math.PI * (90 + 20))).toBeLessThan(
        2 * 4 * Math.PI * Math.abs(g)
      )
    }
  })

  it("measures a thin cap a box takes from a doughnut by its outside, against its own integral", () => {
    // WHY: the face round the doughnut is unrolled at a cut across the tube
    // from the cap, and its columns from there ran half round it: the cap
    // 1e-5 thick came −1.6e-6 where it is 2e-9, and 4.9 % off at 1e-4 on
    // one of 5 and 3 (the 7d-12). Each stretch of the cap, at a height z,
    // is two disks' sliver beyond x = a: ρ²(x − sin x)/2, x twice the angle
    // to the rim, by its series where it would cancel.
    const sliver = (rho: number, a: number) => {
      if (rho <= a) return 0
      const x = 4 * Math.asin(Math.sqrt((rho - a) / (2 * rho)))
      const x2 = x * x
      const d =
        x < 0.1
          ? x * x2 * (1 / 6 - x2 * (1 / 120 - x2 * (1 / 5040 - x2 / 362880)))
          : x - Math.sin(x)
      return (rho * rho * d) / 2
    }
    // Through z = r sin θ over the θ the cap spans, piled at its ends.
    const cap = (R: number, r: number, a: number) => {
      const top = Math.acos((a - R) / r)
      const g = [
        -0.906179845938664, -0.5384693101056831, 0, 0.5384693101056831,
        0.906179845938664,
      ]
      const w = [
        0.23692688538486683, 0.47862867049936647, 0.5688888888888889,
        0.47862867049936647, 0.23692688538486683,
      ]
      const m = 2000
      let sum = 0
      for (let i = 0; i < m; i++) {
        for (let k = 0; k < 5; k++) {
          const s = -1 + (2 * (i + 0.5 + g[k] / 2)) / m
          const th = top * Math.sin((Math.PI / 2) * s)
          const dth = top * (Math.PI / 2) * Math.cos((Math.PI / 2) * s)
          const c = r * Math.cos(th)
          sum += w[k] * (sliver(R + c, a) - sliver(R - c, a)) * c * dth
        }
      }
      return sum / m
    }
    for (const [R, r, eps] of [
      [10, 3, 1e-5],
      [10, 3, 1e-4],
      [5, 3, 1e-4],
      [3.5, 3, 1e-5],
    ]) {
      const torus = torusBrep({ x: 0, y: 0, z: 0 }, Z, X, R, r)
      const a = R + r - eps
      const beyond = box(a, -50, -50, 50, 100, 100)
      const piece = brepBoolean("intersect", torus, beyond)!
      expect(brepIsClosed(piece)).toBe(true)
      expect(eulerHolds(piece)).toBe(true)
      expect(brepVolume(piece) / cap(R, r, a) - 1).toBeCloseTo(0, 8)
    }
  })
})

describe("booleans of any solids", () => {
  it("close, keep Euler's count and add up their volumes, or refuse, rarely", () => {
    let made = 0
    let refused = 0
    withTimeLimit(SOLIDS_TIME_LIMIT, () =>
      fc.assert(
        fc.property(solidPair, ({ a, b, kind }) => {
          let u: Brep | null
          let i: Brep | null
          let d: Brep | null
          try {
            u = brepBoolean("union", a, b)
            i = brepBoolean("intersect", a, b)
            d = brepBoolean("subtract", a, b)
          } catch (e) {
            if (!(e instanceof SolidBooleanError)) throw e
            // A refusal leaves the solids as they were (the command says so):
            // safe, and counted below.
            if (e.reason === "failed") refused++
            return
          }
          made++
          for (const r of [u, i, d]) {
            if (!r) continue
            expect(brepIsClosed(r), kind).toBe(true)
            expect(eulerHolds(r), kind).toBe(true)
          }
          const va = brepVolume(a)
          const vb = brepVolume(b)
          const vi = i ? brepVolume(i) : 0
          const scale = Math.max(va, vb)
          expect(
            ((u ? brepVolume(u) : 0) - (va + vb - vi)) / scale,
            kind
          ).toBeCloseTo(0, 6)
          expect(
            ((d ? brepVolume(d) : 0) - (va - vi)) / scale,
            kind
          ).toBeCloseTo(0, 6)
        }),
        // 5.6 s alone with coverage at its slowest seed seen (1692859543) at
        // 20 runs; at 12, 9 s with the whole suite beside it.
        { numRuns: 12 }
      )
    )
    expect(made).toBeGreaterThan(5)
    // About 1 in 1000 sampled pairs, a sliver between a cut and an edge.
    expect(refused).toBeLessThanOrEqual(Math.max(1, made / 10))
  }, 120_000)

  it("cuts an elliptic cylinder by a plane 1e-6 rad off its axis, the side kept exact, turned and reflected too (the 7d-13's point 2)", () => {
    // WHY: refused. Its meeting, read off a quadratic fitted in the plane,
    // came as two lines along the axis 3.3e-6 off the cylinder at the
    // piece's ends; now the cylinder's own ellipse, in closed form.
    const piece = roundBrep({ x: 0, y: 0, z: 0 }, Z, X, 3, 1.5, 20, 1)
    const phi = Math.PI / 2 - 1e-6
    const n = { x: Math.sin(phi), y: 0, z: Math.cos(phi) }
    const c = Math.sin(phi) + Math.cos(phi) * 10
    // Kept: n·p ≤ c, the ellipse left of x0(z) = (c − nz z) / nx.
    const left = (x0: number) =>
      0.5 *
      (9 * Math.PI - (9 * Math.acos(x0 / 3) - x0 * Math.sqrt(9 - x0 * x0)))
    let want = 0
    for (const { t, w } of gaussRule(0, 20, 4)) {
      want += w * left((c - n.z * t) / n.x)
    }
    // A box on the kept side: n, and two axes across it.
    const e1 = { x: 0, y: 1, z: 0 }
    const e2 = { x: -n.z, y: 0, z: n.x }
    const at = (k: number) => ({
      x: n.x * k - 60 * e1.x - 60 * e2.x,
      y: n.y * k - 60 * e1.y - 60 * e2.y,
      z: n.z * k - 60 * e1.z - 60 * e2.z + 10,
    })
    const corner = at(c - 10 * n.z - 100)
    const kept = boxBrep(
      corner,
      { x: n.x * 100, y: 0, z: n.z * 100 },
      { x: 0, y: 120, z: 0 },
      { x: e2.x * 120, y: 0, z: e2.z * 120 }
    )
    type P = { x: number; y: number; z: number }
    const turn = (v: P): P => ({
      x: 0.6 * v.x - 0.8 * v.z,
      y: v.y,
      z: 0.8 * v.x + 0.6 * v.z,
    })
    const mirror = (v: P): P => ({ x: v.x, y: -v.y, z: v.z })
    for (const [map, reflects] of [
      [(v: P) => v, false],
      [turn, false],
      [mirror, true],
    ] as const) {
      const [a, b] = [piece, kept].map((x) => brepMapped(x, map, map, reflects))
      const made = brepBoolean("intersect", a, b)!
      expect(brepIsClosed(made)).toBe(true)
      expect(Math.abs(brepVolume(made) - want)).toBeLessThan(5e-10 * want)
    }
  })

  it("measures a bar a thousandth across cut by a box's top and side: each plane face about its own point", () => {
    // WHY: 2.4e-9 off, 8e-5 of it. The cut's vertex lies 1.6e-10 off its
    // ellipse, the top's loop open by that, and its area about the bar's
    // foot, 7 away, came off by the gap times the distance (`planeFacePoint`).
    const r = 1e-3
    const half = r / 2
    const phi = 0.8
    const n = { x: Math.sin(phi), y: 0, z: Math.cos(phi) }
    const bar = roundBrep({ x: 0, y: 0, z: 0 }, Z, X, r, r, 20, 1)
    // Kept: under the plane through (0, 0, 10) whose normal is `n`, and
    // x ≤ r / 2. The box's edges, the dual of its faces' normals n, X and Y.
    const along = { x: 0, y: 0, z: 1 / n.z }
    const across = { x: 1, y: 0, z: -n.x / n.z }
    const corner = {
      x: -60,
      y: -60,
      z: 10 + (-100 + 60 * n.x) / n.z,
    }
    const kept = boxBrep(
      corner,
      { x: across.x * (60 + half), y: 0, z: across.z * (60 + half) },
      { x: 0, y: 120, z: 0 },
      { x: 0, y: 0, z: along.z * 100 }
    )
    const made = brepBoolean("intersect", bar, kept)!
    expect(brepIsClosed(made)).toBe(true)
    // The segment x ≤ r / 2 up to where the plane reaches it, then the
    // plane's own x = (10 − z) / tan φ down to −r: with t = x / r,
    // ∫ r² (π − acos t + t √(1 − t²)) r tan φ dt from −1 to ½.
    const segment = r * r * (Math.PI - Math.PI / 3 + Math.sqrt(3) / 4)
    const tail =
      Math.PI / 2 - (Math.PI / 6 - Math.sqrt(0.75)) - Math.pow(0.75, 1.5) / 3
    const want =
      segment * (10 - half * Math.tan(phi)) + r * r * r * Math.tan(phi) * tail
    expect(Math.abs(brepVolume(made) - want)).toBeLessThan(5e-12)
    expect(Math.abs(brepMoments(made).measure - want)).toBeLessThan(5e-12)
  })
})
