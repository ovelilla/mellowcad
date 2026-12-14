---
"@mellowcad/engine": minor
"@mellowcad/editor": patch
---

LOFT at a point, as AutoCAD 2027's desktop does it: the Loft Settings dialog's G2 at a point lofts as G1; `LoftSettingsEnabled` gains `startBulge` and `endBulge`, an end's bulge taking input only off G0, which the editor's dialog follows; Close, LOFTPARAM's or the dialog's, takes no point and says `Point may not be used as cross section when closed option is set.` where AutoCAD does.
