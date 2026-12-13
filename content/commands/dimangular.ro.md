---
title: "Comanda DIMANGULAR în AutoCAD: cotă unghiulară"
metaTitle: "DIMANGULAR (DAN) în AutoCAD: cotarea unghiurilor"
description: "Cum măsoară comanda DIMANGULAR (DAN) din AutoCAD unghiuri: două linii, un arc, un cerc sau trei puncte, apoi locul arcului. Încercați-o gratuit în browser."
figure: "Două linii care se întâlnesc la 30 de grade: fiecare linie aleasă, apoi arcul de cotă așezat între ele."
sourceHash: "840b14037eda"
---

Comanda DIMANGULAR (cotă unghiulară) cotează un unghi cu un arc drept linie de cotă. Ce alegeți întâi decide restul, ca în AutoCAD: o linie cere o a doua linie, inclusiv două segmente ale aceleiași polilinii; un arc este măsurat de la un capăt la altul în jurul centrului său; un cerc, de la punctul ales pe el până la un al doilea punct pe care îl dați; iar Enter cere în schimb vârful unghiului, apoi cele două capete ale lui. Apoi așezați arcul: locul în care îl puneți alege unghiul măsurat. Între două linii este acela dintre cele patru sectoare ale lor care îl conține; altfel unghiul sau, dincolo de laturile lui, unghiul concav de peste 180°. Linia de comandă afișează valoarea măsurată în grade, iar comanda se încheie.

## Options

### Text

Cere textul de scris în locul valorii măsurate, pe care o propune ca valoare implicită: Enter păstrează valoarea măsurată. În ce tastați, `<>` ține locul valorii măsurate.

### Angle

Cere unghiul textului, care este apoi desenat sub acel unghi în loc de de-a lungul arcului de cotă. 0 îl readuce de-a lungul arcului.

## Missing

Textul multilinie: textul unei cote este pe un singur rând, stabilit cu <Keyword id="Text" /> la linia de comandă. Quadrant, care fixează cota pe un singur sector, ca textul ei să poată ieși în afara lui. Alte unități de unghi decât gradele zecimale (DIMAUNIT). O cotă unghiulară nu poate fi continuată în lanț sau spațiată: <Command id="DIMCONTINUE" />, <Command id="DIMBASELINE" /> și <Command id="DIMSPACE" /> acceptă doar cote liniare și aliniate. O linie sau un arc din interiorul unei referințe de bloc nu pot fi alese. Între două linii, cota păstrează punctele în care arcul ei le-a întâlnit, nu liniile: mutată ulterior, arcul își păstrează liniile ajutătoare de acolo, unde AutoCAD măsoară din nou față de linii. O cotă nu este asociativă: nu urmează obiectele pe care le măsoară.

## Questions

### Care este aliasul comenzii DIMANGULAR în AutoCAD?

`DAN` sau `DIMANG`, apoi Enter sau tasta Spațiu. Merge și numele întreg, iar `_DIMANGULAR` în orice limbă a AutoCAD-ului.

### Cum cotez un unghi mai mare de 180 de grade?

Apăsați Enter la prima solicitare, dați vârful și cele două capete, apoi așezați arcul în afara unghiului dintre ele: măsoară unghiul concav, 360° minus celălalt. Un arc sau un cerc funcționează la fel. Între două linii, unghiul este întotdeauna sub 180°.

### Cum cotez unghiul unui arc?

Alegeți arcul la prima solicitare: centrul lui este vârful, iar capetele lui sunt originile liniilor ajutătoare, așa că următoarea întrebare este deja unde să așezați cota.

### De ce spune DIMANGULAR că liniile sunt paralele?

Două linii paralele, sau aceeași linie aleasă de două ori, nu formează un unghi: <Message id="dimLinesParallel" />, iar comanda se încheie.

### Cum schimb zecimalele unei cote unghiulare?

În stilul de cotare: <Command id="DIMSTYLE" /> (`D`) deschide „Manager stiluri de cotare”, unde precizia unghiulară din fila „Unități principale” le stabilește, 0 în ISO-25. Toate cotele unghiulare din acel stil o urmează.
