# Draw

### `LINE` / `L` · es `LINEA` / `L` · pt-BR `LINHA` / `L` · fr `LIGNE` / `L` · it `LINEA` / `L` · de `LINIE` / `L` · ru `ОТРЕЗОК` / `ОТ` · pl `LINIA` / `L` · cs `ÚSEČKA` / `U` · hu `VONAL` / `VO`

**Implemented:** `LINE Specify first point:` (es `LINEA Precise primer punto:`), then
`Specify next point or [Undo]:` from it on — its Undo takes that point back — and `[Close/Undo]`
from the second segment (es `Precise punto siguiente o [desHacer]` /
`Precise siguiente punto o [Cerrar/desHacer]`, worded apart as the console words them); the history
writes each prompt with its answer (see Command window); what each prompt does not take refused in
its words (`Invalid point.` at the first point, `_U` and `_C` included; `Point or option keyword
required.` at the next); Undo steps back one segment at a time, taking back with it a transparent
command run since (`'LTSCALE`, `'-COLOR`), whose queued regeneration it does then; with no segment
left `All segments already undone.` (es `Ya están anulados todos los segmentos.`) and the first
point asked again; under UNDO Control None the prompt steps back and the segment stays; Close draws
back to the first point and ends; Continue, Enter or a right-click at the first point: from the end
of the last line, polyline or arc — an arc drawn clockwise from the end it was drawn to, the one
LASTPOINT is on —, from an arc or a polyline ending in an arc tangent to it asking only
`Length of line:` (es `Longitud de la línea:`; typed, negative the other way, or a pick at that
distance; Enter, the right button or a keyword refused with
`Requires numeric distance or second point.`), then on, its Undo going back to `Length of line:`;
with nothing to continue `No line or arc to continue.` (es
`No hay línea o arco que se pueda continuar.`) and the first point asked again; direct distance
along the cursor (negative: the other way), along an OTRACK guide or an Extension measured from the
acquired point (still the first point's question); a zero-length segment typed (`0`, `@`, `0` at
`Length of line:`) drawn, counted and said, `Zero length line created at (x, y, z)` (es
`Línea de longitud cero creada en (…)`) at the drawing's precision, the point in the WCS whatever
the UCS (arc/p201, p210), while two picks on one point (a
double click) draw none, as the desktop does; the `<angle` override; the length and angle fields,
the angle shown acute (0–180°) and a typed one read on the cursor's side; `@` at the first point
from LASTPOINT; a Tangent or Perpendicular override at the first point deferred until the next
(over a circle or an arc, and a Perpendicular's line, the green Deferred Tangent or Deferred
Perpendicular marker, the tangent or right-angle glyph trailing three dots, with its tooltip, es
`Tangente diferida`, `Perpendicular diferida`, tables 85, 86 — CIRCLE's, desktop circle/d03; then
asking for the next point, LASTPOINT left where it was, so a length typed next runs from it, not
from the pick, line/p215, desktop d26; the rubber band from the foot to the crosshair, d26-2): with a plain next point, the tangent from it or the foot of the
perpendicular (on a line, a circle or an arc), with a second Tangent the line touching
both circles — of the four, the one nearest the picks — and a Tangent with a Perpendicular to a line
the line touching the one square to the other; each end at its own point's Z, with THICKNESS; one U
undoes the whole command, Ctrl+Z inside it is `_u` typed at its prompt (its Undo, `Invalid point.`
at the first point)

**Missing:** a deferred snap on a polyline segment, an ellipse or a spline, two deferred
Perpendiculars; a pick whose object snap lands on the point before is skipped as a double click is
(**unverified**: the console draws a zero-length line for an APP or PER typed there, line/p32)

### `XLINE` / `XL` · es `LINEAX` / `XL` · pt-BR `LINHAINF` / `LINF` · fr `DROITE` / `DO` · it `XLINEA` / `XL` · de `KLINIE` / `KL` · ru `ПРЯМАЯ` / `ПР` · pl `PROSTA` / `PRT` · cs `PŘÍMKA` / `PK` · hu `SZVONAL` / `SV`

**Implemented:** the construction line — a model type of its own (DXF XLINE: a base point and a
unit direction, both in the WCS, the direction in 3D) — as AutoCAD 2027's ten consoles ask it
(probes xline/x01–x10, traced): `Specify a point or [Hor/Ver/Ang/Bisect/Offset]:` (`Point or
option keyword required.` for `FOO`, Enter ends), then each answer of the option's prompt makes one
xline and asks again, Enter ending the run. A point: `Specify through point:`, every xline through
the base and the point, its Z too (x07: 0,0,0 to 10,0,10 rises at 45°), one on the base
`*Invalid*` (x01). Hor and Ver: along the UCS's X and Y through each point (x07 in UCS Z 30). Ang:
`Enter angle of xline (0) or [Reference]:` — the parenthesised 0 is no default kept, Enter taking
0, the UCS's X (x02, x07) —, then through each point; a point there asks ` Specify second point:`
for a two-point angle. Reference: `Select a line object:` (a LINE, an XLINE or a RAY; a miss, a
circle or a polyline `No usable object selected`, asked again; Enter ends, x03, x06, x08), then
`Enter angle of xline <0>:` from its direction (x03: 30 from a line at 26.57° makes 56.57°).
Bisect: `Specify angle vertex point:` and `Specify angle start point:` (Enter at either `Invalid
point.`, x09; the start on the vertex `Start point must differ from vertex point`), then each
`Specify angle end point:` the bisector through the vertex — the sum of the start's and the end's
unit directions, opposite ones the start's turned 90° anticlockwise (x04). Offset: `Specify offset
distance or [Through] <Through>:` (OFFSET's OFFSETDIST, written back: 0 or negative `Value must
be positive and nonzero.`, x08; `Thru` a hidden second word for Through), then round and round
`Select a line object:` and `Specify side to offset:`, the xline based at the object's base (a
line's start) moved square across, to the left of its direction for a side on it (x09, i12), or,
Through, `Specify through point:`, based at the point (x09). German words Hor's and Ver's through
point apart (`Durchpunkt angeben`, table 21730). Each xline wears the current properties. Drawn
while each prompt asks: the xline through the base and the cursor, Hor's, Ver's and Ang's through
the cursor, Bisect's bisector of the start and the cursor, with a dashed rubber band from the
base and from the vertex (desktop d04–d07).

The xline in the drawing: drawn across the view whatever its pan or zoom, the model holding no
end (`SceneBuilder` clips it to the frame in screen space), its linetype's dashes from its base,
as AutoCAD plots a ray's (x10's plot); left out of the extents, ZOOM Extents and a DXF's
EXTMIN/EXTMAX, a drawing of xlines alone having none (i08). Picked along it; a window takes it when
it holds what the view shows of it, a window polygon never, a crossing or a fence where it crosses
(i09, i11). Snaps: MID at
its base, from anywhere along it, NEA, PER and INT with any object (i08, i09); no END. Grips: its
base, which moves it, and one a tenth of the view's height along it each way, which turns it about
the base through where it is dragged, the one behind reversing it (desktop d01, VIEWSIZE / 10).
The Properties palette's `XLine`: General, then Geometry's Basepoint X, Y, Z and Second point X,
Y, Z (the base plus its direction), typeable in the UCS, and Direction vector X, Y, Z, greyed
(d02). LIST: `base point`, `unit direction` in the UCS, `angle in XY plane` and, rising, `angle
from XY plane`, as each console writes them (i10). What other commands do to it, each probed:
TRIM leaves it a RAY, the same object, cut on one side, and two rays cut between two edges, the
first the object (i01, i02); BREAK at two points or at one leaves two rays (i02); EXTEND says
`Cannot EXTEND this object.` (i03); FILLET and CHAMFER trim it to a ray at the corner on the side
picked (i07), and FILLET of an xline first and a parallel object says `The first entity must be a
line or a ray for cap filleting.`, ending (i07, table 20710); OFFSET copies it, Through square to
the point (i04, i12); MOVE, COPY, ROTATE, SCALE (its base scaled) and MIRROR move it as a line
(i04); STRETCH moves it whole when the frame catches its base, else leaves it (i05); HATCH takes it
as a boundary (i14); `Cannot explode XLINE` (i06), DIVIDE `Cannot divide that object.`, AREA
`Selected object does not have an area`, DIMLINEAR `Object selected is not a line, arc or
circle.`, DIMRADIUS `Object selected is not a circle or arc.`, PEDIT `Object selected is not a
polyline`, UCS OBject `This object does not define a coordinate system`, ending (i06, i13). The
same in a block, which EXPLODE gives back (i15). Saved from drawing file version 62; a DXF opens
and saves it (clipboard-and-files.md). Not transparent.

**Deviations:** what shows of it, picks it and snaps to it is its stretch across the view and as
far again past it, and TRIM, BREAK, FILLET and CHAMFER cut it as its stretch across the drawing
and the view: an intersection or a corner farther out than that is not found, where AutoCAD's is
anywhere; a window off the plan takes it by its outline as for any object (**unverified** against
AutoCAD's view-clipped rule there); where AutoCAD starts its linetype's pattern along an xline is
**unverified** (a ray's, x10, from its start)

**Missing:** LENGTHEN and JOIN of one (a ray at JOIN: `Line, open polyline, arc, elliptical arc, or open spline
expected.`, i06), not probed further; the grips' hover menus

### `RAY` · es `RAYO` · pt-BR `RAIO` · fr `DEMIDROITE` · it `RAGGIO` · de `STRAHL` · ru `ЛУЧ` · pl `PÓŁPROSTA` · cs `POLOPŘÍMKA` · hu `SUGÁR`

**Implemented:** the ray — a model type of its own (DXF RAY: an XLINE that starts at its base) —
as AutoCAD 2027's ten consoles ask it (probes xline/r01, x08): `Specify start point:` (Enter ends
with none; pt-BR `Especificar ponto inicial`, unlike LINE's), then `Specify through point:` again
and again, each a ray from the start through the point, its Z kept (r01: 1,2,3 to 4,6,15), one on
the start `*Invalid*`, Enter ending the run; drawn while it asks from the start through the cursor,
with a dashed rubber band from the start (desktop d07). Each wears the current properties. In the drawing as an XLINE (above), but for its
one end: END at its start, no MID, PER only where it runs (i08, i09); grips at its start, which
moves it, and a tenth of the view along it, which turns it (d01); the palette's `Ray` (d03); LIST
as an xline's (i10). TRIM and BREAK leave a LINE of the stretch from its start and a RAY of the
rest (i01, i02); EXTEND runs its start back to the next edge behind it (i03); CHAMFER and FILLET
trim it as a line, a ray when the side picked runs on (i07); UCS OBject puts the origin at its
start, X pointing back from it (i13); `Cannot explode RAY` (i06); the rest as an xline's. A
DXF opens and saves it. Not transparent.

**Deviations:** as XLINE's

**Missing:** LENGTHEN and JOIN of one; the grips' hover menus

### `PLINE` / `PL` · es `POL` / `PL` · pt-BR `PLINHA` / `PL` · fr `POLYLIGNE` / `PO` / `POLYLIGN` · it `PLINEA` / `PL` · de `PLINIE` / `PL` · ru `ПЛИНИЯ` / `ПЛ` · pl `PLINIA` / `PL` · cs `KŘIVKA` / `K` · hu `VLÁNC` / `VL`

**Implemented:** `Specify start point:`, `Current line-width is 0.0000` (at the drawing's
precision), `Specify next point or [Arc/Close/Halfwidth/Length/Undo/Width]:` (Close once a segment
exists, Undo from the start: `All segments already undone.` with none) and in arc mode
`Specify endpoint of arc (hold Ctrl to switch direction) or [Angle/CEnter/CLose/Direction/Halfwidth/Line/Radius/Second pt/Undo/Width]:`
(es `Precise punto inicial`, `El grosor de la línea actual es`,
`Precise punto siguiente o [Arco/Cerrar/Mitad grosor/Longitud/desHacer/Grosor]`,
`Precise punto final del arco (mantenga pulsada la tecla Ctrl para cambiar de dirección) o [ángUlo/cEntro/Cerrar/Dirección/Mitad grosor/líNea/Radio/Segundo pto./desHacer/Grosor]`,
`Segundo pto.` declared `Segundo`, p102, and `CE` Cerrar, p104; `C` asks
`CEnter or CLose?` in English, p103);
straight segments and arcs, open + closed; Continue, Enter or a right-click at the start point:
from the end of the last line, polyline or arc — an arc drawn clockwise from the end it was drawn
to, the one LASTPOINT is on (p32), a closed polyline from its first vertex (p189) —, whatever
LASTPOINT is and past a circle (p185, p190); with nothing to continue from the WCS's origin,
silently, whatever LASTPOINT and the UCS's origin (p178, p184, p186, p191); the arc's endpoint
tangent to the chain — the first one leaving the way the last line, arc or polyline drawn ends
heading, a clockwise arc the way it was drawn (p33, p35), else along the UCS's X (p193) — or the
other way while Ctrl is held, an end straight ahead `*Invalid*`, which keeps LASTPOINT (p38); Angle
(`Specify included angle:`, 0 and 360 refused `Value must be nonzero.`, es
`El valor debe ser diferente de cero.`, p110, p111; then the endpoint or `[CEnter/Radius]`,
Radius's `Specify direction of chord for arc … <0>:` defaulting to where the chain heads, `<270>`
after a clockwise arc (p37), written again as first written after `'AUPREC` (p114), its radius
taking 0, a segment of no length (p131), and a negative one as its size (p256, p257)), CEnter
(`Specify center point of arc:`, then the endpoint or `[Angle/Length]`, a negative chord the major
arc, 0 `Value must be nonzero.`, p117, p133), Direction
(`Specify the tangent direction for the start point of arc:`, Enter keeping the chain's heading
with no default shown, p134; `Specify endpoint of the arc …:`), Radius (the minor arc
counter-clockwise, a negative radius the major one, 0 `Value must be nonzero.`, p121, p122, p136;
or `[Angle]` and the chord's direction), Second pt (`Specify second point on arc:`,
`Specify end point of arc:`), each refusing as the console does (Enter where no default:
`Invalid 2D point.`, p131–p136), a typed `@` from LASTPOINT (p138), their angles and distances
measured by points as AutoCAD's are (p140, p141); an answer that makes no arc — a chord past the
diameter, an end straight ahead or back, collinear points, CEnter's included angle of 0 — is
`*Invalid*` and the arc prompt again, LASTPOINT at the arc's start (p118–p125, p250–p255), and an
arc's end is LASTPOINT whatever answered last (p117, p138); where the first arc or its chord's
default takes the heading of a line rising off the plane, `Previous direction not UCS parallel,
using 0.` (es `La dirección anterior no es paralela al SCP; usando 0.`, table 21314, p149);
transparent commands at the sub-prompts (p142, p143); arc-mode CLose with the tangent arc
(`*Invalid*` and a line where none leaves that way, p126, p127); Undo back to the mode of the
segment left last (p128, p129), taking back with the segment a transparent
command run since it was added (`'LTSCALE`, `'-COLOR`, p26, p27, p43, p44; one run at an arc's
sub-prompts stays, p144), whose queued regeneration it does then, and under UNDO Control None
removing nothing (p42); Length's `Specify length of line:` (es
`Precise longitud de línea:`), no default (Enter and `FOO`:
`Requires numeric distance or second point.`), a point measured from the last vertex, the line on
the way the chain heads — along the last segment, tangent to an arc, and as the first segment the
way the last line, arc or polyline drawn ends heading (p34), else along the UCS's X (p161) —, a
negative length back the other way and 0 a segment of no length, as the console's, its end
LASTPOINT (p153, p171); a 3D start point sets the polyline's height (p18) and after it a point typed
at the command line with a Z or `*` is refused (`2D point or option keyword required.`, at an arc
sub-prompt's point `Invalid 2D point.`; p18–p20, p137), the dynamic-input box taking it; `@` a
zero-length vertex (p17); direct distance along the cursor, 0 a zero-length vertex and a negative
one the other way (p195); a Tangent or Perpendicular override at the start point, with nothing to
measure from, finds nothing (`No found for specified point.`, `Invalid point.`, p29); in the first
vertex's plane, the others projected onto it, the chain so far and the rubber band drawn there; the
chain so far an object to the running snaps, the overrides and OTRACK, as AutoCAD adds the polyline
at its start point: Endpoint, Midpoint, Center, Perpendicular and Nearest on its segments and arcs
(p259, desktop d13; 3DPOLY's chain finds nothing, 3dpoly/p79), a snapped vertex kept as the snap's
point exactly (p259's `50,0`); the layer, colour, linetype, lineweight and THICKNESS
current at the start point, whatever is set during the command (p39, p181–p183), in whose colour
the chain so far and the rubber band are drawn (desktop d01), in arc mode with an amber dashed
chord from the arc's start to the endpoint asked (d03, d06); Halfwidth and Width (es `Mitad grosor`, declared `Mitad`, and `Grosor`), in line and
arc mode alike: `Specify starting width <0.0000>:` and `Specify ending width <…>:`
(`Specify starting half-width`, `Specify ending half-width`; es `Precise grosor inicial`,
`Precise grosor final`, `Precise mitad de grosor inicial`, `Precise mitad de grosor final`), a value
or a point measured from the last vertex, an amber dashed line drawn to the cursor from it (p200, d06)
(`Requires numeric distance or second point.`; a negative one `Value must be positive.`, p201), the
starting width offering the one the next segment would end at,
the ending one the starting just given; the ending width runs on through the segments after it,
Close and arc CLose included, and is PLINEWID when the command ends — drawn or not, with the
polyline's undo step — and `Current line-width is` the next PLINE's start; Undo takes the width back
to PLINEWID's as the command started where every segment left has it, else to 0, whatever it was set
to, as AutoCAD 2027's console does (p208–p218). The object: Close after one segment, or arc CLose
after one arc, closes on two vertices — there and back (Length 20, p04), a whole circle (p227) —,
measured, drawn, picked and saved with its closing segment; a wide one's bands mitred where their
edges meet within 4 half-widths of the vertex (a corner of 29°, not of 28°), square and overlapping
beyond (p230, p233, p235), a line meeting an arc at an angle cut along the arc's radius there (p236),
an arc's band no wider inwards than its radius (p234), a closed one's start mitred and one drawn
back to its start square there (p236); its linetype laid segment by segment (PLINEGEN 0, p232);
its grips and palette rows: `drafting-aids.md` Grips, `properties.md` Properties palette

PEDIT's Fit and Spline fit one, drawn, picked and measured as its curve, Decurve straightens it
(modify.md's PEDIT, which a double-click on a polyline opens, d10).

**Missing:** a wide band's jig in a dimmer shade (d02; as drawn here); **unverified**: the dashed
line at Second pt's `Specify second point on arc:`, CEnter's endpoint and Angle's centre (none
here); Spanish declares
`Mitadgrosor` at the first segment's prompt (21322; `Mitad` everywhere
here, **unverified** whether `MITADG` answers there), and `Segundopto` at the first arc prompt
(21326), where the console takes `SEGUNDOPTO` (p101), refused here (`Segundo` everywhere);
**unverified**: whether table 21314's angle is the line's heading in the plane (taken here) or 0,
and where else it is said; Ctrl held at each sub-prompt (the desktop reads it only at the pick); **unverified**: Continue with nothing to
continue in a tilted UCS (from the WCS's origin here), and a Z or `*` typed in the dynamic-input box
after the start (taken here); PLINEGEN, the Ltype gen new polylines take (PEDIT's Ltype gen sets
it on one, modify.md), and a linetype's dashes along a wide band (drawn solid); AutoCAD breaks the arc prompt after its `or`, written here on one line;
**unverified**: where two wide arcs meet at an angle (a wedge closes the outer corner here), how an
arc segment lays a linetype (from its start here), and a wide band's outline with FILL off, whose
lineweight the plot draws (p231) and the screen here does not

### `RECTANG` / `REC` / `RECTANGLE` · es `RECTANG` / `REC` / `RECTANGLE` · pt-BR `RETANGULO` / `RET` · fr `RECTANGLE` / `REC` / `RECTANG` · it `RETTANGOLO` / `RT` / `RETTANG` · de `RECHTECK` / `RE` · ru `ПРЯМОУГОЛЬНИК` / `ПРЯМОУГ` / `ПРЯ` · pl `PROSTOK` / `PRO` / `PROSTOKĄT` · cs `OBD` / `OBDÉLNÍK` · hu `TÉGL` / `TE` / `TÉGLALAP`

**Implemented:** `Specify first corner point or [Chamfer/Elevation/Fillet/Thickness/Width]:` (es
`Precise primer punto de esquina o [Chaflán/Elevación/eMpalme/Alt-objeto/Grosor]`) and
`Specify other corner point or [Area/Dimensions/Rotation]:` (es
`Precise esquina opuesta o [áRea/Cotas/rOtación]`), neither taking Enter or a word
(`Point or option keyword required.`; probes rectang/p02, p04); `RECTANGLE` is an alias in both
(p101); a two-corner closed polyline, one of no area too, its four vertices on a line or at one
point (p11, p164, `@` p123, Dimensions of 0 p115, a pick Ortho flattens, desktop d01), with Chamfer
or Fillet eight, doubled and plain (p12). The first prompt's options ask a value offering the one
they keep for the session (program-wide in AutoCAD: NEW and OPEN leave them, p306, p308): Chamfer `Specify first chamfer distance for rectangles` and
`Specify second chamfer distance for rectangles` (its `<default>` the last second distance, or with
none the first just given; p158, p02), Fillet `Specify fillet radius for rectangles` (its default
Chamfer's first distance, and it sets both; p172), both refusing a negative value with
`Value must be positive.` (es `El valor debe ser positivo.`; p107, p108), Elevation
`Specify the elevation for rectangles` and Thickness `Specify thickness for rectangles` (instead of
ELEVATION and THICKNESS), and Width `Specify line width for rectangles` (es
`Precise grosor de línea para rectángulos`, its keyword `Grosor` at that prompt only, `Anchura`
being Area's), a value or two points (`Requires numeric distance or two points.`; p111), never
PLINEWID (p307): every side and fillet that wide, a negative width listed as typed and drawn as none
(p02, p109). Chamfer and Fillet replace each other, and 0 (0 x 0) turns them off; each corner is cut
the first distance back along the side reaching it and the second along the side leaving it, the
polyline starting where the first corner's cut begins, eight vertices — doubled and plain when the
cuts do not fit on a side, as the console leaves them (p157, p158).
`Current rectangle modes:  Chamfer=10.00 x 5.00  Elevation=…  Fillet=…  Thickness=…  Width=…  Rotation=30`
lists the ones not 0 (es
`Modos de rectángulo actuales:  Chaflán=…  Elevación=…  Empalme=…  Alt-objeto=…  Grosor=…  Rotación=…`;
p161, p162, p174).
Area: `Enter area of rectangle in current units <100.00>:` (`Requires numeric value.`,
`Value must be positive and nonzero.`, es `El valor debe ser positivo y distinto de cero.`, where
CIRCLE's and LINE's say `diferente`; p112),
`Calculate rectangle dimensions based on [Length/Width] <Length>:` (p113),
`Enter rectangle length <10.00>:` or `Enter rectangle width`, the other side giving the area with
the chamfers or fillets when they fit (p153, p154), its sign the given side's, so a negative one
turns both (p159), laid along the turned +X and +Y and made at once. Dimensions:
`Specify length for rectangles` and `Specify width for rectangles` (the sides Area keeps too, its
computed one included), then the other corner picks the quadrant — read along the UCS, not along the
turned sides, as the console reads it (p155, p156; WHY in the tool); Rotation chosen after them
drops them, the corner a corner again (p177). Rotation:
`Specify rotation angle or [Pick points] <0>:`, an angle, a point measured from the first corner, or
Pick points' `Specify first point:` and `Specify second point:` (`Invalid point.`; Enter takes the
cursor, p118–p120), kept for the session (p116, p117). `_TAN` or `_PER` at the first corner is
measured from LASTPOINT (p05, p06); Ortho bends the other corner about the first (desktop d01, the
trace's UseBasePoint false notwithstanding; RECTANG-D60), and `<angle` then a distance there runs
along that angle from the first corner (d03; the console, with no cursor, ignores the override, p08,
p128). The layer and the current properties are those current at the first corner: set at the
other corner they do not reach it (p169, p146; at the first, p171, p147). The words are Autodesk's
2027 Spanish string table's. An Elevation other than 0 is the polyline's own elevation, as typed,
whatever the corners' Z and the UCS's origin (UCS origin 0,0,5 and Elevation 2: Elevation 2, Z −3
in the UCS; p145, p178), where ELEVATION, the variable, lies above the UCS's origin (UCS origin
0,0,5 and ELEVATION 4: Elevation 9, p170); at 0 the first corner fixes the plane (p122, p142, p143,
p148). The jig as the desktop draws it: the rectangle in
the current colour, no line from the first corner, nothing at Pick points' second point (desktop
d01, d04). Dynamic input at the other corner shows the sides' length and width along the turned
sides, their signs the cursor's quadrant: `10` Tab `4` makes 10 × 4 there; a coordinate typed in it
is the corner, relative to the first, and LASTPOINT (d05; after the two sides the corner too,
**unverified**); the command line still answers the corner, a number there a direct distance
(p08). WHY labelled `Length` and `Width` side by side: AutoCAD lays
its two fields unlabelled along the sides (d05), here a box like LINE's; the Spanish labels
`Longitud` and `Anchura` are **unverified** (the desktop ran in English), and so is the box after
Dimensions (a point's here)

**Missing:** a length or width of 0 at Area, which here makes nothing (2027 makes a polyline whose
vertices but the first are NaN, p114); after a refusal at Rotation's prompt the console writes no
prompt again (the getangle's message is empty; p116, p135), asked again in full here
(**unverified** on the desktop; RECTANG-D63)

### `POLYGON` / `POL` · es `POLIGONO` / `PG` · pt-BR `POLIGONO` / `POL` · fr `POLYGONE` / `PG` · it `POLIGONO` / `PG` · de `POLYGON` / `PG` · ru `МН-УГОЛ` / `МН` · pl `WIELOBOK` / `WBO` · cs `POLYGON` / `POL` · hu `POLIGON` / `POL`

**Implemented:** `Enter number of sides <4>:` (es `Indique número de lados <4>:`), a count outside
3–1024 or not written as an integer (`3.5`, `3.0`, `1e1`; `+5` taken) refused with
`Requires an integer between 3 and 1024.` (es `Requiere un nº entero entre 3 y 1024.`, the table's
`Requires an integer between %d and %d` with the period AutoCAD's input functions end it with) and
asked again (probes polygon/p08, p118, p153); `Specify center of polygon or [Edge]:` (es
`Precise centro de polígono o [Lado]:`),
`Enter an option [Inscribed in circle/Circumscribed about circle] <I>:` (es
`Indique una opción [Inscrito en el círculo/Circunscrito alrededor del círculo] <I>:`), then
`Specify radius of circle:` (es `Precise radio de círculo:`); the count (POLYSIDES) and the option
are the next run's `<default>` (p01, p111), per drawing and not saved: NEW and OPEN bring `<4>` and
`<I>` back (rectang/p309); U leaves them, where AutoCAD's puts POLYSIDES back (rectang/p317,
RECTANG-D48); POLYSIDES typed as a variable (SETVAR, 3 to 1024) is a step U takes back
(workspace/p213, p218); Inscribed puts the vertices on the
radius, Circumscribed the edges' midpoints; a point at the radius, picked or typed (`@5,0` from the
centre), sizes and turns it, a vertex there (Inscribed) or an edge's midpoint (Circumscribed),
LASTPOINT left at the centre (p06, p102, p123); a typed radius draws the bottom edge level in the UCS
("Specifying the radius draws the bottom edge of the polygon at the current snap rotation angle"),
its first vertex on the UCS's Y axis, or half a side past it for an even count, then
counterclockwise (p100, p101, p104); a radius of 0 or less, `@` included, refused with
`Value must be positive and nonzero.` (es `El valor debe ser positivo y diferente de cero.`; p08,
p124). Edge's `Specify first endpoint of edge:` and `Specify second endpoint of edge:` (es
`Precise primer punto final de lado:`, `Precise segundo punto final de lado:`) build it
counterclockwise from that edge (p03, p103), the second a 2D point (a Z or `*` is
`Invalid 2D point.`, p132, p133); a zero-length edge makes the polygon of every vertex on one point
and ends (p125; RECTANG-D64). Enter is refused at each point prompt and asked again:
`Point or option keyword required.` at the centre (es `Se requiere un punto o una opción.`),
`Invalid point.` and `Invalid 2D point.` at Edge's endpoints (es `Punto no válido.`,
`Punto 2D no válido.`), `Requires numeric distance or second point.` at the radius (es
`Requiere una distancia numérica o un segundo punto.`; p02, p03). `_TAN` at the centre or Edge's
first endpoint is measured from LASTPOINT (p04, p05); Ortho bends the radius about the centre and
Edge's end about the first endpoint (desktop rectang/d02; RECTANG-D60), and `<angle` then a distance
at Edge's end runs along that angle (RECTANG's d03 path; the console ignores the override, p09). A
closed polyline in the plane of its centre or first endpoint, their Z kept (p131, p132), in a
tilted UCS too (p135), with the current layer and properties, ELEVATION and THICKNESS, never
PLINEWID (p136, p137). The jig as the desktop draws it: the polygon in the current colour, at the
radius an amber dashed line from the centre to the cursor, at Edge's end the ghost alone (d02).
Wording and geometry from AutoCAD 2027's console in both languages (p01–p153); `PG` runs it in
Spanish (p108)

**Missing:** SNAPANG (no rotated snap here: a typed radius levels the bottom edge with the UCS,
where AutoCAD turns it by SNAPANG, p105); `<angle` then a distance at
Edge's end is unprobed on the desktop (RECTANG-D65)

### `CIRCLE` / `C` · es `CIRCULO` / `C` · pt-BR `CIRCULO` / `CI` · fr `CERCLE` / `C` · it `CERCHIO` / `C` · de `KREIS` / `K` · ru `КРУГ` / `К` · pl `OKRĄG` / `O` · cs `KRUŽNICE` / `KR` · hu `KÖR` / `K`

**Implemented:** `Specify center point for circle or [3P/2P/Ttr (tan tan radius)]:`,
`Specify radius of circle or [Diameter] <10.0000>:` and `Specify diameter of circle <20.0000>:` with
CIRCLERAD (none while it is 0), 2P's `Specify first/second end point of circle's diameter:`, 3P's
`Specify first/second/third point on circle:`, Ttr's
`Specify point on object for first/second tangent of circle:`, `Specify radius of circle:` and
`Specify second point:` (es
`Precise punto central para círculo o [3P/2P/Ttr (Tangente tangente radio)]`,
`Precise radio de círculo o [Diámetro]`…, Ttr's radius `Precise radio del círculo`, table 20419,
probe circle/p187, where POLYGON's is `Precise radio de círculo`, p188); Center-Radius,
Center-Diameter, 2P, 3P (`3P` and `2P` typed whole: digits count as a keyword's capitals); the ribbon's
Center, Diameter, 2-Point and 3-Point run the ribbon's macros, `^C^C_circle`, `_circle \_d`,
`_circle _2p`, `_circle _3p`: echoed `_circle`, the centre prompt answered `_2p` or `_3p` (Diameter:
the radius prompt answered `_d` once the centre is given), the prompt that answer opens written on
its line (`…: _2p Specify first end point of circle's diameter: 0,0`, desktop circle/d01, d02;
p105–p107); Enter afterwards repeats CIRCLE and U names it CIRCLE (es CIRCULO; p159, p191, p192),
the button's own run `CIRCLE GROUP` (by analogy with LINE's, desktop workspace/d02);
CIRCLED, CIRCLE2P and CIRCLE3P, this app's names for those buttons (AutoCAD knows none, p21), run
the same macros typed; Ttr — two lines, circles or arcs (an arc as its whole circle, a line as its
whole line; p311, p312, p380), picked or typed after `_TAN` (`_TAN to 0,10`, p300), the radius
typed, as two points or Enter's CIRCLERAD, and of the circles that fit the one whose tangent points
lie nearest the picks by the sum of the squared distances (p378, p379; CIRCLE-D30; none:
`Circle does not exist.` and the command ends, p317), at the objects' height when they share one,
else at the current elevation (p321, p327–p329); at its objects a typed point or number, a `_PER`,
a click on nothing or on an ellipse and a Tangent on an ellipse or a spline are refused with
`*Requires a TAN object-snap and selection of Circle, Arc, or Line.` (es
`*Necesita una referencia a un objeto tangente y que se designe un círculo, arco o línea.`, table
20418; p300, p314, p315, p373, desktop d13), a word, Enter or a `_TAN` finding nothing with the
words without the star (table 26317, es `Requiere una REFENT TAN…`; p307–p309); Tan, Tan, Tan
(3P with `_TAN` three times) and any Tangent or Perpendicular among 2P's and 3P's points, deferred
and solved at the last point (p01–p04, p08–p10, p330–p337, p370, p371, desktop d04): a Tangent
touches a circle, an arc's whole circle or a line's whole line; at 3P a Perpendicular to a line
puts the centre on it (p337c–e, p10) and one on a circle is refused
(`No Perpendicular found for specified point.`, p337f); at 2P one on a circle is a Tangent (p335e)
and one on a line the foot from LASTPOINT, which a deferred pick leaves where it was (p335); 2P's
ends lie on the line through the two centres (a point's own, a circle's; on a line, the foot from
the other end's centre), each the crossing nearer its pick, the one met first turning
counter-clockwise from a pick as near both (p02, p334, p374); 3P's circle, of the up to eight that
fit, is the one whose touch points lie nearest the picks by the sum of the squared distances (a
point being its own touch, a centre on a line its centre); none: `Circle does not exist.` and the
command ends (d04); before the last point the ghost is the circle through the cursor; it lies in
the first point's plane, with no point at the objects' common height else the elevation
(**unverified**: AutoCAD's at mixed heights is unprobed); a `_TAN` at the radius makes the circle
tangent to the object, from the radial point nearer the pick on a circle or an arc's circle, the
centre inside it too, and to a line from its distance (p06, p338–p340), while the radius's
Perpendicular and the diameter's Tangent and Perpendicular are the ordinary snaps (p07, p341,
p342); the centre's Tangent and Perpendicular are measured from LASTPOINT, the answer nearer the
pick, and Ortho does not bend it (p343–p347); a radius or diameter of 0 or less is refused
(`Value must be positive and nonzero.`, and the prompt asks again, p113, p118), and so is Enter
at every prompt with no default, in that prompt's words, the prompt asked again and nothing given
lost: `Point or option keyword required.` at the centre,
`Requires numeric radius, point on circumference, or "D".` and
`Requires numeric distance or second point.` at the radius and the diameter with CIRCLERAD 0,
`Invalid point.` at 2P's and 3P's first point, `Invalid 2D point.` at their later ones,
`Requires a TAN object-snap and selection of Circle, Arc, or Line.` at Ttr's objects and
`Requires numeric distance or two points.` at its radius (es `Se requiere un punto o una opción.`…;
p109, p114, p119, p126–p130, p306, p309, p310, p376, p377); Enter at the radius or diameter takes
the last circle's (CIRCLERAD, whichever mode made it, p162; per drawing and not saved, NEW and OPEN
putting it back to 0, rectang/p301; U leaves it, where AutoCAD's puts it back, rectang/p317,
RECTANG-D48; typed as a variable, SETVAR, not negative, it is a step U takes back, workspace/p211,
p218); a radius or diameter
given by a point is its distance from the centre in space (`3,4,12` from the origin r13, p17, p148,
p184); in the plane of the centre or of the first 2P or 3P point, with THICKNESS: 2P's and 3P's
later points are 2D prompts, taken by their X and Y in that plane (a snapped point at another
height flattened, p185, p189, p190) and refusing a Z, `*` or `<angle` typed there with
`Invalid 2D point.` (es `Punto 2D no válido.`; p16, p18, p20, p137, p180, p181); they have no base
point, so Ortho and Polar bend only the radius's pick (desktop d12); 2P on one point or 3P on one
line says `*Invalid*` (es `*No válido*`) and ends, LASTPOINT the last point given (p123–p125, p164);
the jig as the desktop draws it: the ghost in the current colour (CECOLOR red, a red ghost, at every
mode), from the centre to the cursor an amber dashed size line, out past the rim at the diameter
(desktop d01, d05; the trace's UseDashedLine); at 2P the ghost alone, no chord, and at 3P nothing
after the first point, then the ghost through the two points and the cursor (d02); nothing at
Ttr's radius until it is given (d03); Ttr's objects picked as under TAN: the running snaps silent,
the object not highlighted, and over a line, a circle or an arc the green Deferred Tangent marker,
the tangent glyph trailing three dots, on the object with the crosshair left on the pointer, with
the tooltip `Deferred Tangent` (es `Tangente diferida`, table 85; d03), over an ellipse or a spline
the plain Tangent marker and `Tangent`, the click then refused (d13); the same deferred marker, or
`Deferred Perpendicular` (es `Perpendicular diferida`, table 86), where 2P and 3P will defer a
Tangent or Perpendicular typed

**Missing:** Ttr on polyline segments (AutoCAD takes them, p313; refused here with the starred
words, and no marker shows over them), Quick Properties on a double-click of a circle at `Command:`
(desktop d11; Quick Properties is workspace.md's Missing, Palettes), where on an ellipse the
plain Tangent marker sits at Ttr (**unverified**: d13 shows it at the ellipse's top with the cursor
at its end; here the point nearest the cursor), the marker at 2P's Perpendicular on a line (the foot
from LASTPOINT; **unverified**, none here), the ribbon's Tan, Tan, Tan entry
(`_circle _3p _tan \_tan \_tan \`; typed it works)

### `ARC` / `A` · es `ARCO` / `A` · pt-BR `ARCO` / `A` · fr `ARC` / `A` · it `ARCO` / `AR` · de `BOGEN` / `B` · ru `ДУГА` / `Д` · pl `ŁUK` / `U` · cs `OBLOUK` / `O` · hu `ÍV` / `I`

**Implemented:** `Specify start point of arc or [Center]:` — Center asks
`Specify center point of arc:` then `Specify start point of arc:` — then
`Specify second point of arc or [Center]:` — Center asks the centre next — and
`Specify end point of arc:`; a centre mode's end,
`Specify end point of arc (hold Ctrl to switch direction):`, runs clockwise while Ctrl is held (es
`Precise punto inicial del arco o [Centro]`, `Precise segundo punto de arco o`,
`Precise punto central del arco`, `Precise punto inicial del arco`, `Precise punto final del arco`,
and at a centre mode's end
`Precise punto final de arco (mantenga pulsada la tecla Ctrl para cambiar de dirección)`, table
8423, `del arco` being Continue's, 405; probes arc/p01–p03, p109, p118); 3-point, Start-Center-End,
Center-Start-End, stored counter-clockwise (p01–p03, p171); the ribbon's 3-Point, Start, Center, End
and Center, Start, End run the ribbon's macros, `^C^C_arc`, `_arc \_c \`, `_arc _c`: echoed
`_arc`, the second point or the start answered `_c`, the prompt it opens written on its line
(desktop d03, d04); Enter afterwards repeats ARC by three points and U names it ARC (es ARCO; p101,
p107, p149), the button's own run `ARC GROUP` (by analogy with LINE's, desktop workspace/d02); ARCSCE and ARCCSE, this app's names for those buttons (AutoCAD knows neither, p105),
run the same macros typed (ARC-D3); Enter at the start with nothing drawn to continue says
`No line or arc to continue.` and `*Invalid*` and ends (es
`No hay línea o arco que se pueda continuar.`, `*No válido*`, table 20149; p108); Enter at every
later prompt is refused in its words and asked again, nothing given lost:
`2D point or option keyword required.` at 3P's second and a centre mode's end, `Invalid point.` at
CSE's centre, `Invalid 2D point.` at 3P's end, SCE's centre and CSE's start (es
`Se requiere un punto 2D o una opción.`, `Punto no válido.`, `Punto 2D no válido.`; p113–p118); a
word is refused in the same words (p04, p05), at a centre mode's end too, which declares Angle and
chord Length though they are not offered (p164; ARC-D2); every point after the first is 2D, a Z or
`*` typed there refused (p07, p124, p125; at a centre mode's end **unverified**, refused here as a
word); `@` and the box read from the point before, at a centre mode's end from the centre (p126–p129,
p131), and the point given is LASTPOINT, the end point once ARC is done (p141–p143); a Tangent or
Perpendicular at the first point or CSE's centre is measured from LASTPOINT (p14–p16), at the later
points from the point before (p09, p10, p172–p176), at a centre mode's end from the centre (p12,
p13); only a centre mode's end has a base point: Ortho bends it about the centre and leaves 3P's
points, SCE's centre and CSE's start as picked (desktop d06), and `<angle` there is the prompt's
wrong answer (p07, p136, p137, p139), taken at the end (`Angle Override: 90`, a point typed after
it the point typed; p140); in the first point's plane, the later points by their X and Y, 3P too
(ends snapped at Z 5, 0 and 0 make a flat arc at Z 5, p06; a typed `0,0,7` with ELEVATION 5 at Z 7,
p152; `'ELEV` mid-ARC leaves it at the first point's, p192), with THICKNESS and the current
properties, taken at its end (p150, p151, p192); an arc that cannot be made says `*Invalid*` (es
`*No válido*`) and ends, nothing made, LASTPOINT the last point given: 3P's points coincident or
collinear, the end on the start (p11, p17, p132, p168–p170), a centre mode's end at the centre or on
the start's ray (p131, p162, p166, p190, p191), the ray asked before the radius (`@` at CSE's start,
the end on its ray, p130); a centre on the start with another end says `Radius must be non-zero.`
first (es `El radio no debe ser cero.`, table 20158; p188, p189); the jig as the desktop draws it:
the ghost in the current colour at every mode (CECOLOR red, a red ghost; desktop d01–d04), an amber
dashed line from the start to the cursor at 3P's second point and SCE's centre, from the centre at
CSE's start and at a centre mode's end, and at 3P's end the ghost alone (d02–d04)

**Missing:** End at the second point, Angle and chord Length at a centre mode's end, and the
Direction and Radius they lead to (the ribbon's SCA, SCL, SEA, SED, SER, CSA and CSL; those
prompts go without the `or` that introduces them; ARC-D1); Continue: Enter at the start with a line, a
polyline or an arc drawn ends ARC (AutoCAD asks the end of an arc tangent from it, p109; ARC-D4);
the included-angle box dynamic input shows at a centre mode's end, and its Down list's Angle and
chord Length (desktop d05); Polar at ARC's prompts (**unverified**: assumed to follow Ortho's base)

### `ELLIPSE` / `EL` · es `ELIPSE` / `EL` · pt-BR `ELIPSE` / `EL` · fr `ELLIPSE` / `EL` · it `ELLISSE` / `EL` · de `ELLIPSE` / `EL` · ru `ЭЛЛИПС` / `Э` · pl `ELIPSA` / `E` · cs `ELIPSA` / `EL` · hu `ELLIPSZ` / `ELL`

**Implemented:** `Specify axis endpoint of ellipse or [Arc/Center]:` (es
`Precise punto final de eje de elipse o [Arco/Centro]:`), `Specify other endpoint of axis:`,
`Specify distance to other axis or [Rotation]:` (es `Precise distancia de otro eje o [Rotación]:`),
Rotation's `Specify rotation around major axis:`; Center's `Specify center of ellipse:` then
`Specify endpoint of axis:`; Arc's `Specify axis endpoint of elliptical arc or [Center]:` (and
`Specify center of elliptical arc:` — Center keeps the Arc chosen before it; es `E` answers the
hidden `cEntro` there, p111), `Specify start angle or [Parameter]:`,
`Specify end angle or [Parameter/Included angle]:` and `Specify included angle for arc <180>:`
(Enter draws half); Parameter asks `Specify start parameter or [Angle]:` and
`Specify end parameter or [Angle/Included angle]:` (es `Precise ángulo inicial o [Parámetro]`,
`Precise parámetro inicial o [ángUlo]`, `Precise parámetro final o [ángUlo/ángulo Incluido]`), the
choice holding from the start to the end prompt until Angle, the measure in use offered unlisted and
asking the same prompt again (p114, p115, p234); a parameter is u in
`p(u) = c + a·cos(u) + b·sin(u)`, a point given there is taken by its angle from the major axis as
u (`0,25` on 0,0 → 100,0, 25 starts at 5.28,11.18; 2023's console, the angle's alone probed in
2027, p179), and Included angle sweeps in the end prompt's measure (90 from an angle of 30: to
angle 120, or after Parameter to u 139.1; p116, p118); the first axis's semi-axis runs to the first endpoint (from a centre, to the endpoint given), where
angle and parameter 0 lie, and a longer other axis is it turned a quarter left (p01, p184, p232,
p233). Every prompt but Included angle refuses Enter (and the right button's) in its input
function's words and asks again, nothing given lost: `Point or option keyword required.` at the
first prompts, `Invalid point.` at a centre and the centre mode's endpoint of axis,
`Invalid 2D point.` at the other endpoint, `Requires numeric distance, second point, or option
keyword.` at the distance, `Requires valid numeric angle or second point.` at Rotation,
`Requires valid numeric angle, second point, or option keyword.` at the start and end angles and
parameters (p125–p133, es too; desktop d06); `FOO` the same words (p138–p147). A distance of 0 or
less, or `@`, says `Value must be positive and nonzero.` and asks again (p136, p137, p173, p202,
p203); a point there is its distance from the centre (p171, p204). A point at Rotation, or at
Included angle, is its heading from the centre in the UCS, from its X axis — not from the axis drawn
—, picked, typed or snapped, in the preview too (Rotation `60,30` on 0,0 → 100,0: ratio 0.316228,
p178, p219, p294, p298; Included `50,100`: the sweep 90°, p182, p237, p297, p299). A rotation in the
refused band (89.4°–90.6°, every 180°: p149–p151, p208–p218) says `*Invalid*` and ends the command;
a zero-length first axis is taken, the distance asked, then `*Invalid*` and the end (p205, p206,
p166). The centre mode's endpoint of axis takes a Z, dropped onto the centre's plane (p184, p245);
the axis mode's other endpoint is a 2D point (p170). `_TAN` or `_PER` at the first point or the
centre measures from LASTPOINT (p266, p267, p295); `<45` at the start or end angle is that angle
(p181, p292). LASTPOINT is the centre after the ellipse and after `*Invalid*` (p100, p109, p113,
p166, p171, p178, p184). The current layer and properties are those of when the ellipse is fixed,
so an elliptical arc keeps them whatever is set at its angles (p249, p253, p257). The jig as the
desktop draws it: at the axis's other end (and the centre mode's endpoint of axis) an amber dashed
line from the first point (the centre) to the cursor, no ghost; at the distance, Rotation and the
start and end angles the ghost in the current colour (CECOLOR red, a red ghost; the whole ellipse at
the start angle, the arc at the end) and the dashed line from the centre to the cursor (desktop d01,
d02). Dynamic input at the axis's other end dimensions it from the first point with LINE's Length
and Angle, the angle shown acute: `50` Tab `30` puts the end 50 away at 30° in the UCS, LASTPOINT
there (d04-2); the centre mode's endpoint of axis the same from the centre (**unverified**:
unprobed, the same input function); a coordinate typed in it is the point, relative to the first,
and the command line still answers the point, a number there a direct distance. WHY a box like
LINE's: AutoCAD lays the length field on a dimension along the axis and the angle beside the
cursor (d04-2). The ribbon's Axis, End, Center and Elliptical Arc run ELLIPSE as the ribbon's
macros do (acad.cuix `^C^C_ellipse`, `_ellipse _c`, `_ellipse _a`): echoed `_ellipse`, the mode
answered at its first prompt, Enter repeating ELLIPSE and U and REDO naming it (p105, p107, p198);
ELLIPSEC and ELLIPSEARC, which AutoCAD knows not (p05), stay typed names running the same macros.
Not transparent (p106). AutoCAD 2027's console. The object is DXF's (centre, major-axis vector,
ratio and parameters), its range stored as AutoCAD stores it, the start in [0, 2π) and the end
after it (p134, p148, p154, p179, p180), a whole turn either way a whole ellipse (p152, p153, p220,
p224, p226, p235, p236), and with both axes equal the first one major (p168). Its snaps: Center
(p306); Endpoint at an arc's ends, none on a whole ellipse (p305); Quadrant at its own axis ends
whatever the UCS, on an arc only those its sweep passes (p300–p302); Midpoint halfway along an
arc's length, none on a whole ellipse (p303, p304); Nearest (p307). Its grips (desktop d07): the
centre moves it; the four quadrants, kept off an arc's sweep, set that half-axis to the cursor's
distance from the centre, its direction and the other half kept, the longer staying major (d07-3,
d07-4); an arc's two ends swing to the cursor's heading from the centre, the ellipse kept (d07-7);
the ghost in the object's colour, an amber dashed line from the centre, no hover menu. Its
Properties (desktop d08): one Geometry group for an ellipse and an arc alike, Start X Y Z, Center
X Y Z, End X Y Z, Major radius, Minor radius, Radius ratio, Start angle, End angle (0 and 360 on a
whole one), Major axis vector X Y Z, Minor axis vector X Y Z and Area (an arc's the segment its
chord closes, AREA's, p328); the centre, the radii, the ratio and an arc's angles retyped, the rest
greyed; Spanish as d08 shows (`Relación del radio`, `Vector de radio mayor X`,
`Vector de eje menor X`). Its linetype: properties.md; ROTATE, SCALE, STRETCH, BREAK, FILLET: modify.md

**Missing:** Isocircle: AutoCAD offers it only under the isometric snap style (SNAPSTYL 1, not built
here), as `[Arc/Center/Isocircle]`, `Specify center of isocircle:`,
`Specify radius of isocircle or [Diameter]:` and `Specify diameter of isocircle:`; `PELLIPSE` = 1
(polyline approximation); an arc's end grips are drawn square, not AutoCAD's arrows (d07-5), and a
length or an angle typed while a grip is hot is not built; a whole ellipse's Start angle and End
angle retyped (**unverified**: unprobed, read-only here); the palette's English labels are
`ax26res.dll`'s by id (46, 47, 105), the desktop seen in Spanish only; the start a closed elliptical arc keeps
(p220: StartParam 0.857072, EndParam 7.140257), which has no field here (ELLIPSE-D21);
HATCH / boundary / DIM on an ellipse (OFFSET, FILLET, JOIN: modify.md); the Intersection, Tangent and
Perpendicular snaps on an ellipse (`_INT` with a line, a circle and another ellipse at
45.825757,10, 38.186654,16.138304 and 14,24; from 100,60 `_TAN` at −26.144218,21.310091 and
`_PER` at 45.503239,10.361651, an arc's only on its sweep, −48.836572,−5.361651; p308–p314); a
mirrored ellipse's normal (modify.md, MIRROR); a point with a Z at the distance, which AutoCAD measures in space
(`50,25,10` on 0,0 → 100,0: ratio 0.5385, p177; here in plan, 0.5); `<a` at Rotation and Included
angle (**unverified**: unprobed, so the angle override every prompt with a base point has); Spanish
from the 2027 Spanish language pack's string table, paired with the English by id

### `SPLINE` / `SPL` · es `SPLINE` / `SPL` · pt-BR `SPLINE` / `SPL` · fr `SPLINE` / `SPL` · it `SPLINE` / `SPL` · de `SPLINE` / `SPL` · ru `СПЛАЙН` / `СПЛ` · pl `SPLAJN` / `SPL` · cs `SPLINE` / `SPL` · hu `SPLINE` / `SPL`

**Implemented:** `Current settings: Method=Fit   Knots=Chord` (es
`Parámetros actuales: Método=Ajustar Nudos=Cuerda`; CV `Method=CV   Degree=3`, es
`Método=VC   Grado=3`) at the start and after each Method, Knots or Degree;
`Specify first point or [Method/Knots]:` (CV `[Method/Degree]`; es
`Precise primer punto o [Método/Nudos]:`), `Enter spline creation method [Fit/CV] <Fit>:`,
`Enter knot parameterization [Chord/Square root/Uniform] <Chord>:` (es
`[Cuerda/raíz cuaDrada/Uniforme]`), `Enter degree of spline <3>:`, then
`Enter next point or [start Tangency]:`, `[end Tangency/Undo]` and `[end Tangency/Undo/Close]` (es
`Especifique punto siguiente o`, but `Precise el punto siguiente o` at the third point, as
Autodesk's table words it), CV's `Enter next point:`, `[Undo]` and `[Close/Undo]`,
`Specify start tangent:` and `Specify end tangent:`. Enter at the first prompt is refused,
`Point or option keyword required.` (es `Se requiere un punto o una opción.`), and the prompt asked
again, Fit and CV (p106; desktop d05); CV's `Enter next point:` refuses a word in the same words,
though it declares no keyword (p127, p138). Fit: a cubic through the points (n + 2 control
vertices, knots the unnormalised chord sums LIST reports), Knots Chord / Square root / Uniform; a
free end has no curvature (natural: the control points of 21 open fit splines of p01, p300–p302,
p306, p308 to six decimals); start Tangency after the first point, end Tangency ending the command,
each the curve's derivative there by the raw knot parameter, stored as AutoCAD stores it: the start
as typed from the first point (p302, p308), the end a unit vector (p306, p210, p123); SCALE keeps
the scaled curve (p321). Close from the third point, periodic, ending the command and dropping a
start tangent (AutoCAD 2027's console asks no tangent there, p124, p303, p307). CV: Degree 1–10,
lowered to vertices − 1 when fewer, and to the vertex count when closed (p305, p129, p146), knots 1
apart, Close from the third point (periodic, starting where AutoCAD's does, p305, p311); at
the Degree prompt `0`, `11` and `-1` are asked again silently, `2.5` or a word refused with
`Requires an integer between -32768 and 32767, or option keyword.` (es `Requiere un nº entero
entre -32768 y 32767, o una opción.`), and the unlisted Method, Degree and Object go back to the
first prompt, the degree unchanged (p111, p153–p155). Undo, down to one point, where the prompt
stays the second point's (`[end Tangency/Undo]`, es `Precise el punto siguiente o`; CV `[Undo]`):
start Tangency is gone, Undo there does nothing, silently, and end Tangency asks the same prompt
again (p125, p128, p146, p152, p156; desktop d12, over the console's p148, which asks the tangent).
A typed length at a next point is direct distance along the cursor, a negative one backwards, as
LINE's (p117). Dynamic input at the next points and at both tangents is LINE's Length and Angle
from the last point (the first at the start tangent; desktop d04-2, d04-4, d04-5, d04-6): the
tangent is the offset of the point they give, a point typed in it relative to that base. Method,
Knots and Degree kept for the session (SPLMETHOD / SPLKNOTS / SPLDEGREE, Not-saved; p104; typed
as variables too, SETVAR, Degree 1 to 10, each a step U takes back, workspace/p214, p218); Escape
discards the curve; one undo step. The jig as the desktop draws it: at every next point and tangent
prompt an amber dashed line from the last point (the first at the start tangent) to the cursor,
alone while one point is held; from two points the ghost in the current colour (CECOLOR red, a red
ghost) through the points and the cursor, following the end tangent at its prompt, and CV's control
frame finely dashed in grey (desktop d01, d02, d07). The current layer and properties are those of
when the spline first holds two points: set at the first point, the second or the start tangent
they are worn, at the third or the end tangent not, and Undo back to one point keeps them
(p227–p233, p260, p261, p268, p277). LASTPOINT is the last fit point or vertex after the command,
also after an end tangent (p210, p219, p220, p221, p276). `_TAN` or
`_PER` at the first point measures from LASTPOINT (p242, p243, p274); at the end tangent a `_TAN`
on a circle or an arc is deferred: the end leaves along the circle's tangent where it is nearest
the spline's end, pointing the pick's way, an end inside the circle taken too (p250, p262, p263,
p270, p272, p273); the start tangent's is the ordinary one (p249, p267). `<a` at a next point holds
it to that angle (desktop d03). The ribbon's Spline Fit and Spline CV run SPLINE as the ribbon's
macros do (acad.cuix, Home > Draw: `^C^C_^RSPLINE _M _FIT`, `^C^C_^RSPLINE _M _CV`): echoed
`_spline`, the method answered, Enter repeating SPLINE in it and U naming SPLINE (p104, p142); they
have no typed name, as AutoCAD's have none. Not transparent (p105). The object: Endpoint; Midpoint halfway along from its start, a closed one's too (p310–p312);
Nearest and Intersection on the curve, a crossing found on a tessellation's chords and refined onto
it (p310, p313; none with itself, p331). Length, AREA and Midpoint measure the true curve by
quadrature, where AutoCAD's integrator runs slightly long (p332: a straight 30-long CV spline
measures `30.00062816`; p327's open CV `44.39570038` against the true 44.39441982), so their
decimals past the fourth or so differ from AutoCAD's (which integrator it uses is
**unverified**). AREA closes it with its chord and adds the loops the curve makes with the chord or
itself (p327 `85.84165405`, two loops of an open CV; p317 `39.7222`, a closed bowtie). A linetype is
laid as a line's, centred over the length, open or closed — one dash across a closed one's start —,
solid under one period (p328, measured on the plot). Grips: squares at a fit spline's fit points
(desktop d08-1), round at a CV spline's vertices (d09-1, d09-3), with its frame dashed (grey, where
d09 shows it a muted red: one frame drawing and selected, SPLINE-D61). The Properties palette has
AutoCAD's groups and rows (d10-1–d10-3): Data Points — Number of fit points (a closed fit spline
counts its first again at the end), Current Fit point, Fit point X, Y, Z, Knot parameterization, CV
frame; Misc — Method, Degree, Closed, Periodic, Planar, an open fit spline's Start and End tangent
vector X, Y, Z as stored, Fit tolerance, a closed one's Area; a CV spline's Number of control
points, Current Control point, Control point X, Y, Z and Weight instead, no tangents and no
tolerance. The current point steps through them and its X, Y and Z move it, one undo step each, as
a 3D polyline's current vertex; the rest is read-only; Fit tolerance reads 0, as d10 shows it. The English labels are `ax26res.dll`'s by id, the Spanish d10's; the CV frame row is id 912 (`CV frame`,
`Marco de vértices de control`), not 1248, whose Spanish starts `Mostrar`: d10 cuts the row at
`Marco de vértices d…`. STRETCH moves the points in the window (p322, p323); MIRROR keeps its +Z
(p320); EXPLODE refuses it by name (`Cannot explode SPLINE`, modify.md). The drawing file holds the
end tangent as the derivative from version 29; an older file's, a direction at the length picked,
is read as unit. Wording from AutoCAD 2027's console (p01, p02, p100–p157, p300–p332, en and es) and
the 2027 Spanish language pack's. In space, as AutoCAD 2027's console keeps it (probes
spline/p200–p269, spline3d/s01–s16): each point keeps its Z (`0,0,5` `10,10,5` `20,0,8` `30,10,-3`
stay so, p200, p216, p269), one without a Z at ELEVATION as it then is (p223, p231, p234, p265), a
start or end tangent in space too (s10, s12, the end's unit); the knots are the chords in space and
the curve the cubic through them (p200's control points to six decimals). One whose points and
tangents lie in a plane is kept in it, as DXF 210 and flag 8 keep it — that plane's normal, facing
up (p223, s09, s11) —, and one on a line in the upright plane holding it, its normal Z × the line
(s07, s08); the rest lie in no plane: Planar `No` in the palette, no Area row, and AREA's
`Selected object does not have an area`, asked again (s01, s14), where one in a tilted plane is
measured in it (s02 `Area = 152.5819, Length = 32.5549`, s15). Its Endpoint, Midpoint (halfway
along in space: `16.4445,3.6988,7.5404`) and Nearest are at the curve's Z (s03), drawn and picked
through its points' Z in any view; STRETCH moves the caught points, Z and all (s06); a grip goes to
the point given, Z and all, a 3D polyline's vertex's way, and the palette's Fit point and Control
point Z are typed as X and Y are (desktop d10-1 shows them editable); UCS OBject on an open one in
no plane puts X towards its far end in space and Y level across it (s04), ZAxis Object its Z along
the end's tangent in space (s16). Saved with each point's Z from drawing file version 37.
On knots of its own, as AutoCAD 2027 leaves the pieces of TRIM, BREAK and SPLINEDIT (probes
spline-knots/k01–k16, desktop d01–d04): its knots (DXF 40) as AutoCAD holds them, never
normalised — an open one's clamped vector, a closed periodic one's one period (p311's `0 20 40 60
80`) — and a CV spline's weights (DXF 41), which pull the curve to their vertex; drawn, picked,
snapped and measured as any spline, the knots and weights kept by MOVE, ROTATE, SCALE, MIRROR,
STRETCH, a grip and the palette (a fit spline's custom knots unscaled, its tangents growing, k13;
a fit point moved, k14). A fit spline left without its fit data is a CV spline on its control
points and knots, TRIM's piece (k01, k03; d01: Method Control Vertices, Weight −1); one on knots
of its own is BREAK's, its fit points at their distinct values, a triple knot one parameter (k05,
k07; d02: Knot parameterization Custom, its cut ends' tangents the curve's derivatives there). A
rational spline's area is AutoCAD's to the last decimal (k15 `126.18152044`, k16 `249.09265361`),
its length the quadrature's, where AutoCAD's integrator is off in the fourth significant figure
(k15 `47.50408029` against 47.49583887, k16 `57.53346423` against 57.53357861), so its Midpoint
too (k15 `17.06187596,7.34503156`). The palette's Weight is the current vertex's on a rational
spline, −1 on another (d01, d03); a closed CV spline counts its vertices (d04-1: 4), and the
piece TRIM leaves of one is neither Closed nor Periodic (d04-2). Saved from drawing file version
38. TRIM, EXTEND, BREAK and BREAKATPOINT leave it so, cut on its own parameter by knot insertion
(spline-knots/k01–k37: modify.md's TRIM and BREAK): a trimmed one a CV spline, a broken or extended
fit spline a fit spline; FILLET's piece or growth of one a fit spline too (corners/p326, p441,
p448: modify.md's FILLET). SPLINEDIT edits its fit data, vertices, knots and weights, to a
degree of 25 on knots of its own (k57–k146: modify.md's SPLINEDIT)

**Object** (`Specify first point or [Method/Knots/Object]:`, CV's `[Method/Degree/Object]`, es
`Objeto`): `Select spline-fit polyline:` (es `Designe polilínea de ajuste de spline:`), the picks
and modes of `Select objects:`, Enter with none `None found.` (es `No se ha encontrado ninguno.`,
table 22419) and the end (p114); each polyline PEDIT's Spline fitted, 2D or 3D, becomes the CV
spline of the same curve — its frame the control points, knots 1 apart and clamped, a closed one
cut where its curve begins, `0 0 0 1 2 3 4 4 4` on a quadratic loop of four (pedit/p57, p178,
p189) — the polyline gone, in one step; anything else says `Only spline fitted polylines can be
converted to splines.` and `Unable to convert the selected object.` (es `Solo pueden convertirse
en splines las polilíneas ajustadas como spline.`, `Imposible convertir el objeto designado.`,
22427, 22428; p178).

**Missing:** the spline being drawn as an object to the snaps and OTRACK, which AutoCAD has (p333:
`_END` at its start point closes it there; nothing here, as for 3DPOLY's chain); toLerance (not
offered: a tolerance above 0 is an approximation Autodesk does not
document; AutoCAD asks `Specify fit tolerance <0.0000>:`, es `Precise tolerancia de ajuste
<0.0000>:`, p115, p131); Object's DELOBJ (the polyline always erased here, as at its default) and
its spline of a cubic frame of three (the Bézier on the middle vertex twice here, **unverified**); the deferred Tangent at the end tangent on a line, an ellipse or a
spline (unprobed: the ordinary Tangent from the last point here); `<a` at the tangents and at
CV's next points (**unverified**: the console ignores it, p212, p256, p222, so the angle override
every prompt with a base point has); CVSHOW / CVHIDE, the triangular grip and the
multifunction grip menus (Stretch / Add / Remove fit point and Tangent direction on a fit point,
d08-2, d08-3; Stretch / Insert / Refine / Remove vertex on a CV, d09-4), the palette's Weight
(d03 shows it editable; SPLINEDIT's Edit vertex Weight edits it: modify.md) and the
palette's Method, Degree, Knot parameterization, Closed and CV frame; weights only a file or a
piece of a weighted one holds; AutoCAD's Area of a self-crossing closed spline (**unverified**);
HATCH / DIM on a spline or against one (OFFSET, FILLET, JOIN: modify.md); Geometric Center (a closed
spline's, p311: 10,10 and 40,10; none on an open one, p310, p312), Perpendicular and Tangent on a
spline (p313, p315, p316) (SPLINE-D51); PEDIT Spline, BLEND

### `3DPOLY` / `3P` · es `3DPOL` / `3P` · pt-BR `POLI3D` / `P3` · fr `POLY3D` / `3P` · it `3DPOLI` / `3P` · de `3DPOLY` / `3DP` · ru `3DПЛИНИЯ` / `3П` / `3-ПЛИНИЯ` · pl `3WPLINIA` / `3P` · cs `3DKŘIVKA` / `3K` · hu `3DVLÁNC` / `3V`

**Implemented:** a 3D polyline — straight segments through points each at its own Z, a model type
of its own (DXF POLYLINE, flag 8: its vertices are world points, with no plane, elevation or
thickness) — as AutoCAD 2027's console asks it (probes 3dpoly/p01–p07): `Specify start point of
polyline:`, then `Specify endpoint of line or [Undo]:`, and `[Close/Undo]:` from the second segment
on (es `Precise punto inicial de polilínea:`, `Precise punto final de línea o [desHacer]:`,
`[Cerrar/desHacer]:`; Close typed before is `Point or option keyword required.`, es `Se requiere un
punto o una opción.`, p06, as `FOO` is, p02). Enter at the start is refused, `Invalid point.` (es
`Punto no válido.`), and asked again — no Continue (p03); later Enter ends, and keeps even the
start alone as a polyline of one vertex, which U takes back with the rest as `3DPOLY` (p05). Undo
steps back one vertex, `All segments already undone.` (es `Ya se han deshecho todos los
segmentos.`, table 20288) with none (p06), and nothing else: a transparent command run since
stays, unlike PLINE's ('LTSCALE, p112, p117; the regeneration it queued is done as 3DPOLY ends),
and UNDO Control None stops nothing (p125). Close joins the start and ends. A point with no Z lies
at ELEVATION, a typed Z is kept, a pick lies at the elevation it is on (p04); points are read in the
UCS and stored in the WCS (p07). Not transparent (p18). The polyline wears what is current at its
start, and is added at the end, Escape keeping it (desktop d04-4; AutoCAD appends it at the start
point, p01's trace). The jig draws the chain given in that colour, solid, as AutoCAD draws the
polyline it has added, and an amber dashed line from the last vertex to the cursor (desktop d04,
d05-2); the chain finds no object snap meanwhile (p79, p128, desktop d08). A point on the last
vertex, typed or clicked, is a vertex, a zero-length segment (p127, desktop d04). `<45` is
honoured before a length, which the console ignores (p104; the desktop honours it elsewhere,
rectang/d03); dynamic input asks Length and Angle as PLINE does. Its name and alias, and the
ribbon's place (Home ▸ Draw, expanded, beside Spline Fit and Spline CV: acad.cuix ID_PanelDraw),
from the 2027 `acad.pgp` and `acad.cuix`. LINE's Continue starts at its last vertex, Z and all
(p23). It draws and is picked as its segments in any view, drawn continuous whatever its linetype,
which it keeps (p118, p122, p123; a fitted one, the same object, alike, unprobed). What the other commands do with one is in
their entries: MOVE, COPY, ROTATE, SCALE, MIRROR and the arrays carry it whole, STRETCH, EXPLODE,
BREAK, OFFSET, FILLET, CHAMFER, TRIM / EXTEND, JOIN (modify.md), AREA (inquiry.md), DIMLINEAR
(dimensions.md), UCS OBject (coordinate-systems.md), the snaps and grips (drafting-aids.md), the
Properties palette (properties.md). Saved from drawing file version 36.

PEDIT's Spline curve fits one, drawn and picked as its curve, Decurve back to its frame
(modify.md's PEDIT).

**Missing:** the palette's Fit/Smooth of a fitted one, which reads None here (AutoCAD's
`Quadratic` and `Cubic`, es `Cuadrática`, `Cúbica`, ax26res.dll, not in the catalogs yet: a new
interface word every language's catalog owes), and editing it there; one as a hatch boundary or ARRAYPATH's path, the 3D Visualization group's
Material row (desktop d02); the start point's dynamic input, X, Y and Z fields in AutoCAD (desktop
d05-1; the one coordinate box here, a Z typed after a comma: PEDIT-D51); and the grips' hover
menus (desktop d07: the start's `Stretch`, `Add Vertex`, `Remove Vertex`, `New Start Point`,
`Lengthen`, a middle one's first three, the end's `Stretch`, `Remove Vertex`, `New Endpoint`,
`Lengthen`; es `Estirar`, `Insertar vértice`, `Eliminar vértice`, `Nuevo punto inicial`, `Nuevo
punto final`, `Longitud`; the English **unverified**)

### `POINT` / `PO` · es `PUNTO` / `PU` · pt-BR `PONTO` / `PO` · fr `POINT` / `PT` · it `PUNTO` / `PO` · de `PUNKT` / `PU` · ru `ТОЧКА` / `ТО` · pl `PUNKT` / `PU` · cs `BOD` / `BO` · hu `PONT` / `PO`

**Implemented:** a point object — a model type of its own (DXF POINT: one location, a thickness, a
plane, DXF 50) — as AutoCAD 2027's console asks it (probes point/p01–p11): `Current point modes:
PDMODE=0  PDSIZE=0.0000` (two spaces between, PDSIZE at LUPREC; es `Modos de punto actuales`,
pt-BR `Modos de ponto atuais`, fr `Modes point courants`, it `Modalità del punto corrente`: table
32824), then `Specify a point:` (es `Precise un punto`, 20586), which refuses Enter (`Invalid
point.`) and `FOO` alike and asks again (p02); one point ends the command. Typed, a Z is kept, else
ELEVATION; it wears the current properties and THICKNESS (p04), and lies in the UCS's plane, its
DXF 50 the angle from the UCS's X to its plane's (330° drawn in UCS Z 30, p04), which turns its
figure: drawn in UCS Z 30 a PDMODE 4 tick leans 30° left (p07, plotted). The ribbon's Multiple
Points (Home ▸ Draw, expanded: acad.cuix `*^C^C_point `) starts it again each time it ends, echoed
anew, until Escape; here its button in Draw's slide-out starts it once. It shows the drawing's PDMODE and
PDSIZE (PTYPE's entry); MOVE, COPY, SCALE and STRETCH move it whole, ROTATE adds its angle to DXF
50 and MIRROR reflects it (30° about the Y axis reads 150°: p06, so a point rotated +30 leans the
other way, as AutoCAD's does: p07); BREAK says `Object can't be broken`, OFFSET `Cannot offset
that object.`, TRIM and EXTEND `Cannot TRIM this object.` / `Cannot EXTEND this object.` (es the
`Objeto no procesado por RECORTA.` of a text), FILLET `Fillet requires 2 lines, arcs, or
circles.`, DIMLINEAR's object `Object selected is not a line, arc or circle.`, DIMRADIUS `Object
selected is not a circle or arc.` (p08, p09), DIVIDE and MEASURE `Cannot divide that object.`;
UCS OBject puts the origin at it, X along its plane's (p10); ZOOM Extents frames a lone point one
unit high (p13). One grip, which moves it; the
Properties palette's Position X, Y and Z under Geometry and Thickness under General; NODe snaps to
it (drafting-aids.md). Not transparent, nor DIVIDE and MEASURE (p12). Saved from drawing file version 50; a
DXF opens and saves it (clipboard-and-files.md).

**Deviations:** it is picked and window-selected by its location alone, whatever figure PDMODE
draws (**unverified** on the desktop); the Properties palette's rows as a circle's (**unverified**,
circle/d10's order)

**Missing:** a point on the Defpoints layer drawn as a dot whatever PDMODE (an Autodesk support
article); the grip's hover menu; the 3D Visualization group's Material row

### `PTYPE` / `DDPTYPE`, `PDMODE`, `PDSIZE` · es `TIPOPUNTO` / `DDPTYPE` · pt-BR `TIPOP` / `TIP` / `DDPTYPE` / `TIPOPD` · fr `TYPEPT` / `DDPTYPE` · it `TIPOP` / `DDPTYPE` · de `PTYP` · ru `ТИПТОЧКИ` / `ДИАЛТТОЧ` · pl `PTYPE` · cs `BTYP` · hu `PTÍPUS` / `DPPTÍPUS`

**Implemented:** PTYPE's Point Style dialog as AutoCAD 2027's desktop shows it (desktop point/d01,
`acddptyperes.dll`'s dialog 101 in the five languages): the twenty point display images in four
rows of five (a dot, nothing, +, ×, a tick up; then each inside a circle, a square, both), the one
for PDMODE chosen, `Point Size:` with `%` after it (es `Tamaño de punto:`…), `Set Size Relative to
Screen` and `Set Size in Absolute Units` (`Units` after the size then), OK and Cancel; it opens on
PDSIZE (0 reads 5.0000 %, −7 reads 7 %), and OK writes PDMODE and PDSIZE (negative when relative)
as one step U names PTYPE, `Regenerating model.` written twice, as AutoCAD writes it (an OK that
changes nothing writes nothing, **unverified**); a size that
is no number or below 0 is `Invalid input.` (the dialog's string 13) and the dialog stays. The
button's macro is `'_ptype ` (acad.cuix: Home ▸ Utilities, expanded, beside ID Point; here beside
ID Point too), so it runs inside a command. PDMODE (0 to 4, +32, +64, +96; another value `Cannot set
PDMODE to that value.` and `*Invalid*`, out of 0–100 `Requires an integer between 0 and 100.`) and
PDSIZE (any number, `Requires numeric distance or two points.`) are variables saved in the drawing,
each `Regenerating model.` as it is set (p03). The figures as AutoCAD 2027 draws them, measured on
its screen (desktop point/d01): the plus's and the cross's arms PDSIZE long, the tick half of it,
the circle's radius and the square's half side half of it; PDSIZE 0 is −5, a negative one that
percentage of the view's height halved, so PDSIZE 0 draws a plus 5 % of the view tall; PDMODE 0 a
dot of one pixel, 1 nothing. In every language of the editor (`PointStyle` in its catalog), the
names from the 2027 `acad.pgp` (DDPTYPE is an alias of PTYPE in each).

**Deviations:** a point sized relative to the view keeps that size on the screen as the view zooms,
WHY: AutoCAD sizes it at a regeneration and keeps it through a zoom until the next (desktop
point/d01), but here no display list holds it, every frame draws it as after a REGEN (as ISOLINES,
PRIM-D62); the dialog has no Help button, WHY: no host page answers it yet

**Missing:** the console's `PTYPE` and `DDPTYPE` are unknown commands (p05); here they open the
dialog. **Unverified:** how the desktop's dialog says `Invalid input.` (the string is its own;
WM_SETTEXT did not reach its field, d01)

### `DIVIDE` / `DIV` · es `DIVIDE` / `DIV` · pt-BR `DIVIDIR` / `DIV` · fr `DIVISER` / `DIV` · it `DIVIDI` / `DD` · de `TEILEN` / `TL` · ru `ПОДЕЛИТЬ` / `ПД` · pl `PODZIEL` / `POD` · cs `DĚLÚ` / `DU` · hu `FELOSZT` / `FE`

**Implemented:** as AutoCAD 2027's console asks it (probes divide/p01–p15): `Select object to
divide:` takes one line, arc, circle, ellipse or elliptical arc, polyline (its curve if fitted), 3D
polyline or spline, picked or typed as a point; any other object is `Cannot divide that object.`
and `*Invalid*` (p07, a point), a pick on nothing `*Invalid*` (p07), `FOO` `*Invalid selection*`,
`Expects a single object.`, the command ending but for `FOO` (p06). Then `Enter the number of
segments or [Block]:`, 2 to 32767 (`Requires an integer between 2 and 32767, or option keyword.`
for 1, 32768, 1.5, a word and Enter: p06, p10). It adds `count − 1` point objects at equal lengths
along an open curve from its start, `count` round a closed one, its start among them: a circle from
its angle 0, counter-clockwise (p01, p04), a closed polyline from its first vertex (p03, p11), an
ellipse from its start (p04); in space, a rising line's and a 3D polyline's (p08); each at its Z,
wearing the current colour, linetype and lineweight on the current layer, no THICKNESS (p14), DXF
50 as POINT's (−30° in UCS Z 30, p14); one step, and the points are the Previous set (`ERASE P`,
p01). Block: `Enter name of block to insert:` (`Invalid block name.` for none, es `Nombre bloque no
válido.`, apart from -INSERT's; `Cannot find block "NOPE".`), `Align block with object? [Yes/No]
<Y>:`, `Enter the number of segments:` — references of the block at those places, aligned with the
curve's own way there (an arc's tangent: 120° and 150° on a quarter arc, p05) or along the UCS's X
(p05, p09), their variable attributes left out (help). es `Designe objeto que se va a dividir`,
`Indique el número de segmento o [Bloque]`, `Imposible dividir este objeto.` (20430–20441, 20432
with 20433), and the console's in pt-BR, fr and it (p01–p15 in each). The ribbon's Divide (Home ▸
Draw, expanded); here the Points drop-down.

**Deviations:** a circle starts at the UCS's X, WHY: AutoCAD starts it at SNAPANG's angle (p04),
which is not modelled

**Missing:** a block's references on a tilted object lie in the UCS's plane (**unverified**: "on the
plane in which the selected object was originally created", help); a helix (none here)

### `MEASURE` / `ME` · es `GRADUA` / `GD` · pt-BR `MEDIDA` / `ME` · fr `MESURER` / `ME` · it `MISURA` / `MIS` · de `MESSEN` / `ME` · ru `РАЗМЕТИТЬ` / `РМ` · pl `ZMIERZ` / `ZMI` · cs `DĚLM` / `DM` · hu `BEOSZTÁS` / `BEO`

**Implemented:** DIVIDE's prompts and objects with a length (probes divide/p02, p03, p06, p11–p15):
`Select object to measure:` (`Cannot measure that object.`, p15), `Specify length of segment or
[Block]:` — a number or two points; 0 or less `Value must be positive and nonzero.`, Enter and a
word `Requires numeric distance, two points, or option keyword.`, each asked again (p13). Points
`length` apart from where it starts, as far as one fits, the far end too when the length is a whole
number of lengths (p03, p08): an open curve from the end nearer the pick (p02, p03, p12), a circle
from its angle 0 counter-clockwise wherever picked (p02), a closed curve from its start, backwards
when the pick lies past its middle (an ellipse picked half round, a closed spline: p11; a closed
polyline from its first vertex, p03). Longer than the object, `Object isn't that long.`; more than
32767 points, `Object is too long.`, each ending the command with nothing made (p06, p13). Block:
the same prompts, `Specify length of segment:` last, the references aligned with the curve's own way
whichever end it runs from (45° on a line measured from its end, the tangent on an arc: p12). es
`Precise longitud de segmento o [Bloque]`, `Objeto demasiado corto.`, `Objeto demasiado largo.`
(20437, 20442, 20443). The ribbon's Measure (Home ▸ Draw, expanded); here the Points drop-down.

**Deviations:** a circle starts at the UCS's X, WHY: SNAPANG is not modelled (p04)

**Missing:** whether a closed polyline picked past its middle runs backwards (**unverified**: as the
ellipse and the closed spline, p11); the limit of 32767 points is DIVIDE's count's (**unverified**
for MEASURE: 10000 made, 100000 refused, p06)

### `SOLID` / `SO` · es `SOLIDO` / `SO` · pt-BR `SÓLIDO` · fr `SOLIDE` / `SO` · it `POLIG` / `PLG` · de `SOLID` / `SO` · ru `ФИГУРА` / `ФИ` · pl `OBSZAR` / `OBS` · cs `DESKA` / `DE` · hu `TÖMÖR` / `TO`

**Implemented:** the 2D solid — a model type of its own (DXF SOLID: four corners in the order
picked, a thickness, a plane) — and SOLID as AutoCAD 2027's console asks it (probes
solid2d/p01–p03, p09; tables 20607–20610): `Specify first point:`, `Specify second point:`,
`Specify third point:`, `Specify fourth point or <exit>:` (es `Precise primer punto`… `Precise
cuarto punto o <salir>`, pt-BR `Especificar … quarto ponto ou <sair>`, fr `Spécifiez un premier
point` … `un quatrième point ou <Quitter>`, it `Specificare … quarto punto o <Esci>`). The fourth
point makes a quadrilateral; Enter there a triangle, its fourth corner its third. Either way the
command goes on at `Specify third point:`, the next solid starting from the last one's third and
fourth corners, each a solid of its own (p01, p03); Enter at the first or the third point ends it,
the second refuses Enter as a word (`Invalid 2D point.`, p02). Corners given round the outline
cross into a bow tie, as AutoCAD draws it: the outline runs 1, 2, 4, 3 (desktop d02). The first
point's Z, else ELEVATION, puts the solids in its plane; the others are 2D points (`Invalid 2D
point.` for a Z, p03). Each wears the current properties and THICKNESS (p07); not transparent
(p20). No rubber band: none of the prompts has a base point (p01's trace). FILLMODE fills it seen in
plan, else its outline, off the plan with its thickness its prism's edges (d02); picked anywhere it
fills, by its edges alone with FILLMODE off, and by a crossing window drawn inside it either way
(p10). MOVE, COPY, ROTATE, SCALE and MIRROR move its corners, STRETCH those its window catches (p07);
EXPLODE `1 was not able to be exploded.`, OFFSET `Cannot offset that object.`, TRIM and EXTEND
`Cannot TRIM this object.` / `Cannot EXTEND this object.` and no edge of theirs (p06, p07, p11),
BREAK `Object can't be broken` (p11), FILLET `Fillet requires 2 lines, arcs, or circles.`, CHAMFER
`Chamfer requires 2 lines.`, LENGTHEN `This object has no length definition.`, DIVIDE `Cannot divide
that object.`, PEDIT `Object selected is not a polyline`, DIMRADIUS `Object selected is not a circle
or arc.` (p12–p16); REGION makes a region of it and erases it, and rejects a bow tie (`1 loop
rejected.` / `Self intersections`, p18); UCS OBject puts the origin at its first corner, X towards
the second (p18). Endpoint at its corners, Midpoint, Nearest, Perpendicular and Intersection on its
edges; no Center or Geometric Center (p05, p06). A grip at each corner, which moves it (p08); the
Properties palette's Current Vertex (1 to 4), Vertex X and Y and Elevation under Geometry,
Thickness under General, its type `Solid` (es and pt-BR `Sólido`, fr `Solide`, it `Solido`,
desktop d01, d03). LIST writes its corners as each console does (`from point`, `and point`, `to
point`, `and point`; es `de punto`, `y punto`, `hasta punto`; pt-BR `de ponto`, `e ponto`, `para
ponto`; fr `de point`, `et point`, `à point`; it `da punto`, `e punto`, `a punto`: p07, p21). Typed only: AutoCAD 2027's ribbon, toolbars
and menus have no 2D Solid (acad.cuix's ID_Solid is on none). Saved from drawing file version 51; a
DXF opens and saves it (clipboard-and-files.md).

**Deviations:** a grip dragged shows the solid filled in the preview's colour (**unverified** on the
desktop); Extension runs along its edges as along a line's (**unverified**: the console's `osnap`
cannot acquire a point, p06); the fill shows at once on FILL, not at the next regeneration (FILL's
entry)

**Missing:** the thickness' top corners as grips and snaps (**unverified**: MPGRIPS lists them,
p08). HATCH and BOUNDARY do not see it as a boundary, as AutoCAD's do not (p17)

### `3DFACE` / `3F` · es `3DCARA` / `3C` · pt-BR `FACE3D` / `F3` · fr `FACE3D` / `3F` · it `3DFACCIA` / `3F` · de `3DFLÄCHE` / `3F` · ru `3DГРАНЬ` / `3Г` / `3-ГРАНЬ` · pl `3WPOW` / `3PO` · cs `3DPLOCHA` / `3L` · hu `3DLAP` / `3L`

**Implemented:** the 3D face — a model type of its own (DXF 3DFACE: four corners in the WCS, each
with its Z, a triangle's fourth its third, and its hidden edges, DXF 70) — and 3DFACE as AutoCAD
2027's console asks it (probes face3d/f00–f08; tables 20611–20615, the names from the help and
each acad.pgp): `Specify first point or [Invisible]:`, `Specify second point or [Invisible]:`,
`Specify third point or [Invisible] <exit>:`, `Specify fourth point or [Invisible] <create
three-sided face>:` (es `Precise primer punto o [Invisible]` … `<crear cara con tres lados>`, de
`Ersten Punkt angeben oder [Unsichtbar]`, in each language from its console, f02). The fourth
point makes a face, Enter there a triangle; either way the command goes on at the third point,
the next face starting from the last one's third and fourth corners (f00, f01); Enter at the first
or the third point ends it, at the second `Point or option keyword required.` (f05). Invisible
before a point hides the edge that starts there, typed twice it stays hidden; the next face's
first edge, the shared one, keeps its hiding, the one from the fourth corner does not pass on, and
a triangle's last edge hides with its third (f01, f06, f08: 70 4, 9, 10, 13, 0). Each point keeps
its own Z; a rubber band runs from the last point; each face wears the current properties; not
transparent. Drawn by its visible edges, continuous whatever its linetype (f09: a DASHED one plots
continuous, as a 3D polyline does), and picked, snapped (Endpoint, Midpoint, Nearest…) and
crossed by them: an invisible edge has no Midpoint or Nearest and selects nothing, nor does a
click inside (f04). MOVE, COPY, ROTATE and SCALE move its corners, Z kept or scaled; MIRROR
reflects them in the reverse order, its first edge becoming its third (f10, f11); STRETCH moves the
corners its window catches with their Z (f10); a block reference places it, reversed when it
reflects. EXPLODE `1 was not able to be exploded.` (f01), OFFSET `Cannot offset that object.`,
BREAK `Object can't be broken`, FILLET `Fillet requires 2 lines, arcs, or circles.`, CHAMFER
`Chamfer requires 2 lines.`, EXTEND `Cannot EXTEND this object.`, DIVIDE `Cannot divide that
object.`, AREA `Selected object does not have an area` (f07, f12, f13). A grip at each corner, at
its Z, coincident ones as one, which moves it with its Z; the Properties palette's Current Vertex,
Vertex X, Y and Z (read in the UCS) and Edge 1 to 4 `Visible` or `Hidden` (ax26res 18, 20–24, 49:
es `Arista 1`, `Visible`/`Oculta`), its type `3D Face` (279). LIST writes its four corners as each
console does (`first point, X=…`; es `primer punto`, de `erste Punkt`, fr `1er point`: f03).
Typed only: acad.cuix's ID_3dface is on no ribbon panel, only the menu bar's Draw > Modeling >
Meshes. Saved from drawing file version 57; a DXF opens and saves it (clipboard-and-files.md).

**Deviations:** the grips, the palette's rows and their order are **unverified** on the desktop
(no pass); a grip dragged and the rubber band show in the current colour (**unverified**)

**Missing:** a shaded or hidden view's face (a 3D face is filled and hides what is behind it off
2D Wireframe: here only its edges, in every visual style); REGION's region of it (`1 loop
extracted.`, f07); the palette's Edge rows as choices; UCS OBject's frame from it (origin at its
first corner, X along its first edge, Y towards its fourth: here as a 3D polyline's,
**unverified**); EDGE, which hides or shows an edge of one; PFACE and the polyface mesh, and the
other meshes (3DMESH's polygon mesh is done: below)

### `3DMESH` · es `3DMALLA` · pt-BR `MALHA3D` · fr `3DMAILLE` · it `3DMESH` · de `3DNETZ` · ru `3DСЕТЬ` · pl `SIATKA3W` · cs `3DSÍŤ` · hu `3DHÁLÓ`

**Implemented:** the polygon mesh — a model type of its own (DXF POLYLINE with flag 16, AutoCAD's
AcDbPolygonMesh: M rows of N vertices in the WCS, each with its Z, closed in M and in N apart) —
and 3DMESH as AutoCAD 2027's console asks it (probes mesh/p01, p02, traced; tables 20273–20275;
the names from table 52539, each language's help page and acad.pgp, which gives none an alias):
`Enter size of mesh in M direction:`, `Enter size of mesh in N direction:` (es `Indique tamaño de
malla en dirección M`), integers from 2 to 256, anything else (`1`, `257`, `2.5`, `-3`, `FOO`)
`Requires an integer between 2 and 256.` and asked again; then `Specify location for vertex (0,
0):` for each, row by row along N (es `Precise ubicación de vértice (0, 0)`), each point keeping
its Z, a word or Enter `Invalid point.` (p02); no rubber band (UseBasePoint false); the last
vertex makes the mesh, open both ways, in the current properties, and ends the command; not
transparent. Drawn by its edges, along each row and each column and round a closed direction,
continuous whatever its linetype (f01: a DASHED one plots continuous), and picked, crossed and
snapped by them — END at its vertices, MID, NEA and PER on its edges, no CEN, GCEN, NOD or INS, a
click inside it selecting nothing (p11). A smoothed mesh (PEDIT's Smooth surface, modify.md) shows
its fitted mesh instead, which it draws, picks, snaps, explodes and wears its grips on (p13). A grip
at each vertex, at its Z, which drags it with its Z (desktop mesh/d01); a smoothed one's on its
fitted mesh's points, which move nothing (d03). MOVE, COPY, ROTATE and SCALE move its vertices,
SCALE their Z too (p05); MIRROR reverses each row, the rows as they were (p05, p15); STRETCH moves
the vertices its window catches with their Z (p22), a smoothed one's none unless it takes all of it
(p20); a block reference places it, reversed when it reflects. EXPLODE makes a 3D face of each cell
of what it shows, row by row, from its corner (i, j) round to (i + 1, j), a closed direction's
cells round to the first row or column too (p03: 6 of a 3 × 4, p14: 16 of a 4 × 4 closed both
ways, p13: 12 of a fitted 5 × 4), in its layer and properties. OFFSET `Cannot offset that
object.`, BREAK `Object can't be broken`, FILLET and CHAMFER `  3D Polyline objects may not be
filleted.` / `chamfered.`, TRIM and EXTEND its name and `Cannot TRIM this object.` / `Cannot
EXTEND this object.` (es `Malla poligonal` and `Objeto no procesado por RECORTA.`), DIVIDE `Cannot
divide that object.`, AREA `Selected object does not have an area`, REGION `1 closed, degenerate or
unsupported object rejected.`, UCS OBject `3D Polygon Mesh object does not define a coordinate
system`, which ends UCS (p04, p07–p11; table 25596). LIST as each of the ten consoles lists it
(p01, p03, p13, p14, p23): a POLYLINE, `3x4 mesh`, `M-closed`, `N-closed` or `M,N-closed`
(es `malla 3x4 M-cerrada`), a smoothed one's `spline 4x4 mesh (5x4 fit mesh)`, then each VERTEX
`Mesh` and its point in the UCS (es `Malla`, `en punto`), a smoothed one's first control vertex,
its fitted mesh's points and its other control vertices, each marked `(Spline control point)` or
`(Inserted by spline fitting)`, as AutoCAD stores them. The Properties palette as the desktop shows
it (d02, d04; ax26res 60–63, 92–95, 119, 305): `Polygon Mesh`, Geometry's Current Vertex and
Vertex X, Y and Z (a control vertex, in the UCS), Mesh's M closed and N closed (Yes or No, which
close it, a smoothed one's fitted mesh following), M density and N density (its fitted mesh's
size, 0 unsmoothed), M vertex count and N vertex count (read-only), Misc's Fit/Smooth (None,
Quadratic, Cubic, Bezier). Typed only: acad.cuix's ID_3dmesh is on no ribbon panel, toolbar or
menu of AutoCAD 2027. Saved from drawing file version 65; a DXF opens and saves it
(clipboard-and-files.md).

**Deviations:** a smoothed mesh's M and N closed retyped in the palette keep its fitted mesh's
density, one fewer round a closed direction, rather than smoothing it again at SURFU and SURFV
(**unverified** on the desktop)

**Missing:** a shaded or hidden view's faces (AutoCAD fills and hides with a mesh's faces off 2D
Wireframe: here its edges in every visual style, as a 3D face's); the palette's M density, N
density and Fit/Smooth as edits; SPLFRAME's control mesh beside a smoothed one; the rubber band and
jig while placing a vertex (**unverified**: none in the trace); REVSURF, TABSURF, RULESURF and
EDGESURF, which make polygon meshes; PFACE and the polyface mesh (POLYLINE flag 64: none in the
corpus); CONVTOMESH, CONVTOSOLID and the MESH objects

### `WIPEOUT` · es `COBERTURA` · pt-BR `COBERTURA` · fr `NETTOYER` · it `ENTCOPR` · de `ABDECKEN` · ru `МАСКИРОВКА` · pl `PRZYKRYJ` · cs `PŘEKRÝT` · hu `KITAKAR`

**Implemented:** the wipeout — a model type of its own (DXF WIPEOUT: a polygon of three or more
vertices in its plane, closing back to the first) — that masks what is drawn before it with the
background and is covered by what comes after (wipeout/w02's plots), its frame shown in its
colour with WIPEOUTFRAME 1 (a new drawing's) or 2 and hidden with 0, the system variable saved
in the drawing (regenerating), and WIPEOUT as AutoCAD 2027's consoles ask it in the ten languages
(probes wipeout/w00–w13; the names from each language's help, no alias in any acad.pgp): `Specify
first point or [Frames/Polyline] <Polyline>:`, `Specify next point:`, `Specify next point or
[Undo]:` and from the third point `Specify next point or [Close/Undo]:` (es `Precise primer punto
o [Marcos/Polilínea] <Polilínea>`, de `Ersten Punkt wählen oder [Rahmen/Polylinie]`, hu without
`vagy` before `[Zár/Vissza]`: w12). Enter or Close from the third point makes it; Enter at the
second `2D point or option keyword required.`, as a Z typed after the first point, whose Z is the
plane's (w05, w13); at the third, the point under the cursor, as the console's Enter takes its
cursor's (w05); Undo takes back the last point. Polyline (Enter's default) asks `Select a closed
polyline:` with the selection modes its refusal lists; anything but a polyline is passed over in
silence, an open one or one with an arc ends the command with `The polyline must be closed and
made up of only line segments.` (w06), and a closed one asks `Erase polyline? [Yes/No] <No>:` and
makes the wipeout through its vertices at its elevation, on the current layer in the polyline's
colour and linetype and the current lineweight (w11, w13). Frames asks `Enter mode [ON/OFF/Display
but not plot] <ON>:`, the current mode offered as each console words it (`<Display but not
plot>`, fr `<Afficher mais ne pas tracer>`, ru `<ОТКЛ>`), and a mode changed says `Regenerating
model.` twice (w02, w12). A wipeout drawn wears the current properties; not transparent. Picked
anywhere it masks and by its frame, shown or not (w07; TRIM `Cannot TRIM this object.` from a pick
inside it, w10); snapped at its frame's ends, middles, nearest and perpendicular points, no
geometric centre nor its own corners as intersections (w07). MOVE, COPY, ROTATE, SCALE and MIRROR
move its vertices; STRETCH the vertices its window catches (w09); EXPLODE leaves a line per edge
(w08, w10); OFFSET `Cannot offset that object.`, AREA `Selected object does not have an area`,
BREAK `Object can't be broken`, DIVIDE `Cannot divide that object.` (w10, w11). LIST writes its
boundary points as each console does (w03, w12). In the ribbon's Annotate tab, Markup panel (the
help), so in the palette's Annotation group. Saved from drawing file version 58; a DXF opens and
saves it (clipboard-and-files.md).

**Deviations:** `_U` and `_C` undo and close in every language, where most consoles declare
the next-point prompts' words with no global form (the traces of w12: es, pt-BR, it, ru, pl, cs,
hu, and fr's `[Annuler]`) and refuse them (w04: es `_U` `Se requiere un punto 2D o una
opción.`); off the plan
its frame alone is drawn, no mask (**unverified**); a grip at each vertex, none at a side's middle
(desktop objects/d01), which moves it (the drag **unverified**); a rubber band in the
current colour (**unverified**); Enter at the third point taking the cursor's point is the
console's and **unverified** on the desktop; with no plotting here, Display but not plot shows the
frame as ON does; a closed polyline of two vertices refused as an open one is (**unverified**); one
made of a polyline takes CELTSCALE, not its linetype scale (**unverified**)

**Missing:** FRAME, which sets the frames of images, underlays, clipped references and wipeouts
together; DRAWORDER, which puts a wipeout over or under others (here what comes after covers it,
as in a drawing never reordered, so a DXF's draw order, its SORTENTS table, is not read and a
reordered wipeout may hide what it was put under); TEXTMASK and a text's own background mask; the
palette's rows past General, titled Wipeout (desktop objects/d10): Image Adjust (Brightness 50,
Contrast 50, Fade 0), Geometry (Position X, Y and Z, its image's origin, Rotation, Width and Height,
the square of its larger side, Scale) and Misc (Show image, Show clipped, Background
transparency)

### `TEXT` / `DTEXT` / `DT` / `-TEXT` · es `TEXTO` / `T` / `TEXTODIN` / `-TEXTO` · pt-BR `TEXTO` / `ETE` / `ETEXTO` / `-TEXTO` · fr `TEXTE` / `T` / `TEXTDYN` / `-TEXTE` · it `TESTO` / `T` / `TD` / `TESTODIN` / `-TESTO` · de `TEXT` / `DT` / `DTEXT` / `-TEXT` · ru `ТЕКСТ` / `ДТ` / `ДТЕКСТ` / `-ТЕКСТ` · pl `TEKST` / `DT` / `DTEKST` / `-TEKST` · cs `TEXT` / `DT` / `DTEXT` / `-TEXT` · hu `SZÖVEG` / `-SZÖVEG`

**Implemented:** single-line text, 13 justifications, text styles table, as AutoCAD 2027's console
asks it (text/p101, p103, p106): `Current text style:  "Standard"  Text height:  2.5000
Annotative:  No  Justify:  Left` (es `Estilo de texto actual:  … Altura de texto: … Anotativo: …
Justificar:`; the justification named by its label in English, `TL`…`BR`, and by acmtedRes
57673–57684's words in Spanish, `Izquierda`…`SI`…`ID`, p106; a fixed-height style's height,
p121), `Specify start point of text or [Justify/Style]:` — the point the justification names,
`Specify middle point of text`, `Specify top-left point of text`… (es
`Precise punto inicial de texto`, `Precise punto medio de texto`…), without the keywords after
Justify, whose `Enter an option [Left/Center/Right/Middle/TL/TC/TR/ML/MC/MR/BL/BC/BR]:` (es
`[Izquierda/Centro/Derecha/Medio/SIZ/…]`) is also answered unlisted at the first prompt (`MC` there
asks the middle point at once) and refuses Enter and a wrong word with `Invalid option keyword.`
(es `Opción no válida.`, p156) —, Style's `Enter style name or [?] <Standard>:` (spaces typed key by key, `AB CD` whole, desktop
workspace/d06; MTEXT's and -ATTDEF's style by analogy; Enter keeps it;
`Cannot find text style "NAME".`, es `No se puede encontrar estilo de texto "NAME".`, and asked
again; a name or Enter writes the Current line again as the console does, the old style's name
with the new one's height, p110, p126, p156, p162, but not after a refused name, p142; `?` lists
the styles as the console lists them, `Text styles:` … `Current text style: "Standard"`, then the
Current line and the start point, p109), `Specify height <2.50>:` (0 or below:
`Value must be positive and nonzero.`, es `El valor debe ser positivo y diferente de cero.`, p111,
p112), `Specify rotation angle of text <0>:` (a negative one stored normalised, −30 as 330, p115),
then `Enter text:` (es `Escriba el texto`) a line at a time, leading spaces typed at the command
line kept (p155). Enter starts the next line Arial's line below, (ascent + descent + line gap) /
H = 2355/1466 = 1.60641 of the height (p122, desktop d01-4; MTEXT's single spacing stays 5/3), an
empty line ends, a click elsewhere starts another run, and Escape keeps the lines entered and
drops the one being typed (desktop d01-2); another command taking over keeps it. Enter at the
start point continues below the newest line this drawing session wrote that is still in the
drawing, forgotten at NEW and OPEN, not below one U took back or ERASE removed (p125, p128); with
none, `Point or option keyword required.` (es `Se requiere un punto o una opción.`) and the prompt
again (p120). The height is TEXTSIZE, which MTEXT and ATTDEF share; it and the justification are
saved in the drawing (rectang/p311, p313), the rotation is per drawing, not saved, `<0>` again at
NEW and OPEN (rectang/p311), kept from the UCS X axis (p131, p164). TEXTSIZE and the rotation are
set with the first line written, so a run that writes none leaves them (p163, desktop d01); the
justification is set at its answer. U takes back TEXTSIZE, the justification, the rotation and the
style Style made current (TEXTSTYLE, which MTEXT and ATTDEF then list, rectang/p313) with the
lines (p127, p162). The layer, colour, linetype and lineweight are those current at the start
point (p130, p165); ELEVATION is its Z, THICKNESS none (p130). The height and rotation bands are
dashed (desktop d01-5, d01-6). -TEXT (es -TEXTO) asks the same and one line, then ends; an empty
line adds nothing; U, UNDO and REDO name it `-TEXT` (p101, p118, p127, p129). Laid out as AutoCAD
lays out Arial, scaled by its H's ink height (1466 units, p301): along the baseline by the
advances, from A's overhang when it has one (AutoCAD's Center of Agh −12.418, p302, p327); Top the height
below the point, ML/MC/MR half of it, BL/BC/BR Arial's descent above it (434/1466 of the height),
Middle the ink's vertical middle on it (p302, p327). Its box (pick, bounds, windows, TRIM's edges,
MIRROR) is the ink's, AutoCAD's `(textbox)` (p301), but Arimo's ink, not Arial's (WHY: the package
ships only numbers read from an OFL font; the widths, line and descent are Arial's all the same): at
10, H's box tops at 9.611, not 10, A does not overhang (Center of Agh −12.428), and Middle sits up
to 2 % of the height off AutoCAD's (`measureTextInk`). A justified text has two grips, the point and
its insertion point (DXF 10), either moving it (desktop d02-1); Insertion snaps to the point (p305);
STRETCH moves it when the point is caught (p304). The palette's Text rows are Contents, Justify,
Height, Rotation and, for a justified text, Text alignment X/Y/Z (the point, editable), with
Position X/Y/Z greyed at the insertion point (desktop d04-1); a Left text shows Position alone,
editable (whether AutoCAD shows Text alignment greyed for it is unverified; es
`Alineación de texto X`, ax26res 36). MATCHPROP's Text property: `modify.md`

**Missing:** Align and Fit justifications (en labels `Align` / `Fit`, es `Alinear` / `Ajustar`
when built), `?`'s `Enter text style(s) to list <*>:` and its `Press ENTER to continue:` pages
(p109), in-place caret editing (the text is typed in the box: `Enter text:` is DTEXT's
command-line prompt), content edit from the palette, the palette's Annotative, Width factor,
Obliquing, Upside down and Backward rows (desktop d04-1; not modelled), picking by the strokes
(AutoCAD's click inside the box but off the glyphs selects nothing, desktop d06-3; here the box is
the hit area: Arial's outlines cannot ship and the bundled faces' differ)

### `MTEXT` / `T` / `MT` / `-MTEXT` / `-T` · es `TEXTOM` / `TXM` / `MTEXT` / `-TEXTOM` / `-TXM` · pt-BR `TEXTOM` / `T` / `TXM` / `-TEXTOM` / `-T` · fr `TEXTMULT` / `TT` / `TX` / `-TEXTMULT` / `-TX` · it `TESTOM` / `TSM` / `TSTM` / `MTEXT` / `-TESTOM` · de `MTEXT` / `MT` / `T` / `-MTEXT` / `-T` · ru `МТЕКСТ` / `МТ` / `-МТЕКСТ` / `-МТ` · pl `WTEKST` / `-WTEKST` / `-T` / `-WT` · cs `MTEXT` / `MT` / `T` / `-MTEXT` / `-T` · hu `BSZÖVEG` / `BS` / `SZ` / `-BSZÖVEG` / `-BS` / `-SZ`

**Implemented:** two corners or Width; as AutoCAD 2027's console asks it (text/p202, p213):
`Current text style:  "Standard"  Text height:  2.5  Annotative:  No`, `Specify first corner:`
(Enter or a word: `Invalid point.`, es `Punto no válido.`, and asked again, p201, p202, desktop
d05-6), `Specify opposite corner or [Height/Justify/Line spacing/Rotation/Style/Width]:` (a word,
a Z or another prompt's keyword: `2D point or option keyword required.`, es
`Se requiere un punto 2D o una opción.`, p203, p205, p214, p251; the first corner again, as a
click with no drag gives, makes a width-0 object, p204) and its keywords' `Specify height <2.5>:` (a point is its distance from the first
corner, p212; 0 or below `Value must be positive and nonzero.`, es
`El valor debe ser positivo y diferente de cero.`, p209, p210),
`Enter justification [TL/TC/TR/ML/MC/MR/BL/BC/BR] <TL>:` (nine attachments; the box hangs off the
attachment point however it was dragged, p208, p213),
`Enter line spacing type [At least/Exactly] <At least>:` (a wrong word at either:
`Invalid option keyword.`, es `Opción no válida.`, p213, p215) and
`Enter line spacing factor or distance <1x>:` (a factor `nx`, a distance, or a point typed or
picked, its distance from the first corner, p220, p265; 0.25x–4x, else
`Please specify a line spacing value between 1.04 (0.25x) and 16.67 (4x), inclusive.`, p216–p219;
below zero `Value must be positive.`, es `El valor debe ser positivo.`, p221),
`Specify rotation angle <0>:` (`<90>` after a point straight above, 400 as `<40>`, −30 as `<330>`,
p222–p224) and `Enter style name or [?] <Standard>:` (`Invalid style name`, p226) looping back to
the corner, Width's `Specify width:` (0 taken, Enter is 0 and asks the text, a point its distance,
−5 `Value must be positive.`, p227–p230, p269, p273). The declared words `Linespacing` and
`Atleast` (es `Interlineado`, `Almenos`) answer too, `_LINESPACING` and `_ATLEAST` in any language
(p200, p263). Heights, `<default>` and the range are written at the drawing's precision with
trailing zeros dropped: `2.5`, `3`, `3.14` and `1.31 (0.25x) and 20.94 (4x)` at LUPREC 2,
`<2.123457>` at 6, where TEXT keeps them (p202, p264, p266, p272). The bands at Height, Rotation,
Width and the spacing run dashed from the first corner (UseDashedLine in p209, p222, p228, p265).
The height is TEXT's TEXTSIZE, saved in the drawing, Style makes the style current (TEXTSTYLE),
and U takes both back with the object, naming `-MTEXT` (p226c, p250); Justify, Rotation and Line
spacing start again at `<TL>`, `<0>`, `<At least>` and `<1x>` every run, Enter at the spacing type
asking the factor (rectang/p312, p313). The first corner keeps its Z, ELEVATION its height, `@` at
the first corner reads LASTPOINT and at the opposite one the first corner, which leaves LASTPOINT
on the opposite corner (p206, p207, p270, p279); in a UCS the box squares up to its axes (p257,
p258). es from Autodesk's MTEXT table (`Precise la primera esquina`, `Indique la esquina opuesta
o`, `Indique la altura`, `Indique la justificación`, `Indique el tipo de interlineado [Al
menos/Exactamente]`, `Indique el ángulo de rotación`, `Indique la anchura`, `Nombre de estilo no
válido`), each box labelled by its own prompt (acmtedRes 1070); laid out as AutoCAD lays out
Arial, by Arimo's ink (TEXT's WHY, p303, p327, p332): a word wraps when the line's ink would pass the width ("HHH HHH"
at 10, ink 62.169, one line at 63, two at 62; a longer word overflows), each line's ink set
against the frame's edge (a first glyph's positive bearing left out, a negative one sticking out)
or centred in it, the first baseline the height or the first line's ink top below the top, At
least's single spacing 5/3 of the height plus the next line's ink above the height (OOO 16.844 at
10), the frame ending at the last line's ink bottom, Exactly's half the gap between lines below the
last baseline (30 for two lines at 10; ink past the height under Exactly not probed); the frame is
the defined width, or the widest line's ink, by that height (ActualWidth, ActualHeight); MTJIGSTRING `abc` jig and flow arrow
(desktop d05-1, d05-2); the editor is the dynamic-input box made multi-line and drawn in place
(Enter breaks a paragraph, Ctrl+Enter or a click outside the frame keeps; Escape with something
typed asks AutoCAD's task dialog `Multiline Text - Unsaved Changes` / `Do you want to save your text
changes?`, Yes keeping, No discarding and making nothing, Cancel back to the editor, d05-5; with
nothing typed it closes at once, d06; TEXTEDIT on an MTEXT asks the same when the wording changed);
`-MTEXT` takes the lines at `MText:` (es `textoM:`), each kept as typed, codes and all (`\P` a
break, `%%d`, `\`, `{`, `}`), joined by `\P`, and no line at all adds an empty MTEXT (p255, p268);
contents kept as AutoCAD's string (`\P`, escapes; inline codes survive but are not drawn);
Insertion snap; a grip at the attachment point and a width grip on the side that moves, both
sides for TC, MC and BC, each widening it about the attachment (desktop d03-1); palette rows
Contents, Justify, Text height, Rotation, Line space factor/distance/style, Defined width
(desktop d04-2; es `Altura de texto`, ax26res 733); TEXTEDIT and double-click; EXPLODE to one Left
TEXT per line where AutoCAD's stand (p303; pieces/p255, p256). Aliases from acad.pgp: `-T`; es `TXM`, `-TXM` and
`MTEXT` (es `T` is TEXTO and `MT` nothing, p259, p260). The es title of the Unsaved Changes dialog,
`Texto de líneas múltiples - Cambios sin guardar`, and its question,
`¿Desea guardar los cambios del texto?`, are unverified (the tables hold only 25268,
`TEXTOM – Cambios sin guardar`). The ribbon's **Text Editor** tab (ID_MText_Tab,
AcTextEditorInProgress) while the in-place editor is open, here or in TEXTEDIT on an MTEXT
(desktop 2026-11-26, `research/ui/2026-11-26/mtext-*`, `phase6-*`): Style's gallery of the
drawing's text styles, two cells a row, which sets the edited text's style, with the editor empty
at once and with text in it after AutoCAD's task dialog `Multiline Text - Text Style Change`
(AcTaskDialogs' TaskDialog_7; Yes applies it, No leaves it); its height box, the text's height
(0 and below, or letters, put back with nothing said: desktop 2026-11-27, te-height-enter), its
list the one height it shows; Paragraph's Justification, the nine attachments of acmtedRes
1024–1032 (`Top Left TL`…), the text hung off the new one in the box the corners drew (desktop
2026-11-27: Middle Center at the box's centre, mt-mc; from Width, off its point, **unverified**),
and in TEXTEDIT the text kept where it stands, its point moved to the new attachment of its frame,
the defined width (or the widest line past it) by the text's height (te-\*, te2-\*: Middle Center to Bottom Center down half
the line, to Bottom Left half the width left); Close Text Editor, which keeps the text as Ctrl+Enter does. A style
or height sets the object's, never TEXTSTYLE or TEXTSIZE, and the next run starts without them
(desktop: S5 picked, the object S5 at 5, TEXTSTYLE Standard, TEXTSIZE 2.5). No line is written.
The Quick Access Toolbar is greyed while the tab shows. What is typed on the drawing while the
editor lacks focus goes into it, Enter a new paragraph

**Missing:** Columns, listed in 2027 (`[…/Width/Columns]`; its
`Enter column type [Dynamic/Static/No columns] <Dynamic>:`, es
`Indique el tipo de columna [Dinámico/Estático/Sin columnas] <Dinámico>:`, then
`Specify column width: <75>:`, `Specify gutter width: <12.5>:`, `Specify column height: <25>:`,
p231, p232; the keyword is not offered), the Unsaved Changes dialog's
`Always perform my current choice` (a profile setting), drawing inline formatting (height, font,
colour, stacking, underline…), the editor's ruler, tabs, indents and lists, background mask, text
frame, in Text Editor's tab Annotative, Mask, the Formatting panel, Bullets and Numbering, Line
Spacing and the paragraph alignments (a paragraph's format), Insert, Spell Check, Tools and
Options, and its height for the text typed next or selected (with text in the editor AutoCAD's
height goes to new text, an inline format: here the object's), the Text Style Change dialog's
`Always change the text style`, the Text Formatting toolbar with the ribbon closed, MTEXTFIXED 2 (horizontal while typing; here always as drawn), a
caret on the canvas, Node snap on MTEXT (OSNAPNODELEGACY 0: AutoCAD's finds the frame's four
corners, the defined width by the actual height, p307, p329, p330), defined height and the
column-height grip, Annotative, the palette's Direction, Defined height, Columns, Background mask
and Text frame rows (desktop d04-2), picking by the strokes (TEXT's), `?`'s 2027
`Enter style name(s) to list <*>:` and its own listing (p225; here TEXT's: MTEXT's table words it
`Style name: … Font files: …`), a preselection at MTEXT (the console hangs, p145)

### `HATCH` / `H` / `BH` / `BHATCH`, `-HATCH` / `-H` / `-BH` / `-BHATCH` · es `SOMBREA` / `SB` / `SMB` / `-SMB`, `-SOMBREA` · pt-BR `HACHURA` / `HC`, `-HACHURA` / `-H` · fr `HACHURES` / `H`, `-HACHURES` / `-H` · it `TRATTEGGIO` / `PTR` / `RE` / `RETINO`, `-TRATTEGGIO` / `-RE` · de `SCHRAFF` / `GS` / `SCH`, `-SCHRAFF` / `-SCH` · ru `ШТРИХ`, `-ШТРИХ` / `-Ш` · pl `KRESKUJ`, `-KRESKUJ` / `-KRE` · cs `ŠRAFY` / `HS` / `SF` / `HŠRAFY`, `-ŠRAFY` / `-HS` / `-SF` · hu `SRAFFOZ` / `SF` / `SR`, `-SRAFFOZ` / `-SF`

**Implemented:** both names run one tool, headed and echoed by the name typed (`-SMB` is
SOMBREA, acad.pgp; p200–p202, p255). **With the ribbon open** HATCH asks the ribbon's prompt,
`Pick internal point or [Select objects/Undo]:` (st2027's 129, each command language's from its
table: es `Designe un punto interno o [Seleccionar objetos/desHacer]`), with no `Current hatch
pattern` line (desktop d01, d-session.log), until Enter makes the hatch; its Select objects asks
`Select objects or [picK internal point/Undo]:` (50968; es `Seleccione objetos o [Designar punto
interno/desHacer]`) after each selection, picK going back to the internal point, Undo the
selection's own, Enter making the hatch and ending, with nothing selected too (a traced desktop run
in English and Spanish, 2026-11-26: 129's `initget` is 31427's, 50968's `Select objects:`'s words
and 16731's after them, es `…desHacer AUto úNico … Seleccionar Designar Contornos…`; picK is the
same word in both tables in every command language). A run starts in the mode the last one left:
at Select objects after one left there, at the internal point after one left there (en and es,
twice each way). AutoCAD keeps it across a restart too (left at Select objects, quit and
relaunched, desktop 2026-11-26): here for the session, as every profile setting
(`.claude/rules/cad-tools.md`, System variables). It shows Hatch
Creation for the whole run (HATCHCREATION 1, d01-2; `docs/coverage/workspace.md`, Ribbon): Pick
Points and Select switch the two modes; a pattern, Type, Angle and Scale set HPNAME, HPANG and
HPSCALE as Properties sets them, inside the run, with no echo, what its prompts refuse put back in
silence, the preview redrawn in them; Type › Pattern brings back the last pattern set (ANSI31 after
ANSI31 then Solid, desktop 2026-11-26); Close Hatch Creation is `^M` (MM_1928), Enter. **With the ribbon closed**
(RIBBONCLOSE, Clean Screen) HATCH asks -HATCH's prompts, as -HATCH does whatever the ribbon (WHY:
there AutoCAD's HATCH opens the Hatch and Gradient dialog, HPDLGMODE 2, which does not exist here,
and the console's HATCH offers no Properties, p01; HATCH-D31): `Current hatch pattern:  ANGLE` (es
`Patrón de sombreado actual:`), then `Specify internal point or [Properties/Select objects]:` (es
`Precise punto interno o [Propiedades/Designar objetos]`) until Enter makes the hatch. Enter at
`Command:` repeats it by the name it ran as (p204), neither runs transparently (p205), and a run is
one undo step U, REDO and UNDO name so, one that made nothing too (p239–p241, p247). **Escape**
under HATCH makes the hatch of the boundaries gathered, at any prompt, in the run's step, and
under -HATCH drops them (desktop d01-3, d02): the ribbon's HATCH has made the hatch at each pick,
which Escape leaves (WHY made here as the run ends: one object of every boundary in the run's one
step, as AutoCAD's grows at each pick, HATCH-D45). **The
preview** (HPQUICKPREVIEW 1): at the internal point the area under the cursor shows hatched in the
object's colour before a pick, traced as the cursor leaves the area it found (d01-1, d02-1); after
a pick HATCH draws the hatch as it will be made and highlights the internal points' boundaries,
-HATCH only highlights them (d01-2, d02-2); Select objects' boundaries glow as the selection.
**The internal point** (hatch/p100–p168): the run's first says `Selecting everything...`,
`Selecting everything visible...`, `Analyzing the selected data...` (es `Seleccionándolo
todo...` …), found or not, and no later one, Undo or not (p104, p119); a point inside an area
already picked says `This area has already been specified.` (es `Esta área ya se ha
especificado.`, p157), one on a boundary object `Point is directly on an object.` (es `El punto
está directamente sobre un objeto.`, p143, p122: within 1e-6, the desktop's pickbox for a click
**unverified**), and neither adds anything; else the area is traced (boundary tracing, Outer
island style) from every visible object parallel to the UCS whatever its height, as if flattened
(p153–p155), saying `Analyzing internal islands...`, or `Valid hatch boundary not found.`; an off
layer is not traced, a locked one is (p151, p152), a hatch never (p159); a TEXT or MTEXT in the
area is an island box kept clear (p166, p134): a TEXT's ink across its baseline and its advance
along it plus 0.2585·h each side (p123, p125), an MTEXT's lines' advances by the font's ascent and
descent plus 0.25·h (p127), the rule behind both margins **unverified**; a typed object snap
override moves the point (p120), the running snaps leave a click alone (d09); a bare number is
direct distance from LASTPOINT towards the cursor (p102, p117); `x,y`, `@dx,dy`, `@`, `d<a` are
read as the console reads them, `x,y,z`, `#x,y`, `*x,y` refused (p110–p116), and the point sets
LASTPOINT (p111, p113, p118); another command's name typed there is a wrong answer (p244).
**Select objects** asks `Select objects:` (MOVE's counts and modes, of whole objects, a Window too,
p225) and goes back to the internal point, with an empty set too; a set selected before the command
is ignored and dropped, and nothing is left selected after it (p229–p232); its set never becomes the
Previous one, nor do internal points (p256, p257); it finds every object, one that closes no area
too (`1 found` for an open line, erase/p222), which the hatch leaves out silently beside a boundary
(p222), while Enter ending a run whose set bounds no area says `Unable to hatch the boundary.` (es
`Imposible sombrear el contorno.`, table 20770; an open line, a TEXT, an MTEXT alone: p223, p226,
p227), an empty run nothing (p224, p204); a TEXT or MTEXT it takes inside a boundary it takes is an
island box (p228); a region gives every loop of its faces, its holes islands (regions/p215: a holed
square, SOLID, one hatch of 2 loops, AREA 321.4602 and 111.4159). Undo, which the prompt declares but does not list (es `desHacer`), takes back
the last internal point's boundaries without a word and asks again, leaving what Select objects
took, and with no internal point left says `No boundary to Undo.` (es `Ningún contorno por
deshacer.`). **Properties** asks `Enter a pattern name or [?/Solid] <ANGLE>:` (`Unknown pattern
name.`, p03): a name in any case (`ansi31` is ANSI31, p217), a leading `_` read without it and kept
in HPNAME as typed (`Current hatch pattern:  _ANSI31`, `_S` is `_SOLID`; p207, p248, p254; the
object stores the pattern's own name), `Solid`/`S` (`<Solid>` once current, p215, p263), and `?`,
which lists the patterns shipped as acadiso.pat's `?` writes them, in the file's order, the name
padded to 15 columns, ` - ` and the file's description, its leading space kept (es from es
acadiso.pat, p221), and goes back to the internal point (p212, p220); a transparent command runs there (`'ZOOM`, `'-PAN`, p234, p238), one
that is not one is refused and then `Unknown pattern name.` (p234), as at every other prompt with
its own refusal (p233, p235–p237). For a pattern it then asks `Specify a scale for the pattern
<1.0000>:` — a distance, two points measured (` Specify second point:`, p209), zero and below
`Value must be positive and nonzero.`, a word `Requires a distance (or numberX).` (p208), the
default `%.4f` whatever LUPREC (table 25481, p259) — and `Specify an angle for the pattern <0>:`,
by two points too (p211), kept in [0, 360°) (`-30` is 330, p210, p262), at AUPREC (es `Indique
nombre de patrón o [?/Sólido]`, `Nombre de patrón desconocido.`, `Precise escala del patrón`,
`Precise ángulo del patrón`). HPNAME, HPSCALE and HPANG are set as each is answered, inside the run:
one U takes them back with it, an Escape keeps them (p242, p243, p260); they are the next hatch's,
per drawing and not saved (NEW and OPEN bring the defaults back, rectang/p303). Paint order behind
the boundary; the hatch lies at ELEVATION by either route (p167, p168, p245, p250, p251, p261), on
the current layer with the current properties (p245, p246); Select objects takes only objects in
the plane of the first that bounds an area, and no route objects at an angle to the UCS's XY plane

**Implemented, the object (HATCH review, block HOB):** acadiso.pat's metric definitions of SOLID,
ANGLE, ANSI31–ANSI38, LINE, NET, NET3, DASH, SQUARE, STEEL, BRICK, CROSS, ZIGZAG, HONEY, EARTH, DOTS,
AR-SAND and AR-CONC, each `.pat` line quoted beside its data, HPNAME starting on ANGLE (p00), the
`?` listing's descriptions from en and es acadiso.pat; the pattern generated line for line as
AutoCAD's EXPLODE leaves it, dash phase included, for scale, angle, HPORIGIN and a moved or turned
UCS (p300–p307), a member lying on a loop edge left out (p301), a `0` dash a dot, drawn as a
linetype's dot is; MOVE, COPY, ROTATE, SCALE carry the pattern (p310–p313), MIRROR reflects the
loops and keeps angle, origin and scale (MIRRHATCH 0, p314, p316, p350–p354); a pattern hatch is
picked, crossed and fenced by its lines only — a click between them or on its boundary off them
starts a window (desktop d06-1 to d06-3, p322, p324, p326, p327) — and a SOLID anywhere inside
(d06-5); grips of a non-associative hatch (d03-1): a round centre grip at the extents' centre that
moves it (d03-5, d04), a square per loop vertex and a segment-middle grip per edge that stretch them
(an arc's bends, as a polyline's); the palette's Pattern rows Type (`Predefined`), Pattern name,
Annotative (`No`), Angle, Scale, Origin X, Origin Y (editable, read in the UCS), Associative
(`No`), Island detection style (`Outer`) and Geometry's Elevation, Area, Cumulative Area (d05-1;
the Spanish labels `Nombre de patrón`, `Origen X`, `Área acumulativa`… are glossary words,
**unverified** on the desktop); pattern lines drawn continuous in the object's colour and
lineweight whatever its linetype (p340); nothing drawn with FILL off, SOLID or pattern (p341);
MATCHPROP copies name, angle and scale and leaves the origin (d07); **a pattern the hatch carries**
(from a DXF, `docs/coverage/clipboard-and-files.md`): its own lines, drawn in place of the
registry's as AutoCAD draws a hatch from the definition it holds (hatchpat/p05) — a pattern AutoCAD
has not (MYPAT, Custom), a User-defined one (`_U`, its scale the spacing, Double its 90° family) or
acad.pat's inch lines of a registry name —, which MOVE, COPY, ROTATE, SCALE and MIRROR carry
(p03), EXPLODE makes lines and the drawing file keeps (version 55); the palette's Type
`User-defined` or `Custom` (ax26res 84) and its Scale read-only for a User-defined one; a new
Scale or Angle as -HATCHEDIT's (p02, p04, p05): a User-defined one made again from spacing, angle
and Double, a registry name generated again from acadiso.pat (an inch ANSI31 at 3 spaced 3.175 ×
3), any other drawing as it did, only the settings changing; MATCHPROP from a pattern AutoCAD
cannot read again leaves the target's pattern drawn as it was with the source's scale and angle
(p07, Autodesk's "Cannot use match properties on custom hatch pattern"), from a User-defined one
makes the target it (p08); LIST names `_U` alone as its language's letter with `Hatch spacing for
user pattern` (de `Schraffurmuster B`, ru `П`; `U` and `_USER` by name with a scale: p06, p06u,
p06U). **A gradient** (from a DXF, `docs/coverage/clipboard-and-files.md`): the nine of AutoCAD
2027 (LINEAR, CYLINDER, SPHERICAL, HEMISPHERICAL, CURVED and their INV, Color 2 and Color 1
swapped), two colours or one with its tint, its angle and Centered, drawn as AutoCAD plots it
(probes gradient/g03–g06: each over its boundary's extents, the colours blended in RGB, a curved
one by the cosine of a quarter turn sampled at quarters; LINEAR, CYLINDER and CURVED across the
extents turned by the angle, SPHERICAL and HEMISPHERICAL on the square of the unturned extents'
longer side; within 0.015 of the colour range of AutoCAD's plot of each name centred in a wide, a
tall, a turned rectangle and a circle, and our drawing of g16's twelve within 0.012 of its plot),
in its own colours whatever the object's, nothing with FILL off (g14), picked as an area like
SOLID; its angle is the hatch's own, which ROTATE and MIRROR leave (g08: the turned hatch plotted
at the angle it had), while a block reference turns, reflects and stretches it with its block
and EXPLODE of the reference leaves the block's angle (g09, g10); EXPLODE refuses one, `Cannot
explode HATCH` (g08); MATCHPROP copies it whole, and from a pattern makes it that pattern (g14);
LIST says `Hatch pattern GRADIENT`, `Gradient Angle` and `Gradient Centered` or `Not Centered` in
each console's words (g11, g13: es `DEGRADADO`, de `ABSTUF`, pl `Gradientowe`); the palette's
Type `Gradient`, Gradient name, Color 1, Color 2, Gradient Angle and Centered (ax26res 322–329,
1419), read-only, their order and a true colour's `r,g,b` **unverified** (no desktop pass); the
drawing file keeps it (version 56). Not centred, LINEAR and CYLINDER turn at 5/16 of the way and
SPHERICAL's, HEMISPHERICAL's and CURVED's centre moves (fits of g04 and g06, rms under 0.02),
CURVED's in a wide box by a rule not found (0.07 off there; none of the 144 gradients of
AutoCAD's samples is off centre); a gradient hatch tilted off its block's plane keeps its angle in
a turned or reflected reference. WHY a pattern of acadiso.pat this build does not ship (HOUND, GRASS, INSUL) keeps its lines
at a new Scale or Angle, where AutoCAD reads it again from acadiso.pat: there is nothing here to
read it from. A drawing saved before file

version 32 reads an ANSI31 hatch at its scale over 25.4, as it was drawn with acad.pat's imperial
definition; the es too-dense message is the console's `Intervalo de sombreado demasiado denso o
trazo demasiado pequeño.` (p305 es). WHY a safety cap of 100 000 pattern segments
(`MAX_HATCH_LINES`): it is not HPMAXLINES (p363, p364); AutoCAD refused ANSI31 over 0,0–100,50
between about 27 800 and 32 100 members (p365, p367), by a rule **unverified**, so a hatch between
that and the cap is made here and refused there

**Missing:** ellipse and spline boundaries at the internal point (p138–p141: AutoCAD traces them;
here they bound nothing), and a selected region with an elliptical or spline edge (left out: a loop
here holds lines and arcs only); Outer's third loop (p130: AutoCAD stores the island's island as a loop of
its own, flagged not outermost, filling the same area: here 2 loops); a text box's rule for
several MTEXT lines, an attribute, a text across a boundary or a pick inside a text's box
(**unverified**); a tilted UCS at the internal point (p156: the console refuses a point off the
plane, **unverified**); chained open-object boundaries, HPGAPTOL, HPASSOC, HPSEPARATE=1, Normal/Ignore island
styles, -HATCH's other keywords (draW boundary, remove Boundaries, Advanced, DRaw order, Origin,
ANnotative, hatch COlor, LAyer, Transparency) and `?`'s `Enter pattern(s) to list <*>:` with its
pages (HATCH-D32), the console HATCH's own prompt (`Pick internal point or [Select objects/remove
Boundaries]:`, p200); the ribbon prompts' Draw and seTtings (no draW boundary, no Hatch and
Gradient dialog) and the words 31427 and 16731 declare besides (picK at the internal point,
Boundaries, DEfine, ORigin, MAtch; 50968's selection modes are `Select objects:`'s, which it
offers); Hatch Creation's Remove, Recreate and Boundaries' slide-out (Display
Boundary Objects, Retain Boundaries, the boundary set), Properties' Gradient and User defined types, Pattern Color,
Background Color (greyed with Angle and Scale for a solid fill), Transparency, the gradient's colours and tint, its slide-out (Layer, Relative
To Paper Space, Double, ISO Pen Width) and Scale's spin arrows (a tenth of the value's decade a
step: 1.1, 1.2 up from 1, 0.9, 0.89, 0.88 down; desktop 2026-11-26), the Origin and Options panels; BHATCH and
-BHATCH as commands of their own (typed whole they echo nothing more, and `-BH` echoes `-BHATCH`,
p201, p255; here aliases: `BHATCH HATCH`, `-BH -HATCH`), making a gradient: -HATCH's Properties
lists `[?/Solid/User defined/Gradient]` (g00), whose Gradient asks `Enter a gradient name or
[?/Single color/Two color] <GR_LINEAR>:` (the names `GR_LINEAR` to `GR_INVCUR`, each language's
own: it `GR_LINEARE`, pl `GR_LINIOWY`; `?` lists them; Single color asks the colour and `Specify a
shade or tint value (0-1)`, Two color both colours, each `New gradient color [Truecolor/COlorbook]`,
and each goes back to the internal point), then `Specify an angle for the gradient <0>:` and
`Center the gradient [Yes/No] <Yes>:` (g00–g02, g05, g07), with GFNAME, GFANG, GFSHIFT, GFCLR1,
GFCLR2, GFCLRLUM and GFCLRSTATE, and a tint's shade, which AutoCAD derives a little off a straight
blend (g07: 0.3 of RGB 200,100,50 is 122,61,31), user-defined patterns + Double, `-HATCH` draw order/colour/layer/transparency,
annotative; the object: acadiso.pat's other ~60 patterns (drawn only as a DXF brings them); a
User-defined hatch's Spacing and Double rows and what the palette's Scale does to one
(**unverified**: no desktop pass); what EXPLODE makes of a dot
(**unverified**: here a zero-length LINE); MIRRHATCH 1; the angle as typed in a turned UCS (DXF
52: AutoCAD keeps the angle typed, here its world angle is stored and shown, p369, p330) and
HPORIGIN's readout after a MOVE (the palette's Origin stays 0,0 there, d05-1; here it moves with
the hatch); the grips' hover menus (Stretch / Origin Point / Hatch Angle / Hatch Scale at the
centre, Add / Remove Vertex at a vertex, Add Vertex / Convert to Arc at an edge, d03-2 to d03-4);
the palette's Spacing, ISO pen width, Double and Background color rows (greyed for a predefined
pattern); a double-click, which in AutoCAD opens the Hatch Editor tab and Quick Properties
(d08-2): HATCHEDIT/HE (its dialog; -HATCHEDIT is built, its entry) and Quick Properties

### `-HATCHEDIT` · es `-EDITSOMB` · pt-BR `-EDITARHACH` · fr `-EDITHACH` · it `-EDITATRATT` · de `-SCHRAFFEDIT` · ru `-РЕДШТРИХ` · pl `-EDKRESK` · cs `-ŠRAFEDIT` · hu `-SRAFFEDIT`

**Implemented:** `Select hatch objects:` (table 30192; hu `Válasszon sraffozási objektumokat`,
44337, as its console asks), a set by every selection mode, its refusal listing SUbobject and
Object too (probe hatchedit/p14), a preselection counted after the echo (p07), a hatch on a locked
layer counted and left out, `1 was on a locked layer.` (p15); as the set closes, what is no hatch
is said once, `Selected object must be a hatch object.` (29640), counted, `n objects removed from
selection set.` (36075, `1 objects` too), and dropped, the prompt asked again when no hatch is
left (p03, p14), Enter on an empty set ending the command in silence (p04). Then `Enter hatch
option [DIsassociate/Properties] <Properties>:`, one hatch's list (25501) or several's (57409),
worded apart in some languages: it `Digitare opzione di tratteggio [Dissocia/…]`, and pt-BR's
listed in English with its default `<Propriedades>` (p03 in each command language, traced);
`Invalid option keyword.` to FOO (p10). **Properties** (Enter) asks -HATCH's Properties: `Enter
a pattern name or [?/Solid] <ANSI31>:`, `Specify a scale for the pattern <1.0000>:`, `Specify an
angle for the pattern <0>:`, each offering the set's one value or, where its hatches differ,
`varies` (a word of its own per language: es `varía`, de `Variiert`, cs `<různé >` at the scale
and angle; the name's `<varies>` with no colon after it, 23404; pt-BR's angle `padrão<varia>:`,
42883), Enter keeping each hatch's own (p03, p11, p12); the varying scale's and angle's prompts
their own tables (57236, 42883: es `Especifique una escala para el patrón <varía>:`); a solid
fill, at Solid or kept at Enter, asks nothing more (p02); refusals in -HATCH's words (`Unknown
pattern name.`, `Value must be positive and nonzero.`, `Requires a distance (or numberX).`,
`Requires valid numeric angle or two points.`, p09). The set changes as the angle is answered,
each hatch's pattern read again as the palette's Scale and Angle read it (`docs/coverage/draw.md`,
HATCH: a User-defined one made again, acad.pat's inch lines given way to acadiso.pat's, one this
build lacks keeping its lines), a new pattern dropping the lines, type and gradient the hatch
carried; Escape at the angle leaves the hatch as it was (desktop 2026-11-27, after a pattern and
a scale); the angle offered and taken is the world's in a turned UCS (UCS Z 30: `<45>` for a hatch
at 45, 0 stored as 0, desktop 2026-11-27), as the palette's; HPNAME, HPSCALE and HPANG are left (p01); HPLASTPATTERN, the last pattern -HATCHEDIT gave
(ANSI31 at first, a solid fill not among them, p16), kept for the session. **DIsassociate** ends
the command: a hatch here is never associative, and AutoCAD's on a non-associative hatch does
nothing more (p13). **CAncel**, unlisted (25502's initget), ends it leaving the set (p05, p07;
Close Hatch Editor's `^R^C^C_-HATCHEDIT _CA`). One undo step U names `-HATCHEDIT` (es
`-EDITSOMB`), a run that changed nothing too (p01, p05). Transparent: `'-HATCHEDIT` inside LINE
heads its prompts `>>`, LINE's U taking it back with it (p06). The **Hatch Editor** tab runs it on
the selection (`docs/coverage/workspace.md`, Ribbon).

**Missing:** Style (`Enter hatching style [Ignore/Outer/Normal] <Outer>:`, 25778: no island
style but Outer here), DRaw order, ADd boundaries, Remove boundaries, recreate Boundary,
ASsociate, separate Hatches, Origin, ANnotative, hatch COlor, LAyer and Transparency, and the
hidden boundarY, SPace and MAtch (none built here: an option typed is `Invalid option keyword.`);
Properties' User defined and Gradient (`[?/Solid/User defined/Gradient]` lists them, as -HATCH's);
`?`'s `Enter pattern(s) to list <*>:` and its pages (here the list at once, then the name asked
again: where AutoCAD's pages lead is **unverified**, p08); a set's name shown `<_SOLID>` as the
object keeps what was typed (p02: here the registry's `SOLID`); HPLASTPATTERN as -HATCH leaves it (p16: the HPNAME before Properties') and
typed as a variable, and shared with HATCH's Type › Pattern (here each command keeps its own); HATCHEDIT and HE, its dialog (the Hatch Edit dialog box, not built)

### `REGION` / `REG` · es `REGION` / `REG` · pt-BR `REGIAO` / `REG` · fr `REGION` / `REG` · it `REGIONE` / `REG` · de `REGION` / `RIO` · ru `ОБЛАСТЬ` / `ОБЛ` · pl `REGION` / `REG` · cs `OBLAST` / `OBL` · hu `LEMEZ` / `LEM`

**Implemented:** `Select objects:` (whole objects; a set selected before the command is dropped
and asked again, while MOVE takes it in the same run, regions/p129; a typed pick there sets
LASTPOINT, ALL leaves it, regions/p130, p131; objects on a locked layer counted, `N were on a
locked layer.`, and left, regions/p126) and every loop the set makes becomes a REGION:
each closed object a loop of its own — a circle, an ellipse, a closed polyline (a Fit one by its
arcs, a Spline-fit one as one NURBS edge, the exact B-spline of its frame, regions/p132), a closed
or self-closing spline, a closed planar 3D polyline, and an open one whose
ends meet (region/p02, p12) —, and the open ones (lines, arcs, elliptical arcs, open polylines,
splines and 3D polylines) chained **end to end, never at crossings** (p04: a line touching mid-side
and a tail are left; a gap of 1e-7 closes, 1e-5 does not, regions/p122), loose chains dropped;
where three meet, each face the chains enclose and, round faces sharing an edge, their outline too
(p10: two squares of lines give both and the rectangle; p13: a grid of four, the four and the
outline), none round loops meeting only at a vertex (regions/p120, p137). Of two coincident edges
the later goes into the region and the first stays; a closed loop coincident with one already made
is counted in both counts and its object erased, but makes no second region (regions/p123). The
regions come in AutoCAD's order: the open chains' first, then the closed objects' in the set's
order (regions/p125, p114). Nested loops give separate regions, no hole (p08).
A region lies in its loop's plane: at Z (p06; ELEVATION, regions/p118), tilted (a circle in a
turned UCS, a planar 3D polyline, p06, p12; regions/p116, p117), with no thickness
(regions/p119). The objects that went into a region are erased (DELOBJ's initial 3), the
others kept; the regions wear the **current** layer, colour, linetype and lineweight, not the
objects' (p07, p10), a polyline's width ignored (p07). The console's report, in its order:
`N closed, degenerate or unsupported objects rejected.` (a region, a hatch, text, a reference,
a zero-length object, a closed spline or 3D polyline in no plane; p06, p11, p14), then
`All open edges cannot be colinear.` when the open objects are straight with every end on one line,
those then unused (regions/p133, p135, p150; a lone arc says nothing, regions/p134), then
`N loops extracted.` or, with open objects in no one plane, `Open objects must be coplanar.` in
its place, those then unused (p06, p15), then `N loops rejected.` and
`    Self intersections                     : N loops.` for a loop crossing or folding on itself
(a bow tie, a closed polyline of two vertices; p03, p14, p15), then `N Regions created.`; Enter on
an empty set says `None found.` (p05) — es `bucle(s) extraído(s)`, `regiones creada(s)`,
`Se ha rechazado N objetos cerrado, dañado o no admitido.`, `Todas las aristas abiertas no pueden
ser colineales.`, `No se ha encontrado ninguno.`; pt-BR `loops extraído(s)`, `Regiões criada(s)`
(0 in the plural, p15), `Todas as arestas abertas não podem ser colineares.`, `Não foi encontrado
nada.` (regions/p105, p127, p135). One undo step, even making nothing, named `REGION` by U and
REDO (regions/p103–p105, p128); not transparent (regions/p102). The object (file version 42):
faces of loops of exact edges — lines, circular and
elliptical arcs, NURBS pieces —, the kernel's (`geometry/planarRegions.ts`, tolerance 1e-6). It
draws as its edges, nothing filled (2D Wireframe, d01); it is picked by them and a window takes it
by them (regions/p221); it snaps as its edges do — Endpoint, Midpoint, Center, Quadrant, Intersection,
Apparent Intersection (arc edges too, regions/p200), Nearest, Tangent, Perpendicular, in plan, in an
isometric view and tilted (regions/p200, p201, p203, p204) —, no Geometric Center, Node or Insertion
(s01, s02); an override takes the edge under the cursor, a Center none from a line edge
(regions/p218, p220); a circle or arc edge's Quadrants are at its own axes, whatever the UCS and
however oblique (regions/p222, p203); its grips are its
corners and the centre of a loop that is a whole circle or ellipse (s01–s03, d01; regions/p202), and dragging one
changes nothing (MoveGripPointsAt leaves it, s03). MOVE, COPY, ROTATE, SCALE, MIRROR, ALIGN-free 3D
transforms carry it, tilted too (e02; regions/p206, p207); STRETCH moves it whole when the
crossing catches a corner or a whole loop's centre, else leaves it, an edge or a rim caught alone
(e02; regions/p205); ARRAYRECT and ARRAYPOLAR array it at its elevation (regions/p208, p209). The
Properties palette: Region, Geometry's Area and Perimeter, read only (d02); its layer and colour
edits, each a step U names `CHPROP`. LIST, AREA (Add and Subtract too, regions/p213), MASSPROP
and EXPLODE: their entries. -HATCH's Select objects hatches it, its holes islands (regions/p215:
SOLID, a hatch of 2 loops), in a plane parallel to the UCS's XY plane as any boundary. BREAK says
`Object can't be broken`, OFFSET `Cannot offset that object.`, TRIM and
EXTEND `Cannot TRIM this object.` / `Cannot EXTEND this object.` (es `Este objeto no se puede
RECORTAR.` / `… ALARGAR.`), FILLET `Fillet requires 2 lines, arcs, or circles.` and CHAMFER
`Chamfer requires 2 lines.` and ask again (es `Empalme requiere 2 líneas, arcos o círculos.`,
`Chaflán requiere 2 líneas.`; picked second, the same words, **unverified**), JOIN discards it,
PEDIT `Object selected is not a polyline` (e01, e06–e10); TRIM's Standard set takes it silently
and it is no edge (e07); DIMLINEAR, DIMALIGNED, DIMRADIUS, DIMDIAMETER and UCS OBject
take the edge picked as that object (e03–e05).

**Missing:** DELOBJ (always 3 here); BOUNDARY's Region object type; a region from a hatch's
boundary; its 3D Visualization's Material row (no materials); the hot grip's `** STRETCH **` and
the grip modes (a click on a grip does nothing); LIST's `Handle =` line (no handles); SUBTRACT,
UNION and INTERSECT of surfaces (none yet); the visual styles VSCURRENT lacks (view.md); the edges as a
TRIM or EXTEND edge in Quick mode, where AutoCAD cuts and extends at them (regions/p216, p217: here
TRIM Quick erases the object and EXTEND refuses it); -HATCH of a region with an elliptical or spline
edge, which no hatch loop here holds; the order of a loop's edges and where
it starts as AutoCAD keeps them (here counter-clockwise from the chain's first edge; EXPLODE gives
the same objects in another order); two spline edges running along each other in a boolean unless
they are one curve; a tangent touch between an ellipse or spline edge and another, which is not
cut there.

### `BOX` · es `PRISMARECT` · pt-BR `CAIXA` · fr `BOITE` · it `PARALLELEPIPEDO` · de `QUADER` · ru `ЯЩИК` · pl `KOSTKA` · cs `KVÁDR` · hu `TTEST`

**Implemented:** BOX as AutoCAD 2027's console asks it (scripts/research/probes/solid, en, es and
pt-BR): `Specify first corner or [Center]:`, `Specify other corner or [Cube/Length]:` and `Specify
height or [2Point]:` (es `Precise primera esquina o [Centro]`, `Precise otra esquina o
[Cubo/Longitud]`, `Precise altura o [2Puntos]`; pt-BR `Especificar primeiro canto ou [Centro]`,
`… outro canto ou [CUbo/COmprimento]`, `… altura ou [2Pontos]`). Two corners make a box on the
UCS's axes, turned 180 when the other corner lies at a smaller X, from the centre too (primitives/p123,
p105: `Rotation: 180`); Center asks `Specify center:` and `Specify corner or [Cube/Length]:` and centres the box
on the point, in height too (p02, p13). Cube asks `Specify length:` and makes a cube; Length asks
`Specify length:` and `Specify width:`; a typed length runs towards the cursor and a negative one
backwards (p03, p10: Rotation 22, 202), a point gives its distance and heading in plan (p114,
p125: `0,30,8` from `0,0,0` is 30, Rotation 90), from the centre twice its distance (p500); the
cube's width lies to the left of its length, Length's to the side the cursor or the width's point
is — with the cursor exactly on the length's line, the right only past the length's end, else the
left (desktop primitives/d03 f) —, a typed width's sign unread (p03, p10), a point giving its
distance from the length's line in plan (p124: `0,6` after a length heading 21.85° is 5.5688; p108,
p109). Ortho leaves the other corner as picked, where it would make every box flat, and bends Length
and the width, clicked or typed; `<30` at the other corner holds it to that line from the first
corner, a click projected on it and a number along it, and a bare number there is a direct distance
towards the cursor (desktop d03 a–e). The height rises along
the UCS's Z, down when negative (LIST then adds `Normal:`, p06), from the other corner or, after
Length, the far one (the length's end and the width; from the centre, the centre plus half of
each: p124, `600,0,0` at the height of `_L 10 6` from it is 11.6619, from the centre 5.8310); a
point gives its distance from that corner in plan (p06, p10, p124), and off it the height along
the Z through the corner, with its sign:
a point an object snap or a tracking guide gives by its own Z, so another solid's top corner gives
its height and a point below a negative one (desktop d13, console z01), the cursor or a point typed
where it falls on the Z as drawn, however far beside it (d11, d12; z01: `100,200,0` from
`300,500,0` in SE Isometric is -50), in plan a snapped point's distance in space (d14, z03); 2Point the distance between `Specify first point:` and `Specify second
point:` (p03); a corner at another Z than the first sets the height without asking it (twice its
rise from the centre, p06, p13), one typed without a Z lies at the first's (p07); from the centre a
negative cube or length is twice as long, the box centred on the point (w09, x07). The last length
and width a cube or Length made — their sizes, a negative or doubled one's too (p10, w09) — and the
last height, with its sign, are offered as `<default>`s and Enter takes them; with none, Enter is
refused as `FOO` is (p02, p04, p11). A run offers its own answers and leaves them for the next only
once its solid is made: one cancelled keeps none, and U after it echoes `BOX` and takes back nothing
else (desktop primitives/d06). They are the primitives' shared ones: WEDGE's length and width, and
the height of WEDGE, PYRAMID, CYLINDER and CONE (w02, x06, x07, x01), an Axis endpoint's length too
(primitives/p156); the height is EXTRUDE's too, either way (`<7.0000>` after EXTRUDE's 7,
solid-edits/p369, p373), and what Enter at SOLIDEDIT's extrusion height takes (modify.md). They are
session values, not saved: OPEN keeps every one but CONE's and PYRAMID's top radius, `<0.0000>`
again (p155, p158), and NEW does as OPEN (the console has none, PRIM-D1); U takes none back (p148).
Refusals: `Point or option keyword required.` at every point prompt,
`Requires numeric distance, second point, or option keyword.` at every distance, `Box of zero
length not permitted.` / `Box of zero width not permitted.` for a corner on the first's X or Y or
a length of 0, `Value must be nonzero.` for a height of 0 and for 2Point's second point on its
first, which is asked again (p05, p06, p12; es `No puede ser un Prisma de longitud cero.`, `No
puede ser un valor igual a cero.`; pt-BR `Não é permitido uma Caixa de comprimento zero.`). It lies
in a tilted UCS and at its Z or ELEVATION (p07); it wears the current layer and properties; one
undo step (p08). LASTPOINT is the height prompt's base, the other corner or, after Length, the far
one (from the centre at its Z); after a Cube the first corner or the centre, after 2Point its
second point (primitives/p341, p349, p356, p500).

While it asks, dynamic input reads the cursor (desktop primitives/d01, d11; PRIM-D81): the
other corner's box holds RECTANG's Length and Width, a number typed there the length and the width
the cursor's, as RECTANG's (desktop primitives/d03 c's first run, dynamic input on: `10` made 10 by
5.0467), `10,5` the corner relative to the first, while a number at the command line is
still a direct distance; Cube's and Length's box its length in plan and heading, an angle typed
beside a length laying it that way; the width's its distance square to the length; the height's its
size, below the corner too (d01: `30.9048` for −30.9048), off the plan beside a dotted dimension up
the Z from the corner. Enter still takes the `<default>`. The ghost is the footprint at the other
corner, a line from the corner at Length, the footprint at the width and the box at the height; no
dashed band (d11).

The object, a 3D solid (file version 43): a B-rep, the kernel's (`geometry/solids.ts`) — vertices,
edges with their curve, faces with their surface and loops of coedges, every edge in two faces run
opposite ways, the tolerance 1e-6 —, each planar face a region of its plane; its edges run as
ACIS's do (p01's MPDUMP). It keeps its primitive as LIST and the palette show it: `History = None`,
`Show History = No`, `Solid type = Box`, `Position` (its base's centre), `Normal` (when not the
UCS's Z), `Length`, `Width`, `Height`, `Rotation` (its length's heading on the UCS's XY plane), in
the current UCS (p01, p06, p13, t02). Every kind is saved and opened with its primitive, its
B-rep and ISOLINES, as AutoCAD's DWG keeps them (primitives/p418, p419: LIST of each reopened
alike), and a file of version 43 opens with its box; COPYBASE and PASTECLIP carry it, primitive
and all, into another drawing. It draws in 2D Wireframe as its edges, a plane having no isolines
(d01: ISOLINES 4 and 16 draw a box alike; ISOLINES is saved with the drawing; a new one redraws
every solid at once, where AutoCAD waits for REGEN, view.md, p417); a curved face short of a whole
turn round its axis, however made (REVOLVE, a boolean, SLICE, an extruded arc, SOLIDEDIT), draws
max(1, round(ISOLINES·s/360)) rulings spread inside its s degrees (sweeps/d01, d02: 180° at 4 two
at 60° and 120°, at 8 four 36° apart), and a spline surface splits each parameter in ISOLINES − 3
equal parts (d02, d03; a one-span spline probed); on the current layer in
CECOLOR, CELTYPE and CELWEIGHT, its edges and isolines dashed under a dashed linetype (p415, p420);
it is
picked by its edges, in plan and off it, and a window, a crossing and a fence take it by them, a
solid of curved faces by its isolines too (primitives/p405, p406); a point typed at `Select
objects:` picks, or starts a window, at its own pixel, as a click there (p426: `55,10,5` finds a
sphere at 50,10,5 r5 in SE Isometric, `50,10,5` starts a window). It snaps at its vertices
(Endpoint), the middles of its edges, Nearest and Perpendicular on them, no Geometric Center or
Center on a box (s01, s02), the running snaps alike (p404: OSMODE 4133, 512, 2); no Intersection or Apparent Intersection on
any solid's edge, with a line, another solid or its own (the help's Object Snap tab: they "do not
work with edges or corners of 3D solids"; p400 in plan, p401 in SE Isometric); in plan, where a
top edge hides a bottom one, the bottom's is found (s01). MOVE, COPY, ROTATE, SCALE and MIRROR carry
it, in a tilted UCS and with a Z too, a mirrored box still a box (t01: Rotation 330; t02; every
kind mirrored in a tilted UCS and tilted in the WCS, primitives/p410, p424); SCALE refuses −2 and 0
(`Value must be positive and nonzero.`, p411); ID, DIST and MOVE on its vertices leave LASTPOINT
as AutoCAD's (p408). STRETCH moves it whole once the window takes a vertex, else leaves it (t03,
t05): any solid's vertex but a closed circle's or ellipse's seam, the centre of a circle or
ellipse of its edges, a sphere's or torus' centre (PRIM-D61; p423: a pyramid's frustum by a top
corner). ARRAYRECT bases its array at its
centre in space (primitives/p413: `Base point:  X=   5.0000  Y=  10.0000  Z=   2.5000`, levels
7.5 apart, the items its copies). The Properties palette:
3D Solid, Geometry's Solid type, Position X/Y/Z, Length, Width, Height and Rotation, Solid History's
History and Show History (d03); Position (in the UCS), Length, Width and Height are typed, the rest
greyed: a length or width of 0 or less refused without a word, a height of 0 refused, a negative one
turning the box over its base (`Normal: 0,0,-1`, its size), one undo step U names `Modify Property`
(g01). AREA's Object gives its surface, `Area = 700.0000,
Perimeter = 0.0000` (p01); MASSPROP measures it, as every primitive (its entry, m01–m04); EXPLODE leaves a region of each face, facing out, which explode into
lines (p09); REGION rejects it (`1 closed, degenerate or unsupported object rejected.`, e09);
DIMLINEAR's object and UCS OBject take the edge picked as a line along it (e07, e08); BREAK, OFFSET,
TRIM, EXTEND, PEDIT, DIMRADIUS and ARRAYPATH's path refuse it with their own words (e01–e06, e10).

Its grips, as AutoCAD 2027's desktop lays them (g01's GripData and drags, d10's captures, SW
Isometric): a square at the base's centre, which moves it, Z too; a square at each base corner,
which moves in the base's plane, the opposite corner kept; an arrow out of the middle of each base
edge, which sizes the box by the drag's run along it, the opposite face kept; and, where the view
does not look along its axis, an arrow up at the top's centre and one down under the base's, which
set the height by the point of the axis the cursor covers on the screen, the base or the top kept
(g01: dragged 2,0,0 in SW Isometric it rises 1); in plan, none. A drag that would make a size 0 or
less, or take a corner past the opposite one, leaves it as it was. While an arrow is hot its box
says how far it has gone and, Tab's, the size it sets (g01: `2.6481` and `7.6481`), either typed; a
corner's the distance it has moved, along the cursor. Snaps, Ortho and Polar bend the point as at
any grip. One undo step, `Grip Edit`.

**Missing:** the hot grip's other modes (Enter's Move, Rotate, Scale, Mirror, as at every grip
here); a height dragged past the opposite face, which AutoCAD answers with no rule (g01: down 6
leaves the box upright 1 high, down 7 turns it over 2 high), refused here; the 3D commands of its
own (3DSCALE, MIRROR3D, ROTATE3D, ALIGN, 3DALIGN), later phases (3DMOVE, 3DROTATE: modify.md)
(MOVE, ROTATE and SCALE of its faces, edges and vertices: command-line.md); the dotted dimensions
AutoCAD draws at the other corner, Length and the width, and the value box beside them (here the
box's fields at the cursor, as RECTANG's; d11); FILLET and CHAMFER of its edges, which
AutoCAD asks with `Enter fillet radius or [Expression]:` and `Base surface selection...` (here the
pick is passed over; FILLETEDGE and CHAMFEREDGE round and bevel them, modify.md); JOIN with a solid picked first, which AutoCAD answers with `Line,
open polyline, arc, elliptical arc, or open spline expected.  Select a supported object:` (here
discarded, as a region); LIST of a solid with no primitive (none is made yet; here its History
lines alone); Solid History's Record History (SOLIDHIST) and Show History; its 3D Visualization's
Material row; the visual styles VSCURRENT lacks (view.md: Hidden and Conceptual are built); a box turned 180 by its corners runs its edges
as p01's mirrored (p123's MPDUMP: the far X's top edge up the Y), here as a box turned, which UCS
OBject's X on that edge would read. **Unverified**: a Cube by a point from the centre, doubled here
as Length's (p500); Polar at the other corner, which bends it here as at any point; the corner
from the centre, whose box stays a point's here; Cube's ghost, none here.

### `WEDGE` / `WE` · es `CUÑA` / `CU` · pt-BR `CUNHA` / `CN` · fr `BISEAU` / `BI` · it `CUNEO` / `CN` · de `KEIL` / `KE` · ru `КЛИН` / `КЛ` · pl `KLIN` / `KL` · cs `KLÍN` / `KL` · hu `ÉK` / `EK`

**Implemented:** WEDGE asks what BOX asks, in the same words (solid/w01–w09, v04; es `CUÑA` / `CU`, primitives/p100,
pt-BR `CUNHA` / `CN`, `getcname`, n02): `Specify first corner or [Center]:`, `Specify other corner or
[Cube/Length]:`, `Specify height or [2Point]:`, Center's `Specify center:` and `Specify corner or
[Cube/Length]:`, the solid centred on it in height too. The wedge is a box whose top slopes down
from its tall end, at the first corner, to the other corner's side: from (0,0,0) to (10,20) it rises
5 over X 0 and slopes down to X 10 (w01); from the centre, its tall end is opposite the corner given
(w09); a corner at a smaller X turns it, `Rotation: 180` (w08). Unlike BOX's, its Cube and Length run
along the UCS's X and its width along its Y, backwards when typed negative (w08: length -10, width
-6, Position 145,-3, Rotation 180; v04: a cube of -8 from 0,0,0 lies at -4,-4), and a point gives
the distance alone in space, never the heading (w08: 110,10 gives 14.1421 along X; primitives/p125:
`0,30,8` gives 31.0483), the width's from the length's end (p124: `300,6` after `300,0,0 _L 10` is
11.6619); from the centre a negative one or a point is twice as long, as BOX's (w04, w09, p356). Refusals, BOX's in its own words: `Wedge of zero
length not permitted.`, `Wedge of zero width not permitted.` (es `No puede ser un Cuña de longitud
cero.`, pt-BR `Não é permitido uma Cunha de comprimento zero.`, `Não é permitida uma Cunha de
largura zero.`), and Enter at a width with no default says the latter where BOX's says `Requires
numeric distance, second point, or option keyword.` (w04). Its length, width and height are BOX's
shared defaults (w02, x07). It lies in a tilted UCS and at its Z or ELEVATION (w05); it wears the
current layer and properties; one undo step; LASTPOINT as BOX's (primitives/p342, p356).
Dynamic input reads the cursor as BOX's (d11): the other corner's Length and Width, the length's
and the width's distance in space with no heading, the height's size beside its dotted dimension.

The object is a 3D solid (file version 44) of 6 vertices, 9 edges and 5 faces, built as ACIS
builds it: the end triangle swept along the width, its edges in ACIS's order and sense (w01's
MPDUMP), which decides the Midpoint found in plan where the slope hides a side of the base
(primitives/p402: 95,0,0), not the Endpoint (Missing). LIST and the
palette show `Solid type = Wedge` and BOX's rows (w01, d05); AREA's Object gives its surface
(`Area = 573.6068`); MOVE, ROTATE, SCALE and MIRROR carry it, a mirrored wedge still a wedge
(w06: Rotation 330 and 210); EXPLODE leaves a region of each face (w07). Everything else a solid
does is BOX's entry.

Its grips and palette rows are BOX's, the top's arrow over its tall end and the base's under it, a
wedge turned 180 too (g01, desktop primitives/d08: 20,10,5 and 20,10,-0.1 on `20,0,0 10,20 5`).

**Missing:** BOX's (the 3D commands, the visual styles VSCURRENT lacks); in plan, the Endpoint
under the tall end: AutoCAD's `_END` at 90.05,0.05 finds the base's 90,0,0, here the top's 90,0,5
(primitives/p402), as CYLINDER's Nearest and Quadrant. **Unverified**: the ghost at Length and the
width, none here (d11 shot BOX's alone).

### `CYLINDER` / `CYL` · es `CILINDRO` / `CIL` · pt-BR `CILINDRO` / `CIL` · fr `CYLINDRE` / `CYL` · it `CILINDRO` / `CIL` · de `ZYLINDER` / `ZYL` · ru `ЦИЛИНДР` / `ЦИ` · pl `WALEC` / `WAL` · cs `VÁLEC` / `VAL` · hu `HENGER` / `HEN`

**Implemented:** CYLINDER as 2027's console asks it (solid/c01–c15, v05), in en, es and pt-BR:
`Specify center point of base or [3P/2P/Ttr/Elliptical]:`, `Specify base radius or [Diameter]:`,
`Specify height or [2Point/Axis endpoint]:` (es `Precise centro de base o [3P/2P/Ttr/Elíptico]`,
`Precise radio de base o [Diámetro]`, `Precise altura o [2Puntos/punto final Eje]`; pt-BR
`Especificar centro do ponto base ou`, `Especificar raio de base ou [Diâmetro]`, `Especificar altura
ou [2Pontos/ponto final Eixo]`). Diameter asks `Specify diameter <10.0000>:` (twice the radius
offered). 3P asks `Specify first point:`, `Specify second point:`, `Specify third point:` and lays
the base in their plane, its normal theirs unless that plane is the UCS's XY's (c02: 200,0,0 /
210,0,0 / 200,0,10 makes Normal 0,-1,0; c15: points run clockwise in the XY plane still rise
along Z). 2P asks `Specify first end point of diameter:` and `Specify second end point of
diameter:`, the second read in the first's plane (c02: 300,0,0 / 310,0,4 makes radius 5 at Z 0).
Ttr asks `Specify point on object for first tangent:`, `… second tangent:` and `Specify radius of
circle:`, the base tangent to two lines, circles or arcs picked under TAN, nearest the picks, at
their height (c03); none says `Circle does not exist.` and ends (v05). Elliptical asks `Specify
endpoint of first axis or [Center]:`, `Specify other endpoint of first axis:` and `Specify endpoint
of second axis:`, Center `Specify center point:` and `Specify distance to first axis <7.0000>:`,
offering the shared radius, which Enter takes and no ellipse sets (primitives/p151, p236, p247;
none before any radius): the second axis' point gives its way and its size, the first axis lying
square to it its own half length (c04: 0,0,0 / 10,0,0 / 0,3,0 makes 5.8310 along 149° and 5
across; v05: a typed second axis runs towards the cursor). Axis endpoint asks `Specify axis endpoint:` (the height declares Center too,
which asks it, c13) and 2Point two points; the height rises along the base's normal, down when
negative (c05), and a point, the cursor or a snap gives it as at BOX's (z01: a box's top corner, 50
high, gives 50 in SE Isometric; desktop primitives/d01: the cursor where it falls on the axis as
drawn, up, down and beside it, 31.5291 and -30.9048). Refusals: `Point or option keyword required.` at the point prompts and the axis
endpoint (FOO, Enter), `Requires numeric distance, second point, or option keyword.` at the radius,
diameter, distance and height, `Requires numeric distance or two points.` at Ttr's radius, `Value
must be positive and nonzero.` for a radius, diameter or distance of 0 or less, `Value must be
nonzero.` for a height of 0 and an axis or 2Point of no length, worded apart in es and pt-BR: the
height's `El valor debe ser diferente de cero.` / `O valor deve ser diferente de zero.`, the axis'
and 2Point's `No puede ser un valor igual a cero.` / `Este valor precisa ser diferente de zero.`
(c06, c07, primitives/p214), `Points cannot be collinear. *Invalid*` at 3P's second on its first
or third on their line, `Points cannot be coincident. *Invalid*` at 2P's (c08), `Ellipse axes lengths must be positive and nonzero` at a second axis of
no length, or every one after a first of none (c07), `Requires a TAN object-snap and selection of
Circle, Arc, or Line.` at Ttr's FOO and Enter, starred for a point typed without TAN (c03; es
`Requiere una REFENT TAN y la designación de un círculo, arco o línea.`, pt-BR `Requer um snap ao
objeto TAN …`, unlike CIRCLE's). The radius (not an ellipse's), the height and Ttr's radius are the
primitives' shared defaults (x01–x06, primitives/p157), kept over OPEN (BOX's entry). Every point
prompt refuses Enter and another prompt's keyword as FOO (primitives/p205, p210, p211); `@` runs
from the prompt's base, a bare `@` at the second axis is its centre, refused (p216, p218, p219); a
bare number from the base toward the cursor (p221, p222); a radius or a diameter picked with the
mouse in a 3D view is read where its line of sight meets the plane through the centre (desktop
primitives/d02: 25.8839 at Z 30 as 25.8846 at Z 0), a point typed or snapped to off the base's plane
its distance in space (p242); Ttr takes a circle and an arc (p225); Ortho leaves a typed
point and bends a bare number (p228). It lies in a tilted UCS and at its Z, ELEVATION too (c09,
p243); it wears the current layer and properties, those set mid-command as it ends, ELEVATION as
the centre is given (p234, p235); one undo step (u01). LASTPOINT is the centre given, the base's
centre after 3P, 2P, Ttr and Elliptical, Axis endpoint's point, 2Point's second; a radius,
diameter or height, typed or a point, leaves it (primitives/p343–p345, p353).

While it asks (desktop primitives/d01, d02, d07, d11; PRIM-D81, D86, D87): the box reads the
cursor, `Radius` or `Diameter` as it is read (the cursor's distance, a diameter's too, as CIRCLE's)
and `Height` its size, below the base too (`30.9048`), Enter still taking the `<default>`; an amber
dashed band runs from the centre at the radius and the diameter and from the base's centre at the
height, in plan and off it, where a dotted dimension rises beside the axis; the ghost is the base's
circle through the cursor (half as far for a diameter), the circle on the first axis and then the
ellipse at Elliptical's points, the cylinder at the height and, leaning to the cursor, at Axis
endpoint.

The object, a 3D solid (file version 45), as ACIS makes it (c01's MPDUMP): a vertex on each
circle, at its seam; the base's circle or ellipse run about the base's outward normal, the top's
about the axis; the round face (a cylinder, or an elliptical one), the base, the top. The seam is
the UCS's X, the second axis' way for an ellipse, or — tilted by 3P or Axis endpoint — the arbitrary
axis' −X of its plane read in the UCS (c12, c14, c15); straight along the UCS's Z it stays. An
elliptical base tilted so drops its turn in the plane: its major along that −X, its minor along
the axis' Y, the seam at the second axis' end, Y when it is the minor and −X when the major
(primitives/p240's five turns; equal axes, untried, take Y). 2D Wireframe draws its edges and
ISOLINES' rulings round it from the seam (d04: 4, 16 and 3 lines; 0 none); it is picked and windowed by both. It snaps at its circles' Center and Quadrant,
Nearest, Perpendicular and Tangent on them, no Endpoint at the seam, nothing on the isolines (s03,
s09, s10), an elliptical one's so too, in plan and SE Isometric (primitives/p402, p403); Center
only from the curve, none with the cursor at the centre itself (p407). LIST: `Solid type = Cylinder`, Position (the base's centre), Normal, `Radius`, Height; an
elliptical one `Major radius`, `Minor radius`, Height and Rotation, its seam's heading (c01, c04).
The palette: Solid type, Position X/Y/Z, Elliptical, Radius or Major and Minor radius and Rotation,
Height (d05), the radii and Height typed (0 or less refused, a negative height turning it over, g01).
Its grips (g01, d10): BOX's square at the base's centre and its height arrows, and an arrow out at
each quarter of the base — along X and across, an elliptical one's its own axis' —, which sizes
that radius by the drag's run along it in the base's plane. AREA's Object gives its surface (`408.4070`, the ellipse's perimeter exact); MOVE,
ROTATE, SCALE and MIRROR carry it (c10). STRETCH moves it whole once the window takes its base's
or top's centre, the seam's vertex alone found and left (primitives/p412, p425; an elliptical
one's by the same rule, unprobed).

**Missing:** what AutoCAD's EXPLODE makes of it — the regions of its ends and a SURFACE of its
round face (c11): no surface object here, so it is refused as `Select objects:` finds it (`1 was
not able to be exploded.`); BOX's (the hot grip's other modes, a height dragged past the base,
the visual styles VSCURRENT lacks); the dotted dimensions AutoCAD draws at the radius, Elliptical's
points and Axis endpoint, with their angle boxes (d11: here the band and the point's box); Elliptical typed, which AutoCAD lets a round one take, Major and Minor
radius equal, then greys (g01; greyed here); DISPSILH's silhouettes, d04's `iso16s`; in plan, where the top circle hides the base's, Nearest finds the top's in AutoCAD (s03)
and the base's here, as BOX's, and an elliptical one's Quadrant so too (primitives/p402: `_QUA` at
5.1,3.1 gives 5,3,8, here 5,3,0); WEDGE's Endpoint likewise.

### `CONE` · es `CONO` · pt-BR `CONE` · fr `CONE` · it `CONO` · de `KEGEL` · ru `КОНУС` · pl `STOŻEK` · cs `KUŽEL` · hu `KÚP`

**Implemented:** CONE asks CYLINDER's prompts (solid/k01–k07), its height `Specify height or
[2Point/Axis endpoint/Top radius]:` (es `Indique altura o [2Puntos/punto final Eje/Radio superior]`,
pt-BR `Especificar altura ou [2Pontos/ponto final Eixo/Raio superior]`). Top radius asks `Specify top
radius <0.0000>:` — the top radius of the last cone made, 0 if it had none, PYRAMID's too (y10,
primitives/p418); asked twice in one run it offers the last cone's still (p207); 0 again after OPEN
(p155) — and the height again without it, `Specify height or [2Point/Axis endpoint]:`, which still
declares Top (k02); a top picked with the mouse is read on the top's plane, at the height the cursor
gave as Top was typed (desktop primitives/d02: 28.3120); a top as wide as the
base makes a cylinder's face, wider a cone widening up, LIST still `Cone` (k02). Its refusals are
CYLINDER's, Center refused at the height (primitives/p206), the top radius' `Requires numeric
distance, second point, or option keyword.` for FOO (PYRAMID's has no keyword) and `Value must be
positive.` below 0 (k04); 3P's and 2P's points refuse Enter (p238). An elliptical cone's top
is its base shrunk to the top radius given as its major (k03). It lies in a tilted UCS and at its Z
(k05); one undo step (u01); LASTPOINT as CYLINDER's, which a top radius leaves (primitives/p346).
While it asks, the box, the band and the ghosts are CYLINDER's, and at Top radius the box reads
`Radius`, the band runs from the top's centre and the ghost is the frustum, its top at the height
the cursor gave as Top was typed (desktop primitives/d11-cone-top: 111.5499).

The object, a 3D solid (file version 45): the base's circle or ellipse and, at the apex, an edge of
no length at one vertex, the cone's face's second loop (k01's MPDUMP: ACIS's degenerate edge), or a
frustum's top. The apex is an Endpoint and Nearest's point there (primitives/p402: `_NEA` at
55.05,0.05 gives 55,0,8), the base's seam none, the base's centre not found from the apex above
it in plan (p402); a frustum's top and an elliptical base give Center and Quadrant as CYLINDER's
(p402, p403). The rulings run from the base to the
apex or the top (s10, d04; with ISOLINES 0 AutoCAD draws the apex as a dot). LIST: `Solid type =
Cone`, Position, Normal, `Base radius`, `Top radius`, Height; elliptical `Base major radius`, `Base
minor radius`, `Top major radius`, Height, Rotation (k01, k03). The palette: Elliptical, Base radius
and Top radius, or Base major, Base minor, Top major and Top minor radius and Rotation, Height (d05),
typed as CYLINDER's, a top down to 0 (a point; g01). Its grips are CYLINDER's and a top radius
arrow, on the top opposite its X or, on a point, 15 pixels off the apex outwards and down, which
sets the top by where it is taken along the line of sight, from 0 (g01: dragged 2 out of a point,
2.15). AREA's Object gives its surface (`226.7284`; a frustum's `278.9986`, an elliptical one's from the
perimeter, k01, k03). STRETCH takes it by its apex or a circle's centre, a frustum's base's too
(primitives/p412, p425). Everything else a solid does is CYLINDER's and BOX's entries.

**Missing:** CYLINDER's (EXPLODE's SURFACE, k06; Elliptical typed); the apex drawn as a
dot with ISOLINES 0 (nothing here). pt-BR's console ends CONE with nothing made at Enter on a
height with no default (k04, primitives/p215, p239: an empty keyword status); refused here as in
English, Spanish and pt-BR's CYLINDER, a defect of one translation not copied (`docs/i18n/pt-BR.md`;
the desktop unchecked).

### `SPHERE` · es `ESFERA` · pt-BR `ESFERA` · fr `SPHERE` · it `SFERA` · de `KUGEL` · ru `ШАР` · pl `SFERA` · cs `KOULE` · hu `GÖMB`

**Implemented:** SPHERE as 2027's console asks it (solid/h01–h05, x01–x05), in en, es and pt-BR:
`Specify center point or [3P/2P/Ttr]:` and `Specify radius or [Diameter]:` (es `Precise centro o
[3P/2P/Ttr]`, `Precise radio o [Diámetro]`; pt-BR `Especificar ponto central ou [3P/2P/Ttr]`,
`Especificar raio ou [Diâmetro]`). Diameter asks `Specify diameter:`, twice the radius offered once
there is one. 3P asks CYLINDER's three points and centres the sphere on the circle through them
(h02: 0,0,0 / 10,0,0 / 0,10,0 makes 5,5,0 and 7.0711), 2P CYLINDER's ends of a diameter, in space
(h02: 50,0,0 / 60,0,4 makes 55,0,2 and 5.3852), Ttr CYLINDER's tangents and `Specify radius of
circle:`, the centre on the circle tangent to both, at their height (h02). Refusals are CYLINDER's
(`Point or option keyword required.`, `Requires numeric distance, second point, or option
keyword.`, `Value must be positive and nonzero.` for a radius or a diameter of 0 or less, `Points
cannot be collinear. *Invalid*` at 3P's third), but Enter, a word or another prompt's keyword at
3P's first two points and 2P's ends is `Invalid point.` (es `Punto no válido.`, pt-BR `Ponto
inválido.`; 3P's third keeps `Point or option keyword required.`, primitives/p143, p153, p212,
p237), and 3P's second point on its first is `Points cannot be coincident. *Invalid*`, as 2P's
(h03). Another prompt's keyword at the centre or the radius is refused in their words (p208). A
radius picked with the mouse is read as CYLINDER's, on the plane through the centre (desktop
primitives/d02). The radius is the primitives' shared default (x01–x05).
It lies in a tilted UCS and at its Z (h04); it wears the current layer and properties; one undo
step. LASTPOINT is the centre given, 3P's third point or 2P's second; Ttr and a radius leave it
(primitives/p345, p347, p353). While the radius is asked the box reads it from the cursor
(`Radius`, `Diameter`), an amber dashed band runs from the centre and the sphere is the ghost
(desktop primitives/d11).

The object, a 3D solid (file version 46), as ACIS makes it (h01's MPDUMP): one spherical face with
no edge, vertex or loop, its axis the UCS's Z and its seam the UCS's X whatever gave it (h02, h05).
2D Wireframe draws ISOLINES' meridians, the first opposite its seam, and 2⌊3n/8⌋+1 parallels evenly
between its poles (d06–d09: fitted to 17 values of ISOLINES from 1 to 56; 0 draws nothing); it is
picked and windowed by them. Center finds its centre from anywhere over an isoline — at the centre
itself only where one passes; nothing else snaps on it, its poles no Endpoint, Nearest `No found
for specified point.` (s06, s09, s10). LIST: `Solid type = Sphere`, Position and `Radius`, never a
Normal (h01, h04). The palette: Solid type, Position X/Y/Z, Radius and Diameter (d05). AREA's
Object gives its surface (`Area = 314.1593`); Radius and Diameter typed in the palette (g01). Its
grips: a square at its centre, which moves it, and an arrow out at each quarter of its equator,
which sizes the radius along the line of sight (g01, d10); MOVE, ROTATE, SCALE and MIRROR carry it (h04);
STRETCH moves it whole once the window takes its centre, never by its rim alone (t06).

**Missing:** what AutoCAD's EXPLODE makes of it, a SURFACE (h04): refused as CYLINDER's is; BOX's
(the hot grip's other modes, the 3D commands, the visual styles VSCURRENT lacks); DISPSILH's silhouette.

### `TORUS` / `TOR` · es `TOROIDE` / `TOR` · pt-BR `TOROIDE` / `TORO` · fr `TORE` / `TOR` · it `TORO` / `TOR` · de `TORUS` / `TOR` · ru `ТОР` · pl `TORUS` / `TOR` · cs `ANULOID` / `ANU` · hu `TÓRUSZ` / `TOR`

**Implemented:** TORUS as 2027's console asks it (solid/r01–r09, x01–x05, n03), in en, es and
pt-BR: SPHERE's `Specify center point or [3P/2P/Ttr]:` and `Specify radius or [Diameter]:`, then
`Specify tube radius or [2Point/Diameter]:` (es `Precise radio de sección o [2Puntos/Diámetro]`;
pt-BR `Especificar raio ou [2Pontos/Diâmetro]`, the radius' words). Diameter asks `Specify diameter
of torus:`, the tube's `Specify tube diameter:` (es `Precise diámetro de toroide`, `Precise diámetro
de sección`; pt-BR `Especificar o diâmetro do toroide`, `Especificar diâmetro`), twice the defaults;
before any tube, once CYLINDER, CONE or SPHERE took a diameter, the tube's offers `<0.0000>`, which
Enter does not take (r07, r08), still after OPEN (primitives/p158). 2Point asks `Specify first point:` and `Specify second point:`. 3P
lays the ring in the points' plane, its normal their turn even when that points down, its seam that
plane's arbitrary axis (r05's MPDUMP); 2P in the first's plane (r07); Ttr as CYLINDER's (r04). A
point at the tube's prompt measures from the ring's point last given: the radius' point or, typed,
the radius toward the cursor, 3P's third, 2P's second in the first's plane, Ttr's along the UCS's
X, a negative ring's centre (the console's BasePoint, r01–r07); the radius and the tube picked with
the mouse are read as CYLINDER's radius, on the plane through the centre and the ring's point
(desktop primitives/d02). `@` there is read from that point, a bare `@`
that point itself, refused (primitives/p217, p220). A radius typed negative makes an
apple's or a lemon's ring, its tube wider (r03, r05). Refusals: SPHERE's — `Invalid point.` at
3P's third point too and at the tube's 2Point (primitives/p144, p153, p212, p237, p350), another
prompt's keyword refused at the centre, the radius and the tube (p209) — with `Value must be
nonzero.` for a radius or a diameter of 0 (a negative diameter a lemon's, p213), `Value must be
positive and nonzero.` for a tube or a tube diameter of
0 or less, and `If torus radius is -5.0000, tube radius must be greater than 5.0000.` for a tube no
wider than a negative ring, asked again — and for 2Point's second point on its first whatever the
ring (`If torus radius is 10.0000, …`), which asks that point again (r06, r09; es `Si el radio del
toroide es -5.0000, el radio de sección debe ser superior a 5.0000.`). The radius is the
primitives' shared default, a negative one not kept (r03, r05); the tube radius its own (x01–x05).
It lies in a tilted UCS and at its Z (r04); one undo step. LASTPOINT is the tube prompt's base, the
ring's point (the radius' point, or typed towards the cursor; 3P's third, 2P's second in the
first's plane, Ttr's along the UCS's X), which a tube leaves but 2Point's second point
(primitives/p348, p353). pt-BR's `TOR`, which its `acad.pgp` sends
to `TORO`, is refused by its console (`Comando "TOR" desconhecido.`) and is unknown here; `TORO`
runs it (n03). While it asks, the box reads the cursor's radius, diameter or tube (`28.0104`), an
amber dashed band runs from the centre at the radius and from the ring's point at the tube, and the
ghost is the ring's circle through the cursor, then the torus (desktop primitives/d11).

The object, a 3D solid (file version 46), as ACIS makes it (r01, r05's MPDUMP): one toroidal face,
round a doughnut with no edge; an apple's or a lemon's with an edge of no length at each pole, where
the tube meets the axis, a vortex's (its tube as wide as its ring) both at its centre. 2D Wireframe
draws ISOLINES' tube circles, the first opposite its seam, and as many parallels round the tube
from its inside, spread over an apple's or a lemon's arc (d06–d09); it is picked and windowed by
them. Center finds its centre from anywhere over an isoline, at the centre itself only where one
passes — in plan an apple's or a lemon's meridians, seen edge-on, run through it (primitives/p402:
150.02,0.02 on a lemon zoomed in), and an apple's reach its outer equator, where a hover picks it
and Center finds the torus' centre (desktop primitives/d10: 46,0 on 2 round a tube of 4 at 40,0;
p402's and p407's nothing there was the console's); Endpoint
an apple's or a lemon's poles, as AutoCAD's (primitives/p241, p402: 2 round a tube of 4 at
0,0,±3.4641; -4 and 5 at 50,0,3); nothing else snaps on it (s07, s09, s10). LIST: `Solid type = Torus`, Position, Normal, `Torus radius`,
`Tube radius` (r01, r04; es `Radio de toroide`, `Radio de sección`; pt-BR `Raio do toroide`, `Raio
do tubo`). The palette: Solid type, Position X/Y/Z, Torus radius and Tube radius (d05). AREA's
Object gives its surface (`789.5684`; an apple's, 2 round a tube of 4, `384.6763`; a lemon's, -4
and 5, `26.7661`, r05's MPDUMP); MOVE, ROTATE, SCALE and MIRROR carry it (r04), STRETCH as
SPHERE's (t06). The palette types Torus radius — 0 refused, a negative one only inside a tube
wider still — and Tube radius, a lemon's only wider than its ring (g01). Its grips (g01, d10): a
square at its centre, which moves it; at the tube opposite its X, |R| out whichever side the ring
is, an arrow at the tube's centre, which sizes the ring, and four round it, which size the tube,
each along the line of sight; a drag that would turn the ring across the axis leaves it.

**Missing:** what AutoCAD's EXPLODE makes of it, a SURFACE of a doughnut and two POINTs of an
apple (primitives/p414; a lemon unprobed): refused as CYLINDER's is; SPHERE's (the hot grip's
other modes, DISPSILH).

### `PYRAMID` / `PYR` · es `PIRAMIDE` / `PIR` · pt-BR `PIRAMIDE` / `PIR` · fr `PYRAMIDE` / `PYR` · it `PIRAMIDE` / `PIR` · de `PYRAMIDE` / `PYR` · ru `ПИРАМИДА` / `ПИ` · pl `OSTROSŁUP` / `OST` · cs `JEHLAN` / `JE` · hu `GÚLA` / `GÚ`

**Implemented:** PYRAMID as 2027's console asks it (solid/y01–y10, v04), in en, es and pt-BR: first
` 4 sides  Circumscribed` (es and pt-BR ` 4 lados circunscritos`, ` 6 lados inscritos`), then
`Specify center point of base or [Edge/Sides]:`, `Specify base radius or [Inscribed]:` and `Specify
height or [2Point/Axis endpoint/Top radius]:` (es `Precise centro de base o [Arista/Lados]`,
`Precise radio de base o [Inscrito]`, `Indique altura o [2Puntos/punto final Eje/Radio superior]`;
pt-BR `Especificar ponto central da base ou [Aresta/Lados]`, `Especificar raio base  ou [Inscrito]`
with its two spaces, `… raio de base ou [Circunscrito]`, `Especificar altura ou [2Pontos/ponto final
Eixo/Raio superior]`); repeated by Enter, it says its sides and Type again (primitives/p300, p302).
Sides asks `Enter number of sides <4>:`, 3 to 32 (`Requires an integer between 3 and 32.` for 2, 33,
4.5, −4, 0 or a keyword), and the centre again with no new line (y02, y03, primitives/p304–p306).
Edge asks `Specify first endpoint of edge:` and `Specify second endpoint of edge:`, the base to the
edge's left (y02, y06). Inscribed and Circumscribed switch how a radius is read — to a corner, or to
the middle of a side — and ask it again; the sides and the Type are kept for the next PYRAMID once
one is made, a run cancelled keeping neither (desktop primitives/d06), over OPEN too
(primitives/p158), and said in its first line (y02). A typed radius turns the base towards
the cursor, a point towards itself: Circumscribed puts the middle of a side there, Inscribed a
corner (y01: Rotation 22 = the cursor's heading; y02: 56 = 26 + 30); Enter takes the last radius as
the circle its corners lie on, a corner then on the UCS's X (y05, v04: Rotation 0 Circumscribed, 45
Inscribed). Top radius asks `Specify top radius <0.0000>:`, read by the Type, and the height again
as `Specify height or [2Point/Axis endpoint]:` (es `Precise altura o`); a top as large as the base
makes a prism (y05). A point there is measured from the axis at the height the cursor gave as Top
was typed, which the point does not move (`@2,0` a top of exactly 2, primitives/p315); the radius
and the top picked with the mouse are read as CONE's, on the base's or the top's plane (desktop
primitives/d02). Axis endpoint
asks `Specify axis endpoint:` and tilts the base into the plane normal to the axis, turned by the
same angle in that plane's OCS, the UCS's arbitrary axis (y09); 2Point asks two points. The height
rises along the UCS's Z, down when negative; a point, the cursor or a snap gives it as at BOX's
(z01; desktop primitives/d01). Every point form: ELEVATION, `@`, polar,
`*` (LIST then reads it in the UCS), a bare number along the cursor, END, MID and FRO, Ortho leaving
typed points alone (primitives/p314–p318, p320–p322). Refusals, another prompt's keyword too
(p306–p310): `Point or option keyword required.` at the centre, `Invalid point.` at Edge's, the
axis' (y06, primitives/p311, p313) and 2Point's (primitives/p154, p312), `Requires numeric distance,
second point, or option keyword.` at the radius and the height, `Requires numeric distance or second
point.` at the top radius, Enter too where nothing is offered; `Value must be positive and nonzero.`
for a radius of 0 or less (y03, y04; es `El valor debe ser positivo y diferente de cero.`) and an
edge of no length (y06; es `… y distinto de cero.`), `Value must be nonzero.` for a height of 0, a
point or a value (y03, primitives/p351; es `El valor debe ser diferente de cero.`, pt-BR `O valor
deve ser diferente de zero.`), and for an axis or 2Point of no length (y06, p311; es `El valor no
puede ser cero.`, pt-BR `Este valor precisa ser diferente de zero.`), `Value must be positive.` for
a negative top radius (p309). pt-BR's console ends PYRAMID with nothing made at Enter on a height
with no default (y03, p352); here it refuses, as in en and es (PRIM-D40, `docs/i18n/pt-BR.md`).
Transparent commands run at its prompts, `'PYRAMID` is refused (p303, p323, p324). The defaults are
the primitives' shared ones: the height BOX's, the radius kept as the corners' circle (`<7.0711>`
after a circumscribed 5, y05), which CYLINDER, CONE, SPHERE and TORUS share (x01), and the top
radius CONE's (y10). It lies in a tilted UCS and at its Z (y07); it wears the current layer and
properties, those of its end when set mid-command (primitives/p325, p326); one undo step.
LASTPOINT is the base's centre, Edge's first endpoint while the second is asked, Axis endpoint's
point, 2Point's second; a radius, height or top radius leaves it (primitives/p340, p349). While it
asks, the box reads the radius, the top and the height's size from the cursor (`Radius`, `Height`),
off the plan beside a dotted dimension up the axis; the ghost is the base with its edges in to the
centre, a pyramid of no height, at the radius and Edge's second point, then the pyramid, leaning
to the cursor at Axis endpoint; no dashed band, where CONE draws one (desktop primitives/d02, d11).

The object, a 3D solid (file version 44): the base, the triangles or a frustum's quadrilaterals
and its top, its edges run as ACIS runs them — the base's round the base, the top's round the top,
the slanted ones down (y01, y02, y09's MPDUMP). LIST: `Solid type = Pyramid`, Position, Normal,
`Inscribed base radius` (the corners' circle), `Circumscribed base radius` (the sides'), the top's
two, Height, Rotation (the middle of a side's heading) and `Number of sides` (y01; es `Radio de base
inscrito`, `Número de lados`). The palette: Solid type, Position X/Y/Z, Type, Base radius and Top
radius as the Type reads them, Sides, Rotation, Height (d05): the radii, Sides and Height typed, a
base radius of 0 or less and a top below 0 refused, Sides 3 to 32 kept on the circle of its corners
(2, 33 refused), a negative height turning it over (g01). Its grips (g01, d10): BOX's square at the
base's centre and height arrows (the top's at the apex or the top's centre); a square at each base
corner and an arrow at the middle of each side, from the corner before its X round, which size the
corners' circle or the sides' by where the cursor covers their radius on the screen; a top radius
arrow on the top's side opposite its X or off the apex, as CONE's. AREA's Object gives its surface
(`288.6796`); MOVE, ROTATE, SCALE and MIRROR carry it (y08: Rotation 52, then 308 mirrored);
EXPLODE leaves a region of each face (y08). Everything else a solid does is BOX's entry.

**Missing:** BOX's (the hot grip's other modes, the 3D commands, the visual styles VSCURRENT lacks); its
Type typed in the palette (greyed here: what it does to the solid **unverified**). The console's
cursor in a tilted or a rotated UCS turns a typed radius by its own projection (y07's Rotation 4,
primitives/p317's 346), which the harness does not reproduce, as `<a` at its prompts (p319): the
desktop's (PDT); a radius given by a point there is exact. The dotted dimensions AutoCAD draws at
the radius and Edge's second point, with their angle box (d11); the frustum's ghost at Top radius,
unprobed (none here).

### `EXTRUDE` / `EXT` · es `EXTRUSION` / `EXT` · pt-BR `EXTRUSAO` / `EX` · fr `EXTRUSION` / `ES` · it `ESTRUDI` / `EU` · de `EXTRUSION` / `EX` · ru `ВЫДАВИТЬ` / `ВЫД` · pl `WYCIĄGNIJ` / `WYC` · cs `VYTÁHNI` / `VYT` · hu `KIHÚZ` / `KH`

**Implemented:** EXTRUDE as 2027's console asks it (extrude/x01–x12), in en, es and pt-BR: first
`Current wire frame density:  ISOLINES=4, Closed profiles creation mode = Solid` (es `Densidad de
estructura alámbrica actual: ISOLINES=4, Modo de creación de perfiles cerrados = Sólido`), then
`Select objects to extrude or [MOde]:` (es `Designe objetos para extruir o [MOdo]`, pt-BR `Selecione
objetos para extrusão ou [MOdo]`), which sifts the set as Enter closes it — `Cannot sweep or extrude
a self-intersecting curve.`, then `Cannot sweep or extrude an object of this type.`, each once, and
one `2 objects removed from selection set.`, asked again, `Nothing selected.` on an empty one (x10,
x11, sweeps/p146, p162). MOde asks `Closed profiles creation mode [SOlid/SUrface] <Solid>:` (x02).
Then `Specify height of extrusion or [Direction/Path/Taper angle/Expression]:`, the last height its
`<default>`, the primitives' (BOX's `<10.0000>` after a BOX, solid-edits/p373; p369), a negative one
offered negative and listed positive (p129) (es `Precise altura de
extrusión o [Dirección/Trayectoria/ángulo Inclinación/Expresión]`; pt-BR `Especifique a altura ou
extrusão ou`, with a default `Especifique a altura da extrusão ou`): a number, or a point read as
BOX's height is, along the first profile's normal through its base — off the plan a snapped one by
how far it lies along it (desktop d05, console solid/z02: to a box's top corner, below a line's
end), the cursor or a typed one where it falls on the normal as drawn, however far beside it
(d02–d04; z02: `300,-400,0` from a profile at `400,-400,0` in SE Isometric is 50), in plan its
distance from the base (p107, p163; a click alike on the desktop, sweeps/d05, its rubber band
dashed from the base). The base is the prompt's traced BasePoint, fitted to 1e-15
(p101–p106, x04, x09): a polyline's the mean of 20 points at arc lengths k·L/19 from its start, the
start twice (a rectangle drawn from its other corner has another); a spline's, a circle's and an
ellipse's of 19 at parameters k/19; a region's its first face's centroid (p103; p306: 25,5 of two
squares); the first profile picked gives it (p106); a 3D polyline's and a spline-fit polyline's take the polyline's rule (**unverified**). The
prompt opening puts LASTPOINT there, in the UCS (p108–p111, p144), after a taper and a refused
expression too; Direction's points set it, an end refused as parallel too (p112, p153). `Value must
be nonzero.` for 0 and `Requires numeric distance, second point, or option keyword.` for FOO and
Enter with no default (x03). Taper angle asks `Specify angle of taper for extrusion or [Expression]
<0>:`, the last one its default, SOLIDEDIT's extrusion's too (`<15>` after its 15, solid-edits/p372,
p373), `Angle must be greater than -90 degrees and less than 90 degrees.`
past a right angle, and the height again (x01, x06); a run tapers only when it is answered (p335,
p336); a point given there is atan(Y / d), Y its UCS Y from the first profile's start and d the
height the cursor gave as `T` was typed (desktop sweeps/d05: from a start at y 5, `40,10` →
`12.93372930`; off the plan **unverified**). Expression asks `Enter expression:`, `2*3` a height of 6, `The syntax is incorrect or a
variable is not defined.  Reenter the expression or value.` for what is none (x02); a value refused
asks its prompt again (p132, p133; an expression's 0 is BOX's words in es `No puede ser un valor
igual a cero.` and pt-BR, a typed one the distance's), Enter ends EXTRUDE, nothing made (p131).
The height and the taper defaults are the program's, kept across OPEN (p149). Direction asks
`Specify start point of direction:` and `Specify end point of direction:` (`Invalid point.` for FOO
and Enter, p134; `Points are coincident.` and asked again), the profiles extruded along the vector,
their tops copies of them, untapered though LIST keeps the taper (x02, x06); along a profile's
plane it says `Extrude direction is parallel to plane of sweep curve.` and ends (x11). A circle, an
ellipse, a closed polyline, spline or 3D polyline, a loop whose ends meet and each face of a region
are each a solid of the current layer and properties (x10), along the profile's normal — a region of
two faces two solids, the face of the rectangle drawn second first (p306; the order of other
regions **unverified**), the region erased once; a taper narrows
it, a circle shut before the height ending at its apex (x03: 45° on a radius 5 to 10 high makes a
cone 5 high), and a profile the taper cannot take makes nothing, silently (x06: a 10 × 10 square,
60° to 10). DELOBJ erases the profiles (3, its initial value; 1, 2), keeps them (0), or asks `Erase
defining objects? [Yes/No] <Yes>:` when negative, the last answer its default (x07; es `¿Desea
borrar los objetos de definición? [Sí/No]`, pt-BR `Apagar objetos definidos? [Sim/Não]`). One undo
step. Its button, 3D Tools' Modeling, runs that tab's macro `^C^C^R_extrude;` (acad.cuix
ID_Extrude2): `_extrude`, no MOde answered, U `EXTRUDE GROUP`; 3D Modeling's `^C^C^R_extrude _MO
_SO;` (ID_Extrude, p400: MOde answered `_MO` and `_SO` on the prompt's line, Enter afterwards the
bare EXTRUDE) is the tool's own, for the day that workspace's Home is built.

Path asks `Select extrusion path or [Taper angle]:` (22301; es `Seleccione trayectoria de extrusión
o [ángulo Inclinación]`, the Taper keyword the path prompt's own in fr `Angle`, de `verJüngung`, cs
`ZEšikmení`, hu `sZűkítési`, listed ru `Угол сужения`: s119's trace), a single object's pick with
the modes (`*Invalid selection*` for FOO, s115), and sweeps each profile along it as SWEEP does
unaligned, where the profile lies: the path carried to the profile's base from its end nearer it,
whatever the pick (s100, s112), slanted where it leaves the profile askew (x12: 100.5310; s101 along
a 3D spline: 604.9497), a solid of `Solid type = Sweep` with SWEEP's LIST and palette (x12), DELOBJ
2 and 3 erasing the path too (s112). What it cannot take ends the command, said: the profile itself
`Profile curve may not be selected as path curve.` (s116), what is no curve `Cannot extrude along
this path.` (22248, s117), an XLINE or a RAY `Path object is not a valid type.` first (s118), a path
along the profile's plane `Path curve is coplanar with or tangent to the plane of the profile curve.`
and `Unable to extrude the selected object.` (22252, s97, s98); Enter ends it, nothing made (s115).
Its Taper angle asks `Specify angle of taper for extrusion or [Expression] <0>:` and the path again
(s115).

The object, a 3D solid (file version 47), as ACIS builds it (x01, x09's MPDUMP): a side face for
each edge, from the profile's last edge back (p316, p319: −X, +Y, +X, −Y for `RECTANG 0,0 10,20`;
x08: a hole's wall before its outline's), collinear segments and arcs of one circle or ellipse
merged into one (p330: 6 faces, 12 edges, 8 vertices; a run across the loop's start joins its last
curve, **unverified**) — a plane for a segment, a cylinder for an arc (its seam at the arc's start), a cone when
tapered, an elliptical cylinder for an elliptical arc, an extrusion of a spline (a closed one with
its seam ruling) or, slanted, of the curve —, the top and the bottom; a spline that turns a corner
inside (a knot as many times as its degree, where JOIN met a CV spline and a line) a face of each
piece, a straight one a plane (ssi/i73: EXPLODE leaves two regions, a surface and a region; one
drawn back to its start keeps one face, its seam at the corner, i74; REVOLVE's and SWEEP's are
split alike, **unverified**); its volume and MASSPROP exact
(x01's frustum `467.7253`, x04's fit spline `515.8584`; the JOIN of ssi/i65 `3758.3333`; a CV spline
drawn back to its start, i66, `3338.8889`). Its isolines rule a whole curved side every
360/ISOLINES degrees from its seam (d01), an arc's as BOX's partial turn (sweeps/d01: a half disc
at 4 two at ±30°), a spline's side in ISOLINES − 3 parts each way, rulings along it and profiles
across (sweeps/d03). LIST:
`Solid type = Extrusion`, ` Extrusion height: 5.0000` (Direction's length), `      Taper angle: 0`
(-30 lists `330`), and its `Bounding Box` (es `Altura de extrusión`, `Ángulo Inclinación`; pt-BR
`Altura de extrusão`, `Ângulo de conicidade`; the box a solid's own words, es `Caja de contorno:
Límite inferior`, pt-BR `Caixa delimitadora. Limite inferior. X`, a composite's too, where a
region's are other: p329, p311); the palette's Solid type `Extrusion`, `Height` and `Taper angle`
(sweeps/d04; es `Altura`, `Ángulo Inclinación`; ax26res 680, 681), read-only. It snaps, moves and mirrors
as BOX does, MOVE, ROTATE, SCALE and MIRROR keeping its history (p310); with planar sides it
explodes into a region of each face in that order (p316, p319).

**Missing:** a taper along the path, which AutoCAD drafts the profile by (s115: a circle's cone closing
at 28.3564 of a path of 30, 742.3691), refused as `Unable to extrude the selected object.`; a path
whose two ends lie as far from the profile (x12's arc ran from its end, this from its start:
**unverified**); several profiles along one path, each carried its own way here (**unverified**);
what SWEEP lacks of its paths (a spline-fit polyline, Bank, which Path never asks); SUrface and the open profiles AutoCAD makes a
surface of (x02's EXTRUDEDSURFACE: this engine has no surface object), refused and sifted out; the
faces of solids and the areas a click inside bounded objects finds (Ctrl+click, PRESSPULL's); a
taper on an ellipse, a spline or an arc meeting its neighbour at a corner, whose edges are conics
ACIS joins the faces by (x09's NurbCurve3d), refused here as a taper the profile cannot take;
Expression's parameters and functions (arithmetic only); the default after Direction, which the
console sets from its cursor (x02's `<312.4376>`); EXPLODE of one with a curved face, which AutoCAD makes a SURFACE of each curved face and
a REGION of each planar one (p317, p320), refused here as `1 was not able to be exploded.` (no
surface object); its grips, MPGRIPDATA's the profile's corners and midpoints at its base and one on
its top (p305), squares at the profile's points and a triangle at the top's centre (sweeps/d04),
none here; the palette's `Direction X/Y/Z` (the height's vector, read-only there; not stored here)
and its Height and Taper angle edited; the tilted UCS's console run (x08) only checked by
MASSPROP.

### `REVOLVE` / `REV` · es `REVOLUCION` / `RV` · pt-BR `REVOLUCAO` / `REV` · fr `REVOLUTION` / `REV` · it `RIVOLUZIONE` / `RIV` · de `ROTATION` / `ROT` · ru `ВРАЩАТЬ` / `ВЩ` · pl `PRZEKRĘĆ` / `PRZK` · cs `OROTUJ` / `ORT` · hu `MEGFORGAT` / `MFR`

**Implemented:** REVOLVE as 2027's console asks it (revolve/r01–r09, sweeps/p200–p267), in en, es and
pt-BR: EXTRUDE's first line, its set as `Select objects to revolve or [MOde]:` (es `Designe objetos
para revolución o [MOdo]`, pt-BR `Selecione objetos para revolução ou [MOdo]`), sifted as Enter closes
it with `Cannot revolve an object of this type.` (r02), and its MOde; its button, 3D Tools', runs that tab's
`^C^C^R_revolve;` (acad.cuix ID_Revolve2), no MOde answered (3D Modeling's `^C^C^R_revolve _MO
_SO;`, ID_Revolve, p401, is the tool's own), typed it asks as typed. Then `Specify axis
start point or define axis by [Object/X/Y/Z] <Object>:` (es `Precise punto inicial del eje o defina el
eje mediante`, pt-BR `Especificar ponto inicial para eixo ou definir eixo por`; FOO `Point or option
keyword required.`): a point and `Specify axis endpoint:` (Enter, a keyword or `#30,10` `Invalid
point.`, es `Punto no válido.`, pt-BR `Ponto inválido.`, p206, p213, p220; `Zero length axis is not
permitted.` ends it, r09); Object or Enter, `Select an object:`, the chord of a line's, a polyline's
(of any segments), an arc's or a spline's two ends, from the end nearer the pick in a straight line
(p233–p237, p265–p267, p403, p404; a pick at the middle, a tie AutoCAD broke from a line's start,
p402, and an arc's end, p236, is not settled), from its start with no pick (a window, r08's entity name, p242), a pick on
nothing starting AUto's window (`Specify opposite corner:`, p241), a closed object saying `Cannot get
axis direction from a closed curve or edge.` and ending (r01); X, Y or Z, the UCS's axis through its
origin (p205, p211, p224). The axis given, however it was, a profile across it says `The object
should be on one side of the axis.`, one square to it `Axis of revolution is perpendicular to plane
of revolve curve.`, one crossing itself `Cannot revolve a self-intersecting curve.` (es `No se puede
efectuar la revolución de una curva que interseca consigo misma.`, pt-BR `Não é possível revolver uma
curva de autointersecção.`), each with `Unable to revolve the selected object.`, and the command ends
before any angle is asked (r04, r05, r07, p244, p245). Then `Specify angle of revolution or [STart
angle/Reverse/EXpression] <360>:` (es `[ángulo Inicial/iNvertir/EXpresión]`, pt-BR `Especifique um
ângulo de revolução ou [ângulo INicial/Reverter/EXpressão]`): degrees, right-handed about the axis,
negative backwards, 0 or a turn or more either way a whole turn (r05, r07), a coordinate typed its
first number (`5,7.5` 5°, `0,12.5` a whole turn: p227–p231), a click the plan angle from the
angle's base below to it (desktop sweeps/d06: `10,15` from 0,5 45°, `10,-5` 315°); FOO `Requires valid numeric angle,
second point, or option keyword.`. STart angle asks `Specify start angle <0.0>:` (a coordinate its
first number too, p230, a click as the angle's, d06), the profile turned there first, and the angle again without Reverse (r01);
Reverse turns the axis round and asks it again (r03); EXpression EXTRUDE's, Enter there asking the
angle again (p225). `<360>` and `<0.0>` never change (p223, r02). LASTPOINT: each axis point sets
it; the angle prompt opening puts it on the axis across the first profile's perimeter centroid (p151's
L `0,5.357142857142857,0`), where a typed angle or point leaves it (p119–p125). DELOBJ as EXTRUDE's
(r09). Each profile a solid of the current layer and properties, each face of a region one (p332;
its angle's LASTPOINT from the first face, **unverified**: p332's lie level); one undo step, U giving the
profile back (p218, p219).

The object, a 3D solid (file version 47), as ACIS builds it (r01–r06's MPDUMP): a face for each edge
off the axis — a cylinder, a cone or a plane for a segment, a sphere or a torus for an arc, a
revolution for an elliptical arc or a spline —, the profile at its start and its end short of a
turn; collinear segments and arcs of one circle or ellipse merged first, as EXTRUDE's (p331; p309:
two quarter arcs one sphere face); an edge on the axis none, a cone's apex an edge of no length on a
whole turn, a sphere or doughnut turned whole no edge at all (r06), a revolution turned whole its
profile as a seam and the circle the seam's end traces, a vertex there (r04: the ellipse and a
circle r55 at 55,0,0; p308: the spline and three circles). Volume and MASSPROP exact (r01's `8246.6807`, r02's
doughnut, r03's sphere wedge, r06's cylinder round a cone; r04's ellipse to the eleventh digit,
where AutoCAD's own sum strays; p248's region with a hole; ssi/i67's JOIN of a CV spline and a line,
`33908.0074`, and a quarter of it, i71). Its isolines every 360/ISOLINES degrees
from the profile (i3, i5), short of a turn as BOX's partial face (sweeps/d01, d02), a sphere's and
a torus' parallels as theirs, a revolution's (a spline's or an ellipse's) ISOLINES − 3 parts each
way, its seam drawn (d02). LIST: `Solid type = Revolve`, `      Start angle: 30`, `Angle of
revolution: 90` (signed, as given), ` Direction vector: X = 0.0000    Y = 1.0000    Z = 0.0000` in
the UCS (p210; Reverse's `-1.0000`) and its box (es `Ángulo inicial`, `Ángulo de revolución`,
`Vector de dirección`; pt-BR `Ângulo de revolução`, `Vetor de direção`; the box EXTRUDE's words);
the palette's Solid type `Revolve`, `Angle of revolution` and `Axis direction X/Y/Z` (sweeps/d04;
es `Ángulo de revolución`, `Dirección eje X`; ax26res 687, 689), read-only. `'ZOOM` runs at its
prompts; AutoCAD refuses `'ZOOM E` at the angle with the profile outside the view (p215, desktop
d06 c), a regen View does not model (view.md). It snaps and moves as BOX does; ROTATE and MIRROR carry the
Direction vector as a vector, SCALE scales it, unit only as made (p311: ROTATE 30 `-0.5000 0.8660`,
MIRROR about y = 40 `-0.5000 -0.8660`, SCALE 2 `-1.0000 -1.7321`; p333).

**Missing:** an axis off the profile's plane, which AutoCAD turns the profile round into surfaces
this kernel does not hold (r05: 40,0,0 to 40,10,10; p249: Y through a profile at ELEVATION 7),
refused with `Unable to revolve the selected object.` alone; an elliptical arc or a solid's edge as
the Object axis (refused as a closed curve is, **unverified**); SUrface and open profiles
(EXTRUDE's); the jig's angle dragged round the axis (the whole turn is previewed); EXPLODE, which
AutoCAD makes SURFACEs and REGIONs of (p318: two and four for a rectangle turned 90°), refused here
(no surface object); its grips, MPGRIPDATA's the profile at the start angle, a point on the axis and
one at the end angle, a circle turned whole its centre and quadrants (p305), squares on the
profile and a triangle (sweeps/d04), none here; the palette's `Axis position X/Y/Z` (the angle's
base: p305's 0, 2.5, 0; not stored here) and its Angle of revolution edited; a half disc turned
180°, whose isolines AutoCAD draws round the profile plane's normal, a hemisphere's (d02 s180).

### `LOFT` · es `SOLEVACION` · pt-BR `ELEVAR` · fr `LISSAGE` · it `LOFT` · de `ANHEBEN` · ru `ПОСЕЧЕНИЯМ` · pl `WYCIĄGNIĘCIE` · cs `ŠABLONOVÁNÍ` · hu `PÁSZTÁZ`

**Implemented:** LOFT as 2027's console asks it (loft/l01–l31), in every command language:
`Current wire frame density:  ISOLINES=4, Closed profiles creation mode = Solid`, then `Select cross
sections in lofting order or [POint/Join multiple edges/MOde]:` (es `Designe secciones transversales
en orden de solevado o [PUnto/Unir varias aristas/MOdo]`), the set in the order picked, MOde asking
SWEEP's `Closed profiles creation mode [SOlid/SUrface] <Solid>:`; its button, 3D Tools' Modeling
between Revolve and Sweep, runs `^C^C^R_loft;` (acad.cuix ID_Loft2). As each object is found: a
solid or another object LOFT takes no curve of says `Selected cross section is not a valid type.`
(l27), one open where the set's sections are closed, or the other way round, `Cross-section curves
must be all open or all closed.`, each above the count and `n were filtered out` under it; with no
section in the set yet, the newest section a find holds decides (l26: a line drawn after two circles
keeps them out; l32, l33: one drawn before them is kept out; l34). Enter says ` 2 cross sections selected`; with one,
`At least two profiles must be selected.` and the command ends (l04), with none that line alone (l27,
l29). Then `Enter an option [Guides/Path/Cross sections only/Settings] <Cross sections only>:`
(34735; MOde hidden, `Invalid option keyword.` for FOO), Enter or Cross lofting. DELOBJ erases the
sections (3 at first, l01), keeps them (0) or asks, as EXTRUDE's and SWEEP's. One undo step.

The solid, of the current layer and properties (as EXTRUDE's, **unverified** for LOFT), through
closed sections — circles, whole ellipses, polygons of straight sides (a closed polyline, RECTANG's,
POLYGON's, a planar closed 3D polyline, a region of one such loop) — on the kernel's NURBS faces
(`geometry/lofts.ts`, `geometry/nurbsSurfaces.ts`; file version 68). MPDUMP's NurbSurface is ACIS's
fit (a circle in 21 cubic pieces, l02), and MASSPROP the exact surface's to 10⁻¹², which this one is:
with LOFTNORMALS 1 (Smooth Fit) the cubic Hermite through the sections, C1 at each, Bessel's tangents
at chord-length parameters (l05's seam knots 0.19791, 0.78302; l02 5864.3063, l05 6979.2219, l06
6302.3650, l07 5105.0881, l08 6310.6959); two sections joined straight (l03); with 0 (Ruled) each
two straight, a face to each gap, an edge at each section (l23: two cones, 7330.3829). Along each
section its own parameter, linear: a circle's angle, an ellipse's (l12: 3885.5827), a polygon's sides
one to one. The first section starts where it does (a circle at its OCS's X, an ellipse at its major
axis, a polygon at its first corner: l19), each other one, with LOFTPARAM's no twist, where its centre
sees the first's start (l12, l19), a polygon at the turn of its corners nearest the last one's (l11,
l21: turned 60° matches as turned −30°, 1910.6836); each runs the first's way round (align direction).
Simplify makes coaxial similar sections a cone or a cylinder (l01's 3665.1914, l25's 15707.9633) and
coplanar sides planes (l13: 2750). LIST: `Solid type = Loft`, `   Cross sections: 2`, `       Path
curve: 0`, `     Guide curves: 0` and its box (es `Tipo de sólido = Solevado`, `Secciones
transversales`, `Curva de trayectoria`, `Curvas guía`). The palette's Solid type `Loft`. The
variables, saved in the drawing (l28, l31): LOFTNORMALS (0–6, 1 at first), LOFTANG1 and LOFTANG2
(90 at first, brought into a turn: 360 is 0, −10 is 350), LOFTMAG1 and LOFTMAG2 (0, not negative:
`Cannot set LOFTMAG1 to that value.`, l34), LOFTPARAM (0–31, 7 at first: `Requires an integer between 0
and 31.`).

POint (loft/l35–l50, l64–l66, 12/12/2026), in every command language: `Specify loft start point:` while the
set holds no section, else `Specify loft end point:`, which closes the set (no space before the
answer; FOO `Invalid point.`). The point counts as a section (` 2 cross sections selected`, LIST's
`Cross sections: 2`; a start point and nothing more, ` 1 cross sections selected` and `At least two
profiles must be selected.`, l38); after a start point an open curve is filtered out with `Point may
only be used with closed cross sections.` above the count (l38); an end point with only open curves,
or with no section (two points), says that line or `At least one cross section must be a curve.`
after its answer, after the count and before `The selected entities are not valid.` (l39, l40: the
preview failing each time). With a point the option prompt is `Enter an option [Guides/Path/Cross
sections only/Settings/COntinuity/Bulge magnitude] <Cross sections only>:`: COntinuity asks `Enter
loft start continuity [G0/G1] <G1>:` (FOO `Invalid option keyword.`) with a start point, then the
end's with an end point; Bulge magnitude `Enter loft start bulge magnitude <0.5000>:`, a distance (two points, `Value
must be positive.` below 0, 0 taken, `Requires numeric distance or two points.`); both back at the
option prompt, each answer the next one's default, and both G1 and 0.5 again at the next LOFT (l35,
r1). The solid, a point and one closed section, either end (exact; MASSPROP is ACIS's fit of a circle,
5e-5 under: l42 641.4406 where the surface holds 641.4085): with G0, a bulge of 0 or Ruled (LOFTNORMALS
0) straight, a cone where the point lies on a circle's or an ellipse's axis (l41, l48: 523.5988), a
NURBS off it (l47, ACIS's ExternalSurface, the same volume), planes to a polygon (2000/3); with G1 the
side leaves the point square to the section's normal, the parabola whose middle row is the point plus
half the bulge times the section point's offset from its centre for a circle or an ellipse (l42, l46,
l64, a tilted circle l50), and the bulge times the section point projected on the point's plane, from
the point, for a polygon (l43: 1000, l44: an irregular quadrilateral over a point inside it, 560, ten
times its area). DELOBJ erases the sections. With LOFTPARAM's Close (8) set, `Point may not be used
as cross section when closed option is set.` (acdb26res 9380): after a start point's answer, and
for each section found after it, filtered out (l154); after an end point's answer, after the count
and at Enter before the last line (l155).

Path (loft/l69–l112, 13/12/2026), in every command language: `Select path profile:` (33767, no space
before the answer), a single object's pick: a section is refused, `Cross-section profile may not be
selected as path profile.` (33745), and what is no curve, `Selected path curve is not a valid type.`
(a solid, l69, l109), each ending the command; FOO is `*Invalid selection*` and its modes, asked
again; Enter ends LOFT, nothing made (l95–l97). The path takes a line, an arc, an elliptical arc or
a spline, a polyline or 3D polyline of one segment, in a plane (`geometry/pathLofts.ts`). Each
section sits where the path crosses its plane, its station in the path's own parameter (an arc's
angle, an elliptical arc's eccentric angle, l108, a spline's knots, l86, not the length); the solid
runs from the first station to the last, whatever the path does past them (l75) and whichever way
it was drawn (l105). The path's frame (SWEEP's, round its plane) carries each section back to the
path's start, where they are matched from the last: an ellipse where its centre sees the last's
start (l85; the seam is the last section's start, l104), a polygon at the turn of its corners nearest
the next one's (l100); between them each point moves by the quintic Hermite in the station, at a
section inside the slope of the chord between its neighbours and the bend `(s_k − s_{k−1}) / (t_{k+1}
− t_{k−1})` of the chords' slopes, at the ends the chord's slope and none (l73, l78–l84, l94: their
Gram matrix exact, l83's 4610.571276092334 to the last digit), two sections straight (l71's radius
linear along the arc, 5757.269233968793). An offset or a tilted section is carried in the frame (l87,
l88, l89), a point at the path's end is a section of no size, moved straight, COntinuity and Bulge
magnitude playing no part (l102: 250π²/3). LOFTNORMALS' Ruled changes nothing (l90). The face is the
kernel's `pathLoft` (file version 71), ACIS's NurbSurface exact to 10⁻¹⁵ against Brep.GetVolume
(l70's quarter torus 250π²); along a line it is a NURBS, the quintic still (l92: 2946.32431021212,
where without the path the cubic gives 3129.0263). It unites, subtracts and slices as the other swept
faces (l110: 4908.875390590212 less a box, l111, l112, MPDUMP's Brep; MASSPROP's fit differs in the
sixth figure there). A path short of a section's plane says `Modeling Operation Error:`, `Error Code
Number is 114024` twice before the last line (l77), sections out of the path's order 114026 (l107).
LIST's `Path curve: 1`. DELOBJ 2 and 3 erase the path too, 1 keeps it (l98).

Guides (loft/l113–l147, 13/12/2026), in every command language: `Select guide profiles or [Join
multiple edges]:` (33618, no space before the answer; its Join another word than the sections'
prompt's in Spanish, German, Russian, Polish, Czech and Hungarian, l116's trace), a set. What is
no curve is filtered out as it is found, `Selected guide curve is not a valid type.` run into the
count's line with no break (`…type.1 found`, then `1 was filtered out`: l126, in each language). A
guide the loft cannot take says ACIS's code above the count as it is found and again at Enter,
before `The selected entities are not valid.`: a closed curve 114083 (l127), one missing a section
114036 (l115, l131, l132), a polyline with a corner 114037 (l135), one leaving the sections along
their plane 114011 (l136); a section as a guide 114083 as found, and at Enter only
`Cross-section profile may not be selected as guide profile.` (33744, l116). FOO lists the modes;
Enter with none ends LOFT (l117). A guide may run past the sections, and either way (l124, l125).
One guide through sections that are one shape moved — each the first moved by where the guide
meets it less where it meets the first: circles, ellipses, polygons — carries the first along it
unturned, each point running a copy of the guide (`geometry/guideLofts.ts`): Brep.GetVolume
Cavalieri's to the last digit (l118 2000π along an arc off the middle, l119 1200π, l120 8000, l121
three circles along a spline, l122 circles set off each other, l123 an elliptical arc, l145 a
spline out of a plane), and GetSurfaceArea each side's edge carried along the guide (l118
1913.680537605896, l120 2418.705637003509, l123 1897.143891750729, l147 2409.3663252354218, all to
1e-8). A circle or an ellipse starts at the guide, whose copy is an edge (l118: two vertices); a
polygon keeps its corners, even where the guide meets a side between them (l147). The face is the
kernel's general sweep with a frame that never turns (file version 72), so booleans, SLICE, the
mesh, Hidden and its isolines read it as SWEEP's — ACIS's lines on the desktop, max(1, ISOLINES −
3) parts each way, the seam among them round (none at 1 or 2, at 8 five round and four across, at
20 sixteen across, 13/12/2026). LOFTNORMALS 2 to 6 change nothing there (l143); Ruled lofts through
the sections as if no guide were given, saying no code even for one short of a section (l142: a
cylinder straight up; l144: the cone between unequal circles; l148). LIST's `Guide curves: n` (l128); DELOBJ 2 and 3 erase the guides too, 1 keeps
them (l129, l130, l146).

Settings (desktop loft/d01, 13/12/2026) shows the Loft Settings dialog, as the desktop's does (the
console asks the options again, l153), in every language: Surface control at cross sections —
Ruled, Smooth Fit with each end's continuity (G0, G1, G2) and bulge magnitude, Normal to with its
list (Start cross section, End cross section, Start and End cross sections, All cross sections),
Draft angles with each end's angle and magnitude — and Close surface or solid with Periodic
(smooth ends) under it (acadres 33662, 33771–33774). It opens on LOFTNORMALS (3: Normal to, End
cross section; off Normal to the list shows All cross sections), LOFTANG1 and LOFTANG2, LOFTMAG1
and LOFTMAG2, LOFTPARAM's Close and Periodic, Close unticked and greyed where it cannot be chosen
and lofting open there (desktop d03: LOFTPARAM 15 with two circles 3665.19, under Normal to 3354.5,
LOFTPARAM 7's; with three under Smooth Fit ticked, 4544.52 closed); each choice's fields take input only while it is
chosen; Smooth Fit's lists and bulges are greyed at G0 and 0 at an end with no point, and at a point
open on the run's COntinuity and Bulge magnitude, its bulge greyed at G0 (desktop d02: an end point
answered G0 and 0.7 opens on G0 and a greyed 0.7, a start point on G1 and 0.5); Close only with
three or more sections, a point counting (d02), and under Ruled or Smooth Fit,
Periodic only under Close with Smooth Fit, ticked as Close is. An angle field negative or no
number says `Invalid draft angle, please enter a new angle.` (9020) as it loses focus, a
magnitude `Invalid magnitude, please enter a valid value.` (9018); an angle past a turn is brought
into it (400 shows 40) and shown at AUPREC (0.5 shows 1). OK lofts through the sections with what
it holds and ends LOFT, DELOBJ as ever, **writing no variable**: Normal to the start made
LOFTNORMALS 2's 5069.8203 with LOFTNORMALS still 1, draft angles 30 and 60 with magnitudes 1 and 2
the console's 3813.5219 with LOFTANG1 and LOFTMAG1 untouched, and the next dialog opens on the
variables again. Cancel and Escape ask the options again. G2 at a point lofts as G1 (d02:
2565.762225594191 and the same area either way); Close with a point says `Point may not be used as
cross section when closed option is set.` (acdb26res 9380) twice, then the last line (d02), and so
with a point at each end, which LOFT counts as four sections, its preview failing first with
`Modeling Operation Error:` and `Error Code Number is 114066` (d03). What the
kernel does not build — Normal to, Draft angles, Close — says the last line, as the variables do.

**Missing:** sections of different kinds or corner counts — a rectangle and a circle (l03, l09, l16–l18),
a square and a pentagon (l10). Measured on 2027 (12/12/2026, l51–l58 and ~100 scratch probes like
them, MPDUMP to a file): between a straight side and an arc each point is at the same fraction of
the side's length and the arc's angle, joined straight with two sections (l03's volume, 1481.9385850,
to 1e-9) — a surface no NURBS holds exactly, so it needs one of its own in the kernel; each section is
read in its own frame (a corner's angle about the centroid of the polygon's sides, weighted by
length, not of its area nor of its corners: an irregular quadrilateral matches it to 0.001°, l163;
an angle about the circle's centre: a circle off the rectangle's centre matches the same, l58),
whatever the height, the order of the two sections or the way either runs (l169); the circle's start
(its OCS X; an ellipse's major axis) and its radius decide between two matchings. Where ACIS splits the
circle is read exactly off the B-rep's vertices, one on the circle per corner (MPDUMP). Either every
corner at its own angle (the "seen" one), but a corner within 36° of the
start corner's (a tenth of a turn: 20 × 6.49 matches it so, 20 × 6.5 not, l52, l53), placed between
its neighbours by length (l09's 7.92°); or every corner spaced by the sides' lengths from an anchor,
the corner seen nearest the circle's start, put on the step of 3.6° from the start (a hundredth of a
turn) nearest its own angle (l51: 230.4°, 302.4°…; ~360 probes of a 20 × 30 rectangle, 14/12/2026,
each anchor so, but one where the start lies 0.25° nearer the other corner, l165). Which one is not
pinned: the spaced one only near the bisector of two corners' angles (a 20 × 30 rectangle, within
7.5° of its long side's middle and 3° of its short side's; an irregular quadrilateral one start in
180, l164), and there it alternates with the seen one every 0.25–1° of the circle's start (l56: 2°
spaced, l57: 3° seen), with the radius (2° spaced at radius 2 to 8, seen at 1 and 15, l166–l168)
and between 20 × 22.5 and 20 × 22.8 (l54, l55); regular triangles, pentagons and hexagons round a
circle are seen at every start tried (l170). No measure tried (angular, positional, normalised,
ruled area, on 100 samples; the sum, square or maximum of the distances of each matching, l163–l170)
chooses as ACIS does, nor picks its anchor. A square and a pentagon (l10, l171: 1837.7740284737683):
each of the square's corners to the pentagon's nearest in angle (45° to 18°, 135° to 162°), the fifth
corner (90°) to a vertex ACIS adds on the square's side where it is seen at the same angle; one
probe, no rule. Three or more sections smooth whose
corresponding points lie unequally far apart (l14: 0.63747; the centres' distance gives 0.6484, the
mean 0.63546, the mean of each column's chord parameter 0.6368, Piegl and Tiller's average over
ACIS's own control net 0.6365, arc length 0.6433; three copies turned about an axis, l59, agree with
all). A closed spline (l20: matched by its own parameter, its start seen from a centre within 0.001°
of its points' mean, not pinned; with a circle, the same surface no NURBS holds), a polyline with
arcs, a 3D polyline off a plane (l27, lofted by AutoCAD), a region with holes; open sections, which
AutoCAD lofts into a surface, SUrface (no surfaces here). A point beside two or more sections, or a
point at each end (l37, l45, l65): ACIS's MASSPROP is no Hermite through its own columns there (l45:
its column through the start, Bessel's spaced by chord, turned round makes 4375.25, MASSPROP 4316.26;
l65 0.19 %, l37 0.52 % off), so refused; a point in its section's plane, where AutoCAD makes a solid
of no volume (l49), refused. Join multiple edges, which asks `Select edges that are to be joined
into a single cross section:` and, in the console, refuses lines whatever their order, closed or
open, picked one by one or in a window: `The selected edges do not meet end-to-end to form a single
cross section`, the prompt again, Enter back at the sections' (l67, l68); a solid picked whole is
`Selected cross section is not a valid type.` at its Enter (l149). It joins the edges of a solid
picked in SUbobject (the console's typed `_SU`, as Ctrl's pick on the desktop), each `1 found, n
total` (l150), and the loft through them is a LOFTEDSURFACE, never a solid, even in MOde SOlid
and from a cylinder's one closed edge (l150, l152): an associative procedural surface tied to the
edges, whose option prompt offers COntinuity and Bulge magnitude (the continuity with the solid's
faces). There are no surfaces here, so Join stays refused; so are edges picked in SUbobject at the
sections' prompt (l151: `Cannot loft an object of this type.` and the last line run into `1
found`, `1 was filtered out`), and Join at Guides' prompt (not probed). Along a path (l69–l112):
a polyline of several segments, whose stations ACIS reads on a fit of its own (l101: Brep.GetVolume
2635.2059, MASSPROP 2635.1580; neither the vertices' parameter, the length nor the chords), and a
spline-fit polyline; a path out of a plane (l99: ellipses at a 3D spline's ends, 2621.7698 where the
rotation-minimizing frame makes 2634.4849, as if the end turned 5° back, and Frenet's turns 168°);
a plane the path crosses twice, as a closed path's (a circle, a whole ellipse, a closed spline:
**unverified**) crosses a section's through its centre; a section wider than the path's bend, whose
side folds over itself (AutoCAD makes a solid there, l108's first run: MASSPROP and Brep.GetVolume
apart); a point beside two or more sections (only one probed, l102); LOFTNORMALS 2–6 with it (l106: Normal to the start 5924.0847, all
6 5743.0452, against 5757.2692 smooth), a point off the path's ends — each refused with the last
line; the desktop's pick of it (the preview AutoCAD keeps showing while it asks, l69's
`ACSH_LOFT_CLASS` erased at the end; **unverified** what the cursor shows). Guides (l113–l147) past one guide through one shape moved, each
refused with the last line at Enter: sections of different sizes or shapes, where the guide still
carries each level — S(u, v) = G(v) + R(u, v), v the guide's own parameter, R the same whatever the
guide's shape or plane (l137, l138, l159: an arc bulging sideways) — and similar circles or
ellipses keep each level in a plane through G(v) parallel to theirs. ACIS's NurbSurface there is a
bicubic Hermite fit, exact at its knots (MASSPROP and Brep.GetVolume are the fit's, which leaves the
circle by 6.6e-4 between them, SPAresfit's 1e-3), and at its knots R is exactly, along the
section's normal at the guide, r0 + (r1 − r0)(3v² − 2v³), and along its tangent there r0 + (r1 −
r0)(3v² − 2v³ + m(v − 3v² + 2v³)), times each point's offset from the guide's point; m is one
function of the section's parameter u from the guide alone — the same for circles 10 → 5, 8, 2, 5
→ 10, heights 5 to 40 and ellipses at the same u (l156–l158, l160, l161): 1 at the guide, falling
at 3 a unit of u, 1/2 opposite with no slope, 0.910168 at u = 0.032805, 0.776213 at 0.096263,
0.579402 at 0.262730, 0.527507 at 0.356301, 0.500815 at 0.474869. No closed form found (1/(1 +
sin πu) is 0.5 % off; cosine series, polynomials, powers, exponentials not to 1e-3), so not built.
A straight guide is no such law: the ruled loft between the points it meets (l139's cone, l162 a
twisted one). A polygon's levels leave the plane, another law (l141: the corner beside the guide's
0.42 below the guide's level at v = 0.506, the far one 0.89), and it bends at every corner, the
opposite one running the guide mirrored across the sections' middle and backwards; guides meeting
like sections at points that do not correspond (l134: AutoCAD lofts 4503.8069); several guides,
blended in Gordon's form: l140's arc among three straight guides moves each point along its own
bulge only (X, none across), by a weight 1 at it and 0 at the others that runs past them (−0.064
near 115° and 235°) and changes by 0.5 % with the height, so neither local nor a product of u and
v; no rule tried matches its slopes (−1.944 a unit of ACIS's parameter at the neighbouring guide,
where the finite difference gives −2 and Bessel's −1.824; l114's four bulges 8947.0812, l140
6878.7691); a polyline of several pieces running smooth,
a spline-fit one; POint or Close with a guide (not probed); Join multiple edges at this prompt
(**unverified**, as the sections'); the preview, which the desktop keeps without the guides while
it asks and turns into the guided one, the guide highlighted, once one is picked (13/12/2026).
LOFTNORMALS 2–6, or the dialog's Normal to and Draft angles (the loft refused): Normal to puts the tangent along the
normal at twice the centres' distance (l60: 40 for 20, 41.7612 for 20.8806), and leaves the other end
by a law not pinned (l60: −10.3078 along the axis where the parabola gives 0); Draft angles take
LOFTANG1 and LOFTANG2 from the section's plane and LOFTMAG1 and LOFTMAG2 as the tangents' lengths
(l62: 3 and 7 exactly), but a magnitude of 0, the default, is ACIS's estimated tangent factor, an
optimisation of the loft's least radius of curvature (l61: 20.6155 coaxial, 20.0 off the axis);
LOFTPARAM's Close and Periodic, through sections turned round an axis whose spacing is l14's law
(l63), and LOFTPARAM without no twist or align direction (each **unverified**) — each saying AutoCAD's
last line of a loft it cannot make, `The selected entities are not valid.` (l30, 33622), and ending;
the preview of the solid AutoCAD shows once a loft can be made (the console adds it as the second
section is found, l45's trace: picking or `_L` then finds the preview), kept behind the Loft
Settings dialog and redrawn as each choice changes (desktop d02: the point's G1 rings and five
lines, G0 the cone's eight), and its grips (desktop, **unverified**); `Closed option requires at
least three cross sections.` (acdb26res 9376), which LOFTPARAM's Close says twice as two closed
sections are found (l155, the preview failing); the dialog's Help (no page
answers it here); its isolines (ACIS's NurbSurface's, split as an extruded spline's, **unverified**);
the palette's Surface rows; the second line AutoCAD says filtering an open curve out of closed ones
when it is the oldest of the find, `Cannot create a solid from open cross sections.` (l32, l34; not
l33, the line between the circles), not reproduced; French's default, which its console writes
`<COUpes uniquement>` beside its list's `cOUpes uniquement` (l01), written here as the list's.

### `SWEEP` · es `BARRIDO` · pt-BR `VARREDURA` · fr `BALAYAGE` · it `SWEEP` · de `SWEEP` · ru `СДВИГ` · pl `SKOS` · cs `TAŽENÍ` · hu `SÖPÖR`

**Implemented:** SWEEP as 2027's console asks it (sweep/s01–s119), in every command language:
EXTRUDE's first line, `Select objects to sweep or [MOde]:` (es `Designe objetos para barrer o [MOdo]`)
sifted as EXTRUDE's set is (s68) and its MOde; its button, 3D Tools' Modeling after Loft, runs `^C^C^R_sweep;` (acad.cuix ID_Sweep2), no MOde answered. Then `Select sweep path or
[Alignment/Base point/Scale/Twist]:` (es `Designe trayectoria de barrido o
[Alineación/PUntobase/Escala/torsióN]`), a single object's pick: `*Invalid selection*` and `Expects a
point or Window/Last/Crossing/BOX/ALL/Fence/WPolygon/CPolygon/Group/Previous/AUto/SUbobject/Object`
for FOO (s02), a pick on nothing AUto's window (s69), Enter ends it, nothing made. The cursor resting
on a path highlights it and previews no solid, in plan or in a 3D view (desktop sweep/d01). Refused
and asked again: the profile itself, `Profile curve may not be selected as path curve.` (s15); a
region, a solid or a text, `The selected path curve is not valid.` (s49–s51); an XLINE or a RAY, `Path object
is not a valid type.` before it (s67, s105; the other objects as a text, **unverified**).
Alignment asks `Align sweep object perpendicular to path before sweep [Yes/No]<Yes>:` (`Invalid option
keyword.` for FOO); Base point `Specify base point:` (`Invalid point.`); Scale `Enter scale factor or
[Reference/Expression]<1.0000>:` (`Requires numeric value or option keyword.`, `Value must be positive
and nonzero.` for 0 and -1: s02), Reference `Specify start reference length <1.0000>:` and `Specify
end reference length <1.0000>:`, a length or two points, the factor the first over the second (s45: 2
then 10 is 0.2000; s46: 10 then 5 is 2; s06's 0.5 for 5 then 10 was that, not a misreading); Twist
`Enter twist angle or allow banking for a non-planar sweep path [Bank/EXpression]<0.0000>:` (`Requires
valid numeric angle, two points, or option keyword.`), its default written as a length (`<45.0000>`),
Bank turning banking on and the default `<Bank>` (pt-BR another sentence then, 29554 against 47537),
an angle turning it off (s06); each answer is this run's default, the next run starts afresh (s69).
Expression's `Enter expression:` as EXTRUDE's. DELOBJ erases the profiles (1) and the path too (2, 3),
keeps both (0), asks `Erase defining objects? [Yes/No] <Yes>:` when negative, -3 too where the help
says it erases a solid's unasked (s52–s54, s71, s72); a profile that made no solid is kept
(s108). One undo step.

Where the profile goes (s13–s44, s55–s70, s137–s177): the path runs from its end nearer the point it
was picked with, in plan, whatever it is — a line (s36–s38, s139, s140: 29,0 and 31,0 on one of 60),
an arc (s141–s144), a polyline of segments or arcs, by its whole ends, not along it nor by the
segment picked (s146–s152: 25,0 on the first of three legs runs from the start, 38,0 from the end;
20,0 on a U from 0,0 to 5,2 from the end; s153–s165), a spline (s156, s157, s165) —; one a mode found (Last, s40–s44) from its end nearer the WCS's origin, a tie
from its start (s23, s39), a window's alike (s102), a fence's from its end nearer where the fence
crosses it (s103); a closed one from where it was
drawn, wherever picked (s60, s61). The profile's base (EXTRUDE's, or Base point's point in its plane:
s16, s17; a point off the plane taken onto it, s106) goes to the path's start, the profile moved rigidly: aligned,
unless it already lies square to the path (its normal along the tangent either way: s25, s27, s29,
s30), its own axes in the UCS's frame go to Z along the tangent T, X along Z × T if T.y ≤ 0, else T × Z
(the UCS's X with T along its Z), Y = T × X (s13, s16–s26, s31–s35, s38, s59; the UCS's, not the
WCS's, s70), but where an arc starts running along −X, X goes along +Y as along +X — whichever way
it turns, run from either end, an ARC or a polyline's (s166–s177) —, where a line leaves it along −Y
(s138): the arc's T.y there is π's sine, not nought; not aligned, it is only moved and swept slanted (s58, s62), a path leaving it along its
plane saying `Path curve is coplanar with or tangent to the plane of the profile curve.` and `Unable to
sweep 1 selected objects.` (s02, s09). Several profiles move as one, from their bases weighed by their
perimeters (s66, two circles; three of different shapes, s107's circle, rectangle and ellipse, were
laid from −6.754, −0.019, which neither their perimeters nor their areas give: **unverified**), the first one's plane setting the turn; a region's
faces each make a solid.

The object, a 3D solid (file version 66) of the current layer and properties (as EXTRUDE's,
**unverified** for SWEEP), as ACIS builds it where its faces are extrusions' and revolutions'
(`geometry/pathSweeps.ts`): along a line, an arc or a circle, or a polyline of segments and arcs, the
profile extruded along each segment and turned round each arc's axis, the path's frame carried on by
turning at each corner round the path's normal (s55: the second leg's X is the first's turned, not the
start's rule again); at a corner the pieces' walls run on until they cross — between two segments on
the bisector plane, whatever the profile, its place or the turn (s04's elliptical edge, s55, s75's
turn of 120°, s76's rectangle laid beside the path, s77), beside an arc on the arc's own surface
(s63: 17.995 where the bisector would leave 17.895), an arc prolonged along its tangent where the
outside needs it (s63, s64) —, a profile laid off the path on the corner's outside filling it as
two segments would, each piece's run cut on the bisector plane (s78's rectangle laid from 7,0,
668.4955592, 480 + 60π: the two runs' L at each corner, not their square; s121's circle laid 3
off, 989.0178216, 208π + 34π²; with the arc turning the corner's way, s123's 714.1592654,
400 + 100π, and s124's 1032.0548507, 184π + 46π²; at a corner other than square **unverified**,
no probe turning so), a circle along an arc meeting a corner leaving the arc's torus and
the corner's cylinder tangent along the profile's circle, an edge of both (s64, 897.7274121 by an
integral of its own, ACIS 897.7274; the same in a frame turned in space: turned about (1, 2, 3)
every 0.1 rad to 3, and 20 random turns within 2.6e-13 of it; ACIS's topology of s64 and s78 **unverified**: MPDUMP did not
load on 30/11/2026, Windows' Application Control blocking the plugin), a profile wholly on the turn's
inside running each point along the path's offset by its distance, the offset segment and arc
trimmed where they cross (s120's rectangle laid from -3,0, 481.9313, and s125's with the arc turning
the corner's way, 419.8038: the area between its sides' trimmed offsets times its height; s127 and
s128, 1 and 4 high, half and double; the circles of s122, s126, s129 and s130 the same rule, exact
here against an integral of its own, 810.9539436, 758.6291299, 202.6688481 and 824.8970399, within
5e-3 of ACIS's fitted surface, and 150 circles so at random all made, within 5e-10 and closed; a triangle's
slanted sides alike, no probe), the segment and the arc
cut by the cylinder of the parabola where the distances from the segment's line and the arc's circle
are equal (2.5 s for s120, 1.1 to 3.7 s for the circles and triangles, against 0.16 s on the
outside); between two arcs the same rule where the first arc's offset grows into the corner
(s131–s136 through the command, each path run back from (60, 20) as its pick asks: s135's rectangle,
421.5763, and s136's, 554.8044, to MASSPROP's last digit; s131's and s132's circles, 713.7750068 and
837.0674941 here, ACIS's fitted surface 1e-4 and 1.5e-3 off; s133 864.9666, s134 746.5313, the
profile on the outside; s159, s182, s183, s188, s190), the arcs cut by the cylinder of the conic where
the distances from their circles' offsets are equal, an ellipse or a hyperbola with their centres
for foci, the centres' perpendicular bisector where both radii are equal and grow alike (s132, s136),
exact as a rational quadratic Bézier (0.7 to 1.5 s); where the first arc's offset shrinks into
the corner and the second's grows, along a path of those two arcs alone, AutoCAD's own cut: the first
piece alone, less the second's hole, what lies towards the second arc's centre from its inner wall
within its angles, nothing else of the second piece but that wall (s178's MPDUMP: the two tori and
the start's cap; s158 77.8282, s178 322.2290, s179 169.3996, s187 77.6092 by the command, here
77.8275932, 322.2257390, 169.3995704 and 77.6072295, exact against an integral of that region by
sections, ACIS's tori 2e-3 off and MPDUMP's 322.2257117), a convex profile — a polygon, a whole
circle or ellipse — whose inner side at its top and bottom comes no further out than its outer side
there, and whose end at the corner lies in the hole —, and faces of one surface merge (s55: one top across both legs, 8
faces); a closed path has no caps (s56, s57, s60). Volume and MASSPROP exact (s01's 4712.3890, s03's torus
789.5684, s04's 2261.9467, s14's 570.0046, s55's 638.3158, s56's 1010.6008, s57's 4523.8934, s59's
339.4113, s60's 1273.2632, s63's 569.5636, s75's 2261.9467, s76's 720).

Along a 3D polyline its legs run as a planar polyline's, extruded and mitred, the frame turned at
each corner round the corner's normal (s79: the end face to 10⁻⁴, 564.2882). Along a spline, an
ellipse or an elliptical arc, a chain of segments and arcs tangent to each other, or with a Scale or
a Twist, the profile is carried by the general sweep (`geometry/railSweeps.ts`), exact where ACIS
fits NurbSurfaces (ssi/i70: a JOIN of a CV spline and a line along a CV spline, its centroid on the
path, `58313.8574`, the area times the path's length): its frame turns round the path's plane, and along a curve in space it is
rotation-minimizing (s83: the end face within 10⁻⁴; s87: a circle's volume its area times the
length, 1043.9232), the start's rule above read with the tangent in space too (s83). Scale and
Twist run linearly in the path's own parameter — a spline's knots, an ellipse's angle (s91's CV
spline: 0.777 of both at x = 35, half its length; s99: −50.9° of −90° at t = 60° of 106.1°) —, along
a chain by its length (s92: 35° of 90° where a segment of 10 meets its arc of 15.708), the scale
about the path, the twist right-handed about the tangent and on past a turn (s94: 720° has turned a
quarter at an eighth); along a path with a corner either is refused, as AutoCAD refuses it (s89,
s90: `Unable to sweep 1 selected objects.`). Round a closed ellipse or a closed planar spline there
are no caps (s95). A profile not aligned along an arc turns with it (s110: 139.5773). A side a straight stretch of the profile sweeps flat (a rectangle's top and bottom along a path in a plane) is a plane face, as ACIS makes it a Plane (ssi/i33: its walls NurbSurfaces), measured along its edges' exact trajectories; so it unites with a face it lies on. A profile
laid past the path's centre of curvature, which would fold the sweep over itself, is refused. Bank
along a 3D polyline changes nothing (s80: one volume and end face, LIST `Bank: On`). Volumes: s05's
spline 1221.8823671, 4π times its length 97.2343093, as ACIS's B-rep (MPDUMP 1221.8823671, ssi/i14;
MASSPROP 1221.8824), LIST rounding its own reckoning of the length to 97.2344 (s114: AutoCAD's
spline, our knots and control points; LIST says 97.2343 here); s83's 664.2850 (ACIS 664.2852), s91's 100.3505, s92's 205.6406, s93's 140 (ACIS
139.841), s95's 1217.4863, s96's 239.7372. LIST: `Solid type = Sweep`, `     Sweep length: 60.0000`
(0 along a closed path: s56, s57), ` Profile rotation: 0`, ` Scale along path: 1.0000`, ` Twist along
path: 0`, `             Bank: Off` (Off along a planar path whatever was asked, s66; On along a 3D polyline
when asked, s80) and its box (es `Longitud de barrido`, `Rotación de perfil`, `Escala de
trayectoria`, `Torsión de trayectoria`, `Peralte: DES`; `On` as each console writes it, s111: es
`ACT`, pt-BR `Ativado`, fr `Actif`, it `On`, de `Ein`, ru `Вкл`, pl `Włącz`, cs `Ano`, hu `Be`), the
twist round a turn (s93: 720 lists `0`; s99: −90 `270`). The palette's Geometry, read-only, in the desktop's order and words
(d01; AcOpmExtRes 463, 398, 339–342): Solid type `Sweep`, `Profile rotation` `0`, `Bank` `No`,
`Twist along path` `0`, `Scale along path` `1`, `Length` `60`, the figures with no trailing zeros
(where LUPREC is 4) and no degree sign. It snaps, moves, turns, scales and mirrors as REVOLVE's does,
its history kept (a length scaled with it, **unverified**).

**Missing:** the corner between two arcs reached through an offset shrinking into it where the
second's shrinks too (s185: both pieces kept, each less what lies past the other's outer wall within
the other's angles, `Brep.GetVolume` 90.8371223 where MASSPROP's 90.8398 is ACIS's own measure, but
of 47 random such corners whose pieces cross AutoCAD keeps that in 22, and else the first piece up to
the second's outer wall alone or a general surface swept round the corner, by no rule found), or with more
pieces than those two arcs, or a profile not convex, leaning across itself or whose end at the corner
does not lie in the second piece's hole (each **unverified** in AutoCAD), refused here with `Unable to
sweep 1 selected objects.`; the tie of a level tangent along a spline, an ellipse or an arc out of
the XY plane (**unverified**: probed on arcs in it); a spline-fit polyline as the path, 2D or 3D, along which AutoCAD measures its frame's
chords (s113: `Sweep length` 69.4920, its eight) but sweeps a volume, 867.8850, that neither those
chords mitred nor the spline itself give (873.27): what ACIS runs it along is not known; a helix (no
HELIX here; the console hangs at its height prompt); Bank along a curve in space, which ACIS runs by
a law no probe pinned (s84, s86, s88: the end face as without it, the volume 0.014 % more, the
middle's section tilted some 1.4°); a Scale other than 1 or a Twist short of whole turns along a
closed path, a closed curve in space (whose rotation-minimizing frame comes back turned), a spline
that turns a corner inside (a CV spline of degree 1, a knot repeated as often as its degree) or at a
closed one's seam (each **unverified** in AutoCAD); a profile that at some height along a corner
beside an arc reaches the turn's inside without reaching the path — wholly on the inside but with a
spline in it, a ring —, and between two arcs a corner sharper than some 145° where the ellipse's
stretch ends short of what a piece loses, and two arcs whose offsets cross again within both, the
pieces overlapping (AutoCAD unprobed): of 600 random corners 461 made, each within 1.2e-10 of its
integral, 139 refused; the spline wholly on the inside, which AutoCAD sweeps by the rule of the
rectangle and the circle (s194 beside an arc, s195 and s196 between two arcs: Brep.GetVolume
653.2676118, 571.6443804 and 751.0471732 against the rule's 653.2676111, 571.6443843 and
751.0471722, ACIS's fit; MASSPROP 653.2615, 571.6518 and 751.0488), refused at once here: made by
the kernel, of 294 random splines and rational circles 162 came out, 12 up to 2.4e-9 off (the
pieces' marched edges), and the rest were refused after 3 to 70 s, beside an arc that runs on
tangent into a segment every time (no spline's revolution and extrusion are joined where they meet
tangent, as at any such join, where a smooth path then falls to the general sweep); each
refused with `Unable to sweep 1 selected objects.`, as AutoCAD refuses what it cannot sweep; some
boxes with faces both in the plane where such a corner's torus and cylinder meet tangent and in the
path's own (s64's with one at 39.25, 0, 0), which the booleans refuse (`1 boolean operation(s)
failed.`); its isolines (ACIS's NurbSurface's, split as an extruded spline's both ways,
**unverified**: none seen on the desktop) and Hidden's outline of it, some 0.6 s a solid to trace;
SUrface and the open profiles AutoCAD makes a surface of (s68 keeps the line: EXTRUDE's), refused and
sifted out; a solid's edge or face as the profile or the path (Ctrl+click); its grips (d01, MPGRIPDATA):
the profile's at the path's start — a rectangle's corners and midpoints — and the path's own (a line's
ends and middle), the path drawn thin when the solid is selected, none here; the palette's Profile
rotation, Twist along path and Scale along path edited (white there; Bank and Length grey); EXPLODE
(EXTRUDE's surfaces); Expression's parameters and functions (arithmetic only).

### `PRESSPULL` · es `PRESIONARTIRAR` / `PULSARTIRAR` · pt-BR `PRESSIONARPUXAR` · fr `APPTIRER` · it `PREMTRASC` · de `KLICKZIEHEN` · ru `ВЫДАВГРАНЬ` · pl `NACIŚNIJCIĄG` · cs `TLAČTÁHNI` · hu `TOLHÚZ`

**Implemented:** PRESSPULL on a closed object, an area its objects bound, or a planar face of a
solid (`PRESSPULL (Command)`, `To Work With Pressing or Pulling Bounded Areas or Objects`, `To Work
with Pressing or Pulling 3D Solid Faces`), worded by 2027's tables (31244, 53916, 67, 292, 26301,
55300, 11379): `Select object or bounded area:` (es `Seleccione un objeto o un área delimitada`,
pt-BR `Selecione o objeto ou área delimitada`), its answer against the colon in each language
(presspull/p01, sweeps/p263), until Enter — a click on a circle, an ellipse, a closed polyline or
spline or a region, or inside an area the objects in plan bound (HATCH's boundary, its islands
holes), extruded into a solid along its normal (the UCS's Z for an area), of the current layer and
properties, its objects kept — an area (inside a closed object or objects) first saying `1 loop
extracted.` and `1 Region created.` (desktop sweeps/d08 b, c) — after `Specify extrusion height or
[Multiple]:`, written bare and again with its answer against the colon (p164's trace: a distance
prompt, then a point prompt; d08) (es `Precise altura
de extrusión o [Múltiple]`, pt-BR `Especifique a altura da extrusão ou [Múltiplos]`), then
`1 extrusion(s) created` (sweeps/p164, p160: the object kept, `(sslength (ssget "X"))` 2); a click on
a planar face of a solid, the one nearest the viewer under it (after a closed object, before an
area), extrudes the face, its neighbours left as they were, the same prompt then `1 extrusion(s)
created`; Ctrl+click offsets the face, its neighbours carried on to meet it, `Specify offset
distance or [Multiple]:` with the answer against the colon (es `Especifique la distancia de desfase
o [Múltiple]:`, pt-BR `Especifique a distância de deslocamento ou [Múltiplos]:`), then `1 face(s)
offset` (desktop, a box seen from (-1.3, -2.2, 1.6)). A face's height is how far along its outward
normal the cursor stands where that normal is drawn, or typed, negative pressing in; extruded, the
face's prism is added or taken out (solidedit/e01: a box's top to 1200 or 700; e02: beside a slope
it rises square, a new side, 950); offset, sloping planes beside it run on (e02: 960, six faces)
and a cylinder or an extrusion square to it grows (e03: 1021.0176; a drilled box's top pressed 3,
612.0354), a piece of one a boolean cut too, its side's range along the axis moved at the end its
moved ring bounds (before 2026-12-16 the nearer end: a piece's foot pushed down left its side off
its range, its isolines and Hidden's silhouettes lost, a tapered tip up to 3.4e-9 off), the kernel's (`geometry/solidEdits.ts`). Ctrl held lights the face a click would take;
the faces taken glow as selected, the whole solid for an offset. The solid keeps its object and
loses what made it (LIST: `History = None`, no Solid type). Multiple, at either prompt, takes
several clicks before one height, several faces of one solid among them, and is taken again
(sweeps/p262); Enter after it with nothing taken asks again (sweeps/p257); a pick taken says `1
selected, 1 total` and the prompt becomes `Select object:` (es `Designe objeto:`), a face after an
object or an area `1 filtered, 1 total`, not taken, and a pick on nothing nothing (d07 d, d08 f).
FOO says `2D point or option keyword required.`; a bare number or a typed point `Click a face,
curve, or inside a bounded area` (d07: AutoCAD reads it from the cursor, where it lands on
nothing). The solid an object or an area makes is EXTRUDE's (`Solid type =
Extrusion`). The whole run is one undo step, `PRESSPULL` (desktop); U after a run that made nothing
names it too (sweeps/p260). A preselection is dropped (sweeps/p261); `'PRESSPULL` is refused
transparently (sweeps/p256) and `'ZOOM` runs at its prompt (sweeps/p259).
A face's prism meets a SWEEP's, a LOFT's or a torus' faces by the marched meeting (phase 7d): a
LOFT's top pulled 5 is 5864.3063 + 500π, pressed in 5 the loft below 35, 4626.5883217 (its
meridian's integral; AutoCAD's own **unverified**).

**Missing:** a SWEEP's flat side, a plane bounded by its trajectories (ssi/i33), refused as the
booleans refuse (UNION's Missing: its prism would follow their fitted splines); a curved face, which AutoCAD offsets too (refused here as no face: `Click a face,
curve, or inside a bounded area`); an offset whose neighbours are cones, spheres, tori or
revolutions (a cone or a cylinder round it, as whole circles, is carried on: SOLIDEDIT's, e03), or
planes and curved faces together, and one the topology cannot take (a face pushed through the one
across it), each leaving the solid as it was, where AutoCAD's message is
**unverified**; Ctrl+Shift+E, IMPLIEDFACE and an imprinted face's area (no IMPRINT here); an open
object, which it extrudes into a surface (no surface object here); the drag's live preview of the
united solid (here a face's prism, or the solid an object makes) and the rollover of a face's solid
without Ctrl (d08 j: an area shows none); LASTPOINT, which AutoCAD moves where it read a typed
point from the cursor (d07); Enter at the height after a refusal, which made an extrusion there
(d08 g, its height unread); the other mixes of Multiple (a face then an object, an area's islands
counted) and Multiple at the height once a pick is taken, **unverified**; and what an area bounded
off the UCS's plane does (no desktop pass of objects).

### `SECTION` / `SEC` · es `SECCION` / `SC` · pt-BR `CORTE` / `SECAO` · fr `COUPE` / `COU` · it `SEZIONE` / `SEZ` · de `QUERSCHNITT` / `QU` · ru `СЕЧЕНИЕ` / `СЕЧ` · pl `PRZEKRÓJ` / `PKR` · cs `PRŮŘEZ` / `PRU` · hu `KMETSZET` / `KM`

**Implemented:** As 2027's console asks it in en, es and pt-BR (section/c01–c09, solid-edits/p104–p179):
a preselection is dropped and the set asked (solid-edits/p131; a click's too, desktop d05-a);
`Select objects:`, whole objects,
what is no solid passed over (c08: a circle), a locked solid counted `1 was on a locked layer.`
(p159); a set with no solid says `No Solids, Surfaces or Meshes selected.` (es `No se ha seleccionado
ningún sólido, superficie o malla.`, pt-BR `Nenhum sólido, superfície ou malha selecionado.`) and
ends (c06, p161), Enter on none `No objects selected.No Solids, Surfaces or Meshes selected.` on one
line as the console prints the two (p131; EDITS-D6). Then `Specify first point on Section plane by
[Object/Zaxis/View/XY/YZ/ZX/3points] <3points>:` (es `Precise primer punto en plano de sección
mediante […] <3puntos>`, pt-BR `Especificar o primeiro ponto no Plano de corte por […] <3pontos>`): a
point there is the first of three; the options and their refusals are SLICE's but Surface (`_S`
refused, p113), Object asking `Select a circle, ellipse, arc, 2D-spline, 2D-polyline:` (22073), its
XY, YZ and ZX the UCS's and Enter's `<0,0,0>` its origin (p151, p177). Each solid the plane cuts gets
a region where it cuts it, in the plane and facing its normal (c01: 100 at Z 5; c03: a cylinder along
its axis 100, askew an ellipse of 84.5900; c05: a drilled box's ring 87.4336; a tilted circle's
plane, p167); a plane holding a face gives that face, facing out of the solid as the face does (c06,
p177: a bottom face's region faces −Z); one it misses says `Sectioning plane does not intersect the
selected solid.` (`… 1 selected solid.`, `… 2 selected solids.` among several, c04, p140), as one
no deeper than 1e-6 inside a cylinder's side does (slice/s14–s26, SLICE's entry). The
regions wear the current layer and properties, not the solid's (c09, p151), made in the set's order,
ALL's newest first (p151, p175); the solids stay. Every point answered sets LASTPOINT as SLICE's
(p120, p135), and so does a click that takes Object's plane (desktop d06); its dashed bands are
SLICE's (d05-b, d05-c). One undo step, `SECTION` (c07, p170). Typed only, as the ribbon offers
SECTIONPLANE in its place.

Across faces no closed form meets the region is bounded by the marched meeting (phase 7d) and its
area exact: a torus askew 120.4580632 (ssi/i08), a SWEEP's tube square to X 20.510998 (i14), a LOFT
askew 85.4521112 (i18), each checked by an integral of its own.

**Deviations:** AREA of AutoCAD's region there is that of its fitted curves: 120.4603, 20.5119 and
85.5216 (i08, i14, i18).

**Missing:** surfaces and meshes; a planar 3D polyline as Object's plane, as SLICE's; what the
booleans refuse, as SLICE's (`1 boolean operation(s) failed.` here); SECTIONPLANE and live
sectioning.

### `BLOCK` / `B` / `BMAKE` / `BMOD` / `ACADBLOCKDIALOG`, `-BLOCK` / `-B` · es `BLOQUE` / `BQ` / `MODBLQ` / `BMAKE` / `BMOD` / `ACADBLOCKDIALOG`, `-BLOQUE` / `-BQ` · pt-BR `BLOCO` / `CB` / `ACADBLOCKDIALOG` / `CRIARB` / `DEFB`, `-BLOCO` / `-CB` · fr `BLOC` / `B` / `ACADBLOCKDIALOG` / `_BMAKE` / `BMOD`, `-BLOC` / `-B` · it `BLOCCO` / `B` / `ACADBLOCKDIALOG` / `BMOD`, `-BLOCCO` / `-B` · de `BLOCK` / `BL` / `ACADBLOCKDIALOG` / `BMAKE` / `BMOD`, `-BLOCK` / `-BL` · ru `БЛОК` / `Б` / `ACADBLOCKDIALOG` / `BMOD` / `СБЛОК`, `-БЛОК` / `-Б` · pl `BLOK` / `B` / `BMOD` / `ODTBLOK` / `TBLOK`, `-BLOK` / `-B` · cs `BLOK` / `B` / `ACADBLOCKDIALOG` / `BVYTVOŘ` / `VYTVOŘB` / `BMOD`, `-BLOK` / `-B` · hu `BLOKK` / `B` / `ACADBLOCKDIALOG` / `BKÉSZÍT`, `-BLOKK` / `-B`

**Implemented:** -BLOCK's command line, which BLOCK asks too (p151, p152; aliases from the 2027
`acad.pgp`): `Current settings: Object conversion=Convert` (es `Parámetros actuales: conversión de
objetos=Convertir`, p01); `Enter block name or [?]:` (spaces typed key by key, `AB CD` whole, as
at `?`'s `Enter block(s) to list`, desktop workspace/d06), where Enter, a name with one of `<>/\":;?*|,=` or a
backquote, `*U1` or over 255 characters says `Invalid block name.` (es `Nombre bloque no válido.`, -BLOCK's
own; INSERT's is `Nombre de bloque no válido.`) and asks again (p100–p111, desktop d09). A name the
table holds, in any case, keeps its spelling and asks `Block "B1" already exists. Redefine it?
[Yes/No] <N>:` (es `El bloque "B1" ya existe. ¿Desea redefinirlo? [Sí/No] <N>:`): No or Enter
ends, another answer says `Yes or No, please.` and asks `Redefine it? [Yes/No] <N>:` (p113–p118);
after the set, `Block "B1" redefined`, and its U writes `Regenerating model.` (p137). A set that
holds the block being redefined, at any depth, is refused with `Block "B1" references itself`,
`Regenerating model.`, `*Invalid*`, and the command ends (p117, p119). `?` asks `Enter block(s) to
list <*>:` (es `Indique bloque(s) a enumerar`), writes `Defined blocks.`, the names it matches
quoted, the table of User Blocks, External References, Dependent Blocks and Unnamed Blocks
(anonymous blocks counted, never named, whatever the pattern), and ends (p104, p105, p156); the
console's `Press ENTER to continue:` is its pager, left out where the history scrolls.
`Specify insertion base point:`: Enter or a word says `Point or option keyword required.` and asks
again (p01, p124, p125); a Z off 0, ELEVATION's too, says `Beware, Z insertion base is not zero.`
(es `Cuidado, la base de inserción de Z no es cero.`, p126, p127). Then `Select objects:` with its
modes and counts; a set selected before the command is counted after the base point and taken
(p132); Enter at an empty set defines an empty block and converts nothing (p131, p139). Convert
mode, layer-0 inheritance on insert; attribute definitions join in pick order (a window or crossing
picks them in reverse order of creation, p307–p309). The reference is converted with their
defaults and ATTEDIT's box opens on it, a field per attribute labelled by its prompt: Enter applies
the values, Escape keeps the defaults — the Edit Attributes dialog the desktop opens whatever ATTDIA
(d00, d01; the console, which shows no dialog, asks nothing, p134, p305). One undo step. An external reference's name ends the command with
`"part" is an Xref. It cannot be redefined.` (20794, 20795; xref/p11, p14), and `?` lists one as `  "part"   Xref: not found`, its
name padded to 31, counted under External References (20833, 20837, 20838; xref/p10)

**Missing:** the base point's Annotative and mOde (Retain/Delete); BLOCK's Block Definition dialog
(d08); ATTREQ 0, which skips the values' dialog; ATTSYNC / ATTREDEF / BATTMAN / BATTORDER
(redefining leaves existing attributes as they were, as AutoCAD does). In a turned UCS AutoCAD
2027 moves the converted objects, its reference landing at the base point turned twice (p155,
desktop d09); here they stay where they were, a deviation (BLOCKS-D14): copying a defect that moves
the user's geometry is no muscle memory. ByBlock: an object drawn ByBlock inside a block takes the
reference's colour, linetype or lineweight in AutoCAD; it is not modelled here (`cad-engine.md`)

### `INSERT` / `I`, `-INSERT` / `-I` · es `INSERT` / `IN`, `-INSERT` / `-IN` · pt-BR `INSERIR` / `I` / `INSERIRURL` / `INSERIRD`, `-INSERIR` / `-I` · fr `INSERER` / `I` / `INSERURL`, `-INSERER` / `-I` · it `INSER` / `IN` / `INSERURL`, `-INSER` / `-IN` · de `EINFÜGE` / `EIN` / `URLEINFÜGEN`, `-EINFÜGE` / `-E` · ru `ВСТАВИТЬ` / `В` / `УРЛВСТАВЬ` / `ДИАЛВСТ`, `-ВСТАВИТЬ` / `-В` · pl `WSTAW` / `W` / `WSTAWURL` / `ODWSTAW`, `-WSTAW` / `-W` · cs `VLOŽ` / `VL` / `VLOŽURL`, `-VLOŽ` / `-VL` · hu `BEILL` / `BE` / `URLBEILL`, `-BEILL` / `-BE`

**Implemented:** INSERT opens the Blocks palette, as 2027's does, and writes nothing more (the
console's `*Insert a block from the Blocks palette` is the console's, p05; desktop d06); the ribbon's
Insert is a gallery of the drawing's blocks instead, a pick running -INSERT as the palette's. A click on a block there runs -INSERT with the block chosen, asking
what the palette's Options leave to ask (by default the point alone, at scale 1 and angle 0;
blocks-palette.md) and writing only the prompt line, and U and REDO name the step `-INSERT` (d06-6,
d06-9). -INSERT's command line
(aliases from the 2027 `acad.pgp` and console, p200, p201; Enter repeats it, `'-INSERT` is refused,
p202): `Enter block name or [?] <B1>:` (spaces typed key by key, `AB CD` whole, desktop
workspace/d06; the last block inserted, or else the last named one
defined — an array's anonymous `*U<n>` neither listed by `?` nor found by name —; names found
case-blind, `b1` inserts B1, p210 —, INSNAME's: per drawing, not saved, so NEW and OPEN forget the
block inserted, rectang/p303; typed as a variable, SETVAR, `Enter new value for INSNAME, or . for
none <"">:`, a name no block has taken and `.` none, a step U takes back, workspace/p216, p218);
Enter with no block to offer says `Invalid block name.` (es `Nombre
de bloque no válido.`) and ends (p217, p238); `?` lists as -BLOCK's does, with -INSERT's table of
User Blocks and Unnamed Blocks, and ends (p02, p208, p238); `Specify insertion point or
[Scale/Rotate]:`, where Enter or a word says `Point or option keyword required.` and asks again
(p02, p216); Scale's `Specify scale factor for XYZ axes <1>:` (uniform, its default written as
`%g`; `Requires numeric distance or two points.`, p205) and Rotate's `Specify rotation angle <0>:`
(`Requires valid numeric angle or two points.`, p207; `45d30'` read, p237), each taking two points
through ` Specify second point:` (p236) and back to the point; every run starts at scale 1 and
angle 0 (p204) (es `Indique nombre de bloque o [?]`, `Especifique un punto de inserción o
[Escala/Girar]` — the console's, p02, p200, over table 20813's `Precise` —, `Precise factor de
escala para ejes XYZ`, `Precise ángulo de rotación`, ` Designe segundo punto`). After the point,
what Scale and Rotate left (p02, p203, p205–p207, p219): `Enter X scale factor, specify opposite
corner, or [Corner/XYZ] <1>:` (the list is part of AutoCAD's message, table 20819; Corner and XYZ
are not built; `FOO` says the console's `X2D corner
point, or option keyword.`, table 26313 with the console's `X`), `Enter Y scale factor <use X scale
factor>:` (`Requires numeric value.`; Enter takes X's, so X −1 then Enter is (−1, −1), p203) and
`Specify rotation angle <0>:` (`Requires valid numeric angle or second point.`; a point gives the
angle from the insertion point, as UseBasePoint does, the ghost turning with the cursor along a
dashed line); Scale skips X and Y, Rotate the rotation, even left at its default (p205–p207). At
Scale, X and Y, `0` says `Value must be nonzero.` and asks again, and a negative factor is taken
(Scale −2 is (−2, −2), p205) (es `Indique factor de escala X, precise esquina opuesta, o [Esquina/XYZ]`, `Xuna
esquina 2D o una opción.`, `Indique factor de escala Y <usar factor de escala X>`, `Requiere un
valor numérico.`, `El valor debe ser diferente de cero.`, `Requiere un ángulo numérico válido o un
segundo punto.`, p219). The reference keeps an X and a Y scale, its Z being |X| (p203, p205); a
negative one reflects it, and unequal ones draw a circle as an ellipse, an arc as an elliptical
arc, and map lines, polylines, splines, ellipses, a dimension's points and a hatch's loops and
pattern. The reference is dragged in as it will be drawn: each object in its own
colour, the attributes showing their defaults, then the values given (desktop d06-7). A hatch
inside a reflected reference draws its pattern reflected (plots p230, p231); EXPLODE keeps its
angle and its lattice through the origin (p227, p228; the scale it takes is the reference's,
**unverified**). The Properties palette files it under Geometry (Position X/Y/Z, Scale X/Y/Z, each
typed but Scale Z, which is |X| here), Misc (Name, read-only, and Rotation) and Attributes (a row
per tag, read-only) (desktop d03-2, d03-3; es `Posición X`, `Escala X`, ax26res 31, 43). Attribute
values at the command line (ATTDIA 0, ATTREQ 1), after the rotation (p303): `Enter attribute values` (es `Indique valores de atributo`), each asked
by its prompt (its tag when it has none) with its default, `Prompt one <def1>:`, `Verify attribute
values` (es `Verificar valores de atributo`) for Verify mode, Preset takes its default, Constant is
drawn from the block; the reference is added once all are given (one undo step, Escape cancels the
whole insertion). An external reference's name ends -INSERT with `** Error: Cannot INSERT an
Xref. Use XREF Attach, instead.` (es with one `*`, 20804; xref/p09, p14), and its `?` leaves xrefs
out (p15), as does the Blocks palette (unverified on the desktop)

**Missing:** Corner and XYZ at the X scale, and a point there, its opposite corner (the box
ignores a click and refuses a typed point); text, an MTEXT, attributes and a polyline's arc
segments under unequal X and Y: AutoCAD maps them (a text stretched, an arc an elliptical one),
here they are drawn at X's size, their point where the map puts it, and the arcs stay arcs between
the mapped vertices; a reference nested in one rotated inside an unequally scaled one drops the
shear AutoCAD shows; a negative X typed at -INSERT draws its text and attributes backwards in
AutoCAD (desktop d02-1), here readable as MIRROR leaves them (MIRRTEXT 0, p332), since no text is
drawn backwards; the Properties palette's Annotative, Block Unit and Unit factor (d03-2); ByBlock
(not modelled, `cad-engine.md`); `Units: Millimeters   Conversion:    1.0000`; a name not in the
drawing (AutoCAD searches for a drawing file, `"FOO.dwg": Can't find file in search path:` …
`*Invalid*`; here `Block "FOO" is not defined.` and the name again); Basepoint, X, Y, Z, Explode
and REpeat at the point; inserting an external drawing + INSUNITS; ATTDIA 1 (the Edit Attributes
dialog at insertion); ATTREQ 0

### `MINSERT` · es `INSERTM` · pt-BR `INSERIRM` · fr `INSERM` · it `INSERM` · de `MEINFÜG` · ru `МВСТАВИТЬ` · pl `WWSTAW` · cs `NVLOŽ` · hu `TBEILL`

**Implemented:** -INSERT's prompts, refusals and INSNAME, which the two share (the block's name,
`?`, the point with Scale and Rotate, the X and Y scales and the rotation: its entry above), then
`Enter number of rows (---) <1>:` and `Enter number of columns (|||) <1>:` (Enter is 1; anything
but a whole number from 1 to 32767 says `Requires an integer between 1 and 32767.` and asks again),
then the distances the counts call for: none for 1 × 1, which makes a plain block reference; with
rows, `Enter distance between rows or specify unit cell (---):` (a number of any sign or 0; a point
asks `Specify opposite corner:` and the cell's width and height, signed, along the UCS's axes, are
the columns' and the rows' spacing, the columns' not asked then; Enter, a word or a word at the
corner say `Requires number or two 2D corner points.` and ask the rows' distance again); with
columns, `Specify distance between columns (|||):` (any number, or two points' distance; Enter or
a word `Requires numeric distance or two points.`); then a block's attribute values, once (consoles
m01–m03, m05, m07; tables 20823–20826; es `Indique número de filas (---) <1>:`, `Indique
distancia entre filas o precise casilla de unidades (---):`, `Designe esquina opuesta:`, `Requiere
un número o dos esquinas 2D.`, and the nine languages of its consoles; names from each console's
`getcname`, no alias in any `acad.pgp`; `'MINSERT` is refused, m05). The ghost is the block as it
will be drawn, the unit cell a rubber rectangle. It makes one object, AutoCAD's MInsert block (a
reference whose block is drawn again in rows and columns, `grid`: the columns along its turned X
axis, the rows along its Y, the spacing in drawing units whatever the scale, m03, m06), one undo
step, its attributes drawn in each cell (m06). SCALE scales its spacing, ROTATE turns the grid
with it, MIRROR negates the X scale and the columns' spacing as AutoCAD's does (m04), STRETCH moves
it when the frame catches its insertion point, COPY copies it whole; EXPLODE says `1 was
minserted.` (es `1 mal insertado.`, 25140, 25141) under its count and leaves it (m04, m05); LIST
adds `# columns`, `column spacing`, `# rows`, `row spacing`, each pair only when there are several,
in each console's words (m07, m08). Picked by any cell, a window takes it only round every cell, a
crossing by one (m05); CEN and QUA snap to each cell, INS to its insertion point (m05). One grip,
at its insertion point (desktop d01, d02). The Properties palette names it `MInsert Block` (es
`InsertM bloque`, ax26res 299), its Geometry's Insertion point X, Y and Z (ax26res 42), and Misc
adds Columns, Column spacing, Rows and Row spacing, each typed (ax26res 266–269; desktop d03);
brought to one row and one column it is still a MInsert block, which EXPLODE still refuses (m10:
its class, not its count, as a DXF's AcDbMInsertBlock of 1 × 1 opens too). The
drawing file keeps it (version 63); a DXF opens and saves it as AutoCAD's INSERT of class
AcDbMInsertBlock (70, 71, 44, 45: DXFIN's and DXFOUT's entries)

**Missing:** Basepoint, X, Y, Z and Corner as -INSERT's Missing say; the `~` that opens the Select
Drawing File dialog; annotative blocks (`Annotative blocks cannot be minsert.`, 22686: there are
none here); what DIMLINEAR finds inside a cell (unprobed: it takes the reference whole); the
attributes' grips, which AutoCAD leaves out too (d01), and their Insertion snaps in the other cells
(unprobed); the palette's Annotative, Block Unit and Unit factor (as INSERT's)

### `ATTDEF` / `ATT` / `DDATTDEF` / `-ATTDEF` / `-ATT` · es `ATRDEF` / `AT` / `-ATRDEF` / `-AT` · pt-BR `DEFATRIB` / `DA` / `DEFATR` / `DEFATRIBD` / `-DEFATRIB` / `-DA` / `-DEFATR` · fr `ATTDEF` / `AT` / `DDATTDEF` / `-ATTDEF` / `-AT` · it `DEFATT` / `DE` / `DDATTDEF` / `-DEFATT` / `-DE` · de `ATTDEF` / `AD` / `DDATTDEF` / `-ATTDEF` / `-ATT` · ru `АТОПР` / `АТ` / `ДИАЛАТОП` / `-АТОПР` / `-АТ` · pl `ATRDEF` / `ATR` / `ODATRDEF` / `-ATRDEF` · cs `ATRDEF` / `AT` / `DDATTDEF` / `DIATRDEF` / `-ATRDEF` / `-AT` · hu `ATTDEF` / `ATT` / `DPATTDEF` / `-ATTDEF` / `-ATT`

**Implemented:** -ATTDEF's command-line sequence for every name (ATTDEF's dialog is not built, as
BLOCK's is not; aliases from the 2027 `acad.pgp`, p300, p301): the modes line on two lines, as
AutoCAD 2027's console prints it (`Current attribute modes:` /
`Invisible=N  Constant=N  Verify=N  Preset=N  Lock position=Y  Annotative=N  Multiple line=N`, then
`Enter an option to change [Invisible/Constant/Verify/Preset/Lock position] <done>:`, es
`Indique una opción para modificar [Invisible/Constante/Verificable/Predefinido/Bloquear posición] <terminado>`;
es `Modos de atributo actuales:` / `Invisible=N  Constante=N … Anotativo=N  línea Múltiple=N`, the
last two always N here; p03) and Invisible / Constant / Verify / Preset / Lock position toggles
(AFLAGS, per session, initially Lock position; typed as a variable, SETVAR, 0 to 63, a step U takes
back, workspace/p213, p218, but Multiple lines' 32, refused: -ATTDEF then asks a multiline
attribute's lines, p224, not built). `Enter attribute tag name:` takes no spaces, as
AutoCAD's: a space ends the tag, typed in the box or at the command line, and what follows answers
the next question (`A B` is tag A and prompt B, p313); `!` is taken (p314), lower case upper-cased,
and only Enter is refused, `Tag cannot be null` (es `El identificador no puede ser nulo`, p315).
`Enter attribute prompt:` (Enter = the tag), `Enter default attribute value:` or, for Constant,
`Enter attribute value:`; there and at INSERT's values a leading `\` escapes only a `\` or a blank
(`\X` stays `\X`, `\\Y` is `\Y`, `\ Z` is ` Z`, p311, p315, p329). Then
`Current text style:  "Standard"  Text height:  2.50  Justify:  Left` (es
`Estilo de texto actual:  "Standard"  Altura del texto: …  Justificar:  SI` after TL, p320; a
fixed-height style's height, text/p321) and TEXT's prompts in TEXT's words and refusals (Justify,
Style, start point, height, rotation). TEXTSIZE, the justification and the rotation are TEXT's,
shared both ways through the drawing (p326, p327). Style's Enter or a name writes the Current line
again, and `?` lists the styles, writes it and asks the start point, as TEXT's (p325). Enter at the
start point places the definition one line below the newest this drawing session defined that is
still in the drawing (its height, rotation, style and justification, p320); with none — U took it
back, NEW or OPEN came since, or only a TEXT was written — it says `Point or option keyword
required.` (after a justification `Invalid point.`, as TEXT's) and asks again (p321, p322, p324).
Style makes the style current (rectang/p313). A loose definition shows its tag, always (ATTMODE
governs references only), has TEXT's grips — one at a Left one's point, a justified one's two
(desktop d03-5, text/d02-1) —, Insertion snap, palette rows and TEXTEDIT / double-click for Tag,
Prompt and Default

**Missing:** 2027's modes prompt lists seven keywords
(`[Invisible/Constant/Verify/Preset/Lock position/Annotative/Multiple lines]`, es
`[…/aNotativo/líneas Múltiples]`, p319); Annotative and Multiple lines (ATTMULTI) are not offered,
nor Multiple lines' `Next line or <done>:` and `Specify location of multiline attribute:` (es
`Siguiente línea o <terminado>:`, `Indique la ubicación del atributo de líneas múltiples:`, p319);
fields, Align/Fit (as TEXT), `?`'s `Enter text style(s) to list <*>:` and its pages (as TEXT,
p325), the Attribute Definition dialog

### `ATTEDIT` / `ATE` / `DDATTE` / `EATTEDIT` · es `ATREDIT` / `ATR` / `DDATTE` / `EDITATR` · pt-BR `EDITARATRIB` / `EAT` / `EATRIBD` / `EDITARATRIBA` · fr `ATTEDIT` / `ATE` / `DDATTE` / `EATTEDIT` · it `EDITATT` / `EA` / `DDATTE` / `EATTEDIT` / `MODIFATTBL` · de `ATTEDIT` / `AE` / `DDATTE` / `EATTEDIT` · ru `АТРЕД` / `АТР` / `ДИАЛАТР` / `АТРЕДАКТ` · pl `ATRRED` / `ATE` / `ODATR` / `RATRRED` · cs `ATREDIT` / `ATE` / `DIATR` / `EATREDIT` · hu `ATTEDIT` / `ATE` / `BATTEDIT`

**Implemented:** ATTEDIT asks `Select block reference:` (es `Designe referencia a bloque:`) and
EATTEDIT `Select a block:` (es `Designe un bloque:`), words of atteditRes.dll (1) and
AcEAtteditRes.dll (43), which the merged tables lack. The pick takes the object under the box, the
rollover highlighting whatever it covers; anything but a reference is refused with ` That object is
not a block.` (es ` Este objeto no es un bloque.`) or, at EATTEDIT, `The selected entity is not a
block.` (es `La entidad seleccionada no es un bloque.`), a reference with no attributes with ` That
block has no editable attributes.` (es ` Este bloque no tiene atributos editables.`) or `The
selected block has no editable attributes.` (es ` El bloque seleccionado no contiene atributos
editables.`, the table's leading space kept), and the question is asked again (desktop d05;
atteditRes 3, 4; AcEAtteditRes 38, 37). A pick on nothing asks again in silence (the table's ` No
object found.`, atteditRes 2, is **unverified** there). Then the values are edited in the
dynamic-input box, one field per attribute labelled by prompt (ATTEDIT's Edit Attributes) or by tag
(EATTEDIT's Attribute tab); Tab moves, Enter is OK, Escape Cancel; one undo step. A double-click on
a reference with attributes writes `_eattedit` and `Select a block: 40.004639,19.953271,0.000000`
(the point picked, in the UCS) and opens EATTEDIT's box (desktop d04)

**Missing:** -ATTEDIT (p330) and its aliases `-ATE`, `ATTE` (es `-ATR`), unknown here; ATTIPEDIT
and Ctrl+double-click; the dialogs' other parts: Edit Attributes' Previous, Next and Block name,
EATTEDIT's Text Options and Properties tabs and Select Block button; an unlocked attribute's own
grip on a reference (desktop d02-1); attribute rows editable in the Properties palette

### `ATTDISP` · es `ATRVIS` · pt-BR `VISATRIB` · fr `ATTECRAN` · it `VISATT` · de `ATTZEIG` · ru `АТЭКР` · pl `ATRWID` · cs `ATRDISP` · hu `ATTLÁTH`

**Implemented:** `Enter attribute visibility setting [Normal/ON/OFF] <Normal>:` (the current one; es
`Indique parámetro de visibilidad de atributo [Normal/ACT/DES]`), `Invalid option keyword.` for
anything else, `O` asking `OFf or ON?`; Normal / ON / OFF (ATTMODE, saved in the drawing, undoable),
`Regenerating model.` when it changes, as AutoCAD 2027's console says it (p04, p334–p336;
transparently `Regen queued.`); Enter keeps the setting; U writes `ATTDISP` alone, with no
regeneration (p337). The ribbon's Attribute Display drop-down does not run it: it sets ATTMODE with no echo, a
step U names `'ATTMODE`, as the desktop's (`docs/coverage/workspace.md`, Ribbon)
