---
title: "Comanda SLICE în AutoCAD: tăierea solidelor 3D"
metaTitle: "SLICE (SL) în AutoCAD: tăierea solidelor 3D"
description: "Cum funcționează comanda SLICE (SL) din AutoCAD: solidele, planul prin două puncte, 3points, un obiect sau UCS-ul, apoi partea păstrată. Încercați-o gratuit."
figure: "Un cilindru tăiat prin axa lui cu două puncte, jumătatea de pe partea indicată fiind păstrată: văzut dinspre sud-est."
sourceHash: "17eb9edb0355"
---

Comanda SLICE (tăiere) taie solide 3D cu un plan și păstrează partea de pe o parte a lui sau ambele părți, ca două solide. Cere solidele de tăiat, până la Enter: ca în AutoCAD 2027, un set selectat înaintea ei este abandonat și cerut din nou, iar ce nu este solid este ignorat. Apoi planul: implicit dați două puncte, iar planul stă vertical prin ele, perpendicular pe planul XY al UCS-ului; opțiunile îl dau în alt mod. La sfârșit, un punct pe partea de păstrat sau Enter pentru a le păstra pe amândouă.

Fiecare solid din set este tăiat de același plan. Unul pe care planul îl ratează sau doar îl atinge pe o față, de-a lungul unei muchii sau într-un colț rămâne cum era, iar SLICE o spune. Un solid tăiat nu mai este un paralelipiped sau un cilindru și nu are istoric. Toată comanda este un singur pas de anulare. 3D-ul din MellowCAD este încă parțial: solidele 3D există, suprafețele și plasele nu.

## Options

### Object

Ia planul unui obiect pe care îl indicați: un cerc, o elipsă, un arc, o polilinie 2D sau o curbă spline plană, inclusiv un cerc înclinat. O linie sau solidul însuși nu are un plan propriu: afișează <Message id="unableToExtractPlane" /> și întreabă din nou. Enter încheie comanda.

### Surface

Cere o suprafață de-a lungul căreia să taie. MellowCAD nu are încă suprafețe, așa că la o indicare afișează <Message id="noSurfacesSelected" />, iar Enter încheie comanda.

### Zaxis

Cere un punct pe plan, apoi un punct pe axa lui Z, dreapta perpendiculară pe el. Cele două nu pot fi același punct.

### View

Planul paralel cu ecranul, printr-un punct pe care îl dați; Enter ia `0,0,0`.

### XY

Planul XY al UCS-ului, printr-un punct pe care îl dați: un punct la o anumită înălțime face acolo o tăietură orizontală. Enter ia originea UCS-ului.

### YZ

Planul YZ al UCS-ului, printr-un punct pe care îl dați; Enter ia originea UCS-ului.

### ZX

Planul ZX al UCS-ului, printr-un punct pe care îl dați; Enter ia originea UCS-ului.

### 3points

Trei puncte pe plan, care se poate apoi înclina în orice fel. Este valoarea implicită a primei solicitări, așa că Enter acolo o alege. Al doilea punct trebuie să difere de primul, iar al treilea nu trebuie să se afle pe dreapta care trece prin ele.

### Both

La solicitarea părții, unde este valoarea implicită, așa că Enter o alege: se păstrează ambele părți. Solidul o păstrează pe una, iar cealaltă devine un solid nou cu același strat, aceeași culoare, același tip de linie și aceeași grosime de linie, nu cu cele curente. Un punct, în schimb, păstrează partea pe care se află și o elimină pe cealaltă; un punct aflat pe plan este refuzat.

## Missing

Suprafețele, ca plan de tăiere și ca obiecte de tăiat, și plasele. O polilinie 3D plană ca obiect al planului, pe care AutoCAD o acceptă. Tăieturile pe care nici <Command id="UNION" /> nu le poate calcula încă, la care spune că o operație booleană a eșuat.

## Questions

### Care este aliasul comenzii SLICE în AutoCAD?

`SL`, apoi Enter sau tasta Spațiu. Merge și numele întreg, precum și `_SLICE` în orice limbă a AutoCAD-ului.

### Cum folosesc SLICE în AutoCAD 3D?

Selectați solidul și apăsați Enter. Indicați două puncte prin care trece tăietura: planul stă vertical prin ele. Apoi indicați un punct pe partea de păstrat sau apăsați Enter ca să păstrați ambele jumătăți și mutați-o pe una deoparte cu <Command id="MOVE" />. Pentru o tăietură înclinată, alegeți <Keyword id="3points" /> și dați trei puncte pe ea.

### Poate SLICE să taie linii sau obiecte 2D?

Nu: SLICE taie solide 3D și ignoră liniile, regiunile și blocurile; un set alcătuit numai din ele încheie comanda. Pentru a tăia obiecte 2D, folosiți <Command id="TRIM" /> sau <Command id="BREAK" />. În AutoCAD, SLICE taie și suprafețe și plase, pe care MellowCAD nu le are încă.

### De ce spune SLICE că planul de tăiere nu intersectează solidul?

Pentru că planul îl ratează sau doar îl atinge pe o față, de-a lungul unei muchii sau într-un colț: acel solid rămâne întreg. Verificați cum a fost dat planul. Cu două puncte, stă vertical, așa că două puncte pe fața de sus a unui solid îl taie vertical, nu orizontal; pentru o tăietură orizontală, alegeți <Keyword id="XY" /> și dați un punct la înălțimea tăieturii.
