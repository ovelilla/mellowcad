import fc from "fast-check"
import { describe, expect, it, vi } from "vitest"

import { eulerHolds } from "../../test/breps"
import { SOLIDS_TIME_LIMIT, withTimeLimit } from "../../test/timeLimit"

import { Vec3 } from "./Vec3"
import { arbitraryAxis } from "./ocs"
import { PlanarCurve } from "./planarCurves"
import { PlanarProfile } from "./sweeps"
import { boxBrep, brepIsClosed, brepVolume } from "./solids"
import { SolidBooleanError, brepBoolean } from "./solidBooleans"
import {
  PathPiece,
  SweepPath,
  alignedAxes,
  pathSweepBrep,
  profileMoved,
  sweepPlacement,
} from "./pathSweeps"

// WHY: its properties sweep and unite solids in every run, under the limit
// of their own (SOLIDS_TIME_LIMIT); under the gate's coverage one took past
// the default 30 s, which cut it before that limit could report its seed.
vi.setConfig({ testTimeout: 90_000 })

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

/** s64's path, and s78's: two legs of 20 either side of a quarter of radius 20, turning left, right and left. */
const ELL: SweepPath = {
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

/**
 * A number spread evenly over `[min, max]`. WHY not `fc.double`: it draws
 * values by their bits, near 0 in most runs (a box with faces in the planes
 * the corner's tangency and the path lie in, nearly every time: a second
 * reading's finding).
 */
const within = (min: number, max: number) =>
  fc
    .integer({ min: 0, max: 1 << 20 })
    .map((i) => min + ((max - min) * i) / (1 << 20))

/** ∫ f over [a, b] by Gauss–Legendre of 8 points on each of `n` pieces. */
function integral(f: (x: number) => number, a: number, b: number, n = 400) {
  const x = [
    0.1834346424956498, 0.525532409916329, 0.7966664774136267,
    0.9602898564975363,
  ]
  const w = [
    0.362683783378362, 0.3137066458778873, 0.2223810344533745,
    0.1012285362903763,
  ]
  let sum = 0
  const h = (b - a) / n
  for (let i = 0; i < n; i++) {
    const m = a + (i + 0.5) * h
    for (let k = 0; k < 4; k++) {
      sum += (w[k] * (f(m - (x[k] * h) / 2) + f(m + (x[k] * h) / 2)) * h) / 2
    }
  }
  return sum
}

/**
 * The volume of a circle of radius `r` swept along {@link ELL} through its
 * centre, by slices across Z, each the union of its pieces' sections in
 * closed form: the legs' strips, 2w by 20 each, the quarter ring, 20πw, the
 * corners' squares, w² each, less where a leg's end runs into the ring,
 * ∫₀ʷ √((20 + w)² − y²) − 20 dy each.
 */
function onPath(r: number): number {
  return integral(
    (phi) => {
      const w = r * Math.cos(phi)
      const R = 20 + w
      const into =
        (w * Math.sqrt(R * R - w * w) + R * R * Math.asin(w / R)) / 2 - 20 * w
      return (80 * w + 20 * Math.PI * w + 2 * w * w - 2 * into) * w
    },
    -Math.PI / 2,
    Math.PI / 2
  )
}

/** The same with the circle laid `d` off the path on the corners' outside: the ring at radius 20 − d, each corner's L, (d + w)² − (d − w)². */
function offPath(r: number, d: number): number {
  return ((80 + Math.PI * (20 - d) + 8 * d) * Math.PI * r * r) / 2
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

  it("sweeps a profile off the path on a corner's outside beside an arc as ACIS does (s78, s121, s123, s124)", () => {
    // s78: the rectangle's area, 8, along each leg, round the arc at its
    // centroid's radius, 15, and the two runs' L at each corner, 2 × 40.
    const flat = swept(rectangle(), p(7, 0), ELL)!
    expect(brepIsClosed(flat)).toBe(true)
    expect(eulerHolds(flat)).toBe(true)
    expect(brepVolume(flat)).toBeCloseTo(480 + 60 * Math.PI, 7)
    // s121: a circle of 2 laid 3 off the path, 989.0178.
    const round = swept(circle(2), p(3, 0), ELL)!
    expect(eulerHolds(round)).toBe(true)
    expect(brepVolume(round)).toBeCloseTo(offPath(2, 3), 6)
    expect(offPath(2, 3)).toBeCloseTo(208 * Math.PI + 34 * Math.PI ** 2, 9)
    // The same corner with the profile across the path (s63) is made too.
    expect(swept(rectangle(), RECT_BASE, ELL)).not.toBeNull()
    // s123, s124: the arc turning the corner's way, its centre on the
    // corner's inside: 400 + 100π and 184π + 46π².
    const left: SweepPath = {
      pieces: [
        line(p(20, 0), p(40, 0)),
        {
          kind: "arc",
          center: p(20, 0),
          axis: Z,
          start: p(40, 0),
          angle: Math.PI / 2,
        },
        line(p(20, 20), p(0, 20)),
      ],
      closed: false,
    }
    expect(brepVolume(swept(rectangle(), p(7, 0), left)!)).toBeCloseTo(
      400 + 100 * Math.PI,
      7
    )
    expect(brepVolume(swept(circle(2), p(3, 0), left)!)).toBeCloseTo(
      184 * Math.PI + 46 * Math.PI ** 2,
      6
    )
  })

  it("refuses a profile on a turn's inside beside an arc, which AutoCAD sweeps to 481.9313 and 810.9587 (s120, s122)", () => {
    expect(swept(rectangle(), p(-3, 0), ELL)).toBeNull()
    expect(swept(circle(2), p(-3, 0), ELL)).toBeNull()
  })

  it("sweeps a circle by an arc with corners, the arc's torus tangent to the corner's cylinder along the circle (s64)", () => {
    const brep = swept(circle(2), p(0, 0), ELL)!
    expect(brepIsClosed(brep)).toBe(true)
    expect(eulerHolds(brep)).toBe(true)
    // MASSPROP's 897.7274, by an integral of its own.
    expect(onPath(2)).toBeCloseTo(897.7274121, 7)
    expect(brepVolume(brep)).toBeCloseTo(onPath(2), 6)
  })

  it("holds a curved profile's corners beside an arc, on the path or off it, closed, Euler's and exact", () => {
    withTimeLimit(SOLIDS_TIME_LIMIT, () =>
      fc.assert(
        fc.property(within(0.3, 4), within(0, 1), (r, k) => {
          // On the path, or laid off it on the corners' outside.
          const d = k < 0.4 ? 0 : r + 0.05 + 3 * k
          const brep = swept(circle(r), p(d, 0), ELL)!
          expect(brepIsClosed(brep)).toBe(true)
          expect(eulerHolds(brep)).toBe(true)
          // Within a few parts in 10⁸: the corners' marched meetings, 40 off the origin.
          const exact = d === 0 ? onPath(r) : offPath(r, d)
          expect(brepVolume(brep) / exact).toBeCloseTo(1, 7)
        }),
        { numRuns: 6 }
      )
    )
  })

  it("holds vol(A ∪ B) = vol(A) + vol(B) − vol(A ∩ B) for a box anywhere at such a corner, or refuses", () => {
    const tube = swept(circle(2), p(0, 0), ELL)!
    // A refusal is allowed (a box with faces in the plane where the torus
    // and the corner's cylinder meet tangent and in the path's, its corner
    // at 39.25, 0, 0: `1 boolean operation(s) failed.`), never a wrong
    // figure; most boxes are combined.
    let made = 0
    let refused = 0
    withTimeLimit(SOLIDS_TIME_LIMIT, () =>
      fc.assert(
        fc.property(
          within(34, 46),
          within(-6, 4),
          within(-3, 1),
          within(0.5, 6),
          (x, y, z, size) => {
            const box = boxBrep(
              p(x, y, z),
              p(size, 0, 0),
              p(0, size, 0),
              p(0, 0, size)
            )
            const parts = ["union", "intersect", "subtract"] as const
            let u: number, i: number, d: number
            try {
              ;[u, i, d] = parts.map((op) => {
                const r = brepBoolean(op, tube, box)
                if (!r) return 0
                expect(brepIsClosed(r)).toBe(true)
                expect(eulerHolds(r)).toBe(true)
                return brepVolume(r)
              })
            } catch (e) {
              if (!(e instanceof SolidBooleanError)) throw e
              refused++
              return
            }
            made++
            const vt = brepVolume(tube)
            expect(u).toBeCloseTo(vt + size ** 3 - i, 6)
            expect(d).toBeCloseTo(vt - i, 6)
          }
        ),
        { numRuns: 4 }
      )
    )
    expect(made).toBeGreaterThan(refused)
  })
})
