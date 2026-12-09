# Thai (`th`) — plan

The fourth language Autodesk does not ship, after Arabic, Vietnamese and Indonesian: `th` from
nothing to `live` at `/th`, through skill `add-language`, as a session of the visibility plan
(`docs/next-seo.md`, L8). The owner asked for the next language by demand among Thai, Ukrainian and
Dutch (9/12/2026), Persian waiting on the owner's decision about Iran and Turkish taken by another
session at the same time. Vietnamese is the case it follows
(`docs/plans/vi-language.md`), plus a script of its own. Once docs/i18n/th.md exists it holds the
language's words, sources and review, and this plan shrinks to a summary.

## Why Thai: the demand, measured on 9/12/2026

The visibility audit's method (`~/seo-data/audit-2026-11-05/languages.md`, §0 and B.2): Google's
suggestions per language and country, the audit's volume index, and Search Console. Today's raw data:
`~/seo-data/raw-2026-12-09/` (`lang-demand/autocomplete.jsonl`, `autocomplete-th-2.jsonl`, and the
16-month performance export `gsc-performance-16m/`).

| | Thai (`hl=th`, `gl=th`) | Ukrainian (`hl=uk`, `gl=ua`) | Dutch (`hl=nl`, `gl=nl` and `be`) |
| --- | --- | --- | --- |
| Seeds answered | 37 of 39 | 25 of 32 | 30 of 31 (each country) |
| Distinct suggestions | 227 | 123 | 215 (NL), 216 (BE) |
| In the language | **208** | **32**; the rest Russian («уроки автокада для начинающих», «автокад скачать», «dxf файлы для лазерной резки») | 117, generic ones: «tekenprogramma online», «dxf bestand openen» |
| AutoCAD's commands | «คำสั่ง autocad ทั้งหมด / pdf / พื้นฐาน», «คีย์ลัด autocad ทั้งหมด», and per command «คำสั่ง offset autocad», «คำสั่ง fillet ใน autocad», trim, hatch, array, chamfer, mirror, stretch, explode, dimension: each with «… ใช้สำหรับ» (what it is for) | «команди автокад» alone; no command | «autocad commando lijst»; a command's suggestions come back in English («autocad offset not working») |
| Exercises | «แบบฝึกหัด autocad 2d / pdf / 3d», «ฝึกเขียนแบบ autocad» | «завдання автокад» alone; «вправи» nothing | «autocad oefeningen (pdf, 2d, basis)» |
| DXF | «เปิดไฟล์ dxf ออนไลน์», «dxf คือไฟล์อะไร», «แปลงไฟล์ dxf เป็น dwg / pdf» | «відкрити dxf онлайн»; most DXF suggestions Russian | «dxf bestand openen online», «dxf viewer online» |
| Online drafting | «เขียนแบบออนไลน์ ฟรี / 2d / 3d», «autocad ออนไลน์ ฟรี», «โปรแกรมเขียนแบบ ออนไลน์ ฟรี» | «креслення онлайн безкоштовно» (Ukrainian), «автокад онлайн бесплатно чертить» (Russian) | «2d tekenprogramma gratis online», «autocad online gratis» |
| Audit's volume index (Spain = 100) | Thailand **133** | Ukraine 35, 53 % of it Cyrillic, much in Russian | Netherlands 21 (Belgium not measured); «Dutch modifiers ≈ 0» |
| Search Console, 16 months | Thailand 284 impressions, 6 clicks | Ukraine **1,733** impressions, 22 clicks | Netherlands 663 and 5, Belgium 611 and 2 |
| Queries in the language (GSC, top 1,000) | none | none: Ukraine's are Russian queries, served by `/ru` | none |

**Thai.** The largest demand of the three that no language of the site serves: every intent has
Thai suggestions, the commands most of all, and Thailand's index is 3.8 times Ukraine's and 6 times
the Netherlands'. Its Search Console figure is small because nothing is in Thai yet. **Ukrainian**
has more impressions today, but they are Russian queries `/ru` already answers, and Ukraine's own
suggestions are mostly Russian: a Ukrainian site would compete with `/ru` for the same searchers.
**Dutch** searches its commands in English (the audit's «search in English», confirmed: a command's
suggestions come back English), and its in-language demand is generic drafting and DXF.

## The type: `global`, as Arabic, Vietnamese and Indonesian

- **Autodesk ships no AutoCAD in Thai**: AutoCAD 2027's 14 cultures (`CULTURES`,
  `scripts/research/tables.mjs`) hold no `th-TH`, its help has no Thai folder
  (`help.autodesk.com/cloudhelp/2027/THA/…` answers 404 on 9/12/2026, as in the audit's
  `languages-autodesk-help-2027.csv`), and Autodesk's blog lists AutoCAD's 14 help languages
  without Thai. Whoever drafts in Thailand works in English AutoCAD: the searches name every
  command by its English name («คำสั่ง offset autocad», «คำสั่ง chamfer ใช้สำหรับอะไร»), beside a
  few Thai descriptions of what it does («คำสั่งตัดเส้น», «คำสั่งต่อเส้น», «คำสั่งลบมุม»,
  «คำสั่งหาพื้นที่», «บอกขนาด»).
- So the command language is the global one: the engine's Thai catalog holds only `interface`,
  and `/th/draw` types and prints what `/draw` does. No console, nothing to install.
- **No Autodesk source for the interface's words.** Marked as Vietnamese's: **(C)** the word Thai
  AutoCAD courses, university handouts and blogs use; **(M)** the standard technical term (the
  Royal Society's technical dictionaries), or Thai Windows' and Office's word for a generic one
  (เลิกทำ Undo, ทำซ้ำ Redo, คุณสมบัติ Properties, บันทึกเป็น Save As); **(L)** worded from the
  English for want of any precedent; **†** where the courses keep the English word (Layer, Offset,
  Trim, Fillet, Hatch, Object Snap and most tool names stay English in them, sometimes transliterated
  as เลเยอร์): a label keeps the English name there rather than a word nobody teaches.

## The research, item by item

1. **AutoCAD and its pack**: none, above.
2. **`acad.pgp`**: English's: the language types the global aliases.
3. **The keywords' format**: English's, as `/draw`.
4. **Fonts.** Thai is a script of its own (U+0E00–0E7F, with marks above and below the line); Inter
   and Geist Mono have none of it. A face on its own pages, as Arabic's Readex Pro (`SCRIPT`
   `thai`, `scriptFontStack`). Measured (Google Fonts' `thai` subsets, WOFF2, 9/12/2026): Noto Sans
   Thai variable 26,924 bytes, Noto Sans Thai Looped 29,600, **Anuphan variable (100–700)
   18,924**, IBM Plex Sans Thai 11,700–11,900 per static weight, Sarabun some 9,870 per weight; the
   site sets 400, 500 and 600, so a static family costs three files (some 30–35 KB). Against the
   budget, a script's font may take the landing to 275 KiB (281,600 bytes): `/ar` was 277,730
   with Readex Pro's 22,864 bytes and `/id` 253,752 on 3/12/2026, so `/th` comes to some 253.7 K +
   the face + Thai's text (three UTF-8 bytes a letter, against Arabic's two): **about 282.6 K with
   Noto Sans Thai, over the budget, and about 274.6 K with Anuphan**, inside it. **Anuphan**
   (Cadson Demak, SIL OFL 1.1; loopless, the modern Thai sans of interfaces, as Noto Sans Thai), by
   `next/font/google` (`subsets: ["thai"]`, `preload: false`) in both root layouts: the one face
   that fits. Measured again on the draft's build; if it still does not fit, the system's faces
   (Leelawadee UI, Thonburi, Noto Sans Thai: 0 bytes) as CJK's. `/th/draw` fetches the same file
   once (18,924 bytes); no other page does: no other page's font stack names it, and «ไทย» in their
   language links falls to the system's Thai face, as Inter has no Thai subset to fetch.
   **Line breaking**: Thai writes no space between words. Chrome, Firefox and Safari break it by
   their own dictionaries, so the pages need nothing (a JavaScript segmenter and its dictionary
   would be hundreds of KB: rejected). The share card's Satori breaks by `Intl.Segmenter` (word
   granularity), which Node's ICU does by its Thai dictionary («เขียน|แบบ|ออนไลน์|ฟรี»): checked
   in a render. **The card's marks**: Satori (and opentype.js 2.0 under it) applies no GPOS
   mark-to-mark, so a tone mark over an upper vowel is drawn inside it («ที่นี่» drawn «ทีนี»,
   «ปิ่น» «ปิน») in all twelve Thai faces tried (Anuphan, Noto Sans Thai and its Looped, IBM Plex
   Sans Thai, Sarabun, Kanit, Prompt, Mitr, Krub, Niramit, Bai Jamjuree, Chakra Petch), none of which
   has the old private-use forms. So the card's face is Anuphan 600 cut to the card's characters
   (`Og.tagline`, `Og.drawTitle`, `Hero.tagline`, held by `lib/og.test.ts` as CJK's), with a
   raised copy of each tone mark (and thanthakhat) in the private-use area, which `lib/og.tsx`
   puts in place of a mark that follows an upper vowel before Satori sees the text.
5. **Plurals**: `Intl.PluralRules("th")` has only `other`. Numbers keep latin digits
   (`Intl.NumberFormat("th")`); dates are the Buddhist Era (`9 ธันวาคม 2569`), as Thai readers and
   Thai sites write them: left to `Intl`.
6. **Length**: Thai runs about as wide as English or narrower (no spaces, compact letters), but its
   marks stack above and below the line: what may clip is height, not width — a fixed-height row,
   `leading-none`, a tight button. Measured in the browser as Vietnamese's: the ribbon at 1280, the
   status bar, the palettes, the landing at 360 px; and no letter-spacing on Thai text (tracking
   pulls a mark off its letter's cluster in some renderers): `:lang(th)` sets it normal where a
   utility spaces letters.
7. **Input**: the Kedmanee layout types Thai letters directly, with no composition. A Ctrl shortcut
   is read by its physical key, as for every layout that is not latin (`CadEngine`'s
   `shortcutKey`); typed text is taken as typed, so `LINE` on the Thai layout is an unknown
   command, as in AutoCAD (Thai users switch layouts with the grave key). Nothing to do.
8. **Spelling and punctuation**: Thai has no full stop; a sentence ends with a space, and lists
   are joined by spaces and «และ». Precomposed ำ (U+0E33), never ํา: Google's suggestions print the
   decomposed form, but Thai keyboards and the dictionaries type ำ, and Google matches both. Every
   catalog NFC (`i18n/normalization.test.ts`), which leaves ำ as it is.

## Search texts

Google's suggestions (`hl=th`, `gl=th`), 99 seeds (9/12/2026), and the visibility audit (Thailand
133 on its index; «autocad ฟรี» 34 on the audit's worldwide scale).

- **The generic terms**: «เขียนแบบออนไลน์» (ฟรี, 2d, 3d), «autocad ออนไลน์ ฟรี», «โปรแกรมเขียนแบบ
  ออนไลน์ ฟรี», «โปรแกรมเขียนแบบ ฟรี», «cad ออนไลน์» (เปิด, ดู, แก้ไข, เขียน), «autocad ฟรี»,
  «โปรแกรม autocad ออนไลน์». «autocad web» is Autodesk's.
- **A command**: «คำสั่ง offset autocad», «คำสั่ง fillet ใน autocad», «คำสั่ง trim autocad»,
  «คำสั่ง chamfer ใช้สำหรับอะไร», «การใช้คำสั่ง stretch autocad», «คำสั่ง explode ใช้ทำอะไร»: the
  English name, and the question «ใช้สำหรับ / ใช้ทำอะไร» (what it is for), as Indonesian's. Titles:
  «คำสั่ง OFFSET ใน AutoCAD: วิธีใช้», metaTitle «คำสั่ง OFFSET (O) AutoCAD ใช้สำหรับอะไร».
- **The command list**: «คำสั่ง autocad ทั้งหมด» (pdf, พื้นฐาน), «คำสั่งพื้นฐาน autocad», «คีย์ลัด
  autocad ทั้งหมด» (pdf).
- **Practice**: «แบบฝึกหัด autocad 2d» (pdf, 3d), «ฝึกเขียนแบบ autocad», «ฝึก autocad เบื้องต้น»,
  «เขียนแบบ autocad 2d».
- **DXF**: «เปิดไฟล์ dxf ออนไลน์», «dxf คือไฟล์อะไร», «ไฟล์ dxf คือ», «โปรแกรมเปิดไฟล์ dxf»,
  «แปลงไฟล์ dxf».
- **The guides**: «เขียนแปลนบ้าน autocad», «แปลนบ้าน autocad» (2 ชั้น): the floor plan; «พิกัด
  autocad», «ระบบพิกัด autocad»: coordinates; «autocad 3d เบื้องต้น», «เขียน autocad 3d»: 2D to 3D;
  «คีย์ลัด autocad»: shortcuts; «autocad lt ต่างกับ autocad อย่างไร»: the differences page.
- **Thai's own words** beside the English names, for the notes' prose: ตัดเส้น (trim), ต่อเส้น (to
  join or extend lines), ลบมุม (a chamfer or fillet), หาพื้นที่ (area), วัดระยะ (distance), บอกขนาด
  (dimension), พิกัด (coordinates), แปลน (plan), เขียนแบบ (drafting).

## Register

Polite and plain, as Thai Windows and the courses write it: imperatives without a pronoun («คลิก»,
«พิมพ์», «เลือก»), «คุณ» where a pronoun is needed, no particles (ครับ, ค่ะ). Commands by their
global name in capitals, «คำสั่ง OFFSET»; keys as `Enter`, `Esc`, `Ctrl+Z`. A space between a Thai
word and a latin one or a number. Technical values keep the period for decimals.

## Phases and commits

1. **Plan** (`docs: Thai plan`): this file, and L8's line in `docs/next-seo.md`.
2. **Draft** (`feat(i18n): Thai as a draft at /th`): phases 1–3 and 5 — registration (`global`,
   `th_TH`, «ไทย», script `thai`, `/th`); the three catalogs, the "Use" pages, the 104 command notes
   and the 12 exercises (agents on one brief and the glossary, then one consistency pass); the
   differences page's section in every language; the face (Anuphan in both layouts, `:lang(th)`
   rules), and the card's face with its raised marks and their test. Measured on a build: `/th`
   against 275 KiB, and every other landing against its own.
3. **Live** (`feat(i18n): Thai goes live`): the browser pass (marks clipped, the ribbon, the
   palettes, the landing at 360 px), a model's second reading, measured again with Turkish if it
   lands first (each live language adds some 100 bytes to every landing; `/fr` is the tightest),
   `live`, `docs/i18n/README.md`'s row.

## Unverified

Every interface term (no Autodesk source: each marked in docs/i18n/th.md), the labels that keep
the English command name (†), the whole site copy until a native reader reviews it, and Thai
typing in the command line on a real Kedmanee layout (no composition expected).
