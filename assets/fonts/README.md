Fonts the Open Graph images are rendered with at build time (`next/og` reads WOFF, not
WOFF2, so these are not the files `next/font` serves). Inter and Geist Mono are the latin
and Cyrillic subsets from Fontsource (Inter 5.2.8, Geist Mono 5.3.0). Readex Pro is Google Fonts' whole static 600 cut (TTF, latin and
Arabic): Satori's shaper fails on the Arabic subset alone as soon as a word meets a character
the subset lacks (`lib/og.tsx`). All three are under the SIL Open Font License 1.1 — see the
`OFL-*.txt` files.

**Inter's and Geist Mono's latin faces** (`inter-latin-wght.woff2`, `geist-mono-latin-wght.woff2`)
are the ones every page draws latin text with, declared by `next/font/local` in the root layouts
and `app/global-not-found.tsx`, preloaded, first in every page's stack (`lib/fonts.ts`): Google
Fonts' latin files of the same families as its CSS names them on 12/12/2026
(`fonts.gstatic.com/s/inter/v21/UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa1ZL7.woff2`, 48,368 bytes, SHA-256
`7607354f1c7c3affaa83d5efbc70b35528d5f4a9d2976f5537c21a5ffc9caa90`;
`fonts.gstatic.com/s/geistmono/v6/or3nQ6H-1_WfwkMZI_qYFrcdmg.woff2`, 23,128 bytes, SHA-256
`684ad5b531f81d43c1e8c7038262d5db7cdc1f68006e04d6c7769efa8d33c8cc`) with the weight axis cut to
400–700, every glyph and layout feature kept (`subset-font` 2.9.0: `keepAllGlyphs`,
`variationAxes: { wght: { min: 400, max: 700 } }`): 34,400 and 15,972 bytes, 21,124 less on every
first load. WHY: the site sets 400 to 700 only, and Google serves the whole 100–900 axis whatever
range is asked for. Google's families stay declared behind them, unpreloaded, for the scripts they
also draw (Cyrillic); their latin files are never fetched. A new weight outside 400–700 needs a
new cut.

**The Hebrew cards' face** (`noto-sans-hebrew-600.ttf`): the pages take Noto Sans Hebrew's
`hebrew` subset from `next/font` (docs/i18n/he.md), and the card, as Arabic's, Google Fonts' whole
static 600 cut, latin and Hebrew (`fonts.googleapis.com/css2?family=Noto+Sans+Hebrew:wght@600`
names a TTF of 46,676 bytes, SHA-256
`86629ce5763ce1eb70419049003fd864b4a15f7ac5f77267da513c6e3f16036a`; SIL OFL 1.1, no reserved
name, `OFL-NotoSansHebrew.txt`), uncut: Hebrew joins no letters, but a whole face keeps the card's
copy free to change.

**Polish's, Czech's, Hungarian's, Turkish's and Romanian's letters** (Polish Ą ą Ć ć Ę ę Ł ł Ń ń
Ś ś Ź ź Ż ż, Czech Č č Ď ď Ě ě Ň ň Ř ř Š š Ť ť Ů ů Ž ž, Hungarian Ő ő Ű ű, Turkish Ğ ğ İ Ş ş,
Romanian Ă ă, all of Latin Extended-A, and Romanian's Ș ș Ț ț, with the comma below, of Latin
Extended-B; Turkish's ı and Romanian's Â â Î î are in Inter's latin subset) are the one exception to
"not the files `next/font` serves": `inter-letters-wght.woff2` and `geist-mono-letters-wght.woff2`
are the faces both root layouts declare by `next/font/local`, before Inter and Geist Mono on a
Polish, Czech, Hungarian, Turkish or Romanian page (`lib/fonts.ts`), and
`inter-letters-600-normal.woff` and `geist-mono-letters-400-normal.woff` the card's. Each is those
49 letters cut from Fontsource's Latin Extended file of the same version
(`@fontsource-variable/inter@5.2.8` `inter-latin-ext-wght-normal.woff2`,
`@fontsource-variable/geist-mono@5.3.0` `geist-mono-latin-ext-wght-normal.woff2`, and the static
`@fontsource/inter@5.2.8` 600 and `@fontsource/geist-mono@5.3.0` 400 WOFF) with HarfBuzz's subsetter
through the npm package `subset-font` 2.9.0, the weight axis kept: 9,296 and 6,520 bytes where the
whole Latin Extended files are 85,068 and 14,696 (the Polish 16 alone, 5,248 and 3,636; with
Czech's 18, 7,680 and 5,136; with Hungarian's 4, 8,180 and 5,480; with Turkish's 5, 9,244 and
6,448; the card's 5,324 and 4,132, each cut reproduced byte for byte; docs/i18n/pl.md,
docs/i18n/cs.md, docs/i18n/hu.md, docs/i18n/tr.md and docs/i18n/ro.md, "Script and font"). The next
language in Latin Extended adds its letters here, and the `unicode-range` of both layouts. The OFL allows the subset, and neither
font reserves its name.

**Vietnamese's letters** (`inter-vietnamese-wght.woff2`, `geist-mono-vietnamese-wght.woff2`) are
the faces both root layouts declare by `next/font/local` before Inter and Geist Mono on a
Vietnamese page, and `inter-vietnamese-600-normal.woff` and `geist-mono-vietnamese-400-normal.woff`
the card's: Fontsource's Vietnamese subset files as published, uncut
(`@fontsource-variable/inter@5.2.8` `inter-vietnamese-wght-normal.woff2`, 10,252 bytes;
`@fontsource-variable/geist-mono@5.3.0` `geist-mono-vietnamese-wght-normal.woff2`, 7,696;
`@fontsource/inter@5.2.8` and `@fontsource/geist-mono@5.3.0`'s static ones, 6,640 and 5,308), with
their `unicode-range`. WHY a face of their own: Inter's Latin Extended face also holds ă, đ, ĩ and
ũ and is checked first, so a Vietnamese page fetched its 85 KB for four letters; folded into
Polish's letters face, each language's page would fetch the other's (docs/i18n/vi.md, "Script and
font").

**Greek's letters** (`inter-greek-wght.woff2`) are the face both root layouts declare by
`next/font/local` before Inter and Geist Mono on a Greek page (`lib/fonts.ts`; Geist Mono has no
Greek): Google Fonts' greek subset of Inter as its CSS names it on 12/12/2026
(`fonts.gstatic.com/s/inter/v21/UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa1pL7SUc.woff2`, 18,908 bytes,
SHA-256 `3200c2fa36ae1ea9bf3090889e9c3fb97cab4422df551400eb46c2dca3c93ae3`) with its weight axis
cut to 400–700 as the latin faces are, every glyph and feature kept (`subset-font` 2.9.0): 12,468
bytes, with Google's `unicode-range` (U+0370–03FF but its unassigned points). `inter-greek-600-normal.woff`
is the card's: Fontsource's static Greek subset of the same Inter (`@fontsource/inter@5.2.8`,
10,032 bytes), loaded for a Greek card only (docs/i18n/el.md, "Script and font").

**The Japanese cards' kana and kanji** (`noto-sans-jp-card-600.woff`): Satori draws no system face,
and the pages take the system's Japanese one (docs/i18n/ja.md), so the card alone has a Japanese
face: Noto Sans JP (Google Fonts' `ofl/notosansjp/NotoSansJP[wght].ttf`, SIL OFL 1.1,
`OFL-NotoSansJP.txt`) cut with `subset-font` 2.9.0 to every character above U+024F of the Japanese
`Og.tagline`, `Og.drawTitle` and `Hero.tagline`, the weight axis pinned at 600, as WOFF: 8,468
bytes for 27 characters. `lib/og.test.ts` fails when that copy gains a character the cut lacks:
cut it again from the same file with the new text.

**The Korean cards' Hangul** (`noto-sans-kr-card-600.woff`): as Japanese's, the pages take the
system's Korean face (docs/i18n/ko.md) and the card alone has one: Noto Sans KR (Google Fonts'
`ofl/notosanskr/NotoSansKR[wght].ttf`, SIL OFL 1.1, `OFL-NotoSansKR.txt`) cut with `subset-font`
2.9.0 to every character above U+024F of the Korean `Og.tagline`, `Og.drawTitle` and
`Hero.tagline`, the weight axis pinned at 600, as WOFF: 3,048 bytes for 18 syllables.
`lib/og.test.ts` fails when that copy gains one the cut lacks.

**The Simplified Chinese cards' characters** (`noto-sans-sc-card-600.woff`): as Japanese's and
Korean's, the pages take the system's Chinese face (docs/i18n/zh-CN.md) and the card alone has one:
Noto Sans SC (Google Fonts' `ofl/notosanssc/NotoSansSC[wght].ttf`, SIL OFL 1.1,
`OFL-NotoSansSC.txt`) cut with `subset-font` 2.9.0 to every character above U+024F of the Chinese
`Og.tagline`, `Og.drawTitle` and `Hero.tagline`, the weight axis pinned at 600, as WOFF: 5,156
bytes for 18 characters, the full-width full stop among them. `lib/og.test.ts` fails when that
copy gains one the cut lacks.

**The Traditional Chinese cards' characters** (`noto-sans-tc-card-600.woff`): as Simplified
Chinese's, the pages take the system's Traditional Chinese face (docs/i18n/zh-TW.md) and the card
alone has one: Noto Sans TC (Google Fonts' `ofl/notosanstc/NotoSansTC[wght].ttf`, SHA-256
`864727d210d54f2537bbe23b3a839436c3992af72de9322af5270897246bd44f`, SIL OFL 1.1,
`OFL-NotoSansTC.txt`) cut with `subset-font` 2.9.0 to every character above U+024F of the
Traditional Chinese `Og.tagline`, `Og.drawTitle` and `Hero.tagline`, the weight axis pinned at
600, as WOFF: 5,176 bytes for 18 characters. Never Simplified Chinese's face: it draws a shared
character in the mainland's form. `lib/og.test.ts` fails when that copy gains one the cut lacks.

**The Thai cards' face** (`anuphan-thai-card-600.otf`): the pages take Anuphan's `thai` subset from
`next/font` (docs/i18n/th.md), and the card a face of its own, written by
`node scripts/fonts/thai-card.ts` from Anuphan's static 600 instance as Google Fonts serves it
(`fonts.googleapis.com/css2?family=Anuphan:wght@600` names a TTF of 110,260 bytes, SHA-256
`2146adafac4b70d7386086719f98c415aba6e57f1f252eaf7dc88e42a9235c81`; SIL OFL 1.1, no reserved name,
`OFL-Anuphan.txt`): the Thai characters of `Og.tagline`, `Og.drawTitle` and `Hero.tagline`, and 30
forms of its marks that only its GPOS would choose — a tone mark raised over an upper vowel, a mark
moved off the stem of ป ฝ ฟ ฬ, nikhahit and a tone mark as one before ำ — under code points of the
Combining Diacritical Marks Extended block (`lib/thai-card-marks.ts`), as Satori positions no
marks. `lib/og.test.ts` fails when that copy gains a character the face lacks: run the script again.
