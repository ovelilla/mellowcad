---
title: "Comanda TRIM în AutoCAD: retezare"
metaTitle: "TRIM (TR) în AutoCAD: retezare"
description: "Cum funcționează comanda TRIM (TR) din AutoCAD: modurile Quick și Standard, muchii de retezare, Fence, Crossing, Shift pentru extindere. Încercați-o gratuit."
figure: "O linie retezată până la cele două linii care o intersectează: fiecare capăt selectat o singură dată, în modul Quick."
sourceHash: "fcbf44618cf3"
---

Comanda TRIM (retezare) taie un obiect până acolo unde îl intersectează alte obiecte: selectați bucata de îndepărtat, iar ea dispare până la cel mai apropiat punct de intersecție de fiecare parte. Pornește în modul Quick, ca în AutoCAD: orice obiect este o muchie de retezare, iar un obiect pe care nu îl intersectează nimic este șters în întregime. Dacă țineți apăsat Shift când selectați, obiectul este în schimb extins până la cea mai apropiată muchie, ca la <Command id="EXTEND" />. Fiecare selecție este un singur pas pe care Anulare îl ia înapoi; Enter încheie comanda.

## Options

### cuTting

Alege obiectele care taie: selectați-le sau apăsați Enter pentru a le lua pe toate. De atunci, doar acelea taie, oricare ar fi modul, până la încheierea comenzii.

### Fence

Cere punctele unei linii frânte, câte doriți, până la Enter: fiecare obiect pe care îl intersectează este retezat acolo unde îl intersectează, într-un singur pas. Modul Standard o listează; modul Quick o acceptă și el, iar un clic în gol pornește acolo singur un gard din două puncte.

### Crossing

Cere cele două colțuri ale unei ferestre: tot ce intersectează conturul ei este retezat, într-un singur pas. Un obiect aflat în întregime în fereastră nu este intersectat de ea.

### mOde

Comută între <Keyword id="Quick" /> și <Keyword id="Standard" />. În modul Standard, TRIM cere întâi muchiile de retezare (Enter le ia pe toate), lasă pe loc un obiect pe care nu îl intersectează nicio muchie, cu <Message id="doesNotIntersectCuttingEdge" />, listează Fence și Edge, iar un clic în gol pornește o fereastră de intersectare. Modul este comun comenzilor TRIM și EXTEND și durează toată sesiunea.

### Edge

Doar în modul Standard. Cu <Keyword id="Extend" />, o muchie taie și acolo unde ar intersecta obiectul dacă ar fi prelungită — o linie în ambele sensuri, un arc pe cercul lui; <Keyword id="No extend" /> este valoarea implicită.

### eRase

Șterge obiecte fără a ieși din comandă: selectați-le, apoi Enter le șterge, ca un pas al comenzii TRIM pe care Anulare îl poate lua înapoi.

### Undo

Listată după ce solicitarea a primit un răspuns — un clic, un gard, o fereastră: anulează ultima retezare, iar când nu mai e nimic de anulat, o spune.

## Missing

Project: opțiunea de proiecție din AutoCAD (None, Ucs, View) nu este oferită, iar totul se calculează proiectat pe planul XY al UCS-ului, ceea ce este valoarea implicită a AutoCAD-ului, Ucs. Un gard nu poate fi încă tras cu cursorul, ci doar indicat punct cu punct. Modul de retezare și alegerea din Edge durează o sesiune, acolo unde AutoCAD le păstrează de la o sesiune la alta. Un obiect înclinat față de UCS, în afară de o curbă spline, nici nu taie, nici nu este retezat.

## Questions

### Care este aliasul comenzii TRIM în AutoCAD?

`TR`, apoi Enter sau tasta Spațiu. Merge și numele complet, iar `_TRIM` în orice limbă a AutoCAD-ului.

### De ce TRIM șterge toată linia?

Pentru că TRIM este în modul Quick, valoarea implicită a AutoCAD-ului din versiunea 2021: un clic pe un obiect pe care nu îl intersectează nicio muchie îl șterge. Alegeți <Keyword id="mOde" /> și apoi <Keyword id="Standard" /> ca TRIM să-l lase pe loc și să spună asta.

### Cum retez mai multe linii deodată?

Faceți clic într-un loc gol și indicați un al doilea punct: fiecare obiect intersectat de acest gard este retezat într-un singur pas. Sau alegeți <Keyword id="Crossing" /> și trasați o fereastră peste bucățile de îndepărtat.

### Cum extind o linie cu TRIM?

Țineți apăsat Shift când selectați linia lângă capătul de extins: crește până la cea mai apropiată muchie, ca la <Command id="EXTEND" />, iar următorul clic fără Shift retează din nou.
