# Indonesian (`id`)

> **Command language:** `global`, English AutoCAD's. **Status:** `live` since 03/12/2026.
> **Review:** a model's second reading (03/12/2026); none by a native speaker yet.

`/id/draw` is English AutoCAD with its interface in Indonesian: palettes, menus, tooltips, the
status bar and the language menu speak Indonesian; the command line, the dynamic input, what is
drawn on the canvas and every technical value are English AutoCAD's. The plan and its research:
`docs/plans/id-language.md`.

## How the terms were chosen

No Autodesk source exists: there is no Indonesian AutoCAD and no Indonesian help. Each term carries
how it was chosen, as Arabic's and Vietnamese's: **(C)** the word Indonesian AutoCAD modules,
courses and blogs use (the modules of Polmed, Unkris, Untar, Unila and PNB, Indonesian AutoCAD
blogs); **(M)** the standard technical or mathematical term, or Indonesian Windows' and Office's
word for a generic one (`Batalkan`, `Ulangi`, `Properti`, `Simpan Sebagai`); **(L)** worded from the
English for want of any precedent. **†** marks a choice a native review should settle first,
mostly where the courses keep the English word itself.

## Deviations

- **Forced by what does not exist:** there is no Indonesian AutoCAD — Autodesk ships 14 languages
  and Indonesian is not one — and whoever drafts in Indonesia works in the English one; the modules
  name every command by its English name and alias («Ketik OFFSET atau OFF», «perintah Extrude»),
  and inflect it («di-trim», «di-offset»). So Indonesian's command language is the global one: the
  same names, aliases, prompts, keywords and canvas labels as `/draw` (the engine's Indonesian
  catalog holds only `interface`; `WHY` in `i18n/engine.ts`).
- **The tools' names:** where the courses keep a tool's English name, the label keeps it (Offset,
  Trim, Fillet, Chamfer, Array, Polyline, Spline, Extrude, Revolve, Sweep, Loft, Presspull), and the
  prose explains it once in Indonesian; an Indonesian word nobody teaches would be one no Indonesian
  AutoCAD user recognises.

## Interface terms

The terms a user meets first, as the catalogs give them; the rest follow the same choices. Courses:
the AutoCAD modules of Polmed, Unkris, Untar, Unila and PNB, and Indonesian AutoCAD blogs
(2–3/12/2026); Windows' and Office's from Microsoft's Indonesian support pages.

| Area | English | Indonesian |
| --- | --- | --- |
| Ribbon's tabs | Home, Insert, Annotate, View, 3D Tools | Beranda, Sisipkan, Tampilan (M, Office's); Anotasi, Alat 3D (L) † — the courses keep the English names («tab Home») |
| Ribbon's panels | Draw, Modify, Annotation, Layers, Block, Properties, Utilities, Clipboard | Gambar, Modifikasi, Anotasi, Layer, Blok, Properti (C); Utilitas (L); Clipboard (M, Office keeps it) † |
| The ribbon itself | Ribbon | ribbon (C) †, not Office's «pita» |
| Object snaps | Endpoint, Midpoint, Center, Intersection, Perpendicular, Tangent, Quadrant, Nearest | Titik ujung, Titik tengah, Titik pusat, Perpotongan, Tegak lurus, Titik singgung, Kuadran, Terdekat (C) |
|  | Parallel, Extension, Apparent intersection, Node, None, From | Sejajar (M); Perpanjangan, Perpotongan semu, Tidak ada, Dari (L); Node (C †) |
| Status bar | Object snap; Object snap tracking; Polar tracking | Snap objek (C †: «Object Snap»); Pelacakan snap objek, Pelacakan polar (L) |
|  | Ortho mode; Grid; Snap mode; Show lineweight; Selection cycling | Mode ortho, Grid (C); Mode snap (L); Tampilkan tebal garis (C); Siklus seleksi (L) |
| Draw | Line, Circle, Arc, Hatch | Garis, Lingkaran, Busur, Arsir (C) |
|  | Polyline, Spline | Polyline, Spline (C †): the courses never translate them |
| Modify | Move, Copy, Rotate, Mirror, Scale, Stretch, Extend, Explode | Pindahkan, Salin, Putar, Cerminkan, Skala, Regangkan, Perpanjang, Pecah (C) |
|  | Offset, Trim, Fillet, Chamfer, Array | Offset, Trim, Fillet, Chamfer (C †); Array persegi panjang (C † and L) |
|  | Join; Union | Sambungkan (L); Gabungkan (C): apart, or the two read alike |
| 3D | Box, Cylinder, Cone, Sphere | Kotak, Tabung, Kerucut, Bola (C) |
|  | Extrude, Revolve, Sweep, Loft, Presspull | kept English (C †) |
|  | Subtract, Intersect | Kurangkan, Iriskan (C) |
| Properties | Layer, Linetype, Lineweight, Thickness, ByLayer | Layer (C †), Jenis garis (C), Tebal garis (C), Ketebalan (L), ByLayer (kept) |
| Annotation | Dimension; Linear, Aligned | Dimensi; Linear (C), Miring (C, the modules' «dimensi miring»): never Sejajar, the Parallel snap's |
|  | extension line, dimension line, arrowhead | garis bantu, garis ukur, anak panah (C) |
| General | object; base point; current; hot grip | objek (C); titik dasar (C); aktif (C), so a layer is «Hidup/Mati», not aktif; grip panas (L) |
|  | Undo, Redo, Properties, Open, Save, Save as, Help, Cancel, Close | Batalkan, Ulangi, Properti, Buka, Simpan, Simpan sebagai, Bantuan, Batal, Tutup (M) |
| Exercises' layers | Outline, Centre, Hidden, Dimensions | Garis gambar, Garis sumbu (C); Garis tersembunyi (L); Dimensi |

AutoCAD's own dialogs that MellowCAD does not have keep their English names in prose (Drafting
Settings, Block Definition, Enhanced Attribute Editor), as the modules write them.

The Loft Settings dialog (LOFT's Settings, 13/12/2026) is ours (†) throughout, with no AutoCAD in
the language: English's labels (acadres 33662, 33771–33774, 9018, 9020) worded with the terms above
— «Pengaturan Loft», «Bergaris lurus», «Pas halus», «Normal terhadap:», «Sudut draf», «Tutup
permukaan atau solid».

## Register

Formal but plain, as the modules and Indonesian Windows write it: imperatives without a pronoun
(«Klik», «Ketik», «Pilih», «Tekan Enter»), «Anda» where a pronoun is needed. Sentence case. Commands
by their global name in capitals, «perintah OFFSET»; keys as `Enter`, `Esc`, `Ctrl+Z`. Spelling by
KBBI and EYD: `objek`, never the older `obyek`; `sentimeter`. Technical values keep the period for
decimals (Indonesian writes a comma; the README's «never translated»).

## Search texts

Google's suggestions (`hl=id`, `gl=id`), 88 seeds (2/12/2026), and the visibility audit (Indonesia
411 on its index, Spain = 100, much of it in English; «perintah autocad» 29).

- **The generic terms**: «cad online gratis», «autocad online gratis», «aplikasi cad gratis»,
  «software cad gratis», «alternatif autocad gratis», «aplikasi gambar teknik online».
- **A command**: «cara offset di autocad», «cara trim di autocad», «perintah fillet pada autocad»,
  and the language's own question, «perintah … pada autocad digunakan untuk» (what it is for).
- **The command list**: «perintah dasar autocad» (dan fungsinya), «shortcut autocad lengkap».
- **Practice**: «latihan autocad 2d» (pemula, pdf), «soal latihan autocad 2d», «soal autocad 3d».
- **DXF**: «membuka file dxf online», «cara membuka file dxf», «dxf viewer online».
- **The guides**: «cara membuat denah rumah di autocad», «koordinat autocad», «cara membuat 3d di
  autocad», «shortcut autocad», «perbedaan autocad dan autocad lt».

## Script, plurals and input

Basic latin with no diacritics: Inter and Geist Mono draw it from the subset every page loads, no
face of its own (`SCRIPT`'s `latin`). `Intl.PluralRules("id")` has only `other`. A latin layout:
nothing is composed.

## Going live

On 03/12/2026, Vietnamese and Indonesian together, from a production build (`vercel build`,
offline; every page `○` or `●` but `/mcp`):

- **The landing's first load**, Brotli q11 of every response until the network is idle, in bytes,
  both live: `/` 252,723, `/es` 254,190, `/pt-br` 254,474, `/ar` 277,730, `/fr` 254,969 (1,031
  under 250 KiB, the tightest: the next language will need a cut), `/it` 254,243, `/de` 254,526,
  `/ru` 288,164, `/pl` 268,925, `/cs` 268,952, `/hu` 269,333, `/ja` 254,905, `/ko` 254,685,
  `/zh-cn` 253,921, `/zh-tw` 254,148; `/vi` 272,709, with its two letters' faces, under the 275 KiB
  of a page with a script's font; `/id` 253,752. No other landing fetches the Vietnamese faces: «Tiếng
  Việt» in the language links takes the system's face. No cut was needed.
- **The rest**: the search indexes `/vi/search-index.json` 6.1 MB and `/id/search-index.json`
  5.8 MB, no file near Vercel's 20 MB; the editor's and the engine's catalogs reach their own
  `/<tag>/draw` only.
- **The browser** (Chrome, 1280×720): every ribbon tab, the Layer Properties Manager, Properties,
  Drawing Units, the Dimension Style Manager and Text Style: nothing cut. At 360 px Indonesian's
  header button broke onto two lines, «Mulai menggambar»: it is one verb now, «Menggambar», as every
  other language's.
- **A model's second reading**, by an agent that had not seen the plan, of the site's catalog, the
  ribbon, status bar and dialogs, the engine's names, four "Use" pages, fifteen command notes and
  three exercises, every change read again before the commit.

## Review

Nobody who reads Indonesian has reviewed it; a model read it a second time on 03/12/2026 (above).
It fixed what changed the meaning — «Penekanan nol» (an emphasis) for zero suppression, now
«Penghilangan nol»; `-50,70` «50 ke belakang» (backwards) for «ke kiri»; STRETCH's objects
«dipotong» (cut) for «dilintasi» (crossed) — and a score of literal turns («sampai `X` lebih
jauh», «tanpa daftar»). A native reviewer should look first at: the † terms and the labels that
keep the English tool names; «Kenapa» in the command notes' questions (how people search,
informal) against «Mengapa» elsewhere; and PLAN's «Denah», an architect's plan.
