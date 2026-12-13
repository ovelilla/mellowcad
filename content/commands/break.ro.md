---
title: "Comanda BREAK în AutoCAD: întreruperea unei linii"
metaTitle: "BREAK (BR) în AutoCAD: întrerupere în punct"
description: "Cum funcționează BREAK (BR) din AutoCAD: punctul selectat e primul punct, apoi al doilea, sau First point; întreruperea într-un punct. Încercați-o gratuit."
figure: "O linie întreruptă între două puncte date cu First point și un cerc întrerupt de unde a fost selectat, în sens invers acelor de ceasornic, până la un al doilea punct."
sourceHash: "f351112ef2fc"
---

Comanda BREAK taie o porțiune dintr-un obiect sau îl desparte în două. Selectați obiectul: ca în AutoCAD, punctul în care l-ați selectat este primul punct de întrerupere, deci solicitarea următoare cere doar al doilea, iar partea dintre cele două este eliminată. O linie, un arc, o polilinie deschisă, un arc de elipsă sau o curbă spline pierde partea dintre puncte și devine două obiecte; un cerc sau o elipsă pierde partea care merge în sens invers acelor de ceasornic de la primul punct la al doilea, iar o polilinie închisă partea dintre ele în ordinea vârfurilor sale: fiecare devine un singur obiect deschis. Un punct din afara obiectului este luat în punctul lui cel mai apropiat, iar unul dincolo de un capăt taie până la acel capăt. Cât timp dați al doilea punct, partea pe care BREAK ar păstra-o se arată peste obiect. Întreruperea este un singur pas de anulare.

## Options

### First point

La al doilea punct de întrerupere: dați din nou primul punct de întrerupere, apoi pe al doilea, când locul în care ați selectat obiectul nu este cel în care începe porțiunea tăiată.

## Missing

Un arc, un cerc sau o elipsă care nu stă paralel cu planul UCS-ului, pe care AutoCAD îl întrerupe, iar MellowCAD nu îl găsește. O elipsă întreagă întoarsă de <Command id="MIRROR" />, pe care AutoCAD o întrerupe în sens invers.

## Questions

### Care este aliasul comenzii BREAK în AutoCAD?

`BR`, apoi Enter sau Spațiu. Funcționează și numele complet, și `_BREAK` în orice limbă a AutoCAD-ului.

### Cum întrerup o linie într-un punct?

Rulați <Command id="BREAKATPOINT" />, selectați linia și dați punctul: devine două linii care se întâlnesc acolo. În BREAK, tastați `@` la al doilea punct de întrerupere pentru același rezultat.

### Cum întrerup o linie între două puncte?

Selectați linia, alegeți <Keyword id="First point" />, apoi dați primul și al doilea punct: partea dintre ele este eliminată. Sau selectați linia chiar în primul punct și dați doar pe al doilea.

### De ce nu pot întrerupe un bloc sau un text?

BREAK întrerupe linii, arce, cercuri, polilinii, elipse și curbe spline. O referință de bloc afișează <Message id="cannotBreakBlock" />, iar un text, o cotă sau o hașură <Message id="objectCannotBeBroken" />; explodați mai întâi un bloc cu <Command id="EXPLODE" /> pentru a-i întrerupe bucățile.

### În ce sens taie BREAK un cerc?

În sens invers acelor de ceasornic, de la primul punct la al doilea, ca în AutoCAD. Dați punctele în ordine inversă pentru a păstra cealaltă parte.
