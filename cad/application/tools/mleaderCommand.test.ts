import { describe, expect, it } from "vitest"

import { createHarness } from "../../../test/harness"
import { circleOf, p, rectOf } from "../../../test/builders"
import { es } from "../../locales/es"
import { parseDxf } from "../../serialization/dxf/readDxf"
import {
  createBlockDefinition,
  createMText,
  type MLeaderEntity,
  type MLeaderText,
} from "../../domain/entities"

type Cad = ReturnType<typeof createHarness>

const mleaders = (cad: Cad) =>
  cad.entities().filter((e): e is MLeaderEntity => e.type === "mleader")
const only = (cad: Cad) => {
  const all = mleaders(cad)
  expect(all).toHaveLength(1)
  return all[0]
}
const textOf = (leader: MLeaderEntity) => leader.content as MLeaderText
const prompt = (cad: Cad) => cad.state().commandLine.prompt
/** A keyword-only prompt answered key by key (testing.md). */
const keys = (cad: Cad, word: string) => {
  for (const key of word) cad.press(key)
  cad.enter()
}
const log = (cad: Cad) => cad.commandLog().join("\n")

/** B1: a circle of 3 about its base (mleader/a6); B2: a 6 × 2 box based 1,1 in (c1). */
const BLOCKS = [
  createBlockDefinition("B1", p(0, 0), [circleOf(p(0, 0), 3)]),
  createBlockDefinition("B2", p(1, 1), [rectOf(p(0, 0), p(6, 2))]),
]

describe("MLEADER arrowhead first (mleader/a3, desktop 2026-12-16)", () => {
  it("asks AutoCAD's prompts and puts the text Top Left past the landing", () => {
    const cad = createHarness()
    cad.command("MLEADER")
    expect(prompt(cad)).toBe(
      "MLEADER Specify leader arrowhead location or [pre enter Text/leader Landing first/Content first/Options] <Options>:"
    )
    cad.type("10,10").enter()
    expect(prompt(cad)).toBe("MLEADER Specify leader landing location:")
    cad.type("40,30").enter()
    expect(cad.state().dynamicInput?.fields[0]?.kind).toBe("paragraphs")
    cad.type("PRE").enter()

    const made = only(cad)
    expect(cad.activeToolId()).toBe("select")
    // Desktop: landing 40,30 along +X, the dogleg 8 to 48,30, the text a gap
    // of 2 on, its top line's middle on the landing (PRE: 2 below its top).
    expect(made.branches).toHaveLength(1)
    const [branch] = made.branches
    expect(branch.landing).toBeCloseToPoint(p(40, 30))
    expect(branch.direction).toBeCloseToPoint(p(1, 0))
    expect(branch.doglegLength).toBe(8)
    expect(branch.lines).toHaveLength(1)
    expect(branch.lines[0][0]).toBeCloseToPoint(p(10, 10))
    const text = textOf(made)
    expect(text).toMatchObject({
      contents: "PRE",
      attachment: "tl",
      height: 4,
      width: 0,
    })
    expect(text.position).toBeCloseToPoint(p(50, 32))
    expect(made.path).toBe("straight")
    expect(made.dogleg).toBe(true)
    expect(made.arrowSize).toBe(4)
    expect(made.landingGap).toBe(2)
    expect(made.style.name).toBe("Standard")
    // Context 10 the dogleg's end, 110 the first point (desktop).
    expect(made.kept.base).toBeCloseToPoint(p(48, 30))
    expect(made.kept.planeOrigin).toBeCloseToPoint(p(10, 10))
    expect(made.kept.overrideFlags).toBe(1024 | (1 << 14) | (1 << 18))

    cad.undo()
    expect(mleaders(cad)).toHaveLength(0)
  })

  it("sets a text whose letters dip below the line by their ink (desktop HELLO)", () => {
    const cad = createHarness()
    cad.command("MLD").type("10,10").enter().type("40,30").enter()
    cad.type("HELLO").enter()
    // AutoCAD's 32.0341, by Arial's overshoot; Arimo's is a little less.
    expect(textOf(only(cad)).position.y).toBeCloseTo(32.0273, 3)
  })

  it("turns to the left of a landing left of its arrowhead, Top Right", () => {
    const cad = createHarness()
    cad.command("MLEADER").type("40,30").enter().type("10,10").enter()
    cad.type("PRE").enter()
    const made = only(cad)
    expect(made.branches[0].direction).toBeCloseToPoint(p(-1, 0))
    expect(textOf(made).attachment).toBe("tr")
    expect(textOf(made).position).toBeCloseToPoint(p(0, 12))
  })

  it("keeps the multileader with no text when Escape closes the editor (desktop)", () => {
    const cad = createHarness()
    cad.command("MLEADER").type("60,40").enter().type("80,50").enter()
    cad.escape()
    expect(cad.state().unsavedTextDialog).toBe(false)
    expect(textOf(only(cad)).contents).toBe("")
    expect(cad.activeToolId()).toBe("select")
  })

  it("asks before dropping what was typed, and No keeps it empty (desktop)", () => {
    const cad = createHarness()
    cad.command("MLEADER").type("60,10").enter().type("80,20").enter()
    cad.type("ESC").escape()
    expect(cad.state().unsavedTextDialog).toBe(true)
    expect(mleaders(cad)).toHaveLength(0)
    cad.runtime.answerUnsavedText("no")
    expect(textOf(only(cad)).contents).toBe("")

    const yes = createHarness()
    yes.command("MLEADER").type("60,10").enter().type("80,20").enter()
    yes.type("KEPT").escape()
    yes.runtime.answerUnsavedText("yes")
    expect(textOf(only(yes)).contents).toBe("KEPT")
  })

  it("draws the leader and its dogleg to the cursor while it asks the landing", () => {
    const cad = createHarness()
    cad.command("MLEADER").moveTo(p(300, 200))
    const before = cad.scene().primitives.length
    cad.type("10,10").enter().moveTo(p(300, 200))
    expect(cad.scene().primitives.length).toBeGreaterThan(before)
  })

  it("refuses a word with AutoCAD's Invalid Input. (a3)", () => {
    const cad = createHarness()
    cad.command("MLEADER").type("FOO").enter()
    expect(log(cad)).toContain("Invalid Input.")
    cad.type("10,10").enter().type("FOO").enter()
    expect(prompt(cad)).toBe("MLEADER Specify leader landing location:")
  })

  it("Enter at the first prompt opens the options (b3)", () => {
    const cad = createHarness()
    cad.command("MLEADER").enter()
    expect(prompt(cad)).toBe(
      "MLEADER Enter an option [Leader type/leader lAnding/Content type/Maxpoints/First angle/Second angle/eXit options] <eXit options>:"
    )
  })
})

describe("MLEADER's other orders (mleader/a4, c1, c2, c3, desktop)", () => {
  it("landing first: the landing, then the arrowhead, the dogleg away from it", () => {
    const cad = createHarness()
    cad.command("MLEADER").option("Landing")
    expect(prompt(cad)).toBe(
      "MLEADER Specify leader landing location or [pre enter Text/leader arrowHead first/Content first/Options] <Options>:"
    )
    cad.option("Options").option("Content").option("None").option("eXit")
    cad.type("10,10").enter()
    expect(prompt(cad)).toBe("MLEADER Specify leader arrowhead location:")
    cad.type("40,30").enter()
    const made = only(cad)
    expect(made.branches[0].landing).toBeCloseToPoint(p(10, 10))
    expect(made.branches[0].direction).toBeCloseToPoint(p(-1, 0))
    expect(made.branches[0].lines[0][0]).toBeCloseToPoint(p(40, 30))
    expect(made.content).toBeUndefined()
    // The order is kept for the next run.
    cad.command("MLEADER")
    expect(prompt(cad)).toContain("Specify leader landing location or")
  })

  it("landing first with three points runs them from the arrowhead (c3)", () => {
    const cad = createHarness()
    cad.command("MLEADER").option("Landing").option("Options")
    cad.option("Maxpoints").type("3").enter()
    cad.option("Content").option("None").option("eXit")
    cad.type("100,100").enter()
    expect(prompt(cad)).toBe("MLEADER Specify next point:")
    cad.type("80,80").enter()
    expect(prompt(cad)).toBe("MLEADER Specify leader arrowhead location:")
    cad.type("70,70").enter()
    const [branch] = only(cad).branches
    expect(branch.landing).toBeCloseToPoint(p(100, 100))
    expect(branch.direction).toBeCloseToPoint(p(1, 0))
    expect(branch.lines[0]).toHaveLength(2)
    expect(branch.lines[0][0]).toBeCloseToPoint(p(70, 70))
    expect(branch.lines[0][1]).toBeCloseToPoint(p(80, 80))
  })

  it("content first: a box, its text, and the leader to the side of the arrowhead (desktop)", () => {
    const cad = createHarness()
    cad.command("MLEADER").option("Content")
    expect(prompt(cad)).toBe(
      "MLEADER Specify first corner of text or [pre enter Text/select Mtext/leader arrowHead first/leader Landing first/Options] <Options>:"
    )
    cad.type("60,60").enter()
    expect(prompt(cad)).toBe("MLEADER Specify opposite corner:")
    cad.type("30,40").enter()
    cad.type("AB\nCD").enter()
    expect(prompt(cad)).toBe("MLEADER Specify leader arrowhead location:")
    cad.type("0,50").enter()
    const made = only(cad)
    const text = textOf(made)
    // Desktop: Top Left at 30,60, 30 wide, the landing at 20 along +X.
    expect(text.contents).toBe("AB\\PCD")
    expect(text.attachment).toBe("tl")
    expect(text.width).toBe(30)
    expect(text.position).toBeCloseToPoint(p(30, 60))
    expect(made.branches[0].landing.x).toBeCloseTo(20, 9)
    expect(made.branches[0].direction).toBeCloseToPoint(p(1, 0))
    expect(made.kept.planeOrigin).toBeCloseToPoint(p(60, 60))
  })

  it("content first: an arrowhead past the text's middle turns it Top Right at its ink", () => {
    const cad = createHarness()
    cad.command("MLEADER").option("Content")
    cad.type("10,10").enter().type("40,30").enter()
    cad.type("HELLO").enter().type("70,50").enter()
    const made = only(cad)
    const text = textOf(made)
    // Desktop: Top Right at 27.6262,30 (Arial's ink), the landing 37.6262.
    expect(text.attachment).toBe("tr")
    expect(text.width).toBe(30)
    expect(text.position.x).toBeCloseTo(27.6, 1)
    expect(text.position.y).toBeCloseTo(30, 9)
    expect(made.branches[0].direction).toBeCloseToPoint(p(-1, 0))
    expect(made.branches[0].landing.x).toBeCloseTo(text.position.x + 10, 9)
  })

  it("content first: select Mtext replaces it and says so (c2)", () => {
    const cad = createHarness({
      entities: [
        createMText(p(40, 30), "HELLO WORLD", {
          height: 2.5,
          width: 30,
          attachment: "ml",
          id: "M1",
        }),
      ],
    })
    cad.command("MLEADER").option("Content").option("Mtext")
    expect(prompt(cad)).toBe("MLEADER Select an mtext object:")
    cad.click(p(45, 30))
    expect(prompt(cad)).toBe("MLEADER Specify leader arrowhead location:")
    cad.type("10,10").enter()
    expect(log(cad)).toContain(
      "1 MText object removed, 1 MLeader object added."
    )
    expect(cad.entities().some((e) => e.id === "M1")).toBe(false)
    const made = only(cad)
    const text = textOf(made)
    expect(text).toMatchObject({
      contents: "HELLO WORLD",
      height: 2.5,
      width: 30,
      attachment: "tl",
    })
    expect(text.position.x).toBeCloseTo(40, 9)
    // c2: the landing at 29.2594, the text's top at 30.5307.
    expect(made.branches[0].landing.y).toBeCloseTo(29.26, 1)
    expect(text.position.y).toBeCloseTo(30.53, 1)
    expect(made.branches[0].landing.x).toBeCloseTo(30, 9)
    cad.undo()
    expect(cad.entities().map((e) => e.id)).toEqual(["M1"])
  })

  it("content first: a block's extents meet the dogleg, on either side (c1)", () => {
    const left = createHarness({ blocks: BLOCKS })
    left.command("MLEADER").option("Content").option("Options")
    left.option("Content").option("Block").type("B2").enter()
    left.option("eXit")
    expect(prompt(left)).toBe(
      "MLEADER Specify insertion point for block or [leader arrowHead first/leader Landing first/Options] <Options>:"
    )
    left.type("50,50").enter().type("20,30").enter()
    const a = only(left)
    expect(a.content).toMatchObject({ kind: "block", blockId: "B2" })
    expect(a.content?.position).toBeCloseToPoint(p(50, 50))
    expect(a.branches[0].landing).toBeCloseToPoint(p(41, 50))
    expect(a.kept.base).toBeCloseToPoint(p(49, 50))

    const right = createHarness({ blocks: BLOCKS })
    right.command("MLEADER").option("Content").option("Options")
    right.option("Content").option("Block").type("B2").enter()
    right.option("eXit").type("50,50").enter().type("80,30").enter()
    const b = only(right)
    expect(b.branches[0].landing).toBeCloseToPoint(p(63, 50))
    expect(b.branches[0].direction).toBeCloseToPoint(p(-1, 0))
  })

  it("pre enter Text: the text typed first, the keyword gone, no editor after (desktop)", () => {
    const cad = createHarness()
    cad.command("MLEADER").option("Text")
    cad.type("PRE").enter()
    expect(prompt(cad)).toBe(
      "MLEADER Specify leader arrowhead location or [leader Landing first/Content first/Options] <leader Landing first>:"
    )
    cad.type("90,10").enter().type("100,20").enter()
    const text = textOf(only(cad))
    expect(text.contents).toBe("PRE")
    expect(text.position).toBeCloseToPoint(p(110, 22))
    expect(cad.activeToolId()).toBe("select")
  })
})

describe("MLEADER's defaults (mleader/a4, a6, b3, n01 in English and Spanish)", () => {
  it("offers at each prompt the keyword last answered there this session", () => {
    const cad = createHarness()
    cad.command("MLEADER")
    expect(prompt(cad)).toContain("<Options>:")
    cad.option("Content")
    expect(prompt(cad)).toContain("Specify first corner of text or")
    expect(prompt(cad)).toContain("<Options>:")
    cad.option("arrowHead")
    // Spanish's `<Contenido primero>`: Content was answered here last.
    expect(prompt(cad)).toContain("<Content first>:")
    cad.option("Options")
    expect(prompt(cad)).toContain("<eXit options>:")
    cad.option("eXit")
    expect(prompt(cad)).toContain("<Options>:")
    cad.option("Landing")
    expect(prompt(cad)).toContain("Specify leader landing location or")
    expect(prompt(cad)).toContain("<Options>:")
    cad.option("Content")
    // a6: arrowHead was answered at Content first's prompt.
    expect(prompt(cad)).toContain("<leader arrowHead first>:")
    cad.escape()
    // The next run starts in the order left, its prompt remembering too.
    cad.command("MLEADER")
    expect(prompt(cad)).toContain("<leader arrowHead first>:")
    cad.enter()
    expect(prompt(cad)).toContain("Specify leader arrowhead location or")
  })
})

describe("MLEADER's options (mleader/a2, a5, a6, a7, b2, b3, b4, c4)", () => {
  const options = (cad: Cad) => cad.command("MLEADER").option("Options")

  it("each option's default is the last taken, eXit at first", () => {
    const cad = createHarness()
    options(cad).option("Leader")
    expect(prompt(cad)).toBe(
      "MLEADER Select a leader type [Straight/sPline/None] <Straight>:"
    )
    cad.enter()
    expect(prompt(cad)).toBe(
      "MLEADER Enter an option [Leader type/leader lAnding/Content type/Maxpoints/First angle/Second angle/eXit options] <Leader type>:"
    )
    cad.option("lAnding")
    expect(prompt(cad)).toBe("MLEADER Use landing [Yes/No] <Yes>:")
    cad.option("Yes")
    expect(prompt(cad)).toBe("MLEADER Specify fixed landing distance <8.0000>:")
    cad.enter()
    cad.option("Content")
    expect(prompt(cad)).toBe(
      "MLEADER Select a content type [Block/Mtext/None] <Mtext>:"
    )
    cad.option("None")
    cad.option("Maxpoints")
    expect(prompt(cad)).toBe(
      "MLEADER Enter the maximum points for leader line <2>:"
    )
    cad.type("FOO").enter()
    expect(log(cad)).toContain("Requires a positive integer.")
    cad.type("-5").enter()
    expect(log(cad)).toContain("Value must be positive.")
    cad.type("4").enter()
    cad.option("First")
    expect(prompt(cad)).toBe("MLEADER Enter first angle constraint <0>:")
    cad.type("15").enter()
    expect(prompt(cad)).toContain("<First angle>:")
  })

  it("a spline or no landing ends the leader where the dogleg would (a7, b3)", () => {
    const spline = createHarness()
    options(spline).option("Leader").option("sPline")
    spline.option("Content").option("None").option("eXit")
    spline.type("10,10").enter().type("40,30").enter()
    const a = only(spline)
    expect(a.path).toBe("spline")
    expect(a.branches[0].landing).toBeCloseToPoint(p(32, 30))
    expect(a.kept.overrideFlags).toBe(1025)

    const off = createHarness()
    options(off).option("lAnding").option("No")
    off.option("Content").option("None").option("eXit")
    off.type("10,10").enter().type("40,30").enter()
    const b = only(off)
    expect(b.dogleg).toBe(false)
    expect(b.branches[0].landing).toBeCloseToPoint(p(32, 30))
    expect(b.kept.overrideFlags).toBe(1088)
  })

  it("its points up to the maximum, Enter ending at the last one (a5, b1, b2)", () => {
    const cad = createHarness()
    options(cad).option("Maxpoints").type("3").enter()
    cad.option("Content").option("None").option("eXit")
    cad.type("10,10").enter()
    expect(prompt(cad)).toBe("MLEADER Specify next point:")
    cad.type("20,20").enter()
    expect(prompt(cad)).toBe("MLEADER Specify leader landing location:")
    cad.enter()
    expect(only(cad).branches[0].landing).toBeCloseToPoint(p(20, 20))

    const lone = createHarness()
    options(lone).option("Maxpoints").type("4").enter().option("eXit")
    lone.type("10,10").enter().enter()
    expect(mleaders(lone)).toHaveLength(0)
    expect(lone.activeToolId()).toBe("select")
  })

  it("no maximum asks with End until Enter (b2)", () => {
    const cad = createHarness()
    options(cad).option("Maxpoints").type("0").enter()
    cad.option("Content").option("None").option("eXit")
    cad.type("10,10").enter()
    expect(prompt(cad)).toBe("MLEADER Specify next point or [End] <End>:")
    cad.type("20,20").enter().type("30,30").enter().type("40,40").enter()
    cad.enter()
    const [branch] = only(cad).branches
    expect(branch.landing).toBeCloseToPoint(p(40, 40))
    expect(branch.lines[0]).toHaveLength(3)
  })

  it("turns the first segment to its angle constraint (b4)", () => {
    const cad = createHarness()
    options(cad).option("First").type("15").enter()
    cad.option("Content").option("None").option("eXit")
    cad.type("10,10").enter().type("40,31").enter()
    expect(only(cad).branches[0].landing).toBeCloseToPoint(
      p(41.5933, 28.2404),
      4
    )
  })

  it("places a block so its extents touch the dogleg's end (a6)", () => {
    const cad = createHarness({ blocks: BLOCKS })
    options(cad).option("Content").option("Block")
    expect(prompt(cad)).toBe("MLEADER Enter block name:")
    cad.type("FOO").enter()
    expect(log(cad)).toContain("Invalid Input.")
    cad.type("B1").enter().option("eXit")
    cad.type("10,10").enter().type("40,30").enter()
    const made = only(cad)
    expect(made.content).toMatchObject({ kind: "block", blockId: "B1" })
    expect(made.content?.position).toBeCloseToPoint(p(51, 30))
    expect(made.kept.overrideFlags).toBe(6816768)
    // The block name is offered next time (c1).
    options(cad).option("Content").option("Block")
    expect(prompt(cad)).toBe("MLEADER Enter block name <B1>:")
  })

  it("each run starts from the style again, the prompts offering the last answer (a4, a5)", () => {
    const cad = createHarness()
    options(cad).option("Content").option("None").option("eXit")
    cad.type("10,10").enter().type("40,30").enter()
    expect(only(cad).content).toBeUndefined()
    options(cad).option("Content")
    expect(prompt(cad)).toContain("<None>:")
    cad.option("Mtext").option("eXit").escape()
    cad.command("MLEADER").type("10,50").enter().type("40,60").enter()
    // The editor again: the content went back to Mtext.
    expect(cad.state().dynamicInput?.fields[0]?.kind).toBe("paragraphs")
    cad.escape()
  })

  it("leader type None makes it content first, with no leader (c4)", () => {
    const cad = createHarness({ blocks: BLOCKS })
    options(cad).option("Leader").option("None")
    cad.option("Content").option("Block").type("B1").enter().option("eXit")
    expect(prompt(cad)).toContain("Specify insertion point for block or")
    cad.type("50,50").enter()
    const made = only(cad)
    expect(made.branches).toHaveLength(0)
    expect(made.path).toBe("none")
    expect(made.content?.position).toBeCloseToPoint(p(50, 50))
    expect(cad.activeToolId()).toBe("select")
  })
})

describe("MLEADER in Spanish (DIRECTRIZM, mleader/n01, AcDimRes 1101–1261)", () => {
  it("asks in AutoCAD's Spanish words and takes its letters", () => {
    const cad = createHarness({ locale: es })
    cad.command("DM")
    expect(prompt(cad)).toBe(
      "DIRECTRIZM Precise ubicación de extremo de cota de directriz o [introducción previa de Texto/SEgmento de conexión de directriz primero/Contenido primero/Opciones] <Opciones>:"
    )
    cad.type("C").enter()
    cad.type("E").enter()
    expect(prompt(cad)).toContain("<Contenido primero>:")
    cad.type("O").enter()
    expect(prompt(cad)).toBe(
      "DIRECTRIZM Indique una opción [tipo de Directriz/SEgmento de conexión de directriz/tipo de Contenido/Máximo puntos/Primer ángulo/seGundo ángulo/opciones de sAlida] <opciones de sAlida>:"
    )
    keys(cad, "SE")
    expect(prompt(cad)).toBe(
      "DIRECTRIZM Usar segmento de conexión [Sí/No] <Sí>:"
    )
    keys(cad, "S")
    expect(prompt(cad)).toBe(
      "DIRECTRIZM Precise distancia de segmento de conexión fija <8.0000>:"
    )
    cad.enter()
    expect(prompt(cad)).toContain("<SEgmento de conexión de directriz>:")
    keys(cad, "A")
    cad.type("10,10").enter()
    expect(prompt(cad)).toBe(
      "DIRECTRIZM Precise ubicación de segmento de conexión de directriz:"
    )
    cad.escape()
  })
})

describe("what MLEADER makes, saved", () => {
  it("round-trips through a DXF, with a leader and with none", async () => {
    const cad = createHarness({ blocks: BLOCKS })
    cad.command("MLEADER").type("10,10").enter().type("40,30").enter()
    cad.type("NOTE").enter()
    cad.command("MLEADER").option("Options").option("Leader").option("None")
    cad.option("Content").option("Block").type("B1").enter().option("eXit")
    cad.type("50,50").enter()
    const { bytes } = await cad.writeDxf()
    const back = parseDxf(
      new TextDecoder("latin1").decode(bytes)
    ).drawing.entities.filter((e): e is MLeaderEntity => e.type === "mleader")
    expect(back).toHaveLength(2)
    const [text, block] = back
    expect((text.content as MLeaderText).contents).toBe("NOTE")
    expect(text.branches[0].landing).toBeCloseToPoint(p(40, 30))
    expect(block.branches).toHaveLength(0)
    expect(block.content).toMatchObject({ kind: "block" })
  })
})

describe("MLEADER's Text Editor tab (desktop 2026-12-16)", () => {
  it("shows while its text is typed; Close Text Editor keeps it, at the height set", () => {
    const cad = createHarness()
    cad.command("MLEADER").type("10,10").enter()
    expect(cad.state().ribbon.contextual).toBeNull()
    cad.type("40,30").enter()
    const tab = cad.state().ribbon.contextual
    expect(tab?.id).toBe("textEditor")
    expect(tab?.fields.textHeight).toEqual({ text: "4", disabled: false })
    cad.runtime.editContextualTab({ field: "textHeight", text: "6" })
    cad.type("TALL")
    cad.runtime.editContextualTab({ close: true })
    expect(cad.activeToolId()).toBe("select")
    expect(textOf(only(cad))).toMatchObject({ contents: "TALL", height: 6 })
    expect(cad.state().ribbon.contextual).toBeNull()
  })
})

describe("MLEADER, second reading", () => {
  it("draws Content first's content and its leader while it asks the arrowhead", () => {
    const cad = createHarness()
    cad.command("MLEADER").option("Content")
    cad.type("10,10").enter().type("40,30").enter().type("HELLO").enter()
    cad.moveTo(p(300, 300))
    const asked = cad.scene().primitives.length
    const empty = createHarness()
    empty.moveTo(p(300, 300))
    expect(asked).toBeGreaterThan(empty.scene().primitives.length + 2)
  })

  it("never offers pre enter Text as a default", () => {
    const cad = createHarness()
    cad.command("MLEADER").option("Text").type("A").enter()
    cad.type("0,0").enter().type("10,10").enter()
    cad.command("MLEADER")
    expect(prompt(cad)).toContain("<Options>:")
  })

  it("keeps a turned MTEXT where it was, its leader in its frame", () => {
    const turned = createMText(p(50, 50), "AB", {
      height: 4,
      rotation: Math.PI / 2,
      id: "M1",
    })
    const cad = createHarness({ entities: [turned] })
    cad.command("MLEADER").option("Content").option("Mtext")
    cad.click(p(48, 52))
    cad.type("40,40").enter()
    const made = only(cad)
    const text = textOf(made)
    expect(text.rotation).toBeCloseTo(Math.PI / 2, 9)
    // Read along its baseline, the arrowhead is behind its start: Top Left,
    // its corner where the MTEXT's was, the dogleg along the text.
    expect(text.attachment).toBe("tl")
    expect(text.position.x).toBeCloseTo(50, 0)
    expect(text.position.y).toBeCloseTo(50, 9)
    expect(made.branches[0].direction).toBeCloseToPoint(p(0, 1))
  })
})
