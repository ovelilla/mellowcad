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

describe("LOFT's POint (loft/l35–l40)", () => {
  const POINTED =
    "Enter an option [Guides/Path/Cross sections only/Settings/COntinuity/Bulge magnitude] <Cross sections only>:"
  const HEAD = [
    "LOFT",
    "Current wire frame density:  ISOLINES=4, Closed profiles creation mode = Solid",
  ]

  it("asks the start point, counts it, and asks COntinuity and Bulge magnitude for the run (l35)", () => {
    const cad = console()
    answer(cad, "CIRCLE", "0,0,20", "5")
    expect(
      written(
        cad,
        "LOFT",
        "_PO",
        "FOO",
        "0,0,0",
        "_L",
        "",
        "_CO",
        "FOO",
        "_G0",
        "_CO",
        "",
        "_B",
        "-1",
        "FOO",
        "0",
        "_B",
        "",
        ""
      )
    ).toEqual([
      ...HEAD,
      `${SELECT} _PO`,
      "Specify loft start point:FOO",
      "Invalid point.",
      "Specify loft start point:0,0,0",
      `${SELECT} _L`,
      "1 found",
      SELECT,
      " 2 cross sections selected",
      `${POINTED} _CO`,
      "Enter loft start continuity [G0/G1] <G1>: FOO",
      "Invalid option keyword.",
      "Enter loft start continuity [G0/G1] <G1>: _G0",
      `${POINTED} _CO`,
      "Enter loft start continuity [G0/G1] <G0>:",
      `${POINTED} _B`,
      "Enter loft start bulge magnitude <0.5000>: -1",
      "Value must be positive.",
      "Enter loft start bulge magnitude <0.5000>: FOO",
      "Requires numeric distance or two points.",
      "Enter loft start bulge magnitude <0.5000>: 0",
      `${POINTED} _B`,
      "Enter loft start bulge magnitude <0.0000>:",
      POINTED,
    ])
    // G0: the cone (l41's straight start), the point a section in LIST.
    const solid = last(cad)
    expect(solid.brep.faces.map((f) => f.surface.kind)).toEqual([
      "cone",
      "plane",
    ])
    expect(brepVolume(solid.brep)).toBeCloseTo((Math.PI * 25 * 20) / 3, 6)
    expect(listed(cad)[1]).toBe("   Cross sections: 2")
    // The next run starts at G1 and 0.5 again (r1).
    answer(cad, "CIRCLE", "30,0,20", "5", "LOFT", "_PO", "30,0,0", "_L", "")
    expect(written(cad, "_CO", "")[1]).toBe(
      "Enter loft start continuity [G0/G1] <G1>:"
    )
  })

  it("rounds the start by default, ACIS's parabola (l42: its fit 641.4406, exact 641.4085)", () => {
    const cad = console()
    answer(cad, "CIRCLE", "0,0,20", "5", "LOFT", "_PO", "0,0,0", "_L", "", "")
    expect(brepVolume(last(cad).brep)).toBeCloseTo(641.4085, 4)
  })

  it("closes the set with an end point, asking the end's words (l36, l66)", () => {
    const cad = console()
    answer(cad, "CIRCLE", "0,0,0", "8")
    const said = written(cad, "LOFT", "_L", "_PO", "0,0,40", "_CO", "_G1")
    expect(said.slice(2)).toEqual([
      `${SELECT} _L`,
      "1 found",
      `${SELECT} _PO`,
      "Specify loft end point:0,0,40",
      " 2 cross sections selected",
      `${POINTED} _CO`,
      "Enter loft end continuity [G0/G1] <G1>: _G1",
    ])
    expect(written(cad, "_B", "1")).toEqual([
      `${POINTED} _B`,
      "Enter loft end bulge magnitude <0.5000>: 1",
    ])
    answer(cad, "")
    // Bulge 1 makes the side's radius run linearly: 8 v at 40 − 40 (1 − v)².
    expect(brepVolume(last(cad).brep)).toBeCloseTo((Math.PI * 64 * 40) / 2, 6)
  })

  it("asks the start's words then the end's, and refuses a point at each end (l37)", () => {
    const cad = console()
    answer(cad, "CIRCLE", "0,0,20", "5", "LOFT", "_PO", "0,0,0", "_L", "_PO")
    expect(written(cad, "0,0,40", "_CO", "", "")).toEqual([
      "Specify loft end point:0,0,40",
      " 3 cross sections selected",
      `${POINTED} _CO`,
      "Enter loft start continuity [G0/G1] <G1>:",
      "Enter loft end continuity [G0/G1] <G1>:",
    ])
    expect(written(cad, "").at(-1)).toBe("The selected entities are not valid.")
    expect(solids(cad)).toHaveLength(0)
  })

  it("filters an open curve out after a start point, and counts the point (l38)", () => {
    const cad = console()
    answer(cad, "LINE", "0,0,20", "10,0,20", "")
    expect(written(cad, "LOFT", "_PO", "0,0,0", "_L", "")).toEqual([
      ...HEAD,
      `${SELECT} _PO`,
      "Specify loft start point:0,0,0",
      `${SELECT} _L`,
      "Point may only be used with closed cross sections.",
      "1 found",
      "1 was filtered out",
      SELECT,
      " 1 cross sections selected",
      "At least two profiles must be selected.",
    ])
  })

  it("says why an end point has nothing closed to reach, three times (l39, l40)", () => {
    const open = console()
    answer(open, "LINE", "0,0,20", "10,0,20", "")
    expect(written(open, "LOFT", "_L", "_PO", "0,0,0", "")).toEqual([
      ...HEAD,
      `${SELECT} _L`,
      "1 found",
      `${SELECT} _PO`,
      "Specify loft end point:0,0,0",
      "Point may only be used with closed cross sections.",
      " 2 cross sections selected",
      "Point may only be used with closed cross sections.",
      POINTED,
      "Point may only be used with closed cross sections.",
      "The selected entities are not valid.",
    ])
    const none = console()
    const said = written(none, "LOFT", "_PO", "0,0,0", "_PO", "0,0,40", "")
    expect(said.slice(4)).toEqual([
      `${SELECT} _PO`,
      "Specify loft end point:0,0,40",
      "At least one cross section must be a curve.",
      " 2 cross sections selected",
      "At least one cross section must be a curve.",
      POINTED,
      "At least one cross section must be a curve.",
      "The selected entities are not valid.",
    ])
  })

  it("speaks Spanish (l35, l36)", () => {
    const cad = console(es)
    answer(cad, "CIRCULO", "0,0,20", "5")
    const said = written(cad, "SOLEVACION", "_PO", "0,0,0", "_L", "", "_CO", "")
    expect(said).toContain("Precise punto inicial de solevación:0,0,0")
    expect(said.at(-2)).toBe(
      "Indique una opción [Guías/Trayectoria/sólo Secciones transversales/Parámetros/COntinuidad/magnitud de Curvatura] <sólo Secciones transversales>: _CO"
    )
    expect(said.at(-1)).toBe(
      "Introduzca continuidad inicial de solevación [G0/G1] <G1>:"
    )
    expect(written(cad, "C", "").at(-1)).toBe(
      "Introduzca magnitud de curvatura inicial de solevación <0.5000>:"
    )
  })
})
