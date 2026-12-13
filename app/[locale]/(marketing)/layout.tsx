import {
  Anuphan,
  Geist_Mono,
  Inter,
  Noto_Sans_Hebrew,
  Readex_Pro,
} from "next/font/google"
import localFont from "next/font/local"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import type { Metadata, Viewport } from "next"
import { getLocale, getTranslations } from "next-intl/server"

import "./marketing.css"
import { THEME, themeCustomProperties } from "@mellowcad/engine"
import { SheetFrame } from "@/components/marketing/sheet-frame"
import { SiteFooter } from "@/components/marketing/site-footer"
import { SiteHeader } from "@/components/marketing/site-header"
import { SpeculationRules } from "@/components/marketing/speculation-rules"
import { DirectionProvider } from "@/components/ui/direction"
import { localePath } from "@/i18n/navigation"
import { DIRECTION, LOCALE_STATUS, localeParams } from "@/i18n/routing"
import { scriptFontVariables } from "@/lib/fonts"
import { SITE_NAME, SITE_URL } from "@/lib/site"
import { VIEW_TRANSITION_OPT_IN } from "@/lib/view-transition"

// Every language is prerendered; any other first segment is not a language.
export const dynamicParams = false

export function generateStaticParams() {
  return localeParams()
}

// Inter's `opsz` axis (the Display cut at headline sizes) costs ~25 KB more
// woff2, which the first-load budget cannot spare next to the framework
// runtime; the headlines' tracking is tightened to make up for it instead.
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

// Polish's, Czech's, Hungarian's, Turkish's and Romanian's letters alone, cut from
// Inter's and Geist Mono's Latin Extended files (assets/fonts/README.md), before them
// on those pages (lib/fonts.ts).
// The range is a literal: next/font reads its options statically. Latin Extended-A
// and Romanian's Ș ș Ț ț: only a Polish, Czech, Hungarian, Turkish or Romanian page
// names the face, and a letter it lacks there falls through to Inter.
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

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale()
  const t = await getTranslations("Metadata")
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t("title"), template: t("titleTemplate") },
    description: t("description"),
    applicationName: SITE_NAME,
    manifest: localePath(locale, "/manifest.webmanifest"),
    // A draft language is reachable by URL but not offered to search engines.
    ...(LOCALE_STATUS[locale] === "draft" && {
      robots: { index: false, follow: true },
    }),
    // Search Console and Bing Webmaster Tools tokens, when the deployment has
    // them; nothing is emitted otherwise.
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
      other: process.env.BING_SITE_VERIFICATION
        ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
        : undefined,
    },
  }
}

export const viewport: Viewport = {
  themeColor: THEME.background,
  colorScheme: "dark",
}

export default async function MarketingLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const locale = await getLocale()
  const common = await getTranslations("Common")
  // The drawings' colours, written from the engine's own THEME so the
  // figures and the editor can never drift apart.
  const themeStyle = `:root{${themeCustomProperties()}}`
  return (
    <html
      lang={locale}
      dir={DIRECTION[locale]}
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
        <style>{themeStyle}</style>
        <style>{VIEW_TRANSITION_OPT_IN}</style>
      </head>
      <body>
        <DirectionProvider direction={DIRECTION[locale]}>
          <a
            href="#content"
            className="sr-only z-50 rounded-md bg-accent px-4 py-2 font-medium text-accent-ink focus:not-sr-only focus:fixed focus:inset-s-3 focus:top-3"
          >
            {common("skipToContent")}
          </a>
          <SheetFrame />
          <SiteHeader />
          <main id="content" className="relative">
            {children}
          </main>
          <SiteFooter />
        </DirectionProvider>
        <SpeculationRules />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
