---
title: "Comanda PURGE în AutoCAD: ștergerea blocurilor neutilizate"
metaTitle: "PURGE (PU) în AutoCAD: curățarea desenului"
description: "Cum șterge comanda PURGE (PU) din AutoCAD blocurile și tipurile de linie neutilizate, după nume sau toate odată. Încercați-o gratuit în browser."
figure: "Două blocuri, TAG plasat pe un perete și BOX, a cărui unică referință a fost ștearsă: PURGE, toate numele, fără verificare, șterge doar BOX."
sourceHash: "7a22ff19d409"
---

Comanda PURGE (curățare) elimină ce definește un desen, dar nu folosește; aici, blocuri și tipuri de linie. Comanda PURGE din AutoCAD deschide caseta de dialog „Purge”; MellowCAD nu o are, așa că PURGE întreabă în linia de comandă ce întreabă <Command id="-PURGE" />, cum face consola AutoCAD-ului. Afișează setările Nested items și Orphaned data, amândouă dezactivate, și întreabă ce tip de obiecte neutilizate să elimine, oferind <Keyword id="Blocks" /> și <Keyword id="LTypes" />; Enter acolo o încheie.

Un bloc este folosit cât timp o referință din desen îl plasează sau definiția unui bloc folosit îl conține, oricât de adânc. Dacă ștergeți ultima referință a unui bloc, definiția lui rămâne în desen, unde <Command id="INSERT" /> îl poate plasa din nou: PURGE este cea care o șterge. Un bloc conținut de un bloc păstrat nu este eliminat niciodată, iar un lanț de blocuri care doar se conțin unul pe altul dispare într-o singură rulare. Când nu are ce elimina, afișează <Message id="noUnreferencedBlocks" />. Fiecare rulare este un singur pas pe care <Command id="U" /> îl anulează.

## Options

### Blocks

Cere numele de eliminat, implicit `*` pentru toate blocurile neutilizate, sau nume cu metacaractere, separate prin virgule. Apoi întreabă dacă să verifice fiecare nume: <Keyword id="Yes" />, valoarea implicită, întreabă de fiecare bloc înainte să-l șteargă, <Keyword id="No" /> le șterge pe toate și afișează fiecare nume și câte au fost.

### LTypes

Cere numele și dacă să verifice fiecare, ca <Keyword id="Blocks" />, și șterge tipurile de linie pe care nu le folosește nimic. Continuous, tipul de linie curent și cel folosit de un strat sau de un obiect, inclusiv într-un bloc, rămân întotdeauna; când nu are ce elimina, afișează <Message id="noUnreferencedLinetypes" />. Load din <Command id="LINETYPE" /> aduce înapoi unul.

## Missing

Caseta de dialog „Purge” și toate celelalte tipuri: straturi, stiluri de text și de cotare, grupuri, materiale, stiluri de linie de indicație multiplă, de tabel și vizuale, aplicații înregistrate, geometrie de lungime zero, obiecte text goale, date orfane și All. Setările Nested items și Orphaned data nu se pot schimba.

## Questions

### Care este aliasul comenzii PURGE în AutoCAD?

`PU`, apoi Enter sau tasta Spațiu. `-PU` este <Command id="-PURGE" />, forma pentru linia de comandă, pe care PURGE o rulează și ea aici. `_PURGE` merge în orice limbă a AutoCAD-ului.

### Cum șterg blocurile neutilizate în AutoCAD?

Tastați `PU`, alegeți <Keyword id="Blocks" />, apăsați Enter pentru toate numele și răspundeți <Keyword id="No" /> ca să le ștergeți pe toate fără să fiți întrebat de fiecare.

### De ce nu pot elimina un bloc cu PURGE?

Pentru că este folosit: o referință din desen îl plasează sau un bloc folosit îl conține, poate imbricat pe mai multe niveluri. Ștergeți-i referințele sau explodați blocurile care îl conțin, iar PURGE îl va putea elimina.

### Cum elimin straturile neutilizate în AutoCAD?

În AutoCAD, cu tipul Layers al comenzii PURGE. Aici încă nu, unde PURGE elimină blocuri și tipuri de linie; ștergeți în schimb un strat gol din paleta „Manager proprietăți straturi”.
