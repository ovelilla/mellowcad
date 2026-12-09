# Turkish (`tr`) — plan

The fourth language Autodesk does not ship, after Arabic, Vietnamese and Indonesian: `tr` from
nothing to `live` at `/tr`, through skill `add-language`, as a session of the visibility plan
(`docs/next-seo.md`, L8), at the owner's request (9/12/2026). What held it back was its letters,
which Inter keeps in its Latin Extended file. Vietnamese and Indonesian are the cases it follows
(`docs/plans/vi-language.md`, `docs/plans/id-language.md`). Once docs/i18n/tr.md exists it holds
the language's words, sources and review, and this plan shrinks to a summary.

## The type: `global`, as Arabic, Vietnamese and Indonesian

- **Autodesk ships no AutoCAD in Turkish**: AutoCAD 2027's 14 cultures (`CULTURES`,
  `scripts/research/tables.mjs`) hold no `tr-TR`, and its help has no Turkish folder
  (`help.autodesk.com/view/ACD/2027/TRK/` answers 404, 9/12/2026). Whoever drafts in Turkey works
  in English AutoCAD: Google's suggestions name every command in English with the Turkish word for
  command after it («autocad offset komutu», «trim komutu nasıl kullanılır», «fillet komutu ne işe
  yarar»), and ask for the commands' Turkish meanings («autocad komutları türkçe anlamları»).
- So the command language is the global one: the engine's Turkish catalog holds only `interface`,
  and `/tr/draw` types and prints what `/draw` does. No console, nothing to install.
- **No Autodesk source for the interface's words.** Marked as the other global languages':
  **(C)** the word Turkish AutoCAD courses use (the Ministry of Education's MEGEP modules,
  university lecture notes, the large Turkish blogs: sources in docs/i18n/tr.md), **(M)** the
  standard technical term, or Turkish Windows' and Office's word for a generic one (Geri al, Yinele,
  Özellikler, Farklı kaydet), **(L)** worded from the English, **†** where the courses keep the
  English word or compete.

## The research, item by item

1. **AutoCAD and its pack**: none, above.
2. **`acad.pgp`**: English's: the language types the global aliases.
3. **The keywords' format**: English's, as `/draw`. **The dotted and dotless I**: a Turkish
   keyboard types `ı` where a US one has `i` and `i` elsewhere, and its Caps Lock capitalises `i`
   as `İ`; JavaScript's plain `toUpperCase` turns `lıne` into `LINE` but leaves `LİNE` as it is.
   AutoCAD 2027's console refuses both (`Unknown command "LİNE"`, `Unknown command "LıNE"`, en-US,
   9/12/2026). The owner asked that a Turkish user's `LINE`, `line`, `LİNE` and `lıne` run LINE:
   the engine reads `İ` as `I` wherever a typed word meets a name, alias, keyword, system variable
   or colour name (`typedUpper`, `cad/i18n/keywords.ts`), and never in a name that is the drawing's
   (a layer «Kapı İç» stays as typed). No word of any command language holds `İ` or `ı`, so the
   fold can take nothing else. A deviation, noted with its `WHY`, its probe and its test
   (cad/application/turkishInput.test.ts). The command line's input is `uppercase` in CSS with
   the command language's `lang` (`en`), so `line` shows `LINE`, never `LİNE`; a Turkish label in a
   palette's title bar takes Turkish capitals (`Özellikler` → `ÖZELLİKLER`), as it should.
4. **Fonts**: Turkish is latin with `ç ö ü` (Latin-1, in Inter's latin subset), `ı` (U+0131, in
   that subset too) and `Ğ ğ İ Ş ş` (Latin Extended-A), which `next/font` would fetch from Inter's
   and Geist Mono's Latin Extended files (85 and 14.7 KB). Measured with the cut of
   `assets/fonts/README.md` (subset-font 2.9.0, the committed Polish, Czech and Hungarian faces
   reproduced byte for byte first):

   | Face | Today (pl, cs, hu) | With Turkish's five | Turkish's alone |
   | --- | --- | --- | --- |
   | Inter, variable woff2 | 8,180 | 9,244 | 3,052 |
   | Geist Mono, variable woff2 | 5,480 | 6,448 | 2,624 |
   | The card's Inter 600 woff | 4,508 | 5,160 | 2,220 |
   | The card's Geist Mono 400 woff | 3,380 | 3,988 | 1,976 |

   **Decision: the five join the letters' face** (`SCRIPT`'s `latin-ext`, as Hungarian's did), its
   `unicode-range` unchanged (U+0104-017E already holds them). A Turkish page fetches 15.7 KB of
   faces against 5.7 for a face of its own, under the 275 KiB of a page with a script's font; a
   Polish, Czech or Hungarian page 2.0 KB more. WHY not a face of its own: two more `@font-face`
   rules in both layouts' CSS, which every landing loads, where `/fr` is some 1 KB under its 250
   KiB; folded, no landing but those four changes. «Türkçe» in the language links has no letter
   outside latin: no other page fetches the face.
5. **Plurals**: CLDR `tr`: `one` and `other`. A noun after a numeral is singular («3 nesne»), so
   both forms read alike; a count stays a plural where English's is one (`i18n.md`).
6. **Length**: Turkish is agglutinative and runs some 20–35 % longer than English («Object snap
   tracking» → «Nesne yakalama izleme»): measured in the browser as Indonesian's, the ribbon at
   1280, the status bar, the palettes, the landing at 360 px.
7. **Input**: Turkish Q and F layouts send latin letters: no IME, nothing composed. A Ctrl
   shortcut is read by its physical key (`shortcutKey`): Ctrl with the Q layout's `ı` key is
   `KeyI`, as on a US keyboard. Typed text: item 3.
8. **Typography**: the Turkish Language Association's (TDK) spelling; a suffix on a command name
   or an abbreviation takes an apostrophe («OFFSET'i», «DXF'i», «AutoCAD'de»), and vowel harmony
   follows the name as read aloud in English. Decimals are a comma in Turkish; technical values
   keep the point (the README's «never translated»).

## Search texts

Google's suggestions (`hl=tr`, `gl=tr`), 105 seeds (9/12/2026), and the visibility audit (Turkey
122 on its index, Spain = 100; «autocad ücretsiz» 18, «autocad komutları» 1, «autocad indir» 123;
120 of its suggestions carry Turkish letters, second after Japanese; its SERP: Autodesk owns the
head, the commands are small blogs and universities, bilkey.com.tr, ankara.edu.tr, sanalsantiye).

- **The generic terms**: «online cad», «online cad çizim», «ücretsiz cad programları», «ücretsiz cad
  çizim programları», «online çizim programı ücretsiz», «online teknik çizim programı», «autocad
  alternatifi ücretsiz programlar», «autocad online çizim», «autocad web ücretsiz mi». «autocad web»
  is Autodesk's; «autocad indir» and «öğrenci sürümü» (download, student licence) are not ours.
- **A command**: «autocad offset komutu ne işe yarar», «autocad trim komutu nasıl kullanılır»,
  «autocad fillet komutu nedir», «autocad array komutu», «autocad hatch komutu», «autocad scale
  komutu»: the English name, «komutu», and the question (what it is for, how it is used). Titles:
  «AutoCAD OFFSET komutu: nasıl kullanılır», metaTitle «AutoCAD OFFSET komutu (O) ne işe yarar».
- **The command list**: «autocad komutları ve anlamları», «autocad komutları türkçe anlamları»,
  «autocad kısayolları» (pdf, komutları), «autocad komut listesi», «autocad 3d komutları ve
  anlamları».
- **Practice**: «autocad çizim örnekleri» (2d, 3d, pdf, kolay, başlangıç), «autocad alıştırma
  çizimleri», «autocad 2d çizim örnekleri», «autocad örnek çizimler», «autocad egzersiz çizimleri»,
  «autocad makine parçası çizimleri».
- **DXF**: «dxf dosyası açma online», «dxf dosyası nasıl açılır», «dxf dosyası nedir», «dxf
  görüntüleyici online», «dxf düzenleme online», «dxf online editor».
- **The guides**: «autocad kat planı çizimi» (ev planı): the floor plan; «autocad koordinat sistemi»
  (mutlak, polar, koordinat girmek): coordinates; «autocad 2d çizimi 3d ye çevirme», «2d den 3d ye»:
  2D to 3D; «autocad kısayol tuşları»: shortcuts; «autocad lt ve autocad farkı»: the differences
  page.

## Register

Formal, as Turkish Windows and the MEGEP modules write it: the plural imperative («Tıklayın»,
«Yazın», «Seçin», «Enter'a basın»), «siz» where a pronoun is needed. Sentence case. Commands by
their global name in capitals, «OFFSET komutu», with the apostrophe before a suffix; keys as
`Enter`, `Esc`, `Ctrl+Z`.

## Phases and commits

1. **Plan** (`docs: Turkish plan`): this file, and L8's line in `docs/next-seo.md`.
2. **Draft** (`feat(i18n): Turkish as a draft at /tr`): phases 1–3 and 5 as Indonesian's —
   registration (`global`, `tr_TR`, «Türkçe», script `latin-ext`, `/tr`); the three catalogs, the
   "Use" pages, the command notes and the exercises (agents on one brief and the glossary, then one
   consistency pass); the differences page's section in every language; the letters' faces recut;
   the dotted I's fold in the engine, with its test.
3. **Live** (`feat(i18n): Turkish goes live`): measured on a production build (every landing,
   `/fr` first: it was 1,031 bytes under its 250 KiB, and «Türkçe» adds its link to each, so a cut
   is found first if it is needed), the browser pass, a model's second reading, `live`,
   `docs/i18n/README.md`'s row.

## Unverified

Every interface term (no Autodesk source: each marked in docs/i18n/tr.md), the labels that keep
the English command name (†), and the whole site copy until a native reader reviews it.
