---
title: "VIEW in AutoCAD"
metaTitle: "VIEW in AutoCAD: named, isometric and top views"
description: "How AutoCAD's VIEW (V, -VIEW) saves and restores named views and turns to the orthographic and isometric ones, with the UCS each sets. Try it free online."
figure: "A stepped block drawn in plan: -VIEW and SW Isometric, and it is seen from the south-west and above, in the Hidden visual style."
related: ["PLAN", "3DORBIT", "UCS", "VSCURRENT", "ZOOM"]
coverage: "f2fa6e8d8fd3"
---

VIEW turns the view to one of AutoCAD's ten preset views, six orthographic ones, looking straight at a side of the model, and four isometric ones, looking down from a corner, and keeps views of your own by name, to come back to. Nothing in the drawing moves. VIEW runs <Command id="-VIEW" />, the command-line form: its first prompt lists <Keyword id="?" />, <Keyword id="Delete" />, <Keyword id="Orthographic" />, <Keyword id="Restore" />, <Keyword id="Save" />, <Keyword id="sEttings" /> and <Keyword id="Window" />, and it also takes a preset view's name straight away, as AutoCAD's menus answer it: <Command id="-VIEW" />, then <Keyword id="SWiso" />. Each preset frames the whole drawing and says <Message id="regeneratingModel" />.

The view control at the top left of the drawing lists the same ten views and runs <Command id="-VIEW" />, and the ViewCube's faces and corners turn to them too, leaving the UCS as it is. Each VIEW is one undo step, so <Command id="U" /> takes the view back, with the UCS it set, and takes back a view saved or deleted. The named views are saved in the drawing, and in a DXF's view table. Typed with an apostrophe inside another command, it saves and lists, and restores a view that looks the same way; one that turns the view refuses with <Message id="requiresRegen" />. MellowCAD's 3D is solids only, and still partial.

## Options

### ?

Lists the saved views, by name: Enter lists them all, or type names and wildcards (`*`, `?`), separated by commas. Each comes with `M`, for model space, and when none matches it says <Message id="noMatchingViews" />.

### Delete

Deletes the views you name: names and wildcards, separated by commas, whatever their case. It says nothing, or <Message id="noMatchingViewNames" /> when none matches; Enter deletes nothing.

### Orthographic

Asks for the side to look at, <Keyword id="Top" /> by default, so Enter there gives the plan: <Keyword id="Top" />, <Keyword id="Bottom" />, <Keyword id="Front" />, <Keyword id="BAck" />, <Keyword id="Left" /> or <Keyword id="Right" />. Each is upright: Top shows X to the right and Y up, Front X to the right and Z up, and Bottom, seen from below, X to the left. Typed at the first prompt, each side works without the option.

Each also turns the UCS to face you, from the world's axes whatever the UCS was, with its origin at `0,0,0`, as <Command id="UCS" />'s orthographic option does: after Front its XY plane is the front, so what you draw lies flat on the screen, and the UCS is named `*FRONT*`. After Top it has the world's axes, named `*TOP*`.

### Restore

Brings back a saved view by its name, whatever its case: where it looked from, its twist, its centre, and its height and width, fitted in the window as it is now. It also brings back the UCS saved with it, and its visual style, except that a 3D one leaves 2D Wireframe as it is. A name not saved is refused and asked again, and a wildcard says <Message id="invalidViewName" />.

### Save

Saves the view on the screen under a name, with the UCS and the visual style, and says <Message id="viewUcsSaved" />. A name already saved asks whether to replace it, No by default. A name with a wildcard, `<`, `>` or a quote says <Message id="invalidViewName" /> and asks again; Enter saves nothing.

### sEttings

Listed as in AutoCAD, but not here yet: it says <Message id="invalidOptionKeyword" />.

### Window

Saves a window of the view under a name, without showing it: give the name, then two opposite corners. A Window view keeps no UCS, and replaces a view of that name without asking. Enter or a wrong answer at a corner says <Message id="invalidWindowSpecification" /> and starts the window again.

### SWiso

South-west isometric: looks down from the corner in front and to the left, seeing the front, the left side and the top. The UCS stays as it is. It is the session's view.

### SEiso

South-east isometric: looks down from the corner in front and to the right, seeing the front, the right side and the top. The UCS stays as it is.

### NEiso

North-east isometric: looks down from the corner behind and to the right, seeing the back, the right side and the top. The UCS stays as it is.

### NWiso

North-west isometric: looks down from the corner behind and to the left, seeing the back, the left side and the top. The UCS stays as it is.

## Missing

<Keyword id="sEttings" />: a view's background, layer snapshot, category, live section, visual style set apart, and whether a view keeps the UCS (always, here). The View Manager, which VIEW opens in AutoCAD. Perspective views. With nothing drawn, a preset keeps the zoom where AutoCAD frames the drawing limits. UCSORTHO and UCSBASE as variables: an orthographic view always aligns the UCS, from the world's axes. The aligned UCS in <Command id="UCS" />'s <Keyword command="UCS" id="Previous" /> list.

## Questions

### How do I save a view in AutoCAD?

Type <Command id="-VIEW" />, then <Keyword id="Save" /> and a name: the view on the screen is kept, with its UCS. <Command id="-VIEW" />, <Keyword id="Restore" /> and the name bring it back. <Keyword id="Window" /> saves a window of the view instead, picked by two corners.

### How do I get an isometric view in AutoCAD?

Type <Command id="-VIEW" />, then <Keyword id="SWiso" /> for south-west isometric; <Keyword id="SEiso" />, <Keyword id="NEiso" /> and <Keyword id="NWiso" /> give the other three corners. Or choose SW Isometric in the view control at the top left, or click a top corner of the ViewCube. <Command id="VSCURRENT" /> with <Keyword command="VSCURRENT" id="Hidden" /> hides the edges behind.

### What is the command for the top view?

<Command id="-VIEW" />, then <Keyword id="Top" />, which also sets the UCS to the world's axes. <Command id="PLAN" /> looks down on the current UCS instead, and leaves it as it is.

### Why did my UCS change after a front view?

An orthographic view turns the UCS to face you, so that what you draw lies on the screen; a saved view brings back the UCS it was saved with. <Command id="UCS" /> and Enter go back to World; <Command id="U" /> takes back the view and its UCS together.

### Where is the View Manager?

VIEW runs <Command id="-VIEW" /> at the command line: there is no View Manager, but the named views are there: <Keyword id="Save" />, <Keyword id="Restore" />, <Keyword id="Window" />, <Keyword id="Delete" /> and <Keyword id="?" /> to list them.
