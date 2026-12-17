# View

### `ZOOM` / `Z` · es `ZOOM` / `Z` · pt-BR `ZOOM` / `Z` · fr `ZOOM` / `Z` · it `ZOOM` / `Z` · de `ZOOM` / `ZO` · ru `ПОКАЗАТЬ` / `ПО` · pl `ZOOM` / `Z` · cs `ZOOM` / `ZO` · hu `ZOOM` / `Z`

**Implemented:**
`Specify corner of window, enter a scale factor (nX or nXP), or [All/Extents/Previous/Scale/Window/Object]:`
(es
`Precise esquina de ventana, indique un factor de escala (nX o nXP), o [Todo/Extensión/Previo/EScala/Ventana/Objeto]`;
`Requires a distance, numberX, or option keyword.`; a factor of zero or less
`Value must be positive and nonzero.`, es `El valor debe ser positivo y diferente de cero.`, and
asked again, p105, p106): a corner picked or typed there starts a window (`Specify opposite
corner:`, on the line of a picked first corner; a wrong one `Invalid window specification.` and the
same corner again), a factor typed there zooms by it about the view's centre (`2X` from the current
view, `2` at ZOOM All's scale, p158; `nXP` is `nX`, as model space takes it, p110); Window's
`Specify first corner:` / `Specify opposite corner:` (click-click or drag; a wrong corner or Enter
`Invalid window specification.` and the first corner again; a corner typed as `x,y`, `@`, `@`
alone, polar or `*x,y`, `#` refused, p122–p126); a window is framed exactly (p138), one of no width
or no height by the other (p156, p157), one of no size ends ZOOM with `*Invalid*` (es
`*No válido*`) and the view left (p120, p121); a number typed at a corner is a direct distance
towards the cursor, Window's first corner's from LASTPOINT, an opposite corner's from the first
corner, as `@` there is (p127–p130; the corners and a factor leave LASTPOINT, a point at the first
prompt sets it, p121, p131, p135); Extents and All frame what is drawn with about 3 px a side
(p100, p108) — in an upright plan the objects' extents, in a 3D view or a turned plan the box of
EXTMIN and EXTMAX (the WCS's, whatever the UCS) as the view sees it, not the objects' outlines
(zoom/z01–z03: a cylinder Ø100 × 14 in SW Isometric 94.1265 high where its outline is 69.2, a
circle 82.5671, a line in a plan turned 45° its box's diagonal, 101.124; Object frames its set so
too, and the preset views theirs, **unverified**) —, silently,
since 2027 regenerates only when the view leaves what it generated and nothing is generated ahead
here (p100, p108, p161); with nothing drawn they say
`Regenerating model.` (p136, p137), and transparently refuse with
`** Requires a regen, cannot be transparent.` (es
`** Regeneración necesaria, no puede ser transparente.`) and leave the view (a factor still zooms
then); Previous (20 views back, p162; `No previous view saved.`, p141); Scale's
`Enter a scale factor (nX or nXP):` (es `Indique factor de escala (nX o nXP)`;
`Requires a distance (or numberX).`; zero or less refused as at the first prompt, p114, p116;
Enter ends ZOOM, p115); Object's `Select objects:` with its modes and counts (a set selected
before it counted, `1 found`, and framed at once, p147; Enter with nothing ends it silently, p152;
`Regenerating model.` always, p139; transparently, it refuses with
`** Requires a regen, cannot be transparent.` after its set and leaves the view, p145); every ZOOM
drops a set selected before it (p147–p150); transparent, `'ZOOM` / `'Z` typed mid-command (below,
Command window); every run an undo step, one that leaves the view too (U `ZOOM` after
`No previous view saved.`, p364, p365), consecutive ZOOMs one (UNDO Combine, p347, p348;
`[LINE][ZOOM][ZOOM]` UNDO 2 `ZOOM ZOOM LINE`, p345): U names them last first (`ZOOM 'ZOOM`, p361),
puts back the view and ZOOM Previous's list (p362, p363), and neither it, REDO nor MREDO says
`Regenerating model.` (p336, p337, p347); another command (CIRCLE, ID, -PAN: p347, p355–p357), a
mark, the navigation bar's members (a menu's, never joined: `'ZOOM GROUP`, desktop view/d07) or the
ViewCube parts them, while a typed PAN, the wheel's and the wheel button's steps and its
double-click join them (`INTELLIZOOM ZOOM ZOOM`, `ZOOM PAN ZOOM`, desktop d01–d03); a transparent ZOOM
is an entry of the command it ran in: U takes it back with LINE (p358), LINE's Undo with the
segment before it (p360); Window's rectangle solid white, as AutoCAD's (desktop d08-1)

**Missing:** Realtime (so the first prompt offers no `<real time>`, and its Enter ends ZOOM where
AutoCAD starts it and says `Press ESC or ENTER to exit, or right-click to display shortcut menu.`,
p103) and Dynamic (mitigated by the mouse wheel); Center (`Specify center point:` / es
`Precise centro:`, `FOO` `Invalid point.` / `Punto no válido.`; then `Enter magnification or height
<57.0024>:` / es `Indique factor de ampliación o Altura <57.0024>:`, the view's height as the
default, Enter keeping it, `FOO` `Requires a distance (or numberX).`; the centre point is LASTPOINT,
p153, p154, p165); the hidden Left (`Lower left corner point:` / es `Esquina inferior izquierda:`,
then the same magnification prompt; the corner is LASTPOINT, p163) and Vmax (the widest view
without a regeneration, p164), refused here as any answer; the regeneration when Extents leaves
what was generated (there is no virtual screen); the first prompt written on one line (AutoCAD
breaks it before its keywords); UNDO n stopping inside a joined pair (after
`[ZOOM E + 2X][CIRCLE][ZOOM 2X]`, UNDO 2 writes `ZOOM CIRCLE ZOOM` and leaves the view at Extents',
p346, where U takes the pair whole; here UNDO 2 takes `ZOOM CIRCLE` and stops before the pair)

### `PAN` / `P` / `-PAN` / `-P` · es `ENCUADRE` / `E` / `-ENCUADRE` / `-E` · pt-BR `PAN` / `P` / `-PAN` / `-P` · fr `PAN` / `P` / `-PAN` / `-P` · it `PAN` / `P` / `-PAN` / `-P` · de `PAN` / `P` / `-PAN` / `-P` · ru `ПАН` / `-ПАН` · pl `NFRAGM` / `NF` / `-NFRAGM` / `-NF` · cs `PP` / `P` / `-PP` / `-P` · hu `TOL` / `-TOL` / `-T`

**Implemented:** `Press ESC or ENTER to exit, or right-click to display shortcut menu.` when it
starts (p200, p202; es
`Pulse Esc o Intro para salir, o haga clic con el botón derecho para activar el menú contextual.`,
p269), and no question after it (the prompt reads `PAN:`); left-drag pan, hand cursor, Previous, Escape; an
undo step (U `PAN`), dragged or not, joined with the typed ZOOMs and PANs round it as consecutive
ZOOMs are (`ZOOM PAN ZOOM`, `PAN ZOOM`, `PAN PAN`, desktop view/d03); the navigation bar's a menu's,
never joined (`'PAN GROUP`, d07); transparent, `'PAN` / `'P` typed mid-command
(`>>Press ESC or ENTER to exit…`; below, Command window). -PAN asks
`Specify base point or displacement:`, then ` Specify second point:` (es
`Precise punto base de desplazamiento`, ` Designe segundo punto`; what is no point, and Enter at the
first, `Requires two points, or a displacement followed by ENTER.`, es
`Requiere dos puntos o un desplazamiento seguido por INTRO.`): the drawing moves by the second point
less the first or, at Enter, by the first read as a displacement in the UCS, `@` from LASTPOINT at
the first and from the first at the second, a bare number at the second from the first towards
the cursor, `*` read in the WCS, a typed object snap, a typed second point unbent by Ortho,
neither point becoming LASTPOINT (p204–p219, p224, p225); transparent
(`>>Specify base point or displacement:`, `Resuming LINE command.`, taken back with LINE, p220,
p359), and `'PAN` and `'ZOOM` run at its prompts (`'ZOOM E` with nothing drawn refused, p221,
p222); the preselection dropped (p226); its own undo step, joined with nothing (p354–p356), by
nothing too (p368): U, REDO and MREDO name it (`-PAN`, `'-PAN` when typed so; es `-ENCUADRE`,
p269, p338) and never say `Regenerating model.` (p338); -PAN's band amber and dashed, as MOVE's
displacement (desktop d09-2)

**Missing:** the real-time shortcut menu (desktop d03-2: Exit · Pan, checked, Zoom, 3D Orbit · Zoom
Window, Zoom Original, Zoom Extents; Escape with it open closes it and ends PAN)

### `PLAN` · es `PLANTA` · pt-BR `PLANTA` · fr `REPERE` · it `PIANA` · de `DRSICHT` · ru `ПЛАН` · pl `PLAN` · cs `PŮDORYS` · hu `NNÉZET`

**Implemented:** `Enter an option [Current ucs/Ucs/World] <Current>:` (es
`Indique una opción [scp Actual/SCP/Universal] <Actual>`; `Invalid option keyword.`): Current ucs
(Enter's default) / Ucs (`Enter name of UCS or [?]:`, es `Indique nombre de SCP o`: a saved one by
name, spaces typed key by key, `AB CD` whole, desktop workspace/d06; `Cannot find UCS "NAME".`, es `No se puede encontrar SCP "NAME".`, p236; `?` lists as UCS
does, Enter ends) / World: looks down that UCS's Z with its X axis pointing right (VIEWTWIST; UCS
Z 30 and X 90, p232, p233), fits the extents and says `Regenerating model.`, without VPOINT's
switch notices (p232); the UCS stays; ZOOM Previous steps back; U takes it back and REDO and MREDO
do it again, saying `Regenerating model.` (`PLAN Regenerating model.`, REDO's last) only when it
turned the line of sight (p349): PLAN in plan says it as it runs, not on U, REDO or MREDO (p339),
nor here after a view only untwisted (unprobed)

**Missing:** with nothing drawn the zoom stays where it was, where AutoCAD frames LIMITS (p238: no
LIMITS here)

### `-VPOINT` / `VPOINT` / `-VP` / `VP` / `DDVPOINT` · es `-PTOVISTA` / `-PV` / `PTOVISTA` / `PV` / `DDVPOINT` · pt-BR `-PONTOV` / `-VP` / `PONTOV` / `VP` · fr `-POINTVUE` / `-PV` / `POINTVUE` / `DDVPOINT` / `PV` · it `-PVISTA` / `-PV` / `PVISTA` / `DDVPOINT` / `PV` · de `-APUNKT` / `-AP` / `APUNKT` / `DDVPOINT` / `AP` · ru `-ТЗРЕНИЯ` / `-ТЗ` / `ТЗРЕНИЯ` / `ДИАЛТЗРЕН` / `ТЗ` · pl `-PKTOBS` / `-PO` / `PKTOBS` / `ODPKTOBS` / `PO` · cs `-OKO` / `-BP` / `OKO` / `DIAOKO` / `BP` · hu `-NÉZŐPONT` / `NÉZŐPONT` / `DPNÉZŐPONT` / `NP`

**Implemented:** `Current view direction:  VIEWDIR=…` (es `Dirección de vista actual:`), then
`Specify a view point or [Rotate]:` (es `Precise un punto de vista o [Rotación]`), a view point
typed in the WCS (WORLDVIEW 1) — the viewer looks from it back at the origin, `0,0,0` the WCS's
plan (p203, p245) — or Rotate's `Enter angle in XY plane from X axis <…>:` and
`Enter angle from XY plane <…>:` (es
`Ángulo a partir del eje X en el plano XY`, `Ángulo a partir del plano XY`), each offering the
current view's (270 / 90 in plan, as AutoCAD's); the view at twist 0, the line of sight's
arbitrary-axis X drawn right (`0,0,-1` has the X to the left, `0.01,0,-1` X = -1,0,-0.01, as UCS
View then reads in the console, p246, p247); in a UCS that is not the WCS,
`*** Switching to the WCS ***` before the direction, given in the WCS, and
`*** Returning to the UCS ***` after the answer (es `*** Cambiando al SCU ***`,
`*** Volviendo al SCP ***`, p253), and after `*Cancel*` when Escape ends it, at the view point and
at Rotate's angles (desktop view/d09); what is no point refused with `Invalid input. Try again.` and the
current direction again (es `Entrada no válida. Vuelva a intentarlo.`), what is no angle with
`Requires valid numeric angle or second point.` (p244, p250); `Regenerating model.`; fits the
extents (p243); ZOOM Previous steps back; VPOINT runs the same sequence; U, REDO and MREDO as
PLAN's (`VPOINT Regenerating model.`, p340, p341)

**Missing:** the compass and tripod (Enter leaves the view, so the prompt shows no
`<display compass and tripod>`; Tripod, which the prompt declares but does not list — es `trípode` —
and which opens them in the console, is refused as any answer), VPOINT's Viewpoint Presets dialog,
VIEWDIR as typed (AutoCAD keeps `1.0000,-1.0000,1.0000`; here the unit direction),
`Regenerating model.` after Rotate's two defaults (AutoCAD leaves the view and says nothing),
WORLDVIEW 0; with
nothing drawn the zoom stays where it was, where AutoCAD frames LIMITS (p249: no LIMITS here)

### `-VIEW` / `VIEW` / `-V` / `V` · es `-VISTA` / `VISTA` / `-VI` / `VI` · pt-BR `-VISTA` / `-V` / `VISTA` / `V` / `VISTADD` · fr `-VUE` / `-VU` / `VUE` / `VU` / `DDVIEW` · it `-VISTA` / `-V` / `VISTA` / `V` / `DDVIEW` · de `-AUSSCHNT` / `-AS` / `AUSSCHNT` / `AS` / `DDVIEW` · ru `-ВИД` / `ВИД` / `ДИАЛВИД` · pl `-WIDOK` / `-WID` / `WIDOK` / `WID` / `ODWIDOK` · cs `-POHLED` / `-PH` / `POHLED` / `PH` / `DIAPOHLED` · hu `-NÉZET` / `-N` / `NÉZET` / `N` / `DPNÉZET`

**Implemented:** `Enter an option [?/Delete/Orthographic/Restore/Save/sEttings/Window]:` (es
`Indique una opción [?/Suprimir/Ortogonal/Restituir/Guardar/PArámetros/Ventana]`; `Invalid option
keyword.`), Orthographic's `Enter an option [Top/Bottom/Front/BAck/Left/Right]<Top>:` (es
`[sUperior/Inferior/Frontal/Posterior/IZquierda/Derecha]<sUperior>`); the presets are also answered
at the first prompt without being listed, spelled as AutoCAD's table spells them there (`Top` …
`RIght`, `SWIso` / `SEIso` / `NEIso` / `NWIso`; es `sUperior` … `SOIso`, `NOIso`), as AutoCAD's
menus type them (`_-VIEW _SWISO`, which the history writes as answered); fits the extents and says
`Regenerating model.`; an orthographic preset also aligns the UCS with the view from the WCS
(UCSORTHO 1, UCSBASE the WCS), its origin at 0,0,0, in the same undo step, and names it as UCS
orthoGraphic does (`*FRONT*`); each view at twist 0, the line of sight's arbitrary-axis X drawn
right, so Bottom has the X to the left and its UCS X = -1,0,0 (p305, p332); the UCS names in
Spanish `*SUPERIOR*` … `*DERECHA*` (p304–p309); an isometric one leaves the UCS, also a turned one,
looking from the WCS's corner (p310–p313, p331), and an orthographic one aligns from the WCS
whatever the UCS (p330); `'-VIEW` mid-command asks the same, and every preset, which turns the
view, says `** Requires a regen, cannot be transparent.` and changes nothing, as the console does
(p324, p334); VIEW runs -VIEW; U takes the view back with its UCS (`-VIEW Regenerating model.`,
p342, p343), REDO and MREDO regenerating last, only when the line of sight or the twist turned (a
twist alone, p386): the view already shown says it as it runs, not on U or REDO (Top in Top, SW
Isometric twice, p350, p369); Enter at the first prompt is an undo step too (p366).

The named views, the drawing's VIEW table (`namedViews`, saved in the file from version 73, in
DXF's VIEW table and read from it): Save (`Enter view name to save:`, then `UCSVIEW = 1  UCS will be
saved with view`; es `Indique nombre de vista a guardar:`, `UCSVIEW = 1  SCP se guardará con la
vista`, p317) keeps the view shown — its centre, height and width, line of sight and twist —, the
UCS with its name or orthographic kind, and the visual style (solid-inquiry/p212); a name taken,
whatever its case, asks `View "aBC" already exists.  Replace it? <N>` (es `La vista "aBC" ya
existe.  Reemplácela.? <N>`, refusing with `Yes or No, please.`), and Yes keeps the name as saved
(`Abc`, p370, p371); a wild card, `<`, a quote or the like is `Invalid view name.` and asked again
(es `Nombre vista no válido.`, p373, p376, p385); Enter saves nothing (p372). Window (the name,
then `Specify first corner:` and `Specify opposite corner:`, es `Designe primera esquina:`,
`Designe esquina opuesta:`, p320) keeps a window of the view shown, with no UCS and no word, and
replaces a view of the name without asking (p387); Enter or a wrong answer at either corner is
`Invalid window specification.` and the first corner again (p387, p390); a window of no size is
`*Invalid*` and saves nothing, one of no height keeps its width (p388); it draws AutoCAD's white
band. Restore (`Enter view name to restore:`, es `Indique nombre de vista a restituir:`, p318)
brings back the line of sight and twist, the centre, the height and width fitted in the window
(p382: 50 by 20 shows 28.3209 high in a 942 by 534 window), the UCS, named as it was while that
name is saved (p379, p380), and the visual style, but a 3D one leaves 2D Wireframe as it is (2D
Wireframe from Hidden, Hidden from Conceptual or Realistic: solid-inquiry/p212–p218, desktop
view/d10); it says `Regenerating model.` when the line of sight or the twist turns or 2D Wireframe
comes back (p380, p386, solid-inquiry/p212); a name not saved is `Cannot find view "FOO".`, a wild
card `Invalid view name.`, both asked again (es `No se puede encontrar vista "FOO".`, p374,
p376); Enter ends (p375). Delete (`Enter view name(s) to delete:`, es `Indique nombre(s) de vista a
suprimir:`, p319) takes names and wild cards, case-blind, separated by commas, saying nothing, or
`No matching view names found.` (es `Nombres de vista no encontrados.`, p377); Enter ends (p378).
`?` (`Enter view name(s) to list <*>:`, es `Indique nombre(s) de vista a listar <*>:`) lists the
views the patterns match, by name (dxf/x092), under `Saved views:` and `View name` / `Space`, each
`"V1"` and `M` (es `Vistas guardadas:`, `Nombre de la vista` / `Espacio`), or `  No matching views
found.` (es `  No se han encontrado las vistas.`, p316, p377, p384). Each run is one undo step U
names `-VIEW` (p381). Transparently, Save, `?` and a Restore that keeps the line of sight and
twist run, and one that turns says `** Requires a regen, cannot be transparent.` twice, as the
console does, and changes nothing (p383); a transparent Restore leaves the UCS as it is, where
AutoCAD makes the view's current and the suspended command reads its next point in it (p389).
WHY: a tool here holds its points in the UCS plane's frame, so a UCS changed under it would move
the points it has.

**Missing:** sEttings (`Enter an option [Background/Categorize/Layer snapshot/live Section/Ucs/Visual
style]:`, es `[Fondo/Categorizar/Instantánea de capa/sección Automática/Scp/Estilo visual]`, p315)
and the hidden Categorize (`Enter view name to Categorize or [?]:`, es `Indique nombre de vista a
categorizar o [?]:`, p321), lAyer (`Enter view name to edit Layer snapshot or [?]:`, es `Indique
nombre de vista para editar instantánea de capa o [?]:`; both refusing an unknown name with `No
matching view names found.`, es `Nombres de vista no encontrados.`, p322) and Ucs (`Save current
UCS with named views?[Yes/No]<Yes>:`, es `¿Guardar SCP actual con vistas mencionadas?
[Sí/No]<Sí>:`, p323), refused as `Invalid option keyword.`: so UCSVIEW is always 1 and a view keeps
no layer snapshot, category, background or live section; the console's `Press ENTER to continue:`
in a long `?` listing (its pager, left out as UCS's listing does); perspective views; with nothing
drawn a preset leaves the zoom where AutoCAD frames LIMITS (p333: no LIMITS here); the View Manager
(VIEW runs -VIEW: the console knows no VIEW, p326), UCSORTHO and UCSBASE as variables, the aligned
UCS in UCS Previous's list; the UCS named `*TOP*` after U of an orthographic preset from the WCS
(AutoCAD keeps the WCS's axes under that name, p351, and 2027 still does, ucs/p260; here
`*WORLD*`); a view's visual style in DXF's 348 (no VISUALSTYLE object is written: only the render
mode, 281, which this reader reads back; what AutoCAD restores from a file without 348 is
**unverified**).

### `3DORBIT` / `3DO` / `ORBIT` · es `3DORBITA` / `3DO` / `ORBIT` · pt-BR `ORBITA3D` / `O3D` · fr `ORBITE3D` / `3O` · it `3DORBITA` / `3DO` / `ORBIT` · de `3DORBIT` · ru `3DОРБИТА` / `3О` / `ОРБИТА` / `3-ОРБИТА` · pl `3DORBITA` / `3DO` / `OR` · cs `3DORBIT` / `3DO` / `ORBIT` · hu `3DKERINGÉS` / `3DK` / `3DO` / `KERING`

**Implemented:** `Press ESC or ENTER to exit, or right-click to display shortcut-menu.` when it
starts, hyphen and all (es
`Pulse ESC o INTRO para salir, o haga clic con el botón derecho para ver el menú contextual.`,
p329); dragging across turns the camera about the WCS's Z, dragging up and down raises or lowers
it, about the middle of the drawing under the centre of the screen, in parallel projection; no
editing while it runs; Enter or Escape ends it, saying `Regenerating model.`, dragged or not; each
drag is a ZOOM Previous step; the run an undo step, with no drag too, joined with nothing, whose U
and REDO always regenerate (`3DORBIT Regenerating model.`, es `3DORBITA Regenerando modelo.`, desktop
view/d04, e01; VIEW-D62); transparent, `'3DORBIT` mid-command: its exit words with no `>>` (a
report, not a prompt), `Regenerating model.` and `Resuming LINE command.`, U after LINE
`LINE Regenerating model.` (d04, VIEW-D63); Shift + the wheel button held orbits from any command
(Wheel and wheel button, `workspace.md`); Orbit on the navigation bar runs acad.cuix's `'_3dorbit`

**Missing:** the right-click menu (projection, visual styles, other navigation modes; Escape with
it open closes it and ends 3DORBIT, d04), orbiting about the selection only, perspective, 3DFORBIT,
3DCORBIT and the rest of 3D navigation

### `NAVVCUBE` / `CUBE` · es `NAVVCUBE` / `CUBE` · pt-BR `CUBONAV` / `CUBE` · fr `NAVVCUBE` / `CUBE` · it `NAVCUBO` / `CUBO` · de `NAVANSICHTSW` · ru `НАВВКУБ` / `КУБ` · pl `NAVVCUBE` / `CUBE` · cs `NAVVCUBE` / `CUBE` · hu `NAVVCUBE` / `CUBE`

**Implemented:** `Enter an option [ON/OFF] <ON>:` (the current value; es
`Indique una opción [ACT/DES] <ACT>`; `CUBE` in both languages, p265, p266),
`Invalid option keyword.` for anything else (es `Opción no válida.`, p262–p264); saved in the
drawing, NAVVCUBEDISPLAY 3 when on (off, 2027 writes 1 under 2D Wireframe, clearing only that
visual style's bit, p262; here the cube is just hidden); an undo step U, REDO and MREDO name, Enter
alone too (move/p238, view/p344, p367), which takes nothing back View › Viewport Tools' View Cube toggles NAVVCUBEDISPLAY with no echo, a step U names `'NAVVCUBEDISPLAY` (`docs/coverage/workspace.md`, Ribbon).

**Missing:** Settings (the ViewCube Settings dialog; not offered, so the prompt lists `[ON/OFF]`
where AutoCAD's lists `[ON/OFF/Settings]`, es `[ACT/DES/Parámetros]`, p262, p265), NAVVCUBEDISPLAY
per visual style (none here); U and REDO putting NAVVCUBEDISPLAY back and forth,
as AutoCAD 2027's console does (move/p238)

### `VSCURRENT` / `VS` · es `ESTVISACTUAL` / `EVA` · pt-BR `EVATUAL` / `EVA` · fr `STYLVISCOURANT` / `SV` · it `STILEVISCORRENTE` / `SVC` · de `VSAKTUELL` / `VSA` · ru `ТЕКВИЗСТИЛЬ` · pl `BIEŻSTYLWIZ` · cs `AKTUÁLNÍVS` / `VC` · hu `LSAKTUÁLIS` / `LSA`

**Implemented:** `Enter an option [2dwireframe/Hidden/Conceptual] <2dwireframe>:` (es
`Indique una opción [estructuraalámbrica2d/ocUlto/Conceptual]`, pt-BR `Insira uma opção
[estruturadearame2d/ocUlto/Conceitual]`; keywords `2`, `H` and `C`, es and pt-BR `2`, `U` and
`C`), the current style's name as the default (tables 23335, 23337, 8027: `<Hidden>`, es `<Oculto>`,
pt-BR `<ocUlto>`), Enter keeping it, the hidden `3DHIDDEN` (es `OCULTO3D`, pt-BR `3DOCULTO`)
setting Hidden too (solid-inquiry/p204, p222), `Invalid option keyword.` (es `Opción no válida.`)
for anything else (visualstyle/v02, solid-inquiry/p202); a preselection dropped (p216); the style
is the view's, saved in the drawing as AutoCAD saves it with its viewport and the default once
reopened (v03, v04, p211); a run is a step U and REDO name (`VSCURRENT`, es `ESTVISACTUAL`, pt-BR
`EVATUAL`), Enter's too (p205); not transparent
(`** That command may not be invoked transparently **`, then `Point or option keyword required.`
and the prompt again, p213). **`Regenerating model.`** is said only when 2D Wireframe is the style
after a step: by the run into it from another style (none from 2D Wireframe itself), by U, UNDO,
REDO and MREDO that end in it (`VSCURRENT Regenerating model.`; REDO's `Everything has been redone`
then `Regenerating model.`), never into Hidden or Conceptual; and in Hidden or Conceptual REGEN,
-VIEW, PLAN, ZOOM and -VPOINT do not say it, nor their U and REDO (p205–p207, p214, p219, p220,
desktop d01; 3DORBIT and the ViewCube keep the same rule here, **unverified**).
**Hidden** draws each solid's edges and the outlines of its curved faces where no face of any solid
hides them, in the object's colour, and no isolines (plotted with Shade plot As displayed, p02;
`cad/geometry/hiddenLines.ts`); a solid behind another is hidden by it, also along an edge they
share; the outline of a SWEEP's or a LOFT's face, traced through its parameters a hair inside the
true one, is not hidden by its own face where a ray from it only grazes it, nor an edge by its
plane, cylinder, cone, sphere or torus where the ray runs no deeper under it than the edge's own
point lies off it (a cross drill's rim, up to where it passes behind the outline; on other faces
it is not, and the same rim of a LOFT's face hides up to 0.07 early). **Conceptual** paints the faces towards the viewer back to front, cut into cells halved
along their edges, a plane's last cut to the face exactly, so a round edge or a hole is never
stepped (`cad/geometry/faceMesh.ts`, never saved), in the object's colour with Gooch's cool blue on the side
turned from the light (VSFACESTYLE 2, v06), the light following the viewpoint (DEFAULTLIGHTING 1),
the light and the shading fitted to the screen: a white sphere's pixels (desktop solid-inquiry/d02,
within 0.4 on average) and a red box's faces (d06: 230,102,76, 207,91,88, 114,44,134), which a
white box's confirm (d03: 230,230,212, 207,207,209, 114,114,193); the plot shades darker, p03's
130, 122 and 85 grey; and over them Hidden's lines in colour 7
whatever the object's (VSEDGECOLOR `7`, v06). A locked solid's edges keep 0.7 of their colour in
both (d06: 178 grey), its faces lighter and yellower (220,220,160, 199,200,162, 114,119,171 for the
white box; a coloured one unprobed), where 2D Wireframe fades it half into the background. The
rollover, a window's or a crossing's preview and the selection light only the lines the style
draws (d04, d05). In both, what is not a solid draws
as in 2D Wireframe, in its colours (p301, p302); a fillet's tangent edges are drawn (p306), and in
plan a cylinder or a cone shows its circle alone (p307); a solid on a layer that is off neither
shows nor hides another (p309; frozen layers are not modelled). A click takes the solid whose face
is nearest the viewer under it, never one by an edge a face hides (p314: 2D Wireframe takes the
edge's solid), and the object snaps still find every edge (p313). The ribbon's View › Visual Styles gallery (shown at first, the owner's choice where AutoCAD's workspace hides it; its right-click Show Panels hides it) sets the style with no echo, a step U names `VSCURRENT GROUP` (`docs/coverage/workspace.md`, Ribbon), and so does the viewport controls' style label (see Viewport controls).

**Deviations:** while an orbit is dragged (Shift and the wheel button, the ViewCube), Hidden and
Conceptual draw the lines hidden from where it started, from the moving view, and work them out
again on release: worked out afresh each frame, a solid with a SWEEP's or a LOFT's faces took
half a second a frame to orbit (in Chrome, 16.7 ms a frame so: s05's tube united with a box, a LOFT
and a rod); AutoCAD orbits its hidden lines live on the graphics card, which the canvas has not.

**Missing:** Wireframe, Realistic, Shaded, shaded with Edges, shades of Gray, SKetchy, X-ray and
Other (`Enter a visual style name or [?]:`, es `Indique un nombre de estilo visual o [?]`, pt-BR
`Inserir um nome de estilo visual ou [?]`; `?` lists the ten by name, an unknown one
`The "FOO" visual style does not exist`, v05), refused here as any answer, so the prompt lists only
the styles built, and the hidden `3DWIREFRAME` (`3`, Wireframe) and `EDGES` (Shaded with edges)
refused with them (p204); SHADEMODE (es MODOSOMBRA), which runs VSCURRENT; -VISUALSTYLES and the Visual
Styles Manager; in Hidden and Conceptual, what hides lines but a
solid: regions, wide polylines and objects with thickness, a circle with thickness among them, not a
plain circle ("Objects that can hide other objects", HIDE's page; solid-inquiry/p315), which
Conceptual also shades as faces with colour 7 edges (p302's region filled, p316's tube; here their
lines alone), and what a solid hides but its own kind: lines, curves, text, the grid (p02, p315
hide a line behind the solids); solids inside block references and associative arrays (hidden and
shaded in AutoCAD, p304, p305; drawn in 2D Wireframe here, isolines and all); AutoCAD's faceted
outlines (p02 draws a sphere's as a polygon, the screen too, d02; here the exact curve; its
silhouettes are as wide as its edges on the screen, 1 or 2 px, whatever VSSILHWIDTH 3 says, d02,
d03, as here); Conceptual's smooth shading across a curved face (here flat per cell, 11.25° a
step), and a painter's order that a long face beside a short one can get wrong where the cells
overlap on the screen (the edges on top are exact); a piece a boolean cut from a solid far longer
than itself (a cylinder, cone or extrusion 1e4 long), which keeps the whole one's range along its
axis: its faces' cells and Hidden's silhouettes fall between the grid's lines (a quarter of it
meshed, two silhouettes lost; measured 2026-12-16, its range cut to its edges blocked: a plane
through a cylinder in closed form, measured, not landed, and a cone's frame, docs/next-solids.md §4); the faces' tint under the rollover, a preview,
the selection and Ctrl: Hidden fills a solid's visible faces 49,71,112 hovered and 40,74,140
selected, Conceptual turns them blue (a white box's top 184,201,224 hovered, 148,179,230 selected),
Ctrl the one face, and a face taken shows no tint but the gizmo (d04, d05; here the lines alone);
lineweights narrower than 2D Wireframe's (0.80 mm: 6 px against 9–10, d06; the absolute scale
**unverified**, the profile's Lineweight Settings display scale unread); OBSCUREDLTYPE, OBSCUREDCOLOR, HALOGAP, INTERSECTIONDISPLAY and the VS* variables
(Hidden's VSEDGES 2, VSSILHEDGES 1, VSOBSCUREDEDGES 0, VSEDGECOLOR ByEntity, v01). HIDE, which in
2027 shows the 2D Wireframe view with hidden lines removed only until the next REGEN or ZOOM, the
solids faceted (p04), and in Wireframe switches to Hidden ("HIDE command after save causes items
to vanish")

### `REGEN` / `RE` / `REGENALL` / `REA` · es `REGEN` / `RG` / `REGENT` / `RGT` · pt-BR `REGEN` / `RG` / `REGENTUDO` / `RGT` · fr `REGEN` / `RG` / `REGNTOUT` / `RGT` · it `RIGEN` / `RG` / `RIGENT` / `RGT` · de `REGEN` / `RG` / `REGENALL` / `RGA` · ru `РЕГЕН` / `РГ` / `ВСЕРЕГЕН` / `ВРГ` · pl `REGEN` / `RE` / `REGENW` / `REW` · cs `REGEN` / `RE` / `REGENV` / `REV` · hu `REGEN` / `RE` / `MINDREG` / `RM`

**Implemented:** both redraw and say `Regenerating model.` (es and pt-BR `Regenerando modelo.`),
asking nothing; a step U names (`REGEN`, `REGENALL`; es `REGENT`, pt-BR `REGENTUDO`) and takes
nothing back with, saying no more; not transparent (`** That command may not be invoked
transparently **`, then the prompt's refusal, `Invalid point.` at LINE's first; primitives/p502).
WHY nothing to rebuild: every object is drawn from the drawing as it is, so what AutoCAD shows only
after a REGEN shows here at once: a solid's isolines under a new ISOLINES (p417, PRIM-D62)

**Missing:** REGENALL's other viewports (one viewport here, so the two do the same)

### ViewCube (top right)

**Implemented:** the 26 parts, oriented to the current UCS (NAVVCUBEORIENT 1): a click looks along
the part with the UCS's Z up (Top and Bottom as -VIEW shows them, Top with the X to the right and
Bottom to the left — the cube's own Bottom is **unverified**), fits the sphere round the 3D box of
the extents or of what is selected — its diameter the box's diagonal across the view's smaller
side, centred on it (desktop view/d05: Front, Top, Home and S leave VIEWSIZE the diagonal; VIEW-D65,
d05 showing a wide view's height only) —, is a ZOOM Previous step, and leaves the UCS as it is
(UCSORTHO not applied, d05; so after `-VIEW` Front, whose UCS faces the view, the cube shows TOP);
every action — a part, a roll arrow, a triangle, a compass letter, Home, a drag — writes
` Regenerating model.` and is an undo step U names `'.VIEWCUBEACTION Regenerating model.` (es the
same, e01), joined with nothing, regenerating on REDO too (VIEW-D62); inside a command it is
transparent: ` Regenerating model.`, `Resuming LINE command.`, an entry of LINE's step that its
Undo takes back with the segment before it (d05; the drag's own undo was not read, VIEW-D64); a
solid outline on one of the 26, dashed off them; a press drags once it leaves Windows' drag
rectangle, more than 4 px across or down, and orbits from that point (desktop view/d10: 5 px across
or down, never 4 and 4); dragging orbits as 3DORBIT about the centre of the
view, or of the extents of what is selected, which stays where it is drawn ("About Reorienting the
View"), and stays where it is let go however near a view (d05: 1.7° and 6.6° off Top, VIEW-D67),
one ZOOM Previous step; in a face view the roll arrows (a quarter turn about the line of sight,
counterclockwise left, clockwise right, VIEWTWIST 90 and 270, offered on every face, fitted, d05)
and four triangles pointing at it (the face on that side, a side face upright, the top or bottom
keeping the roll); Home at the cube's top left and in its menu restores the drawing's Home view and fits —
its orientation only, in the WCS, saved in the drawing, Top/Left/Front (SW Isometric) until set
(**unverified**); the compass round its foot, North on the WCS's Y: a letter looks level from that
side, upright, from the plan too (d05: S gives VIEWDIR 0,-1,0 from Top and from SW Isometric), and
dragging the ring turns the azimuth alone; the right-click menu: Home, Parallel (checked, the only
projection), Set Current View as Home (no undo step); the
UCS menu under it: its button the current UCS's name (WCS only for `*WORLD*`), then WCS · the saved
UCSs and an unsaved or orthographic current one, `Unnamed` (es `S-nombre`), checked · New UCS
(ucs/d03-1, d03-5, d03-9, e01-8), run as UCS World / NAmed Restore / UCS, echoed and undone like them
(2027 writes the prompts alone, without `UCS` or the answers, and U names `UCS GROUP`: no macro here
echoes so, UCS-D103); at rest the cube, its ring and the UCS menu alone, at 50 % opacity; with the pointer
on it (or the focus in it, or one of its menus open) opaque, with Home at its top left, the roll
arrows at its top right, the triangles of a face view and its menu's arrow at its bottom right,
which opens the right-click menu (plan §2.5: desktop a-cube-crop, cube-hover); its size and place
NAVVCUBESIZE 4's, Automatic: whole (W to E 113) from some 708 px of drawing height, its centre 80
from the drawing's edge and 110 from its top, and below that height smaller by the height, place and
all (desktop 2026-11-26, cube-1920x1080 to cube-1280x720 and cube-1920x720: 113 at 883 high, 98 at
613, 83 at 523, whatever the width); in a
right-to-left page its column sits top left with the palettes (no AutoCAD is right to left), the
cube itself unmirrored

**Missing:** Perspective and Perspective with Ortho Faces, ViewCube Settings (its Snap to closest
view among them) and Help in the menu (d05: Home · Parallel, Perspective, Perspective with Ortho
Faces · Set Current View as Home · ViewCube Settings... · Help), smooth transitions, NAVVCUBELOCATION / NAVVCUBEOPACITY / NAVVCUBESIZE / NAVVCUBEORIENT as variables
(fixed at top right, 50 %, Automatic's size, the current UCS), NORTHDIRECTION, orienting to the WCS

### Viewport controls (top left)

**Implemented:** the view control `[Top]` (VPCONTROL 1; top right in a right-to-left page, opposite
the ViewCube): the ten presets in its order — Top, Bottom, Left, Right, Front, Back, then SW / SE /
NE / NW Isometric ("Have You Tried: Viewing 3D Models", both languages; es Superior … Isométrica NO,
desktop view/e01) — each run as AutoCAD's menu runs it (`'_-view` answered `_swiso`: echoed,
`Regenerating model.`, fitted, an orthographic one aligning the UCS, desktop d06), a step U names
`'-VIEW Regenerating model.` (es `'-VISTA`, e01); while a command runs the label takes no pointer
and the click is the command's (d06, VIEW-D66); its label is the preset the camera looks along (a
turned plan is none), else Custom View / es Vista personalizada (table 40867); the list opens
downwards (**unverified**). The visual style control after it, `[2D Wireframe]` (desktop d06,
vp-style), naming the current style, one off 2D Wireframe with `(Fast)` after it (table 18992:
`[Hidden (Fast)]`, es `[Oculto (Rápido)]`, solid-inquiry/d03, d11); its list the styles built in
AutoCAD's order, 2D Wireframe, Conceptual, Hidden, the current one checked, a pick setting the
style as the ribbon's gallery does, with no echo, a step U names `VSCURRENT GROUP` (**unverified**
from this menu: its macro is unread); while a command runs it takes no pointer, as `[Top]`

**Missing:** the `[−]` control (Restore Viewport, Viewport Configuration List ▸, and the ViewCube,
SteeringWheels and Navigation Bar checks, vp-minus), VPCONTROL as a variable, Custom Model Views,
Parallel / Perspective and the View Manager in the view list; the style list's Custom Visual
Styles ▸, the seven styles not built and Visual Styles Manager... (vp-style)

### Navigation bar

**Implemented:** vertical, linked under the ViewCube (NAVBARDISPLAY 1), against the drawing's edge
some 20 under the UCS menu (desktop 2026-11-26, en1920-a, en1280-full): Pan, the Zoom split button
and Orbit, as the 2026 tour orders them; the split button runs the member it shows — the last one
used, Extents at first (d07) — and its arrow lists Extents, Window, Previous, In and Out, in
AutoCAD's order (d07-3; es Extensión, Zoom ventana, Previo, Acercar, Alejar, e01); each runs the
macro AutoCAD's button runs (acad.cuix: `'_pan`, `'_zoom _e`, `'_zoom _w`, `'_zoom _p`,
`'_zoom 2x`, `'_zoom .5x`, `'_3dorbit`): transparently in the middle of a command
(`Specify next point or [Undo]: 'PAN`, then `Resuming LINE command.`), keeping what was typed in the
box, and as the command at the Command prompt, writing ZOOM's first prompt with its answer, a step
U names as a menu's and nothing joins (`'ZOOM GROUP`, `'PAN GROUP`, es `GRUPO`; In doubles the view,
VIEWSIZE 120 → 60, d07; "started from the menu are not combined"); its lists open towards the
middle of the drawing; at rest the bar is faded to about half, whole under the pointer (desktop
2026-11-27, nb-rest, nb-hover2), as the ViewCube

**Missing:** SteeringWheels and ShowMotion, Realtime, All, Dynamic, Scale, Center and Object in the
Zoom list (AutoCAD's: Zoom Extents, Window, Previous, Realtime, All, Dynamic, Scale, Center, Object,
In, Out; d07-3), the Orbit list (Free and Continuous Orbit), its buttons' tooltips as AutoCAD's (the
name, a description and at once a paragraph, Pan's `Moves the view planar to the screen.` and how
to drag: nb-hover2; here the name and the alias), NAVBAR and NAVBARDISPLAY as a command and a
variable, the bar's menu (docking positions, unlinking from the ViewCube, customising its tools)

A view is a parallel projection from any direction (there is no perspective). Window and crossing
selection, ZOOM Window / Extents / Object and HATCH's boundary set work on the rectangle the
screen shows; elevation and thickness are drawn (an object at both heights with the edges joining
them; a circle's two circles without silhouette lines, **unverified**), and text turns with the
view. Off the plan the cursor lies on the work plane (the UCS's XY plane at ELEVATION); seen
edge-on a click lands on the plane facing the screen through the origin (VPOINT 0,-1,0 in the WCS,
50,0,30's pixel: 50.23,0,30.2, desktop interaction3d/d08; through the UCS's origin or the view's
target **unverified**, the two being one there). The catalog keeps `pointingEdgeOn`, the message
this used to refuse with, until the next major version: 2027's tables hold no such string. Objects are picked and snapped where they are
drawn; Apparent Intersection is the crossing on the screen. The grid lies on the UCS's XY plane
(not drawn edge-on). The view is not saved in the drawing (no view is yet); the presets and
Pan, Zoom and Orbit are on the navigation bar under the ViewCube, and the preset views on the
viewport controls in the opposite corner.
