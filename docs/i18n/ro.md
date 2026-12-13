# Romanian (`ro`)

> **Command language:** `global`, English AutoCAD's. **Status:** `live` since 13/12/2026.
> **Review:** a model's second reading (13/12/2026); none by a native speaker yet.

`/ro/draw` is English AutoCAD with its interface in Romanian: palettes, menus, tooltips, the status
bar and the language menu speak Romanian; the command line, the dynamic input, what is drawn on the
canvas and every technical value are English AutoCAD's. The plan and its research, the demand among
them: `docs/plans/ro-language.md`.

## How the terms were chosen

No Autodesk source exists: there is no Romanian AutoCAD and no Romanian help (`ROM`, `ROU`, `RUM`
answer 404 for 2025–2027), and the Romanian and Moldovan courses teach the English one, naming a
command by its English name and glossing it in Romanian («OFFSET (decalarea)», «FILLET
(racordarea)», «comanda Trim», «Modurile OSNAP»). Each term carries how it was chosen, as the other
global languages' do: **(C)** the word Romanian AutoCAD courses, university handouts and books use;
**(M)** the standard technical or mathematical term (the technical drawing textbooks after SR EN ISO
128 and 129, mathematics), or Microsoft's Romanian word for a generic one; **(L)** worded from the
English for want of any precedent. **†** marks a choice a native review should settle first: where
the sources keep the English word or compete.

The sources, read on 13/12/2026:

1. **Courses and handouts**: the Politehnica University of Timișoara's AutoCAD slides «Grafică
   asistată și desen tehnic» (Ciutina, Faculty of Civil Engineering, courses 1b–9b, undated), the
   one source glossing each Modify command in a word («TRIM (retezare)», «EXTEND (extindere)»,
   «ARRAY (matrice)») and naming every layer state and object snap; the «Gheorghe Asachi» Technical
   University of Iași's book «AutoCAD pentru arhitectură» (Hapurne, Dumitrașcu, Andrei, Politehnium,
   2018, 249 pp., the whole of it), the one source of the 3D solids and their edits; the same
   university's materials engineering lab book «Grafică industrială în ingineria materialelor»
   (Chelariu; the PDF carries no title page, the faculty's syllabus dates it Cermi, 2007), a whole
   AutoCAD course with a «Termeni cheie» glossary per lesson, the one naming grips and each
   selection mode; its course notes «Desen tehnic și infografică (2)» (Axinte, 2023); the Technical
   University of Cluj-Napoca's «Grafică asistată de calculator și desen tehnic» (Szabo, U.T.PRESS,
   2026), of SolidWorks, read for the 3D operations only; Moldova's vocational curricula «AutoCAD»
   (Colegiul Tehnic Feroviar Bălți, Balandin, 2016) and «Desen tehnic asistat la calculator»
   (Centrul de Excelență în Transporturi, Ceală and Platon, 2016); anonymous student notes on
   scritub.com and creeaza.com («Moduri OSNAP», «Ajutoare grafice»), as support only.
2. **Standard terms**: «Desen tehnic – reguli și principii de bază» (Scurtu, U.T.PRESS, 2025, after
   SR EN ISO 128-2:2022, 5455, 5456-2, 7200), the same author's course «Desen tehnic și infografică»,
   lecture 1 (UTCN); «Geometrie descriptivă și desen tehnic» (Király coord., Mega, Cluj-Napoca, 2016:
   SR ISO 128-24 and 128-50, line types, hatching, dimensioning); Timișoara's course 5a on
   dimensioning (Ciutina and Ghițescu). Line types, dimension and extension lines, leaders, sections,
   hatching and the dimensioning systems come from these.
3. **Microsoft**: its Romanian Localization Style Guide (`ron-rou-StyleGuide.pdf`, 64 pp., after
   DOOM3 2021 and GALR 2008) and its terminology collection (`ROMANIAN.tbx`, from
   `MicrosoftTermCollection.zip`), and Office's Romanian support pages: Undo, Redo, Repeat
   («Anulare», «Refacere», «Repetare»), Excel's tabs («fila Pornire», «Inserare», «Vizualizare»),
   Visio's shortcuts («Fixare și lipire», «Panoramarea diagramei»).
4. **Other CAD in Romanian**, as support only: LibreCAD's volunteer Romanian catalog
   (`librecad_ro_ro.ts`, some two thirds translated: «Fixare», «Strat», «După strat», «Linie de
   indicație»).

Not read, so no term rests on them: Galați University's «Grafică asistată de calculator I», its
lab handbook and course (Popa, Galați University Press, 2018), whose server answers 404 behind a
certificate for another host; Lucian Blaga University of Sibiu's «Noțiuni AutoCAD» (server
unreachable); Timișoara's course 10 (a corrupt PDF); the Technical University of Moldova's
«Grafica asistată de calculator» lectures and lab guides (Soroceanu et al., 2017–2019), whose
repository serves only their first six pages; the Romanian AutoCAD books in print (none online);
the Romanian texts of SR EN ISO 128 and 129-1 (sold by ASRO). Galați's handbook is the first thing a
native review should read.

## Deviations

- **Forced by what does not exist:** there is no Romanian AutoCAD — Autodesk ships 14 languages and
  Romanian is not one — and whoever drafts in Romania and Moldova works in the English one; the
  courses and the searches name every command by its English name («comanda offset autocad»,
  «comanda trim autocad»). So Romanian's command language is the global one: the same names,
  aliases, prompts, keywords and canvas labels as `/draw` (the engine's Romanian catalog holds only
  `interface`; `WHY` in `i18n/engine.ts`).
- **Typing a command:** a Romanian layout types a command's latin letters as they are: Romanian
  (Standard) and (Legacy) put ă â î ș ț on keys of their own, Romanian (Programmers) behind AltGr,
  which Windows sends as Ctrl+Alt and `CadEngine` leaves to the typing; none has a dead key for them.
- **The tools' names:** the courses keep the English name and gloss it; the interface gives the
  Romanian word where a course has one, and keeps the English only where the courses and every
  Romanian CAD keep it (Spline, ViewCube, UCS).

## Interface terms

The terms a user meets first, as the catalogs give them; the rest follow the same choices. The
sources above, 13/12/2026.

| Area | English | Romanian |
| --- | --- | --- |
| The frame | Ribbon; tab; panel; toolbar; status bar; command line; palette | Panglică (M) †, the courses keep «Ribbon» and name only the tab and the panel; filă (M, Office's «fila Pornire»); panou (M) †, always with its name, as Office calls its ribbon's groups «grup»; bară de instrumente (M) †, the courses' «bara de unelte» (Timișoara) and «bara cu instrumente» (Chelariu); bară de stare (C); linie de comandă (C); paletă (C) |
| Ribbon's tabs | Home, Insert, Annotate, View, Output | Pornire (M, Office's Home tab); Inserare (M); Adnotare (C) †, Office having no such tab; Vizualizare (M); Imprimare (L) †, as «Ieșire» is Exit's |
| Ribbon's panels | Draw, Modify, Layers, Block, Properties, Utilities, Clipboard | Desenare (C); Modificare (C); Straturi (C) †; Bloc (C); Proprietăți (C); Utilitare (M); Clipboard (M), kept as Office keeps it |
| Object snaps | object snap; Endpoint, Midpoint, Center, Geometric center, Node, Quadrant | fixare pe obiect (M) †: Visio's «Fixare» and LibreCAD's, where Timișoara and Chelariu write «salt pe obiecte» (Office's Go To is «Salt la») and the architecture book keeps OSNAP; Capăt (C); Mijloc, Centru (C); Centru geometric (L); Nod (C); Cadran (C) |
|  | Intersection, Extension, Insertion, Perpendicular, Tangent, Nearest, Apparent intersection, Parallel | Punct de intersecție (C) †, never bare «Intersecție» (Intersect's); Prelungire (C, Timișoara's «în prelungirea liniei») †, apart from Extend's «Extindere», where the architecture book and Chelariu write «extensie»; Punct de inserare (C); Perpendiculară, Tangentă (M) †; Cel mai apropiat punct (C); Punct de intersecție aparentă (L) †; Paralelă (M) |
| Status bar | Grid; Snap mode; Ortho mode; Polar tracking; Object snap tracking | Grilă (C, M: Chelariu's, Office's, LibreCAD's) †, Timișoara's «caroiaj», never «rețea» (the architecture book's) or «matrice» (Array's); Fixare la grilă (M, LibreCAD's) †; Mod ortogonal (C); Urmărire polară (C); Urmărire fixare pe obiect (L) †, after Timișoara's «urmărirea saltului pe obiecte» — the courses say ORTHO, POLAR, OTRACK |
|  | Dynamic input; Lineweight; Selection cycling; Model space | Introducere dinamică (L); Grosime de linie (C); Selecție ciclică (L); Spațiu model (C), MODEL on its button |
| Draw | Line, Polyline, Circle, Arc, Ellipse, Rectangle, Polygon | Linie (C); Polilinie (C); Cerc, Arc, Elipsă (C); Dreptunghi, Poligon (C) |
|  | Hatch; Spline; Construction line; Ray; Region; Wipeout; Point | Hașură (C, M), the act «hașurare»; Spline (C) †, kept and feminine («curba spline»); Linie de construcție (L), never «linie ajutătoare» (the extension line's), which Chelariu and Timișoara give it; Semidreaptă (M); Regiune (C); Mascare (L) †, the architecture book's «perimetru de ștergere»; Punct (C) |
|  | Text; Multiline text; Single-line text | Text (C); Text multilinie (C); Text pe o singură linie (C) |
| Modify | Move, Copy, Stretch, Rotate, Mirror, Scale | Mutare (C, M) †, Timișoara's «deplasare»; Copiere (C, M); Deformare (C) †, Chelariu's and LibreCAD's other word «întindere»; Rotire (C); Oglindire (C); Scalare (C), apart from the ratio «scară» |
|  | Offset, Trim, Extend, Fillet, Chamfer | Decalare (C) †, the architecture book's «copiere paralelă»; Retezare (C) †, Chelariu's «tăiere» being Slice's here; Extindere (C); Racordare (C), LibreCAD's «rotunjire»; Teșire (C) |
|  | Explode, Join, Break, Erase; Match Properties | Explodare (C) †, the Moldovan curricula's and LibreCAD's «descompunere»; Unire (C), apart from Union's «Reuniune»; Întrerupere (C); Ștergere (C); Copiere proprietăți (L) |
|  | Array (Rectangular, Polar, Path) | Matrice (C, M) †: rectangulară, polară (C), pe traseu (L) |
| 3D | Box, Cylinder, Cone, Sphere, Torus, Wedge, Pyramid | Paralelipiped (C) †; Cilindru, Con, Sferă (M); Tor (M); Pană (M) †, the architecture book's «prismă»; Piramidă (M) |
|  | Extrude, Revolve, Sweep, Loft, Presspull | Extrudare (C); Revoluție (C, M), never «rotire» (Rotate's), which the architecture book gives it; Profilare (C, Szabo's) †; Trecere prin secțiuni (L) †, the courses keep «Loft»; Împingere/Tragere (L), after the architecture book's «prin tragere sau împingere» |
|  | Union, Subtract, Intersect; Section; Slice; a solid | Reuniune, Diferență (M, set theory's; the architecture book's «prin diferență»); Intersecție (M) †; Secțiune (M); Tăiere (C, the architecture book's «divizare/tăiere (Slice)») †; solid (C), «corp solid» in prose |
|  | Visual style: 2D Wireframe, Hidden, Realistic, Conceptual, Shaded | Stil vizual (L): Structură de fire 2D (L) †, the courses keep «wireframe»; Ascuns (L); Realist, Conceptual (L); Umbrit (L) |
| Properties | Color, Layer, Linetype, Lineweight, ByLayer, ByBlock | Culoare (C); Strat (C, M) †, where Chelariu and the architecture book write «layer» and the searches «layere»; Tip de linie (C); Grosime de linie (C); După strat, După bloc (L, LibreCAD's) †, the courses keep BYLAYER |
|  | Layer states: On, Off, Frozen, Thawed, Locked | Activat, Dezactivat (C, M); Înghețat, Dezghețat (C); Blocat (C, M) †, Timișoara's «încuiat» |
| Annotation | Dimension (the object; the act) | cotă; cotare (C, M) |
|  | Linear, Aligned, Radius, Diameter, Angular, Baseline, Continue | Liniară (C); Aliniată (C); Rază, Diametru (C); Unghiulară (C); Cu bază comună (C) †, the textbooks' «cotare în paralel»; În lanț (C), the textbooks' «cotare în serie» |
|  | Dimension style, Text style, Leader; dimension line, extension line | Stil de cotare (C); Stil de text (C); Linie de indicație (C, M); linie de cotă (C, M); linie ajutătoare (C, M) |
| Blocks | Block; Insert; Attribute | Bloc (C, M); Inserare (C, M); Atribut (C, M) |
| General | command; alias; object; option; prompt; default | comandă (C); alias (C, M), never «comandă rapidă» (Microsoft's keyboard shortcut), the architecture book's other word; obiect (C); opțiune (C); solicitare (M) †, the courses keep «prompt»; valoare implicită (C, M) |
|  | base point; grip; selection window; crossing selection; fence | punct de bază (C); manipulator (C) †, Chelariu's, the object's Handle taking «identificator» (Timișoara gives it «manipulator»); fereastră de selecție (C); fereastră de intersectare (C) †, Timișoara's «fereastră de tip crossing»; gard (L) †, the courses keep «fence» |
|  | drawing; drafting | desen (C); desenare (C), never «proiectare» (design) |
|  | Coordinates: absolute, relative, polar; UCS; WCS | coordonate absolute, relative, polare (C); UCS kept, glossed «sistem de coordonate utilizator» (C); sistem de coordonate universal (C), Timișoara's «global» |
|  | Pan, Zoom (Window, Extents, Previous), Orbit; ViewCube | Panoramare (M) †, the courses keep PAN; Zoom (C, M): Fereastră (C), Încadrare (L) †, never «Extindere» (Extend's), Anterior (L); Orbită (L) †; ViewCube † |
|  | Undo, Redo, Cancel, Open, Save, Save As, Close, Help | Anulare, Refacere (M), «Repetare» being Repeat's; Anulați (M), the button, apart from Undo's «Anulare»; Deschidere, Salvare, Salvare ca, Închidere, Ajutor (M) |
| Exercises' layers | Outline, Centre, Hidden, Dimensions | the textbooks' line names (M): Contur, Axe, Muchii acoperite, Cote |
| Settled while translating | tooltip; shortcut menu; drop-down; dialog box | sfat ecran (M); meniu contextual (M), never «meniu de comenzi rapide»; listă verticală (M); casetă de dialog (M) |
|  | mesh; fit points; elevation; thickness | plasă (L) †, never «rețea»; puncte de potrivire (L) †; elevație (L), never «cotă» (a dimension's); grosime (L), apart from «grosime de linie» |
|  | layout; viewport; hot grip; mirror line; cutting and boundary edges | layout, «layouturi» (DOOM3) †; fereastră de vizualizare (L); manipulator activ (L); axă de simetrie (M); muchii de retezare, muchii de limită (L) |

**One Romanian word, one concept.** Romanian's drafting words cross more than most:
«intersecție» is an osnap, a Boolean and, as «intersectare», a crossing window; «extindere»,
«extensie» and «prelungire» are Extend, the Extension snap, Zoom Extents and a file extension;
«tăiere» is Trim (Chelariu), Slice (the architecture book) and Cut (its shortcut list); «rețea» a
grid (the architecture book), a wireframe (Axinte), a mesh and a network, and «matrice» an array
and a matrix; «rotire» Rotate and, in the architecture book, Revolve; «deformare» Stretch and, in
the same book, Presspull; «linie ajutătoare» the extension line and, in the courses, the
construction line; «manipulator» a grip (Chelariu) and an object's handle (Timișoara); «unire»
Join where «reuniune» is Union; «anulare» Undo where the button «Anulați» is Cancel; «salt» is
Office's Go To; «comandă rapidă» a keyboard shortcut and, in the architecture book, an alias. Each
is given to one concept above, and the others take another word.

The Loft Settings dialog (LOFT's Settings, 13/12/2026) is ours (†) throughout, with no AutoCAD in
the language: English's labels (acadres 33662, 33771–33774, 9018, 9020) worded with the terms above
— «Setări trecere prin secțiuni», «Riglată», «Ajustare netedă», «Normală la:», «Unghiuri de
înclinare», «Închidere suprafață sau solid».

## Register

As Microsoft's Romanian style: sentence case, never English title case («Text multilinie», not
«Text Multilinie»), no capital for days, months or languages. A label that names a command, a
tool, a mode or a tab is a noun, the long infinitive where it is an action («Decalare», «Mutare»,
«Salvare», «Anulare»), as Office's own ribbon and File menu still show it («Lipire», «Copiere»,
«Salvare ca») and the courses gloss each command («OFFSET (decalarea)»); a button that answers a
dialog is the plural imperative, which Microsoft's guide (5.5.2) asks of buttons in place of the
long infinitive («Anulați», «Aplicați», «Închideți»; OK stays OK). An instruction is the polite
plural imperative with the guide's everyday verbs («Faceți clic», «Faceți clic dreapta»,
«Tastați», «Selectați», «Specificați», «Alegeți»), the reader addressed in the plural, with
«dumneavoastră» or «dvs.» only where a pronoun cannot be left out, as the guide asks. A command by
its global name in capitals after the feminine «comanda» («comanda OFFSET», «cu comanda TRIM»,
«comenzile de editare»), never articulated itself («OFFSET-ul»), what it does in Romanian at its
first mention («comanda OFFSET (decalare)»); an abbreviation takes the article after a hyphen, as
the guide's «USB-ul» («UCS-ul»); an alias is an «alias» (Timișoara's «forma scurtă [alias]»), a key
combination a «comandă rapidă». Keys as Microsoft's Romanian names them: `Enter`, `Esc`, `Shift`,
`Tab`, «tasta Spațiu», «săgeată în sus», and `Ctrl+Z` in a combination. AutoCAD in latin letters,
as Romania searches it; 2D and 3D in latin, «tridimensional» in prose.

**Typography.** The Romanian Academy's spelling (DOOM3, 2021): «â» inside a word and «sunt»
(«Româna», «câmp»), «î» at a word's start and end and after a prefix («reîncărcare»). Ș ș Ț ț with
the comma below (U+0218–U+021B), never the cedilla of Ş ş Ţ ţ (U+015E, U+015F, U+0162, U+0163),
which the older course PDFs still carry from the pre-Vista keyboards (Timișoara's and Chelariu's
«ştergere», «îngheţat»): a word copied from one is retyped. Quotes „…” (U+201E, U+201D), unspaced,
«…» only inside a quotation, never “…” or '…'; no space before any punctuation mark; an en dash
with spaces between phrases (« – »), a hyphen in compounds and joined forms («într-o», «UCS-ul»),
the em dash rare. A number and its unit spaced («10 mm», «99 %», but «90°»). The decimal comma in
prose and a period for thousands (`Intl.NumberFormat("ro")`: 1.234,5), dates «13 decembrie 2026»,
one to ten spelled out in running text but figures in technical text and labels, as the guide
asks; what is typed at the command line and what the engine prints is English AutoCAD's, with the
period, as the courses type it (`@10,0`, `0.5`).

## Search texts

Google's suggestions (`hl=ro`, `gl=ro` and `md`), 102 seeds (12 and 13/12/2026), and Search Console
(Romania 318 impressions in three months, Moldova 68, none on a Romanian query):
`docs/plans/ro-language.md`. Romanians type them without diacritics; the titles write them.

- **The generic terms**: «program de desenat online», «program desen tehnic online / gratuit»,
  «desen tehnic online», «program cad gratuit», «autocad online gratuit».
- **A command**: «comanda offset autocad», «comanda trim autocad», «comanda fillet autocad»,
  «comanda arie autocad»: «comanda» and the English name. Titles: «Comanda OFFSET în AutoCAD: …».
- **The command list**: «comenzi autocad», «lista comenzi autocad», «comenzi de baza autocad»,
  «comenzi autocad explicate», «comenzi de desenare / de editare in autocad».
- **Shortcuts**: «comenzi rapide autocad».
- **Practice and courses**: «exercitii autocad incepatori», «aplicatii autocad», «curs autocad
  incepatori», «tutorial autocad incepatori», «invata autocad pas cu pas».
- **DXF**: «ce este un fisier dxf», «deschidere fisier dxf», «deschide dxf online».
- **The guides**: «plan casa», «desen planul casei», «plan parter casa autocad»: the floor plan;
  «coordonate relative / polare / absolute autocad»: coordinates; «desen autocad 3d»: 2D to 3D;
  «autocad lt vs autocad»: the differences page.

## Script and font

Romanian is latin with five letters of its own: Ă ă (Latin Extended-A), Â â and Î î (Latin-1), and Ș
ș Ț ț with the comma below (Latin Extended-B, U+0218–021B), never the cedilla's Ş ş Ţ ţ, which are
Turkish's Ş ş and an old Ţ ţ that keyboards before Windows Vista's Romanian (Standard) typed; a test
holds every Romanian file to the comma (`i18n/normalization.test.ts`). Inter's and Geist Mono's latin
faces, cut to 400–700, hold Â â Î î and none of the others (read in their tables, 13/12/2026), so
Romanian's six join the letters' face of Polish, Czech, Hungarian and Turkish (`SCRIPT`'s
`latin-ext`, `lettersFontStack`), cut again from the same Fontsource files with them: 9,296 and 6,520
bytes where they were 9,244 and 6,448, the card's 5,324 and 4,132 (`assets/fonts/README.md`), and the
`unicode-range` of both root layouts gains U+0102–0103 and U+0218–021B. «Română» in another page's
language links takes the system's face, as «Čeština» (`marketing.css`), or every landing would fetch
Inter's Latin Extended file for its ă. Measured in Chrome on a production build of the draft (13/12/2026): `/ro`,
`/ro/draw`, `/ro/docs` and a command's page fetch the two latin faces and the letters' face, nothing
else; `/ro` weighs 250,921 bytes (Brotli, until the network is idle), 30,679 under the 275 KiB of a
page with a script's font. The share card draws ă, ș and ț in Satori from the letters' WOFF.

## Plurals

`Intl.PluralRules("ro")` has `one`, `few` and `other`: `one` is 1, `few` 0 and 2 to 19 (and 101 to
119…), `other` 20 and up, which takes «de» before the noun: «1 strat», «3 straturi», «20 de
straturi». A count that changes a word is a plural with all three wherever English prints a bare
number before a noun.

## Length

Romanian runs some 20–30 % longer than English, as French and Italian do, and its technical nouns
are long («Proprietăți», «Racordare», «Gestionare stiluri de cotare»). Checked in Chrome on the
production build (13/12/2026): every ribbon tab at 1280 px, the Layer Properties Manager, Properties
and Drawing Units with no text cut; at 360 px the landing is no wider than the screen once the
header's call, «Începeți să desenați», which broke over two lines, became «Desenați», as the other
languages shorten it («Dibujar», «Zeichnen»).

## Input

Romanian (Standard), the layout Windows and Linux offer first, types ă â î ș ț on the keys where
English has [ ] \ ; ', and every latin letter where English does: a command name is typed on it as
on an English layout. Checked in Chrome on the production build (13/12/2026), keys sent as Windows
sends them: `LINE` typed on the drawing starts LINE; ș and ț on Standard's own keys and ă by AltGr
(Ctrl+Alt) on Programmers' reach the command line as letters, not as a Ctrl shortcut, drawn with
the comma below.

## Going live

Measured on production builds (`vercel build`, offline; every page `○` or `●` but `/mcp`), each
landing's first load as Brotli q11 of every response until the network is idle, re-fetched from
the served output (Vercel's analytics scripts left out, as a local server answers them with its
404). Raw: `~/seo-data/raw-2026-12-12/landing-first-load-before-ro.json` and `-after-ro.json`.

- **Before**, on `dbec27d1`: `/` 233,439, `/es` 235,054, `/ar` 258,344, `/pt-br` 235,120, `/fr`
  235,720, `/it` 234,915, `/de` 235,216, `/ru` 268,569, `/pl` 251,604, `/cs` 251,556, `/hu` 251,797,
  `/ja` 235,555, `/ko` 235,268, `/zh-cn` 234,640, `/zh-tw` 234,825, `/vi` 253,321, `/id` 234,395,
  `/tr` 250,909, `/th` 254,791, `/he` 247,434, `/el` 249,355 (12/12's within 175 bytes).
- **Romanian live** (its link in every landing's three lists, hreflang, the sitemap, the letters'
  face cut again): `/` 233,421, `/es` 234,945, `/ar` 258,441, `/pt-br` 235,139, `/fr` 235,724 (20,276
  under its 250 KiB), `/it` 234,997, `/de` 235,243, `/ru` 268,576, `/pl` 251,668, `/cs` 251,724,
  `/hu` 251,989, `/ja` 235,573, `/ko` 235,301, `/zh-cn` 234,579, `/zh-tw` 234,897, `/vi` 253,282,
  `/id` 234,460, `/tr` 251,079, `/th` 254,787, `/he` 247,387, `/el` 249,470; **`/ro` 251,107**,
  30,493 under the 275 KiB of a page with a script's font. Every landing moved by −109 to +192
  bytes, a build's noise, a language's link and, on the four other pages with the letters' face,
  its 124 bytes more.
- **The fonts** (Chrome): `/ro`, `/ro/draw` and `/ro/docs` fetch the two latin faces and the
  letters' face, nothing else; `/` fetches the two latin faces, and its «Română» is drawn in the
  system's face.

## Review

Nobody who reads Romanian has reviewed it; a model read it a second time on 13/12/2026, three
agents that had not seen the plan, held to the keys, ICU, components, typography and the landing's
bytes, over the three catalogs, the seven written "Use" pages, the twelve exercises and the twenty
most searched commands' notes; every change was read again before its commit. What changed the
meaning: FILLET's «two lines need not meet», which read «must not meet»; RECTANG's «a rectangle
drawn after one carries it too», which spoke of the fillet alone; LAYER's off layer «cannot be
picked or snapped to», whose subject was wrong; «where AutoCAD…», read as a place, for «whereas»
in seven notes; EXPLODE's «a hair off», which took Offset's «decalat»; the landing's «No uploads»,
which read «nothing loaded»; «Send to my computer», which asked the reader to send it to the
writer's; the 3D heading's «new solids» for «new, and still partial»; and «încă parțial», left
without agreement after «solide 3D», in some twenty places. A native reader should look first at
the † terms, Sweep's «Profilare» (sheet-metal profiling to many engineers) and «Paralelipiped»
against «paralelepiped», both of which DOOM3 admits; and at Galați's AutoCAD handbook, which could
not be read.
