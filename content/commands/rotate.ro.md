---
title: "Comanda ROTATE în AutoCAD: rotirea obiectelor"
metaTitle: "ROTATE (RO) în AutoCAD: rotire"
description: "Cum funcționează ROTATE (RO) din AutoCAD: punct de bază și unghi, Copy pentru a păstra originalul, Reference pentru rotire la un unghi. Încercați-o gratuit."
figure: "Un dreptunghi rotit cu 30° în jurul colțului său cu Copy, originalul fiind păstrat."
sourceHash: "0e5ae021e108"
---

Comanda ROTATE (rotire) rotește obiectele selectate în jurul unui punct de bază: selectați-le, dați punctul de bază, apoi unghiul – tastat sau indicat ca un punct a cărui direcție față de punctul de bază este unghiul. Primul ei rând spune care sens este pozitiv, implicit cel trigonometric (ANGDIR), și unde se află 0 (ANGBASE). Enter la unghi repetă ultima rotire, 0 într-un desen nou. Obiectele se rotesc în jurul unei axe paralele cu axa Z a UCS-ului, care trece prin punctul de bază, așa că în 3D își păstrează înălțimea. Rotirea este un singur pas pe care Anulare îl ia înapoi.

## Options

### Copy

Rotește o copie și lasă obiectele pe loc, afișând <Message id="rotatingCopy" />. Solicitarea cere apoi din nou unghiul.

### Reference

Rotește de la un unghi pe care îl aveți la cel pe care îl doriți: cere unghiul de referință (tastat sau două puncte care îl măsoară), apoi unghiul nou, și rotește cu diferența. Pentru a aduce o muchie înclinată la orizontală, indicați cele două capete ale ei ca referință și tastați 0.

### Points

La unghiul nou al opțiunii <Keyword id="Reference" />: unghiul nou este cel al unei linii între două puncte pe care le indicați, astfel încât obiectele se aliniază cu o muchie deja desenată.

## Missing

Cât timp dați unghiul, setul rotit urmărește cursorul în culoarea fiecărui obiect, dar nu și cu tipul de linie sau grosimea de linie.

## Questions

### Care este aliasul comenzii ROTATE în AutoCAD?

`RO`, apoi Enter sau tasta Spațiu. Merge și numele întreg, precum și `_ROTATE` în orice limbă a AutoCAD-ului.

### Cum rotesc un obiect ca să se alinieze cu altul în AutoCAD?

Alegeți <Keyword id="Reference" />, indicați două puncte de-a lungul muchiei obiectului, apoi alegeți <Keyword id="Points" /> și indicați două puncte de-a lungul liniei pe care trebuie să o urmeze.

### Cum rotesc un obiect și păstrez originalul?

Alegeți <Keyword id="Copy" /> înainte de a da unghiul: copia se rotește, iar originalul rămâne.

### De ce rotește ROTATE în sensul greșit?

Un unghi pozitiv rotește în sens trigonometric, cum arată ANGDIR în primul rând al comenzii. Tastați un unghi negativ, `-30`, pentru a roti în sens orar.
