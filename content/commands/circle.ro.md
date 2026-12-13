---
title: "Comanda CIRCLE în AutoCAD: desenarea unui cerc"
metaTitle: "CIRCLE (C) în AutoCAD: cerc și Ttr"
description: "Cum funcționează CIRCLE (C) din AutoCAD: centru și rază sau Diameter, 2P, 3P și Ttr, un cerc tangent la două obiecte. Încercați-o gratuit în browser."
figure: "Trei cercuri: centru și rază, cele două capete ale unui diametru (2P), centru și Diameter."
sourceHash: "ba17b79c10cc"
---

Comanda CIRCLE (cerc) desenează un cerc din centrul și raza lui, tastată sau dată printr-un punct de pe cerc, ori într-unul dintre celelalte moduri pe care le oferă prima ei solicitare. Enter la rază repetă mărimea ultimului cerc, păstrată pentru desen. Cât timp dați raza, o linie întreruptă portocalie merge de la centru la cursor, dincolo de circumferință când dați diametrul, cum o desenează AutoCAD. Cercul stă în planul primului său punct, la elevația curentă dacă punctul nu are un Z propriu.

## Options

### 3P

Prin trei puncte. Tastată cu fixări Tangentă, `_TAN` la fiecare, este Tan, Tan, Tan din AutoCAD: cercul care atinge trei obiecte.

### 2P

Din cele două capete ale unui diametru.

### Ttr

Tangent la două obiecte, cu o rază: selectați fiecare linie, cerc sau arc aproape de locul în care cercul trebuie să-l atingă, apoi dați raza. Dintre cercurile care se potrivesc, îl desenează pe cel care atinge cel mai aproape de punctele selectate; când nu există niciunul, afișează <Message id="circleDoesNotExist" />.

### Diameter

La solicitarea razei: dați în schimb diametrul, tastat sau ca punct.

## Missing

Ttr pe un segment de polilinie, pe care AutoCAD îl acceptă, iar MellowCAD îl refuză; intrarea Tan, Tan, Tan din panglică (metoda funcționează tastată: 3P cu trei fixări Tangentă); Quick Properties la dublu clic pe un cerc.

## Questions

### Care este aliasul comenzii CIRCLE în AutoCAD?

`C`, apoi Enter sau tasta Spațiu. Funcționează și numele complet, și `_CIRCLE` în orice limbă a AutoCAD-ului.

### Cum desenez un cerc tangent la două linii?

Alegeți <Keyword id="Ttr" />, selectați prima linie, apoi pe a doua, aproape de locul în care cercul trebuie să le atingă, și tastați raza.

### Cum desenez un cerc tangent la trei obiecte?

Alegeți <Keyword id="3P" /> și tastați `_TAN` înaintea fiecăruia dintre cele trei puncte, selectând fiecare obiect aproape de locul în care cercul trebuie să-l atingă.

### Cum desenez un cerc după diametru?

Dați centrul, apoi alegeți <Keyword id="Diameter" /> și tastați-l. Sau alegeți <Keyword id="2P" /> și dați cele două capete ale diametrului.
