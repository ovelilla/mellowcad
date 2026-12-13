---
title: "Comanda DIMLINEAR în AutoCAD: cotare liniară"
metaTitle: "DIMLINEAR (DLI) în AutoCAD: comanda de cotare"
description: "Cum cotează comanda DIMLINEAR (DLI) din AutoCAD: două origini sau un obiect, apoi linia de cotă, orizontală sau verticală. Încercați-o gratuit în browser."
figure: "Un dreptunghi cotat de două ori: latura de sus prin cele două colțuri, latura din dreapta prin Enter și un clic pe ea."
sourceHash: "711a0bfcb4de"
---

Comanda DIMLINEAR (cotă liniară) măsoară distanța dintre două puncte pe X sau pe Y și o desenează ca o cotă: două linii ajutătoare, o linie de cotă cu săgețile ei și valoarea măsurată deasupra. Dați originea primei și a celei de-a doua linii ajutătoare, apoi locul liniei de cotă, iar locul în care o așezați alege direcția, ca în AutoCAD: deasupra sau dedesubtul celor două puncte, măsoară orizontal, lângă ele, vertical. Apăsați în schimb Enter la prima solicitare și alegeți o linie, un arc, un segment de polilinie sau un cerc: cele două capete ale lui, sau diametrul cercului, sunt originile. Linia de comandă afișează apoi valoarea măsurată, iar comanda se încheie.

Cota este desenată în stilul de cotare curent, ISO-25 într-un desen nou: virgulă pentru zecimale și fără zerouri la final, cum le scriu desenele metrice ale AutoCAD-ului. <Command id="DIMHORIZONTAL" />, <Command id="DIMVERTICAL" /> și <Command id="DIMROTATED" />, doar tastate, sunt DIMLINEAR fixată pe o singură direcție.

## Options

### Text

Cere textul de scris în locul valorii măsurate, pe care o propune ca valoare implicită: Enter păstrează valoarea măsurată. În ce tastați, `<>` ține locul valorii măsurate, așa că `<> mm` o scrie urmată de unitate.

### Angle

Cere unghiul textului, care este apoi desenat sub acel unghi în loc de de-a lungul liniei de cotă. 0 îl readuce de-a lungul liniei.

### Horizontal

Măsoară pe X oriunde așezați linia de cotă, care rămâne orizontală; solicitarea oferă apoi doar <Keyword id="Text" /> și <Keyword id="Angle" />.

### Vertical

Măsoară pe Y oriunde așezați linia de cotă, care rămâne verticală.

### Rotated

Cere unghiul liniei de cotă, implicit `0`, și măsoară distanța dintre origini de-a lungul ei. Pe o latură înclinată, unghiul laturii dă lungimea ei, ca <Command id="DIMALIGNED" />.

## Missing

Textul multilinie: textul unei cote este pe un singur rând, stabilit cu <Keyword id="Text" /> la linia de comandă, niciodată în editorul de text. Cu un unghi dat prin <Keyword id="Angle" />, AutoCAD centrează textul pe linia de cotă; aici rămâne deasupra ei, ca fără unghi. O cotă nu este asociativă: nu urmează obiectul pe care îl măsoară.

## Questions

### Care este aliasul comenzii DIMLINEAR în AutoCAD?

`DLI` sau `DIMLIN`, apoi Enter sau tasta Spațiu. Merge și numele întreg, iar `_DIMLINEAR` în orice limbă a AutoCAD-ului.

### Care sunt comenzile de cotare din AutoCAD?

<Command id="DIMLINEAR" /> pentru distanțe orizontale și verticale, <Command id="DIMALIGNED" /> pentru o distanță de-a lungul unei laturi înclinate, <Command id="DIMRADIUS" /> și <Command id="DIMDIAMETER" /> pentru arce și cercuri, <Command id="DIMANGULAR" /> pentru unghiuri, <Command id="DIMCONTINUE" /> și <Command id="DIMBASELINE" /> pentru șiruri de cote, <Command id="DIMSPACE" /> pentru a le uniformiza spațierea și <Command id="DIMSTYLE" /> pentru aspectul lor. DIM din AutoCAD, care creează orice tip de cotă de la o singură solicitare, și QDIM, care cotează multe obiecte deodată, nu există încă în MellowCAD.

### De ce cota nu urmează obiectul când îl modific?

Cotele din MellowCAD nu sunt încă asociative, cum spune <Message id="nonAssociativeDimension" />: o cotă păstrează punctele care i-au fost date. Deformați-le împreună: prindeți capătul pe care îl mutați și originea cotei de acolo în aceeași fereastră de intersectare a comenzii <Command id="STRETCH" />, iar valoarea este calculată din nou; sau trageți manipulatorul originii în noul loc.

### Cum schimb mărimea textului și a săgeților cotelor?

În stilul de cotare, ca în AutoCAD: <Command id="DIMSTYLE" /> (`D`) deschide „Manager stiluri de cotare”. Acolo se stabilesc înălțimea textului, mărimea săgeților, scara globală și zecimalele stilului curent, iar toate cotele din acel stil le urmează.
