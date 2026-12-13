import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { parse } from "opentype.js"
import { describe, expect, it } from "vitest"

import cs from "@/messages/cs.json"
import el from "@/messages/el.json"
import ja from "@/messages/ja.json"
import hu from "@/messages/hu.json"
import ko from "@/messages/ko.json"
import pl from "@/messages/pl.json"
import ro from "@/messages/ro.json"
import th from "@/messages/th.json"
import tr from "@/messages/tr.json"
import zhCN from "@/messages/zh-CN.json"
import zhTW from "@/messages/zh-TW.json"

import {
  CJK_CARD_FONTS,
  THAI_CARD_FONT,
  cardSentences,
  visualPieces,
} from "./og"
import { THAI_CARD_MARKS, thaiCardText } from "./thai-card-marks"

const isolated = (text: string) =>
  String.fromCodePoint(0x2068) + text + String.fromCodePoint(0x2069)

describe("visualPieces", () => {
  it("orders the words of a right-to-left line from right to left", () => {
    expect(visualPieces("ابدأ الرسم")).toEqual(["الرسم", " ", "ابدأ"])
  })

  it("keeps each Arabic word, punctuation and all, in logical order", () => {
    // Satori reverses a word with an Arabic letter itself.
    expect(visualPieces("في متصفحك،")).toEqual(["متصفحك،", " ", "في"])
  })

  it("sets a Hebrew word as it reads, which Satori draws as given", () => {
    expect(visualPieces("תוכנת שרטוט")).toEqual(["טוטרש", " ", "תנכות"])
    expect(visualPieces(`הקלידו ${isolated("L")}.`)).toEqual([
      ".",
      "L",
      " ",
      "ודילקה",
    ])
    expect(visualPieces("שרטטו.")).toEqual([".וטטרש"])
  })

  it("sets a latin run as it reads, its full stop at the line's left end", () => {
    expect(visualPieces(`اكتب ${isolated("L")}.`)).toEqual([
      ".",
      "L",
      " ",
      "اكتب",
    ])
    expect(visualPieces(`اضغط ${isolated("Enter")}.`)).toEqual([
      ".",
      "Enter",
      " ",
      "اضغط",
    ])
  })

  it("mirrors a bracket that reads right to left", () => {
    expect(visualPieces("(كاد)")).toEqual(["(كاد)"])
    expect(visualPieces(`كاد (${isolated("CAD")})`)).toEqual([
      "(",
      "CAD",
      ")",
      " ",
      "كاد",
    ])
  })
})

describe("cardSentences", () => {
  it("puts an opening bracket on the sentence it opens, as ICU does not after 。", () => {
    expect(cardSentences("L と入力。[Enter]を押す。作図する。", "ja")).toEqual([
      "L と入力。",
      "[Enter]を押す。",
      "作図する。",
    ])
    expect(cardSentences("Type L. Press Enter. Draw.", "en")).toEqual([
      "Type L.",
      "Press Enter.",
      "Draw.",
    ])
  })
})

describe.each([
  { script: "japanese", messages: ja },
  { script: "korean", messages: ko },
  { script: "simplified-chinese", messages: zhCN },
  { script: "traditional-chinese", messages: zhTW },
] as const)("the $script card's face", ({ script, messages }) => {
  it("has every character its cards set beyond Inter's latin", async () => {
    const data = await readFile(
      join("assets/fonts", CJK_CARD_FONTS[script].file)
    )
    const face = parse(
      data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength)
    )
    const card = [
      messages.Og.tagline,
      messages.Og.drawTitle,
      messages.Hero.tagline,
    ].join("")
    const missing = [...new Set(card)].filter(
      (character) =>
        character.codePointAt(0)! > 0x24f &&
        face.charToGlyphIndex(character) === 0
    )
    // Cut the face again with these (assets/fonts/README.md).
    expect(missing).toEqual([])
  })
})

const mark = (offset: number) => String.fromCodePoint(0x1ab0 + offset)

describe("thaiCardText", () => {
  it("raises a tone mark over an upper vowel", () => {
    expect(thaiCardText("ที่นี่")).toBe(`ที${mark(0)}นี${mark(0)}`)
  })

  it("moves a mark over ป ฝ ฟ ฬ off its stem, raised over a vowel too", () => {
    expect(thaiCardText("ป่า")).toBe(`ป${mark(5)}า`)
    expect(thaiCardText("ปั้น")).toBe(`ป${mark(10)}${mark(18)}น`)
  })

  it("draws a tone mark before ำ with its nikhahit, then sara aa", () => {
    expect(thaiCardText("น้ำ")).toBe(`น${mark(23)}า`)
    expect(thaiCardText("ทำซ้ำ")).toBe(`ทำซ${mark(23)}า`)
  })

  it("leaves a mark that needs nothing as it is", () => {
    expect(thaiCardText("ไม่ต้อง AutoCAD")).toBe("ไม่ต้อง AutoCAD")
  })

  it("keeps a syllable one word for the segmenter Satori breaks lines by", () => {
    const words = (text: string) => [
      ...new Intl.Segmenter("th", { granularity: "word" }).segment(text),
    ]
    for (const word of words(thaiCardText("ปิ่นโต ที่นี่ ตั้ง"))) {
      expect(word.segment.codePointAt(0)).not.toBe(0x1ab0)
      expect([...word.segment][0]).not.toMatch(/[\u1ab0-\u1acf]/u)
    }
  })
})

describe("the Greek card's face", () => {
  it("has every Greek letter its cards set, in capitals too", async () => {
    const data = await readFile(
      join("assets/fonts", "inter-greek-600-normal.woff")
    )
    const face = parse(
      data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength)
    )
    const card = [el.Og.tagline, el.Og.drawTitle, el.Hero.tagline].join("")
    const missing = [...new Set(card + card.toLocaleUpperCase("el"))].filter(
      (character) =>
        /\p{Script=Greek}/u.test(character) &&
        face.charToGlyphIndex(character) === 0
    )
    expect(missing).toEqual([])
  })
})

describe("the letters' card faces", () => {
  it.each([
    "inter-letters-600-normal.woff",
    "geist-mono-letters-400-normal.woff",
  ])(
    "%s has every Latin Extended letter the Polish, Czech, Hungarian, Turkish and Romanian cards set",
    async (file) => {
      const data = await readFile(join("assets/fonts", file))
      const face = parse(
        data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength)
      )
      const card = [pl, cs, hu, tr, ro]
        .flatMap((t) => [t.Og.tagline, t.Og.drawTitle, t.Hero.tagline])
        .join("")
      const missing = [...new Set(card + card.toLocaleUpperCase())].filter(
        (character) =>
          /[\u0100-\u024f]/u.test(character) &&
          character !== "\u0131" &&
          face.charToGlyphIndex(character) === 0
      )
      expect(missing).toEqual([])
    }
  )
})

describe("the Thai card's face", () => {
  it("has every character its cards set, in its card's forms", async () => {
    const data = await readFile(join("assets/fonts", THAI_CARD_FONT.file))
    const face = parse(
      data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength)
    )
    const card = thaiCardText(
      [th.Og.tagline, th.Og.drawTitle, th.Hero.tagline].join("")
    )
    const missing = [...new Set(card)].filter(
      (character) =>
        character.codePointAt(0)! > 0x24f &&
        face.charToGlyphIndex(character) === 0
    )
    // Cut the face again: node scripts/fonts/thai-card.ts (assets/fonts/README.md).
    expect(missing).toEqual([])
    for (const { codePoint } of THAI_CARD_MARKS) {
      expect(face.charToGlyphIndex(String.fromCodePoint(codePoint))).not.toBe(0)
    }
  })
})
