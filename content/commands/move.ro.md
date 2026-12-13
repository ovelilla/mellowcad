---
title: "Comanda MOVE în AutoCAD: mutarea obiectelor"
metaTitle: "MOVE (M) în AutoCAD: mutarea obiectelor"
description: "Cum funcționează comanda MOVE (M) din AutoCAD: selecție, punct de bază și al doilea punct, sau o deplasare tastată ca X,Y,Z. Încercați-o gratuit în browser."
figure: "Un cerc mutat cu 50 spre dreapta: selectat, cu centrul ca punct de bază și al doilea punct tastat."
sourceHash: "753ca38448bf"
---

Comanda MOVE (mutare) duce obiectele selectate dintr-un loc în altul: selectați-le, dați un punct de bază, apoi un al doilea punct, iar ele se mută cu distanța și în direcția de la primul la al doilea. Nimic altceva nu se schimbă la ele. Ca în AutoCAD, obiectele selectate înainte de comandă sunt cele pe care le mută, un punct poate fi indicat, fixat pe obiect sau tastat, iar cât timp alegeți al doilea punct, setul urmează cursorul, cu o linie de la punctul de bază. Mutarea este un singur pas, pe care Anulare îl anulează.

## Options

### Displacement

Aleasă la solicitarea punctului de bază, sau cu Enter acolo, fiind valoarea ei implicită: cere mutarea ca vector, `10,5` mutând cu 10 pe X și cu 5 pe Y, valoarea implicită fiind ultima folosită de MOVE în acel desen. La al doilea punct, Enter face același lucru cu punctul de bază: coordonatele lui sunt mutarea.

## Missing

Două dintre modurile de selecție ale AutoCAD-ului la solicitarea de obiecte, Group și Multiple, și selectarea fețelor, muchiilor sau vârfurilor unui solid cu Ctrl ca să-i schimbați forma. Cât timp setul urmează cursorul, are culoarea fiecărui obiect, dar nu și tipul de linie sau grosimea de linie, iar obiectele unei referințe de bloc au toate culoarea referinței.

## Questions

### Care este aliasul comenzii MOVE în AutoCAD?

`M`, apoi Enter sau tasta Spațiu. Funcționează și numele întreg, iar `_MOVE` în orice limbă a AutoCAD-ului.

### Cum mut un obiect la o distanță dată?

Dați punctul de bază, apoi tastați mutarea ca al doilea punct: `50,0` mută cu 50 pe X. Cu introducerea dinamică activată, cum este la pornire, un punct de după primul este relativ la acesta, așa că istoricul îl scrie `@50,0`. Sau îndreptați cursorul în direcția dorită, cu modul ortogonal sau cu urmărirea polară, și tastați doar distanța.

### Cum mut obiecte în sus în 3D?

Dați mutării un Z: `0,0,5` ca al doilea punct, sau ca <Keyword id="Displacement" />, ridică setul cu 5. Un punct tastat fără Z se află la elevația curentă.

### Care este diferența dintre MOVE și STRETCH?

MOVE mută obiecte întregi. <Command id="STRETCH" /> mută doar capetele și vârfurile din interiorul ferestrei ei de intersectare și deformează obiectele cărora le aparțin.
