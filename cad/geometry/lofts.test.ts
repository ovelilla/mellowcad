import { describe, expect, it } from "vitest"
import fc from "fast-check"
import { Vec3 } from "./Vec3"
import { LoftOptions, LoftSection, loftBrep } from "./lofts"
import {
  brepBox,
  brepIsClosed,
  roundBrep,
  brepIsolines,
  brepMapped,
  brepVolume,
} from "./solids"
import { brepBoolean } from "./solidBooleans"
import { faceMesh, meshArea } from "./faceMesh"
import { viewLines } from "./hiddenLines"
import { brepMoments, centroidOf } from "./massProperties"
import { pointInSolid } from "./brepQueries"
import { nurbsSurfaceFrame } from "./nurbsSurfaces"

const SMOOTH: LoftOptions = {
  law: "smooth",
  noTwist: true,
  alignDirection: true,
  simplify: true,
}
const RULED: LoftOptions = { ...SMOOTH, law: "ruled" }

function circle(x: number, y: number, z: number, r: number): LoftSection {
  return {
    kind: "ellipse",
    center: { x, y, z },
    majorAxis: { x: r, y: 0, z: 0 },
    minorAxis: { x: 0, y: r, z: 0 },
  }
}

function polygon(...corners: [number, number, number][]): LoftSection {
  return {
    kind: "polygon",
    corners: corners.map(([x, y, z]) => ({ x, y, z })),
  }
}

function lofted(sections: LoftSection[], options = SMOOTH) {
  const made = loftBrep(sections, options)
  if (!made.brep) throw new Error(`refused: ${made.refusal}`)
  return made.brep
}

describe("loftBrep", () => {
  it("makes two coaxial circles ACIS's cone (loft/l01: 3665.1914)", () => {
    const brep = lofted([circle(0, 0, 0, 10), circle(0, 0, 20, 5)])
    expect(brep.faces.map((f) => f.surface.kind)).toEqual([
      "cone",
      "plane",
      "plane",
    ])
    expect(brepVolume(brep)).toBeCloseTo(3665.191429188092, 9)
  })

  it("passes a parabola through three circles (l02: 5864.3063, exact to 10⁻¹²)", () => {
    const brep = lofted([
      circle(0, 0, 0, 10),
      circle(0, 0, 20, 5),
      circle(0, 0, 40, 10),
    ])
    expect(brep.faces[0].surface.kind).toBe("nurbs")
    expect(brepIsClosed(brep)).toBe(true)
    expect(brepVolume(brep)).toBeCloseTo(5864.306286700947, 8)
    expect(centroidOf(brepMoments(brep)).z).toBeCloseTo(20, 9)
  })

  it("spaces four to six circles by chord with Bessel's tangents (l05, l06, l08)", () => {
    const stack = (rz: [number, number][]) =>
      lofted(rz.map(([r, z]) => circle(0, 0, z, r)))
    expect(
      brepVolume(
        stack([
          [10, 0],
          [5, 10],
          [8, 40],
          [6, 50],
        ])
      )
    ).toBeCloseTo(6979.221879162939, 7)
    expect(
      brepVolume(
        stack([
          [10, 0],
          [6, 5],
          [9, 20],
          [4, 30],
          [7, 60],
        ])
      )
    ).toBeCloseTo(6302.364990744636, 7)
    expect(
      brepVolume(
        stack([
          [10, 0],
          [6, 4],
          [9, 10],
          [4, 25],
          [7, 27],
          [5, 40],
        ])
      )
    ).toBeCloseTo(6310.69593476996, 7)
  })

  it("follows circles off one axis, equally spaced all round (l07: 5105.0881)", () => {
    const brep = lofted([
      circle(0, 0, 0, 5),
      circle(30, 0, 10, 5),
      circle(30, 30, 20, 5),
      circle(0, 30, 25, 5),
      circle(0, 0, 65, 5),
    ])
    expect(brepVolume(brep)).toBeCloseTo(5105.0880620834105, 6)
  })

  it("starts an ellipse where its centre sees the circle's start (l12: 3885.5827)", () => {
    const brep = lofted([
      circle(0, 0, 0, 10),
      {
        kind: "ellipse",
        center: { x: 0, y: 0, z: 20 },
        majorAxis: { x: 8, y: 6, z: 0 },
        minorAxis: { x: -1.8, y: 2.4, z: 0 },
      },
    ])
    expect(brepVolume(brep)).toBeCloseTo(3885.5826594887976, 7)
    expect(brep.vertices[1].x).toBeCloseTo(4.642383454426297, 9)
    expect(brep.vertices[1].y).toBeCloseTo(0, 9)
  })

  it("makes a cylinder of equal coaxial circles, smooth through three (l25)", () => {
    const brep = lofted([
      circle(0, 0, 0, 10),
      circle(0, 0, 20, 10),
      circle(0, 0, 50, 10),
    ])
    expect(brep.faces[0].surface.kind).toBe("cylinder")
    expect(brepVolume(brep)).toBeCloseTo(15707.963267948966, 9)
  })

  it("rules a cone to each gap, an edge at the middle section (l23: 7330.3829)", () => {
    const brep = lofted(
      [circle(0, 0, 0, 10), circle(0, 0, 20, 5), circle(0, 0, 40, 10)],
      RULED
    )
    expect(brep.faces.map((f) => f.surface.kind).sort()).toEqual([
      "cone",
      "cone",
      "plane",
      "plane",
    ])
    expect(brep.edges).toHaveLength(3)
    expect(brepVolume(brep)).toBeCloseTo(7330.382858376184, 9)
  })

  it("rules circles off one axis (l24: 3665.1914, Cavalieri's)", () => {
    const brep = lofted([circle(0, 0, 0, 10), circle(5, 0, 20, 5)])
    expect(brep.faces[0].surface.kind).toBe("nurbs")
    expect(brepVolume(brep)).toBeCloseTo(3665.1914291880935, 8)
  })

  it("matches rectangles corner to corner, sides planar where they can be (l13: 2750)", () => {
    const brep = lofted([
      polygon([0, 0, 0], [20, 0, 0], [20, 5, 0], [0, 5, 0]),
      polygon([0, 0, 20], [5, 0, 20], [5, 20, 20], [0, 20, 20]),
    ])
    expect(brep.faces.every((f) => f.surface.kind === "plane")).toBe(true)
    expect(brepVolume(brep)).toBeCloseTo(2750, 9)
  })

  it("twists a square the shortest way round (l11 and l21: 1910.6836)", () => {
    const turned = (deg: number) => {
      const a = (deg * Math.PI) / 180
      const corner = ([x, y]: [number, number]): [number, number, number] => [
        x * Math.cos(a) - y * Math.sin(a),
        x * Math.sin(a) + y * Math.cos(a),
        20,
      ]
      return polygon(
        corner([-5, -5]),
        corner([5, -5]),
        corner([5, 5]),
        corner([-5, 5])
      )
    }
    const base = polygon([-5, -5, 0], [5, -5, 0], [5, 5, 0], [-5, 5, 0])
    for (const deg of [30, 60]) {
      const brep = lofted([base, turned(deg)])
      expect(brepVolume(brep)).toBeCloseTo(1910.6836025229586, 7)
    }
  })

  it("refuses what no probe pinned: mixed kinds, other corner counts, uneven spacing", () => {
    const rect = polygon([0, 0, 0], [10, 0, 0], [10, 10, 0], [0, 10, 0])
    expect(loftBrep([rect, circle(5, 5, 20, 4)], SMOOTH).refusal).toBe("mixed")
    expect(
      loftBrep([rect, polygon([0, 0, 20], [10, 0, 20], [5, 8, 20])], SMOOTH)
        .refusal
    ).toBe("mixed")
    // l14: ACIS spaces these by a law no probe pinned.
    expect(
      loftBrep(
        [circle(0, 0, 0, 10), circle(5, 0, 10, 5), circle(0, 0, 30, 10)],
        SMOOTH
      ).refusal
    ).toBe("spacing")
    // Ruled, the spacing plays no part.
    expect(
      loftBrep(
        [circle(0, 0, 0, 10), circle(5, 0, 10, 5), circle(0, 0, 30, 10)],
        RULED
      ).brep
    ).toBeDefined()
  })

  it("holds a point inside and draws isolines on its NURBS face", () => {
    const brep = lofted([
      circle(0, 0, 0, 10),
      circle(0, 0, 20, 5),
      circle(0, 0, 40, 10),
    ])
    expect(pointInSolid(brep, { x: 0, y: 0, z: 20 }, 1e-6)).toBe("inside")
    expect(pointInSolid(brep, { x: 6, y: 0, z: 20 }, 1e-6)).toBe("outside")
    expect(brepIsolines(brep, 4).length).toBeGreaterThan(0)
  })

  it("turns a section a quarter round the way the loft goes, whichever way it was drawn", () => {
    // The second circle's normal along −X or +X, square to the first's.
    const square = (x: number) =>
      loftBrep(
        [
          circle(0, 0, 0, 5),
          {
            kind: "ellipse",
            center: { x: 20, y: 0, z: 20 },
            majorAxis: { x: 0, y: 5, z: 0 },
            minorAxis: { x: 0, y: 0, z: 5 * x },
          },
        ],
        SMOOTH
      )
    const plus = square(1).brep!
    const minus = square(-1).brep!
    expect(brepVolume(minus)).toBeCloseTo(brepVolume(plus), 9)
    expect(brepVolume(plus)).toBeGreaterThan(1000)
  })

  it("lofts coaxial similar sections Simplify makes a cone of, however they are spaced", () => {
    const ellipse = (z: number, k: number): LoftSection => ({
      kind: "ellipse",
      center: { x: 0, y: 0, z },
      majorAxis: { x: 10 * k, y: 0, z: 0 },
      minorAxis: { x: 0, y: 4 * k, z: 0 },
    })
    const brep = lofted([ellipse(0, 1), ellipse(5, 0.9), ellipse(20, 0.6)])
    expect(brep.faces[0].surface.kind).toBe("cone")
    // A frustum of an elliptical cone: πab h (1 + k + k²) / 3.
    expect(brepVolume(brep)).toBeCloseTo(
      (Math.PI * 40 * 20 * (1 + 0.6 + 0.36)) / 3,
      8
    )
  })

  it("is the same solid whichever way round the sections are drawn", () => {
    const up = lofted([
      circle(0, 0, 0, 10),
      circle(0, 0, 20, 5),
      circle(0, 0, 40, 10),
    ])
    const flipped: LoftSection = {
      kind: "ellipse",
      center: { x: 0, y: 0, z: 20 },
      majorAxis: { x: 5, y: 0, z: 0 },
      minorAxis: { x: 0, y: -5, z: 0 },
    }
    const mixed = lofted([circle(0, 0, 0, 10), flipped, circle(0, 0, 40, 10)])
    expect(brepVolume(mixed)).toBeCloseTo(brepVolume(up), 9)
  })
})

describe("a lofted solid in the kernel", () => {
  const solid = () =>
    lofted([circle(0, 0, 0, 10), circle(0, 0, 20, 5), circle(0, 0, 40, 10)])

  it("keeps its volume and its outside through a mirror and a scale", () => {
    const brep = solid()
    const mirrored = brepMapped(
      brep,
      (p) => ({ x: -2 * p.x + 7, y: 2 * p.y, z: 2 * p.z }),
      (d) => ({ x: -d.x, y: d.y, z: d.z }),
      true,
      2
    )
    expect(brepIsClosed(mirrored)).toBe(true)
    expect(brepVolume(mirrored)).toBeCloseTo(8 * 5864.306286700947, 6)
    expect(pointInSolid(mirrored, { x: 7, y: 0, z: 40 }, 1e-6)).toBe("inside")
  })

  it("bounds its box by its bulge, not its edges", () => {
    const box = brepBox(
      lofted([circle(0, 0, 0, 5), circle(0, 0, 20, 10), circle(0, 0, 40, 5)])
    )!
    expect(box.max.x).toBeCloseTo(10, 6)
    expect(box.min.y).toBeCloseTo(-10, 6)
  })

  it("is meshed, its area that of the surface", () => {
    const brep = solid()
    const cells = faceMesh(brep, brep.faces[0])
    expect(meshArea(cells)).toBeGreaterThan(0)
    // MPDUMP's face area, 1756.2037 (l02): the mesh's chords fall short of it.
    expect(meshArea(cells)).toBeCloseTo(1756.203682760165, -1)
  })

  it("shows its outline in Hidden seen from the side", () => {
    const lines = viewLines([solid()], { x: 0, y: -1, z: 0 })[0]
    expect(lines.length).toBeGreaterThan(2)
  })

  it("combines with another solid along their marched meeting (phase 7d, ssi/i15)", () => {
    const bar = roundBrep(
      { x: 0, y: -15, z: 20 },
      { x: 0, y: 1, z: 0 },
      { x: 0, y: 0, z: 1 },
      3,
      3,
      30,
      1
    )
    const union = brepBoolean("union", solid(), bar)!
    const common = brepBoolean("intersect", solid(), bar)!
    expect(brepIsClosed(union) && brepIsClosed(common)).toBe(true)
    // MPDUMP 6441.5225846 for the bar along X; along Y the same by symmetry.
    expect(brepVolume(union)).toBeCloseTo(6441.5225842, 6)
    expect(brepVolume(union) + brepVolume(common)).toBeCloseTo(
      brepVolume(solid()) + brepVolume(bar),
      6
    )
  })
})

describe("the NURBS surface's derivatives", () => {
  it("agree with its points' differences", () => {
    const surfaceOf = lofted([
      circle(0, 0, 0, 10),
      circle(0, 0, 12, 4),
      circle(0, 0, 25, 7),
    ]).faces[0].surface
    if (surfaceOf.kind !== "nurbs") throw new Error("not a NURBS")
    const s = surfaceOf.surface
    fc.assert(
      fc.property(
        fc.double({ min: 0.01, max: 0.99, noNaN: true }),
        fc.double({ min: 0.01, max: 0.99, noNaN: true }),
        (u, v) => {
          const h = 1e-6
          const f = nurbsSurfaceFrame(s, u, v)
          const fu = nurbsSurfaceFrame(s, u + h, v).p
          const bu = nurbsSurfaceFrame(s, u - h, v).p
          const fv = nurbsSurfaceFrame(s, u, v + h).p
          const bv = nurbsSurfaceFrame(s, u, v - h).p
          const near = (a: Vec3, b: Vec3, c: Vec3) =>
            Math.hypot(
              (b.x - c.x) / (2 * h) - a.x,
              (b.y - c.y) / (2 * h) - a.y,
              (b.z - c.z) / (2 * h) - a.z
            ) < 1e-4
          return near(f.du, fu, bu) && near(f.dv, fv, bv)
        }
      )
    )
  })
})
