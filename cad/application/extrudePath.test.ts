import { describe, expect, it } from "vitest"

import { type CadHarness, createHarness } from "../../test/harness"
import { brepBox, brepIsClosed, brepVolume } from "../geometry/solids"
import type { Solid3dEntity } from "../domain/entities"
import { es } from "../locales/es"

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

const last = (cad: CadHarness) => solids(cad).at(-1)!

const sweepLength = (solid: Solid3dEntity) =>
  solid.sweep?.kind === "sweep" ? solid.sweep.length : NaN

function console(locale?: typeof es): CadHarness {
  const cad = createHarness(locale ? { locale } : {})
  answer(cad, "LUPREC", "4")
  cad.moveTo({ x: 289.98397, y: 116.30379 })
  return cad
}

describe("EXTRUDE Path", () => {
  const PATH_PROMPT = "Select extrusion path or [Taper angle]:"

  it("sweeps the profile where it lies along the path carried to it, from its end nearer it (x12, s100, s112)", () => {
    const cad = console()
    answer(cad, "LINE", "50,0,0", "60,0,8", "", "CIRCLE", "50,0", "2")
    expect(written(cad, "ZOOM", "_E", "EXTRUDE", "_L", "", "_P").at(-1)).toBe(
      "Specify height of extrusion or [Direction/Path/Taper angle/Expression]: _P"
    )
    expect(written(cad, "55,0")).toEqual([`${PATH_PROMPT} 55,0`])
    const slanted = last(cad)
    // x12: an oblique cylinder, the area times the rise, 100.5310.
    expect(brepVolume(slanted.brep)).toBeCloseTo(100.531, 3)
    expect(slanted.sweep).toMatchObject({
      kind: "sweep",
      scale: 1,
      bank: false,
    })
    expect(sweepLength(slanted)).toBeCloseTo(12.8062, 4)
    // DELOBJ 3 erases the path too (s112: the solid alone is left).
    expect(cad.entities().map((e) => e.type)).toEqual(["solid3d"])
    // s100: drawn downwards, it runs up from its end on the profile's plane.
    const up = console()
    answer(up, "LINE", "20,0,30", "20,0,0", "", "CIRCLE", "0,0", "5")
    answer(up, "ZOOM", "_E", "EXTRUDE", "_L", "", "_P", "20,0")
    const box = brepBox(last(up).brep)!
    expect(box.min.z).toBeCloseTo(0, 9)
    expect(box.max.z).toBeCloseTo(30, 9)
    expect(box.max.x).toBeCloseTo(5, 9)
  })

  it("runs a 3D spline as SWEEP does unaligned (s101: 604.9497)", () => {
    const cad = console()
    answer(cad, "SPLINE", "20,0,0", "40,0,10", "60,20,0", "80,20,20", "")
    answer(cad, "CIRCLE", "0,0", "2", "ZOOM", "_E", "EXTRUDE", "_L", "", "_P")
    answer(cad, "21,0")
    expect(brepIsClosed(last(cad).brep)).toBe(true)
    expect(brepVolume(last(cad).brep)).toBeCloseTo(604.9497, 3)
  })

  it("ends at what it cannot extrude along, saying so (s97, s116–s118)", () => {
    const refused = (setup: string[], pick: string) => {
      const cad = console()
      answer(cad, ...setup, "CIRCLE", "0,0", "5")
      answer(cad, "ZOOM", "_E", "EXTRUDE", "_L", "", "_P")
      const said = written(cad, pick)
      expect(cad.runtime.getState().commandLine.command).toBeNull()
      return said.slice(1)
    }
    expect(refused([], "5,0")).toEqual([
      "Profile curve may not be selected as path curve.",
    ])
    expect(
      refused(["RECTANG", "30,30", "40,40", "REGION", "_L", ""], "35,30")
    ).toEqual(["Cannot extrude along this path."])
    expect(refused(["XLINE", "20,0,0", "20,0,30", ""], "20,0,10")).toEqual([
      "Path object is not a valid type.",
      "Cannot extrude along this path.",
    ])
    expect(refused(["LINE", "20,-30", "20,30", ""], "20,0")).toEqual([
      "Path curve is coplanar with or tangent to the plane of the profile curve.",
      "Unable to extrude the selected object.",
    ])
  })

  it("asks its Taper angle and the path again, a taper along it refused (s115)", () => {
    const cad = console()
    answer(cad, "LINE", "20,0,0", "20,0,30", "", "CIRCLE", "0,0", "5")
    answer(cad, "ZOOM", "_E", "EXTRUDE", "_L", "", "_P")
    expect(written(cad, "_T", "10")).toEqual([
      `${PATH_PROMPT} _T`,
      "Specify angle of taper for extrusion or [Expression] <0>: 10",
    ])
    expect(written(cad, "20,0")).toEqual([
      `${PATH_PROMPT} 20,0`,
      "Unable to extrude the selected object.",
    ])
    const enter = console()
    answer(enter, "LINE", "20,0,0", "20,0,30", "", "CIRCLE", "0,0", "5")
    answer(enter, "ZOOM", "_E", "EXTRUDE", "_L", "", "_P", "")
    expect(enter.entities().map((e) => e.type)).toEqual(["line", "circle"])
  })

  it("speaks each command language's words at the path's prompt (s119)", () => {
    const cad = console(es)
    answer(cad, "LINEA", "20,0,0", "20,0,30", "", "CIRCULO", "0,0", "5")
    answer(cad, "ZOOM", "_E", "EXTRUSION", "_L", "")
    expect(written(cad, "_P").at(-1)).toBe(
      "Precise altura de extrusión o [Dirección/Trayectoria/ángulo Inclinación/Expresión]: _P"
    )
    expect(written(cad, "I", "10").at(0)).toBe(
      "Seleccione trayectoria de extrusión o [ángulo Inclinación]: I"
    )
  })
})
