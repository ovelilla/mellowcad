---
title: "Comanda UNION în AutoCAD: reuniunea solidelor și regiunilor"
metaTitle: "UNION (UNI) în AutoCAD: reuniune de solide"
description: "Cum unește comanda UNION (UNI) din AutoCAD solide 3D sau regiuni dintr-un plan într-un singur obiect și de ce cere două. Încercați-o gratuit în browser."
figure: "Două paralelipipede care se suprapun, unite într-un singur solid cu UNION: văzute dinspre sud-est, fără liniile ascunse."
sourceHash: "f4b1f08b19ad"
---

Comanda UNION (reuniune) unește două sau mai multe solide 3D într-un singur solid, sau două sau mai multe regiuni dintr-un același plan într-o singură regiune: ce se suprapune contează o singură dată, iar muchiile din interior dispar. Cere obiecte, câte doriți, iar Enter le combină. Ca în AutoCAD 2027, o selecție făcută înainte de comandă este abandonată și cerută din nou, iar ce nu este nici solid, nici regiune este ignorat. Solidele și regiunile se combină separat: toate solidele într-unul, regiunile plan cu plan.

Obiectul selectat primul devine rezultatul, cu stratul și culoarea lui, iar celelalte sunt șterse; cu o fereastră de selecție, o fereastră de intersectare sau ALL, este cel mai nou dintre ele. Rezultatul este un solid compus: nu mai e paralelipiped sau cilindru, nu are istoric (<Command id="LIST" /> arată History = None), iar selectat arată un singur manipulator, care îl mută întreg. Solidele care nu se ating devin un singur obiect din două bucăți. Întreaga comandă este un singur pas de anulare. Partea 3D a MellowCAD este încă parțială: există solide, nu și suprafețe sau plase.

## Missing

Suprafețele, care nu există aici. Întâlnirile pe care MellowCAD nu le poate calcula încă, acolo unde AutoCAD combină solidele: două fețe curbe care se unesc și apoi se despart, în afară de cazul în care ambele sunt laturile unor curbe spline extrudate, și două astfel de laturi care se ating față în față pe porțiunea comună. Acestea sunt refuzate, iar solidele rămân cum erau; la fel o fâșie foarte subțire între o tăietură și o muchie. Un cilindru culcat de-a lungul feței unui paralelipiped se unește în volumul corect, dar cu o muchie și o față mai puțin decât în AutoCAD. Nu se păstrează istoricul solidelor (SOLIDHIST, SHOWHISTORY).

## Questions

### Care este aliasul comenzii UNION în AutoCAD?

`UNI`, apoi Enter sau tasta Spațiu. Merge și numele complet, iar `_UNION` în orice limbă a AutoCAD-ului.

### De ce nu funcționează UNION?

Are nevoie de două solide sau de două regiuni din același plan: cu mai puține, spune <Message id="booleanNeedsTwo" /> și nu schimbă nimic. Liniile, arcele și poliliniile nu sunt regiuni, nici închise: faceți-le mai întâi regiuni cu <Command id="REGION" />. Obiectele selectate înainte de UNION sunt abandonate, ca în AutoCAD 2027: selectați-le la solicitarea ei. Când spune că o operație booleană a eșuat, solidele se întâlnesc într-un fel pe care MellowCAD nu îl poate calcula încă și rămân cum erau.

### Cum anulez o reuniune?

<Command id="U" /> sau Ctrl+Z, imediat după: întreaga comandă se anulează într-un singur pas, iar obiectele revin cum erau. Mai târziu nu mai e nimic de despărțit, căci solidul combinat nu păstrează nicio evidență a părților lui. Operația opusă este <Command id="SUBTRACT" />, care scade solide în loc să le adauge.

### Cum unesc regiuni cu UNION?

Faceți din fiecare formă închisă o regiune cu <Command id="REGION" />, apoi unificați-le cu UNION: regiunile fiecărui plan devin o singură regiune, cu laturile comune contopite. Formele care se închid în jurul unui gol lasă o gaură, iar regiunile separate devin o singură regiune din bucăți separate. O regiune singură în planul ei rămâne cum este.
