---
title: "Comanda EXTEND în AutoCAD: extinderea liniilor"
metaTitle: "EXTEND (EX) în AutoCAD: extindere"
description: "Comanda EXTEND (EX) din AutoCAD: modurile Quick și Standard, muchii de limită, Fence, Crossing, Edge, Shift pentru retezare. Încercați-o gratuit în browser."
figure: "Două linii extinse până la linia care le taie calea: fiecare aleasă o dată lângă capătul care crește, în modul Quick."
sourceHash: "b2c0044f8e87"
---

Comanda EXTEND (extindere) lungește un obiect până când întâlnește un altul: îl alegeți lângă capătul care trebuie să crească, iar acel capăt continuă până la cea mai apropiată muchie din calea lui. Extinde linii, arce, arce de elipsă, polilinii deschise (de-a lungul segmentului de capăt, drept sau pe cercul arcului lui), polilinii 3D și curbe spline deschise. Pornește în modul Quick, ca în AutoCAD: orice obiect este o limită. Dacă țineți apăsat Shift când alegeți, retează în schimb, ca <Command id="TRIM" />. Fiecare clic este un singur pas pe care Anulare îl retrage; Enter încheie comanda.

## Options

### Boundary

Alege obiectele care servesc drept limită: selectați-le sau apăsați Enter ca să le luați pe toate. De acum înainte doar acelea sunt limite, oricare ar fi modul, până la încheierea comenzii.

### Fence

Cere punctele unei linii, câte doriți, până la Enter: fiecare obiect pe care îl traversează este extins de la capătul mai apropiat de locul în care gardul îl traversează, într-un singur pas. Modul Standard o afișează în listă; modul Quick o acceptă și el.

### Crossing

Cere cele două colțuri ale unei ferestre: fiecare obiect traversat de conturul ei este extins, într-un singur pas.

### mOde

Comută între <Keyword id="Quick" /> și <Keyword id="Standard" />. În modul Standard, EXTEND cere mai întâi muchiile de limită (Enter le ia pe toate) și afișează Fence și Edge. Modul este comun comenzilor EXTEND și TRIM și durează toată sesiunea.

### Edge

Doar în modul Standard. Cu <Keyword id="Extend" />, un obiect se oprește și acolo unde ar fi o limită dacă aceasta s-ar prelungi — o linie în ambele sensuri, un arc pe tot cercul lui —, așa că o linie poate crește până la una care nu ajunge până în calea ei; <Keyword id="No extend" /> este valoarea implicită.

### Undo

Apare în listă după ce solicitarea a primit un răspuns — un clic, un gard, o fereastră: retrage ultima extindere și, când nu mai are nimic de retras, spune asta.

## Missing

Project: opțiunea de proiecție a AutoCAD-ului (None, Ucs, View) nu este oferită, iar totul este calculat proiectat pe planul XY al UCS-ului, ceea ce este valoarea implicită a AutoCAD-ului, Ucs. Un gard nu poate fi încă tras cu cursorul, ci doar indicat punct cu punct. Modul și alegerea din Edge durează o sesiune, pe când AutoCAD le păstrează de la o sesiune la alta. Un obiect înclinat față de UCS, în afară de o curbă spline, nici nu servește drept limită, nici nu este extins, iar o polilinie netezită cu <Keyword command="PEDIT" id="Fit" /> din <Command id="PEDIT" /> este refuzată, pe când AutoCAD îi lungește ultimul arc.

## Questions

### Care este aliasul comenzii EXTEND în AutoCAD?

`EX`, apoi Enter sau tasta Spațiu. Merge și numele întreg, iar `_EXTEND` în orice limbă a AutoCAD-ului.

### De ce spune EXTEND că nu există nicio muchie?

Pentru că nimic nu traversează calea pe care ar urma-o acel capăt. O linie spune <Message id="noEdgeInThatDirection" /> când celălalt capăt al ei ar ajunge la o muchie, iar o linie sau un arc <Message id="pathDoesNotIntersectBoundingEdge" /> în rest; o polilinie sau o curbă spline spune <Message id="objectDoesNotIntersectEdge" />. Alegeți mai aproape de celălalt capăt sau, în modul Standard, alegeți <Keyword id="Edge" /> și <Keyword id="Extend" />, ca o limită care nu ajunge până acolo să conteze ca și cum s-ar prelungi. Un cerc, o polilinie închisă, o elipsă întreagă, un text sau o hașură nu pot fi extinse deloc: <Message id="cannotExtendObject" />

### Cum extind mai multe linii deodată?

Faceți clic într-un loc gol și indicați un al doilea punct: fiecare obiect traversat de acel gard crește de la capătul mai apropiat, într-un singur pas. Sau alegeți <Keyword id="Crossing" /> și desenați o fereastră peste capetele de extins.

### Cum retez cu EXTEND?

Țineți apăsat Shift când alegeți: bucata este retezată până la cele mai apropiate intersecții, ca la <Command id="TRIM" />, iar un obiect pe care nu îl traversează nimic este șters. Următorul clic fără Shift extinde din nou.
