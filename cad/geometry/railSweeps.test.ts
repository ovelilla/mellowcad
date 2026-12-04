import fc from "fast-check"
import { describe, expect, it } from "vitest"

import { eulerHolds } from "../../test/breps"
import { SOLIDS_TIME_LIMIT, withTimeLimit } from "../../test/timeLimit"
import { Vec3, add3, length3, scale3, sub3 } from "./Vec3"
import { arbitraryAxis, axesToWorld, worldToAxes } from "./ocs"
import { PlanarCurve } from "./planarCurves"
import { PlanarProfile, railSweepBrep } from "./sweeps"
import {
  Brep,
  RailCurve,
  SweepMotion,
  boxBrep,
  brepArea,
  brepBox,
  brepIsolines,
  brepIsClosed,
  brepMapped,
  brepVolume,
} from "./solids"
import {
  SweepPath,
  alignedAxes,
  profileMoved,
  sweepAlongPath,
} from "./pathSweeps"
import { periodicUniformCurve } from "./nurbs"
import { brepMesh, meshArea } from "./faceMesh"
import { pointInSolid } from "./brepQueries"
import { viewLines } from "./hiddenLines"
import { SolidBooleanError, brepBoolean } from "./solidBooleans"
import { brepFaceExtruded, brepSliced } from "./solidEdits"
import {
  motionPoint,
  railDomain,
  railPoint,
  railSweepFrame,
  railSweepParams,
  railTangent,
} from "./railSweeps"

const Z: Vec3 = { x: 0, y: 0, z: 1 }
const level = arbitraryAxis(Z)!
const p = (x: number, y: number, z = 0): Vec3 => ({ x, y, z })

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

/** RECTANG −2,−1 2,1: its base the mean of 20 points along it from (−2, −1), as SWEEP lays it (s79). */
const CENTRED_BASE: Vec3 = { x: -2 / 19, y: -1 / 19, z: 0 }

function rectangle(): PlanarProfile {
  const c = [p(-2, -1), p(2, -1), p(2, 1), p(-2, 1)]
  const loop: PlanarCurve[] = c.map((start, i) => ({
    kind: "line",
    start,
    end: c[(i + 1) % 4],
  }))
  return { axes: level, elevation: 0, faces: [{ loops: [loop] }] }
}

/** The profile laid as SWEEP lays it, aligned: its base on the rail's start, its axes by `alignedAxes`. */
function laid(
  profile: PlanarProfile,
  base: Vec3,
  m: SweepMotion
): PlanarProfile {
  const start = railPoint(m.rail, m.range[0])
  const to = alignedAxes(railTangent(m.rail, m.range[0]))
  const turn = (d: Vec3) => axesToWorld(to, worldToAxes(profile.axes, d))
  return profileMoved(profile, turn, sub3(start, turn(base)))
}

function sweep(
  profile: PlanarProfile,
  base: Vec3,
  rail: RailCurve,
  range: readonly [number, number],
  scale = 1,
  twist = 0
) {
  const m: SweepMotion = { rail, range, scale, twist }
  return railSweepBrep(laid(profile, base, m), [m])
}

/** sweep/s83's path: SPLINE 20,0,0 40,0,10 60,20,0 80,20,20 as MPDUMP read it. */
const L = 80.6449510224598
const S83: RailCurve = {
  kind: "spline",
  curve: {
    degree: 3,
    knots: [0, 0, 0, 0, 22.360679774997898, 52.3606797749979, L, L, L, L],
    controlPoints: [
      p(20, 0, 0),
      p(27.075887869291222, -1.44026551268548, 5.13454916116973),
      p(43.64507550472323, -4.812849980578951, 17.157818897253485),
      p(58.79670724552923, 26.48296003096352, -9.959311354178642),
      p(73.07231395697853, 22.118157412815147, 10.211487171815996),
      p(80, 20, 20),
    ],
  },
}

describe("railSweepBrep, against the console", () => {
  it("carries a rectangle along a spline in space by the rotation-minimizing frame (s83)", () => {
    const brep = sweep(rectangle(), CENTRED_BASE, S83, [0, L])!
    expect(brepIsClosed(brep)).toBe(true)
    // ACIS's fitted NurbSurfaces give 664.2852; the exact sweep's 664.2850.
    expect(brepVolume(brep)).toBeCloseTo(664.285, 3)
    // Its end face's corners where MPDUMP put them, within ACIS's fit.
    const end = [
      p(80.76922160920756, 18.25481883519802, 19.077950411318724),
      p(80.79010792911153, 22.167310190785344, 19.90980085105854),
      p(79.14530932310271, 21.93909018311331, 21.024499542979193),
      p(79.12442300319874, 18.026598827525987, 20.192649103239376),
    ]
    for (const q of end) {
      const nearest = Math.min(...brep.vertices.map((v) => length3(sub3(v, q))))
      expect(nearest).toBeLessThan(2e-4)
    }
  })

  it("makes a tube of a circle, its volume the area times the length (s87: 1043.9232)", () => {
    const brep = sweep(circle(2), p(0, 0), S83, [0, L])!
    expect(brepIsClosed(brep)).toBe(true)
    expect(brepVolume(brep)).toBeCloseTo(1043.9232, 3)
    const box = brepBox(brep)!
    // The tube bulges past its two end circles.
    expect(box.max.z).toBeGreaterThan(21)
  })

  it("scales and twists linearly in the rail's parameter (s91's CV spline, 100.3505)", () => {
    const rail: RailCurve = {
      kind: "spline",
      curve: {
        degree: 3,
        knots: [0, 0, 0, 0, 1, 1, 1, 1],
        controlPoints: [p(20, 0), p(21, 0), p(22, 0), p(50, 0)],
      },
    }
    const brep = sweep(
      rectangle(),
      CENTRED_BASE,
      rail,
      [0, 1],
      0.5,
      Math.PI / 2
    )!
    expect(brepIsClosed(brep)).toBe(true)
    // Exact: ∫ A s(t)² |C'(t)| dt, s(t) = 1 − t/2, which no twist changes.
    const exact = 8 * integrate((t) => (1 - t / 2) ** 2 * bezierSpeed(t), 0, 1)
    expect(brepVolume(brep)).toBeCloseTo(exact, 6)
    expect(brepVolume(brep)).toBeCloseTo(100.3505, 1)
    // Where x = 35 the rectangle is 0.777 of the way: 69.9° turned, 0.6115 its size (s91's SLICE).
    const m: SweepMotion = {
      rail,
      range: [0, 1],
      scale: 0.5,
      twist: Math.PI / 2,
    }
    const t = 0.777
    expect(railPoint(rail, t).x).toBeCloseTo(35, 2)
    const start = laid(rectangle(), CENTRED_BASE, m)
    const at = (x: number, y: number) =>
      motionPoint(m, axesToWorld(start.axes, { x, y, z: start.elevation }), t)
    // The side that ran along Y, from (−2, −1) to (2, −1).
    const side = sub3(at(2, -1), at(-2, -1))
    expect(length3(side) / 4).toBeCloseTo(0.6115, 3)
    expect((Math.atan2(side.z, side.y) * 180) / Math.PI).toBeCloseTo(69.9, 0)
  })

  it("makes Planes of the sides a segment sweeps flat, which PRESSPULL refuses to pull (ssi/i33)", () => {
    const rail: RailCurve = {
      kind: "spline",
      curve: {
        degree: 3,
        knots: [0, 0, 0, 0, 1, 1, 1, 1],
        controlPoints: [p(20, 0), p(30, 5), p(40, -5), p(50, 0)],
      },
    }
    const brep = sweep(rectangle(), CENTRED_BASE, rail, [0, 1])!
    const flat = brep.faces.findIndex(
      (f) =>
        f.surface.kind === "plane" &&
        f.loops[0].some((c) => brep.edges[c.edge].curve.kind === "swept")
    )
    // Its top and bottom lie in planes parallel to the rail's; its walls bend.
    expect(flat).toBeGreaterThanOrEqual(0)
    expect(brep.faces.filter((f) => f.surface.kind === "plane")).toHaveLength(4)
    // WHY refused: the prism would be bounded by the trajectories' fitted
    // splines, its volume off by their stray (a second reading's finding).
    expect(() => brepFaceExtruded(brep, flat, 0.5)).toThrow(SolidBooleanError)
  })

  it("is sliced square to a straight rail, the plane's face thinner than a cell of the seeds (ssi/i46, i47)", () => {
    const rail: RailCurve = {
      kind: "spline",
      curve: {
        degree: 3,
        knots: [0, 0, 0, 0, 1, 1, 1, 1],
        controlPoints: [p(20, 0), p(21, 0), p(22, 0), p(50, 0)],
      },
    }
    const plane = { origin: p(35, 0), normal: p(-1, 0) }
    // WHY these: the cut's face has a box thinner than a cell of the seeds'
    // grid along the rail, whose points beside it the 7d did not read: the
    // cut was refused.
    // i46: unscaled and untwisted, 120 and 120 (MASSPROP).
    const straight = sweep(rectangle(), CENTRED_BASE, rail, [0, 1])!
    const cut = brepSliced(straight, plane)
    for (const half of [cut.front!, cut.back!]) {
      expect(brepIsClosed(half)).toBe(true)
      expect(eulerHolds(half)).toBe(true)
      expect(brepVolume(half)).toBeCloseTo(120, 9)
    }
    // i47: scaled to a half and twisted a quarter turn.
    const brep = sweep(
      rectangle(),
      CENTRED_BASE,
      rail,
      [0, 1],
      0.5,
      Math.PI / 2
    )!
    const { front, back } = brepSliced(brep, plane)
    // WHY: a piece of a side edge kept its whole motion's range, and the
    // trajectory it was read along ran past its vertices.
    for (const half of [front!, back!]) {
      expect(brepIsClosed(half)).toBe(true)
      expect(eulerHolds(half)).toBe(true)
      expect(
        half.edges.some((e) => e.curve.kind === "swept" && e.curve.span)
      ).toBe(true)
    }
    // The rail runs along X, so the cut is square to it at x = 35. WHY not
    // MASSPROP's 63.7599 and 36.5905: ACIS's fitted surface, whole 100.3505
    // where the exact is 100.4 (s91); these are the exact sweep's,
    // 63.8053310 and 36.5946690.
    let lo = 0
    let hi = 1
    for (let k = 0; k < 60; k++) {
      const m = (lo + hi) / 2
      if (railPoint(rail, m).x < 35) lo = m
      else hi = m
    }
    const exact = 8 * integrate((t) => (1 - t / 2) ** 2 * bezierSpeed(t), 0, lo)
    expect(exact).toBeCloseTo(63.805331, 6)
    expect(brepVolume(front!)).toBeCloseTo(exact, 6)
    expect(brepVolume(back!)).toBeCloseTo(100.4 - exact, 6)
    // WHY its own time: two sweeps cut, 28 s of the default 30 under CI's
    // coverage and past it in a gate on 2026-12-04.
  }, 90_000)

  it("is cut by a box whose edge runs along its rail, its faces thinner than a cell (7d-3)", () => {
    const rail: RailCurve = {
      kind: "spline",
      curve: {
        degree: 3,
        knots: [0, 0, 0, 0, 1, 1, 1, 1],
        controlPoints: [p(20, 0), p(21, 0), p(22, 0), p(50, 0)],
      },
    }
    const m: SweepMotion = {
      rail,
      range: [0, 1],
      scale: 0.5,
      twist: Math.PI / 2,
    }
    const profile = laid(rectangle(), CENTRED_BASE, m)
    const brep = railSweepBrep(profile, [m])!
    // Half a unit along the rail, its corner on it: its faces along the rail
    // meet the twisted sides inside a box half a unit thick, between two
    // rows of the seeds' grid (2.5 apart there), from which the search for a
    // point of both landed outside it: refused (7d-2).
    const [x0, w, d, h] = [37.5, 0.5, 3.5, 0.3]
    const box = boxBrep(p(x0, 0, 0), p(w, 0, 0), p(0, d, 0), p(0, 0, h))
    const u = brepBoolean("union", brep, box)!
    const i = brepBoolean("intersect", brep, box)!
    const less = brepBoolean("subtract", brep, box)!
    for (const r of [u, i, less]) {
      expect(brepIsClosed(r)).toBe(true)
      expect(eulerHolds(r)).toBe(true)
    }
    // Exact: the profile's corners carried along the rail by the motion,
    // each section clipped by the box's (y, z) rectangle, integrated over x.
    const loop = profile.faces[0].loops[0]
    const corners = loop.map((c) =>
      axesToWorld(profile.axes, {
        x: (c as { start: { x: number; y: number } }).start.x,
        y: (c as { start: { x: number; y: number } }).start.y,
        z: profile.elevation,
      })
    )
    const tAt = (x: number) => {
      let lo = 0
      let hi = 1
      for (let k = 0; k < 60; k++) {
        const mid = (lo + hi) / 2
        if (railPoint(rail, mid).x < x) lo = mid
        else hi = mid
      }
      return (lo + hi) / 2
    }
    const section = (x: number) => {
      const t = tAt(x)
      let poly = corners.map((c) => {
        const q = motionPoint(m, c, t)
        return { y: q.y, z: q.z }
      })
      for (const [k, lo, sign] of [
        ["y", 0, 1],
        ["y", d, -1],
        ["z", 0, 1],
        ["z", h, -1],
      ] as const) {
        const inside = (q: { y: number; z: number }) => sign * (q[k] - lo) >= 0
        const out: { y: number; z: number }[] = []
        poly.forEach((a, j) => {
          const b = poly[(j + 1) % poly.length]
          if (inside(a)) out.push(a)
          if (inside(a) !== inside(b)) {
            const f = (lo - a[k]) / (b[k] - a[k])
            out.push({ y: a.y + (b.y - a.y) * f, z: a.z + (b.z - a.z) * f })
          }
        })
        poly = out
      }
      let area = 0
      poly.forEach((a, j) => {
        const b = poly[(j + 1) % poly.length]
        area += (a.y * b.z - b.y * a.z) / 2
      })
      return Math.abs(area)
    }
    // In pieces: the clipped area has kinks where a corner crosses the box.
    const pieces = 40
    let exact = 0
    for (let k = 0; k < pieces; k++) {
      exact += integrate(
        section,
        x0 + (w * k) / pieces,
        x0 + (w * (k + 1)) / pieces
      )
    }
    expect(exact).toBeCloseTo(0.0927975, 7)
    expect(brepVolume(i)).toBeCloseTo(exact, 6)
    const va = brepVolume(brep)
    expect(brepVolume(less)).toBeCloseTo(va - exact, 6)
    expect(brepVolume(u)).toBeCloseTo(va + w * d * h - exact, 6)
  })

  it("is cut by boxes anywhere, closed, Euler's and adding up, or refused (7d-3)", () => {
    const rail: RailCurve = {
      kind: "spline",
      curve: {
        degree: 3,
        knots: [0, 0, 0, 0, 1, 1, 1, 1],
        controlPoints: [p(20, 0), p(21, 0), p(22, 0), p(50, 0)],
      },
    }
    const brep = sweep(rectangle(), CENTRED_BASE, rail, [0, 1], 0.5, 1.5)!
    const va = brepVolume(brep)
    let made = 0
    withTimeLimit(SOLIDS_TIME_LIMIT, () =>
      fc.assert(
        fc.property(
          fc.double({ min: 18, max: 48, noNaN: true }),
          fc.double({ min: -3, max: 2, noNaN: true }),
          fc.double({ min: -3, max: 2, noNaN: true }),
          fc.double({ min: 0.5, max: 12, noNaN: true }),
          fc.double({ min: 0.3, max: 4, noNaN: true }),
          fc.double({ min: 0.3, max: 4, noNaN: true }),
          (x, y, z, w, d, h) => {
            const box = boxBrep(p(x, y, z), p(w, 0, 0), p(0, d, 0), p(0, 0, h))
            const measured = (r: Brep | null) => {
              if (!r) return 0
              expect(brepIsClosed(r)).toBe(true)
              expect(eulerHolds(r)).toBe(true)
              return brepVolume(r)
            }
            let v: { u: number; i: number; d: number }
            try {
              v = {
                u: measured(brepBoolean("union", brep, box)),
                i: measured(brepBoolean("intersect", brep, box)),
                d: measured(brepBoolean("subtract", brep, box)),
              }
            } catch (e) {
              if (e instanceof SolidBooleanError) return
              throw e
            }
            made++
            expect(v.u).toBeCloseTo(va + w * d * h - v.i, 6)
            expect(v.d).toBeCloseTo(va - v.i, 6)
          }
        ),
        { numRuns: 8 }
      )
    )
    // Not held by refusing: 360 of 360 sampled boxes combined.
    expect(made).toBeGreaterThan(4)
  }, 120_000)

  it("turns twice for a twist of 720° along a line (s93's 139.841 is ACIS's fit of 140)", () => {
    const rail: RailCurve = { kind: "line", start: p(20, 0), end: p(50, 0) }
    const brep = sweep(
      rectangle(),
      CENTRED_BASE,
      rail,
      [0, 1],
      0.5,
      4 * Math.PI
    )!
    expect(brepIsClosed(brep)).toBe(true)
    expect(brepVolume(brep)).toBeCloseTo(140, 6)
    // At an eighth of the way it has turned a quarter (s94's SLICE at 23.75).
    const m: SweepMotion = { rail, range: [0, 1], scale: 1, twist: 4 * Math.PI }
    const start = laid(rectangle(), CENTRED_BASE, m)
    const at = (x: number, y: number) =>
      motionPoint(
        m,
        axesToWorld(start.axes, { x, y, z: start.elevation }),
        1 / 8
      )
    // The side that ran along +Y now runs up +Z: right-handed round +X.
    const side = sub3(at(2, -1), at(-2, -1))
    expect(side.y).toBeCloseTo(0, 9)
    expect(side.z).toBeCloseTo(4, 9)
  })

  it("closes round a whole ellipse with no caps (s95: 1217.4863)", () => {
    const rail: RailCurve = {
      kind: "ellipse",
      center: p(40, 0),
      majorAxis: p(20, 0),
      minorAxis: p(0, 10),
    }
    const brep = sweep(circle(2), p(0, 0), rail, [0, 2 * Math.PI])!
    expect(brepIsClosed(brep)).toBe(true)
    expect(brep.faces.every((f) => f.surface.kind !== "plane")).toBe(true)
    expect(brepVolume(brep)).toBeCloseTo(1217.4863, 3)
  })

  it("keeps its volume moved, turned, scaled and mirrored", () => {
    const brep = sweep(rectangle(), CENTRED_BASE, S83, [0, L], 0.8, 1)!
    const v = brepVolume(brep)
    const c = Math.cos(0.7)
    const s = Math.sin(0.7)
    const turn = (d: Vec3) => p(c * d.x - s * d.y, s * d.x + c * d.y, d.z)
    const turned = brepMapped(
      brep,
      (q) => add3(scale3(turn(q), 2), p(3, -4, 5)),
      (d) => turn(d),
      false,
      2
    )
    expect(brepIsClosed(turned)).toBe(true)
    expect(brepVolume(turned)).toBeCloseTo(v * 8, 4)
    const mirror = (d: Vec3) => p(-d.x, d.y, d.z)
    const mirrored = brepMapped(brep, mirror, mirror, true)
    expect(brepIsClosed(mirrored)).toBe(true)
    expect(brepVolume(mirrored)).toBeCloseTo(v, 6)
  })
})

describe("a general sweep's solid in the rest of the kernel", () => {
  const tube = () => sweep(circle(2), p(0, 0), S83, [0, L])!
  const bar = () => sweep(rectangle(), CENTRED_BASE, S83, [0, L], 0.6, 1.5)!

  it("meshes to its own area", () => {
    for (const brep of [tube(), bar()]) {
      const mesh = brepMesh(brep)
      expect(mesh.length).toBeGreaterThan(0)
      // Chords of a drawing, within a hundredth of the exact area.
      expect(Math.abs(meshArea(mesh) / brepArea(brep) - 1)).toBeLessThan(0.01)
    }
  })

  it("knows a point inside from one outside", () => {
    const brep = tube()
    const on = railPoint(S83, 30)
    expect(pointInSolid(brep, on, 1e-6)).toBe("inside")
    const off = add3(on, scale3(alignedAxes(railTangent(S83, 0)).y, 0))
    expect(pointInSolid(brep, add3(off, p(0, 0, 9)), 1e-6)).toBe("outside")
  })

  it("draws its isolines and its outline in Hidden", () => {
    const brep = bar()
    // ISOLINES 4 leaves one part each way, no line inside (an extruded spline's rule).
    expect(brepIsolines(brep, 4)).toEqual([])
    expect(brepIsolines(brep, 8).length).toBeGreaterThan(0)
    const [lines] = viewLines([brep], p(-1, -2, 1.5))
    expect(lines.length).toBeGreaterThan(0)
  })

  it("is cut by another solid along their marched meeting (phase 7d, ssi/i09–i11)", () => {
    const brep = tube()
    // A box over the tube's far half: one wall cuts it across.
    const bb = brepBox(brep)!
    const mid = (bb.min.x + bb.max.x) / 2
    const box = boxBrep(
      p(mid, bb.min.y - 1, bb.min.z - 1),
      p(bb.max.x - mid + 1, 0, 0),
      p(0, bb.max.y - bb.min.y + 2, 0),
      p(0, 0, bb.max.z - bb.min.z + 2)
    )
    const less = brepBoolean("subtract", brep, box)!
    const common = brepBoolean("intersect", brep, box)!
    expect(brepIsClosed(less) && brepIsClosed(common)).toBe(true)
    expect(brepVolume(less) + brepVolume(common)).toBeCloseTo(
      brepVolume(brep),
      6
    )
    expect(brepVolume(common)).toBeGreaterThan(0)
  })
})

describe("sweepAlongPath, what the general sweep refuses or must get right", () => {
  const along = (rail: RailCurve, closed = false) => {
    const range = railDomain(rail)
    const m: SweepMotion = { rail, range, scale: 1, twist: 0 }
    const path: SweepPath = {
      pieces: [{ kind: "rail", rail, range }],
      closed,
    }
    return sweepAlongPath(laid(circle(1), p(0, 0), m), path, 1, 0)
  }
  const spline = (
    degree: number,
    points: Vec3[],
    knots: number[]
  ): RailCurve => ({
    kind: "spline",
    curve: { degree, knots, controlPoints: points },
  })

  it("refuses a spline with a corner inside, which would tear its faces", () => {
    expect(
      along(spline(1, [p(0, 0), p(10, 0), p(10, 10)], [0, 0, 1, 2, 2]))
    ).toBeNull()
    const triple = spline(
      3,
      [p(0, 0), p(3, 0), p(7, 0), p(10, 0), p(10, 3), p(10, 7), p(10, 10)],
      [0, 0, 0, 0, 1, 1, 1, 2, 2, 2, 2]
    )
    expect(along(triple)).toBeNull()
  })

  it("refuses a closed path cornered at its seam, or one in space whose frame comes back turned", () => {
    const seam = spline(
      1,
      [p(0, 0), p(10, 0), p(10, 10), p(0, 10), p(0, 0)],
      [0, 0, 1, 2, 3, 4, 4]
    )
    expect(along(seam, true)).toBeNull()
    const inSpace: RailCurve = {
      kind: "spline",
      curve: periodicUniformCurve(
        [p(20, 0, 0), p(0, 20, 8), p(-20, 0, 0), p(0, -20, 8)],
        3
      ),
    }
    expect(along(inSpace, true)).toBeNull()
  })

  it("finds a point inside a tube round a closed spline, by its seam too", () => {
    const loop: RailCurve = {
      kind: "spline",
      curve: periodicUniformCurve(
        [p(20, 0), p(8, 14), p(-12, 9), p(-18, -6), p(-2, -15), p(14, -10)],
        3
      ),
    }
    const brep = along(loop, true)!
    expect(brepIsClosed(brep)).toBe(true)
    const [lo, hi] = railDomain(loop)
    for (const t of [lo + 0.001, (lo + hi) / 2, 3]) {
      expect(pointInSolid(brep, railPoint(loop, t), 1e-6)).toBe("inside")
    }
  })

  it("leaves a start with no speed along where the curve goes", () => {
    const rail = spline(
      3,
      [p(0, 0), p(0, 0), p(0, 10), p(5, 20)],
      [0, 0, 0, 0, 1, 1, 1, 1]
    )
    const t = railTangent(rail, 0)
    expect(t.y).toBeCloseTo(1, 6)
  })
})

describe("railSweepParams", () => {
  it("finds a point's own parameters again", () => {
    const m: SweepMotion = { rail: S83, range: [0, L], scale: 0.7, twist: 2 }
    const profile = {
      kind: "ellipse" as const,
      center: p(20, 0, 0),
      majorAxis: scale3(alignedAxes(railTangent(S83, 0)).x, 2),
      minorAxis: scale3(alignedAxes(railTangent(S83, 0)).y, 2),
    }
    for (const [u, v] of [
      [0.3, 5],
      [2, 40],
      [5, 70],
    ]) {
      const q = railSweepFrame(profile, m, u, v).p
      const found = railSweepParams(profile, m, q, null, {
        u: 2 * Math.PI,
        v: null,
      })
      const back = railSweepFrame(profile, m, found.u, found.v).p
      expect(length3(sub3(back, q))).toBeLessThan(1e-9)
    }
  })
})

function bezierSpeed(t: number): number {
  const x = [20, 21, 22, 50]
  const d =
    3 * (1 - t) ** 2 * (x[1] - x[0]) +
    6 * (1 - t) * t * (x[2] - x[1]) +
    3 * t * t * (x[3] - x[2])
  return Math.abs(d)
}

function integrate(f: (t: number) => number, a: number, b: number): number {
  const n = 2000
  const h = (b - a) / n
  let s = f(a) + f(b)
  for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2)
  return (s * h) / 3
}
