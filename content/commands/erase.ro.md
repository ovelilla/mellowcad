---
title: "Comanda ERASE în AutoCAD: ștergerea obiectelor"
metaTitle: "ERASE (E) în AutoCAD: ștergere"
description: "Cum funcționează comanda ERASE (E) din AutoCAD: selectați, Enter, iar obiectele dispar. Tasta Delete, ALL și recuperarea lor. Încercați-o gratuit în browser."
figure: "Un dreptunghi și cele două diagonale ale lui: o diagonală aleasă, apoi Enter, iar ea este ștearsă."
sourceHash: "2de33971060a"
---

Comanda ERASE (ștergere) elimină din desen obiectele pe care le selectați. Selectați-le la `Select objects:`, făcând clic pe ele sau cu oricare dintre modurile de selecție ale AutoCAD-ului, printre care fereastra de selecție și fereastra de intersectare, apoi apăsați Enter sau tasta Spațiu: au dispărut, iar comanda nu mai spune nimic. Esc o încheie fără să șteargă nimic. Ca în AutoCAD, obiectele selectate înaintea comenzii sunt șterse imediat, iar tasta Delete, cu obiecte selectate, rulează ERASE pe ele. În timp ce selectați, obiectul de sub cursor și cele deja alese sunt desenate estompat, așa cum AutoCAD previzualizează ce va șterge. Toată ștergerea este un singur pas pe care Anulare îl retrage.

## Missing

OOPS, care în AutoCAD readuce ultimul set șters de ERASE, chiar și după alte comenzi. Aici <Command id="U" /> sau Ctrl+Z retrage ștergerea, împreună cu tot ce a urmat după ea.

## Questions

### Care este aliasul comenzii ERASE în AutoCAD?

`E`, apoi Enter sau tasta Spațiu; `DELETE` este și el un alias. Sau selectați obiectele la `Command:` și apăsați tasta Delete. Merge și numele întreg, iar `_ERASE` în orice limbă a AutoCAD-ului.

### Cum șterg tot desenul?

Rulați ERASE și tastați `ALL` la `Select objects:`, apoi Enter. Obiectele de pe un strat blocat sunt omise, iar selecția spune câte au fost.

### Cum recuperez ce am șters?

Tastați <Command id="U" /> sau apăsați imediat Ctrl+Z: ștergerea este un singur pas de anulare. OOPS, care readuce ultimul set șters chiar și după alte comenzi, nu există încă.

### Care este diferența dintre ERASE și TRIM?

ERASE elimină obiecte întregi. <Command id="TRIM" /> elimină doar partea unui obiect care trece dincolo de muchiile pe care le întâlnește și păstrează restul.
