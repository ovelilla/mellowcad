---
title: "Comanda AREA în AutoCAD: calculul ariei și al perimetrului"
metaTitle: "AREA (AA) în AutoCAD: calculul ariei"
description: "Comanda AREA (AA) din AutoCAD: aria și perimetrul unor puncte sau ale unui obiect, și un total cu adunarea și scăderea ariilor. Încercați-o gratuit."
figure: "O placă de 100 pe 60 cu o gaură de rază 18: AREA adună aria plăcii, scade aria găurii și scrie ce rămâne."
sourceHash: "2ca9bb942d1e"
---

Comanda AREA măsoară aria și perimetrul unei forme închise, fie una pe care o conturați prin colțurile ei, fie un obiect pe care îl selectați. Dați primul colț, apoi pe următoarele: de la al doilea, forma închisă prin cursor se umple cu verde translucid, așa cum o umbrește AutoCAD. Enter sau <Keyword id="Total" /> scrie `Area = …, Perimeter = …` în linia de comandă și încheie; Enter înainte de al treilea colț este refuzat. Cu Add area și Subtract area ține un total pe mai multe forme. Numerele se scriu cu precizia desenului, iar ultima arie măsurată se poate citi din nou tastând `'AREA`.

## Options

### Object

Valoarea implicită a primei solicitări, deci Enter o alege: selectați un cerc, o elipsă, o polilinie sau o curbă spline închisă, o hașură sau o regiune, iar AREA scrie aria cu perimetrul, sau circumferința unui cerc. O polilinie, o curbă spline sau un arc de elipsă deschis se închide cu o linie dreaptă de la un capăt la celălalt, iar AREA scrie lungimea. O linie sau un text nu are arie: <Message id="objectHasNoArea" />, și întreabă din nou.

### Add

Pornește un total: fiecare arie măsurată după aceea, prin colțuri sau cu <Keyword id="Object" />, se adună, iar AREA o scrie împreună cu totalul. Enter încheie obiectele sau colțurile și întreabă din nou, până când Enter la prima solicitare încheie comanda.

### Subtract

La fel, dar scade fiecare arie din total: placa, apoi găurile ei.

### Undo

Anulează ultimul colț dat.

### Total

Scrie aria și perimetrul colțurilor date și încheie.

## Missing

MEASUREGEOM, instrumentele „Măsurare” din panglică, cu Radius, Angle, Volume și Quick: aici butoanele „Distanță” și „Arie” din panglică rulează DIST și AREA. Opțiunile Arc și Length la punctul următor al comenzii AREA. Colțurile din afara planului UCS-ului curent se măsoară în plan, unde AutoCAD le măsoară în 3D, iar mesajul `Object not parallel with UCS.` al AutoCAD-ului, pentru un obiect înclinat față de UCS, nu este afișat.

## Questions

### Care este aliasul comenzii AREA în AutoCAD?

`AA`, apoi Enter sau Spațiu. Funcționează și numele complet, și `_AREA` în orice limbă a AutoCAD-ului.

### Cum aflu aria unei polilinii sau a unei hașuri?

Rulați AREA, apăsați Enter pentru a alege <Keyword id="Object" /> și selectați polilinia închisă sau hașura: aria și perimetrul se scriu în linia de comandă. Aria unei hașuri nu include insulele ei.

### Cum scad o arie în AutoCAD?

Alegeți <Keyword id="Add" /> și apoi <Keyword id="Object" />, selectați forma exterioară și apăsați Enter; apoi alegeți <Keyword id="Subtract" />, <Keyword id="Object" /> și selectați fiecare gaură. AREA scrie după fiecare totalul rămas; de două ori Enter încheie.

### Cum obțin aria în metri pătrați?

AREA scrie unități de desen la pătrat. Dacă desenați în milimetri, împărțiți la 1.000.000: 6.000.000 înseamnă 6 m². În centimetri, la 10.000.

### De ce AREA spune că obiectul nu are arie?

Doar formele și curbele închise au: liniile, arcele singure, textele și cotele nu au. Selectați o polilinie închisă, un cerc sau o hașură, sau uniți mai întâi liniile într-o polilinie cu <Command id="JOIN" />; ori conturați forma prin colțurile ei.
