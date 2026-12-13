---
title: "Exercițiu AutoCAD 3D: roată de curea"
metaTitle: "Exercițiu AutoCAD 3D: roată de curea (REVOLVE)"
description: "Modelați în AutoCAD 3D o roată de curea: semisecțiunea, o polilinie închisă, devine solid prin revoluție în jurul axei Y, pas cu pas. Exersați 3D gratuit."
figure: "Semisecțiunea roții de curea lângă axa ei, cu distanțele față de axă cotate."
model: "Roata de curea drept solid, văzută din sud-est în stilul vizual Conceptual."
sourceHash: "f9c2a81b39fe"
---

Modelați această roată de curea prin revoluția semisecțiunii ei în jurul axei, în milimetri: un alezaj de Ø20, un butuc lung de 30 și de Ø40, un disc gros de 10 și o obadă lată de 24, de la Ø90 la Ø110, centrată pe butuc. Secțiunea se desenează prin distanțele față de axă, care urcă pe axa Y, așa că fiecare diametru se desenează pe jumătate.

## Steps

### Desenați semisecțiunea [#profile]

Pe stratul „Contur”, o singură polilinie închisă cu <Command id="PLINE" /> de la `10,0`, fiecare punct următor ca pas față de cel anterior: `10,0`, `0,10`, `25,0`, `0,-7`, `10,0`, `0,24`, `-10,0`, `0,-7`, `-25,0`, `0,10` și `-10,0`, apoi <Keyword command="PLINE" id="Close" />.

### Orientați vederea [#view]

Comenzile <Command id="-VIEW" /> și <Keyword command="VIEW" id="SEiso" /> o arată din sud-est și de sus; <Command id="VSCURRENT" /> și <Keyword command="VSCURRENT" id="Conceptual" /> umbresc fețele, ceea ce pune cel mai bine în valoare o piesă strunjită.

### Generați solidul prin revoluție [#revolve]

Comanda <Command id="REVOLVE" /> (revoluție): selectați secțiunea și apăsați Enter, apoi <Keyword command="REVOLVE" id="Y" />: axa Y este axa roții. Enter acceptă unghiul implicit, o rotație completă. <Command id="ZOOM" /> <Keyword command="ZOOM" id="Extents" /> o încadrează, iar un factor de scară de `0.8x` lasă spațiu în jurul ei.
