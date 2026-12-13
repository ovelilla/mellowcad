# Hebrew (`he`)

> **Command language:** `global`, English AutoCAD's. **Status:** `live` since 12/12/2026.
> **Review:** a model's second reading (12/12/2026); none by a native speaker yet.

`/he/draw` is English AutoCAD with its interface in Hebrew, right to left: palettes, menus,
tooltips, the status bar and the language menu speak Hebrew; the command line, the dynamic input,
what is drawn on the canvas and every technical value are English AutoCAD's, left to right. The
plan and its research, the demand measured against eleven other languages among them:
`docs/plans/he-language.md`.

## How the terms were chosen

No Autodesk source exists: there is no Hebrew AutoCAD and no Hebrew help, and the Israeli courses
say so («ממשק התוכנה באנגלית»; «רוב המשרדים בישראל עובדים עם ממשק באנגלית»). Each term carries how
it was chosen, as the other global languages' do: **(C)** the word Israeli AutoCAD courses,
handouts and blogs use; **(M)** the standard technical or mathematical term (the Academy of the
Hebrew Language's dictionaries), or Hebrew Windows' and Office's word for a generic one; **(L)**
worded from the English for want of any precedent. **†** marks a choice a native review should
settle first: where the courses keep the English word, transliterate it, or compete.

The sources, read on 12/12/2026:

1. **Courses and handouts**: «מחברת בקורס: גרפיקה הנדסית 2 – אוטוקד 2009» (a civil engineering
   department's course notebook, civileng.co.il, 2010); Architectov's «מדריך אוטוקאד בעברית
   למתחילים» and «רשימת פקודות אוטוקאד בעברית + קיצורים» (an Autodesk Authorized Training Center,
   architectov.co.il, 11/2026 and 12/2026); RVM's «חוברת פקודות אוטוקאד» (rvm.co.il); Tel Aviv
   University's syllabus «שרטוט בעזרת מחשב – אוטוקאד» (2015); Inbelet's AutoCAD tutorials and forum
   (inbelet.co.il); the 3D course outlines of study.co.il and Matal; oz-shiputsim.co.il's list of
   aliases (a practitioner's, of low authority); and Alan R. Miller's «המדריך ל-AutoCAD» (Opus,
   1988), the one whole Hebrew AutoCAD book.
2. **Standard terms**: the Academy of the Hebrew Language's dictionaries of drafting (1974),
   mathematics (1985), computer graphics (1997), computer-integrated manufacturing (1995) and
   information technology (2002–2015); the IDF's drafting specification מ.ב. 000 for the line names.
3. **Microsoft**: its Hebrew Localization Style Guide (2022) and Office's Hebrew support pages
   (the ribbon, tabs, Undo and Redo, keyboard shortcuts, zoom).

They name a command by its English name, in latin letters, with a Hebrew gloss beside it
(«OFFSET – העתקה מקבילה במרחק קבוע», «הפקודה DIM», «פקודת Fence»), keep the drafting aids'
names in English (ORTHO, OSNAP, POLAR, OTRACK) and transliterate a few nouns (בלוק, פולילין, זום).
None was found for 3D: those terms rest on the Academy's, or on our wording, and are the weakest.

## Deviations

- **Forced by what does not exist:** there is no Hebrew AutoCAD — Autodesk ships 14 languages and
  Hebrew is not one — and whoever drafts in Israel works in the English one; the courses and the
  searches name every command by its English name («פקודת fillet אוטוקאד», «פקודת scale
  אוטוקאד»), and Architectov's list advises learning them in English from the start. So Hebrew's
  command language is the global one: the same names, aliases, prompts, keywords and canvas labels
  as `/draw` (the engine's Hebrew catalog holds only `interface`; `WHY` in `i18n/engine.ts`).
- **Typing a command:** the Israeli layout (SI-1452) types Hebrew letters, with no composition;
  Israeli users switch to the English layout with Alt+Shift, in AutoCAD too. `/he/draw` takes what
  arrives, as AutoCAD does, and reads a Ctrl shortcut by its physical key (`shortcutKey`).
- **The tools' names:** where the courses settle on a Hebrew word (קיצוץ, הארכה, עיגול פינה,
  מערך, שכבה, מידה), the label is it; where they keep the English or none was found (Extrude,
  Revolve, Sweep, Loft, Presspull, ByLayer, ByBlock, ViewCube, UCS), the label keeps the English
  and the prose glosses it once in Hebrew.

## Interface terms

The terms a user meets first, as the catalogs give them; the rest follow the same choices. The
sources above, 12/12/2026.

| Area | English | Hebrew |
| --- | --- | --- |
| The frame | Ribbon; tab; panel; toolbar; status bar; command line | רצועת הכלים (M) †, the courses keep «Ribbon»; כרטיסייה (M), the courses' «לשונית» †; קבוצה (M) †; סרגל כלים (M); שורת המצב (C); שורת הפקודה (C) |
| Ribbon's tabs | Home, Insert, Annotate, View, 3D Tools | בית, הוספה, תצוגה (M); ביאור (L) †; כלי תלת מימד (L) |
| Ribbon's panels | Draw, Modify, Layers, Block, Properties, Utilities, Clipboard | שרטוט, עריכה, שכבות, בלוק, מאפיינים (C); כלי עזר (L); לוח (M) |
| Object snaps | Endpoint, Midpoint, Center, Geometric center, Intersection, Apparent intersection, Extension | נקודת קצה, נקודת אמצע, מרכז (C); מרכז גאומטרי (L); נקודת חיתוך (M); חיתוך מדומה, המשך (C) |
|  | Perpendicular, Tangent, Quadrant, Parallel, Nearest, Insertion, Node | ניצב, משיק (M); רביע (M) †; מקביל (C); הקרוב ביותר, נקודת הכנסה (L); צומת (M) † |
| Status bar | Object snap; Object snap tracking; Polar tracking | הצמדה לאובייקט (C) †; מעקב הצמדה לאובייקט (L) †; מעקב קוטבי (L) † — the courses say OSNAP, OTRACK, POLAR |
|  | Ortho mode; Grid; Snap mode; Dynamic input | מצב אורתו (L) †; רשת (C); הצמדה לרשת (C); קלט דינמי (L) † |
|  | Show lineweight; Selection cycling; Model space | הצגת עובי קו (L); מעבר בין אובייקטים חופפים (L); מרחב המודל (L), MODEL as AutoCAD's label |
| Draw | Line, Polyline, Circle, Arc, Ellipse, Rectangle, Polygon | קו (C); פולילין (C) †; מעגל (M), the courses' «עיגול» †; קשת, אליפסה, מלבן, מצולע (C) |
|  | Hatch; Spline; Construction line; Ray; Region; Wipeout; Point | מילוי (C) †; עקום חלק (C) †; קו עזר אינסופי (C); קרן (M); אזור (M) †; מסכת רקע (L); נקודה (C) |
|  | Text; Multiline text; Single-line text | טקסט; טקסט מרובה שורות; טקסט בשורה אחת (C) |
| Modify | Move, Copy, Stretch, Rotate, Mirror, Scale | הזזה, העתקה, מתיחה, סיבוב, שיקוף (C); שינוי קנה מידה (C) † |
|  | Offset, Trim, Extend, Fillet, Chamfer | העתקה מקבילה (C) †, the Academy's word for a translation; קיצוץ (C) †, never «חיתוך» (Intersection's); הארכה, עיגול פינה (C); שיפוע פינה (C) † |
|  | Explode, Join, Break, Erase; Match Properties | פירוק, חיבור, שבירה, מחיקה (C); העתקת מאפיינים (C) |
|  | Array (Rectangular, Polar, Path) | מערך (C): מלבני (C), קוטבי (C), לאורך מסלול (C) |
| 3D | Box, Cylinder, Cone, Sphere, Torus, Wedge, Pyramid | תיבה, גליל, חרוט, כדור (M); טורוס (M) †; טריז, פירמידה (M) |
|  | Extrude, Revolve, Sweep, Loft, Presspull | kept in latin, as the courses keep the 3D commands †; glossed in prose «שליפה» (L †: the word for an extrusion in Israeli CAD talk, no AutoCAD course seen using it), «סיבוב» (M, the Academy's «גוף סיבוב»; never «הסבה», a conversion), «דחיפה ומשיכה» (L) |
|  | Union, Subtract, Intersect; Section; Slice; a solid | איחוד, חיסור (M), never «חיבור» (Join's); חיתוך משותף (M); חתך (M); חיתוך גוף (L) †; גוף מוצק (C) |
|  | Visual style: Wireframe, Hidden, Realistic, Conceptual, Shaded | סגנון תצוגה (L): מסגרת קווים (L) †; קווים נסתרים (M); מציאותי (L); קונספטואלי (C); מוצלל (M) |
| Properties | Color, Layer, Linetype, Lineweight, ByLayer, ByBlock | צבע, שכבה (never «לייר»), סוג קו, עובי קו (C); ByLayer and ByBlock kept, as AutoCAD shows them † |
| Annotation | Dimension (the object; the act) | מידה; מתן מידות (C) |
|  | Linear, Aligned, Radius, Diameter, Angular, Baseline, Continue | ליניארית, מקבילה (C); רדיוס, קוטר (C); זוויתית (M); מקו ייחוס (M); שרשרת (C) |
|  | Dimension style, Text style, Leader, Multileader | סגנון מידות, סגנון טקסט (C); חץ הערה (C) †; חץ הערה מרובה (L) † |
|  | Dimension line; extension line | קו מידה (C); קו עזר למידה (M), never bare «קו עזר» (XLINE's) |
| General | command; alias; object; option; prompt | פקודה; קיצור (C); אובייקט (C), the Academy's «עצם» †; אפשרות (C); הנחיה (L) † |
|  | base point; grip; selection window; crossing selection; fence | נקודת בסיס, נקודת אחיזה, חלון בחירה (C); בחירה חוצה (L) †; גדר (C) |
|  | drawing (the file, the model); drafting (the craft) | שרטוט (C), «קובץ» for the file as a file; שרטוט (the everyday spelling, never the Academy's «סרטוט») |
|  | block; block reference; segment; vertex; precision; justification | בלוק (C); מופע בלוק (L); מקטע, קודקוד, דיוק (M); יישור (M) |
|  | Coordinates: absolute, relative, polar; UCS; WCS | קואורדינטות מוחלטות, יחסיות, קוטביות (C); UCS kept, glossed «מערכת קואורדינטות של המשתמש» once; מערכת הקואורדינטות העולמית (L) |
|  | Pan, Zoom (Window, Extents, Previous), Orbit; viewport; ViewCube | הזזת תצוגה (C); זום (C): זום חלון, זום לכל השרטוט, זום קודם (C) †; סיבוב תצוגה (L); חלון תצוגה (C); ViewCube kept † |
|  | Undo, Redo, Cancel, Properties, Open, Save, Save As, Close, Help | ביטול פעולה, ביצוע חוזר, ביטול, מאפיינים, פתיחה, שמירה, שמירה בשם, סגירה, עזרה (M): Undo is «ביטול פעולה», apart from Cancel's «ביטול» |
|  | Copy, Cut, Paste, Delete, Select all, Options, Settings | העתקה, גזירה, הדבקה, מחיקה, בחירת הכל, אפשרויות, הגדרות (M) |
| Exercises' layers | Outline, Centre, Hidden, Dimensions | קו מתאר, קו ציר, קו נסתר, מידות (M: the drafting specification's line names) |

AutoCAD's own dialogs that MellowCAD does not have keep their English names in prose, as the
courses write them: whoever reads them has the English AutoCAD.

The Loft Settings dialog (LOFT's Settings, 13/12/2026) is ours (†) throughout, with no AutoCAD in
the language: English's labels (acadres 33662, 33771–33774, 9018, 9020) worded with the terms above
— «הגדרות Loft», «ישרה», «התאמה חלקה», «ניצב אל:», «זוויות שיפוע», «סגירת המשטח או הגוף».

## Register

As Microsoft's Hebrew style asks since 2022, and so that no reader is addressed as one gender: a
label, a button, a menu item or a tab is a noun or a gerund («שמירה», «פתיחה», «הזזה»), never an
imperative; an instruction is the plural imperative («לחצו», «הקלידו», «בחרו»), as Architectov's
guide writes it; an explanation the second person plural («תוכלו»); a general statement «אפשר
ל…», «יש ל…» with the infinitive; a question in the future or past, which are the same for both
genders in writing. A command by its global name in capitals, «הפקודה OFFSET» or «פקודת OFFSET»,
what it does in Hebrew at its first mention; an alias is a «קיצור»; keys as `Enter`, `Esc`,
`Ctrl+Z`.

**Typography.** Full spelling without niqqud (כתיב מלא). Straight double quotes "…", as Israeli
typing and Microsoft's Hebrew do: a curly pair reads backwards in a right-to-left line. A colon
after a label; a full stop ends a sentence. Latin digits and the period for decimals; dates as
`Intl` gives them («12 בדצמבר 2026»). 2D and 3D in latin; «תלת מימד» in prose, as the searches
type it. A command name, a key, a value with its unit or a URL inside Hebrew text is isolated with
FSI…PDI, written `⁨…⁩` in the catalogs and the pages, as Arabic's; a code span and the notes'
`<Keyword>`, `<Command>` and `<Message>` need none.

## Search texts

Google's suggestions (`hl=he`, `gl=il`), 98 seeds (12/12/2026), Search Console, and the visibility
audit (Israel 15 on its index; Hebrew script 15 % of its AutoCAD searches):
`docs/plans/he-language.md`.

- **The generic terms**: «תוכנת שרטוט חינמית» (אונליין, בעברית), «שרטוט אונליין חינם», «אוטוקאד
  אונליין חינם», «תוכנת cad חינמית».
- **A command**: «פקודת fillet אוטוקאד», «פקודת scale אוטוקאד», «פקודת array אוטוקאד»: «פקודת»
  and the English name.
- **The command list**: «רשימת פקודות אוטוקאד» (in Search Console), «פקודות אוטוקאד», «פקודות
  חשובות אוטוקאד», «קיצורי פקודות אוטוקאד».
- **Shortcuts**: «קיצורי מקשים אוטוקאד», «קיצורי מקלדת אוטוקאד».
- **Practice**: «תרגילי אוטוקאד», «תרגול אוטוקאד», «תרגילי שרטוט טכני».
- **DXF**: «פתיחת קובץ dxf», «מה זה קובץ dxf», «צפייה בקובץ dxf», «המרת קובץ dxf».
- **The guides**: «שרטוט דירה», «שרטוט תוכנית דירה»: the floor plan; «קואורדינטות אוטוקאד»,
  «קואורדינטות יחסיות», «קואורדינטות קוטביות»: coordinates; «אוטוקאד תלת מימד», «שרטוט תלת מימד»:
  2D to 3D; «מה ההבדל בין אוטוקאד לייט לרגיל»: the differences page.

## Script and font

Hebrew is a script of its own, right to left, and Inter and Geist Mono have none of it. Its face is
**Noto Sans Hebrew** (SIL OFL 1.1), Google Fonts' `hebrew` subset of its variable face, 12,264
bytes for every weight, by `next/font` in both root layouts with `preload: false`, behind Inter and
Geist Mono and before their fallbacks (`SCRIPT`'s `hebrew`, `scriptFontStack`). WHY that one: the
reference Hebrew sans, drawn to sit beside a neo-grotesque latin, the whole block in one file;
every Hebrew face measured fits the 275 KiB of a landing with a script's font (Heebo 12,036,
Rubik 9,348, Assistant 7,312, IBM Plex Sans Hebrew three files of some 5,600). «עברית» in another
page's language links needs no rule: Inter has no Hebrew file to fetch, and the system's Hebrew
face draws it.

**Direction** is Arabic's (`ui.md`): the shell mirrors, the drawing never does, and every
left-to-right island Arabic needed is in place. **The share card** orders its lines by `bidi-js`
as Arabic's (`visualPieces`), but each Hebrew word goes in visual order too: Satori reverses a word
itself only as it shapes it, Arabic's, and drew every Hebrew word backwards («תנכות» for «תוכנת»)
until then. Hebrew needs no joining, so the card takes Noto Sans Hebrew's whole static 600 face
(46,676 bytes, latin included), loaded last as Readex Pro is.

## Plurals

`Intl.PluralRules("he")` has `one`, `two` and `other`: a count that changes a word («שכבה אחת»,
«2 שכבות») is a plural with `one` and `other`, and `two` where Hebrew writes the pair as a word of
its own («שתי שכבות» in prose); with the figure, «2» takes `other`'s words.

## Going live

**The cut `/fr` needed**, measured on production builds (`vercel build`, offline; every page `○`
or `●` but `/mcp`), each landing's first load as Brotli q11 of every response until the network
is idle. `/fr` was 256,400 bytes on 12/12/2026 before Hebrew, 400 over its 250 KiB: next 16.5.1
and next-intl 4.17.1 (11/12/2026) had added some 1 KB to every landing, after Thai left it 726
under. Each live language adds some 100 more.

- First, the commands board's caps, by place instead of by class: no `key-cap` or `cap-link`
  class, no `group` beside `tip`, and their `dir` and `lang` only where they are not the page's
  (both are written once per command in the HTML and again in the payload, where an undefined
  prop is written `"$undefined"`). Some 22 KB less HTML, but some 140 bytes less in Brotli, about
  one build's noise: Brotli had already folded those repeats.
- Then **Inter's and Geist Mono's latin faces, cut to the site's 400–700** (`assets/fonts/README.md`):
  Google's latin files with their weight axis narrowed, every glyph and feature kept, 34,400 and
  15,972 bytes where Google's are 48,368 and 23,128 whatever range is asked for. Ours, preloaded
  and first in every page's stack; Google's families behind them, unpreloaded, still draw
  Cyrillic, and their latin files are never fetched (Chrome, 12/12/2026: `/`, `/fr` and `/draw`
  fetch the two cut faces and nothing else; `/ru` the two and Google's two Cyrillic files). The
  site sets 400, 500 and 600 only.
- Every landing, Hebrew still a draft: `/` 233,294, `/es` 234,870, `/pt-br` 234,985, `/ar`
  258,294, `/fr` 235,600 (20,400 under 250 KiB), `/it` 234,863, `/de` 235,194, `/ru` 268,420,
  `/pl` 251,485, `/cs` 251,402, `/hu` 251,680, `/ja` 235,382, `/ko` 235,164, `/zh-cn` 234,600,
  `/zh-tw` 234,737, `/vi` 253,176, `/id` 234,266, `/tr` 250,770, `/th` 254,646; `/he` 247,323,
  with Noto Sans Hebrew's 12.3 KB.
- **Hebrew live** (its link in every landing's three lists, hreflang, the sitemap): `/fr` 235,543,
  20,457 under its 250 KiB; `/he` 247,233, 34,367 under the 275 KiB of a page with a script's font;
  `/ar` 258,302, `/ru` 268,426, `/th` 254,643. «עברית» in another page's language links fetches no
  face: `/he` and `/he/draw` fetch Noto Sans Hebrew, and no other page does.
- **The browser** (Chrome): the landing at 360 px, nothing wider than the screen (the hero's
  command lines clip inside their own box, as Arabic's and French's); the editor at 1280×720,
  mirrored, every ribbon tab with nothing cut, the canvas, command line and ViewCube's box left to
  right; a command's page with its title, breadcrumbs and contents right to left; the share card
  with every word reading right to left.

## Review

Nobody who reads Hebrew has reviewed it; a model read it a second time on 12/12/2026, an agent that
had not seen the plan, over the site's catalog, the ribbon, status bar, palettes and dialogs, the
engine's names, four "Use" pages, fifteen command notes and three exercises. It fixed what changed
the meaning — TRIM and EXTEND's objects extended «to the ends» of others for «to where they meet
them», «some of the objects are locked» for «one or more», an aligned dimension «parallel to the
points» for «parallel to the line between them», a solid «without an undo history» for «without a
construction history», HATCH's objects on a layer that is off «not seen» for «not counted», «Can I
open a DWG?» asked of the future, a TRIM in the flange exercise worded as «cutting» — and some
eighty literal turns; then «הסבה» for Revolve, which reads «conversion», became «סיבוב», and every
«תלת ממד» the searches' «תלת מימד». A native reviewer should look first at: the † terms, above all
«העתקה מקבילה» (Offset), «שיפוע פינה» (Chamfer), «שליפה» (Extrude, in prose), «הטיה» (Taper, which
Sweep's Bank shares) and «תכונה» (a block's attribute, which courses may call «אטריביוט»);
«הפעלה» for a session, which may read as a command's run; the exercises' trade words («חריץ שגם»,
«קדח», «מעגל חלוקה», «שלח», «מהלך מדרגות»); and the hyphen joining a prefix to a latin run
(«ב-⁨AutoCAD⁩»), where Israeli typing also writes the maqaf.
