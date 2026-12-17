import fc from "fast-check"
import { describe, expect, it } from "vitest"

import { eulerHolds } from "../../test/breps"

import { Vec3, cross3, length3, normalize3, scale3, sub3 } from "./Vec3"
import { edgeTrace } from "./brepCurves"
import { faceRegionMeasures } from "./faceRegions"
import { brepMoments, solidInertia } from "./massProperties"
import { PlanarCurve } from "./planarCurves"
import { SolidBooleanError, brepBoolean } from "./solidBooleans"
import {
  EdgeBlend,
  edgeFaces,
  brepEdgesBlended,
  chamferBase,
  edgeLoops,
  tangentChain,
} from "./solidBlends"
import { brepSliced } from "./solidEdits"
import { extrusionBrep } from "./sweeps"
import {
  Brep,
  boxBrep,
  brepIsClosed,
  brepMapped,
  brepOpening,
  brepVolume,
  roundBrep,
  sphereBrep,
} from "./solids"

const X: Vec3 = { x: 1, y: 0, z: 0 }
const Y: Vec3 = { x: 0, y: 1, z: 0 }
const Z: Vec3 = { x: 0, y: 0, z: 1 }
const WORLD = { x: X, y: Y, z: Z }

const box = (
  x: number,
  y: number,
  z: number,
  dx: number,
  dy: number,
  dz: number
) => boxBrep({ x, y, z }, scale3(X, dx), scale3(Y, dy), scale3(Z, dz))

/** The edge whose middle lies at `p`. */
function edgeAt(b: Brep, p: Vec3): number {
  const i = b.edges.findIndex((e) => {
    const t = edgeTrace(b, e)
    return length3(sub3(t.point((t.t0 + t.t1) / 2), p)) < 1e-6
  })
  expect(i, `an edge at ${JSON.stringify(p)}`).toBeGreaterThanOrEqual(0)
  return i
}

/** The edge running through `p` (a circle's anywhere on it). */
function edgeThrough(b: Brep, p: Vec3): number {
  const i = b.edges.findIndex((e) => {
    if (e.curve.kind !== "circle") return false
    const d = sub3(p, e.curve.center)
    return Math.abs(length3(d) - e.curve.radius) < 1e-6
  })
  expect(i).toBeGreaterThanOrEqual(0)
  return i
}

const counts = (b: Brep) => ({
  v: b.vertices.length,
  e: b.edges.filter((e) => e.curve.kind !== "point").length,
  f: b.faces.length,
})

const centroid = (b: Brep) => solidInertia(brepMoments(b)).centroid

function blended(b: Brep, edges: number[], blend: EdgeBlend): Brep {
  const out = brepEdgesBlended(b, edges, blend)
  expect(brepIsClosed(out)).toBe(true)
  expect(eulerHolds(out)).toBe(true)
  return out
}

const fillet = (radius: number): EdgeBlend => ({ kind: "fillet", radius })

/** A rectangle with rounded corners, extruded: the chain f02 fillets. */
function roundedBlock(w: number, d: number, corner: number, h: number): Brep {
  const r = corner
  const arc = (cx: number, cy: number, start: number): PlanarCurve => ({
    kind: "arc",
    center: { x: cx, y: cy },
    radius: r,
    startAngle: start,
    sweep: Math.PI / 2,
  })
  const line = (
    x0: number,
    y0: number,
    x1: number,
    y1: number
  ): PlanarCurve => ({
    kind: "line",
    start: { x: x0, y: y0 },
    end: { x: x1, y: y1 },
  })
  const loop: PlanarCurve[] = [
    line(r, 0, w - r, 0),
    arc(w - r, r, -Math.PI / 2),
    line(w, r, w, d - r),
    arc(w - r, d - r, 0),
    line(w - r, d, r, d),
    arc(r, d - r, Math.PI / 2),
    line(0, d - r, 0, r),
    arc(r, r, Math.PI),
  ]
  return extrusionBrep(
    { axes: WORLD, elevation: 0, faces: [{ loops: [loop] }] },
    scale3(Z, h)
  )!
}

describe("a fillet along a straight edge", () => {
  it("rounds a box's edge into a cylinder, its ends notched (filletedge/f01)", () => {
    const b = box(0, 0, 0, 10, 10, 10)
    const out = blended(b, [edgeAt(b, { x: 5, y: 0, z: 10 })], fillet(2))
    expect(brepVolume(out)).toBeCloseTo(991.4159265358979, 9)
    expect(counts(out)).toEqual({ v: 10, e: 15, f: 7 })
    expect(out.faces[0].surface.kind).toBe("cylinder")
    // The volume drops by the corner's section, (1 − π/4) r², times its length.
    expect(1000 - brepVolume(out)).toBeCloseTo((1 - Math.PI / 4) * 4 * 10, 9)
  })

  it("ends a fillet of another radius on the first one's cylinder, where they cross (f01)", () => {
    const b = box(0, 0, 0, 10, 10, 10)
    const first = blended(b, [edgeAt(b, { x: 5, y: 0, z: 10 })], fillet(2))
    const out = blended(
      first,
      [edgeNear(first, { x: 10, y: 5, z: 10 })],
      fillet(1)
    )
    // The corner's section times the length left it, up to the first
    // fillet, 989.52340635, as AutoCAD's B-rep measures it (AcBr's
    // GetVolume, 989.5234063425); MASSPROP says 989.5235, ACIS's measure.
    expect(brepVolume(out)).toBeCloseTo(989.5234063425394, 7)
    expect(counts(out)).toEqual({ v: 12, e: 18, f: 8 })
    // The meeting of the two cylinders, ACIS's NurbCurve3d.
    expect(out.edges.filter((e) => e.curve.kind === "spline")).toHaveLength(1)
    expect(brepOpening(out)).toBeLessThan(1e-12)
  })

  it("wears a face away where the radius is as wide as it (f05)", () => {
    const b = box(0, 0, 0, 10, 10, 2)
    const out = blended(b, [edgeAt(b, { x: 5, y: 0, z: 2 })], fillet(2))
    expect(brepVolume(out)).toBeCloseTo(191.41592653589794, 9)
    expect(counts(out)).toEqual({ v: 8, e: 12, f: 6 })
    expect(centroid(out).y).toBeCloseTo(5.2042, 4)
  })

  it("rolls the ball over the far edge of a face too narrow for it (f05)", () => {
    const b = box(0, 0, 0, 10, 10, 2)
    const out = blended(b, [edgeAt(b, { x: 5, y: 0, z: 2 })], fillet(2.5))
    expect(brepVolume(out)).toBeCloseTo(187.6814309750212, 9)
    expect(counts(out)).toEqual({ v: 8, e: 12, f: 6 })
    // MPDUMP's: through the bottom's front edge, tangent to the top.
    const round = out.faces.find((f) => f.surface.kind === "cylinder")!
    expect(round.surface).toMatchObject({ radius: 2.5 })
    const { origin } = round.surface as { origin: Vec3 }
    expect(origin.y).toBeCloseTo(Math.sqrt(6), 12)
    expect(origin.z).toBeCloseTo(-0.5, 12)
    // Too narrow on both sides, a thin fin: no ball fits.
    const fin = box(0, 0, 0, 10, 1, 1)
    expect(() =>
      brepEdgesBlended(fin, [edgeAt(fin, { x: 5, y: 0, z: 1 })], fillet(3))
    ).toThrow(SolidBooleanError)
  })

  it("cuts the fillet by the face beyond a narrow face whose underside slopes or arches (f19, f20)", () => {
    // A plate 10 square whose underside rises from z0 to z1 along x.
    const sloped = (x: number, z0: number, z1: number) => {
      const n = normalize3(
        cross3({ x: 0, y: 10, z: 0 }, { x: 10, y: 0, z: z1 - z0 })
      )!
      return brepSliced(box(x, 0, -1, 10, 10, 3), {
        origin: { x, y: 0, z: z0 },
        normal: n,
      }).back!
    }
    // The same plate flat, its underside arched 0.5 up by a cylinder 25.
    const arched = (x: number) =>
      brepBoolean(
        "subtract",
        box(x, 0, 0, 10, 10, 2),
        roundBrep({ x: x + 5, y: -1, z: -24.5 }, Y, X, 25, 25, 12, 1)
      )!
    const front = (x: number) => ({ x: x + 5, y: 0, z: 2 })
    // The ball fits where the front is 2 high, either way along: the
    // fillet ACIS leaves, cut by the underside where it rises over its
    // contact (an ellipse), the front a triangle (MPDUMP's, every face).
    for (const plate of [sloped(20, 0, 0.5), sloped(0, 0.5, 0)]) {
      const x = plate.vertices.reduce((m, v) => Math.min(m, v.x), Infinity)
      const out = blended(plate, [edgeNear(plate, front(x))], fillet(1.8))
      expect(brepVolume(out)).toBeCloseTo(168.05066098909737, 9)
      expect(counts(out)).toEqual({ v: 10, e: 15, f: 7 })
      expect(kinds(out).filter((k) => k !== "plane")).toEqual(["cylinder"])
    }
    // Fitting at neither end, 2.5 on an arch 2 high at its ends: f05's
    // cylinder through the line along the front's foot, cut by the arch
    // (AcBr's volume to 3e-10; MASSPROP's 154.6259).
    const arch = arched(40)
    const over = blended(arch, [edgeNear(arch, front(40))], fillet(2.5))
    expect(brepVolume(over)).toBeCloseTo(154.6258977734069, 9)
    expect(counts(over)).toEqual({ v: 12, e: 18, f: 8 })
    // A far edge aslant at both ends, which ACIS rolls the ball along (a
    // NurbSurface): refused; and the arch rounded 1.8, the tangent line
    // running off the front onto the arch, which the boolean refuses.
    for (const [plate, r] of [
      [sloped(0, 0, 0.5), 2.5],
      [sloped(20, 0.3, 0.5), 1.8],
    ] as const) {
      const x = plate.vertices.reduce((m, v) => Math.min(m, v.x), Infinity)
      expect(() =>
        brepEdgesBlended(plate, [edgeNear(plate, front(x))], fillet(r))
      ).toThrow(new SolidBooleanError("unsupported"))
    }
    const low = arched(60)
    expect(() =>
      brepEdgesBlended(low, [edgeNear(low, front(60))], fillet(1.8))
    ).toThrow(SolidBooleanError)
    // A second reading's: an edge ending against a wall (a step's riser) is
    // not this case, refused as before, not the riser notched; a front whose
    // foot dips in a V, as far at both ends but wider between, not measured.
    const step = brepBoolean(
      "union",
      box(0, 0, 0, 20, 10, 2),
      box(10, 0, 0, 10, 10, 5)
    )!
    expect(() =>
      brepEdgesBlended(step, [edgeAt(step, { x: 5, y: 0, z: 2 })], fillet(1))
    ).toThrow(SolidBooleanError)
    const v = extrusionBrep(
      {
        axes: { x: X, y: Z, z: scale3(Y, -1) },
        elevation: 0,
        faces: [
          {
            loops: [
              [
                [0, 2, 0, 0.5],
                [0, 0.5, 5, -1],
                [5, -1, 10, 0.5],
                [10, 0.5, 10, 2],
                [10, 2, 0, 2],
              ].map(([x0, y0, x1, y1]) => ({
                kind: "line" as const,
                start: { x: x0, y: y0 },
                end: { x: x1, y: y1 },
              })),
            ],
          },
        ],
      },
      scale3(Y, 10)
    )!
    expect(brepVolume(v)).toBeCloseTo(225, 9)
    expect(() =>
      brepEdgesBlended(v, [edgeAt(v, { x: 5, y: 0, z: 2 })], fillet(1.8))
    ).toThrow(new SolidBooleanError("unsupported"))
  })

  it("rolls the ball over a disk's other rim, and outside over a step's or a boss's top edge (f13)", () => {
    // MPDUMP's, each volume to the last digit: a torus through the bottom
    // rim, tangent to the top, the side gone.
    const disk = roundBrep({ x: 0, y: 0, z: 0 }, Z, X, 5, 5, 2, 1)
    const rim = edgeNear(disk, { x: -5, y: 0, z: 2 })
    const thin = blended(disk, [rim], fillet(2.5))
    expect(brepVolume(thin)).toBeCloseTo(122.6779553441136, 9)
    expect(counts(thin)).toEqual({ v: 2, e: 2, f: 3 })
    const ring = thin.faces.find((f) => f.surface.kind === "torus")!
    expect(ring.surface).toMatchObject({ minorRadius: 2.5 })
    expect(ring.surface).toMatchObject({
      majorRadius: expect.closeTo(5 - Math.sqrt(6), 12),
      center: { z: expect.closeTo(-0.5, 12) },
    })
    // As wide as the side: the same, the torus meeting the bottom square.
    const flush = blended(disk, [rim], fillet(2))
    expect(brepVolume(flush)).toBeCloseTo(132.521454990298, 9)
    expect(counts(flush)).toEqual({ v: 2, e: 2, f: 3 })
    // A step's foot under a riser 1 high: the ball outside, through the
    // riser's top edge, the riser gone.
    const step = brepBoolean(
      "union",
      box(40, 0, 0, 10, 10, 2),
      box(40, 0, 0, 4, 10, 3)
    )!
    const foot = blended(
      step,
      [edgeNear(step, { x: 44, y: 5, z: 2 })],
      fillet(2)
    )
    expect(brepVolume(foot)).toBeCloseTo(245.0368110896012, 9)
    expect(counts(foot)).toEqual({ v: 12, e: 18, f: 8 })
    const cove = foot.faces.find((f) => f.surface.kind === "cylinder")!
    expect((cove.surface as { origin: Vec3 }).origin).toMatchObject({
      x: expect.closeTo(44 + Math.sqrt(3), 12),
      z: expect.closeTo(4, 12),
    })
    // A boss's foot the same, a torus.
    const boss = brepBoolean(
      "union",
      box(60, -10, 0, 20, 20, 2),
      roundBrep({ x: 70, y: 0, z: 2 }, Z, X, 3, 3, 1, 1)
    )!
    const base = blended(
      boss,
      [edgeNear(boss, { x: 67, y: 0, z: 2 })],
      fillet(2)
    )
    expect(brepVolume(base)).toBeCloseTo(839.0611677587342, 9)
    expect(counts(base)).toEqual({ v: 10, e: 14, f: 8 })
    expect(kinds(base).filter((k) => k !== "plane")).toEqual(["torus"])
  })

  it("rolls the ball over a half disk's lower rim, its torus the whole circle's cut by the faces at the arc's ends (f17, f18)", () => {
    // MPDUMP's, each volume to the last digit and with its faces: f13's torus
    // through the lower rim, the side gone, cut at the arc's ends; through
    // the axis by the section (a half disk's is f13's half, a quarter's and
    // three quarters' in proportion), off it by ACIS's NurbCurve3d.
    const half = (x: number, r: number, h: number, y = 0) =>
      brepSliced(roundBrep({ x, y: 0, z: 0 }, Z, X, r, r, h, 1), {
        origin: { x, y, z: 0 },
        normal: { x: 0, y: -1, z: 0 },
      }).back!
    const top = (x: number) => ({ x, y: 5, z: 2 })
    const cases: [Brep, Vec3, number, number, number][] = [
      [half(0, 5, 2), top(0), 2.5, 122.6779553441136 / 2, 4],
      [half(20, 5, 2), top(20), 2, 66.26072749514898, 4],
      [half(0, 5, 2), top(0), 2.1, 65.1375568851829, 4],
      [half(20, 5, 2), top(20), 3, 57.61793701345872, 4],
      [half(40, 5, 2), top(40), 4, 52.063273492385434, 4],
      [
        brepSliced(half(60, 5, 2), {
          origin: { x: 60, y: 0, z: 0 },
          normal: { x: -1, y: 0, z: 0 },
        }).back!,
        { x: 60 + 5 * Math.SQRT1_2, y: 5 * Math.SQRT1_2, z: 2 },
        2.5,
        30.669488836028364,
        5,
      ],
      [
        brepBoolean(
          "subtract",
          roundBrep({ x: 80, y: 0, z: 0 }, Z, X, 5, 5, 2, 1),
          box(80, -6, -1, 6, 6, 4)
        )!,
        { x: 80 - 5 * Math.SQRT1_2, y: 5 * Math.SQRT1_2, z: 2 },
        2.5,
        92.00846650808509,
        5,
      ],
    ]
    for (const [solid, pick, r, volume, faces] of cases) {
      const out = blended(solid, [edgeNear(solid, pick)], fillet(r))
      expect(brepVolume(out)).toBeCloseTo(volume, 9)
      expect(counts(out).f).toBe(faces)
      expect(kinds(out).filter((k) => k !== "plane")).toEqual(["torus"])
    }
    // A chord 1 off the axis: the torus' ends on it fitted, AcBr's volume
    // to 1e-9 (MASSPROP's 43.9567).
    const d = half(40, 5, 2, 1)
    const off = blended(d, [edgeNear(d, top(40))], fillet(2.5))
    expect(brepVolume(off)).toBeCloseTo(43.95900653521131, 8)
    expect(counts(off)).toEqual({ v: 4, e: 6, f: 4 })
    expect(off.edges.filter((e) => e.curve.kind === "spline")).toHaveLength(2)
    // In a corner, a half boss 1 high on a half plate: the ball outside
    // through the boss's top rim, the flat side grown over its section.
    const step = brepBoolean("union", half(140, 10, 2), half(140, 5, 3))!
    const foot = blended(step, [edgeNear(step, top(140))], fillet(2))
    expect(brepVolume(foot)).toBeCloseTo(361.9873122103895, 9)
    expect(counts(foot)).toEqual({ v: 8, e: 12, f: 6 })
  })

  it("meets the next fillet at a corner in an ellipse (f03, f06)", () => {
    const b = box(0, 0, 0, 10, 10, 10)
    const top = [
      { x: 5, y: 0, z: 10 },
      { x: 10, y: 5, z: 10 },
      { x: 5, y: 10, z: 10 },
      { x: 0, y: 5, z: 10 },
    ].map((p) => edgeAt(b, p))
    const loop = blended(b, top, fillet(1))
    expect(brepVolume(loop)).toBeCloseTo(991.7994, 4)
    expect(counts(loop)).toEqual({ v: 12, e: 20, f: 10 })
    expect(loop.edges.filter((e) => e.curve.kind === "ellipse")).toHaveLength(4)
    const two = blended(b, top.slice(0, 2), fillet(2))
    expect(brepVolume(two)).toBeCloseTo(983.5988, 4)
    expect(counts(two)).toEqual({ v: 11, e: 17, f: 8 })
  })

  it("rounds three edges at a corner with a sphere (f06)", () => {
    const b = box(20, 0, 0, 10, 10, 10)
    const out = blended(
      b,
      [
        edgeAt(b, { x: 25, y: 0, z: 10 }),
        edgeAt(b, { x: 30, y: 5, z: 10 }),
        edgeAt(b, { x: 30, y: 0, z: 5 }),
      ],
      fillet(2)
    )
    expect(brepVolume(out)).toBeCloseTo(975.587, 3)
    expect(counts(out)).toEqual({ v: 13, e: 21, f: 10 })
    expect(out.faces.some((f) => f.surface.kind === "sphere")).toBe(true)
  })
})

describe("a fillet round a circle", () => {
  it("rounds a cylinder's rim, a hole's and a boss's foot with tori (f04)", () => {
    const cylinder = roundBrep({ x: 0, y: 0, z: 0 }, Z, X, 5, 5, 10, 1)
    const rim = blended(
      cylinder,
      [edgeThrough(cylinder, { x: 5, y: 0, z: 10 })],
      fillet(1)
    )
    expect(brepVolume(rim)).toBeCloseTo(778.9574, 4)
    expect(counts(rim)).toEqual({ v: 3, e: 3, f: 4 })

    const drilled = brepBoolean(
      "subtract",
      box(20, -10, 0, 20, 20, 5),
      roundBrep({ x: 30, y: 0, z: -1 }, Z, X, 4, 4, 7, 1)
    )!
    const hole = blended(
      drilled,
      [edgeThrough(drilled, { x: 34, y: 0, z: 5 })],
      fillet(1)
    )
    expect(brepVolume(hole)).toBeCloseTo(1742.9779, 4)

    const bossed = brepBoolean(
      "union",
      box(50, -10, 0, 20, 20, 5),
      roundBrep({ x: 60, y: 0, z: 5 }, Z, X, 4, 4, 5, 1)
    )!
    const foot = blended(
      bossed,
      [edgeThrough(bossed, { x: 64, y: 0, z: 5 })],
      fillet(1)
    )
    expect(brepVolume(foot)).toBeCloseTo(2257.0221, 4)
  })

  it("runs a chain of tangent edges round a rounded block (f02)", () => {
    const b = roundedBlock(20, 10, 2, 5)
    const top = b.edges
      .map((e, i) => ({ e, i }))
      .filter(
        ({ e }) =>
          Math.abs(b.vertices[e.start].z - 5) < 1e-9 &&
          Math.abs(b.vertices[e.end].z - 5) < 1e-9
      )
      .map(({ i }) => i)
    expect(top).toHaveLength(8)
    const out = blended(b, top, fillet(1))
    expect(brepVolume(out)).toBeCloseTo(970.9937916034522, 6)
    expect(counts(out)).toEqual({ v: 24, e: 40, f: 18 })
  })
})

describe("a chamfer", () => {
  it("bevels a box's edge, its first distance along the base face (chamferedge/c02)", () => {
    const b = box(0, 0, 0, 10, 10, 10)
    const edge = edgeAt(b, { x: 5, y: 0, z: 10 })
    const front = b.faces.findIndex(
      (f) => f.surface.kind === "plane" && f.surface.normal.y === -1
    )
    const out = blended(b, [edge], {
      kind: "chamfer",
      base: front,
      distance1: 1,
      distance2: 3,
    })
    expect(brepVolume(out)).toBeCloseTo(985, 9)
    expect(counts(out)).toEqual({ v: 10, e: 15, f: 7 })
    expect(centroid(out).z).toBeCloseTo(4.928934010152284, 9)
  })

  it("bevels three edges of a face, meeting at its corners (c01)", () => {
    const b = box(0, 0, 0, 10, 10, 10)
    const top = b.faces.findIndex(
      (f) => f.surface.kind === "plane" && f.surface.normal.z === 1
    )
    const out = blended(
      b,
      [
        edgeAt(b, { x: 5, y: 0, z: 10 }),
        edgeAt(b, { x: 10, y: 5, z: 10 }),
        edgeAt(b, { x: 0, y: 5, z: 10 }),
      ],
      { kind: "chamfer", base: top, distance1: 1, distance2: 3 }
    )
    expect(brepVolume(out)).toBeCloseTo(957, 9)
    expect(counts(out)).toEqual({ v: 12, e: 19, f: 9 })
  })

  it("bevels a rim and a hole's edge into cones (c03)", () => {
    const cylinder = roundBrep({ x: 0, y: 0, z: 0 }, Z, X, 5, 5, 10, 1)
    const top = cylinder.faces.findIndex(
      (f) => f.surface.kind === "plane" && f.surface.normal.z === 1
    )
    const out = blended(
      cylinder,
      [edgeThrough(cylinder, { x: 5, y: 0, z: 10 })],
      {
        kind: "chamfer",
        base: top,
        distance1: 1,
        distance2: 2,
      }
    )
    expect(brepVolume(out)).toBeCloseTo(756.0766, 4)
    expect(out.faces[0].surface.kind).toBe("cone")

    const drilled = brepBoolean(
      "subtract",
      box(20, -10, 0, 20, 20, 5),
      roundBrep({ x: 30, y: 0, z: -1 }, Z, X, 4, 4, 7, 1)
    )!
    const face = drilled.faces.findIndex(
      (f) =>
        f.surface.kind === "plane" &&
        f.surface.normal.z === 1 &&
        Math.abs(f.surface.origin.z - 5) < 1e-9
    )
    const hole = blended(
      drilled,
      [edgeThrough(drilled, { x: 34, y: 0, z: 5 })],
      {
        kind: "chamfer",
        base: face,
        distance1: 1,
        distance2: 2,
      }
    )
    expect(brepVolume(hole)).toBeCloseTo(1721.4455, 4)
  })

  it("refuses distances past a face beside the edge (c04)", () => {
    const b = box(0, 0, 0, 10, 10, 2)
    const front = b.faces.findIndex(
      (f) => f.surface.kind === "plane" && f.surface.normal.y === -1
    )
    expect(() =>
      brepEdgesBlended(b, [edgeAt(b, { x: 5, y: 0, z: 2 })], {
        kind: "chamfer",
        base: front,
        distance1: 3,
        distance2: 1,
      })
    ).toThrow(SolidBooleanError)
  })
})

describe("a concave edge", () => {
  it("fills the inside corner of an L, the volume growing by the section", () => {
    const l = brepBoolean(
      "union",
      box(0, 0, 0, 10, 10, 2),
      box(0, 0, 0, 2, 10, 10)
    )!
    const edge = edgeAt(l, { x: 2, y: 5, z: 2 })
    const out = blended(l, [edge], fillet(1))
    expect(brepVolume(out) - brepVolume(l)).toBeCloseTo(
      (1 - Math.PI / 4) * 10,
      9
    )
    const top = l.faces.findIndex(
      (f) =>
        f.surface.kind === "plane" &&
        f.surface.normal.z === 1 &&
        Math.abs(f.surface.origin.z - 2) < 1e-9
    )
    const bevel = blended(l, [edge], {
      kind: "chamfer",
      base: top,
      distance1: 1,
      distance2: 3,
    })
    expect(brepVolume(bevel) - brepVolume(l)).toBeCloseTo(1.5 * 10, 9)
  })
})

/** The edge passing nearest `p`, read on 256 points of each. */
function edgeNear(b: Brep, p: Vec3): number {
  let best = -1
  let nearest = Infinity
  b.edges.forEach((e, i) => {
    const t = edgeTrace(b, e)
    for (let k = 0; k <= 256; k++) {
      const d = length3(sub3(t.point(t.t0 + ((t.t1 - t.t0) * k) / 256), p))
      if (d < nearest) [nearest, best] = [d, i]
    }
  })
  return best
}

const kinds = (b: Brep) => b.faces.map((f) => f.surface.kind).sort()

/**
 * filletedge/f14's bar 1.5 across rising 1 in 2 out of a box's side, and
 * f15's 2 across at 0.1 rad laid along a box: where each meets the top, an
 * ellipse's arc ending on the box's sides, the edge each probe picks.
 */
function slantedBars(): { solid: Brep; edge: number }[] {
  const steep = normalize3({ x: 2, y: 0, z: 1 })!
  const flat = { x: Math.cos(0.1), y: 0, z: Math.sin(0.1) }
  const solids = [
    brepBoolean(
      "union",
      box(0, 0, 0, 20, 10, 5),
      roundBrep({ x: 8, y: 5, z: 0 }, steep, Y, 1.5, 1.5, Math.sqrt(320), 1)
    )!,
    brepBoolean(
      "union",
      box(0, 0, 0, 10, 10, 5),
      roundBrep({ x: -1, y: 5, z: 5 - 6 * flat.z }, flat, Y, 2, 2, 12, 1)
    )!,
  ]
  const picks = [
    { x: 18 - Math.sqrt(320) * 0.1875, y: 5, z: 5 },
    { x: 5.0009796149794825, y: 3.000002387498919, z: 5 },
  ]
  return solids.map((solid, i) => ({ solid, edge: edgeNear(solid, picks[i]) }))
}

/**
 * filletedge/f12's and chamferedge/c12's cylinders 5 across and 10 high,
 * each top rim an arc ending on a face across off its axis: a notch 2 across
 * down its side, a groove 2 across over its top, a cut 3 from its axis.
 */
function rimsEndingAcross(): { solid: Brep; rim: number }[] {
  const post = (x: number) => roundBrep({ x, y: 0, z: 0 }, Z, X, 5, 5, 10, 1)
  const solids = [
    brepBoolean(
      "subtract",
      post(0),
      roundBrep({ x: 5, y: 0, z: 0 }, Z, X, 2, 2, 10, 1)
    )!,
    brepBoolean(
      "subtract",
      post(20),
      roundBrep({ x: 24, y: -6, z: 10 }, Y, X, 2, 2, 12, 1)
    )!,
    brepSliced(post(40), { origin: { x: 43, y: 0, z: 0 }, normal: X }).back!,
  ]
  return solids.map((solid, i) => ({
    solid,
    rim: edgeNear(solid, { x: 20 * i - 5, y: 0, z: 10 }),
  }))
}

describe("a fillet beside a curved face", () => {
  it("rolls round a circle between faces about its axis in a torus (filletedge/f09)", () => {
    const ball = brepBoolean(
      "union",
      sphereBrep({ x: 0, y: 0, z: 0 }, Z, X, 5),
      roundBrep({ x: 0, y: 0, z: 0 }, Z, X, 2, 2, 8, 1)
    )!
    const neck = blended(
      ball,
      [edgeNear(ball, { x: 2, y: 0, z: Math.sqrt(21) })],
      fillet(1)
    )
    expect(brepVolume(neck)).toBeCloseTo(564.6752739282799, 9)
    expect(counts(neck)).toEqual({ v: 3, e: 3, f: 4 })
    const torus = neck.faces.find((f) => f.surface.kind === "torus")!.surface
    expect(torus).toMatchObject({ majorRadius: 3, minorRadius: 1 })
    expect((torus as { center: Vec3 }).center.z).toBeCloseTo(Math.sqrt(27), 12)

    // A frustum's top meets a cylinder, its foot the ground: concave above,
    // convex below.
    let shaft = brepBoolean(
      "union",
      roundBrep({ x: 20, y: 0, z: 0 }, Z, X, 4, 4, 3, 0.5),
      roundBrep({ x: 20, y: 0, z: 3 }, Z, X, 2, 2, 5, 1)
    )!
    shaft = blended(
      shaft,
      [edgeNear(shaft, { x: 22, y: 0, z: 3 })],
      fillet(0.5)
    )
    shaft = blended(
      shaft,
      [edgeNear(shaft, { x: 24, y: 0, z: 0 })],
      fillet(0.5)
    )
    expect(brepVolume(shaft)).toBeCloseTo(146.31360403084363, 9)
    expect(counts(shaft)).toEqual({ v: 5, e: 5, f: 6 })
  })

  it("rolls along a groove's edge in a cylinder, its ends arcs in the faces across (f10)", () => {
    // The console's groove ends in the box's faces; here it passes them,
    // the same solid (the kernel refuses a cylinder's cap lying on a face
    // its axis lies in).
    const grooved = brepBoolean(
      "subtract",
      box(0, 0, 0, 10, 10, 5),
      roundBrep({ x: -1, y: 5, z: 5 }, X, Y, 2, 2, 12, 1)
    )!
    const lip = blended(
      grooved,
      [edgeNear(grooved, { x: 5, y: 3, z: 5 })],
      fillet(0.5)
    )
    expect(brepVolume(lip)).toBeCloseTo(436.7833789945585, 9)
    expect(counts(lip)).toEqual({ v: 14, e: 21, f: 9 })

    const ridged = brepBoolean(
      "union",
      box(20, 0, 0, 10, 10, 5),
      roundBrep({ x: 20, y: 5, z: 5 }, X, Y, 2, 2, 10, 1)
    )!
    const foot = blended(
      ridged,
      [edgeNear(ridged, { x: 25, y: 3, z: 5 })],
      fillet(0.5)
    )
    expect(brepVolume(foot)).toBeCloseTo(563.2166210054414, 9)
    expect(counts(foot)).toEqual({ v: 14, e: 21, f: 9 })
    const round = foot.faces.filter((f) => f.surface.kind === "cylinder")
    expect(round.map((f) => f.surface)).toContainEqual(
      expect.objectContaining({ radius: 0.5 })
    )
  })

  it("rolls round a slanted cut's ellipse, a NurbSurface cut across at its start (f11)", () => {
    const cut = brepSliced(roundBrep({ x: 0, y: 0, z: 0 }, Z, X, 3, 3, 10, 1), {
      origin: { x: 0, y: 0, z: 6 },
      normal: { x: -Math.SQRT1_2, y: 0, z: Math.SQRT1_2 },
    }).back!
    const out = blended(cut, [edgeNear(cut, { x: 3, y: 0, z: 9 })], fillet(0.5))
    // ACIS's own fit: 2.8e-7 from it, which the area shares to the seventh digit.
    expect(brepVolume(out)).toBeCloseTo(167.5493090494819, 6)
    expect(kinds(out)).toEqual(["cylinder", "nurbs", "plane", "plane"])
    expect(counts(out)).toEqual({ v: 3, e: 4, f: 4 })
    const ring = out.faces.find((f) => f.surface.kind === "nurbs")!
    const [seam] = ring.loops[0].filter(
      (c, i, all) => all.findIndex((d) => d.edge === c.edge) !== i
    )
    expect(out.edges[seam.edge].curve.kind).toBe("circle")
    expect(brepOpening(out)).toBeLessThan(1e-12)
    expect(
      faceRegionMeasures(out, ring, { x: 0, y: 0, z: 0 }, "area").area
    ).toBeCloseTo(16.572678, 6)
  })

  // The volumes: the cut solid's less the wedge the ball leaves, integrated
  // in the planes square to the curve its centre runs along (the offsets'
  // meeting, an ellipse), `|c′| ∫ ((R² − r²) / 2 − κ·d (R³ − r³) / 3) dφ dθ`
  // with R the nearer of the two faces along `d` from the centre: no fit in
  // it, and AcBr's of filletedge/f21 to its last digit (280.7317318500151;
  // MASSPROP's 280.7317). The fillets here lie within their fit of them, a
  // quarter of the tolerance over a face of 19.
  it("rolls round a cut so steep the ball's centre passes the ellipse's centre of curvature, each ball over the edge's point", () => {
    // WHY: 280.7513, or 280.7452 turned, and 207.461 on the frustum: in the
    // plane square to the edge the ball ran back along its curve round the
    // sharp tip (1.63 from an edge that turns in 1.09), and the net was
    // fitted through sections out of order (`ballOver`).
    const steep = { x: -Math.sin(1.2), y: 0, z: -Math.cos(1.2) }
    const cutOf = (bar: Brep) =>
      brepSliced(bar, { origin: { x: 0, y: 0, z: 10 }, normal: steep }).front!
    const tip = { x: 3, y: 0, z: 10 - 3 * Math.tan(1.2) }
    const bar = cutOf(roundBrep({ x: 0, y: 0, z: 0 }, Z, X, 3, 3, 20, 1))
    const round = blended(bar, [edgeNear(bar, tip)], fillet(0.3))
    expect(brepVolume(round)).toBeCloseTo(280.73173185001514, 6)
    expect(kinds(round)).toEqual(["cylinder", "nurbs", "plane", "plane"])
    expect(brepOpening(round)).toBeLessThan(1e-12)
    // Wider, which no ball square to the edge was found for: refused.
    const wide = blended(bar, [edgeNear(bar, tip)], fillet(0.5))
    expect(brepVolume(wide)).toBeCloseTo(277.20414871672534, 6)
    // The frustum of the coverage's note, its apex 40 up.
    const frustum = cutOf(roundBrep({ x: 0, y: 0, z: 0 }, Z, X, 3, 3, 20, 0.5))
    const low = {
      x: 3 * (1 - 2.829361055818983 / 40),
      y: 0,
      z: 2.829361055818983,
    }
    const cone = blended(frustum, [edgeNear(frustum, low)], fillet(0.3))
    expect(brepVolume(cone)).toBeCloseTo(207.51489661593587, 6)
  }, 90_000)

  it("measures that fillet the same 1e5 from the origin, its contact curves the rows of its net within the coordinates' rounding", () => {
    // WHY: −1e106. A contact curve is its NURBS's own row at `v` 0, and
    // 1e5 out the rounding of its points moves the `v` read back from them
    // by 2e-9 where the face is 0.02 wide: read as no row, it was measured
    // as the meeting of two surfaces tangent all along it (`mapStretch`).
    const at = { x: 1e5, y: -7e4, z: 4e4 }
    const steep = { x: -Math.sin(1.2), y: 0, z: -Math.cos(1.2) }
    const bar = brepSliced(roundBrep(at, Z, X, 3, 3, 20, 1), {
      origin: { x: at.x, y: at.y, z: at.z + 10 },
      normal: steep,
    }).front!
    const tip = { x: at.x + 3, y: at.y, z: at.z + 10 - 3 * Math.tan(1.2) }
    const round = blended(bar, [edgeNear(bar, tip)], fillet(0.3))
    // The tolerance is a hundred times the origin's there, and the fit with it.
    expect(brepVolume(round)).toBeCloseTo(280.73173185001514, 4)
  }, 90_000)

  it("measures a filleted solid the same mirrored, its contact curves read as its net's rows the other way along", () => {
    // WHY: 7.7e51. A reflection turns the net's `u` and leaves the edge its
    // parameter (`brepMapped`): the row read at the same parameter was not
    // the edge, and it was sought on the surface again (`boundaryRow`).
    const steep = { x: -Math.sin(0.9), y: 0, z: -Math.cos(0.9) }
    const bar = brepSliced(roundBrep({ x: 0, y: 0, z: 0 }, Z, X, 3, 3, 20, 1), {
      origin: { x: 0, y: 0, z: 10 },
      normal: steep,
    }).front!
    const tip = { x: 3, y: 0, z: 10 - 3 * Math.tan(0.9) }
    const round = blended(bar, [edgeNear(bar, tip)], fillet(0.5))
    const flip = (p: Vec3) => ({ x: p.x, y: -p.y, z: p.z })
    const mirrored = brepMapped(round, flip, flip, true)
    expect(brepVolume(mirrored)).toBeCloseTo(brepVolume(round), 9)
    expect(brepOpening(mirrored)).toBeLessThan(1e-12)
  }, 90_000)

  it("rolls round where a boss meets a cylinder (f08)", () => {
    const tee = brepBoolean(
      "union",
      roundBrep({ x: -10, y: 0, z: 0 }, X, Y, 5, 5, 20, 1),
      roundBrep({ x: 0, y: 0, z: 0 }, Z, X, 2, 2, 8, 1)
    )!
    const out = blended(tee, [edgeNear(tee, { x: 2, y: 0, z: 5 })], fillet(1))
    // AutoCAD's B-rep 1611.52208172 (AcBr's GetVolume); MASSPROP says
    // 1611.5223, ACIS's measure of it.
    expect(brepVolume(out)).toBeCloseTo(1611.5220817223428, 6)
    expect(kinds(out)).toEqual([
      "cylinder",
      "cylinder",
      "nurbs",
      "plane",
      "plane",
      "plane",
    ])
    expect(counts(out)).toEqual({ v: 5, e: 6, f: 6 })
    expect(brepOpening(out)).toBeLessThan(1e-12)
    const { centroid } = solidInertia(brepMoments(out))
    expect(centroid.z).toBeCloseTo(0.16138859568060124, 5)
  })

  it("ends a rim's fillet on a face across off its axis, where its torus crosses it (f12)", () => {
    // Each volume as AutoCAD's B-rep measures it (AcBr's GetVolume, to 5e-8);
    // MASSPROP says 722.3134, 749.3442 and 668.9716, ACIS's measure of it.
    const cases = rimsEndingAcross()
    const volumes = [722.3163297209296, 749.3398567796518, 668.9609133868476]
    cases.forEach(({ solid, rim }, i) => {
      const out = blended(solid, [rim], fillet(1))
      expect(brepVolume(out)).toBeCloseTo(volumes[i], 6)
      expect(kinds(out).filter((k) => k === "torus")).toHaveLength(1)
      // The torus' end on the face across, ACIS's NurbCurve3d.
      const ends = out.edges.filter(
        (e, k) =>
          e.curve.kind === "spline" &&
          out.faces.some(
            (f) =>
              f.surface.kind === "torus" && f.loops[0].some((c) => c.edge === k)
          )
      )
      expect(ends).toHaveLength(2)
      expect(brepOpening(out)).toBeLessThan(1e-12)
    })
  })

  // WHY 90 s: measuring a run's NURBS face (Green by columns) takes some
  // 4 s alone, several times that under the gate's coverage and workers.
  it("rolls along a slanted bar's ellipse on a box's top and past its ends, cut off by the faces across (f14, f15)", () => {
    // AcBr's volumes, to 2e-8; MASSPROP's 1052.9221 and 588.1697. The
    // faces across grow over the fillet's ends, the bar's arcs with them.
    const volumes = [1052.922140347543, 588.1697072731974]
    const areas = [6.770037683947879, 6.856212063570681]
    slantedBars().forEach(({ solid, edge }, i) => {
      const out = blended(solid, [edge], fillet(0.5))
      expect(brepVolume(out)).toBeCloseTo(volumes[i], 7)
      expect(counts(out).f).toBe(11)
      const round = out.faces.find((f) => f.surface.kind === "nurbs")!
      expect(
        faceRegionMeasures(out, round, { x: 0, y: 0, z: 0 }, "area").area
      ).toBeCloseTo(areas[i], 7)
      // Cut off on the box's sides by ACIS's NurbCurve3d; along, its curves
      // on the top and the bar (ACIS's ellipses, fitted here).
      expect(round.loops[0]).toHaveLength(4)
      const cuts = round.loops[0].filter((c) =>
        out.faces.some(
          (f) =>
            f.surface.kind === "plane" &&
            Math.abs(f.surface.normal.z) < 1e-9 &&
            f.loops.some((l) => l.some((d) => d.edge === c.edge))
        )
      )
      expect(cuts.map((c) => out.edges[c.edge].curve.kind)).toEqual([
        "spline",
        "spline",
      ])
      expect(brepOpening(out)).toBeLessThan(1e-10)
    })
  }, 90_000)

  it("rounds and bevels the lip of a slanted groove the same way, convex (f16)", () => {
    const steep = normalize3({ x: 2, y: 0, z: 1 })!
    const groove = brepBoolean(
      "subtract",
      box(0, 0, 0, 20, 10, 5),
      roundBrep({ x: 8, y: 5, z: 0 }, steep, Y, 1.5, 1.5, Math.sqrt(320), 1)
    )!
    const lip = edgeNear(groove, {
      x: 18 - Math.sqrt(320) * 0.1875,
      y: 5,
      z: 5,
    })
    // AcBr's volumes, to 3e-8; MASSPROP's 923.8465 and 924.7973.
    const round = blended(groove, [lip], fillet(0.5))
    expect(brepVolume(round)).toBeCloseTo(923.8465268705946, 7)
    expect(counts(round).f).toBe(9)
    const bevel = blended(groove, [lip], {
      kind: "chamfer",
      base: edgeFaces(groove, lip)[0],
      distance1: 0.5,
      distance2: 0.5,
    })
    // WHY within 5e-10 of it, the bar every volume is held to, not 7
    // digits: AcBr's figure is the bevel's own (fitted five, twenty-five
    // and a hundred and twenty-five times closer the volume runs to
    // 924.79734528656, 4e-10 from it), and what moves is this fit, the ruled
    // face within a quarter of the tolerance of its sections: 1.8e-7 with
    // the last bits of the ellipses it is fitted between (the groove's, in
    // closed form since the 7d-13), as 6e-7 with the edges renumbered (the
    // 7e), of the 2e-6 its area of 8 allows. Seven digits held by chance.
    expect(Math.abs(brepVolume(bevel) - 924.7973452861944)).toBeLessThan(
      5e-10 * 924.7973452861944
    )
    expect(counts(bevel).f).toBe(9)
  }, 90_000)

  it("spans a rim's torus over its own turn, past it only to where its ends lie", () => {
    // A post with a quarter cut away: its rim turns 3π/2, its ends on
    // planes through the axis. Chained along the loops, a sample read a
    // whole turn on once widened the domain past 2π.
    const post = roundBrep({ x: 0, y: 0, z: 0 }, Z, X, 5, 5, 10, 1)
    const cut = brepBoolean("subtract", post, box(0, 0, -1, 10, 10, 12))!
    const rim = cut.edges.findIndex(
      (e) =>
        e.curve.kind === "circle" &&
        e.start !== e.end &&
        Math.abs(e.curve.center.z - 10) < 1e-9
    )
    const out = blended(cut, [rim], fillet(1))
    const ring = out.faces.find((f) => f.surface.kind === "torus")!
    expect(ring.domain!.u[0]).toBeCloseTo(0, 12)
    expect(ring.domain!.u[1]).toBeCloseTo((3 * Math.PI) / 2, 12)
    // f12's notch: a hair past the rim's own ends, never a turn more.
    const [notch] = rimsEndingAcross()
    const torus = blended(notch.solid, [notch.rim], fillet(1)).faces.find(
      (f) => f.surface.kind === "torus"
    )!
    const [u0, u1] = torus.domain!.u
    expect(u1 - u0).toBeLessThan(2 * Math.PI)
  })

  it("refuses a fillet that reaches another feature of its face, or whose ball would cut the face past a narrow one", () => {
    // A disk with an arc of slot 0.5 inside its rim, a quarter round: 0.4
    // clears it, 0.75 reaches into it, which ACIS would cut the fillet by.
    // The slot's arc is no far edge to roll the ball over either.
    const ring = brepBoolean(
      "subtract",
      roundBrep({ x: 0, y: 0, z: 1 }, Z, X, 4.5, 4.5, 2, 1),
      roundBrep({ x: 0, y: 0, z: 0.5 }, Z, X, 3.5, 3.5, 3, 1)
    )!
    const slot = brepBoolean("intersect", ring, box(-10, -10, 0.5, 10, 10, 3))!
    const disk = brepBoolean(
      "subtract",
      roundBrep({ x: 0, y: 0, z: 0 }, Z, X, 5, 5, 2, 1),
      slot
    )!
    const rim = edgeNear(disk, { x: 5, y: 0, z: 2 })
    blended(disk, [rim], fillet(0.4))
    expect(() => brepEdgesBlended(disk, [rim], fillet(0.75))).toThrow(
      new SolidBooleanError("failed")
    )
    // A slot 1 high in a block's side: its floor's inside edge rounded 2
    // would put the ball outside through the slot's ceiling.
    const channel = brepBoolean(
      "subtract",
      box(0, 0, 0, 10, 10, 3),
      box(4, -1, 1, 7, 12, 1)
    )!
    const floor = edgeAt(channel, { x: 4, y: 5, z: 1 })
    expect(() => brepEdgesBlended(channel, [floor], fillet(2))).toThrow(
      new SolidBooleanError("failed")
    )
    blended(channel, [floor], fillet(0.5))
  })

  it("refuses a fillet beside an elliptical hole's wall", () => {
    // Its wall's level is no distance, which the ball is placed by.
    const drilled = brepBoolean(
      "subtract",
      box(-10, -10, 0, 20, 20, 10),
      roundBrep({ x: 0, y: 0, z: -1 }, Z, X, 4, 2, 12, 1)
    )!
    expect(() =>
      brepEdgesBlended(
        drilled,
        [edgeNear(drilled, { x: 4, y: 0, z: 10 })],
        fillet(1)
      )
    ).toThrow(new SolidBooleanError("unsupported"))
  })
})

/** A chamfer of 1 along the face `kind` (ACIS's base there) and 0.5 along the other. */
function bevelled(b: Brep, at: Vec3, kind: string): Brep {
  const edge = edgeNear(b, at)
  const base = edgeFaces(b, edge).find((f) => b.faces[f].surface.kind === kind)
  expect(base, `a ${kind} beside the edge`).toBeDefined()
  return blended(b, [edge], {
    kind: "chamfer",
    base: base!,
    distance1: 1,
    distance2: 0.5,
  })
}

describe("a chamfer beside a curved face", () => {
  it("takes the first distance along the face of the solid combined or cut first, ACIS's base face, either order (c25–c28)", () => {
    // The base face is history, not geometry: the view, the edge's sense,
    // convexity and the faces' kinds all leave it (c25: the same neck seen
    // from the other side); the union's operands swapped swap it (c26,
    // c28), a slice's or a difference's edge takes the solid cut (c27, c09).
    // AcBr's volumes, 1 along the base and 0.25 along the other.
    const ball = sphereBrep({ x: 0, y: 0, z: 0 }, Z, X, 5)
    const neck = roundBrep({ x: 0, y: 0, z: 0 }, Z, X, 2, 2, 8, 1)
    const block = box(40, 0, 0, 10, 10, 5)
    const rod = roundBrep({ x: 40, y: 5, z: 5 }, X, Y, 2, 2, 10, 1)
    const plate = box(20, 0, 0, 10, 10, 2)
    const riser = box(20, 0, 0, 4, 10, 3)
    const cases: [Brep, Brep, Vec3, string, number][] = [
      [
        ball,
        neck,
        { x: 2, y: 0, z: Math.sqrt(21) },
        "sphere",
        565.1948227426176,
      ],
      [
        neck,
        ball,
        { x: 2, y: 0, z: Math.sqrt(21) },
        "cylinder",
        565.3563511196219,
      ],
      [block, rod, { x: 45, y: 3, z: 5 }, "top", 564.0728912146249],
      [rod, block, { x: 45, y: 3, z: 5 }, "cylinder", 563.6174085273211],
      [plate, riser, { x: 24, y: 5, z: 2 }, "top", 241.25],
      [riser, plate, { x: 24, y: 5, z: 2 }, "riser", 241.25],
    ]
    for (const [first, second, at, base, volume] of cases) {
      const solid = brepBoolean("union", first, second)!
      const edge = edgeNear(solid, at)
      const face = chamferBase(solid, [edge])!
      const surface = solid.faces[face].surface
      const kind =
        surface.kind !== "plane"
          ? surface.kind
          : surface.normal.z > 0.5
            ? "top"
            : surface.normal.x > 0.5
              ? "riser"
              : "plane"
      expect(kind).toBe(base)
      const out = blended(solid, [edge], {
        kind: "chamfer",
        base: face,
        distance1: 1,
        distance2: 0.25,
      })
      expect(brepVolume(out)).toBeCloseTo(volume, 8)
    }
    // A box sliced aslant: its front's edge on the cut takes 1 on the front.
    const cut = brepSliced(box(0, 0, 0, 10, 10, 10), {
      origin: { x: 0, y: 0, z: 8 },
      normal: normalize3({ x: -0.2, y: 0, z: 1 })!,
    }).back!
    const slant = edgeNear(cut, { x: 5, y: 0, z: 9 })
    const front = chamferBase(cut, [slant])!
    expect(cut.faces[front].surface).toMatchObject({ normal: { y: -1 } })
    const bevel = blended(cut, [slant], {
      kind: "chamfer",
      base: front,
      distance1: 1,
      distance2: 0.25,
    })
    expect(brepVolume(bevel)).toBeCloseTo(898.7252451216018, 9)
  })

  it("bevels a circle between faces about its axis into a cone, each distance a chord (chamferedge/c08)", () => {
    const ball = brepBoolean(
      "union",
      sphereBrep({ x: 0, y: 0, z: 0 }, Z, X, 5),
      roundBrep({ x: 0, y: 0, z: 0 }, Z, X, 2, 2, 8, 1)
    )!
    const neck = bevelled(ball, { x: 2, y: 0, z: Math.sqrt(21) }, "sphere")
    expect(brepVolume(neck)).toBeCloseTo(566.763465144371, 8)
    expect(kinds(neck)).toEqual(["cone", "cylinder", "plane", "sphere"])

    let shaft = brepBoolean(
      "union",
      roundBrep({ x: 20, y: 0, z: 0 }, Z, X, 4, 4, 3, 0.5),
      roundBrep({ x: 20, y: 0, z: 3 }, Z, X, 2, 2, 5, 1)
    )!
    shaft = bevelled(shaft, { x: 22, y: 0, z: 3 }, "cone")
    shaft = bevelled(shaft, { x: 24, y: 0, z: 0 }, "plane")
    expect(brepVolume(shaft)).toBeCloseTo(148.02876156708848, 9)
  })

  it("bevels a groove's lip and a ridge's foot into planes, the chord across the cylinder (c09)", () => {
    const grooved = brepBoolean(
      "subtract",
      box(0, 0, 0, 10, 10, 5),
      roundBrep({ x: -1, y: 5, z: 5 }, X, Y, 2, 2, 12, 1)
    )!
    const lip = bevelled(grooved, { x: 5, y: 3, z: 5 }, "plane")
    expect(brepVolume(lip)).toBeCloseTo(434.74008461255994, 9)
    // MPDUMP's 11.726039, √1.375: the arc's 0.5 would make it 11.718.
    const flat = lip.faces.filter((f) => f.surface.kind === "plane")
    expect(flat).toHaveLength(8)

    const ridged = brepBoolean(
      "union",
      box(20, 0, 0, 10, 10, 5),
      roundBrep({ x: 20, y: 5, z: 5 }, X, Y, 2, 2, 10, 1)
    )!
    const foot = bevelled(ridged, { x: 25, y: 3, z: 5 }, "plane")
    expect(brepVolume(foot)).toBeCloseTo(565.2599153874401, 9)
  })

  it("bevels a slanted cut's ellipse and where a boss meets a cylinder with a ruled NurbSurface (c10, c11)", () => {
    const cut = brepSliced(roundBrep({ x: 0, y: 0, z: 0 }, Z, X, 3, 3, 10, 1), {
      origin: { x: 0, y: 0, z: 6 },
      normal: { x: -Math.SQRT1_2, y: 0, z: Math.SQRT1_2 },
    }).back!
    const slant = bevelled(cut, { x: 3, y: 0, z: 9 }, "cylinder")
    expect(brepVolume(slant)).toBeCloseTo(164.68877858532588, 5)
    expect(kinds(slant)).toEqual(["cylinder", "nurbs", "plane", "plane"])
    const ring = slant.faces.find((f) => f.surface.kind === "nurbs")!
    const seam = ring.loops[0].find(
      (c, i, all) => all.findIndex((d) => d.edge === c.edge) !== i
    )!
    expect(slant.edges[seam.edge].curve.kind).toBe("line")

    const tee = brepBoolean(
      "union",
      roundBrep({ x: -10, y: 0, z: 0 }, X, Y, 5, 5, 20, 1),
      roundBrep({ x: 0, y: 0, z: 0 }, Z, X, 2, 2, 8, 1)
    )!
    const edge = edgeNear(tee, { x: 2, y: 0, z: 5 })
    const big = edgeFaces(tee, edge).find((f) => {
      const s = tee.faces[f].surface
      return s.kind === "cylinder" && s.radius === 5
    })!
    const bevel = blended(tee, [edge], {
      kind: "chamfer",
      base: big,
      distance1: 1,
      distance2: 0.5,
    })
    // Each face's area as MPDUMP's to the seventh digit (19.327205,
    // 599.629026, 33.942227), and the volume AutoCAD's B-rep's (AcBr's
    // GetVolume, 1613.16703696); MASSPROP says 1613.1227, ACIS's measure.
    expect(brepVolume(bevel)).toBeCloseTo(1613.1670369623123, 6)
    expect(brepOpening(bevel)).toBeLessThan(1e-11)
  })

  it("bevels a slanted bar's ellipse on a box's top with a ruled NurbSurface cut off by the faces across (c13, c14)", () => {
    // AcBr's volumes, to 5e-7, MASSPROP's the same; the bevel's area as
    // MPDUMP's to the seventh digit.
    const volumes = [1053.7391505628286, 588.9442405068876]
    const areas = [9.855736992988211, 7.47279060218237]
    slantedBars().forEach(({ solid, edge }, i) => {
      const out = blended(solid, [edge], {
        kind: "chamfer",
        base: edgeFaces(solid, edge)[0],
        distance1: 0.5,
        distance2: 0.5,
      })
      expect(brepVolume(out)).toBeCloseTo(volumes[i], 6)
      expect(counts(out).f).toBe(11)
      const bevel = out.faces.find((f) => f.surface.kind === "nurbs")!
      expect(
        faceRegionMeasures(out, bevel, { x: 0, y: 0, z: 0 }, "area").area
      ).toBeCloseTo(areas[i], 6)
      expect(brepOpening(out)).toBeLessThan(1e-8)
    })
  }, 90_000)

  it("ends a rim's chamfer on a face across off its axis, where its cone crosses it (c12)", () => {
    // AcBr's volumes, to 5e-9; MASSPROP's 715.1676 and 744.0162 the
    // notch's and the groove's.
    const volumes = [715.1651303755963, 744.0109792557795, 662.9817715647706]
    rimsEndingAcross().forEach(({ solid, rim }, i) => {
      const out = blended(solid, [rim], {
        kind: "chamfer",
        base: edgeFaces(solid, rim)[0],
        distance1: 1,
        distance2: 1,
      })
      expect(brepVolume(out)).toBeCloseTo(volumes[i], 7)
      expect(kinds(out).filter((k) => k === "cone")).toHaveLength(1)
      expect(brepOpening(out)).toBeLessThan(1e-9)
    })
  })
})

describe("any box's edge blended", () => {
  it("closes, keeps Euler's count and loses exactly the corner's section along it", () => {
    fc.assert(
      fc.property(
        fc.tuple(
          fc.double({ min: 1, max: 20, noNaN: true }),
          fc.double({ min: 1, max: 20, noNaN: true }),
          fc.double({ min: 1, max: 20, noNaN: true })
        ),
        fc.double({ min: -Math.PI, max: Math.PI, noNaN: true }),
        fc.integer({ min: 0, max: 11 }),
        fc.double({ min: 0.05, max: 0.95, noNaN: true }),
        fc.double({ min: 0.05, max: 0.95, noNaN: true }),
        ([a, b, c], turn, edge, k1, k2) => {
          const u = { x: a * Math.cos(turn), y: a * Math.sin(turn), z: 0 }
          const v = { x: -b * Math.sin(turn), y: b * Math.cos(turn), z: 0 }
          const solid = boxBrep({ x: 3, y: -2, z: 1 }, u, v, scale3(Z, c))
          const e = solid.edges[edge]
          const d = sub3(solid.vertices[e.end], solid.vertices[e.start])
          const length = length3(d)
          // The box's sizes across the edge: all but the one along it.
          const sides = [u, v, scale3(Z, c)]
          const widths = [a, b, c].filter(
            (_, k) =>
              length3(cross3(sides[k], d)) > 1e-6 * length * [a, b, c][k]
          )
          const narrow = Math.min(...widths)
          const r = k1 * narrow
          const round = blended(solid, [edge], fillet(r))
          expect(a * b * c - brepVolume(round)).toBeCloseTo(
            (1 - Math.PI / 4) * r * r * length,
            6
          )
          const faces = solid.faces
            .map((f, i) => ({ f, i }))
            .filter(({ f }) =>
              f.loops.some((l) => l.some((co) => co.edge === edge))
            )
          const d1 = k1 * narrow
          const d2 = k2 * narrow
          const bevel = blended(solid, [edge], {
            kind: "chamfer",
            base: faces[0].i,
            distance1: d1,
            distance2: d2,
          })
          expect(a * b * c - brepVolume(bevel)).toBeCloseTo(
            (d1 * d2 * length) / 2,
            6
          )
        }
      ),
      { numRuns: 60 }
    )
  })
})

describe("the edges a pick takes", () => {
  it("chains tangent edges, offers an edge's two loops and finds a chamfer's base", () => {
    const block = roundedBlock(20, 10, 2, 5)
    const front = edgeAt(block, { x: 10, y: 0, z: 5 })
    expect(tangentChain(block, front)).toHaveLength(8)
    const b = box(0, 0, 0, 10, 10, 10)
    const edge = edgeAt(b, { x: 5, y: 0, z: 10 })
    expect(tangentChain(b, edge)).toEqual([edge])
    const [first, next] = edgeLoops(b, edge)
    const top = b.faces.findIndex(
      (f) => f.surface.kind === "plane" && f.surface.normal.z === 1
    )
    const frontFace = b.faces.findIndex(
      (f) => f.surface.kind === "plane" && f.surface.normal.y === -1
    )
    expect(first).toEqual(b.faces[frontFace].loops[0].map((c) => c.edge))
    expect(next).toEqual(b.faces[top].loops[0].map((c) => c.edge))
    expect(chamferBase(b, [edge])).toBe(frontFace)
    const right = edgeAt(b, { x: 10, y: 5, z: 10 })
    expect(chamferBase(b, [edge, right])).toBe(top)
    expect(chamferBase(b, [edge, edgeAt(b, { x: 10, y: 0, z: 5 })])).toBe(
      frontFace
    )
    expect(chamferBase(b, [edge, edgeAt(b, { x: 5, y: 10, z: 0 })])).toBeNull()
  })
})
