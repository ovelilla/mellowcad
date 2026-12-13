---
title: "Comanda LINE în AutoCAD: desenarea liniilor"
metaTitle: "LINE (L) în AutoCAD: desenarea liniilor"
description: "Cum funcționează LINE (L) din AutoCAD: puncte indicate sau tastate, Undo și Close, Enter pentru a continua din ultima linie. Încercați-o gratuit în browser."
figure: "Un triunghi: primul punct tastat, următoarele două față de ultimul punct, apoi Close."
sourceHash: "5065fc1817a1"
---

Comanda LINE (linie) desenează segmente drepte, fiecare un obiect separat: dați primul punct, apoi fiecare punct următor, până la Enter. Un punct se indică, se ia cu o fixare pe obiect sau se tastează. Ca în AutoCAD cu introducerea dinamică activată, un punct tastat după primul se măsoară față de ultimul, așa că `80,0` desenează 80 pe X, iar istoricul îl scrie `@80,0`; un număr singur este o distanță în direcția cursorului, iar `<30` fixează următorul punct la 30°. Enter sau un clic dreapta la primul punct continuă de la capătul ultimei linii, polilinii sau al ultimului arc, tangent la arc și cerând doar lungimea. Oricâte segmente ar desena, un singur U anulează toată comanda.

## Options

### Undo

Anulează ultimul segment și cere din nou de la punctul dinainte. Când nu mai rămâne niciun segment, spune <Message id="allLineSegmentsUndone" /> și cere din nou primul punct.

### Close

Oferită de la al doilea segment încolo: desenează ultimul segment înapoi până la primul punct și încheie comanda, închizând forma.

## Missing

Fixările Tangentă și Perpendiculară tastate la primul punct (`TAN`, `PER`) așteaptă punctul următor (o fixare amânată), ca în AutoCAD, dar doar pe linii, cercuri și arce, nu pe un segment de polilinie, o elipsă sau o spline, iar două fixări Perpendiculară amânate nu sunt rezolvate.

## Questions

### Care este aliasul comenzii LINE în AutoCAD?

`L`, apoi Enter sau tasta Spațiu. Funcționează și numele întreg, iar `_LINE` în orice limbă a AutoCAD-ului.

### Cum desenez o linie la un unghi și o lungime date în AutoCAD?

Dați primul punct, apoi tastați următorul ca lungime și unghi: `@100<30` desenează 100 la 30°. Sau activați urmărirea polară, urmați-i ghidajul la acel unghi și tastați doar lungimea.

### Cum continui de la ultima linie desenată?

Rulați LINE și apăsați Enter la primul punct: pornește de la capătul ultimei linii, polilinii sau al ultimului arc. De la un arc, linia continuă tangent la el, iar LINE cere doar lungimea. Când nu are de unde continua, spune <Message id="noLineOrArcToContinue" />.

### De ce linia mea este formată din bucăți separate?

Fiecare segment desenat de LINE este o linie separată, ca în AutoCAD. Pentru un singur obiect, desenați cu <Command id="PLINE" /> sau uniți liniile după aceea cu <Command id="JOIN" />.
