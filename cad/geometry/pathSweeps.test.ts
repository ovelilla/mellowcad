import { describe, expect, it } from "vitest"
import { Vec3 } from "./Vec3"
import { arbitraryAxis } from "./ocs"
import { PlanarCurve } from "./planarCurves"
import { PlanarProfile } from "./sweeps"
import { brepIsClosed, brepVolume } from "./solids"
import {
  PathPiece,
  SweepPath,
  alignedAxes,
  pathSweepBrep,
  profileMoved,
  sweepPlacement,
} from "./pathSweeps"

const Z: Vec3 = { x: 0, y: 0, z: 1 }
const level = arbitraryAxis(Z)!

function circle(r: number): PlanarProfile {
  return {
    axes: level,
    elevation: 0,
    faces: [
      {
        loops: [
          [
            {
              kind: "arc",
              center: { x: 0, y: 0 },
              radius: r,
              startAngle: 0,
              sweep: 2 * Math.PI,
            },
          ],
        ],
      },
    ],
  }
}

/** RECTANG 0,0 4,2: its base the mean of 20 points along it (sweeps/p101). */
const RECT_BASE: Vec3 = { x: 36 / 19, y: 18 / 19, z: 0 }

function rectangle(): PlanarProfile {
  const p = [
    { x: 0, y: 0 },
    { x: 4, y: 0 },
    { x: 4, y: 2 },
    { x: 0, y: 2 },
  ]
  const loop: PlanarCurve[] = p.map((start, i) => ({
    kind: "line",
    start,
    end: p[(i + 1) % 4],
  }))
  return { axes: level, elevation: 0, faces: [{ loops: [loop] }] }
}

const line = (a: Vec3, b: Vec3): PathPiece => ({
  kind: "line",
  start: a,
  end: b,
})

function polyline(points: Vec3[], closed = false): SweepPath {
  const ring = closed ? [...points, points[0]] : points
  return {
    pieces: ring.slice(1).map((b, i) => line(ring[i], b)),
    closed,
  }
}

const p = (x: number, y: number, z = 0): Vec3 => ({ x, y, z })

function swept(
  profile: PlanarProfile,
  base: Vec3,
  path: SweepPath,
  align = true
) {
  const { turn, shift } = sweepPlacement(profile.axes, base, path, align)
  return pathSweepBrep(profileMoved(profile, turn, shift), path)
}

describe("alignedAxes", () => {
  it("lays X to the right of the tangent, Y as T × X (s13, s23, s39, s59)", () => {
    expect(alignedAxes(p(0, 1, 0)).x).toEqual(p(1, 0, 0))
    expect(alignedAxes(p(0, 1, 0)).y.z).toBeCloseTo(-1, 12)
    expect(alignedAxes(p(1, 0, 0)).x.y).toBeCloseTo(1, 12)
    expect(alignedAxes(p(-1, 0, 0)).x.y).toBeCloseTo(-1, 12)
    const slant = alignedAxes(p(0, 1, 1))
    expect(slant.x).toEqual(p(1, 0, 0))
    expect(slant.y.y).toBeCloseTo(Math.SQRT1_2, 12)
    expect(slant.y.z).toBeCloseTo(-Math.SQRT1_2, 12)
  })
})

describe("pathSweepBrep, against MASSPROP's volumes", () => {
  it("makes a cylinder along a line (s01)", () => {
    const brep = swept(circle(5), p(0, 0), polyline([p(20, -30), p(20, 30)]))
    expect(brepVolume(brep!)).toBeCloseTo(4712.389, 3)
  })

  it("makes a torus along an arc (s03)", () => {
    const arc: PathPiece = {
      kind: "arc",
      center: p(40, 0),
      axis: Z,
      start: p(60, 0),
      angle: Math.PI,
    }
    const brep = swept(circle(2), p(0, 0), { pieces: [arc], closed: false })
    expect(brepVolume(brep!)).toBeCloseTo(789.5684, 3)
  })

  it("mitres a circle round a polyline's corner (s04)", () => {
    const brep = swept(
      circle(3),
      p(0, 0),
      polyline([p(20, 0), p(60, 0), p(60, 40)])
    )
    expect(brepVolume(brep!)).toBeCloseTo(2261.9467, 3)
    expect(brep!.faces).toHaveLength(4)
  })

  it("mitres a rectangle, its coplanar faces merged (s55)", () => {
    const brep = swept(
      rectangle(),
      RECT_BASE,
      polyline([p(20, 0), p(60, 0), p(60, 40)])
    )
    expect(brepVolume(brep!)).toBeCloseTo(638.3158, 3)
    expect(brep!.faces).toHaveLength(8)
  })

  it("runs on past a tangent arc (s14)", () => {
    const path: SweepPath = {
      pieces: [
        line(p(20, 0), p(40, 0)),
        {
          kind: "arc",
          center: p(40, 20),
          axis: Z,
          start: p(40, 0),
          angle: Math.PI / 2,
        },
        line(p(60, 20), p(60, 40)),
      ],
      closed: false,
    }
    const brep = swept(rectangle(), RECT_BASE, path)
    expect(brepVolume(brep!)).toBeCloseTo(570.0046, 3)
    expect(brep!.faces).toHaveLength(10)
  })

  it("prolongs an arc straight past a corner and mitres it (s63)", () => {
    const path: SweepPath = {
      pieces: [
        line(p(20, 0), p(40, 0)),
        {
          kind: "arc",
          center: p(60, 0),
          axis: { x: 0, y: 0, z: -1 },
          start: p(40, 0),
          angle: Math.PI / 2,
        },
        line(p(60, 20), p(60, 40)),
      ],
      closed: false,
    }
    const brep = swept(rectangle(), RECT_BASE, path)
    expect(brepVolume(brep!)).toBeCloseTo(569.5636, 3)
    expect(brep!.faces).toHaveLength(12)
  })

  it("closes round a closed polyline without caps (s57, s60)", () => {
    const ring = polyline([p(20, 0), p(60, 0), p(60, 40), p(20, 40)], true)
    const round = swept(circle(3), p(0, 0), ring)
    expect(brepVolume(round!)).toBeCloseTo(4523.8934, 3)
    expect(round!.faces).toHaveLength(4)
    const flat = swept(rectangle(), RECT_BASE, ring)
    expect(brepVolume(flat!)).toBeCloseTo(1273.2632, 3)
    expect(flat!.faces).toHaveLength(10)
    expect(brepIsClosed(flat!)).toBe(true)
  })

  it("turns a rectangle round a whole circle (s56)", () => {
    const whole: SweepPath = {
      pieces: [
        {
          kind: "arc",
          center: p(40, 0),
          axis: Z,
          start: p(60, 0),
          angle: 2 * Math.PI,
        },
      ],
      closed: true,
    }
    const brep = swept(rectangle(), RECT_BASE, whole)
    expect(brepVolume(brep!)).toBeCloseTo(1010.6008, 3)
    expect(brep!.faces).toHaveLength(4)
  })

  it("slants the profile it does not align (s58, s62) and turns the one it does (s59)", () => {
    const path = polyline([p(20, 0, 0), p(20, 30, 30)])
    expect(brepVolume(swept(circle(5), p(0, 0), path, false)!)).toBeCloseTo(
      2356.1945,
      3
    )
    expect(brepVolume(swept(rectangle(), RECT_BASE, path, false)!)).toBeCloseTo(
      240,
      6
    )
    expect(brepVolume(swept(rectangle(), RECT_BASE, path)!)).toBeCloseTo(
      339.4113,
      3
    )
  })

  it("mitres two segments on the bisector whatever the turn, the profile or its place (s75–s77)", () => {
    const at = (deg: number, from: Vec3, length: number): Vec3 => ({
      x: from.x + length * Math.cos((deg * Math.PI) / 180),
      y: from.y + length * Math.sin((deg * Math.PI) / 180),
      z: 0,
    })
    // s75: a turn of 120 degrees, the circle's volume its area times 80.
    const sharp = polyline([p(20, 0), p(60, 0), at(120, p(60, 0), 40)])
    expect(brepVolume(swept(circle(3), p(0, 0), sharp)!)).toBeCloseTo(
      2261.9467,
      3
    )
    // s76: the rectangle laid from 7,0, wholly beside the path.
    const ell = polyline([p(20, 0), p(60, 0), p(60, 40)])
    expect(brepVolume(swept(rectangle(), p(7, 0), ell)!)).toBeCloseTo(720, 6)
    // s77 and the L turned every 5 degrees: a circle's corner is a cut by a
    // plane, never two cylinders crossing.
    for (let deg = 0; deg < 90; deg += 5) {
      const a = p(20, 0)
      const b = at(deg, a, 40)
      const brep = swept(
        circle(3),
        p(0, 0),
        polyline([a, b, at(deg + 90, b, 40)])
      )
      expect(brepVolume(brep!)).toBeCloseTo(2261.9467, 3)
    }
    // A triangle off the path's middle: its area, 4.5, times 80, as the
    // bisector mitre makes it of any profile along an L.
    const triangle: PlanarProfile = {
      axes: level,
      elevation: 0,
      faces: [
        {
          loops: [
            [
              { kind: "line", start: { x: -1, y: -1 }, end: { x: 2, y: -1 } },
              { kind: "line", start: { x: 2, y: -1 }, end: { x: -1, y: 2 } },
              { kind: "line", start: { x: -1, y: 2 }, end: { x: -1, y: -1 } },
            ],
          ],
        },
      ],
    }
    expect(brepVolume(swept(triangle, p(0, 0), ell)!)).toBeCloseTo(360, 6)
  })

  it("refuses a profile off the path at a corner beside an arc, which AutoCAD sweeps to 668.4956 (s78)", () => {
    const path: SweepPath = {
      pieces: [
        line(p(20, 0), p(40, 0)),
        {
          kind: "arc",
          center: p(60, 0),
          axis: { x: 0, y: 0, z: -1 },
          start: p(40, 0),
          angle: Math.PI / 2,
        },
        line(p(60, 20), p(60, 40)),
      ],
      closed: false,
    }
    expect(swept(rectangle(), p(7, 0), path)).toBeNull()
    // The same corner with the profile across the path (s63) is made.
    expect(swept(rectangle(), RECT_BASE, path)).not.toBeNull()
  })
})
