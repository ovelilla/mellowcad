---
title: "Comanda DIMDIAMETER în AutoCAD: cotă de diametru"
metaTitle: "DIMDIAMETER (DDI) în AutoCAD: cotă de diametru"
description: "Cum cotează comanda DIMDIAMETER (DDI) din AutoCAD un cerc sau un arc: îl alegeți, apoi așezați diametrul înăuntru sau în afară. Încercați-o gratuit în browser."
figure: "Un cerc mare cotat înăuntru și unul mic în afară: fiecare cerc ales, apoi textul așezat."
sourceHash: "76537f5f9854"
---

Comanda DIMDIAMETER (cotă de diametru) cotează diametrul unui cerc, al unui arc sau al unui segment în arc al unei polilinii, cu solicitările lui <Command id="DIMRADIUS" />: alegeți curba, iar linia de comandă afișează imediat valoarea măsurată; apoi așezați cota, iar comanda se încheie. Textul ei este diametrul precedat de semnul diametrului. Așezată în interiorul cercului, o linie merge de la text la o săgeată pe contur; așezată în afară, linia traversează cercul de la un capăt la altul al conturului, cu săgeata îndepărtată îndreptată înapoi spre interior de la un scurt prelungitor, cum o desenează ISO-25.

## Options

### Text

Cere textul de scris în locul valorii măsurate, pe care o propune ca valoare implicită: Enter păstrează valoarea măsurată. În ce tastați, `<>` ține locul valorii măsurate cu semnul ei, așa că `<> THRU` scrie diametrul urmat de THRU.

### Angle

Cere unghiul textului, care este apoi desenat sub acel unghi, cu mijlocul pe linie, iar linia se oprește la el. 0 îl readuce de-a lungul liniei.

## Missing

Textul multilinie: textul unei cote este pe un singur rând, stabilit cu <Keyword id="Text" /> la linia de comandă, niciodată în editorul de text. Semnul este desenat Ø, unde AutoCAD scrie ∅: fontul desenului nu are ∅. Pe un arc, săgețile rămân între capetele lui, unde AutoCAD desenează o linie ajutătoare a arcului. Ca la <Command id="DIMRADIUS" />, o curbă din interiorul unei referințe de bloc nu poate fi aleasă, liniile de axă ale stilului nu sunt desenate, iar setările lui pentru textul din afara curbei nu sunt oferite. O cotă nu este asociativă: nu urmează curba pe care o măsoară.

## Questions

### Care este aliasul comenzii DIMDIAMETER în AutoCAD?

`DDI` sau `DIMDIA`, apoi Enter sau tasta Spațiu. Merge și numele întreg, iar `_DIMDIAMETER` în orice limbă a AutoCAD-ului.

### Cum cotez o gaură mică?

Așezați textul în afara cercului: linia de cotă traversează atunci gaura cu câte o săgeată de fiecare parte, iar textul stă departe de ea. Înăuntru, textul are nevoie de loc în interiorul cercului.

### Poate DIMDIAMETER să coteze un arc?

Da: un arc sau un segment în arc al unei polilinii, ca pe un cerc, și raportează diametrul cercului arcului. Orice altceva primește <Message id="notCircleOrArc" />, iar întrebarea se repetă.

### Cum adaug THRU sau o notă la o cotă de diametru?

Alegeți <Keyword id="Text" /> înainte de a o așeza și tastați `<> THRU`: `<>` este valoarea măsurată cu semnul ei. După ce a fost așezată, rândul „Text de înlocuire” din paleta „Proprietăți” o schimbă.
