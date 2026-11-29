import { describe, expect, it } from "vitest"

import { type CadHarness, createHarness } from "../../test/harness"
import { brepIsClosed, brepVolume } from "../geometry/solids"
import type { Solid3dEntity } from "../domain/entities"
import {
  parseDrawingFile,
  serializeDrawing,
} from "../serialization/drawingFile"
import { snapshotOf } from "../../test/builders"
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

function console(locale?: typeof es): CadHarness {
  const cad = createHarness(locale ? { locale } : {})
  answer(cad, "LUPREC", "4")
  return cad
}

function listed(cad: CadHarness): string[] {
  return written(cad, "_LIST", "_L", "")
    .slice(4)
    .flatMap((line) => line.split("\n"))
    .slice(4)
}

const SELECT =
  "Select cross sections in lofting order or [POint/Join multiple edges/MOde]:"
const OPTION =
  "Enter an option [Guides/Path/Cross sections only/Settings] <Cross sections only>:"

describe("LOFT", () => {
  it("lofts two coaxial circles into ACIS's cone, erasing them (loft/l01: 3665.1914)", () => {
    const cad = console()
    answer(cad, "CIRCLE", "0,0,0", "10", "CIRCLE", "0,0,20", "5")
    expect(written(cad, "LOFT", "_ALL", "", "")).toEqual([
      "LOFT",
      "Current wire frame density:  ISOLINES=4, Closed profiles creation mode = Solid",
      `${SELECT} _ALL`,
      "2 found",
      SELECT,
      " 2 cross sections selected",
      OPTION,
    ])
    const solid = last(cad)
    expect(brepIsClosed(solid.brep)).toBe(true)
    expect(brepVolume(solid.brep)).toBeCloseTo(3665.1914, 4)
    expect(solid.brep.faces[0].surface.kind).toBe("cone")
    // DELOBJ 3: the sections are gone (l01's db lines).
    expect(cad.entities()).toHaveLength(1)
    expect(listed(cad)).toEqual([
      "      Solid type = Loft",
      "   Cross sections: 2",
      "       Path curve: 0",
      "     Guide curves: 0",
      "   Bounding Box: Lower Bound X = -10.0000 , Y = -10.0000 , Z = 0.0000",
      "                 Upper Bound X = 10.0000  , Y = 10.0000  , Z = 20.0000",
    ])
  })

  it("passes smoothly through three circles in the order picked (l02: 5864.3063)", () => {
    const cad = console()
    answer(
      cad,
      "CIRCLE",
      "0,0,0",
      "10",
      "CIRCLE",
      "0,0,20",
      "5",
      "CIRCLE",
      "0,0,40",
      "10"
    )
    answer(cad, "LOFT", "_ALL", "", "_Cross")
    expect(brepVolume(last(cad).brep)).toBeCloseTo(5864.3063, 4)
    expect(last(cad).brep.faces[0].surface.kind).toBe("nurbs")
  })

  it("rules between the sections with LOFTNORMALS 0, saved in the drawing (l23: 7330.3829)", () => {
    const cad = console()
    answer(
      cad,
      "LOFTNORMALS",
      "0",
      "CIRCLE",
      "0,0,0",
      "10",
      "CIRCLE",
      "0,0,20",
      "5",
      "CIRCLE",
      "0,0,40",
      "10"
    )
    answer(cad, "LOFT", "_ALL", "", "")
    expect(brepVolume(last(cad).brep)).toBeCloseTo(7330.3829, 4)
    const read = parseDrawingFile(
      serializeDrawing(
        snapshotOf(cad.entities(), {
          settings: cad.runtime.document.getSettings(),
        })
      )
    )
    expect(read.settings.loftNormals).toBe(0)
  })

  it("lofts rectangles corner to corner with planar sides (l13: 2750)", () => {
    const cad = console()
    answer(cad, "RECTANG", "0,0", "20,5", "RECTANG", "0,0", "5,20")
    answer(cad, "MOVE", "_L", "", "0,0,0", "0,0,20")
    answer(cad, "LOFT", "_ALL", "", "")
    expect(brepVolume(last(cad).brep)).toBeCloseTo(2750, 6)
  })

  it("filters what it cannot take as it is found and needs two sections (l26, l29, l04)", () => {
    const cad = console()
    answer(cad, "CIRCLE", "0,0,0", "10", "CIRCLE", "0,0,20", "5")
    answer(cad, "LOFT", "_ALL", "", "")
    answer(cad, "LINE", "30,0,0", "40,0,0", "")
    // The solid is no section; a line, open, is one the closed circles' set refuses.
    expect(written(cad, "LOFT", "_ALL", "")).toEqual([
      "LOFT",
      "Current wire frame density:  ISOLINES=4, Closed profiles creation mode = Solid",
      `${SELECT} _ALL`,
      "Selected cross section is not a valid type.",
      "2 found",
      "1 was filtered out",
      SELECT,
      " 1 cross sections selected",
      "At least two profiles must be selected.",
    ])
  })

  it("judges a find by its newest section while the set has none (l26, l32, l34)", () => {
    // l26: two circles, then a line: the line kept, the circles out.
    const after = console()
    answer(after, "CIRCLE", "0,0,0", "10", "CIRCLE", "0,0,20", "5")
    answer(after, "LINE", "30,0,0", "40,0,0", "")
    expect(written(after, "LOFT", "_ALL", "")).toEqual([
      "LOFT",
      "Current wire frame density:  ISOLINES=4, Closed profiles creation mode = Solid",
      `${SELECT} _ALL`,
      "Cross-section curves must be all open or all closed.",
      "Cross-section curves must be all open or all closed.",
      "3 found",
      "2 were filtered out",
      SELECT,
      " 1 cross sections selected",
      "At least two profiles must be selected.",
    ])
    // l32: the line first, the circles lofted.
    const before = console()
    answer(before, "LINE", "30,0,0", "40,0,0", "")
    answer(before, "CIRCLE", "0,0,0", "10", "CIRCLE", "0,0,20", "5")
    answer(before, "LOFT", "_ALL", "", "")
    expect(solids(before)).toHaveLength(1)
    // l34: a circle in the set first, then ALL: the line out, 2 total.
    const held = console()
    answer(held, "LINE", "30,0,0", "40,0,0", "")
    answer(held, "CIRCLE", "0,0,0", "10", "CIRCLE", "0,0,20", "5")
    answer(held, "LOFT", "_L")
    const said = written(held, "_ALL")
    expect(said).toContain("1 was filtered out")
  })

  it("says AutoCAD's failure where the kernel cannot loft (l30, 33622)", () => {
    const cad = console()
    answer(cad, "RECTANG", "0,0", "10,10", "CIRCLE", "5,5,20", "4")
    const said = written(cad, "LOFT", "_ALL", "", "")
    expect(said.at(-1)).toBe("The selected entities are not valid.")
    expect(solids(cad)).toHaveLength(0)
    expect(cad.entities()).toHaveLength(2)
  })

  it("asks MOde's solid or surface, and keeps the sections with DELOBJ 0", () => {
    const cad = console()
    answer(cad, "DELOBJ", "0", "CIRCLE", "0,0,0", "10", "CIRCLE", "0,0,20", "5")
    expect(written(cad, "LOFT", "_MOde", "")).toEqual([
      "LOFT",
      "Current wire frame density:  ISOLINES=4, Closed profiles creation mode = Solid",
      `${SELECT} _MOde`,
      "Closed profiles creation mode [SOlid/SUrface] <Solid>:",
    ])
    answer(cad, "_ALL", "", "")
    expect(cad.entities()).toHaveLength(3)
    answer(cad, "U")
    expect(cad.entities()).toHaveLength(2)
  })

  it("speaks Spanish (l29, l01: SOLEVACION, Solevado)", () => {
    const cad = console(es)
    answer(cad, "CIRCULO", "0,0,0", "10", "CIRCULO", "0,0,20", "5")
    const said = written(cad, "SOLEVACION", "_ALL", "", "")
    expect(said).toContain(
      "Designe secciones transversales en orden de solevado o [PUnto/Unir varias aristas/MOdo]: _ALL"
    )
    expect(said).toContain(" 2 secciones transversales seleccionadas")
    expect(said.at(-1)).toBe(
      "Indique una opción [Guías/Trayectoria/sólo Secciones transversales/Parámetros] <sólo Secciones transversales>:"
    )
    expect(listed(cad)[0]).toBe("    Tipo de sólido = Solevado")
  })
})
