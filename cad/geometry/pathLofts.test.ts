import { describe, expect, it } from "vitest"
import { Vec3, normalize3, scale3 } from "./Vec3"
import { arbitraryAxis } from "./ocs"
import { LoftSection } from "./lofts"
import { LoftPath, loftAlongBrep } from "./pathLofts"
import {
  boxBrep,
  brepBox,
  brepIsClosed,
  brepIsolines,
  brepMapped,
  brepVolume,
  roundBrep,
} from "./solids"
import { brepBoolean } from "./solidBooleans"
import { brepSliced } from "./solidEdits"
import { faceMesh, meshArea } from "./faceMesh"
import { viewLines } from "./hiddenLines"
import { pointInSolid } from "./brepQueries"

/** A circle as AutoCAD draws one: from its OCS's X, round its normal. */
function circle(center: Vec3, r: number, normal: Vec3): LoftSection {
  const axes = arbitraryAxis(normalize3(normal)!)!
  return {
    kind: "ellipse",
    center,
    majorAxis: scale3(axes.x, r),
    minorAxis: scale3(axes.y, r),
  }
}

/** loft/l70's path: the quarter of a circle of 20 round (20, 0, 0) in XZ, from the origin up to (20, 0, 20). */
const ARC: LoftPath = {
  rail: {
    kind: "ellipse",
    center: { x: 20, y: 0, z: 0 },
    majorAxis: { x: -20, y: 0, z: 0 },
    minorAxis: { x: 0, y: 0, z: 20 },
  },
  range: [0, Math.PI / 2],
}

/** The arc's point and tangent at `angle`. */
function onArc(angle: number): { p: Vec3; t: Vec3 } {
  return {
    p: { x: 20 - 20 * Math.cos(angle), y: 0, z: 20 * Math.sin(angle) },
    t: { x: Math.sin(angle), y: 0, z: Math.cos(angle) },
  }
}

function along(sections: LoftSection[], path: LoftPath = ARC) {
  const made = loftAlongBrep(sections, path)
  if (!made.brep) throw new Error(`refused: ${made.refusal}`)
  expect(brepIsClosed(made.brep)).toBe(true)
  return made.brep
}

const Z = { x: 0, y: 0, z: 1 }
const X = { x: 1, y: 0, z: 0 }

describe("loftAlongBrep", () => {
  it("bends two equal circles square to an arc into its quarter torus (loft/l70: 250π²)", () => {
    const brep = along([
      circle({ x: 0, y: 0, z: 0 }, 5, Z),
      circle({ x: 20, y: 0, z: 20 }, 5, X),
    ])
    expect(brepVolume(brep)).toBeCloseTo(2467.401100272339, 9)
  })

  it("grows a radius linearly along the arc between two (loft/l71)", () => {
    const brep = along([
      circle({ x: 0, y: 0, z: 0 }, 10, Z),
      circle({ x: 20, y: 0, z: 20 }, 5, X),
    ])
    expect(brepVolume(brep)).toBeCloseTo(5757.269233968793, 9)
  })

  it("runs the quintic through three (loft/l73, l83)", () => {
    const mid = onArc(Math.PI / 4)
    expect(
      brepVolume(
        along([
          circle({ x: 0, y: 0, z: 0 }, 5, Z),
          circle(mid.p, 8, mid.t),
          circle({ x: 20, y: 0, z: 20 }, 5, X),
        ])
      )
    ).toBeCloseTo(4628.075404027702, 9)
    const third = onArc(Math.PI / 6)
    expect(
      brepVolume(
        along([
          circle({ x: 0, y: 0, z: 0 }, 5, Z),
          circle(third.p, 8, third.t),
          circle({ x: 20, y: 0, z: 20 }, 5, X),
        ])
      )
    ).toBeCloseTo(4610.571276092334, 9)
  })

  it("spaces four unequally (loft/l94)", () => {
    const at = [0, 20, 50, 90].map((d) => onArc((d * Math.PI) / 180))
    const brep = along([5, 8, 6, 7].map((r, k) => circle(at[k].p, r, at[k].t)))
    expect(brepVolume(brep)).toBeCloseTo(4466.807416144896, 9)
  })

  it("carries an offset and a tilt in the path's frame (loft/l87, l88)", () => {
    expect(
      brepVolume(
        along([
          circle({ x: 0, y: 0, z: 0 }, 5, Z),
          circle({ x: 20, y: 0, z: 17 }, 5, X),
        ])
      )
    ).toBeCloseTo(2282.3460177519137, 9)
    expect(
      brepVolume(
        along([
          circle({ x: 0, y: 0, z: 0 }, 5, Z),
          circle({ x: 20, y: 0, z: 20 }, 5, { x: 1, y: 0, z: 0.3 }),
        ])
      )
    ).toBeCloseTo(2415.3713651483877, 9)
  })

  it("matches ellipses in the path's frame (loft/l85)", () => {
    const brep = along([
      {
        kind: "ellipse",
        center: { x: 0, y: 0, z: 0 },
        majorAxis: { x: 8, y: 0, z: 0 },
        minorAxis: { x: 0, y: 4, z: 0 },
      },
      {
        kind: "ellipse",
        center: { x: 20, y: 0, z: 20 },
        majorAxis: { x: 0, y: 8, z: 0 },
        minorAxis: { x: 0, y: 0, z: 4 },
      },
    ])
    expect(brepVolume(brep)).toBeCloseTo(3421.4628590443103, 9)
  })

  it("turns a square to its nearest corners (loft/l100)", () => {
    const c = Math.cos(Math.PI / 6)
    const s = Math.sin(Math.PI / 6)
    const end = [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ].map(([x, y]) => ({
      x: 20,
      y: 3 * (x * c - y * s),
      z: 20 + 3 * (x * s + y * c),
    }))
    const brep = along([
      {
        kind: "polygon",
        corners: [
          { x: -4, y: -4, z: 0 },
          { x: 4, y: -4, z: 0 },
          { x: 4, y: 4, z: 0 },
          { x: -4, y: 4, z: 0 },
        ],
      },
      { kind: "polygon", corners: end },
    ])
    expect(brepVolume(brep)).toBeCloseTo(1482.5093986128068, 9)
  })

  it("lofts from a point at the path's start straight (loft/l102: 250π²/3)", () => {
    const brep = along([
      { kind: "point", point: { x: 0, y: 0, z: 0 } },
      circle({ x: 20, y: 0, z: 20 }, 5, X),
    ])
    expect(brepVolume(brep)).toBeCloseTo(822.4670334241125, 9)
  })

  it("along a line is a NURBS, the quintic still (loft/l92)", () => {
    const brep = along(
      [
        circle({ x: 0, y: 0, z: 0 }, 5, Z),
        circle({ x: 0, y: 0, z: 10 }, 8, Z),
        circle({ x: 0, y: 0, z: 20 }, 5, Z),
      ],
      {
        rail: {
          kind: "line",
          start: { x: 0, y: 0, z: -5 },
          end: { x: 0, y: 0, z: 25 },
        },
        range: [0, 1],
      }
    )
    expect(brep.faces.map((f) => f.surface.kind)).toContain("nurbs")
    expect(brepVolume(brep)).toBeCloseTo(2946.32431021212, 9)
  })

  it("runs a path drawn from the last section to the first alike (loft/l105)", () => {
    const back: LoftPath = {
      rail: {
        kind: "ellipse",
        center: { x: 20, y: 0, z: 0 },
        majorAxis: { x: 0, y: 0, z: 20 },
        minorAxis: { x: -20, y: 0, z: 0 },
      },
      range: [0, Math.PI / 2],
    }
    const brep = along(
      [
        circle({ x: 0, y: 0, z: 0 }, 10, Z),
        circle({ x: 20, y: 0, z: 20 }, 5, X),
      ],
      back
    )
    expect(brepVolume(brep)).toBeCloseTo(5757.269233968788, 9)
  })

  it("refuses a side folded over itself and a point beside two sections", () => {
    // Circles of 25 round an arc bent 20 round: past its centre of curvature.
    expect(
      loftAlongBrep(
        [
          circle({ x: 0, y: 0, z: 0 }, 25, Z),
          circle({ x: 20, y: 0, z: 20 }, 25, X),
        ],
        ARC
      ).refusal
    ).toBe("unable")
    const mid = onArc(Math.PI / 4)
    expect(
      loftAlongBrep(
        [
          { kind: "point", point: { x: 0, y: 0, z: 0 } },
          circle(mid.p, 5, mid.t),
          circle({ x: 20, y: 0, z: 20 }, 5, X),
        ],
        ARC
      ).refusal
    ).toBe("unable")
  })

  it("refuses a path short of a section (loft/l77) and sections out of its order (l107)", () => {
    const line: LoftPath = {
      rail: {
        kind: "line",
        start: { x: 0, y: 0, z: -5 },
        end: { x: 0, y: 0, z: 10 },
      },
      range: [0, 1],
    }
    expect(
      loftAlongBrep(
        [
          circle({ x: 0, y: 0, z: 0 }, 10, Z),
          circle({ x: 0, y: 0, z: 20 }, 5, Z),
        ],
        line
      ).refusal
    ).toBe("misses")
    const at = [0, 90, 45].map((d) => onArc((d * Math.PI) / 180))
    expect(
      loftAlongBrep(
        [5, 6, 8].map((r, k) => circle(at[k].p, r, at[k].t)),
        ARC
      ).refusal
    ).toBe("order")
  })
})

describe("a path loft in the kernel", () => {
  /** loft/l71's solid, 5757.269233968793. */
  const solid = () =>
    along([
      circle({ x: 0, y: 0, z: 0 }, 10, Z),
      circle({ x: 20, y: 0, z: 20 }, 5, X),
    ])

  it("loses a box over x > 12 (loft/l110: Brep.GetVolume 4908.875390590212)", () => {
    const box = boxBrep(
      { x: 12, y: -20, z: -20 },
      { x: 28, y: 0, z: 0 },
      { x: 0, y: 40, z: 0 },
      { x: 0, y: 0, z: 60 }
    )
    const cut = brepBoolean("subtract", solid(), box)!
    expect(brepIsClosed(cut)).toBe(true)
    expect(brepVolume(cut)).toBeCloseTo(4908.875390590212, 5)
  })

  it("unites with a bar through it (loft/l111: 6167.476311244923)", () => {
    const bar = roundBrep(
      { x: 5, y: -15, z: 10 },
      { x: 0, y: 1, z: 0 },
      { x: 0, y: 0, z: 1 },
      3,
      3,
      30,
      1
    )
    const union = brepBoolean("union", solid(), bar)!
    expect(brepIsClosed(union)).toBe(true)
    expect(brepVolume(union)).toBeCloseTo(6167.476311244923, 6)
  })

  it("is sliced at z = 12 (loft/l112: 3231.539032671577)", () => {
    const { back } = brepSliced(solid(), {
      origin: { x: 0, y: 0, z: 12 },
      normal: { x: 0, y: 0, z: 1 },
    })
    expect(back && brepIsClosed(back)).toBe(true)
    expect(brepVolume(back!)).toBeCloseTo(3231.539032671577, 5)
  })

  it("is meshed, drawn, hidden, bounded, held and mirrored", () => {
    const brep = solid()
    // The quarter torus' side: 2π·5 round, π/2·20 along, 100π².
    const torus = along([
      circle({ x: 0, y: 0, z: 0 }, 5, Z),
      circle({ x: 20, y: 0, z: 20 }, 5, X),
    ])
    expect(meshArea(faceMesh(torus, torus.faces[0]))).toBeCloseTo(
      100 * Math.PI ** 2,
      -1
    )
    // ISOLINES 8 splits a spline surface in five parts each way (sweeps/d02):
    // five lines round from the seam, four across.
    expect(brepIsolines(brep, 8)).toHaveLength(9)
    expect(viewLines([brep], { x: 0, y: -1, z: 0 })[0].length).toBeGreaterThan(
      2
    )
    const box = brepBox(brep)!
    // The start's circle of 10 reaches x = −10; the bulge none past it.
    expect(box.min.x).toBeCloseTo(-10, 6)
    expect(box.max.z).toBeCloseTo(25.1997, 3)
    expect(pointInSolid(brep, { x: 5, y: 0, z: 10 }, 1e-6)).toBe("inside")
    expect(pointInSolid(brep, { x: 15, y: 0, z: 5 }, 1e-6)).toBe("outside")
    const mirrored = brepMapped(
      brep,
      (p) => ({ x: -2 * p.x + 7, y: 2 * p.y, z: 2 * p.z }),
      (d) => ({ x: -d.x, y: d.y, z: d.z }),
      true,
      2
    )
    expect(brepIsClosed(mirrored)).toBe(true)
    expect(brepVolume(mirrored)).toBeCloseTo(8 * 5757.269233968793, 6)
  })

  it("lofts squares along it whose corners are swept edges", () => {
    const square = (cx: number, cz: number, s: number, normal: "z" | "x") =>
      ({
        kind: "polygon",
        corners: [
          [-1, -1],
          [1, -1],
          [1, 1],
          [-1, 1],
        ].map(([a, b]) =>
          normal === "z"
            ? { x: cx + s * a, y: s * b, z: cz }
            : { x: cx, y: s * a, z: cz + s * b }
        ),
      }) as LoftSection
    const brep = along([square(0, 0, 4, "z"), square(20, 20, 2, "x")])
    expect(brep.edges.filter((e) => e.curve.kind === "swept")).toHaveLength(4)
    const bar = roundBrep(
      { x: 5, y: -15, z: 10 },
      { x: 0, y: 1, z: 0 },
      { x: 0, y: 0, z: 1 },
      1,
      1,
      30,
      1
    )
    const cut = brepBoolean("subtract", brep, bar)!
    expect(brepIsClosed(cut)).toBe(true)
    expect(brepVolume(cut)).toBeLessThan(brepVolume(brep))
  })
})
