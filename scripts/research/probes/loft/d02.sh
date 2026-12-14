#!/usr/bin/env bash
# d02 (14/12/2026, en-US desktop launched for the probe; no mouse: COM, UIA, window messages, and
# keys typed into the view after SetForegroundWindow + SetFocus on it, as d01). Seen:
# - A start point and a circle (r 10 at z 20): Settings opens on Smooth Fit, Start continuity
#   (18528) G1 and Start bulge magnitude (44190) 0.5 taking input, the end's (37648, 64491) greyed
#   at G0 and 0; Close (33770) and Periodic greyed (two sections).
# - G0 there greys the start bulge, which keeps 0.5; G1 and G2 ungrey it.
# - G2 and OK: 2565.762225594191, area 1113.4442264766958, the console's G1 (COntinuity G1) to the
#   last digit; G0 is the cone, 2094.395102393195.
# - A circle and an end point, the run's COntinuity answered G0 and its Bulge magnitude 0.7: the
#   dialog opens on End continuity G0 with End bulge magnitude 0.7 greyed, the start's greyed at
#   G0 and 0. G1 and 0.9 typed there, OK: 3018.0984277054085, the console's with G1 and 0.9.
# - A start point and two circles: Close takes input (the point counts towards three); checked
#   under Smooth Fit, Periodic is ticked. OK says `Point may not be used as cross section when
#   closed option is set.` (acdb26res 9380) twice, then `The selected entities are not valid.`,
#   and ends LOFT, nothing made.
# - While the dialog is open the view keeps the preview of the solid, redrawn as a choice changes:
#   G1 at the point showed rings and five lines from above, G0 the cone's eight lines.
# Screenshots were read from the capture folder, not kept (Autodesk's UI). MellowProbe must be
# NETLOADed for `com dump` (`acad.sh com netload`).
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
# The keys reach the prompt only with the view focused, which no click gives here.
say() { focus; $A type "$1"; }
start() { (timeout 20 $A com send "$1" >/dev/null &); sleep 4; }
dialog() { sleep 3; W=$(win "Loft Settings"); }
look() {
  for c in 33663 33664 33665 33667 18528 37648 44190 64491 33770 31640; do
    printf '%s ' $c; $A dialog "$W" state $c
  done
  $A uia "$W" | grep -E 'ComboBox|Edit'
}
draw() { $A com eval "(progn (command \"_.ERASE\" \"_ALL\" \"\") $1 (princ))" >/dev/null; }
$A com new
$A com netload
draw '(command "_.CIRCLE" "0,0,20" "10") (command "_.ZOOM" "_E")'
start '_LOFT\n_PO\n0,0,0\n_ALL\n\n'
say 'S\n'; dialog; look
$A shot "$frame"
$A dialog "$W" select 18528 0; sleep 2; look; $A shot "$frame"
$A dialog "$W" select 18528 2; sleep 2; look
$A dialog "$W" click 1; sleep 3
$A com dump
draw '(command "_.CIRCLE" "0,0,0" "10")'
start '_LOFT\n_ALL\n_PO\n0,0,20\n'
say 'CO\n'; sleep 1; say 'G0\n'; sleep 1; say 'B\n'; sleep 1; say '0.7\n'; sleep 1
say 'S\n'; dialog; look
$A dialog "$W" select 37648 1
$A dialog "$W" enter 64491 0.9
$A dialog "$W" click 1; sleep 3
$A com dump
draw '(command "_.CIRCLE" "0,0,10" "10") (command "_.CIRCLE" "0,0,20" "5")'
start '_LOFT\n_PO\n0,0,0\n_ALL\n\n'
say 'S\n'; dialog; look
$A dialog "$W" check 33770; sleep 1; look
$A dialog "$W" click 1; sleep 4
$A com hist 8
$A com close
