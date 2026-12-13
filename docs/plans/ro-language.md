# Romanian (`ro`) — plan

The eighth language Autodesk does not ship, after Arabic, Vietnamese, Indonesian, Thai, Turkish,
Hebrew and Greek: `ro` from nothing to `live` at `/ro`, through skill `add-language`, as a session of
the visibility plan (`docs/next-seo.md`, L8). The owner asked on 13/12/2026 for the next language by
demand, Swedish or Romanian, the two after Hebrew and Greek in the measure of 12/12
(`docs/plans/he-language.md` in `a75bf6a1`), whichever has more searches in its own language for
commands, DXF and tutorials once both had their titles' seeds completed; the twelve languages are
not measured again. Greek is the case it follows for the type, Turkish for letters added to the
letters' face. Once docs/i18n/ro.md exists it holds the language's words, sources and review, and
this plan shrinks to a summary.

## Why Romanian: Swedish and Romanian, measured on 13/12/2026

The 12/12 run (`autocomplete.jsonl`, 28 Swedish and 34 Romanian seeds) left Swedish third by
suggestions in the language (124) and Romanian sixth (84), but Swedish with 3 on commands, 7 on DXF
and 1 how-to, where Romanian had 14 on commands. Both got their titles' seeds as Greek's did
(`seeds-el-2.json`): **73 more for Swedish** (`seeds-sv-2.json`, Sweden and Finland's Swedish,
`gl=se` and `fi`) and **68 more for Romanian** (`seeds-ro-2.json`, Romania and Moldova, `gl=ro` and
`md`), the command names after «kommando» and «comanda», the command list, shortcuts, layers,
dimensions, exercises, technical drawing, the floor plan, coordinates, 3D, LT, DXF and DWG, online
CAD and learning. Raw data in `~/seo-data/raw-2026-12-12/lang-demand/`: `autocomplete-sv-2.jsonl`,
`autocomplete-ro-2.jsonl`, `classify.py`'s `in-language-sv-2.json` and `in-language-ro-2.json`.

`classify.py` counts too much for these two: Romanian «comanda» is also a courier's order
(«comanda trimisa la fan courier»), Swedish «rita online» is Tanzania's registry, «gratis» Spanish's
word too, and Swedish's «fil» matched «file». So both runs were read again together per country,
deduplicated, by `sv-ro-strict.py` (its output `sv-ro-strict.txt` and `sv-ro-strict.json`): a
suggestion in the language and about drafting, foreign words out, a command suggestion only about
AutoCAD or naming a command; "tutorials" are the how-tos, the courses and learning («curs autocad
incepatori», «lär dig autocad») and the exercises.

| Both runs, deduplicated | Seeds answered | Distinct | In the language | Commands | DXF | How-to | Courses | Exercises | Commands + DXF + tutorials |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Romanian, Romania** (`ro`, `ro`) | 81 of 102 | 420 | 225 | **36** | **35** | 1 | 31 | 2 | **103** |
| Romanian, Moldova (`ro`, `md`) | 83 of 102 | 417 | 211 | 26 | 30 | 1 | 29 | 1 | 85 |
| Swedish, Sweden (`sv`, `se`) | 84 of 101 | 674 | 220 | 11 | 23 | 4 | 20 | 8 | 66 |
| Swedish, Finland (`sv`, `fi`; the second run only) | 61 of 73 | 461 | 131 | 6 | 15 | 2 | 10 | 2 | 35 |

**Romanian.** Three times Swedish's command searches, and the most of any language measured on
12/12 but Greek's: the commands by «comanda» and the English name («comanda offset autocad», «comanda
trim autocad», «comanda fillet autocad», «comanda mirror», «comanda array», «comanda hatch»), or a
Romanian one («comanda arie autocad», «comanda cotare autocad»), and the list in every form
(«comenzi autocad», «lista comenzi autocad», «comenzi de baza autocad», «comenzi autocad explicate»,
«comenzi de desenare / de editare in autocad», «comenzi rapide autocad», «comenzi autocad pdf»).
DXF as a format to open and convert («ce este un fisier dxf», «deschidere fisier dxf», «deschide dxf
online», «convertire dxf in dwg»), courses for beginners («curs autocad incepatori», «tutorial
autocad incepatori», «invata autocad pas cu pas»), the coordinates («coordonate relative / polare /
absolute autocad») and dimensioning («cotarea desenelor in autocad»). **Swedish** searches generic
drafting and floor plans («ritprogram gratis», «rita planritning online») and DXF and DWG files
(«öppna dxf filer»), but its commands are the list alone («autocad kommandon», «kortkommandon autocad
lista»): no command by name. Romania is 30 on the audit's index (Spain = 100), Sweden 8; Search
Console's last three months: Romania 318 impressions and 14 clicks, Moldova 68 and 1, Sweden 510 and
7, Finland 287 and 2, and no query in either language (`gsc-performance-3m/`, 12/12/2026).

## The type: `global`, as Greek

- **Autodesk ships no AutoCAD in Romanian**: AutoCAD 2027's 14 cultures (`CULTURES`,
  `scripts/research/tables.mjs`) hold no `ro-RO`, and its help has no Romanian folder: LINE's page,
  `help.autodesk.com/cloudhelp/2027/ROM/AutoCAD-Core/files/GUID-E8C1190C-A26C-484C-ADDD-DDF81666F69F.htm`,
  answers 404 on 13/12/2026, as do `ROU` and `RUM` and all three for 2026 and 2025, where `ENU`'s
  answers 200 each year (XLINE's page the same). Swedish has none either (`SVE`, `SWE`, `SVS` 404).
  Whoever drafts in Romania and Moldova works in English AutoCAD: the searches name a command by its
  English name after «comanda».
- So the command language is the global one: the engine's Romanian catalog holds only `interface`,
  and `/ro/draw` types and prints what `/draw` does. No console, nothing to install.
- **No Autodesk source for the interface's words.** Marked as Greek's: **(C)** the word Romanian
  AutoCAD courses, university handouts and books use; **(M)** the standard technical term (the
  technical drawing textbooks and SR EN ISO's Romanian titles, mathematics), or Romanian Windows'
  and Office's word for a generic one (Microsoft's Romanian style guide and terminology); **(L)**
  worded from the English for want of any precedent; **†** where the sources keep the English word or
  compete («layer» against «strat»: Google offers «layers autocad» for «layere autocad»).

## The research, item by item

1. **AutoCAD and its pack**: none, above.
2. **`acad.pgp`**: English's: the language types the global aliases.
3. **The keywords' format**: English's, as `/draw`.
4. **Fonts.** Romanian writes Ă ă, Â â, Î î, Ș ș and Ț ț, the last two with the comma below
   (U+0218–021B), never the cedilla of Turkish's Ş ş or the old Ţ ţ (U+015E, U+015F, U+0162, U+0163),
   which Romanian keyboards typed before Windows Vista's Romanian (Standard) layout. Read in
   the faces' tables (`opentype.js`, 13/12/2026): Inter's and Geist Mono's latin faces hold Â â Î î
   and none of Ă ă Ș ș Ț ț (Geist Mono's has a stray Ă, outside its `unicode-range`); the letters'
   face holds Turkish's Ş ş and none of them. So Romanian's six letters join the letters' face, as
   Turkish's did (`i18n.md`, "Fonts per script"): cut again from the same Fontsource Latin Extended
   files with `subset-font` 2.9.0, the weight axis kept, Ă ă (Latin Extended-A) and Ș ș Ț ț (Latin
   Extended-B) added to the 43 letters and to the `unicode-range` of both root layouts, the card's
   two static faces with them; `/ro` takes `lettersFontStack`. Some 1.5 KB more for every page that
   fetches the letters' face (Polish, Czech, Hungarian, Turkish, Romanian), within their 275 KiB
   (`/pl` 251.6 K on 12/12). The budget: 275 KiB, the letters' face counting as a script's font;
   `/ro` should come to some 253 K (`/tr` 250.9 K, the face's 17 K). Swedish's Å å Ä ä Ö ö are all
   in the latin faces' Latin-1. The share card, Satori with the letters' 600 and 400 WOFF: checked in
   a render. Measured in Chrome on the draft: what `/ro`, `/ro/draw` and `/` fetch.
5. **Plurals**: `Intl.PluralRules("ro")` has `one`, `few` and `other`: one is 1, few 0 and 2–19 (and
   101–119…), other 20 and up, which takes «de» before the noun («1 strat», «3 straturi», «20 de
   straturi»), so `other` is written `{# de straturi}` wherever English prints a bare number before a
   noun. Prose numbers as `Intl.NumberFormat("ro")` gives them (1.234,5), dates «13 decembrie
   2026»; what the engine prints is English AutoCAD's (the period for decimals).
6. **Length**: Romanian runs some 20–30 % longer than English, as French and Italian do, and its
   technical nouns are long («Dimensionare», «Proprietăți», «Racordare», «Decalare»): the ribbon at
   1280, the status bar, the palettes' labels and the landing at 360 px are checked in the browser.
7. **Input**: Romanian (Standard) and (Legacy) type ă î â ș ț on their own keys, Romanian
   (Programmers) with AltGr, which Windows sends as Ctrl+Alt: `CadEngine` already lets Ctrl with Alt type
   (Polish's ą, German's @). Typed text is taken as typed, and there are no dead keys in the
   standard layout. Typed in Chrome on the draft.
8. **Spelling and punctuation**: the Romanian Academy's spelling since 1993 («â» inside a word,
   «sunt»), as Microsoft's Romanian style guide writes; Ș ș Ț ț with the comma below, a test keeping
   the cedilla's out of the Romanian catalogs and pages; quotes „…” (low, then high), as the
   Academy's DOOM and Microsoft's guide write them; 2D and 3D in latin; every catalog NFC
   (`i18n/normalization.test.ts`).

## Search texts

Google's suggestions (`hl=ro`, `gl=ro` and `md`), 102 seeds (12 and 13/12/2026), Search Console,
and the visibility audit. Romanians type the searches without diacritics; the titles write them, as
Romanian sites ranking for those searches do, and Google folds them.

- **The generic terms**: «program de desenat online», «program desen tehnic online», «program desen
  tehnic gratuit», «desen tehnic online», «program cad gratuit», «autocad online gratuit»,
  «desenare online», «desenare casa online».
- **A command**: «comanda offset autocad», «comanda trim autocad», «comanda fillet autocad»,
  «comanda mirror», «comanda array», «comanda hatch», «comanda arie autocad»: «comanda» and the
  English name. Titles: «Comanda OFFSET în AutoCAD: …», with what it does in Romanian beside it.
- **The command list**: «comenzi autocad», «lista comenzi autocad», «comenzi de baza autocad»,
  «comenzi autocad explicate», «comenzi autocad pdf», «comenzi utile autocad», «comenzi uzuale
  autocad», «comenzi de desenare in autocad», «comenzi de editare in autocad».
- **Shortcuts**: «comenzi rapide autocad» (the scurtături seeds have no completions).
- **Practice**: «exercitii autocad incepatori», «exercitii desen», «aplicatii autocad»; and the
  courses: «curs autocad incepatori», «tutorial autocad incepatori», «invata autocad pas cu pas».
- **DXF**: «ce este un fisier dxf», «fisier dxf», «deschidere fisier dxf», «deschide dxf online»,
  «convertire dxf in dwg», «deschidere fisier dwg online».
- **The guides**: «plan casa», «desen planul casei», «program desenare plan casa», «plan parter casa
  autocad»: the floor plan; «coordonate autocad», «coordonate relative / polare / absolute
  autocad»: coordinates; «desen autocad 3d», «comenzi autocad 3d»: 2D to 3D; «autocad lt vs
  autocad»: the differences page.
- **Romanian's own words** for the prose: cotare («cotarea desenelor in autocad», «setari cotare
  autocad»), arie, hașură, coordonate, plan, desen tehnic, layer (the courses' words for each,
  settled in docs/i18n/ro.md).

## Register

As Microsoft's Romanian style: a label, a button, a menu item or a tab is a noun or an infinitive
noun («Salvare», «Deschidere», «Mutare»); an instruction is the polite imperative («Faceți clic»,
«Tastați», «Selectați»), the reader addressed as «dumneavoastră». Commands by their global name in
capitals, «comanda OFFSET», what it does in Romanian at a first mention; an alias is an «alias» or
«comandă rapidă», as the courses say; keys as `Enter`, `Esc`, `Ctrl+Z`.

## Phases and commits

1. **Plan** (`docs: Romanian plan`): this file, and L8's line in `docs/next-seo.md`.
2. **Draft** (`feat(i18n): Romanian as a draft at /ro`): phases 1–3 and 5 — registration (`global`,
   `ltr`, `ro_RO`, «Română», script `latin`, `/ro`); the three catalogs, the "Use" pages, the 104
   command notes and the 12 exercises (agents on one brief and the glossary, then one consistency
   pass); the differences page's section in every language; the letters' face cut again with
   Romanian's six, and the card's; the cedilla test. Measured: what `/ro` fetches in Chrome, and
   `/ro` against 275 KiB on a build.
3. **Live** (`feat(i18n): Romanian goes live`): the browser pass (the ribbon, the palettes, the
   landing at 360 px, the Romanian layout in the command line), a model's second reading, every
   landing's first load measured before (on `dbec27d1`) and after; `live`, `docs/i18n/README.md`'s
   row.

## Unverified

Every interface term (no Autodesk source: each marked in docs/i18n/ro.md), the labels that keep the
English (†), the whole site copy until a native reader reviews it, and typing on a real Romanian
layout beyond Chrome's.
