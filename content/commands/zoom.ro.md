---
title: "Comanda ZOOM în AutoCAD: mărirea și micșorarea vederii"
metaTitle: "ZOOM (Z) în AutoCAD: zoom și Extents"
description: "Comanda ZOOM (Z) din AutoCAD: Extents, Window, Previous, Scale cu nX, Object, All, rotița mouse-ului, zoom în timpul unei comenzi. Încercați-o gratuit."
figure: "O placă cu o gaură mică lângă colț: ZOOM Extents, apoi o fereastră în jurul găurii, care umple apoi vederea."
sourceHash: "cd72af4956e4"
---

Comanda ZOOM mărește sau micșorează vederea; nimic din desen nu se mută și nu își schimbă mărimea. Prima ei solicitare acceptă un colț, care pornește o fereastră, un factor de scară sau o opțiune. Tastată cu apostrof, `'ZOOM` sau `'Z`, funcționează în interiorul altei comenzi, care continuă după ea. Rotița mouse-ului face zoom înainte și înapoi în jurul cursorului, iar un dublu clic pe butonul rotiței este ZOOM Extents. Fiecare ZOOM este un pas de anulare, cele consecutive un singur pas, așa că <Command id="U" /> anulează și vederea.

## Options

### All

Încadrează tot ce este desenat, ca <Keyword id="Extents" />.

### Extents

Încadrează tot ce este desenat, cât de mare permite fereastra. Fără nimic desenat, spune <Message id="regeneratingModel" />, iar tastată în interiorul altei comenzi refuză cu <Message id="requiresRegen" />, ca în AutoCAD.

### Previous

Revine la vederea de dinainte, până la 20 de vederi înapoi. Când nu mai rămâne niciuna: <Message id="noPreviousView" />.

### Scale

Un factor: `2X` face zoom de două ori mai aproape decât vederea curentă, `0.5X` de două ori mai departe, iar `2` fără X de două ori scara vederii din ZOOM All. `nXP`, factorul spațiului hârtie, este citit ca `nX`: aici există doar spațiul model. Un factor tastat la prima solicitare face același lucru fără a alege opțiunea.

### Window

Două colțuri, indicate cu clic sau trase, încadrează acel dreptunghi. Un colț indicat la prima solicitare face același lucru.

### Object

Încadrează obiectele pe care le selectați sau pe cele selectate înainte de ZOOM.

## Missing

Realtime: Enter la prima solicitare încheie ZOOM, acolo unde AutoCAD pornește zoomul cu mouse-ul; aici face asta rotița. Dynamic, Center și opțiunile ascunse Left și Vmax.

## Questions

### Care este aliasul comenzii ZOOM în AutoCAD?

`Z`, apoi Enter sau tasta Spațiu. Merge și numele complet, iar `_ZOOM` în orice limbă a AutoCAD-ului. `Z` apoi `E` este ZOOM Extents.

### Cum fac zoom ca să încadrez tot desenul?

<Keyword id="Extents" />: tastați `Z`, Enter, `E`, Enter. Sau faceți dublu clic pe butonul rotiței mouse-ului.

### Ce înseamnă ZOOM XP în AutoCAD?

`nXP` face zoom într-o fereastră de vizualizare a unui layout la o scară relativă la spațiul hârtie: `1/50XP` arată modelul la 1:50 pe foaie. MellowCAD nu are layouturi, așa că `XP` este citit ca `X`.

### Cum fac zoom pe un obiect în AutoCAD?

Alegeți <Keyword id="Object" /> și selectați-l, sau selectați-l întâi și apoi rulați ZOOM Object: vederea îl încadrează.

### Cum revin la vederea anterioară?

<Keyword id="Previous" />, iar și iar pentru vederile de dinaintea ei, până la 20.
