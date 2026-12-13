# Greek (`el`)

> **Command language:** `global`, English AutoCAD's. **Status:** `live` since 12/12/2026.
> **Review:** a model's second reading (12/12/2026); none by a native speaker yet.

`/el/draw` is English AutoCAD with its interface in Greek: palettes, menus, tooltips, the status bar
and the language menu speak Greek; the command line, the dynamic input, what is drawn on the canvas
and every technical value are English AutoCAD's. The plan and its research, the demand among them:
`docs/plans/el-language.md`.

## How the terms were chosen

No Autodesk source exists: there is no Greek AutoCAD and no Greek help, and the Greek courses teach
the English one, naming a command by its English name and explaining it in Greek («η εντολή TRIM»,
«Trim (ψαλίδισμα)», «το εργαλείο Offset»). Each term carries how it was chosen, as the other global
languages' do: **(C)** the word Greek AutoCAD courses, university and EPAL handouts and books use;
**(M)** the standard technical or mathematical term (the EPAL technical drawing books, ΕΛΟΤ's titles,
mathematics), or Microsoft's Greek word for a generic one; **(L)** worded from the English for want of
any precedent. **†** marks a choice a native review should settle first: where the sources keep the
English word or compete.

The sources, read on 12/12/2026:

1. **Courses and handouts**: Aristotle University of Thessaloniki's open course notes
   «Εφαρμογές Πληροφορικής στην Τοπογραφία» (Τσιούκας, 2014, units 1–7); the National Technical
   University of Athens' seminar handout «Εισαγωγή στο AutoCAD» (2008) and its civil engineering
   slides «Σχεδίαση Τεχνικών Έργων με Η/Υ»; the University of West Attica's notes «Σημειώσεις
   εισαγωγής στο πρόγραμμα AutoCAD» (IA216) and its Drawing and Modify handouts (NAFP162); the
   University of Thessaly's lab slides «Σχεδίαση με το AutoCAD» (CE151, of the ribbon); a TEI of
   Epirus thesis that is a whole Greek AutoCAD 2005 manual (Στράτος, 2007), the one source naming
   every object snap and layer state in Greek; a secondary-school teacher's AutoCAD lesson
   (Κοντάξης, 2006); the University of the Aegean's solid modelling notes (Αζαριάδης, 2014).
2. **Standard terms**: the ΙΤΥΕ «Διόφαντος» EPAL school books «Ο Η/Υ στο χώρο των κατασκευών»,
   «Στοιχεία Μηχανών – Σχέδιο» and «Τεχνικό Σχέδιο» (line types, dimensioning, views, machine
   parts); ΕΛΟΤ's Greek titles of EN ISO 128-2 and 129-1; the Greek Wikipedia's mathematics.
3. **Microsoft**: its Greek Localization Style Guide and its terminology collection (`GREEK.tbx`),
   and Office's Greek support pages (Undo, Redo).
4. **Other CAD in Greek**, as support only: Graphisoft Archicad's Greek help (a professional
   localization), LibreCAD's and FreeCAD's volunteer Greek catalogs.

Kallipos' «Σχεδίαση με Ηλεκτρονικό Υπολογιστή και συστήματα CAD» (Σαραφίδης, 2023), the most
authoritative modern Greek AutoCAD text, could not be read (its repository refuses automated
reads): no term rests on it, and it is the first thing a native review should read.

## Deviations

- **Forced by what does not exist:** there is no Greek AutoCAD — Autodesk ships 14 languages and
  Greek is not one — and whoever drafts in Greece and Cyprus works in the English one; the courses
  and the searches name every command by its English name («εντολή offset autocad», «εντολή fillet
  autocad»). So Greek's command language is the global one: the same names, aliases, prompts,
  keywords and canvas labels as `/draw` (the engine's Greek catalog holds only `interface`; `WHY` in
  `i18n/engine.ts`).
- **Typing a command:** the Greek layout types Greek letters, and its accent key is a dead key;
  Greek users switch to the English layout with Alt+Shift, in AutoCAD too. `/el/draw` takes what
  arrives, as AutoCAD does (`LINE` on the Greek layout arrives as «ΛΙΝΕ», an unknown command), leaves
  a composing key to the composition (`isImeKey`), and reads a Ctrl shortcut by its physical key
  (`shortcutKey`).
- **The tools' names:** the courses keep the English name and gloss it; the interface gives the
  Greek word where one is settled, and keeps the English only where the courses and every Greek CAD
  keep it (Spline, ViewCube in prose).

## Interface terms

The terms a user meets first, as the catalogs give them; the rest follow the same choices. The
sources above, 12/12/2026.

| Area | English | Greek |
| --- | --- | --- |
| The frame | Ribbon; tab; panel; toolbar; status bar; command line; palette | Κορδέλα (M) †, the courses name only the tab and the panel; καρτέλα (C); πίνακας (C) †, always with its name, since a Table is a «πίνακας» too; γραμμή εργαλείων (M); γραμμή κατάστασης (C); γραμμή εντολών (C); παλέτα (C) |
| Ribbon's tabs | Home, Insert, Annotate, View, Output | Κεντρική (M, Office's Home tab); Εισαγωγή (M); Σχολιασμός (L) †; Προβολή (M); Εκτύπωση (L) †, as «Έξοδος» is Exit's |
| Ribbon's panels | Draw, Modify, Layers, Block, Properties, Utilities, Clipboard | Σχεδίαση (C); Τροποποίηση (C) †; Στρώσεις (C) †; Μπλοκ (C) †; Ιδιότητες (C); Βοηθητικά (C); Πρόχειρο (M) |
| Object snaps | object snap; Endpoint, Midpoint, Center, Geometric center, Node, Quadrant | έλξη αντικειμένων (C: every Greek source's «έλξη»); Άκρο (C) †; Μέσο, Κέντρο (C); Γεωμετρικό κέντρο (L); Κόμβος (C); Τεταρτημόριο (C) |
|  | Intersection, Extension, Insertion, Perpendicular, Tangent, Nearest, Apparent intersection, Parallel | Σημείο τομής (C) †, never bare «Τομή» (Section's); Επέκταση (C), apart from Extend's «Προέκταση»; Σημείο εισαγωγής (C); Κάθετο, Εφαπτόμενο (C) †; Πλησιέστερο (C); Φαινομενικό σημείο τομής (L) †; Παράλληλο (C) |
| Status bar | Grid; Snap mode; Ortho mode; Polar tracking; Object snap tracking | Κάναβος (C), never «πλέγμα» (Mesh's); Έλξη στον κάναβο (C); Ορθογωνική σχεδίαση (C) †; Πολική ιχνηλάτηση (L) †; Ιχνηλάτηση έλξεων (L) † — the courses say ORTHO, POLAR, OTRACK |
|  | Dynamic input; Lineweight; Selection cycling; Model space | Δυναμική εισαγωγή (L); Πάχος γραμμής (C); Κυκλική επιλογή (L); Χώρος μοντέλου (L), ΜΟΝΤΕΛΟ on its button |
| Draw | Line, Polyline, Circle, Arc, Ellipse, Rectangle, Polygon | Γραμμή (C); Πολυγραμμή (C) †; Κύκλος, Τόξο, Έλλειψη (C); Ορθογώνιο, Πολύγωνο (C) |
|  | Hatch; Spline; Construction line; Ray; Region; Wipeout; Point | Διαγράμμιση (C) †, the courses' other word «γραμμοσκίαση»; Spline (C) †, kept and feminine; Ευθεία κατασκευής (L); Ημιευθεία (M); Περιοχή (C); Κάλυψη (L); Σημείο (C) |
|  | Text; Multiline text; Single-line text | Κείμενο (C); Κείμενο πολλών γραμμών (C); Κείμενο μίας γραμμής (L) |
| Modify | Move, Copy, Stretch, Rotate, Mirror, Scale | Μετακίνηση, Αντιγραφή (C); Τέντωμα (L) †; Περιστροφή (C); Κατοπτρισμός (C); Κλιμάκωση (C), apart from the ratio «κλίμακα» |
|  | Offset, Trim, Extend, Fillet, Chamfer | Παράλληλη αντιγραφή (C) †, never «μετατόπιση» (a displacement); Περικοπή (C) †, the courses' other word «ψαλίδισμα»; Προέκταση (C) †; Στρογγύλευση (C) †; Λοξότμηση (C) † |
|  | Explode, Join, Break, Erase; Match Properties | Διάσπαση (C); Συνένωση (C), apart from Union's «Ένωση»; Διακοπή (C) †; Διαγραφή (C); Αντιγραφή ιδιοτήτων (C) |
|  | Array (Rectangular, Polar, Path) | Συστοιχία (M) †: ορθογωνική, πολική, κατά διαδρομή (L) |
| 3D | Box, Cylinder, Cone, Sphere, Torus, Wedge, Pyramid | Κιβώτιο (L); Κύλινδρος, Κώνος, Σφαίρα (M); Τόρος (M) †; Σφήνα, Πυραμίδα (M) |
|  | Extrude, Revolve, Sweep, Loft, Presspull | Εξώθηση (L) †; Περιφορά (C); Σάρωση (C); Σύνδεση διατομών (L) †; Πίεση/Τράβηγμα (L), never «έλξη» (snap's) |
|  | Union, Subtract, Intersect; Section; Slice; a solid | Ένωση, Αφαίρεση (M); Αλληλοτομία (L) †, as «Τομή» is Section's; Τομή (M); Τεμαχισμός (C); στερεό (M) |
|  | Visual style: 2D Wireframe, Hidden, Realistic, Conceptual, Shaded | Οπτικό στυλ (L): Σκελετός 2D (L) †; Κρυφές ακμές (L); Ρεαλιστικό, Εννοιολογικό (L); Σκιασμένο (C) |
| Properties | Color, Layer, Linetype, Lineweight, ByLayer, ByBlock | Χρώμα (C); Στρώση (C) †, where the courses also write «layer», «διαφάνεια» or «επίπεδο»; Τύπος γραμμής (C) †; Πάχος γραμμής (C); Κατά στρώση, Κατά μπλοκ (C) † |
|  | Layer states: On, Off, Frozen, Thawed, Locked | Αναμμένη, Σβηστή (C); Παγωμένη, Ξεπαγωμένη (C); Κλειδωμένη (C) |
| Annotation | Dimension (the object; the act) | διάσταση; διαστασιολόγηση (C) |
|  | Linear, Aligned, Radius, Diameter, Angular, Baseline, Continue | Γραμμική (C); Ευθυγραμμισμένη (C); Ακτίνα, Διάμετρος (C); Γωνιακή (C); Από κοινή βάση (L) †; Συνέχιση (C) |
|  | Dimension style, Text style, Leader; dimension line, extension line | Στυλ διάστασης (C); Στυλ κειμένου (L); Γραμμή οδήγησης (C); γραμμή διάστασης (C); βοηθητική γραμμή (M) |
| Blocks | Block; Insert; Attribute | Μπλοκ (C) †, kept and invariable; Εισαγωγή (C); Χαρακτηριστικό (M) † |
| General | command; alias; object; option; prompt; default | εντολή (C); συντόμευση (C); αντικείμενο (C); επιλογή (C) †; προτροπή (C); προεπιλογή (C) |
|  | base point; grip; selection window; crossing selection; fence | σημείο βάσης (C); λαβή (C); παράθυρο επιλογής (C); παράθυρο διασταύρωσης (L) †; φράχτης (L) |
|  | drawing; drafting | σχέδιο (C); σχεδίαση (C), never «σχεδιασμός» (design) |
|  | Coordinates: absolute, relative, polar; UCS; WCS | απόλυτες, σχετικές, πολικές συντεταγμένες (C); UCS kept, glossed «σύστημα συντεταγμένων χρήστη» (C); παγκόσμιο σύστημα συντεταγμένων (C) |
|  | Pan, Zoom (Window, Extents, Previous), Orbit; ViewCube | Μετακίνηση προβολής (C); Ζουμ (C) †: παράθυρο, έκταση, προηγούμενη; Τροχιά (C); ViewCube † |
|  | Undo, Redo, Cancel, Open, Save, Save As, Close, Help | Αναίρεση, Ακύρωση αναίρεσης (M), «Επανάληψη» being Repeat's; Άκυρο (M); Άνοιγμα, Αποθήκευση, Αποθήκευση ως, Κλείσιμο, Βοήθεια (M) |
| Exercises' layers | Outline, Centre, Hidden, Dimensions | the EPAL books' line names (M) |

**One Greek word, one concept.** Greek's drafting words cross more than most: «τομή» is an
intersection, a section, a Boolean intersect and, in workshop talk, a cut; «πλέγμα» a grid, a mesh
and an array; «μετατόπιση» an offset, a displacement and a pan; «πίνακας» a panel, a table and a
matrix. Each is given to one concept above, and the others take another word.

The Loft Settings dialog (LOFT's Settings, 13/12/2026) is ours (†) throughout, with no AutoCAD in
the language: English's labels (acadres 33662, 33771–33774, 9018, 9020) worded with the terms above
— «Ρυθμίσεις σύνδεσης διατομών», «Ευθειογενής», «Ομαλή προσαρμογή», «Κάθετα σε:», «Γωνίες κλίσης»,
«Κλείσιμο επιφάνειας ή στερεού».

## Register

As Microsoft's Greek style: a label, a button, a menu item or a tab is a noun in sentence case
(«Αποθήκευση», «Άνοιγμα», «Μετακίνηση»), never English title case; an instruction is the polite
plural imperative («Κάντε κλικ», «Πληκτρολογήστε», «Επιλέξτε»), the reader addressed as «εσείς».
A command by its global name in capitals with the feminine article of «εντολή», «η εντολή OFFSET»,
«με την TRIM», what it does in Greek at its first mention; an alias is a «συντόμευση»; keys as
`Enter`, `Esc`, `Ctrl+Z`. AutoCAD in latin letters, as Greece searches it; 2D and 3D in latin,
«τρισδιάστατο» in prose.

**Typography.** Monotonic, NFC. The question mark is «;» and the ano teleia «·», which NFC writes as
U+003B and U+00B7. Quotes «…», unspaced. Capitals without the tonos: a word in capitals in a catalog
is written without it, and `text-transform` drops it by the page's `lang`. The decimal comma in
prose (`Intl.NumberFormat("el")`: 1.234,5); what is typed at the command line and what the engine
prints is English AutoCAD's, with the period, as the courses type it (`@0.10,0`).

## Search texts

Google's suggestions (`hl=el`, `gl=gr` and `cy`), 102 seeds (12/12/2026), and Search Console
(Greece 346 impressions in three months, none on a Greek query): `docs/plans/el-language.md`.

- **The generic terms**: «πρόγραμμα σχεδιασμού δωρεάν», «σχεδίαση online», «τεχνικό σχέδιο
  online», «πρόγραμμα cad δωρεάν».
- **A command**: «εντολή offset autocad», «εντολή fillet autocad», «scale στο autocad»: «εντολή»
  and the English name. Titles: «Εντολή OFFSET στο AutoCAD: παράλληλη αντιγραφή».
- **The command list**: «εντολές autocad», «βασικές εντολές autocad», «χρήσιμες εντολές autocad».
- **Shortcuts**: «συντομεύσεις autocad».
- **Practice**: «ασκήσεις autocad», «ασκήσεις autocad 2d», «σχέδια autocad για εξάσκηση».
- **DXF**: «πώς ανοίγω αρχείο dxf», «αρχείο dxf τι είναι», «άνοιγμα αρχείου dxf».
- **The guides**: «σχεδίαση κάτοψης online», «πώς κάνω κάτοψη στο autocad»: the floor plan;
  «πολικές / απόλυτες / σχετικές συντεταγμένες autocad»: coordinates; «autocad 3d», «τρισδιάστατο
  σχέδιο»: 2D to 3D; «autocad lt vs autocad»: the differences page.

## Script and font

Inter has Greek, Geist Mono none. Greek's face is **Inter's own Greek**: Google Fonts' `greek` subset
of Inter (U+0370–03FF, what monotonic Greek writes) with its weight axis cut to the site's 400–700,
as the latin faces are, 12,468 bytes where Google serves 18,908 whatever range is asked
(`assets/fonts/README.md`), declared by `next/font/local` in both root layouts with `preload: false`
and named only by a Greek page's stack, before Inter and Geist Mono (`SCRIPT`'s `greek`,
`lettersFontStack`): Google's Greek file is never fetched, and a Greek letter in a monospace run is
Inter's rather than a local Arial's. A Greek label or value in a mono utility takes the sans, as
Arabic's and Hebrew's do: Geist Mono's spaces and digits beside Inter's letters read as gaps.
«Ελληνικά» in another page's language links takes the system's face (`marketing.css`), or every
landing would fetch Google's Greek file through Inter's family. The share card: Fontsource's Inter
600 `greek` subset (10,032 bytes), loaded for a Greek card only.

## Plurals

`Intl.PluralRules("el")` has `one` and `other`: a count that changes a word («1 στρώση», «3
στρώσεις») is a plural with both wherever English prints a bare number before a noun.

## Length

Greek runs some 20–30 % longer than English, and its technical nouns are long («Διαστασιολόγηση»,
«Στρογγύλευση»): the ribbon's labels take the glossary's short forms («Παράλληλη» for Offset's
button) and are checked at 1280 px in the browser.

## Input

The Greek layout types Greek letters, and its accent key (΄, ¨) is a dead key. Checked in Chrome on
the production build (12/12/2026): «ΛΙΝΕ» typed on the drawing answers `Unknown command`, as
AutoCAD does; in the command line, Windows' way (a `keydown` of `Dead`, then «ά») and Linux's (a
composition, then «έ») both leave the composed letter.

## Going live

Measured on production builds (`vercel build`, offline; every page `○` or `●` but `/mcp`), each
landing's first load as Brotli q11 of every response until the network is idle, re-fetched from
the served output.

- **Before**, Greek still a draft (`0783d1b0`): `/` 233,349, `/es` 234,844, `/ar` 258,235,
  `/pt-br` 234,965, `/fr` 235,649, `/it` 234,938, `/de` 235,120, `/ru` 268,420, `/pl` 251,500,
  `/cs` 251,386, `/hu` 251,691, `/ja` 235,379, `/ko` 235,209, `/zh-cn` 234,514, `/zh-tw` 234,718,
  `/vi` 253,104, `/id` 234,287, `/tr` 250,883, `/th` 254,575, `/he` 247,206.
- **Greek live** (its link in every landing's three lists, hreflang, the sitemap, the stylesheets'
  Greek rules): `/` 233,453, `/es` 234,881, `/ar` 258,424, `/pt-br` 235,194, `/fr` 235,717 (20,283
  under its 250 KiB), `/it` 235,030, `/de` 235,267, `/ru` 268,504, `/pl` 251,600, `/cs` 251,525,
  `/hu` 251,802, `/ja` 235,492, `/ko` 235,246, `/zh-cn` 234,655, `/zh-tw` 234,803, `/vi` 253,268,
  `/id` 234,422, `/tr` 250,850, `/th` 254,740, `/he` 247,475; **`/el` 249,353**, 32,247 under the
  275 KiB of a page with a script's font, 6,647 under even a latin page's 250. Every landing moved
  by −33 to +269 bytes, within a build's noise and a language's link.
- **The fonts** (Chrome): `/el` and `/el/draw` fetch the two latin faces and the Greek cut
  (12,468), nothing else; `/` fetches the two latin faces, and its «Ελληνικά» is drawn in the
  system's face.
- **The browser** (Chrome): the landing at 360 px, nothing wider than the screen; the editor at
  1280×720, every ribbon tab, the Layer Properties Manager, Properties and Drawing Units with
  nothing cut, the palettes' titles in capitals without the tonos («ΔΙΑΧΕΙΡΙΣΗ ΙΔΙΟΤΗΤΩΝ
  ΣΤΡΩΣΕΩΝ»), the landing's labels too («ΕΝΤΟΛΕΣ»); at 1280 px the Home tab folds Properties,
  Utilities and Clipboard to buttons whose titles are cut («Βοηθητ…»), as German's, Russian's and
  Spanish's are. The share card with its eyebrow in capitals without the tonos.

## Review

Nobody who reads Greek has reviewed it; a model read it a second time on 12/12/2026, three agents
that had not seen the plan, over the three catalogs, the "Use" pages, the twelve exercises and the
twenty most visited command notes. They fixed what changed the meaning — 3D solids «ακόμη μερικά»,
which reads "a few more", for «ακόμη μερική υποστήριξη», "still partial", in some twenty pages; a
symmetric part «drawn by half» for «draw half and mirror it»; RECTANG's Area «computed together
with the corners» for «allowing for the filleted or chamfered corners»; TRIM's and EXTEND's Fence
«every object that crosses» for «every object the fence crosses»; a polar array's Direction
«Διεύθυνση» (a line's direction) for «Κατεύθυνση» (its sense); the text justification «Μέση
κέντρο», not Greek; holes given as «οπές 14» for «Ø14»; «μεταφόρτωση», which means both upload and
download, for «ανέβασμα» — and patterns across the notes: the article's final ν before a latin
command name by the school rule, «σχετικά ως προς» for relative coordinates, a system variable
feminine through «η μεταβλητή». A native reviewer should look first at: the † terms, above all
«Στρώση» (Layer, where courses also say «layer», «διαφάνεια» or «επίπεδο»), «Περικοπή» (Trim, the
courses' other word «ψαλίδισμα»), «Παράλληλη αντιγραφή» (Offset), «Εξώθηση» (Extrude), «Σύνδεση
διατομών» (Loft), «Αλληλοτομία» (Intersect) and «Κορδέλα» (the ribbon); «συνεδρία» for a session;
the exercises' trade words («σφηνόδρομος», «πλήμνη», «ρίχτι», «πάτημα»); and Kallipos' AutoCAD
chapter (Σαραφίδης, 2023), which could not be read.
