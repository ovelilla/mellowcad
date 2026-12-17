# The named views' desktop check, 2026-12-17 (`acad.sh launch "" en-US`, COM only, no mouse): which
# visual style -VIEW Restore makes current, since the console's (solid-inquiry/p212–p218) was
# unverified. The current style is read through a view saved for it (`zz`): a VIEW record keeps
# its style in group 348, and the *Active VPORT record is not kept in step while drawing.
# Seen: v0 (2D Wireframe) and v1 (Hidden) store their style; Restore of v1 from 2D Wireframe
# leaves 2D Wireframe; of v0 from Conceptual makes 2D Wireframe; of v1 from Conceptual or
# Realistic makes Hidden. The desktop agrees with the console.
A=scripts/research/acad.sh
$A com new
$A com send '_LINE\n0,0\n100,50\n\n_ZOOM\n_E\n_-VIEW\n_S\nv0\n_VSCURRENT\n_H\n_-VIEW\n_S\nv1\n'
style() { $A com eval "(progn (setq e (entget (tblobjname \"VIEW\" \"$1\"))) (if (assoc 348 e) (cdr (assoc 2 (entget (cdr (assoc 348 e))))) \"no348\"))"; }
cur() { $A com send '_-VIEW\n_S\nzz\n' >/dev/null; style zz; $A com send '_-VIEW\n_D\nzz\n' >/dev/null; }
style v0; style v1
$A com send '_VSCURRENT\n_2\n_-VIEW\n_R\nv1\n'; cur
$A com send '_VSCURRENT\n_C\n_-VIEW\n_R\nv0\n'; cur
$A com send '_VSCURRENT\n_C\n_-VIEW\n_R\nv1\n'; cur
$A com send '_VSCURRENT\n_R\n_-VIEW\n_R\nv1\n'; cur
$A com close
