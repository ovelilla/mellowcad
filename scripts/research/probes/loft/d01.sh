#!/usr/bin/env bash
# d01 (13/12/2026, en-US desktop launched for the probe; no mouse: COM, UIA, window messages, and
# keys typed into the view after SetForegroundWindow + SetFocus on it). Seen:
# - LOFT's Settings opens `Loft Settings` (acadres 33662): Surface control at cross sections
#   33676 — Ruled 33663, Smooth Fit 33664 (Start continuity 57288 and End continuity 57757, lists
#   18528 and 37648 of G0, G1, G2; Start bulge magnitude 24326 and End bulge magnitude 63410,
#   fields 44190 and 64491), Normal to 33665 (list 33666: Start cross section, End cross section,
#   Start and End cross sections, All cross sections), Draft angles 33667 (Start angle 33668,
#   Start magnitude 33670, End angle 33669, End magnitude 33671) —, Close surface or solid 33770,
#   Periodic (smooth ends) 31640, OK, Cancel, Help.
# - Two circles, LOFTNORMALS 1: Smooth Fit, its lists and bulges greyed at G0 and 0, Normal to's
#   list greyed at All cross sections, the draft fields greyed at 90, 0, 90, 0; Close and Periodic
#   greyed. LOFTNORMALS 3 opens it on Normal to, End cross section. Each choice ungreys its own.
# - Three circles: Close takes input under Ruled and Smooth Fit, not under Normal to or Draft
#   angles; checked, Periodic is ticked and takes input under Smooth Fit only (unchecked and greyed
#   under Ruled), and Normal to and Draft angles grey.
# - OK lofts and ends LOFT (DELOBJ 3 erased the circles), writing no variable: Normal to, Start
#   cross section made 5069.820305673205, LOFTNORMALS 2's in the console, with LOFTNORMALS left
#   at 1; Draft angles 30, 1, 60, 2 made 3813.5218699312627, the console's with LOFTANG1 30,
#   LOFTANG2 60, LOFTMAG1 1, LOFTMAG2 2, the variables left at 90°, 90°, 0, 0. The next dialog
#   opens on the variables again. Cancel asks the options again.
# - A field is read as it loses focus (settext alone changed nothing: OK lofted 90, 0, 90, 0).
#   An angle −10 or `abc`: `Invalid draft angle, please enter a new angle.` (9020) in a box
#   titled AutoCAD, the field emptied for −10 and kept for `abc`; 0, 180 kept; 359.9 and 360
#   show 0, 400 shows 40, 0.5 shows 1 (AUPREC 0). A magnitude −10 or `abc`: `Invalid magnitude,
#   please enter a valid value.` (9018); 0, 0.5, 400 kept as typed.
# - The console has no dialog: Settings asks the options again (l153).
# Screenshots were read from the capture folder, not kept (Autodesk's UI). The view and frame
# handles below are this run's: read them with `acad.sh children`.
cd "$(dirname "$0")/../../../.." || exit 1
A=scripts/research/acad.sh
win() { $A wins | awk -F'\t' -v t="$1" '$3 == t { print $1; exit }'; }
frame=$($A com info | sed -n 's/.*hwnd=//p')
view=$($A children "$frame" | awk '/VIEW_CLASS/ { v = $1 } END { print v }')
settings() {
  (timeout 20 $A com send '_LOFT\n_ALL\n\n' >/dev/null &)
  sleep 4
  # The keys reach the prompt only with the view focused, which no click gives here.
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
  $A type 'S\n'
  sleep 3
  W=$(win "Loft Settings")
}
circles() { $A com eval "(progn (command \"_.ERASE\" \"_ALL\" \"\") $1 (command \"_.CIRCLE\" \"0,0,0\" \"5\") (command \"_.CIRCLE\" \"0,0,20\" \"10\") (princ))"; }
$A com new
circles ""
settings
$A uia "$W"
for c in 33666 18528; do $A dialog "$W" items $c; done
$A dialog "$W" click 33665
$A dialog "$W" select 33666 0
$A dialog "$W" click 1
sleep 2
$A com get LOFTNORMALS
$A com dump
circles '(setvar "LOFTNORMALS" 3)'
settings
$A dialog "$W" click 33667
$A dialog "$W" enter 33668 30
$A dialog "$W" enter 33670 1
$A dialog "$W" enter 33669 60
$A dialog "$W" enter 33671 2
$A dialog "$W" click 1
sleep 2
$A com eval '(list (getvar "LOFTNORMALS") (getvar "LOFTANG1") (getvar "LOFTMAG1"))'
$A com dump
$A com close
