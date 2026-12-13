import { defineRouting } from "next-intl/routing"

// English keeps today's URLs (`/`, `/draw`); the others live under a prefix,
// their tag unless it names a region: URLs are lower case (`/pt-br`), the tag
// keeps its BCP 47 case everywhere else (catalogs, `lang`, hreflang).
const PREFIXES: Readonly<Record<string, `/${string}`>> = {
  "pt-BR": "/pt-br",
  "zh-CN": "/zh-cn",
  "zh-TW": "/zh-tw",
}

/**
 * The site's languages, and the one source of truth for them: the URL scheme,
 * the rewrites in `next.config.ts`, the static params of both root layouts,
 * the sitemap and the metadata all read this.
 */
export const routing = defineRouting({
  locales: [
    "en",
    "es",
    "ar",
    "pt-BR",
    "fr",
    "it",
    "de",
    "ru",
    "pl",
    "cs",
    "hu",
    "ja",
    "ko",
    "zh-CN",
    "zh-TW",
    "vi",
    "id",
    "tr",
    "th",
    "he",
    "el",
    "ro",
  ],
  defaultLocale: "en",
  localePrefix: { mode: "as-needed", prefixes: PREFIXES },
  // No negotiation by Accept-Language: Google advises against it and its
  // crawlers do not send one. Without detection the cookie has no use either,
  // and the privacy notice can go on saying there are no cookies.
  localeDetection: false,
  localeCookie: false,
  // The hreflang set goes in the HTML and the sitemap, both generated from
  // `routing`; the header would be a third copy to keep in step.
  alternateLinks: false,
})

export type AppLocale = (typeof routing.locales)[number]

/**
 * A language's URL segment: what `[locale]` holds, and what every prefixed
 * path starts with (`pt-br` for `pt-BR`).
 */
export function localeSegment(locale: AppLocale): string {
  return PREFIXES[locale]?.slice(1) ?? locale
}

const SEGMENT_LOCALES: ReadonlyMap<string, AppLocale> = new Map(
  routing.locales.map((locale) => [localeSegment(locale), locale])
)

/**
 * The language a `[locale]` segment names, or none. WHY a map and not a
 * case-insensitive match: `/pt-BR/…` is not served (Next matches routes
 * without case, so a redirect from it to `/pt-br/…` would loop), and the
 * prefix need not be the tag at all.
 */
export function segmentLocale(segment: string): AppLocale | undefined {
  return SEGMENT_LOCALES.get(segment)
}

/** Every language's segment, as `generateStaticParams` gives `[locale]`. */
export function localeParams(): { locale: string }[] {
  return routing.locales.map((locale) => ({ locale: localeSegment(locale) }))
}

/**
 * The reading direction of each language. A static map rather than
 * `Intl.Locale#getTextInfo()`, which not every browser has, so the server and
 * any client agree.
 */
export const DIRECTION: Readonly<Record<AppLocale, "ltr" | "rtl">> = {
  en: "ltr",
  es: "ltr",
  ar: "rtl",
  "pt-BR": "ltr",
  fr: "ltr",
  it: "ltr",
  de: "ltr",
  ru: "ltr",
  pl: "ltr",
  cs: "ltr",
  hu: "ltr",
  ja: "ltr",
  ko: "ltr",
  "zh-CN": "ltr",
  "zh-TW": "ltr",
  vi: "ltr",
  id: "ltr",
  tr: "ltr",
  th: "ltr",
  he: "rtl",
  el: "ltr",
  ro: "ltr",
}

/**
 * `live`: announced — in the language selector, the hreflang set and the
 * sitemap. `draft`: served and reachable by URL, but `noindex` and announced
 * nowhere, until it is complete and reviewed.
 */
export const LOCALE_STATUS: Readonly<Record<AppLocale, "live" | "draft">> = {
  en: "live",
  es: "live",
  ar: "live",
  "pt-BR": "live",
  fr: "live",
  it: "live",
  de: "live",
  ru: "live",
  pl: "live",
  cs: "live",
  hu: "live",
  ja: "live",
  ko: "live",
  "zh-CN": "live",
  "zh-TW": "live",
  vi: "live",
  id: "live",
  tr: "live",
  th: "live",
  he: "live",
  el: "live",
  ro: "draft",
}

export const LIVE_LOCALES: readonly AppLocale[] = routing.locales.filter(
  (locale) => LOCALE_STATUS[locale] === "live"
)

/**
 * Where each language's command language comes from. `localized`: its own
 * AutoCAD's, copied whole into the engine's catalog — a user of that AutoCAD
 * types its names, so a language that has one never goes live without it.
 * `global`: the global commands, for English, for a language Autodesk does
 * not ship (Arabic, Vietnamese, Indonesian, Turkish, Thai, Hebrew, Greek and
 * Romanian: docs/i18n/ar.md, docs/i18n/vi.md, docs/i18n/id.md, docs/i18n/tr.md,
 * docs/i18n/th.md, docs/i18n/he.md, docs/i18n/el.md, docs/i18n/ro.md), and
 * for one whose AutoCAD keeps the
 * global names, aliases and keyword letters and words only its prompts
 * (Japanese, Korean and Chinese, until their prompts are copied:
 * docs/i18n/ja.md, docs/i18n/ko.md, docs/i18n/zh-CN.md, docs/i18n/zh-TW.md).
 * Checked by
 * `languages.test.ts`.
 */
export const COMMAND_LANGUAGE: Readonly<
  Record<AppLocale, "localized" | "global">
> = {
  en: "global",
  es: "localized",
  ar: "global",
  "pt-BR": "localized",
  fr: "localized",
  it: "localized",
  de: "localized",
  ru: "localized",
  pl: "localized",
  cs: "localized",
  hu: "localized",
  ja: "global",
  ko: "global",
  "zh-CN": "global",
  "zh-TW": "global",
  vi: "global",
  id: "global",
  tr: "global",
  th: "global",
  he: "global",
  el: "global",
  ro: "global",
}

/**
 * The script each language is written in. Inter and Geist Mono draw latin
 * and Cyrillic (`INTER_SCRIPTS`); any other needs a face they lack, which
 * `scriptFontVariables` then requires by type. `latin-ext` is latin with
 * letters of Latin Extended (Polish ą ł ń ś ż, Czech č ě ř š ů ž, Hungarian ő ű,
 * Turkish ğ İ ş, Romanian ă ș ț): Inter
 * has them, but in one file of every such letter, 85 KB such a page would fetch by its
 * `unicode-range`; a face of the language's letters alone goes before Inter
 * instead (docs/i18n/pl.md, "Script and font"). `vietnamese` is latin
 * with Vietnamese's letters, a face of its own for the same reason: Inter's
 * `latin-ext` holds ă đ ĩ ũ too and is checked first (docs/i18n/vi.md,
 * "Script and font"). `thai` and `hebrew` take a web face of their own, as
 * `arabic` does: one small file, where CJK's would be dozens (docs/i18n/th.md,
 * docs/i18n/he.md, "Script and font"). `greek` is Inter's, but not Geist
 * Mono's: Inter's Greek cut to the site's weights, ours, goes before both on
 * its pages, so a Greek letter in a monospace run is Inter's too and Google's
 * whole-axis file is never fetched (docs/i18n/el.md, "Script and font").
 * `japanese`, `korean`,
 * `simplified-chinese` and `traditional-chinese` take the system's faces,
 * never a web font
 * (docs/i18n/ja.md, "Script and font").
 */
export const SCRIPT: Readonly<
  Record<
    AppLocale,
    | "latin"
    | "latin-ext"
    | "cyrillic"
    | "arabic"
    | "japanese"
    | "korean"
    | "simplified-chinese"
    | "traditional-chinese"
    | "vietnamese"
    | "thai"
    | "hebrew"
    | "greek"
  >
> = {
  en: "latin",
  es: "latin",
  ar: "arabic",
  "pt-BR": "latin",
  fr: "latin",
  it: "latin",
  de: "latin",
  ru: "cyrillic",
  pl: "latin-ext",
  cs: "latin-ext",
  hu: "latin-ext",
  ja: "japanese",
  ko: "korean",
  "zh-CN": "simplified-chinese",
  "zh-TW": "traditional-chinese",
  vi: "vietnamese",
  id: "latin",
  tr: "latin-ext",
  th: "thai",
  he: "hebrew",
  el: "greek",
  ro: "latin-ext",
}

/**
 * The scripts Inter and Geist Mono have. `next/font` declares every subset
 * with its `unicode-range` and preloads only latin: a page downloads the
 * Cyrillic file only when it shows a Cyrillic letter.
 */
export const INTER_SCRIPTS = ["latin", "cyrillic"] as const

/**
 * The scripts drawn by the system's own face, which no page downloads
 * (`systemFontStack`).
 */
export const SYSTEM_FACE_SCRIPTS = [
  "japanese",
  "korean",
  "simplified-chinese",
  "traditional-chinese",
] as const

export type ScriptNeedingFace = Exclude<
  (typeof SCRIPT)[AppLocale],
  (typeof INTER_SCRIPTS)[number] | (typeof SYSTEM_FACE_SCRIPTS)[number]
>

/**
 * Each language named in itself, as the language selector offers it — a
 * reader looks for their own language's name, and never for a flag, which
 * stands for a country.
 */
export const LANGUAGE_NAMES: Readonly<Record<AppLocale, string>> = {
  en: "English",
  es: "Español",
  ar: "العربية",
  "pt-BR": "Português (Brasil)",
  fr: "Français",
  it: "Italiano",
  de: "Deutsch",
  ru: "Русский",
  pl: "Polski",
  cs: "Čeština",
  hu: "Magyar",
  ja: "日本語",
  ko: "한국어",
  "zh-CN": "简体中文",
  "zh-TW": "繁體中文",
  vi: "Tiếng Việt",
  id: "Bahasa Indonesia",
  tr: "Türkçe",
  th: "ไทย",
  he: "עברית",
  el: "Ελληνικά",
  ro: "Română",
}

/** Open Graph wants language and territory. */
export const OG_LOCALE: Readonly<Record<AppLocale, string>> = {
  en: "en_US",
  es: "es_ES",
  ar: "ar_AR",
  "pt-BR": "pt_BR",
  fr: "fr_FR",
  it: "it_IT",
  de: "de_DE",
  ru: "ru_RU",
  pl: "pl_PL",
  cs: "cs_CZ",
  hu: "hu_HU",
  ja: "ja_JP",
  ko: "ko_KR",
  "zh-CN": "zh_CN",
  "zh-TW": "zh_TW",
  vi: "vi_VN",
  id: "id_ID",
  tr: "tr_TR",
  th: "th_TH",
  he: "he_IL",
  el: "el_GR",
  ro: "ro_RO",
}
