import { describe, expect, it } from "vitest"

import { type CadHarness, createHarness } from "../../test/harness"
import type { CircleEntity, LineEntity } from "../domain/entities"

/**
 * What a Turkish keyboard types for an English AutoCAD name: `line` and
 * `LINE` as any other, `LİNE` with Caps Lock (Turkish capitalises `i` as
 * `İ`) and `lıne` with the dotless `ı`, which sits where a US keyboard has
 * its `i`. AutoCAD 2027's console refuses the last two (`Unknown command
 * "LİNE"`, `"LıNE"`); this reads both as `I` (docs/i18n/tr.md, "Deviations").
 */

function answer(cad: CadHarness, ...texts: string[]): CadHarness {
  for (const text of texts) {
    cad.runtime.setCommandLineText(text)
    cad.runtime.submitCommandLine()
  }
  return cad
}

function lines(cad: CadHarness): LineEntity[] {
  return cad.entities().filter((e): e is LineEntity => e.type === "line")
}

describe("a command typed on a Turkish keyboard", () => {
  it.each(["LINE", "line", "LİNE", "lıne", "Lİne", "_LİNE", "_lıne"])(
    "%s runs LINE",
    (typed) => {
      const cad = answer(createHarness(), typed, "0,0", "10,0", "")

      expect(lines(cad)).toHaveLength(1)
      expect(cad.commandLog().join("\n")).not.toMatch(/Unknown command/)
    }
  )

  it("a keyword typed with İ answers its prompt", () => {
    const cad = answer(createHarness(), "CİRCLE", "0,0", "DİAMETER", "10")

    expect(cad.only<CircleEntity>("circle").radius).toBe(5)
  })

  it("a system variable typed with İ is read", () => {
    const cad = answer(createHarness(), "GRİDMODE", "1")

    expect(cad.commandLog().join("\n")).not.toMatch(/Unknown command/)
    expect(cad.runtime.document.getSettings().gridMode).toBe(true)
  })

  it("a colour named with İ is taken", () => {
    const cad = answer(createHarness(), "-COLOR", "WHİTE")

    expect(cad.state().currentColor).toBe("7")
  })

  it("suggests LINE for Lİ as for LI", () => {
    const cad = createHarness()
    cad.runtime.setCommandLineText("Lİ")
    const turkish = cad.state().commandLine.suggestions
    cad.runtime.setCommandLineText("LI")

    expect(turkish).toEqual(cad.state().commandLine.suggestions)
    expect(turkish.map((s) => s.name)).toContain("LINE")
  })

  it("leaves a typed name that is the drawing's alone", () => {
    const cad = answer(createHarness(), "-LAYER", "_M", "Kapı İç", "")

    expect(cad.runtime.document.getLayers().map((l) => l.name)).toContain(
      "Kapı İç"
    )
  })
})
