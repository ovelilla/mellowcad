# Greek (`el`) — plan

The sixth language Autodesk does not ship, after Arabic, Vietnamese, Indonesian, Thai and Hebrew:
`el` from nothing to `live` at `/el`, through skill `add-language`, as a session of the visibility
plan (`docs/next-seo.md`, L8). The owner asked on 12/12/2026 for the next language by demand: Greek
came second, after Hebrew, in the measure of that day (`docs/plans/he-language.md`, whose full
version is in `a75bf6a1`), and the twelve languages are not measured again. Arabic is the case it
follows for the type, Vietnamese for a face of letters of its own before Inter. Once
docs/i18n/el.md exists it holds the language's words, sources and review, and this plan shrinks to a
summary.

## Why Greek: the demand, measured on 12/12/2026

The visibility audit's method, as Hebrew's: Google's suggestions per language and country (`hl`,
`gl`, one request per seed), the audit's volume index and its Trends shares, and Search Console.
Raw data in `~/seo-data/raw-2026-12-12/lang-demand/`: `autocomplete.jsonl` (the twelve languages'
309 seeds, Greek's 29 among them), and for Greek's titles `seeds-el-2.json` and
`autocomplete-el-2.jsonl`, 73 more seeds for Greece and Cyprus, as `autocomplete-he-2.jsonl` was
Hebrew's, classified by the same `classify.py` and `intents.py` into `in-language-el-2.json`.

| Greek (`hl=el`) | Seeds answered | Distinct | In Greek | Commands | DXF | How-to | Exercises | Courses |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 12/12, the twelve languages' run (`gl=gr`) | 27 of 29 | 224 | 140 | 11 | 13 | 15 | — | — |
| 12/12, the titles' run (`gl=gr`) | 49 of 73 | 344 | 244 | 23 | 38 | 5 | 17 | 6 |
| Both, Greece | 76 of 102 | 535 | **351** | **27** | **44** | 19 | 17 | 25 |
| Both, Cyprus (`gl=cy`) | 76 of 102 | 546 | 349 | 16 | 40 | 19 | 13 | 28 |

Greece is 16 on the audit's index (Spain = 100), Israel 15; but where a sixth of Israel's AutoCAD
searches are typed in Hebrew, Greece's own modifiers stay at the floor («εντολές autocad» 0.12
against «autocad» 66): most Greeks search AutoCAD in English, which `/` already answers. What Greek
adds is the rest: generic drafting («πρόγραμμα σχεδιασμού δωρεάν», «σχεδίαση κάτοψης online»),
the commands in Greek words around the English name («εντολή offset autocad», «εντολή fillet
autocad», «scale στο autocad», «βασικές εντολές autocad», «χρήσιμες εντολές autocad»), the
coordinates («πολικές / απόλυτες / σχετικές συντεταγμένες autocad»), DXF («πώς ανοίγω αρχείο dxf»,
«αρχείο dxf τι είναι», «μετατροπή dxf σε dwg»), exercises («ασκήσεις autocad 2d», «σχέδια autocad
για εξάσκηση») and how-tos («πώς βάζω διαστάσεις στο autocad», «πώς κάνω κάτοψη στο autocad», «πώς
μετράμε εμβαδόν στο autocad»). Search Console's last three months: Greece 346 impressions and 5
clicks, Cyprus 59 and 0, none of them on a Greek query.

## The type: `global`, as Arabic and Hebrew

- **Autodesk ships no AutoCAD in Greek**: AutoCAD 2027's 14 cultures (`CULTURES`,
  `scripts/research/tables.mjs`) hold no `el-GR`, and its help has no Greek folder:
  `help.autodesk.com/cloudhelp/2027/GRE/AutoCAD-Core/files/GUID-E8C1190C-A26C-484C-ADDD-DDF81666F69F.htm`
  (LINE's page) answers 404 on 12/12/2026, as do `ELL`, `GRC` and `HEL` and `GRE` for 2026 and 2025,
  where `ENU`'s answers 200 (the audit's `languages-autodesk-help-2027.csv` found `GRE` 404 too).
  The Help home's language list, and Autodesk's «AutoCAD Foundations» post of the 14 help
  languages, name no Greek. Whoever drafts in Greece and Cyprus works in English AutoCAD: the
  searches name a command by its English name with «εντολή» before it.
- So the command language is the global one: the engine's Greek catalog holds only `interface`,
  and `/el/draw` types and prints what `/draw` does. No console, nothing to install.
- **No Autodesk source for the interface's words.** Marked as Hebrew's: **(C)** the word Greek
  AutoCAD courses, university and EPAL handouts and books use; **(M)** the standard technical or
  mathematical term (the technical drawing textbooks, ΕΛΟΤ), or Greek Windows' and Office's word
  for a generic one; **(L)** worded from the English for want of any precedent; **†** where the
  sources keep the English word or compete.

## The research, item by item

1. **AutoCAD and its pack**: none, above.
2. **`acad.pgp`**: English's: the language types the global aliases.
3. **The keywords' format**: English's, as `/draw`.
4. **Fonts.** Inter has Greek; Geist Mono has none (Google Fonts' families list `greek` for Inter
   and not for Geist Mono, `next/font`'s `font-data.json`). Inter's `greek` subset, the block
   U+0370–03FF that monotonic Greek writes, is 18,908 bytes as Google serves it on 12/12/2026
   (`fonts.gstatic.com/s/inter/v21/UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa1pL7SUc.woff2`, the whole
   weight axis whatever range is asked), and 12,468 with its axis cut to the site's 400–700 as
   the latin faces are (`subset-font` 2.9.0, every glyph kept). The lightest path: that cut, ours,
   as a face of letters before Inter and Geist Mono on Greek pages only (`lettersFontStack`, as
   Vietnamese's), so Google's Greek file is never fetched; a Greek letter in a monospace run takes
   it too, Inter's, where the fallback would be a local Arial. Polytonic Greek (`greek-ext`) is
   not written. «Ελληνικά» in another page's language links would fetch Google's Greek file through
   Inter's family: the system's face, as «Русский» (`marketing.css`). Measured in Chrome on the
   draft: what `/el`, `/el/draw` and `/` fetch. The share card: Fontsource's Inter 600 `greek`
   WOFF, loaded for Greek cards only, as Vietnamese's. The budget: 275 KiB, a script's font; `/el`
   should come to some 250 K (`/fr` 235.5 K, Greek's two-byte letters, the face's 12.5 K).
5. **Plurals**: `Intl.PluralRules("el")` has `one` and `other`; a count that changes a word («1
   στρώση», «3 στρώσεις») is a plural wherever English prints a bare number before a noun. Prose
   numbers as `Intl.NumberFormat("el")` gives them (1.234,5), dates «12 Δεκεμβρίου 2026»; what the
   engine prints is English AutoCAD's (the period for decimals).
6. **Length**: Greek runs some 20–30 % longer than English and its technical nouns are long
   («Διαστασιολόγηση», «Μετατόπιση», «Στρογγύλευση»): the ribbon at 1280, the status bar, the
   palettes' labels and the landing at 360 px are checked in the browser. Capitals drop the tonos
   (`text-transform` with `lang="el"` does it; a capital typed in a catalog is written without it).
7. **Input**: the Greek layout types Greek letters, and its accent key (΄, ¨) is a dead key: the
   command line and the dynamic input already leave a key that composes to the IME (`isImeKey`),
   and typed text is taken as typed, so `LINE` on the Greek layout («ΛΙΝΕ») is an unknown command,
   as in AutoCAD, where Greek users switch layouts with Alt+Shift. A Ctrl shortcut is read by its
   physical key (`shortcutKey`). Typed in Chrome on the draft.
8. **Spelling and punctuation**: monotonic Greek, NFC (`i18n/normalization.test.ts`): the Greek
   question mark «;» and the ano teleia «·» are U+037E and U+0387, which NFC folds into «;» and «·»,
   so the catalogs write those; quotes «…»; 2D and 3D in latin («τρισδιάστατο» in prose, as the
   searches type it).

## Search texts

Google's suggestions (`hl=el`, `gl=gr` and `cy`), 102 seeds (12/12/2026), Search Console, and the
visibility audit.

- **The generic terms**: «πρόγραμμα σχεδιασμού δωρεάν», «δωρεάν πρόγραμμα σχεδιασμού», «σχεδίαση
  online», «σχέδιο online», «τεχνικό σχέδιο online», «πρόγραμμα cad δωρεάν», «autocad δωρεάν
  online» (Google answers it in English).
- **A command**: «εντολή offset autocad», «εντολή fillet autocad», «εντολή scale autocad», «scale
  στο autocad», «offset autocad»: «εντολή» and the English name. Titles: «Εντολή OFFSET στο AutoCAD:
  …», with what it does in Greek beside it.
- **The command list**: «εντολές autocad», «βασικές εντολές autocad», «χρήσιμες εντολές autocad»,
  «εντολές autocad pdf», «εντολές autocad 3d», «εντολές στο autocad».
- **Shortcuts**: «συντομεύσεις autocad» (no completions of its own: Google offers «συντεταγμένες»).
- **Practice**: «ασκήσεις autocad», «ασκήσεις autocad 2d», «εξάσκηση autocad», «σχέδια autocad για
  εξάσκηση», «ασκήσεις τεχνικού σχεδίου».
- **DXF**: «αρχείο dxf τι είναι», «πώς ανοίγω αρχείο dxf», «άνοιγμα αρχείου dxf», «μετατροπή dxf σε
  dwg», «δημιουργία αρχείου dxf», «dxf online viewer».
- **The guides**: «σχεδίαση κάτοψης online», «σχέδιο κάτοψης σπιτιού», «κάτοψη σπιτιού», «πώς κάνω
  κάτοψη στο autocad»: the floor plan; «συντεταγμένες autocad», «απόλυτες / σχετικές / πολικές
  συντεταγμένες autocad»: coordinates; «autocad 3d», «τρισδιάστατο σχέδιο»: 2D to 3D; «autocad lt
  vs autocad»: the differences page.
- **Greek's own words** for the prose: διαστάσεις and διαστασιολόγηση («πώς βάζω διαστάσεις στο
  autocad»), εμβαδόν («υπολογισμός εμβαδού autocad»), κλίμακα («κλίμακα σχεδίου autocad»), τομή,
  κάτοψη, συντεταγμένες, διαγράμμιση (Hatch), block, layers (the courses' words for each, settled
  in docs/i18n/el.md).

## Register

As Microsoft's Greek style: a label, a button, a menu item or a tab is a noun («Αποθήκευση»,
«Άνοιγμα», «Μετακίνηση»); an instruction is the polite plural imperative («Κάντε κλικ»,
«Πληκτρολογήστε», «Επιλέξτε»), the reader addressed as «εσείς». Commands by their global name in
capitals, «η εντολή OFFSET», what it does in Greek at a first mention; an alias is a «συντόμευση»
or «ψευδώνυμο», as the courses say; keys as `Enter`, `Esc`, `Ctrl+Z`.

## Phases and commits

1. **Plan** (`docs: Greek plan`): this file, and L8's line in `docs/next-seo.md`.
2. **Draft** (`feat(i18n): Greek as a draft at /el`): phases 1–3 and 5 — registration (`global`,
   `ltr`, `el_GR`, «Ελληνικά», script `greek`, `/el`); the three catalogs, the "Use" pages, the 104
   command notes and the 12 exercises (agents on one brief and the glossary, then one consistency
   pass); the differences page's section in every language; the face (Inter's Greek cut to
   400–700, before Inter and Geist Mono on Greek pages), «Ελληνικά» in the system's face elsewhere,
   and the card's face with its test. Measured: what `/el` fetches in Chrome, and `/el` against
   275 KiB on a build.
3. **Live** (`feat(i18n): Greek goes live`): the browser pass (the ribbon, the palettes, the
   landing at 360 px, the Greek layout in the command line), a model's second reading, every
   landing's first load measured before and after; `live`, `docs/i18n/README.md`'s row.

## Unverified

Every interface term (no Autodesk source: each marked in docs/i18n/el.md), the labels that keep the
English (†), the whole site copy until a native reader reviews it, and typing on a real Greek
layout beyond Chrome's.
