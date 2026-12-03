# Indonesian (`id`)

> **Command language:** `global`, English AutoCAD's. **Status:** `draft` since 03/12/2026.
> **Review:** none by a native speaker yet.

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

## Review

Nobody who reads Indonesian has reviewed it. A native reviewer should look first at the † terms,
the labels that keep the English tool names, and the landing's register.
