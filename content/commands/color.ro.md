---
title: "Comanda COLOR în AutoCAD: culoarea obiectelor"
metaTitle: "COLOR (COL) în AutoCAD: culoare, ByLayer"
description: "Cum setează COLOR (COL) din AutoCAD culoarea obiectelor noi: ByLayer, o culoare index după nume sau număr, ori o culoare reală RGB. Încercați-o gratuit."
figure: "O placă desenată ByLayer, gaura ei în roșu, alezajul în culoarea reală 0,128,255, apoi COLOR readusă la ByLayer."
sourceHash: "8f98a2a79cf5"
---

Comanda COLOR setează culoarea cu care se desenează obiectele noi. AutoCAD deschide caseta de dialog Select Color; MellowCAD nu are încă una, deci COLOR rulează forma pentru linia de comandă pe care o are și AutoCAD, <Command id="-COLOR" />. Cere culoarea implicită a obiectelor, oferind-o pe cea curentă, `BYLAYER` într-un desen nou: După strat (ByLayer) înseamnă că fiecare obiect ia culoarea stratului său, iar o culoare aleasă în schimb este a obiectului însuși. Tastați numărul unei culori index, de la 1 la 255, sau numele uneia dintre primele șapte, ori alegeți <Keyword id="Truecolor" />. Enter păstrează culoarea curentă, iar schimbarea este un pas pe care <Command id="U" /> îl anulează.

Un cuvânt pe care nu îl poate citi afișează <Message id="colorRequired" />, iar 0, un număr negativ sau unul peste 255 <Message id="invalidColorNumber" />; întreabă din nou. Tastată cu apostrof în interiorul unei comenzi, `'COLOR`, fiecare obiect desenat după ea ia noua culoare: fiecare segment al unei <Command id="LINE" /> ia culoarea curentă din momentul în care începe. COLOR setează doar ce urmează; paleta „Proprietăți” sau lista de culori din panglică („Pornire” › „Proprietăți”) schimbă obiectele deja desenate.

## Options

### Truecolor

Cere o culoare ca trei valori de la 0 la 255, roșu, verde și albastru, separate prin virgule, fără spațiu: `0,128,255` este un albastru mediu. Rămâne culoare reală chiar și acolo unde o culoare index are același RGB: după `255,0,0`, COLOR oferă `255,0,0`, nu red.

### BYLAYER

Obiectele noi iau culoarea stratului lor, cum o fac de la început.

### RED

Culoarea index 1, tastată și ca `1`.

### YELLOW

Culoarea index 2, tastată și ca `2`.

### GREEN

Culoarea index 3, tastată și ca `3`.

### CYAN

Culoarea index 4, tastată și ca `4`.

### BLUE

Culoarea index 5, tastată și ca `5`.

### MAGENTA

Culoarea index 6, tastată și ca `6`.

### WHITE

Culoarea index 7, tastată și ca `7`: albă pe un fundal închis și neagră pe unul deschis.

## Missing

Caseta de dialog Select Color, Color Books și forma HSL. ByBlock. Transparența (CETRANSPARENCY) și valorile implicite pe tip de obiect HPCOLOR, HPLAYER, DIMLAYER și TEXTLAYER.

## Questions

### Care este aliasul comenzii COLOR în AutoCAD?

`COL`, apoi Enter sau Spațiu; și `COLOUR`. Funcționează și numele complet, și `_COLOR` în orice limbă a AutoCAD-ului.

### Cum schimb culoarea unui obiect în AutoCAD?

Selectați-l și alegeți culoarea din lista de culori din panglică („Pornire” › „Proprietăți”) sau de la rândul „Culoare” din paleta „Proprietăți”: se schimbă într-un singur pas. Sau copiați culoarea altui obiect cu <Command id="MATCHPROP" />. COLOR setează doar culoarea obiectelor desenate după ea.

### Ce înseamnă ByLayer în AutoCAD?

Că obiectul ia culoarea stratului său, deci schimbarea culorii stratului în „Manager proprietăți straturi” schimbă fiecare obiect cu culoarea După strat de pe el. Este valoarea implicită și păstrează culorile unui desen organizate pe straturi: <Command id="LAYER" />.

### Cum folosesc culori RGB în AutoCAD?

Alegeți <Keyword id="Truecolor" /> și tastați cele trei valori separate prin virgule, de exemplu `0,128,255`.
