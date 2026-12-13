---
title: "Comanda DIMRADIUS în AutoCAD: cotă de rază"
metaTitle: "DIMRADIUS (DRA) în AutoCAD: cotă de rază"
description: "Cum cotează comanda DIMRADIUS (DRA) din AutoCAD un cerc, un arc sau o racordare: alegeți curba și așezați textul R înăuntru sau în afară. Încercați-o gratuit."
figure: "Colțul rotunjit al unei plăci cotat în afară și gaura ei înăuntru: fiecare curbă aleasă, apoi textul așezat."
sourceHash: "6b1cdea584be"
---

Comanda DIMRADIUS (cotă de rază) cotează raza unui cerc, a unui arc sau a unui segment în arc al unei polilinii. Alegeți curba, iar linia de comandă afișează imediat valoarea măsurată; apoi așezați cota, iar comanda se încheie. Ca în AutoCAD, textul ei este raza precedată de R, pe o linie de-a lungul unei raze care se termină cu o săgeată pe curbă, înăuntrul sau în afara curbei, după cum o așezați. În afară, linia continuă peste curbă până la centru, cum o desenează ISO-25.

## Options

### Text

Cere textul de scris în locul valorii măsurate, pe care o propune ca valoare implicită: Enter păstrează valoarea măsurată. În ce tastați, `<>` ține locul valorii măsurate cu R-ul ei, așa că `<> TYP` scrie `R10 TYP` pentru o rază de 10.

### Angle

Cere unghiul textului, care este apoi desenat sub acel unghi, cu mijlocul pe linie, iar linia se oprește la el. 0 îl readuce de-a lungul liniei.

## Missing

Textul multilinie: textul unei cote este pe un singur rând, stabilit cu <Keyword id="Text" /> la linia de comandă, niciodată în editorul de text. Pe un arc, săgeata rămâne între capetele lui, unde AutoCAD desenează o linie ajutătoare a arcului până la o cotă așezată dincolo de ele. O curbă din interiorul unei referințe de bloc nu poate fi aleasă. Liniile de axă ale stilului (o mărime negativă a marcajului de centru) nu sunt desenate, iar setările lui pentru textul din afara curbei nu sunt oferite: textul urmează întotdeauna linia, fără segment orizontal de sprijin, cum o desenează ISO-25. O cotă nu este asociativă: nu urmează curba pe care o măsoară.

## Questions

### Care este aliasul comenzii DIMRADIUS în AutoCAD?

`DRA` sau `DIMRAD`, apoi Enter sau tasta Spațiu. Merge și numele întreg, iar `_DIMRADIUS` în orice limbă a AutoCAD-ului.

### Cum cotez o racordare sau un colț rotunjit?

Alegeți rotunjirea: o racordare este un arc sau un segment în arc al unei polilinii, ca la colțurile pe care <Command id="RECTANG" /> le rotunjește cu opțiunea <Keyword command="RECTANG" id="Fillet" />, iar DIMRADIUS le acceptă pe amândouă.

### De ce nu pot selecta obiectul de cotat?

DIMRADIUS acceptă un cerc, un arc sau un segment în arc al unei polilinii, chiar și pe un strat blocat. Orice altceva, inclusiv o elipsă, primește <Message id="notCircleOrArc" />, iar întrebarea se repetă; o curbă din interiorul unei referințe de bloc nu poate fi aleasă încă.

### Cum adaug TYP la o cotă de rază?

Alegeți <Keyword id="Text" /> înainte de a o așeza și tastați `<> TYP`: `<>` este valoarea măsurată cu R-ul ei, așa că pe cotă scrie `R10 TYP`. După ce a fost așezată, rândul „Text de înlocuire” din paleta „Proprietăți” o schimbă.
