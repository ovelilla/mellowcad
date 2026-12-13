---
title: "Exercițiu AutoCAD de izometrie: piesă în trepte"
metaTitle: "Exercițiu AutoCAD izometric: piesă în trepte"
description: "Desenați în AutoCAD o piesă în trepte în izometrie, cu LINE și coordonate polare pe axele de 30°, 90° și 150°, apoi cotați-o. Gratuit, pas cu pas, online."
figure: "Piesă în trepte în izometrie, lungă de 60, adâncă de 40 și înaltă de 40, cu dimensiunile cotate de-a lungul muchiilor."
sourceHash: "c1039d3b5e97"
---

Desenați această piesă în trepte în izometrie, în milimetri: lungă de 60, adâncă de 40 și înaltă de 40, cu o treaptă adâncă de 20 și înaltă de 20 pe partea din față. Fiecare muchie urmează una dintre axele izometrice: 30° și 210° pentru lungime, 150° și 330° pentru adâncime, 90° și 270° pentru înălțime. MellowCAD nu are încă desenarea izometrică a AutoCAD-ului, cu fixarea izometrică și cercurile izometrice, așa că muchiile sunt linii tastate în coordonate polare, o lungime și un unghi.

## Steps

### Desenați fața treptei [#front]

Pe stratul „Contur”, comanda <Command id="LINE" /> de la `0,0`, colțul din față jos: `60<30`, `20<90`, `60<210`, apoi <Keyword command="LINE" id="Close" />.

### Desenați fața laterală [#side]

Din nou de la `0,0`, fața din stânga: `40<150`, `40<90`, `20<330`, `20<270` și `20<330`. Enter încheie linia pe muchia din față a treptei.

### Desenați partea de sus [#top]

Restul pornește din colțuri deja desenate: tastați `_END`, fixarea pe obiect Capăt pentru un singur punct, și selectați colțul. Din colțul din dreapta sus al feței treptei: `20<150`, `20<90`, `20<150` și `60<210`. Apoi două linii de `60<210`, de la baza contratreptei și din vârful ei.

### Cotați desenul [#dimensions]

Pe stratul „Cote”, comanda <Command id="DIMALIGNED" /> de-a lungul muchiilor, fiecare cotă plasată lângă muchia ei: 60 și 40 jos, 40 în sus pe stânga, 20 în sus pe dreapta.
