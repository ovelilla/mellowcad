---
title: "Comanda DIMBASELINE în AutoCAD: cotare cu bază comună"
metaTitle: "DIMBASELINE (DBA) în AutoCAD: bază comună"
description: "Cum suprapune comanda DIMBASELINE (DBA) din AutoCAD cote de la aceeași bază: originile următoare, spațierea, Select și Undo. Încercați-o gratuit în browser."
figure: "Un profil în trepte cotat 30 de la latura din stânga, apoi 70 și 100 de la aceeași latură, fiecare cu un rând mai departe."
sourceHash: "619fc0d438e9"
---

Comanda DIMBASELINE (cotare cu bază comună) desenează cote care măsoară toate de la aceeași linie ajutătoare, baza: fiecare merge de la prima linie ajutătoare a ultimei cote până la următorul punct pe care îl dați, cu linia de cotă cu un pas mai departe. Pornește de la ultima cotă liniară sau aliniată creată de la deschiderea desenului, așa că urmează de obicei după <Command id="DIMLINEAR" /> sau <Command id="DIMALIGNED" />; dacă nu există niciuna, întreabă de la care să pornească. Linia de comandă afișează fiecare valoare măsurată pe măsură ce cota este creată. Enter la solicitarea originii alege <Keyword id="Select" />, iar Enter acolo încheie comanda, ca Esc.

Pasul este spațierea cotelor cu bază comună din stilul de cotare curent, 3,75 în ISO-25, înmulțită cu scara globală a bazei. Ca în AutoCAD, fiecare cotă nouă măsoară pe direcția bazei și preia stilul de cotare și stratul bazei, cu culoarea, tipul de linie și grosimea de linie curente.

## Options

### Select

Cere cota de bază: alegeți una liniară sau aliniată, lângă linia ajutătoare de la care se măsoară. Un punct tastat acolo alege și el. O cotă de rază sau de diametru este refuzată cu <Message id="associativeDimensionRequired" />, iar întrebarea se repetă.

### Undo

Retrage ultima cotă creată și continuă de la cea dinainte, de câte ori există cote. Când nu mai rămâne niciuna, răspunsul este <Message id="commandCompletelyUndone" />, iar solicitarea rămâne.

## Missing

O cotă nu este asociativă: cotele nu urmează obiectele pe care le măsoară. O cotă unghiulară nu poate fi bază: AutoCAD acceptă una creată ultima sau aleasă; aici, creată ultima, comanda cere o cotă, iar aleasă, este refuzată ca una de rază. Cotele de coordonate nu există încă.

## Questions

### Care este aliasul comenzii DIMBASELINE în AutoCAD?

`DBA`, apoi Enter sau tasta Spațiu. Merge și numele întreg, iar `_DIMBASELINE` în orice limbă a AutoCAD-ului.

### Cum schimb distanța dintre cotele cu bază comună?

Este spațierea cotelor cu bază comună din stilul de cotare: <Command id="DIMSTYLE" /> (`D`) deschide „Manager stiluri de cotare”, unde se află în fila „Linii”, ca în AutoCAD. Cotele deja desenate își păstrează locul; <Command id="DIMSPACE" /> le spațiază din nou, uniform.

### Cum pornesc de la o altă cotă?

Apăsați Enter la prima solicitare sau alegeți <Keyword id="Select" />, apoi alegeți cota lângă linia ajutătoare de la care se măsoară: fiecare cotă nouă pornește de acolo.

### Care este diferența dintre DIMBASELINE și DIMCONTINUE?

DIMBASELINE măsoară fiecare cotă de la aceeași linie ajutătoare, fiecare pe un rând mai departe. <Command id="DIMCONTINUE" /> le pune cap la cap pe un singur rând, fiecare de unde s-a terminat cea dinainte.
