---
title: "Comanda DIMSPACE în AutoCAD: alinierea și spațierea cotelor"
metaTitle: "DIMSPACE în AutoCAD: spațierea cotelor"
description: "Cum uniformizează comanda DIMSPACE din AutoCAD distanța dintre cote sau le aliniază cu 0, cu spațierea Auto după înălțimea textului. Încercați-o gratuit."
before: "Latura de sus a unei plăci cotată în lanț cu trei cote, fiecare așezată la propria înălțime, cum au fost desenate."
figure: "DIMSPACE de la prima cotă, celelalte două selectate și spațierea 0: lanțul aliniat pe un singur rând."
sourceHash: "7ec7c0eb9883"
---

Comanda DIMSPACE (spațierea cotelor) ajustează spațiul dintre cotele liniare și aliniate paralele. Selectați cota de bază, care rămâne pe loc, apoi cotele de spațiat; Enter încheie selecția și cere spațierea. Linia fiecărei cote este apoi mutată, depărtându-se de bază în ordinea în care se află, la acea distanță de cea dinainte. O spațiere de 0 le aliniază pe toate pe linia bazei: un lanț decalat pe înălțime, așa cum a fost desenat, se citește ca unul singur. Singura ei schimbare este locul liniilor de cotă, într-un singur pas pe care <Command id="U" /> îl anulează.

Baza este aleasă, tastată ca punct sau luată cu `Last`; un obiect care nu este cotă primește <Message id="selectedObjectNotDimension" />, iar întrebarea se repetă. Un set selectat înainte de comandă este setul de spațiat. O cotă înclinată față de bază este numărată și lăsată pe loc, iar o spațiere negativă este refuzată cu <Message id="negativeSpacing" />.

## Options

### Auto

Valoarea implicită, Enter: o spațiere egală cu dublul înălțimii textului din stilul de cotare al bazei, înmulțită cu scara lui globală, ca șirul de cote să încapă cu propriul text.

## Missing

Cotele unghiulare, pe care DIMSPACE nu le spațiază încă. AutoCAD mută o cotă doar acolo unde este nevoie; aici fiecare cotă selectată este spațiată din nou.

## Questions

### Cum aliniez cotele în AutoCAD?

Rulați DIMSPACE, alegeți cota cu care trebuie să se alinieze celelalte, selectați-le, apăsați Enter și tastați `0`: fiecare linie de cotă trece pe linia bazei.

### Cum fac egală distanța dintre cote?

Rulați DIMSPACE, alegeți ca bază cota cea mai apropiată de obiect, selectați-le pe celelalte și apăsați Enter de două ori: <Keyword id="Auto" /> le spațiază la dublul înălțimii textului. Sau tastați distanța dorită, de exemplu `8`.

### Care este spațierea implicită a cotelor în AutoCAD?

<Keyword id="Auto" /> din DIMSPACE este dublul înălțimii textului din stilul de cotare. <Command id="DIMBASELINE" /> folosește în schimb spațierea cotelor cu bază comună din stil, 3,75 în ISO-25, pentru fiecare cotă pe care o adaugă.

### De ce DIMSPACE nu mută o cotă?

Spațiază doar cotele paralele cu baza: una sub alt unghi este numărată și lăsată pe loc. Cotele unghiulare nu sunt spațiate încă.
