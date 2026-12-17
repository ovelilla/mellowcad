import { describe, expect, it } from "vitest"

import { type CadHarness, createHarness } from "../../../test/harness"
import { lineOf, p } from "../../../test/builders"
import { es } from "../../locales/es"
import { ru } from "../../locales/ru"
import { parseDrawingFile } from "../../serialization/drawingFile"

/** Typed at the command line and confirmed, as the probes type it. */
function answer(cad: CadHarness, ...texts: string[]): CadHarness {
  for (const text of texts) {
    cad.runtime.setCommandLineText(text)
    cad.runtime.submitCommandLine()
  }
  return cad
}

const OPTION =
  "Enter an option [?/Delete/Orthographic/Restore/Save/sEttings/Window]:"

/** The probes' drawing, a line 0,0 to 100,50, framed by ZOOM Extents. */
function framed(locale?: typeof es): CadHarness {
  const cad = createHarness({
    locale,
    entities: [lineOf(p(0, 0), p(100, 50), { id: "L" })],
  })
  return answer(cad, "_ZOOM", "_E")
}

const views = (cad: CadHarness) => cad.runtime.document.getSettings().namedViews

const viewSize = (cad: CadHarness) =>
  cad.runtime.viewport.height / cad.runtime.viewport.scale

const viewWidth = (cad: CadHarness) =>
  cad.runtime.viewport.width / cad.runtime.viewport.scale

/** The log since the last `-VIEW` started. */
function lastRun(cad: CadHarness): string[] {
  const log = cad.commandLog()
  return log.slice(log.lastIndexOf("-VIEW"))
}

describe("-VIEW's named views", () => {
  // probe view/p315
  it("lists the named-view options at its first prompt", () => {
    const cad = framed()
    cad.command("-VIEW")
    expect(cad.state().commandLine.prompt).toBe(`-VIEW ${OPTION}`)
    answer(cad, "E")
    expect(cad.commandLog().slice(-1)).toEqual(["Invalid option keyword."])
    expect(cad.activeToolId()).toBe("view")
  })

  // probes view/p317, p316
  it("saves the view shown and lists it, or says none match", () => {
    const cad = framed()
    answer(cad, "-VIEW", "?", "")
    expect(lastRun(cad)).toEqual([
      "-VIEW",
      `${OPTION} ?`,
      "Enter view name(s) to list <*>:",
      "Saved views:\n\n  No matching views found.",
    ])
    answer(cad, "-VIEW", "S", "V1")
    expect(lastRun(cad)).toEqual([
      "-VIEW",
      `${OPTION} S`,
      "Enter view name to save: V1",
      "UCSVIEW = 1  UCS will be saved with view",
    ])
    answer(cad, "-VIEW", "?", "*")
    expect(cad.commandLog().slice(-1)).toEqual([
      'Saved views:\n\nView name                        Space\n\n"V1"                               M',
    ])
    const [v1] = views(cad)
    expect(v1.height).toBeCloseTo(viewSize(cad))
    expect(v1.width).toBeCloseTo(viewWidth(cad))
    expect(v1.center).toBeCloseToPoint(p(50, 25))
    expect(v1.center.z).toBeCloseTo(0)
    expect(v1.visualStyle).toBe("2dWireframe")
    expect(v1.ucs?.name).toBeNull()
    expect(cad.activeToolId()).toBe("select")
  })

  // probe view/p318
  it("restores the view saved, whatever the zoom since", () => {
    const cad = framed()
    const size = viewSize(cad)
    answer(cad, "-VIEW", "S", "V1", "_ZOOM", "2X", "_PAN")
    cad.escape()
    answer(cad, "-VIEW", "R", "v1")
    expect(viewSize(cad)).toBeCloseTo(size)
    expect(cad.runtime.viewport.worldCenter()).toBeCloseToPoint(p(50, 25))
    expect(lastRun(cad)).toEqual([
      "-VIEW",
      `${OPTION} R`,
      "Enter view name to restore: v1",
    ])
  })

  // probes view/p370, p371
  it("asks before replacing a view of the name, keeping its name as saved", () => {
    const cad = framed()
    answer(cad, "-VIEW", "S", "Abc", "_ZOOM", "2X")
    answer(cad, "-VIEW", "S", "aBC", "FOO", "N")
    expect(lastRun(cad)).toEqual([
      "-VIEW",
      `${OPTION} S`,
      "Enter view name to save: aBC",
      'View "aBC" already exists.  Replace it? <N> FOO',
      "Yes or No, please.",
      'View "aBC" already exists.  Replace it? <N> N',
    ])
    expect(views(cad)[0].height).toBeCloseTo(viewSize(cad) * 2)
    answer(cad, "-VIEW", "S", "aBC", "Y")
    expect(cad.commandLog().slice(-1)).toEqual([
      "UCSVIEW = 1  UCS will be saved with view",
    ])
    expect(views(cad).map((view) => view.name)).toEqual(["Abc"])
    expect(views(cad)[0].height).toBeCloseTo(viewSize(cad))
  })

  // probes view/p372, p373, p374, p375, p376, p385
  it("refuses a name no view holds and one not saved, and ends at Enter", () => {
    const cad = framed()
    answer(cad, "-VIEW", "S", "A<B", "V*", "A-B$C_D")
    expect(lastRun(cad)).toEqual([
      "-VIEW",
      `${OPTION} S`,
      "Enter view name to save: A<B",
      "Invalid view name.",
      "Enter view name to save: V*",
      "Invalid view name.",
      "Enter view name to save: A-B$C_D",
      "UCSVIEW = 1  UCS will be saved with view",
    ])
    answer(cad, "-VIEW", "R", "FOO", "V*", "")
    expect(lastRun(cad)).toEqual([
      "-VIEW",
      `${OPTION} R`,
      "Enter view name to restore: FOO",
      'Cannot find view "FOO".',
      "Enter view name to restore: V*",
      "Invalid view name.",
      "Enter view name to restore:",
    ])
    answer(cad, "-VIEW", "S", "")
    expect(cad.activeToolId()).toBe("select")
    expect(views(cad)).toHaveLength(1)
  })

  // probes view/p377, p378
  it("deletes the views wild cards match, says when none does, and lists by pattern", () => {
    const cad = framed()
    for (const name of ["A1", "A2", "B1", "C1"]) answer(cad, "-VIEW", "S", name)
    answer(cad, "-VIEW", "?", "A*,C1")
    expect(cad.commandLog().slice(-1)[0].split("\n").slice(-3)).toEqual([
      '"A1"                               M',
      '"A2"                               M',
      '"C1"                               M',
    ])
    answer(cad, "-VIEW", "D", "a*,c1")
    expect(lastRun(cad)).toEqual([
      "-VIEW",
      `${OPTION} D`,
      "Enter view name(s) to delete: a*,c1",
    ])
    expect(views(cad).map((view) => view.name)).toEqual(["B1"])
    answer(cad, "-VIEW", "D", "ZZ")
    expect(cad.commandLog().slice(-1)).toEqual([
      "No matching view names found.",
    ])
    answer(cad, "-VIEW", "D", "")
    expect(cad.commandLog().slice(-1)).toEqual([
      "Enter view name(s) to delete:",
    ])
    expect(views(cad)).toHaveLength(1)
  })

  // dxf/x092: AutoCAD lists Front, Iso view, Plan, Twisted, Win saved otherwise.
  it("lists the views by name, not as saved", () => {
    const cad = framed()
    for (const name of ["Plan", "iso", "Front"]) answer(cad, "-VIEW", "S", name)
    answer(cad, "-VIEW", "?", "")
    expect(cad.commandLog().slice(-1)[0].split("\n").slice(-3)).toEqual([
      '"Front"                            M',
      '"iso"                              M',
      '"Plan"                             M',
    ])
  })

  // probe view/p384: a long name pushes the column out, four spaces kept.
  it("lists a long name with its column pushed out", () => {
    const cad = framed()
    answer(cad, "-VIEW", "S", "ABCDEFGHIJKLMNOPQRSTUVWXYZABCDEFGHIJ")
    answer(cad, "-VIEW", "?", "")
    expect(cad.commandLog().slice(-1)[0].split("\n").pop()).toBe(
      '"ABCDEFGHIJKLMNOPQRSTUVWXYZABCDEFGHIJ"    M'
    )
  })

  // probes view/p320, p382, p387, p388
  it("saves a window of the view, fitted in the window when restored, with no word", () => {
    const cad = framed()
    const size = viewSize(cad)
    answer(cad, "-VIEW", "W", "V2", "0,0", "50,20")
    expect(lastRun(cad)).toEqual([
      "-VIEW",
      `${OPTION} W`,
      "Enter view name to save: V2",
      "Specify first corner: 0,0",
      "Specify opposite corner: 50,20",
    ])
    // Window shows nothing: the view stays.
    expect(viewSize(cad)).toBeCloseTo(size)
    expect(views(cad)[0]).toMatchObject({ width: 50, height: 20, ucs: null })
    answer(cad, "-VIEW", "R", "V2")
    // 50 wide in a 1000 by 800 window: 40 high.
    expect(viewSize(cad)).toBeCloseTo(40)
    expect(cad.runtime.viewport.worldCenter()).toBeCloseToPoint(p(25, 10))
    // A window of the name replaces it without asking; a wrong corner, or
    // Enter at either, starts it again.
    answer(cad, "-VIEW", "W", "v2", "", "FOO", "0,0", "", "0,0", "50,0")
    expect(lastRun(cad).slice(2)).toEqual([
      "Enter view name to save: v2",
      "Specify first corner:",
      "Invalid window specification.",
      "Specify first corner: FOO",
      "Invalid window specification.",
      "Specify first corner: 0,0",
      "Specify opposite corner:",
      "Invalid window specification.",
      "Specify first corner: 0,0",
      "Specify opposite corner: 50,0",
    ])
    expect(views(cad)).toHaveLength(1)
    expect(views(cad)[0]).toMatchObject({ name: "V2", width: 50, height: 0 })
    answer(cad, "-VIEW", "W", "V3", "10,10", "10,10")
    expect(cad.commandLog().slice(-1)).toEqual(["*Invalid*"])
    expect(views(cad)).toHaveLength(1)
  })

  it("draws the window's band from the first corner to the cursor", () => {
    const cad = framed()
    answer(cad, "-VIEW", "W", "V2")
    cad.click(p(0, 0)).moveTo(p(50, 20))
    const band = cad
      .scene()
      .primitives.find(
        (primitive) => primitive.kind === "rect" && primitive.width > 40
      )
    expect(band).toBeDefined()
    cad.click(p(50, 20))
    expect(views(cad)[0].width).toBeCloseTo(50)
    expect(views(cad)[0].height).toBeCloseTo(20)
  })

  // probes view/p379, p380
  it("restores the line of sight, the twist and the UCS saved with it, regenerating", () => {
    const cad = framed()
    answer(cad, "_UCS", "_Z", "30", "_UCS", "_S", "U1")
    answer(cad, "-VIEW", "_SWISO", "_ZOOM", "2X", "-VIEW", "S", "V1")
    const direction = cad.runtime.viewport.direction
    const size = viewSize(cad)
    answer(cad, "-VIEW", "_FRONT", "_ZOOM", "0.5X")
    expect(cad.runtime.document.getSettings().ucsOrthographic).toBe("front")
    answer(cad, "-VIEW", "R", "V1")
    expect(lastRun(cad).slice(-1)).toEqual(["Regenerating model."])
    const turned = cad.runtime.viewport.direction
    for (const axis of ["x", "y", "z"] as const) {
      expect(turned[axis]).toBeCloseTo(direction[axis], 9)
    }
    expect(viewSize(cad)).toBeCloseTo(size)
    const settings = cad.runtime.document.getSettings()
    expect(settings.ucsName).toBe("U1")
    expect(settings.ucsOrthographic).toBeNull()
    expect(settings.ucs.xAxis.x).toBeCloseTo(Math.cos(Math.PI / 6))

    // A turned plan with an unnamed UCS: the twist alone regenerates, as
    // its U and REDO do (p386).
    answer(cad, "_UCS", "_W", "_UCS", "_O", "10,20", "_UCS", "_Z", "45")
    answer(cad, "_PLAN", "_C", "-VIEW", "S", "T", "_UCS", "_W", "_PLAN", "_W")
    answer(cad, "-VIEW", "R", "T")
    expect(lastRun(cad).slice(-1)).toEqual(["Regenerating model."])
    expect(cad.runtime.viewport.twist).toBeCloseTo(Math.PI / 4)
    expect(cad.runtime.document.getSettings()).toMatchObject({
      ucsName: null,
      ucs: { origin: { x: 10, y: 20, z: 0 } },
    })
    answer(cad, "_U")
    expect(cad.commandLog().slice(-1)).toEqual(["-VIEW Regenerating model."])
    expect(cad.runtime.viewport.twist).toBeCloseTo(0)
    answer(cad, "_REDO")
    expect(cad.commandLog().slice(-3)).toEqual([
      "-VIEW",
      "Everything has been redone",
      "Regenerating model.",
    ])
    expect(cad.runtime.viewport.twist).toBeCloseTo(Math.PI / 4)
  })

  // probe view/p381
  it("undoes and redoes a save and a delete as one -VIEW step each", () => {
    const cad = framed()
    answer(cad, "-VIEW", "S", "V1", "_U")
    expect(cad.commandLog().slice(-1)).toEqual(["-VIEW"])
    expect(views(cad)).toHaveLength(0)
    answer(cad, "_REDO")
    expect(views(cad)).toHaveLength(1)
    answer(cad, "-VIEW", "D", "V1", "_U")
    expect(views(cad)).toHaveLength(1)
    answer(cad, "_REDO")
    expect(views(cad)).toHaveLength(0)
  })

  // solid-inquiry/p212, p214, p217; desktop view/d10
  it("brings its visual style back, but leaves 2D Wireframe as it is for a 3D one", () => {
    const cad = framed()
    answer(cad, "-VIEW", "S", "v0", "_VSCURRENT", "_H", "-VIEW", "S", "v1")
    answer(cad, "_VSCURRENT", "_C", "-VIEW", "R", "v1")
    const style = () => cad.runtime.document.getSettings().visualStyle
    expect(style()).toBe("hidden")
    answer(cad, "-VIEW", "R", "v0")
    expect(style()).toBe("2dWireframe")
    expect(lastRun(cad).slice(-1)).toEqual(["Regenerating model."])
    answer(cad, "-VIEW", "R", "v1")
    expect(style()).toBe("2dWireframe")
    expect(lastRun(cad).slice(-1)).toEqual(["Enter view name to restore: v1"])
  })

  // probe view/p383
  it("saves and restores transparently, but not a view that turns", () => {
    const cad = framed()
    answer(cad, "-VIEW", "S", "V1", "-VIEW", "_SWISO", "-VIEW", "S", "V2")
    answer(cad, "-VIEW", "_TOP", "_LINE", "0,0")
    answer(cad, "'-VIEW", "S", "V3", "'-VIEW", "R", "V1", "'-VIEW", "R", "V2")
    expect(cad.commandLog().slice(-14)).toEqual([
      `>>${OPTION} S`,
      ">>Enter view name to save: V3",
      "UCSVIEW = 1  UCS will be saved with view",
      "Resuming LINE command.",
      "Specify next point or [Undo]: '-VIEW",
      `>>${OPTION} R`,
      ">>Enter view name to restore: V1",
      "Resuming LINE command.",
      "Specify next point or [Undo]: '-VIEW",
      `>>${OPTION} R`,
      ">>Enter view name to restore: V2",
      "** Requires a regen, cannot be transparent.",
      "** Requires a regen, cannot be transparent.",
      "Resuming LINE command.",
    ])
    expect(cad.runtime.viewport.isPlan).toBe(true)
    expect(views(cad).map((view) => view.name)).toEqual(["V1", "V2", "V3"])
  })

  // view/p389: AutoCAD makes the view's UCS current under LINE, which reads
  // its next point there; here the UCS stays, so LINE's first point stays put.
  it("restores the view transparently but leaves the UCS to the suspended command", () => {
    const cad = framed()
    answer(
      cad,
      "_UCS",
      "_Z",
      "30",
      "-VIEW",
      "S",
      "U30",
      "_UCS",
      "_W",
      "_ZOOM",
      "2X"
    )
    answer(cad, "_LINE", "5,5", "'-VIEW", "R", "U30", "10,0")
    cad.enter()
    expect(viewSize(cad)).toBeCloseTo(views(cad)[0].height)
    expect(cad.runtime.document.getSettings().ucs.xAxis.x).toBe(1)
    const line = cad.latest()
    expect(line.type === "line" && [line.start, line.end]).toEqual([
      { x: 5, y: 5 },
      { x: 10, y: 0 },
    ])
  })

  it("draws the window's band from the first corner where a zoom has moved it", () => {
    const cad = framed()
    answer(cad, "-VIEW", "W", "V2", "0,0")
    cad.runtime.viewport.zoomAt({ x: 500, y: 400 }, 2)
    cad.moveTo(p(50, 20))
    const band = cad
      .scene()
      .primitives.find((primitive) => primitive.kind === "rect")
    const corner = cad.runtime.viewport.worldToScreen(p(0, 0))
    expect(band?.kind === "rect" && band.min.x).toBeCloseTo(corner.x)
  })

  it("keeps its views in the drawing's file", () => {
    const cad = framed()
    answer(cad, "-VIEW", "S", "V1", "-VIEW", "W", "V2", "0,0", "50,20")
    const back = parseDrawingFile(cad.runtime.serializeDrawing())
    expect(back.settings.namedViews).toEqual(views(cad))
  })

  // probes view/p315–p320 es-ES, p370 ru-RU
  it("asks and answers in the command language", () => {
    const cad = framed(es)
    answer(cad, "-VISTA", "G", "V1", "-VISTA", "?", "")
    expect(cad.commandLog().slice(-7, -1)).toEqual([
      "Indique una opción [?/Suprimir/Ortogonal/Restituir/Guardar/PArámetros/Ventana]: G",
      "Indique nombre de vista a guardar: V1",
      "UCSVIEW = 1  SCP se guardará con la vista",
      "-VISTA",
      "Indique una opción [?/Suprimir/Ortogonal/Restituir/Guardar/PArámetros/Ventana]: ?",
      "Indique nombre(s) de vista a listar <*>:",
    ])
    expect(cad.commandLog().slice(-1)[0]).toBe(
      'Vistas guardadas:\n\nNombre de la vista               Espacio\n\n"V1"                               M'
    )
    answer(cad, "-VISTA", "S", "W*", "-VISTA", "R", "W1")
    expect(cad.commandLog().slice(-6, -1)).toEqual([
      "Indique nombre(s) de vista a suprimir: W*",
      "Nombres de vista no encontrados.",
      "-VISTA",
      "Indique una opción [?/Suprimir/Ortogonal/Restituir/Guardar/PArámetros/Ventana]: R",
      "Indique nombre de vista a restituir: W1",
    ])
    expect(cad.commandLog().slice(-1)).toEqual([
      'No se puede encontrar vista "W1".',
    ])
    const russian = framed(ru)
    answer(russian, "-ВИД", "С", "V1", "_ZOOM", "2X", "-ВИД", "С", "v1", "Д")
    expect(russian.commandLog().slice(-3)).toEqual([
      "Имя вида для сохранения: v1",
      // <N>: the tools' yes-or-no default, Russian's <Н> (docs/i18n/ru.md).
      'Вид "v1" уже существует.  Заменить его? <N> Д',
      "UCSVIEW = 1  ПСК будет сохранена с видом",
    ])
  })
})
