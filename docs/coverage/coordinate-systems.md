# Coordinate systems

The UCS is an origin and X and Y axes in space, so its XY plane can tilt. Every object keeps a
normal (DXF 210) and, a line aside, its points in the OCS of that normal, as DXF stores them; what
is drawn in a tilted UCS takes its Z as the normal, one turned upside down (`_UCS _X 180`) its
-Z too (list/p126). The commands work in the UCS's XY plane.

### `UCS` · es `SCP` · pt-BR `UCS` / `UCSDD` · fr `SCU` / `DDUCS` · it `UCS` / `DDUCS` · de `BKS` / `DDUCS` · ru `ПСК` / `ДИАЛПСК` · pl `LUW` · cs `USS` · hu `FKR` / `DPFKR`

**Implemented:** `Current ucs name:  *WORLD*` (`*NO NAME*` / the name), then
`Specify origin of UCS or [Face/NAmed/OBject/Previous/View/World/X/Y/Z/ZAxis] <World>:` (Face
listed as 2027 lists it, probes ucs/p100, p101),
`Specify point on X-axis or <accept>:`, `Specify point on the XY plane or <accept>:` (at these, ZAxis's
origin and its Z point the box is the Length / Angle pair from the base — the current UCS's origin
at the first prompt and ZAxis's, the new origin after it —, a coordinate typed there read from it
— at the first prompt and ZAxis's origin from LASTPOINT, as `@` is, p442 — and echoed `@30,0`, the command line's absolute, and a dashed amber band runs from the base, from
the origin at X / Y / Z's angle too: desktop d04-1 to d04-8), NAmed's
`Enter an option [Restore/Save/Delete/?]:` (its `initget` is the first prompt's: the words it does
not list do what they do there, `W` the WCS, `T` `*TOP*`, and its Enter is World, ELEVATION back
to 0, though it shows no default, p227–p230, p260), `Enter name of UCS to restore or [?]:`
(case-blind, the name as stored made current, p234; a name with a character no name holds
`Invalid UCS name.` before it is looked up, p235, and asked again),
`Enter name to save current UCS or [?]:` (its name and Restore's hold spaces, typed key by key at
the command line too, `AB CD` saved whole, d05; Enter saves none; `Invalid UCS name.` for any of
`<>/\":;|,=*?` and `` ` `` or over 255 characters, `-$_.`, accents, `'#~` and digits taken, and `'ORTHOMODE`
a name, p236, p238, p239, p256),
`UCS "AA" already exists.  Replace it? <N>` (no colon; Yes replaces the entry in place, keeping
its name as stored, `aa` over `AA` leaving `AA` current, p232; No or Enter ends with nothing saved;
`Yes or No, please.`, p231, p233), `Enter UCS name(s) to delete <none>:` (`Deleted 1 UCS name.`,
`  No matching UCS names found.`, p240, p241; spaces typed key by key, `AB CD` taken whole, desktop
workspace/d06, and so at the list's prompt), `Enter UCS name(s) to list <*>:` and its listing as
AutoCAD lays it out (`Current ucs name: "AA"`, an orthographic UCS left out of that line — `*TOP*`
listed `*WORLD*`, `*FRONT*` `*NO NAME*`, p219, p253, p261, PLAN's `?` too —,
`Saved coordinate systems:`, each `"NAME"` with its
`     Origin = <…>, X Axis = <…>` / `     Y Axis = <…>, Z Axis = <…>` in the drawing's units, p242,
p243),
`Select object to align UCS:`, ZAxis's Object `Select object:`, Previous with none
`No previous coordinate system saved.`; each refusing as AutoCAD 2023's console does
(`Point or option keyword required.`, `Invalid point.`,
`Requires valid numeric angle or second point.`, `Invalid option keyword.`, OBject's
`*Invalid selection*` +
`Expects a point or Window/Last/Crossing/BOX/ALL/Fence/WPolygon/CPolygon/Group`); es from Autodesk's
table (`Indique origen de SCP o [Cara/gUArdado/oBjeto/PRev/Vista/Univ/X/Y/Z/ejEZ] <Univ>`,
`Precise punto en eje X o <Aceptar>`, `Precise nuevo punto de origen u [Objeto] <0,0,0>`,
`Indique una opción [Rest/Guardar/Supr/?]`, `Designe el objeto a alinear con el SCP`,
`Suprimidos 1 nombre de SCP.`, `Sí o No.`; from the console, which no table holds,
`Nombre SCP no válido.`, p236, and the replace question `El SCP "AA" ya existe. Reemplácelo.? <N>`,
answered `S`, `Y` refused, p231, p267); origin (with its Z; one given without a Z lies at
ELEVATION above the current UCS's plane, p144), then a point on X, then one on the XY plane, each
with its Z: the point on X typed in the UCS moved to that origin (`100,0`, `200,50` lays X along
200,50, p111, p113), the third in the frame of the new origin and the new X, its Y the current Z ×
the new X (`100,20` after that X keeps Z up, p151; `0,-10` after X along `10,0` turns Z down, p120);
3point reads its points in the current UCS (Enter accepts at each: at the X point the axes stay, at
the third Y is laid in the current XY plane); NAmed Restore / Save (asks Yes/No before replacing) / Delete (commas and wildcards; deleting
the current one leaves it `*NO NAME*`) / `?` (origin and axes relative to the current UCS); OBject
(line, circle, arc, ellipse, polyline segment, spline, text, multiline text, attribute definition,
block reference, as aCADemia's table gives them and p300–p309 confirm; the origin at the object's Z
there, the Z its normal — a line's, its extrusion, the line in the new XZ plane; an object on a
locked layer taken, picked or found, in silence, p338–p340; a hatch refused,
`This object does not define a coordinate system` — es `Este objeto no define un sistema de
coordenadas`, table 25599 — and UCS ended, the UCS kept and LASTPOINT at the pick, p311: said once,
as the desktop says it, where the console writes it twice, d06);
Previous (10, per session, with
their names, a restored and an orthographic one among them, p245, p262); View (XY square to the line of sight, X and Y along the screen's horizontal and
vertical, the origin kept); World (Enter's default); X / Y / Z (UCSAXISANG 90 by default, typed, or
one point, clicked or typed, its heading from the UCS's origin in its XY plane, 0 on the origin,
p124, p125, p402; turned by the right-hand rule); ZAxis (a new origin, Enter keeping the current
one, then a point on the positive Z, Enter keeping the Z, one on the origin `Points are coincident`
— es `Los puntos coinciden` — and asked again, p129; X laid parallel to the WCS's XY plane by the
arbitrary-axis rule, as aCADemia's captures show) and its Object (a line, circular or elliptical
arc, open polyline or spline: the origin at the end nearest the pick, Z along the tangent pointing
away, p330–p334, a spline's in space, spline3d/s16; any other object `Z axis option not supported for selected object.` — es
`No se admite la opción de eje Z para el objeto seleccionado.`, table 33775 — and asked again,
p335; one on a locked layer `The object is on a locked layer.` and `No object found`, asked again,
p341, and by a mode too, p435; Enter asks again, p317); at
OBject's and ZAxis Object's picks the selection modes (Window, Last, Crossing, BOX, ALL, Fence,
WPolygon, CPolygon) take the newest object found whatever its type, then answer as a pick on it
does (p319–p326): at OBject a hatch says `This object does not define a coordinate system` and ends
UCS, the UCS kept and LASTPOINT at the WCS's origin, even with an older line in the window (p433,
p440; a dimension is left out, OBject on one is Missing), at ZAxis Object one without ends
`Z axis option not supported for selected object.`, asked again (p436, p441); read with no pick as AutoCAD 2027's
console reads each kind (p314–p318) — OBject a line at its first end, a circle at angle 0, an arc at
its start, a full ellipse with X through its point nearest the WCS's origin, an elliptical arc and a
spline at their end nearer it, X towards the other (a spline in no plane's in space, Y level across
it, spline3d/s04), a polyline ending in a line at its first vertex,
X towards its last, one ending in an arc at that arc's centre, X towards its first vertex, LASTPOINT
left at the WCS's origin (p319); ZAxis Object at the end nearest the WCS origin (p336); a mode
finding nothing at OBject `No object found` and UCS ends (p317), at ZAxis Object asked again (p437)
— and OBject's hover is the selection's glow, a hatch's and a locked object's too, with the padlock
over a locked one (d06-1 to d06-3), ZAxis Object's the white rollover, a locked one the padlock
alone (d06-6, d06-7); a point typed there is a pick of
the newest object under it, as a click is, LASTPOINT staying at that point, and on nothing — typed
or clicked — `No object found`, which ends OBject with the UCS as it was and LASTPOINT at the point
(a click's too, `ID @` at it, desktop d06; the console types, p327, p328), and asks ZAxis Object again (p329); an
object snap typed at OBject's pick (`_END`, `_MID`) picks at the snapped point, LASTPOINT there
(p432);
OBject's Enter ends UCS (p317); one undo step; saved in the drawing; World (its keyword and the first prompt's Enter) puts ELEVATION back
to 0, the WCS current or not, in the same undo step, as -VIEW's orthographic views do; Previous,
a restored name and orthoGraphic reaching the WCS keep it, as an iso -VIEW and PLAN do (p152,
p153, p400, p403).
The X / Y / Z and ZAxis prompts are AutoCAD 2023's console's
(`Specify rotation angle about X axis <90>:`, `Specify new origin point or [Object] <0,0,0>:`,
`Specify point on positive portion of Z-axis`; es `Precise ángulo de rotación sobre eje X`,
`Precise punto en parte positiva del eje Z`); a name Restore cannot find says
`Cannot find UCS "NAME".` (es `No se puede encontrar SCP "NAME".`, PLANTA's words, not table
27139's, p234, p248) and asks again; the words the
first prompt declares and does not list (its `initget`, p200), answered as AutoCAD 2027's console
answers them (p200–p227, p263–p269, in both languages): Origin (`O`, `Specify new origin point
<0,0,0>:`, the axes kept, `Invalid point.`; its answer sets the UCS again, so its Enter, and Origin
or New at the current origin, drop a saved or orthographic name, p227, p265), 3point (`3` or `3P`,
p205, p206; `Specify new origin point <0,0,0>:`,
`Specify point on positive portion of X-axis <101.0000,0.0000,0.0000>:`,
`Specify point on positive-Y portion of the UCS XY plane <99.5528,0.8944,0.0000>:` — a unit along
the current X, then square to the new X in the current XY plane, written in the current UCS at
LUPREC, p207; `Coincident with first point`, `Points are colinear`, which the first prompt's points
now say too), Entity (OBject's older name), Move (`Specify new origin point or [Zdepth]<0,0,0>:`,
the default against the list as the string writes it; Zdepth `Specify Zdepth<0>:`, a distance or
two points along the current Z, `Requires numeric distance or two points.`; both keep the UCS's
name, orthographic or saved, and a saved one's entry takes the moved UCS in the same undo step, so a
later Restore gives it; no displacement changes nothing, p227, p265, p266), Face
(`Select face of solid, surface, or mesh:`, es `Designe la cara del sólido, la superficie o la
malla:`, also from New, `F` or `FA`: a pick, clicked or typed, takes the face of a solid the line
of sight through it crosses first (a point on a face turned away is a pick of the one in front,
p502, p514; in plan the top, p510), and lays the UCS there, unnamed: its origin at the point of the
face, Z out of the solid (a curved face's normal there, p508, p541), X along the face's straight edge
nearest the point (p524–p531, p551), level instead (Z × the normal) where that edge is upright
(p533, p535, p543, p545, p546) or the face has none (a cylinder's or cone's side, p508, p541; a
cap's the WCS's X, p509, p540), signed downwards first, then towards the WCS's +X, then its −Y, the
WCS's whatever the UCS (p542, p547, p548, p552), two edges as near taking the first of the face's
loop, a box's loops started where ACIS's start (p549, p550, p545); a click keeps the X the cursor
came onto the face with, by the edge nearest it then, while it stays on the face (desktop ucs/d10:
clicked by the x=0 edge after entering by the y=10 one, X along y=10), the face glowing by its
edges, white, and the UCS icon showing that UCS at the cursor (d10-1); then `Enter an option
[Next/Xflip/Yflip] <accept>:` (es `Indique una opción [Siguiente/volverX/volverY] <aceptar>:`,
tables 25649, 25650), the icon on the face: Next the next face the line of sight crosses, round
(the box's top, then its back, p503, p506, p521), on an edge or a vertex the faces meeting there,
the one most turned to the viewer first (p511, p512, p522, p523); Xflip and Yflip turn it 180° about
X or Y (p504, p505, p518); `FOO` `Invalid option keyword.` (p507); Enter sets it, LASTPOINT at the
point given (p502), one step U names `UCS` (p517); where the line of sight crosses no other face (a
sphere) `Enter an option [Xflip/Yflip] <accept>:` (es `[volverX/volverY] <Aceptar>:`, 43707), its
Next declared and doing nothing (p516, p554); on no solid's face `No 3D solid, surface or mesh
detected.` (es `No hay ningún sólido, superficie o malla 3D.`), ending with LASTPOINT at it, p268,
p424; its unlisted Crossing, Fence and CPolygon find no face, the crossing window saying so, the
fence and the polygon ending in silence, p421–p423, p426; `FOO` `*Invalid selection*` + `Expects
a point or Crossing/Fence/CPolygon`, p420; Enter ends, p221),
orthoGraphic
(`Enter an option [Top/Bottom/Front/BAck/Left/Right]<Top>:`, its default the orthographic UCS the
current one was set as, else Top) and its six views typed straight (`T`, `B`, `FR`, `BA`, `L`,
`RI`): at the WCS's origin with the console's axes (Bottom's X is -1,0,0), the UCS named `*TOP*` …
`*RIGHT*` until another is set (saved in the drawing; -VIEW's orthographic views name it too),
Restore, Save, Delete and `?` (NAmed's prompts; the listing asks the first prompt again), New
(`Specify origin of new UCS or [ZAxis/3point/OBject/Face/View/X/Y/Z] <0,0,0>:`, p218: a point moves
the origin, Enter is World, named `*WORLD*`, whatever its `<0,0,0>` says, p223; its words and the
unlisted Origin and Entity do what the first prompt's do); es as the console's (`ORigen`, `Cara`,
`3p`, `Entidad`, `DEsplazar`, `Ortogonal` — so `O` is Ortogonal there —, `Nuevo`, `SUperior` …
`Derecha`, `profundidadZ`, `*SUPERIOR*`, `Precise nuevo punto de origen o [profundidadZ]<0,0,0>`,
`[ejEZ/3p/oBjeto/Cara/Vista/X/Y/Z]`);
LASTPOINT where the console leaves it — the WCS's origin as UCS starts (so `@` at the first prompt and
ZAxis's origin, typed or the box's relative point, and `@` and a number at OBject's pick are from
there, p442; a bare number at the first prompt is measured here from the band's base, the current
UCS's origin, **unverified** in a moved UCS), then the last point given: an origin (3point's
and ZAxis' Enter giving the current one), ZAxis' Z point, 3point's third point, OBject's pick, the
first prompt's third point, typed or clicked (`*100,100` is the WCS's 100,100, p401) — never a
point on X, an angle given by a point, Zdepth (p211, p213), nor Enter at Origin, Move or New; a pick
at Face too; U the WCS's origin, but
where a UCS made at the first prompt left it, REDO where the UCS left it (p163, p164); U after a
run that changed nothing but moved it (OBject on nothing, Face's pick) the WCS's origin too (p166,
p424). The crosshair turns with the UCS wherever an axis of it lands off the screen's
horizontal and vertical, the 3D crosshair (`docs/coverage/drafting-aids.md`, Selecting with no
command; desktop crosshair3d/d02). OBject on a 3D polyline says `3D Polyline object does not define a coordinate system` (es `El objeto polilínea 3D no define el sistema de coordenadas`, table 25596) and ends (3dpoly/p22); ZAxis Object refuses one as an object with no ends (**unverified**). Its ribbon buttons, View's and 3D Tools' Coordinates, run `^C^C_ucs` and their option (`_w`, `_x`, `_3`, …), a step U names `UCS GROUP` (`docs/coverage/workspace.md`, Ribbon).

**Missing:** the listing's `Press ENTER to continue:` (the console pauses there; no page is
long enough here), Group at OBject's picks (p325); Face on a surface or a mesh (there are none
here), its Crossing, Fence and CPolygon on a solid (they find none here; **unverified** what they
find in AutoCAD), `Selection of isoline from a face of the solid ignored.` (es `Designación ignorada
de isolínea de una cara del sólido.`, 22459), which the console writes before the option prompt
when the point falls on an isoline of a curved face (p508, p516), Escape at the option prompt
(**unverified**: here the UCS is left as it was), and two edges as near on a face whose loop does
not start where ACIS's does (an old drawing's box, a wedge's, a pyramid's: **unverified** which
AutoCAD takes there); Next coming round to the face picked gives its axes again, and Next drops an
Xflip or Yflip (both **unverified**); Apply
(`Pick viewport to apply current UCS or [All]<current>:`, es
`Designe ventana en la que aplicar SCP actual o [Todas]<actual>:`, `FOO` `Invalid option keyword.`,
p222, p269: one viewport here) and SEction (`Select section object to align UCS:`, es
`Seleccione objeto de sección para alinear SCP:`, the selection modes, `FOO` `*Invalid selection*`
+ `Expects a point or Window/Last/Crossing/BOX/ALL/Fence/WPolygon/CPolygon/Group`, Enter ends, p224,
p269: no section objects), both declared at the first prompt and refused here, as no other word's
letters answer them; the Zdepth an orthographic UCS keeps (UCSBASE,
ORTHOGRAPHICUCS), Previous after 3point's Enter left the UCS as it was (the console steps back to
that same UCS), OBject on a dimension (its UCS at
creation is not stored; 2027 puts the origin at its text's middle, p310), UCSMAN, the icon's grips
(UCSSELECTMODE; d02-1: a square at the origin, round ones at the arms' ends; the origin's menu Move
and Align · Move Origin Only · World, es Desplazar y alinear · Mover sólo origen · Universal; X's X
Axis Direction · Rotate Around Z Axis · Rotate Around Y Axis, es Dirección del eje X · Girar
alrededor del eje Z · Girar alrededor del eje Y; Y's Y Axis Direction · Rotate Around Z Axis ·
Rotate Around X Axis; the origin's drag `** MOVE AND ALIGN **` /
`Specify origin point or align to face, surface, or mesh:`, U `ACUCSEDITACTION`; d02-1 to d02-5,
e01-4, e01-5), the icon's shortcut menu (World, Previous · Named UCS ▸ (Save, the saved ones) ·
Origin, 3 Point, Rotate Axis ▸ (X, Y, Z), Z Axis · View, Face, Object · UCS Icon Settings ▸ (Show
UCS Icon at Origin, Properties...), es Universal, Previo · SCP guardado ▸ (Guardar) · Origen,
3 puntos, Girar eje ▸, Eje Z · Vista, Cara, Objeto · Parámetros del icono SCP ▸ (Mostrar icono SCP
en origen, Propiedades...); its World `_ucs` `_w`, U `UCS`; d02-6c to d02-9, e01-1c to e01-3), the
icon previewing the UCS being made — at the cursor at the origin prompts, turned towards it at X
and the rotation, placed where OBject's hover would put it — and the crosshair turned to the new
UCS at the XY point (d04-1 to d04-5, d06-1; the scene draws the icon of a UCS a command previews,
Face's and the dynamic UCS's, and these prompts preview none, UCS-D101), UCSFOLLOW, UCSVP,
the X axis of a closed spline a mode finds at OBject (UCB-13): its first point is the origin, as here,
but 2027's X on p434's is (0.5364, −0.8440), which is neither its start tangent (p438, here's
(0.4148, −0.9099)) nor towards a control point (p439); no rule found yet

### `UCSICON` · es `SIMBSCP` · pt-BR `ICONEUCS` · fr `ICONESCU` · it `ICONAUCS` · de `BKSYMBOL` · ru `ЗНАКПСК` · pl `LUWSYMB` · cs `USSI` · hu `FKRIKON`

**Implemented:** `Enter an option [ON/OFF/Noorigin/ORigin] <ON>:` (es
`Indique una opción [ACT/DES/Sin origen/Origen] <ACT>`; `Invalid option keyword.`), the current
state as the default: ON / OFF / Noorigin / ORigin (UCSICON, saved in the drawing, undoable, 3 by
default; a transparent ZOOM at the prompt resumes it, Extents of an empty drawing refused with
`** Requires a regen, cannot be transparent.`, p431); the icon as 2027 draws it by default, the 3D
icon (d07-1: line width 1, White in model space) — X and Y arms in one colour, no arrowheads, each
letter at its arm's end, a square at the origin when the UCS is the WCS (d01-2, d01-3) — on the
origin while it fits, else in the lower-left corner (lifted clear of the status readout, d01-4);
off the plan its arms are projected and a Z arm with its letter shows where the UCS's Z does
(d01-5, d01-7), an arm seen end-on left out, so the XY plane edge-on draws X and Z (d01-6: no
broken pencil, the 2D style's); in Hidden and Conceptual its arms and letters X red, Y green and Z
blue, and thicker (desktop solid-inquiry/d03: AutoCAD shades them as tubes; here each arm flat in
its lit side's colour, 3 px); `'UCSICON`, at the Command prompt or mid-command (es
also bare, `UCSICON`, its command being SIMBSCP), sets the system variable through SETVAR
(workspace.md), as 2027's console asks it (ucs/p353–p356): `Enter new value for UCSICON <3>:` (es `Indique nuevo valor para UCSICON <3>`), 1 for the
icon shown plus 2 for it at the origin (else `Requires an integer between 0 and 3.`), one undo step
that U and REDO echo as `'UCSICON` (p430) View › Viewport Tools' UCS Icon runs `_ucsicon` with `_off` or `_on` at its prompt, a step U names `UCSICON GROUP` (desktop, `research/ui/2026-11-24/block4`).

**Missing:** All, Selectable, Properties (the UCS Icon dialog: the 2D style, size, line width,
colour)

### `ELEV` · es `ELEV` · pt-BR `ELEV` · fr `ELEV` · it `ELEV` · de `ERHEBUNG` · ru `УРОВЕНЬ` · pl `POZIOM` · cs `ZDVIH` / `ZD` · hu `SZINT`

**Implemented:** `Specify new default elevation <0.00>:`, then
`Specify new default thickness <0.00>:` (es `Precise nueva elevación por defecto`,
`Precise nueva altura de objeto por defecto`), each offering the current value (a negative thickness
extrudes down), what is no distance refused with `Requires numeric distance or two points.`, as
AutoCAD 2023's console does; ELEVATION and THICKNESS are saved in the drawing and change as one undo
step once both are answered (Escape at the second changes neither); typed by their names they are
SETVAR's (workspace.md)

**The last point (LASTPOINT):** 0,0,0 in a new drawing, then the last point a prompt took — picked,
snapped, typed, FROM's base until its offset is given (Enter at `<Offset>` leaves it there, probe
line/p164) or a length along the cursor; LINE's Undo steps it back to the vertex before —, and the WCS's origin as UCS starts, which only a point given at its prompts moves
(after X / Y / Z, View, World, Previous or a restored name it is still there: `ID @` reads `-30,0,0`
in a UCS at 30,0), while -VIEW's orthographic UCS leaves it; when U takes a UCS back, where it was
if the UCS was made at its first prompt, else the WCS's origin, REDO putting it again where the UCS
left it. `@` at a first point is relative to it, and Enter at DIST's first point takes it. A number
typed for a point, at the command line or in the box, is a direct distance from the prompt's base
point, from LASTPOINT where it has none (a first point), towards the cursor — the other way when
negative, LASTPOINT itself at `0` — at every prompt that picks a point, as AutoCAD 2023's console
takes `5` at LINE's, CIRCLE's, ID's and -PAN's first point and at CIRCLE 2P's second (LINE's again
in 2027's, p159, Ortho not bending it there, p160; each prompt
refusing what is no number, `FOO`, in its own words), and at a window's corners (ZOOM's,
`Select objects:`' — the first from LASTPOINT, the opposite one from the first corner) and at a
fence's and a polygon's points (the first from LASTPOINT, the next from the point before), at
`Select objects:`, at BREAK's `Select object:` and at TRIM's, EXTEND's, FILLET's and CHAMFER's
object prompts, where it is a typed pick — but at ARRAYRECT's unit cell's first corner it is the
cell's side; the cursor's last place on the drawing is kept while the mouse is off it, and with
none, or one on the point, it runs along the UCS's X (WHY: the console's cursor is fixed on its
screen, so its heading follows the view). A distance given by a point (CIRCLE's radius), a window's
corner (ZOOM Window's first one too; a click on nothing at `Select objects:` too, **unverified**),
DIST's second point, COPY's second points and a keyword
(LINE's Close) leave it; a click that picks an object at `Select objects:` is the cursor's point
on the work plane, off the plan too (MASSPROP, LIST, ERASE, desktop solid-inquiry/d10), as a click
at a single object's pick that takes a face or an edge is (solid-edits/d06); and a transparent command keeps the one it interrupts (`@` after `'ID` is
still from the point before) — AutoCAD 2023's console, each followed by `ID @`. The runtime keeps
it, so every command shares it. Typed as a variable (SETVAR, workspace.md) it is a point in the UCS,
a 2D one at ELEVATION, `@` from itself, kept in the WCS, a step U takes back (workspace/p212, p218,
p224).

**What follows the UCS:** typed coordinates (`x,y`, `x,y,z`, `d<a`, cylindrical `d<a,z`, spherical
`d<a<b`, `@`, `#` from its origin — the tooltip's alone: the command window refuses it, even with
DYNMODE 3 (desktop d02, console probes line/p15, p28); `*` for the WCS — absolute, even at a second
point the box reads relative —, `@*` relative in the WCS), the angle fields of
LINE, PLINE, SPLINE, MOVE, COPY and ROTATE, the
status readout (X, Y and Z), the Properties palette's coordinate rows (X, Y and Z) and a line's
deltas (read and retyped), DIST's deltas and angles, ID, Ortho,
polar tracking and its readout, OTRACK guides, the snap lattice and the grid with its tinted axes;
the rotation TEXT, MTEXT, ATTDEF and INSERT ask for; HATCH's angle and origin (HPORIGIN 0,0);
DIMLINEAR's horizontal / vertical / Rotated; RECTANG; ARRAYRECT's rows and columns, its unit
cell's sides (arrays/p147) and the default spacing it and ARRAYPATH offer, the extents box measured
along the UCS's axes (p165, p310; in a tilted UCS the box in its plane, **unverified**); POLYGON's
first vertex before the cursor moves; BLOCK, which defines its objects in the UCS. **Not yet:** the
text angle of a dimension (Angle) and palette rotations (they stay in the WCS, as AutoCAD's TEXT and INSERT rows do).
In a tilted UCS all of it works in its XY plane, and so does every command: what is drawn lies in
it (or above it at ELEVATION), ROTATE turns about the UCS's Z and MIRROR's plane holds it. A WCS
point typed with `*` and no Z lies on the WCS's XY plane in every UCS, turned or tilted, whatever
ELEVATION (2027's console, probes line/p152, p153, p163). The commands with flat
geometry — TRIM, EXTEND, BREAK, OFFSET, JOIN, HATCH, ARRAYPATH's path and the dimensions — take
only objects parallel to the UCS's XY plane (and lines); AutoCAD projects some of the others
(PROJMODE), which is left out.

**How a typed number and angle are read** (decimal units, AUNITS 0; 2027's console, probes
line/p150, p151, p165): a number in a point, alone as a direct distance or in a value box as a
decimal (`.5`, `5.`, `+5`), with an exponent (`1e1`), a fraction (`1/2`) or a whole and a fraction
(`1-1/2`); `1'6"`, `0x10` and a dangling comma (`5,5,`) are the prompt's wrong answer. An angle —
after `<` in a point, in the angle override and in the tooltip's angle fields — as a number, in
degrees and minutes (`30d`, `30d30'`), radians (`0.5r`), grads (`50g`) or a surveyor's bearing
(`N45dE`, read from +X; the other quadrants `N…W`, `S…E`, `S…W` as the help describes them,
**unverified** in the console). **Missing:** seconds (`30d30'15"`), a bare bearing (`N`, `E`), the
other length units' forms (architectural `1'6"`, engineering; UNITS offers decimal only) and the
angle units AUNITS 1–4 (UNITS offers decimal degrees only).

**Where a point's Z comes from:** an object snap gives the object's Z there (OSNAPZ 0; at 1 the
elevation's in the UCS, drafting-aids.md;
a line's is interpolated along it, and Intersection needs the two objects to meet in 3D, while
Apparent Intersection is where they cross on the screen, at the newer one's height in plan and on
the older one off it — drafting-aids.md, Object snaps, interaction3d/i02–i14; objects in different
planes have no Intersection yet); an OTRACK point the acquired point's (desktop interaction3d/d04), or that
plus the rise along its `+Z` / `-Z` guide; an
absolute point typed without a Z, or the bare cursor, ELEVATION above the XY plane of the UCS
(ELEV and DIST say so; one conceptual page keeps the last Z instead), a `*` one Z 0 in the WCS; a
relative one (`@*` too), a
typed length or angle, the last point's. A point Ortho or Polar locks to a line through the base
point (and `<angle`) has the base point's Z: they read the cursor where its line of sight meets the
plane through the base point parallel to the UCS's XY, the lattice under them too, in a 3D view and
in plan (from 0,100,50 in SEISO, Ortho with the pointer on 80,100,0's pixel gives 129.875,100,50;
desktop interaction3d/d03–d07), while a click no aid bends stays on the work plane (d02); on the
`+Z` / `-Z` guide of a 3D view the point is the base point's in plan and the height is
where the cursor is drawn along the guide (a snapped object's, under a snap), and a typed length
the base point's plus that length up or down. An OTRACK point is on its guide in the acquired
point's plane, at its Z (d04). Edge-on (VPOINT 0,-1,0 in the World UCS) a click lands on the plane
facing the screen through the origin (d08). What LINE
draws has a Z at each end, and a SPLINE's points and a 3D polyline's vertices each keep their own
(draw.md); a flat object (PLINE, CIRCLE, ARC, ELLIPSE, RECTANG, POLYGON,
TEXT, MTEXT, ATTDEF, INSERT) lies in the plane of the first point that fixed it,
and the others are projected onto it — what AutoCAD's PLINE does, and its CIRCLE 3P and ARC
through points at different heights (circle/p189, arc/p06). A dimension
lies at the current ELEVATION, whatever the Z of its origins or of its location, typed or snapped
(dimensions/p158, p169, p324); DIMBASELINE / DIMCONTINUE take the base dimension's
(**unverified**). Its origins' own Z is not kept (one elevation per dimension here; AutoCAD keeps
each definition point's).
MOVE, COPY, STRETCH and PASTECLIP displace in 3D, SCALE scales about a 3D base point, and BLOCK's
base point and the clipboard's have a Z. LINE, CIRCLE, ARC, PLINE and POLYGON give what they draw
the THICKNESS; RECTANG uses its own and TEXT none. The editing commands keep the Z: TRIM, EXTEND and
BREAK work in the UCS's XY plane (PROJMODE 1, EDGEMODE 0, not exposed) and give a line's new end
the Z along its slope; OFFSET keeps the plane, rise and thickness; FILLET, CHAMFER and JOIN need
their objects in one plane (FILLET and CHAMFER join two lines in any plane they share); HATCH lies
in its boundary's; a grip drags to a point as a click does.
