---
title: "Comanda PLAN în AutoCAD: vedere în plan a UCS-ului"
metaTitle: "PLAN în AutoCAD: vedere în plan a UCS sau WCS"
description: "Cum privește comanda PLAN din AutoCAD de sus pe UCS-ul curent, pe unul salvat sau pe cel universal și cum reveniți la vederea în plan. Încercați-o gratuit."
figure: "Blocul în trepte văzut dinspre sud-vest, cu UCS-ul rotit cu 30 de grade în jurul axei Z: PLAN și Enter privesc drept de sus pe acel UCS, cu axa X spre dreapta, așa că blocul apare rotit."
sourceHash: "50d157803309"
---

Comanda PLAN (vedere în plan) privește drept de sus pe planul XY al unui UCS, cu axa X spre dreapta: vederea în plan, așa cum ați desenat. Întreabă care UCS – cel curent, unul salvat sau cel universal – iar Enter îl alege pe cel curent. Apoi încadrează tot desenul și afișează <Message id="regeneratingModel" />.

Nimic din desen nu se mută, iar UCS-ul rămâne cum era: PLAN rotește doar vederea. Este un singur pas de anulare, așa că <Command id="U" /> readuce vederea, iar <Command id="ZOOM" /> <Keyword command="ZOOM" id="Previous" /> revine la vederea de dinainte. Este calea de întoarcere la vederea în plan după <Command id="3DORBIT" /> sau după o vedere izometrică a comenzii <Command id="VIEW" />. 3D-ul din MellowCAD înseamnă doar solide 3D, încă parțiale.

## Options

### Current ucs

Vederea în plan a UCS-ului curent, valoarea implicită. După ce <Command id="UCS" /> a rotit UCS-ul cu 30 de grade în jurul axei Z, desenul apare rotit cu 30 de grade în sens orar, astfel încât axa X a UCS-ului să fie îndreptată spre dreapta; după un UCS pe o față înclinată, privește perpendicular pe acea față.

### Ucs

Vederea în plan a unui UCS salvat cu opțiunea <Keyword command="UCS" id="NAmed" /> a comenzii <Command id="UCS" />, pe care îl tastați după nume. Pentru un nume care nu este salvat, spune că nu găsește acel UCS și întreabă din nou; <Keyword id="?" /> listează UCS-urile salvate, ca în comanda UCS, și întreabă și ea din nou. UCS-ul curent nu se schimbă.

### World

Vederea în plan a sistemului de coordonate universal: desenul așa cum era la început, cu X spre dreapta și Y în sus, oricare ar fi UCS-ul curent, care rămâne cum era.

## Missing

Când nu este nimic desenat, PLAN lasă zoomul unde era, pe când AutoCAD încadrează limitele desenului.

## Questions

### Cum revin la vederea în plan în AutoCAD?

Tastați `PLAN` și apăsați Enter de două ori: al doilea Enter alege <Keyword id="Current ucs" />. Dacă UCS-ul este rotit și doriți vederea în plan a sistemului universal, alegeți în schimb <Keyword id="World" />.

### Care este comanda pentru vederea în plan a UCS-ului?

PLAN cu <Keyword id="Current ucs" />: privește de sus pe UCS-ul curent, cu axa X spre dreapta. Rotiți mai întâi UCS-ul cu <Command id="UCS" />, apoi rulați PLAN și apăsați Enter de două ori și veți desena pe planul rotit ca și cum ar fi drept.

### De ce apare desenul meu rotit în vederea în plan?

Vederea este vederea în plan a unui UCS rotit. Rulați PLAN și alegeți <Keyword id="World" /> ca să vedeți din nou desenul cu axa X universală spre dreapta; <Command id="UCS" /> și Enter readuc și UCS-ul la World.

### Schimbă PLAN UCS-ul?

Nu. Rotește doar vederea; UCS-ul rămâne cum era. Vederile ortogonale ale comenzii <Command id="VIEW" /> sunt cele care rotesc și UCS-ul.
