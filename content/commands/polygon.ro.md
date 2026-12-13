---
title: "Comanda POLYGON în AutoCAD: desenarea unui poligon regulat"
metaTitle: "POLYGON (POL) în AutoCAD: poligon regulat"
description: "Cum desenează comanda POLYGON (POL) din AutoCAD un poligon regulat: laturile, centrul, Inscribed sau Circumscribed ori Edge. Încercați-o gratuit în browser."
figure: "Două cercuri cu raza 30, un hexagon înscris în unul și circumscris celuilalt și un pentagon desenat cu Edge."
sourceHash: "90e1cc9a53c4"
---

Comanda POLYGON (poligon) desenează un poligon regulat, cu toate laturile și unghiurile egale, ca o singură polilinie închisă. Cere numărul de laturi, de la 3 la 1.024, apoi centrul și dacă poligonul este înscris într-un cerc sau circumscris lui, apoi raza acelui cerc. Sau îl construiește pe una dintre laturi cu <Keyword id="Edge" />. Numărul de laturi și alegerea dintre <Keyword id="Inscribed" /> și <Keyword id="Circumscribed" /> devin valorile implicite ale următoarei comenzi POLYGON, în același desen. O rază tastată ca număr desenează latura de jos orizontală; una dată ca punct, indicat sau tastat, stabilește atât mărimea, cât și rotirea poligonului. Cât timp dați raza, poligonul urmărește cursorul, cu o linie întreruptă de culoarea chihlimbarului din centru.

## Options

### Edge

În locul centrului: dați cele două capete ale unei laturi, iar poligonul se construiește de la ea în sens trigonometric.

### Inscribed

Vârfurile se află pe cerc: raza merge de la centru la un vârf. Valoarea implicită.

### Circumscribed

Laturile ating cercul la mijlocul lor: raza merge de la centru la mijlocul unei laturi.

## Missing

Fixarea la grilă rotită: o rază tastată ca număr desenează întotdeauna latura de jos paralelă cu UCS-ul, pe când AutoCAD o rotește cu unghiul fixării, SNAPANG.

## Questions

### Care este aliasul comenzii POLYGON în AutoCAD?

`POL`, apoi Enter sau tasta Spațiu. Merge și numele întreg, precum și `_POLYGON` în orice limbă a AutoCAD-ului.

### Cum desenez un hexagon în AutoCAD?

Rulați POLYGON, tastați `6` pentru laturi, dați centrul, alegeți <Keyword id="Inscribed" /> sau <Keyword id="Circumscribed" /> și tastați raza. Măsurat între laturile opuse, un hexagon circumscris are de două ori raza pe care o tastați.

### Care este diferența dintre înscris și circumscris?

Cu <Keyword id="Inscribed" />, colțurile poligonului ating cercul, deci poligonul încape în cerc. Cu <Keyword id="Circumscribed" />, laturile lui ating cercul, deci cercul încape în poligon. La aceeași rază, poligonul circumscris este cel mai mare.

### Cum desenez un poligon cu o lungime dată a laturii?

Alegeți <Keyword id="Edge" /> și dați cele două capete ale unei laturi: `0,0`, apoi lungimea tastată relativ la el, ca `40,0`. Celelalte laturi urmează, în sens trigonometric.
