# Thai (`th`)

> **Command language:** `global`, English AutoCAD's. **Status:** `live` since 10/12/2026.
> **Review:** a model's second reading (10/12/2026); none by a native speaker yet.

`/th/draw` is English AutoCAD with its interface in Thai: palettes, menus, tooltips, the status bar
and the language menu speak Thai; the command line, the dynamic input, what is drawn on the canvas
and every technical value are English AutoCAD's. The plan and its research, the demand measured
against Ukrainian and Dutch among them: `docs/plans/th-language.md`.

## How the terms were chosen

No Autodesk source exists: there is no Thai AutoCAD and no Thai help. Each term carries how it was
chosen, as Arabic's and Vietnamese's: **(C)** the word Thai AutoCAD courses, university handouts
and blogs use (the AutoCAD course book of Suranaree University of Technology, chapters 01–12,
read through the Wayback Machine; Thammasat's ME100 handout; Suan Sunandha's and Surindra's
Rajabhat handouts; Kasetsart's drafting standards; the Thai AutoCAD blogs AUTOCAD MAN,
thai-draftman, AutoCad Clubthailand); **(M)** the standard technical or mathematical term (Thai
drafting textbooks, the Royal Society's spelling), or Thai Windows' and Office's word for a generic
one (`เลิกทำ`, `ทำซ้ำ`, `คุณสมบัติ`, `บันทึกเป็น`, `ยกเลิก`); **(L)** worded from the English for
want of any precedent. **†** marks a choice a native review should settle first, mostly where the
courses keep the English word itself or transliterate it.

## Deviations

- **Forced by what does not exist:** there is no Thai AutoCAD — Autodesk ships 14 languages and
  Thai is not one — and whoever drafts in Thailand works in the English one; the courses and the
  searches name every command by its English name and alias («คำสั่ง Offset [O]», «คำสั่ง offset
  autocad»). So Thai's command language is the global one: the same names, aliases, prompts,
  keywords and canvas labels as `/draw` (the engine's Thai catalog holds only `interface`; `WHY` in
  `i18n/engine.ts`).
- **The tools' names:** where the Thai courses keep or transliterate a tool's English name, the
  label does the same — เลเยอร์, ออฟเซต, อาร์เรย์, โพลีไลน์, สไปลน์ as the course book writes them, and
  Extrude, Revolve, Sweep, Loft and Presspull in latin as the 3D courses keep them — and the prose
  explains it once in Thai; a Thai word nobody teaches would be one no Thai AutoCAD user recognises.
- **Typing a command:** the Thai layout (Kedmanee) types Thai letters, with no composition; Thai
  users switch to the English layout with the grave key, in AutoCAD too. `/th/draw` takes what
  arrives, as AutoCAD does, and reads a Ctrl shortcut by its physical key (`shortcutKey`).

## Interface terms

The terms a user meets first, as the catalogs give them; the rest follow the same choices. The
sources above, 9–10/12/2026.

| Area | English | Thai |
| --- | --- | --- |
| Ribbon's tabs | Ribbon; Home, Insert, Annotate, View, 3D Tools | ริบบอน (C) †; หน้าแรก, แทรก, มุมมอง (M); คำอธิบายประกอบ (M); เครื่องมือ 3D (L) — the courses keep «Home» |
| Ribbon's panels | Draw, Modify, Layers, Block, Properties, Utilities, Clipboard | วาด, แก้ไข, เลเยอร์, บล็อก, คุณสมบัติ (C); ยูทิลิตี้ (L); คลิปบอร์ด (M) |
| Object snaps | Endpoint, Midpoint, Center, Intersection, Perpendicular, Tangent, Insertion, Parallel, Nearest, Apparent intersection | จุดปลาย, จุดกึ่งกลาง, จุดศูนย์กลาง, จุดตัด, ตั้งฉาก, จุดสัมผัส, จุดแทรก, ขนาน, จุดใกล้ที่สุด, จุดตัดเสมือน (C) |
|  | Extension, Quadrant, Node | ส่วนต่อขยาย (L); จุดควอดแรนต์, โหนด (C) † |
| Status bar | Object snap; Object snap tracking; Polar tracking | สแนปวัตถุ; เส้นแนวติดตามวัตถุ; เส้นแนวเชิงมุม (C) |
|  | Ortho mode; Grid; Snap mode; Dynamic input | โหมดออร์โธ †; กริด; โหมดสแนป; การป้อนข้อมูลแบบไดนามิก (C) |
|  | Show lineweight; Selection cycling; Model space | แสดงความหนาเส้น (C); วนการเลือก (L); โมเดลสเปซ (C), MODEL as AutoCAD's label |
| Draw | Line, Polyline, Circle, Arc, Ellipse, Rectangle, Polygon, Hatch, Spline | เส้นตรง, โพลีไลน์ †, วงกลม, ส่วนโค้ง, วงรี, สี่เหลี่ยม, รูปหลายเหลี่ยม, แรเงา (C), สไปลน์ † |
|  | Construction line; Region; Wipeout | เส้นช่วยสร้าง (L); รีเจียน, ไวป์เอาต์ † |
| Modify | Move, Copy, Stretch, Rotate, Mirror, Scale | ย้าย, คัดลอก, ยืด, หมุน, กระจกเงา, ปรับสเกล (C) |
|  | Offset, Trim, Extend, Fillet, Chamfer, Explode, Join, Break | ออฟเซต †, ตัดเส้น, ต่อเส้น, ลบมุมโค้ง, ลบมุมตัด, ระเบิด (C); รวมเส้น, แยกเส้น (L) |
|  | Array (Rectangular, Polar, Path) | อาร์เรย์ † แบบสี่เหลี่ยม (L), แบบวงกลม (C), ตามเส้นทาง (L) |
| 3D | Box, Cylinder, Cone, Sphere, Torus, Wedge, Pyramid | กล่อง (L), ทรงกระบอก, ทรงกรวย, ทรงกลม, ทอรัส, ลิ่ม, พีระมิด (M) |
|  | Extrude, Revolve, Sweep, Loft, Presspull | kept in latin, as the Thai 3D courses keep them † |
|  | Union, Subtract, Intersect; Section; Slice | รวม, ลบออก (C), ส่วนร่วม (M); หน้าตัด (M); ผ่า (L) |
|  | Visual styles: Wireframe, Hidden, Realistic, Conceptual, Shaded | โครงลวด (C); ซ่อนเส้น, สมจริง, เชิงแนวคิด (L); ลงเงา (L), apart from Hatch's แรเงา |
| Properties | Color, Layer, Linetype, Lineweight, ByLayer, ByBlock | สี, เลเยอร์, ชนิดเส้น, ความหนาเส้น (C); ByLayer and ByBlock kept, as the courses keep them † |
| Annotation | Dimension; Linear, Aligned, Radius, Diameter, Baseline, Continue | บอกขนาด (C); เชิงเส้น (M, apart from Line's เส้นตรง), ตามแนวเอียง, รัศมี (C), เส้นผ่านศูนย์กลาง (M: the courses write «เส้นผ่าศูนย์กลาง»), เส้นฐาน, ต่อเนื่อง (C) |
|  | Dimension style, Text style, Leader; extension line | รูปแบบเส้นบอกขนาด, รูปแบบตัวอักษร, เส้นชี้ (C); เส้นช่วยบอกขนาด (M) |
| General | object; base point; grip; prompt; option | วัตถุ, จุดฐาน (C); จุดจับ (L, never «กริป», a near-homophone of Grid's «กริด»); พร้อมท์ (M, Windows' «พร้อมท์คำสั่ง»); ตัวเลือก (C) |
|  | Undo, Redo, Cancel, Properties, Open, Save, Save As, Help, Close | เลิกทำ, ทำซ้ำ, ยกเลิก, คุณสมบัติ, เปิด, บันทึก, บันทึกเป็น, วิธีใช้, ปิด (M): never the courses' «ยกเลิก» for Undo, which is Cancel's |
|  | drawing; drafting | ภาพวาด (the file, the model); งานเขียนแบบ (the craft) (C) |
|  | Coordinates: absolute, relative, polar | พิกัดสัมบูรณ์, พิกัดสัมพัทธ์, พิกัดเชิงมุม (C; the maths term พิกัดเชิงขั้ว at most in a gloss) |
| Objects' words | dimension (the object); hatch pattern; segment; block reference; array item, level; precision; ray; Match Properties; justification | เส้นบอกขนาด (การบอกขนาด only for the act); ลวดลายแรเงา; ช่วงเส้น, ช่วง for short; การอ้างอิงบล็อก; รายการ, ระดับ; ความแม่นยำ; เส้นรังสี; คัดลอกคุณสมบัติ; การจัดแนว (L), one word each across the catalogs and the notes |
| Exercises' layers | Outline, Centre, Hidden, Dimensions | เส้นขอบรูป, เส้นศูนย์กลาง, เส้นประ, เส้นบอกขนาด (M: the drafting textbooks' line names) |

AutoCAD's own dialogs that MellowCAD does not have keep their English names in prose, as the
courses write them: whoever reads them has the English AutoCAD.

The Loft Settings dialog (LOFT's Settings, 13/12/2026) is ours (†) throughout, with no AutoCAD in
the language: English's labels (acadres 33662, 33771–33774, 9018, 9020) worded with the terms above
— «การตั้งค่า Loft», «แบบเส้นตรง», «พอดีแบบเรียบ», «ตั้งฉากกับ:», «มุมเอียง»,
«ปิดพื้นผิวหรือทรงตัน».

## Register

Polite and plain, as Thai Windows and the courses write it: labels and steps as bare verbs without
a pronoun («คลิก», «พิมพ์», «เลือก»), «คุณ» on the landing and the "Use" pages only where a pronoun
is needed, never the particles ครับ or ค่ะ. Commands by their global name in capitals, «คำสั่ง
OFFSET», what it does in Thai at a first mention; an alias is a «คีย์ลัด», as the searches type it;
keys as `Enter`, `Esc`, `Ctrl+Z`.

**Typography.** No full stop: a sentence ends with a space or the paragraph. Lists by spaces and
«และ», commas only between latin items; a colon after a label; quotes “…”. A space between a Thai
word and a latin one or a number. Precomposed ำ (U+0E33), never ํ + า; NFC everywhere. Latin digits
and the period for decimals; dates as `Intl` gives them, in the Buddhist Era (`9 ธันวาคม 2569`), as
Thai readers write them. 2D and 3D in latin, as Thailand types them in its searches.

## Search texts

Google's suggestions (`hl=th`, `gl=th`), 99 seeds (9/12/2026), and the visibility audit (Thailand
133 on its index; «autocad ฟรี» 34 on its worldwide scale): `docs/plans/th-language.md`.

- **The generic terms**: «เขียนแบบออนไลน์» (ฟรี, 2d, 3d), «autocad ออนไลน์ ฟรี», «โปรแกรมเขียนแบบ
  ออนไลน์ ฟรี», «cad ออนไลน์».
- **A command**: «คำสั่ง offset autocad», «คำสั่ง fillet ใน autocad», «คำสั่ง chamfer
  ใช้สำหรับอะไร»: the English name, and what it is for.
- **The command list**: «คำสั่ง autocad ทั้งหมด», «คำสั่งพื้นฐาน autocad», «คีย์ลัด autocad ทั้งหมด».
- **Practice**: «แบบฝึกหัด autocad 2d», «ฝึกเขียนแบบ autocad».
- **DXF**: «เปิดไฟล์ dxf ออนไลน์», «dxf คือไฟล์อะไร».
- **The guides**: «เขียนแปลนบ้าน autocad», «พิกัด autocad», «autocad 3d เบื้องต้น», «คีย์ลัด autocad».

## Script and font

Thai is a script of its own, with marks stacked above and below the line, and Inter and Geist Mono
have none of it. Its face is **Anuphan** (Cadson Demak, SIL OFL 1.1), Google Fonts' `thai` subset
of its variable face, 18,924 bytes for every weight, by `next/font` in both root layouts with
`preload: false`, behind Inter and Geist Mono and before their fallbacks (`SCRIPT`'s `thai`,
`scriptFontStack`). WHY that one: it is the one Thai face that keeps `/th` inside the 275 KiB of a
landing with a script's font — Noto Sans Thai's subset is 26,924 bytes, and `/ar`, with Readex Pro's
22,864, was already 277,730; a static family (IBM Plex Sans Thai, Sarabun) costs three files for the
site's three weights. «ไทย» in another page's language links needs no rule: Inter has no Thai file
to fetch, and the system's Thai face draws it.

**Line breaking**: Thai writes no space between words, and Chrome, Firefox and Safari break it by
their own dictionaries: nothing to load. `:lang(th)` takes no tracking (it parts a mark from its
letter) and the taller lines of CJK's on the landing; in the editor, both roles take a 20 px line,
as Arabic's: Anuphan reaches 13.3 px above the baseline and 4.5 below at 12 px.

**The share card** breaks a Thai line by `Intl.Segmenter`, which Node does with ICU's Thai
dictionary, but Satori positions no marks (no GPOS `mark` or `mkmk`): a tone mark over an upper
vowel was drawn inside it («ที่นี่» as «ทีนี») in each of twelve Thai faces tried. Anuphan draws
those forms as glyphs of their own, which only its GPOS chooses; the card's face
(`anuphan-thai-card-600.otf`, `scripts/fonts/thai-card.ts`) gives each a code point of the
Combining Diacritical Marks Extended block, and `thaiCardText` puts it in place before Satori sees
the text: a raised tone mark over an upper vowel, a mark moved off the stem of ป ฝ ฟ ฬ, nikhahit
and the mark as one before ำ. Those code points are `Extend` characters, so the segmenter keeps a
syllable whole, where private-use ones split it. Its Thai dictionary sees only Thai letters,
though: around such a mark it joins words, or breaks one where the dictionary would not
(`คำสั่งทั้งหมด`), so a longer line of the card's copy may find no place to wrap, or one inside a
word. Today's copy wraps as it should; a new one is looked at on its card.

## Plurals

`Intl.PluralRules("th")` has only `other`: a count changes no word.

## Going live

On 10/12/2026, with Turkish live before it, from a production build (`vercel build`, offline; every
page `○` or `●` but `/mcp`):

- **The landing's first load**, Brotli q11 of every response until the network is idle, in bytes,
  Thai live: `/` 252,962, `/es` 254,479, `/pt-br` 254,707, `/ar` 277,914, `/fr` 255,274 (726 under
  250 KiB), `/it` 254,418, `/de` 254,740, `/ru` 288,054, `/pl` 271,154, `/cs` 271,177, `/hu`
  271,456, `/ja` 255,083, `/ko` 254,859, `/zh-cn` 254,105, `/zh-tw` 254,366, `/vi` 272,817, `/id`
  253,886, `/tr` 270,458; `/th` 274,378, with Anuphan's 18,949 bytes, 7,222 under the 275 KiB of a
  page with a script's font. `/th` and `/th/draw` fetch Anuphan, and no other page does.
- **`/fr` was 392 bytes under its 250 KiB with Thai live** (521 with Turkish alone). **The cuts**,
  none seen, each one class list per command in the HTML and again in the payload: the commands
  board's and the solids section's link to a command's page is one utility, `cap-link`, and the
  keys of the solids and drafting sections another, `key-chip` (some 220 bytes); the key cap styles
  its key and its name by place, where each had a class (some 120); and the board hides what a phone
  does not show by one rule on its list, `nth-child(n+9)`, where each command carried `max-md:hidden`.
- **The browser** (Chrome): the landing at 360 px, nothing wider than the screen, eight commands a
  group; the editor at 1280×720, every ribbon tab, nothing cut, the Thai roles on their 20 px line;
  the share cards with every tone mark in its place.
- **A model's second reading**, by an agent that had not seen the plan, of the site's catalog, the
  ribbon, status bar and dialogs, the engine's names, four "Use" pages, fifteen command notes and
  three exercises, every change read again before the commit.

## Review

Nobody who reads Thai has reviewed it; a model read it a second time on 10/12/2026 (above). It fixed
what changed the meaning — the polar array's Fill angle «เติม» (a colour fill) for «ครอบคลุม»,
its angle between items «ระยะห่าง» (a distance) for «ระหว่าง», `*VARIES*` «หลากหลาย» (diverse) for
«ต่างกัน», HATCH's objects on a layer that is off «not counted» for «not seen», TTR's circles
«compatible» for «possible» — and some twenty literal turns. A native reviewer should look first
at: the † terms and the labels that keep or transliterate the English tool names; «ของมัน» (its),
some hundred times in the command notes, informal in technical Thai; Multileader's «เส้นชี้หลายเส้น»
(several leaders); ZOOM Window's «หน้าต่าง», a window on the screen; the landing's FAQ, which ends
its questions with «?» where the pages do not.
