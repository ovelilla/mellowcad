---
title: "Comanda DIMCONTINUE în AutoCAD: cotare în lanț"
metaTitle: "DIMCONTINUE (DCO) în AutoCAD: cotare în lanț"
description: "Cum înșiră comanda DIMCONTINUE (DCO) din AutoCAD cote cap la cap de la ultima: originile următoare, Select și Undo. Încercați-o gratuit în browser."
figure: "Un profil în trepte cotat 30, apoi continuat cu 40 și 30 pe aceeași linie: două origini, apoi Enter de două ori."
sourceHash: "11fa474694fd"
---

Comanda DIMCONTINUE (cotare în lanț) desenează un lanț de cote cap la cap: fiecare începe la a doua linie ajutătoare a celei dinainte și măsoară până la următorul punct pe care îl dați, pe aceeași linie de cotă. Continuă ultima cotă liniară sau aliniată creată de la deschiderea desenului, așa că urmează de obicei după <Command id="DIMLINEAR" /> sau <Command id="DIMALIGNED" />; dacă nu există niciuna, întreabă pe care să o continue. Linia de comandă afișează fiecare valoare măsurată pe măsură ce cota este creată. Enter la solicitarea originii alege <Keyword id="Select" />, iar Enter acolo încheie comanda, ca Esc.

Ca în AutoCAD, fiecare cotă nouă măsoară pe direcția bazei și preia stilul de cotare și stratul bazei, cu culoarea, tipul de linie și grosimea de linie curente.

## Options

### Select

Cere cota de la care să continue: alegeți una liniară sau aliniată, lângă linia ajutătoare de la care se continuă. Un punct tastat acolo alege și el. O cotă de rază sau de diametru este refuzată cu <Message id="associativeDimensionRequired" />, iar întrebarea se repetă.

### Undo

Retrage ultima cotă din lanț și continuă de la cea dinainte, de câte ori există cote. Când nu mai rămâne niciuna, răspunsul este <Message id="commandCompletelyUndone" />, iar solicitarea rămâne.

## Missing

O cotă nu este asociativă: un lanț nu urmează obiectele pe care le măsoară. O cotă unghiulară nu poate fi continuată: AutoCAD continuă una creată ultima sau aleasă; aici, creată ultima, comanda cere o cotă, iar aleasă, este refuzată ca una de rază. Cotele de coordonate nu există încă.

## Questions

### Care este aliasul comenzii DIMCONTINUE în AutoCAD?

`DCO`, apoi Enter sau tasta Spațiu. Merge și numele întreg, iar `_DIMCONTINUE` în orice limbă a AutoCAD-ului.

### Care este diferența dintre DIMCONTINUE și DIMBASELINE?

DIMCONTINUE pune cotele cap la cap pe un singur rând, fiecare de unde s-a terminat cea dinainte. <Command id="DIMBASELINE" /> le măsoară pe toate de la aceeași linie ajutătoare, fiecare pe un rând mai departe.

### Cum continui de la o cotă care nu este ultima?

Apăsați Enter la prima solicitare sau alegeți <Keyword id="Select" />, apoi alegeți cota lângă linia ajutătoare de la care se continuă: lanțul crește de acolo.

### De ce îmi cere DIMCONTINUE să selectez o cotă?

Nu are nicio cotă de continuat: nu s-a creat nicio cotă liniară sau aliniată de la deschiderea desenului, ca în AutoCAD după deschiderea unuia, sau ultima creată este unghiulară. Alegeți cota de la care să continue.
