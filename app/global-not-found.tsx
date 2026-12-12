import { Geist_Mono, Inter } from "next/font/google"
import localFont from "next/font/local"
import type { Metadata, Viewport } from "next"
import Link from "next/link"
import { getTranslations } from "next-intl/server"

import "./[locale]/(marketing)/marketing.css"
import { Logo } from "@/components/marketing/logo"
import { NotFoundMessage } from "@/components/marketing/not-found-message"
import { THEME } from "@mellowcad/engine"
import { DIRECTION, routing } from "@/i18n/routing"
import { latinFontVariables } from "@/lib/fonts"
import { SITE_NAME } from "@/lib/site"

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
  src: "../assets/fonts/inter-latin-wght.woff2",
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
  src: "../assets/fonts/geist-mono-latin-wght.woff2",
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

// Outside `[locale]` there is no language to read, so it is named: without it
// the request config would find no root param and answer with notFound().
const locale = routing.defaultLocale

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "NotFound" })
  return { title: `${t("metaTitle")} · ${SITE_NAME}` }
}

export const viewport: Viewport = {
  themeColor: THEME.background,
  colorScheme: "dark",
}

/**
 * The safety net for URLs that never reach a language's own 404
 * (`[locale]/(marketing)/not-found.tsx`), in the default language.
 */
export default async function GlobalNotFound() {
  const t = await getTranslations({ locale, namespace: "NotFound" })
  return (
    <html
      lang={locale}
      dir={DIRECTION[locale]}
      style={latinFontVariables({
        sans: inter,
        mono: fontMono,
        latin: { sans: fontLatinSans, mono: fontLatinMono },
      })}
    >
      <body>
        <main className="mx-auto flex min-h-svh max-w-3xl flex-col justify-center gap-8 px-6">
          <Link
            prefetch={false}
            href="/"
            aria-label={t("home")}
            className="self-start"
          >
            <Logo />
          </Link>
          <NotFoundMessage locale={locale} />
        </main>
      </body>
    </html>
  )
}
