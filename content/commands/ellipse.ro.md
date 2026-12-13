---
title: "Comanda ELLIPSE în AutoCAD: desenarea elipsei"
metaTitle: "ELLIPSE (EL) în AutoCAD: elipsă"
description: "Cum funcționează comanda ELLIPSE (EL) din AutoCAD: o axă și cealaltă semiaxă, din Center, Rotation, un Arc de elipsă. Încercați-o gratuit în browser."
figure: "O elipsă prin cele două capete ale unei axe, una din Center și o jumătate de Arc de elipsă, de la 0 la 180 de grade."
sourceHash: "2ee0d1b3a8a4"
---

Comanda ELLIPSE (elipsă) desenează o elipsă din cele două capete ale unei axe, apoi distanța de la mijlocul ei până la capătul celeilalte axe: jumătate din lungimea celeilalte axe. Oricare axă poate fi cea mai lungă. Este o elipsă adevărată, ca a AutoCAD-ului, nu o polilinie, așa că fixările Centru, Cadran și Cel mai apropiat punct o prind, iar manipulatorii ei o mută și stabilesc fiecare semiaxă. În timp ce dați al doilea capăt, o linie întreruptă de culoarea chihlimbarului pornește de la primul; la distanță, elipsa urmează cursorul. Elipsa este creată pe stratul curent, cu proprietățile curente în momentul în care este fixată.

## Options

### Arc

Desenează un arc de elipsă: aceleași solicitări ca pentru o elipsă, apoi un unghi de început și un unghi de sfârșit, în sens trigonometric de la capătul primei axe pe care ați dat-o.

### Center

Pornește din centru: apoi capătul unei axe, apoi distanța până la cealaltă.

### Rotation

În locul distanței: unghiul cu care elipsa este rotită în jurul primei axe, ca un cerc privit sub acel unghi. 0 desenează un cerc; un unghi aflat la cel mult 0,6 grade de 90 este refuzat cu <Message id="invalid" />.

### Parameter

Într-un arc, în locul unghiului de început sau de sfârșit: unghiul pe cercul din care este desenată elipsa, parametrul AutoCAD-ului. <Keyword id="Angle" /> revine la unghiuri.

### Included angle

Într-un arc, în locul unghiului de sfârșit: cât de mult se întinde de la început. Enter acceptă 180, jumătate din elipsă.

## Missing

Isocircle, oferită de AutoCAD doar cu stilul de fixare izometric, care nu există aici. PELLIPSE 1, o elipsă desenată ca polilinie. Hașurarea sau cotarea unei elipse și fixările Punct de intersecție, Tangentă și Perpendiculară pe ea. Manipulatorii în formă de săgeată de la capetele unui arc de elipsă, desenați aici pătrați, și tastarea unei lungimi sau a unui unghi cât timp un manipulator este activ. Un punct cu Z la distanță este măsurat în plan, unde AutoCAD îl măsoară în spațiu.

## Questions

### Care este aliasul comenzii ELLIPSE în AutoCAD?

`EL`, apoi Enter sau tasta Spațiu. Merge și numele întreg, iar `_ELLIPSE` în orice limbă a AutoCAD-ului.

### Cum desenez o jumătate de elipsă în AutoCAD?

Alegeți <Keyword id="Arc" />, dați axa și distanța, apoi un unghi de început de `0` și un unghi de sfârșit de `180`. Sau apăsați Enter la <Keyword id="Included angle" />, care se întinde implicit pe 180.

### Cum desenez o elipsă din centrul ei?

Alegeți <Keyword id="Center" />, dați centrul, apoi capătul unei axe, apoi distanța de la centru până la capătul celeilalte: cele două semiaxe ale elipsei.

### Cum desenez un cerc izometric în AutoCAD?

AutoCAD îl desenează cu Isocircle din ELLIPSE, după ce stilul de fixare este izometric. Niciuna dintre ele nu există încă în MellowCAD.
