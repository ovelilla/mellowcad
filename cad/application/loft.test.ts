import { describe, expect, it } from "vitest"

import { type CadHarness, createHarness } from "../../test/harness"
import { brepArea, brepIsClosed, brepVolume } from "../geometry/solids"
import type { Solid3dEntity } from "../domain/entities"
import {
  parseDrawingFile,
  serializeDrawing,
} from "../serialization/drawingFile"
import { arcOf, circleOf, deg, p, snapshotOf } from "../../test/builders"
import { Vec3 } from "../geometry/Vec3"
import { arbitraryAxis, worldToAxes } from "../geometry/ocs"
import { withElevation, withNormal } from "../domain/elevation"
import type { Entity } from "../domain/entities"
import { es } from "../locales/es"
import { loftSettingsEnabled } from "./EngineState"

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

  it("takes no point with LOFTPARAM's Close, filtering what follows a start point out (l154)", () => {
    const cad = console()
    answer(cad, "LOFTPARAM", "15", "CIRCLE", "0,0,10", "10")
    answer(cad, "CIRCLE", "0,0,20", "5")
    expect(written(cad, "LOFT", "_PO", "0,0,0", "_ALL", "")).toEqual([
      ...HEAD,
      `${SELECT} _PO`,
      "Specify loft start point:0,0,0",
      "Point may not be used as cross section when closed option is set.",
      `${SELECT} _ALL`,
      "Point may not be used as cross section when closed option is set.",
      "Point may not be used as cross section when closed option is set.",
      "2 found",
      "2 were filtered out",
      SELECT,
      " 1 cross sections selected",
      "At least two profiles must be selected.",
    ])
  })

  it("says an end point takes no Close before the count, after it and at Enter (l155)", () => {
    const cad = console()
    answer(cad, "LOFTPARAM", "15", "CIRCLE", "0,0,10", "10")
    answer(cad, "CIRCLE", "0,0,20", "5", "LOFT", "_ALL")
    // WHY from the point on: AutoCAD's preview says 9376 for each circle
    // found under Close, which is not reproduced (the entry's Missing).
    expect(written(cad, "_PO", "0,0,30", "")).toEqual([
      `${SELECT} _PO`,
      "Specify loft end point:0,0,30",
      "Point may not be used as cross section when closed option is set.",
      " 3 cross sections selected",
      "Point may not be used as cross section when closed option is set.",
      POINTED,
      "Point may not be used as cross section when closed option is set.",
      "The selected entities are not valid.",
    ])
    expect(solids(cad)).toHaveLength(0)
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

/** A circle where AutoCAD would draw it round `normal`: its centre in that OCS. */
function circleAt(center: Vec3, radius: number, normal: Vec3): Entity {
  const q = worldToAxes(arbitraryAxis(normal)!, center)
  return withElevation(withNormal(circleOf(p(q.x, q.y), radius), normal), q.z)
}

/**
 * loft/l70's figure laid in plan: a quarter of a circle of 20 round (20, 0)
 * from (0, 0) to (20, 20), a circle square to it at each end, the path
 * drawn last (so `_L` picks it), the sections picked where they show.
 */
function quarter(start: number, end: number, extra: Entity[] = []): CadHarness {
  const cad = createHarness({
    entities: [
      circleAt({ x: 0, y: 0, z: 0 }, start, { x: 0, y: 1, z: 0 }),
      circleAt({ x: 20, y: 20, z: 0 }, end, { x: 1, y: 0, z: 0 }),
      ...extra,
      arcOf(p(20, 0), 20, deg(90), deg(180)),
    ],
  })
  answer(cad, "LUPREC", "4")
  return cad
}

const PATH = "Select path profile:"

/** The two sections, each by a crossing window round where it shows in plan, clear of the path. */
const SECTIONS = ["C", "2,-1", "4,1", "C", "19,22", "21,23", ""]

function pickSections(cad: CadHarness, name = "LOFT"): void {
  answer(cad, name, ...SECTIONS)
}

describe("LOFT Path", () => {
  it("bends the sections along an arc, erasing it with them (loft/l70, l71, l98)", () => {
    const cad = quarter(10, 5)
    pickSections(cad)
    // A single object's pick says no count (l69's trace).
    expect(written(cad, "_P", "_L")).toEqual([`${OPTION} _P`, `${PATH}_L`])
    const solid = last(cad)
    expect(brepIsClosed(solid.brep)).toBe(true)
    expect(brepVolume(solid.brep)).toBeCloseTo(5757.269233968793, 8)
    expect(solid.brep.faces.map((f) => f.surface.kind)).toEqual([
      "pathLoft",
      "plane",
      "plane",
    ])
    // DELOBJ 3: the path goes with the sections (l98).
    expect(cad.entities()).toHaveLength(1)
    expect(listed(cad).slice(0, 4)).toEqual([
      "      Solid type = Loft",
      "   Cross sections: 2",
      "       Path curve: 1",
      "     Guide curves: 0",
    ])
    const read = parseDrawingFile(
      serializeDrawing(
        snapshotOf(cad.entities(), {
          settings: cad.runtime.document.getSettings(),
        })
      )
    )
    const back = read.entities[0] as Solid3dEntity
    expect(brepVolume(back.brep)).toBeCloseTo(5757.269233968793, 8)
    expect(back.sweep).toEqual({ kind: "loft", sections: 2, path: true })
  })

  it("keeps the path with DELOBJ 1 and ignores Ruled (l98, l90)", () => {
    const cad = quarter(5, 5)
    answer(cad, "DELOBJ", "1", "LOFTNORMALS", "0")
    pickSections(cad)
    answer(cad, "_P", "_L")
    expect(brepVolume(last(cad).brep)).toBeCloseTo(2467.401100272339, 8)
    expect(cad.entities().map((e) => e.type)).toEqual(["arc", "solid3d"])
  })

  it("refuses a section as the path and what is no curve, ending (l95, l109)", () => {
    const cad = quarter(5, 5)
    pickSections(cad)
    answer(cad, "_P", "C", "2,-1", "4,1")
    expect(cad.commandLog().at(-1)).toBe(
      "Cross-section profile may not be selected as path profile."
    )
    expect(solids(cad)).toHaveLength(0)
    expect(cad.runtime.getState().commandLine.command).toBeNull()
  })

  it("asks again after FOO and ends at Enter (l96, l97)", () => {
    const cad = quarter(5, 5)
    pickSections(cad)
    answer(cad, "_P")
    expect(written(cad, "FOO")).toEqual([
      `${PATH}FOO`,
      "*Invalid selection*",
      "Expects a point or Window/Last/Crossing/BOX/ALL/Fence/WPolygon/CPolygon/Group/Previous/AUto/SUbobject/Object",
    ])
    answer(cad, "")
    expect(solids(cad)).toHaveLength(0)
    expect(cad.entities()).toHaveLength(3)
  })

  it("says ACIS's code where the path misses a section's plane (l77)", () => {
    const cad = console()
    answer(cad, "LINE", "0,0,-5", "0,0,10", "")
    answer(cad, "CIRCLE", "0,0,0", "10", "CIRCLE", "0,0,20", "5")
    answer(cad, "LOFT", "_ALL", "", "_P", "C", "-1,-1", "1,1")
    expect(cad.commandLog().at(-1)!.split("\n")).toEqual([
      "Modeling Operation Error:",
      "Error Code Number is 114024",
      "Modeling Operation Error:",
      "Error Code Number is 114024",
      "The selected entities are not valid.",
    ])
    expect(solids(cad)).toHaveLength(0)
  })

  it("speaks Spanish (l109)", () => {
    const cad = createHarness({
      locale: es,
      entities: [
        circleAt({ x: 0, y: 0, z: 0 }, 5, { x: 0, y: 1, z: 0 }),
        circleAt({ x: 20, y: 20, z: 0 }, 5, { x: 1, y: 0, z: 0 }),
        arcOf(p(20, 0), 20, deg(90), deg(180)),
      ],
    })
    pickSections(cad, "SOLEVACION")
    expect(written(cad, "T")).toEqual([
      "Indique una opción [Guías/Trayectoria/sólo Secciones transversales/Parámetros] <sólo Secciones transversales>: T",
    ])
    expect(written(cad, "_L")).toEqual(["Designe perfil de trayectoria:_L"])
  })
})

const GUIDES = "Select guide profiles or [Join multiple edges]:"

/**
 * loft/l118 turned to lie in plan: circles of 10 square to Y at y = 0 and
 * y = 20, and the guide an arc from (10, 0) through (12, 5) to (10, 20),
 * drawn last; `extra` between them.
 */
function guided(top = 10, extra: Entity[] = []): CadHarness {
  const cx = -7.75
  const r = Math.hypot(10 - cx, 10)
  const a = Math.atan2(10, 10 - cx)
  const cad = createHarness({
    entities: [
      circleAt({ x: 0, y: 0, z: 0 }, 10, { x: 0, y: 1, z: 0 }),
      circleAt({ x: 0, y: 20, z: 0 }, top, { x: 0, y: 1, z: 0 }),
      ...extra,
      arcOf(p(cx, 10), r, -a, a),
    ],
  })
  answer(cad, "LUPREC", "4")
  return cad
}

/** The two circles, each by a crossing window round its middle in plan. */
const GUIDED = ["LOFT", "C", "-1,-1", "1,1", "C", "-1,19", "1,21", ""]

describe("LOFT Guides", () => {
  it("carries the section along one guide, erasing it with them (loft/l118, l128, l129)", () => {
    const cad = guided()
    answer(cad, ...GUIDED)
    expect(written(cad, "_G", "_L")).toEqual([
      `${OPTION} _G`,
      `${GUIDES}_L`,
      "1 found",
    ])
    expect(written(cad, "")).toEqual([GUIDES])
    const solid = last(cad)
    expect(brepIsClosed(solid.brep)).toBe(true)
    // MPDUMP's Brep.GetVolume and GetSurfaceArea.
    expect(brepVolume(solid.brep)).toBeCloseTo(2000 * Math.PI, 8)
    expect(brepArea(solid.brep)).toBeCloseTo(1913.680537605896, 7)
    expect(cad.entities()).toHaveLength(1)
    expect(listed(cad).slice(0, 4)).toEqual([
      "      Solid type = Loft",
      "   Cross sections: 2",
      "       Path curve: 0",
      "     Guide curves: 1",
    ])
    const read = parseDrawingFile(
      serializeDrawing(
        snapshotOf(cad.entities(), {
          settings: cad.runtime.document.getSettings(),
        })
      )
    )
    const back = read.entities[0] as Solid3dEntity
    expect(brepArea(back.brep)).toBeCloseTo(1913.680537605896, 7)
    expect(back.sweep).toEqual({ kind: "loft", sections: 2, guides: 1 })
  })

  it("keeps the guide with DELOBJ 1, and Ruled lofts as if it were not there (l130, l142)", () => {
    const cad = guided()
    answer(cad, "DELOBJ", "1", "LOFTNORMALS", "0", ...GUIDED, "_G", "_L", "")
    // A cylinder straight up, its side 2π × 10 × 20.
    expect(brepArea(last(cad).brep)).toBeCloseTo(
      400 * Math.PI + 200 * Math.PI,
      7
    )
    expect(cad.entities().map((e) => e.type)).toEqual(["arc", "solid3d"])
  })

  it("says no code with Ruled, even for a guide short of a section (l148)", () => {
    const cad = guided()
    answer(cad, "LINE", "10,0", "10,15", "")
    answer(cad, "LOFTNORMALS", "0", ...GUIDED, "_G")
    expect(written(cad, "_L", "")).toEqual([`${GUIDES}_L`, "1 found", GUIDES])
    expect(brepVolume(last(cad).brep)).toBeCloseTo(2000 * Math.PI, 8)
  })

  it("filters out what is no curve, its reason run into the count (l126)", () => {
    const cad = guided()
    answer(cad, "BOX", "30,30,0", "40,40,10")
    answer(cad, ...GUIDED, "_G")
    expect(written(cad, "_L")).toEqual([
      `${GUIDES}_L`,
      "Selected guide curve is not a valid type.1 found",
      "1 was filtered out",
    ])
    // Enter with none ends LOFT, nothing made (l117).
    answer(cad, "")
    expect(solids(cad)).toHaveLength(1)
    expect(cad.runtime.getState().commandLine.command).toBeNull()
  })

  it("says ACIS's code for a section as it is found, and refuses it at Enter (l116)", () => {
    const cad = guided()
    answer(cad, ...GUIDED, "_G")
    expect(written(cad, "C", "-1,-1", "1,1").slice(-3)).toEqual([
      "Modeling Operation Error:",
      "Error Code Number is 114083",
      "1 found",
    ])
    answer(cad, "")
    expect(cad.commandLog().at(-1)).toBe(
      "Cross-section profile may not be selected as guide profile."
    )
    expect(solids(cad)).toHaveLength(0)
  })

  it("says 114036 for a guide short of a section, as found and at Enter (l115, l131)", () => {
    const cad = guided()
    answer(cad, "LINE", "10,0", "10,15", "")
    answer(cad, ...GUIDED, "_G")
    expect(written(cad, "_L")).toEqual([
      `${GUIDES}_L`,
      "Modeling Operation Error:",
      "Error Code Number is 114036",
      "1 found",
    ])
    expect(written(cad, "")).toEqual([
      GUIDES,
      "Modeling Operation Error:",
      "Error Code Number is 114036",
      "The selected entities are not valid.",
    ])
    expect(solids(cad)).toHaveLength(0)
  })

  it("says only the last line where AutoCAD lofts by a law not built (l137)", () => {
    const cad = guided(5)
    answer(cad, "LINE", "10,0", "5,20", "")
    answer(cad, ...GUIDED, "_G", "_L")
    expect(written(cad, "")).toEqual([
      GUIDES,
      "The selected entities are not valid.",
    ])
    expect(solids(cad)).toHaveLength(0)
  })

  it("speaks Spanish (l116, l126)", () => {
    const cad = createHarness({ locale: es })
    answer(cad, "_CIRCLE", "0,0", "10", "_CIRCLE", "0,0,20", "10")
    answer(cad, "SOLEVACION", "_ALL", "", "G")
    expect(cad.commandLog().at(-1)).toBe(
      "Indique una opción [Guías/Trayectoria/sólo Secciones transversales/Parámetros] <sólo Secciones transversales>: G"
    )
    expect(written(cad, "U").at(0)).toBe(
      "Designe perfiles guía o [Unir varias aristas]:U"
    )
  })
})

describe("LOFT's Loft Settings dialog", () => {
  const dialog = (cad: CadHarness) => cad.runtime.getState().loftSettingsDialog

  function threeCircles(cad: CadHarness): CadHarness {
    return answer(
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
  }

  it("opens on the drawing's variables, and Cancel asks the options again (desktop loft/d01)", () => {
    const cad = console()
    answer(cad, "LOFTNORMALS", "3", "CIRCLE", "0,0,0", "5")
    answer(cad, "CIRCLE", "0,0,20", "10")
    expect(written(cad, "LOFT", "_ALL", "", "_S").slice(-1)).toEqual([
      `${OPTION} _S`,
    ])
    expect(dialog(cad)).toEqual({
      settings: {
        surface: "normal",
        normalTo: "end",
        startAngle: 90,
        endAngle: 90,
        startMagnitude: 0,
        endMagnitude: 0,
        startContinuity: "G0",
        endContinuity: "G0",
        startBulge: 0,
        endBulge: 0,
        close: false,
        periodic: false,
      },
      canClose: false,
      tips: { start: false, end: false },
      anglePrecision: 0,
    })
    expect(cad.runtime.getState().commandLine.question).toBeNull()
    cad.runtime.answerLoftSettings(null)
    expect(dialog(cad)).toBeNull()
    expect(
      cad.runtime
        .getState()
        .commandLine.question?.map((span) => span.text)
        .join("")
    ).toBe(OPTION)
    // Cross sections only then lofts by the variables: Normal to the end is
    // not built.
    expect(written(cad, "").at(-1)).toBe("The selected entities are not valid.")
  })

  it("lofts with its OK and ends, writing no variable, in one step (d01)", () => {
    const cad = threeCircles(console())
    answer(cad, "LOFT", "_ALL", "", "_S")
    const shown = dialog(cad)!
    expect(shown.canClose).toBe(true)
    expect(shown.settings.surface).toBe("smooth")
    cad.runtime.answerLoftSettings({ ...shown.settings, surface: "ruled" })
    expect(dialog(cad)).toBeNull()
    expect(cad.runtime.getState().activeToolId).not.toBe("loft")
    // l23's two cones, Ruled, while LOFTNORMALS stays Smooth Fit.
    expect(brepVolume(last(cad).brep)).toBeCloseTo(7330.3829, 4)
    expect(cad.runtime.document.getSettings().loftNormals).toBe(1)
    expect(cad.entities()).toHaveLength(1)
    answer(cad, "U")
    expect(cad.entities()).toHaveLength(3)
  })

  it("says the last line for what the kernel does not build, as the variables do", () => {
    for (const choice of [
      { surface: "normal" as const, normalTo: "start" as const },
      { surface: "draft" as const, startAngle: 30, startMagnitude: 1 },
      { surface: "smooth" as const, close: true, periodic: true },
    ]) {
      const cad = threeCircles(console())
      answer(cad, "LOFT", "_ALL", "", "_S")
      const from = cad.commandLog().length
      cad.runtime.answerLoftSettings({ ...dialog(cad)!.settings, ...choice })
      expect(cad.commandLog().slice(from)).toEqual([
        "The selected entities are not valid.",
      ])
      expect(solids(cad)).toHaveLength(0)
      expect(cad.runtime.getState().activeToolId).not.toBe("loft")
      const settings = cad.runtime.document.getSettings()
      expect([settings.loftNormals, settings.loftParam]).toEqual([1, 7])
    }
  })

  it("sets a point's continuity and bulge, which open on the run's (l35, l41)", () => {
    const cad = console()
    answer(cad, "CIRCLE", "0,0,20", "5", "LOFT", "_PO", "0,0,0", "_L", "")
    answer(cad, "_S")
    const shown = dialog(cad)!
    expect(shown.tips).toEqual({ start: true, end: false })
    expect(shown.settings.startContinuity).toBe("G1")
    expect(shown.settings.startBulge).toBe(0.5)
    cad.runtime.answerLoftSettings({
      ...shown.settings,
      startContinuity: "G0",
    })
    // G0: the cone from the point.
    expect(brepVolume(last(cad).brep)).toBeCloseTo((Math.PI * 25 * 20) / 3, 6)
  })

  it("lofts G2 at a point as G1 (desktop loft/d02)", () => {
    const g1 = console()
    answer(g1, "CIRCLE", "0,0,20", "10", "LOFT", "_PO", "0,0,0", "_L", "", "")
    const cad = console()
    answer(
      cad,
      "CIRCLE",
      "0,0,20",
      "10",
      "LOFT",
      "_PO",
      "0,0,0",
      "_L",
      "",
      "_S"
    )
    cad.runtime.answerLoftSettings({
      ...dialog(cad)!.settings,
      startContinuity: "G2",
    })
    // d02 and the console's G1 both made 2565.762225594191.
    expect(brepVolume(last(cad).brep)).toBeCloseTo(brepVolume(last(g1).brep), 9)
  })

  it("says twice that a point takes no Close, then the last line (d02)", () => {
    const cad = console()
    answer(cad, "CIRCLE", "0,0,10", "10", "CIRCLE", "0,0,20", "5")
    answer(cad, "LOFT", "_PO", "0,0,0", "_ALL", "", "_S")
    const shown = dialog(cad)!
    // The point counts towards Close's three sections.
    expect(shown.canClose).toBe(true)
    const from = cad.commandLog().length
    cad.runtime.answerLoftSettings({ ...shown.settings, close: true })
    expect(
      cad
        .commandLog()
        .slice(from)
        .flatMap((line) => line.split("\n"))
    ).toEqual([
      "Point may not be used as cross section when closed option is set.",
      "Point may not be used as cross section when closed option is set.",
      "The selected entities are not valid.",
    ])
    expect(solids(cad)).toHaveLength(0)
  })

  it("lofts a point with G2 left in the list under Ruled, which reads no continuity", () => {
    const cad = console()
    answer(cad, "CIRCLE", "0,0,20", "5", "LOFT", "_PO", "0,0,0", "_L", "", "_S")
    cad.runtime.answerLoftSettings({
      ...dialog(cad)!.settings,
      surface: "ruled",
      startContinuity: "G2",
    })
    expect(brepVolume(last(cad).brep)).toBeCloseTo((Math.PI * 25 * 20) / 3, 6)
  })

  it("enables each control as the desktop's dialog does (d01)", () => {
    const shown = {
      settings: {
        surface: "smooth" as const,
        normalTo: "all" as const,
        startAngle: 90,
        endAngle: 90,
        startMagnitude: 0,
        endMagnitude: 0,
        startContinuity: "G0" as const,
        endContinuity: "G0" as const,
        startBulge: 0,
        endBulge: 0,
        close: false,
        periodic: false,
      },
      canClose: false,
      tips: { start: false, end: false },
      anglePrecision: 0,
    }
    // Two circles: Smooth Fit's lists and Close greyed.
    expect(loftSettingsEnabled(shown, shown.settings)).toEqual({
      normalTo: false,
      draft: false,
      startTip: false,
      endTip: false,
      startBulge: false,
      endBulge: false,
      endsShaped: true,
      close: false,
      periodic: false,
    })
    const three = { ...shown, canClose: true }
    const closed = { ...shown.settings, close: true }
    expect(loftSettingsEnabled(three, closed)).toMatchObject({
      endsShaped: false,
      close: true,
      periodic: true,
    })
    expect(
      loftSettingsEnabled(three, { ...closed, surface: "ruled" })
    ).toMatchObject({ close: true, periodic: false })
    expect(
      loftSettingsEnabled(three, { ...shown.settings, surface: "draft" })
    ).toMatchObject({ draft: true, close: false })
    // A start point: its list takes input, its bulge only off G0 (d02).
    const pointed = { ...shown, tips: { start: true, end: false } }
    expect(loftSettingsEnabled(pointed, shown.settings)).toMatchObject({
      startTip: true,
      startBulge: false,
      endTip: false,
      endBulge: false,
    })
    expect(
      loftSettingsEnabled(pointed, { ...shown.settings, startContinuity: "G2" })
    ).toMatchObject({ startTip: true, startBulge: true })
  })
})
