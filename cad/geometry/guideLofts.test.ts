import { describe, expect, it } from "vitest"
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
import { arbitraryAxis } from "./ocs"
import { LoftSection } from "./lofts"
import { LoftPath } from "./pathLofts"
import { loftAlongGuideBrep } from "./guideLofts"
import { brepArea, brepIsClosed, brepMapped, brepVolume } from "./solids"
import { PlanarProfile } from "./sweeps"
import { brepBoolean } from "./solidBooleans"
import { boxBrep } from "./solids"

const Z = { x: 0, y: 0, z: 1 }
const LEVEL = arbitraryAxis(Z)!

/** A level circle as LOFT reads one, and its region. */
function circle(
  c: Vec3,
  r: number
): { section: LoftSection; profile: PlanarProfile } {
  return {
    section: {
      kind: "ellipse",
      center: c,
      majorAxis: { x: r, y: 0, z: 0 },
      minorAxis: { x: 0, y: r, z: 0 },
    },
    profile: {
      axes: LEVEL,
      elevation: c.z,
      faces: [
        {
          loops: [
            [
              {
                kind: "arc",
                center: { x: c.x, y: c.y },
                radius: r,
                startAngle: 0,
                sweep: 2 * Math.PI,
              },
            ],
          ],
        },
      ],
    },
  }
}

/** loft/l119's level ellipse: its major axis along X, 0.6 of it across. */
function ellipse(c: Vec3): { section: LoftSection; profile: PlanarProfile } {
  return {
    section: {
      kind: "ellipse",
      center: c,
      majorAxis: { x: 10, y: 0, z: 0 },
      minorAxis: { x: 0, y: 6, z: 0 },
    },
    profile: {
      axes: LEVEL,
      elevation: c.z,
      faces: [
        {
          loops: [
            [
              {
                kind: "ellipse",
                center: { x: c.x, y: c.y },
                majorAxis: { x: 10, y: 0 },
                ratio: 0.6,
                startParam: 0,
                sweep: 2 * Math.PI,
              },
            ],
          ],
        },
      ],
    },
  }
}

/** A level square of side 2h round (cx, cy) at z. */
function square(
  h: number,
  z: number
): { section: LoftSection; profile: PlanarProfile } {
  const corners = [
    { x: h, y: h },
    { x: -h, y: h },
    { x: -h, y: -h },
    { x: h, y: -h },
  ]
  return {
    section: { kind: "polygon", corners: corners.map((p) => ({ ...p, z })) },
    profile: {
      axes: LEVEL,
      elevation: z,
      faces: [
        {
          loops: [
            corners.map((p, i) => ({
              kind: "line" as const,
              start: p,
              end: corners[(i + 1) % 4],
            })),
          ],
        },
      ],
    },
  }
}

/** The arc from `a` through `m` to `b`, as LOFT reads an ARC: by its angle from `a`. */
function arc(a: Vec3, m: Vec3, b: Vec3): LoftPath {
  const u = sub3(a, m)
  const w = sub3(b, m)
  const n = cross3(u, w)
  const nn = dot3(n, n)
  const center = add3(
    m,
    scale3(
      add3(scale3(cross3(n, u), dot3(w, w)), scale3(cross3(w, n), dot3(u, u))),
      1 / (2 * nn)
    )
  )
  const axis = normalize3(scale3(n, -1))!
  const major = sub3(a, center)
  const minor = cross3(axis, major)
  const d = sub3(b, center)
  let angle = Math.atan2(dot3(d, minor), dot3(d, major))
  if (angle < 0) angle += 2 * Math.PI
  return {
    rail: { kind: "ellipse", center, majorAxis: major, minorAxis: minor },
    range: [0, angle],
  }
}

/** The same arc run from its other end. */
function backwards(path: LoftPath): LoftPath {
  if (path.rail.kind !== "ellipse") throw new Error("an arc")
  return {
    rail: { ...path.rail, minorAxis: scale3(path.rail.minorAxis, -1) },
    range: [-path.range[1], -path.range[0]],
  }
}

function made(
  parts: { section: LoftSection; profile: PlanarProfile }[],
  guide: LoftPath
) {
  const result = loftAlongGuideBrep(
    parts[0].profile,
    parts.map((p) => p.section),
    guide
  )
  if (!result.brep) throw new Error(`refused: ${result.refusal}`)
  expect(brepIsClosed(result.brep)).toBe(true)
  return result.brep
}

/** loft/l118's guide: an arc bulging off the circles' middle. */
const BULGE = arc(
  { x: 10, y: 0, z: 0 },
  { x: 12, y: 0, z: 5 },
  { x: 10, y: 0, z: 20 }
)

describe("LOFT along one guide (loft/l113, l118–l125, l145)", () => {
  it("carries a circle along the guide unturned, as ACIS's surface does (l118)", () => {
    const brep = made(
      [circle({ x: 0, y: 0, z: 0 }, 10), circle({ x: 0, y: 0, z: 20 }, 10)],
      BULGE
    )
    // MPDUMP's Brep.GetVolume and GetSurfaceArea.
    expect(brepVolume(brep)).toBeCloseTo(2000 * Math.PI, 9)
    expect(brepArea(brep)).toBeCloseTo(1913.680537605896, 8)
    // ACIS's topology: the circles start at the guide, whose copy is an edge.
    expect(brep.vertices).toHaveLength(2)
    expect(brep.edges).toHaveLength(3)
    expect(brep.vertices.map((v) => [v.x, v.z])).toEqual(
      expect.arrayContaining([
        [10, 0],
        [10, 20],
      ])
    )
  })

  it("is the same solid along the guide drawn from its other end (l125)", () => {
    const brep = made(
      [circle({ x: 0, y: 0, z: 0 }, 10), circle({ x: 0, y: 0, z: 20 }, 10)],
      backwards(BULGE)
    )
    expect(brepVolume(brep)).toBeCloseTo(2000 * Math.PI, 9)
    expect(brepArea(brep)).toBeCloseTo(1913.680537605896, 8)
  })

  it("carries an ellipse and a square alike (l119, l120)", () => {
    const e = made(
      [ellipse({ x: 0, y: 0, z: 0 }), ellipse({ x: 0, y: 0, z: 20 })],
      BULGE
    )
    expect(brepVolume(e)).toBeCloseTo(1200 * Math.PI, 9)
    expect(brepArea(e)).toBeCloseTo(1412.9231837757425, 8)
    const s = made(
      [square(10, 0), square(10, 20)],
      arc(
        { x: 10, y: 10, z: 0 },
        { x: 11, y: 11, z: 5 },
        { x: 10, y: 10, z: 20 }
      )
    )
    expect(brepVolume(s)).toBeCloseTo(8000, 9)
    expect([s.vertices.length, s.edges.length]).toEqual([8, 12])
    // Through a side's middle: no vertex there, the sides along the guide
    // flat (l147's two planes and two cylinders).
    const mid = made(
      [square(10, 0), square(10, 20)],
      arc({ x: 10, y: 0, z: 0 }, { x: 11, y: 0, z: 5 }, { x: 10, y: 0, z: 20 })
    )
    expect(brepVolume(mid)).toBeCloseTo(8000, 9)
    expect(brepArea(mid)).toBeCloseTo(2409.3663252354218, 8)
    expect([mid.vertices.length, mid.edges.length]).toEqual([8, 12])
    expect(mid.faces.filter((f) => f.surface.kind === "plane")).toHaveLength(4)
    // Four sides of 404.676409251, each a side carried along the arc.
    expect(brepArea(s)).toBeCloseTo(2418.705637003509, 8)
  })

  it("takes sections set off each other where the guide meets them (l122)", () => {
    const brep = made(
      [circle({ x: 0, y: 0, z: 0 }, 10), circle({ x: 6, y: 0, z: 20 }, 10)],
      arc({ x: 10, y: 0, z: 0 }, { x: 14, y: 0, z: 8 }, { x: 16, y: 0, z: 20 })
    )
    expect(brepVolume(brep)).toBeCloseTo(2000 * Math.PI, 9)
    expect(brepArea(brep)).toBeCloseTo(1922.9736864647161, 8)
  })

  it("runs along an elliptical arc by its own angle (l123)", () => {
    const t0 = Math.acos(10 / 12)
    const x = 10 - 3.6 * Math.sin(t0)
    const guide: LoftPath = {
      rail: {
        kind: "ellipse",
        center: { x: 10, y: 0, z: 10 },
        majorAxis: { x: 0, y: 0, z: 12 },
        minorAxis: { x: -3.6, y: 0, z: 0 },
      },
      range: [t0, Math.PI - t0],
    }
    const brep = made(
      [
        circle({ x: x - 10, y: 0, z: 0 }, 10),
        circle({ x: x - 10, y: 0, z: 20 }, 10),
      ],
      guide
    )
    expect(brepVolume(brep)).toBeCloseTo(2000 * Math.PI, 9)
    expect(brepArea(brep)).toBeCloseTo(1897.143891750729, 8)
  })

  it("passes through a section between, where the guide meets it (l121)", () => {
    const guide = BULGE
    const at = (z: number) => {
      // The arc's point at height z, on the bulging side.
      const rail = guide.rail as Extract<LoftPath["rail"], { kind: "ellipse" }>
      const r = length3(rail.majorAxis)
      const dz = z - rail.center.z
      return { x: rail.center.x + Math.sqrt(r * r - dz * dz), y: 0, z }
    }
    const brep = made(
      [0, 7, 20].map((z) => {
        const p = at(z)
        return circle({ x: p.x - 10, y: 0, z }, 10)
      }),
      guide
    )
    expect(brepVolume(brep)).toBeCloseTo(2000 * Math.PI, 9)
    expect(brepArea(brep)).toBeCloseTo(1913.680537605896, 8)
  })

  it("unites, moves and mirrors as a swept solid", () => {
    const brep = made(
      [circle({ x: 0, y: 0, z: 0 }, 10), circle({ x: 0, y: 0, z: 20 }, 10)],
      BULGE
    )
    const flip = (p: Vec3) => ({ x: -p.x, y: p.y, z: p.z })
    const mirrored = brepMapped(brep, flip, flip, true)
    expect(brepIsClosed(mirrored)).toBe(true)
    expect(brepVolume(mirrored)).toBeCloseTo(2000 * Math.PI, 8)
    const cut = brepBoolean(
      "subtract",
      brep,
      boxBrep(
        { x: -20, y: -20, z: 15 },
        { x: 40, y: 0, z: 0 },
        { x: 0, y: 40, z: 0 },
        { x: 0, y: 0, z: 15 }
      )
    )
    expect(cut).not.toBeNull()
    expect(brepVolume(cut!)).toBeCloseTo(1500 * Math.PI, 6)
  })

  it("refuses what it cannot make, saying why", () => {
    const c = (z: number, r = 10) => circle({ x: 0, y: 0, z }, r)
    const of = (parts: ReturnType<typeof c>[], guide: LoftPath) =>
      loftAlongGuideBrep(
        parts[0].profile,
        parts.map((p) => p.section),
        guide
      ).refusal
    // Short of the top (114036, l131).
    expect(
      of(
        [c(0), c(20)],
        arc(
          { x: 10, y: 0, z: 0 },
          { x: 11, y: 0, z: 5 },
          { x: 10, y: 0, z: 15 }
        )
      )
    ).toBe("misses")
    // Sections of two sizes: a surface not pinned (l137).
    expect(
      of(
        [c(0), c(20, 5)],
        arc(
          { x: 10, y: 0, z: 0 },
          { x: 10.5, y: 0, z: 10 },
          { x: 5, y: 0, z: 20 }
        )
      )
    ).toBe("unable")
    // Meeting them at points that do not correspond (l134, which AutoCAD lofts).
    expect(
      of([c(0), c(20)], {
        rail: {
          kind: "line",
          start: { x: 10, y: 0, z: 0 },
          end: { x: 0, y: 10, z: 20 },
        },
        range: [0, 1],
      })
    ).toBe("unable")
    // The same corners joined in another order: another shape.
    const pentagon = (order: number[], z: number) => {
      const corners = [
        { x: 0, y: 0 },
        { x: 5, y: 3 },
        { x: 10, y: 0 },
        { x: 10, y: 10 },
        { x: 0, y: 10 },
      ]
      const at = order.map((i) => corners[i])
      return {
        section: {
          kind: "polygon" as const,
          corners: at.map((p) => ({ ...p, z })),
        },
        profile: {
          axes: LEVEL,
          elevation: z,
          faces: [
            {
              loops: [
                at.map((p, i) => ({
                  kind: "line" as const,
                  start: p,
                  end: at[(i + 1) % 5],
                })),
              ],
            },
          ],
        },
      }
    }
    const up: LoftPath = {
      rail: {
        kind: "line",
        start: { x: 0, y: 10, z: 0 },
        end: { x: 0, y: 10, z: 20 },
      },
      range: [0, 1],
    }
    const parts = [pentagon([0, 1, 2, 3, 4], 0), pentagon([0, 2, 1, 3, 4], 20)]
    expect(
      loftAlongGuideBrep(
        parts[0].profile,
        parts.map((p) => p.section),
        up
      ).refusal
    ).toBe("unable")
    // Run the other way round and from another corner, the same shape.
    const same = [pentagon([0, 1, 2, 3, 4], 0), pentagon([3, 2, 1, 0, 4], 20)]
    expect(
      brepVolume(
        loftAlongGuideBrep(
          same[0].profile,
          same.map((p) => p.section),
          up
        ).brep!
      )
    ).toBeCloseTo(1700, 9)
    // Leaving the sections along their planes (114011, l136).
    expect(
      of([c(0), c(20)], {
        rail: {
          kind: "ellipse",
          center: { x: 10, y: 0, z: 10 },
          majorAxis: { x: 0, y: 0, z: 10 },
          minorAxis: { x: -3, y: 0, z: 0 },
        },
        range: [0, Math.PI],
      })
    ).toBe("flat")
  })
})
