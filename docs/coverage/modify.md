# Modify

### `MOVE` / `M` · es `DESPLAZA` / `D` · pt-BR `MOVER` / `M` · fr `DEPLACER` / `DP` · it `SPOSTA` / `S` · de `SCHIEBEN` / `S` · ru `ПЕРЕНЕСТИ` / `П` · pl `PRZESUŃ` / `PRS` · cs `POSUN` / `POS` · hu `MOZGAT` / `MO`

**Implemented:** `Select objects:` (es `Designe objetos:`), each pick writing what it found on that
line — `1 found`, `1 found (1 duplicate), 2 total`, a window's `Specify opposite corner: 3 found`,
Shift's `1 found, 1 removed, 1 total` (es `1 encontrados`, `1 encontrados, eliminados 1, 1 total`,
`Designe esquina opuesta:`) — with the selection modes (Command line, `Select objects:`), and
objects selected before it counted on an alias's echo, `Command: M MOVE 1 found`, and on a line of
its own after the name typed whole (`Command: MOVE` / `1 found`, desktop erase/d11);
`Specify base point or [Displacement] <Displacement>:` — Displacement, or Enter, asks
`Specify displacement <0.0000, 0.0000, 0.0000>:` (the last one given in the drawing, MOVE's own;
per drawing, not saved, NEW and OPEN putting it back to 0, rectang/p314, p315), a point read as
the vector from the UCS origin (move/p109, p135): it makes the origin LASTPOINT as it opens, so
`@10,5` is 10,5, `@` alone nothing and Enter leaves LASTPOINT there (p119, p137, p149); a number
runs from the origin towards the cursor (p125, p126, p138), an object snap or a pick is the point
(p128), `<a` writes `Angle Override:` (p139), a point typed without a Z lies at the ELEVATION
(p241); then it ends — and
`Specify second point or <use first point as displacement>:` (es
`Precise punto base o [Desplazamiento] <Desplazamiento>`, `Precise desplazamiento`,
`Precise segundo punto o <usar primer punto como desplazamiento>`); noun-verb and verb-noun, box
select, displacement + angle field; the displacement is 3D (`@0,0,5` lifts); Enter at the second
point uses the first point as the displacement, LASTPOINT left at the base (p150), and a
second point however given, a number or the tooltip's fields too, is LASTPOINT after (p170; STRETCH's,
p242); a move by nothing changes nothing, its run still the
step U names (p195, p231); the drag draws the set as itself at the cursor, solid in each object's
colour, the originals faded where they were and an amber dashed line from the base point (desktop
d01); `D` from the Spanish `acad.pgp` (p101)

**Missing:** the selection modes' gaps (Command line, `Select objects:`); the drag's ghost wears
each object's colour only, not its linetype or lineweight, and a block reference's objects all
wear the reference's, where AutoCAD drags the set as itself (d01); what the desktop
draws at `Specify displacement` (no line from the origin here) and what a number does after `<a`
there are **unverified** (the console ignores it, p139)

### `COPY` / `CO` · es `COPIA` / `CP` / `DUP` · pt-BR `COPIAR` / `CO` / `CP` · fr `COPIER` / `CP` · it `COPIA` / `CP` · de `KOPIEREN` / `KO` / `CP` · ru `КОПИРОВАТЬ` / `КП` · pl `KOPIUJ` / `K` · cs `KOPIE` / `KO` · hu `MÁSOL` / `M` / `MÁ`

**Implemented:** MOVE's selection and base point, then `Current settings:  Copy mode = Multiple` (es
`Parámetros actuales:  modo de copia = Múltiple`),
`Specify second point or <use first point as displacement>:` and once a copy is placed
`Specify second point or [Exit/Undo] <Exit>:` (es
`Precise el segundo punto o [Salir/desHacer] <Salir>`, with the `el` the program prints and its help
does not); repeated placement (AutoCAD Multiple behaviour), Undo taking back the last copy and,
for the last of all, saying `Command has been completely undone.` (es `Todos los efectos del
comando han sido deshechos.`) and asking the first form again (p158, p159, p199); Enter at the first
form, nothing placed from the base, copies by the base point's coordinates and ends, also once Undo
took every copy back (p151, p159, p234, p06, desktop d06), and at `<Exit>` ends placing nothing
(p172); the copies are added in drawing order, whatever order the objects were picked in, so ERASE
Last takes the last object's copy (p201, p212, p223); Displacement places one copy and ends, its `<default>` COPY's own last one, not MOVE's (rectang/p314),
back to 0 at NEW and OPEN; a zero displacement — the second point at the base, a Displacement of
`0,0,0`, Enter and Enter — leaves a duplicate in place, which Undo takes back like any other
(p147, p193, p228–p232); the drag as MOVE's, the originals keeping the selection's glow (desktop
d02, d11); `CP` and `DUP` from the Spanish `acad.pgp` (p103)

**Missing:** mOde (COPYMODE is always Multiple, so the base point offers `[Displacement]` alone),
Array (so the second point's `[Array]` is not offered; the first form still refuses a wrong answer
with Array's keyword's `Point or option keyword required.`, es `Se requiere un punto o una
opción.`, where MOVE's says `Invalid point.`, p154–p158)

### `3DMOVE` / `3M` · es `DESPLAZA3D` / `D3` · pt-BR `MOVER3D` / `3M` · fr `DEPLACER3D` / `D3` · it `SPOSTA3D` / `S3` · de `3DSCHIEBEN` / `3DS` · ru `3DПЕРЕНЕСТИ` / `3ПЕ` · pl `3DPRZESUŃ` / `3PRZ` · cs `3DPOSUN` / `3DP` · hu `3DMOZGAT` / `3M`

**Implemented:** MOVE's prompts, AutoCAD 2027's console's (3dmove/p01–p14): `Select objects:`, its
SUbobject and Ctrl+click taking a solid's faces, edges and vertices as MOVE's do, `Specify base
point or [Displacement] <Displacement>:`, `Specify second point or <use first point as
displacement>:`, `Specify displacement <0.0000, 0.0000, 0.0000>:`, their refusals; not transparent
(p09); one step U names `3DMOVE` (p08); `Regenerating model.` as it ends, cancelled or not, in a view
that is not a plan in 2D Wireframe (p01, p13, desktop d01: AutoCAD shows the command in 3D
Wireframe), none in plan or in a 3D visual style (p05, p11, p12). Off the plan the 3D Move gizmo
stands at the centre of the set's box at the base point prompt, along the WCS's axes (desktop
3dmove/d01: its menu's Align Gizmo With ▸ World checked): three arrows, X red, Y green, Z blue, a
cone at each tip, some 90 px long, the squares between them, a small box at the centre (d01-1); the
arrow or square under the cursor turns yellow, an arrow with its axis drawn through the centre
(d01-2); a click on it answers the base point, unechoed, with the point of the axis or plane under
the cursor, says `** MOVE **` (es `** DESPLAZAR**`, table 19908) and asks `Specify move point or
[Base point/Copy/Undo/eXit]:` (es `Precise un punto de desplazamiento o [punto Base/Copiar/desHacer/
Salir]:`, 25358, 32872, keywords 25353), the set dragged along that axis or in that plane with the
gizmo, an amber dashed band from the base (d01-3); a click places it, a number typed runs that far
along the axis the way the cursor went (d01: `3` moved the box 3 along X), a point typed is the
point; Base point asks the base again, Copy places a copy at each point until eXit, Undo takes the
last copy back, eXit and Enter end; Escape `*Cancel*` and `Regenerating model.` (d01).

**Missing:** the gizmo shown at `Command:` when a solid is selected in a 3D visual style
(DEFAULTGIZMO, GTAUTO, the status bar's Gizmo), and its right-click menu (desktop d01-4: Move ✓,
Rotate, Scale · Set Constraint ▸ X, Y, Z · XY, YZ, ZX · XYZ greyed · Relocate Gizmo, Align Gizmo
With ▸ World (WCS), Current UCS, Object · Custom Gizmo · Respect Dynamic UCS; es Establecer
restricción, Reubicar gizmo, Alinear gizmo con, Universal (SCO), Personalizar gizmo, Respetar SCP
dinámico, tables 35075, 59842, 16351, 16855, 15529, 29349), Space cycling to the rotate and scale
gizmos, GTLOCATION; the 3D Wireframe visual style the command switches to; the Ctrl cycling of a
face's move (Move face, Allow triangulation); **unverified**: the square's look and hit area (the
desktop pass took the Z arrow there, d01), what Enter at the move point does (here it ends), the
gizmo in plan (here none, as the help's "In a 3D view"), the colours sampled from the captures

### `ROTATE` / `RO` · es `GIRA` / `GI` · pt-BR `ROTAC` / `RO` · fr `ROTATION` / `RI` · it `RUOTA` / `RU` · de `DREHEN` / `DH` · ru `ПОВЕРНУТЬ` / `ПОВ` · pl `OBRÓĆ` / `OB` · cs `OTOČ` / `OT` · hu `FORGAT` / `FOR`

**Implemented:** `Current positive angle in UCS:  ANGDIR=counterclockwise  ANGBASE=0` (es
`Ángulo actual positivo en SCP:  ANGDIR=en sentido horario inverso ANGBASE=0`), `Select objects:`
(MOVE's counts), `Specify base point:`, `Specify rotation angle or [Copy/Reference] <0>:` — Copy
says `Rotating a copy of the selected objects.` (es
`Girando una copia de los objetos seleccionados.`), again at each Copy, and stays listed — then
Reference's `Specify the reference angle <0>:` (typed, or two points the runtime measures in the
UCS, its ` Specify second point:` on the prompt's line after a pick; a refusal there starts the two
points over under the same words, where a number is the angle; Enter there takes the default:
p106, p126, p136, p143, p157, p158) and `Specify the new angle or [Points] <0>:` (typed, a point
measured from the base point, or Points' `Specify first point:` and ` Specify second point:`, the
angle of the line between them; Enter takes the default;
`Requires valid numeric angle, second point, or option keyword.`: p105–p107, p135, p154) (es
`Precise punto base`, `Precise ángulo de rotación o [Copiar/Referencia]`,
`Precise ángulo de referencia`, `Precise el nuevo ángulo o [Puntos]`, ` Designe segundo punto`,
p156); pivot + angle; at the rotation angle a point is its bearing from the base point and `<30`
is the angle, no angle override (p118, p123); Enter takes the last turn, Reference's prompts the
last reference and new angle, 0 in each drawing, every run setting the turn (per drawing, not
saved: rectang/p314, Reference's taken alike, unprobed; p109, p111, p112), each default and
ANGBASE written at AUPREC (`<0.0000>` at 4, `<31>` at 0 after 30.5, p110); LASTPOINT is the base
point however the angle is given (p106, p118, p126, p152, p154); Copy's copies go in drawing order
whatever the pick order, so ERASE Last takes the later one's (p139); each run is one step U names,
a turn by 0 too, and a Copy by 0 leaves a duplicate U takes back (p131–p134); nothing is left
selected and the set is Previous, the originals under Copy (p148, p149); about an axis parallel to
the UCS's Z ("the Z axis of the UCS determines the axis direction for rotating objects about a
point"), an object's Z kept whatever ELEVATION and the base point's, in a turned or tilted UCS
(p141–p144); an elliptical arc keeps its parameters (ellipse/p322); the drag as MOVE's, the set
turned, the originals faded but under Copy, drawn without the selection's glow from the base point
on, and the angle fields hold their defaults, not the dragged angle (desktop d01–d05); `GI` from the
Spanish `acad.pgp` (p101)

**Missing:** Enter at Points' points ends ROTATE unturned, **unverified** (SCALE's console reads
its cursor there); the drag's ghost as MOVE's (each object's colour only)

### `3DROTATE` / `3R` · es `ROTACION3D` · pt-BR `ROTACIONAR3D` · fr `ROTATION3D` / `R3` · it `ROTAZIONE3D` · de `DREHEN3D` · ru `3DПОВЕРНУТЬ` / `3ПО`, `3-ПОВЕРНУТЬ` · pl `3DOBRÓĆ` / `3OB` · cs `3DOTOČ` / `3DD` · hu `3DFORGAT` / `3F`

**Implemented:** in plan ROTATE's prompts, AutoCAD 2027's console's (3drotate/p06). In a view that is
not a plan, after `Current positive angle in UCS:  ANGDIR=counterclockwise  ANGBASE=0` and
`Select objects:` (its SUbobject and Ctrl+click taking a solid's faces, edges and vertices as
ROTATE's do), `Specify base point:` with the 3D Rotate gizmo — a ring about each of the WCS's axes,
X red, Y green, Z blue, some 64 px across, its half towards the viewer broad (desktop 3drotate/d01-1)
— following the cursor, Enter leaving it where the cursor left it or at the set's centre (d01; the
console's Enter goes on, p03); `Pick a rotation axis:` (es `Precise un eje de rotación:`, 21208),
which takes only a click on a ring, the ring under the cursor yellow with its axis drawn through the
centre (d01-2), anything typed and Enter refused `Invalid 2D point.` (p01–p05); `Specify angle start
point or type an angle:` (21206), an angle typed turning the set that far about the axis,
right-handed, and ending (d01: 30 about X), a point taken asking `Specify angle end point:` (21735),
the turn from the one to the other about the axis, the set dragged turned meanwhile, each point
clicked read where the line of sight meets the ring's plane (a snap's as it is), the start point
LASTPOINT; one step U names `3DROTATE`; `Regenerating model.` as it ends in 2D Wireframe off the plan, as 3DMOVE's. The
pt-BR acad.pgp's 3R is ROTATE3D's (ROTAC3D, whose console says `Ângulo positivo atual:`), as es's
G3, it's R3 and de's 3DD: 3DROTATE has no alias there. pl's name is the acad.pgp's target and the
PLK help's, `3DOBRÓĆ` (the string table's 52543 says `3DOBRÓT`).

**Missing:** the gizmo's right-click menu (as 3DMOVE's, desktop 3drotate/d01: Set Constraint ▸ X,
Y, Z; Relocate Gizmo, Align Gizmo With, Custom Gizmo, Respect Dynamic UCS), DEFAULTGIZMO's rotate
gizmo at `Command:`, Space cycling the gizmos; a rotation dragged freely off the rings; the angle
shown on the gizmo while it turns; the 3D Wireframe visual style the command switches to;
**unverified**: the gizmo following the cursor with a snap (here the cursor's point on the work
plane), the turn's sign from points when the axis faces away, U and a transparent command inside
it, Enter at the angle's prompts (ignored here, the prompt kept), a click off the rings (refused
`Invalid 2D point.` here, as what is typed)

### `SCALE` / `SC` · es `ESCALA` / `ES` · pt-BR `ESCALA` / `ES` · fr `ECHELLE` / `EH` · it `SCALA` / `SS` · de `VARIA` / `V` · ru `МАСШТАБ` / `МШ` · pl `SKALA` / `S` · cs `MĚŘÍTKO` / `ME` · hu `LÉPTÉK` / `LE`

**Implemented:** `Select objects:`, `Specify base point:`,
`Specify scale factor or [Copy/Reference]:` — a number is the factor; a point, picked or typed
(`x,y`, `@dx,dy`, a snap), is its distance from the base over half the largest side of the set's
extents in the UCS, 1 when they have no size, so a point that far leaves the set as it is (p191,
p192, p197, p219; desktop d06, d07), and the drag and the factor's field read the same; 0, a
negative or `@` say `Value must be positive and nonzero.` (es
`El valor debe ser positivo y diferente de cero.`) and ask again (p167, p168, p193) — Copy says
`Scaling a copy of the selected objects.` (es `Escalando una copia de los objetos seleccionados.`),
again at each Copy, and stays listed (p171) —
then Reference's `Specify reference length <1.0000>:` (typed, or two points) and
`Specify new length or [Points] <1.0000>:` (typed, or a point measured from the base point; Points
asks `Specify first point:` and the second, the length between them;
`Requires numeric distance, second point, or option keyword.`, at Points
`Requires numeric distance or two points.`; 0 or a negative at either length
`Value must be positive and nonzero.` and the prompt again, p174, p175, p178, p179; `'ZOOM` at the
second of two points keeps the first, p204), both defaults the last lengths given, 1 in each
drawing (a factor typed leaves them), as AutoCAD's console asks them (p172, p176, p182, p187; es
`Precise factor de escala o [Copiar/Referencia]`, `Precise longitud de referencia`,
`Precise nueva longitud o [Puntos]`); Enter at the factor takes the last one any run scaled by,
Reference's too, 1 in each drawing — per drawing, not saved, rectang/p315 —, though the prompt
shows no default (p160, p165, p166, p188); Copy's copies go in drawing order whatever the pick
order, so ERASE Last takes the later one's (p213); LASTPOINT is the base point however the factor
is given (p176, p182, p191–p196); each run is one step U names, a scale by 1 too (p205–p208);
nothing is left selected and the set is Previous (p217); in 3D about the base point, elevation, a
line's rise and thickness included (p214), in a turned or tilted UCS (p215, p216); a hatch's
pattern scale and a dimension's measurement scale (p212); an elliptical arc keeps its parameters
and ratio (ellipse/p323); the drag as ROTATE's, scaled, Reference's fields holding their defaults
(desktop d06, d08; under Copy unprobed); `ES` from the Spanish `acad.pgp` (p161)

**Missing:** Enter at Points' `Specify first point:` or ` Specify second point:` ends the command
unscaled (AutoCAD's console scales by its cursor's reading there, p183, p184); a tiny factor is applied in silence, where AutoCAD
says `Extremely small scale factor ignored.` (es `Factor de escala demasiado pequeño ignorado.`,
table 21197, p170): the threshold and what follows are **unverified** (the console read its cursor
after it); the drag's ghost as MOVE's (each object's colour only)

### `MIRROR` / `MI` · es `SIMETRIA` / `SI` · pt-BR `ESPELHAR` / `ESP` · fr `MIROIR` / `MI` · it `SPECCHIO` / `SP` · de `SPIEGELN` / `SP` · ru `ЗЕРКАЛО` / `З` · pl `LUSTRO` / `LUS` · cs `ZRCADLI` / `ZI` · hu `TÜKRÖZ` / `TU`

**Implemented:** `Select objects:`, `Specify first point of mirror line:`,
`Specify second point of mirror line:`, `Erase source objects? [Yes/No] <No>:` (es
`Precise primer punto de línea de simetría`, `Especifique segundo punto de línea de simetría` —
Autodesk's table words the two otherwise —, `¿Borrar objetos de origen? [Sí/No] <No>`, `S` its
Yes, p231); both points 2D: FOO, `x,y,z`, `*x,y` and Enter say `Invalid 2D point.` (es
`Punto 2D no válido.`) and ask again (p226, p228, p229, p233, p234, p241); a number at the second
point runs from the first towards the cursor (p238); a mirror line of no length (`@`, the first
point again) says `Points must be distinct.` (es `Los puntos tienen que ser distintos.`, table
21153) and ends, U naming MIRROR (p235, p236, p248); No's copies go in drawing order whatever the
pick order, so ERASE Last takes the later one's (p284); LASTPOINT is the second point, No and Yes
(p239); each run is one step U names (p246, p247); the mirror plane holds the two points and the
UCS's Z (p286); MIRRTEXT 0's result: a TEXT, MTEXT or ATTDEF keeps reading as it did in the
reflection of its box (a TEXT's the ink's), its justification kept — one the reflection moves to
the other side of the half-plane of directions in (−90°, 90°] turns half round, its point at the
image of the box's far end along the baseline (Right's at the image of the baseline's start,
Middle's at its own image, text/p337); one it stands on its head flips across the baseline (a BL
Agh at 0,0 about y = 20 at 27.019, here 26.855 by Arimo's ink, text/p331, p338); a right angle counts
by that half-plane too, 90° rightward and 270° leftward, so about y = x a text at 270° reads at
180°, about y = −x at 0°, and two mirrors give it back (trim/p01, p02); MTEXT's attachment swaps
left and right, or top and bottom (p283, p290–p294); a mirrored spline keeps its +Z normal, as
AutoCAD's does (spline/p320), unlike an ellipse; the reflection drags as MOVE's set, the originals
keeping the selection's glow, the amber dashed line from the first point, both still drawn at
`Erase source objects?` (desktop d10); `SI` from the Spanish `acad.pgp` (p221); a hatch's loops
reflect, its bulges negated, and its pattern keeps its angle, origin and scale, as MIRRHATCH 0
(hatch/p314, p316, p350–p354; p282 its 0° about the Y axis); a block reference negates its X scale
and its rotation reflects and turns half round, so one at 30° about the Y axis reads 330°
(blocks/p332), its attributes kept readable

**Missing:** MIRRTEXT, the variable: 0 only, never mirrored text; MIRRHATCH, the variable: 0 only,
a pattern never reflected (a hatch inside a mirrored block reference is drawn reflected with it, its
reflection the reference's, as AutoCAD's, blocks/p230; EXPLODE keeps its pattern, p227); a text inside a mirrored block reference, which AutoCAD mirrors with the block whatever
MIRRTEXT (Autodesk's support article), turns back here as a loose one; a hatch tilted to the UCS,
whose pattern is reflected with it; the drag's ghost as MOVE's (each object's colour only); an ellipse's
normal: AutoCAD turns a mirrored ellipse over, its normal −Z, its parameters kept and its major
axis on the mirrored end (ellipse/p320, p321), where this app keeps +Z and reflects the range, the same curve — its Start angle and End angle (260° and 350°
where AutoCAD reads 10° and 100°), and BREAK of it keeping the other piece (p329: AutoCAD keeps
three quarters, Area 3570.243), differ. WHY not built: an ellipse turned to −Z no longer reads in
plan here, so TRIM, EXTEND, BREAK, OFFSET, JOIN, HATCH and its grips would refuse it (ELLIPSE-D43)

### `ARRAY` / `AR` · es `MATRIZ` / `MA` · pt-BR `MATRIZ` / `MA` · fr `RESEAU` / `RE` · it `SERIE` / `SR` · de `REIHE` / `RH` · ru `МАССИВ` / `МС` · pl `SZYK` / `SZ` · cs `POLE` / `PO` · hu `KIOSZT` / `KI`

**Implemented:** `Select objects:` (MOVE's counts, a preselection counted), then
`Enter array type [Rectangular/PAth/POlar] <Rectangular>:` (es
`Indique el tipo de matriz [Rectangular/CAmino/POlar] <Rectangular>:`), Enter taking Rectangular,
anything but a keyword `Invalid option keyword.` (es `Opción no válida.`) and the question again;
the set is handed to ARRAYRECT, ARRAYPATH or ARRAYPOLAR, which go on from their `Type = …` line
without asking for objects again (AutoCAD 2027's console, arrays/p100, p101, p103, p104, p204). The
run stays ARRAY's: one undo step, which U names ARRAY, ARRAY heading the prompts, and Enter at
`Command:` repeats ARRAY (what AutoCAD heads them with and U writes after ARRAY: **unverified**)

**Missing:** ARRAYTYPE as the default (AutoCAD's is 0, Rectangular, p00; whether ARRAY sets it to
the last type chosen: **unverified**, so `<Rectangular>` always)

### `ARRAYRECT` · es `MATRIZRECTANG` · pt-BR `MATRIZRETANG` · fr `RESEAURECT` · it `SERIERETTANG` · de `REIHERECHTECK` · ru `МАССИВПРЯМОУГ` · pl `SZYKPROST` · cs `OBDPOLE` · hu `KIOSZTNÉGYSZ`

**Implemented:** `Select objects:` (MOVE's counts; ARRAY's set),
`Type = Rectangular  Associative = Yes` (es `Tipo = Rectangular  Asociativa = Sí`, arrays/p01,
p04), `= No` (es `= No`) once ASsociative No is the answer, then
`Select grip to edit array or [ASsociative/COUnt/Spacing/COLumns/Rows/Levels/eXit]<eXit>:` (es
`Seleccione un pinzamiento para editar la matriz o [Asociativa/COntar/Espaciado/Columnas/Filas/Niveles/Salir] <Salir>`,
pt-BR `[ASsociativa/CONtagem/Espaçamento/COLunas/Linhas/Níveis/saIr]<saIr>`: its default touches
the list in English and pt-BR, not in Spanish, as each console writes it, p01, p04, p100, and so
ARRAYPOLAR's and ARRAYPATH's)
over a live preview — the items as the drawing will draw them, each in its own colour, linetype and
lineweight, the source hidden and drawn as item 1 (desktop arrays/d01-1) — 4 columns along the UCS's X and 3 rows along its Y, one and a
half times the selection's extents apart, its width and height measured along the UCS's axes (1 where it has
none; p165, p168); a point or a number typed there is taken and the prompt asked again
without a word (p109, p129); ASsociative asks `Create associative array [Yes/No] <Yes>:` (es
`Crear matriz asociativa [Sí/No] <Sí>:`, AcArrayRes:5609; p04–p06), its default the answer
in force, which ARRAYRECT, ARRAYPOLAR and ARRAYPATH share for the session (p364: the next run says
`Associative = No`; WHY the session and not the drawing: AutoCAD keeps ARRAYASSOCIATIVITY in the
registry, a drawing saved at 1 opening at 0 after `_AS _N`, p422; typed as a variable too, SETVAR,
a step U takes back, workspace/p214, p218); COUnt asks `Enter the number of columns <4>:` and
`Enter the number of rows <3>:`, Spacing
`Specify the distance between columns or [Unit cell] <15>:` and
`Specify the distance between rows <1>:` (pt-BR `Especifique a distância entre linhas <6>:`, its
answer against the colon, where Rows' is `Especificar … ou [Total/Expressão] <6>: `, p116, p131;
es the unit cell's, `…celda de unidad:0,0`, p157) — the defaults without trailing zeros, at the drawing's
precision, as AutoCAD writes them (`<6>`, `<-4.3514>`; p116, p130) — Unit cell asks
`Specify first corner point of unit cell:` and `Specify opposite corner:`, picked or typed (a
typed corner read as any typed point, `*x,y` in the WCS, p147), and the cell's sides along the
UCS's axes are the distances between columns and rows (negative to the left or below); neither
corner moves LASTPOINT (p148); Enter at the first corner leaves them (p124), at the opposite one
too (p129: whether it keeps the spacing is **unverified**), a positive number at the first makes
both that (a square cell, p126) and a number at the opposite one is a direct distance from the
first (p130), `FOO` or `0` at the first says `Requires numeric nonzero value.` and leaves Unit
cell (p125, p127; a negative number too, AutoCAD 2023's), at the opposite one `Invalid point.`
(p128) (es `[célula de Unidad]`, `Precise primer punto de esquina de la celda de unidad`,
`Precise esquina opuesta`, `Necesita un valor numérico distinto de cero.`) —, COLumns the number
and the distance of the columns, Rows those of the rows and
`Specify the incrementing elevation between rows <0>:` (each row that much higher), Levels
`Enter the number of levels <1>:` and `Specify the distance between levels or [Total] <1>:`, the
levels stacked along the UCS's Z, each on top of its row's elevation (arrays/p430, p438; under
`_UCS _X 90` along the WCS's −Y, p439), its default one and a half times the set's rise along the
UCS's Z, 1 where it has none (p436, p437: 9 for a line rising 6, 6 for a circle 4 thick; p432:
31.5 for an array of four levels 7 apart), the count refusing as COLumns' and the distance 0 as the
others (p431), two points measuring it in space (p435: `0,0,0` to `0,3,4` is 5); Total
`Enter total distance between start and end levels <2>:` the first level to the last, offered as
(levels − 1) × spacing, the spacing itself with one level, and shared among the steps (p433: −10
over 3 levels is −5 apart; p434: 10 with one level is 10), `FOO` there
`Requires numeric distance or two points.`, `0` `Value must be nonzero.` (p433); each answer the
next default of the run, a new run starting at 1 level (p432) (es
`Indique el número de niveles`, `Especifique la distancia entre niveles o [Total]`,
`Introduzca la distancia total entre los puntos inicial y final niveles`; pt-BR
`Insira o número de níveis`, `Especificar a distância entre níveis ou [Total]`,
`Insira a distância total entre níveis inicial e final`; p430, p433); es
`Indique el número de columnas`, `Especificar la distancia entre columnas` (Spacing's; COLumns'
`Especifique…`), `Especifique la elevación incremental entre filas`; a count refuses 0
(`Value must be positive and nonzero.`, p111) and a fraction
(`Requires a positive nonzero integer or option keyword.`, p113) and more than 32767
(`Requires an integer between 1 and 32767, or option keyword.`, as ARRAYPOLAR's, p279); the
preview draws the first 1000 cells (as ARRAYPOLAR's); a distance refuses 0 with
`Value must be nonzero.` (es `El valor debe ser diferente de cero.`) and asks again, where the
elevation takes it (p117, p120, p135, p431); `FOO` at Spacing's rows says
`Requires numeric distance or two points.` (es `Requiere una distancia numérica o dos puntos.`),
at the other distances `…, two points, or option keyword.` (p121, p138); `'ZOOM` at any prompt,
a count's too, resumes it (p154, p157, p158); eXit or Enter makes the array object below, or with
ASsociative No the copies, in the drawing's order whatever the pick's (p167), with the source's
layer, colour, lineweight and Z (p164, p166), a copy on each level (p440), the source kept; one undo step (U writes
`ARRAYRECT`, p159); Escape at the main prompt makes it too, the prompt written with `*Cancel*` (es
`*Cancelado*`; desktop d08, d08b), at a value's prompt with the values given before it
(**unverified**: the desktop showed the main prompt only), before the main prompt nothing.

**The Array tab**, the selection's (RBN_01740317, RBN_01740329, RBN_01740323; AcContextualTabSelectorRules.xaml's
AcRectangularAssociativeArraySelected and its twins: one array selected at `Command:`), in front
as it opens and the tab before it back as the selection goes: Type, and the array's Properties rows
— a grid's Columns, Rows and Levels, each with Between and Total (the span its count and spacing
give, the spacing itself with one, sel-arr-rect: Levels 1, Between 1, Total 1; a Total typed sets
the spacing), Increment in Rows' slide-out; a ring's Items, Between and Fill, Rotate Items and
Direction (lit counter-clockwise, sel-arr-polar); a path's Items and Between (greyed by Divide),
Method ▾ and Align Items. A field's edit applies to the array with no line written and U names
nothing (`Command: _U` alone, sel-arr-rect-col5); what its row refuses is put back in silence;
a locked array is left out as the palette leaves it, dropped from the set with its dialog (what
AutoCAD's tab does there **unverified**).

**The Array Creation tab** (`docs/coverage/workspace.md`, Ribbon): from the main prompt on
(ARRAYCREATION 1 there, 0 at `Select objects:`, p450), Columns (Columns, Between), Rows (Rows,
Between; Increment in its slide-out), Levels (Levels, Between, Total), Associative and Close Array;
a field is what COLumns', Rows' and Levels' prompts take, what they refuse put back with no line written (desktop 2026-11-26, arr-zero, arr-abc), Total the
spacing it gives, Associative ASsociative's answer and Close Array eXit, with no echo (the desktop answers its prompt with a hidden `UPdate` and writes nothing, arr-enter).

The array object (the three commands'): one block reference, named for its kind — `Array
(Rectangular)`, `Array (Polar)`, `Array (Path)` (es `Matriz (rectangular)`, `Matriz (polar)`,
`Matriz (de ruta)`; AcArrayRes 9575, 39923, 887) in the palette's title, the rollover, the
selection list and the palette's object filter, a type of its own there (properties/d06-2) — to an anonymous block `*U<n>` holding the source where it stood, the source
consumed into it (p01–p03, p400); on the current layer, colour, linetype and lineweight, the
objects inside keeping theirs, those on layer 0 shown on its layer as in any block (p403); at the
source's extents centre (p403, p404), its Z the middle of the source's rise (p436: Z 3 for a line
from Z 0 to 6; p437: 2 for a circle 4 thick; primitives/p413: 2.5 for a box 5 high), ARRAYPOLAR's at the centre, the extents centre its base point
(p405), ARRAYPATH's at the path's start (p406). Its items are derived from its parameters, kept in
the block's coordinates, so they are drawn, picked, bounded and snapped to as the drawing's own: a
pick on any item takes the array (p408), `_END` finds an item's end (p412), and MOVE, COPY (a
second array, p410), ROTATE, SCALE, MIRROR, STRETCH and its move grips carry it whole, its levels
too (p444); EXPLODE gives each item's objects, item by item — column by column, row by row, then
level by level (p438) — on their own layers (p402, p415, p418); U puts the source
back with its id (p409); the file keeps it, its levels too (p411a, p411b, p443); PASTECLIP lands it with an anonymous
block of its own. Its block is in no list of blocks (INSERT's `?` and default, BLOCK's `?`, the
Blocks palette), a typed `*U1` is no block INSERT finds, -PURGE's `*` deletes it by name once unused
(blocks/p147), and a drawing is saved without one no reference places any more (whether AutoCAD's
save drops it: **unverified**). Selected at `Command:` it
wears the array's grips, not an insertion grip (desktop d11; es d04–d06): rectangular — a square at
the base point, arrows at the second column and row and at the last column and row, pointing along
them, a square at the far corner; polar — squares at the base point and the centre, an arrow at the
second item's base point pointing round the ring, the ring drawn grey through the base point; path —
a square at the path's start and, by Measure, an arrow the spacing along the path. Their default
drags, each one undo step U names `Grip Edit` (d14–d16): the base square and the ring's centre move the array; a count
arrow sets `floor(|d| / s) + 1`, `d` the cursor's projection on its axis from the base, the spacing
taking d's sign (43 and 47 at 8 are 6 columns, `13,6` too, −10 is 2 at −8; d14a–d14c, d14e, d14k),
the corner both counts (d14g); a spacing arrow the projection itself (d14i, d14j); the polar base the
radius, `|cursor − centre|`, the base point staying on its ray and the source, item 1, going with it
(d15a, d15d; the block untouched, a copied array sharing it); the angle arrow the angle between, the
fill becoming `(items − 1) × angle` (45° is 225, d15e), a fill past 360° refused and the grip left
hot (d15c), as a count past 32767 is; the path arrow the spacing along the path, as many items as
fit (10.08 on an 80 path is 8, d16b); the preview is the array the release makes, drawn as the
drawing draws it, with a dashed line from the grip to the cursor (d14a-1). A number typed while a
grip is hot is its count (d17: 6 columns), its spacing, the radius or the angle between (the last
three **unverified**, ARRAYS-D72). With one column or row its count arrow and the corner are left
out, a Divide path array shows its base square only (**unverified**: d06 was Measure), and with two
the count arrow lies on the spacing arrow and is the one a click takes (**unverified**). At
ARRAYRECT's, ARRAYPOLAR's and ARRAYPATH's main prompt the preview wears the same grips, drawn and
picked as at `Command:` (desktop d18-1, d02-2, d03-2; es d01-1), the ring left out (d02-2), the one
under the cursor hot (es d01b-1), whatever ASsociative says (**unverified**: no desktop run with
No): a click on one makes it hot and the preview follows the cursor with its drag, the grips hidden
and a dashed line from the grip (d18c-1); a second click, or the release of a drag, takes it and asks
the main prompt again (d18c: 32 at 6 apart is 6 columns); a number typed while it is hot is its
value, as at `Command:`; Enter while a count grip is hot says
`Requires an integer between 1 and 32767, or option keyword.` (d18d; AutoCAD's own `1 an 32767` not
copied, ARRAYS-D77) and asks the main prompt again, at any other grip goes back saying nothing
(**unverified**); Escape while a grip is hot is Escape at the main prompt, the array made as it stood
before the drag (**unverified**); a move grip moves the whole preview, the source with it, and the
ring's radius its source, loose copies' too (both **unverified** mid-command); the run stays one undo
step (d18c: U echoes `ARRAYRECT`). Its
Properties palette (d13; es d07) has no Block group: Geometry `Base X`, `Base Y`, `Base Z`
read-only (the base point, a ring's its own), a ring's `Center X`, `Center Y`, `Center Z` read-only
and `Radius` (d20f: 20 puts the base point at 23,45), a path array's `Path length` read-only; Misc —
rectangular `Columns`, `Column spacing`, `Rows`, `Row spacing`, `Row elevation increment`,
`Levels`, `Level spacing` (their edits as Rows' and Row spacing's: **unverified**) and
`Included axis angle` 90 read-only (d20a: Columns 5); polar `Direction` (`Counter-clockwise`,
`Clockwise`), `Items` (the fill kept, d20c: 8 are 45 apart), `Angle between items` (the fill
`(items − 1) × angle`, d20d: 30 is 150, refused past 360°), `Fill angle` (the items kept, d20e: 180
is 36 apart), `Rotate items` (Yes / No); path `Method` (`Divide`, `Measure`, Measure going on from
Divide's spacing), `Items` (by Measure no more than fit: d20g **unverified**), `Item spacing` (the
items as many as fit, d20h: 10 is 9; by Divide its even share, read-only: **unverified**), `Align
items` (Yes / No); each edit one undo step, which U names `Modify Property` (d20); es `Columnas`, `Espacio entre columnas`, `Filas`,
`Espacio entre filas`, `Incremento de elevación de fila`, `Niveles`, `Espaciado de niveles`
(pt-BR `Níveis`, `Espaçamento entre níveis`), `Incluye el ángulo de eje`, `Centro X`,
`Radio`, `Dirección` (`En el sentido antihorario`, `En el sentido horario`), `Elementos`,
`Ángulo entre elementos`, `Ángulo de relleno`, `Girar objetos`, `Longitud de trayectoria`, `Método`
(`Dividir`, `Medir`), `Espaciado entre elementos`, `Alinear elementos` — those d07 cuts short
(`Espacio entre colum…`, `Incremento de eleva…`, `Incluye el ángulo de…`, `Ángulo entre eleme…`,
`Espaciado entre ele…`, `Longitud de trayect…`) completed from the installed `es-ES/ax26res.dll`
by id, 1189–1212 (ARRAYS-D76; the language review of 31/10/2026)

**Missing:** the array's grips' hover menus (d12; es d04–d06) — the rectangular base `Move`, `Level Count` (es `Desplazar`,
`Conteo de niveles`), the last column's `Column Count`, `Total Column Spacing`, `Axis Angle`
(`Conteo de columnas`, `Espaciado total de columnas`, `Ángulo de eje`), the last row's `Row Count`,
`Total Row Spacing`, `Axis Angle` (`Conteo de filas`, `Espaciado total de filas`, `Ángulo de eje`),
the corner's `Row and Column Count`, `Total Row and Column Spacing` (`Conteo de filas y columnas`,
`Espaciado total de filas y columnas`), the polar base's `Stretch Radius`, `Row Count`,
`Level Count`, `Item Count`, `Fill Angle` (`Radio de estiramiento`, `Conteo de filas`,
`Conteo de niveles`, `Conteo de elementos`, `Ángulo de relleno`), the path base's `Move`,
`Row Count`, `Level Count` (`Desplazar`, `Conteo de filas`, `Conteo de niveles`); the spacing
arrows, the ring's centre and its angle arrow have none — and Ctrl cycling them while a grip is hot
(d14a-1: `Press Ctrl to cycle between:`), so Total, Axis Angle, Level Count and Item Count from a
grip, as no object's hover menu is built (drafting-aids.md); the value a hovered grip shows
(`Columns = 4`, `8`, `18`, `60°`; d12); the grips' lines at the command line, at `Command:` and at
the main prompt, as no grip writes its own here — `** COLUMN COUNT **`, `Columns = 4`, `Specify number of columns:`;
`**COLUMN SPACING **`, `Specify distance between columns or [Base point]:`; `** ROW COUNT **`,
`Rows = 3`, `Specify number of rows:`; `** ROW SPACING**`,
`Specify distance between rows or [Base point]:`; `** ROW AND COLUMN COUNT **`,
`Rows = 3, Columns = 4`, `Specify number of rows and columns:`; `** MOVE **`,
`Specify destination point or [Base point/Copy/Undo/eXit]:`; `** STRETCH RADIUS **`,
`Specify radius or [Base point/Copy/Undo/eXit]:`; `** ANGLE BETWEEN ITEMS **`,
`Specify angle between items:`; `** ITEM SPACING **`, `Distance between items or [Base point]:`
(d14–d16, spaced as AutoCAD writes them) —; a number typed at the corner, and a point typed while a
move grip is hot at the main prompt; the
palette's Base X and Base Y edits, which move the base point alone, the items staying (d20b: the
Base point option), and Center X, Y and Z edits (**unverified**); the palette's rows of options not
built — a ring's or a path array's Rows, Row spacing, Row elevation increment, Levels and Level
spacing, Start offset, Fill entire path (d13); ARRAYPOLAR's and ARRAYPATH's base point's Z for a
source with a rise (**unverified**: no probe); a level grip in a 3D view (`** LEVEL COUNT **`, `** LEVEL SPACING **`,
`** TOTAL LEVEL SPACING **`, AcArrayRes 5729–5731: whether one shows, **unverified**, no desktop
pass); ARRAYEDIT (p419–p421) and
ARRAYCLOSE, and so the selection's Array tab's Base Point (`^C^C_arrayedit _b \_x`), Options (Edit
Source, Replace Item, Reset Array: `_s`, `_rep`, `_res _x`) and Close Array (`^P_ARRAYEDIT
_caNcel`: with the array selected ARRAYEDIT skips `Select array:`, CAncel ends it writing nothing
more, the selection dropped, U naming `ARRAYEDIT`; console 2026-11-27), as well as that tab's Rows
and Levels of a ring or a path, a path's Total and Z Direction, and a path's count toggle (Fill
entire path, which the array does not keep here: sel-arr-path shows Items and Total greyed under
Measure), and the selection's maximum for contextual tabs (OPTIONS › Selection › Contextual Tab
States); no cap on the items but 32767 each way, a large array costing what as many loose
copies cost to draw and pick; Unit cell's rubber band dashed, as the trace's UseDashedLine 1 says (p123;
solid here: **unverified** on the desktop); Base point (`Specify base point or [Key point] <centroid>:`, es
`Especifique un punto base o [punto Clave] <centro de gravedad>:`, p140); Total at COLumns' and
Rows' distances (`Enter total distance between start and end columns <12>:`, `… rows`, es
`Introduzca la distancia total entre los puntos inicial y final columnas <12>:`, `… filas`, p133,
p136; as Levels', (columns − 1) × spacing offered, p434: 3 columns 6 apart offer 12); the hidden clicK (an integer asked with no prompt, `FOO` refused with
`Requires a positive nonzero integer.`, es `Requiere un nº entero positivo que no sea cero.`, p141)
and UPdate (the main prompt asked again, p142); the counts' `[Expression]` and the distances'
`[Total/Expression]`, which AutoCAD lists (p131, p135, p139; English spells the elevation's
`[Expresson]`), Levels' too (`Enter expression<1>:`, p442: `2*3` is 6 levels); MAXARRAY's message (MAXARRAY is nil in 2027, p00: **unverified**); Expression (WHY not built: it
ties an associative array to the drawing's parameters, and with no Parameters Manager it would only
be a calculator; 2027's console: `Enter expression<4>:`, es
`Introduzca la expresión<4>:`, p134; AutoCAD 2023's: arithmetic with `^`, `%`, parentheses and
functions — `sqrt(16)`, `max(2,5)`, `SQRT(9)` — refusing `FOO` with
`The syntax is incorrect or a variable is not defined.  Reenter the expression or value.` and a
fraction with `Requires an integer between 1 an 32767, or option keyword.`)

### `ARRAYPOLAR` · es `MATRIZPOLAR` · pt-BR `MATRIZPOLAR` · fr `RESEAUPOLAIRE` · it `SERIEPOLARE` · de `REIHEKREIS` · ru `МАССИВКРУГ` · pl `SZYKBIEGUN` · cs `POLÁRPOLE` · hu `KIOSZTPOLÁRIS`

**Implemented:** `Select objects:` (MOVE's counts; ARRAY's set), `Type = Polar  Associative = Yes`
(es `Tipo = Polar  Asociativa = Sí`, p02; `No` as ARRAYRECT's), `Specify center point of array:` (es
`Especifique el punto central de la matriz`, arrays/p201), where Enter says
`Point or option keyword required.` (es `Se requiere un punto o una opción.`) and asks again (p206);
then `Select grip to edit array or [ASsociative/Items/Angle between/Fill angle/ROTate items/eXit]<eXit>:`
(es `[Asociativa/Elementos/ángUlo entre/ángulo de Relleno/Girar objetos/Salir] <Salir>`; ASsociative
as ARRAYRECT's, p05) over a live preview, 6
items over 360° at first, drawn as ARRAYRECT's, nothing marking the centre, and no preview while the
centre is asked (desktop d02-1, d02-2); a point or a number typed there is taken and the prompt asked again
without a word (p208, p209); `R` asks `ROWs or ROTate?`, as AutoCAD's declared ROWs makes it
(p210). Items `Enter number of items in array <6>:` refuses 0 or less with
`Value must be positive and nonzero.`, a fraction with
`Requires a positive nonzero integer or option keyword.` and more than 32767 with
`Requires an integer between 1 and 32767, or option keyword.` (es
`Requiere un nº entero entre 1 y 32767, o una opción.`; p212, p278, p279); Angle between
`Specify angle between items <60>:` refuses 0 or less with `Value must be positive and nonzero.`
(es `El valor debe ser positivo y diferente de cero.`, p214) and makes the fill that many steps,
the ring's direction kept, and a full turn once they reach 360°, asking nothing (p267–p271); Fill
angle `Specify the angle to fill (+=ccw, -=cw) <360>:` keeps the count, its sign the ring's
direction, which Enter keeps (p216, p274, p276, p277), refuses 0 with
`The parameter cannot be set to 0.  Enter a non-zero number or expression.` (es
`El parámetro no se puede establecer en 0. Introduzca un número distinto de cero o una expresión.`,
p219) and takes one beyond a turn as its remainder (400 is 40°, p217; 720 and −400
**unverified**: here a whole number of turns is a full one, −400 is 40° clockwise); a whole turn
spaces the items fill / count, any other fill / (count − 1); both angles take two points (p265)
and show their defaults unsigned, without trailing zeros, at the drawing's precision (`<60>`,
`<33.33>`, `<100>` at AUPREC 2, p264, p275); ROTate items `Rotate arrayed items? [Yes/No] <Yes>:`
(es `Indique el número de elementos de la matriz`, `Indique el ángulo entre elementos`,
`Precise el ángulo que se debe rellenar (+ =antihorario, -=horario)`,
`¿Girar elementos de la matriz?`); eXit or Enter makes the array object (ARRAYRECT's), at the
centre (p02, p405), or with ASsociative No the copies with the source's layer and colour (p05,
p249), one undo step; the preview draws the first 1000 items (WHY: a count of thousands
redrawn on every move would hang the page), the commit all of them; Escape as ARRAYRECT's once the
centre is given, before it nothing (**unverified**: the desktop's polar run, d08c, was inconclusive).
**The Array Creation tab** (ARRAYRECT's), from the main prompt on (ARRAYCREATION 2 there, 0 at the
centre, p451): Items (Items, Between, Fill), Associative, Rotate Items and Direction, lit while the
ring runs counter-clockwise and answering Fill angle with the other sign

**Missing:** the array's grips' menus, as ARRAYRECT's; Base point, at the centre and the main
prompt (`Specify base point or [Key point] <centroid>:`, es
`Especifique un punto base o [punto Clave] <centro de gravedad>:`, p253, p255); Axis of rotation
(`Specify first point on axis of rotation:`, `Specify second point on axis of rotation:`, es
`Especifique el primer punto en el eje de rotación:`,
`Especifique el segundo punto en el eje de rotación:`, p254); ROWs, declared here only so `R` is
ambiguous and refused when typed (es `Filas`; `Enter the number of rows or [Expression] <1>:`,
`Specify the distance between rows or [Total/Expression] <6>:`,
`Specify the incrementing elevation between rows or [Expresson] <0>:`, es
`Indique el número de filas o [Expresión] <1>:`,
`Especifique la distancia entre filas o [Total/Expresión] <6>:`,
`Especifique la elevación incremental entre filas o [Expresión] <0>:`, p256); Levels
(`Enter the number of levels or [Expression] <1>:`,
`Specify the distance between levels or [Total/Expression] <1>:`, es
`Indique el número de niveles o [Expresión] <1>:`,
`Especifique la distancia entre niveles o [Total/Expresión] <1>:`, p257); the hidden clicK (an
integer asked with no prompt, `Requires a positive nonzero integer.`, es
`Requiere un nº entero positivo que no sea cero.`, p258) and UPdate (the main prompt asked again,
p259); Expression (`Enter expression<6>:`, es `Introduzca la expresión<6>:`, p260; WHY not built:
as ARRAYRECT's) and the `[Expression]`, `[EXpression]` the value prompts list; the 360° overrun question
(`Adjust angle between to fit items to 360 degrees?`, table 5669), which the console never asks
(p267): whether the desktop does is **unverified**

### `ARRAYPATH` · es `MATRIZCAMINO` · pt-BR `MATRIZCAMINHO` · fr `TRAJECTOIRERESEAU` · it `SERIETRAIETT` · de `REIHEPFAD` · ru `МАССИВТРАЕКТ` · pl `ŚCIEŻKASZYK` · cs `KŘIVPOLE` · hu `KIOSZTÚTVONAL`

**Implemented:** `Select objects:` (or ARRAY's set), `Type = Path  Associative = Yes` (es
`Tipo = Ruta  Asociativa = Sí`, p03; `No` as ARRAYRECT's), `Select path curve:` (es `Seleccione la curva de trayectoria`): a
line, an arc, a circle or a polyline, one segment or many (arrays/p308), level with the UCS; a
pick on one of the arrayed objects says
`Objects selected to be arrayed may not be selected as path curve.` and `1 was filtered out`
(p347), on any other object `1 was filtered out` (p346), on a curve on a locked layer
`1 was on a locked layer.` (es `1 estaba en una capa bloqueada.`, p338), the prompt asked again
each time; Enter asks it again (p349); a typed object snap is the pick, at its point (p342,
p343); the selection modes typed there — Window, Last, Crossing, BOX, ALL, Fence, WPolygon,
CPolygon, Previous, AUto — take the newest curve they find, after `1 was on a locked layer.` for
each locked one (a find of locked ones alone asks again, p339–p341); Last leaves out the arrayed
objects with `1 was filtered out` (p353); Previous and ALL first say the arrayed objects' line and
count all they found as filtered out, ALL still taking the curve (`2 were filtered out`, p354,
p356); a mode finding none says `No object found` (AutoCAD 2023's console; 2027's unprobed); a
point typed there picks as a click does, one on nothing — typed or clicked — starts a window
(`Specify opposite corner:`) that says nothing when it finds nothing (p348); LASTPOINT stays as
it was (p342, p357); its rollover is every single pick's (desktop d03-1). An open path runs from
the end nearer the pick — clicked, typed, snapped, a window's opposite corner, a fence's or a
polygon's last point (p300, p303, p342, p343, p376–p378); an exact midpoint, which AutoCAD breaks
either way (p06, p310, p344), runs from the curve's start here —; a circle from its angle 0,
counter-clockwise, wherever it is picked (p301, p315); a closed polyline from its first vertex,
its own way round (**unverified**). Then
`Select grip to edit array or [ASsociative/Method/Items/Align items/eXit]<eXit>:` (es
`[Asociativa/Método/Elementos/ALinear elementos/Salir] <Salir>`; pt-BR's answer written against
the colon, `…/saIr]<saIr>:2.5`, AcArrayRes 5644, p332, where ARRAYRECT's and ARRAYPOLAR's have
the space; ASsociative as ARRAYRECT's, p06)
over a live preview, the items drawn as
ARRAYRECT's and the path as the drawing draws it (d03-2); a point or a number typed there is taken and the prompt asked again
without a word (p328, p329). Method `Enter path method [Divide/Measure] <Measure>:`, Measure
going on from Divide's spacing (p334); Items by Divide `Enter number of items along path <17>:`,
by Measure `Specify the distance between items along path <6>:` (a distance or two points; 0 or
less `Value must be positive and nonzero.`; the defaults without trailing zeros, p307, p332,
p334), `Maximum items = 11` — said again before the count is asked again after a refusal or a
transparent command (p367, p373) — and `Specify number of items or [Fill entire path] <11>:`, a
count over the maximum taken as it (p373), Enter keeping the count (p375); a count up to 32767,
as ARRAYPOLAR's (p279), the preview the first 1000 items; Align items
`Align arrayed items to path? [Yes/No] <Yes>:` (es from the table; p330, p331, p336 refuse as the
console does). Measure at first, the items one and a half times the larger side of the set's
extents along the UCS's axes apart (p06, p310), filling the path: floor(L/s) + 1 items on an open
path, the last ones past its end as far as the source stands from it (p06), floor(L/s) on a closed
one (p301); Divide keeps the count, L/(n − 1) apart on an open path, L/n on a closed one (p306,
p374). The source stays where it is as item 1; item k is the source moved by how far the path's
point at k steps is from its start and, aligned, turned about that point as far as the path's
direction has turned there (p302, p303, p305, p308); Align No only moves it (p304). eXit or
Enter makes the array object (ARRAYRECT's) at the path's start, keeping the path's geometry and
which object it was (p03, p406), or with ASsociative No adds the copies, the source's layer, colour
and Z (p06, p309, p312, p316), one undo step U names (p369); the path is left in place, and erasing
it leaves the array (p416); Escape as ARRAYRECT's once the path is picked (desktop d08c: the copies
kept), before it nothing. **The Array Creation tab** (ARRAYRECT's), once the path is picked
(ARRAYCREATION 3, **unverified**: p452 never reached the main prompt): Items (Items, and Between,
Measure's spacing, the count kept within the path as Enter keeps it at the count's prompt, greyed
by Divide, which shows its share), Associative, Method ▾ (Divide, Measure) and Align Items; the
count's toggle before Items (desktop arraypath-tab; its tooltip TT_AcPathArrayItemCount's, "Allows
the number of items to be automatically calculated from the length of the path curve"), Fill
entire path: lit at first, Items greyed and all that fit, a new Between filling again, until the
toggle is turned off or a count is typed at the count's prompt, its Fill entire path lighting it
again (a spacing typed at Items while it is lit offers all that fit there, **unverified**; a
grip's spacing fills again too; a count given under Divide turns it off as well, Measure then
keeping that count, p334); under Divide it is not there, Items' glyph alone as Between's (desktop 2026-11-27, ap-divide)

**Missing:** the array's grips' menus, as ARRAYRECT's; the array following its path
(p407: STRETCH of the path's end from 100 to 50 leaves 9 items; WHY not built: the array keeps the
path's geometry and id, ARRAYS-D9, and following an edit of another object is associativity no
object here has yet); Group at `Select path curve:` (`Enter group name:`, es `Indique nombre de grupo:`,
`Invalid group name.`, es `Nombre de grupo no válido.`, p355; `*Invalid selection*` here);
splines and ellipses as paths (p359, p360; filtered out here); a path not level with the UCS,
which AutoCAD arrays along in 3D (p311; a sloping line is arrayed in plan here); Base point
(`Specify base point or [Key point] <end of path curve>:`, es
`Especifique un punto base o [punto Clave] <final de la curva de trayectoria>:`, p317, p318);
Tangent direction (`Specify first point of tangent direction vector or [Normal]:`,
`Specify second point of tangent direction vector:`, es
`Especifique el primer punto del vector de dirección de tangente o [NOrmal]:`,
`Especifique el segundo punto del vector de dirección de tangente:`, p319); Rows
(`Enter the number of rows or [Expression] <1>:`,
`Specify the distance between rows or [Total/Expression] <6>:`,
`Specify the incrementing elevation between rows or [Expresson] <0>:`, es
`Indique el número de filas o [Expresión] <1>:`,
`Especifique la distancia entre filas o [Total/Expresión] <6>:`,
`Especifique la elevación incremental entre filas o [Expresión] <0>:`, p320); Levels
(`Enter the number of levels or [Expression] <1>:`,
`Specify the distance between levels or [Total/Expression] <1>:`, es
`Indique el número de niveles o [Expresión] <1>:`,
`Especifique la distancia entre niveles o [Total/Expresión] <1>:`, p321); Z direction
(`Maintain Z direction for all items in the array? [Yes/No] <Yes>:`, es
`¿Mantener la dirección Z para todos los elementos de la matriz? [Sí/No] <Sí>:`, p322); the
hidden clicK (an integer asked with no prompt, `Requires a positive nonzero integer.`, es
`Requiere un nº entero positivo que no sea cero.`, p323) and UPdate (the main prompt asked again,
p324); Expression (as ARRAYRECT's) and the `[Expression]` the value prompts list; a 3D polyline as the path, filtered out here

### `TRIM` / `EXTEND` · es `RECORTA` / `RR` · `ALARGA` / `AL` · pt-BR `APARAR` / `AP` / `ESTENDER` / `EST` · fr `AJUSTER` / `AJ` / `PROLONGER` / `PR` / `PROLONGE` · it `TAGLIA` / `TA` / `ESTENDI` / `ES` · de `STUTZEN` / `SU` / `DEHNEN` / `DE` · ru `ОБРЕЗАТЬ` / `ОБР` / `УДЛИНИТЬ` / `У` · pl `UTNIJ` / `UT` / `WYDŁUŻ` / `WYD` · cs `OŘEŽ` / `OR` / `PRODLUŽ` / `PD` · hu `METSZ` / `ME` / `ELÉR` / `EL`

**Implemented:** `Current settings: Projection=UCS, Edge=None, Mode=Quick` (es
`Parámetros actuales: Proyección=SCP, Arista=Ninguno, Modo=Rápido`; `Mode=Standard`, es
`Modo=Estándar`; `Edge=Extend`, es `Arista=Alargar`, in Standard mode only), then
`Select object to trim or shift-select to extend or [cuTting edges/Crossing/mOde/eRase]:` (es
`Seleccione un objeto que recortar o use la tecla Mayús y seleccione para alargar, o [aristas de COrte/Captura/MOdo/bOrrar]:`)
and EXTEND's `Select object to extend or shift-select to trim or [Boundary edges/Crossing/mOde]:` —
AutoCAD's words but Project, Fence unlisted as there; objects selected before the command are its
only edges — `Select cutting edges ...` (`Select boundary edges ...`) and `1 found` after the
settings, Standard's edges' prompt skipped, nothing left selected; once the object prompt has had an
answer — a pick, hit, missed or refused, a fence, a window's first corner, a mOde or Edge answer,
Enter at their prompts included — it lists Undo, `…/eRase/Undo]:` (es
`…para alargar, o [aristas de COrte/Captura/MOdo/bOrrar/desHacer]:`, EXTEND
`Seleccione un objeto que alargar o use la tecla Mayús y seleccione para recortar, o [aristas de COrte/Captura/MOdo/desHacer]:`),
which before it is refused as anything else typed is; Undo takes back the command's last edit with
whatever followed it — a refusal, a fence or a window that changed nothing, a transparent
'LTSCALE —, and with no edit left says `Command has been completely undone.` (es
`Todos los efectos del comando han sido deshechos.`) and is listed no more, the trim mode kept and
the edge mode back (the Spanish console's runs disagree among themselves on Undo listed after a
miss and Crossing's window, p298, p301, p303, p308 against p241, p382: the English is followed);
Enter at the object prompt ends the command, but in Quick mode the first one, until an object is
picked or missed, a fence or a window drawn, edges chosen or U taken, is such an answer and asks
again, so the old `TR ⏎ ⏎` still trims; TRIM's eRase (`R`, es `O`) asks
`Select objects to erase or <exit>:` (es `Designe objetos que borrar o <salir>:`),
`Select objects to erase:` (es `Designe objetos que borrar:`) once its set holds something, as
`Select objects:` asks a set of whole objects (its modes, counts and refusal), Enter erasing the set
as one Undo step of the command's and asking the object again — with nothing in the set Enter ends
the command, as the console's does; EXTEND has none (`R` is refused); mOde (`O`, es `MO`) asks
`Enter a trim mode option [Quick/Standard] <Quick>:` (es
`Introduzca una opción de modo de recorte [Rápido/Estándar] <Rápido>:`; EXTEND
`Enter an extend mode option…`, es `…de modo de alargamiento…`), the mode in force its default,
which Enter keeps, anything else `Invalid option keyword.`; the mode is TRIM's and EXTEND's both
(TRIMEXTENDMODE, typed as a variable too: SETVAR, a step U takes back, workspace/p214, p218) and
lasts the session — AutoCAD keeps it in the registry, across sessions; Standard
lists Fence and Edge (`[cuTting edges/Fence/Crossing/mOde/Edge/eRase]`, EXTEND
`[Boundary edges/Fence/Crossing/mOde/Edge]`), starts the command with `Select cutting edges ...` (es
`Seleccione aristas de corte...`; EXTEND `Select boundary edges ...`, es
`Seleccione las aristas de contorno...`) and `Select objects or [mOde] <select all>:` (es
`Seleccione objetos o [MOdo] <seleccionar todo>:`), then `Select objects:` as its set holds
something — Enter with none takes every object, mOde there back to Standard asks it again, to Quick
takes every object, and once the set holds something mOde is `*Invalid*` (es `*No válido*`) and no
more (p283, p389) —, leaves an object no edge crosses, saying
`Does not intersect with the cutting edge.` (es `No se interseca con la arista de corte.`), and
starts a crossing window at a pick on nothing, however it is drawn, its opposite corner asked on the
prompt; switched to mid-command, every object is an edge until some are
chosen; cuTting edges (`T`, es `CO`; EXTEND's Boundary edges `B`) says the settings again,
`Select cutting edges ...` and `Select objects or <select all>:` (es
`Seleccione objetos o <seleccionar todo>:`), in either mode, which stays: the objects chosen are the
only edges — whatever mode follows, and an edge's pieces with it —, Quick still deleting what none
crosses; a line tangent to a circle or an arc cuts it where it touches, a tangent drawn from
`_TAN` to `_TAN` within a double's last bits of the rim too (as a link's bosses are trimmed); a
polyline is cut at its own vertices only when it is an edge itself, and otherwise trimmed
along it, past them, back to the nearest crossings (a closed one cut once refused as
`Curve must intersect cutting edges at least twice.`, p184); Edge (`E`, es `A`, Standard's
alone — Quick refuses it) asks
`Enter an implied edge extension mode [Extend/No extend] <No extend>:` (es
`Indique modo de alargamiento de arista implícito [Alargar/No alargar] <No alargar>:`, No extend
declared `Noextend`, es `No`), the mode in force its default, Enter keeping it; with Extend
(EDGEMODE 1, shared and lasting the session as the trim mode does, typed as a variable too) an edge
cuts, and bounds an
extension, where it would run on — a line both ways, an arc and an elliptical arc round their whole
curve, an open polyline from its ends along its end segments (an arc end segment round its circle,
p224) —, never in Quick mode; a choice is
an Undo step joined to the edit after it, and a U right after it takes it back with the edit before
it, as the console does; a point typed picks there, as the console takes it (`@` from LASTPOINT, a
polar point, `*x,y` in the WCS, a number a direct distance from it towards the cursor, which it then
is, hit, missed or refused; `#x,y` at the command line refused as anything else typed is: probes
trim/p240–p250), and so does an object snap typed there, its point the pick and LASTPOINT
(`_END of 99,1` trims at 100,0; Perpendicular from LASTPOINT; a crossing at the point is no bound
of a line; Enter at its `of` is the prompt's own: p259–p264) — the running snaps stay off there
and the Command menu offers no Snap Overrides (desktop d05-1); of two objects in the pick box the
newer is taken, however near the older lies, as at `Select objects:` (p256, p257, p402); an object on
a locked layer is no pick, `1 was on a locked layer.` (es `1 estaba en una capa bloqueada.`) and
then what a pick on nothing does (p251), yet it is an edge (p255); one on a layer that is off is
neither, in silence (p252–p254); nothing is left selected (p140); a point on nothing,
clicked or typed, starts AutoCAD's crossing fence of two points
(`Specify next fence point or [Undo]:`, es `Precise punto del borde o [desHacer]`): its next point —
`@` and a number from the first, which stays LASTPOINT, Ortho leaving it alone (no base point, desktop
d07) — closes it; Undo there keeps the first point
and asks again, Enter ends the command, the same point is
`Invalid point, polygon segment is zero length.` and anything else `Invalid response.`, as the
console has it (p297; it also echoes the prompts once more, bare, around the fence, a jig's echo);
Fence (`F`, es `B`, unlisted) asks `Specify first fence point or pick/drag cursor:` (es
`Precise primer punto del borde o designe/arrastre cursor:`), then the next point until Enter — with
no point or one too —, Undo dropping the last point and refused at the first (`Invalid response.`),
its points leaving LASTPOINT; Crossing (`C`, es `Captura`) asks `Specify first corner:` (es
`Designe primera esquina:`), which takes the prompt's words unlisted (Fence, Crossing again, Undo as
the command's) and becomes LASTPOINT, Enter there ending the command, then the opposite corner on
the prompt said again (`…or [Crossing]: Specify opposite corner:`), anything but a point there
`Invalid window specification.` and the same again; a fence, or the window's outline walked
clockwise on screen from its first corner (TRIM "follows the rectangular crossing window boundary
clockwise from the first point", Autodesk's help; an object inside it is none it crosses), trims at
every place it meets an object, in its order, the object as it then is as if picked there, against
the drawing as it then is — so a line's pieces go one by one, and the piece left can be the new one,
as the console's handles show —; EXTEND extends an object at the first place only, and says
`No edge in that direction.` (es `No hay límite en esta dirección.`) once if it meets it again; an
object refused at its first place (`Circle must intersect twice.`,
`Path does not intersect with the bounding edge.`) is said once and left; all as one Undo step,
none where nothing changes, a window that crosses nothing saying
`No objects crossed by crossing window.` (es
`No hay objetos intersecados en la ventana de captura.`); anything else typed is
`*Invalid selection*` (es `*Designación no válida*`) and the words it expects as the console's
second line names them, the words the prompt declares but its last — Fence first, Project after
mOde, Undo once listed — of those built
(`Expects a point or Fence/cuTting edges/Crossing/mOde/eRase` with Undo listed, es
`Requiere un punto o Borde/aristas de COrte/Captura/MOdo/bOrrar`; EXTEND's
`Expects a point or Fence/Boundary edges/Crossing/mOde`), at Crossing's first corner every word
declared but Undo; Quick mode over line/circle/arc/polyline (straight and arc segments)/ellipse
(whole or an arc of one), each an edge for the others — a polyline's arc segment where it runs, not
at its chord (p171–p173) — and so is a spline, a block reference's objects, each an edge of its
type (p237), and a TEXT's or an MTEXT's box (this engine's measure of it, not AutoCAD's glyph
extents: p238, p412), an attribute definition and a hatch none (p203, p413); TRIM refuses a TEXT,
an attribute definition and a block reference with `Cannot TRIM this object.` (es
`Objeto no procesado por RECORTA.`), an MTEXT and a hatch with the same (es
`Este objeto no se puede RECORTAR.`), counted for Undo (p190, p192, p198, p202); a dimension is cut
by nothing, so Quick deletes it and Standard says `Does not intersect with the cutting edge.`
(p194, p239); Shift to swap mode (Shift's
trim inside EXTEND deletes what no edge crosses, as TRIM's Quick does: desktop d02); a
spline no edge crosses is deleted too, a closed one cut once refused as a whole ellipse is, and a
closed one EXTEND refuses as a closed polyline; an elliptical arc grows round its ellipse from the
end its pick lies nearer in the ellipse's parameter (not along the curve, nor in a straight line),
and trims as an arc does, a whole ellipse as a circle, into an elliptical arc — cut once, it is left
as it is, `Curve must intersect cutting edges at least twice.` (es
`La curva debe intersecar las aristas de corte al menos dos veces.`); an
open polyline picked at any segment grows the end its pick lies nearer in the polyline's parameter
(the segment's index and how far along it: from the first half of the segments the start, so an end
segment's own end), straight or round an arc, and only that end
(`Object does not intersect an edge.` where it reaches none, though the other would), its own other
segments bounding it but the one growing and its neighbour there (p236); a polyline is
an edge of its own, so its picked segment is trimmed back to the segment's vertices and the
crossings on it, where it crosses itself too, whatever else crosses the polyline or nothing at all —
an open one shortened or split in two, a closed one opened from the cut's far end round to its near
one, keeping its direction and its handle (p177, p180, p183); an object cut in two is
kept as the piece from its start — its handle, its place in the drawing — and the other piece is a
new object, which Last finds, U putting the object back whole (the console's LIST, line, arc,
polyline and elliptical arc alike); a trim of an object no edge crosses deletes it ("In Quick mode,
selecting an object that doesn't cross a boundary deletes the object instead"), a polyline of one
segment too, but a circle one edge crosses once is left as it is, `Circle must intersect twice.` (es
`Se requieren dos intersecciones para el círculo.`); an extend that
reaches no edge says why, as the console does — a line whose other end would reach one
`No edge in that direction.`, else a line or an arc
`Path does not intersect with the bounding edge.` (es
`La trayectoria no se interseca con la arista de contorno.`), an open polyline's end
`Object does not intersect an edge.` (es `El objeto no se interseca con ninguna arista.`; a
spline-fit one the path's, pedit/p212), an elliptical arc too, a closed polyline, a whole ellipse, a closed spline, an MTEXT or a hatch
`Cannot EXTEND this object.` (es `Este objeto no se puede ALARGAR.`), a circle, a TEXT, an
attribute definition or a block reference the same (es `Objeto no procesado por ALARGA.`: p191,
p193, p199, p207–p211, p410), a dimension the path's; worked out in the UCS's XY plane
(PROJMODE 1), a line's new end at the Z along its own slope; an object whose normal is −Z lies
level, trimmed and an edge in its own plane (p175); one standing upright on the plane, picked, is
`Object is perpendicular to UCS XY plane.` (es `El objeto es perpendicular al plano XY del SCP.`),
and what only such an edge crosses or bounds is left, `Edge is perpendicular to UCS XY plane.` (es
`La arista es perpendicular al plano XY del SCP.`), both counted for Undo, TRIM and EXTEND alike
(p220, p221, p411); an object at another angle but a spline is neither an edge nor trimmed (it does not
highlight). The look (desktop trim/d01–d09): hovering, the piece a click takes away is drawn faded
in place, as ERASE fades an object, the rest as it is (d01-1), Quick's delete fading the whole
object (d01-2); an extension draws the object as it would be, whole, in the selection's glow (Shift
in TRIM d01-3, EXTEND d02-1), and Shift in EXTEND TRIM's faded ghost (d02-2); a fence or a Crossing
window running draws so what it will trim, planned as its click would commit it, against a copy of
the drawing (d03-1, d04-1, d06-2); a red ✕ up and to the right of the pick box or the crosshair
where a click trims and while TRIM's fence or window runs, none where it extends (d01-3, d02-1),
and a circle-and-slash where the pick is refused (a circle cut once, a text: d09-1, d09-2). English
wording from AutoCAD 2027's console (probes trim/p100–p389) and the 2026 help.
A 3D polyline cuts and bounds as its segments, each a line between its vertices' Z, an edge run on
from its end segments under Edge's Extend (3dpoly/p13, p68), and is trimmed and extended in plan
as AutoCAD 2027's console leaves it (probes 3dpoly/p30–p78, entget of its vertices): TRIM takes
the run between the crossings either side of the pick, past its vertices, each cut end at the Z
it has there (p13, p31); as an edge — Quick mode, or Standard's edges taking it — its own segments
cut it, and so do its vertices where its segments turn in plan, never where they run on (p30,
p32, p35, p42); cut mid-run it is two objects, the piece from its start keeping it (p30); a closed
one's run round its first vertex goes whole, one open piece left (p58), any other leaves its two
sides two objects meeting at that vertex (p33, p34), which is a cut where only one crossing is on
it (p59, p71); a fitted one is cut as its curve, fitted no more (p72); one lying in an upright
plane is trimmed and cuts like any (p36, never `Object is perpendicular…`); a fence trims it
where it crosses (p78). One nothing cuts is never deleted, Quick or Standard:
`Does not intersect with the cutting edge.` (es `No se interseca con la arista de corte.`;
p41, p42). EXTEND grows the end the pick lies nearer in its parameter, as a polyline's, along its
end segment in plan, the new end at the Z of that segment's slope (`20,10,3`, `-5,0,-2.5`: p37,
p40, p39's single segment); a fitted one grows its frame's end segment and is fitted again (p73);
an end segment standing upright, or none met, is
`Path does not intersect with the bounding edge.` (p13, p67), a closed one
`Cannot extend a closed polyline.` (es `Imposible alargar polilínea cerrada.`; p39). Each edit
one Undo step, its Undo saying `Command has been completely undone.` at the first (p40), U taking
the command back (p30, p40).
A spline is cut and grown on its own parameter, as AutoCAD 2027's console leaves it (probes
spline-knots/k01–k04, k10, k17–k20, k25–k28, k30–k32, k34–k36, MPDUMP): TRIM's piece is a CV
spline on the control points and knots it had there, never normalised, its fit data dropped
(k01 `0 0 0 0 14.14 21.21…`, k02), an open one's between the crossings either side of the pick,
cut in two the piece after it a new object (k28), a closed one's from the far crossing round to the
near one, open, across its seam on a knot of three there, its parameter within the first turn
(k03 `50 … 60 80 80 80 90`, k04 `0.5 … 2.5`, k36 `2.5 … 4 4 4 4.5`), cut once
`Curve must intersect cutting edges at least twice.` (k34, 2027); EXTEND grows the end the pick
lies nearer in its parameter, not along the curve (k18), a CV spline by its end's second-order
Taylor polynomial in its homogeneous form, a curved piece behind a knot of its degree (k10, k31's
weights: its rational end's last three control points unchanged), a fit spline still a fit spline
(Knot parameterization Custom), straight on along its end tangent from a free end (k17, k19), from
one with a tangent behind a cubic easing its curvature off over a parameter length that is the
second derivative's own, `|C″|` — measured, to the digit in k32 (`0.5470`) and k35 (`0.0652`),
Autodesk documents none —, each piece's end a new fit point; the edge the nearest the growth
meets, the spline's own curve one (k32, which grew back to it); none met
`Object does not intersect an edge.` (k20), as is Standard's TRIM of a spline no edge crosses
(k30, not `Does not intersect with the cutting edge.`); a spline in space or at an angle to the
UCS is cut in plan, its piece in its own plane, Z and all (k25, k26), and bounds in plan; each
edit one Undo step, the pieces wearing the spline's properties; the look an object's: the piece
TRIM takes faded with the ✕, EXTEND's spline whole as it would grow in the glow (desktop
spline-knots/d05, d06).

**Missing:** Project — AutoCAD's `Enter a projection option [None/Ucs/View] <Ucs>:` (es
`Indique opción de proyección [Ninguna/SCP/Vista] <SCP>:`), in both modes, its choice an Undo step
as Edge's, and the settings saying `Projection=None` or `View`: None cuts only where objects meet in
3D (an edge at another height cuts nothing, and Quick mode then deletes what no longer crosses one),
View projects along the line of sight; everything here is worked out projected on the UCS's XY
plane, which is Ucs, so `P` is refused as an option not built —, the fence dragged
(`pick/drag cursor`), Shift held for a fence or a window (the console has no Shift: **unverified**),
PROJMODE as a variable, EDGEMODE and TRIMEXTENDMODE across sessions (AutoCAD keeps them in the
registry), a spline as an edge running on, projecting objects at an angle to the UCS onto its XY
plane, a spline's but (so Quick deletes what only an object at an angle crosses, where the console cuts it at the
projection: p221); a 3D polyline's segment standing upright, which cuts and is cut nowhere here,
and a crossing on one of its vertices, which a non-edge's run passes there (both
**unverified**); a pick inside a hatch, which the console takes for none and starts a fence at
(p196, p197), here the hatch, refused; a spline's crossings with itself as a TRIM edge (not cut
there here; **unverified**); a CV spline's grown end as AutoCAD places it: its last control point
on the edge to the digit and its end knot off the polynomial's crossing in the sixth significant
figure (k10 `1.16024840` against `1.16024690`, k18), its own crossing search, so the piece here
ends where the polynomial meets the edge, 5.6e-4 off k10's along it — the same curve to the knot
before; where a fit spline's growth meets the edge inside its easing (here cut there,
**unverified**); a spline standing upright on the UCS (refused as any such object,
**unverified**); the piece after a polyline's own crossing, which the console
starts with a zero-length segment; EXTEND of a Fit polyline, whose last arc AutoCAD grows off the
edge (pedit/p211; refused here, PEDIT-D27); **unverified**: the reasons when TRIM's Shift extends (EXTEND's,
the same code here), and whether a crossing at the pick bounds the trim of an arc, a circle or a
polyline (a line's does not, p261; here theirs does); the circle-and-slash over what EXTEND
refuses (only TRIM's refusals were seen), the look of EXTEND's fence or window running (here its
hover's glow) and whether the ✕ shows while a fence crosses nothing (here it does)

### `OFFSET` / `O` · es `DESFASE` / `DF` / `EQ` · pt-BR `DESLOCAMENTO` · fr `DECALER` / `DC` · it `OFFSET` / `OF` · de `VERSETZ` / `VS` · ru `ПОДОБИЕ` / `ПОД` · pl `ODSUŃ` / `OD` · cs `EKVID` / `E` · hu `PÁRH` / `P`

**Implemented:** `Current settings: Erase source=No  Layer=Source  OFFSETGAPTYPE=0` (es
`Parámetros actuales: Borrar origen=No  Capa=Origen  OFFSETGAPTYPE=0`), then
`Specify offset distance or [Through/Erase/Layer] <Through>:` (es
`Precise distancia de desfase o [punto a Atravesar/Borrar/Capa] <punto a Atravesar>:`) — Enter takes
OFFSETDIST, `<Through>` in each drawing, then the last distance (per drawing, not saved: NEW and
OPEN bring `<Through>` back, rectang/p310; typed as a variable, SETVAR, any value, below 0 Through, a
step U takes back, workspace/p211, p218), and two picks measure it
(`Specify second point:`, asked again from the same first point when they measure zero, p140); 0
or a negative distance says `Value must be positive and nonzero.` (es
`El valor debe ser positivo y diferente de cero.`) and asks again (p113, p114); Erase asks
`Erase source object after offsetting? [Yes/No] <No>:` (es
`¿Borrar objeto de origen tras desfase?`) and Layer
`Enter layer option for offset objects [Current/Source] <Source>:` (es
`Indique opción de capa para objetos desfasados [Actual/Origen]`), both program-wide, so kept for
the session and across NEW and OPEN, and reported by the next OFFSET (es `Borrar origen=Sí
Capa=Actual`, p310); one object selected before OFFSET, of a type it offsets, is the first one:
the selection is dropped as it starts and the side or through point asked once the distance or
Through is given, Erase and Layer between (p165, p251, p290); several are dropped and the object
asked (p167, p287); `Select object to offset or [Exit/Undo] <Exit>:` (es
`Designe objeto a desplazar o [Salir/Deshacer] <Salir>:`),
`Specify point on side to offset or [Exit/Multiple/Undo] <Exit>:` (es
`Precise punto en lado de desplazamiento o [Salir/Múltiple/Deshacer] <Salir>:`) and Through's
`Specify through point or [Exit/Multiple/Undo] <Exit>:` (es `Precise punto a atravesar o …`);
the object is clicked or typed (`@` from LASTPOINT, a number its direct distance), a point on nothing
asked again in silence and a selection mode refused with `Expects a point or Exit` (es
`Requiere un punto o Salir`) (p240, p241, p245, p298); the pick puts LASTPOINT there, hit or miss
(p240, p241); an object on a locked layer says `The object is on a locked layer.` (es
`El objeto está en una capa bloqueada.`, p250); the side and through points are points, picked or
typed (`x,y`, `@` from the object's pick, polar, a number, FROM) with X and Y in the tooltip and
object snaps, Perpendicular measured from the pick (p253–p276, p285); a through point on the object
(a line, its extension, a circle's rim) says `Invalid through point.` (es
`Punto a atravesar no válido.`) and at a circle's centre `Cannot offset that object.` (es
`Imposible transponer este objeto.`), then asks for the next object (p273, p277, p278, p295, p296);
Multiple asks `… [Exit/Undo] <next object>:` (es `<siguiente objeto>`), Through's too and steps out
from the last copy, Multiple typed again there taken in silence (p131, p137); Undo takes back the
last copy, whichever object it came from, and asks for the object in the run's mode, out of
Multiple, and with no copy left says `Command has been completely undone.` (es
`Comando deshecho totalmente.`, table 22415) (p125, p132, p138, p157, p158, p166); a line
offsets to a parallel line, a circle or an arc to a concentric one, and one taken to its centre or
past says `Cannot offset that object.` and asks for the next object (p174–p176); a polyline as
AutoCAD's OFFSETGAPTYPE 0 makes it (`offsetPolyline`): a zero-length segment left out (p194), the
side judged against an arc as the arc (p226), the offset segments extended or trimmed to meet and,
where they do not, joined by an arc on the source vertex whose radius is the distance (p183,
p184), an arc that collapses dropped (p230, p231), a segment the offset reverses dropped (p187),
and an outline pinched apart made one polyline per loop, in the source's order, from the vertices
AutoCAD starts them at and with the collinear ones it keeps (p188), one point's copies one step
for Undo and U; each segment keeps its widths (p185, p186); a closed polyline on one straight line
(p192, a bulged one offsets, p193), or one with nothing left at the distance, cannot be offset;
TEXT, MTEXT, INSERT, DIMENSION and HATCH (ATTDEF too) are refused at the pick with the same words,
the object asked again (p201–p205); Through on a polyline measures to it with its open ends drawn
on along their tangents (p211, p212), and outside an arc's span cannot offset (p209); the copy
keeps the source's colour, linetype, lineweight, plane and elevation, a line's rise and a line's
or polyline's thickness, but a circle's or an arc's copy has none (p218, p219, p225, p232, p233);
Erase replaces the source with its copy at once (p159), and in Multiple erases it when the object
is left — `<next object>`, Exit, a refused point — after its copies (p216, p224); a circle, an arc
or a polyline tilted to the UCS is offset in its own plane, its normal kept, the point taken there
along the line of sight (p235, p239; an isometric view, p237), and one edge-on to the view says
`Cannot offset that object at current view direction.` (es
`Imposible transponer este objeto en la dirección de la vista actual.`, table 21223) at the pick
(p207, p234); the object under the cursor at `Select object to offset` rolls over with the plain
glow (desktop d01-4), the picked one turns selected, and the side and through points drag the
copies they would make drawn as the objects, solid in the source's colour, every piece of a split
polyline and a tilted object's copy in its plane (d01-5, d02, d03). A 3D polyline is taken and passed over in silence, the prompt asked again (3dpoly/p09; Autodesk's support article quotes `Cannot offset that object.`, which the 2027 console does not say).
An ellipse, an elliptical arc or a spline lying in a plane offsets into a SPLINE
(`offsetCurveEntity`, spline-knots/k38–k56, offset/p196–p198): a CV spline of degree 3 on the
source's own parameter (an ellipse's `0` to `2π`, an arc's parameters, a spline's knots), every
inner knot double, each span the Hermite cubic of the exact offset's points and derivatives at its
ends, closed (not periodic) for a closed source, never rational (a weighted spline's too, k44) — on
AutoCAD's knots its control points are AutoCAD's to nine digits (p197, p198) —, within 0.001 drawing
units of the exact offset, AutoCAD's tolerance whatever the size (k38, k39, k55: 4.65e-4 to 9.86e-4
measured); a fit, CV, rational or closed spline alike (k42–k45); where an inward offset passes the
curvature it crosses itself, and is cut there, what comes nearer than the distance dropped, an open
one's pieces in order and a closed one's cut at its seam too, the last first (k38, k42, k52: the
cuts to the dumps' eleven digits); nothing left (an ellipse offset past its minor semi-axis, k38),
or a curve with a corner (a CV spline of degree 1, a tripled vertex, k51, k54), says `Cannot offset
that object.`; a round ellipse (ratio 1) offsets into a concentric ellipse, an arc into its arc
(k41, k56); Through measures to the curve's nearest point, one on it `Invalid through point.` and an
ellipse's centre `Cannot offset that object.` (k48); Erase, Layer and Multiple as for any object,
Multiple offsetting the spline it made (k49); the copy keeps the source's layer, colour and
linetype (AutoCAD's transparency and linetype scale too, not modelled here), but not its
lineweight, ByLayer again (k50, k53, k56);
one tilted to the UCS is offset in its plane, its normal kept (k47); a spline out of every plane is
taken and passed over in silence, as a 3D polyline (k46); the curve rolls over with the plain glow,
the picked one turns selected and its copy, or the pieces of it, drag as the curve in its colour
(desktop spline-knots/d09-1–d09-5).

**Missing:** OFFSETGAPTYPE 1 and 2; where a spline's or an ellipse's knots fall: AutoCAD's spans
come in runs of equal ones whose rule the dumps do not give (p196: 4 × 0.1028, 4 × 0.1983, 1, 1,
2, 2, 7…), so here a span over the tolerance is split into as many equal ones as its error's fourth
root asks, from the source's knots or an ellipse's quarters — as many spans near enough (p196 33
there, 36 here; p197 9 and 9; k38's pieces 18 control points each, as AutoCAD's), the same
tolerance, other knots (OFFSET-D11); Through's tooltip on a spline, which holds the distance with a
dotted line from the curve to the cursor (d09-5) where a line's holds X and Y (d02-1; here X and Y
for both; an ellipse's unprobed); **unverified**: a closed spline with a corner at its seam
(refused here), Through beyond an open curve's end (measured to the end here), a spline or an
ellipse edge-on to the view (refused at the pick here, as a polyline), a round elliptical arc's
lineweight (dropped here, as a round ellipse's, k56); Erase and Layer kept past the
session (OPEN leaves them, p310; a restart is unprobed), a polyline of more than 2000 segments
(declined with `Cannot offset that object.`, the clean-up's cap), the ghost's linetype and
lineweight (it wears the source's colour only, as MOVE's); **unverified**: one object preselected
on a locked layer, dropped here and the object asked; which piece Multiple steps on
from once a polyline falls apart (the first here); Escape and Undo with Erase in Multiple (the
source kept here, the copies kept as at Escape, desktop d06); a line out of the UCS's XY plane
(offset in that plane here, its rise kept; one along the UCS's Z cannot be offset); a closed
polyline of more than two vertices on one straight line (refused as p192); a through point on an
arc's circle outside its span (refused as p209); an open polyline the offset pinches apart (its
pieces stitched as a closed one's, a piece doubled by two collinear offsets left out)

### `FILLET` / `F` · es `EMPALME` / `MP` · pt-BR `CONCORD` / `CNC` · fr `RACCORD` / `RD` · it `RACCORDO` / `RA` · de `ABRUNDEN` / `AR` · ru `СОПРЯЖЕНИЕ` / `СОП` · pl `ZAOKRĄGL` / `ZA` · cs `ZAOBLI` / `ZA` · hu `LEKEREKÍT` / `LK`

**Implemented:** `Current settings: Mode = TRIM, Radius = 0.0000` (es
`Parámetros actuales: Modo = Recortar, Radio = 0.0000`),
`Select first object or [Undo/Polyline/Radius/Multiple]:` (es
`Designe el primer objeto o [Deshacer/Polilínea/RAdio/múLtiple]:`),
`Select second object or shift-select to apply corner or [Radius]:` (es
`Designe el segundo objeto o use la tecla Mayús para aplicar esquina o [Radio]:`) — Shift on the
second pick applies a corner, as radius 0 does — and `Specify fillet radius <0.0000>:` (es
`Precise radio de empalme <0.0000>:`; a negative one says `Value must be positive.`, es
`El valor debe ser positivo.`, and is asked again, 0 taken, a word
`Requires numeric distance or two points.`: corners/p116), the radius FILLETRAD, saved in the
drawing (NEW and a drawing opened bring theirs, rectang/p302, p316) and set inside the run, so U
takes it back and a FILLET that only set it is an undo step (p317, corners/p159); two lines, or two
straight segments of one polyline — adjacent, or one apart (the segment between, line or arc, is
replaced by the fillet), an open polyline's first and last closing it — of three, where they cross
before the first one's start; past its end the one between is replaced (corners/p200, p201,
p386) — rounded within it; one two
or more away says `Lines belonging to polylines must be consecutive or separated by one segment` (es
`Las líneas pertenecientes a polilíneas tienen que ser consecutivas o estar separadas por un segmento`),
then `*Invalid*` and the command ends, or in Multiple the first prompt again, and the first object
picked again — the same line, segment, arc or circle — `Cannot fillet an entity with itself.` and
the command ends, in Multiple too; a line and a straight segment of a polyline, picked in either
order, or straight segments of two polylines, joined into one polyline through the arc — the
polyline picked first, or the line's, with its layer, colour and direction: each object keeps its
run on its picked side (a line its kept end; a polyline from its first vertex to the cut, or from
the cut to its last), the other's reversed where it must be, what lies past either segment is
dropped and a closed one opens, and no radius is refused for its size (a cut past a kept end doubles
back to it); a line out of the polyline's plane says `Line and polyline are non coplanar.` (es
`La línea y la polilínea no son coplanares.`), two polylines apart `Two entities are non coplanar.`
(es `Los dos objetos no son coplanares.`), a parallel pair
`Cannot fillet between these two entities.` (es `Imposible empalmar esos dos objetos.`), and the
command ends with no `*Invalid*`, or in Multiple the first prompt again; an arc segment is an object
too, rounded against its circle where it crosses the other — a line, a straight segment or another
arc segment, of another polyline or of its own, adjacent or one apart (the one between removed) —,
the crossing nearest the picks, a line or the other circle extended to it, each kept on its picked
side and an arc on its circle, at radius 0 met there; where they do not cross, or the arc would fall
off what is kept, `Cannot fillet between these two entities.`, and within one polyline, as at a
tangent vertex, `Cannot fillet between these two entities.*Invalid*` on one line (es
`…objetos.*No válido*`); else `Lines are parallel`, `Lines diverge` or `Fillet radius is too large`
(also two lines a fillet would trim away; es `Las líneas son paralelas`,
`Las líneas son divergentes`), then `*Invalid*` (es `*No válido*`) and the command ends, or in
Multiple the first prompt again; two parallel lines are capped with a half circle, whatever the
radius, at the end of the first nearer its pick (its end point on a tie), the second's end on that
side extended or trimmed straight across to it and the first left as it is, the arc on the lines'
layer or the current one, wearing the second's lineweight and thickness (p360, p361); where the
second would turn back nothing is
made, and collinear lines say `Collinear lines connot be filleted.`, Autodesk's typo and all (es
`Las líneas colineales no pueden ser unidos con empalme.`), the command ending with no `*Invalid*`,
or in Multiple the first prompt again; an ARC or a CIRCLE is an object too, with a line or another
of them: the fillet lies on the side of each — of a line, or in or out of a circle — where the other
was picked, of those the one touching a line nearest its pick, else the one touching both nearest
theirs, and needs no crossing (a line and a circle apart are rounded where a fillet fits); a circle
is never trimmed, a line and an arc are trimmed or extended to the fillet, each kept on the side it
runs on from it, and the arc lies on their layer or the current one, as between lines; at radius 0
they meet at the crossing nearest a line's pick (two arcs nearest both picks), a line kept on its
picked side and an arc on its picked part — reached from the end its pick is nearer when the
crossing lies off it —, two circles left as they are without a word; where nothing fits,
`No valid fillet with radius 5.0000` (es `No hay un empalme válido con el radio 5.0000`) and the
command ends with no `*Invalid*`, or in Multiple the first prompt again; with a polyline,
`Cannot fillet between these two entities.` and the command ends; out of the other's plane — at
another height, or upright — `Two entities are non coplanar.` (es
`Los dos objetos no son coplanares.`), picked either first or second, and the command ends, or in
Multiple the first prompt again; in a tilted plane the other shares — a line lying in it, or another
ARC or CIRCLE — rounded in that plane as in plan, radius 0 and Multiple too, each pick read where
the line of sight meets the plane, and each object kept with its normal; Polyline's
`Select 2D polyline or [Radius]:` (es `Designe una polilínea 2D o [Radio]:`; both sub-prompts spell
Radio their own way, so `R` answers it) rounds every vertex where two segments meet — line–arc and
arc–arc ones too (FILLETPOLYARC 1), an arc–arc one, as two arc segments picked, on the side the
chords turn to, the arcs run on past the vertex where they turn against them (p219, p322,
p362–p365) —, replaces an arc segment between two lines converging towards it (radius 0 removes it,
the lines meeting; lines diverging round it leave its own vertices rounded, p222), cuts each corner
in turn from the second vertex, a closed one's first last, against what the corners before left of
its segments, leaving one too short alone (a 20 square at radius 15: two rounded, p220), and reports
`4 lines were filleted` and then `1 was parallel    2 were too short` (parallel, too short; a
corner already sharp at radius 0 is counted; es
`4 líneas resultan unida(s) con empalme`, `1 resulta paralela(s)    2 resultan demasiado corta(s)`);
Multiple asks the first prompt again until Enter — Enter at Polyline's asks it too, and Enter at the
second prompt asks that again without a word, Multiple or not —, Multiple still listed in it;
anything but a polyline picked at Polyline's, or the newest a mode finds there, says
`Object selected is not a 2D polyline` (es `El objeto designado no es una polilínea 2D.`) and
Polyline's prompt is asked again; Undo, listed from the first prompt on, takes back the last
fillet, Polyline run or radius given in the command — Enter at the radius gives one too — and what
ran since, a transparent 'LTSCALE too (corners/p153, p156, p169); a refusal, a miss or Multiple is
none (p152); with none left it says `Command has been completely undone.` (es
`Todos los efectos del comando han sido deshechos.`) and asks again (p148, p150); after the command
U, REDO, UNDO and MREDO take its whole run as one step named FILLET, one that changed nothing too
(p157–p161); two lines at different heights or one rising give `Lines are non coplanar.` (es
`Las líneas no son coplanares.`, AutoCAD 2027's console) and the first prompt again; a line trimmed
or extended keeps its direction, only its end at the arc moving (a line kept from 100,0 to 0,0 now
runs from 100,0 to 30,0); the arc, at the lines' elevation, wears the lineweight and thickness of
the object picked second — a line, an arc or a circle — and neither its colour nor its linetype
(p229, p313, p331, p332, p334), and lies on the lines' layer when they share one, else on the
current layer (the one current at the second pick, p339), ByLayer ("The layer affects object
properties including color and linetype"); one built in a plane facing -Z is written at +Z, the
objects it trims keeping theirs (p335, p336); two lines sloping in one tilted plane are filleted in it,
and so is a polyline in a tilted plane with the UCS left as it was — two of its segments, or it with
a line or a polyline lying in its plane, joined there; one off it is
`Line and polyline are non coplanar.` / `Two entities are non coplanar.`, as the console says. The
object prompts take the selection modes Window, Last, Crossing, BOX, Fence, WPolygon and CPolygon
(not ALL, Previous, Group, AUto, SIngle, Add nor Remove: `*Invalid selection*`, corners/p289–p296),
read as the console reads them: a fence picks where it crosses; a line, an arc or a circle found
otherwise stands picked at its middle (a line keeps its longer side, an arc at radius 0
the part its middle lies on); a polyline crossed by a window or polygon is taken at the first
segment crossed, kept from its first vertex wherever the window lies; one found whole (a window
round it, Last) is taken but nothing is made of it, without a word; of several found the newest is
taken, and at the first prompt two or more are both objects, the older of the two newest first,
filleted at once — two parallel lines the newer first, capped from it —; a line found by a mode
other than a fence is capped from its end nearer the origin, as the console reads it; none found
asks again without a word; the first object found again — the segment a crossing window or a fence
finds of its polyline too — says `Cannot fillet an entity with itself.` (es
`No se puede empalmar un objeto consigo mismo.`) and ends, in Multiple too, and a segment of its
polyline two or more away is refused as a pick on it is; a mode never takes an object on a locked
layer — of what it finds the newest unlocked is taken, and finding only locked ones it says
`The object is on a locked layer.` (es `El objeto está en una capa bloqueada.`) and asks again
(p274). A TEXT, an attribute definition, an MTEXT or a HATCH picked or found at the first prompt
says `Fillet requires 2 lines, arcs, or circles.` (es `Empalme requiere 2 líneas, arcos o círculos.`),
a block reference `Fillet requires 2 lines, arcs, or circles (not block references).` (es
`… (no referencias a bloque).`), a table `… (not Table objects).` (es `… (no objetos de tabla).`,
acadres 33496, table/t04c), a dimension `… (not dimensions).` (es `… (no cotas).`), and the
prompt is asked again (p231–p235, p378, p381); at the second prompt the same, but an MTEXT or a HATCH
says `Cannot fillet between these two entities.` (es `Imposible empalmar estos dos objetos.`, another
string than the parallel pair's) and the command ends (p238, p239, p310–p312). An ELLIPSE, an
elliptical arc and a SPLINE are objects (`curveObjectFillets.ts`, corners/p389–p482), with a line,
an ARC, a CIRCLE or another of them: at a radius each is read as its tangent at the point picked, a
line as itself, and the fillet's centre lies on the side of each tangent the other was picked on
(an elliptical arc's inside its ellipse though the line was picked outside it, p446; a circle's
inside it, p453), a spline met on its growth on that growth's own (p448, p449), where the curves'
exact offsets cross, the one touching each curve nearest its pick along it (p468: a closed
spline's branch by the pick; p368: of two as near, the first round the ellipse); the arc is the
part of its circle facing where the two tangents meet, which is the long way round in two
quadrants of four — a 308° arc, the line and the spline kept through their crossing (p389, p392,
p413) —, whichever was picked or drawn first and whichever way either runs (p393–p396,
p405–p412), and turns with the pick: the same circle with the ellipse picked further round makes
the other (p399, p435), as does the radius (p421–p432); where that leaves a spline met on its
growth nothing, the other way round (p448). Each object is kept on the side it runs on from the
arc, tangent: a line trimmed or extended, an ARC (p456) and an elliptical arc trimmed or run on
round their circle and ellipse (p446: `-4.154, 1.5708`, stored here from 2.1292), a spline cut as
BREAK cuts it, a fit spline still one, a CV spline a CV spline (p326, p467), or grown past its end
as EXTEND grows it (p448); a CIRCLE, a closed ellipse and a closed spline are left as they are
(p450, p451, p453, p468). The arc lies on the objects' layer, else the current one, and wears the
current lineweight — not the second object's, as a line's fillet does — and not the current colour
(p472, p473, p481). The tangents parallel, or the offsets never meeting, say
`Unable to fillet curves.` (es `No se pueden empalmar curvas.`; a pick on an ellipse's end facing a
line upright beside it, p325, p366, p383, p384, p398, p470, p474), and a line that would keep nothing
`No valid fillet with radius 100.0000` (es `Imposible hacer un empalme de radio 100.0000`, table
20711, another string than an ARC's; p469); at radius 0 they meet where they cross, an elliptical
arc round its ellipse and a spline grown past its end (p237, p445), nearest a line's pick, else
both picks, each kept on its picked side — an ARC and an elliptical arc reached from the end its pick
is nearer when the crossing lies off it (p441–p445, p452, p455, p458, p461) —, and where they do
not cross, or nothing is cut (two closed ones), nothing is made and nothing said (p236, p454,
p471). With a polyline's segment `Cannot fillet between these two entities.` (es
`Imposible empalmar estos dos objetos.`) at any radius (p367, p385, p464–p466); a spline lying in no
plane `The entities are non-coplanar.` (es `Los objetos no son coplanares.`, table 20709, p479);
each ends the command, or in Multiple asks the first prompt again (p475). Last finds an elliptical
arc at its middle and a spline at its start, a fence where it crosses (p477, p478, p480). A point typed at any of the three prompts is a pick there (`30,40`), the side it lies on
kept, read as a first point is — `@` from LASTPOINT, a polar point, `*` in the WCS, its Z kept, a
number a direct distance from LASTPOINT towards the cursor; `#` refused (p240–p248) —, and it
becomes LASTPOINT, on nothing too, where the prompt is asked again without a word (p249, p250,
p252); ORTHOMODE and the running snaps leave it as typed (p265, p266). An object snap override
typed at any of them (`_END`, `_MID`, `_INT`, `_NEA`, `_PER` from LASTPOINT, `_CEN`) picks at the
point it finds, which becomes LASTPOINT (p257–p263, p269, p309) — `_INT` at the second prompt takes
the newer there, the first object again (p260) —, and one finding nothing says
`No Endpoint found for specified point.` (es `No se ha encontrado ptoFINal para el punto designado.`)
then the prompt's refusal (p264); at Radius's prompt and a mode's points it is a point. Of two
objects under a pick the newer is taken, whichever is nearer (p277–p281). A pick on nothing but an
object on a locked layer says `The object is on a locked layer.` and asks the same prompt again
(p270, p271, p276); one on a layer that is off is not found (p272). A wrong answer is refused
`*Invalid selection*` then
`Expects a point or Window/Last/Crossing/BOX/Fence/WPolygon/CPolygon/Undo/Polyline/Radius` — the
console's list of the prompt's words leaves out the last, Multiple (and Trim, not offered here) —,
at the second prompt and Polyline's `…/CPolygon/Radius]:`, stray bracket and all — the first
prompt's words too at the second (`P`, `U`, `N`, `T`, whole or not), which declares the modes and
Radius alone (corners/p100, p121, p124) — (es `*Designación no válida*`,
`Requiere un punto o Ventana/úLTimo/Captura/MArco/Borde/polígonOV/polígonOC/Deshacer/Polilínea/RAdio`,
`…/Radio]:`); a command typed there (`LINE`, p138) is such an answer, and a transparent one that
cannot be (`'LINE`) says `** That command may not be invoked transparently **` first (p144);
'ZOOM, '-PAN and '-OSNAP run at every prompt and resume it (p140–p146). A selection made
before the command is dropped, and nothing is left selected after (p162–p164); Enter at `Command:`
repeats it, and `'FILLET` is refused as no transparent command (p105, p106). The look (desktop
corners/d01–d06): the first prompt's rollover thickens what a pick takes — a line, an arc, a
circle, an ellipse, a spline, a polyline's segment alone (d01-1, d04-2, d04-3, d14-1, d14-2) —, none over a type it
refuses nor over an object on a locked layer (d04-4); the second prompt's ghost is what the click
makes, worked out as the click works it out — the lines trimmed and the arc, Shift's sharp corner,
the cap, a joined polyline — in the selection's glow, over the objects it replaces drawn dimmed in
place, so what shows of them is what it removes, the side following the cursor (d01-2, d01-3,
d02-1, d06-2), a curve's arc the long way round too (d15-1, d15-2, d16-1), a circle left as drawn; with the cursor on nothing, or on an object making nothing,
the first object alone in the glow (d01-4), and on one the pair refuses — the first again, a type
refused, parallel, a radius too large — the circle-and-slash beside the cursor (d06-1); Polyline's
prompt over a 2D polyline draws every corner as the current radius would round it, in the glow,
over the polyline dimmed (d05-1), and nothing over anything else (d05-2). Wording, English and
Spanish, from AutoCAD 2027's console (corners/p100–p169, p174, p176, p231–p239, p240–p309,
p310–p312, p323, p325, p360–p482) and its string tables; the look from the desktop (corners/d01–d16, `dsk.sh`, `dsk-curves.sh`). A 3D polyline, first or second, is refused with `  3D Polyline objects may not be filleted.` (es `  Puede que los objetos de polilínea 3D no estén unidos con empalme.`, table 20635, 3dpoly/p26) and the prompt asked again; its Polyline option with `Object selected is not a 2D polyline` (p09).

**Missing:** of an ellipse or a spline: a closed spline with a line at radius 0, where AutoCAD
cuts the line and leaves a SPLINE of it under the line's handle (p482: here it stays a line);
an ARC whose offset only touches the ellipse's (p459, a half circle between their ends: a double
root, which the scan finds no sign change at, so `Unable to fillet curves.` here); a pair in a
tilted plane they share, which AutoCAD rounds in it (here asked again without a word); which of
AutoCAD's rules settles a pair no probe here meets — two candidate circles neither nearer along a
curve, a line kept nothing with a spline on its growth —, read from p389–p482 and **unverified**
beyond them; the
linetype scale the arc takes from the object picked second (`LinetypeScale` 2, p332: no per-object
linetype scale is modelled); Trim (TRIMMODE is always 1, so it is not listed; `T`, es `R`, is taken
as its word and refused as a wrong answer, so Spanish `R` never opens RAdio, p165, p168), the
console's choice between two fillets of an ARC or a CIRCLE equally near a line's pick (a figure
symmetric about it: the right one at radius 15, the left at 200, acc/b1, b4 — here the first found),
the zero-length arc the console leaves at the origin where a cap would turn the second line back,
`out of limits`; the double space Autodesk's Spanish puts before `[Radio]` at the second prompt;
the refusal's words in the cursor's tooltip before the click, over a pair that makes no corner
(`Imposible empalmar esos dos objetos.` in place of the prompt, desktop corners/d06-1: the dynamic
prompt here shows the prompt alone); the padlock beside the pick box over an object on a locked
layer (d04-4; here only at `Command:`, `properties.md` Layers, whose fade is drawn here too);
**unverified**: whether the first object, a polyline's segment, glows at the second prompt as that
segment alone (as the rollover; seen only with a line, d01-4), the circle-and-slash over the first
object again or a radius too large (shown here, as over d06-1's pair), whether a circle a mode
finds stands picked at its angle 0 or at 180° (here 180°, which p303–p305 match: the console
settles only that it is one of them), two closed ellipses at radius 0 (not taken), the arc–arc rule beyond p219, p322 and p362–p365, and an open polyline's
first and last of three that cross along the first segment itself (one apart here)

### `CHAMFER` / `CHA` · es `CHAFLAN` / `CH` · pt-BR `CHANFRO` / `CHA` · fr `CHANFREIN` / `CF` · it `CIMA` / `CM` · de `FASE` / `FA` · ru `ФАСКА` / `ФАС` · pl `FAZUJ` / `FA` · cs `ZKOS` / `ZK` · hu `LETÖR` / `LT`

**Implemented:** `(TRIM mode) Current chamfer Dist1 = 0.0000, Dist2 = 0.0000` (es
`(Modo Recortar) Primera distancia de chaflán actual  = 0.0000, Segunda distancia = 0.0000`,
Autodesk's double space kept), `Select first line or [Undo/Polyline/Distance/Multiple]:` (es
`Designe la primera línea o [desHacer/Polilínea/Distancia/múLtiple]:`),
`Select second line or shift-select to apply corner or [Distance]:` (es
`Designe la segunda línea o use la tecla Mayús para aplicar esquina o [Distancia]:`) — Shift on the
second pick applies a corner, as both distances 0 do — and Distance's
`Specify first chamfer distance <0.0000>:` then `Specify second chamfer distance <…>:`, whose
default is the first when it was typed, CHAMFERB when Enter kept it (corners/p110, p111, p137; es
`Precise  primera distancia de chaflán`, `Precise  segunda distancia de chaflán`, double space and
all), each refusing a negative one as FILLET's radius and asked again (p119), both CHAMFERA and
CHAMFERB, saved in the drawing (rectang/p302, p316) and set inside the run, so U takes them back
(p317); distance chamfer between two lines, or two straight segments of one polyline (as FILLET's:
adjacent, one apart, an open one's ends, p328; the first distance on the one picked first), a line and a
polyline's straight segment, or segments of two polylines, joined into one polyline by the bevel as
FILLET joins them, the first distance on the one picked first (`D` 10, 5 on a corner at 100,80:
100,70 then 95,80 picking the polyline first, 100,75 then 90,80 the line); a distance running past
the end of its line or picked segment says `Chamfer distance is too large` (even with more polyline
beyond), a parallel pair `Lines are parallel`, and the command ends with no `*Invalid*`, as at
FILLET's coplanar messages; two lines with FILLET's refusals (`Chamfer distance is too large`), two
parallel lines `Lines are parallel` then `*Invalid*` (es `Las líneas son paralelas`, `*No válido*`),
and collinear ones `Collinear lines connot be chamfered.`, Autodesk's typo and all (es
`Las líneas colineales no pueden ser unidos con chaflán.`), with no `*Invalid*` — each ending the
command, or in Multiple asking the first prompt again; an arc segment of a polyline is picked too:
beside a line or another polyline it is `Cannot chamfer polyline arc segments.` (es
`Imposible unir con chaflán segmentos de arco de polilínea.`, corners/p167, p214) and the command
ends, or in Multiple the first prompt again; an ARC or a CIRCLE, at either prompt, says
`Chamfer requires 2 lines (not arc segments).` (es
`Chaflán requiere 2 líneas (no segmentos de arco).`, p167, p196–p198) and the same prompt is asked
again; a TEXT, an attribute definition, an MTEXT or a HATCH at the first prompt says
`Chamfer requires 2 lines.` (es `Chaflán requiere 2 líneas.`), a block reference
`Chamfer requires 2 lines (not block references).` (es `… (no referencias a bloque).`), a table
`Chamfer requires 2 lines (not Table objects).` (es `… (no objetos de tabla).`, table/t04c), a dimension
`Chamfer requires 2 lines (not dimensions).` (es `… (no cotas).`), the prompt asked again
(p316–p318, p376, p377, p382), and at the second the same, but an MTEXT or a HATCH
`Cannot chamfer between these two entities.` (es
`Imposible hacer un chaflán entre estas dos entidades.`) and the end (p371–p375); an ELLIPSE, an
elliptical arc or a SPLINE is taken at either prompt, and with a line, picked first or second, says
`Cannot chamfer between these two entities.` and the command ends (p314, p315, p319, p327, p370,
p380), and at Polyline's it is no 2D polyline (p379); within its polyline — adjacent, or one apart — it is cut as its chord (the distance along the
chord, `Chamfer distance is too large` and then `*Invalid*` past it, `Lines are parallel` and
`*Invalid*` for parallel chords), and what is left of it keeps its radius,
its turn and its side of a half circle (a half circle becomes the major arc; a chord longer than the
diameter opens the arc as far as it asks: the console's bulge `-1.0357` for 82.85 at radius 40);
Polyline's `Select 2D polyline or [Distance]:` (es `Seleccione una polilínea 2D o [Distancia]:`,
worded otherwise than FILLET's; anything else picked there refused as at FILLET's) bevels every
vertex, the first distance along the segment coming in, an arc segment as its chord
(`1 line was chamfered` at a line–arc vertex), each in turn as FILLET's (p226), and reports `4 lines were chamfered` (es
`4 líneas resultan unida(s) con chaflán`) and the reasons line; Multiple, Undo (p149, p154, p155,
a transparent 'LTSCALE taken back as FILLET's p156), Enter, transparency, the preselection and the
repeat as FILLET's, Undo taking back distances too; the same coplanar test and message as FILLET,
two lines sloping in one tilted plane chamfered in it, and a polyline in a tilted plane as FILLET
works it; a line trimmed or extended keeps its direction, only its cut end moving, and the bevel
runs from the first line's cut to the second's; the bevel, at the lines' elevation, wears the second
line's lineweight and thickness, and lies on the lines' layer when they share one, else on the
current layer, ByLayer, as FILLET's arc (p332, p334, p339). The object prompts take FILLET's selection modes, typed points and object snap
overrides (corners/p253–p256, p267, p268, p281, p307), read as FILLET reads them, and refuse a
locked object as FILLET's do (p275), but the first prompt too takes the newest found and asks the
second; an ARC or a CIRCLE found says `Chamfer requires 2 lines (not arc segments).`, the first line found or picked again — or
its polyline's segment — `Cannot chamfer an entity with itself.` (es
`No se puede achaflanar un objeto consigo mismo.`) and ends, in Multiple too, and segments of one
polyline two or more apart are refused in FILLET's words; a wrong answer is refused
`Expects a point or Window/Last/Crossing/BOX/Fence/WPolygon/CPolygon/Undo/Polyline/Distance`, at the
second prompt and Polyline's `…/CPolygon/Distance` (the first prompt's words refused at the second,
as FILLET's: p122, p125) (the console's `Distance/Angle`, Angle not offered; es
`…/desHacer/Polilínea/Distancia`, `…/Distancia`: p117, p118). The look is FILLET's: the rollover
(a line, a polyline's segment, an ellipse, an elliptical arc or a spline; none over an ARC, a
CIRCLE, a type refused or a locked object), the ghost of the cut lines and the bevel or Shift's
corner in the glow over the originals dimmed (desktop corners/d03-1, d03-2), the circle-and-slash
over a pair refused, and Polyline's corners at the current distances. Wording, English and Spanish,
from AutoCAD 2027's console (corners/p100–p169, p182, p184, p314–p319, p327, p370–p382) and its
string tables. A 3D polyline is refused with `  3D Polyline objects may not be chamfered.` (es `  Puede que los objetos de polilínea 3D no estén unidos con chaflán.`, names/p17), its Polyline option with `Object selected is not a 2D polyline` (3dpoly/p09).

**Missing:** the bevel's linetype scale from the second line, as FILLET's arc's; Angle, mEthod and
Trim (CHAMMODE is always Distance and TRIMMODE 1, so they are not listed, nor the second prompt's
and Polyline's Angle and Method: 2027 lists `Select 2D polyline or [Distance/Angle/Method]:`, es
`[Distancia/ángUlo/Método]`, and `M` at either prompt is Method's
`Enter trim method [Distance/Angle] <Distance>:`, refused here: corners/p112, p122, p125); the
refusal's words at the cursor, the padlock and the locked layers' fade, as FILLET's;
**unverified**: an ellipse or a spline with anything but a line (said as with one), and one a mode
finds (not taken)

### `STRETCH` / `S` · es `ESTIRA` / `EI` · pt-BR `ESTICAR` / `E` · fr `ETIRER` / `E` · it `STIRA` / `STI` · de `STRECKEN` / `STR` · ru `РАСТЯНУТЬ` / `РАС` · pl `ROZCIĄGNIJ` / `ROZC` · cs `PROTÁHNI` / `PT` · hu `NYÚJT` / `NY`

**Implemented:** `Select objects to stretch by crossing-window or crossing-polygon...` (es
`Designe objetos que estirar mediante ventana o polígono...`), then MOVE's selection, its modes
without Group (p258), base point and second point (transforms/p223, p224). Each object stretches as
it was first added, a duplicate window or pick changing nothing (`1 found (1 duplicate)`, p265,
p279): one a crossing window, a crossing polygon (CPolygon) or a crossing lasso found is stretched
by that frame alone, two windows each stretching their own (p264, p269); one a pick, Window,
WPolygon or Fence found moves whole (p262, p263, p267, p269); one Last or ALL found neither
stretches nor moves (p268); Remove takes out (p270). What a frame catches: a line's ends, a
polyline's vertices, a spline's fit points or control vertices (p278), Z and all, in whatever plane
it lies (spline3d/s06); an arc's ends, one caught
refitting the arc through the moved and the fixed end with its chord height kept on the same side,
both moving it whole, its centre alone nothing; a polyline's arc segment with one end moved keeps
its chord height, with both its bulge (p271, p281); a circle by its centre, TEXT, MTEXT and a block
reference by their insertion point (p272); a linear or aligned dimension's origins one by one,
restating the measurement, and its line with its own point, DXF 10 where it meets the second
extension line (p273, p274); a hatch's loop vertices, as AutoCAD's associative hatch, the default
(p276). A 3D displacement moves whole (Z included) what the window catches whole, and a line's
caught end in Z; anything else caught in part stays in its plane. Enter at the second point uses
the first point as the displacement; the Displacement keeps LASTPOINT where it was, so `@10,5` and
a number run from it and Enter leaves it there, the point still read as the displacement from the
UCS origin (p251, p259, p260), and its hidden `Displacement` asks
`Specify second point or <use first point as displacement>:` from the origin (p261); LASTPOINT is
the second point however given and the base at Enter (p249, p250, p254–p257). A stretch by nothing
changes nothing, its run the step U names (MOVE-D3: p249–p253); the drag is MOVE's (desktop d09);
a whole ellipse moves with its centre in the window and stays for a quadrant alone (ellipse/p326,
p331). A 3D polyline's caught vertices move, each taking the displacement's Z (3dpoly/p19). An
image drags one corner, the last caught of its bottom left, top left, top right and bottom right,
the one across staying: it scales by the larger of the ratios the corner moved gives along its
width and its height, never stretched, nor moved whole with all four caught, and stays where
neither grows (image/s1–s11). A table stays as it was, caught in part or whole (table/t05). A
multileader moves its leader lines' vertices caught; a landing caught alone moves along its
dogleg, which grows to keep its end; a dogleg's end alone moves along it, the dogleg growing, its
text or block with it; both, or all its points, by the displacement; its text is no point of its
own (mleader/m06, m07).

**Missing:** the selection modes' gaps (Command line, `Select objects:`); an elliptical arc with an
end in the window: AutoCAD moves that end and keeps the other, the arc an affine image of itself
with its parameter sweep kept (ellipse/p324, p333, p336–p338; p332 moved an end lying 0.14 outside
the window), whose rule no probe has fixed yet (ELLIPSE-D44); here the arc moves whole with its
centre in the window, else stays. A dimension's text caught alone moves with its line (p275) once
it has been moved (dimensions.md, "The dimension object"); one at its default place stays, its
place needing the style. A non-associative hatch caught in part
stays in AutoCAD (p277): associativity is not modelled (MOVE-D11). **Unverified:** Previous, which
stretches nothing here as Last; a preselection, which moves whole (p289 runs noun-verb STRETCH, not
its geometry); a dimension with both origins caught and its own point out (its line stays); an
angular or radial dimension's line (it follows when both origins move); Enter at the
Displacement's second point; a hatch loop's arc segments, which keep their bulges

### `ERASE` / `E` / `DELETE` · es `BORRA` / `B` / `DELETE` · pt-BR `APAGAR` / `APG` / `DELETE` · fr `EFFACER` / `EF` / `DELETE` · it `CANCELLA` / `CA` / `DELETE` · de `LÖSCHEN` / `LÖ` / `DELETE` · ru `СТЕРЕТЬ` / `С` / `DELETE` · pl `WYMAŻ` / `WY` / `DELETE` · cs `VYMAŽ` / `V` / `DELETE` · hu `RADÍR` / `R` / `DELETE`

**Implemented:** noun-verb and verb-noun (MOVE's `Select objects:` and its modes; Enter or Space
erases, Escape erases nothing), one undo step that U names `ERASE`; nothing said once the set
closes, the history ending at `Select objects:` or a preselection's count, and Enter on an empty set
silent (erase/p00, p01, p304, desktop d09); `DELETE` from both `acad.pgp` files (erase/p302). At its
`Select objects:` the object under the cursor and the set draw faded in their own colour, AutoCAD's
erase preview, where other commands glow (desktop d09-2, d09-4), and so does what a window or lasso
under way would take. The Delete key with objects selected at `Command:` runs ERASE as acad.cuix's
`^C^C_erase;` does: echoed `_.erase 1 found`, U names it, Enter repeats it (desktop d11).
Backspace does the same: a Mac's Delete key reaches the browser as Backspace (AutoCAD's own
Backspace there is unverified)

**Missing:** OOPS, which in 2027 brings back the last set ERASE erased even after other commands, as
a step U names `OOPS`, and with nothing to bring back says nothing (erase/p307, p309)

### `EXPLODE` / `X` · es `DESCOMP` / `DP` · pt-BR `EXPLODIR` / `X` · fr `DECOMPOSER` / `DE` / `DECOMPOS` · it `ESPLODI` / `E` · de `URSPRUNG` / `UR` · ru `РАСЧЛЕНИТЬ` / `РАСЧ` · pl `ROZBIJ` / `R` · cs `ROZLOŽ` / `X` · hu `SZÉTVET` / `SZV`

**Implemented:** `X` echoed `X EXPLODE`, es `DP` (`DESCOMP`), Enter repeats it (pieces/p240, p243,
p245); one undo step that U names `EXPLODE` (es `DESCOMP`, p247), which puts the exploded objects
back where they were in the drawing's order (`ERASE _L` then finds what was drawn after them,
p262). Polyline → lines/arcs on its centreline, each with every property, its plane and Z
(standing and −Z ones too, p248, p250, p251), its widths lost with
`Exploding this polyline has lost width information.` / `The UNDO command will restore it.` for each
wide one (es `Al descomponer esta línea se ha perdido información de grosor.` /
`Se puede restituir con el comando DESHACER.`, the table's; p249), block reference → contents (one
nesting level), placed as the reference drew them, fresh ids, their own colours and layers, layer-0
reverting to real layer 0 (p252); a reference with attributes gives its definitions back and drops
the values (p254). Multiline text → one TEXT per line as drawn, each Left at its line's drawn left
end whatever the attachment, wrapped lines included (p255–p257). A pattern hatch → its pattern's
lines clipped to its boundary, on its layer with its colour and lineweight, each with linetype
`Continuous` set (p259: 33 LINEs for ANSI31 over 100 × 50; p263). `Select objects:` takes whole
objects (its refusal lists no `SUbobject/Object`, erase/p02, p138). A spline, an ellipse or
elliptical arc and a SOLID or gradient hatch (gradient/g08) pass the count and are refused by name once the set is closed,
each one: `Cannot explode SPLINE`, `Cannot explode ELLIPSE`, `Cannot explode HATCH` (es
`No se puede descomponer …`; spline/p319, p324; pieces/p260, p261, p265). Anything else (lines,
circles, arcs, texts, attribute definitions, dimensions) is refused as it is found, under each
selection's count and after the locked layer's line, counted in `found` and kept out of the set and
its total: `1 found` / `1 was not able to be exploded.` (es `1 no se ha podido descomponer.`); at
`Remove objects:` nothing is said (erase/p213–p219, p248; pieces/p261). Enter on an empty set, after
everything was refused too, says `None found.` (es `No hallada.`, table 20841; p205, p216). A
preselection is counted and sifted the same way after the echo; with nothing left it asks
`Select objects:` and explodes at the first selection that adds something, with no Enter
(`1 found, 0 total` for a refused one, p241, p242, p254). It leaves nothing selected and the
pieces as the Previous set (`ERASE _P` → `2 found`, p236, p258). A 3D polyline becomes a line per segment, each end at its vertex's Z (3dpoly/p11); a wipeout a line per edge, the closing one last, with its layer and properties, and nothing said (wipeout/w08, w10); an image its frame's four lines, up from its insertion corner, across, down and back, its path gone and nothing said (image/i06a); a table its cells' MTEXTs, its block cells' references and its grid's lines, each on its layer and in its properties, and a grey line of no length at its corner, nothing said (table/t06, t06b); a multileader its MTEXT or block reference, each dogleg a line, each leader line a polyline or a spline and each arrowhead a 2D solid, in its order (mleader/m03, m12); one of a single vertex is left whole (unprobed). A region of one face becomes its edges — lines, arcs, circles, ellipses and splines — wearing its layer and properties (region/p09, p11, b02: the square with a hole gives four lines and a circle); one of several faces becomes a region per face (b04).. A reference to an external reference is refused under the count, after the line of what
cannot be exploded: `1 was an external reference.` (es `1 era una referencia externa.`, table
25137–25138; xref/p08, p17); a MINSERT's reference so too, `1 was minserted.` (es `1 mal
insertado.`, 25140–25141; minsert/m04, m05, m07)

**Missing:** a dimension, which 2027 explodes into its LINEs, a SOLID per arrowhead and an MTEXT
(pieces/p258): refused, as there is no SOLID object here (WHY at `ExplodeTool`'s refusal); a hatch
of a pattern this build does not ship is named like a SOLID one; the pattern's lines are made in
the generator's order, not AutoCAD's (p259 runs from the far corner); a pattern's dot (DOTS,
AR-SAND) becomes a zero-length LINE, what AutoCAD makes of one **unverified**; `Hatch boundary associativity
removed.` (es `Asociatividad del contorno del sombreado eliminada.`, p263), as no hatch is
associative here; exploded MTEXT's positions differ by the font's metrics (EXP-06, p255: OLD at
9.324693,39.822647 in AutoCAD, 9.338336,40 here by Arimo's ink); ByBlock resolution; a reference scaled unequally gives
its pieces as it draws them, its texts at X's size (INSERT's Missing)

### `UNION` / `UNI` · es `UNION` / `UNI` · pt-BR `UNIAO` / `U` · fr `UNION` / `UNI` · it `UNIONE` / `UNI` · de `VEREINIG` / `VEE` · ru `ОБЪЕДИНЕНИЕ` · pl `SUMA` / `SUM` · cs `SJEDNOCENÍ` / `SJE` · hu `EGYESÍT` / `EG` / `EGY`

### `SUBTRACT` / `SU` · es `DIFERENCIA` / `DIF` · pt-BR `SUBTRAIR` / `SU` · fr `SOUSTRACTION` / `SU` · it `SOTTRAI` / `SOT` · de `DIFFERENZ` / `DI` · ru `ВЫЧИТАНИЕ` / `ВЫЧ` · pl `RÓŻNICA` / `ROZ` · cs `ROZDÍL` / `RZ` · hu `KIVON` / `KV`

### `INTERSECT` / `IN` · es `INTERSEC` / `INT` · pt-BR `INTERSEC` / `INT` · fr `INTERSECT` / `IR` · it `INTERSEZIONE` / `IT` · de `SCHNITTMENGE` / `SM` · ru `ПЕРЕСЕЧЕНИЕ` / `ПЕР` · pl `ILOCZYN` / `IL` · cs `PRŮNIK` / `PN` · hu `KÖZÖSRÉSZ` / `KO`

**Implemented** (regions and solids; region/b01–b11, n01; union/k01–k08, s01–s10; regions/p300–p342,
p400): UNION and INTERSECT ask `Select objects:` (whole objects); SUBTRACT reports `Select solids,
surfaces, and regions to subtract from ..` then asks `Select objects:`, then `Select solids,
surfaces, and regions to subtract ..` and asks again (es both `Designe sólidos, superficies y
regiones de las que sustraer...`; pt-BR `… a subtrair de ..` / `… a subtrair ..`), Enter on an empty
set ending it with nothing done (b07, regions/p312). All three drop a set selected before them and
ask, as 2027 registers them without the pickfirst set (regions/p331–p335). Whatever is found is
counted; UNION and INTERSECT pass over what is neither a solid nor a region. SUBTRACT says `No
solids, surfaces, or regions selected.` (22205; es `No se ha designado sólido, superficie o
región.`, pt-BR `Não há sólidos, superfícies ou regiões selecionados.`) and ends when its first set
holds neither, before the second prompt (p304), or when its second set found something but holds
neither once the first set's objects are left out of it: the same object (p305, p325), Previous
(the first set, p306), a line (p336). **Solids and regions are combined apart** (s01, s09): the
solids all become one, the regions plane by plane; with fewer than two solids and fewer than two
regions in any one plane UNION and INTERSECT say `At least 2 solids, surfaces, or coplanar regions
must be selected.` (b07, s05: one solid and one region; s10: one solid and two coplanar regions
unites the regions alone; p317). The first object of the set keeps its object, layer and colour,
the others erased: the first picked (regions/p314, p322; b10's oldest), the newest of what a
window, a crossing or `ALL` finds (p315: the third of three regions, on layer C; s07: the green box
of layer A; b01), as `ssget` lists them; a combined solid loses what made it: LIST shows `History =
None`, `Show History = No` and its `Bounding Box`, no `Solid type` (k01), and the palette General and Solid History (desktop
regions/d03-4). Selected, a combined solid shows one grip, at its box's X-Y centre and lowest Z
(19,10,0 for a box 0,0,0–38,20,10), in plan and off it, which moves it whole as AutoCAD's
`**STRETCH**` there does (`@10,0`: the box 10,0,0–48,20,10; desktop regions/d03, d03-5–d03-7); one
undo step. Regions are combined **plane by plane** (b08: two pairs at Z 0 and 10 give two regions;
p316: coplanar regions of opposite normals unite; p319: a plane's lone region is left). SUBTRACT's
**first subset** is the first set's solids, or with none the plane of its first region (the UNION
help's "first subset"): when nothing of the second set can be taken out of it, it says `At least
two solids, surfaces, or coplanar regions must be selected.` (22214, "two" spelt; es `Hay que
designar al menos dos sólidos, superficies o regiones coplanares.`, pt-BR `Pelo menos dois sólidos,
superfícies ou regiões coplanares precisam estar selecionados.`) and changes nothing (p317, p320:
the first picked region's plane has none; p341: a solid out of a region; p342: a region out of a
solid). Otherwise it joins the first set's regions of every plane (b10's two squares became one
region; p338: two regions of a plane with nothing to take joined into one of 157.0796) and takes
out of them every region of the second set in that plane, erasing those whether they overlapped or
not (b05, p339), leaving one in another plane as it was (b10's circle at Z 5), and does the same
with the solids: the first set's joined (s03: two boxes apart, one solid of two shells), the
second's taken out and erased; a region with no region of the first set in its plane stays (s03,
p340). A region result is exact (`geometry/planarRegions.ts`): a circle inside a square becomes its
hole (b02, area 321.4602, perimeter 111.4159, the hole counted in it), a cut in two leaves one
region of two faces (b06: 160 and 72), disjoint regions unite into one of two faces (b04), a ring of four bars into one with a hole (b11: 224, 224); shared sides
merge (b11). A solid result is the kernel's (`geometry/solidBooleans.ts`), measured exactly: two
boxes at a corner unite into V20 E30 F12, 2375 (k01), side by side into one box of six faces (k02),
apart into one solid of two shells (k03), a box drilled through V10 E14 F7 (k04), a sphere cut by a
box V1 E1 F2 (k07), two cylinders of one radius in four elliptical arcs (k06, 2474.9260), of two
in ACIS's cubic through their quartic (k05); solids touching at a point or along a line unite into
one (s04), two touching along an edge keeping it one edge of four faces, as ACIS does (k09: boxes
edge to edge, V14 E23 F12, one shell; ssi/i79: two extruded splines back to back along their shared
stretch and touching along their shared end, V10 E17 F8, 14111.4583333), and such a solid combines
again. A box turned about that edge 0.01° to 1e-5° short of lying on the other is refused, with one
box as with the union: their far faces lie within the tolerance of each other over a sheet 10θ²
thick, every point of it on both boundaries (taken as lying on one face, the patches closed but came
5e-6 to 7.6e-6 off at 0.01°: measured 2026-12-16, no rule). **Where no closed form meets two faces** (phase 7d; ssi/i01–i32, MPDUMP and MASSPROP)
the kernel marches their meeting (`geometry/surfaceMeetings.ts`): cylinders whose axes miss or
cross askew (i01–i04, i20), a cone with a cylinder or a cone (i05, i06, i27), a torus with a
cylinder (i24, i28), a sphere with a rod off its centre, a SWEEP along a spline with a box, a
cylinder or another sweep (i09–i12, i25, i30), a twisted one with a box whose edge runs along its rail, its faces along
the rail thinner than a cell of the seeds (0.0927975, the profile's corners carried along the rail,
each section clipped by the box), a LOFT's NURBS face with a cylinder or a box it stands
on (i15, i16, i21), or a box whose sides its waist clears by 0.04, the thin lens they leave measured
to its exact figure (i43–i45: 414.2505635, 6474.2482352 and 5450.0557232, by an integral of its own;
their B-rep's topology unprobed, MPDUMP's plugin blocked by Windows' application control on
30/11/2026). A meeting through a sphere's pole or a cone's apex, the point on both
surfaces, is cut there with a vertex, as ACIS cuts it: a rod of 3 through both poles of a ball of 5
leaves two edges from pole to pole (i36, i37: 173.8949731 and 349.7038025, V2 E2 F2), a rod through a
cone's apex one closed edge whose vertex is the apex (i38, i39: 68.7748173 and 193.0245705, V2 E2 F3
and V3 E3 F3); a rod passing beside a pole is measured exactly too, however near: a ball's pole
is cut only where both surfaces pass within 1e-12 of the meeting's size (a bar 2.6e-7 beside both
poles, cut at them as on the curve, came 1.2e-7 off, closed, before the 7d-13); a ball whose pole
lies on a cone's apex, the cone aslant the ball's axis, combines exactly too, its meeting marched on
the ball turned about another axis (every boolean refused before the 7d-13), and so does one whose
apex lies off the pole within a tenth of the radius (1e-6 to 1e-3 off, beside, inside or outside the
ball, refused before 2026-12-16: a second reading's 5,685 booleans, none worse); a cone tangent to the
ball near a pole, its apex far off, is refused as before. A loft to a point (LOFT's POint) and a box
through its axis 1e4 or 1e5 from the origin combine exactly or are refused (15.9 and 2.44e4 off
before 2026-12-16: the point read off its pole by rounding); a box whose side passes the point
within the tolerance but not through it is refused there, a sheet thinner than the tolerance. Two
whole turns of a spline ending on the axis 1e4 or 1e5 from the origin, exact before 2026-12-16, are
refused since (a coaxial bar, a ball on the pole: the face split at the pole into a piece of its
seam alone). A result a drawing
could not keep, a vertex off a face by more than a closed solid allows though within the boolean's
tolerance, is refused rather than made and lost on reopening. Where the surfaces touch, their
meeting crossing itself there, the node is the point whose normals run along each other, put once
on each pass through it: a ball tangent at a cone's apex to one of its rulings combines either way
round (i52–i55: what they share 0.8π exactly, the union 306.1182119 and the cone less the ball
259.2861137, ACIS's 1e-3 off). A loop of the meeting between
the lines of both surfaces' grids is found from the point where their normals are parallel that it
surrounds, each cell of the grids the other surface comes within reach of, and whose gradients do
not all run one way, halved down to a 512th: a rod of 0.05 grazing a loft's waist by a thousandth
off its grid lines, a loop 0.2 long between rows 1.7 apart (the union came out as if they did not
touch), or a ball by as little (i56–i61: ACIS unites both, its figures for a loft those of its
fitted surface, 5864.5993 for the union where the loft and the rod add up to 5864.6205); each lens,
down to a ten-thousandth deep (2e-8), within a millionth of an integral of its own, its faces
measured from their loops' own height (from a ball's pole, the lens of a rod of 0.02 grazing it by a
thousandth came out up to 47 % short, by where it lay round the ball). The curve is ACIS's kind, a non-rational cubic of double knots through points of
the meeting (MPDUMP's NurbCurve3d, 66 control points for i01's loops, 1e-4 off the surfaces); here
within a quarter of the tolerance, a hundredth beside a plane. Loops that touch where the surfaces
do are cut there (i26: a cylinder tangent inside another, its figure of eight), and solids touching
at a point of two curved faces unite (i19, i22). A cut that leaves an edge tangent to a face's side turns
the way its chord does (i32: s04's cylinder, tangent to the box's sides at its top edges, unites into
1589.0486225, V11 E17 F9 as ACIS's). Faces lying on each other unite as faces of one surface do, each
taking the other's edges where they lie on it: a SWEEP's flat side (a Plane, as ACIS makes it) on a
box's top, its footprint a hole in the top (i33: 16300.5499959, V16 E24 F11), two swept rectangles
crossing on one plane, their tops and bottoms one face each (i34: 472.1176622, V32 E48 F18); faces of
two surfaces that are not one but lie on each other where their faces overlap (an extruded spline
circle and a cylinder) are sorted so too and never merged, the cylinder's face kept where they
touch and the extrusion's below it, as ACIS keeps them (i35: 1178.0972451, 375π exactly here); two
extrusions of splines that share a stretch and part at a knot (i62–i64: CV splines through the same
first four points, C2 where they part) lie on each other along it and meet along the rulings where
they part: 4646.875, 3758.3333 and 888.5417 as ACIS (the union is B, the intersection A), exact
against the splines' own areas; the union keeps a face of each surface with the ruling between them,
V6 E9 F5, where ACIS keeps B's one face, its top and bottom edges cut where they part (V6 E8 F4).
Two revolutions of such splines about one axis do the same along the circles where their meridians
part (i80–i82, a quarter turn: back to back 2178.7490468, V10 E17 F8 as ACIS's; one inside the other
767.8030629 and 590.3576195, ACIS's to the last digit; one face or two by the order taken), a whole
turn too, its stretch shared from the axis (exact by Pappus; refused before 2026-12-16, as was every
boolean of a whole turn of a profile that ends on its axis: its face, reaching the axis's pole at
the top of its parameters alone, was read as lying outside itself; a box through the axis of four
such, 168 of 168 refused, now exact in the seven placements, and two half balls turned so united
into the ball; a half ball with its mirror image or itself turned half round, faces of one sphere
parametrized from its other pole, united into nought before, the ball now). Two
that cross between their shared ends combine too (i75–i78: CV splines crossing three times; ACIS
4337.0692 for the union and 3179.5888 for what they share, 6216.2430 and 3179.6125 with one 15 high,
its fitted curves' figures, 7 objects exploded; 4337.0778391, 3179.5888276 and 6216.2445057 here, exact
against the splines' own areas). A result of nothing says `Null region created - deleted` (es `Región nula creada -
eliminada.`, pt-BR `Foi criada uma região nula - excluída`) or `Null solid created - deleted` (es
`Sólido nulo creado - eliminado`, pt-BR `Foi criado um sólido nulo - excluído`) and erases them
(b05, b06, s02, s08). One undo step each, one that makes nothing too (b09, s06; regions/p307,
p308, p312, p313). Their rail slot is the 3D Modeling workspace's Solid Editing drop-down.

**Deviations:** MASSPROP of a solid bounded by an approximate intersection curve (two cylinders of
two radii, k05) is exact here, 1866.9127, where AutoCAD prints 1866.8100: its MASSPROP integrates
such faces only roughly (its INTERSECT of the same pair, 269.3665 against the exact 269.3703, does
not add up with it, k08), while MPDUMP's B-rep volume, 1866.9126769560326, is the exact figure
(regions/p345); with exact curves the figures agree (k06). So with every marched meeting: MASSPROP
says 1882.6729 where the exact union is 1882.6607177 (i01, MPDUMP 1882.6607176), and a face is
measured on the meeting itself, not on the fitted curve, where ACIS's B-rep strays from the exact
figure by up to 6e-5 (i03 1906.6845365 against 1906.6845553, i05 610.1500003 against 610.1500075,
i30 1415.8433005 against 1415.8433634, each exact by an integral of its own), and MASSPROP of a
loft's lens beside a box, 414.2643, 6474.1989 and 5450.0291, does not even add up, by 0.036 (i43–i45).
A plane's face is measured on the meeting too, as the curved face across it is, so that the solid
closes: on their fitted splines the volume moved with the point it was taken about. Solids that only touch at a point stay two
shells of the one solid, where ACIS joins them (s04, its MPDUMP's 3 shells). A pair of surfaces with
no closed form here, where their faces meet, says AutoCAD's `1 boolean operation(s) failed.`
(22133; es `Fallaron 1 operaciones booleanas.`, pt-BR `Falha de 1 operação(ções) booleana(s).`) and
leaves the solids as they were.

**Missing:** surfaces (no such object here); two faces whose surfaces lie on each other over only
part of where their faces overlap and part away but extrusions of splines the same way or
revolutions of splines about one axis (two general sweeps or NURBS that run together and then
apart); two faces a hair apart, within ten times the tolerance (two such prisms whose tops lie 1e-5
apart), and faces taken to lie on each other, or two planes taken as one
where either is bounded by a spline or a swept edge, that cross or part there by more than a
hundredth of the tolerance, such planes by more than a ten-thousandth where a spline or swept edge
of either runs inside the other (two
extruded splines nudged 1e-8 to 1e-5 apart, two prisms whose tops lie 2.2e-7 apart, or 1e-9 to
1e-6 with one mirrored over the other: what lies between them would be lost, and more; boxes and cylinders stacked or side by
side within the tolerance are combined, the sheet between them lost, as ACIS merges them);
two cylinders whose axes cross with radii apart by 1e-12 to 1e-9 of theirs, or whose axes pass
1e-12 of the radius to the tolerance apart (taken as one radius or as crossing, they came up to
1.5e-5 off), or whose axes lie within 0.005 rad of parallel with radii apart, each refused; the union of two
solids whose sides continue one into the other along an edge with their curves there 1e-12 to ten
times the tolerance apart (an extruded rational circle on a cylinder a hair wider or narrower, or
on another drawn from any point, a cone on a cylinder so: a step between them narrower than the tolerance, which no face here holds;
their intersection and differences made); the intersection and the long one's difference of two
extruded splines whose edges share a stretch shorter than a hundredth of the longer, 1e5 from the
origin with the long one first (the meetings found all along the stretch cut both edges into
pieces too small to sort; exact elsewhere and the other way round; not cutting inside a stretch
where they lie on each other to the rounding made them, but refused internal tangencies of discs
of near radii at ×20 and up, which lie so too over more than the tolerance: measured 2026-12-16); the
sheet between two extruded splines that reach their shared end nearly along one tangent and cross
again by it (a difference that holds it, and every operation where it is thinner than the
tolerance, the rest exact), and the difference that is the sheet alone between two extruded
splines nudged apart by less than a hundredth of the tolerance, open or closed (their unions,
intersections and the other difference exact), or crossing each other within it (both
differences: their unions and intersections exact), and a face lying back to back on another
within it, the sheet where they overlap or the slit where they part (a slab on a nudged spline:
its union and intersection; the differences exact); a sheet whose area is under the volume's rounding,
1e-18 of their size squared, is taken as their touching; a thin sliver between a cut and an edge (about 1 in 1,000
random pairs, `solidPair`), some meetings passing a millionth beside a cone's apex (others take
2 s) and a sixth of the balls tangent at a cone's apex to one of its rulings other than i52's (of
50 on other cones, their six booleans at seven placements, 1,734 of 2,100 made, 252 of 300 as
they stand, each within 1e-12 of an integral of its own by the ball's latitudes, 7.5e-11 of
their size anywhere; the rest refused, where AutoCAD combines i52: a result whose meeting runs
through a cone's apex on such a face is measured once more and refused unless its faces close;
since the 7d-13, the loop's corner at the apex no longer counted among the nodes that make a
meeting a tangency along a curve, 1,326 made before; of 50 others, 1,797 made, 1,720 before a
loop's cut a hair from its seam no longer left a piece of no length cutting the ball's face
1e5 from the origin; the rest refused, by cause: patches `placeOf` cannot sort, 117; an opening
after a touch, 87, all but one 1e5 from the origin, each exact as measured past the check, up to
1.3e-7 open where the tolerance is 1e-4; the meeting's branch jump or its spans after the nodes,
87; the rest, 12), and more than a third of those a hair
either side of that position (of 50 more, 1e-12 to 1e-7 off it, 1,312 of 2,100 made, 1,138
before; of 50 others, 1,427, 1,364 before the seam's piece; refused besides where a span's check
settles nowhere on the track, 195, or by a pole, 72; earlier, of 150, 134 of 300 made, all within 1e-9; a pair once read 3.8e-9 off was
not found again in 200 against sections by the ball's latitudes, where sections by height, stalled
at the poles, read one 3.7e-9; the rest refused within 3 s; fewer since the 7d-13, the rule's
miss by the apex put back: of 1,260 booleans of 30 balls a hair, 1e-12 to 1e-6, either side of it
at seven placements, 24 refused made exact, and a ball 1e-8 clear, which came 8.3e-9 off, exact), each refused as above; about a third
of two bars at right angles one tangent inside the other's side within the tolerance, and of a
ball and a bar so (of 200 each, gaps from 1e-15 and up to 1,000 from the origin, either way round,
244 and 225 of 400 made, within 1e-9, the rest refused; a solid open by a pinhole where its faces
touch is measured about that vertex, as at a cone's apex, and five of 1,200 that came 5e-10 to
8.2e-10 off about another are exact: a result
whose meeting is cut where its surfaces touch, at an end of one of its curves or where two of them
cross, or one of whose faces uses a piece it was cut along other than once either way round, is
measured once more and refused unless its faces close: a bar 3,200 wide a hair past tangent inside
a ball of 9,700, the bar less the ball, which came closed at twice its volume); about 30 % of the
booleans of a bar across a torus a hair (1e-15 to 1e-8) from tangent to its top, its bottom or
both (78 of 270 at the origin, either way round; the rest within 7e-10 there, within 1.2e-9 of
their volumes at ×0.01, 1.9e-8 1e4 from the origin and 2.1e-7 at 1e5, where the tolerance is
1e-4), its meeting marched straight through each touch and cut where it crosses itself there,
and refused where the surfaces cross there by less than the tolerance and a span from the node,
split, would settle on the other branch of the neck between them (a bar 6e-10 past tangent under a
torus, or 2e-11 short at its top mirrored, which came up to 1.08e-6 off), and where it crosses
itself at a neck between two lobes either of which lies within ten tolerances of touching (a bar
tangent outside a torus at ×0.01, its lenses 3.1 tolerances deep, whose intersection came 3e-4 of
itself off), and where the meeting, once followed, cannot be cut at its nodes or checked span by
span on a stretch both faces reach (a bar tangent outside a torus 2.5e-9 inside it, its lenses either
side 5.6e-5 deep, which came as if apart, 4.5e-7 off, at the origin, 1e4 from it and at ×1,000), or
where, once checked span by span, it crosses itself away from its nodes, poles and apexes, or the
loop runs on from such a crossing less than two spans and a lobe is under ten tolerances deep (the
same bar 1e-9 inside, its lenses joined by a bridge 7e-5 wide, the six as if apart; at ×0.01 lenses
2.4 tolerances deep, 6.8e-6 of k³ off); a
sliver between a
meeting's curve and another curve with the same ends, parted by more than half the tolerance and
less than ten times it, refused (a bar 1e-11 over a torus's top 1e5 from the origin or at ×0.01,
each cap's lune outside the torus 4.2 tolerances high, which came up to 1.29e-4 off; such lunes from
half a tolerance high to seven, up to 2.6e-4; some exact refused with them, lunes at ×1,000 and
solids cut 1e4 from the origin and moved back: a second reading's count, 42 for some 700); off
without a word, as before the 7d-11 (sweeps' and second readings' findings): a cap's lune
outside the other solid under half the tolerance high, merged by it (a bar's on a torus's top, a hair,
1e-13 to 1e-7, from touching it: exact or refused since the 7d-13 but 1e5 from the origin, up to
4.8e-9 there, where they came up to 5e-7 at the origin, 9e-8 of k³ at ×0.01 and 1.2e-8 at ×1,000;
where the cap ends by the touch, the meeting's two branches within the tolerance of each other
across the lune, refused, which came off by up to the whole of one solid, anywhere), a horn
torus or one within 6.4e-4 of it with a box (10 % to 200 % off: a second reading's finding,
checked once by a Monte Carlo of our own, 22 %; **unverified**: not found again by the 7d-12 in
some 3,500 operations, boxes, slabs and planes, apples and lemons by a hair of it, tilted, 1,000
from the origin, at its pinch, either here or before the 7d-11), a bar whose side passes 2e-8
beside a pyramid's tip (3.2e-7 off: a sliver along the faces through the tip, where the meeting's
points within the tolerance of it are pooled into it, ten to thirteen times the distance in
volume, 1.6e-8 with the bar 1e-9 clear of the tip and 1.6e-6 at 1e-7; exact about the tip, as a
solid is measured about a cone's apex, but no rule here tells the tip from the other vertices; a
second reading's finding, measured again 2026-12-16), a ball inside another poking 1e-4 out at its pole at
×0.01 (up to 6.3e-8 of the volume off, closed: the two spheres' closed-form meeting, no march; a
second reading's finding, 2026-12-15), seven differences of a torus and a box returned open (a
second reading's finding, unverified here), a solid open by necks at several touches, measured
about one (a bar across a torus a hair from tangent to both its top and bottom, 1e4 from the origin
up to 4.3e-9 and 2e-8 at 1e5), two extruded splines nudged apart by less than a
hundredth of the tolerance 1e5 from the origin (the tolerance 1e-4 there: up to 6.6e-8 in a
difference that is the sheet alone, and in some unions, 1e-11 of them; crossing, up to 2.8e-8),
and crossing or lying back to back within it 1e4 to 1e5 from the origin, where a sheet under a
millionth of the tolerance is taken as their touching (a slab on a spline nudged 3.7e-11, 1e4
away: its intersection empty where they share 2.5e-9; up to 1.9e-8 at 1e5: a second reading's
finding), a cylinder
on another whose rim lies a hair wider, within ten times the tolerance (taken as one surface: 1e-9
at 1e-11 apart, 6.3e-8 to 1.9e-6 from 3e-7, the sheet between their sides lost; second readings'
findings), two cylinders of one radius whose axes lie
0.004 rad from parallel (1.6e-9 of what they share, bars 560 long: a second reading's finding,
unverified here); a pair whose loops between the grids' lines the search cannot settle —
Newton finding no point of parallel normals in a cell at its finest, or more than 20,000 cells
(surfaces running within a cell's reach of each other along a stretch) —, refused too, and two surfaces
running a hair apart without meeting searched for a second where it was a tenth (two coaxial
lofts 0.01 apart: their difference 3.7 s);
the time a meeting with a sweep's or a NURBS's face takes, 0.2 to 0.8 s, MASSPROP after it, 0.3 s,
and a spring of five turns sliced across, 2.4 s and 1.4 s a half's MASSPROP (24 s before the
7d-2), and Hidden, a quarter of a second a view for the tube of s05 united with a box (0.53 s
before the 7d-4; VSCURRENT's Deviations);
a cylinder lying along a box's face, which unites into the right volume, 1282.7433, but one edge
and face fewer than ACIS's, which keeps the line they touch along as an edge splitting the face in
two (regions/p348: V10 E17 F10 there, one shell; V10 E16 F9 here, the cylinder sharing only that
line's end vertices with the box); the order of a
fence's find (taken as found) and of Previous's (taken as `ALL`'s), unprobed; `Previous` after
SUBTRACT, which finds `0 found` (the erased second set) in AutoCAD and says `No previous selection
set.` here (regions/p334); where a combined solid's grip lies under a turned UCS (its box is
taken in the UCS here; d03 ran in the WCS, the turned UCS unprobed); DELOBJ-like history
(SOLIDHIST, SHOWHISTORY).

### `SLICE` / `SL` · es `CORTE` / `CO` · pt-BR `FATIAR` / `FAT` · fr `SECTION` / `SE` · it `TRANCIA` / `TC` · de `KAPPEN` / `KA` · ru `РАЗРЕЗ` / `РАЗ` · pl `PŁAT` / `PAT` · cs `ODŘÍZNI` / `OZ` · hu `SZEL` / `SL`

**Implemented:** As 2027's console asks it in en, es and pt-BR (slice/s01–s13,
solid-edits/p100–p179): a preselection is dropped and the set asked, as MOVE takes it in the same
run (solid-edits/p130; EDITS-D4; a click's too, MOVE `1 found` as control, desktop d05-a). `Select
objects to slice:` (es `Designe objetos para cortar`, pt-BR `Selecionar objetos a serem fatiados`),
whole objects, what is no solid passed over (s09; a region, a line and a block reference end it
silently, p157, p160), a locked solid counted `1 was on a locked layer.` (p162); Enter on none says
`No objects selected.` (33672; es `No hay ningún objeto seleccionado.`, pt-BR `Nenhum objeto
selecionado.`, p130). `Specify start point of slicing plane or [planar
Object/Surface/Zaxis/View/XY/YZ/ZX/3points] <3points>:` (es `Precise punto inicial de plano cortante
u [Objeto plano/…/3puntos] <3puntos>:`, pt-BR `Especificar ponto inicial de plano de fatiamento ou
[Objeto plano/…/3pontos] <3pontos>`, no colon): a point there is the first of two the plane runs
through square to the UCS's XY, its normal (p2 − p1) × Z (`Specify second point on plane:`; one on
its X,Y says `First and second points must have distinct X,Y coordinates. *Invalid*` and is asked
again, s08; in a UCS turned about Z or X, p146, p148); planar Object takes a circle's, an arc's, an
ellipse's, a 2D polyline's or a level spline's plane, a tilted circle's too (`Select a circle,
ellipse, arc, 2D-spline, 2D-polyline to define the slicing plane:`, s06, p166): its pick is an
`entsel`, lighting the object under the cursor (desktop d05-d), a point there a pick (p163: on
nothing asked again, silently), no selection mode taken (`_L` and FOO `*Invalid selection*`,
`Expects a point or Group`, p171), a line or the solid itself `Unable to extract the plane of the
selected object.` (22074; es `Imposible extraer el plano del objeto designado.`, pt-BR `Não é
possível extrair o plano do objeto selecionado.`, p164, p178), an object of a locked layer `The
object is on a locked layer.` (p178), each asked again, and Enter ends (p171); Zaxis asks `Specify a
point on the section plane:` and `Specify a point on the Z-axis (normal) of the plane:` (`Point on
plane and point on Z-axis cannot be identical.`, s04); View the plane facing the view through
`Specify a point on the current view plane <0,0,0>:` (p150); XY, YZ and ZX the UCS's planes, their
normals its Z, X and Y, through a point, Enter's `<0,0,0>` its origin (s02, s03; p147, p149, p172,
p173, p177; EDITS-D9); 3points, also Enter there, `Specify first point on plane:`, `… second …`, `…
third …` (s05; `1st and 2nd points cannot be identical.` and `Need a point distinct from and not
collinear with 1st and 2nd points.`, 22069, 22071, p110); FOO or Enter at a point prompt `Invalid
point.`, another prompt's keyword `Point or option keyword required.` at the start (p106–p111). A
dashed band runs to the cursor from the start point at `Specify second point on plane:`, from
3points' first point at its second and third, from Zaxis' point on the plane at its Z-axis point;
none at the side prompt, which previews nothing (desktop d05-b, d05-c). Surface asks `Select a
surface:`, an `entsel` as Object's, lit alike (d05-d): a pick or a point typed says `No surfaces
selected.`, FOO `Expects a point or Group`, Enter ends (p174). Then `Specify a point on desired side
or [keep Both sides] <Both>:` (es `[mantener Ambos lados] <Ambos>`, pt-BR `[manter Ambos os lados]
<Ambos>`; on the plane `The point should not be on the slicing plane.`, s08, asked again, LASTPOINT
set to it, d05-b): the side kept keeps the object (s02); Both keeps it on the side the plane's
normal points to and makes the other a new solid of its layer, colour, linetype and lineweight, not
the current ones (s01, s03, s05, s09, p158; no object linetype scale here). Either loses what made
it (`History = None`, no Solid type, s01); a side of two lumps is one solid of two shells (s11).
Every solid of the set is cut in the set's order, ALL's newest first as `ssget` lists it, picks as
picked, the new halves added so (p175, p176); one the plane misses, or touches on a face, along an
edge or at a vertex, stays, said after the side (`Slicing plane does not intersect the selected
solid.`, es `El plano cortante no se interseca con el sólido designado.`; `… 1 selected solid.`
among several, p140, p179); so does one a plane enters no deeper than 1e-6, ACIS's tangency
wherever the solid lies (a cylinder of 3 by a plane along its axis 1e-9, 1e-7 and 9e-7 inside its
side, a sliver 4.6e-3 wide, the same 1e5 from the origin: whole, s14–s16, s19; 1.05e-6 and deeper
cut, and at 1e-6 itself SECTION leaves a region and SLICE does not cut, s17, s18, s20–s26). Here a
cylinder's cut deeper than that is refused until the sliver is as deep as the tolerance the
boolean works to there, 5e-5 at the origin; and a plane within 1e-6 of a vertex is taken through
it, as ACIS takes it (a box of 10 cut 3e-7 from two of its edges: 500.000015, where the exact cut
leaves 500.00003, s27; 3e-6 from them cut as it lies, s28). Every point answered sets LASTPOINT, Enter's `<0,0,0>` and the keywords
keep it, and the third of 3points is asked on the first, which it becomes (p100, p114–p119;
EDITS-D3); a click that takes planar Object's plane sets it to the cursor's point on the work plane
(desktop d06). The cut is the kernel's (`geometry/solidEdits.ts`), its halves adding up to the
solid: a cylinder cut askew into 235.6194 and 549.7787, a sphere, a cone along its axis (s10);
and across faces no closed form meets, marched (phase 7d): a torus askew into 785.6066506 and
990.9221415 (ssi/i07, MPDUMP 785.6066501 and 990.9221421), a SWEEP along a spline square to X and
askew (i13: 671.4819450 and 550.4004221; i31: 921.2884122 and 300.5939547), a LOFT through its waist
askew into two of 2932.1531434 (i17), a SWEEP of a rectangle along a straight spline sliced square to
it, its cut's face thinner than a cell of the seeds, into 120 and 120 (i46), and scaled to a half and
twisted a quarter turn into 63.8053310 and 36.5946690, the exact sweep's (i47; MASSPROP 63.7599 and
36.5905, ACIS's fitted surface, whole 100.3505 where the exact is 100.4). A swept edge cut runs its stretch of the trajectory; a
plane's cap closed by marched curves is measured to their exact corners. A closed
spline's prism sliced askew halves into its own volumes, a CV spline's (ssi/i41: 308.2674276 and
307.6492391, MPDUMP's) and a periodic one's (i42: two of 333.0435148); a clamped one's through the
corner where it closes, the JOIN of a CV spline and a line's (i69: 155.9901574 below, by integral;
MASSPROP 155.8884 and 3602.3327, ACIS's halves 0.11 short of its whole) and a CV spline drawn back
to its start (i72: 385.3066632; MASSPROP 385.3059).
`'ZOOM` and `'ORTHOMODE` run at its prompts (p168, p169); `'SLICE` is refused (p105). One undo step,
`SLICE`, also for REDO and `UNDO 2` (s13, p170). Its rail slot is beside UNION's, as in the Solid
Editing panel.

**Missing:** surfaces, as the plane (Surface) and as objects sliced, and meshes; a planar 3D
polyline as the plane's object, which AutoCAD takes (solid-edits/p165; here `Unable to extract the
plane of the selected object.`); what the booleans refuse (UNION's Missing), which says `1 boolean
operation(s) failed.` here; whether a refused second or third point sets LASTPOINT, as here (**unverified**: a
refused side point does, desktop d05-b), and a click on nothing or on an object refused at Object's
pick (**unverified**).

### `FILLETEDGE` · es `ARISTAEMPALME` · pt-BR `ARESTACONCORD` · fr `ARETERACCORD` · it `RACCORDASPIGOLO` · de `ABRUNDKANTE` · ru `СОПРЯЖЕНИЕКРОМКИ` · pl `ZAOKRĄGLKRAW` · cs `ZAOBLIHRANU` · hu `ÉLLEKEREKÍT`

### `CHAMFEREDGE` · es `ACHAFLANAARISTA` · pt-BR `CHANFRARARESTA` · fr `ARETECHANFREIN` · it `CIMASPIGOLO` · de `GEFASTEKANTE` · ru `ФАСКАКРОМКИ` · pl `FAZOWKRAW` · cs `ZKOSHRANU` · hu `ÉLLETÖR`

**Implemented** (filletedge/f01–f21, chamferedge/c01–c29, solid-edits/p200–p239, p265, p266, en, es
and pt-BR; desktop solid-edits/d04, d06): FILLETEDGE says `Radius = 1.0000` (es `Radio =`, pt-BR
`Raio =`), FILLETRAD3D, saved in the drawing (an OPEN keeps it, p225; file version 49), and asks
`Select an edge or [Chain/Loop/Radius]:` until Enter (es `Designe una arista o
[Cadena/Bucle/Radio]`, pt-BR `Selecionar uma aresta ou [Cadeia/Loop/Raio]`); CHAMFEREDGE says
`Distance1 = 1.0000, Distance2 = 1.0000` from CHAMFERA and CHAMFERB, 1 where they are 0 (c01, p224),
and asks `Select an edge or [Loop/Distance]:`, after the first `Select another edge on the same face
or [Loop/Distance]:`, an edge on no face the others share refused with `Edges must belong to one
face.` (c01). Each pick prompt also takes the keywords it does not list (Edge at the first, Loop at
the loop's and the chain's, Chain at the chain's; p205, p223). The picks show at the cursor with no
coordinate box (DYNMODE 3, d04-f). A click takes the edge under the cursor, lit as it passes over
(d04-a), and sets LASTPOINT to the cursor's point on the work plane (d06; a click on nothing
**unverified**, left); Ctrl+Space does nothing, nor is it Enter (d04-e); a typed point the edge
drawn through it, read in the UCS (f01: 5,0,10 off plan the top front edge, in plan the bottom one,
in 2D Wireframe a back one too; p219–p221, p265), and sets LASTPOINT (p121, p122); a number the
point that far from LASTPOINT (p204); on nothing or on another object it asks again (p214, p239);
FOO `*Invalid selection*` / `Expects a point or Chain/Loop` (`… or Loop`), and U too (no Undo,
p231). A locked solid's edge says `The object is on a locked layer.` (p215), another solid's once
one is taken `Cannot fillet multiple bodies.` or `Chamfering multiple bodies not allowed.` (p216,
p231), FILLETEDGE's edge taken again `Edge has already been picked.` (p217; CHAMFEREDGE's is
silent), none taken. Chain takes the edges tangent to the one picked (`Select an edge chain or
[Edge/Radius]:`, f02: the eight round a rounded block's top), one with none `No adjacent tangent
edges found in chain.` and takes it (p218, p236); Loop asks `Select edge of loop or
[Edge/Chain/Radius]:` (CHAMFEREDGE's `[Edge/Distance]`) and `Enter an option [Accept/Next]
<Accept>:`, the loop of the edge's later face first, Next the other's (f03, c02), anything else
`Invalid option keyword.` (p213). While edges are taken the solid is hidden and the blend drawn in
its place, the edges taken blue (d04-b). Radius asks `Enter fillet radius or [Expression]
<1.0000>:`, Distance `Specify Distance1 or [Expression]` and `Specify Distance2 or [Expression]`, a
point there the distance to a second (p209, p210), Expression `Enter expression:`; 0 or less typed
says `Radius too small. *Invalid*` or `Distance too small. *Invalid*`, from an expression it asks
again in silence (p208, p233, p236); Enter at the expression ends the run, the edges counted and
nothing made (`1 edge(s) selected for fillet.`, `No fillet to be computed.`; p206, p232, p266).
Escape at a pick or at its size says `*Cancel*`, then what Enter there says, nothing made: `N
edge(s) selected for fillet.` and `No fillet to be computed.`, or `No edges to chamfer.` even with
edges taken (d04-d). The sizes are written once, as the run ends without Escape, the blend made or
not (the next run says them, p208–p210, p233), Enter at a size its default; U puts them back (p229,
p230); Escape and a failure write none (d04-d, p224). Enter reports `N edge(s) selected for fillet.`
(FILLETEDGE only), none `No fillet to be computed.` or `No edges to chamfer.`, and asks `Press Enter
to accept the fillet or [Radius]:` or `Press Enter to accept the chamfer or [Distance]:`, the answer
against the colon, anything else `Invalid option keyword.` (p211), over the solid as it will be:
Radius there asks `Specify Radius or [Expression] <…>:`, written with the blend; Distance `Specify
base surface chamfer distance or [Expression] <…>:` and `Specify other surface chamfer distance or
[Expression] <…>:` (es `Precise superficie de base distancia de chaflán`, `Precise otra
superficie…`; pt-BR `Especifique a distância da superfície de base do chanfro`, `…da outra
superfície…`), for that run only (p222, p234); Enter at their expression goes back to it (p212,
p235), Escape at them too, `*Cancel*` on their line (d04-d). FILLETEDGE's arrow grip at the middle
of the first fillet (d04-b), clicked, asks `>>Specify radius or [eXit]:` as a nested command, no
default (es `>>Precise radio o [Salir]:`): the radius follows the cursor, the distance in along the
fillet's bisector of where its line of sight meets the plane square to the edge through its middle
(three clicks within 0.1%), a typed point by the same rule; a click or a point sets it, `Resuming
FILLETEDGE command.` and the accept prompt again; Enter `Point or option keyword required.`, asked
again; eXit and Escape go back with `Resuming…`, the radius kept; FILLETRAD3D takes it with the
blend (d04-c). CHAMFEREDGE's accept prompt draws no arrow. Enter makes it, CHAMFERA and CHAMFERB
left 1 where they were 0 (p234). The kernel's (`geometry/solidBlends.ts`): a straight edge between
two planes becomes a cylinder or a plane, filleted between planes and cylinders along it a cylinder
(a groove's lip, a ridge's foot, f10) and chamfered a plane (c09), a circle between a plane and a
cylinder about it a torus or a cone (a rim, a hole's edge, a boss's foot, f04, c03), between any
faces turning about its axis (a plane, a cylinder, a cone, a sphere, a torus) a torus or a cone (a
neck on a ball, a shaft's shoulder, f09, c08), any other edge the NurbSurface a rolling
ball leaves or a ruled one (`geometry/rollingBall.ts`): round a closed one cut across at its start
by the ball's arc or a line, which its one loop runs both ways as ACIS's does (f08's and c10's boss
on a cylinder, f11's and c11's slanted cut of one), along an open one rolled on past its ends and
cut off where it crosses the faces across, ACIS's NurbCurve3d (f14's and c13's bar rising out of a
box's side, f15's and c14's laid along one, f16's slanted groove), each ball in the plane square to the edge, or, where it would run back along its centre's curve there (past the edge's centre of curvature: f21's 0.3 round a bar cut 1.2 rad off its axis, the ball 1.63 from a tip that turns in 1.09), in the plane of its own arc over the edge's point, its contact curves fitted where
ACIS's are ellipses beside a plane (f14); the faces beside trimmed, an end closed in the face
across by an arc, an ellipse or a line, a face across a concave blend grown over its end (f14: the
box's side up the bar to the fillet, the bar's arc there with it); beside a curved face a chamfer's distance is the chord
from the edge, in the plane square to it (c09: a groove's lip bevelled 1 by 0.5 is a plane
1.1726039 wide, √1.375, the arc's would be 1.1718; c08's cones as MPDUMP's to the sixth digit); a chain of tangent edges runs on through its
cross-sections, two corners' fillets meet in an ellipse (f03), three at a corner in a sphere (f06),
a corner's chamfers in a line (c01), and a corner's third edge chamfered by a later run (one run cannot take it, c15: `Edges must belong to one face.`) cut back by the two chamfers there, the three planes meeting in a point on the line between them (c16–c20: Brep.GetVolume and GetSurfaceArea to the last digit, 985.75 and 580.7444263558534 at 1 × 1, unequal distances either way, 3 × 0.5 on two of 1, 1 on two of 2, c23 where they meet at that line's end), and so a pyramid's side edge up to its apex (c21, c22); a radius as wide as a face takes it away, and one wider
rolls the ball over that face's far edge where it runs beside the edge, parallel or round the same
axis, a cylinder or a torus tangent to the other face through it, outside the solid in a corner
(f05: 2.5 on a 2 thick plate, its origin 2.4495 in and 0.5 under, as MPDUMP's; f13: 2.5 on a disk 2
thick a torus of 2.5505 through its bottom rim, 2 on a step's foot under a riser 1 high a cylinder
through the riser's top edge 2 above the floor, the riser gone, a boss's foot the same, a torus),
beside an arc the whole circle's torus cut by the faces at its ends (f17, f18: a half disk's
61.3389777, f13's half, a quarter's and three quarters' in proportion, 2.1 to 4 wide on 2, a chord
1 off the axis its ends ACIS's NurbCurve3d, a half boss's foot outside, each face's area as
MPDUMP's), and where the far side does not run beside the edge (a plate whose underside slopes or
arches, f19, f20) the fillet ACIS leaves where the ball fits at either end of the edge, else f05's
through the far edge there, as far at both ends, cut by the faces beyond where they rise over it
(168.0506610 either way along, 154.6258978, the corner it takes off subtracted); a
straight blend ending on a curved face ends where it crosses it, a spline (f01's second fillet on
the first's cylinder, ACIS's NurbCurve3d), and a circle's ending on a face off its axis where its
torus or cone crosses it (f12, c12: a notch down a post, a groove over it, a cut 3 from its axis;
ACIS's NurbCurve3d, a hyperbola's exact one where a cone meets a plane, fitted here). Volumes and
topology as the console's: 991.4159 (f01), 970.9938 (f02), 991.7994 (f03), 778.9574, 1742.9779,
2257.0221 (f04), 191.4159, 187.6814 (f05), 983.5988, 975.5870 (f06), 564.6753, 146.3136 (f09), 436.7834,
563.2166 (f10), 167.5493 (f11), 989.5234 (f01's second, the corner's section times the length left it to the first fillet; AutoCAD 989.5235, its fit's), 957 (c01), 985 (c02), 756.0766, 1721.4455 (c03), 566.7635,
148.0288 (c08), 434.7401, 565.2599 (c09), 164.6888 (c11), 970 (p234), 122.6780, 132.5215,
245.0368, 839.0612 (f13), 662.9818 (c12's cut), 1053.7392 (c13), 588.9442 (c14); beside a fitted
face as AutoCAD's B-rep measures it, AcBr's `Brep.GetVolume`, which MPDUMP prints beside MASSPROP's,
to 5e-8: 1611.5221 (f08), 1613.1670 (c10), 989.5234 (f01's second), 722.3163, 749.3399, 668.9609
(f12), 715.1651, 744.0110 (c12), 1052.9221 (f14), 588.1697 (f15), 923.8465, 924.7973 (f16), 280.7317 (f21; f16's bevel and f21 to 3e-7, their fit's, of the 2e-6 and 5e-6 a quarter of the tolerance over their faces allows), each
face's area as MPDUMP's to the seventh digit. MASSPROP there says ACIS's own measure, which strays
from the B-rep's: 1611.5223, 1613.1227, 989.5235, 722.3134, 749.3442, 668.9716, 715.1676,
744.0162, the others the same to the fourth decimal (below). CHAMFEREDGE's first distance runs along the face the edges share, a lone edge's
later face, which is ACIS's base: a primitive's own (c06, c29: of a box's top front edge the front,
its top right edge the right, of a cylinder's rims the caps; of a cone's foot the floor, c08), and
where a union, a subtraction or a slice made the edge, the face of the solid first combined or of
the one cut (c25–c28: a neck on a ball, a shaft's shoulder, a tee, a ridge and a step's foot either
way round, a groove's lip, a slanted cut, each AcBr's volume), ACIS's history: neither the view
(c25: the same neck from the other side), the edge's sense, convexity nor the faces' kinds decide
it; the boolean lists the second solid's faces first, so the later is the first solid's. The solid keeps
its object and loses what made it (`History = None`). One undo step, `FILLETEDGE` / `CHAMFEREDGE`
(f07); Enter repeats it (p200); transparently refused (p201); `'ZOOM` at its prompts zooms and
resumes (p226, p227), at `Enter expression:` it is an expression (p228). Their rail slot is the
Solid Editing panel's Fillet Edge split button, echoed as acad.cuix's macro, `_FILLETEDGE` /
`_CHAMFEREDGE`.

**Deviations:** a blend the kernel cannot make says `Modeling Operation Error:`, `Failed to
perform blend.` and `Failure while filleting.` (es `Error en operación de modelado:`, pt-BR `Erro
de operação de modelagem:`), CHAMFEREDGE with ACIS's `Error Code Number is 12069` between (c04),
and ends: a fillet wider than a face whose far edge runs aslant of the edge at both ends, which
ACIS rolls along it (a NurbSurface tangent to the other face, f19, f20), or whose tangent line on
the narrow face runs off it onto a curved face beyond (f19's arch rounded 1.8, cut so by ACIS,
159.8226201, which the boolean refuses here), or than the face beyond the far edge leaves room for
(a slot's floor under its ceiling), and a fillet whose contact on a flat face reaches another of its edges (a
slot a fillet's width from a rim), which ACIS would cut by it, are refused, so FILLETEDGE's code
was never seen. MASSPROP of a
solid with a fitted blend (a rolling ball's, or a torus or a cone cut off by a spline) says the
B-rep's volume, as AcBr measures AutoCAD's own, where AutoCAD's MASSPROP says ACIS's measure of it,
apart from the fifth digit (f12: 668.9609 here, 668.9716 there; figures above): its integration's
tolerance is ACIS's, not reproduced. A fillet's face draws ISOLINES' rulings a turn's step apart from
its side (ISOLINES 8 on a quarter-round: one at its middle), where AutoCAD spreads
⌊ISOLINES × its turn⌋ of them evenly (desktop: two, at a third and two thirds).

**Missing:** a fillet rolled along a far edge aslant of its edge, or cut by a curved face beyond
where its tangent line runs onto it (f19, f20), and a fillet, or a chamfer beside a curved face, ending where two other blends meet (not probed), and a corner's third chamfer wide enough to meet the other two past the line between them (c24: ACIS's 9 faces round 14 vertices, 947.6667), each refused as above (phase 7); which
face takes a lone edge's first distance where neither a primitive, a boolean nor a slice made it
(an extrusion's, a revolution's, an earlier blend's, PRESSPULL's; not probed: here the later face),
so unequal distances there may swap; a corner where two fillets'
tangent lines meet the edge between at different points (non-square corners of unequal slopes);
CHAMFEREDGE's grips, its two arrows at the accept prompt, one per distance (d04-g), and FILLETEDGE's
grip on a later edge; the line from FILLETEDGE's arrow to the cursor while its grip asks; a number
typed at the grip's prompt, here getpoint's direct distance from the arrow towards the cursor, then
the rule (EDITS-D130), AutoCAD's mapping **unverified** (2 inwards 4.34861, 2 outwards no change,
0.5 inwards 1.10042; d04-c); surfaces; FILLET and CHAMFER of a solid's edge (their `Enter fillet
radius or [Expression]:` and `Base surface selection...`, BOX's entry); the blend's face drawn as a
mesh while edges are picked (d04-b); the cube badge beside the pick box over an edge (d04-a);
whether CHAMFERA and CHAMFERB become 1 at the start or at the commit (here the commit; no probe
tells them apart, **unverified**).
### `SOLIDEDIT` · es `EDITSOLIDO` · pt-BR `EDITARSOLIDO` · fr `EDITSOLIDE` · it `MODIFSOLIDI` · de `VOLKÖRPERBEARB` · ru `РЕДТЕЛ` · pl `EDBRYŁA` · cs `OBJEDIT` · hu `SZTESTSZERKESZT`

**Implemented** (its faces; solidedit/e01–e12, en, es and pt-BR): it says `Solids editing automatic
checking:  SOLIDCHECK=1` (es `Comprobación automática de edición de sólidos:`, pt-BR `Verificação
automática de edição de sólidos:`), SOLIDCHECK's value, and asks `Enter a solids editing option
[Face/Edge/Body/Undo/eXit] <eXit>:` (es `Indique una opción de edición de sólidos
[Cara/Arista/cUerpo/desHacer/Salir] <Salir>`, pt-BR `[Face/Aresta/Corpo/Desfazer/Sair] <Sair>`); Face
asks `Enter a face editing option [Extrude/Move/Rotate/Offset/Taper/Delete/Copy/coLor/mAterial/Undo/eXit]
<eXit>:` (es `[eXtruir/Desplazar/Girar/dEsfasar/Inclinar/sUprimir/Copiar/cOlor/mAterial/desHacer/Salir]`,
pt-BR `[Extrusão/Mover/Rotacionar/desLocamento/Afilar/eXcluir/COpiar/Cor/maTerial/Desfazer/Sair]`),
and each option `Select faces or [Undo/Remove]:`, `… [Undo/Remove/ALL]:` once a pick has taken a
face, the set emptied or not (solid-edits/p322, p323), `Remove faces or [Undo/Add/ALL]:` after
Remove. A click or a typed point takes the two faces of an edge drawn within the pick box
(`2 faces found.`, p313, p361; a click, desktop solid-edits/d02-c), else the face nearest the viewer
under it (p311, p312); a face already taken gives the next one behind it along the line of sight
(p314, p316; a click, d02-a). Meanwhile the pick box lights nothing inside a face and the whole
solid, as a set prompt's rollover, while it touches one of its edges; the faces taken glow blue
(d02-b). Removed: `1 face found, 1 removed.`, `2 faces found, 2 removed.` (p368), a face not in the
set in silence (p322). ALL takes every face of its solid, those added counted (e11: `6 faces
found.`; p317: `5 faces found.` beside one), at Remove empties the set in silence (p322). Undo takes
back the faces the last pick or ALL added, at Remove puts back those the last pick removed, `Face
selection has been completely undone.` (es `La selección de cara se ha deshecho completamente.`,
pt-BR `A seleção de face foi completamente desfeita.`) once none is left, or none was (p304, p305,
p368, p374). A pick on nothing says `No solids detected.` (es `Ningún sólido detectado.`, pt-BR
`Sólidos não detectados.`, p336), on a locked solid `The object is on a locked layer.` first (p321),
on a second solid nothing (p315). FOO `*Invalid selection*` / `Expects a point or
Crossing/Fence/CPolygon/Undo`; Enter with none asks the option again (p301). Enter at every point
prompt but Move's second and the origin says `Invalid point.`, at the offset `Requires numeric
distance or two points.`, at the rotation angle `Requires valid numeric angle, second point, or
option keyword.`, at the taper angle `Requires valid numeric angle or two points.`, and asks again
(p324, p328, p330, p333, p400, p401). Extrude: `Specify height of extrusion or [Path]:`, Enter
there the last height BOX, CYLINDER (the primitives') or EXTRUDE took, with its sign and shown
nowhere, never one this extrusion took (p326, p342, p343, p363, p364, p369, p407; with none yet
`Requires numeric distance, two points, or option keyword.` and asked again, p406), and `Specify
angle of taper for extrusion <0>:`, the last taper it or EXTRUDE took, an Undo leaving it (p308,
p370, p372, p373); each face's prism added or taken out, narrowing as it rises by a positive angle
(e01, e08; -2 and -5 cut a slab, p325); a height of 0 says `Value must be nonzero.`, a taper of ±90
or past `Angle must be greater than -90 degrees and less than 90 degrees.`, each asked again (p325,
p327). Move: `Specify a base point or displacement:` and
`Specify a second point of displacement:`, Enter there the base point as the displacement (p329); a
planar face moves as far as that runs along its normal, its neighbours carried on (e06: a drilled
box's top up 3, 2436.6372); by zero `No change due to a zero displacement vector.` (p328, p402).
Rotate: `Specify an axis point or [Axis by object/View/Xaxis/Yaxis/Zaxis] <2points>:` — a point
there, typed or clicked (d02-e), or Enter's `Specify the first point on the rotation axis:` and
`Specify the second point on the rotation axis:`, two that are one taken (p362), Xaxis, Yaxis,
Zaxis (the UCS's, turned or tilted: p331, p332, p366, p367) and View through `Specify the origin
of the rotation <0,0,0>:`, Enter the UCS's origin (p404) — then `Specify a rotation angle or
[Reference]:`, right-handed about the axis (e07: a box's top 10°, 1088.1635), a point there the
angle from the second axis point or the origin (p125); by 0 `No change due to a zero rotation
angle.` (p330, p362). Offset: `Specify the
offset distance:`, as PRESSPULL's Ctrl+click, a planar face's neighbours carried on: planes any way
they slope, cylinders and extrusions square to it, and coaxial cylinders and cones round it (e03: a
frustum's top -4, 321.9504); 0 says `Value must be nonzero.` and asks again (p324), and so does one
as far in as half the largest side of the solid's box, whichever faces, `The offset distance must be
greater than -10.0000.` (22361, at LUPREC; es `La distancia de desfase debe ser mayor que`, pt-BR `A
distância de deslocamento deve ser maior que`; e04, p344–p348, p365; in a tilted UCS the box is the
frame's, unprobed). Taper: `Specify the base point:`, `Specify another point along the axis of
tapering:` and `Specify the taper angle:`, the face turned about where it meets the plane square to
the axis through the base point, a positive angle leaning it in along the axis (e08: a side 10°,
911.8365); 0 or ±90 and past says `The taper angle must be non-zero and between -90 and 90.` and
asks again (p333). A dashed band runs to the cursor from Move's base at its second point, from the
first axis point at the second, from the second (or the origin) at the rotation angle, from
Taper's base point at its axis point; none at the taper angle (desktop d02-d, d02-e, d02-f).
Delete: a hole's wall closes the hole, a fillet's or a chamfer's strip gives way to the edge it
replaced (e09: 2000, 1000). Copy: a planar face becomes a region where it lies, moved
(e10), of the current layer and properties (p334), by zero too (p362). Each edit says `Solid
validation started.` and `Solid validation completed.` and asks the option again, without them while
SOLIDCHECK is 0 (a system variable, 0 or 1, 1 at first, program-wide: OPEN keeps it, no drawing
saves it; p335, p405); a Move or a Rotate by zero edits nothing and is no step for Undo.
Undo there takes the last one back, `Command has been completely undone.` once none is left,
or none was (p301, p302); at the solids option it takes no face edit back, saying so with none made
(p300, p303); eXit or Enter leaves Face, then the command. The face's typed point, Move's base and
the axis prompt's point set LASTPOINT, Enter's origin and an angle by a point keep it (p123–p125,
p136); a click that takes faces sets it to the cursor's point on the work plane (desktop d06; one
taking none **unverified**). Enter at `Command:` runs it again from the solids option, after a
rail run too (p337); `'SOLIDEDIT` is refused (p338). The solid keeps its object and loses what
made it. One undo step, `SOLIDEDIT` (f07; U, REDO and `UNDO 2`, an empty run too: p306, p307,
p360). Its rail slot is the Solid Editing panel's faces split button (Extrude, Taper, Move, Copy,
Offset, Delete and Rotate faces, in RibbonRoot's order), each SOLIDEDIT answered as acad.cuix's
`_solidedit _face _extrude` does; plain SOLIDEDIT is typed.

**Deviations:** an edit the kernel cannot make says `Modeling Operation Error:` (es `Error en
operación de modelado:`, pt-BR `Erro de operação de modelagem:`) and leaves the solid; with ACIS's
code where the console showed one for that failure — `Error Code Number is 103013` deleting a box's
face, `103009` moving its top through it (e09, e12) — and none for the others, never seen.

**Missing:** Edge and Body, coLor (the Select Color dialog, desktop; no solid holds a colour per
face yet) and mAterial, Path, Axis by object and Reference, each offered and refused; Crossing,
Fence and CPolygon at `Select faces`; a curved face moved, rotated, tapered, offset among other
neighbours, deleted when no hole's or strip's, or copied (a surface in AutoCAD, e10); an edit that
changes the topology (e12: a top tapered 80° wears its far side away, 88.1635); edits beside a face
extruded with a taper, which AutoCAD makes and the kernel refuses (p371: the top extruded 2 at 5°,
then the front rotated -10° about Xaxis, the right side tapered 5° and the left moved -1, 1218.2160;
here `Modeling Operation Error:` twice, then 103009); an offset too far out to make, which AutoCAD
drops in silence (p349: 100000 on a 20 × 10 × 6 box's top) and the kernel makes; a preview while a
distance or an angle is given.

### `JOIN` / `J` · es `UNIR` / `U` · pt-BR `UNIR` / `UNE` · fr `JOINDRE` / `J` · it `UNISCI` / `U` · de `VERBINDEN` / `VB` · ru `СОЕДИНИТЬ` / `СО` · pl `POŁĄCZ` · cs `SPOJ` · hu `EGYBEFŰZ`

**Implemented:** `Select source object or multiple objects to join at once:`, then
`Select objects to join:` once one is picked (es
`Designe un objeto de origen o varios objetos para unirlos a la vez`,
`Seleccione objetos para unir`; pieces/p300, p301), with MOVE's counts, Enter at the first prompt
ending silently (p309). The set is read in its order, a window's or a crossing's find newest first
(`ssget`'s order, p390, p341; a polygon's and a lasso's too, unprobed), and makes:

- **collinear lines** — touching, with gaps, overlapping, rising along one line in space — the
  source LINE, the set's first, stretched to the farthest ends along its own direction, its handle
  and properties kept: `2 lines joined into 1 line` (es `2 líneas unidas en 1 línea`; p300, p328,
  p329, p342, p349);
- **arcs of one circle** the source ARC, counter-clockwise from its start over every gap to the
  farthest end: `2 arcs joined into 1 arc` (es `2 arcos unidos en 1 arco`; p327, p344); arcs that
  reach back to its start ask
  `Combined arc segments form a circle.  Convert to circle? [Yes/No] <Yes>:` (es
  `Los segmentos de arco combinados forman un círculo. ¿Convertir en círculo? [Sí/No] <Sí>`), Yes or
  Enter a new CIRCLE with the source's properties, `2 arcs joined and converted to circle` (es
  `2 arcos unidos y convertidos a círculo`), No nothing, silently (p326, p382, p385–p387);
- **elliptical arcs of one ellipse**, the set all of them, the source's arc counter-clockwise from
  its start over every gap to the farthest end, its major axis either way round:
  `2 elliptical arcs joined into 1 arc` (es `2 arcos elípticos unidos en 1 arco`; p332, p407,
  p408), a whole ellipse where they reach round, nothing asked and the same words (p332, p413);
- **splines**, first, before any polyline: from each spline or elliptical arc in the set in turn a
  chain over whole objects meeting one of its ends in space — lines, arcs, polylines, splines,
  elliptical arcs, coplanar or not, a rising line too —, in the set's order and scanned again
  after each, until none fits or it closes (p405, p418, p419, p431). A spline source keeps its
  handle and properties, `2 objects joined into 1 spline`, `4 objects joined into 2 splines` (es
  `2 objetos unidos en 1 spline`, `4 objetos unidos en 2 splines`; p331, p374, p396, p435), an
  elliptical arc's chain is a new spline in its properties, `2 objects converted to 1 spline` (es
  `2 objetos convertidos en 1 spline`; p375, p409, p415, p421, p428); the polylines are made of
  what is left (p434), and each kind says its own line, joined, converted, polylines, whatever came
  first (p436–p438). The spline is a CV spline, a fit one's data dropped (p331, p396), on each
  object's own curve run the chain's way: a line of degree 1 on a parameter of 1, an arc and an
  elliptical arc rational quadratics on their own angle in the fewest equal spans of a quarter
  turn or less (p400, p424, p425), a polyline segment by segment (p401), a spline on its own knots;
  each raised to the highest degree (Piegl & Tiller's elevation, each knot once more, p402, p433),
  end to end from parameter 0 whatever the pieces started at (p423, p432), a knot of the degree
  where two meet, rational when anything but splines is in it, a line's weights 1 (p374, p398);
  closed and clamped where the chain closes (p405). Objects with a gap join nothing (p403);
- **the lines, arcs and polylines left** polylines, one per chain, each grown from a source —
  the set's first polyline, which keeps its handle, properties and widths (`1 segment joined into 1 polyline`,
  `2 segments joined into 1 polyline`, counting the segments added; es
  `1 segmento unido en 1 polilínea`; p322, p343, p356, p378–p380), else its first object, whose
  properties a new polyline wears (`2 objects converted to 1 polyline`,
  `4 objects converted to 2 polylines`; es `2 objetos convertidos en 1 polilínea`,
  `4 objetos convertidos a 2 polilíneas`; p319, p321, p333, p339, p340) — over whole objects that
  meet one of its ends in its plane, in the set's order and scanned again after each, until none
  fits or it closes (p324, p338, p377, p384); a lens closes in two vertices (p325); a polyline joins
  only by its ends and a closed one never (p373, p388, p389); arcs become bulges; a line or an arc
  after the polyline's end takes the width it ends at, before its start its first segment's widths
  (p354–p356); at the plane's elevation (p345), what touches in plan at another height discarded
  (p346). A Fit (curve-fit) polyline joins as its curve, its vertices and arcs, and as a source
  makes a new polyline, both objects erased: `2 objects converted to 1 polyline` (pedit/p213).

A spline or an elliptical arc picked alone and Enter is a source: `Select any open curves to join
to source:` (es `Designe cualesquiera curvas abiertas para unir al origen`; p406), a set whose
objects join it as above, `1 object joined to source` (es `1 objeto unido al origen`), with
nothing meeting it `0 objects joined to source, 1 object discarded from the operation` and nothing
changed (p426, p440); an elliptical arc's
`Select elliptical arcs to join to source or [cLose]:`, then without cLose once one is found (es
`Designe arcos elípticos que unir al origen o [cErrar]`; p411), takes picks, Fence and Crossing
(p369 trace) and finds only arcs of its ellipse (p420, p439), `1 elliptical arc joined to source`
(es `1 arco elíptico unido al origen`); cLose makes the ellipse whole,
`Ellipse successfully closed.` (es `Elipse cerrada correctamente.`; p369, p412). Enter with nothing
found ends JOIN, changing nothing (p430).

What no result takes is counted after it, `, 1 object discarded from the operation` (es
`, 1 objeto descartado de la operación`; p319, p377); with nothing joined
`0 objects joined, 2 objects discarded from the operation` (es
`0 objetos unidos, 2 objetos descartados de la operación`; p334). One undo step, named JOIN / UNIR
(p360–p362).

A 3D polyline joins as AutoCAD 2027's console leaves it (probes 3dpoly/p44–p77, entget): one that
is not level grows, source or piece and whatever came first, its handle, properties and direction
kept, over whole objects meeting its ends in space in the set's order — lines rising or not,
polylines by their vertices (an arc segment its chord, p63), other 3D polylines turned to fit,
a fitted one by its curve's vertices, fitted no more (p44–p47, p54, p66, p70) —, the first of a
branch taken (p64), closing where it meets its start (p74), saying
`2 segments joined into 1 3D polyline` (es `2 segmentos unidos en 1 polilínea 3D`, `1 segmento
unido a 1 polilínea 3D`), its new segments counted, several in a window `2 segments joined into 2
3D polylines` (es `… unidos en2 polilíneas 3D`, the table's missing space; p77), the newest of a
window's the one grown (p62); an arc joining it makes a new spline,
`2 objects converted to 1 spline`, each object a curve on its own parameter, the lines raised to
the arc's degree (p48, p56); a spline it meets takes it, `2 objects joined into 1 spline`, cubic
(p49); a level one is a polyline's piece, so what lies in its plane makes a polyline,
`2 objects converted to 1 polyline`, at its Z (p50, p60, p69, p75), and a rising line is left out
(p76); what touches it only in plan, at another height, is discarded (p55), and a closed one joins
nothing (p53).

**Missing:** a line's, an arc's and a polyline's own step as a single source
(`Select lines to join to source:`, es `Designe líneas que unir al origen`, and its
`1 line joined to source` counts; p310, p311, p348, p372, p383; an arc's cLose): here such a
source alone and Enter is a set of one, `0 objects joined, 1 object discarded from the operation`;
a closed object alone, which AutoCAD asks again for
(`Line, open polyline, arc, elliptical arc, or open spline expected.  Select a supported object:`,
p430's first run); helixes; the start a whole ellipse JOIN or cLose leaves keeps (p332's 90°,
p412's 1.0916), which has no field here (ELLIPSE-D21); the elliptical arc's prompt dropping cLose
after a pick that found nothing, and its `0 found` and a crossing's
`No objects crossed by crossing window.` (p420, p439: here `Select objects:`' counts); a closed
spline beside a line it touches, which AutoCAD leaves out of the count (p416: `1 object
discarded`, two here; one it does not touch counts, p429); several splines converted
(`converted to 2 splines` here: no such string in the tables) and where the discarded count goes
when several lines are said (on the last here) — both **unverified**; objects
under a −Z normal, discarded (AutoCAD: a 3D polyline from such a polyline and a line, p353, a
spline from such an arc and a line, p352) and objects in a tilted plane (AutoCAD joins lines
drawn in UCS X 90 into a polyline of that normal, p351); a rising line is left out, where AutoCAD
2027 flattens one into the level polyline, its rise lost (p347, p330), yet joins nothing when the
level line is off Z 0 (p358) — neither copied (PIECES-D24); the order of a fence's and the named
modes' finds (the drawing's here, unprobed); a run that both grows a polyline and makes new ones
words its count as new polylines (unprobed); lines out of one plane, and a −Z polyline with a line, joined into a 3D polyline where none is
among them (pieces/p353), discarded here; the count when a closed or a level 3D polyline source
joins nothing, which AutoCAD gives as `1 object discarded` of two (3dpoly/p53, p76: two here); a
3D polyline picked alone, which may ask `Select lines to join to source:` as a line does
(unprobed); a 3D polyline in a tilted plane (grown in space here) and a fitted 2D polyline joined
into one (its frame here), both **unverified**; a spline-fit polyline (unprobed: its frame here,
the polyline kept)

### `BREAK` / `BR` / `BREAKATPOINT` · es `PARTE` / `P` · `PARTIRENPUNTO` · pt-BR `QUEBRAR` / `QU` / `QUEBRAREMPONTO` · fr `COUPURE` / `CU` / `COUPUREAUPOINT` · it `SPEZZA` / `SZ` / `SPEZZAALPUNTO` · de `BRUCH` / `BR` / `ANPUNKTBRECH` · ru `РАЗОРВАТЬ` / `РА` / `РАЗОРВАТЬВТОЧКЕ` · pl `PRZERWIJ` / `PRZ` / `PRZERWIJWPUNKCIE` · cs `PŘERUŠ` / `PR` / `PŘERUŠVBODĚ` · hu `MEGTÖR` / `MG` / `MEGTÖRÉSPONTBAN`

**Implemented:** `Select object:` (es `Designe objeto:`; nothing there: `No object found`, es
`No se ha encontrado ningún objeto`), whose pick is the first point — a point typed there is one, of
the newest object under it though nearer the older (`@` from LASTPOINT, a number its direct
distance, the point LASTPOINT after, found or not; BREAKATPOINT then asks its break point; p100,
p122, p123, p145, p176, p179) —, or a selection mode typed there (Window, Last, Crossing, BOX, ALL,
Fence, WPolygon, CPolygon; no Group, p115, p144) taking the oldest object it finds and asking
`Specify first break point:` (p125–p132); an object snap override typed or chosen there picks at
the point it finds, which is BREAK's first break point and LASTPOINT (`_END`, `_MID`, `_NEA`,
`_PER` from LASTPOINT, `_QUA`; `_INT` the newer object at the crossing; `_CEN` of a circle finds no
object at its centre, LASTPOINT there; p108–p114, p177), one finding nothing says so
(`No Center found for specified point.`) and the prompt refuses it, `*Invalid selection*` and its
Expects line, LASTPOINT kept (p115); the newest object under the pick is tested locked or not, one
on a locked layer saying `The object is on a locked layer.` (es
`El objeto está en una capa bloqueada.`) and `No object found` (p100, p105, p106, p124, desktop
d06), and a mode says that line once for each locked object it finds, then takes the oldest
unlocked one, or with none says `No object found` (p101–p104, p107, p178); a preselection is not
taken, and nothing is left selected nor a Previous set (p172–p175); then
`Specify second break point or [First point]:` (es
`Precise segundo punto de ruptura o [Primer punto]`), First point asking
`Specify first break point:` and `Specify second break point:` (es
`Precise primer punto de ruptura`, `Precise segundo punto de ruptura`), where First point, unlisted,
ends BREAK changing nothing (p150, p171); BREAKATPOINT's `Specify break point:` (es
`Especifique el punto de interrupción`); Enter (keyboard or right button) at a break point is
refused and the prompt asked again, `Point or option keyword required.` (es
`Se requiere un punto o una opción.`) at the second break points, `Invalid point.` (es
`Punto no válido.`) at the first and BREAKATPOINT's (p146, p149–p151, desktop d15); the points
picked or typed — object snaps, FROM and Ortho as at any point prompt (p116–p118, p120, p121), a
number a direct distance from the pick (p147, p148), a Z kept, `#` refused at `Select object:`
and `*` read in the WCS (p153–p157), a point typed in the box absolute, as the desktop's pointer
input shows it (d10-2, d10-4), `@` from the first point (p154, p160, p161) —, `@` at the second
splitting at the first, the second becoming LASTPOINT; one undo step named BREAK or BREAKATPOINT
(es PARTE, PARTIRENPUNTO), a run that changed nothing too (p166–p171); line/arc/circle (`@` and
BREAKATPOINT at a line's or an arc's end doing nothing, silently), CCW circle break, a circle's same
point twice refused with `Arc cannot be full 360 degrees` (es `Un arco no puede tener 360 grados`);
polylines, as the console's LIST shows them: an open one loses the part between the two points, a
closed one the part between them in its vertices' order — whichever is picked first, even the longer
way round — and is left open from the later point round to the earlier, an arc segment cut on its
own circle; the same point twice (`@`, BREAKATPOINT) splits one at a vertex too, a closed one at its
start vertex as well, and does nothing at an end or at that start vertex; an object broken in two is
kept as the piece from its start — its handle, its place in the drawing —, the other piece a new
object, which Last finds, and a circle is kept as the arc left (p205, p209–p219, p224, p225, p228);
ellipses, as the console's DXF parameters show them: a whole one loses what runs counter-clockwise
from the first point to the second and keeps its handle (ellipse/p334; `@` and BREAKATPOINT on it
`Cannot break a closed, periodic curve at only one point.`, es
`No es posible partir una curva periódica cerrada en un solo punto.`), an elliptical arc what lies
between the points in its parameter, whichever comes first, split by `@`, untouched at an end; text,
MTEXT, attribute definitions, dimensions and hatches `Object can't be broken` (es
`Imposible partir este objeto`), a block `Can't break a block` (es `Imposible partir un bloque`),
picked or found by a mode, and `Select object:` again (p180–p187); points off the object taken at
its nearest point, an arc's from its gap at its nearer end (p200–p204, p206, p218, p219); a line's
pieces keep the Z along its slope (p189), every piece the object's layer, colour, linetype,
lineweight, thickness and elevation (p194–p196, p198), in a turned UCS as in the WCS (p197); a
polyline not level with the UCS, standing up or under a −Z normal, broken in its OCS, a point lying
in its plane read there and any other where the line of sight meets it, the pieces keeping its
normal and elevation (p190, p192); the look: `Select object:`'s rollover the plain hover glow, as
FILLET's, over a text too, none over a locked object (desktop d01-1, d06-1, d06-2); at the second
break point the break the click would make, what it keeps in the selection's glow over the object
dimmed — nothing glowing where all of it goes, the object glowing where nothing changes —, off the
object at its nearest point, past an end to the end (d01-2–d01-4, d02-1, d03-1, d03-2, d04-2);
`Specify first break point:` the object plain (d04-1); BREAKATPOINT's point the object whole in the
glow (d14-1). A 3D polyline breaks in plan as a polyline does, each cut end at the Z it has there (3dpoly/p12).
A spline breaks on its own parameter, in plan, each piece on the knots and control points it had
there, never normalised, weights and all (AutoCAD 2027's console, probes spline-knots/k05–k08,
k21–k24, k29, k33, k37, MPDUMP): a CV spline's pieces CV splines (k06 `0.7 0.7 0.7 0.7 1…`, k22,
k29 `3 2.2100 1.7320 1.4428`), a fit spline's fit splines on Custom knots, the cut points new fit
points and the cut ends' tangents the curve's derivatives there (k05, k21); an open one loses what
lies between the points, whichever comes first, split by `@` and BREAKATPOINT, a fit point too
(k21), untouched at an end; a closed one is left one open piece from the later point round to the
earlier, whichever is picked first (k07, k37), across its seam on a knot of three there, within
its first turn, its seam read as the turn's end (k08 `0 … 3`), and `@` or BREAKATPOINT on it is
`Cannot break a closed, periodic curve at only one point.` (k23, k24); one in space or at an
angle to the UCS breaks in plan, its pieces in its plane (k33); the pieces wear its properties;
the look an object's: its rollover, at the second point what the break keeps in the glow over the
spline dimmed (desktop spline-knots/d07, d08).

**Missing:** AutoCAD's Knot parameterization of a broken fit spline's piece, Chord where its knots
happen to be its chords (k21's first piece, both of k33's), Custom here as on the rest; a point typed off the screen at `Select object:` (command-line.md's
`Select objects:` Missing); a mirrored whole ellipse,
which AutoCAD breaks counter-clockwise about its −Z normal (ellipse/p329; MIRROR's entry); an ARC,
CIRCLE or ELLIPSE not level with the UCS, `No object found` here: AutoCAD breaks one, a −Z one
reading the picks' WCS X,Y as OCS coordinates (p191, p193, p199, p229, p230), a tilted one by a rule
p188 does not settle (PIECES-D10); the ghost under a far Endpoint marker trails the raw cursor in
AutoCAD while the click takes the marker (desktop d13), here it follows the point the click takes
(PIECES-D30)

### `SPLINEDIT` / `SPE` · es `EDITSPLINE` / `SPE` · pt-BR `EDITARSPLINE` / `ESPL` · fr `EDITSPLINE` / `ESI` · it `EDITSPLINE` / `ESI` · de `SPLINEEDIT` / `SIE` · ru `РЕДСПЛАЙН` / `РСП` · pl `EDSPLAJN` / `SPE` · cs `SPLINEDIT` / `SPE` · hu `SPLINEDIT` / `SPE`

**Implemented:** as AutoCAD 2027's console asks it and leaves the spline (probes
spline-knots/k11, k57–k146, splinedit/p100–p166 and pedit/p320–p338, traced, MPDUMP, en, es and
pt-BR; not transparent, k146; Enter repeats it, p100): `Select spline:`
(es `Designe spline:`), a pick or a mode typed there (Window, Last, Crossing, BOX, ALL, Fence,
WPolygon, CPolygon, Previous, AUto), on nothing a window, LASTPOINT the point typed, the point an
object snap typed there found or a click's on the work plane (pedit/p320, p327), a spline on a
locked layer `1 was on a locked layer.` (es `1 estaba en una capa bloqueada.`) and the prompt
again (p328), anything but a spline
`Object selected is not a spline.` (es `El objeto designado no es una spline.`) and the prompt
again, a Fit polyline too (p103), Enter ending the command (k93, k96, k118); the newest spline
selected before it is the one edited, the rest dropped (k121, p145, p158), a set with none said of
its newest, `Object selected is not a spline.`, and `Select spline:` asked (p146), nothing left
selected (p147); a double-click on a spline at `Command:` runs it on it as acad.cuix's
`^C^C^R_splinedit ` does (DoubleClickRoot.cui `DC_0012`), echoed `_splinedit` and the main prompt
(desktop splinedit/d01-7); a polyline PEDIT's Spline fitted turned at once, in silence, into the CV spline of its curve,
as SPLINE's Object makes it (k94, pedit/p180). Its prompts' look (desktop splinedit/d01, d02): the
spline in the selection's glow with its fit points' grips, at Edit vertex its control vertices'
round grips and the control frame dashed in a dim red; at Move the point's grip hot, the spline as
the cursor would leave it, and an amber dashed line from the point to the cursor. Then `Enter an option [Close/Join/Fit data/Edit vertex/convert to Polyline/Reverse/Undo/eXit]
<eXit>:` (es `Indique una opción [Cerrar/Unir/Ajustar datos/Editar vértices/coNvertir en
polilínea/Invertir/desHacer/Salir] <Salir>:`), a closed spline's with Open (es `aBrir`) and no Join,
its Spanish declaring `Polilínea` where it lists `coNvertir`; the hidden words Data, R, X and
Toggle (es `daTos`, `I`, `SA`, `COnmutar`; Toggle closes or opens, k139); a word it lacks
`Invalid option keyword.` (es `Opción no válida.`, k95; a number, another command's name, p133–p138),
Enter eXit; eXit's global word is `EXit` at every prompt, so `_E` (and English `E`) at Fit data
is eXit (p139, p155). Its pt-BR lists `REverter` open and `Reverter` closed (p102, p108). **Close / Open**: a fit
spline periodic through its fit points as SPLINE's Close makes it, or open on them again, its
tangents dropped (k57, k59, k100), on knots of its own too, chord ones worked out (p104, p105); a CV spline periodic on its vertices, knots 1 apart, or clamped
on them, whatever knots it had (k58, k60, k122). **Join**: `Select any open curves to join to
source:`, JOIN's spline source and its rules, `1 object joined to source`, nothing said when
nothing is picked, back at the first prompt (k72, k117). **Reverse**: `Spline has been reversed.`
(es `Se ha invertido la spline.`), the points, weights and knots the other way, the tangents
swapped and turned, a closed one keeping its first point (k74, k126, k141, k142), on knots of
its own then Uniform (p109). **Fit data**
gives a CV spline its fit data on the spot, the curve's points at its distinct knots, an open
one's end tangents the derivatives there, its weights dropped, Uniform on knots 1 apart, Custom on
its own and closed (k76, k114, k115); `Enter a fit data option [Add/Close/Delete/Move/Purge/
Tangents/eXit] <eXit>:` (es `Indique una opción de datos de ajuste [añaDIr/Cerrar/sUprimir/
dEsplazar/Limpiar/Tangentes/Salir] <Salir>:`): Add's `Specify existing fit point on spline
<exit>:`, then `Specify new fit point to add <exit>:` again and again, each after the last, with a
hidden Undo, at an open spline's first point `Specify new point or [After/Before] <exit>:` (a
point there before it; k77, k78, k105, k106, k125), whose Undo says `All the additions are
undone.` (es `Se ha deshecho todo lo que se añadió.`) and asks `Specify new fit point to add
<exit>:` (p113); Delete's same prompt until two are left, three on a closed spline (p107, p154,
p156), `Cannot delete beyond this.` (es `Imposible eliminar nada más.`) and Fit data's prompt, a
miss `Not a fit point.` (es `No es ningún punto de ajuste.`; k62, k103, k128); Move's `Specify new location or
[Next/Previous/Select point/eXit] <N>:`, from the first point, Enter stepping the way it last went
and `<P>` from the last, staying put at either end, a closed fit spline's last stop its closing
point, the first again (p111, p112: PEDIT-D41), Select point's `Specify existing fit point on
spline <exit>:`, a miss `Not a fit point.` and the prompt again (k64, k80, k97, k107–k109, k145,
p110); `@`, a number along the cursor, `*`, a polar point, a snap and Ortho as at any point
prompt (p114–p119), `@` at Add from the fit point picked (p166). LASTPOINT is Move's point, so
`@5,0` next moves on from it (pedit/p321, p325, p335, p336), Add's new point, else the existing
one picked (p329, p338), the end fit point after Tangents (p323, p330, p334); Delete keeps it
(p337); Close / Open, staying in Fit data; Purge, the
fit data dropped and back at the first prompt (k65, k101); Tangents' `Specify start tangent or
[System default]:` and `Specify end tangent or [System default]:`, the start one unit from the
point given to the start, the end one from the end to it, Enter keeping one, System default
dropping the start's, at the end's both (k66, k82, k110). Derived knots are worked out again on
each edit, the tangents kept (k135–k137); on knots of its own Move keeps them and the tangents
(k14), Add puts its parameter at the middle of its span and Delete drops the last, both dropping
the tangents (k114, k138, k140); a closed one's own knots 1 apart stay Uniform through Add and
Delete (p106, p107). **Edit vertex**: `Enter a vertex editing option
[Add/Delete/Elevate order/Move/Weight/eXit] <eXit>:` (es `Indique una opción de edición de
vértices [Añadir/sUprimir/Elevar orden/Desplazar/Peso/Salir] <Salir>:`), a fit spline's fit data
dropped at its first edit (k75, k102, k127). Add's `Specify a point on the spline <exit>:` (LASTPOINT kept, as at Delete, pedit/p324, p331): a knot
at the parameter nearest the point and the point itself a vertex, between those whose Greville
abscissae the knot falls nearest, the curve changing; nothing at an end (k68, k83, k84, k124,
k129). Delete's `Specify control vertex to delete:`, the inner knot nearest the vertex's Greville
abscissa going with it, a closed cubic's the knot at the vertex's own index (p108, p153), the
degree dropping where none is left, down to two vertices, three on a closed spline (p108, p153),
and `Cannot delete beyond this.` and Edit vertex's prompt, a miss `Not a control vertex.` (es `No es un vértice de control.`;
k69, k85, k104, k111–k113, k129, k130). Elevate order's `Enter new order <4>:`, from the current
order to 26, `Requires an integer between 4 and 26.` (es `Requiere un nº entero entre 4 y 26.`),
Piegl & Tiller's raising, a closed one clamped where its curve starts and closed but no longer
periodic (k70, k86, k123), the current order the default (p149). Move, as Fit data's, a closed
spline's walk ending at its last vertex (p161), a Select point's miss `Not a control vertex.`
(p160), a Z typed kept, the spline leaving its plane (p120). Weight's `Enter new weight (current = 1.0000) or
[Next/Previous/Select point/eXit] <N>:`, at LUPREC (k15), after `Spline is not rational. Will
make it so.` (es `Spline no racional. Se va a convertir.`), rational once a weight is set
(k143), `Value must be positive and nonzero.` and `Requires numeric value or option keyword.`
(k11, k87, k99, k109). **convert to Polyline**: `Specify a precision <10>:`, 0 to 99,
`Requires an integer between 0 and 99.` (k95, p141), the answer kept for the session as the next
default, shared with PEDIT's precision prompts, through NEW and OPEN and saved in no drawing
(p148, p150–p152, p159, p163: PEDIT-D40); the spline replaced by a polyline of straight segments
at its elevation wearing its properties where it lies in a plane whose normal is ±Z (p142, p144),
a 3D polyline otherwise, in a tilted plane too (p143, p157: PEDIT-D43), and the command ended; a span halved on its parameter until the curve's middle is within the control frame's
diagonal over 10⁴(precision + 1)² of the chord's, which gives a single-span CV spline 86, 229,
455 and 871 vertices at precisions 0, 2, 5 and 10 against AutoCAD's 86, 227, 453 and 866 (k73,
k90–k92, k119, k131). **Undo** takes back the last option of the first prompt, a whole Fit data
or Edit vertex at once, `Command has been completely undone.` (es `Comando deshecho
totalmente.`) when none is left (k88, k98, k116); the command is one step for U, named `SPLINEDIT` (es `EDITSPLINE`) by U, REDO
and UNDO, even when it changed nothing (k89, p130–p132). `'ZOOM` runs at every prompt, `'LINE` is
refused (p121–p129). Saved as any spline; a degree up to 25 on knots of its own.

**Missing:** Kink, Fit data's and Edit vertex's hidden one (a knot of three at the point, a fit
point there and the end tangents the derivatives, k63; AutoCAD refits afterwards only the piece
between kinks a fit point moved in, k81, which a spline drawn from its fit points cannot keep),
toLerance (`Enter fit tolerance <1.0000E-10>:`, refitting within it, k67, k128, as SPLINE's) and
Tangents of a closed spline (`Specify tangent or [System default]:`, then still `Specify end
tangent`, k144): not offered. convert to Polyline's own vertices on a fit spline, which AutoCAD
leaves far coarser (5, 7, 13 and 31 at precisions 0, 1, 3 and 10, at the fit points and between,
against 74, 144, 286 and 786 here: k120, k132–k134), PLINECONVERTMODE's arcs and DELOBJ's keeping
of the spline; Group at `Select spline:`; pt-BR's listing `[Antes/Depois]` at Add's first point
(p113 pt-BR; `[Depois/Antes]` here: a language's own order of a prompt's keywords has no place in
the catalog yet); the `+` AutoCAD draws on the current point (amber at Fit data's and Edit
vertex's prompts, green under Move: splinedit/d02, its rule unprobed). **Unverified:** Add and Delete on a closed spline's own knots that are not
1 apart (worked out again as chord ones here); Delete of a closed CV spline's first vertex and of
a closed one of another degree (the knot nearest the Greville abscissa half a degree back here);
a Z typed at Fit data's Move and Add and at Edit vertex's Add (projected onto the spline's plane
here; Edit vertex's Move keeps it, p120); Undo at `Specify new fit point to add` with nothing
added (nothing said here) and where the points then go (after the first here); whether U restores
the precision; a spline-fit polyline selected before it (turned into its spline, as picked); a
mode finding only locked splines at `Select spline:` (said as a pick's and asked again here,
pedit/p328); LASTPOINT after Select point and at Add's `[After/Before]` (the point given here),
after Move's Enter and keywords and at Tangents' start (kept here).

### `PEDIT` / `PE` · es `EDITPOL` / `PE` · pt-BR `EDITARP` / `EDP` · fr `PEDIT` / `PE` · it `EDITPL` / `EP` · de `PEDIT` / `PE` · ru `ПОЛРЕД` / `ПРД` · pl `EDPLIN` / `EDP` · cs `KEDIT` / `KE` · hu `VLEDIT` / `VE`

**Implemented:** as AutoCAD 2027's console asks it and leaves the polyline (probes
pedit/p01–p253 and p300–p308, p332, p333, traced, MPDUMP, en, es and pt-BR; not transparent, `** That command may not be
invoked transparently **`, p220). `Select polyline or [Multiple]:` (es
`Designe polilínea o [Múltiple]:`; pt-BR `Selecionar polilinha ou [Múltiplo]:`, its answer written
against the colon, `[Múltiplo]:_Y`, 21229, pedit/p18), a pick or a mode typed there (Window, Last, Crossing, BOX, ALL,
Fence, WPolygon, CPolygon), the newest of two under it (p308), a miss and Enter asked again in
silence and Escape the only way out (p03, p38), LASTPOINT the point typed, the point an object
snap typed there found or a click's on the work plane (p300, p306), a polyline on a locked layer
`The object is on a locked layer.` (es `El objeto está en una capa bloqueada.`) and the prompt
again (p307), a word `*Invalid selection*` and `Expects a point or
Window/Last/Crossing/BOX/ALL/Fence/WPolygon/CPolygon/Multiple]:`, the stray bracket AutoCAD's (es
`Requiere un punto o …/Múltiple]:`); a polyline selected before it is the one edited, a set of more
not taken, nothing left selected after (p37, p38, p244), and a double-click on a polyline or a 3D polyline at `Command:` runs it on
it as the ribbon's `^C^C_pedit` does (DoubleClickRoot.cui), echoed `_pedit`. A line, an arc or a
spline says `Object selected is not a polyline` (es `El objeto designado no es una polilínea`) and
asks `Do you want to turn it into one? <Y>` (es `¿Lo quiere transformar en una? <S>`; `Yes or No,
please.`), No asking for a polyline again (p05); Yes or Enter puts a new polyline in its place in
its properties, which U takes back with the command (p04, p11): a line at its height (p98), a
rising one in the upright plane holding it, its normal Z × the line (p97), an arc from its start
counter-clockwise (p06), a spline after `Specify a precision <10>:` (0 to 99, `Requires an integer
between 0 and 99.`; the session's precision, which SPLINEDIT's and Multiple's prompts share and
any of them sets, splinedit/p150–p152: PEDIT-D40) as SPLINEDIT's convert to Polyline leaves it, a
3D polyline where it lies in no plane or in one whose normal is not ±Z (p07, p99, splinedit/p164:
PEDIT-D43); anything else is said and asked again (p96). Then `Enter an option
[Close/Join/Width/Edit vertex/Fit/Spline/Decurve/Ltype gen/Reverse/Undo]:` (es `Indique una opción
[Cerrar/Juntar/Grosor/Editar vértices/curVar/Spline/anularcuRVatura/generarTlínea/Invertir/desHacer]:`),
Open in Close's place on a closed one, both answering either way, with the hidden X, EXit (es `SA`,
`SAlir`) and Defit (es `ELiminarcurva`), Decurve's twin (p198); a 3D polyline's `[Close/Join/Edit
vertex/Spline curve/Decurve/Reverse/Undo]:` (es `[Cerrar/Unir/Editar vértices/curva
Spline/anularcuRVatura/Invertir/desHacer]`, the keyword `Spline` in both; pt-BR `Insira uma opção
[Fechar/Unir/Editar vértice/curva Spline/desfCurva/Reverter/Desfazer]:`, p09, p39); a word, a
number or another prompt's keyword `Invalid option keyword.`, Enter ending (p01, p02, p09, p10,
p51, p55, p221–p223). Transparent commands run at each of its prompts, `'LINE` refused there
(`Invalid option keyword.`, p231–p234), and its Undo takes one back with the step (p235). **Close** draws the closing segment straight, or an
arc tangent to the last segment where that is an arc (p02, p78, p130, p133); **Open** drops it.
**Join** on an open polyline asks `Select objects:` and grows it as JOIN grows a polyline source —
lines, arcs and open polylines meeting its ends in its plane, their widths JOIN's —, saying `3
segments added to polyline` (es `3 segmentos añadidos a la polilínea`; p17, p42, p76); a closed
one `Can't join to a closed polyline` (es `Imposible unir a una polilínea cerrada`) and the prompt
again (p18); at another height nothing (p44); a 3D polyline joins nothing, `0 segments added to
polyline`, as the console (p43, p77, p103, p104). **Width**: `Specify new width for all segments:`
(es `Precise nuevo grosor para todos los segmentos:`), a value or two points the runtime measures
(` Specify second point:`, LASTPOINT kept, p305), `Requires numeric distance or two points.`, `Value must be positive.`, Enter back at the main prompt, 0 taking the
widths away (p20, p75, p110, p200, p225). **Ltype gen**: `Enter
polyline linetype generation option [ON/OFF] <Off>:` (es `[ACT/DES] <DES>`), its default the
polyline's own, a word refused, Enter keeping it (p32, p224): on, the linetype laid in one pattern along all of it, a model property of
the polyline (DXF 70 flag 128) saved from drawing file version 39. **Reverse**, in no words: the
vertices the other way, each segment's bulge negated and widths swapped, a closed one from its
last vertex (p33, p113). **Edit vertex**: `Enter a vertex editing option
[Next/Previous/Break/Insert/Move/Regen/Straighten/Tangent/Width/eXit] <N>:` (es
`[sigUiente/Precedente/Cortar/Insertar/Desplazar/Regenerar/Alisar/Tangente/Grosor/Salir] <U>:`; a
3D polyline's without Tangent and Width, p30), an X on the vertex from the first — in the
crosshair's colour, 24 pixels each way, the polyline out of the glow it wears at the main prompt
(desktop d01-2, d02-1) —, Enter stepping
the way Next or Previous last went, staying put at either end of an open or a closed one (p21,
p29, p63–p65); Insert's `Specify location for new vertex:` after the X, the segment it splits
keeping its bulge and widths and the new one straight as wide as it ended, the X onto it (p23,
p109, p115, p118, p128); Move's `Specify new location for marked vertex:`, the bulges kept (p23),
both doing nothing at Enter (p74), with their Z on a 3D polyline (p30), `@` read from the X, not
LASTPOINT, with its Z on a 3D polyline (p227, p251), a Z, `*`, a keyword or a command on a 2D one
`Invalid 2D point.` (p228, p229, p238), an object snap taken, Ortho leaving a typed point (p230),
LASTPOINT the point given (p301, p302), Edit vertex entered, stepped and left keeping it (p250,
p332), an amber dashed line from the X to the cursor at both, no ghost (desktop d01-3, d01-5);
Break's and Straighten's
`Enter an option [Next/Previous/Go/eXit] <N>:` (es `[sigUiente/Precedente/Ejecutar/Salir]`), Go
breaking between the vertex they began at and the X — the runs before the lower and after the
higher, a closed one read from its first vertex round to it again, the piece from the start
keeping the polyline and the other a new object, at one vertex cut in two there, `*Invalid*` at
an end or over all of it, a new piece in the polyline's properties (p66–p71, p100–p102, p111,
p243; a 3D polyline's too, p245), eXit back at the vertex prompt (p239) — or straightening, the vertices between
dropped and the segment straight with the lower one's widths, at one vertex the arc after it
(p26, p27, p72, p73, p129, p131, p246), the X then on the lower; Width's `Specify starting width for next
segment <…>:` and `Specify ending width for next segment <…>:` from the X, a point measured from
it (`10,10` from 0,0 then `<14.1421>`, p303), `Requires numeric distance or second point.`,
`Value must be positive.` (p22, p29, p79, p80); Tangent's `Specify direction of vertex tangent:`
(`Requires valid numeric angle or second point.`), a point its direction from the X (p304); both
leave LASTPOINT on the X, a number or a point given (p303, p304, p333); a tangent is taken and kept by
nothing, as AutoCAD drops it from a polyline that is not fitted (p28), Enter giving none (p226);
Regen. **Undo**: the last
step of the main prompt back, a whole Edit vertex at once, `Command has been completely undone.`
(es `Todos los efectos del comando han sido deshechos.`) once none is left, even as it takes back
the last (p34, p35, p46, p81; a 3D polyline's, p247); a conversion stays (p112). Escape keeps
what was done, and ends PEDIT from inside Edit vertex too, at its prompt, Move's or Insert's
(desktop d01-4, d01-6, d01-7); U after the command takes it all back, named PEDIT (es EDITPOL; p36, p47), a run
that changed nothing too, and UNDO and MREDO count it (p236, p237). A converted line or arc keeps
its properties, in a turned UCS its plane and elevation (p240, p241). **Multiple**: `Select objects:`,
read newest first (p12, p14, p93), its lines, arcs and splines asked about with `Convert Lines,
Arcs and Splines to polylines [Yes/No]? <Y>` (es `¿Convertir líneas, arcos y splines en
polilíneas? [Sí/No]? <S>`) and a spline's `Specify a precision for spline conversion <10>:`
(p12, p114), No and a set with nothing in it asking for a polyline again, in silence (p41,
p201); then `Enter an option
[Close/Open/Join/Width/Fit/Spline/Decurve/Ltype gen/Reverse/Undo]:`, `[Close/Open/Spline
curve/Decurve/Reverse/Undo]:` with a 3D polyline in the set (p39, p196, p197), each option done to
them all (p95), Spline curve to its 2D polylines too. Its Join says `Join Type = Extend` (es
`Tipo de junta = Alargar`) and asks `Enter fuzz distance or [Jointype] <0.0000>:` (es `Indique la
distancia de aproximación o [Tipo de junta]`; `Requires numeric distance, two points, or option
keyword.`), Jointype's `Enter join type [Extend/Add/Both] <Extend>:` (es
`[Alargar/aÑadir/aMbos] <Alargar>`; pt-BR `[Tipounião]` and `[Estender/Adicionar/aMbos]
<aMbos>`, the default written as the keyword, p12, p205), both kept program-wide, through OPEN,
the fuzz 0 until one is given (`Add segment`, `Both (Extend or Add)`, es `<Ambos>`; p12, p202,
p204–p206); from the set's first — a pick's order, the first picked first (p202, p203) —, each
polyline joined onto a chain's end in turn: touching, as JOIN; Extend, where the straight end
segments' lines meet with neither end moving farther than the fuzz, trimmed back or grown,
parallel ones never, or an arc end segment grown on its circle to a straight end's line (p13, p16,
p86–p88, p92, p106, p107, p207); Add, the nearest
two ends joined by a segment where their gap is less than the fuzz times the distance between the
other two ends — the rule twenty probes give, no help states it (p83, p105, p108, p116–p127,
p134–p146); Both, Extend where it can, else Add (p15, p85, p91, p93), collinear ends under Extend
none (p339); `1 segments added to polyline`, as AutoCAD writes it. The fuzz is a number or two
points measured, ` Specify second point:` (es `Designe segundo punto:`), typed or clicked, LASTPOINT
kept (p340).

**Fit** lays two arcs between each pair of vertices, the curve through them all, tangent at each:
at an inner vertex `a/|a|² · sin(turn after) + b/|b|² · sin(turn before)`, `a` and `b` the chords
in and out and each turn the angle between the chords at the next vertex on (1 where there is
none), so a straight run keeps its direction; at an open end the circle's through it and the next
two; Edit vertex's Tangent where one is given. Each pair of arcs meets at the incentre of the
triangle the tangents make with the chord where they lie either side of it, and where they lie on
one side so that `r₁ sin α = r₂ sin β`; a tangent along the chord leaves the segment straight, as
at a corner between straight runs (p208). No
help states either rule: they reproduce the 47 fitted polylines of the probes, closed ones and
given tangents among them, to the last digit (p51, p59, p147–p151, p184–p186; `geometry/arcFit.ts`).
The frame's own arcs are dropped (p151); a segment's widths run on through its joint by length
(p151, p156). The arcs are the polyline's, as AutoCAD keeps its curve-fit vertices: Edit vertex's
Move, Insert and Straighten change the frame and leave them (Insert's and Straighten's segment
straight, p152, p153, p155), while a Tangent given refits it (p150), as Close and Open do (p166)
and STRETCH and a grip (p176); Reverse turns them round (p166) and sets each tangent given 0
(p209, p252), Break leaves the piece from the start a polyline of the curve's vertices and the rest
fitted (p154), or, from the first vertex, the rest a polyline of its curve (p210). Its snaps find
the curve's vertices, the joints too (END, p215). **Spline** lays SPLINESEGS
points a knot span on the uniform B-spline its vertices frame, SPLINETYPE's quadratic or cubic (5,
6), clamped to an open frame's ends, periodic round a closed one from where its first span begins
(p52–p56, p160; a closed frame of three, cubic, from `(P0 + 4·P1 + P2) / 6`, p214); an open
frame of three, cubic, is the Bézier on its middle vertex twice (p158, p190); of
two, left as it is (p190); with a negative SPLINESEGS, Fit's arcs through |SPLINESEGS| points a span
(p54, p162, p198); its width runs by length from the frame's first to its last (p60, p157, p163).
Its curve follows the frame through every edit: Move, Insert, Straighten (p58, p157, p159),
STRETCH of a frame vertex (p187); Break leaves the piece from the start its frame, unfitted (p158).
SPLINETYPE and SPLINESEGS are saved in the drawing (OPEN, p181), typed as variables: SPLINETYPE
5 or 6, SPLINESEGS any integer but 0 (`Cannot set SPLINESEGS to that value.`, `*Invalid*`;
`Requires an integer between -32768 and 32767.` past it, p161, p199); a polyline keeps the
SPLINESEGS it was fitted at. A 3D polyline's **Spline curve** is the same in space, straight runs of
|SPLINESEGS| a span (p55, p164, p198). **Decurve** (and Defit) leaves the frame, every segment
straight, fitted or not (p50–p52, p182, p198). Tangents stay on the vertices through Spline and
Decurve for a Fit later in the run (p188, p192) and go as PEDIT ends on one left unfitted (p28).
Edit vertex walks the frame; Width, Join (`0 segments added to polyline`, else the frame grown and
decurved, p60, p168, p183), Ltype gen and Undo (p62, p167) as on any polyline. Of a fitted one,
OFFSET, TRIM, BREAK and EXPLODE make polylines, lines and arcs of its curve (p169–p174), its own
vertices cutting nothing; JOIN a Fit one's curve, into a new polyline, `2 objects converted to 1
polyline` (p213); EXTEND refuses a spline-fit one `Path does not intersect with the bounding
edge.` (p212); FILLET and CHAMFER refuse it picked second, `Fillet requires 2 lines, arcs,
or circles.` and `Chamfer requires 2 lines.` (p194, p195); MOVE, MIRROR and the rest carry its
arcs (p191). The curve is `polylineCurve`'s: drawn, picked, snapped and measured; the grips are the
frame's vertices alone.

**A polygon mesh** picked (or selected before it) gets its own prompt, as AutoCAD 2027's console asks
it (probes mesh/p03, p12, p14, p15, p18–p21, in the ten languages; tables 21136–21143): `Enter an
option [Edit vertex/Smooth surface/Desmooth/Mclose/Nclose/Undo]:` (es `[Editar vértices/Amoldar
superficie/estadoPrevio superficie/cerrarM/cerrarN/desHacer]`), Mopen and Nopen in their places
on a closed direction, X and EXit hidden, each option done at once and one step of its Undo (p03),
a word `Invalid option keyword.`, Enter, eXit or X ending PEDIT. **Smooth surface** lays SURFTYPE's
surface (5 a quadratic B-spline, 6 a cubic, 8 a Bezier) at SURFU along M and SURFV along N: SURFU
+ 1 points along an open direction, SURFU round a closed one, each B-spline clamped to an open
frame's ends and periodic round a closed one, as PEDIT's Spline lays a 3D polyline's curve, sampled
at equal steps of its parameter (s5–s9, p17; every fitted point of AutoCAD's own file to 9
decimals, f01); SURFU or SURFV under 2 said and taken as 2 (`SURFU is out of range. Using a value
of 2.`, p21); a mesh too small or too large for it refused, `Too few control vertices in M
direction.  Must be more than three.`, `… in either direction.  Must be more than two.` (a
quadratic's), `Too many control vertices.  Must be less than 12.` (a Bezier's), and left
unsmoothed (p18, p19). **Desmooth** leaves the control mesh (s10). **Mclose**, **Mopen**,
**Nclose** and **Nopen** close or open a direction, a smoothed mesh smoothed again at SURFTYPE,
SURFU and SURFV as they now stand (p21). **Edit vertex**: `Current vertex (0,0).` (es `Vértice
actual`) and `Enter an option [Next/Previous/Left/Right/Up/Down/Move/REgen/eXit] <N>:`, an X on
the vertex as a polyline's; Next and Previous along the rows, Left and Right along N, Up and Down
along M, each staying put at an edge, a closed mesh's too (p14), Enter repeating the last of them,
which the default names (`<U>`); Move's `Specify new location for marked vertex:` with its Z, a
smoothed mesh smoothed again (p12, p15); REgen; eXit back at the main prompt; with none of its
vertices in the view, `No visible vertices` and the main prompt again (p03, s10). SURFTYPE (5, 6
or 8, anything else `Cannot set SURFTYPE to that value.`), SURFU and SURFV (0 to 200, `Requires an
integer between 0 and 200.`) are saved in the drawing, as AutoCAD's DXF header holds them (p16,
f01).

**Missing:** PEDITACCEPT (the question left out, p06) and PLINECONVERTMODE's arcs (p08); a spline's vertices
as SPLINEDIT's convert to Polyline makes them, far finer than AutoCAD's on a fit spline (31 at
precision 10, p07; SPLINEDIT's entry); Multiple's prompt when the set is all 3D polylines: AutoCAD's is the 2D one, its
Width asked and nothing changed, Fit silent, Ltype gen's `[ON/OFF]` with no default, Spline
fitting them (p40, p249; the 3D one here, PEDIT-D29); Extend of two arc end segments
(**unverified**, never here: PEDIT-D23); JOIN of a spline-fit polyline (unprobed; its frame here);
EXTEND of a Fit one, whose last arc AutoCAD grows off the edge (p211; refused here, as it finds no
edge); a polygon mesh in Multiple's set (`Cannot edit 3D Mesh and Polyline simultaneously.` and the
meshes' own prompt, 21268, 21273, unprobed), its double-click, the `Generating segment 2...` Smooth
surface writes (its number unexplained), and a polyface mesh (`Cannot edit a polyface mesh.`, 21232);
the widths of Close's segment, AutoCAD's the last vertex's, which nothing stores here
(the last segment's end width here, PLINE's and Width's alike, p34, p78), and of an open
polyline's last vertex, which Edit vertex's Width sets and nothing here keeps (p79); the bulge
Straighten leaves on an open polyline's last vertex, which a later Close would use (p131);
Multiple's Spanish listing, `[…/curVar/SPline/…]` and the 3D one's `curvaB`, and its hidden
`Eliminarcurva` (p196, p197; here Spline, curva Spline and ELiminarcurva, as the single prompts
spell them: a keyword's label is one per command); FILLET's and CHAMFER's Polyline option on a
fitted polyline, which AutoCAD runs over its curve's vertices, the result unprobed (p194, p195); a
fitted polyline's palette as AutoCAD's 2D Polyline shows it (desktop d02-4: titled `2D Polyline`,
es `Polilínea 2D`, as Fit makes the object a POLYLINE; Fit/Smooth `Curve fit`, ax26res.dll's
`None;Curve fit;Quadratic;Cubic`, es `Ninguna;Ajuste de curva;Cuadrática;Cúbica`; here `Polyline`
and no such row; the 3D one's reads None, properties.md) and its vertex grip's hover menu
(`Stretch`, `Remove Vertex`, `Tangent Direction`, es `Estirar`, `Eliminar vértice`, `Dirección de
tangente`, d02-3; the English **unverified**), its grips being the frame's vertices alone, as here
(d02-2); the area LIST and AREA give an open curve-fit one
(inquiry.md); the small arcs OFFSET rounds some outer corners of a spline-fit
one's copy with (p169); SPLFRAME, which 2027 no longer ties to spline-fit polylines (its help:
helixes and meshes; plotted with it on, the frame is not drawn, p193).
**Unverified:** a fitted polyline's tangent through Reverse (0 here, as an unfitted one's), a
spline-fit one's Break from its first vertex (the rest its frame here), the fuzz an arc end moves
within (its straight distance here; p207 within both), MID just past a Fit joint (p215: a tie in
the aperture), a mode finding only locked polylines at `Select polyline` (said as a pick's and
asked again here, p307).

### `MATCHPROP` / `MA` / `PAINTER` · es `IGUALARPROP` / `IP` / `COPIARPROP` · pt-BR `PROPIG` / `PI` / `PINTOR` · fr `CORRESPROP` / `COR` / `COPIERPROP` · it `CORRISPROP` / `CRP` / `COPIAPROP` · de `EIGANPASS` · ru `КОПИРОВАТЬСВ` / `КПС` / `КИСТЬ` · pl `UZGWŁAŚCIWOŚCI` / `UZG` / `MALARZ` · cs `KOPIEVLAST` / `KV` / `FORMÁT` / `PAINTER` · hu `TULMÁSOL` / `TUM` / `FESTŐ`

**Implemented:** `Select source object:` (es `Designe objeto de origen:`, acmatchRes 15), a pick
that takes an object on a locked layer too (desktop properties/d08-3), Enter there ending it
silently (e02); one object selected before the command is the source, the prompt not asked
(d08-1); then `Current active settings:  Color Layer Ltype Lineweight Thickness Dim Text Hatch` (es
`Parámetros activos actuales:  Color Capa Tlínea Grosor de línea Alt-objeto Acota Texto Sombreado`,
acmatchRes 18–26, 35: AutoCAD's line, in its order, naming only what is matched here, d07, e02) and
`Select destination object(s):` (es `Designe objeto(s) de destino:`, acmatchRes 13 without its
option) with the selection modes and counts, each selection painted as it is made, Enter ending;
a destination on a locked layer is left and said, `Destination object on a locked layer. Cannot be
updated.` (es `El objeto de destino no puede actualizarse porque se encuentra en una capa
bloqueada.`, acmatchRes 28), a pick on one starting no window and the prompt asked again (d07), a
window saying it for each one it found (**unverified**: the window was not probed); one step U names
`MATCHPROP` (d07). `'MATCHPROP` runs inside a running command, `>>Select source object:`, its change an entry of that command's step, Escape resuming it, and
the title bar's Match Properties runs acad.cuix's `'_matchprop` (ID_Matchprop) so, echoed `'_matchprop`
(desktop workspace/d02-1, d02-3, d02-4). What it copies, as the Property Settings' defaults (help, 2027; d07-6): layer,
colour, lineweight; linetype to all but hatches, multiline text and attribute definitions;
thickness between objects that have one (overrides the source lacks are cleared); between texts
the style, height and rotation, TEXT to TEXT also the justification about the destination's point
(a Left text at 70,20 made MC keeps its alignment point at 70,20), an MTEXT's attachment and a
TEXT's justification from an MTEXT kept (desktop text/d08; MTEXT to MTEXT and a justified TEXT
destination **unverified**), the dimension style between dimensions, a hatch's pattern, scale and angle, not its origin (desktop hatch/d07: the destination's
pattern base, DXF 43/44, stays 0,0), and a gradient whole, either way (gradient/g14: a
SPHERICAL source makes an ANSI31 destination its gradient, an ANSI37 one makes a gradient ANSI37).
The cursor is the pick box with AutoCAD's paintbrush at its upper right at the destination prompt
(d07-1, d07-4; the crosshair's arms stay, as at every `Select objects:`, drafting-aids.md)

**Missing:** `[Settings]` and the Property Settings dialog (acmatchRes 13's option; the prompt
leaves it out while the dialog does not exist); Linetype Scale, Transparency and Plot Style (not
modelled); the Polyline (widths), Viewport, Table, Material, Multileader and Center object special
properties, the Text property's width factor and obliquing angle (copied TEXT to TEXT, d08; not
modelled), and the annotative properties of Text, Dimension and Hatch; several objects selected
before it (**unverified**: acmatchRes 11 `Only one entity can be selected as source object.`
suggests a refusal; here they are dropped and the source asked); Command Preview's preview of the
change under the cursor

### `TEXTEDIT` / `ED` / `DDEDIT` / `TEDIT` · es `EDITARTEXTO` / `ED` / `DDEDIC` / `TEDIT` · pt-BR `EDITARTEXTO` / `TEDIT` / `DDEDIT` / `ED` · fr `MODIFTEXTE` / `ED` / `DDEDIT` / `MO` · it `MODTESTO` / `MOD` / `DDEDIT` / `MT` · de `TEXTBEARB` / `TBEARB` / `DDEDIT` / `TBEAR` · ru `ТЕКСТРЕД` / `ТР` / `ДИАЛРЕД` / `РЕД` · pl `EDTEKST` / `EDT` / `ODTEKST` / `ET` · cs `TEXTEDIT` / `TED` / `DIAEDIT` / `ED` · hu `SZÖVSZERK` / `SZO` / `DPEDIT` / `SZERK`

**Implemented** (AutoCAD 2027's console, text/p241–p249, p274, p282–p285; desktop text/d06):
`Current settings: Edit mode = Multiple` (es `Parámetros actuales: Editar modo = Múltiple`; es mode
names `Múltiple` / `Simple`, table 21789), then `Select an annotation object or [Undo/Mode]:`
(`[Mode]` in Single mode; es `Designe un objeto de anotación o [desHacer/Modo]`), a pick, a typed
point (read as a pick) or `Last`; Mode asks `Enter a text edit mode option [Single/Multiple]
<Multiple>:` (`<Single>` once Single; es `Indique una opción de modo de edición de texto
[Simple/Múltiple]`) and says the settings again when answered. TEXTEDITMODE is a profile's
(text/p246): NEW and OPEN keep it, and U after the run puts back the mode Mode changed (p249);
typed as a variable (SETVAR, 0 Multiple, 1 Single), a step U takes back (workspace/p214, p218). Undo
backs out its own edits, saying `Command has been completely undone.` with none and as it takes
back the last (p241, p285; with two, the first is silent, p284). Refusals: `*Invalid selection*` /
`Expects a point or Last/Undo` (Single: `Expects a point or Last/Mode]:`, the stray `]:`
AutoCAD's; es `*Designación no válida*` / `Requiere un punto o úLTimo/desHacer`, `…/Modo]:`, p241,
p274), `Invalid option keyword.` at Mode; `Last` or a pick on an object on a locked layer says `The
object is on a locked layer.` (es `El objeto está en una capa bloqueada.`) and asks again (p244); a
typed point on nothing or on a non-annotation object, and `Last` with nothing, ask again in
silence (p242, p243). One annotation object (text, MTEXT, attribute definition) selected before it
opens at once after the settings line (p159); a set holding anything else is dropped and the prompt
asked (p146). U names it `TEXTEDIT` (es `EDITARTEXTO`, p249, p282). Retype in place; Escape in a
single-line text's editor discards that edit and asks for the next object, a second Escape ending
the command (desktop d06-5, d06-6); multiline text in MTEXT's editor with the ribbon's Text
Editor tab, its style, height and Justification written with the wording (MTEXT's entry; Escape
asks to save a changed wording or what the tab set, unchanged wording keeps its formatting), a loose attribute definition as Edit Attribute
Definition's Tag / Prompt / Default (Escape cancels). A double-click (DoubleClickRoot.cui) on a
text or an attribute definition runs `_textedit`, settings line and all, and goes on as TEXTEDIT
does (d06); on an MTEXT it runs `_mtedit`: no settings line, the one object, ended with the editor
(d06). **WHY** under the hood that is TEXTEDIT's run, so U names it `TEXTEDIT` and Enter repeats
TEXTEDIT: MTEDIT is not built (U's name after AutoCAD's MTEDIT is **unverified**). Whether a
locked object that is no annotation object is refused in words or in silence is **unverified**
(here: in words, as every locked pick).

**Missing:** palette content edit, dimension targets, a question while the editor is open (AutoCAD
edits in place and asks none, so the prompt reads `TEXTEDIT:`); MTEDIT (es EDITTXTM) typed, with its
`Select an MTEXT object:` (es `Designe un objeto TextoM:`) and `Expects a point or Last` (p289), and
-MTEDIT

### `PURGE` / `PU`, `-PURGE` / `-PU` · es `LIMPIA` / `LI`, `-LIMPIA` / `-LI` · pt-BR `ELIMINAR` / `ELM`, `-ELIMINAR` / `-ELM` · fr `PURGER` / `UR`, `-PURGER` / `-PU` · it `ELIMINA` / `EN`, `-ELIMINA` / `-EN` · de `BEREINIG`, `-BEREINIG` · ru `ОЧИСТИТЬ` / `ОЧ` / `УДАЛИ`, `-ОЧИСТИТЬ` · pl `USUŃ` / `US`, `-USUŃ` · cs `ČISTI` / `CI`, `-ČISTI` · hu `TISZTÍT` / `TT`, `-TISZTÍT` / `-TT`

**Implemented:** PURGE asks -PURGE's prompts, as AutoCAD's console runs it (blocks/p151, p152): the
line `Nested items = Off    Orphaned data = Off` (es `Elementos anidados = DES Datos huérfanos =
DES`), `Enter type of unused objects to purge [Blocks/LTypes]:` offering Blocks and LTypes, the
types built (es `[Bloques/tLíneas]`; Enter ends, p04), `Enter name(s) to purge <*>:` (wild cards, case-blind, commas between names, spaces typed key by
key, `AB CD` whole, desktop workspace/d06;
Enter is `*`; p140, p146, p154) and `Verify each name to be purged? [Yes/No] <Y>:` (FOO says `Yes
or No, please.`). No names each block, `Deleting block "B1".`, then `2 blocks deleted.` (es
`Suprimiendo bloque "B1".`, `2 bloque suprimido(s).`; erase/p326, p327); Yes asks `Purge block
"B1"? <N>` of each and reports nothing after (p141). None to take: `No unreferenced blocks found.`
(es `No se ha encontrado ningún elemento sin referencia bloque.`). A block is in use when a reference
in the drawing places it or the definition of a block in use holds it, at any depth (p150): a chain
of unused blocks goes in one run (p142), and one a kept block still holds is never taken. `*` takes
an erased array's anonymous block too, by name (p147). Each run is one undo step, named as typed
(p138); not transparent (p103). The Blocks palette deletes nothing, as AutoCAD's (desktop
blocks/d06-4). LTypes takes the drawing's linetypes but Continuous, the current one (CELTYPE) and
one a layer or an object names, a block's included (table 4454), in the table's order: No names
each, `Deleting linetype "DASHED".`, then `2 linetypes deleted.`, Yes asks `Purge linetype
"CENTER"? <N>`, none `No unreferenced linetypes found.`, in each language's words (es
`Suprimiendo tipo de línea`, `2 tipos de línea suprimido(s).`, `Limpiar tipo de línea "X"?`,
`No se ha encontrado ningún elemento sin referencia tipos de línea.`; pt-BR, fr, it and de from
their consoles, ltype/p04, p09, p11, p12); undone, each back at its place in the table.

**Missing:** the Purge dialog (d07); the other types (DEtailviewstyles, Dimstyles, Groups, LAyers,
MAterials, MUltileaderstyles, Plotstyles, SHapes, textSTyles, Mlinestyles,
SEctionviewstyles, Tablestyles, Visualstyles, Regapps, Zero-length geometry, Empty text objects,
Orphaned data, All); the Nested items and Orphaned data settings. Whether Yes at Verify with nothing
to take says `No unreferenced blocks found.` is **unverified** (it does here), and so is the order
LTypes names linetypes loaded out of their names' order in (here the table's; AutoCAD's p04 loaded
them in that order).
