---
title: "Comanda DIMALIGNED în AutoCAD: cotă aliniată"
metaTitle: "DIMALIGNED (DAL) în AutoCAD: cotă aliniată"
description: "Cum cotează comanda DIMALIGNED (DAL) din AutoCAD o latură înclinată: două origini sau un obiect, apoi o linie paralelă cu ele. Încercați-o gratuit în browser."
figure: "Latura înclinată a unui triunghi cotată pe lungimea ei: cele două capete, apoi locul liniei de cotă."
sourceHash: "243f7657ed7d"
---

Comanda DIMALIGNED (cotă aliniată) măsoară distanța reală dintre două puncte: linia de cotă este paralelă cu linia care trece prin ele, sub orice unghi, acolo unde <Command id="DIMLINEAR" /> măsoară doar pe X sau pe Y. Solicitările ei sunt cele ale lui <Command id="DIMLINEAR" />: originea primei și a celei de-a doua linii ajutătoare, sau Enter și un clic pe o linie, un arc sau un segment de polilinie pentru cele două capete ale lor, apoi locul liniei de cotă, de o parte sau de cealaltă. Un cerc ales dă diametrul lui prin punctul în care ați făcut clic. Linia de comandă afișează valoarea măsurată, iar comanda se încheie.

## Options

### Text

Cere textul de scris în locul valorii măsurate, pe care o propune ca valoare implicită: Enter păstrează valoarea măsurată. În ce tastați, `<>` ține locul valorii măsurate.

### Angle

Cere unghiul textului, care este apoi desenat sub acel unghi în loc de de-a lungul liniei de cotă. 0 îl readuce de-a lungul liniei.

## Missing

Textul multilinie: textul unei cote este pe un singur rând, stabilit cu <Keyword id="Text" /> la linia de comandă, niciodată în editorul de text. Cu un unghi dat prin <Keyword id="Angle" />, AutoCAD centrează textul pe linia de cotă; aici rămâne deasupra ei, ca fără unghi. O cotă nu este asociativă: nu urmează obiectul pe care îl măsoară.

## Questions

### Care este aliasul comenzii DIMALIGNED în AutoCAD?

`DAL` sau `DIMALI`, apoi Enter sau tasta Spațiu. Merge și numele întreg, iar `_DIMALIGNED` în orice limbă a AutoCAD-ului.

### Care este diferența dintre DIMLINEAR și DIMALIGNED?

Pe o latură înclinată, <Command id="DIMLINEAR" /> dă lățimea sau înălțimea ei, pentru că linia ei de cotă este orizontală sau verticală; DIMALIGNED dă lungimea ei, cu linia paralelă cu latura. Pe o latură de-a lungul lui X sau Y, amândouă dau același număr.

### Cum cotez o linie înclinată în AutoCAD?

Cu DIMALIGNED: apăsați Enter la prima solicitare, alegeți linia și așezați cota de partea pe care o doriți. Sau alegeți cele două capete ale ei, cu fixarea pe obiect Capăt, ca originile să fie exacte.

### Cum scriu propriul text pe o cotă?

Alegeți <Keyword id="Text" /> înainte de a o așeza și tastați textul: `<>` ține locul valorii măsurate, așa că `<> mm` o scrie urmată de unitate, iar Enter fără nimic tastat păstrează doar valoarea măsurată. După ce a fost așezată, rândul „Text de înlocuire” din paleta „Proprietăți” o schimbă.
