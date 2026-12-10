/**
 * Thai marks as the share card has to hand them to Satori.
 *
 * WHY: Satori (opentype.js under it) applies no GPOS mark positioning, so a
 * tone mark over an upper vowel is drawn inside the vowel («ที่นี่» drawn
 * «ทีนี»), a mark over ป ฝ ฟ ฬ runs into the letter's stem, and a tone mark
 * before ำ into its nikhahit. Anuphan draws each of those forms as a glyph of
 * its own, which only its GPOS would choose: the card's face
 * (`scripts/fonts/thai-card.ts`) gives each a code point, and this puts it in
 * the place of the mark before Satori sees the text. The code points are
 * combining marks of the Combining Diacritical Marks Extended block, which no
 * other face of the card has: as `Extend` characters they keep a syllable one
 * word for `Intl.Segmenter`, by which Satori breaks lines, where private-use
 * ones split it («ปิ|*|น»). Retire it when Satori positions marks.
 */

/** ป ฝ ฟ ฬ: an ascender a mark above must clear on its left. */
const TALL = new Set(["ป", "ฝ", "ฟ", "ฬ"])

/** Above the line: mai han-akat, sara i, ii, ue, uee, maitaikhu, nikhahit. */
const UPPER = ["ั", "ิ", "ี", "ึ", "ื", "็", "ํ"]

/** Mai ek, mai tho, mai tri, mai chattawa, thanthakhat. */
const TONES = ["่", "้", "๊", "๋", "์"]

const SARA_AM = "ำ"
const SARA_AA = "า"

/** The first of the card face's own marks. */
const BASE = 0x1ab0

/**
 * Each of the card face's own marks: its code point and the Anuphan glyph it
 * draws, or the glyph and how far to move it left (`dx`, in font units) for a
 * form Anuphan composes from two lookups.
 */
export const THAI_CARD_MARKS: readonly {
  readonly codePoint: number
  readonly glyph: string
  readonly shiftOf?: string
}[] = [
  // A tone mark over an upper vowel.
  ...TONES.map((tone, i) => ({
    codePoint: BASE + i,
    glyph: `${uni(tone)}.small`,
  })),
  // A tone mark over ป ฝ ฟ ฬ.
  ...TONES.map((tone, i) => ({
    codePoint: BASE + 5 + i,
    glyph: `${uni(tone)}.narrow`,
  })),
  // An upper vowel over ป ฝ ฟ ฬ.
  ...UPPER.map((vowel, i) => ({
    codePoint: BASE + 10 + i,
    glyph: `${uni(vowel)}.narrow`,
  })),
  // A tone mark over an upper vowel over ป ฝ ฟ ฬ: the raised mark, moved
  // left as far as the narrow one is.
  ...TONES.map((tone, i) => ({
    codePoint: BASE + 17 + i,
    glyph: `${uni(tone)}.small`,
    shiftOf: uni(tone),
  })),
  // A tone mark before ำ: nikhahit and the mark as one glyph, then sara aa.
  ...TONES.slice(0, 4).map((tone, i) => ({
    codePoint: BASE + 22 + i,
    glyph: `uni0E4D${uni(tone).slice(3)}`,
  })),
  ...TONES.slice(0, 4).map((tone, i) => ({
    codePoint: BASE + 26 + i,
    glyph: `uni0E4D${uni(tone).slice(3)}.narrow`,
  })),
]

function uni(character: string): string {
  return `uni${character.codePointAt(0)!.toString(16).toUpperCase().padStart(4, "0")}`
}

const mark = (offset: number) => String.fromCodePoint(BASE + offset)

/** Thai text with each mark Satori would misplace in its card face's form. */
export function thaiCardText(text: string): string {
  const characters = [...text]
  let out = ""
  let tall = false
  let upper = false
  for (let i = 0; i < characters.length; i++) {
    const character = characters[i]!
    const vowel = UPPER.indexOf(character)
    const tone = TONES.indexOf(character)
    if (vowel >= 0) {
      out += tall ? mark(10 + vowel) : character
      upper = true
    } else if (tone >= 0) {
      if (characters[i + 1] === SARA_AM && tone < 4) {
        out += mark((tall ? 26 : 22) + tone) + SARA_AA
        i++
      } else if (upper) {
        out += mark((tall ? 17 : 0) + tone)
      } else {
        out += tall ? mark(5 + tone) : character
      }
    } else if (character === SARA_AM && tall) {
      out += mark(10 + UPPER.indexOf("ํ")) + SARA_AA
    } else if (/[ุ-ฺ]/.test(character)) {
      // A mark below leaves the marks above as they were.
      out += character
    } else {
      out += character
      tall = TALL.has(character)
      upper = false
    }
  }
  return out
}
