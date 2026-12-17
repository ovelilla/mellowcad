import { describe, expect, it } from "vitest"
import { createHarness, type CadHarness } from "../../../test/harness"
import { commandCatalog } from "../commandCatalog"
import { circleOf, lineOf, p, rectOf } from "../../../test/builders"
import {
  assignEntityColor,
  assignEntityLinetype,
  assignEntityLineweight,
  createBlockDefinition,
  createDimension,
  createSolid,
  createSpline,
  Entity,
  entityElevation,
  lineEndZ,
  lineStartZ,
  type LineEntity,
  type PolylineEntity,
  withElevation,
  withThickness,
} from "../../domain/entities"

/**
 * CECOLOR, CELTYPE and CELWEIGHT: every object drawn from scratch takes the
 * current colour, linetype and lineweight; ByLayer, the default, stores none.
 */

const RED = "1"

function setCurrent(cad: CadHarness) {
  cad.runtime.setCurrentColor(RED)
  cad.runtime.setCurrentLinetype("HIDDEN")
  cad.runtime.setCurrentLineweight(0.5)
  return cad
}

/** What `draw` added to the drawing. */
function drawn(cad: CadHarness, draw: (cad: CadHarness) => void): Entity[] {
  const before = new Set(cad.entities().map((entity) => entity.id))
  draw(cad)
  return cad.entities().filter((entity) => !before.has(entity.id))
}

const BAR = createBlockDefinition("BAR", p(0, 0), [
  lineOf(p(0, 0), p(100, 0), { id: "bar-line" }),
])

/** A box 100 by 50 by 30 on the origin's corner, on layer 0. */
const boxSolid = (id: string) =>
  createSolid(
    {
      kind: "box",
      position: { x: 50, y: 25, z: 0 },
      xAxis: { x: 1, y: 0, z: 0 },
      normal: { x: 0, y: 0, z: 1 },
      length: 100,
      width: 50,
      height: 30,
    },
    "0",
    id
  )

const BASE_DIMENSION = createDimension(
  "linear",
  p(0, 0),
  p(100, 0),
  p(50, -30),
  { rotation: 0, id: "D1" }
)

/** Each command that draws from scratch, with what it needs to find in the drawing. */
const FROM_SCRATCH: ReadonlyArray<
  readonly [string, (cad: CadHarness) => void, Entity[]?]
> = [
  ["LINE", (c) => c.command("LINE").click(p(0, 0)).click(p(100, 0)).escape()],
  ["PLINE", (c) => c.command("PLINE").click(p(0, 0)).click(p(50, 50)).enter()],
  [
    "3DPOLY",
    (c) => c.command("3DPOLY").click(p(0, 0)).click(p(50, 50)).enter(),
  ],
  ["CIRCLE", (c) => c.command("CIRCLE").click(p(0, 50)).type("10").enter()],
  // An XLINE and a RAY wear the current properties, as every drawn object.
  ["XLINE", (c) => c.command("XLINE").click(p(0, 50)).click(p(40, 50)).enter()],
  ["RAY", (c) => c.command("RAY").click(p(0, 50)).click(p(40, 50)).enter()],
  // divide/p14: CECOLOR on the points, THICKNESS not.
  ["POINT", (c) => c.command("POINT").click(p(0, 50))],
  [
    "SOLID",
    (c) =>
      c
        .command("SOLID")
        .click(p(0, 50))
        .click(p(40, 50))
        .click(p(0, 90))
        .click(p(40, 90))
        .enter(),
  ],
  [
    "3DFACE",
    (c) =>
      c
        .command("3DFACE")
        .click(p(0, 50))
        .click(p(40, 50))
        .click(p(40, 90))
        .click(p(0, 90))
        .enter(),
  ],
  [
    "3DMESH",
    (c) =>
      c
        .command("3DMESH")
        .type("2")
        .enter()
        .type("2")
        .enter()
        .click(p(0, 50))
        .click(p(40, 50))
        .click(p(0, 90))
        .click(p(40, 90)),
  ],
  // By its points; from a polyline its colour and linetype are the
  // polyline's (wipeout/w11, w13: wipeout.test.ts).
  [
    "WIPEOUT",
    (c) =>
      c
        .command("WIPEOUT")
        .click(p(0, 50))
        .click(p(40, 50))
        .click(p(40, 90))
        .enter(),
  ],
  // leader/p01: the leader and its text, both in the current properties.
  [
    "LEADER",
    (c) =>
      c
        .command("LEADER")
        .click(p(0, 50))
        .click(p(40, 90))
        .enter()
        .type("A")
        .enter()
        .enter(),
  ],
  // MLEADER: the multileader in the current properties (desktop).
  [
    "MLEADER",
    (c) =>
      c.command("MLEADER").click(p(0, 50)).click(p(40, 90)).type("A").enter(),
  ],
  [
    "DIVIDE",
    (c) => c.command("DIVIDE").click(p(50, 0)).type("2").enter(),
    [lineOf(p(0, 0), p(100, 0), { id: "D1" })],
  ],
  [
    "MEASURE",
    (c) => c.command("MEASURE").click(p(10, 0)).type("40").enter(),
    [lineOf(p(0, 0), p(100, 0), { id: "M1" })],
  ],
  // probes arc/p150 (3P), p151 (SCE): the current layer and properties.
  [
    "ARC",
    (c) => c.command("ARC").click(p(100, 0)).click(p(0, 100)).click(p(-100, 0)),
  ],
  [
    "ELLIPSE",
    (c) =>
      c.command("ELLIPSE").click(p(-100, 0)).click(p(100, 0)).click(p(0, 40)),
  ],
  [
    "SPLINE",
    (c) =>
      c
        .command("SPLINE")
        .click(p(0, 0))
        .click(p(100, 0))
        .click(p(200, 50))
        .enter(),
  ],
  ["RECTANG", (c) => c.command("RECTANG").click(p(0, 0)).click(p(100, 50))],
  // probe primitives/p121: BOX's and WEDGE's colour, linetype and lineweight
  // (ELEVATION and THICKNESS: solidCommands.test.ts).
  [
    "BOX",
    (c) => c.command("BOX").click(p(0, 0)).click(p(100, 50)).type("30").enter(),
  ],
  [
    "WEDGE",
    (c) =>
      c.command("WEDGE").click(p(0, 0)).click(p(100, 50)).type("30").enter(),
  ],
  // probe primitives/p234: CYLINDER's and CONE's, at ELEVATION; p235: set
  // mid-command, those of the end (solidPrimitives.test.ts).
  [
    "CYLINDER",
    (c) =>
      c
        .command("CYLINDER")
        .click(p(0, 0))
        .type("20")
        .enter()
        .type("30")
        .enter(),
  ],
  [
    "CONE",
    (c) =>
      c.command("CONE").click(p(0, 0)).type("20").enter().type("30").enter(),
  ],
  // probe primitives/p325: PYRAMID's, at ELEVATION; p326: set mid-command,
  // those of the end (solidPrimitives.test.ts).
  [
    "PYRAMID",
    (c) =>
      c.command("PYRAMID").click(p(0, 0)).type("20").enter().type("30").enter(),
  ],
  // probe primitives/p234, as CYLINDER's.
  ["SPHERE", (c) => c.command("SPHERE").click(p(0, 0)).type("20").enter()],
  // As EXTRUDE's (its help: a solid; **unverified** in the desktop).
  [
    "PRESSPULL",
    (c) =>
      c
        .command("CIRCLE")
        .click(p(200, 0))
        .type("20")
        .enter()
        .command("PRESSPULL")
        .click(p(200, 0))
        .type("30")
        .enter(),
  ],
  // probe sweeps/p249: the current layer, colour, linetype and lineweight.
  [
    "REVOLVE",
    (c) =>
      c
        .command("CIRCLE")
        .click(p(100, 0))
        .type("20")
        .enter()
        .command("REVOLVE")
        .type("L")
        .enter()
        .enter()
        .type("Y")
        .enter()
        .type("90")
        .enter(),
  ],
  // As EXTRUDE's (x10): the current layer and properties, **unverified**
  // for LOFT (loft/l01–l31 draw on layer 0 alone).
  [
    "LOFT",
    (c) =>
      c
        .command("CIRCLE")
        .click(p(0, 0))
        .type("10")
        .enter()
        .command("CIRCLE")
        .type("0,0,20")
        .enter()
        .type("5")
        .enter()
        .command("LOFT")
        .type("ALL")
        .enter()
        .enter()
        .enter(),
  ],
  // As EXTRUDE's (x10): the current layer and properties, **unverified**
  // for SWEEP (sweep/s01–s70 draw on layer 0 alone).
  [
    "SWEEP",
    (c) =>
      c
        .command("LINE")
        .click(p(300, -30))
        .click(p(300, 30))
        .enter()
        .command("CIRCLE")
        .click(p(100, 0))
        .type("5")
        .enter()
        .command("SWEEP")
        .type("L")
        .enter()
        .enter()
        .click(p(300, 0)),
  ],
  // probe extrude/x10: the circle on its layer, the solid on the current one.
  [
    "EXTRUDE",
    (c) =>
      c
        .command("CIRCLE")
        .click(p(0, 0))
        .type("20")
        .enter()
        .command("EXTRUDE")
        .type("L")
        .enter()
        .enter()
        .type("30")
        .enter(),
  ],
  // probe regions/p124: CECOLOR, CELTYPE and CELWEIGHT, not the circle's.
  [
    "REGION",
    (c) =>
      c
        .command("CIRCLE")
        .click(p(0, 0))
        .type("20")
        .enter()
        .command("REGION")
        .type("L")
        .enter()
        .enter(),
  ],
  // probe section/c09: the region on the current layer, in the current
  // properties, not the solid's.
  [
    "SECTION",
    (c) =>
      c
        .command("SECTION")
        .click(p(0, 25))
        .enter()
        .option("XY")
        .type("0,0,15")
        .enter(),
    [boxSolid("S1")],
  ],
  // probe solid-edits/p334: Copy's region on the current layer, in the
  // current properties, not the solid's.
  [
    "SOLIDEDIT",
    (c) =>
      c
        .command("SOLIDEDIT")
        .option("Face")
        .option("Copy")
        .click(p(50, 25))
        .enter()
        .click(p(0, 0))
        .click(p(0, 100)),
    [boxSolid("S1")],
  ],
  // probe primitives/p234, p235, as CYLINDER's.
  [
    "TORUS",
    (c) =>
      c.command("TORUS").click(p(0, 0)).type("20").enter().type("5").enter(),
  ],
  // probe polygon/p136: the current layer and properties, both modes.
  [
    "POLYGON",
    (c) =>
      c.command("POLYGON").enter().click(p(200, 0)).enter().type("20").enter(),
  ],
  // probe text/p130: the current layer, colour and lineweight; text/p165:
  // those of the start point.
  [
    "TEXT",
    (c) =>
      c
        .command("TEXT")
        .click(p(0, 0))
        .enter()
        .enter()
        .type("HELLO")
        .enter()
        .escape(),
  ],
  [
    "MTEXT",
    (c) =>
      c
        .command("MTEXT")
        .click(p(0, 0))
        .click(p(100, -50))
        .type("HELLO")
        .enter(),
  ],
  // The current colour, linetype, lineweight and layer, not the boundary's
  // (probes hatch/p245, p246).
  [
    "HATCH",
    (c) => c.command("HATCH").click(p(50, 25)).enter(),
    [rectOf(p(0, 0), p(100, 50), { id: "R" })],
  ],
  [
    "DIMLINEAR",
    (c) =>
      c.command("DIMLINEAR").click(p(0, 0)).click(p(100, 0)).click(p(50, -30)),
  ],
  [
    "DIMALIGNED",
    (c) =>
      c.command("DIMALIGNED").click(p(0, 0)).click(p(100, 0)).click(p(50, -30)),
  ],
  [
    "DIMHORIZONTAL",
    (c) =>
      c
        .command("DIMHORIZONTAL")
        .click(p(0, 0))
        .click(p(100, 0))
        .click(p(50, -30)),
  ],
  [
    "DIMVERTICAL",
    (c) =>
      c
        .command("DIMVERTICAL")
        .click(p(0, 0))
        .click(p(0, 100))
        .click(p(-30, 50)),
  ],
  [
    "DIMROTATED",
    (c) =>
      c
        .command("DIMROTATED")
        .type("30")
        .enter()
        .click(p(0, 0))
        .click(p(100, 0))
        .click(p(50, -30)),
  ],
  // probe dimensions/p323: CLAYER, CECOLOR and CELWEIGHT; DIMDIAMETER is the
  // same tool, its other mode.
  [
    "DIMRADIUS",
    (c) => c.command("DIMRADIUS").click(p(20, 0)).click(p(40, 40)),
    [circleOf(p(0, 0), 20, { id: "C" })],
  ],
  [
    "DIMDIAMETER",
    (c) => c.command("DIMDIAMETER").click(p(20, 0)).click(p(40, 40)),
    [circleOf(p(0, 0), 20, { id: "C" })],
  ],
  [
    "DIMANGULAR",
    (c) =>
      c.command("DIMANGULAR").click(p(50, 0)).click(p(0, 50)).click(p(40, 40)),
    [
      lineOf(p(0, 0), p(100, 0), { id: "L1" }),
      lineOf(p(0, 0), p(0, 100), { id: "L2" }),
    ],
  ],
  [
    "DIMCONTINUE",
    (c) => c.command("DIMCONTINUE").click(p(200, 0)).escape(),
    [BASE_DIMENSION],
  ],
  [
    "DIMBASELINE",
    (c) => c.command("DIMBASELINE").click(p(200, 0)).escape(),
    [BASE_DIMENSION],
  ],
  [
    "INSERT",
    (c) =>
      c
        .command("-INSERT")
        .type("BAR")
        .enter()
        .click(p(300, 0))
        .enter()
        .enter()
        .enter(),
  ],
  [
    "MINSERT",
    (c) =>
      c
        .command("MINSERT")
        .type("BAR")
        .enter()
        .click(p(300, 0))
        .enter()
        .enter()
        .enter()
        .type("2")
        .enter()
        .enter()
        .type("10")
        .enter(),
  ],
  // probe arrays/p403: the array object is on CLAYER and CECOLOR, the objects
  // inside keep their own (DERIVED's rows, which answer `_AS _N`).
  [
    "ARRAYRECT",
    (c) => c.select("SRC").command("ARRAYRECT").enter(),
    [circleOf(p(0, -100), 2, { id: "SRC" })],
  ],
  [
    "ARRAYPOLAR",
    (c) => c.select("SRC").command("ARRAYPOLAR").click(p(0, -150)).enter(),
    [circleOf(p(0, -100), 2, { id: "SRC" })],
  ],
  [
    "ARRAYPATH",
    (c) => c.select("SRC").command("ARRAYPATH").click(p(50, -200)).enter(),
    [
      circleOf(p(0, -100), 2, { id: "SRC" }),
      lineOf(p(0, -200), p(100, -200), { id: "PATH" }),
    ],
  ],
  [
    "ATTDEF",
    (c) =>
      c
        .command("ATTDEF")
        .enter()
        .type("PART")
        .enter()
        .enter()
        .type("X-0")
        .enter()
        .click(p(0, 0))
        .type("5")
        .enter()
        .type("0")
        .enter(),
  ],
]

const FROM_SCRATCH_SEEDED = FROM_SCRATCH.map(
  ([name, draw, entities]) => [name, draw, entities ?? []] as const
)

const BLUE = "5"

/** A blue line along X, its colour its own and the rest ByLayer. */
const blueLine = (from: number, to: number, id: string) =>
  blue(lineOf(p(from, 0), p(to, 0), { id }))

const blue = (entity: Entity) => assignEntityColor(entity, BLUE)

/**
 * Each command that makes objects out of others, with the drawing it works
 * on: every object in it is a blue line, so whatever it makes must be too.
 */
const DERIVED: ReadonlyArray<
  readonly [string, (cad: CadHarness) => unknown, Entity[]]
> = [
  [
    "COPY",
    (c) =>
      c.select("L1").command("COPY").click(p(0, 0)).click(p(0, 100)).escape(),
    [blueLine(0, 100, "L1")],
  ],
  [
    "MIRROR",
    (c) =>
      c
        .select("L1")
        .command("MIRROR")
        .click(p(0, -10))
        .click(p(100, -10))
        .option("No"),
    [blueLine(0, 100, "L1")],
  ],
  // probe transforms/p140: the copy wears the source's colour, not CECOLOR.
  [
    "ROTATE Copy",
    (c) =>
      c
        .select("L1")
        .command("ROTATE")
        .click(p(0, 0))
        .option("Copy")
        .type("90")
        .enter(),
    [blueLine(0, 100, "L1")],
  ],
  // probe arrays/p164 (`_AS _N`): the copies wear the source's layer, colour
  // and lineweight, not the current ones.
  [
    "ARRAYRECT ASsociative No",
    (c) =>
      c
        .select("L1")
        .command("ARRAYRECT")
        .option("ASsociative")
        .option("No")
        .option("COUnt")
        .type("3")
        .enter()
        .type("2")
        .enter()
        .enter(),
    [blueLine(0, 100, "L1")],
  ],
  // probe arrays/p249: the polar copies wear the source's, not CLAYER's or
  // CECOLOR's.
  [
    "ARRAYPOLAR ASsociative No",
    (c) =>
      c
        .select("L1")
        .command("ARRAYPOLAR")
        .click(p(0, 50))
        .option("ASsociative")
        .option("No")
        .option("Items")
        .type("4")
        .enter()
        .enter(),
    [blueLine(0, 100, "L1")],
  ],
  // probe arrays/p316: so do the path's items.
  [
    "ARRAYPATH ASsociative No",
    (c) =>
      c
        .select("L1")
        .command("ARRAYPATH")
        .click(p(50, 200))
        .option("ASsociative")
        .option("No")
        .enter(),
    [
      blueLine(0, 100, "L1"),
      blue(lineOf(p(0, 200), p(300, 200), { id: "P1" })),
    ],
  ],
  [
    "OFFSET",
    (c) =>
      c
        .command("OFFSET")
        .type("20")
        .enter()
        .click(p(50, 0))
        .click(p(50, 50))
        .escape(),
    [blueLine(0, 100, "L1")],
  ],
  [
    "EXPLODE",
    (c) => c.select("P1").command("EXPLODE"),
    [blue(rectOf(p(0, 0), p(100, 50), { id: "P1" }))],
  ],
  [
    "BREAK",
    (c) => c.command("BREAK").click(p(20, 0)).click(p(60, 0)),
    [blueLine(0, 100, "L1")],
  ],
  [
    "TRIM",
    (c) => c.command("TRIM").click(p(50, 0)).escape(),
    [
      blueLine(0, 100, "L1"),
      blue(lineOf(p(30, -50), p(30, 50), { id: "C1" })),
      blue(lineOf(p(70, -50), p(70, 50), { id: "C2" })),
    ],
  ],
  [
    // A new polyline, not the source LINE collinear lines grow (pieces/p300).
    "JOIN",
    (c) => c.selectAll().command("JOIN"),
    [
      blueLine(0, 100, "L1"),
      blue(lineOf(p(100, 0), p(100, 100), { id: "L2" })),
    ],
  ],
  [
    // convert to Polyline's polyline, in the spline's properties.
    "SPLINEDIT",
    (c) =>
      c
        .command("SPLINEDIT")
        .click(p(0, 0))
        .option("convert to Polyline")
        .enter(),
    [
      blue(
        createSpline("cv", [p(0, 0), p(50, 150), p(200, -50), p(400, 100)], {
          id: "S1",
        })
      ),
    ],
  ],
  [
    // The polyline a line turns into, and the piece Edit vertex's Break cuts
    // off, in the source's properties (pedit/p11, p66).
    "PEDIT",
    (c) =>
      c
        .command("PEDIT")
        .click(p(50, 0))
        .enter()
        .option("Edit vertex")
        .option("Insert")
        .click(p(50, 50))
        .option("Break")
        .option("Go")
        .enter(),
    [blueLine(0, 100, "L1")],
  ],
  // probe solid-edits/p158: the half wears the solid's layer, colour,
  // linetype and lineweight, not the current ones.
  [
    "SLICE",
    (c) =>
      c
        .command("SLICE")
        .click(p(0, 25))
        .enter()
        .option("XY")
        .type("0,0,15")
        .enter()
        .enter(),
    [blue(boxSolid("S1"))],
  ],
  [
    "PASTECLIP",
    async (c) => {
      c.select("L1").command("COPYCLIP")
      await c.runtime.pasteFromClipboard()
      c.click(p(0, 200))
    },
    [blueLine(0, 100, "L1")],
  ],
]

describe("CECOLOR, CELTYPE and CELWEIGHT", () => {
  it.each(DERIVED)(
    "%s makes its objects with the source's properties, not the current ones",
    async (_, derive, entities) => {
      const cad = setCurrent(createHarness({ entities }))
      const before = cad.runtime.serializeDrawing()

      await derive(cad)

      expect(cad.runtime.serializeDrawing()).not.toBe(before)
      for (const entity of cad.entities()) {
        expect(entity.color).toBe(BLUE)
        expect(entity.linetype).toBeUndefined()
        expect(entity.lineweight).toBeUndefined()
      }
    }
  )

  it.each(FROM_SCRATCH_SEEDED)(
    "%s draws with the current colour, linetype and lineweight",
    (_, draw, entities) => {
      const cad = setCurrent(createHarness({ entities, blocks: [BAR] }))

      const made = drawn(cad, draw)

      expect(made.length).toBeGreaterThan(0)
      for (const entity of made) {
        expect(entity).toMatchObject({
          color: RED,
          linetype: "HIDDEN",
          lineweight: 0.5,
        })
      }
    }
  )

  it.each(FROM_SCRATCH_SEEDED)(
    "%s stores nothing while they are ByLayer",
    (_, draw, entities) => {
      const cad = createHarness({ entities, blocks: [BAR] })

      const made = drawn(cad, draw)

      expect(made.length).toBeGreaterThan(0)
      for (const entity of made) {
        expect(entity.color).toBeUndefined()
        expect(entity.linetype).toBeUndefined()
        expect(entity.lineweight).toBeUndefined()
      }
    }
  )

  it("converts BLOCK's objects into a reference with the current properties", () => {
    const cad = setCurrent(
      createHarness({ entities: [lineOf(p(0, 0), p(100, 0), { id: "L1" })] })
    )

    cad.command("BLOCK").type("BAR").enter().click(p(0, 0))
    cad.click(p(50, 0)).enter()

    expect(cad.only("insert")).toMatchObject({
      color: RED,
      linetype: "HIDDEN",
      lineweight: 0.5,
    })
    // The definition keeps its objects as they were drawn.
    expect(cad.runtime.document.getBlock("BAR")?.entities[0].color).toBe(
      undefined
    )
  })

  it("leave COPY's copies on the source's layer, height and thickness (move/p204)", () => {
    const cad = createHarness()
    const l1 = cad.runtime.createLayer("L1", undefined, false)
    const dress = (entity: Entity) =>
      assignEntityLineweight(
        assignEntityLinetype(assignEntityColor(entity, BLUE), "DASHED"),
        0.3
      )
    cad.runtime.document.load(
      [
        dress(withThickness(withElevation(circleOf(p(10, 20), 7.5), 7), 3)),
        dress(withThickness(withElevation(lineOf(p(0, 0), p(50, 0)), 7), 3)),
      ].map((entity) => ({ ...entity, layerId: l1 }))
    )
    cad.runtime.createLayer("L2")
    setCurrent(cad).command("ELEV").type("2").enter().type("1").enter()

    cad.selectAll().command("COPY").click(p(0, 0)).click(p(100, 0)).escape()

    const copies = cad.entities().slice(2)
    expect(copies).toHaveLength(2)
    for (const copy of copies) {
      expect(copy).toMatchObject({
        layerId: l1,
        color: BLUE,
        linetype: "DASHED",
        lineweight: 0.3,
        thickness: 3,
      })
      expect(entityElevation(copy)).toBe(7)
    }
  })

  it("leave a copy ByLayer when a colour is set in the middle of COPY (move/p224)", () => {
    const cad = createHarness({ entities: [lineOf(p(0, 0), p(100, 0))] })
    cad.selectAll().command("COPY").click(p(0, 0))
    for (const text of ["'_-COLOR", "1"]) {
      cad.runtime.setCommandLineText(text)
      cad.runtime.submitCommandLine()
    }
    cad.click(p(100, 0)).escape()

    expect(cad.state().currentColor).toBe(RED)
    expect(cad.entityCount).toBe(2)
    expect(cad.latest().color).toBeUndefined()
  })

  it("are kept in a saved drawing", () => {
    const cad = setCurrent(createHarness())

    const copy = createHarness()
    copy.runtime.loadDrawing(cad.runtime.serializeDrawing())

    expect(copy.state()).toMatchObject({
      currentColor: RED,
      currentLinetype: "HIDDEN",
      currentLineweight: 0.5,
    })
    copy.command("LINE").click(p(0, 0)).click(p(100, 0)).escape()
    expect(copy.only("line")).toMatchObject({ color: RED, lineweight: 0.5 })
  })

  it("start ByLayer", () => {
    expect(createHarness().state()).toMatchObject({
      currentColor: "ByLayer",
      currentLinetype: "ByLayer",
      currentLineweight: "ByLayer",
    })
  })
})

describe("what a new LINE wears", () => {
  it("takes the current layer, colour, linetype, lineweight, elevation and thickness", () => {
    // probe line/p21 (en-US: Spanish acadiso.lin has no HIDDEN): Layer L1,
    // ColorIndex 1, HIDDEN, LineWeight050, StartPoint [0,0,5], EndPoint
    // [10,0,5], Thickness 3, Normal [0,0,1]. CELTSCALE is not built.
    const cad = createHarness()
    const l1 = cad.runtime.createLayer("L1", undefined, true)
    cad.command("-COLOR").type("1").enter()
    cad.command("-LINETYPE").option("Set").type("HIDDEN").enter().enter()
    cad.command("-LWEIGHT").type("0.5").enter()
    cad.command("ELEV").type("5").enter().type("3").enter()

    cad.command("LINE").type("0,0").enter().type("@10,0").enter().enter()

    const line = cad.only<LineEntity>("line")
    expect(line).toMatchObject({
      layerId: l1,
      color: RED,
      linetype: "HIDDEN",
      lineweight: 0.5,
      thickness: 3,
    })
    expect([lineStartZ(line), lineEndZ(line)]).toEqual([5, 5])
    expect(line.normal).toBeUndefined()
  })

  it("lies on the layer made current, ByLayer otherwise", () => {
    // probe line/p45: after -LAYER Make L2, the second line is on L2, ByLayer
    const cad = createHarness()
    cad.command("LINE").type("0,0").enter().type("@10,0").enter().enter()
    const l2 = cad.runtime.createLayer("L2", undefined, true)
    cad.command("LINE").type("0,0").enter().type("@0,10").enter().enter()

    const [first, second] = cad
      .entities()
      .filter((e): e is LineEntity => e.type === "line")
    expect(first.layerId).toBe("0")
    expect(second.layerId).toBe(l2)
    expect(second.color).toBeUndefined()
    expect(second.linetype).toBeUndefined()
    expect(second.lineweight).toBeUndefined()
  })

  it("is drawn on a locked current layer", () => {
    // probe line/p201: -LAYER LOck 0, then LINE draws on layer 0
    const cad = createHarness()
    cad.runtime.updateLayer("0", { locked: true })

    cad.command("LINE").type("0,0").enter().type("@10,0").enter().enter()

    expect(cad.only<LineEntity>("line").layerId).toBe("0")
  })
})

describe("what a new PLINE wears", () => {
  /** Typed at the command line and confirmed, as the console types it. */
  function answer(cad: CadHarness, ...texts: string[]): CadHarness {
    for (const text of texts) {
      cad.runtime.setCommandLineText(text)
      cad.runtime.submitCommandLine()
    }
    return cad
  }

  it("takes the current layer, colour, linetype, lineweight, elevation and thickness", () => {
    // probe pline/p181 (CELTSCALE is not built)
    const cad = createHarness()
    const l1 = cad.runtime.createLayer("L1", undefined, true)
    cad.command("-COLOR").type("1").enter()
    cad.command("-LINETYPE").option("Set").type("HIDDEN").enter().enter()
    cad.command("-LWEIGHT").type("0.5").enter()
    cad.command("ELEV").type("5").enter().type("3").enter()

    answer(cad, "PLINE", "0,0", "@10,0", "")

    expect(cad.only<PolylineEntity>("polyline")).toMatchObject({
      layerId: l1,
      color: RED,
      linetype: "HIDDEN",
      lineweight: 0.5,
      elevation: 5,
      thickness: 3,
    })
  })

  it("keeps those current at its start point, whatever is set after", () => {
    // probes pline/p39, p182, p183: '-COLOR, CLAYER, CELTYPE, CELWEIGHT and
    // THICKNESS set mid-PLINE leave the polyline as it started.
    const cad = createHarness()
    const l1 = cad.runtime.createLayer("L1", undefined, false)
    answer(cad, "PLINE", "0,0", "@10,0", "'-COLOR", "1")
    cad.runtime.setCurrentLayer(l1)
    answer(cad, "'-LINETYPE", "S", "HIDDEN", "", "'-LWEIGHT", "0.5")
    answer(cad, "'ELEV", "0", "3", "@0,10", "")

    const polyline = cad.only<PolylineEntity>("polyline")
    expect(polyline.layerId).toBe("0")
    expect(polyline.color).toBeUndefined()
    expect(polyline.linetype).toBeUndefined()
    expect(polyline.lineweight).toBeUndefined()
    expect(polyline.thickness).toBeUndefined()
    expect(cad.runtime.document.getSettings()).toMatchObject({
      currentColor: RED,
      currentLinetype: "HIDDEN",
      currentLineweight: 0.5,
      thickness: 3,
    })
  })

  it("RECTANG keeps those current at its first corner (p169, p146, p171, p147)", () => {
    const cad = createHarness()
    const l1 = cad.runtime.createLayer("L1", undefined, false)
    answer(cad, "RECTANG", "5,5", "'-COLOR", "3")
    cad.runtime.setCurrentLayer(l1)
    answer(cad, "15,10")

    const late = cad.only<PolylineEntity>("polyline")
    expect(late.layerId).toBe("0")
    expect(late.color).toBeUndefined()

    answer(cad, "RECTANG", "'-COLOR", "1", "30,30", "40,40")
    expect(cad.latest()).toMatchObject({
      layerId: l1,
      color: cad.runtime.document.getSettings().currentColor,
    })
  })

  it("SPLINE keeps those current at its second point, through Undo (p227–p233, p260, p261, p268, p277)", () => {
    // `'-COLOR 3` at the first point, the second or the start tangent makes
    // it green; at the third or the end tangent it stays ByLayer, and so does
    // the layer set at the third; after Undo back to one point the first
    // capture holds.
    const green = (cad: CadHarness) =>
      cad.runtime.document.getSettings().currentColor
    for (const [texts, expected] of [
      [["SPLINE", "'-COLOR", "3", "0,0", "10,10", "20,0", ""], "green"],
      [["SPLINE", "0,0", "'-COLOR", "3", "10,10", "20,0", ""], "green"],
      [["SPLINE", "0,0", "T", "'-COLOR", "3", "0,10", "20,0", ""], "green"],
      [
        ["SPLINE", "M", "CV", "0,0", "'-COLOR", "3", "10,10", "20,0", ""],
        "green",
      ],
      [["SPLINE", "0,0", "10,10", "'-COLOR", "3", "20,0", ""], "ByLayer"],
      [
        ["SPLINE", "0,0", "10,10", "20,0", "'-COLOR", "3", "30,10", ""],
        "ByLayer",
      ],
      [
        ["SPLINE", "0,0", "10,10", "20,0", "T", "'-COLOR", "3", "25,5"],
        "ByLayer",
      ],
      [
        ["SPLINE", "M", "CV", "0,0", "10,10", "'-COLOR", "3", "20,0", ""],
        "ByLayer",
      ],
      [
        ["SPLINE", "0,0", "10,10", "U", "'-COLOR", "3", "20,0", "30,10", ""],
        "ByLayer",
      ],
    ] as const) {
      const cad = answer(createHarness(), ...texts)
      const spline = cad.latest()!
      expect(spline.type, texts.join(" ")).toBe("spline")
      expect(spline.color, texts.join(" ")).toBe(
        expected === "green" ? green(cad) : undefined
      )
    }

    const layered = createHarness()
    const l1 = layered.runtime.createLayer("L1", undefined, false)
    answer(layered, "SPLINE", "0,0", "10,10")
    layered.runtime.setCurrentLayer(l1)
    answer(layered, "20,0", "")
    expect(layered.latest()).toMatchObject({ type: "spline", layerId: "0" })
  })

  it("ELLIPSE's arc keeps those current when its ellipse is fixed (p253, p257, p249)", () => {
    // `'-COLOR 3` at the start or the end angle leaves the arc ByLayer; at the
    // other endpoint the whole ellipse is green.
    const atStart = createHarness()
    const l1 = atStart.runtime.createLayer("L1", undefined, false)
    answer(atStart, "ELLIPSE", "A", "0,0", "100,0", "25", "'-COLOR", "3")
    atStart.runtime.setCurrentLayer(l1)
    answer(atStart, "30", "120")
    expect(atStart.latest()).toMatchObject({ type: "ellipse", layerId: "0" })
    expect(atStart.latest()?.color).toBeUndefined()

    const atEnd = createHarness()
    answer(atEnd, "ELLIPSE", "A", "0,0", "100,0", "25", "30", "'-COLOR", "3")
    answer(atEnd, "120")
    expect(atEnd.latest()?.color).toBeUndefined()

    const whole = createHarness()
    answer(whole, "ELLIPSE", "0,0", "'-COLOR", "3", "100,0", "25")
    expect(whole.latest()?.color).toBe(
      whole.runtime.document.getSettings().currentColor
    )
  })
})

// What makes `FROM_SCRATCH` and `DERIVED` the list of every creating command
// (cad-tools.md, "What a new object wears"): each registered command is a row
// above, a variant of one, pinned in a test named here, unpinned, or makes no
// object. UNPINNED only shrinks.
const VARIANT_OF: Readonly<Record<string, string>> = {
  CIRCLED: "CIRCLE",
  CIRCLE2P: "CIRCLE",
  CIRCLE3P: "CIRCLE",
  ARCSCE: "ARC",
  ARCCSE: "ARC",
  ELLIPSEC: "ELLIPSE",
  ELLIPSEARC: "ELLIPSE",
  "-HATCH": "HATCH",
  "-TEXT": "TEXT",
  "-MTEXT": "MTEXT",
  "-INSERT": "INSERT",
  "-ATTDEF": "ATTDEF",
  "-BLOCK": "BLOCK",
  BREAKATPOINT: "BREAK",
  ARRAY: "ARRAYRECT",
}
const PINNED_ELSEWHERE: Readonly<Record<string, string>> = {
  BLOCK: 'this file, "converts BLOCK\'s objects…"',
}
// Creates or rebuilds objects; what they wear is not pinned yet.
const UNPINNED = [
  "3DMOVE",
  "FILLET",
  "CHAMFER",
  "SCALE",
  "UNION",
  "SUBTRACT",
  "INTERSECT",
  "FILLETEDGE",
  "CHAMFEREDGE",
]
const MAKES_NOTHING = [
  ...["MOVE", "STRETCH", "EXTEND", "ERASE", "MATCHPROP", "CHPROP"],
  ...["TEXTEDIT", "DIMSPACE", "DIMSTYLE", "-DIMSTYLE", "STYLE"],
  ...["ATTEDIT", "EATTEDIT", "ATTDISP", "BLOCKSPALETTE", "LAYER"],
  ...["LAYERCLOSE", "PROPERTIES", "PROPERTIESCLOSE", "PURGE", "-PURGE"],
  ...["LTSCALE", "AUPREC", "SETVAR", "COLOR", "-COLOR", "LINETYPE"],
  ...["-LINETYPE", "LWEIGHT", "-LWEIGHT", "-LAYER", "DIST", "AREA", "ID"],
  ...["MASSPROP", "ZOOM", "PAN", "-PAN", "U", "UNDO", "REDO", "MREDO"],
  ...["SNAP", "-OSNAP", "FROM", "UCS", "UCSICON", "PLAN", "ELEV"],
  ...["VPOINT", "-VPOINT", "VIEW", "-VIEW", "3DORBIT", "NAVVCUBE"],
  ...["VSCURRENT", "REGEN", "REGENALL", "FILL", "UNITS", "CLEANSCREENON"],
  ...["CLEANSCREENOFF", "NEW", "QNEW", "QSAVE", "SAVE", "SAVEAS", "OPEN"],
  ...["DXFIN", "DXFOUT", "COPYCLIP", "CUTCLIP", "COPYBASE"],
  ...["LIST", "PTYPE", "RIBBON", "RIBBONCLOSE", "-HATCHEDIT", "3DROTATE"],
]

describe("the creating commands", () => {
  it("are every registered command that makes an object", () => {
    const rows = new Set(
      [...FROM_SCRATCH, ...DERIVED].map(([name]) => name.split(" ")[0])
    )
    const known = new Set([
      ...rows,
      ...Object.keys(PINNED_ELSEWHERE),
      ...UNPINNED,
      ...MAKES_NOTHING,
    ])
    const unclassified = commandCatalog()
      .map((command) => command.name)
      .filter((name) => !known.has(name) && !known.has(VARIANT_OF[name]))
    expect(unclassified).toEqual([])
    expect(UNPINNED.filter((name) => rows.has(name))).toEqual([])
    // A list naming a command that is no more would let it grow unseen.
    const registered = new Set(commandCatalog().map((command) => command.name))
    const listed = [
      ...Object.entries(VARIANT_OF).flat(),
      ...Object.keys(PINNED_ELSEWHERE),
      ...UNPINNED,
      ...MAKES_NOTHING,
    ]
    expect(listed.filter((name) => !registered.has(name))).toEqual([])
  })
})
