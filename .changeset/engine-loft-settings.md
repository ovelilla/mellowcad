---
"@mellowcad/engine": minor
"@mellowcad/editor": minor
---

LOFT's Settings opens the Loft Settings dialog, as AutoCAD 2027's desktop does: `EngineState.loftSettingsDialog` (`LoftSettingsDialog`, `LoftSettings`) with what it opens on, the drawing's LOFTNORMALS, LOFTANG1/2, LOFTMAG1/2 and LOFTPARAM and the run's continuity and bulge; `CadEngine.answerLoftSettings` answers it, OK lofting with what it holds and ending LOFT without writing a variable, Cancel (null) asking LOFT's options again; `loftSettingsEnabled` says which controls take input and `LOFT_NORMALS_TO` lists Normal to's choices. The editor draws the dialog in every language.
