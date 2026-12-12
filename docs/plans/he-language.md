# Hebrew (`he`) — plan

The fifth language Autodesk does not ship, after Arabic, Vietnamese, Indonesian and Thai, and the
second written right to left: `he` from nothing to `live` at `/he`, through skill `add-language`, as
a session of the visibility plan (`docs/next-seo.md`, L8). The owner asked on 12/12/2026 for the next
language by demand, measuring at least Romanian, Greek, Hebrew, Hindi, Malay and Swedish and any
other with signals in Search Console; Persian waits on the owner's decision about Iran, and
Ukrainian and Dutch were measured on 9/12 and found weak (`docs/plans/th-language.md`). Arabic is
the case it follows for direction (`docs/i18n/ar.md`), Thai for a face of its own. Once
docs/i18n/he.md exists it holds the language's words, sources and review, and this plan shrinks to
a summary.

## Why Hebrew: the demand, measured on 12/12/2026

The visibility audit's method (`~/seo-data/audit-2026-11-05/languages.md`, §0 and B.2), as Thai's
on 9/12: Google's suggestions per language and country (`hl`, `gl`, one request per seed), the
audit's volume index and its Trends shares, and Search Console. Raw data:
`~/seo-data/raw-2026-12-12/` (`lang-demand/autocomplete.jsonl`, 12 languages and 309 seeds,
`autocomplete-he-2.jsonl`, 69 more for Hebrew's titles, the scripts that read them, and the
3-month performance export `gsc-performance-3m/`). A suggestion is "in the language" when it is
written in its script, or for a latin one holds a word of it (the regular expressions are in
`classify.py`); intents by `intents.py`. Bing's keyword research was tried for absolute volumes and
refused: its session had expired.

| Language (`hl`, `gl`) | Seeds answered | Distinct | In the language | Commands | DXF | How-to | Index (Spain = 100) | Search Console, 3 months |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Hebrew** (`he`, `il`) | 22 of 29 | 191 | **177** | 6 | 15 | 17 | Israel 15; **«אוטוקאד» 15 % of AutoCAD searches** | Israel 258 impr., 6 clicks; **«רשימת פקודות אוטוקאד» 27 impr.** |
| Greek (`el`, `gr`; `cy`) | 27 of 29 | 224 | 140 (139) | 11 | 13 | 15 | Greece 16; «εντολές autocad» 0.12 against «autocad» 66 | Greece 346, 5 |
| Swedish (`sv`, `se`) | 25 of 28 | 260 | 124 | 3 | 7 | 1 | Sweden 8; every Swedish modifier ≤ 0.2 | Sweden 510, 7 |
| Malay (`ms`, `my`) | 20 of 26 | 208 | 110 | 5 | 1 | 10 | Malaysia 96; «autocad percuma» 0, «autocad free» 3.98 | Malaysia 599, 5 |
| Bulgarian (`bg`, `bg`) | 18 of 21 | 152 | 96 | 5 | 15 | 0 | — | Bulgaria 152, 10 |
| Romanian (`ro`, `ro`; `md`) | 29 of 34 | 220 | 84 (82) | **14** | 9 | 0 | Romania 30; «comenzi autocad» 0, «program cad gratuit» 0.13 | Romania 318, 14 |
| Serbian (`sr`, `rs`) | 15 of 17 | 128 | 82 | 7 | 1 | 2 | — | Serbia 162, 5 |
| Slovak (`sk`, `sk`) | 16 of 16 | 130 | 64 | 2 | 3 | 1 | — | Slovakia 257, 3 |
| Hindi (`hi`, `in`) | 26 of 26 | 261 | 24 Devanagari, 84 Hinglish | 2 | 0 | 0 | India 1735; «autocad in hindi» 0.46, Devanagari ≈ 0 | India 4,324, 163 |
| Bengali (`bn`, `bd`) | 15 of 17 | 195 | 30 Bengali, 31 romanised | 0 | 0 | 0 | Bangladesh 140; «autocad free» 9.73 | Bangladesh 477, 27 |
| Urdu (`ur`, `pk`) | 10 of 10 | 79 | 11 Urdu, 23 romanised | 0 | 0 | 0 | Pakistan 223; Urdu 0 | Pakistan 618, 3 |
| Filipino (`tl`, `ph`) | 10 of 11 | 96 | 19 | 0 | 0 | 0 | Philippines 309; «autocad tagalog» 0 | Philippines 2,898, 16 |

**Hebrew.** The most suggestions in the language (6.1 per seed, where Thai's were 5.3), over every
intent: drafting software («תוכנת שרטוט חינמית אונליין», «שרטוט דירה אונליין»), courses, DXF
(«פתיחת קובץ dxf», «המרת קובץ dxf ל dwg»), how-tos («איך מודדים שטח באוטוקאד»), and the commands
(«פקודות חשובות אוטוקאד», «קיצורי פקודות אוטוקאד», «פקודת fillet אוטוקאד», «פקודת scale
אוטוקאד»). Israel's index is small, but a sixth of its AutoCAD searches are typed in Hebrew
(«אוטוקאד» 11.04 against «autocad» 63.88 in the audit's Trends), where Greece's, Romania's,
Sweden's and Malaysia's own modifiers stay at or under 0.2: the others search AutoCAD in English,
which `/` already answers. And it is the one candidate already in Search Console in its own
language: «רשימת פקודות אוטוקאד» (the AutoCAD command list), 27 impressions at position 74, the
English list standing in for a Hebrew one. **Greek** is second (140 suggestions, 11 on commands),
but its in-language searches are a hundredth of Hebrew's share. **Romanian** has the most command
suggestions (14), and nothing in Trends. **Swedish**, **Malay** and **Bulgarian** are generic
drafting (Malay's exercises are largely Indonesian's words, which `/id` serves). **Hindi**,
**Bengali**, **Urdu** and **Filipino** search in English or in latin letters, as the audit found
(§B.3). Search Console's other signals (Kenya, Kazakhstan, Belarus) are English or Russian queries.

## The type: `global`, as Arabic and Thai

- **Autodesk ships no AutoCAD in Hebrew**: AutoCAD 2027's 14 cultures (`CULTURES`,
  `scripts/research/tables.mjs`) hold no `he-IL`, and its help has no Hebrew folder
  (`help.autodesk.com/cloudhelp/2027/HEB/…` answers 404 on 12/12/2026, as in the audit's
  `languages-autodesk-help-2027.csv`). Whoever drafts in Israel works in English AutoCAD: the
  searches name a command by its English name, sometimes transliterated («פקודת fillet», «פקודת
  פילט», «פקודת סקייל»).
- So the command language is the global one: the engine's Hebrew catalog holds only `interface`,
  and `/he/draw` types and prints what `/draw` does. No console, nothing to install.
- **No Autodesk source for the interface's words.** Marked as Thai's: **(C)** the word Israeli
  AutoCAD courses, college handouts and blogs use; **(M)** the standard technical term (the
  Academy of the Hebrew Language's dictionaries, the drafting textbooks), or Hebrew Windows' and
  Office's word for a generic one; **(L)** worded from the English for want of any precedent;
  **†** where the courses keep the English word or compete.

## The research, item by item

1. **AutoCAD and its pack**: none, above.
2. **`acad.pgp`**: English's: the language types the global aliases.
3. **The keywords' format**: English's, as `/draw`.
4. **Fonts.** Hebrew is a script of its own (U+0590–05FF), and Inter and Geist Mono have none of it.
   A face on its own pages, as Arabic's Readex Pro and Thai's Anuphan (`SCRIPT` `hebrew`,
   `scriptFontStack`). Measured (Google Fonts' `hebrew` subsets, WOFF2, 12/12/2026): Noto Sans
   Hebrew variable 12,264 bytes, Heebo 12,036, Rubik 9,348, Assistant 7,312, IBM Plex Sans Hebrew
   about 5,600 per static weight (three for the site's 400, 500 and 600), Open Sans 16,920.
   **Noto Sans Hebrew** (SIL OFL 1.1), by `next/font/google` (`subsets: ["hebrew"]`,
   `preload: false`) in both root layouts: the reference Hebrew sans, drawn to sit beside a
   neo-grotesque latin, with the whole block (maqaf, geresh, gershayim) in one variable file. Every
   candidate fits the 275 KiB of a landing with a script's font: `/ar` was 277,914 with Readex
   Pro's 22,864 and Arabic's two-byte letters, and Hebrew's are two bytes too, so `/he` comes to
   about 268 K. The share card: Satori orders the line by `bidi-js` as for Arabic (`lib/og.tsx`),
   and Hebrew needs no joining, so a static Noto Sans Hebrew 600 cut to the cards' characters (as
   CJK's) is enough; checked in a render.
5. **Plurals**: `Intl.PluralRules("he")` has `one`, `two` and `other` (CLDR 47; `many` is gone):
   a count that changes a word («שכבה אחת», «שתי שכבות», «3 שכבות») is a plural with `one`, `two`
   and `other` wherever English prints a bare number before a noun. Numbers keep latin digits and
   the period for decimals (`Intl.NumberFormat("he")`: 1,234.5); dates as `Intl` gives them
   («12 בדצמבר 2026»).
6. **Length**: Hebrew writes no vowels and runs as short as English or shorter; nothing stacks
   above the line (no niqqud in an interface). What may break is direction, not width: every
   left-to-right island Arabic needed (`ui.md`) is in place, and Hebrew takes the same: a command
   name, a key, a value with its unit, a URL inside Hebrew text isolated with FSI…PDI, written
   `⁨…⁩` in the catalogs. Checked in the browser as Arabic's: the ribbon at 1280, the status bar,
   the palettes, the landing at 360 px.
7. **Input**: the Israeli layout (SI-1452) types Hebrew letters directly, with no composition. A
   Ctrl shortcut is read by its physical key, as for every layout that is not latin (`CadEngine`'s
   `shortcutKey`); typed text is taken as typed, so `LINE` on the Hebrew layout (`ךןמק`) is an
   unknown command, as in AutoCAD, where Israeli users switch layouts with Alt+Shift. Nothing to do.
8. **Spelling and punctuation**: the full spelling without niqqud (כתיב מלא), as Israeli software
   and the Academy's rules for it write; quotation marks as Hebrew typing does, one choice for
   every catalog and page, recorded in docs/i18n/he.md; 2D and 3D in latin («תלת מימד» in prose,
   as the searches type it). Every catalog NFC (`i18n/normalization.test.ts`).

## Search texts

Google's suggestions (`hl=he`, `gl=il`), 98 seeds (12/12/2026), Search Console, and the
visibility audit (Israel 15 on its index; Hebrew script 15 % of its AutoCAD searches).

- **The generic terms**: «תוכנת שרטוט חינמית» (אונליין, בעברית, פשוטה), «שרטוט אונליין חינם»,
  «אוטוקאד אונליין חינם», «תוכנת cad חינמית», «כלי שרטוט אונליין», «שרטוט טכני אונליין»,
  «אוטוקאד בדפדפן» (nothing yet).
- **A command**: «פקודת fillet אוטוקאד» (and «פקודת פילט»), «פקודת scale אוטוקאד», «פקודת array
  אוטוקאד», «פקודת area אוטוקאד»: «פקודת» and the English name, sometimes transliterated. Titles:
  «פקודת OFFSET באוטוקאד: …», with what it does in Hebrew beside it.
- **The command list**: «רשימת פקודות אוטוקאד» (in Search Console), «פקודות אוטוקאד», «פקודות
  חשובות אוטוקאד», «קיצורי פקודות אוטוקאד», «שורת פקודות אוטוקאד».
- **Shortcuts**: «קיצורי מקשים אוטוקאד», «קיצורי מקלדת אוטוקאד», «מקשי קיצור אוטוקאד».
- **Practice**: «תרגילי אוטוקאד», «תרגול אוטוקאד», «תרגילי שרטוט טכני».
- **DXF**: «פתיחת קובץ dxf», «מה זה קובץ dxf», «צפייה בקובץ dxf», «המרת קובץ dxf», «יצירת קובץ
  dxf», «קובץ dxf לא נפתח».
- **The guides**: «שרטוט דירה» (אונליין, 3 חדרים), «שרטוט תוכנית דירה»: the floor plan;
  «קואורדינטות אוטוקאד», «קואורדינטות יחסיות», «קואורדינטות קוטביות»: coordinates; «אוטוקאד תלת
  מימד», «שרטוט תלת מימד»: 2D to 3D; «מה ההבדל בין אוטוקאד לייט לרגיל»: the differences page.
- **Hebrew's own words** for the prose: שכבות (layers: «שכבות אוטוקאד», «הגדרת שכבות», «ניהול
  שכבות»), מידות (dimensions: «מידות באוטוקאד», «הוספת מידות»), שטח (area), מרחק (distance), חתך
  (section), בלוק (block), שרטוט (drafting, a drawing), קואורדינטות.

## Register

Plain and direct, as Hebrew Windows and the courses write it: labels and buttons in the infinitive
or a noun («שמירה», «פתיחה», «ביטול»), as Microsoft's Hebrew style guide asks, never a gendered
imperative; steps in the "Use" pages in the plural imperative or impersonal present («לוחצים»,
«מקלידים»), as Israeli tutorials do, so no reader is addressed as one gender. Commands by their
global name in capitals, «פקודת OFFSET», what it does in Hebrew at a first mention; an alias is a
«קיצור»; keys as `Enter`, `Esc`, `Ctrl+Z`.

## Phases and commits

1. **Plan** (`docs: Hebrew plan`): this file, and L8's line in `docs/next-seo.md`.
2. **Draft** (`feat(i18n): Hebrew as a draft at /he`): phases 1–3 and 5 — registration (`global`,
   `rtl`, `he_IL`, «עברית», script `hebrew`, `/he`); the three catalogs, the "Use" pages, the 104
   command notes and the 12 exercises (agents on one brief and the glossary, then one consistency
   pass); the differences page's section in every language; the face (Noto Sans Hebrew in both
   layouts, `:lang(he)` rules beside `:lang(ar)` where they are about direction), and the card's
   face with its test. Measured on a build: `/he` against 275 KiB, and every other landing against
   its own.
3. **Live** (`feat(i18n): Hebrew goes live`): the browser pass (direction, the ribbon, the
   palettes, the landing at 360 px), a model's second reading, measured again; `/fr`, 521 bytes
   under its 250 KiB, needs a cut, measured, that hides nothing a reader sees, since each live
   language adds some 100 bytes to every landing; `live`, `docs/i18n/README.md`'s row.

## Unverified

Every interface term (no Autodesk source: each marked in docs/i18n/he.md), the labels that keep
the English command name (†), the whole site copy until a native reader reviews it, and Hebrew
typing in the command line on a real SI-1452 layout (no composition expected).
