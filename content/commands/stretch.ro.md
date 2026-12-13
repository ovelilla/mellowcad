---
title: "Comanda STRETCH în AutoCAD: deformare"
metaTitle: "STRETCH (S) în AutoCAD: deformare"
description: "Comanda STRETCH (S) din AutoCAD: fereastră de intersectare peste capete, punct de bază, al doilea punct și de ce uneori doar mută. Încercați-o gratuit."
figure: "Un dreptunghi și un cerc deformate cu 40 spre dreapta printr-o fereastră de intersectare peste latura dreaptă: colțurile din ea se mută, iar cercul odată cu ele."
sourceHash: "de8671fb4290"
---

Comanda STRETCH (deformare) mută partea unui desen prinsă de o fereastră de intersectare și deformează ce o leagă de rest. Selectați cu o fereastră de intersectare, trasă de la dreapta la stânga, sau cu un poligon de intersectare, peste capetele și vârfurile de mutat; apoi dați un punct de bază și un al doilea punct, ca la <Command id="MOVE" />. Ce prinde fereastra se mută cu acea distanță: capetele unei linii, vârfurile unei polilinii, capetele unui arc, conturul unei hașuri, punctele de origine ale unei cote. Ce se află în întregime în interiorul ei se mută întreg; un cerc, un text sau o referință de bloc se mută când centrul sau punctul de inserare este în interior. Obiectele selectate unul câte unul sau găsite cu Window se mută și ele întregi. Deformarea este un singur pas pe care Anulare îl ia înapoi.

## Options

### Displacement

Aleasă la solicitarea punctului de bază, sau cu Enter acolo, valoarea ei implicită: cere mutarea ca vector, `40,0` deformând cu 40 de-a lungul axei X. La al doilea punct, Enter face același lucru cu punctul de bază: coordonatele lui sunt mutarea.

## Missing

Un arc de elipsă cu un capăt în fereastră, pe care AutoCAD îl remodelează: aici se mută întreg dacă centrul e în fereastră, altfel rămâne pe loc. O hașură neasociativă prinsă parțial, pe care AutoCAD o lasă unde este. Textul unei cote, în poziția lui implicită, rămâne pe loc când doar el este prins.

## Questions

### Care este aliasul comenzii STRETCH în AutoCAD?

`S`, apoi Enter sau tasta Spațiu. Merge și numele complet, iar `_STRETCH` în orice limbă a AutoCAD-ului.

### De ce STRETCH doar mută obiectele?

Pentru că obiectul întreg se află în fereastră sau l-ați selectat cu clic: STRETCH le mută pe acestea întregi. Trageți o fereastră de intersectare, de la dreapta la stânga, doar peste capetele pe care vreți să le mutați.

### Cum deformez cu o distanță exactă?

Dați punctul de bază, apoi tastați mutarea: `40,0` deformează cu 40 de-a lungul axei X, citit relativ la punctul de bază când introducerea dinamică este activată. Sau îndreptați cursorul în direcția dorită, cu modul ortogonal sau urmărirea polară, și tastați doar distanța.

### Pot deforma un bloc în AutoCAD?

O referință de bloc se mută întreagă când punctul ei de inserare este în fereastră și rămâne pe loc când nu este: conținutul ei nu se deformează. Explodați-o mai întâi cu <Command id="EXPLODE" /> ca să-i deformați piesele.
