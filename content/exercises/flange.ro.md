---
title: "Exercițiu AutoCAD 2D: flanșă"
metaTitle: "Aplicație AutoCAD 2D: flanșă cu canal de pană"
description: "Desenați o flanșă în AutoCAD: un alezaj cu canal de pană retezat în el, opt găuri în matrice polară, axe și diametre, pas cu pas. Gratuit, online."
figure: "Flanșa, Ø140, cu canalul de pană, cele opt găuri și diametrele."
sourceHash: "32f94d57ae25"
---

Desenați această flanșă, în milimetri: Ø140, un alezaj de Ø60 cu un canal de pană lat de 16, a cărui latură de sus este la distanța 36 de centru, opt găuri de Ø14 pe un cerc de centre de Ø110 și axele ei. Canalul de pană este un dreptunghi retezat în alezaj; găurile sunt un cerc și o matrice polară.

## Steps

### Desenați cercurile [#circles]

Pe stratul „Contur”, două cercuri în `0,0`, fiecare prin <Keyword command="CIRCLE" id="Diameter" />: `140` și `60`.

### Executați canalul de pană [#keyway]

Comanda <Command id="RECTANG" /> de la `-8,20` până la `16,16` față de acesta: dreptunghiul traversează alezajul. Comanda <Command id="TRIM" /> (retezare) reteză un obiect acolo unde îl intersectează celelalte: selectați arcul alezajului dintre laturile dreptunghiului, apoi latura de jos a dreptunghiului, din interiorul alezajului. Ce rămâne este canalul de pană, cu cele două laturi și latura de sus.

### Dispuneți găurile în matrice [#holes]

O gaură pe cercul de centre: un cerc în `55<22.5`, la distanța 55 de origine și la 22,5°, cu <Keyword command="CIRCLE" id="Diameter" /> `14`. Comanda <Command id="ARRAYPOLAR" /> (matrice polară): selectați-l, apăsați Enter și indicați centrul, `0,0`; <Keyword command="ARRAYPOLAR" id="ASsociative" /> și <Keyword command="ARRAYPOLAR" id="No" /> lasă opt cercuri separate, pe care o cotă le poate selecta, iar <Keyword command="ARRAYPOLAR" id="Items" />, `8`, le repartizează pe tot cercul. Apoi, pe stratul „Axe”, cercul de centre în `0,0`, cu diametrul `110`.

### Trasați axele [#centreLines]

Tot pe stratul „Axe”, două linii cu <Command id="LINE" /> prin centru, lungi de 156: de la `-78,0`, `156,0` orizontal; de la `0,-78`, `0,156` în sus.

### Cotați desenul [#dimensions]

Pe stratul „Cote”, comanda <Command id="DIMDIAMETER" /> pe alezaj, pe o gaură, pe cercul de centre și pe contur, fiecare selectat într-un loc pe care nu îl traversează încă nicio cotă, apoi <Command id="DIMLINEAR" /> peste latura de sus a canalului de pană: 16.
