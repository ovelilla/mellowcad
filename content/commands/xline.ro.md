---
title: "Comanda XLINE în AutoCAD: linie de construcție"
metaTitle: "XLINE (XL) în AutoCAD: linie de construcție"
description: "Comanda XLINE (XL) din AutoCAD: linii de construcție infinite, prin două puncte, orizontale, verticale, înclinate, bisectoare, paralele. Încercați-o gratuit."
figure: "Linii de construcție printr-un punct, una orizontală și bisectoarea unghiului dintre două linii, fiecare traversând întreaga vedere."
sourceHash: "5b81d2c75993"
---

Comanda XLINE trasează linii de construcție: linii de lungime infinită, care traversează toată vederea oricât ați face panoramare sau zoom, pentru a așeza un desen înainte de liniile adevărate. Indicați un punct, apoi un punct de trecere: linia de construcție trece prin amândouă, iar fiecare punct următor face încă una prin primul, până când Enter încheie comanda. Un punct de trecere peste primul punct este refuzat cu <Message id="invalid" />. Fiecare linie de construcție stă pe stratul curent, cu culoarea, tipul de linie și grosimea de linie curente.

O linie de construcție nu are capete: ZOOM Extents o lasă deoparte când încadrează desenul, ca în AutoCAD. Fixarea Mijloc găsește punctul prin care a fost trasată, Cel mai apropiat punct, Perpendiculară și Punct de intersecție funcționează de-a lungul ei, iar <Command id="TRIM" /> sau <Command id="BREAK" /> o transformă într-o semidreaptă sau în două, așa cum liniile de construcție devin linii ale desenului. <Command id="RAY" /> trasează jumătatea ei care pornește dintr-un punct.

## Options

### Hor

Linii de construcție orizontale, de-a lungul axei X a UCS-ului, fiecare printr-un punct pe care îl dați, până la Enter.

### Ver

Linii de construcție verticale, de-a lungul axei Y a UCS-ului, fiecare printr-un punct pe care îl dați.

### Ang

Linii de construcție înclinate: tastați unghiul sau dați două puncte, apoi punctele de trecere. Enter la unghi ia 0. <Keyword id="Reference" /> măsoară unghiul față de o linie pe care o selectați, o linie, o linie de construcție sau o semidreaptă, în sens trigonometric: orice altceva este refuzat cu <Message id="noUsableObjectSelected" />.

### Bisect

Linia de construcție care împarte un unghi în două: dați vârful lui, un punct pe prima latură, apoi un punct pe a doua latură, iar bisectoarea trece prin vârf. Fiecare punct următor pe a doua latură face încă o bisectoare cu aceeași primă latură.

### Offset

Linii de construcție paralele cu un obiect liniar, o linie, o linie de construcție sau o semidreaptă: dați distanța, selectați obiectul și indicați partea, iar și iar, până la Enter. <Keyword id="Through" /> le face să treacă în schimb fiecare printr-un punct pe care îl dați. Distanța este cea pe care o ține minte <Command id="OFFSET" /> și pe care o propune data următoare.

## Missing

LENGTHEN și JOIN pe o linie de construcție nu sunt încă verificate față de AutoCAD, nici meniurile manipulatoarelor ei.

## Questions

### Care este aliasul comenzii XLINE în AutoCAD?

`XL`, apoi Enter sau tasta Spațiu. Pe panglica AutoCAD-ului se numește Construction Line, în panoul Draw extins; aici este printre instrumentele panoului „Desenare”, lângă „Semidreaptă”.

### Cum desenez o linie de construcție orizontală sau verticală?

Rulați XLINE, tastați `H` pentru Hor sau `V` pentru Ver și indicați punctele prin care trece. Orizontala și verticala sunt cele ale UCS-ului curent.

### Cum retez o linie de construcție?

Cu <Command id="TRIM" />, ca pe orice linie: tăiată pe o parte, o linie de construcție devine o semidreaptă; tăiată pe ambele, o linie. Același lucru se întâmplă cu <Command id="BREAK" />.

### De ce ZOOM Extents ignoră liniile mele de construcție?

O linie de construcție nu are margini: merge la infinit în ambele sensuri. AutoCAD lasă liniile de construcție și semidreptele în afara zonei pe care o încadrează Extents, și la fel face MellowCAD.

### Care este diferența dintre XLINE și RAY?

O linie de construcție merge la infinit în ambele sensuri; o semidreaptă, <Command id="RAY" />, pornește dintr-un punct și merge într-un singur sens.
