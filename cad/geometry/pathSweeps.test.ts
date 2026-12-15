import fc from "fast-check"
import { describe, expect, it, vi } from "vitest"

import { eulerHolds } from "../../test/breps"
import { withTimeLimit } from "../../test/timeLimit"

import { Vec3 } from "./Vec3"
import { Axes3, arbitraryAxis } from "./ocs"
import { PlanarCurve } from "./planarCurves"
import { PlanarProfile } from "./sweeps"
import {
  boxBrep,
  brepIsClosed,
  brepMapped,
  brepOpening,
  brepVolume,
} from "./solids"
import { SolidBooleanError, brepBoolean } from "./solidBooleans"
import {
  PathPiece,
  SweepPath,
  alignedAxes,
  pathReversed,
  pathSweepBrep,
  profileMoved,
  sweepPlacement,
} from "./pathSweeps"

// WHY: its properties sweep and unite solids in every run, under the limit
// of their own; under the gate's coverage one took past the default 30 s,
// which cut it before that limit could report its seed.
vi.setConfig({ testTimeout: 90_000 })

// WHY past SOLIDS_TIME_LIMIT, still under the 90 s above so the seed is
// reported: these properties' runs cost what their seeds draw, several times
// over under the gate's coverage with the whole suite at once. Two of them,
// 21 s and 3 s alone, were cut at 45 s by the gate of 2026-12-04 and CI's.
const SWEEPS_TIME_LIMIT = 80_000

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

/** `v` through the rotation whose rows are `m`. */
function turned(m: readonly (readonly number[])[], v: Vec3): Vec3 {
  return p(
    m[0][0] * v.x + m[0][1] * v.y + m[0][2] * v.z,
    m[1][0] * v.x + m[1][1] * v.y + m[1][2] * v.z,
    m[2][0] * v.x + m[2][1] * v.y + m[2][2] * v.z
  )
}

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

/** s123's path: a leg of 20, a quarter of radius 20 turning left, the corner's way, and a leg on. */
const LEFT: SweepPath = {
  pieces: [
    line(p(20, 0), p(40, 0)),
    {
      kind: "arc",
      center: p(20, 0),
      axis: { x: 0, y: 0, z: 1 },
      start: p(40, 0),
      angle: Math.PI / 2,
    },
    line(p(20, 20), p(0, 20)),
  ],
  closed: false,
}

/**
 * The length of {@link ELL}'s offset by `d` to its corners' inside, its
 * pieces trimmed where they cross: the leg to where the offset arc of
 * radius 20 + d meets it, the arc between, the second leg from there.
 */
function trimmedAway(d: number): number {
  const r = 20 + d
  const s = Math.sqrt(r * r - d * d)
  return 40 - s + r * (Math.PI / 2 - 2 * Math.asin(d / r)) + (40 - s)
}

/** {@link LEFT}'s, its arc's offset of radius 20 − d running on tangent into the second leg. */
function trimmedAlong(d: number): number {
  const r = 20 - d
  const s = Math.sqrt(r * r - d * d)
  return s + r * (Math.PI / 2 - Math.asin(d / r)) + 20
}

/** s131's path, and s135's: a quarter of 20 turning left into a corner, a quarter of 20 turning right out of it. */
const HILL: SweepPath = {
  pieces: [
    {
      kind: "arc",
      center: p(40, 20),
      axis: Z,
      start: p(20, 20),
      angle: Math.PI / 2,
    },
    {
      kind: "arc",
      center: p(60, 0),
      axis: { x: 0, y: 0, z: -1 },
      start: p(40, 0),
      angle: Math.PI / 2,
    },
  ],
  closed: false,
}

/** s132's path, and s136's: both quarters turning right, the corner turning left between them. */
const VALLEY: SweepPath = {
  pieces: [
    {
      kind: "arc",
      center: p(40, -20),
      axis: { x: 0, y: 0, z: -1 },
      start: p(20, -20),
      angle: Math.PI / 2,
    },
    {
      kind: "arc",
      center: p(60, 0),
      axis: { x: 0, y: 0, z: -1 },
      start: p(40, 0),
      angle: Math.PI / 2,
    },
  ],
  closed: false,
}

/** An arc of a path as the offsets read it: its centre, radius, how its offset to the corner's inside grows (±1), and the angle at its far end. */
interface OffsetArc {
  readonly c: Vec3
  readonly r: number
  readonly grows: number
  readonly far: number
}

/**
 * The length of a path of two arcs meeting at `corner` offset by `d` to the
 * corner's inside: each arc's offset, radius r ± d round its centre, from
 * its far end to where the two cross on the corner's side of the centres'
 * line.
 */
function trimmedArcs(a: OffsetArc, b: OffsetArc, corner: Vec3) {
  return (d: number): number => {
    const ra = a.r + a.grows * d
    const rb = b.r + b.grows * d
    const bx = b.c.x - a.c.x
    const by = b.c.y - a.c.y
    const D = Math.hypot(bx, by)
    const ux = bx / D
    const uy = by / D
    const k = (D * D + ra * ra - rb * rb) / (2 * D)
    const h = Math.sqrt(ra * ra - k * k)
    const side = Math.sign(ux * (corner.y - a.c.y) - uy * (corner.x - a.c.x))
    const x = a.c.x + k * ux - side * h * uy
    const y = a.c.y + k * uy + side * h * ux
    const turn = (t: number) => Math.abs(Math.atan2(Math.sin(t), Math.cos(t)))
    return (
      ra * turn(Math.atan2(y - a.c.y, x - a.c.x) - a.far) +
      rb * turn(Math.atan2(y - b.c.y, x - b.c.x) - b.far)
    )
  }
}
const SECOND: OffsetArc = { c: p(60, 0), r: 20, grows: 1, far: Math.PI / 2 }
const hillOffset = trimmedArcs(
  { c: p(40, 20), r: 20, grows: -1, far: Math.PI },
  SECOND,
  p(40, 0)
)
const valleyOffset = trimmedArcs(
  { c: p(40, -20), r: 20, grows: 1, far: Math.PI },
  SECOND,
  p(40, 0)
)

/**
 * A number spread evenly over `[min, max]`. WHY not `fc.double`: it draws
 * values by their bits, near 0 in most runs (a box with faces in the planes
 * the corner's tangency and the path lie in, nearly every time: a second
 * reading's finding); `noBias`, as `fc.integer` draws one in seven within a
 * thousandth of its ends.
 */
const within = (min: number, max: number) =>
  fc
    .noBias(fc.integer({ min: 0, max: 1 << 20 }))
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
    // An arc's along −X lays X along +Y, as along +X (s138, s167).
    expect(alignedAxes(p(-1, 0, 0), true).x.y).toBeCloseTo(1, 12)
    expect(alignedAxes(p(1, 0, 0), true).x.y).toBeCloseTo(1, 12)
    expect(alignedAxes(p(-1, 1e-3, 0), true).x.y).toBeCloseTo(1, 5)
    expect(alignedAxes(p(-1, -1e-3, 0), true).x.y).toBeCloseTo(-1, 5)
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

  it("sweeps a rectangle on a turn's inside beside an arc, each point along its offset trimmed where it crosses (s120, s125)", () => {
    // s120: MASSPROP 481.9313, the rectangle 4 across and 2 high laid 3 to 7
    // in; s127 and s128, 1 and 4 high, its half and its double.
    const brep = swept(rectangle(), p(-3, 0), ELL)!
    expect(brepIsClosed(brep)).toBe(true)
    expect(eulerHolds(brep)).toBe(true)
    const exact = 2 * integral(trimmedAway, 3, 7)
    expect(brepVolume(brep)).toBeCloseTo(exact, 7)
    expect(exact).toBeCloseTo(481.9313, 4)
    // s125: the arc turning the corner's way, MASSPROP 419.8038.
    const along = swept(rectangle(), p(-3, 0), LEFT)!
    expect(eulerHolds(along)).toBe(true)
    expect(brepVolume(along)).toBeCloseTo(2 * integral(trimmedAlong, 3, 7), 7)
    expect(2 * integral(trimmedAlong, 3, 7)).toBeCloseTo(419.8038, 4)
  })

  it("keeps a long arc whole past where its offsets come back to the segment's side", () => {
    // WHY: the arc was parted halfway between its trims, past where its
    // offset meets the segment's line again, and the tool cut it there too:
    // 3432.07 for 3498.13 (a second reading's finding).
    const long: SweepPath = {
      pieces: [
        line(p(20, 0), p(40, 0)),
        {
          kind: "arc",
          center: p(20, 0),
          axis: { x: 0, y: 0, z: 1 },
          start: p(40, 0),
          angle: (5 * Math.PI) / 3,
        },
      ],
      closed: false,
    }
    // 3 to 7 in, 10 high.
    const corners = [
      { x: 3, y: 0 },
      { x: 7, y: 0 },
      { x: 7, y: 10 },
      { x: 3, y: 10 },
    ]
    const tall: PlanarProfile = {
      axes: level,
      elevation: 0,
      faces: [
        {
          loops: [
            corners.map((start, i) => ({
              kind: "line" as const,
              start,
              end: corners[(i + 1) % 4],
            })),
          ],
        },
      ],
    }
    const brep = swept(tall, p(0, 0), long)!
    expect(eulerHolds(brep)).toBe(true)
    // The segment to where the offset arc of radius 20 − d meets it, then
    // the arc on to 300°.
    const L = (d: number) => {
      const r = 20 - d
      return (
        Math.sqrt(r * r - d * d) + r * ((5 * Math.PI) / 3 - Math.asin(d / r))
      )
    }
    expect(brepVolume(brep)).toBeCloseTo(10 * integral(L, 3, 7), 6)
  })

  /** A circle of radius `rho` whose centre lies `c` in, each point along its offset: ∫ L(d) × its chord at d, by d = c + rho sin θ. */
  const roundIn = (L: (d: number) => number, c: number, rho: number) =>
    integral(
      (th) => L(c + rho * Math.sin(th)) * 2 * rho * rho * Math.cos(th) ** 2,
      -Math.PI / 2,
      Math.PI / 2
    )

  // WHY one test per case: the two ran in one, past half their 90 s under
  // CI's coverage on 2026-12-04 (58 s).
  it.each([
    [ELL, trimmedAway, 810.9587],
    [LEFT, trimmedAlong, 758.6315],
  ] as const)(
    "sweeps a circle on a turn's inside beside an arc, each point along its offset trimmed where it crosses (s122, s126: case %#)",
    (path, L, acis) => {
      // MASSPROP 810.9587 and 758.6315, 5e-3 and 2e-3 off the rule's integral:
      // ACIS's fitted surface there. WHY: refused before, the two trimmed
      // pieces lying on each other on the parabola's cylinder along a loop
      // each marched apart, a vertex of its own on each (`brepBoolean`'s
      // pieces of one curve, `traceMeetings` round a closed one).
      const brep = swept(circle(2), p(-3, 0), path)!
      expect(brepIsClosed(brep)).toBe(true)
      expect(eulerHolds(brep)).toBe(true)
      const exact = roundIn(L, 3, 2)
      expect(Math.abs(brepVolume(brep) / exact - 1)).toBeLessThan(1e-8)
      expect(Math.abs(exact - acis)).toBeLessThan(5e-3)
    }
  )

  // WHY one test per case: the two ran in one, past half their 90 s under
  // CI's coverage on 2026-12-04 (79 s).
  it.each([
    [1, 3, 202.6674],
    [2, 2.5, 824.8959],
  ] as const)(
    "sweeps a thinner circle, and one nearer the path, on a turn's inside beside an arc (s129, s130: case %#)",
    (rho, c, acis) => {
      // MASSPROP 202.6674 and 824.8959.
      const brep = swept(circle(rho), p(-c, 0), ELL)!
      expect(brepIsClosed(brep)).toBe(true)
      expect(eulerHolds(brep)).toBe(true)
      const exact = roundIn(trimmedAway, c, rho)
      expect(Math.abs(brepVolume(brep) / exact - 1)).toBeLessThan(1e-8)
      expect(Math.abs(exact - acis)).toBeLessThan(5e-3)
    }
  )

  // WHY one test per case: the four ran in one, 25 s alone and past its 90 s
  // under the gate's coverage (105 s on 2026-12-04, 137 s in CI).
  it.each([
    [true, 1.5000996589660645, 0.15001225486703335, 1.2582435607910156],
    [false, 4.6993937492370605, 2.6999908447265626, -1.4931564331054688],
    [true, 2.6374549865722656, 0.2637575719680172, -1.3433246612548828],
    [true, 1.500047206878662, 1.3500344750744262, 0.03439521789550781],
  ] as const)(
    "sweeps the circles a sweep of them refused, their trimmed pieces sorted and united (a sweep's finds: away %s, c %s)",
    (away, c, rho, h) => {
      // WHY, each refused: `traceMeetings` cut a piece of one loop 0.012 long
      // four times along the other, each step either way past its ends (the
      // first two); a torus and the cut through their common loop, whose
      // boxes overlap only round it, were taken to lie on each other
      // (`facesCoincide` counted the loop's points as inside), and a strip of
      // the torus 2e-4 wide beside the loop's extreme was counted inside the
      // face at every height (`regionContains`' cut, past its loops' chords).
      const ring: PlanarProfile = {
        axes: level,
        elevation: 0,
        faces: [
          {
            loops: [
              [
                {
                  kind: "arc",
                  center: { x: c, y: h },
                  radius: rho,
                  startAngle: 0,
                  sweep: 2 * Math.PI,
                },
              ],
            ],
          },
        ],
      }
      const brep = swept(ring, p(0, 0), away ? ELL : LEFT)!
      expect(brepIsClosed(brep)).toBe(true)
      expect(eulerHolds(brep)).toBe(true)
      const exact = roundIn(away ? trimmedAway : trimmedAlong, c, rho)
      expect(Math.abs(brepVolume(brep) / exact - 1)).toBeLessThan(1e-8)
    }
  )

  it("sweeps a profile on the inside of a corner between two arcs, each point along its offsets trimmed where they cross (s131, s132, s135, s136)", () => {
    // MASSPROP 421.5763 and 554.8044, the rectangles' area between their
    // sides' trimmed offsets times their height, to its last digit; the
    // circles' 713.7749 and 837.0690, 1e-4 and 1.5e-3 off the rule's
    // integral, ACIS's fitted surface there. The trimming cylinder: an
    // ellipse's (s131, s135), the perpendicular bisector's (s132, s136).
    // Run as SWEEP runs them, picked nearer their end: from (60, 20), the
    // tangent along −X, the profile's X along +Y (s167, s169).
    for (const [path, L, rect, ring] of [
      [pathReversed(HILL), hillOffset, 421.5763, 713.7749],
      [pathReversed(VALLEY), valleyOffset, 554.8044, 837.069],
    ] as const) {
      const box = swept(rectangle(), p(-3, 0), path)!
      expect(brepIsClosed(box)).toBe(true)
      expect(eulerHolds(box)).toBe(true)
      const flat = 2 * integral(L, 3, 7, 100)
      expect(flat).toBeCloseTo(rect, 4)
      expect(brepVolume(box) / flat).toBeCloseTo(1, 9)
      const tube = swept(circle(2), p(-3, 0), path)!
      expect(brepIsClosed(tube)).toBe(true)
      expect(eulerHolds(tube)).toBe(true)
      const round = roundIn(L, 3, 2)
      expect(Math.abs(round - ring)).toBeLessThan(2e-3)
      expect(Math.abs(brepVolume(tube) / round - 1)).toBeLessThan(1e-8)
    }
    // Run from HILL's start the first offset shrinks into the corner, where
    // AutoCAD keeps the first piece less the second's hole (s178 322.2290,
    // MPDUMP 322.2257117, ACIS's fitted surfaces; s179 169.3996): by an
    // integral of that region across Z, ray by ray from either arc's centre,
    // 322.2257386 and 169.3995704; the circle's tori meet here 5e-7 (1.6e-9)
    // from it, along their marched meetings.
    for (const [profile, exact, digits] of [
      [circle(2), 322.2257386, 5],
      [rectangle(), 169.3995704, 6],
    ] as const) {
      const cut = swept(profile, p(-3, 0), HILL)!
      expect(brepIsClosed(cut)).toBe(true)
      expect(eulerHolds(cut)).toBe(true)
      expect(brepVolume(cut)).toBeCloseTo(exact, digits)
    }
  })

  it("reads the profile of a corner AutoCAD cuts short exactly, refusing what no hole's radius fits (the 7d-9's second reading)", () => {
    // In the plane y = 20 where HILL starts, x = 20 + its first coordinate.
    // WHY: read at 63 heights across it, a dent thinner than their spacing
    // went unread, 1.5e-5 off; a triangle's apex between them, 1e-8.
    // Exact by the second reading's integral, rays from either centre.
    const xz: Axes3 = {
      x: { x: 1, y: 0, z: 0 },
      y: { x: 0, y: 0, z: 1 },
      z: { x: 0, y: -1, z: 0 },
    }
    const polygon = (points: readonly (readonly [number, number])[]) =>
      ({
        axes: xz,
        elevation: -20,
        faces: [
          {
            loops: [
              points.map(([x, y], k) => {
                const [u, v] = points[(k + 1) % points.length]
                return {
                  kind: "line" as const,
                  start: { x, y },
                  end: { x: u, y: v },
                }
              }),
            ],
          },
        ],
      }) as PlanarProfile
    for (const [points, exact] of [
      [
        [
          [23, 0],
          [25, 0],
          [25, 3],
        ],
        64.16578512056684,
      ],
      [
        [
          [23, 0],
          [25, 0],
          [24.94, 3],
        ],
        64.3077626273087,
      ],
    ] as const) {
      const cut = pathSweepBrep(polygon(points), HILL)!
      expect(brepIsClosed(cut)).toBe(true)
      expect(eulerHolds(cut)).toBe(true)
      expect(brepVolume(cut)).toBeCloseTo(exact, 9)
    }
    // A dent on either side, and a lean no radius fits: refused.
    for (const points of [
      [
        [23, 0],
        [25, 0],
        [25, 2.02],
        [23.4, 2.04],
        [25, 2.06],
        [25, 4],
        [23, 4],
      ],
      [
        [23, 0],
        [25, 0],
        [25, 4],
        [23, 4],
        [23, 2.06],
        [24.6, 2.04],
        [23, 2.02],
      ],
      [
        [23, 0],
        [25, 0],
        [27.06, 3],
        [25.06, 3],
      ],
    ] as const) {
      expect(pathSweepBrep(polygon(points), HILL)).toBeNull()
    }
  })

  it("sweeps a triangle, its sides slanted across the path's plane, on a turn's inside beside an arc", () => {
    // Its height at d, 2 − |d − 5| from 3 to 7 (no probe: the rule of the
    // rectangles and the circles, each point along its offset).
    const triangle: PlanarProfile = {
      axes: level,
      elevation: 0,
      faces: [
        {
          loops: [
            [
              { kind: "line", start: { x: 3, y: 0 }, end: { x: 7, y: 0 } },
              { kind: "line", start: { x: 7, y: 0 }, end: { x: 5, y: 2 } },
              { kind: "line", start: { x: 5, y: 2 }, end: { x: 3, y: 0 } },
            ],
          ],
        },
      ],
    }
    for (const [path, L] of [
      [ELL, trimmedAway],
      [LEFT, trimmedAlong],
    ] as const) {
      const brep = swept(triangle, p(0, 0), path)!
      expect(brepIsClosed(brep)).toBe(true)
      expect(eulerHolds(brep)).toBe(true)
      const exact =
        integral((d) => L(d) * (d - 3), 3, 5) +
        integral((d) => L(d) * (7 - d), 5, 7)
      expect(Math.abs(brepVolume(brep) / exact - 1)).toBeLessThan(1e-8)
    }
  })

  it("holds a circle on a turn's inside beside an arc closed, Euler's and exact", () => {
    withTimeLimit(SWEEPS_TIME_LIMIT, () =>
      fc.assert(
        fc.property(
          fc.boolean(),
          within(1.5, 7),
          within(0.1, 0.9),
          within(-3, 3),
          (away, c, share, h) => {
            const rho = share * Math.min(c, 3)
            const ring: PlanarProfile = {
              axes: level,
              elevation: 0,
              faces: [
                {
                  loops: [
                    [
                      {
                        kind: "arc",
                        center: { x: c, y: h },
                        radius: rho,
                        startAngle: 0,
                        sweep: 2 * Math.PI,
                      },
                    ],
                  ],
                },
              ],
            }
            const brep = swept(ring, p(0, 0), away ? ELL : LEFT)!
            expect(brepIsClosed(brep)).toBe(true)
            expect(eulerHolds(brep)).toBe(true)
            const exact = roundIn(away ? trimmedAway : trimmedAlong, c, rho)
            // The trimming cylinder's loops marched, within a quarter of the
            // tolerance: 7.7e-9 the worst of 420 swept.
            expect(Math.abs(brepVolume(brep) / exact - 1)).toBeLessThan(5e-8)
          }
        ),
        { numRuns: 3 }
      )
    )
  })

  // WHY one test per case: each sweeps and unites four pieces, 3–5 s alone.
  it.each([
    [true, 2.533447742462158, 0.6859466552734375, 2.852823257446289, 0],
    [true, 1.5094256401062012, 0.48041992187500004, -1.2480354309082031, 0],
    [false, 2.78039647906553, 0.47437042668461804, -0.9105505370534956, 0],
    [true, 5.965324878692627, 0.8153465270996094, 2.2140655517578125, 1e5],
  ] as const)(
    "sweeps a circle on a turn's inside exact where its straight tube and its torus touch along their edge (the property's finds: away %s, c %s, share %s, h %s, %s from the origin)",
    (away, c, share, h, far) => {
      // WHY: the tube and the torus, tangent where the profile is highest
      // and lowest, meet there along their edge's own run, not at its end:
      // a Gauss point beside that touch took the meeting's tangent, the
      // normals' cross product, 1e-5 off, and the union of the two pieces
      // was refused (the first, 1.2e-6 open), the torus' two halves
      // united 6e-7 off without a word (the second), the third 3.65e-8 off.
      // The fourth's touch lies inside the end span of its edge, which the
      // first version of the search missed (a second reading's finding): 1e5
      // along X, 2.2e-7 off, 1.7e-11 of its volume now (the tolerance 1e-4).
      const at = (q: Vec3): Vec3 => p(q.x + far, q.y, q.z)
      const base = away ? ELL : LEFT
      const path: SweepPath = {
        ...base,
        pieces: base.pieces.map((piece) =>
          piece.kind === "line"
            ? line(at(piece.start), at(piece.end))
            : piece.kind === "arc"
              ? { ...piece, center: at(piece.center), start: at(piece.start) }
              : piece
        ),
      }
      const rho = share * Math.min(c, 3)
      const ring: PlanarProfile = {
        axes: level,
        elevation: 0,
        faces: [
          {
            loops: [
              [
                {
                  kind: "arc",
                  center: { x: c, y: h },
                  radius: rho,
                  startAngle: 0,
                  sweep: 2 * Math.PI,
                },
              ],
            ],
          },
        ],
      }
      const brep = swept(ring, p(0, 0), path)!
      expect(brep).not.toBeNull()
      expect(brepIsClosed(brep)).toBe(true)
      expect(eulerHolds(brep)).toBe(true)
      const exact = roundIn(away ? trimmedAway : trimmedAlong, c, rho)
      expect(Math.abs(brepVolume(brep) - exact)).toBeLessThan(
        far ? 1e-10 * exact : 5e-10
      )
    }
  )

  // WHY one test per case: each sweeps and unites four pieces, 3–5 s alone.
  it.each([
    [2.1627, 0.794, 1.2664],
    [4.5019, 0.4949, -2.6911],
    [3.9837, 0.822, 1.5239],
  ] as const)(
    "sweeps a circle on a turn's inside beside an arc exact and closed, its meetings' seams settled (the 7d-13's: c %s, share %s, h %s)",
    (c, share, h) => {
      // WHY: the trimming cylinder's loops are cut where their pieces meet
      // and so at their seams, each the march's seed, left within a
      // thousandth of the tolerance of the surfaces; the faces either side
      // ended their edges there each on its own point of the meeting: the
      // first straight tube less the parabola's tool came open, and the
      // tube 5.6e-10 to 3.1e-9 off, open by up to 3.9e-9.
      const rho = share * Math.min(c, 3)
      const ring: PlanarProfile = {
        axes: level,
        elevation: 0,
        faces: [
          {
            loops: [
              [
                {
                  kind: "arc",
                  center: { x: c, y: h },
                  radius: rho,
                  startAngle: 0,
                  sweep: 2 * Math.PI,
                },
              ],
            ],
          },
        ],
      }
      const brep = swept(ring, p(0, 0), ELL)!
      expect(brepIsClosed(brep)).toBe(true)
      const v = brepVolume(brep)
      expect(Math.abs(v - roundIn(trimmedAway, c, rho))).toBeLessThan(5e-10)
      expect(brepOpening(brep) * v).toBeLessThan(5e-10)
    }
  )

  it("sweeps a profile between two arcs reaching near a shrinking offset's centre, and refuses a corner too sharp for its tools (a second reading's findings)", () => {
    // A quarter of 20 turning left into a corner of 30° to the left, a
    // quarter of 5 turning right out of it; the rectangle 15 to 19 in, past
    // 0.9 of the first arc's radius: refused before, its offsets crossing.
    const into = Math.PI / 6
    const out = { x: Math.cos(into), y: Math.sin(into) }
    const left = { x: -out.y, y: out.x }
    const near: SweepPath = {
      pieces: [
        {
          kind: "arc",
          center: p(0, 20),
          axis: Z,
          start: p(-20, 20),
          angle: Math.PI / 2,
        },
        {
          kind: "arc",
          center: p(-5 * left.x, -5 * left.y),
          axis: { x: 0, y: 0, z: -1 },
          start: p(0, 0),
          angle: Math.PI / 2,
        },
      ],
      closed: false,
    }
    const L = trimmedArcs(
      { c: p(0, 20), r: 20, grows: -1, far: Math.PI },
      {
        c: p(-5 * left.x, -5 * left.y),
        r: 5,
        grows: 1,
        far: Math.atan2(left.y, left.x) - Math.PI / 2,
      },
      p(0, 0)
    )
    const corners = [
      { x: 15, y: 0 },
      { x: 19, y: 0 },
      { x: 19, y: 2 },
      { x: 15, y: 2 },
    ]
    const box: PlanarProfile = {
      axes: level,
      elevation: 0,
      faces: [
        {
          loops: [
            corners.map((start, i) => ({
              kind: "line" as const,
              start,
              end: corners[(i + 1) % 4],
            })),
          ],
        },
      ],
    }
    // Run back, as SWEEP runs it picked nearer that end: from its start the
    // first offset shrinks into the corner, but the first piece's end does not
    // lie in the second's hole, where s178's cut was never probed: refused.
    expect(swept(box, p(0, 0), near)).toBeNull()
    const brep = swept(box, p(0, 0), pathReversed(near))!
    expect(brepIsClosed(brep)).toBe(true)
    expect(eulerHolds(brep)).toBe(true)
    expect(brepVolume(brep) / (2 * integral(L, 15, 19, 100))).toBeCloseTo(1, 9)
    // A corner of 155°: the wedge the second arc loses ran past the tools'
    // outline, 132.364 for 125.239, closed and without a word. Refused.
    const sharp = 2.7
    const o2 = { x: Math.cos(sharp), y: Math.sin(sharp) }
    const l2 = { x: -o2.y, y: o2.x }
    const steep: SweepPath = {
      pieces: [
        {
          kind: "arc",
          center: p(0, 20),
          axis: Z,
          start: p(20 * Math.sin(-1.5), 20 - 20 * Math.cos(-1.5)),
          angle: 1.5,
        },
        {
          kind: "arc",
          center: p(-10 * l2.x, -10 * l2.y),
          axis: { x: 0, y: 0, z: -1 },
          start: p(0, 0),
          angle: 1.5,
        },
      ],
      closed: false,
    }
    // Run back, its second arc's offset growing first: the wedge it loses
    // gave 132.3635 there, refused.
    expect(swept(rectangle(), p(7, 0), pathReversed(steep))).toBeNull()
  })

  it("holds a rectangle or a circle on the inside of a corner between two arcs closed, Euler's and exact, or a circle refused", () => {
    // A circle may be refused, never a wrong figure; most are made (along
    // VALLEY 4 of 30 were refused, the union of the two trimmed pieces,
    // none of 150 since the 7d-13: `traceMeetings`). WHY 6 runs, a
    // rectangle counted made (it never is refused): over 3, a circle refused
    // and none made failed one gate in some 35 (the 7d-8's); over 6, one in
    // some 60,000.
    let made = 0
    let refused = 0
    withTimeLimit(SWEEPS_TIME_LIMIT, () =>
      fc.assert(
        fc.property(
          fc.boolean(),
          fc.boolean(),
          within(1.5, 6),
          within(0.5, 3),
          within(-3, 1),
          within(0.5, 3),
          (valley, round, d, width, z, height) => {
            // Laid from its near side `d` in, to the corner's inside: on the
            // profile's −X side along VALLEY run from its start (s182,
            // s183), on its +X side along HILL run back (s131).
            const path = valley ? VALLEY : pathReversed(HILL)
            const L = valley ? valleyOffset : hillOffset
            const side = valley ? -1 : 1
            if (round) {
              const rho = Math.min(width, height) / 2
              const c = d + rho
              const ring: PlanarProfile = {
                axes: level,
                elevation: 0,
                faces: [
                  {
                    loops: [
                      [
                        {
                          kind: "arc",
                          center: { x: side * c, y: z },
                          radius: rho,
                          startAngle: 0,
                          sweep: 2 * Math.PI,
                        },
                      ],
                    ],
                  },
                ],
              }
              const brep = swept(ring, p(0, 0), path)
              if (!brep) {
                refused++
                return
              }
              made++
              expect(brepIsClosed(brep)).toBe(true)
              expect(eulerHolds(brep)).toBe(true)
              const exact = roundIn(L, c, rho)
              expect(Math.abs(brepVolume(brep) / exact - 1)).toBeLessThan(5e-8)
              return
            }
            const x0 = side > 0 ? d : -d - width
            const corners = [
              { x: x0, y: z },
              { x: x0 + width, y: z },
              { x: x0 + width, y: z + height },
              { x: x0, y: z + height },
            ]
            const box: PlanarProfile = {
              axes: level,
              elevation: 0,
              faces: [
                {
                  loops: [
                    corners.map((start, i) => ({
                      kind: "line" as const,
                      start,
                      end: corners[(i + 1) % 4],
                    })),
                  ],
                },
              ],
            }
            const brep = swept(box, p(0, 0), path)!
            made++
            expect(brepIsClosed(brep)).toBe(true)
            expect(eulerHolds(brep)).toBe(true)
            const exact = height * integral(L, d, d + width, 100)
            expect(brepVolume(brep) / exact).toBeCloseTo(1, 9)
          }
        ),
        { numRuns: 6 }
      )
    )
    expect(made).toBeGreaterThanOrEqual(refused)
  })

  it("sweeps a circle on the inside of the corner between two arcs along VALLEY, the tori's meeting cut alike in either piece, exact (the 7d-13's)", () => {
    // WHY: the two trimmed tori meet the cut's cylinder along one loop,
    // each marched apart; they run along each other only on a stretch 0.036
    // long, where they cross at 2.6e-15. A step a hundredth of the longer
    // piece passed both its ends and cut it there; one a hundredth of the
    // shorter stayed on it and did not: the union, one torus's edge cut at
    // a vertex no other edge reached, was refused (11 % of such circles).
    const [c, rho, z] = [
      3.6747347116470337, 1.2344668954610825, 0.4852256774902344,
    ]
    const ring: PlanarProfile = {
      axes: level,
      elevation: 0,
      faces: [
        {
          loops: [
            [
              {
                kind: "arc",
                center: { x: -c, y: z },
                radius: rho,
                startAngle: 0,
                sweep: 2 * Math.PI,
              },
            ],
          ],
        },
      ],
    }
    const brep = swept(ring, p(0, 0), VALLEY)!
    expect(brepIsClosed(brep)).toBe(true)
    expect(eulerHolds(brep)).toBe(true)
    const exact = roundIn(valleyOffset, c, rho)
    expect(Math.abs(brepVolume(brep) / exact - 1)).toBeLessThan(1e-11)
  })

  it("holds a rectangle on a turn's inside beside an arc closed, Euler's and exact", () => {
    withTimeLimit(SWEEPS_TIME_LIMIT, () =>
      fc.assert(
        fc.property(
          fc.boolean(),
          within(1.5, 6),
          within(0.5, 3),
          within(-3, 1),
          within(0.5, 3),
          (away, d, width, z, height) => {
            const corners = [
              { x: d, y: z },
              { x: d + width, y: z },
              { x: d + width, y: z + height },
              { x: d, y: z + height },
            ]
            const box: PlanarProfile = {
              axes: level,
              elevation: 0,
              faces: [
                {
                  loops: [
                    corners.map((start, i) => ({
                      kind: "line" as const,
                      start,
                      end: corners[(i + 1) % 4],
                    })),
                  ],
                },
              ],
            }
            const brep = swept(box, p(0, 0), away ? ELL : LEFT)!
            expect(brepIsClosed(brep)).toBe(true)
            expect(eulerHolds(brep)).toBe(true)
            const L = away ? trimmedAway : trimmedAlong
            const exact = height * integral(L, d, d + width, 100)
            expect(brepVolume(brep) / exact).toBeCloseTo(1, 9)
          }
        ),
        { numRuns: 3 }
      )
    )
  })

  it("sweeps a circle by an arc with corners, the arc's torus tangent to the corner's cylinder along the circle (s64)", () => {
    const brep = swept(circle(2), p(0, 0), ELL)!
    expect(brepIsClosed(brep)).toBe(true)
    expect(eulerHolds(brep)).toBe(true)
    // MASSPROP's 897.7274, by an integral of its own; the torus' face, round
    // its tube both ways, cut where the marched edges' meetings cross its
    // cut (2.6e-7 off where their splines did).
    expect(onPath(2)).toBeCloseTo(897.7274121, 7)
    expect(brepVolume(brep)).toBeCloseTo(onPath(2), 8)
  })

  it("measures s64's tube turned in space as it lies (the 7d-13's)", () => {
    // WHY: by an end of the marched edge where the torus touches the leg's
    // cylinder, the meeting's point Newton found for each face was 5.6e-5
    // and 6.7e-5 off, the two faces bounding no one curve: 5.6e-4 off.
    const m = [
      [0.881314346581023, -0.46050808322353, -0.1059118869450205],
      [-0.4012657379404322, -0.6109915922336322, -0.6824038992964004],
      [0.24954123920824162, 0.6439111580844067, -0.7232617717181062],
    ]
    const turn = (v: Vec3): Vec3 => turned(m, v)
    const tube = swept(circle(2), p(0, 0), ELL)!
    const brep = brepMapped(tube, turn, turn, false)
    expect(brepIsClosed(brep)).toBe(true)
    expect(Math.abs(brepVolume(brep) / onPath(2) - 1)).toBeLessThan(1e-10)
  })

  it("sweeps s64's tube along its path turned in space, the meeting's edge of one span (the 7d-13's)", () => {
    // WHY: a touch's neck ending inside an edge's one span was taken for the
    // whole edge, and the rest of it left out of one face: the union of the
    // leg and the arc 4.8e-6 open, refused.
    const m = [
      [0.4181943151268318, -0.3677730568201553, 0.8305760010214349],
      [-0.6172700073895314, 0.5557547769747906, 0.5568791303748314],
      [-0.6664017202655825, -0.745573340823597, 0.005398210834389738],
    ]
    const turn = (v: Vec3): Vec3 => turned(m, v)
    const path: SweepPath = {
      pieces: ELL.pieces.map((piece) =>
        piece.kind === "line"
          ? line(turn(piece.start), turn(piece.end))
          : piece.kind === "arc"
            ? {
                ...piece,
                center: turn(piece.center),
                axis: turn(piece.axis),
                start: turn(piece.start),
              }
            : piece
      ),
      closed: false,
    }
    const profile = { ...circle(2), axes: arbitraryAxis(turn(Z))! }
    const { turn: t, shift } = sweepPlacement(profile.axes, p(0, 0), path, true)
    const brep = pathSweepBrep(profileMoved(profile, t, shift), path)!
    expect(brep).not.toBeNull()
    expect(brepIsClosed(brep)).toBe(true)
    expect(eulerHolds(brep)).toBe(true)
    expect(Math.abs(brepVolume(brep) / onPath(2) - 1)).toBeLessThan(1e-9)
  })

  it("sweeps s64's tube built turned in space at the turns it refused, exact (the 7d-13's)", () => {
    // WHY: the arc's torus and each corner's cylinder, which touch along
    // the profile's circle, were marched into branches crossing it back and
    // forth (refused, 11 turns of 20); and the leg's end circle, which
    // touches the torus at the tube's top and bottom, was cut where its
    // level was least, 2.8e-7 off: 3.2e-9 off once made.
    for (const m of [
      [
        [0.2910449525423887, -0.7741651500476845, 0.5621042216984721],
        [-0.7489676419262155, 0.1811943377653229, 0.6373508322025402],
        [-0.595264904850843, -0.6064956161535154, -0.527088949456811],
      ],
      [
        [-0.2860809397196695, 0.8783038098124306, -0.3830667221230273],
        [-0.5281193269661467, 0.18904681173270854, 0.8278594563442045],
        [0.7995296569946202, 0.4391397506975059, 0.40976652735844266],
      ],
      [
        [-0.5322517771715716, 0.4281781919931008, 0.7303228612053868],
        [-0.5040680925676546, 0.5328014486199046, -0.6797337525853321],
        [-0.6801642476291369, -0.7299219494233958, -0.06775355339050271],
      ],
    ]) {
      const turn = (v: Vec3): Vec3 => turned(m, v)
      const path: SweepPath = {
        pieces: ELL.pieces.map((piece) =>
          piece.kind === "line"
            ? line(turn(piece.start), turn(piece.end))
            : piece.kind === "arc"
              ? {
                  ...piece,
                  center: turn(piece.center),
                  axis: turn(piece.axis),
                  start: turn(piece.start),
                }
              : piece
        ),
        closed: false,
      }
      const profile = { ...circle(2), axes: arbitraryAxis(turn(Z))! }
      const { turn: t, shift } = sweepPlacement(
        profile.axes,
        p(0, 0),
        path,
        true
      )
      const brep = pathSweepBrep(profileMoved(profile, t, shift), path)!
      expect(brep).not.toBeNull()
      expect(brepIsClosed(brep)).toBe(true)
      expect(eulerHolds(brep)).toBe(true)
      // Within 1e-11: the worst of 20 random turns, 2.6e-13.
      expect(Math.abs(brepVolume(brep) / onPath(2) - 1)).toBeLessThan(1e-11)
    }
  })

  it("sweeps a circle by such an arc where its march meets the touching point twice (the gate's seed 158228354)", () => {
    // The leg's cylinder and the arc's torus touch at the circle's top and
    // bottom: a node 1.2e-6 off where both marches passed, and put there
    // twice, refused it.
    const r = 1.6955734252929688
    const brep = swept(circle(r), p(0, 0), ELL)!
    expect(brepIsClosed(brep)).toBe(true)
    expect(eulerHolds(brep)).toBe(true)
    expect(brepVolume(brep) / onPath(r)).toBeCloseTo(1, 10)
  })

  it("holds vol(A ∪ B) = vol(A) + vol(B) − vol(A ∩ B) for the boxes the gate found at such a corner", () => {
    // A box's face crossing the torus' marched edge with the leg's cylinder:
    // the vertex was left on its spline, 2e-7 off the point the three share.
    const tube = swept(circle(2), p(0, 0), ELL)!
    const vt = brepVolume(tube)
    for (const [x, y, z, size] of [
      [
        38.30974197387695, 1.6706218719482422, -2.5319671630859375,
        2.855020046234131,
      ],
      [
        35.36137771606445, 1.6660728454589844, -2.999950408935547,
        5.016612529754639,
      ],
    ]) {
      const box = boxBrep(
        p(x, y, z),
        p(size, 0, 0),
        p(0, size, 0),
        p(0, 0, size)
      )
      const [u, i, d] = (["union", "intersect", "subtract"] as const).map(
        (op) => {
          const r = brepBoolean(op, tube, box)!
          expect(brepIsClosed(r)).toBe(true)
          expect(eulerHolds(r)).toBe(true)
          return brepVolume(r)
        }
      )
      expect(u).toBeCloseTo(vt + size ** 3 - i, 8)
      expect(d).toBeCloseTo(vt - i, 8)
    }
  })

  it("holds a curved profile's corners beside an arc, on the path or off it, closed, Euler's and exact", () => {
    withTimeLimit(SWEEPS_TIME_LIMIT, () =>
      fc.assert(
        fc.property(within(0.3, 4), within(0, 1), (r, k) => {
          // On the path, or laid off it on the corners' outside.
          const d = k < 0.4 ? 0 : r + 0.05 + 3 * k
          const brep = swept(circle(r), p(d, 0), ELL)!
          expect(brepIsClosed(brep)).toBe(true)
          expect(eulerHolds(brep)).toBe(true)
          // Within 5e-9: the worst of 1,000 swept, 5.6e-10 (2.3e-9 before
          // the marched edges crossed the torus' cut on their meetings).
          const exact = d === 0 ? onPath(r) : offPath(r, d)
          expect(Math.abs(brepVolume(brep) / exact - 1)).toBeLessThan(5e-9)
        }),
        { numRuns: 6 }
      )
    )
  })

  it("holds the identity of volumes for a box across the corner where the torus touches the cylinder (the gate's seed 1573079614)", () => {
    // WHY: where the torus and the corner's cylinder touch exactly, their
    // meeting has no neck, and measured on its spline there instead of on
    // the meeting itself the union came 6.1e-5 off (`touchReach`).
    const tube = swept(circle(2), p(0, 0), ELL)!
    const [x, y, z, size] = [
      34.42158889770508, -5.2545318603515625, -3, 5.416895389556885,
    ]
    const box = boxBrep(p(x, y, z), p(size, 0, 0), p(0, size, 0), p(0, 0, size))
    const [u, i, d] = (["union", "intersect", "subtract"] as const).map(
      (op) => {
        const r = brepBoolean(op, tube, box)
        return r ? brepVolume(r) : 0
      }
    )
    const vt = brepVolume(tube)
    expect(u).toBeCloseTo(vt + size ** 3 - i, 8)
    expect(d).toBeCloseTo(vt - i, 8)
  })

  it("holds vol(A ∪ B) = vol(A) + vol(B) − vol(A ∩ B) for a box anywhere at such a corner, or refuses", () => {
    const tube = swept(circle(2), p(0, 0), ELL)!
    // A refusal is allowed (a box with faces in the plane where the torus
    // and the corner's cylinder meet tangent and in the path's, its corner
    // at 39.25, 0, 0: `1 boolean operation(s) failed.`), never a wrong
    // figure; most boxes are combined.
    let made = 0
    let refused = 0
    withTimeLimit(SWEEPS_TIME_LIMIT, () =>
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
            // Within 5e-9: the worst of 1,300 swept, 7.9e-10 (7.9e-7 before
            // a face crossing a marched edge was put where the three meet).
            const vt = brepVolume(tube)
            expect(u).toBeCloseTo(vt + size ** 3 - i, 8)
            expect(d).toBeCloseTo(vt - i, 8)
          }
        ),
        { numRuns: 4 }
      )
    )
    expect(made).toBeGreaterThan(refused)
  })
})
