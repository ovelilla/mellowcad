---
title: "Exercițiu AutoCAD 2D: suport în L"
metaTitle: "Exercițiu AutoCAD pentru începători: suport în L"
description: "Desenați un suport în L în AutoCAD cu coordonate relative: conturul, o racordare, două găuri și cote cu bază comună, pas cu pas. Exersați gratuit online."
figure: "Suportul în L, 100 × 80, cotat de la colțul din stânga jos."
sourceHash: "5c7cd5d57c92"
---

Desenați acest suport, în milimetri: lung de 100, cu o talpă înaltă de 20 și un braț vertical lat de 30 și înalt de 80, colțul interior racordat cu raza 10, o gaură de Ø8 în talpă și una de Ø10 în braț, fiecare la mijlocul porțiunii ei. Conturul este o singură execuție a comenzii <Command id="LINE" />, fiecare punct tastat ca distanța față de cel anterior, iar toate cotele pornesc din colțul din stânga jos.

## Steps

### Desenați conturul [#outline]

Pe stratul „Contur”, comanda <Command id="LINE" /> de la `0,0`, apoi fiecare punct ca pas față de cel anterior: `100,0`, `0,20`, `-70,0`, `0,60` și `-30,0`. Opțiunea <Keyword command="LINE" id="Close" /> trasează ultima latură înapoi până la început și încheie comanda.

### Racordați colțul interior [#fillet]

Comanda <Command id="FILLET" /> (racordare): alegeți <Keyword command="FILLET" id="Radius" />, tastați `10`, apoi selectați cele două linii care se întâlnesc în colțul interior, latura de sus a tălpii și latura brațului.

### Desenați găurile [#holes]

Două cercuri cu <Command id="CIRCLE" />, fiecare prin <Keyword command="CIRCLE" id="Diameter" />: `8` în `80,10`, în talpă, și `10` în `15,65`, în braț.

### Cotați desenul [#dimensions]

Pe stratul „Cote”, comanda <Command id="DIMLINEAR" /> de la `0,0` până la gaura din talpă, `80,10`, plasată dedesubt: 80. Comanda <Command id="DIMBASELINE" /> continuă de la aceeași primă linie ajutătoare: tastați capătul din dreapta, `#100,0`, unde # măsoară de la origine, apoi Enter de două ori pentru a o încheia. La fel pe latura din stânga, până la gaura de sus și apoi până în vârf, `#0,80`. Comanda <Command id="DIMRADIUS" /> pe racordare și <Command id="DIMDIAMETER" /> pe fiecare gaură încheie desenul.
