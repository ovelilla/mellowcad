# Roadmap

Agreed ordering. The rule behind it: **close model gaps before command gaps**, because every new
entity type multiplies the "Adding an entity type" checklist that a normal per entity would force
us to walk again, whereas a command costs the same before or after it.

1. **Z in the model (2.5D)** — done: Z along the world's Z with the normal fixed at +Z, stored as
   DXF stores it (what each command does with it is in its entry and under "Where a point's Z comes
   from"). 3D solids are step 4, below.
2. **Views and the tilted plane** — done: parallel views from any direction (-VPOINT, `-VIEW`'s
   presets, PLAN, 3DORBIT) that draw elevation and thickness, a normal per entity with its points
   in their OCS (DXF 210), and the tilted UCS the commands work in (X, Y, ZAxis, three points, View,
   OBject, UCSORTHO). It lifted the 2.5D deviations of CIRCLE 3P, ARC and FILLET / CHAMFER of
   sloping lines. Left, each a gap of its own: perspective and the rest of 3D navigation, saved
   views, UCS Face (no solids) and Apply, grips other than move on a tilted object, the Normal rows
   on types other than circle and arc, Intersection between objects in different planes, PROJMODE's
   projection of objects at an angle to the UCS.
3. **3D usability** — done: the `+Z` / `-Z` guide of Polar, Ortho and OTRACK with a typed length
   along it, the ViewCube (parts, drag, roll, triangles, Home, compass, its two menus, NAVVCUBE)
   the viewport controls' view menu and the navigation bar (Pan, Zoom, Orbit). Left, each a gap of
   its own: perspective,
   the ViewCube Settings dialog and its variables, SteeringWheels and
   ShowMotion, the View Manager and -VIEW's sEttings, the dynamic UCS (UCSDETECT), UCSFOLLOW, and the tracking label of
   OTRACK.

4. **3D solids** — under way: a B-rep kernel of our own (no third-party one), drawn on the canvas
   as AutoCAD draws them (isolines, Hidden, shaded), from REGION and its booleans to SWEEP and
   LOFT. The brief is `docs/next-solids.md`. Its first phase is done: REGION and UNION, SUBTRACT
   and INTERSECT of regions on the kernel's planar topology (`geometry/planarRegions.ts`,
   draw.md's REGION, modify.md's UNION). The second's first delivery (2a) is done: the solid entity
   (a B-rep, `geometry/solids.ts`, file version 43), BOX, 2D Wireframe, selection, snaps and the
   transforms (draw.md's BOX). 2b is done: WEDGE, PYRAMID, CYLINDER, CONE, SPHERE and TORUS (file
   version 46, draw.md; the kernel's circles, ellipses, apexes, cylinders, cones, spheres and tori,
   and the isolines). 2c is done: MASSPROP (inquiry.md, the kernel's exact moments in
   `geometry/massProperties.ts`) and the primitives' grips and palette edits
   (`domain/solidGrips.ts`, draw.md). Phase 3 is done: EXTRUDE, REVOLVE and PRESSPULL of
   closed profiles and bounded areas (draw.md; the kernel's swept faces in `geometry/sweeps.ts`
   and `geometry/faceDomains.ts`, file version 47), their grips and palette rows waiting for a
   desktop pass. Phase 4 is done: UNION, SUBTRACT and INTERSECT of solids (modify.md; the
   kernel's booleans in `geometry/solidBooleans.ts`, curved faces measured by Green in
   `geometry/faceRegions.ts`), PRESSPULL on a solid's faces and INTERFERE left for later. Phase
   5 is done: VSCURRENT with 2D Wireframe, Hidden and Conceptual (view.md; the kernel's hidden
   lines in `geometry/hiddenLines.ts`, the faces' mesh in `geometry/faceMesh.ts`, file version 48),
   HIDE left out. Phase 6 goes in three deliveries; 6a is done: a solid's faces, edges and
   vertices selected with Ctrl+click (command-line.md), PRESSPULL on its faces, SLICE and SECTION
   (the kernel's cut, section and face offset in `geometry/solidEdits.ts`); 6b is done:
   FILLETEDGE, CHAMFEREDGE and SOLIDEDIT's faces (modify.md; the kernel's blends in
   `geometry/solidBlends.ts`); 6c is done (2026-11-27): UCS Face on a solid's faces and the
   dynamic UCS (coordinate-systems.md, drafting-aids.md; `domain/solidFaceUcs.ts`), a solid's
   faces, edges and vertices as MOVE's, COPY's, ROTATE's, SCALE's and ERASE's set (command-line.md;
   the kernel's `geometry/subobjectEdits.ts`), 3DMOVE and 3DROTATE with their gizmos (modify.md;
   `application/gizmos.ts`). Phase 7 (SWEEP, LOFT) is researched and planned in five deliveries
   (2026-11-27, the brief's §4): 7a SWEEP on the surfaces the kernel has, 7b the general swept
   surface, 7c LOFT on a NURBS surface, 7d the general surface–surface intersection under the
   booleans, 7e blends on any face. 7a is done (2026-11-28): SWEEP along lines, arcs, circles and
   polylines of segments and arcs, its whole dialog (draw.md; the kernel's `geometry/pathSweeps.ts`);
   7b too (2026-11-28): the general swept surface in the B-rep (`geometry/railSweeps.ts`, exact, its
   frame rotation-minimizing in space), SWEEP along 3D polylines, splines and ellipses with Scale
   and Twist, and EXTRUDE Path (draw.md); 7c in part (2026-11-29): the NURBS surface in the B-rep
   (`geometry/nurbsSurfaces.ts`, the 7b's numerics shared through `geometry/surfacePatches.ts`)
   and LOFT through closed sections of one kind, Ruled and Smooth fit, with its variables
   (draw.md; the kernel's `geometry/lofts.ts`); 7d in large part (2026-11-29): the general
   meeting of two surfaces, marched (`geometry/surfaceMeetings.ts`), and with it UNION, SUBTRACT,
   INTERSECT, SLICE, SECTION and PRESSPULL against sweeps, lofts and the analytic pairs with no
   closed form (modify.md, draw.md); 7d-2 in large part (2026-11-30): tangency along an edge,
   faces lying on each other (a SWEEP's flat sides Planes, as ACIS's), a closed spline's prism
   sliced askew, the kernel's cost (Conceptual's mesh, MASSPROP of trimmed sweeps, Hidden's rays,
   a fluid orbit in Hidden and Conceptual); 7d-3 in large part (2026-11-30): a sweep sliced square
   to its rail and a loft's thin lens beside a box measured exactly, a twisted sweep cut by a box at
   its rail, booleans marched through a ball's poles and a cone's apex (modify.md); 7d-4 in large
   part (2026-11-30): SWEEP's corner beside an arc for a curved profile and for one laid off the
   path on the corner's outside (draw.md), the loops of a meeting between the seeds' grid lines,
   Hidden in half the time (modify.md); 7d-5 in part (2026-11-30): the solids of a clamped spline
   that closes on itself (EXTRUDE, REVOLVE, SWEEP, the booleans and SLICE), measured wrong before,
   and SWEEP's square profile on a corner's inside beside an arc (draw.md); 7d-6 in large part
   (2026-11-30): a thin lens measured from its loop's own height (a rod grazing a ball, up to 47 %
   short before), SWEEP's circle or slanted profile on that inside (draw.md), two extruded splines
   that share a stretch (modify.md); 7d-7 in part (2026-12-01): two properties that failed now and
   then (a box at a sweep's corner, a circle on it), extrusions measured from their loops' own
   height, SWEEP's corner between two arcs (draw.md), the ball tangent at a cone's apex
   (modify.md); 7d-8 in part (2026-12-01): balls tangent at other cones' apexes exact or refused,
   never off (300 each way round), a boolean through an apex measured again and refused unless it
   closes, SWEEP's profile turned along +Y where an arc leaves along −X (s131–s136 through the
   command, draw.md) and the corner AutoCAD cuts short refused, extruded splines crossing between
   their ends probed and tested (modify.md); 7d-9 in part (2026-12-01): a level bar beside an apex
   combined exactly, a ball a hair inside the tangent position refused at once, balls tangent at
   other cones' apexes made where they were refused (402 of 600, the cusp measured along a
   parallel), why a cone is still measured from its apex (modify.md), SWEEP's corner AutoCAD cuts
   short between two arcs, probed and built (draw.md); 7d-10 in part (2026-12-01): the wrong figures
   found from before the 7d-9 fixed or refused (bars and a ball tangent inside, a bar beside an apex,
   extruded splines leaving a shared end along one tangent, an empty intersection), the big balls
   tangent at an apex exact (modify.md); 7d-11 in part (2026-12-02): the wrong figures 7d-10's
   second readings found fixed or refused (bars whose radii lie a hair apart or whose axes are
   nearly parallel, the cap a plane takes off a big torus, a bar beside an apex measured about it,
   extruded splines and planes a hair apart) (modify.md); 7d-12 in part (2026-12-05): a doughnut's
   thin cap exact, boxes and cylinders a hair apart combined again, mirrored spline prisms refused, a
   horn torus with a box not found again (modify.md); 7d-13 in part (2026-12-05): a solid's separate
   pieces each measured about its own apex, MASSPROP's moments of a spline cap read as its volume,
   how far extruded splines part read at every piece; s64's tube turned in space measured as it lies
   (modify.md), and built turned in space, exact at every turn (draw.md); extruded splines meeting
   nearly tangent at a shared end and those nudged apart under a hundredth of the tolerance exact,
   the sheet between them refused (2026-12-06, modify.md); a touch between faces that share no edge
   measured about, balls tangent at a cone's apex no longer refused for their loop's corner, a ball's
   pole cut only where a meeting passes through it, a revolve far along its axis measured square to
   it, the rest of the 7d-12's wrong figures measured and none found (2026-12-15, modify.md); the
   circle on the inside of a corner between two arcs no longer refused (draw.md), nor balls tangent
   at a cone's apex 1e5 from the origin for a piece of no length by their loop's seam (modify.md);
   a spline on the inside of a corner, probed (AutoCAD's rule) and still refused, a pyramid's tip,
   the balls `placeOf` refuses and extruded splines sharing a short stretch 1e5 from the origin
   measured, no rule found, and every boolean of a whole turn of a profile ending on its axis, refused
   before, made, half balls and their mirror images united (2026-12-16, draw.md, modify.md); then a
   loft to a point far from the origin measured right, a ball whose pole lies near a cone's apex
   combined, a pressed or offset face's range moved at its own end (draw.md), a box turned
   89.99999° about a shared edge measured, no rule (modify.md), and a piece cut from a long
   cylinder's range cut to its edges measured, blocked until the plane–quadric meeting's degenerate
   cases do not depend on its frame. Next, those cases, 7c-2 (sections of
   different kinds, Normal to and the draft angles, Guides, Path, POint, the Loft Settings
   dialog) or 7e.
   The rest of the visual styles are wanted by the owner (2026-11-08), a delivery of their own
   after phase 6, not yet scheduled: VSCURRENT's Wireframe, Shaded, Shaded with edges, Shades of
   Gray, Sketchy and X-ray, and the viewport controls' visual style menu to switch them as
   AutoCAD's does (view.md's VSCURRENT lists what each lacks). Realistic and materials stay out:
   textures, specular light and smooth shading call for a WebGL presenter, not the canvas.
5. **DXF** — under way, ahead of the rest by the owner's decision of 2026-11-05 (the visibility
   plan's L7, `docs/next-seo.md`): opening a DXF (OPEN, DXFIN) first, then saving one (SAVEAS's DXF
   types, DXFOUT, the Save Drawing As dialog), then what real DXF files bring that the model lacks
   (POINT done, with PDMODE, PDSIZE, PTYPE, DIVIDE, MEASURE and the Node snap; SOLID done; LEADER
   done; a DXF's multileaders done; XLINE and RAY done, the commands and their objects; MINSERT done, the command and its object; the MLEADER command done (2026-12-16, dimensions.md); then QLEADER, a drawing's own linetypes and hatch patterns, index colours).
   The brief is `docs/next-dxf.md`.

TRIM, EXTEND and JOIN of 3D
polylines are done, cut and grown in plan at the Z they have there, a closed one left in two at
its first vertex, and joined in space into a 3D polyline, or a spline where an arc joins it
(3dpoly/p30–p78, modify.md's TRIM and JOIN). ARRAYRECT's Levels are done, stacked along the UCS's Z with
their Total, default spacing, palette rows and file (arrays/p430–p444, modify.md's ARRAYRECT);
a ring's and a path array's Levels and Rows are gaps of their own. OSNAPZ is done, every snap found as at 0 and put at ELEVATION's Z in the UCS
(osnapz/o01–o10, drafting-aids.md's Object snaps); under OTRACK it is unverified. CHPROP is done, its Color, LAyer, LType, ltScale, LWeight and
Thickness as AutoCAD 2027's console asks them (chprop/p01–p22, properties.md's CHPROP). The point filters are done, `.X` to `.YZ` at
every point prompt and in the Point Filters menu, in the UCS (filters/f01–f63, d01–d05,
drafting-aids.md's Point filters); at `Select objects:` they are a gap of their own. 3DPOLY and SPLINE
3D are done: the objects whose stored points carry their Z (`draw.md`), a spline kept in its own
plane when it has one.

Editing a spline is done in its three deliveries: the spline the model's, in space and on knots,
control points and weights of its own (DXF 40 / 10 / 41), as AutoCAD 2027 leaves TRIM's, BREAK's
and SPLINEDIT's pieces (probes spline-knots/k01–k16, draw.md's SPLINE); BREAK and TRIM / EXTEND
of a spline, by knot insertion (k01–k37, modify.md's TRIM and BREAK); OFFSET of a spline and of an
ellipse, an approximation within AutoCAD's 0.001 (k38–k56, modify.md's OFFSET); FILLET of an
ellipse, an elliptical arc or a spline, its centre on the curve's exact offset (corners/p389–p482,
modify.md's FILLET); JOIN of splines and elliptical arcs, each object a curve on its own parameter
joined end to end, and an elliptical arc's or a spline's single source with cLose
(pieces/p396–p440, modify.md's JOIN); SPLINEDIT, every option but Kink and toLerance, convert to
Polyline's vertices AutoCAD's on a CV spline only (k57–k146, modify.md's SPLINEDIT).

PEDIT is done, its Fit, Spline and Decurve with the fitted polylines they make (pedit/p01–p199,
modify.md's PEDIT): a Fit's arcs kept as AutoCAD keeps them, a Spline's curve derived from its
frame, SPLINE's Object and SPLINEDIT taking a spline-fit one; Ltype gen a polyline's own. Left: the
palette's Fit/Smooth words, Multiple's meshes and the polyface mesh; a polygon mesh's own prompts
are done (3DMESH, draw.md). LIST is done, every type of the model listed as AutoCAD
2027's console lists it (inquiry/p400–p446, inquiry.md's LIST).

Deferrable indefinitely at no extra cost: PASTEBLOCK/PASTEORIG/CUTBASE, DIMARC, DIMORDINATE, the
modern `DIM` command, GROUP, LENGTHEN, ALIGN, isometric drafting
mode.

Blocks family, not on the near-term path: ByBlock resolution, inserting external drawing files +
INSUNITS,
`-BLOCK` Mode keywords, `-INSERT` Basepoint/Corner/XYZ/Explode/Repeat, BASE, WBLOCK, BEDIT,
XREF, BREPLACE, dynamic blocks, a block table manager, ATTSYNC,
BATTMAN, ATTEXT / DATAEXTRACTION, multiline attributes.

Plot-to-PDF remains end-of-roadmap and unscheduled (there are no layouts).

Rendering performance, ideas to explore (owner, 2026-11-13), not scheduled and not measured yet:
first time a frame on the largest real DXFs (moving the cursor, zoom, pan), then decide.

- **Two layers.** Every frame now rebuilds and repaints the whole drawing, even when only the
  crosshair or a snap marker moved. One layer for the drawing, repainted only when the document or
  the view changes; one above it for the cursor, snaps and the command's preview, the only one a
  mouse move repaints. It is what AutoCAD's display list does, and the largest win on big drawings.
  Presenter and `CadEngine` work: no layering rule moves.
- **Skip what is not on screen.** Entities off the view are converted and only clipped at the end,
  segment by segment. A spatial index (a tree of what lies in each region) would process only the
  visible ones, and would speed up snaps and selection, which now test every entity.
- **WebGL** when the solids' shaded and Realistic styles arrive (step 4): one more presenter of the
  same scene, never a replacement for the canvas.

## Command reviews

Before more features, every implemented command is reviewed against AutoCAD 2027, one at a time,
with skill `command-review`, in this order. A review **owns** the cross-cutting areas it lists: it
reviews each in full, and the reviews after it cite its plan and check only their own contract
with the area. The order puts first the commands whose review settles what the later ones lean on.

| #   | Review           | Commands                                                                                                                 | Areas it owns                                                                                                                                                                                                                      | State |
| --- | ---------------- | ------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----- |
| 1   | LINE             | LINE; -OSNAP, FROM, SNAP; U, UNDO, REDO, MREDO                                                                           | the catalog sweep (every command), the command line (names, aliases, repeat, Enter, Space, Escape, the right button, transparency, history), point input, object snaps, Ortho, Polar, OTRACK, dynamic input, undo, current properties, grips, the Properties palette, files, render | done  |
| 2   | PLINE            | PLINE                                                                                                                    | the polyline object (widths, bulges), the polyline's arc prompts (DIST's Arc too)                                                                                                                                                  | done  |
| 3   | CIRCLE           | CIRCLE, CIRCLED, CIRCLE2P, CIRCLE3P                                                                                      | the circle object, tangent constructions                                                                                                                                                                                           | done  |
| 4   | ARC              | ARC, ARCSCE, ARCCSE                                                                                                      | the arc object                                                                                                                                                                                                                     | done  |
| 5   | RECTANG, POLYGON | RECTANG, POLYGON                                                                                                         | options kept for the session                                                                                                                                                                                                       | done  |
| 6   | ELLIPSE          | ELLIPSE, ELLIPSEC, ELLIPSEARC                                                                                            | the ellipse object                                                                                                                                                                                                                 | done  |
| 7   | SPLINE           | SPLINE                                                                                                                   | the spline object                                                                                                                                                                                                                  | done  |
| 8   | ERASE            | ERASE; selecting with no command                                                                                         | `Select objects:` and its modes, preselection, selection cycling                                                                                                                                                                   | done  |
| 9   | MOVE, COPY       | MOVE, COPY                                                                                                               | placement (base point, displacement)                                                                                                                                                                                               | done  |
| 10  | Transforms       | ROTATE, SCALE, MIRROR, STRETCH                                                                                           | the Reference options                                                                                                                                                                                                              | done  |
| 11  | OFFSET           | OFFSET                                                                                                                   |                                                                                                                                                                                                                                    | done  |
| 12  | TRIM, EXTEND     | TRIM, EXTEND                                                                                                             | edges and fences                                                                                                                                                                                                                   | done  |
| 13  | Corners          | FILLET, CHAMFER                                                                                                          | corners of lines, arcs and polylines                                                                                                                                                                                               | done  |
| 14  | Pieces           | BREAK, BREAKATPOINT, JOIN, EXPLODE                                                                                       | a single object's pick with modes                                                                                                                                                                                                  | done  |
| 15  | Arrays           | ARRAYRECT, ARRAYPOLAR, ARRAYPATH                                                                                         | the array object                                                                                                                                                                                                                   | done  |
| 16  | Properties       | LAYER, LAYERCLOSE, COLOR, -COLOR, LINETYPE, -LINETYPE, LTSCALE, LWEIGHT, -LWEIGHT, PROPERTIES, PROPERTIESCLOSE, FILL, MATCHPROP | the style tables (layers, colours, linetypes, lineweights)                                                                                                                                                                         | done  |
| 17  | Text             | TEXT, MTEXT, -MTEXT, TEXTEDIT, STYLE                                                                                     | the text objects and their editors                                                                                                                                                                                                 | done  |
| 18  | HATCH            | HATCH                                                                                                                    | the hatch object                                                                                                                                                                                                                   | done  |
| 19  | Blocks           | BLOCK, INSERT, ATTDEF, -ATTDEF, ATTEDIT, EATTEDIT, ATTDISP, BLOCKSPALETTE, PURGE                                         | blocks and attributes                                                                                                                                                                                                              | done  |
| 20  | Dimensions       | DIMLINEAR, DIMALIGNED, DIMBASELINE, DIMCONTINUE, DIMSPACE, DIMRADIUS, DIMDIAMETER, DIMANGULAR, DIMSTYLE                  | the dimension objects and styles                                                                                                                                                                                                   | done  |
| 21  | Inquiry          | DIST, AREA, ID                                                                                                           |                                                                                                                                                                                                                                    | done  |
| 22  | View             | ZOOM, PAN, -PAN, PLAN, VPOINT, -VPOINT, VIEW, -VIEW, 3DORBIT, NAVVCUBE, VSCURRENT; the ViewCube, the viewport controls, the navigation bar, the wheel | the view and its undo                                                                                                                                                                                                              | done  |
| 23  | UCS              | UCS, UCSICON, ELEV                                                                                                       |                                                                                                                                                                                                                                    | done  |
| 24  | Workspace        | UNITS, AUPREC, SETVAR, CLEANSCREENON, CLEANSCREENOFF, RIBBON, RIBBONCLOSE; the status bar, the title bar, the ribbon, the palette panel, the shortcut menus | system variables typed as commands                                                                                                                                                                                                 | done  |
| 25  | Clipboard, files | COPYCLIP, CUTCLIP, COPYBASE, PASTECLIP, NEW, QNEW, QSAVE, SAVEAS, OPEN                                                    |                                                                                                                                                                                                                                    | done  |
| 26  | 3D primitives    | BOX, WEDGE, CYLINDER, CONE, SPHERE, TORUS, PYRAMID                                                                       | the solid object (its B-rep, 2D Wireframe and isolines, picking, snaps, transforms, file), a height or radius given with the mouse off the plan, the primitives' grips, palette rows, shared defaults and jig                   | done  |
| 27  | Regions          | REGION, UNION, SUBTRACT, INTERSECT                                                                                       | the region object, the booleans of regions and solids, a composite solid's grip and palette                                                                                                                                        | done  |
| 28  | Sweeps           | EXTRUDE, REVOLVE, PRESSPULL                                                                                              | profiles and their base, the swept solid (its history, LIST, palette rows, transforms, EXPLODE, file), a partial turn's and a spline surface's isolines, PRESSPULL's bounded areas | done  |
| 29  | Solid edits      | SLICE, SECTION, FILLETEDGE, CHAMFEREDGE, SOLIDEDIT                                                                       | sub-objects (Ctrl+click, Ctrl+Space, their highlight, grips and selection), a command's own grip as a nested command                                                                                                          | done  |
| 30  | Solid inquiry    | MASSPROP; VSCURRENT's Hidden and Conceptual                                                                              | the visual styles                                                                                                                                                                                                                  | done  |
| 31  | PEDIT, SPLINEDIT | 3DPOLY, PEDIT, SPLINEDIT                                                                                                 | the 3D polyline object                                                                                                                                                                                                             | done  |
| 32  | LIST, CHPROP     | LIST, CHPROP                                                                                                             | LIST's report of every object                                                                                                                                                                                                      | | done  |

Reviews 26 to 32 take what was built after the order was set (3 November 2026), the solids first:
phase 6c builds on them, and their mouse had never been compared with the desktop's (BOX's height
followed the cursor on the work plane, bf6d9928). The 3D primitives review fixed LASTPOINT in its tools
(PLP, `docs/plans/primitives-review.md`): ArrayPolarTool also refuses at a point prompt with
no `setsLastPoint()` (SplineEditTool's, LPT-01: `docs/plans/pedit-review.md`; the Sweeps review fixed
ExtrudeTool's and RevolveTool's, SLP-01, SLP-02; the Solid edits review PlaneCutTool's and
SolideditTool's, ELP-01, ELP-03), and ARRAYPOLAR's for the Arrays area (done) when it is next touched. The Solid edits review left SUbobject mode on solids, and moving sub-objects, to phase 6c, which did them (SUB-01, SED-08, `docs/plans/solid-edits-review.md`); a click at an object's pick sets LASTPOINT to the cursor's point on the work plane (SED-06, solid-edits/d06), and so does a click that picks at `Select objects:` (VSD-04, solid-inquiry/d10): the single-object picks of other commands are suspects off the plan; and DELOBJ's place in SETVAR's `?` listing (workspace/p127) to the Workspace area. The Sweeps review closed RGD-02 (a partial turn's isolines, SWD-01: `docs/plans/sweeps-review.md`); the dynamic input's boxes at its point prompts stay unprobed (d09), for the dynamic input's next pass. A review's state is `plan` while its plan runs, and `done` once executed, its plan reduced to an
index (LINE's: `docs/plans/line-review.md`); a command added later takes the place its area gives
it. Transforms found STRETCH's look and zero displacement MOVE's (MOVE-D3, D6 hold) and the
LASTPOINT of its Displacement its own (STR-05: `docs/plans/transforms-review.md`). The Blocks review takes PURGE's report words from ERASE's
(ERA-06: `docs/plans/erase-review.md`). OFFSET's object pick takes a typed point and sets LASTPOINT,
and its prompt offers no Snap Overrides (OFP-01, OFP-03, OFJ-03: `docs/plans/offset-review.md`):
TRIM's, FILLET's and BREAK's picks are checked for the same. TRIM's took typed object snap
overrides at its object pick, the newest of the objects a pick finds (ERASE's pick too, its reach
the drawn pick box) and `1 was on a locked layer.` (TRP-01 to TRP-03: `docs/plans/trim-review.md`):
FILLET's, CHAMFER's and BREAK's picks are checked for the same, and for their refusals said.
FILLET's and CHAMFER's took them too, and no single object's pick takes a locked find any more,
BREAK's included, which says nothing for one yet (CRP-01, CRP-03: `docs/plans/corners-review.md`):
the Pieces review probes BREAK's words; the Properties review drew the locked layers' fade and
padlock at `Command:` (LKD-02), at the commands' prompts they are still missing. JOIN reads a window's or a crossing's find newest first, `ssget`'s
order (pieces/p390); every other set keeps the drawing's, which `Select objects:` checks per
command (JNG-05: `docs/plans/pieces-review.md`). A single object's pick tests the newest object
under the pick box, locked or not, and a command passing `locked` says it once per locked object
a pick or a mode finds (BRP-01, BRP-02, BRP-05: FILLET's and BREAK's; ARRAYPATH's counted
`1 was on a locked layer.`, APA-03); UCS OBject's takes them, picked or found, in silence, and
ZAxis Object's refuses them in BREAK's words (UCB-01, UCB-02: `docs/plans/ucs-review.md`). A point typed
at `Select objects:` or a single object's pick off the screen still finds (BRP-04, pieces/p158):
for the `Select objects:` area. EXPLODE's texts from an MTEXT now stand where AutoCAD's do, MTEXT laid out by
ink (EXP-06 closed by TXO-03: `docs/plans/text-review.md`); ATTDEF's Current line still writes es
`SIZ` where TEXT's writes `SI` (TXT-08), and attributes share TEXT's layout: for the Blocks review.
TEXTSIZE, TEXTSTYLE and the DIMxxx variables (which AutoCAD makes dimension overrides, DSY-04,
dimensions/p06: `docs/plans/dimensions-review.md`) are not typable: for the Workspace review.
The anonymous
blocks' purge on save and a block reference's grips, for the Blocks review. Objects on a locked
layer are selected at `Command:`, edits refuse them and a command given them as a preselection
says `1 was on a locked layer.` (LKD-01: `docs/plans/properties-review.md`); 2027's -BLOCK converts
what it takes into a reference by default (`Object conversion=Convert`, properties/p380), and a
layer a block definition uses cannot be deleted (LAY-02): for the Blocks review, BLOCK's and
PURGE's sides. LWDISPLAY, LAYLOCKFADECTL, CECOLOR, CELTYPE and CELWEIGHT typed as variables: for
the Workspace review (SETVAR). A hatch inside a block, mirrored with its reference, reflects its
pattern (HATCH-D75, built by the Blocks review: BOB-01, BOB-02); HPNAME, HPSCALE, HPANG and HPORIGIN typed as variables, for the Workspace review
(`docs/plans/hatch-review.md`). The Blocks review settled what was left for it
above (`docs/plans/blocks-review.md`); it leaves ATTDIA, ATTREQ, AFLAGS, ATTMODE and INSNAME typed
as variables to the Workspace review, and the Edit Attributes dialog's stand-in (ATTEDIT's box, BLOCKS-D90) to whichever review
builds a dialog for it. The Dimensions review (`docs/plans/dimensions-review.md`) leaves angular
chaining, dimension overrides and the Dimension Style Manager in `dimensions.md`'s Missing. The Inquiry
review leaves the ribbon's other apostrophe macros (ATTDISP's, MATCHPROP's: `transparentMacro`) to
the Workspace review. The View review (`docs/plans/view-review.md`) left UCS Restore's not-found
words (`ucsUndefined`) and the `*TOP*` name after U to the UCS review, which settled them (UCS-D39,
UCS-D43), and leaves AutoCAD's `<command> GROUP` undo names for the other toolbar and menu buttons
to the Workspace review. The UCS review (`docs/plans/ucs-review.md`) leaves the landing's own UCS
icon (`components/marketing/ucs-icon.tsx`, still the 2D colours) to the landing, and to the
Workspace review the other chrome menus' echo (2027's ViewCube menu writes its prompts without the
answers, UCD-07) and every name prompt that may hold spaces (`takesSpaces`, UCD-05). The Workspace review
(`docs/plans/workspace-review.md`) settled the variables typed by name and SETVAR, those the
reviews before it left (the DIMxxx stay Missing: typed they make an override), and the ribbon's
apostrophe macros, and on the desktop (WSD) the `<command> GROUP` undo names, the chrome menus'
echo, the drafting toggles' echo and undo, MATCHPROP's button and the name prompts with spaces;
it leaves the Default menu's Undo labels, Ctrl+9's confirmation and the ribbon's Move during a grip
edit in Missing (`workspace.md`, `command-line.md`, `drafting-aids.md`). The Clipboard review
(`docs/plans/clipboard-review.md`), the last, found the console's PASTECLIP to be its text paste:
what an object paste takes, lands on and leaves selected is the desktop's (CFD); it leaves
PASTECLIP's INSERT keywords, foreign text pasted as MTEXT and PASTEBLOCK / CUTBASE in
`clipboard-and-files.md`'s Missing. The LIST and CHPROP review (`docs/plans/list-review.md`) owns LIST's report
of every object, in every command language; it fixed on its way what is drawn in a UCS turned
upside down (LSR-47: -Z kept, a -Z 2D solid filled and picked seen square on), and leaves a hatch
made in a turned UCS, plot styles, materials and LEADER's MTEXT flow direction in LIST's Missing.
