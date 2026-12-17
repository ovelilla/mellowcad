# Dimensions

### The dimension object

**Implemented:**

- **The measurement** as ISO-25 writes it: DIMDSEP's comma and DIMZIN 8's trailing zeros dropped
  from a length (`12,5`, `100`, `0`, `0,5`, `1234,57`; p02), an angle keeping its zeros (DIMAZIN 0:
  `22,50°` at DIMADEC 2, p366); a Text override's `<>` drawn so (`12,5 mm`, p15), a radial one's
  with its symbol (`R50 TYP`, p320, p329). The command line writes it with a point and no trailing
  zeros, an angle's too and no degree sign: `Dimension text = 12.5`, Text's `<12.5>`, `<90>` (p01,
  p15, p342, p359, p366). A style's separator (`,`, `.`, space) and trailing zeros are set in
  the Dimension Style Manager's Primary Units; a file before version 34 reads ISO-25's.
- **Grips** as AutoCAD's (desktop d01-1): a linear or aligned one's two origins, its dimension
  line's two ends and its text; a radius's centre, rim point and text; a diameter's two rim points
  and text; an angular one's vertex, two endpoints, a point on its arc and text. The text's grip is
  its middle until moved (d04-2: Text position Y 11.875 over a line at 10), a radial one's the end
  of its leader. An origin's drag restates the measurement; a dimension line end's moves the line
  through the point; the text's is Move with Dim Line: the line goes through the point and the text
  stays where it was put, above it (d03-1, DXF 11 with flag 70's 128), a radial one's leader
  swinging round to it; a diameter's rim point turns its line about the centre. Each is one undo
  step. A moved text goes with every transform, DIMSPACE and a later move of its line; STRETCH
  catching it alone takes the line along (transforms/p275).
- **The Properties palette** (desktop d04-1 to d04-7): the title per kind (Rotated, Aligned,
  Radial, Diametric, Angular Dimension), also in the object type drop-down; Dim style is General's
  picker (as the text's); Misc's Annotative (No); Lines & Arrows' Arrow size, Center mark size (a
  radial one's), Ext line ext, Ext line offset; Text's Text height, Text offset, Text position X
  and Y (typeable: Move with Dim Line, DIMTMOVE 0), Text rotation (typeable, 0 the line's own
  direction), Measurement as drawn, greyed, Text override (typeable, empty gives the measurement
  back); Fit's Dim scale overall; Primary Units' Decimal separator, Suppress trailing zeros,
  Precision. No definition point row, as AutoCAD's.
- **The shortcut menu** over dimensions alone (d07-1): Dimension Style ▸ lists the table's styles,
  theirs checked, and puts them on the one chosen in one step (U names it as the drop-downs'
  `CHPROP`, unverified for this entry).
- **Its overrides of its style**, as AutoCAD keeps them on the object (DIMOVERRIDE, a palette
  edit; a DXF's DSTYLE xdata, colors/s01), of the variables a style holds here (DIMTXT, DIMASZ,
  DIMEXO, DIMEXE, DIMGAP, DIMDLI, DIMCEN, DIMDEC, DIMADEC, DIMDSEP, DIMZIN's 8, DIMTOFL,
  DIMSCALE): drawn, measured and written with them, shown in the palette's rows, kept by every
  transform and copy, and listed by LIST under `dimension style overrides:` alphabetically, a
  distance at LUPREC, a switch in -DIMSTYLE's words (`DIMTOFL     Off`, es `DES`), with the DIMUPT
  On a radial one has (colors/s01, s02 in the ten console languages; the Italian line was missing
  until then); DIMSPACE's Auto reads the base dimension's DIMDLI with them. AutoCAD's console opens
  the DXF written from AutoCAD's own file (2000 and 2018, text and binary) without an AUDIT error
  and lists the same overrides (colors/v01), but the radial one's DIMUPT, which is not written.

**Missing:**

- **The grips' hover menus** (d02): the text's Stretch, Move with Dim Line, Move Text Only, Move
  with Leader, Above Dim Line, Center Vertically, Reset Text Position (d02-1); a dimension line
  end's Stretch, Continue Dimension, Baseline Dimension, Flip Arrow (d02-2); an origin has none
  (d02-3). The plain drag is each one's default (Move with Dim Line, Stretch). Ctrl-cycling the
  grip modes is not built either.
- **Making an override**: DIMOVERRIDE and an edit of a style's row in the palette, which make one
  on the object; a dimension holds only those a DXF brings, and none of a variable no style holds
  here (DIMCLRD, DIMUPT…: dropped on opening). MATCHPROP's Dimension gives the style alone;
  whether AutoCAD's carries the overrides too is **unverified**.
- **The shortcut menu's** Precision ▸ and Remove Style Overrides (nothing here makes or removes
  an override: only a DXF brings one), Annotative Object Scale ▸ (greyed there; no annotative scaling); what Dimension Style
  ▸ lists beyond the styles was not seen.
- **The palette's** rows for what is not modelled: Associative, Arrow 1 and 2, the dimension and
  extension lines' lineweights, colours, linetypes and suppression, Ext line fixed, Fill color,
  Fractional type, Text color, Text outside / inside align, Text pos hor / vert, Text style, Text
  view direction, the Fit rows but Dim scale overall, the Primary Units rows but the three, Alternate
  Units and Tolerances. The style's rows are read-only: an edit there is an override AutoCAD keeps
  on the object. A fractional Measurement (d04 showed `40`) and an angular one's Precision row
  (DIMDEC here) are **unverified**; so are the Arabic titles, groups and rows (the Spanish and
  Portuguese ones are `ax26res.dll`'s by id, 141–235 and 287–292).
- A text at its default place caught alone by STRETCH stays (its place needs the style); DIMZIN's
  other bits (leading zeros, feet and inches), DIMAZIN, DIMTMOVE (always 0: the text keeps its
  line).

### `DIMLINEAR` / `DIMLIN` / `DLI` · es `ACOLINEAL` / `ACOLIN` / `DIMLIN` · pt-BR `COTALINEAR` / `CLI` / `DIMLIN` · fr `COTLIN` / `LI` / `COTHOR` / `COTROTATION` / `COTVERTICAL` · it `DIMLINEARE` / `DLI` · de `BEMLINEAR` / `BMLIN` · ru `РЗМЛИНЕЙНЫЙ` / `РЛИ` · pl `WYMLINIOWY` / `WL` / `WYMLIN` · cs `KÓTYPŘÍM` / `KPM` / `KOTYPM` · hu `MÉRETHOSSZ` / `MHO` / `MHOSZ`

**Implemented:** the prompts AutoCAD 2027's console asks, written answered (p01, p104, p126, p129,
p137): `Specify first extension line origin or <select object>:` (Enter: `Select object to
dimension:`), `Specify second extension line origin:`, `Non-associative dimension created.`
(origins given as points; no dimension is associative here), `Specify dimension line location or
[Text/Angle/Horizontal/Vertical/Rotated]:` (`[Text/Angle]` once Horizontal or Vertical is set,
through Text and Angle too; after Rotated the whole list again), Text's `Enter dimension text
<100>:`, Angle's `Specify angle of dimension text:`, Rotated's `Specify angle of dimension line
<0>:`, then `Dimension text = 100`; refusals `Invalid point input.`, `Invalid Input.`, `*Invalid
selection*` / `Expects a single object.` (p106, p125); es from the console and Autodesk's dimension
table (`Especifique el origen de la primera línea de referencia o <designar objeto>`, `Especifique
una ubicación de línea de cota o`, `Designe ángulo de texto de cota`, `Designe ángulo de línea de
cota`, `Texto de cota = `).

- **The object pick** takes a line's or an arc's endpoints, a polyline's picked segment's, and a
  circle's diameter along the direction the location settles on, the first origin towards it
  (p109, p114, p115); a typed point picks there (p104), a locked layer's object too (p121), and so
  does an object inside a block reference, as the reference shows it (p148). A miss says `No object
  selected.`, a text too (p118); an ellipse, a spline or a dimension `Object selected is not a
  line, arc or circle.` (es `El objeto designado no es ni una línea ni un círculo.`, table 18669;
  p116, p117, p120). The object under the cursor rolls over in the hover glow. Enter there ends
  with nothing made (p105).
- **The direction**, left free: a location above or below the origins, within their X extent,
  measures horizontally; beside them, within their Y extent, vertically; inside their box or at a
  corner the last band's choice holds, horizontal first, as the jig is dragged (p139, p141, p142,
  desktop d06). A circle's bands are its extent (**unverified**: p109 and p114 stand in both).
- **Text** starts empty, and Enter with nothing typed clears an override (p164); **Angle** 0, or
  Enter before any angle, leaves the text in its own direction, Enter after one keeps it (p132,
  p143, p163), and `<30` is 30 (p130); **Rotated** always offers `<0>`, where Enter keeps a
  rotation already set (p165).
- LASTPOINT is the location after (p140); the dimension lies at the current ELEVATION (p158,
  p169); Enter at the second origin or the location ends with nothing made (p123, p124); a
  preselection is dropped and nothing is left selected (p149). The location has no base point
  (the trace's UseBasePoint false, p01): Ortho and Polar leave it alone (**unverified** on the
  desktop, which decides where a command draws its own jig).
- `<select object>` takes a 3D polyline's segment picked, its ends at their Z (3dpoly/p25).

**Missing:** Mtext (a dimension's text is one line); AutoCAD breaks the location prompt after its
`or`, written here on one line; with an explicit Angle, AutoCAD centres the text on the dimension
line (p129, p168), drawn here above it as without one; a hatch picked says `No object selected.`
(**unverified**: not probed).

### `DIMALIGNED` / `DAL` · es `ACOALINEADA` / `ACOALI` · pt-BR `COTAALIN` / `COA` / `DIMALI` · fr `COTALI` / `COTA` · it `DIMALLINEATA` / `DAL` · de `BEMAUSG` / `BMA` · ru `РЗМПАРАЛ` / `РПА` · pl `WYMNORMALNY` / `WN` / `WYMNO` · cs `KÓTYSROVNEJ` / `KSO` / `KOTYSO` · hu `MÉRETILLESZT` / `MIL` / `MILL`

**Implemented:** DIMLINEAR's prompts with `[Text/Angle]` (p01, p143), its object pick, Text and
Angle (es `Designe ángulo de texto de cota`, as the console asks, though the table words
DIMALIGNED's otherwise, p143); a circle's diameter through the pick (p147, p167).

**Missing:** Mtext (a dimension's text is one line); the text centred under an explicit Angle, as
DIMLINEAR's.

### `DIMHORIZONTAL` · es `ACOHORIZONTAL` · pt-BR `COTAHORIZONTAL` · fr `COTEHORIZONTALE` · it `DIMORIZZONTALE` · de `BEMHORIZONTAL` · ru `РЗМГОРИЗ` · pl `WYMPOZIOMY` · cs `KÓTYHORIZ` · hu `MÉRETVÍZSZ`

**Implemented:** DIMLINEAR measuring horizontally whatever the location, its location prompt
offering `[Text/Angle]` (p100, p101, p113). Typed only: no ribbon panel offers it.

**Missing:** as DIMLINEAR's.

### `DIMVERTICAL` · es `ACOVERTICAL` · pt-BR `COTAVERTICAL` · fr `COTEVERTICALE` · it `DIMVERTICALE` · de `BEMVERTIKAL` · ru `РЗМВЕРТИК` · pl `WYMPIONOWY` · cs `KÓTYVERT` · hu `MÉRETFÜGG`

**Implemented:** DIMLINEAR measuring vertically whatever the location, `[Text/Angle]` (p100, p101,
p113). Typed only.

**Missing:** as DIMLINEAR's.

### `DIMROTATED` · es `ACOGIRADA` · pt-BR `COTAROTACIONADA` · fr `COTEPIVOTEE` · it `DIMRUOTATO` · de `BEMDREHEN` · ru `РЗМПОВЕРН` · pl `WYMOBRÓCONY` · cs `KÓTYOTOČ` · hu `MÉRETELFORGATOTT`

**Implemented:** `Specify angle of dimension line <0>:` first (a number, or two points: ` Specify
second point:`), then DIMLINEAR's prompts measuring along that angle, `[Text/Angle]` at the location
(p100, p101, p112). Typed only.

**Missing:** as DIMLINEAR's.

### `DIMBASELINE` / `DBA` · es `ACOLINEABASE` / `ACOLINE` · pt-BR `COTALINBASE` / `CLB` / `DIMBASE` · fr `COTLIGN` / `COTL` · it `DIMLBASE` / `DBA` · de `BEMBASISL` / `BMB` / `BASISLINIE` · ru `РЗМБАЗОВЫЙ` / `РБА` · pl `WYMBAZA` / `WB` / `WYMBA` · cs `KÓTYZÁKL` / `KZA` / `KOTYZA` · hu `MÉRETBVONAL` / `MBA` / `MBAZIS`

**Implemented:** `Specify second extension line origin or [Select/Undo] <Select>:` (Undo offered
with nothing to undo too, as AutoCAD's; with nothing left, `Command has been completely undone.`,
p213, p215), `Dimension text = …` after each, `@` read from LASTPOINT, which the chain's points
leave where it was (p229–p231), `Select base dimension:` (`No object selected.`;
`Expects a point or Last`), a pick, a point typed there (p208, p227) or `Last` (the chain grows
from the extension line nearer the WCS origin, whatever the UCS, p222, p241); a radial dimension
picked or Last, `Linear, ordinate, or angular associative dimension required.`, es
`Requiere una cota asociativa lineal, de coordenada o angular.`, and asked again (p237, p401); es
`Especifique un origen de la segunda línea de referencia o [Designar/desHacer] <Designar>`,
`Designe cota base`. Opens on the last dimension made since the drawing was opened or started
(p400: a drawing reopened asks Select), a radial one skipped (p223). Chains from the first
extension-line origin, spaced by the current style's DIMDLI at the base style's DIMSCALE (p233,
p242–p244, p264); makes rotated dimensions along the base's axis, an aligned base's too (p240,
p219), in the base's style and layer (DIMCONTINUEMODE 1, p232) with the current colour, linetype
and lineweight

**Missing:** DIMASSOC associativity (id-stability cost, deferred), ordinate chaining, angular
chaining: AutoCAD chains an angular dimension made last or picked (p224, p236); here one made last
opens at Select, and one picked or Last is refused as a radial one is (the WHY on `isChainable`).
**Unverified:** what AutoCAD says to a pick on an object that is no dimension (here
`No object selected.`); whether a dimension copied, pasted or exploded counts as made in the
session (here it does: any object the opened file did not hold)

### `DIMCONTINUE` / `DCO` · es `ACOCONTINUA` / `ACOCONT` · pt-BR `COTASERIE` / `CSE` / `DIMCONT` · fr `COTCONT` / `COTN` · it `DIMCONTINUA` / `DCO` · de `BEMWEITER` / `BMWT` · ru `РЗМЦЕПЬ` / `РЦП` · pl `WYMSZEREG` / `WS` / `WYMSZ` · cs `KÓTYŘET` / `KRE` / `KOTYRE` · hu `MÉRETFOLYTAT` / `MFO` / `MFOLY`

**Implemented:** DIMBASELINE's prompts and bases, its own `Select continued dimension:` (es
`Designe cota continua`; a radial picked refused, p402); `@` from LASTPOINT (p230); chains from
the second extension-line origin on the base's dimension line, rotated dimensions along the base's
axis in its style and layer (DIMCONTINUEMODE 1) with the current colour, linetype and lineweight

**Missing:** as DIMBASELINE's

### `DIMSPACE` · es `ACOESPAC` · pt-BR `ESPACOCOTA` · fr `ESPACECOTES` · it `SPAZIOQUOTE` · de `BEMPLATZ` · ru `РЗМСМЕЩ` · pl `PRZESTRZWYM` · cs `KÓTMEZERA` · hu `MÉRETKÖZ`

**Implemented:** `Select base dimension:` (es `Designar cota base`) — a pick, a point typed there
(erase/p221, p256) or `Last` (p257); one that is no dimension `Selected object is not a dimension.`
(es `El objeto designado no es una cota.`, p258), nothing `No object selected.` (p259), and asked
again —, `Select dimensions to space:` with MOVE's counts (es `Designe cotas para intervalo`),
finding every dimension, one at an angle to the base too, which spacing leaves where it is, and
saying `0 found` for what is no dimension, which starts the total (`0 found, 0 total`, erase/p221,
p244, p256); Enter on an empty set ends (p262). A set selected before the command is the set,
counted with the base after its pick (`3 found`), the value asked next (p246, p239). Both
questions end without a space after the colon in every language (AcDimRes 5994, 5995), so the
history writes the answer against it, `Select base dimension:50,-40` (p260, erase/p256).
`Enter value or [Auto] <Auto>:` (es `Indique valor o [Auto] <Auto>`) is a keyword prompt read by
its leading number (`FOO` 0, `7FOO` 7, `12,10` 12, p251, p268, p225), no point or distance; a
negative one `Invalid spacing value, spacing value cannot be negative.` (p250); Auto (2×DIMTXT,
DIMSCALE-aware, p266), 0 = line up, per-side ranking, linear and aligned together (p263), aligned
at an angle spaced along their normal (p256)

**Missing:** angular dimensions, "if necessary" collision-only respacing (always respaces, by
design). **Unverified:** what AutoCAD says to a radial or angular base (here it is passed over in
silence)

### `DIMRADIUS` / `DIMRAD` / `DRA` · es `ACORADIO` / `ACORAD` · pt-BR `COTARAIOS` / `CRA` / `DIMRAD` · fr `COTRAYON` / `COTY` · it `DIMRAGGIO` / `DRA` · de `BEMRADIUS` / `BMRAD` · ru `РЗМРАДИУС` / `РРА` · pl `WYMPROMIEŃ` / `WR` / `WYMR` · cs `KÓTYRÁDIUS` / `KRA` / `KOTYRA` · hu `MÉRETSUGÁR` / `MSU` / `MSUG`

**Implemented:** `Select arc or circle:` (es `Designe un arco o un círculo`; FOO `Expects a single
object.`, p307), a circle, arc or polyline arc segment picked, on a locked layer too (p315), or a
point typed there (p300); any other object `Object selected is not a circle or arc.` (es `El objeto
designado no es ni un círculo ni un arco.`) and asked again, nothing asked again in silence
(p309–p314). `Dimension text = 50` right after the pick, then `Specify dimension line location or
[Text/Angle]:` (es `Especifique una ubicación de línea de cota o`, p300 es); Text, Angle (`<30`
too); the direction from the location; Enter places it at the cursor (p317, p333, desktop d06). The
pick and the location are LASTPOINT, and `@` at the location reads from the pick (p318, p336). The
location has no base point: no Ortho or Polar there (UseBasePoint false). Drawn as the exploded
dimension (p300, p301, p306, p321): the text centred on the location, one run from its far end to
the base of the one arrowhead on the rim, inside or out, measured by the text's ink and DIMGAP;
outside, DIMTOFL's line from the centre (ISO-25) or DIMCEN's mark (DIMTOFL off); under an Angle the
text's middle on the line, the run stopping at its box.

**Missing:** Mtext, extension beyond the arc sweep (clamped to the sweep), a pick inside a block
reference (the prompt is a nested pick, p300's trace), DIMCEN negative centrelines, DIMATFIT and
DIMTOH (ISO-25 writes the text along the leader with no landing, desktop d04).

### `DIMDIAMETER` / `DIMDIA` / `DDI` · es `ACODIAMETRO` / `ACODIA` · pt-BR `COTADIAMETRO` / `CDI` / `DIMDIA` · fr `COTDIA` / `CM` · it `DIMDIAMETRO` / `DDI` · de `BEMDURCHM` / `BMD` · ru `РЗМДИАМЕТР` / `РДИ` · pl `WYMŚREDNICA` / `WD` / `WYMD` · cs `KÓTYPRŮM` / `KPR` / `KOTYPR` · hu `MÉRETÁTMÉRŐ` / `MAT` / `MATM`

**Implemented:** DIMRADIUS's prompts, refusals and placement, reporting the diameter; inside one
run to one arrowhead (p302); outside DIMTOFL's line across from rim to rim, the far arrowhead
outside on a stub as long as it (p303). The sign is drawn Ø (U+00D8) where AutoCAD writes ∅
(U+2205): the drawing font has no ∅, and Ø's ink is the width AutoCAD lays out (p302, p329).

**Missing:** what DIMRADIUS lacks; **unverified**: outside with DIMTOFL off (the centre mark and
the far arrowhead on its stub, not probed).

### `DIMANGULAR` / `DIMANG` / `DAN` · es `ACOANGULAR` / `ACOANG` · pt-BR `COTAANG` / `CANG` / `DIMANG` · fr `COTANG` / `CAN` · it `DIMANGOLO` / `DAN` · de `BEMWINKEL` / `BMWIN` · ru `РЗМУГЛОВОЙ` / `РУГ` · pl `WYMKĄTOWY` / `WK` / `WYMK` · cs `KÓTYÚHEL` / `KUH` / `KOTYUH` · hu `MÉRETSZÖG` / `MSZ` / `MSZOG`

**Implemented:** `Select arc, circle, line, or <specify vertex>:` (es
`Designe arco, círculo, línea o <designar vértice>`), `Select second line:`, Enter's
`Specify angle vertex:`, `Specify first angle endpoint:`, `Specify second angle endpoint:` (es
`Designe vértice del ángulo`,
`Designe primer punto final del ángulo`, `Designe segundo punto final del ángulo` — the 2027
console's words since its update; the release's language pack said `primer extremo`) and
`Non-associative dimension created.`; the circle form's own `Specify second angle endpoint:` (es
`Precise segundo punto final del ángulo`, p342 es), its two endpoints taken onto the circle (p342,
p343); `Specify dimension arc line location or [Text/Angle]:` (es `Designe ubicación del arco de
línea de cota o`), then `Dimension text = 90` (Text's `<90>`, no degree sign; p342, p359); arc,
circle, line pair (two segments of one polyline too, p367) and three-point vertex forms; Text,
Angle; reflex angle chosen by location; a line pair measures the sector of the four holding the
location (p344–p348). Refusals: `Object selected is not a line, arc or circle.` (p354, p355),
`Object selected is not a line.` at the second (p358), and the same segment again or a parallel line
says `Lines are parallel.` and ends (p349, p350). Locked lines are taken (DIMRADIUS's p315; for
DIMANGULAR **unverified**) and a point typed at either object prompt picks there; every pick and
point is LASTPOINT and `@` at the location reads it (p335, p362). The location has no base point (UseBasePoint false, p340). Extension lines run out
to an arc beyond an endpoint or in to one short of it, DIMEXO and DIMEXE either way (p340, p342); a
line pair's none where its arc crosses the lines (p344, p346). Enter at the location ends with
nothing, as the console's (p369). DIMADEC formatting.

**Missing:** Quadrant (deferred), DIMAUNIT, chaining and spacing (see DIMBASELINE/DIMSPACE), a pick
inside a block reference. A line pair's dimension keeps the points where its arc met the lines, not
the lines: an arc moved later keeps its extension lines from there, where AutoCAD re-measures
against the lines; where a line does not reach the location's side of the vertex, what AutoCAD
takes is **unverified**.

### `LEADER` / `LEAD` · es `DIRECTRIZ` / `DIREC` · pt-BR `LINHACHAM` / `LCHAM` / `LEAD` · fr `LREPERE` · it `DIRETTRICE` · de `FÜHRUNG` · ru `ВЫНОСКА` · pl `LODNIES` / `LO` / `LODN` · cs `ODKAZ` / `ODK` · hu `MUTATÓ` / `MUT`

**Implemented:** the leader — a model type of its own (DXF LEADER: its vertices, the hook line among
them, an arrowhead, straight or spline, its dimension style and the overrides its palette shows,
its annotation) — and LEADER as AutoCAD 2027's console asks it (probes leader/p01–p06, p17;
AcDimRes 5507–5533): `Specify leader start point:`, `Specify next point:`, then `Specify next
point or [Annotation/Format/Undo] <Annotation>:` for as many points as wanted (es `Precise punto
inicial de directriz`, `Precise siguiente punto o [Anotación/Formato/desHacer]`; pt-BR `Especificar
ponto inicial da linha de chamada`, `[Anotação/Formato/Desfazer]`; fr `Indiquez le point de départ
de la ligne de repère`, `[Annotation/Format/annUler]`; it `Specificare il punto iniziale della
direttrice`, `[Nota/Formato/Annulla]`). Enter at the first two points ends it and makes nothing;
Undo takes back the last point and is refused at the second with `Invalid Input.` (p03, p04).
Format's `Enter leader format option [Spline/STraight/Arrow/None] <Exit>:` sets how the leader is
made and goes back to the point prompt, Enter too. Annotation, or Enter: `Enter first line of
annotation text or <options>:` and `Enter next line of annotation text:` until an empty line, the
lines an MTEXT's paragraphs (p01); Enter at the first asks `Enter an annotation option
[Copy/None/Mtext] <Mtext>:` — Mtext opens the in-place editor at the end, with no box (desktop
d01); Copy asks `Select an object to copy:` and puts a copy of an MTEXT or a TEXT (an MTEXT, Middle
Left or Right) or of a block reference (at the end, its scale kept, its angle 0) there, refusing
anything else with `Please select an mtext, text, block reference, or tolerance object.` (p06,
p19); None makes the leader alone (p05). The text is the current style's, DIMTXT × DIMSCALE tall,
of no width, DIMGAP after the end along the horizontal: with DIMTAD 1 (ISO-25's) Bottom Left
DIMGAP above the line, with 0 Middle Left on it; before the end, Right (p01, p02, p12). A straight
leader whose last segment rises more than 15° gets a hook: a vertex a DIMASZ × DIMSCALE short of
the point picked, which stays the end (p02, p12). The leader and its text are one step, each in
the current properties.

**The leader follows its annotation**, AutoCAD's reactor, in the step that changes it (p08, p09,
p14, p18): the text moved, turned or scaled, its end goes to where the text attaches (DIMGAP off
its near side, its bottom or its middle) and the hook is worked out again; a text moved past the
vertex before the end turns side, Bottom Left to Bottom Right, its box kept in place (p18), and one
that stays on its side keeps its justification, even one that does not match it (p25); a block
reference takes the end by its offset (DXF 212, p05). The text erased, the leader keeps no
annotation and no hook (p08). The leader moved alone keeps its offset from the text, so the next
move of the text brings it back (p08); its end stretched, or grip-dragged, takes the hook along and
the end's distance from the text becomes its offset (DXF 213, p14). COPY, ARRAY, the copies of
ROTATE, SCALE and MIRROR, PASTECLIP and a block exploded keep a leader with its text as a pair; a
leader copied alone keeps none (p09).

**What it draws** (p10, p13, p16, p18, which explode and plot it): a closed filled arrowhead, 1:6,
DIMASZ × DIMSCALE long, only when the first segment is at least twice that, the line starting at
its base; a spline leader is the fit spline from there through the vertices, its start along the
first segment, its end along the horizontal towards an annotation; with DIMTAD on and a text, the
line runs on under it, DIMGAP and the text's width. Picked, windowed and snapped by its line or
spline through the vertices: Endpoint at the vertices, Midpoint of each segment (the first one's
whole, arrowhead and all), Nearest, Perpendicular, Intersection; a spline leader's ends, middle and
nearest (p11). A grip at each vertex but a hook's start, which follows the end (desktop d01). The
Properties palette (d01): Geometry's Current Vertex, Vertex X, Y and Z; Misc's Type (Line or
Spline, with or without arrow) and Annotative (No); Lines & Arrows' Arrow (Closed filled) and Arrow
size; Text's Text offset and Text pos vert (Above or Centered); Fit's Dim scale overall — the last
four the leader's overrides of its style, as DXF's DSTYLE keeps them; Dim style is General's
picker; its type `Leader` (es `Directriz`, pt-BR `Linha de chamada`, fr `Ligne de repère`, it
`Direttrice`: `ax26res.dll` 297, 115, 1069, 191–192). MOVE, COPY, ROTATE, SCALE, MIRROR and STRETCH
move its vertices; EXPLODE leaves a 2D solid for the arrowhead and a polyline from its base, the
line under the text included, or the spline and that line, the text staying (p10, p16); AREA `Selected object does not have an area`, OFFSET takes it and
then `Cannot offset that object.`, TRIM and EXTEND `Cannot TRIM this object.` / `Cannot EXTEND this
object.`, BREAK `Object can't be broken`, FILLET `Fillet requires 2 lines, arcs, or circles.`
(p11, p15, p21). LIST as each console writes it (p10, p20): `associative: no`, `Normal:`,
`Horizontal direction:`, a `Vertex:` each, `Hook Line:`, `Arrow:`, `Path type:`, its style,
`Annotative: No`. Typed only: no acad.cuix macro of AutoCAD 2027 runs LEADER (ID_Leader, "Dimension,
Leader", is QLEADER's). Not transparent. Saved from drawing file version 52; a DXF opens and saves
it with its text (clipboard-and-files.md).

**Deviations:** LIST leaves out `Associated to:   MTEXT    Handle = 2D8`, which names the text by a
handle the model has none of (as the header's `Handle =` line); a leader moved alone and then
rotated or scaled reads its offset afresh where AutoCAD keeps it (**unverified**); Escape in the
Mtext editor drops the leader with its text, and the editor closed empty makes the leader alone
(**unverified**); the horizontal is the UCS's X (**unverified** in a turned UCS). A DXF's leader
facing -Z whose text faces +Z, as AutoCAD's mirrored details are (39 in the samples), is read in
its text's frame, the WCS, where AutoCAD keeps the two in step (p25); a leader and its annotation
in different planes are not kept in step (**unverified**: AutoCAD follows them in space).

**Missing:** Tolerance (there is no TOLERANCE object) and Block (INSERT's prompts inside LEADER's),
not offered, so the prompt lists `[Copy/None/Mtext]` where AutoCAD's lists
`[Tolerance/Copy/Block/None/Mtext]`; DIMLDRBLK's other arrowheads (every leader of the 154 samples
draws the closed filled one), DIMCLRD and DIMLWD, the box of a negative DIMGAP, a leader's
overrides of the other dimension variables; DIVIDE and MEASURE along it (they take it in AutoCAD,
p15); the grips' hover menus; annotative scaling. QLEADER (`LE`: `Specify first leader point, or
[Settings] <Settings>:`, AcDimRes 8200–8203, and its Leader Settings dialog) is not built; MLEADER
is, below.

### `MLEADER` / `MLD` · es `DIRECTRIZM` / `DM` · pt-BR `LINCHMULT` / `MLD` · fr `LIGNEDEREPMULT` / `LIG` · it `MULTIDIR` / `MLD` · de `MFÜHRUNG` / `MF` · ru `МВЫНОСКА` · pl `WIELOLODN` / `WODN` · cs `MODKAZ` / `MO` · hu `TMUTATÓ`

**Implemented:** MLEADER as AutoCAD 2027 asks it, with the Standard multileader style (probes
mleader/a1–c4 and n01, traced in the ten consoles; desktop 2026-12-16; AcDimRes 1101–1261, 6224,
19054, 33485, 38266, 43047; names by `getcname`). Its first prompt is its leader order's, which
the next run starts in: `Specify leader arrowhead location or [pre enter Text/leader Landing
first/Content first/Options]`, `Specify leader landing location or [pre enter Text/leader arrowHead
first/Content first/Options]`, Content first's `Specify first corner of text or [pre enter
Text/select Mtext/leader arrowHead first/leader Landing first/Options]` and, with a block,
`Specify insertion point for block or [leader arrowHead first/leader Landing first/Options]`; a
word there is `Invalid Input.`, at Content first's `Point or option keyword required.` Each
keyword prompt's `<default>` is the keyword last answered there this session, Options before any
(Spanish's `<Contenido primero>` after Content first and arrowHead, a6's `<leader arrowHead
first>` at Content first's next run, n01), written in AcDimRes 1101–1121's words (French's `<Ligne
de guidage de la ligne repère>`). The leader's points: `Specify next point:` to the maximum, the last
`Specify leader landing location:` (`Specify leader arrowhead location:` landing first, which runs
its points from the landing, c3); no maximum, `Specify next point or [End] <End>:`; Enter ends the
leader at the last point, or with the first alone ends the command with nothing (b1, b2, c3). The
dogleg runs along the UCS's X away from the leader coming in (+X straight up or down, b5): a
straight leader with a landing ends at the landing, a spline or no landing where the dogleg ends,
the landing kept a dogleg short of it (a7, b3). The text is typed in the editor opened past the
landing (desktop): Top Left a landing gap past the dogleg's end or Top Right before it, width 0,
4 high, in the style's Standard text style, its top line's middle on the landing (`PRE` 2 below
its top; with a letter's overshoot below the line, `HELLO`, `AB\PCD`, 2.0341); Ctrl+Enter, a click
outside it or Close Text Editor keeps it; Escape keeps the multileader with an empty text, first
asking `Do you want to save your text changes?` when something was typed, No keeping it empty too
(desktop). `pre enter Text` types it before the points, the prompts then without the keyword.
Content first: a box from two corners (`Specify opposite corner:`), Top Left at its left and top,
as wide as they are apart, and the editor; a block's insertion point; or select Mtext, `Select an
mtext object:`, anything else passed over, the MTEXT replaced and `1 MText object removed, 1
MLeader object added.` said (c2, c4). Then `Specify leader arrowhead location:`, and the leader
comes to the content's side nearer it, past its middle: a text left of it stays Top Left, right of
it turns Top Right at its widest line's ink (desktop); a selected MTEXT keeps its height, width and
style and lands as for a text of the style's height at its old top, hung from the landing by its
own (c2: 29.2594 and 30.5307). A block's extents touch the dogleg's end, their middle on the
landing, with no gap, by arrowhead or landing first too (a6, c1). Options' `Enter an option
[Leader type/leader lAnding/Content type/Maxpoints/First angle/Second angle/eXit options]`, each
choice back at it: Leader type `[Straight/sPline/None]` (None goes Content first, the multileader
with no leader, c4); leader lAnding `Use landing [Yes/No] <Yes>:`, Yes asking `Specify fixed
landing distance <8.0000>:` (none for a spline, n01); Content type `[Block/Mtext/None]`, Block's
`Enter block name:` (`<B1>` once answered, a name the drawing lacks `Invalid Input.`); Maxpoints
(`Requires a positive integer.`, `Value must be positive.`, 0 none); First and Second angle, the
segment turned to the nearest multiple and the point projected onto it (b4). They set this run's
multileader, each run starting from the style again while its prompts offer their last answers
(a4, a5, a7, b2). What the multileader holds as AutoCAD writes it: the dogleg's end as the
context's base point, the first point picked as its plane's origin, the overrides its 90 sets
(1024, spline 1025, no landing 1088, a text's 279552, a block's 6816768). One undo step, the
current layer and properties. Jig: the leader and its dogleg to the cursor, the arrowhead there
landing first, the content and its leader Content first (desktop). Not transparent (n01). Home ›
Annotation's Leader drop-down and Annotate › Leaders' Multileader, with acad.CUIX's words and
tooltips in each language.

**Deviations:** the leader order and the prompts' last answers last the session, where AutoCAD
keeps them in the profile; Escape in the text pre-entered or Content first's ends the command
(**unverified**); Enter at Content first's arrowhead ends it with nothing (**unverified**); the
second angle and the landing-first order's segments, and a maximum of 1, read as for arrowhead
first (**unverified**); Content first with content None asks as arrowhead first (**unverified**:
n01 shows it in English and Spanish, not what it makes), and leader type None with content None
asks Content first's text and makes it (**unverified**); landing first's `<default>` after `pre
enter Text` is its first keyword (desktop shows arrowhead first's), and `pre enter Text` is never a
prompt's `<default>` (AcDimRes has no phrase for it, **unverified**); a turned MTEXT taken by select
Mtext is placed in its own frame, the landing along its baseline (**unverified**); the overshoot
below a line is Arimo's (2.0273 at 4, `measureTextInk`'s WHY).

**Missing:** laYer and MLEADERLAYER, so Options lists `[…/Second angle/eXit options]`; the
multileader styles (MLEADERSTYLE, CMLEADERSTYLE, MLEADERSCALE), so every multileader is Standard's;
`pre enter Text`'s editor where AutoCAD opens it (here the text shows at the cursor); a text's justification,
columns and other formats in the editor; block attributes and the Overwrite default text prompt
(1213); QLEADER; MLEADEREDIT, MLEADERALIGN, MLEADERCOLLECT; the grips' hover menus (DXFIN's entry,
clipboard-and-files.md).

### `DIMSTYLE` / `D` / `DIMSTY` / `DST` / `DDIM` · es `ACOESTIL` / `ACES` / `ACOEST` / `AES` / `DCOTA` · pt-BR `ESTILOCOTA` / `EC` / `DIMSTY` · fr `COTSTYLE` / `CST` / `CSTY` / `DDIM` · it `DIMSTILE` / `D` / `DST` / `DDIM` · de `BEMSTIL` · ru `РЗМСТИЛЬ` / `РСТ` / `ДИАЛРАЗМ` · pl `WYMSTYL` / `WST` / `WYMST` / `ODWYM` · cs `KÓTYSTYL` / `KSL` / `KOTYSL` / `DIAKÓTY` · hu `MÉRETSTÍLUS` / `D` / `MSTIL` / `MST` / `DPMÉRET`

**Implemented:** the Dimension Style Manager, a modal dialog DIMSTYLE runs while it shows (desktop
d05-1, `research/ui/2026-11-25/phase3/dimstyle-manager.png`): `Current dimension style:`, the
Styles list sorted by name, its right-click menu Set current, Rename, Delete (AcDimRes' menu; a
name is also edited by F2 or a second press on it, **unverified**), List's All styles / Styles in
use (the current style counted in use, **unverified**), Set Current, New..., Modify... and Close.
New... opens Create New Dimension Style (d05-2): New Style Name, `Copy of` the Start With style
until typed over, Start With, Continue and Cancel; Continue opens New Dimension Style: <name>,
Modify... Modify Dimension Style: <name>, on the pages Lines (Baseline spacing; Extend beyond dim
lines, Offset from origin), Symbols and Arrows (Arrow size; Center marks None or Mark with its
size), Text (Text height; Offset from dim line), Fit (Use overall scale of; Draw dim line between
ext lines) and Primary Units (Precision, Decimal separator, Zero suppression's Trailing; the
angular Precision), each tab's words AcDimRes' (`phase3/dimmod-0.png` to `-6.png`); OK applies
the page's changes in one, Cancel drops them; the style New made is current once the manager
closes (d05-4). ISO-25, the current style and one in use are not deleted. Assign per selection
(the Properties palette's drop-down and the Edit menu's Dimension Style ▸: one undo step), and the
ribbon's Dimension Style list, which restyles the selected dimensions or sets the current style
(Ribbon, `docs/coverage/workspace.md`). A run of
the manager, with everything made in it, is one step U names `DIMSTYLE` (`ACOESTIL` in Spanish,
unverified) and puts the current style back (desktop d05; -DIMSTYLE's U, p05); `'DIMSTYLE` runs
inside a command, which resumes as the manager closes, and a change made there joins that
command's step (DSY-01). Names are case-blind: a new `iso-25` is `iso-25 (2)`, and a rename onto a
name in use is refused at the prompt with `A dimension style named "X" already exists.` /
`*Invalid*` (tables 21392, 26367, the text style's wording, text/p323), there behind a dialog
that renamed it, where the desktop's message is **unverified** (STYLE's too).

**Missing:**

- The manager's Preview of: and its drawing, the pages' preview, Description, Override...,
  Compare..., `Don't list styles in Xrefs` and Help; Create New Dimension Style's Annotative and
  Use for (a style's sub-styles); the pages' other settings (Color, Linetype, Lineweight,
  Suppress, Extend beyond ticks, Fixed length extension lines; the arrowheads, Center marks' Line,
  Dimension Break, Arc length symbol, the jogs; Text style, colours, frame, placement and alignment;
  Fit options and Text placement; Unit format, Round off, Prefix, Suffix, Measurement scale,
  Leading zeros, the angular format and zeros), and the Alternate Units and Tolerances pages.
- Whether the desktop asks before a page's changes are dropped, or keeps the manager's list
  selection on the style a page changed: **unverified**.
- **Dimension overrides.** A DIMxxx variable typed as a command (`DIMSCALE`, `DIMTXT`) sets an
  override of the current style, which U takes back naming the variable (p06), and -DIMSTYLE then
  says `Current dimension overrides:` with each one (p06); not modelled (DIMS-D9: the variables
  typed are the Workspace review's).
- **Standard and Annotative**, the two styles beside ISO-25 a new metric drawing holds (p07, p10,
  p14, d05-1). Annotative is inert without annotative scaling (TEXT-D50); Standard's look (DIMTXT
  0.18, DIMTAD 0, DIMTIH On) needs DIMTAD and DIMTIH, which are not modelled (DIMS-D8).

### `-DIMSTYLE` · es `-ACOESTIL` · pt-BR `-ESTILOCOTA` · fr `-COTSTYLE` · it `-DIMSTILE` · de `-BEMSTIL` · ru `-РЗМСТИЛЬ` · pl `-WYMSTYL` · cs `-KÓTYSTYL` · hu `-MÉRETSTÍLUS`

**Implemented** (p04–p11, p16): `Current dimension style: ISO-25   Annotative: No` (es `Estilo de
cota actual: ISO-25   Anotativo: No`), then `Enter a dimension style option
[Save/Restore/STatus/Variables/Apply/?] <Restore>:` (es `Indique una opción de estilo de cota
[Guardar/Restituir/Estado/Variables/Aplicar/?] <Restituir>:`), answered once; a word it does not
take says `Invalid option keyword.` and asks again (p11).

- **Save**: `Enter name for new dimension style or [?]:` (spaces typed key by key, `AB CD` whole,
  as at Restore's and `?`'s names, desktop workspace/d06) names a new style holding the current
  style's settings, made current (p08). A name in use, any case, asks `That name is already in
  use, redefine it? <N>:` (es `Este nombre está ya en uso; ¿redefinirlo? <N>:`), its answer
  written against the colon, `<N>:_Y` (AcDimRes 5303, p06); No or Enter asks
  the name again (p08), Yes gives that style the current settings and makes it current (p06 on the
  current style's own name; on another style, unverified).
- **Restore** (Enter's): `Enter a dimension style name, [?] or <select dimension>:` makes the named
  style current and says the Current line (p11); an unknown name says `Unknown dimension style.`,
  the Current line, and ends (p04, p08, p11). Enter asks `Select dimension:` (es `Designe una
  cota:`), whose pick, typed point or `L` makes that dimension's style current (p16); another object
  says `Selected object is not a dimension.` and asks again (table AcDimRes 5307; what follows it
  unverified).
- **STatus** lists `DIMSTYLE    ISO-25               Current dimension style (read-only)` and the
  current style's variables; **Variables** asks for a style the way Restore does and lists its
  variables (p06, p07). Both list only the variables modelled (DIMADEC, DIMASZ, DIMCEN, DIMDEC,
  DIMDLI, DIMDSEP, DIMEXE, DIMEXO, DIMGAP, DIMSCALE, DIMTXT, DIMZIN), in AutoCAD's columns and
  words, both languages. Variables at a selected dimension says `Dimension style: ISO-25`
  (AcDimRes 5316) and only what it overrides, at LUPREC (` DIMTXT      5.00`; colors/s03, s04).
- **Apply**: `Select objects:`; the dimensions selected take the current style (p16), losing their
  own overrides (colors/s03: LIST lists none after it), one already on it too.
- **`?`**: `Enter dimension style(s) to list <*>:`, then `Named dimension styles:` (es `Estilos de
  cota guardados:`) and the styles matching, in the table's order (p07, p10), or `No matching
  dimension styles found.` (table AcDimRes 5300). The blank line under the heading is the table's;
  the console leaves it out.
- U names the run `-DIMSTYLE` (es `-ACOESTIL`, p05). `'-DIMSTYLE` is refused: `** That command may
  not be invoked transparently **` (p09). Annotate › Dimensions' Update runs its Apply, `^C^C_-dimstyle _apply` (ID_DimstyleA).

**Missing:**

- **ANnotative**, left out of the list: annotative scaling does not exist here (DIMS-D7, D8).
- The variables not modelled, in STatus and Variables; `Current dimension overrides:` (above).
- Unverified, not probed: Save's and Restore's `?` asking the name again after the listing, Enter
  at Save's name (it ends the command here), a name AutoCAD refuses (`Invalid style name.`, table
  AcDimRes 5301), the redefinition prompt's refusal of a word other than Yes or No, and Apply on a
  preselection (the selection is dropped here).

### `STYLE` / `ST` / `DDSTYLE` · es `ESTILO` / `EST` / `ESTILODD` · pt-BR `ESTILO` / `ET` / `DDSTYLE` · fr `STYLE` / `S` / `DDSTYLE` · it `STILE` / `ST` / `DDSTILE` · de `STIL` / `STI` / `DDSTYLE` · ru `СТИЛЬ` / `СТ` / `ДИАЛСТИЛЬ` · pl `STYL` / `ST` / `ODSTYL` · cs `PÍSMO` / `PSM` / `DIAPÍSMO` · hu `STÍLUS` / `ST` / `DPSTÍLUS`

**Implemented:** the Text Style dialog, modal, which STYLE runs while it shows (desktop d07-1,
`research/ui/2026-11-25/phase3/text-style.png`): `Current text style:`, the Styles list sorted by
name (a name edited by F2 or a second press on it: the desktop's is **unverified**), its filter
All styles / Styles in use, Font's Font Name (Arial, the only font, shown greyed), Size's Height,
Set Current, New..., Delete, Apply and Cancel, which reads Close once something changed. A height
typed waits for Apply; the next style picked, Set Current and New apply it first (the desktop
asks: **unverified**); Cancel drops it. New... opens New Text Style (d07-2,
`phase3/new-text-style.png`): Style Name with the name New proposes, OK, Cancel. Standard, the
current style and one in use are not deleted. Assign per selection (the drop-down: one undo step
over every text, attribute definitions too, TEXT-D46), and the ribbon's Text Style list, which
restyles the selected text or sets the current style (Ribbon, `docs/coverage/workspace.md`); every style draws in Arial (Standard's font), measured from its
advance widths. A run of the dialog, with everything made in it, is one step U names `STYLE`
(`ESTILO` in Spanish, unverified) and puts TEXTSTYLE back (desktop d07; -STYLE's U, text/p320);
`'STYLE` runs inside a command, which resumes as the dialog closes, and a change made there joins
that command's step. Names are unique and case-blind (`STANDARD` is
Standard, p324): a new name in use gets ` (2)`, and a rename onto one, any case, is refused at the
prompt with `A text style named "X" already exists.` / `*Invalid*` (es `Ya existe un estilo de texto
con el nombre "X".` / `*No válido*`; p323, p336). New proposes `style1`, `style2`…, the first free
(es `Estilo1`, table 9391), a copy of the selected style, made current (d07-2, d07-3). STYLE drops
a preselection, as the dialog does (p160, d07).

**Missing:**

- The dialog's preview (`AaBb123`), Font Style, Use Big Font, Size's Annotative and Match text
  orientation to layout, the Effects group (Upside down, Backwards, Vertical, Width Factor,
  Oblique Angle) and Help (d07-1).
- **-STYLE**, and STYLE typed in the console, which asks the same (p310–p322): `Enter name of text
  style or [?] <Standard>:` (`New style.` / `Existing style. Full font name = Arial`), `Specify font
  name or font filename (for SHX) <txt>:`, `Specify height of text or [Annotative] <0.0000>:`,
  `Specify width factor <1.0000>:`, `Specify obliquing angle <0>:`, `Display text backwards?
  [Yes/No] <No>:`, `Display text upside-down? [Yes/No] <No>:`, `Vertical? [Yes/No] <No>:` (SHX
  fonts only), then `"X" is now the current text style.`; U names it `-STYLE` (p320).
- Font choice, width factor, oblique angle, and the backwards, upside-down and vertical flags (DXF
  41, 50, 71, 70), which every style here leaves at their defaults; DIMTXSTY interaction with
  DIMTXT; a machine with no Arial-metric face falls back to `sans-serif`.
- **The Annotative style** a new drawing holds beside Standard (`Anotativo` in Spanish, p311).
  Annotative scaling does not exist here, so the style would be inert (TEXT-D50).

**DIMSTYLE variables honoured**: DIMTXT, DIMASZ, DIMEXE, DIMEXO, DIMGAP, DIMDEC, DIMSCALE, DIMDLI,
DIMCEN (positive/mark branch), DIMADEC, DIMDSEP, DIMZIN (8, trailing zeros), DIMTOFL (a radial
dimension's line outside; the manager's Fit page, a file before version 35 reads On).
**Not modelled**: DIMCEN negative (centrelines), DIMATFIT (text-fit logic), DIMASSOC,
DIMZIN's other bits, DIMAZIN (0: an angle keeps its zeros), DIMTMOVE (always 0),
DIMCONTINUEMODE (always 1: the base's style and layer), DIMAUNIT, DIMTXSTY height override, DIMPOST
(kept empty).

Aliases from 2027's `acad.pgp`: `DST` and `DIMSTY` are DIMSTYLE's in its main section; `DDIM`,
`DDSTYLE`, es `DCOTA` and `ESTILODD` in its "discontinued in 2004" section, which still runs them
(DDSTYLE p335, ESTILODD p334).
