---
title: "Exercițiu AutoCAD 2D: arbore în trepte"
metaTitle: "Exercițiu desen tehnic AutoCAD: arbore în trepte"
description: "Desenați în AutoCAD un arbore în trepte: jumătatea conturului ca polilinie, teșită și oglindită față de axă, cu lungimile cotate în lanț. Gratuit, pas cu pas."
figure: "Arbore în trepte în vedere laterală, lung de 150, cu lungimile cotate în lanț."
sourceHash: "8c649e73bc55"
---

Desenați acest arbore în trepte în vedere laterală, în milimetri: lung de 150, cu diametrele Ø30, Ø40 și Ø30 pe lungimile 40, 60 și 50 și ambele capete teșite 2 × 2. Desenați jumătatea de deasupra axei ca o singură polilinie, teșiți-o și oglindiți-o; apoi muchiile transversale vizibile, axa și lungimile. Diametrele sunt cele date aici.

## Steps

### Desenați jumătatea de sus [#half]

Pe stratul „Contur”, o singură polilinie cu <Command id="PLINE" /> de la `0,0`: în sus `0,15`, orizontal `40,0`, în sus `0,5`, orizontal `60,0`, în jos `0,-5`, orizontal `50,0` și în jos `0,-15`, înapoi pe axă. Enter o încheie.

### Teșiți capetele [#chamfers]

Comanda <Command id="CHAMFER" /> (teșire), apoi <Keyword command="CHAMFER" id="Distance" />: `2`, iar Enter acceptă `2` și pentru a doua distanță. <Keyword command="CHAMFER" id="Multiple" /> teșește un colț după altul fără a reporni comanda: selectați cele două segmente din colțul fiecărui capăt.

### Oglindiți jumătatea [#mirror]

Comanda <Command id="MIRROR" /> (oglindire): selectați polilinia, apăsați Enter, apoi linia de oglindire de la `0,0` la `150,0`, adică axa, și Enter pentru a păstra originalul.

### Desenați muchiile [#edges]

Cu <Command id="LINE" />, muchiile transversale vizibile, fiecare `0,30` în sus de la latura de jos: de la `2,-15` și `148,-15` la teșituri și de la `40,-15` și `100,-15` la umeri.

### Trasați axa [#axis]

Pe stratul „Axe”, axa: o linie de la `-8,0` până la `166,0` față de acesta.

### Cotați desenul [#dimensions]

Pe stratul „Cote”, comanda <Command id="DIMLINEAR" /> pentru prima lungime, 40, plasată dedesubt. Comanda <Command id="DIMCONTINUE" /> continuă de la a doua ei linie ajutătoare: `#100,-20`, apoi `#150,-15`, tastate față de origine cu #, și Enter de două ori pentru a o încheia. O ultimă <Command id="DIMLINEAR" /> dă lungimea totală, 150, mai jos.
