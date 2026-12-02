import { readdirSync, readFileSync, statSync } from "node:fs"
import path from "node:path"
import { describe, expect, it } from "vitest"

const ROOT = path.resolve(import.meta.dirname, "..")

/** Every language's catalogs and the pages and notes written in them. */
const SOURCES = [
  "messages",
  "packages/editor/src/locales",
  "cad/locales",
  "content",
]

function* textFiles(dir: string): Generator<string> {
  for (const name of readdirSync(path.join(ROOT, dir))) {
    const file = path.join(dir, name)
    if (statSync(path.join(ROOT, file)).isDirectory()) yield* textFiles(file)
    else if (/\.(?:json|mdx?)$/.test(name)) yield file
  }
}

describe("the languages' text", () => {
  /**
   * WHY: a letter with marks can be one code point or a base and its marks,
   * drawn alike. Vietnamese is typed both ways (Unikey's «Unicode dựng sẵn»
   * and «Unicode tổ hợp»), and a decomposed «lệnh» is neither found by the
   * docs' search nor matched by a precomposed query (docs/i18n/vi.md,
   * "Register").
   */
  it("is precomposed (NFC) in every catalog, page and note", () => {
    const decomposed = SOURCES.flatMap((dir) => [...textFiles(dir)]).filter(
      (file) => {
        const text = readFileSync(path.join(ROOT, file), "utf8")
        return text !== text.normalize("NFC")
      }
    )
    expect(decomposed).toEqual([])
  })
})
