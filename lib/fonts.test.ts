import { describe, expect, it } from "vitest"

import { scriptFontStack, scriptFontVariables } from "./fonts"

const inter = { style: { fontFamily: "'Inter', 'Inter Fallback'" } }
const mono = { style: { fontFamily: "'Geist Mono', 'Geist Mono Fallback'" } }
const readex = { style: { fontFamily: "'Readex Pro', 'Readex Pro Fallback'" } }
const anuphan = { style: { fontFamily: "'Anuphan', 'Anuphan Fallback'" } }
const notoHebrew = {
  style: { fontFamily: "'Noto Sans Hebrew', 'Noto Sans Hebrew Fallback'" },
}
const interLetters = { style: { fontFamily: "'Inter Letters'" } }
const monoLetters = { style: { fontFamily: "'Geist Mono Letters'" } }
const interLatin = { style: { fontFamily: "'Inter Latin'" } }
const monoLatin = { style: { fontFamily: "'Geist Mono Latin'" } }
const interVietnamese = { style: { fontFamily: "'Inter Vietnamese'" } }
const monoVietnamese = { style: { fontFamily: "'Geist Mono Vietnamese'" } }
const interGreek = { style: { fontFamily: "'Inter Greek'" } }

describe("scriptFontStack", () => {
  it("puts the script's face behind the page's, before both fallbacks", () => {
    expect(scriptFontStack(inter, readex)).toBe(
      "'Inter', 'Readex Pro', 'Readex Pro Fallback', 'Inter Fallback'"
    )
  })
})

describe("scriptFontVariables", () => {
  const fonts = {
    sans: inter,
    mono,
    latin: { sans: interLatin, mono: monoLatin },
    arabic: readex,
    thai: anuphan,
    hebrew: notoHebrew,
    "latin-ext": { sans: interLetters, mono: monoLetters },
    vietnamese: { sans: interVietnamese, mono: monoVietnamese },
    greek: interGreek,
  }

  it("puts the letters' faces before Inter and Geist Mono on a Polish, Czech or Hungarian page", () => {
    expect(scriptFontVariables("cs", fonts)).toEqual(
      scriptFontVariables("pl", fonts)
    )
    expect(scriptFontVariables("hu", fonts)).toEqual(
      scriptFontVariables("pl", fonts)
    )
    expect(scriptFontVariables("pl", fonts)).toEqual({
      "--font-sans":
        "'Inter Latin', 'Inter Letters', 'Inter', 'Inter Fallback'",
      "--font-mono":
        "'Geist Mono Latin', 'Geist Mono Letters', 'Geist Mono', 'Geist Mono Fallback'",
    })
  })

  it("puts Vietnamese's own letters' faces before Inter and Geist Mono, never Polish's", () => {
    expect(scriptFontVariables("vi", fonts)).toEqual({
      "--font-sans":
        "'Inter Latin', 'Inter Vietnamese', 'Inter', 'Inter Fallback'",
      "--font-mono":
        "'Geist Mono Latin', 'Geist Mono Vietnamese', 'Geist Mono', 'Geist Mono Fallback'",
    })
  })

  it("puts Inter's Greek before Inter and Geist Mono on a Greek page, as Geist Mono has none", () => {
    expect(scriptFontVariables("el", fonts)).toEqual({
      "--font-sans": "'Inter Latin', 'Inter Greek', 'Inter', 'Inter Fallback'",
      "--font-mono":
        "'Geist Mono Latin', 'Inter Greek', 'Geist Mono', 'Geist Mono Fallback'",
    })
  })

  it("puts Inter's and Geist Mono's latin faces first on every page, Google's whole families behind them", () => {
    expect(scriptFontVariables("en", fonts)).toEqual({
      "--font-sans": "'Inter Latin', 'Inter', 'Inter Fallback'",
      "--font-mono": "'Geist Mono Latin', 'Geist Mono', 'Geist Mono Fallback'",
    })
    expect(scriptFontVariables("ru", fonts)).toEqual(
      scriptFontVariables("en", fonts)
    )
  })

  it("names the Arabic face only on an Arabic page", () => {
    expect(scriptFontVariables("en", fonts)).toEqual(
      scriptFontVariables("es", fonts)
    )
    expect(JSON.stringify(scriptFontVariables("en", fonts))).not.toContain(
      "Readex"
    )
    expect(scriptFontVariables("ar", fonts)).toEqual({
      "--font-sans":
        "'Inter Latin', 'Inter', 'Readex Pro', 'Readex Pro Fallback', 'Inter Fallback'",
      "--font-mono":
        "'Geist Mono Latin', 'Geist Mono', 'Readex Pro', 'Readex Pro Fallback', 'Geist Mono Fallback'",
    })
  })

  it("names the Thai face only on a Thai page, behind Inter and Geist Mono", () => {
    expect(scriptFontVariables("th", fonts)).toEqual({
      "--font-sans":
        "'Inter Latin', 'Inter', 'Anuphan', 'Anuphan Fallback', 'Inter Fallback'",
      "--font-mono":
        "'Geist Mono Latin', 'Geist Mono', 'Anuphan', 'Anuphan Fallback', 'Geist Mono Fallback'",
    })
    expect(JSON.stringify(scriptFontVariables("ar", fonts))).not.toContain(
      "Anuphan"
    )
  })

  it("names the Hebrew face only on a Hebrew page, behind Inter and Geist Mono", () => {
    expect(scriptFontVariables("he", fonts)).toEqual({
      "--font-sans":
        "'Inter Latin', 'Inter', 'Noto Sans Hebrew', 'Noto Sans Hebrew Fallback', 'Inter Fallback'",
      "--font-mono":
        "'Geist Mono Latin', 'Geist Mono', 'Noto Sans Hebrew', 'Noto Sans Hebrew Fallback', 'Geist Mono Fallback'",
    })
    expect(JSON.stringify(scriptFontVariables("ar", fonts))).not.toContain(
      "Hebrew"
    )
  })

  it("puts the system's Japanese faces behind Inter and Geist Mono, downloading none", () => {
    const japanese =
      '"Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic UI", Meiryo, "Noto Sans CJK JP", "Noto Sans JP"'
    expect(scriptFontVariables("ja", fonts)).toEqual({
      "--font-sans": `'Inter Latin', 'Inter', ${japanese}, 'Inter Fallback'`,
      "--font-mono": `'Geist Mono Latin', 'Geist Mono', ${japanese}, 'Geist Mono Fallback'`,
    })
  })

  it("puts the system's Korean faces behind Inter and Geist Mono, downloading none", () => {
    const korean =
      '"Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans CJK KR", "Noto Sans KR"'
    expect(scriptFontVariables("ko", fonts)).toEqual({
      "--font-sans": `'Inter Latin', 'Inter', ${korean}, 'Inter Fallback'`,
      "--font-mono": `'Geist Mono Latin', 'Geist Mono', ${korean}, 'Geist Mono Fallback'`,
    })
  })

  it("puts the system's Simplified Chinese faces behind Inter and Geist Mono, none of them Japanese", () => {
    const chinese =
      '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", "Noto Sans CJK SC", "Source Han Sans SC", "Noto Sans SC"'
    expect(scriptFontVariables("zh-CN", fonts)).toEqual({
      "--font-sans": `'Inter Latin', 'Inter', ${chinese}, 'Inter Fallback'`,
      "--font-mono": `'Geist Mono Latin', 'Geist Mono', ${chinese}, 'Geist Mono Fallback'`,
    })
  })

  it("puts the system's Traditional Chinese faces behind Inter and Geist Mono, no Simplified or Japanese one", () => {
    const chinese =
      '"PingFang TC", "Microsoft JhengHei UI", "Microsoft JhengHei", "Noto Sans CJK TC", "Source Han Sans TC", "Noto Sans TC"'
    expect(scriptFontVariables("zh-TW", fonts)).toEqual({
      "--font-sans": `'Inter Latin', 'Inter', ${chinese}, 'Inter Fallback'`,
      "--font-mono": `'Geist Mono Latin', 'Geist Mono', ${chinese}, 'Geist Mono Fallback'`,
    })
  })
})
