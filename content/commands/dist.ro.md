---
title: "Comanda DIST în AutoCAD: măsurarea distanței"
metaTitle: "DIST (DI) în AutoCAD: măsurarea distanței"
description: "Comanda DIST (DI) din AutoCAD: distanța dintre două puncte cu unghiurile și diferențele pe X, Y, Z, sau lungimea unui șir de puncte. Încercați-o gratuit."
figure: "DIST pe diagonala unei plăci de 100 pe 60: distanța, unghiul în planul XY și diferențele."
sourceHash: "43624d8b3d78"
---

Comanda DIST (distanță) măsoară distanța dintre două puncte. Indicați, prindeți cu o fixare pe obiect sau tastați primul și al doilea punct, iar ea scrie la linia de comandă distanța, unghiul în planul XY și unghiul față de acesta, precum și diferențele pe X, Y și Z, apoi se încheie. Fiecare punct este măsurat acolo unde se află, cu Z-ul lui, așa că distanța este cea reală în spațiu. Enter la primul punct pornește de la ultimul punct dat, iar la al doilea măsoară înapoi până la primul. Numerele urmează precizia desenului, iar unghiurile AUPREC.

## Options

### Multiple

<Keyword id="Multiple" /> puncte, la a doua solicitare: un șir de puncte în loc de un singur interval, distanța de până atunci scrisă înaintea fiecărui punct următor și afișată deasupra cursorului, până la Enter sau <Keyword id="Total" />.

### Arc

Măsoară în schimb de-a lungul unor arce, cu opțiunile de arc ale lui PLINE: <Keyword id="Angle" />, <Keyword id="Center" />, <Keyword id="Close" />, <Keyword id="Direction" />, <Keyword id="Line" />, <Keyword id="Radius" />, <Keyword id="Second pt" />, <Keyword id="Undo" />. Lungimea fiecărui arc se adaugă la șir.

### Close

Revine la primul punct, adaugă acest ultim interval, scrie totalul și se încheie.

### Length

Adaugă un interval de lungimea pe care o tastați, în prelungirea ultimului.

### Undo

Retrage ultimul punct din șir.

### Total

Scrie totalul șirului și se încheie; Enter face același lucru.

## Missing

MEASUREGEOM, instrumentele „Măsurare” din panglică, care pun solicitările lui DIST într-o buclă cu Radius, Angle, Area, Volume și Quick: aici butonul „Distanță” din panglică rulează DIST. La <Keyword id="Center" /> din opțiunea Arc, unghiul la centru este citit în grade, unde AutoCAD 2027 citește acolo un număr ca o distanță în direcția cursorului.

## Questions

### Care este aliasul comenzii DIST în AutoCAD?

`DI`, apoi Enter sau tasta Spațiu. Merge și numele întreg, iar `_DIST` în orice limbă a AutoCAD-ului.

### Cum măsor o distanță în AutoCAD?

Tastați `DI`, apoi indicați cele două puncte, cu fixări pe obiect ca să ajungeți exact pe capetele sau centrele obiectelor. Distanța este scrisă la linia de comandă cu unghiul și diferențele.

### Cum măsor lungimea totală a mai multor segmente?

La al doilea punct alegeți <Keyword id="Multiple" /> puncte și continuați să indicați: distanța de până atunci apare la fiecare punct, iar Enter scrie totalul.

### Cum măsor o distanță în 3D?

Dați punctele cu Z-ul lor sau prindeți obiecte la înălțimea lor: DIST măsoară distanța reală în spațiu și scrie unghiul față de planul XY și diferența pe Z.

### De ce DIST afișează mai puține zecimale decât îmi trebuie?

Scrie lungimile cu precizia desenului, două zecimale într-un desen nou aici. Setați mai multe în <Command id="UNITS" />, până la opt.
