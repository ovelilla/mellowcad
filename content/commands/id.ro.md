---
title: "Comanda ID în AutoCAD: coordonatele unui punct"
metaTitle: "ID în AutoCAD: coordonatele unui punct"
description: "Cum funcționează comanda ID din AutoCAD: indicați un punct sau fixați-l pe un obiect și citiți X, Y și Z în UCS-ul curent. Încercați-o gratuit în browser."
figure: "ID cu fixarea Centru pe gaura unei plăci: X, Y și Z ale centrului."
sourceHash: "3f6bc32d12e5"
---

Comanda ID (coordonatele unui punct) scrie coordonatele unui punct. La `Specify point:` indicați-l, fixați-l pe un obiect sau tastați-l, iar ID scrie X, Y și Z ale lui pe un singur rând în linia de comandă, apoi se încheie. Valorile sunt în UCS-ul curent, cu precizia desenului. Cu fixarea pe obiect, Z este înălțimea obiectului în acel punct; altfel este cea a planului de elevație. Enter o încheie fără niciun mesaj, iar obiectele selectate înainte de ID sunt deselectate când pornește. Tastată cu apostrof în față, `'ID`, rulează în interiorul altei comenzi, care continuă după ea.

## Questions

### Ce face comanda ID în AutoCAD?

Spune unde se află un punct: X, Y și Z, în UCS-ul curent. Nu desenează și nu modifică nimic.

### Cum aflu coordonatele unui punct în AutoCAD?

Tastați `ID`, apoi faceți clic pe punct cu o fixare pe obiect, Capăt sau Centru, ca să cadă exact pe el. Coordonatele sunt scrise în linia de comandă.

### Cum aflu coordonata Z a unui punct?

Fixați-l pe obiect: ID scrie Z-ul obiectului în acel punct. Un clic simplu dă Z-ul planului de elevație, 0 dacă ELEVATION sau UCS-ul nu îl ridică.

### De ce ID arată alte coordonate decât mă așteptam?

ID citește în UCS-ul curent. Dacă UCS-ul a fost mutat sau rotit, numerele sunt măsurate de la originea lui, de-a lungul axelor lui: <Command id="UCS" /> World, ca să citiți coordonatele în sistemul de coordonate universal.
