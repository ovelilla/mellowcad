import fc from "fast-check"
import { describe, expect, it } from "vitest"

import { solidPair } from "../../test/arbitraries"
import { SOLIDS_TIME_LIMIT, withTimeLimit } from "../../test/timeLimit"

import { Vec3, add3, length3, normalize3, scale3, sub3 } from "./Vec3"
import { bsplineDomain, bsplinePoint } from "./nurbs"
import { Brep, Wire, boxBrep, roundBrep, sphereBrep, torusBrep } from "./solids"
import { brepBoolean } from "./solidBooleans"
import { extrusionBrep, revolutionBrep } from "./sweeps"
import { pointInSolid } from "./brepQueries"
import { brepBox } from "./solids"
import { ViewLine, pointShown, viewLines } from "./hiddenLines"
import graze from "./hiddenLines.graze.json"

const X: Vec3 = { x: 1, y: 0, z: 0 }
const Y: Vec3 = { x: 0, y: 1, z: 0 }
const Z: Vec3 = { x: 0, y: 0, z: 1 }
const SW_ISO: Vec3 = { x: -1, y: -1, z: 1 }

const box = (
  x: number,
  y: number,
  z: number,
  dx: number,
  dy: number,
  dz: number
) => boxBrep({ x, y, z }, scale3(X, dx), scale3(Y, dy), scale3(Z, dz))

/** A wire's points, every `n`th of its length. */
function wirePoints(wire: Wire, n = 64): Vec3[] {
  return Array.from({ length: n + 1 }, (_, i) => wireAt(wire, i / n))
}

function wireAt(wire: Wire, f: number): Vec3 {
  switch (wire.kind) {
    case "line":
      return add3(wire.start, scale3(sub3(wire.end, wire.start), f))
    case "curve": {
      const { start, end } = bsplineDomain(wire.curve)
      return bsplinePoint(wire.curve, start + (end - start) * f)
    }
    case "arc": {
      const r = sub3(wire.start, wire.center)
      const n = normalize3(wire.normal)!
      const t = {
        x: n.y * r.z - n.z * r.y,
        y: n.z * r.x - n.x * r.z,
        z: n.x * r.y - n.y * r.x,
      }
      const a = wire.sweep * f
      return add3(
        wire.center,
        add3(scale3(r, Math.cos(a)), scale3(t, Math.sin(a)))
      )
    }
  }
}

function wireLength(wire: Wire): number {
  if (wire.kind === "arc") return wire.radius * Math.abs(wire.sweep)
  const ps = wirePoints(wire, 2048)
  let sum = 0
  for (let i = 1; i < ps.length; i++) sum += length3(sub3(ps[i], ps[i - 1]))
  return sum
}

const total = (lines: readonly ViewLine[], visible: boolean) =>
  lines
    .filter((l) => l.visible === visible)
    .reduce((s, l) => s + wireLength(l.wire), 0)

describe("hidden lines", () => {
  it("show a box's nine edges round its three faces towards the viewer", () => {
    const [lines] = viewLines([box(0, 0, 0, 10, 10, 10)], SW_ISO)
    expect(total(lines, true)).toBeCloseTo(90, 6)
    expect(total(lines, false)).toBeCloseTo(30, 6)
  })

  it("show a cylinder's top, its base's front half and its two outlines (solid-inquiry/p306)", () => {
    const [lines] = viewLines(
      [roundBrep({ x: 0, y: 0, z: 0 }, Z, X, 5, 5, 10, 1)],
      SW_ISO
    )
    expect(total(lines, true)).toBeCloseTo(
      2 * Math.PI * 5 + Math.PI * 5 + 20,
      3
    )
    expect(total(lines, false)).toBeCloseTo(Math.PI * 5, 3)
  })

  it("find a cylinder's outline on its seam (u = 0)", () => {
    // Seen from the front, its outlines are the rulings at u = 0 and π.
    const [lines] = viewLines(
      [roundBrep({ x: 0, y: 0, z: 0 }, Z, X, 5, 5, 10, 1)],
      { x: 0, y: -1, z: 0 }
    )
    const rulings = lines.filter((l) => l.wire.kind === "line")
    expect(
      rulings
        .map((l) => l.wire.kind === "line" && Math.round(l.wire.start.x))
        .sort()
    ).toEqual([-5, 5])
    expect(rulings.every((l) => l.visible)).toBe(true)
  })

  it("draw no outline of a cylinder seen down its axis (solid-inquiry/p307)", () => {
    const [lines] = viewLines(
      [roundBrep({ x: 0, y: 0, z: 0 }, Z, X, 5, 5, 10, 1)],
      Z
    )
    expect(lines.filter((l) => l.wire.kind === "line")).toEqual([])
    expect(total(lines, true)).toBeCloseTo(4 * Math.PI * 5, 6)
  })

  it("show a sphere's outline whole and nothing else (solid-inquiry/p306, p307)", () => {
    const [lines] = viewLines(
      [sphereBrep({ x: 1, y: 2, z: 3 }, Z, X, 5)],
      SW_ISO
    )
    expect(lines.every((l) => l.visible)).toBe(true)
    expect(total(lines, true)).toBeCloseTo(2 * Math.PI * 5, 6)
  })

  it("show a doughnut's outer outline and the hole's front (solid-inquiry/p306)", () => {
    const [lines] = viewLines([torusBrep({ x: 0, y: 0, z: 0 }, Z, X, 6, 2)], Z)
    // Seen along its axis: the outer circle and the hole's, both shown.
    expect(total(lines, true)).toBeCloseTo(2 * Math.PI * 8 + 2 * Math.PI * 4, 1)
  })

  it("see nothing along no direction", () => {
    expect(viewLines([box(0, 0, 0, 1, 1, 1)], { x: 0, y: 0, z: 0 })).toEqual([
      [],
    ])
  })

  it("hide a solid behind another", () => {
    const [front, back] = viewLines(
      [box(0, 0, 0, 10, 10, 10), box(2, 2, -20, 2, 2, 2)],
      Z
    )
    expect(total(front, true)).toBeGreaterThan(0)
    expect(back.every((l) => !l.visible)).toBe(true)
  })

  it("show a compound's edges where its pieces meet (union/k01)", () => {
    const u = brepBoolean(
      "union",
      box(0, 0, 0, 10, 10, 10),
      box(5, 5, 5, 10, 10, 15)
    )!
    const [lines] = viewLines([u], SW_ISO)
    expect(total(lines, true)).toBeGreaterThan(0)
    expect(total(lines, false)).toBeGreaterThan(0)
  })
})

/** Steps along a ray towards the viewer the oracle looks for a solid in. */
const ORACLE_STEPS = 16

/**
 * How far inside a solid the oracle's point must be to hide what is behind
 * it. WHY over the model's tolerance: a ray that runs a hair inside a face
 * grazes it, as the kernel reads it; down an elliptical cylinder's axis,
 * 7.5e-9 off it, the far rim's ray drifts 5e-7 in, which the level, scaled
 * by 2 across an ellipse half as wide, measured as 1e-6.
 */
const GRAZE = 2e-6

/**
 * Whether a wire is seen edge-on: an arc in a plane along the view, a
 * segment down it. Its front and back are drawn on one line, so which of
 * them shows is no matter; the generator lands there (a turn's rim seen
 * square to its axis), and the oracle's rays run along the solid's faces.
 */
function edgeOn(wire: Wire, w: Vec3): boolean {
  const along = (v: Vec3) => {
    const n = normalize3(v)
    return n !== null && Math.abs(n.x * w.x + n.y * w.y + n.z * w.z)
  }
  if (wire.kind === "arc") return (along(wire.normal) || 0) < 1e-6
  if (wire.kind === "line")
    return (along(sub3(wire.end, wire.start)) || 0) > 1 - 1e-9
  return false
}

/** That no shown stretch has a solid in front of it, read by stepping towards the viewer. */
function expectNothingInFront(breps: Brep[], w: Vec3, kind = ""): void {
  const boxes = breps.map((x) => brepBox(x)!)
  const reach = Math.max(
    ...boxes.flatMap((x) => [
      x.max.x - x.min.x,
      x.max.y - x.min.y,
      x.max.z - x.min.z,
    ])
  )
  const unit = normalize3(w)!
  for (const line of viewLines(breps, w).flat()) {
    if (!line.visible) continue
    if (wireLength(line.wire) < reach * 1e-3) continue
    if (edgeOn(line.wire, unit)) continue
    for (const f of [0.5]) {
      const p = wireAt(line.wire, f)
      for (let k = 1; k <= ORACLE_STEPS; k++) {
        const q = add3(p, scale3(unit, (2 * reach * k) / ORACLE_STEPS))
        for (const x of breps) {
          expect(pointInSolid(x, q, GRAZE), kind).not.toBe("inside")
        }
      }
    }
  }
}

describe("hidden lines where solids touch", () => {
  it("show what solids face to face, edge to edge and tangent leave in front", () => {
    const stacked = [box(0, 0, 0, 10, 10, 10), box(0, 0, 10, 10, 10, 10)]
    const shifted = [box(0, 0, 0, 10, 10, 10), box(5, 5, 10, 10, 10, 10)]
    const tangent = [
      roundBrep({ x: 0, y: 0, z: 0 }, Z, X, 5, 5, 10, 1),
      roundBrep({ x: 10, y: 0, z: 0 }, Z, X, 5, 5, 10, 1),
    ]
    const ball = [
      box(0, 0, 0, 10, 10, 10),
      sphereBrep({ x: 5, y: 5, z: 15 }, Z, X, 5),
    ]
    for (const breps of [stacked, shifted, tangent, ball]) {
      for (const w of [
        SW_ISO,
        Z,
        { x: 0, y: -1, z: 0 },
        { x: 1, y: 0.3, z: -0.4 },
      ]) {
        expectNothingInFront(breps, w)
      }
    }
    // Stacked, the lower box shows only its front faces' edges below the upper's.
    const [lower] = viewLines(stacked, SW_ISO)
    expect(total(lower, true)).toBeCloseTo(70, 6)
  })
})

describe("hidden lines of swept solids", () => {
  // Counter-clockwise, as a region's outline runs: the base, then the arch back.
  const arch = extrusionBrep(
    {
      axes: { x: X, y: Y, z: Z },
      elevation: 0,
      faces: [
        {
          loops: [
            [
              { kind: "line", start: { x: 0, y: 0 }, end: { x: 10, y: 0 } },
              {
                kind: "spline",
                curve: {
                  degree: 3,
                  knots: [0, 0, 0, 0, 1, 1, 1, 1],
                  controlPoints: [
                    { x: 10, y: 0, z: 0 },
                    { x: 10, y: 12, z: 0 },
                    { x: 0, y: 12, z: 0 },
                    { x: 0, y: 0, z: 0 },
                  ],
                },
                from: 0,
                to: 1,
              },
            ],
          ],
        },
      ],
    },
    { x: 2, y: 1, z: 10 }
  )!
  // An ellipse turned round Z: a flattened ring.
  const ring = revolutionBrep(
    {
      axes: { x: X, y: Z, z: { x: 0, y: -1, z: 0 } },
      elevation: 0,
      faces: [
        {
          loops: [
            [
              {
                kind: "ellipse",
                center: { x: 10, y: 0 },
                majorAxis: { x: 3, y: 0 },
                ratio: 0.5,
                startParam: 0,
                sweep: 2 * Math.PI,
              },
            ],
          ],
        },
      ],
    },
    { x: 0, y: 0, z: 0 },
    Z,
    X,
    0,
    2 * Math.PI
  )

  it("hide what lies behind an extruded spline and show its outlines", () => {
    const behind = box(2, 20, 2, 4, 4, 4)
    for (const w of [
      SW_ISO,
      { x: 0, y: -1, z: 0 },
      { x: 0.2, y: -1, z: 0.1 },
    ]) {
      expectNothingInFront([arch, behind], w)
    }
    const [shape, back] = viewLines([arch, behind], { x: 0, y: -1, z: 0 })
    expect(total(shape, true)).toBeGreaterThan(0)
    expect(back.every((l) => !l.visible)).toBe(true)
  })

  it("show a turned ring's outlines from its side and from above, a solid behind hidden", () => {
    const behind = box(-2, 30, -1, 4, 4, 2)
    for (const w of [{ x: 0, y: -1, z: 0 }, SW_ISO, Z]) {
      expectNothingInFront([ring, behind], w)
    }
    // From the side its outline is the ellipse at each end and the lines over and under it.
    const [side, back] = viewLines([ring, behind], { x: 0, y: -1, z: 0 })
    expect(total(side, true)).toBeGreaterThan(40)
    expect(back.every((l) => !l.visible)).toBe(true)
    // From above, the circles at its widest and narrowest, and its seam
    // (sweeps/p308, revolve/r04): the circle the profile's start traces, on
    // the widest, and the upper half of the profile (Ramanujan's perimeter).
    const [top] = viewLines([ring], Z)
    const half = (Math.PI / 2) * (3 * 4.5 - Math.sqrt(10.5 * 7.5))
    expect(total(top, true)).toBeCloseTo(
      2 * 2 * Math.PI * 13 + 2 * Math.PI * 7 + half,
      1
    )
  })
})

describe("hidden lines of any solids", () => {
  it("show no stretch that a solid lies in front of", () => {
    const direction = fc
      .tuple(
        fc.double({ min: -Math.PI, max: Math.PI, noNaN: true }),
        fc.double({ min: -1.4, max: 1.4, noNaN: true })
      )
      .map(([a, e]) => ({
        x: Math.cos(e) * Math.cos(a),
        y: Math.cos(e) * Math.sin(a),
        z: Math.sin(e),
      }))
    withTimeLimit(SOLIDS_TIME_LIMIT, () =>
      fc.assert(
        fc.property(solidPair, direction, ({ a, b, kind }, w) =>
          expectNothingInFront([a, b], w, kind)
        ),
        { numRuns: 8 }
      )
    )
  }, 60_000)

  it("read a point far off a slanted spline extrusion as outside it (a shrunk counterexample)", () => {
    // The profile bulges by far less than the oracle's point lies off it:
    // its nearest point, sought by Gauss–Newton, hopped between the ends,
    // and the swept face read a crossing that is not there.
    const slant = extrusionBrep(
      {
        axes: { x: Y, y: Z, z: X },
        elevation: -0.15,
        faces: [
          {
            loops: [
              [
                {
                  kind: "spline",
                  curve: {
                    degree: 3,
                    knots: [0, 0, 0, 0, 1, 1, 1, 1],
                    controlPoints: [
                      { x: 742.43, y: 367.78, z: 0 },
                      { x: 566.99, y: 334.0175, z: 0 },
                      { x: 566.99, y: 131.4425, z: 0 },
                      { x: 742.43, y: 97.68, z: 0 },
                    ],
                  },
                  from: 0,
                  to: 1,
                },
                {
                  kind: "line",
                  start: { x: 742.43, y: 97.68 },
                  end: { x: 742.43, y: 367.78 },
                },
              ],
            ],
          },
        ],
      },
      { x: 999.86, y: 1199.832, z: 0 }
    )!
    const near = boxBrep(
      { x: 425.19, y: 1106.577, z: -110.642 },
      { x: -221.07, y: 412.933, z: 266.426 },
      { x: 6.039, y: -214.235, z: 337.053 },
      { x: 364.211, y: 141.264, z: 83.264 }
    )
    expectNothingInFront([slant, near], X, "slant/box")
  })

  it("hide a doughnut's far rim seen a hair off its plane, a cylinder down its axis (a counterexample)", () => {
    // The far rim's ray runs 2.1e-6 under its near rim over 4e-3, between
    // two of the torus's ray samples 0.017 apart: drawn as if in front.
    const torus: Brep = {
      vertices: [],
      edges: [],
      faces: [
        {
          surface: {
            kind: "torus",
            center: { x: 0, y: 0, z: 0.40359027991291513 },
            axis: { x: 0, y: 1, z: 0 },
            xAxis: { x: 0, y: 0, z: -1 },
            majorRadius: 0.40359027991291513,
            minorRadius: 0.39,
          },
          loops: [],
          domain: {
            u: [0, 6.283185307179586],
            v: [1.5707963267948966, 7.853981633974483],
          },
        },
      ],
    }
    const bar: Brep = {
      vertices: [
        {
          x: -0.23807708397387478,
          y: -2.1272983643307497,
          z: 0.40359027991291513,
        },
        {
          x: -0.23807708397387478,
          y: 2.1272983643307497,
          z: 0.40359027991291513,
        },
      ],
      edges: [
        {
          start: 0,
          end: 0,
          curve: {
            kind: "circle",
            center: { x: 0, y: -2.1272983643307497, z: 0.40359027991291513 },
            normal: { x: 0, y: -1, z: 0 },
            radius: 0.23807708397387478,
          },
        },
        {
          start: 1,
          end: 1,
          curve: {
            kind: "circle",
            center: { x: 0, y: 2.1272983643307497, z: 0.40359027991291513 },
            normal: { x: 0, y: 1, z: 0 },
            radius: 0.23807708397387478,
          },
        },
      ],
      faces: [
        {
          surface: {
            kind: "cylinder",
            origin: { x: 0, y: -2.1272983643307497, z: 0.40359027991291513 },
            axis: { x: 0, y: 1, z: 0 },
            xAxis: { x: -1, y: 0, z: 0 },
            radius: 0.23807708397387478,
            ratio: 1,
          },
          loops: [[{ edge: 0, reversed: true }], [{ edge: 1, reversed: true }]],
        },
        {
          surface: {
            kind: "plane",
            origin: { x: 0, y: -2.1272983643307497, z: 0.40359027991291513 },
            normal: { x: 0, y: -1, z: 0 },
          },
          loops: [[{ edge: 0, reversed: false }]],
        },
        {
          surface: {
            kind: "plane",
            origin: { x: 0, y: 2.1272983643307497, z: 0.40359027991291513 },
            normal: { x: 0, y: 1, z: 0 },
          },
          loops: [[{ edge: 1, reversed: false }]],
        },
      ],
    }
    expectNothingInFront(
      [torus, bar],
      {
        x: 0.9999999999922099,
        y: 3.947176142286945e-6,
        z: -1.71350596850146e-293,
      },
      "revolve/cylinder"
    )
  })

  it("hide what lies behind a thin ring (a second reading's finding)", () => {
    // A ring whose tube is 0.004 crossed nothing between its ray's samples: of the
    // points behind its near half, up to 372 of 955 showed through it.
    const axis = normalize3({ x: 1, y: 0, z: 1 })!
    const xAxis = { x: 0, y: 1, z: 0 }
    const yAxis = {
      x: axis.y * xAxis.z - axis.z * xAxis.y,
      y: axis.z * xAxis.x - axis.x * xAxis.z,
      z: axis.x * xAxis.y - axis.y * xAxis.x,
    }
    for (const r of [0.004, 0.001]) {
      const ring = torusBrep({ x: 0, y: 0, z: 0 }, axis, xAxis, 1, r)
      const back = box(-4, -2, -2, 1, 4, 4)
      const shown = pointShown([ring, back], X)!
      for (let k = 0; k < 400; k++) {
        const t = (2 * Math.PI * k) / 400
        const core = add3(
          scale3(xAxis, Math.cos(t)),
          scale3(yAxis, Math.sin(t))
        )
        if (core.x <= 0.05) continue
        expect(shown({ x: -3, y: core.y, z: core.z }), `r ${r} at ${k}`).toBe(
          false
        )
      }
    }
  })

  it("hide a cylinder's far rim behind a 3° turn on its axis (a shrunk counterexample)", () => {
    // Seen down their axis the turn hides 3° of the rim, less than a stretch
    // it is tested in: only where the rim crosses the turn's ends is it cut.
    const turn = revolutionBrep(
      {
        axes: { x: X, y: Y, z: Z },
        elevation: 0,
        faces: [
          {
            loops: [
              [
                {
                  kind: "arc",
                  center: { x: 0, y: 48 },
                  radius: 47,
                  startAngle: 0,
                  sweep: 2 * Math.PI,
                },
              ],
            ],
          },
        ],
      },
      { x: 0, y: 0, z: 0 },
      X,
      Y,
      0,
      0.05
    )
    const rod = roundBrep({ x: -234, y: 0, z: 0 }, X, Y, 27, 27, 468, 1)
    const w = { x: 1, y: 5e-7, z: 0 }
    expectNothingInFront([turn, rod], w, "revolve/cylinder")
    // The far rim's point halfway round the turn: drawn hidden, never shown.
    const behind = { x: -234, y: 27 * Math.cos(0.025), z: 27 * Math.sin(0.025) }
    const [, lines] = viewLines([turn, rod], w)
    const through = lines.filter((l) =>
      wirePoints(l.wire, 4096).some((q) => length3(sub3(q, behind)) < 0.05)
    )
    expect(through.map((l) => l.visible)).toEqual([false])
  })

  it("hide a cylinder behind a ring turned on its axis, seen a hair off square to it (a shrunk counterexample)", () => {
    // An ellipse turned whole about Y, coming within 0.005 of it, the
    // cylinder through its hole: seen down Z, 2e-9 off square to the axis.
    const ring = revolutionBrep(
      {
        axes: { x: X, y: Y, z: Z },
        elevation: 0,
        faces: [
          {
            loops: [
              [
                {
                  kind: "ellipse",
                  center: { x: 0, y: 0 },
                  majorAxis: { x: 0, y: 0.25 },
                  ratio: 0.5,
                  startParam: 0,
                  sweep: 2 * Math.PI,
                },
              ],
            ],
          },
        ],
      },
      { x: 0.13, y: 0, z: 0 },
      Y,
      { x: -1, y: 0, z: 0 },
      0,
      2 * Math.PI
    )
    const rod = roundBrep(
      { x: 0.13, y: -0.663, z: 0 },
      Y,
      X,
      0.0765,
      0.0765,
      1.326,
      1
    )
    expectNothingInFront(
      [ring, rod],
      { x: 0, y: 2e-9, z: 1 },
      "revolve/cylinder"
    )
  })

  it("show a cylinder through a ring's hole, seen down their axis", () => {
    // A bump turned whole about X: the rays across it, cast to count its
    // faces, meet its profile right where they stop coming that near the
    // axis, which the distance's branch of the revolution's hits finds only
    // cut at that end (it was never wrong before that branch).
    const ring = revolutionBrep(
      {
        axes: { x: X, y: Y, z: Z },
        elevation: 0,
        faces: [
          {
            loops: [
              [
                {
                  kind: "spline",
                  curve: {
                    degree: 3,
                    knots: [0, 0, 0, 0, 1, 1, 1, 1],
                    controlPoints: [
                      { x: 626.63, y: 0.08, z: 0 },
                      { x: 629.54, y: 15.2, z: 0 },
                      { x: 647, y: 15.2, z: 0 },
                      { x: 649.91, y: 0.08, z: 0 },
                    ],
                  },
                  from: 0,
                  to: 1,
                },
                {
                  kind: "line",
                  start: { x: 649.91, y: 0.08 },
                  end: { x: 626.63, y: 0.08 },
                },
              ],
            ],
          },
        ],
      },
      { x: 0, y: 30.135, z: 0 },
      { x: -1, y: 0, z: 0 },
      { x: 0, y: -1, z: 0 },
      0,
      2 * Math.PI
    )
    const rod = roundBrep(
      { x: 82.17, y: 30.135, z: 0 },
      { x: -1, y: 0, z: 0 },
      { x: 0, y: -1, z: 0 },
      11.35,
      11.35,
      164.34,
      1
    )
    expectNothingInFront([ring, rod], X, "revolve/cylinder")
  })

  it("let a far rim graze its own elliptical cylinder seen a hair off its axis (a shrunk counterexample)", () => {
    // A test of the oracle ({@link GRAZE}): seen 7.5e-9 off its axis, the far
    // rim's rays drift 5e-7 into the rod, a graze, where the box's crossings
    // put samples. The case flips on the last bit of its numbers, so it is
    // kept as found.
    const { rod, across, toViewer } = graze as unknown as {
      rod: Brep
      across: Brep
      toViewer: Vec3
    }
    expectNothingInFront([rod, across], toViewer, "extrude/box")
  })

  it("show a cross drill's rim up to where it passes behind the cylinder's outline, at x1 and x1000 (the 7d-13's point 2)", () => {
    // WHY: from a point of the rim where a ray towards the viewer is nearly
    // tangent to the drill's wall, the ray met that wall again at the root
    // of the rim's own offset (its fit, 2e-8) times the curvature, past the
    // gap: the rim hid 0.035 short of the outline at x1, more at x1000. The
    // transition, from rays marched through the solid's own equations:
    // (−2.96692, −0.22215, 10.39135), within the root of the rim's fit
    // times the radius (3e-4) of where it crosses the outline's ruling.
    const w = normalize3({ x: 0.3, y: -1, z: 0.2 })!
    for (const k of [1, 1000]) {
      const piece = roundBrep(
        { x: 0, y: 0, z: 5 * k },
        Z,
        X,
        3 * k,
        1.5 * k,
        10 * k,
        1
      )
      const drill = roundBrep(
        { x: -40 * k, y: 0, z: 10 * k },
        X,
        Y,
        0.45 * k,
        0.45 * k,
        80 * k,
        1
      )
      const drilled = brepBoolean("subtract", piece, drill)!
      const ends = viewLines([drilled], w)[0].flatMap((l) => {
        if (!l.visible || l.wire.kind !== "curve") return []
        const c = l.wire.curve
        const { start, end } = bsplineDomain(c)
        return [bsplinePoint(c, start), bsplinePoint(c, end)]
      })
      const want = { x: -2.96692 * k, y: -0.22215 * k, z: 10.39135 * k }
      const nearest = Math.min(...ends.map((q) => length3(sub3(q, want))))
      expect(nearest).toBeLessThan(5e-4 * k)
    }
  })
})
