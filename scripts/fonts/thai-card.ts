/**
 * Writes `assets/fonts/anuphan-thai-card-600.otf`: the Thai share card's face,
 * Anuphan 600 cut to the Thai card's characters, with the forms Satori cannot
 * choose given code points of their own (`lib/thai-card-marks.ts`).
 *
 * The source is Anuphan's static 600 instance as Google Fonts serves it:
 *
 *   curl -s "https://fonts.googleapis.com/css2?family=Anuphan:wght@600"
 *
 * names a TTF (no WOFF2 without a browser's user agent) of 110,260 bytes.
 *
 * Run:  node scripts/fonts/thai-card.ts path/to/Anuphan-600.ttf
 * (Node runs the TypeScript directly; the output is committed, and
 * `lib/og.test.ts` fails when the Thai card's copy gains a character it lacks.)
 */

import { readFileSync, writeFileSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"

import opentype, { type Glyph } from "opentype.js"

import { THAI_CARD_MARKS, thaiCardText } from "../../lib/thai-card-marks.ts"

// opentype.js is CommonJS: Node gives its exports as the default one.
const { Font, Glyph: GlyphClass, Path, parse } = opentype

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..")
const OUTPUT = resolve(ROOT, "assets/fonts/anuphan-thai-card-600.otf")

const source = process.argv[2]
if (!source) {
  console.error(
    "Usage: node scripts/fonts/thai-card.ts path/to/Anuphan-600.ttf"
  )
  process.exit(1)
}

const data = readFileSync(source)
const anuphan = parse(
  data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength)
)
const messages = JSON.parse(
  readFileSync(resolve(ROOT, "messages/th.json"), "utf8")
) as { Og: { tagline: string; drawTitle: string }; Hero: { tagline: string } }
const card = thaiCardText(
  [messages.Og.tagline, messages.Og.drawTitle, messages.Hero.tagline].join("")
)

const byName = new Map<string, Glyph>()
for (let index = 0; index < anuphan.glyphs.length; index++) {
  const glyph = anuphan.glyphs.get(index)
  if (glyph.name) byName.set(glyph.name, glyph)
}

function named(name: string): Glyph {
  const glyph = byName.get(name)
  if (!glyph) throw new Error(`Anuphan has no glyph ${name}.`)
  return glyph
}

function copy(glyph: Glyph, unicode: number, name: string, dx = 0): Glyph {
  const path = new Path()
  for (const command of glyph.path.commands) {
    const moved = { ...command } as Record<string, unknown>
    for (const key of ["x", "x1", "x2"]) {
      if (typeof moved[key] === "number")
        moved[key] = (moved[key] as number) + dx
    }
    path.commands.push(moved as unknown as (typeof path.commands)[number])
  }
  return new GlyphClass({
    name,
    unicode,
    advanceWidth: glyph.advanceWidth,
    path,
  })
}

const glyphs: Glyph[] = [copy(anuphan.glyphs.get(0), 0, ".notdef")]
glyphs[0]!.unicode = undefined as unknown as number
const characters = [...new Set(card)]
  .filter((character) => character.codePointAt(0)! > 0x24f)
  .filter(
    (character) =>
      !THAI_CARD_MARKS.some((m) => m.codePoint === character.codePointAt(0))
  )
  .sort()
for (const character of characters) {
  const glyph = anuphan.charToGlyph(character)
  if (glyph.index === 0) throw new Error(`Anuphan has no ${character}.`)
  glyphs.push(copy(glyph, character.codePointAt(0)!, glyph.name ?? character))
}
for (const { codePoint, glyph, shiftOf } of THAI_CARD_MARKS) {
  // Where Anuphan composes two lookups, its raised mark is moved left by as
  // much as its narrow form is.
  const dx = shiftOf
    ? named(`${shiftOf}.narrow`).getBoundingBox().x2 -
      named(shiftOf).getBoundingBox().x2
    : 0
  glyphs.push(
    copy(named(glyph), codePoint, `${glyph}.card${codePoint.toString(16)}`, dx)
  )
}

const face = new Font({
  familyName: "Anuphan Thai Card",
  styleName: "SemiBold",
  unitsPerEm: anuphan.unitsPerEm,
  ascender: anuphan.ascender,
  descender: anuphan.descender,
  glyphs,
  copyright:
    "Copyright 2019 The Anuphan Project Authors (https://github.com/cadsondemak/Anuphan)",
  license: "SIL Open Font License 1.1",
})
writeFileSync(OUTPUT, withoutTable(Buffer.from(face.toArrayBuffer()), "ltag"))
console.log(`${OUTPUT}: ${glyphs.length} glyphs`)

/**
 * The font with one table left out. WHY: opentype.js always writes names of
 * the Unicode platform, and with them an `ltag` table, which the older
 * opentype.js inside Satori throws on reading (`ltagTable is not defined`).
 * Each table's bytes and checksum stay as they were; the directory, the
 * offsets and `head`'s checksum of the whole file are written anew.
 */
function withoutTable(font: Buffer, tag: string): Buffer {
  const records = Array.from({ length: font.readUInt16BE(4) }, (_, i) => {
    const at = 12 + 16 * i
    const offset = font.readUInt32BE(at + 8)
    return {
      tag: font.toString("latin1", at, at + 4),
      checksum: font.readUInt32BE(at + 4),
      data: font.subarray(offset, offset + font.readUInt32BE(at + 12)),
    }
  }).filter((record) => record.tag !== tag)
  const header = Buffer.alloc(12 + 16 * records.length)
  font.copy(header, 0, 0, 4)
  const power = 2 ** Math.floor(Math.log2(records.length))
  header.writeUInt16BE(records.length, 4)
  header.writeUInt16BE(16 * power, 6)
  header.writeUInt16BE(Math.log2(power), 8)
  header.writeUInt16BE(16 * (records.length - power), 10)
  const tables: Buffer[] = []
  let offset = header.length
  let head = -1
  records.forEach((record, i) => {
    if (record.tag === "head") head = offset
    const at = 12 + 16 * i
    header.write(record.tag, at, "latin1")
    header.writeUInt32BE(record.checksum, at + 4)
    header.writeUInt32BE(offset, at + 8)
    header.writeUInt32BE(record.data.length, at + 12)
    const padded = Buffer.alloc(Math.ceil(record.data.length / 4) * 4)
    record.data.copy(padded)
    tables.push(padded)
    offset += padded.length
  })
  const result = Buffer.concat([header, ...tables])
  // checkSumAdjustment: 0xB1B0AFBA less the sum of the file's 32-bit words,
  // summed with the field itself at 0 (OpenType's `head` table).
  result.writeUInt32BE(0, head + 8)
  let sum = 0
  for (let at = 0; at < result.length; at += 4) {
    sum = (sum + result.readUInt32BE(at)) >>> 0
  }
  result.writeUInt32BE((0xb1b0afba - sum) >>> 0, head + 8)
  return result
}
