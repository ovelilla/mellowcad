---
title: "Comanda JOIN în AutoCAD: unirea obiectelor"
metaTitle: "JOIN (J) în AutoCAD: unirea obiectelor"
description: "JOIN (J) din AutoCAD: linii și arce într-o polilinie, linii coliniare într-una, arce într-un cerc, curbe într-o spline. Încercați-o gratuit în browser."
figure: "Trei linii unite într-o singură polilinie, pe care un singur clic al comenzii OFFSET o urmează în întregime."
sourceHash: "c4f26ede4174"
---

Comanda JOIN (unire) face un singur obiect din mai multe. Selectați-le, câte doriți, și apăsați Enter: liniile și arcele care se întâlnesc cap la cap devin o polilinie, unită cu o polilinie dintre ele dacă există una; liniile aflate pe aceeași dreaptă devin o singură linie, peste orice spațiu dintre ele; arcele aceluiași cerc devin un singur arc, iar când se închid, JOIN întreabă dacă să-l transforme în cerc, <Keyword id="Yes" /> implicit, sau să-l păstreze ca arc, cu <Keyword id="No" />. Arcele de elipsă ale aceleiași elipse devin un singur arc, iar o spline sau un arc de elipsă printre curbe care se întâlnesc dă o spline. Spune apoi ce a făcut și câte obiecte a lăsat deoparte. O polilinie se unește doar prin capetele ei, iar una închisă nu unește nimic. Unirea este un singur pas, pe care Anulare îl anulează.

## Options

### cLose

Când sursa este un arc de elipsă, selectat singur: îi completează elipsa.

## Missing

Pasul propriu al AutoCAD-ului când sursa este o singură linie, un singur arc sau o singură polilinie, selectată singură (`Select lines to join to source:`): aici nu unește nimic. Un obiect închis selectat singur, pe care AutoCAD îl cere din nou. Elicele, obiectele dintr-un plan înclinat sau întors cu fața în jos și liniile care nu stau într-un singur plan, pe care AutoCAD le unește într-o polilinie 3D sau le aplatizează într-o polilinie.

## Questions

### Care este aliasul comenzii JOIN în AutoCAD?

`J`, apoi Enter sau tasta Spațiu. Funcționează și numele întreg, iar `_JOIN` în orice limbă a AutoCAD-ului.

### Cum unesc liniile într-o polilinie în AutoCAD?

Rulați JOIN, selectați liniile, cu o fereastră de selecție dacă doriți, și apăsați Enter: cele care se întâlnesc cap la cap devin o singură polilinie.

### De ce nu funcționează JOIN?

Obiectele trebuie să se întâlnească exact, cap la cap și în același plan: un spațiu sau o încrucișare le lasă pe dinafară, iar JOIN spune câte a ignorat. Doar liniile coliniare, arcele aceluiași cerc și arcele aceleiași elipse se unesc peste un spațiu. O polilinie închisă nu unește nimic.

### Cum unesc arcele într-un cerc?

Selectați arce ale aceluiași cerc care îl acoperă în întregime și apăsați Enter: JOIN întreabă dacă să le transforme în cerc, iar <Keyword id="Yes" />, valoarea implicită, o face.
