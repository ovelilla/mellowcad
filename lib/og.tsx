import { readFile } from "node:fs/promises"
import { join } from "node:path"
import bidiFactory from "bidi-js"
import { ImageResponse } from "next/og"
import { type Font, parse } from "opentype.js"

import {
  SvgScenePresenter,
  buildDrawingPreview,
  recordDemo,
} from "@mellowcad/engine"
import { heroSolid } from "@/content/demos/hero"
import { HERO_FIGURE } from "@/content/figures"
import {
  BRAND,
  MARK_MARKER,
  MARK_PATH,
  MARK_STROKE,
  MARK_VIEWBOX,
} from "@/lib/brand"
import { type AppLocale, DIRECTION, SCRIPT } from "@/i18n/routing"
import { thaiCardText } from "@/lib/thai-card-marks"

export const OG_SIZE = { width: 1200, height: 630 }

/** The card's drawing column: the flange drafted at its top, its solid below at the end. */
const AREA = { width: 640, height: 518 }
const DRAWING = { width: 540, height: 360 }
const SOLID = { width: 290, height: 188 }

/** Geist Mono: capitals 0.71 em, every glyph 0.6 em wide, baseline 0.8 em down. */
const MONO_CAP_RATIO = 0.71
const MONO_ADVANCE = 0.6
const EM_ASCENT = 0.8

/**
 * The hero's flange as a standalone SVG. The rasteriser behind `next/og`
 * cannot read CSS custom properties, so this one keeps THEME's literal
 * colours, and it has no fonts of its own: the dimension text is left out of
 * the SVG and laid over it by the card instead.
 */
async function flange() {
  const recording = await recordDemo(HERO_FIGURE.script)
  const scene = buildDrawingPreview(recording.document, {
    ...DRAWING,
    padding: HERO_FIGURE.padding,
    frame: HERO_FIGURE.frame,
  })
  if (!scene) throw new Error("The hero drawing is empty.")
  const lines = scene.primitives.filter((p) => p.kind !== "text")
  const texts = scene.primitives.flatMap((p) => (p.kind === "text" ? [p] : []))
  const svg = new SvgScenePresenter({ frame: DRAWING }).render({
    ...scene,
    primitives: lines,
  })
  return {
    src: `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`,
    texts,
  }
}

/** The flange's solid, as the hero ends on it: Hidden, from the south-west, in THEME's own colours. */
async function solid() {
  const { scene } = await recordDemo(heroSolid)
  const svg = new SvgScenePresenter().render(scene, { background: false })
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`
}

async function font(file: string) {
  return readFile(join(process.cwd(), "assets/fonts", file))
}

function arrayBufferOf(data: Buffer): ArrayBuffer {
  return data.buffer.slice(
    data.byteOffset,
    data.byteOffset + data.byteLength
  ) as ArrayBuffer
}

const bidi = bidiFactory()

/** A letter of a right-to-left script (Hebrew, Arabic and their blocks). */
const RTL_LETTER = /[\p{Script=Arabic}\p{Script=Hebrew}]/u

/** A letter Satori shapes, and so reverses itself. */
const ARABIC_LETTER = /\p{Script=Arabic}/u

/**
 * A line of right-to-left text cut into the pieces Satori must be handed, left
 * to right as they appear.
 *
 * WHY: Satori, the renderer behind `next/og`, shapes Arabic and lays out each
 * word containing it right to left, but sets the words of a line in their
 * logical order, left to right — every line of more than one word comes out
 * backwards (vercel/satori#745, vercel/next.js#92111, both still open). So the
 * Unicode Bidirectional Algorithm (bidi-js) orders the line here: each word
 * with an Arabic letter goes in its logical order, which Satori reverses
 * itself as it shapes it, and anything else — a Hebrew word, which needs no
 * shaping and is drawn as given (docs/i18n/he.md), latin words, digits, a
 * stray full stop — as it reads on screen, mirrored where the algorithm
 * mirrors it. The line breaks
 * are the message's (one sentence per line), never Satori's, which would wrap
 * the unordered text. Retire this once Satori reorders on its own.
 */
export function visualPieces(line: string): string[] {
  const levels = bidi.getEmbeddingLevels(line, "rtl")
  const order = bidi.getReorderedIndices(line, levels)
  const pieces: number[][] = []
  for (const index of order) {
    const last = pieces.at(-1)
    const previous = last?.at(-1)
    const step = levels.levels[index] % 2 === 1 ? -1 : 1
    const joins =
      previous !== undefined &&
      index === previous + step &&
      levels.levels[index] % 2 === levels.levels[previous] % 2 &&
      !/\s/.test(line[index]) &&
      !/\s/.test(line[previous])
    if (joins) last!.push(index)
    else pieces.push([index])
  }
  return pieces
    .map((piece) => {
      const rtl = levels.levels[piece[0]] % 2 === 1
      const logical = [...piece].sort((a, b) => a - b)
      const text = logical.map((index) => line[index]).join("")
      if (!rtl || ARABIC_LETTER.test(text)) return text
      return piece
        .map((index) => bidi.getMirroredCharacter(line[index]) ?? line[index])
        .join("")
    })
    .map((text) => text.replace(/\p{Bidi_Control}/gu, ""))
    .filter((text) => text !== "")
}

/**
 * A right-to-left card's face, whole and static, latin included: Satori's
 * shaper fails on Readex Pro's Arabic subset as soon as a word meets a
 * character the subset lacks. Hebrew joins no letters, but takes its face the
 * same way, so both cards stay one path (docs/i18n/he.md, "Script and font").
 */
export const RTL_CARD_FONTS = {
  arabic: { file: "readex-pro-600.ttf", family: "Readex Pro" },
  hebrew: { file: "noto-sans-hebrew-600.ttf", family: "Noto Sans Hebrew" },
} as const

/**
 * Inter and Geist Mono, each with its Cyrillic subset and the Polish, Czech, Hungarian,
 * Turkish and Romanian letters behind it. WHY a family of its own: Satori takes a glyph a face lacks from
 * the families the text names, not from another face of the same name, and
 * next/og fetched a regular Noto for the Cyrillic instead (the Russian card's
 * thin letters).
 */
const SANS_FAMILY = "Inter, Inter Cyrillic, Inter Letters"
const MONO_FAMILY = "Geist Mono, Geist Mono Cyrillic, Geist Mono Letters"

/**
 * A CJK card's characters, behind Inter and Geist Mono: Satori draws no
 * system face, so Noto Sans JP, KR, SC or TC 600 cut to that language's cards'
 * characters (assets/fonts/README.md; `lib/og.test.ts` holds each cut to its
 * copy).
 */
export const CJK_CARD_FONTS = {
  japanese: { file: "noto-sans-jp-card-600.woff", family: "Noto Sans JP" },
  korean: { file: "noto-sans-kr-card-600.woff", family: "Noto Sans KR" },
  "simplified-chinese": {
    file: "noto-sans-sc-card-600.woff",
    family: "Noto Sans SC",
  },
  "traditional-chinese": {
    file: "noto-sans-tc-card-600.woff",
    family: "Noto Sans TC",
  },
} as const

/**
 * The Thai cards' face: Anuphan 600 cut to their characters, with the forms
 * of its marks Satori cannot choose under code points of their own
 * (`lib/thai-card-marks.ts`, `scripts/fonts/thai-card.ts`).
 */
export const THAI_CARD_FONT = {
  file: "anuphan-thai-card-600.otf",
  family: "Anuphan Thai Card",
} as const

/**
 * How wide a word of a right-to-left script is set, shaped: its letters
 * joined, as Satori draws them.
 *
 * WHY: Satori sizes a word's box as the sum of its letters measured one by
 * one, each in its isolated form, which in Arabic is far wider than the
 * joined word it then draws — a fifth wider and more — so every word trailed
 * a gap of its own. Each word's box is given its shaped width instead.
 */
type ShapedWidth = (word: string) => number | undefined

function shapedWidth(face: Font, fontSize: number): ShapedWidth {
  return (word) =>
    RTL_LETTER.test(word) ? face.getAdvanceWidth(word, fontSize) : undefined
}

/**
 * The headline's lines, one sentence each. WHY the brackets: after an
 * ideographic full stop ICU keeps the next sentence's opening bracket in the
 * sentence before (「L と入力。[」「Enter]を押す。」), so the bracket goes on to the
 * sentence it opens.
 */
export function cardSentences(title: string, locale: string): string[] {
  const segments = [
    ...new Intl.Segmenter(locale, { granularity: "sentence" }).segment(title),
  ].map(({ segment }) => segment.trim())
  return segments.map((segment, index) => {
    const opened = /\p{Ps}+$/u.exec(segment)?.[0] ?? ""
    const carried = /\p{Ps}+$/u.exec(segments[index - 1] ?? "")?.[0] ?? ""
    return carried + segment.slice(0, segment.length - opened.length)
  })
}

/** A line of the card in the page's direction, ordered for Satori if RTL. */
function CardLine({ text, width }: { text: string; width?: ShapedWidth }) {
  if (!width) return <span>{text}</span>
  return (
    <span style={{ display: "flex" }}>
      {visualPieces(text).map((piece, index) => {
        const shaped = width(piece)
        return (
          <span
            key={index}
            style={{
              whiteSpace: "pre",
              flexShrink: 0,
              ...(shaped !== undefined && { width: shaped }),
            }}
          >
            {piece}
          </span>
        )
      })}
    </span>
  )
}

/**
 * The social card: the flange as the engine draws it, the eyebrow, and a
 * headline. Satori lays out only flexbox, so every box states `display: flex`.
 */
export async function ogImage({
  locale,
  eyebrow,
  title,
}: {
  locale: string
  eyebrow: string
  title: string
}) {
  const rtl = DIRECTION[locale as AppLocale] === "rtl"
  const script = SCRIPT[locale as AppLocale]
  const rtlFont =
    script in RTL_CARD_FONTS
      ? RTL_CARD_FONTS[script as keyof typeof RTL_CARD_FONTS]
      : undefined
  // The card's right-to-left text: its latin runs in Inter, as on the page.
  const rtlFamily = rtlFont && `Inter, ${rtlFont.family}`
  const cjk =
    script in CJK_CARD_FONTS
      ? CJK_CARD_FONTS[script as keyof typeof CJK_CARD_FONTS]
      : undefined
  // A Vietnamese card's letters behind those: Fontsource's Vietnamese subsets
  // of the same Inter 600 and Geist Mono 400 (assets/fonts/README.md), loaded
  // for that card alone.
  const vietnamese = script === "vietnamese"
  // A Greek card's letters: Fontsource's Greek subset of the same Inter 600
  // (assets/fonts/README.md). Geist Mono has none, so its runs take it too.
  const greek = script === "greek"
  const thai = script === "thai"
  const behind = cjk?.family ?? (thai ? THAI_CARD_FONT.family : undefined)
  const sans = behind
    ? `${SANS_FAMILY}, ${behind}`
    : vietnamese
      ? `${SANS_FAMILY}, Inter Vietnamese`
      : greek
        ? `${SANS_FAMILY}, Inter Greek`
        : SANS_FAMILY
  const monoFamily = behind
    ? `${MONO_FAMILY}, ${behind}`
    : vietnamese
      ? `${MONO_FAMILY}, Geist Mono Vietnamese`
      : greek
        ? `${MONO_FAMILY}, Inter Greek`
        : MONO_FAMILY
  const cardText = thai ? thaiCardText : (text: string) => text
  // WHY in capitals here: Satori's `uppercase` knows no language and keeps the
  // tonos («ΔΩΡΕΆΝ»), which Greek capitals drop; ICU's Greek casing drops it
  // (docs/i18n/el.md, "Register").
  const eyebrowText = greek
    ? eyebrow.toLocaleUpperCase("el")
    : cardText(eyebrow)
  const [
    { src, texts },
    model,
    inter,
    interCyrillic,
    interLetters,
    mono,
    monoCyrillic,
    monoLetters,
    rtlFace,
    kanji,
    interVietnamese,
    monoVietnamese,
    thaiFace,
    interGreek,
  ] = await Promise.all([
    flange(),
    solid(),
    font("inter-latin-600-normal.woff"),
    font("inter-cyrillic-600-normal.woff"),
    font("inter-letters-600-normal.woff"),
    font("geist-mono-latin-400-normal.woff"),
    font("geist-mono-cyrillic-400-normal.woff"),
    font("geist-mono-letters-400-normal.woff"),
    rtlFont ? font(rtlFont.file) : undefined,
    cjk ? font(cjk.file) : undefined,
    vietnamese ? font("inter-vietnamese-600-normal.woff") : undefined,
    vietnamese ? font("geist-mono-vietnamese-400-normal.woff") : undefined,
    thai ? font(THAI_CARD_FONT.file) : undefined,
    greek ? font("inter-greek-600-normal.woff") : undefined,
  ])
  const face = rtlFace && parse(arrayBufferOf(rtlFace))
  const sentences = cardSentences(title, locale).map(cardText)

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        background: BRAND.sheet,
        backgroundImage:
          "linear-gradient(rgba(148,163,184,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.06) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
        color: BRAND.ink,
        padding: 56,
        fontFamily: sans,
        // The composition mirrors; the drawing does not.
        ...(rtl && { flexDirection: "row-reverse" }),
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: 470,
          ...(rtl && { alignItems: "flex-end" }),
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            ...(rtl && { flexDirection: "row-reverse" }),
          }}
        >
          <svg width="44" height="44" viewBox={MARK_VIEWBOX} fill="none">
            <path
              d={MARK_PATH}
              stroke={BRAND.ink}
              strokeWidth={MARK_STROKE}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect
              x={MARK_MARKER.x}
              y={MARK_MARKER.y}
              width={MARK_MARKER.size}
              height={MARK_MARKER.size}
              stroke={BRAND.precision}
              strokeWidth={MARK_MARKER.stroke}
            />
          </svg>
          <span style={{ fontSize: 34, letterSpacing: "-0.02em" }}>
            MellowCAD
          </span>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 22,
            ...(rtl && { alignItems: "flex-end" }),
          }}
        >
          <span
            style={
              rtl
                ? // No tracking, which breaks Arabic's joins, and no capitals,
                  // which neither Arabic nor Hebrew has (§8.2).
                  {
                    display: "flex",
                    fontFamily: rtlFamily,
                    fontSize: 24,
                    color: "#94a3b8",
                  }
                : {
                    fontFamily: monoFamily,
                    fontSize: cjk ? 18 : 20,
                    // Kana and Hangul take no tracking (docs/i18n/ja.md),
                    // nor does Thai, whose marks it would part from their
                    // letters (docs/i18n/th.md).
                    letterSpacing: cjk || thai ? 0 : "0.14em",
                    textTransform: "uppercase",
                    color: "#94a3b8",
                  }
            }
          >
            <CardLine
              text={eyebrowText}
              width={face ? shapedWidth(face, 24) : undefined}
            />
          </span>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 74,
              lineHeight: 1.02,
              letterSpacing: "-0.035em",
              ...(rtl && {
                alignItems: "flex-end",
                fontFamily: rtlFamily,
                lineHeight: 1.3,
                letterSpacing: 0,
              }),
              // Full-width glyphs: a Japanese or Korean headline at Inter's
              // size runs off its column, and tracking crowds them.
              ...(cjk && {
                fontSize: 60,
                lineHeight: 1.3,
                letterSpacing: 0,
              }),
              // Thai stacks its marks above and below the line: a tight
              // line runs one line's tone marks into the last's vowels.
              ...(thai && {
                fontSize: 64,
                lineHeight: 1.35,
                letterSpacing: 0,
              }),
            }}
          >
            {sentences.map((sentence) => (
              <CardLine
                key={sentence}
                text={sentence}
                width={face ? shapedWidth(face, 74) : undefined}
              />
            ))}
          </div>
        </div>
      </div>
      <div
        style={{
          display: "flex",
          position: "relative",
          width: AREA.width,
          height: AREA.height,
          [rtl ? "marginRight" : "marginLeft"]: "auto",
        }}
      >
        {/* The same flange, modelled: the solid the hero turns to, under
            the drawing's section, clear of it. */}
        {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders <img>, not next/image */}
        <img
          src={model}
          width={SOLID.width}
          height={SOLID.height}
          alt=""
          style={{ position: "absolute", right: 0, bottom: 0 }}
        />
        <div
          style={{
            display: "flex",
            position: "absolute",
            left: 0,
            top: 0,
            width: DRAWING.width,
            height: DRAWING.height,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders <img>, not next/image */}
          <img src={src} width={DRAWING.width} height={DRAWING.height} alt="" />
          {texts.map((text, index) => {
            // Geist Mono is monospaced (0.6 em advance), so the text's width
            // — and so where its justification point sits — is known exactly.
            const size = text.height / MONO_CAP_RATIO
            const width = text.text.length * MONO_ADVANCE * size
            const anchorX =
              text.align === "center"
                ? width / 2
                : text.align === "right"
                  ? width
                  : 0
            const baseline = EM_ASCENT * size
            return (
              <span
                key={index}
                style={{
                  position: "absolute",
                  left: text.at.x - anchorX,
                  top: text.at.y - baseline,
                  width,
                  height: size,
                  fontFamily: monoFamily,
                  fontSize: size,
                  lineHeight: 1,
                  color: text.color,
                  transform: `rotate(${(text.rotation * 180) / Math.PI}deg)`,
                  transformOrigin: `${anchorX}px ${baseline}px`,
                }}
              >
                {text.text}
              </span>
            )
          })}
        </div>
      </div>
    </div>,
    {
      ...OG_SIZE,
      fonts: [
        { name: "Inter", data: inter, weight: 600, style: "normal" },
        {
          name: "Inter Cyrillic",
          data: interCyrillic,
          weight: 600,
          style: "normal",
        },
        {
          name: "Inter Letters",
          data: interLetters,
          weight: 600,
          style: "normal",
        },
        { name: "Geist Mono", data: mono, weight: 400, style: "normal" },
        ...(kanji && cjk
          ? [
              {
                name: cjk.family,
                data: kanji,
                weight: 600 as const,
                style: "normal" as const,
              },
            ]
          : []),
        {
          name: "Geist Mono Cyrillic",
          data: monoCyrillic,
          weight: 400,
          style: "normal",
        },
        {
          name: "Geist Mono Letters",
          data: monoLetters,
          weight: 400,
          style: "normal",
        },
        ...(thaiFace
          ? [
              {
                name: THAI_CARD_FONT.family,
                data: thaiFace,
                weight: 600 as const,
                style: "normal" as const,
              },
            ]
          : []),
        ...(interVietnamese && monoVietnamese
          ? [
              {
                name: "Inter Vietnamese",
                data: interVietnamese,
                weight: 600 as const,
                style: "normal" as const,
              },
              {
                name: "Geist Mono Vietnamese",
                data: monoVietnamese,
                weight: 400 as const,
                style: "normal" as const,
              },
            ]
          : []),
        ...(interGreek
          ? [
              {
                name: "Inter Greek",
                data: interGreek,
                weight: 600 as const,
                style: "normal" as const,
              },
            ]
          : []),
        // WHY last: Satori shapes Arabic into contextual forms that have no
        // code point, takes each for a missing glyph and asks its fallback
        // resolver for a face for `undefined`, which answers with the last
        // face loaded. Any face but the one the word is set in reads a glyph
        // of nothing and throws.
        ...(rtlFace && rtlFont
          ? [
              {
                name: rtlFont.family,
                data: rtlFace,
                weight: 600 as const,
                style: "normal" as const,
              },
            ]
          : []),
      ],
    }
  )
}
