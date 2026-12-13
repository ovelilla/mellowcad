---
title: "Comanda REDO în AutoCAD: refacerea unei anulări"
metaTitle: "REDO în AutoCAD: refacere, Ctrl+Y și MREDO"
description: "Cum funcționează comanda REDO din AutoCAD: readuce ce a luat ultima comandă U sau UNDO, imediat după ea; MREDO și Ctrl+Y refac pas cu pas. Încercați-o gratuit."
figure: "O gaură desenată într-o placă, anulată cu U și readusă cu REDO."
sourceHash: "6017450979c2"
---

Comanda REDO (refacere) inversează ultima comandă <Command id="U" /> sau <Command id="UNDO" />: tot ce a anulat aceasta se desenează din nou, în întregime, așa că după un UNDO de cinci comenzi, REDO le readuce pe toate cinci. Pe măsură ce reface, scrie numele comenzilor, apoi <Message id="everythingRedone" /> când nu mai rămâne nimic de refăcut. Nu întreabă nimic și nu are opțiuni.

Funcționează doar imediat după anulare. În orice altă situație afișează <Message id="redoMustFollowUndo" />, iar după ce a rulat altă comandă, chiar și una care nu schimbă nimic, cum ar fi LIST sau ZOOM, <Message id="nothingToRedo" />. Cu anularea dezactivată prin opțiunea Control None a comenzii UNDO, REDO spune că este dezactivată.

<Command id="MREDO" /> reface pas cu pas: cere un număr de acțiuni, sau <Keyword command="MREDO" id="All" /> ori <Keyword command="MREDO" id="Last" />, și reface atâția pași dintre cei luați înapoi de anulări, indiferent ce U, UNDO și REDO au rulat între timp; <Keyword command="MREDO" id="Last" /> este toată ultima anulare, o singură dată (<Message id="alreadyRedone" />). Ctrl+Y și „Refacere” din meniul contextual rulează MREDO cu 1, anulând comanda în curs.

## Missing

Ctrl+Shift+Z reface și el, fără niciun mesaj, deși AutoCAD nu îi atribuie nimic.

## Questions

### Care este comanda rapidă pentru REDO în AutoCAD?

Ctrl+Y, care reface un singur pas (MREDO 1). REDO în sine nu are alias: tastați `REDO` sau `_REDO` în orice limbă a AutoCAD-ului.

### De ce nu funcționează REDO?

REDO inversează doar comanda U sau UNDO de imediat dinaintea ei. După orice altă comandă nu mai este nimic de refăcut, chiar dacă aceasta nu a schimbat nimic: anulați, apoi refaceți imediat.

### Care este diferența dintre REDO și MREDO?

REDO readuce toată ultima anulare și doar imediat după ea. <Command id="MREDO" /> reface un număr dintre pașii anulați, unul câte unul, sau pe toți, și funcționează și după un REDO.

### Cum repet ultima comandă în AutoCAD?

Apăsați Enter sau tasta Spațiu la solicitarea Command: ultima comandă pornește din nou. REDO nu repetă o comandă; inversează o anulare.
