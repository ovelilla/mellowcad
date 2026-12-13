---
title: "Comanda RAY în AutoCAD: desenarea unei semidrepte"
metaTitle: "RAY în AutoCAD: semidreaptă până la infinit"
description: "Cum desenează comanda RAY din AutoCAD linii de construcție care pornesc dintr-un punct și merg la infinit, și cum devin linii. Încercați-o gratuit."
figure: "Semidrepte dintr-un singur punct de start prin trei puncte, fiecare continuând dincolo de marginea vederii."
sourceHash: "732d6e8c23de"
---

Comanda RAY (semidreaptă) desenează semidrepte: linii de construcție care pornesc dintr-un punct și merg la infinit într-o singură direcție. Indicați punctul de start, apoi un punct de trecere: semidreapta pornește din primul și trece prin al doilea. Fiecare punct următor face o nouă semidreaptă din același punct de start, până când Enter încheie comanda. Un punct de trecere aflat chiar în punctul de start este refuzat cu <Message id="invalid" />. Fiecare semidreaptă se află pe stratul curent, cu culoarea, tipul de linie și grosimea de linie curente.

O semidreaptă traversează vederea oricât ați face panoramare sau zoom, iar dreptunghiul care cuprinde desenul o lasă deoparte, ca în AutoCAD. Fixarea pe obiect Capăt îi găsește punctul de start, iar Cel mai apropiat punct, Perpendiculară și Punct de intersecție funcționează de-a lungul ei. <Command id="TRIM" /> și <Command id="BREAK" /> transformă porțiunea care conține punctul de start într-o linie, iar <Command id="EXTEND" /> duce punctul de start înapoi până la o muchie din spatele lui. <Command id="XLINE" /> desenează linii care merg în ambele sensuri.

## Missing

LENGTHEN și JOIN pe o semidreaptă nu sunt încă verificate față de AutoCAD și nici meniurile manipulatoarelor ei.

## Questions

### Ce face comanda RAY în AutoCAD?

Desenează o linie de construcție cu un început: pornește dintr-un punct și continuă la nesfârșit într-o direcție. Folosiți-o ca referință după care desenați, apoi retezați-o într-o linie sau ștergeți-o.

### Are RAY un alias?

Nu: AutoCAD nu îi dă comenzii RAY niciun alias, așa că tastați `RAY` întreg. Se află în panoul extins „Desenare” al panglicii, iar aici printre instrumentele de desenare, lângă „Linie de construcție”.

### Cum opresc o semidreaptă la o linie?

Retezați-o: rulați <Command id="TRIM" /> și indicați partea de dincolo de linie. Ce rămâne de la punctul de start până la linie este un obiect linie.

### Care este diferența dintre o semidreaptă și o linie?

O linie are două capete; o semidreaptă are unul, punctul de start, și continuă fără sfârșit. Într-un fișier DXF, o semidreaptă se salvează ca RAY și se deschide la fel.
