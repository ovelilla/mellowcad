---
title: "Comanda CHAMFER în AutoCAD: teșirea colțurilor"
metaTitle: "CHAMFER (CHA) în AutoCAD: teșire"
description: "Cum funcționează CHAMFER (CHA) din AutoCAD, pas cu pas: două distanțe, două linii sau colțurile unei polilinii, Multiple, Shift. Încercați-o gratuit."
figure: "Patru linii, apoi Distance 10 pentru ambele distanțe și Multiple: două colțuri teșite, două lăsate ascuțite."
sourceHash: "e43c5b72ffc8"
---

Comanda CHAMFER taie colțul dintre două linii cu o teșitură dreaptă. Selectați prima linie, apoi pe a doua: fiecare este retezată sau extinsă până la teșitură, prima cu prima distanță și a doua cu a doua, iar teșitura le unește. Funcționează pe două linii, pe două segmente drepte ale unei polilinii sau pe o linie și o polilinie, pe care le unește într-o singură polilinie. Ca în AutoCAD, primul ei rând spune distanțele curente, care se păstrează în desen; amândouă 0, valoarea implicită, fac un colț ascuțit, cu liniile întâlnindu-se. Cât timp selectați a doua linie, colțul pe care l-ar face se arată peste linii.

## Options

### Undo

Anulează ultima teșire din această rulare, și o schimbare a distanțelor odată cu ea.

### Polyline

Cere o polilinie 2D și teșește fiecare colț al ei, apoi spune câte linii au fost teșite și de ce unele nu au fost.

### Distance

Cere prima și a doua distanță de teșire. A doua o oferă pe prima, deci Enter acolo face teșitura egală, la 45 de grade pe un colț drept.

### Multiple

Continuă să ceară o primă linie după fiecare teșire, până la Enter sau Esc.

## Missing

Angle, care stabilește teșitura printr-o distanță și un unghi, Method și Trim: CHAMFER lucrează întotdeauna cu două distanțe și retează întotdeauna liniile. În AutoCAD teșitura ia scara tipului de linie a celei de-a doua linii, aici nu.

## Questions

### Care este aliasul comenzii CHAMFER în AutoCAD?

`CHA`, apoi Enter sau Spațiu. Funcționează și numele complet, și `_CHAMFER` în orice limbă a AutoCAD-ului.

### Cum fac o teșire la 45 de grade în AutoCAD?

Alegeți <Keyword id="Distance" />, tastați distanța și apăsați Enter la a doua: pe un colț drept, două distanțe egale fac o teșitură la 45 de grade.

### Care este diferența dintre CHAMFER și FILLET?

CHAMFER unește două linii cu o teșitură dreaptă; <Command id="FILLET" /> cu un arc tangent la amândouă. Amândouă retează sau extind liniile până la el și amândouă fac un colț ascuțit la 0 sau cu Shift ținut apăsat la a doua linie.

### De ce nu funcționează CHAMFER?

Spune de ce: <Message id="chamferDistanceTooLarge" /> când o distanță trece de capătul liniei ei, <Message id="linesParallel" /> pentru linii paralele și <Message id="chamferRequiresLines" /> pentru un arc sau un cerc. Cu ambele distanțe 0 face un colț, nu o teșitură.

### Cum teșesc toate colțurile unui dreptunghi?

Un dreptunghi este o polilinie: alegeți <Keyword id="Polyline" /> și selectați-l, iar fiecare colț este teșit cu distanțele curente.
