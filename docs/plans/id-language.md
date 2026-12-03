# Indonesian (`id`) — plan

The second language Autodesk does not ship after Vietnamese, and the third after Arabic: `id` from
nothing to `live` at `/id`, through skill `add-language`, as a session of the visibility plan
(`docs/next-seo.md`, L8). The owner widened L8's criterion on 2/12/2026; on asking for another
language the same day, Indonesian, fifth in the visibility audit and the next one that can be taken
now (Persian waits on Iran's access and the sanctions; Turkish needs letters Inter keeps in its
Latin Extended file). Vietnamese is the case it follows (`docs/plans/vi-language.md`), minus the
face. Once docs/i18n/id.md exists it holds the language's words, sources and review, and this plan
shrinks to a summary.

## The type: `global`, as Arabic and Vietnamese

- **Autodesk ships no AutoCAD in Indonesian**: AutoCAD 2027's 14 cultures (`CULTURES`,
  `scripts/research/tables.mjs`) hold no `id-ID`, and its help has no Indonesian folder. Whoever
  drafts in Indonesia works in English AutoCAD: the courses name every command by its English name
  and alias («Ketik OFFSET atau OFF», «perintah Extrude»), and even inflect it («di-trim»,
  «di-offset»).
- So the command language is the global one: the engine's Indonesian catalog holds only
  `interface`, and `/id/draw` types and prints what `/draw` does. No console, nothing to install.
- **No Autodesk source for the interface's words.** Marked as Arabic's and Vietnamese's: **(C)**
  the word Indonesian AutoCAD courses and modules use (university and polytechnic modules: Polmed,
  Unkris, Untar, Unila, PNB; blogs), **(M)** the standard technical or mathematical term, or
  Indonesian Windows' and Office's word (Batalkan, Ulangi, Properti, Simpan Sebagai), **(L)** worded
  from the English, **†** where the courses keep the English word. Indonesian keeps more English than
  Vietnamese did: Offset, Trim, Fillet, Chamfer, Array, Polyline, Spline, Extrude, Revolve, Sweep,
  Loft and Presspull stay English in the courses, so a label keeps the English name there (†) rather
  than a word nobody teaches.

## The research, item by item

1. **AutoCAD and its pack**: none, above.
2. **`acad.pgp`**: English's: the language types the global aliases.
3. **The keywords' format**: English's, as `/draw`.
4. **Fonts**: Indonesian is written in the basic Latin alphabet, no diacritics: Inter and Geist Mono
   draw it from the latin subset every page already loads. No face, script `latin`.
5. **Plurals**: `Intl.PluralRules("id")` has only `other`.
6. **Length**: Indonesian runs some 15–30 % longer than English («Object snap tracking» →
   «Pelacakan snap objek»), measured in the browser as Vietnamese's: the ribbon at 1280, the status
   bar, the palettes, the landing at 360 px.
7. **Input**: a latin layout: no IME, nothing to compose. Nothing to do.
8. **Spelling**: KBBI/EYD (`objek`, not `obyek`; `sentimeter`; `linear`).

## Search texts

Google's suggestions (`hl=id`, `gl=id`), 88 seeds (2/12/2026), and the visibility audit (Indonesia
411 on its index, Spain = 100, «but much of it English»; «perintah autocad» 29; its SERP small blogs:
anakteknik, uma.ac.id, myedusolve, teknologika).

- **The generic terms**: «cad online gratis», «autocad online gratis» (2d, 3d), «aplikasi cad
  gratis» (online), «software cad gratis», «alternatif autocad gratis» (online), «aplikasi gambar
  teknik online / gratis», «autocad di hp», «autocad di macbook». «autocad web» is Autodesk's.
- **A command**: «perintah offset pada autocad digunakan untuk», «cara offset di autocad», «cara
  trim di autocad», «cara menggunakan trim», «perintah fillet pada autocad», «cara array di
  autocad», «cara hatch di autocad», «perintah extrude pada autocad»; the question «… digunakan
  untuk» (what it is for) is the language's own. Titles: «Perintah OFFSET di AutoCAD: cara
  menggunakan», metaTitle «Cara OFFSET di AutoCAD (O): fungsi dan opsi».
- **The command list**: «perintah dasar autocad» (dan fungsinya, 2d, 3d, pdf), «perintah autocad
  lengkap», «shortcut autocad lengkap» (pdf, dan fungsinya).
- **Practice**: «latihan autocad 2d» (pdf, pemula, contoh), «soal latihan autocad 2d», «soal autocad
  3d», «gambar autocad teknik mesin».
- **DXF**: «membuka file dxf online», «cara membuka file dxf», «file dxf adalah», «dxf viewer
  online», «edit file dxf online».
- **The guides**: «cara membuat denah rumah di autocad» (denah rumah autocad 1 / 2 lantai, simple):
  the floor plan; «koordinat autocad», «sistem koordinat autocad»: coordinates; «cara membuat 3d
  di autocad» (pemula): 2D to 3D; «shortcut autocad»: shortcuts; «perbedaan autocad dan autocad
  lt»: the differences page.

## Register

Formal but plain, as the modules and Indonesian Windows write it: imperatives without a pronoun
(«Klik», «Ketik», «Pilih»), «Anda» where a pronoun is needed. Sentence case. Commands by their global
name in capitals, «perintah OFFSET»; keys as `Enter`, `Esc`, `Ctrl+Z`. Technical values keep the
period for decimals (Indonesian writes a comma: the README's «never translated»).

## Phases and commits

1. **Plan** (`docs: Indonesian plan`): this file, and L8's line in `docs/next-seo.md`.
2. **Draft** (`feat(i18n): Indonesian as a draft at /id`): phases 1–3 and 5 as Vietnamese's —
   registration (`global`, `id_ID`, «Bahasa Indonesia», script `latin`, `/id`); the three catalogs,
   the "Use" pages, the 104 command notes and the 12 exercises (agents on one brief and the glossary,
   then one consistency pass); the differences page's section in every language.
3. **Live** (`feat(i18n): Indonesian goes live`), with Vietnamese's: measured together, the
   browser pass, a model's second reading, `live`, `docs/i18n/README.md`'s rows.

## Unverified

Every interface term (no Autodesk source: each marked in docs/i18n/id.md), the labels that keep
the English command name (†), and the whole site copy until a native reader reviews it.
