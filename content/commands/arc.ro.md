---
title: "Comanda ARC în AutoCAD: desenarea unui arc"
metaTitle: "ARC (A) în AutoCAD: arc prin 3 puncte"
description: "Comanda ARC (A) din AutoCAD, pas cu pas: trei puncte, început-centru-sfârșit sau centru-început-sfârșit, Ctrl pentru sens orar. Încercați-o gratuit."
figure: "Trei arce: prin trei puncte, de la un început în jurul unui centru (Center) până la un sfârșit, și de la un centru (Center), apoi începutul, apoi sfârșitul."
sourceHash: "af9b22e35456"
---

Comanda ARC desenează implicit un arc prin trei puncte: începutul lui, un punct prin care trece și sfârșitul lui. Sau desenează unul în jurul unui centru, de la un punct de început până la un sfârșit, așa cum îl rulează butoanele „Început, centru, sfârșit” și „Centru, început, sfârșit” din panglică. Ca în AutoCAD, un arc dat prin centrul său merge în sens invers acelor de ceasornic de la început, iar sfârșitul stabilește doar unde se oprește: nu trebuie să fie pe arc. Cât timp plasați punctele, arcul urmărește cursorul, cu o linie întreruptă portocalie de la început sau de la centru. Arcul stă în planul primului său punct. Un arc care nu se poate construi, trei puncte pe aceeași dreaptă sau un sfârșit peste început, afișează <Message id="invalid" /> și nu desenează nimic.

## Options

### Center

La prima solicitare: dați întâi centrul, apoi punctul de început și punctul de sfârșit. La a doua solicitare, după început: urmează centrul, apoi sfârșitul. La sfârșitul oricăreia, țineți apăsat Ctrl ca arcul să meargă în sensul acelor de ceasornic.

## Missing

Opțiunile care încheie un arc prin unghiul său, lungimea coardei, o direcție sau o rază în loc de un punct de sfârșit, și End la al doilea punct, care duce la ele; lipsesc și butoanele panglicii pentru aceste moduri. Continue: Enter la prima solicitare, care în AutoCAD desenează un arc tangent la ultima linie sau ultimul arc, aici încheie comanda ARC. Caseta unghiului la centru pe care introducerea dinamică o arată la sfârșitul unui mod cu centru.

## Questions

### Care este aliasul comenzii ARC în AutoCAD?

`A`, apoi Enter sau Spațiu. Funcționează și numele complet, și `_ARC` în orice limbă a AutoCAD-ului.

### Cum desenez un arc prin trei puncte în AutoCAD?

Rulați ARC și dați trei puncte: începutul, orice punct prin care trece arcul și sfârșitul. Acesta este modul implicit, fără nicio opțiune de ales.

### De ce arcul meu merge în sens greșit?

Un arc desenat prin centrul său merge în sens invers acelor de ceasornic de la început, ca în AutoCAD. Inversați începutul cu sfârșitul sau țineți apăsat Ctrl când dați punctul de sfârșit, ca să meargă în sensul acelor de ceasornic.

### Cum desenez un arc tangent la două linii?

Folosiți <Command id="FILLET" /> cu o rază: desenează arcul tangent la ambele linii și le retează până la el. Pentru un arc tangent la segmentul dinaintea lui, desenați-l într-o polilinie, cu opțiunea de arc a comenzii <Command id="PLINE" />.
