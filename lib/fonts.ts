import type { CSSProperties } from "react"

import {
  type AppLocale,
  INTER_SCRIPTS,
  SCRIPT,
  type ScriptNeedingFace,
  SYSTEM_FACE_SCRIPTS,
} from "@/i18n/routing"

/** A `next/font` family list: the face, then its metric-matched fallback. */
type FontFamily = { readonly style: { readonly fontFamily: string } }

function families(font: FontFamily): string[] {
  return font.style.fontFamily.split(",").map((family) => family.trim())
}

/**
 * The page's font with a script's face slotted in right behind it: Inter (or
 * Geist Mono) draws the latin runs and the digits, the script's face whatever
 * Inter has no glyph for. Both faces come before either fallback — a
 * fallback is a local Arial, which has Arabic of its own and would take those
 * letters before Readex Pro (or Anuphan, Thai's, or Noto Sans Hebrew) ever could. The script's fallback, sized to its
 * face, goes first, so the text that waits for it does not jump on arrival.
 */
export function scriptFontStack(
  primary: FontFamily,
  script: FontFamily
): string {
  const [face, ...fallbacks] = families(primary)
  const [scriptFace, ...scriptFallbacks] = families(script)
  return [face, scriptFace, ...scriptFallbacks, ...fallbacks].join(", ")
}

/**
 * The page's font with a face of a few letters before it: that face's
 * `unicode-range` holds only them, so a Polish, Czech, Hungarian, Turkish,
 * Romanian or Vietnamese letter finds it first and Inter's whole Latin Extended file
 * (85 KB) is never fetched, nor Google's Greek file for a Greek letter, while every
 * other character falls through to Inter. No fallback of its own: Inter's
 * follows.
 */
export function lettersFontStack(
  primary: FontFamily,
  letters: FontFamily
): string {
  const [lettersFace] = families(letters)
  return [lettersFace, ...families(primary)].join(", ")
}

/**
 * Japanese's faces as each system names them: Apple's Hiragino, Windows' Yu
 * Gothic UI and Meiryo, Android's and Linux's Noto CJK. WHY no web font: a
 * Japanese face is split into some 120 `unicode-range` files and a page
 * fetches dozens of them, far past the landing's budget; Japanese sites,
 * Autodesk's own among them, take the system's (docs/i18n/ja.md).
 */
export const JAPANESE_SYSTEM_FACES = [
  '"Hiragino Sans"',
  '"Hiragino Kaku Gothic ProN"',
  '"Yu Gothic UI"',
  "Meiryo",
  '"Noto Sans CJK JP"',
  '"Noto Sans JP"',
] as const

/**
 * Korean's faces as each system names them: Apple SD Gothic Neo, Windows'
 * Malgun Gothic, Android's and Linux's Noto CJK. WHY no web font: Japanese's
 * reason, Google's Noto Sans KR is some 120 `unicode-range` files too
 * (docs/i18n/ko.md, "Script and font").
 */
export const KOREAN_SYSTEM_FACES = [
  '"Apple SD Gothic Neo"',
  '"Malgun Gothic"',
  '"Noto Sans CJK KR"',
  '"Noto Sans KR"',
] as const

/**
 * Simplified Chinese's faces as each system names them: Apple's PingFang SC
 * and Hiragino Sans GB, Windows' Microsoft YaHei, Android's and Linux's Noto
 * CJK and Source Han Sans. WHY no web font: Japanese's reason. WHY no
 * Japanese face among them: a Han character Chinese shares with Japanese is
 * drawn otherwise in a Japanese face (直, 骨), so a Chinese page names only
 * Chinese ones (docs/i18n/zh-CN.md, "Script and font").
 */
export const SIMPLIFIED_CHINESE_SYSTEM_FACES = [
  '"PingFang SC"',
  '"Hiragino Sans GB"',
  '"Microsoft YaHei UI"',
  '"Microsoft YaHei"',
  '"Noto Sans CJK SC"',
  '"Source Han Sans SC"',
  '"Noto Sans SC"',
] as const

/**
 * Traditional Chinese's faces as each system names them: Apple's PingFang TC,
 * Windows' Microsoft JhengHei, Android's and Linux's Noto CJK and Source Han
 * Sans. WHY no Simplified Chinese or Japanese face among them: a Han
 * character the three share is drawn in each region's own form (骨, 直, 角),
 * and Taiwan's standard forms are Traditional's (docs/i18n/zh-TW.md, "Script
 * and font").
 */
export const TRADITIONAL_CHINESE_SYSTEM_FACES = [
  '"PingFang TC"',
  '"Microsoft JhengHei UI"',
  '"Microsoft JhengHei"',
  '"Noto Sans CJK TC"',
  '"Source Han Sans TC"',
  '"Noto Sans TC"',
] as const

/** Each CJK script's system faces, in the order the systems are tried. */
const SYSTEM_FACES: Record<
  (typeof SYSTEM_FACE_SCRIPTS)[number],
  readonly string[]
> = {
  japanese: JAPANESE_SYSTEM_FACES,
  korean: KOREAN_SYSTEM_FACES,
  "simplified-chinese": SIMPLIFIED_CHINESE_SYSTEM_FACES,
  "traditional-chinese": TRADITIONAL_CHINESE_SYSTEM_FACES,
}

/**
 * The page's font with the system's faces of a script right behind it, before
 * its fallback: the metric fallback is a local Arial, which has no kana or
 * Hangul, but a system left to choose draws them in whatever face it likes
 * best.
 */
export function systemFontStack(
  primary: FontFamily,
  faces: readonly string[]
): string {
  const [face, ...fallbacks] = families(primary)
  return [face, ...faces, ...fallbacks].join(", ")
}

/** A face of a few letters for each of Inter and Geist Mono. */
type LettersFaces = { readonly sans: FontFamily; readonly mono: FontFamily }

type BaseFaces = {
  readonly sans: FontFamily
  readonly mono: FontFamily
  /**
   * Inter's and Geist Mono's latin faces, ours: the weight axis cut to the
   * site's 400–700 (assets/fonts/README.md). First in every stack, so the
   * latin files of Google's families, declared behind them for the other
   * scripts they draw (Cyrillic), are never fetched.
   */
  readonly latin: LettersFaces
}

/** A page's font variables where its script needs no other face. */
export function latinFontVariables(fonts: BaseFaces): CSSProperties {
  return {
    "--font-sans": lettersFontStack(fonts.sans, fonts.latin.sans),
    "--font-mono": lettersFontStack(fonts.mono, fonts.latin.mono),
  } as CSSProperties
}

/** The faces of the scripts Inter and Geist Mono lack, or draw too heavily. */
type ScriptFaces = {
  readonly arabic: FontFamily
  readonly thai: FontFamily
  readonly hebrew: FontFamily
  readonly "latin-ext": LettersFaces
  readonly vietnamese: LettersFaces
  /**
   * Inter's Greek, ours, cut to 400–700: before Geist Mono too, which has no
   * Greek, so a Greek letter in a monospace run is Inter's rather than a
   * local Arial's (docs/i18n/el.md, "Script and font").
   */
  readonly greek: FontFamily
}

/**
 * The font variables of a page in `locale`, on `<html>`: the latin faces
 * first, then the page's stack, with a face Inter lacks where its script
 * needs one. Only that page names it, so `/` and `/es` never download it.
 */
export function scriptFontVariables(
  locale: AppLocale,
  fonts: BaseFaces & Pick<ScriptFaces, ScriptNeedingFace>
): CSSProperties {
  const [sans, mono] = scriptStacks(locale, fonts)
  return {
    "--font-sans": [...families(fonts.latin.sans).slice(0, 1), sans].join(", "),
    "--font-mono": [...families(fonts.latin.mono).slice(0, 1), mono].join(", "),
  } as CSSProperties
}

function scriptStacks(
  locale: AppLocale,
  fonts: BaseFaces & Pick<ScriptFaces, ScriptNeedingFace>
): [string, string] {
  const script = SCRIPT[locale]
  if (isInterScript(script)) {
    return [families(fonts.sans).join(", "), families(fonts.mono).join(", ")]
  }
  if (isSystemFaceScript(script)) {
    return [
      systemFontStack(fonts.sans, SYSTEM_FACES[script]),
      systemFontStack(fonts.mono, SYSTEM_FACES[script]),
    ]
  }
  if (script === "greek") {
    return [
      lettersFontStack(fonts.sans, fonts.greek),
      lettersFontStack(fonts.mono, fonts.greek),
    ]
  }
  if (script === "latin-ext" || script === "vietnamese") {
    const letters = fonts[script]
    return [
      lettersFontStack(fonts.sans, letters.sans),
      lettersFontStack(fonts.mono, letters.mono),
    ]
  }
  return [
    scriptFontStack(fonts.sans, fonts[script]),
    scriptFontStack(fonts.mono, fonts[script]),
  ]
}

function isSystemFaceScript(
  script: (typeof SCRIPT)[AppLocale]
): script is (typeof SYSTEM_FACE_SCRIPTS)[number] {
  return (SYSTEM_FACE_SCRIPTS as readonly string[]).includes(script)
}

function isInterScript(
  script: (typeof SCRIPT)[AppLocale]
): script is (typeof INTER_SCRIPTS)[number] {
  return (INTER_SCRIPTS as readonly string[]).includes(script)
}
