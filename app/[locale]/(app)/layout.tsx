import {
  Anuphan,
  Geist_Mono,
  Inter,
  Noto_Sans_Hebrew,
  Readex_Pro,
} from "next/font/google"
import localFont from "next/font/local"
import type { Metadata, Viewport } from "next"
import { getLocale, getTranslations } from "next-intl/server"

import "./globals.css"
import { paletteLayoutScript, ribbonLayoutScript } from "@mellowcad/editor"
import { THEME } from "@mellowcad/engine"
import { localePath } from "@/i18n/navigation"
import { DIRECTION, OG_LOCALE, localeParams } from "@/i18n/routing"
import { scriptFontVariables } from "@/lib/fonts"
import {
  EDITOR_LAYOUT_STORAGE,
  EDITOR_OG_IMAGE_PATH,
  EDITOR_PATH,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site"
import { EditorMetrics } from "@/components/editor-metrics"
import { EDITOR_SHEET_ID, VIEW_TRANSITION_OPT_IN } from "@/lib/view-transition"

export const dynamicParams = false

export function generateStaticParams() {
  return localeParams()
}

// The editor is shared as a link, so it carries a preview — but it has nothing
// to index, in any language, so it has no hreflang either. `follow` stays on
// and robots.txt must not block it, or crawlers could never read this noindex.
export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale()
  const t = await getTranslations("Metadata")
  const og = await getTranslations("Og")
  const image = {
    url: localePath(locale, EDITOR_OG_IMAGE_PATH),
    width: 1200,
    height: 630,
    type: "image/png",
    alt: t("ogAlt"),
  }
  return {
    metadataBase: new URL(SITE_URL),
    title: `${t("drawTitle")} · ${SITE_NAME}`,
    description: t("drawDescription"),
    applicationName: SITE_NAME,
    manifest: localePath(locale, "/manifest.webmanifest"),
    robots: { index: false, follow: true },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: `${SITE_NAME} — ${og("tagline")}`,
      description: t("drawDescription"),
      url: localePath(locale, EDITOR_PATH),
      locale: OG_LOCALE[locale],
      images: [image],
    },
    twitter: { card: "summary_large_image", images: [image] },
  }
}

export const viewport: Viewport = {
  themeColor: THEME.background,
  colorScheme: "dark",
}

const inter = Inter({ subsets: ["latin"], preload: false })

const fontMono = Geist_Mono({ subsets: ["latin"], preload: false })

// Inter's and Geist Mono's latin faces, ours: Google Fonts' latin files with
// their weight axis cut to 400–700, every glyph and feature kept
// (assets/fonts/README.md), 21 KB less on every first load. WHY not Google's:
// it serves the whole axis whatever range is asked for, and the site sets 400
// to 700 only. Preloaded, and first in every page's stack (lib/fonts.ts), so
// Google's latin files, declared behind them for the other scripts, are never
// fetched. The range is Google's latin subset's, a literal for next/font.
const fontLatinSans = localFont({
  src: "../../../assets/fonts/inter-latin-wght.woff2",
  weight: "400 700",
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
})

const fontLatinMono = localFont({
  src: "../../../assets/fonts/geist-mono-latin-wght.woff2",
  weight: "400 700",
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
})

// Arabic only, behind Inter (lib/fonts.ts). Not preloaded: a preload here
// would fetch it on every page of every language; its `unicode-range` and the
// one page whose font stack names it keep it to Arabic.
const fontArabic = Readex_Pro({ subsets: ["arabic"], preload: false })

// Thai only, behind Inter, as Arabic's: Anuphan's thai subset, 18.9 KB for
// every weight, the one Thai face that keeps /th inside its budget
// (docs/i18n/th.md, "Script and font").
const fontThai = Anuphan({ subsets: ["thai"], preload: false })

// Hebrew only, behind Inter, as Arabic's and Thai's: Noto Sans Hebrew's hebrew
// subset, 12.3 KB for every weight (docs/i18n/he.md, "Script and font").
const fontHebrew = Noto_Sans_Hebrew({ subsets: ["hebrew"], preload: false })

// Polish's, Czech's, Hungarian's, Turkish's and Romanian's letters alone, before Inter
// and Geist Mono on their pages (lib/fonts.ts, assets/fonts/README.md). The range is a
// literal: next/font reads its options statically. Latin Extended-A and Romanian's
// Ș ș Ț ț: only a Polish, Czech, Hungarian, Turkish or Romanian page names the face,
// and a letter it lacks there falls through to Inter.
const fontLettersSans = localFont({
  src: "../../../assets/fonts/inter-letters-wght.woff2",
  weight: "100 900",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value: "U+0102-017E, U+0218-021B",
    },
  ],
})

const fontLettersMono = localFont({
  src: "../../../assets/fonts/geist-mono-letters-wght.woff2",
  weight: "100 900",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value: "U+0102-017E, U+0218-021B",
    },
  ],
})

// Vietnamese's letters alone, before Inter and Geist Mono on its pages: Inter's
// Latin Extended face also holds ă đ ĩ ũ and is checked first, 85 KB for four
// letters (lib/fonts.ts, assets/fonts/README.md). The range is Fontsource's
// Vietnamese subset's, a literal for next/font.
const fontVietnameseSans = localFont({
  src: "../../../assets/fonts/inter-vietnamese-wght.woff2",
  weight: "100 900",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB",
    },
  ],
})

const fontVietnameseMono = localFont({
  src: "../../../assets/fonts/geist-mono-vietnamese-wght.woff2",
  weight: "100 900",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB",
    },
  ],
})

// Greek's letters, before Inter and Geist Mono on its pages only (lib/fonts.ts):
// Google Fonts' greek subset of Inter with its weight axis cut to the site's
// 400–700, 12.5 KB where Google serves 18.9 KB whatever range is asked for
// (assets/fonts/README.md). Geist Mono has no Greek, so a Greek letter in a
// monospace run takes it too. The range is Google's greek subset's, a literal
// for next/font.
const fontGreek = localFont({
  src: "../../../assets/fonts/inter-greek-wght.woff2",
  weight: "400 700",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0370-0377, U+037A-037F, U+0384-038A, U+038C, U+038E-03A1, U+03A3-03FF",
    },
  ],
})

export default async function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const locale = await getLocale()
  return (
    <html
      lang={locale}
      dir={DIRECTION[locale]}
      className="font-sans antialiased"
      style={scriptFontVariables(locale, {
        sans: inter,
        mono: fontMono,
        latin: { sans: fontLatinSans, mono: fontLatinMono },
        arabic: fontArabic,
        thai: fontThai,
        hebrew: fontHebrew,
        "latin-ext": { sans: fontLettersSans, mono: fontLettersMono },
        vietnamese: { sans: fontVietnameseSans, mono: fontVietnameseMono },
        greek: fontGreek,
      })}
    >
      <head>
        <style>{VIEW_TRANSITION_OPT_IN}</style>
        <script
          dangerouslySetInnerHTML={{
            __html: paletteLayoutScript(EDITOR_LAYOUT_STORAGE.palette),
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: ribbonLayoutScript(EDITOR_LAYOUT_STORAGE.ribbon),
          }}
        />
        <link rel="expect" href={`#${EDITOR_SHEET_ID}`} blocking="render" />
      </head>
      <body>
        {children}
        <EditorMetrics />
      </body>
    </html>
  )
}
