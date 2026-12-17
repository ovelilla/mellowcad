# A multileader

How AutoCAD 2027 makes, opens, draws, edits, lists and writes a multileader (MULTILEADER). The
files go to `%TEMP%\mcaddxf\mleader`; each probe runs with `runacc.sh [-i <file>] <probe> en-US`.

- `m00`: MLEADER's first prompts; its text opens the in-place editor, where the console hangs.
- `m01`: dxf-parser's `test_data_mleader.dxf`, which AutoCAD refuses (`Undefined group code 330`).
- `m02`: an MTEXT made a multileader's text (Content first, select Mtext), its entity data, its
  style, LIST and DXFOUT; `m03` makes five (that text, none, a block, a spline, two lines), DXFOUTs
  and explodes them: the pieces EXPLODE leaves.
- `variant.py m03.dxf <dir>` writes `v1`–`v23`, each changing one group of the first, and `m04`
  explodes one: what AutoCAD draws from (the context's text place, landing, dogleg length,
  arrowhead size 140 and text height; not the object's 41 and 42, its scale or landing gap), the
  dogleg off (v7), a short first segment (v15, v16), a text in columns (v13, v14), the colours'
  methods (v17–v21: `m13` plots v19 and v20).
- `m05` ROTATE, SCALE, MIRROR and MOVE; `m06`, `m07` MIRROR about other lines, a block's, and
  STRETCH by each point; `m08` the snaps and the edit commands' refusals, `m09` the rest.
- `m10` LIST of m03's five, run in every console; `m14` LIST of v23 (no leader lines, the dogleg
  off) in every console, for the words m10 has not.
- `m11` DXFOUTs m03 in 2000 to 2013; `m12` adds two leaders to the first with MLEADEREDIT, on its
  side and the other, LISTs and explodes it, and DXFOUTs the drawing of
  `cad/serialization/dxf/fixtures/mleaders-2018.dxf.gz`.
- `compare.ts <file.dxf>` prints what the engine draws of each multileader, piece by piece;
  `same.sh <theirs.dxf> <ours.dxf>…` explodes every multileader of each file in the console (`m15`)
  and prints how ours differ from theirs.

The MLEADER command (2026-12-16), each run in `en-US` with `-t`; the console hangs at its text
editor, so these end before one opens or use no text:

- `a1`: the first prompt and `pre enter Text`, which opens the editor (hangs). The order a run
  starts in is the profile's (the registry's), the one the last run left.
- `a2`: Options and each of its prompts, their refusals and defaults; `a3`–`a7` a multileader by
  arrowhead first, landing first, with no content, a block (B1, a circle of 3) and a spline.
- `b1`, `b2`: Maxpoints 4, 3 and 0 (`[End]`), Enter with one point and with two; `b3` Enter at
  the first prompt, Use landing No, the landing distance's Enter, the first angle; `b4` First and
  Second angle (15° turns 40,31 from 10,10 to 41.5933,28.2404); `b5` a vertical leader, +X.
- `c1`: Content first with a block (B2, 6 × 2 based 1,1 in), the arrowhead on either side; `c2`
  select Mtext, `1 MText object removed, 1 MLeader object added.`; `c3` landing first with three
  points; `c4` leader type None (no leader) and select Mtext passing over a line.
- `n01`: every keyword prompt but the editor's, its refusals and defaults, run in the ten
  consoles (`probe.sh --lang <tag> mleader n01`) for each language's words, and `'MLEADER` at
  LINE's prompt (not transparent).

The desktop (2026-12-16, an acadiso.dwt drawing, by `acad.sh`): Ctrl+Enter closes the editor;
Escape with nothing typed keeps the multileader with an empty text, with something typed asks
`Do you want to save your text changes?` (No: kept empty); the text Top Left at 50,32.0341 for
HELLO (PRE 50,32 after 100,20 landing 110,22); Content first's box 10,10–40,30 then the arrowhead
at 70,50 makes it Top Right at 27.6262,30, 60,60–30,40 then 0,50 Top Left at 30,60; the jig at
each order's second point; `pre enter Text` drops the keyword and offers `<leader Landing first>`.
