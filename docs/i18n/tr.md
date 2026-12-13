# Turkish (`tr`)

> **Command language:** `global`, English AutoCAD's. **Status:** `live` since 10/12/2026.
> **Review:** a model's second reading (10/12/2026); none by a native speaker yet.

`/tr/draw` is English AutoCAD with its interface in Turkish: palettes, menus, tooltips, the status
bar and the language menu speak Turkish; the command line, the dynamic input, what is drawn on the
canvas and every technical value are English AutoCAD's. The plan and its research:
`docs/plans/tr-language.md`.

## How the terms were chosen

No Autodesk source exists: there is no Turkish AutoCAD (Autodesk ships AutoCAD and its help in 14
languages, Turkish not among them; no `tr-TR` among 2027's cultures, and
`help.autodesk.com/view/ACD/2027/TRK/` answers 404) and Autodesk's Turkish site has no language
pack. Each term carries how it was chosen, as the other global languages' do: **(C)** the word
Turkish AutoCAD courses use; **(M)** the standard technical or mathematical term, or Turkish
Windows' and Office's word for a generic one (`Geri al`, `Yinele`, `Farklı kaydet`, `Şerit`);
**(L)** worded from the English for want of any precedent. **†** marks a choice a native review
should settle first: where the courses keep the English word, or compete.

The courses, read on 09/12/2026:

1. Ankara University's open course notes (acikders.ankara.edu.tr): AutoCAD 2020's interface, its
   commands (LINE to ARRAY), layers and DIMSTYLE, data entry, 3D modelling, object snaps and the
   Turkish Standard's line types.
2. The Ministry of Education's MEGEP modules (megep.meb.gov.tr): «Bilgisayar Destekli Çizim»
   (2015), «Bilgisayarda Geometrik Çizim» (2013), «Bilgisayarda Model Oluşturma» (2013, 3D),
   «Bilgisayar Destekli Proje Çizimi» (2011).
3. İTÜ's «AutoCAD Kullanımına Giriş» (web.itu.edu.tr).

They name a command by its English name with a Turkish gloss beside it («Offset (paralel kopya)»,
«Budama (Trim)», «Döndürme (Rotate)»), and keep most ribbon tabs and dialog labels in English.

## Deviations

- **Forced by what does not exist:** there is no Turkish AutoCAD, and whoever drafts in Turkey
  works in the English one; Google's suggestions name every command in English with «komutu»
  after it («autocad offset komutu ne işe yarar», «trim komutu nasıl kullanılır»). So Turkish's
  command language is the global one: the same names, aliases, prompts, keywords and canvas labels
  as `/draw` (the engine's Turkish catalog holds only `interface`; `WHY` in `i18n/engine.ts`).
- **The dotted capital I** (at the owner's request, 09/12/2026): a Turkish keyboard's Caps Lock
  types `LİNE`, and the Q layout puts the dotless `ı` where a US one has `i`, so `lıne` too.
  AutoCAD 2027's console refuses both (`Unknown command "LİNE"`, `Unknown command "LıNE"`, en-US,
  09/12/2026); Turkish users work around it with aliases of their own in `acad.pgp` («Mİ» for
  MIRROR, cizimokulu.com's forum). Here a name, alias, keyword, system variable or colour name
  typed with `İ` or `ı` is read as with `I`, in every language (`typedUpper`, `WHY` in
  `cad/i18n/keywords.ts`; `cad/application/turkishInput.test.ts`): no word of any command language
  holds either letter, so it runs what was meant and can take nothing else. A name that is the
  drawing's (a layer «Kapı İç») stays as typed. The differences page says it.
- **The tools' names:** where the courses keep a tool's English name, the label keeps it (Offset,
  Fillet, Polyline, Spline, Extrude, Loft, Presspull), and the prose glosses it once in Turkish;
  where they settle on a Turkish word (Buda, Uzat, Pah kır, Patlat, Tarama), the label is it.

## Interface terms

The terms a user meets first, as the catalogs give them; the rest follow the same choices. The
numbers are the courses above.

| Area | English | Turkish |
| --- | --- | --- |
| Ribbon's tabs | Home, Insert, Annotate, View, Output, 3D Tools | Giriş, Ekle, Görünüm (M, Office's); Açıklama (L †: Ankara glosses it «yazı, ölçü ve tablo»); Çıktı (C 2); 3D Araçlar (L) |
| Ribbon's panels | Draw, Modify, Annotation, Layers, Block, Properties, Utilities, Clipboard | Çizim, Düzenleme, Katmanlar, Blok, Özellikler (C 1, 2); Açıklama (L †); Yardımcı araçlar (L †: Ankara's «Araçlar» is the Tools menu's); Pano (M) |
| The ribbon itself | Ribbon | Şerit (M †, Office's): the courses say «Ribbon menü» |
| 2D, 3D | 2D, 3D | 2D, 3D (C): the courses and the searches, never «2B/3B» |
| Object snaps | Object snap | Nesne kenetleme (C † 2, 3: «nesne yakalama» and «nesneye kilitlenme» compete) |
|  | Endpoint, Midpoint, Center, Intersection, Perpendicular, Tangent, Quadrant, Nearest, Node, Parallel, None | Uç nokta, Orta nokta, Merkez, Kesişim, Dik, Teğet, Çeyrek, En yakın, Düğüm, Paralel, Hiçbiri (C 2) |
|  | Apparent intersection, Insertion, Extension, From | Görünüşteki kesişim, Ekleme noktası, Uzantı (C 2); Referans (L †: no course names FROM) |
| Status bar | Object snap tracking; Polar tracking; Dynamic input; Show lineweight | Nesne kenetleme izleme (C 2: «izi»); Kutupsal izleme, Dinamik giriş, Çizgi kalınlığını göster (C 1, 2) |
|  | Ortho mode; Grid; Snap mode; Selection cycling; Model space | Ortho modu (C †: kept English); Izgara (C); Snap modu (C †: «kenetleme» is the object snap's); Seçim döngüsü, Model alanı (L) |
| Draw | Line, Arc, Ellipse, Rectangle, Polygon, Point, Hatch | Çizgi, Yay, Elips, Dikdörtgen, Çokgen, Nokta, Tarama (C 2) |
|  | Circle | Çember (C † and M: «daire» competes, the mathematical term is çember) |
|  | Polyline, Spline | Polyline, Spline (C †): «birleşik çizgi» and «serbest eğri» compete, the searches say polyline |
|  | Construction line, Ray | Yardımcı çizgi (M †), Işın (M) |
|  | Text, Multiline text | Tek satırlı yazı, Çok satırlı yazı (C 2) |
| Modify | Move, Copy, Rotate, Erase, Stretch, Scale, Mirror | Taşı, Kopyala, Döndür, Sil, Sündür, Ölçekle, Aynala (C 2) |
|  | Offset, Fillet | Offset, Fillet (C †): kept, glossed «öteleme», «kavislendirme» |
|  | Trim, Extend, Chamfer, Join, Break, Explode, Lengthen | Buda, Uzat, Pah kır, Birleştir, Kır, Patlat, Uzunluk değiştir (C 1, 2) |
|  | Array: rectangular, polar, path | Çoğaltma (C †): Dikdörtgen çoğaltma, Kutupsal çoğaltma, Yol boyunca çoğaltma (C and L) |
| 3D | Box, Cylinder, Cone, Sphere, Torus, Wedge, Pyramid, Solid, Region | Kutu, Silindir, Koni, Küre, Simit, Kama, Piramit, Katı, Bölge (C 2) |
|  | Extrude, Revolve, Sweep, Loft, Presspull | Extrude (C †: «kalınlık verme» is Thickness's), Döndürerek katı, Süpür (C 2); Loft, Presspull (L †: kept) |
|  | Union, Subtract, Intersect | Birleşim, Çıkarma, Kesişim (C and M): apart from Join's «Birleştir» |
|  | Slice, Section; Orbit | Dilimle (L), Kesit (M); Yörünge (L †: the courses keep «3D orbit») |
|  | Visual styles: 2D Wireframe, Wireframe, Hidden, Realistic, Conceptual, Shaded | Görsel stiller: 2D tel çerçeve, Tel çerçeve (C 2), Gizli, Gerçekçi, Kavramsal, Gölgeli (L: the courses keep them English) |
| Properties | Color, Layer, Linetype, Lineweight, Transparency | Renk, Katman, Çizgi tipi, Çizgi kalınlığı (C 1, 2), Saydamlık (M) |
|  | Thickness; ByLayer, ByBlock | Kalınlık (M †); ByLayer, ByBlock (C †: kept, as the courses) |
| Annotation | Dimension (object, act) | Ölçü, Ölçülendirme (C 2, 3) |
|  | Linear, Aligned, Angular, Radius, Diameter, Baseline, Continue | Doğrusal (C † 3, «düz» 2), Hizalı, Açısal, Yarıçap, Çap (C 2); Ortak başlangıç (C † 2: never «Paralel», the snap's); Zincirleme (C 2) |
|  | Dimension style, Text style, Leader, Multileader | Ölçülendirme stili, Yazı stili (C 2); Kılavuz çizgi (C †), Çoklu kılavuz (L) |
|  | extension line, dimension line, arrowhead, dimension text | ölçü bağlama çizgisi (C † 2: «uzantı çizgisi» competes), ölçü çizgisi, ölçü oku, ölçü yazısı (C 2, 3) |
| General | object, selection, base point, grip | nesne, seçim (C); temel nokta (L †); tutamaç (M †: the courses say «grip») |
|  | Undo, Redo, Open, Save, Save as, New, Help, Cancel, Close | Geri al (C), Yinele (M †: the courses' «İleri al»), Aç, Kaydet, Farklı kaydet, Yeni, Yardım, İptal, Kapat (C, M) |
|  | Zoom, Pan, Regen, Units | Yakınlaştır, Kaydır, Yenile (M †: the courses keep ZOOM, PAN, REGEN), Birimler (C) |
|  | command line, prompt, option, alias | komut satırı (C), istem (M, Windows' «komut istemi»), seçenek, kısayol (C) |
|  | WCS, UCS; absolute, relative, polar | Dünya koordinat sistemi (WCS), Kullanıcı koordinat sistemi (UCS) (C): the abbreviations kept; mutlak (C), göreceli (C † 1, 3: «ardışık» 2), kutupsal (M †: «polar» and «açısal» compete) |
| Exercises' layers | Outline, Centre, Hidden, Dimensions | Kalın çizgi, Eksen çizgisi, Kesik çizgi, Ölçüler (C: the Turkish Standard's line names, 1, 2) |

AutoCAD's own dialogs that MellowCAD does not have keep their English names in prose (Drafting
Settings, Enhanced Attribute Editor), as the courses write them.

The Loft Settings dialog (LOFT's Settings, 13/12/2026) is ours (†) throughout, with no AutoCAD in
the language: English's labels (acadres 33662, 33771–33774, 9018, 9020) worded with the terms above
— «Loft ayarları», «Regle», «Yumuşak uydurma», «Şuna dik:», «Kalıp çekme açıları», «Yüzeyi veya
katıyı kapat».

## Register

Formal, as Turkish Windows and the MEGEP modules write it: the plural imperative without a pronoun
(«Tıklayın», «Yazın», «Seçin»), «siz» where a pronoun is needed; buttons the short imperative of
Windows (Kaydet, Sil, Taşı). Sentence case; Turkish capitals (`i` → `İ`, `ı` → `I`), which a
palette's title bar takes too: its `uppercase` runs under the page's `lang`. Commands by their
global name in capitals, «OFFSET komutu», a suffix after an apostrophe in vowel harmony with the
name read aloud in English («OFFSET'i», «LINE'ı», «DXF'i», «AutoCAD'de»); a key with «tuşu»
(«Enter tuşuna basın»). TDK spelling; quotes “…”. Technical values keep the period for decimals
(Turkish writes a comma, and the courses warn that AutoCAD takes the point: «Ondalıklı sayılarda
virgül yerine nokta yazılır»).

## Search texts

Google's suggestions (`hl=tr`, `gl=tr`), 105 seeds (09/12/2026), and the visibility audit (Turkey
122 on its index, Spain = 100).

- **The generic terms**: «online cad», «online cad çizim», «ücretsiz cad programları», «online
  çizim programı ücretsiz», «online teknik çizim programı», «autocad alternatifi ücretsiz
  programlar».
- **A command**: «autocad offset komutu ne işe yarar», «autocad trim komutu nasıl kullanılır»,
  «autocad fillet komutu nedir», «autocad trim çalışmıyor»: the English name, «komutu» and the
  question.
- **The command list**: «autocad komutları ve anlamları», «autocad komutları türkçe anlamları»,
  «autocad kısayolları», «autocad komut listesi».
- **Practice**: «autocad çizim örnekleri» (2d, 3d, pdf, kolay, başlangıç), «autocad alıştırma
  çizimleri», «autocad makine parçası çizimleri».
- **DXF**: «dxf dosyası açma online», «dxf dosyası nasıl açılır», «dxf görüntüleyici online», «dxf
  düzenleme online».
- **The guides**: «autocad kat planı çizimi», «autocad koordinat sistemi», «autocad 2d çizimi 3d ye
  çevirme», «autocad kısayol tuşları», «autocad lt ve autocad farkı».

## Script and font

`latin-ext`. `ç ö ü` are Latin-1 and `ı` (U+0131) is in Inter's latin subset too; `Ğ ğ İ Ş ş` are
Latin Extended-A, which `next/font` would fetch from Inter's and Geist Mono's Latin Extended files
(85 and 14.7 KB). The letters' face Polish, Czech and Hungarian use gains the five
(`assets/fonts/README.md`): Inter 8,180 → 9,244 bytes, Geist Mono 5,480 → 6,448, the card's 4,508
→ 5,160 and 3,380 → 3,988; the cut without them reproduces the committed files byte for byte. WHY
not a face of its own (3,052 and 2,624 bytes): two more `@font-face` rules in the CSS every landing
loads, where `/fr` is some 1 KB under its 250 KiB. «Türkçe» has no letter outside latin, so no
other landing changes its fonts.

## Plurals, length and input

CLDR `tr`: `one` and `other`; a noun after a numeral is singular («3 nesne»), so both forms read
alike. Turkish runs some 20–35 % longer than English. Turkish Q and F layouts send latin letters,
nothing composed; a Ctrl shortcut is read by its physical key (`shortcutKey`), so Ctrl with the Q
layout's `ı` key is `KeyI`.

## Going live

On 10/12/2026, from a production build (`vercel build`, offline; every page a file but `/mcp`):

- **The landing's first load**, Brotli q11 of every response until the network is idle, in bytes,
  before → after Turkish went live: `/` 253,113 → 253,103, `/es` 254,580 → 254,621, `/pt-br`
  254,810 → 254,934, `/ar` 278,113 → 278,057, `/fr` 255,320 → 255,479 (521 under 250 KiB, the
  tightest: the next live language needs a cut), `/it` 254,689 → 254,560, `/de` 254,980 →
  254,794, `/ru` 288,211 → 288,185, `/pl` 271,313 → 271,338, `/cs` 271,251 → 271,325, `/hu`
  271,666 → 271,657, `/ja` 255,231 → 255,316, `/ko` 255,146 → 255,131, `/zh-cn` 254,235 →
  254,354, `/zh-tw` 254,548 → 254,472, `/vi` 273,067 → 273,067, `/id` 254,057 → 254,085; `/tr`
  270,604 → 270,626, with the letters' two faces, under the 275 KiB of a page with a script's font.
  No cut was needed. «Türkçe» in the language links takes Inter's latin face: no other landing
  fetches the letters' faces.
- **The rest**: the search index `/tr/search-index.json` 6.2 MB, no file near Vercel's 20 MB;
  the editor's and the engine's catalogs reach `/tr/draw` only; `hreflang="tr"` on every page
  with a Turkish twin, `/tr` in the sitemap, no `noindex`.
- **The browser** (Chrome, 1280×720): every ribbon tab, the Layer Properties Manager, Properties,
  Drawing Units, the Dimension Style Manager and Text Style: nothing cut; the palettes' title bars
  in Turkish capitals («KATMAN ÖZELLİKLERİ YÖNETİCİSİ»). At 360 px the header's button broke onto
  two lines, «Çizmeye başla»: it is one verb now, «Çiz», as every other language's.
- **A model's second reading**, by an agent that had not seen the plan, of the site's catalog, the
  status bar, title bar, palettes, dialogs and the ribbon's labels and 30 tooltips, the engine's
  names, four "Use" pages, fifteen command notes and three exercises: 38 findings, every one
  applied and read again before the commit.

## Review

Nobody who reads Turkish has reviewed it; a model read it a second time on 10/12/2026 (above). It
found «yüzey» (a surface) written for a solid's face, «yüz», across the 3D labels, tooltips and
notes, and the fix took every face in the 3D notes too; ZOOM's «yakınlaştırır» (zooms in) where it
also zooms out; «bırakır» for *drops*, which reads «keeps»; COPYCLIP and COPY both «Kopyala» on one
tab; «çizim stili» for a plot style, «çizdirme stili»; ARRAYPOLAR's fill angle «Dolgu», HATCH's
solid fill; and a dozen sentences with broken grammar or a calque. A native reviewer should look
first at: the † terms and the labels that keep the English tool names; the suffixes after English
names and abbreviations (UCS'nin, read as Turkish letters, against OFFSET'i, read as English);
«Ortak başlangıç» for Baseline and «Yardımcı çizgi» for XLINE; and «görünüm» against
technical drawing's «görünüş» for a view.
