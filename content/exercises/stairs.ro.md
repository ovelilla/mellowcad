---
title: "Exercițiu AutoCAD 2D: scară în plan"
metaTitle: "Exercițiu AutoCAD de arhitectură: scară în plan"
description: "Desenați în AutoCAD o scară dreaptă în plan: zece trepte dintr-o linie și o matrice rectangulară, săgeata de urcare și cotele. Gratuit, pas cu pas."
figure: "O rampă de scară dreaptă în plan, 280 × 100 cm, cu săgeata îndreptată în sensul urcării."
sourceHash: "ff6e60262cd9"
---

Desenați o rampă de scară dreaptă în plan, în centimetri: lungă de 280 și lată de 100, zece trepte de 28 și săgeata care arată sensul de urcare. Scara cotelor desenului este setată pentru un plan în centimetri, astfel încât cotele să se citească bine la această mărime. Se desenează muchia unei trepte; o matrice rectangulară le plasează pe celelalte.

## Steps

### Desenați conturul [#outline]

Pe stratul „Contur”, comanda <Command id="RECTANG" /> de la `0,0` la `280,100`: conturul rampei.

### Desenați prima treaptă [#tread]

Muchia primei trepte, o linie cu <Command id="LINE" /> de la `28,0`, `0,100` în sus, și Enter.

### Dispuneți treptele în matrice [#array]

Comanda <Command id="ARRAYRECT" /> (matrice rectangulară) o copiază de-a lungul rampei: selectați linia și apăsați Enter, apoi alegeți <Keyword command="ARRAYRECT" id="COUnt" />, `9` coloane și `1` rând, și <Keyword command="ARRAYRECT" id="Spacing" />, `28` între coloane și `1` între rânduri, care nu schimbă nimic la un singur rând. <Keyword command="ARRAYRECT" id="eXit" /> o păstrează ca matrice asociativă, pe care o modificați mai târziu prin manipulatoarele ei.

### Desenați săgeata [#arrow]

Comanda <Command id="PLINE" /> de la `14,50`, de-a lungul rampei până la `226,0` față de acesta; apoi <Keyword command="PLINE" id="Width" />, `10` la început și `0` la sfârșit, și un ultim segment de `24,0`: vârful săgeții. Enter o încheie.

### Cotați desenul [#dimensions]

Pe stratul „Cote”, comanda <Command id="DIMLINEAR" /> de trei ori: lungimea dedesubt, lățimea în dreapta și o treaptă, 28, deasupra.
