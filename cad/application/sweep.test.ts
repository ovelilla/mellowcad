import { describe, expect, it } from "vitest"

import { type CadHarness, createHarness } from "../../test/harness"
import { brepBox, brepIsClosed, brepVolume } from "../geometry/solids"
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

const sweepLength = (solid: Solid3dEntity) =>
  solid.sweep?.kind === "sweep" ? solid.sweep.length : NaN

function console(locale?: typeof es): CadHarness {
  const cad = createHarness(locale ? { locale } : {})
  answer(cad, "LUPREC", "4")
  cad.moveTo({ x: 289.98397, y: 116.30379 })
  return cad
}

function listed(cad: CadHarness): string[] {
  return written(cad, "_LIST", "_L", "")
    .slice(4)
    .flatMap((line) => line.split("\n"))
    .slice(4)
}

const PATH = "Select sweep path or [Alignment/Base point/Scale/Twist]:"

describe("SWEEP", () => {
  it("sweeps a circle along a line into a cylinder, erasing both (sweep/s01)", () => {
    const cad = console()
    answer(cad, "LINE", "20,-30", "20,30", "", "CIRCLE", "0,0", "5")
    expect(written(cad, "SWEEP", "_L", "", "20,0")).toEqual([
      "SWEEP",
      "Current wire frame density:  ISOLINES=4, Closed profiles creation mode = Solid",
      "Select objects to sweep or [MOde]: _L",
      "1 found",
      "Select objects to sweep or [MOde]:",
      `${PATH} 20,0`,
    ])
    expect(brepIsClosed(last(cad).brep)).toBe(true)
    expect(brepVolume(last(cad).brep)).toBeCloseTo(4712.389, 3)
    // DELOBJ 3: the profile and the path are gone (s28's db lines).
    expect(cad.entities()).toHaveLength(1)
    expect(listed(cad)).toEqual([
      "      Solid type = Sweep",
      "     Sweep length: 60.0000",
      " Profile rotation: 0",
      " Scale along path: 1.0000",
      " Twist along path: 0",
      "             Bank: Off",
      "   Bounding Box: Lower Bound X = 15.0000  , Y = -30.0000 , Z = -5.0000",
      "                 Upper Bound X = 25.0000  , Y = 30.0000  , Z = 5.0000",
    ])
  })

  it("asks its options and refuses what they do not take, then says it cannot sweep a path in its profile's plane (s02)", () => {
    const cad = console()
    answer(cad, "LINE", "20,-30", "20,30", "", "RECTANG", "0,0", "4,2")
    answer(cad, "SWEEP", "_L", "")
    expect(
      written(
        cad,
        "FOO",
        "_A",
        "FOO",
        "_N",
        "_B",
        "FOO",
        "1,1",
        "_S",
        "FOO",
        "0",
        "-1",
        "2",
        "_T",
        "FOO",
        "90",
        "20,0"
      )
    ).toEqual([
      `${PATH} FOO`,
      "*Invalid selection*",
      "Expects a point or Window/Last/Crossing/BOX/ALL/Fence/WPolygon/CPolygon/Group/Previous/AUto/SUbobject/Object",
      `${PATH} _A`,
      "Align sweep object perpendicular to path before sweep [Yes/No]<Yes>: FOO",
      "Invalid option keyword.",
      "Align sweep object perpendicular to path before sweep [Yes/No]<Yes>: _N",
      `${PATH} _B`,
      "Specify base point: FOO",
      "Invalid point.",
      "Specify base point: 1,1",
      `${PATH} _S`,
      "Enter scale factor or [Reference/Expression]<1.0000>: FOO",
      "Requires numeric value or option keyword.",
      "Enter scale factor or [Reference/Expression]<1.0000>: 0",
      "Value must be positive and nonzero.",
      "Enter scale factor or [Reference/Expression]<1.0000>: -1",
      "Value must be positive and nonzero.",
      "Enter scale factor or [Reference/Expression]<1.0000>: 2",
      `${PATH} _T`,
      "Enter twist angle or allow banking for a non-planar sweep path [Bank/EXpression]<0.0000>: FOO",
      "Requires valid numeric angle, two points, or option keyword.",
      "Enter twist angle or allow banking for a non-planar sweep path [Bank/EXpression]<0.0000>: 90",
      `${PATH} 20,0`,
      "Path curve is coplanar with or tangent to the plane of the profile curve.",
      "Unable to sweep 1 selected objects.",
    ])
    expect(solids(cad)).toHaveLength(0)
    expect(cad.runtime.getState().commandLine.command).toBeNull()
  })

  it("takes Reference as the first length over the second, banks until an angle, each answer this run's default (s06, s45, s69)", () => {
    const cad = console()
    answer(cad, "LINE", "20,-30", "20,30", "", "CIRCLE", "0,0", "5")
    answer(cad, "SWEEP", "_L", "")
    expect(
      written(
        cad,
        "_S",
        "_R",
        "2",
        "10",
        "_S",
        "",
        "_T",
        "_B",
        "_T",
        "45",
        "_T",
        ""
      )
    ).toEqual([
      `${PATH} _S`,
      "Enter scale factor or [Reference/Expression]<1.0000>: _R",
      "Specify start reference length <1.0000>: 2",
      "Specify end reference length <1.0000>: 10",
      `${PATH} _S`,
      "Enter scale factor or [Reference/Expression]<0.2000>:",
      `${PATH} _T`,
      "Enter twist angle or allow banking for a non-planar sweep path [Bank/EXpression]<0.0000>: _B",
      `${PATH} _T`,
      "Enter twist angle or allow banking for a non-planar sweep path [Bank/EXpression]<Bank>: 45",
      `${PATH} _T`,
      "Enter twist angle or allow banking for a non-planar sweep path [Bank/EXpression]<45.0000>:",
    ])
    // Scaled to a fifth along the line, a frustum; the twist turns a
    // circle laid from its centre onto itself.
    expect(written(cad, "20,0")).toEqual([`${PATH} 20,0`])
    const made = last(cad)
    expect(brepVolume(made.brep)).toBeCloseTo(
      (Math.PI * 25 * 60 * (1 + 0.2 + 0.04)) / 3,
      6
    )
    expect(made.sweep).toMatchObject({ scale: 0.2, bank: false })
    answer(cad, "CIRCLE", "0,0", "5", "SWEEP", "_L", "")
    expect(written(cad, "_A", "", "_S", "", "_T", "")).toEqual([
      `${PATH} _A`,
      "Align sweep object perpendicular to path before sweep [Yes/No]<Yes>:",
      `${PATH} _S`,
      "Enter scale factor or [Reference/Expression]<1.0000>:",
      `${PATH} _T`,
      "Enter twist angle or allow banking for a non-planar sweep path [Bank/EXpression]<0.0000>:",
    ])
  })

  it("refuses the profile, a region and an XLINE as the path, and asks again (s15, s49, s67)", () => {
    const cad = console()
    answer(cad, "RECTANG", "20,0", "40,10", "REGION", "_L", "")
    answer(cad, "XLINE", "60,0", "60,10", "", "CIRCLE", "0,0", "2")
    answer(cad, "SWEEP", "_L", "")
    expect(written(cad, "_L", "40,5", "60,5", "")).toEqual([
      `${PATH} _L`,
      "Profile curve may not be selected as path curve.",
      `${PATH} 40,5`,
      "The selected path curve is not valid.",
      `${PATH} 60,5`,
      "Path object is not a valid type.",
      "The selected path curve is not valid.",
      PATH,
    ])
    expect(solids(cad)).toHaveLength(0)
  })

  it("keeps the path at DELOBJ 1 and asks at -2 (s52, s54)", () => {
    const cad = console()
    answer(cad, "DELOBJ", "1", "LINE", "20,-30", "20,30", "")
    answer(cad, "CIRCLE", "0,0", "5", "SWEEP", "_L", "", "20,0")
    expect(cad.entities().map((e) => e.type)).toEqual(["line", "solid3d"])
    answer(cad, "ERASE", "_ALL", "", "DELOBJ", "-2", "LINE", "20,-30", "20,30")
    answer(cad, "", "CIRCLE", "0,0", "5", "SWEEP", "_L", "")
    expect(written(cad, "20,0", "")).toEqual([
      `${PATH} 20,0`,
      "Erase defining objects? [Yes/No] <Yes>:",
    ])
    expect(cad.entities().map((e) => e.type)).toEqual(["solid3d"])
  })

  it("keeps a profile it could not sweep while it erases the one it did", () => {
    const cad = console()
    answer(cad, "ARC", "_C", "40,0", "60,0", "20,0")
    answer(cad, "CIRCLE", "-20,0", "5", "CIRCLE", "20,0", "5")
    answer(cad, "SWEEP", "-15,0", "25,0", "", "_B", "0,0")
    // Laid from between them, one crosses the arc's axis.
    expect(written(cad, "60,0")).toEqual([
      `${PATH} 60,0`,
      "Unable to sweep 1 selected objects.",
    ])
    expect(cad.entities().map((e) => e.type)).toEqual(["circle", "solid3d"])
  })

  it("starts Last's path at the end nearer the WCS's origin, a tie at its start (s23, s24, s28, s39)", () => {
    const box = (from: string, to: string) => {
      const cad = console()
      answer(cad, "RECTANG", "0,0", "4,2", "LINE", from, to, "")
      answer(cad, "ZOOM", "_E", "SWEEP", "2,0", "", "_L")
      return brepBox(last(cad).brep)!
    }
    // s24 and s28: the same solid whichever way the line was drawn.
    expect(box("50,50", "20,20")).toEqual(box("20,20", "50,50"))
    // s23 and s39: equidistant ends, each from where it was drawn.
    expect(box("30,20", "-30,20").max.y).toBeCloseTo(20 + 36 / 19, 9)
    expect(box("-30,20", "30,20").max.y).toBeCloseTo(24 - 36 / 19, 9)
  })

  it("runs a path from the end nearer its pick, a polyline of arcs as a line (s36–s38, s137–s165)", () => {
    // A circle of 1 laid from 3 to the left of the path: the box tells the
    // way it ran. MASSPROP's boxes, each probe's.
    const swept = (path: string[], at: string) => {
      const cad = console()
      answer(cad, ...path, "CIRCLE", "0,0", "1", "ZOOM", "_E")
      answer(cad, "SWEEP", "_L", "", "_B", "-3,0", at)
      const { min, max } = brepBox(last(cad).brep)!
      return [min.x, max.x, min.y, max.y].map((x) => +x.toFixed(4) + 0)
    }
    const line = ["LINE", "0,0", "60,0", ""]
    expect(swept(line, "29,0")).toEqual([0, 60, 2, 4])
    expect(swept(line, "31,0")).toEqual([0, 60, -4, -2])
    const arc = ["ARC", "_C", "0,0", "30,0", "-30,0"]
    expect(swept(arc, "5.209445,29.544233")).toEqual([-34, 34, 0, 34])
    expect(swept(arc, "-5.209445,29.544233")).toEqual([-28, 28, 0, 28])
    // Nearer the end in plan, though not along the path (s146–s148, s151).
    const steps = ["PLINE", "0,0", "40,0", "40,10", "60,10", ""]
    expect(swept(steps, "25,0")).toEqual([0, 60, 2, 14])
    expect(swept(steps, "38,0")).toEqual([0, 60, -4, 8])
    expect(swept(["PLINE", "0,0", "50,0", "50,2", "5,2", ""], "20,0")).toEqual([
      0, 54, -4, 6,
    ])
    // A line then an arc picked at the arc's middle, nearer the end (s161).
    const bend = ["PLINE", "0,0", "40,0", "_A", "50,10", ""]
    expect(swept(bend, "47.071068,2.928932")).toEqual([0, 54, -4, 10])
  })

  it("lays X along +Y where an arc starts along either ±X, a line along −X along −Y (s138, s166–s177)", () => {
    const box = (path: string[], at: string) => {
      const cad = console()
      answer(cad, ...path, "CIRCLE", "0,0", "1", "ZOOM", "_E")
      answer(cad, "SWEEP", "_L", "", "_B", "-3,0", at)
      const { min, max } = brepBox(last(cad).brep)!
      return {
        y: [+min.y.toFixed(4) + 0, +max.y.toFixed(4) + 0],
        v: brepVolume(last(cad).brep),
      }
    }
    expect(box(["LINE", "60,0", "0,0", ""], "55,0").y).toEqual([-4, -2])
    // Counterclockwise from 270° (+X) and from 90° (−X), each picked near
    // its start: the circle 3 above either start, inside and outside.
    const inside = box(
      ["ARC", "_C", "0,0", "0,-30", "30,0"],
      "5.209445,-29.544233"
    )
    expect(inside.y).toEqual([-28, 0])
    expect(inside.v).toBeCloseTo(133.2397, 4)
    const outside = box(
      ["ARC", "_C", "0,0", "0,30", "-30,0"],
      "-5.209445,29.544233"
    )
    expect(outside.y).toEqual([0, 34])
    expect(outside.v).toBeCloseTo(162.8485, 4)
    // A polyline's arcs, clockwise, from 270° (−X) and run back to 90° (−X).
    for (const [path, at, v] of [
      [
        ["PLINE", "0,-30", "_A", "_CE", "0,0", "_A", "-90", ""],
        "-5.209445,-29.544233",
        133.2397,
      ],
      [
        ["PLINE", "-30,0", "_A", "_CE", "0,0", "_A", "-90", ""],
        "-5.209445,29.544233",
        162.8485,
      ],
    ] as const) {
      expect(box([...path], at).v).toBeCloseTo(v, 4)
    }
  })

  it("sweeps s131–s136 through the command as AutoCAD does, the corner between two arcs", () => {
    // Each path picked at its second arc's middle, nearer its end: run from
    // (60, 20), its tangent along −X, X along +Y (above). MASSPROP's figures;
    // s131's and s132's circles ACIS's fitted surface, 1e-4 and 1.5e-3 from
    // the rule's 713.7750068 and 837.0674941.
    const hill = [
      "PLINE",
      "20,20",
      "_A",
      "_D",
      "20,10",
      "40,0",
      "_D",
      "40,10",
      "60,20",
      "",
    ]
    const valley = [
      "PLINE",
      "20,-20",
      "_A",
      "_D",
      "20,-10",
      "40,0",
      "_D",
      "40,10",
      "60,20",
      "",
    ]
    const circle = ["CIRCLE", "0,0", "2"]
    const rectangle = ["RECTANG", "0,0", "4,2"]
    for (const [path, profile, base, volume, digits] of [
      [hill, circle, "-3,0", 713.7749, 3],
      [valley, circle, "-3,0", 837.069, 2],
      [hill, circle, "3,0", 864.9666, 4],
      [valley, circle, "3,0", 746.5313, 4],
      [hill, rectangle, "-3,0", 421.5763, 4],
      [valley, rectangle, "-3,0", 554.8044, 4],
    ] as const) {
      const cad = console()
      answer(cad, ...path, ...profile, "ZOOM", "_E")
      answer(cad, "SWEEP", "_L", "", "_B", base, "45.857864,14.142136")
      expect(brepIsClosed(last(cad).brep)).toBe(true)
      expect(brepVolume(last(cad).brep)).toBeCloseTo(volume, digits)
    }
    // WHY 120 s: six corners between two arcs, 1 to 3 s each alone; under
    // the gate's coverage beside every other file, 37 s.
  }, 120_000)

  it("cuts short the corner between two arcs reached through an offset shrinking into it as AutoCAD does (s158, s178, s179, s187), and refuses it where both shrink (s185)", () => {
    // The first piece less the second's hole, nothing else of the second
    // piece but the wall it is cut by (s178's MPDUMP: the two tori and the
    // start's cap). MASSPROP's figures, its tori fitted: by an integral of
    // that region, 77.8275931, 322.2257386, 169.3995704 and 77.6072292.
    const path = (end: string) => [
      "PLINE",
      "20,20",
      "_A",
      "_D",
      "20,10",
      "40,0",
      "_D",
      "40,10",
      end,
      "",
    ]
    const circle = (r: string) => ["CIRCLE", "0,0", r]
    for (const [end, profile, volume, digits] of [
      ["60,20", circle("1"), 77.8282, 2],
      ["60,20", circle("2"), 322.229, 2],
      ["60,20", ["RECTANG", "0,0", "4,2"], 169.3996, 4],
      ["70,30", circle("1"), 77.6092, 2],
    ] as const) {
      const cad = console()
      answer(cad, ...path(end), ...profile, "ZOOM", "_E")
      answer(cad, "SWEEP", "_L", "", "_B", "-3,0", "20.303845,16.527036")
      expect(brepIsClosed(last(cad).brep)).toBe(true)
      expect(brepVolume(last(cad).brep)).toBeCloseTo(volume, digits)
    }
    // Both offsets shrinking (s185, Brep.GetVolume 90.8371223): refused,
    // AutoCAD's choice of what to keep not found (`arcsCut`).
    const cad = console()
    answer(cad, ...path("30,10"), ...circle("1"), "ZOOM", "_E")
    answer(cad, "SWEEP", "_L", "", "_B", "-3,0")
    expect(written(cad, "20.303845,16.527036")).toEqual([
      `${PATH} 20.303845,16.527036`,
      "Unable to sweep 1 selected objects.",
    ])
    // WHY 120 s: four sweeps cut by booleans, 1 to 3 s each alone.
  }, 120_000)

  it("mitres a rectangle round a polyline's corner and runs on round a closed one (s55, s60)", () => {
    const cad = console()
    answer(cad, "PLINE", "20,0", "60,0", "60,40", "")
    answer(cad, "RECTANG", "0,0", "4,2", "SWEEP", "_L", "", "30,0")
    expect(brepVolume(last(cad).brep)).toBeCloseTo(638.3158, 3)
    expect(last(cad).brep.faces).toHaveLength(8)
    answer(cad, "RECTANG", "20,100", "60,140", "RECTANG", "0,0", "4,2")
    answer(cad, "SWEEP", "_L", "", "60,120")
    expect(brepVolume(last(cad).brep)).toBeCloseTo(1273.2632, 3)
    expect(listed(cad)[1]).toBe("     Sweep length: 0.0000")
  })

  it("is one undo step, and its history survives the file (s01)", () => {
    const cad = console()
    answer(cad, "LINE", "20,-30", "20,30", "", "CIRCLE", "0,0", "5")
    const before = snapshotOf(cad.entities())
    answer(cad, "SWEEP", "_L", "", "20,0")
    const document = cad.runtime.document
    const file = parseDrawingFile(
      serializeDrawing(
        snapshotOf(document.getEntities(), { settings: document.getSettings() })
      )
    )
    expect(file.entities.find((e) => e.type === "solid3d")).toEqual(last(cad))
    expect(last(cad).sweep).toMatchObject({ kind: "sweep", length: 60 })
    answer(cad, "U")
    expect(snapshotOf(cad.entities())).toEqual(before)
  })

  it("speaks Spanish AutoCAD's words (sweep/s02, s06 es-ES)", () => {
    const cad = console(es)
    answer(cad, "LINEA", "20,-30", "20,30", "", "CIRCULO", "0,0", "5")
    expect(written(cad, "BARRIDO", "_L", "", "_A", "", "20,0")).toEqual([
      "BARRIDO",
      "Densidad de estructura alámbrica actual: ISOLINES=4, Modo de creación de perfiles cerrados = Sólido",
      "Designe objetos para barrer o [MOdo]: _L",
      "1 encontrados",
      "Designe objetos para barrer o [MOdo]:",
      "Designe trayectoria de barrido o [Alineación/PUntobase/Escala/torsióN]: _A",
      "Alinear objeto barrido perpendicular a la trayectoria antes de barrido [Sí/No] <Sí>:",
      "Designe trayectoria de barrido o [Alineación/PUntobase/Escala/torsióN]: 20,0",
    ])
    expect(listed(cad).slice(0, 6)).toEqual([
      "    Tipo de sólido = Barrido",
      "Longitud de barrido: 60.0000",
      "Rotación de perfil: 0",
      "Escala de trayectoria: 1.0000",
      "Torsión de trayectoria: 0",
      "          Peralte: DES",
    ])
  })
})

describe("SWEEP along the general sweep (phase 7b)", () => {
  const sweepAlong = (cad: CadHarness, pick: string, ...options: string[]) =>
    written(cad, "ZOOM", "_E", "SWEEP", "_L", "", ...options, pick)

  it("runs a spline exactly where ACIS fits one (s05: 1221.8824 of the fit)", () => {
    const cad = console()
    answer(
      cad,
      "SPLINE",
      "20,0",
      "40,20",
      "60,0",
      "80,30",
      "",
      "CIRCLE",
      "0,0",
      "2"
    )
    expect(sweepAlong(cad, "40,20").at(-1)).toBe(`${PATH} 40,20`)
    const made = last(cad)
    expect(brepIsClosed(made.brep)).toBe(true)
    // AutoCAD's spline (s114's MPDUMP: our knots and control points) is
    // 97.2343093 long, which its LIST rounds from its own reckoning to
    // 97.2344; its volume, 4π times the length, is 1221.8823671, as ACIS's
    // B-rep (MPDUMP, ssi/i14), and MASSPROP's 1221.8824.
    expect(sweepLength(made)).toBeCloseTo(97.2343093, 6)
    expect(brepVolume(made.brep)).toBeCloseTo(4 * Math.PI * 97.2343093, 5)
    expect(brepVolume(made.brep)).toBeCloseTo(1221.8824, 2)
  })

  it("mitres a 3D polyline as the planar one, Bank changing nothing (s79, s80: 564.2882)", () => {
    const volume = (...options: string[]) => {
      const cad = console()
      answer(cad, "3DPOLY", "20,0,0", "40,0,0", "40,20,10", "60,20,30", "")
      answer(cad, "RECTANG", "-2,-1", "2,1")
      sweepAlong(cad, "25,0", ...options)
      expect(brepIsClosed(last(cad).brep)).toBe(true)
      return { cad, v: brepVolume(last(cad).brep) }
    }
    const plain = volume()
    expect(plain.v).toBeCloseTo(564.2882, 4)
    const banked = volume("_T", "_B")
    expect(banked.v).toBeCloseTo(plain.v, 9)
    expect(listed(banked.cad)[5]).toBe("             Bank: On")
    expect(listed(plain.cad)[5]).toBe("             Bank: Off")
  })

  it("carries the profile along a 3D spline by the rotation-minimizing frame; Bank there is refused (s83, s84)", () => {
    const cad = console()
    answer(cad, "SPLINE", "20,0,0", "40,0,10", "60,20,0", "80,20,20", "")
    answer(cad, "RECTANG", "-2,-1", "2,1")
    sweepAlong(cad, "21,0")
    // ACIS's fit: 664.2852.
    expect(brepVolume(last(cad).brep)).toBeCloseTo(664.285, 3)
    expect(sweepLength(last(cad))).toBeCloseTo(83.0727, 3)
    answer(cad, "U")
    expect(sweepAlong(cad, "21,0", "_T", "_B").at(-1)).toBe(
      "Unable to sweep 1 selected objects."
    )
  })

  it("closes round an ellipse with no caps, and runs an elliptical arc (s95: 1217.4863, s96: 239.7372)", () => {
    const cad = console()
    answer(cad, "ELLIPSE", "_C", "40,0", "60,0", "10", "CIRCLE", "0,0", "2")
    sweepAlong(cad, "60,0")
    expect(brepVolume(last(cad).brep)).toBeCloseTo(1217.4863, 3)
    expect(listed(cad)[1]).toBe("     Sweep length: 0.0000")
    const arc = console()
    answer(arc, "ELLIPSE", "_A", "_C", "40,0", "60,0", "10", "0", "120")
    answer(arc, "RECTANG", "-2,-1", "2,1")
    sweepAlong(arc, "60,0")
    expect(sweepLength(last(arc))).toBeCloseTo(29.7867, 4)
    expect(brepVolume(last(arc).brep)).toBeCloseTo(239.7372, 3)
  })

  it("spreads a twist along a polyline by its length, refusing one with a corner (s89, s92)", () => {
    const cad = console()
    answer(cad, "PLINE", "20,0", "30,0", "_A", "40,10", "")
    answer(cad, "RECTANG", "-2,-1", "2,1")
    sweepAlong(cad, "21,0", "_T", "90")
    expect(brepIsClosed(last(cad).brep)).toBe(true)
    expect(brepVolume(last(cad).brep)).toBeCloseTo(205.6406, 3)
    // A segment and its arc, four faces each, and the two caps (s92's MPDUMP).
    expect(last(cad).brep.faces).toHaveLength(10)
    const corner = console()
    answer(corner, "PLINE", "20,0", "30,0", "30,30", "")
    answer(corner, "RECTANG", "-2,-1", "2,1")
    expect(sweepAlong(corner, "21,0", "_T", "90").at(-1)).toBe(
      "Unable to sweep 1 selected objects."
    )
  })

  it("scales and twists along a CV spline by its parameter, LIST writing the twist round a turn (s91, s99)", () => {
    const cad = console()
    answer(cad, "SPLINE", "_M", "_CV", "20,0", "21,0", "22,0", "50,0", "")
    answer(cad, "RECTANG", "-2,-1", "2,1")
    sweepAlong(cad, "21,0", "_T", "90", "_S", "0.5")
    expect(brepVolume(last(cad).brep)).toBeCloseTo(100.3505, 1)
    const arc = console()
    answer(arc, "ELLIPSE", "_A", "_C", "40,0", "60,0", "10", "0", "120")
    answer(arc, "RECTANG", "-2,-1", "2,1")
    sweepAlong(arc, "60,0", "_T", "-90")
    expect(listed(arc)[4]).toBe(" Twist along path: 270")
  })

  it("sweeps a profile left unaligned round an arc, turning it with the arc (s110: 139.5773)", () => {
    const cad = console()
    answer(cad, "UCS", "_X", "90")
    const a = "37.0710678118654752,-7.0710678118654752"
    const b = "37.0710678118654752,7.0710678118654752"
    answer(cad, "ARC", "_C", "30,0", a, b)
    answer(cad, "UCS", "_W", "CIRCLE", "0,0", "2")
    sweepAlong(cad, "37,0", "_A", "_N")
    expect(sweepLength(last(cad))).toBeCloseTo(15.708, 4)
    expect(brepIsClosed(last(cad).brep)).toBe(true)
    expect(brepVolume(last(cad).brep)).toBeCloseTo(139.5773, 3)
  })

  it("saves and reads its general sweep exactly", () => {
    const cad = console()
    answer(cad, "SPLINE", "20,0,0", "40,0,10", "60,20,0", "80,20,20", "")
    answer(cad, "RECTANG", "-2,-1", "2,1")
    sweepAlong(cad, "21,0", "_T", "45", "_S", "0.5")
    const made = last(cad)
    const document = cad.runtime.document
    const file = parseDrawingFile(
      serializeDrawing(
        snapshotOf(document.getEntities(), { settings: document.getSettings() })
      )
    )
    const read = file.entities.find(
      (e) => e.type === "solid3d"
    ) as Solid3dEntity
    expect(read).toEqual(made)
    expect(brepVolume(read.brep)).toBeCloseTo(brepVolume(made.brep), 9)
  })
})
