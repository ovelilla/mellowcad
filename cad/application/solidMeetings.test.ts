import { describe, expect, it, vi } from "vitest"

import { type CadHarness, createHarness } from "../../test/harness"
import { eulerHolds } from "../../test/breps"
import { brepArea, brepBox, brepIsClosed, brepVolume } from "../geometry/solids"
import { brepMesh, meshArea } from "../geometry/faceMesh"
import { viewLines } from "../geometry/hiddenLines"
import { BSplineCurve, bsplineDomain, bsplinePoint } from "../geometry/nurbs"
import {
  parseDrawingFile,
  serializeDrawing,
} from "../serialization/drawingFile"
import { snapshotOf } from "../../test/builders"
import { regionArea } from "../domain/regions"
import type { RegionEntity, Solid3dEntity } from "../domain/entities"

/**
 * The booleans, SLICE and SECTION against faces no closed form meets
 * (phase 7d): a SWEEP along a spline, a LOFT's NURBS, a torus askew, as
 * AutoCAD 2027's console makes them (ssi/i01–i32, MPDUMP and MASSPROP).
 * The figures are exact; ACIS's B-rep volumes (MPDUMP) agree to 1e-6 where
 * its own fitted curves allow, and MASSPROP prints its approximation.
 */

// WHY: each test builds solids whose meetings are marched and measured, a
// few seconds alone; under the gate's coverage, beside every other file, one
// took past the default 30 s (i30, 4.6 s alone).
vi.setConfig({ testTimeout: 90_000 })

function answer(cad: CadHarness, ...texts: string[]): CadHarness {
  for (const text of texts) {
    cad.runtime.setCommandLineText(text)
    cad.runtime.submitCommandLine()
  }
  return cad
}

function written(cad: CadHarness, ...texts: string[]): string[] {
  const from = cad.commandLog().length
  answer(cad, ...texts)
  return cad
    .commandLog()
    .slice(from)
    .flatMap((line) => line.split("\n"))
}

const solids = (cad: CadHarness) =>
  cad.entities().filter((e): e is Solid3dEntity => e.type === "solid3d")

const regions = (cad: CadHarness) =>
  cad.entities().filter((e): e is RegionEntity => e.type === "region")

function console(): CadHarness {
  const cad = createHarness({})
  cad.moveTo({ x: 289.98397, y: 116.30379 })
  return cad
}

/** s05's tube: a circle of 2 swept along a spline through four points. */
function tube(cad: CadHarness) {
  answer(cad, "SPLINE", "20,0", "40,20", "60,0", "80,30", "")
  answer(cad, "CIRCLE", "0,0", "2", "ZOOM", "_E", "SWEEP", "_L", "", "40,20")
}

/** l02's loft: circles of 10, 5 and 10 at heights 0, 20 and 40. */
function loft(cad: CadHarness) {
  answer(cad, "CIRCLE", "0,0,0", "10", "CIRCLE", "0,0,20", "5")
  answer(cad, "CIRCLE", "0,0,40", "10", "ZOOM", "_E", "LOFT", "_ALL", "", "_C")
}

function volumes(cad: CadHarness): number[] {
  return solids(cad).map((s) => {
    expect(brepIsClosed(s.brep)).toBe(true)
    expect(eulerHolds(s.brep)).toBe(true)
    return brepVolume(s.brep)
  })
}

describe("Hidden's lines of a swept tube", () => {
  it("shows its whole outline from above, which its own face only grazes", () => {
    const cad = console()
    tube(cad)
    const [made] = solids(cad)
    const lines = viewLines([made.brep], { x: 0, y: 0, z: 1 })[0]
    const length = (curve: BSplineCurve) => {
      const { start, end } = bsplineDomain(curve)
      let sum = 0
      let last = bsplinePoint(curve, start)
      for (let i = 1; i <= 2000; i++) {
        const p = bsplinePoint(curve, start + ((end - start) * i) / 2000)
        sum += Math.hypot(p.x - last.x, p.y - last.y, p.z - last.z)
        last = p
      }
      return sum
    }
    const outline = lines
      .filter((l) => l.visible && l.wire.kind === "curve")
      .reduce(
        (sum, l) => sum + (l.wire.kind === "curve" ? length(l.wire.curve) : 0),
        0
      )
    // The offsets at ±2 of a curve in a plane: twice its length, 97.2343093.
    // WHY: traced a hair inside the true outline, its rays met the tube
    // again a little way off and hid most of it.
    // Its trace stops a hair short of the caps: 4e-4 of it.
    expect(outline).toBeGreaterThan(0.999 * 2 * 97.2343093)
    expect(outline).toBeLessThan(2 * 97.2343093 + 1e-6)
  })

  it("hides an outline behind a thin wall of its own face, at any scale (a second reading's finding)", () => {
    const shown = (height: string) => {
      const cad = console()
      const ring = (r: number, from: number, to: number, step: number) => {
        const points: string[] = []
        for (let a = from; step > 0 ? a <= to : a >= to; a += step) {
          const t = (a * Math.PI) / 180
          points.push(
            `${(r * Math.cos(t)).toFixed(6)},${(r * Math.sin(t)).toFixed(6)}`
          )
        }
        return points
      }
      // A crescent 0.05 thick, closed.
      answer(
        cad,
        "SPLINE",
        ...ring(1, -150, 150, 30),
        ...ring(0.95, 150, -150, -30)
      )
      answer(cad, "_C", "ZOOM", "_E", "EXTRUDE", "_L", "", height)
      const lines = viewLines([solids(cad)[0].brep], {
        x: 1,
        y: 0.2,
        z: 0.05,
      })[0]
      return lines
        .filter((l) => {
          if (l.wire.kind !== "line") return false
          const { start, end } = l.wire
          const long = Math.hypot(
            end.x - start.x,
            end.y - start.y,
            end.z - start.z
          )
          return long > 0.9 * Number(height)
        })
        .map((l) => l.visible)
    }
    // WHY: a graze sized by the face's box let a long prism's own wall show
    // the outlines behind it.
    const small = shown("1")
    expect(shown("1000")).toEqual(small)
    expect(small.filter(Boolean)).toHaveLength(2)
  })
})

describe("booleans against a swept spline's faces (ssi/i09–i12, i25, i30)", () => {
  it("unites, subtracts and intersects the tube and a box (i09–i11)", () => {
    // MPDUMP 6898.2977671, 5676.4154000, 323.5846000.
    for (const [op, first, figure] of [
      ["UNION", "_ALL", 6898.2977667],
      ["SUBTRACT", "_L", 5676.4153996],
      ["INTERSECT", "_ALL", 323.5846001],
    ] as const) {
      const cad = console()
      tube(cad)
      answer(cad, "BOX", "30,0,-5", "50,30,5")
      const said =
        op === "SUBTRACT"
          ? written(cad, op, first, "", "_ALL", "")
          : written(cad, op, first, "")
      expect(said.join("\n")).not.toContain("failed")
      const [v] = volumes(cad)
      expect(v).toBeCloseTo(figure, 5)
    }
  })

  it("unites it with a cylinder across it (i12)", () => {
    const cad = console()
    tube(cad)
    answer(cad, "CYLINDER", "50,10,-10", "4", "20", "UNION", "_ALL", "")
    // MPDUMP 2130.3549198.
    expect(volumes(cad)[0]).toBeCloseTo(2130.3549198, 5)
  })

  it("unites it with another sweep across it (i25)", () => {
    const two = console()
    tube(two)
    answer(two, "SPLINE", "50,-10,0", "45,10,3", "55,30,0", "")
    answer(two, "CIRCLE", "0,0", "1.5", "ZOOM", "_E", "SWEEP", "_L", "")
    answer(two, "45,10,3", "UNION", "_ALL", "")
    // MPDUMP 1529.3445176.
    expect(volumes(two)[0]).toBeCloseTo(1529.3445176, 5)
  })

  it("unites it with a copy of it half a unit up (i30)", () => {
    const twin = console()
    tube(twin)
    answer(twin, "COPY", "_L", "", "0,0,0", "0,0,0.5", "")
    answer(twin, "UNION", "_ALL", "")
    // WHY not MPDUMP's 1415.8433005: the overlap is the lens of two circles
    // of 2 half a unit apart along the tube, its area times the spline's
    // length (97.2343093), exactly; ACIS's fitted curves leave 6e-5.
    expect(volumes(twin)[0]).toBeCloseTo(1415.8433634, 5)
  })
})

describe("booleans of a sweep with a ball, a spline profile, a face lying on a box", () => {
  const addsUp = (cad: CadHarness, op: "UNION" | "INTERSECT") => {
    const before = volumes(cad).reduce((s, v) => s + v, 0)
    answer(cad, op, "_ALL", "")
    return { before, after: volumes(cad)[0] }
  }

  it("unites the tube with a ball round its middle, and intersects them", () => {
    const union = console()
    tube(union)
    answer(union, "SPHERE", "40,20,0", "4")
    const u = addsUp(union, "UNION")
    const common = console()
    tube(common)
    answer(common, "SPHERE", "40,20,0", "4")
    const i = addsUp(common, "INTERSECT")
    expect(i.after).toBeGreaterThan(0)
    expect(u.after).toBeCloseTo(u.before - i.after, 5)
  })

  it("cuts a closed spline swept along a spline with a box", () => {
    const made = (op: "UNION" | "INTERSECT") => {
      const cad = console()
      answer(cad, "SPLINE", "20,0", "40,20", "60,0", "80,30", "")
      answer(cad, "SPLINE", "2,0", "0,2", "-2,0", "0,-2", "_C")
      answer(cad, "ZOOM", "_E", "SWEEP", "_L", "", "40,20")
      answer(cad, "BOX", "30,0,-5", "50,30,5")
      return addsUp(cad, op)
    }
    const u = made("UNION")
    const i = made("INTERSECT")
    expect(i.after).toBeGreaterThan(0)
    expect(u.after).toBeCloseTo(u.before - i.after, 5)
  })

  it("unites a sweep sunk into a box's top, and one lying on it", () => {
    const sunk = (op: "UNION" | "INTERSECT") => {
      const cad = console()
      answer(cad, "SPLINE", "20,0", "40,20", "60,0", "80,30", "")
      answer(cad, "RECTANG", "-2,-1", "2,1")
      answer(cad, "ZOOM", "_E", "SWEEP", "_L", "", "40,20")
      answer(cad, "BOX", "15,-10,-6", "90,40,-1")
      return addsUp(cad, op)
    }
    const u = sunk("UNION")
    const i = sunk("INTERSECT")
    expect(i.after).toBeGreaterThan(0)
    expect(u.after).toBeCloseTo(u.before - i.after, 5)
    // Its bottom face on the box's top: a plane, as ACIS makes it, and the
    // faces where they touch go (ssi/i33).
    const cad = console()
    answer(cad, "SPLINE", "20,0", "40,20", "60,0", "80,30", "")
    answer(cad, "RECTANG", "-2,-1", "2,1")
    answer(cad, "ZOOM", "_E", "SWEEP", "_L", "", "40,20")
    const low = brepBox(solids(cad)[0].brep)!.min.z
    answer(cad, "BOX", "15,-10,-6", `90,40,${low}`)
    const lying = addsUp(cad, "UNION")
    expect(lying.after).toBeCloseTo(lying.before, 9)
  })
})

describe("faces lying on each other (ssi/i33, i34)", () => {
  /** A rectangle 4 × 2 swept along a spline, its long side on the spline's plane. */
  const strip = (cad: CadHarness, points: string[], away: number) => {
    answer(cad, "SPLINE", ...points, "")
    answer(cad, "RECTANG", `${away},0`, `${away + 4},2`, "ZOOM", "_E")
    answer(cad, "SWEEP", "_L", "", "_B", `${away + 2},0`, points[0])
  }

  it("lays a swept rectangle on a box's top: one face with a hole where it stands (i33)", () => {
    const cad = console()
    answer(cad, "BOX", "0,0,0", "40,40", "10")
    strip(cad, ["5,20,10", "15,15,10", "25,25,10", "35,20,10"], -2)
    // Its flat sides are Planes, as ACIS's.
    expect(
      solids(cad)[1].brep.faces.filter((f) => f.surface.kind === "plane")
    ).toHaveLength(4)
    answer(cad, "UNION", "_ALL", "")
    const [both] = solids(cad)
    // MPDUMP 16300.549995893118, V16 E24 F11.
    expect(volumes(cad)[0]).toBeCloseTo(16300.549995893118, 9)
    expect([
      both.brep.vertices.length,
      both.brep.edges.length,
      both.brep.faces.length,
    ]).toEqual([16, 24, 11])
  })

  it("unites two swept rectangles crossing on one plane: their tops and bottoms one face each (i34)", () => {
    const cad = console()
    strip(cad, ["5,20", "15,15", "25,25", "35,20"], -2)
    strip(cad, ["20,35", "25,25", "15,15", "20,5"], -60)
    answer(cad, "UNION", "_ALL", "")
    const [both] = solids(cad)
    // MPDUMP 472.1176622417894, V32 E48 F18: each wall's piece measured to
    // its own corners, not to where the marched curve's fit ends.
    expect(volumes(cad)[0]).toBeCloseTo(472.1176622417894, 9)
    expect([
      both.brep.vertices.length,
      both.brep.edges.length,
      both.brep.faces.length,
    ]).toEqual([32, 48, 18])
  })
})

describe("SLICE across an extruded spline (ssi/i41, i42)", () => {
  it("halves a CV spline's prism askew, each half its own (i41)", () => {
    const cad = console()
    answer(cad, "SPLINE", "_M", "_CV", "5,0", "4,3", "0,4", "-3,5", "-5,0")
    answer(cad, "-4,-3", "0,-4", "3,-5", "5,0", "", "ZOOM", "_E")
    answer(cad, "EXTRUDE", "_L", "", "10")
    // MASSPROP 615.9167: the profile's area, 61.5916667, times 10.
    expect(volumes(cad)[0]).toBeCloseTo(615.9166667, 6)
    answer(cad, "SLICE", "_L", "", "", "0,0,5", "1,0,4.7", "0,1,4.9", "")
    // MPDUMP 308.2674276 and 307.6492391. WHY: the half below was read past
    // its profile's domain, round the prism the other way, and came out
    // negative (−131.73).
    const [a, b] = volumes(cad).sort((x, y) => y - x)
    expect(a).toBeCloseTo(308.2674276, 6)
    expect(b).toBeCloseTo(307.6492391, 6)
    expect(a + b).toBeCloseTo(3695.5 / 6, 9)
  })

  it("halves a closed (periodic) spline's prism (i42)", () => {
    const cad = console()
    answer(cad, "SPLINE", "5,0", "3,3", "0,4", "-3,4", "-5,0", "-3,-3")
    answer(cad, "0,-4", "3,-4", "_C", "ZOOM", "_E", "EXTRUDE", "_L", "", "10")
    const [whole] = volumes(cad)
    answer(cad, "SLICE", "_L", "", "", "0,0,5", "1,0,4.7", "0,1,4.9", "")
    // MPDUMP 333.0435148 each: the profile turned half round is itself.
    // WHY: its meeting with the plane, a periodic spline cut at its seam,
    // threw a TypeError.
    const halves = volumes(cad)
    expect(halves).toHaveLength(2)
    for (const half of halves) expect(half).toBeCloseTo(whole / 2, 9)
    expect(whole / 2).toBeCloseTo(333.0435148, 6)
  })
})

describe("SLICE and SECTION across a swept spline's faces (ssi/i13, i14, i31)", () => {
  it("slices the tube square to X and askew (i13, i31)", () => {
    const cad = console()
    tube(cad)
    answer(cad, "SLICE", "_L", "", "_YZ", "50,0,0", "_B")
    // MPDUMP 671.4819452 and 550.4004220 (two lumps once i13 slices again).
    const [kept, cut] = volumes(cad)
    expect(kept).toBeCloseTo(671.481945, 5)
    expect(cut).toBeCloseTo(550.400422, 5)
    const slant = console()
    tube(slant)
    answer(slant, "SLICE", "_L", "", "_ZAXIS", "40,0,0", "41,0.3,0.4", "_B")
    // MPDUMP 921.2884120 and 300.5939552.
    const [front, back] = volumes(slant)
    expect(front).toBeCloseTo(921.288412, 5)
    expect(back).toBeCloseTo(300.593955, 5)
  })

  it("sections the tube square to X (i14)", () => {
    const cad = console()
    tube(cad)
    answer(cad, "SECTION", "_L", "", "_YZ", "50,0,0")
    // AREA says 20.5119 of ACIS's region, bounded by its fitted curves.
    expect(regionArea(regions(cad)[0])).toBeCloseTo(20.510998, 5)
  })
})

describe("booleans, SLICE and SECTION against a loft's NURBS face (ssi/i15–i18, i21)", () => {
  it("unites and subtracts a bar across its waist, across its seam (i15, i16)", () => {
    const cad = console()
    loft(cad)
    answer(
      cad,
      "CYLINDER",
      "-15,0,20",
      "3",
      "_A",
      "15,0,20",
      "UNION",
      "_ALL",
      ""
    )
    // MPDUMP 6441.5225846.
    expect(volumes(cad)[0]).toBeCloseTo(6441.5225842, 5)
    const less = console()
    answer(less, "CYLINDER", "-15,0,20", "3", "_A", "15,0,20")
    loft(less)
    answer(less, "SUBTRACT", "_L", "", "_ALL", "")
    // MPDUMP 5593.2925678.
    expect(volumes(less)[0]).toBeCloseTo(5593.2925678, 5)
  })

  it("slices and sections it askew, and stands it on a box (i17, i18, i21)", () => {
    const cad = console()
    loft(cad)
    answer(cad, "SLICE", "_L", "", "_ZAXIS", "0,0,20", "0,0.4,21", "_B")
    // MPDUMP 2932.1531434 each.
    for (const v of volumes(cad)) expect(v).toBeCloseTo(2932.153143, 5)
    const cut = console()
    loft(cut)
    answer(cut, "SECTION", "_L", "", "_ZAXIS", "0,0,20", "0,0.4,21")
    // WHY not AREA's 85.5216: the loft turns round its axis, so the section
    // is ∫ 2√(r(z)² − y²) dy · √1.16 by its Hermite meridian, 85.4521112.
    expect(regionArea(regions(cut)[0])).toBeCloseTo(85.4521112, 5)
    const stand = console()
    loft(stand)
    answer(stand, "BOX", "-20,-20,-10", "20,20,0", "UNION", "_ALL", "")
    expect(volumes(stand)[0]).toBeCloseTo(21864.3062867, 5)
  })
})

describe("a result trimmed by marched edges (phase 7d)", () => {
  it("saves and undoes like any solid", () => {
    const cad = console()
    tube(cad)
    answer(cad, "BOX", "30,0,-5", "50,30,5")
    const before = snapshotOf(cad.entities())
    answer(cad, "UNION", "_ALL", "")
    const [made] = solids(cad)
    const document = cad.runtime.document
    const file = parseDrawingFile(
      serializeDrawing(
        snapshotOf(document.getEntities(), { settings: document.getSettings() })
      )
    )
    const read = file.entities.find((e) => e.type === "solid3d")
    expect(read).toEqual(made)
    answer(cad, "U")
    expect(snapshotOf(cad.entities())).toEqual(before)
  })

  it("meshes like any solid", () => {
    const cad = console()
    tube(cad)
    answer(cad, "BOX", "30,0,-5", "50,30,5", "UNION", "_ALL", "")
    const [made] = solids(cad)
    // Chords of the drawing: within a hundredth of the exact area.
    expect(
      Math.abs(meshArea(brepMesh(made.brep)) / brepArea(made.brep) - 1)
    ).toBeLessThan(0.01)
  })

  it("hides like any solid", () => {
    const cad = console()
    tube(cad)
    answer(cad, "BOX", "30,0,-5", "50,30,5", "UNION", "_ALL", "")
    const [made] = solids(cad)
    const lines = viewLines([made.brep], { x: -1.3, y: -2.2, z: 1.6 })[0]
    expect(lines.length).toBeGreaterThan(0)
  })
})

describe("PRESSPULL on a loft's cap (phase 7d)", () => {
  it("pulls the cap out and presses it in through the NURBS face", () => {
    const cad = console()
    loft(cad)
    answer(cad, "VPOINT", "-1.3,-2.2,1.6", "ZOOM", "E", "PRESSPULL")
    cad.click({ x: 3, y: 3, z: 40 })
    expect(written(cad, "5").at(-1)).toBe("1 extrusion(s) created")
    expect(volumes(cad)[0]).toBeCloseTo(5864.3062867 + 500 * Math.PI, 5)
    answer(cad, "")
    const pressed = console()
    loft(pressed)
    answer(pressed, "VPOINT", "-1.3,-2.2,1.6", "ZOOM", "E", "PRESSPULL")
    pressed.click({ x: 3, y: 3, z: 40 })
    answer(pressed, "-5", "")
    // Pressed in, the cap's prism takes the loft above 35 away: the loft
    // less ∫ π r(z)² dz over its top 5 by its meridian, 1237.7179651.
    expect(volumes(pressed)[0]).toBeCloseTo(4626.5883217, 5)
  })
})

describe("booleans of analytic faces with no closed form (ssi/i01–i08, i24, i26–i28)", () => {
  it("unites a cone and two tori with cylinders across them", () => {
    const cone = console()
    answer(cone, "CONE", "0,0,0", "6", "12")
    answer(
      cone,
      "CYLINDER",
      "-10,1,4",
      "2",
      "_A",
      "10,1,4",
      "UNION",
      "_ALL",
      ""
    )
    // i05: MPDUMP 610.1500003; the overlap round the bar, 610.1500075.
    expect(volumes(cone)[0]).toBeCloseTo(610.1500075, 5)
    const cones = console()
    answer(
      cones,
      "CONE",
      "0,0,0",
      "6",
      "12",
      "CONE",
      "-8,0,5",
      "3",
      "_A",
      "8,1,5"
    )
    answer(cones, "UNION", "_ALL", "")
    // i27: MPDUMP 552.8132080.
    expect(volumes(cones)[0]).toBeCloseTo(552.813208, 5)
    const ring = console()
    answer(ring, "TORUS", "0,0,0", "10", "3")
    answer(
      ring,
      "CYLINDER",
      "8,-10,1",
      "2",
      "_A",
      "8,10,1",
      "UNION",
      "_ALL",
      ""
    )
    // i28: MPDUMP 1817.0241895.
    expect(volumes(ring)[0]).toBeCloseTo(1817.02419, 4)
  })

  it("slices and sections a torus askew (i07, i08)", () => {
    const cad = console()
    answer(cad, "TORUS", "0,0,0", "10", "3")
    const said = written(
      cad,
      "SLICE",
      "_L",
      "",
      "_ZAXIS",
      "0,0,1",
      "0,0.5,1.8660254",
      "_B"
    )
    expect(said.join("\n")).not.toContain("failed")
    // MPDUMP 990.9221421 and 785.6066501.
    const [front, back] = volumes(cad)
    expect(front + back).toBeCloseTo(2 * Math.PI ** 2 * 90, 6)
    expect(Math.min(front, back)).toBeCloseTo(785.60665, 4)
    const cut = console()
    answer(cut, "TORUS", "0,0,0", "10", "3")
    answer(cut, "SECTION", "_L", "", "_ZAXIS", "0,0,1", "0,0.5,1.8660254")
    // WHY not AREA's 120.4603: integrated across the plane, 120.4580632.
    expect(regionArea(regions(cut)[0])).toBeCloseTo(120.4580632, 5)
  })
})
