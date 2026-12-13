---
title: "Comanda SNAP în AutoCAD: fixare la grilă"
metaTitle: "SNAP (SN) în AutoCAD: fixare la grilă și F9"
description: "Cum funcționează comanda SNAP (SN, F9) din AutoCAD: cursorul ținut pe puncte la pasul setat, Aspect pentru X și Y, fixare polară. Încercați-o gratuit."
figure: "SNAP 10 cu grila activată, apoi LINE cu clicuri în afara punctelor de fixare: fiecare punct cade pe ele, la fel și cursorul."
sourceHash: "a1089484f2f1"
---

Fixarea la grilă ține cursorul pe un set de puncte dispuse la intervale egale: fiecare clic cade pe cel mai apropiat dintre ele, așa că, la un pas de 10, un clic în 13,7 dă 10,10. Punctele sunt ale UCS-ului curent, pornind din originea lui de-a lungul axelor lui. F9 activează și dezactivează fixarea la grilă, scriind `<Snap on>` sau `<Snap off>`, la fel ca butonul ei din bara de stare. Doar clicurile se rotunjesc: o coordonată tastată se ia exact cum a fost tastată, iar o fixare pe obiect are întâietate față de punctele de fixare. Grila (F7) își desenează propriile puncte și le arată fie că fixarea este activată, fie că nu.

Comanda SNAP (fixare la grilă) setează pasul: tastați-l sau dați două puncte aflate la acea distanță, iar fixarea la grilă se activează cu el pe X și pe Y. Enter o activează așa cum este. Un pas de 0 sau mai mic este refuzat cu <Message id="positiveNonzero" />. Tastată cu apostrof, `'SNAP`, funcționează în timpul altei comenzi. Fixarea la grilă și pasul ei se salvează odată cu desenul, iar U anulează o comandă SNAP.

Meniul „Fixare” din bara de stare alege în schimb „Fixare polară”: de-a lungul unui traseu de urmărire polară, cursorul avansează cu pasul POLARDIST sau, cât timp POLARDIST este 0, cu pasul pe X al fixării.

## Options

### ON

Activează fixarea la grilă cu pasul curent, ca Enter.

### OFF

Dezactivează fixarea la grilă; pasul se păstrează.

### Aspect

Cere un pas orizontal, apoi unul vertical, și activează fixarea la grilă: puncte dispuse mai înalt sau mai lat decât într-un pătrat. Valoarea implicită a solicitării devine apoi <Keyword id="Aspect" />, așa că Enter le cere din nou.

## Missing

Style, fixarea izometrică, și Type, grilă sau polară, la solicitare: meniul din bara de stare alege tipul. Legacy, opțiunea ascunsă Rotate (SNAPANG) și SNAPBASE. Un POLARDIST negativ, pe care fixarea polară a AutoCAD-ului îl ia ca mărime: −10 avansează cu 10.

## Questions

### Care este comanda rapidă pentru SNAP în AutoCAD?

F9 activează și dezactivează fixarea la grilă. Comanda este `SN`, apoi Enter sau tasta Spațiu, pentru a seta pasul; merge și numele întreg, precum și `_SNAP` în orice limbă a AutoCAD-ului.

### Care este diferența dintre SNAP și OSNAP?

Fixarea la grilă rotunjește cursorul la un set de puncte din spațiu. Fixările pe obiect (F3) îl prind pe puncte ale obiectelor: capete, mijloace, centre. Funcționează împreună, iar fixarea pe obiect are întâietate acolo unde amândouă găsesc un punct.

### De ce sare cursorul meu în pași în AutoCAD?

Fixarea la grilă este activată: apăsați F9 sau butonul fixării din bara de stare ca s-o dezactivați. Setați un pas mai mic cu SNAP dacă vreți pași mai fini.

### Cum setez pași diferiți de fixare pe X și pe Y?

Rulați SNAP, alegeți <Keyword id="Aspect" /> și dați pasul orizontal, apoi pe cel vertical.

### Există o fixare izometrică?

Încă nu: opțiunea Style a comenzii SNAP, care rotește punctele de fixare pentru desenul izometric, nu este oferită.
