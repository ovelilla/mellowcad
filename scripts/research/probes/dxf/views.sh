#!/usr/bin/env bash
# views.sh (17/12/2026): the named views of a DXF this app wrote, read back by AutoCAD 2027's
# console. For each file of writeDxf.test.ts's named-views drawing (DXF_OUT), the VIEW table as
# -VIEW ? lists it and each view restored (x092: VIEWDIR, VIEWTWIST, VIEWCTR, VIEWSIZE and the
# UCS, against the drawing's views); then audit.sh on it.
cd "$(dirname "${BASH_SOURCE[0]}")/../../../.." || exit 1
D=/mnt/c/Users/oveli/AppData/Local/Temp/mcaddxf/out
for f in "$D"/named-views-*.dxf; do
  echo "== $(basename "$f")"
  scripts/research/runacc.sh -i "$f" scripts/research/probes/dxf/x092.txt en-US |
    grep -E '^"|^\(|^ *No matching|Cannot find|Invalid|^\(\(|Regenerating'
  scripts/research/probes/dxf/audit.sh "$f" | grep -E 'errors found|DXF|Invalid|error' | head -3
done
