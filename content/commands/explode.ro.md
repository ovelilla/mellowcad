---
title: "Comanda EXPLODE în AutoCAD: explodarea obiectelor"
metaTitle: "EXPLODE (X) în AutoCAD: explodare"
description: "Comanda EXPLODE (X) din AutoCAD: o polilinie în linii și arce, un bloc în obiectele lui, textul în rânduri, o hașură în linii. Încercați-o gratuit în browser."
figure: "Un dreptunghi, o singură polilinie, explodat în patru linii, apoi una dintre ele ștearsă separat."
sourceHash: "479cf1cd58d9"
---

Comanda EXPLODE (explodare) desface un obiect compus în obiectele din care este alcătuit. Selectați obiectele și apăsați Enter: o polilinie devine linii și arce de-a lungul liniei ei mediane, o referință de bloc devine obiectele blocului ei, cu un singur nivel mai jos, un text multilinie devine câte un text pe o singură linie pentru fiecare rând afișat, iar o hașură cu model devine liniile modelului ei. Fiecare bucată păstrează stratul și proprietățile obiectului; bucățile unui bloc le păstrează pe ale lor. O polilinie cu lățime își pierde lățimea, iar EXPLODE spune asta. Liniile, cercurile, arcele, textul pe o singură linie și cotele nu pot fi explodate: sunt refuzate în momentul selectării, iar o curbă spline, o elipsă sau o hașură plină la închiderea selecției. Explodarea este un singur pas pe care Anulare îl retrage.

## Missing

Cotele, pe care AutoCAD le explodează în linii, săgeți și text, iar MellowCAD le refuză. O hașură al cărei model nu este inclus aici este refuzată ca una plină, iar textul multilinie explodat stă acolo unde îl desenează fontul, puțin decalat față de locul din AutoCAD.

## Questions

### Care este aliasul comenzii EXPLODE în AutoCAD?

`X`, apoi Enter sau tasta Spațiu. Merge și numele întreg, iar `_EXPLODE` în orice limbă a AutoCAD-ului.

### Cum anulez o explodare în AutoCAD?

Tastați <Command id="U" /> sau apăsați imediat Ctrl+Z: explodarea este un singur pas de anulare. Mai târziu, <Command id="JOIN" /> transformă din nou liniile și arcele care se întâlnesc cap la cap într-o singură polilinie, iar <Command id="BLOCK" /> face din nou obiectele un singur bloc.

### Pot exploda un text în AutoCAD?

Un text multilinie, da: fiecare rând devine un text pe o singură linie. Textul pe o singură linie este deja cea mai mică bucată, iar EXPLODE îl refuză.

### Cum explodez un bloc în AutoCAD?

Selectați referința de bloc și apăsați Enter: devine obiectele blocului ei, acolo unde le desena referința. Un bloc din interiorul ei rămâne bloc: explodați-l din nou. Atributele revin ca definițiile lor, fără valori.
