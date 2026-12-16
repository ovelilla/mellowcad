---
title: "Comanda INTERSECT în AutoCAD: intersecția corpurilor solide"
metaTitle: "INTERSECT (IN) în AutoCAD: intersecția solidelor"
description: "Cum păstrează INTERSECT (IN) din AutoCAD doar partea comună a două sau mai multe solide 3D sau regiuni dintr-un plan. Încercați-o gratuit în browser."
figure: "Un paralelipiped și o sferă care îl depășește, intersectate: partea lor comună este o sferă cu șase fețe plane, văzută dinspre sud-est."
sourceHash: "6a5684650d7d"
---

Comanda INTERSECT (intersecție) păstrează doar ce au în comun două sau mai multe solide 3D, sau două sau mai multe regiuni dintr-un plan, și șterge restul: un paralelipiped și o sferă care îl depășește lasă o sferă cu fețe plane. Cere obiecte până la Enter, ca <Command id="UNION" />, și le trece cu vederea pe cele care nu sunt nici solide, nici regiuni. Ca în AutoCAD 2027, un set selectat înaintea ei este abandonat și cerut din nou. Solidele și regiunile sunt calculate separat, regiunile plan cu plan.

Obiectul selectat primul devine rezultatul, cu stratul și culoarea lui, iar celelalte sunt șterse; cu o fereastră de selecție, o fereastră de intersectare sau ALL, este cel mai nou dintre ele. Rezultatul este un solid compus, nu mai este paralelipiped sau sferă, fără istoric. Când obiectele nu au nimic în comun, spune <Message id="nullSolid" /> sau <Message id="nullRegion" /> și le șterge pe toate, cum face AutoCAD. Toată comanda este un singur pas de anulare. Partea 3D a MellowCAD este încă parțială: solidele există, suprafețele și plasele nu.

## Missing

Suprafețele, care aici nu există. Întâlnirile pe care MellowCAD nu le poate calcula încă, acolo unde AutoCAD combină solidele: două fețe curbe care se unesc și apoi se despart, cu excepția cazului în care ambele sunt laturile unor curbe spline extrudate sau rotite în jurul aceleiași axe. Sunt refuzate cu un mesaj că o operație booleană a eșuat, iar solidele rămân cum erau; la fel o fâșie foarte subțire între o tăietură și o muchie. Un cilindru culcat de-a lungul feței unui paralelipiped se reunește în volumul corect, dar cu o muchie și o față mai puțin decât în AutoCAD. Nu se păstrează istoricul solidelor (SOLIDHIST, SHOWHISTORY), iar ce obiect păstrează Fence sau Previous nu este verificat.

## Questions

### Care este aliasul comenzii INTERSECT în AutoCAD?

`IN`, apoi Enter sau tasta Spațiu. Funcționează și numele întreg, iar `_INTERSECT` în orice limbă a AutoCAD-ului.

### Care este diferența dintre UNION, SUBTRACT și INTERSECT?

Toate trei fac un singur obiect din solide 3D sau din regiuni aflate într-un plan. <Command id="UNION" /> păstrează tot ce acoperă oricare dintre ele, <Command id="SUBTRACT" /> păstrează primul set minus al doilea, iar INTERSECT păstrează doar ce au toate în comun. Fiecare este un singur pas de anulare și fiecare șterge obiectele pe care le-a folosit.

### Cum găsesc punctul de intersecție a două linii în AutoCAD?

Nu cu INTERSECT, care lucrează cu solide și regiuni și trece liniile cu vederea. Ca să găsiți unde se intersectează două linii, fixați-vă pe punct cu fixarea pe obiect Punct de intersecție; ca să le faceți să se întâlnească, folosiți <Command id="FILLET" /> cu raza 0, <Command id="TRIM" /> sau <Command id="EXTEND" />.

### De ce îmi șterge INTERSECT obiectele?

Pentru că nu au nimic în comun: fără o parte comună, spune <Message id="nullSolid" />, sau <Message id="nullRegion" /> la regiuni, și le șterge, cum face AutoCAD. <Command id="U" /> le aduce înapoi. Un solid și o regiune, sau două regiuni din plane diferite, nu sunt intersectate deloc: spune <Message id="booleanNeedsTwo" /> și nu schimbă nimic.
