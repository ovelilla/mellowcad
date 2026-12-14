#!/usr/bin/env bash
# d03 (15/12/2026, en-US desktop launched for the probe; no mouse, as d02). The two ends d02 left:
# - LOFTPARAM bringing Close (15) with two circles: the dialog opens Close checked and greyed; does
#   OK apply it?
# - A point at each end, Close checked: what OK says.
# MellowProbe did not load in this session (NETLOAD silent, MPDUMP unknown): the outcome is read
# over COM instead, the objects left, the last one's type and volume, and LASTPROMPT.
cd "$(dirname "$0")/../../../.." || exit 1
A=scripts/research/acad.sh
win() { $A wins | awk -F'\t' -v t="$1" '$3 == t { print $1; exit }'; }
frame=$($A com info | sed -n 's/.*hwnd=//p')
view=$($A children "$frame" | awk '/VIEW_CLASS/ { v = $1 } END { print v }')
focus() {
  powershell.exe -NoProfile -Command "
    Add-Type 'using System; using System.Runtime.InteropServices; public static class F {
      [DllImport(\"user32.dll\")] public static extern uint GetWindowThreadProcessId(IntPtr h, IntPtr p);
      [DllImport(\"kernel32.dll\")] public static extern uint GetCurrentThreadId();
      [DllImport(\"user32.dll\")] public static extern bool AttachThreadInput(uint a, uint b, bool c);
      [DllImport(\"user32.dll\")] public static extern IntPtr SetFocus(IntPtr h);
      [DllImport(\"user32.dll\")] public static extern bool SetForegroundWindow(IntPtr h); }'
    \$t = [F]::GetWindowThreadProcessId([IntPtr]$view, [IntPtr]::Zero); \$me = [F]::GetCurrentThreadId()
    [F]::AttachThreadInput(\$me, \$t, \$true) | Out-Null; [F]::SetForegroundWindow([IntPtr]$frame) | Out-Null
    [F]::SetFocus([IntPtr]$view) | Out-Null; [F]::AttachThreadInput(\$me, \$t, \$false) | Out-Null"
}
say() { focus; $A type "$1"; }
start() { (timeout 20 $A com send "$1" >/dev/null &); sleep 4; }
dialog() { sleep 3; W=$(win "Loft Settings"); }
look() {
  for c in 33663 33664 33665 33667 33770 31640; do
    printf '%s ' $c; $A dialog "$W" state $c
  done
}
draw() { $A com eval "(progn (command \"_.ERASE\" \"_ALL\" \"\") $1 (princ))" >/dev/null; }
res() {
  $A com eval '(progn (vl-load-com) (setq e (entlast)) (list (sslength (ssget "_X")) (cdr (assoc 0 (entget e))) (if (= (cdr (assoc 0 (entget e))) "3DSOLID") (vla-get-Volume (vlax-ename->vla-object e)) nil) (getvar "LASTPROMPT") (getvar "LOFTPARAM")))'
}
$A com new
$A com eval '(progn (command "_.VPOINT" "1,-1,1") (princ))'
for param in 15 7; do
  echo "== LOFTPARAM $param, two circles"
  $A com eval "(setvar \"LOFTPARAM\" $param)"
  draw '(command "_.CIRCLE" "0,0,0" "10") (command "_.CIRCLE" "0,0,20" "5") (command "_.ZOOM" "_E")'
  start '_LOFT\n_ALL\n\n'
  say 'S\n'; dialog; look
  $A dialog "$W" click 1; sleep 4; res
  echo "== LOFTPARAM $param, a start point and two circles"
  draw '(command "_.CIRCLE" "0,0,10" "10") (command "_.CIRCLE" "0,0,20" "5")'
  start '_LOFT\n_PO\n0,0,0\n_ALL\n\n'
  say 'S\n'; dialog; look
  $A dialog "$W" click 1; sleep 4; res
done
echo '== LOFTPARAM 7, a point at each end, Close checked'
draw '(command "_.CIRCLE" "0,0,10" "10") (command "_.CIRCLE" "0,0,20" "5")'
start '_LOFT\n_PO\n0,0,0\n_ALL\n_PO\n0,0,30\n'
res
say 'S\n'; dialog; look
$A dialog "$W" check 33770; sleep 1; look
$A dialog "$W" click 1; sleep 4; res
$A com close
