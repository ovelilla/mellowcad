---
title: "Exercițiu AutoCAD 2D: masă rotundă cu scaune"
metaTitle: "Exercițiu AutoCAD: masă rotundă cu șase scaune"
description: "Desenați în AutoCAD o masă rotundă cu șase scaune: un scaun, apoi o matrice polară în jurul centrului mesei și cotele, pas cu pas. Gratuit, online."
figure: "Masă rotundă de Ø120 cu șase scaune, în plan, cotată în centimetri."
sourceHash: "1e307bf5e17a"
---

Desenați o masă rotundă de Ø120 cu șase scaune, în centimetri: fiecare scaun are un șezut de 44 × 40 cu colțurile racordate cu raza 4 și un spătar adânc de 8, iar partea lui din față este la distanța 8 de marginea mesei. Desenați un scaun deasupra mesei și lăsați o matrice polară să le plaseze pe toate șase. Scara cotelor desenului este setată pentru centimetri.

## Steps

### Desenați masa [#table]

Pe stratul „Contur”, comanda <Command id="CIRCLE" /> în `0,0`, <Keyword command="CIRCLE" id="Diameter" /> `120`.

### Desenați un scaun [#chair]

Șezutul, deasupra mesei: comanda <Command id="RECTANG" /> cu <Keyword command="RECTANG" id="Fillet" /> `4`, de la `-22,68` până la `44,40` față de acesta. Apoi spătarul, cu raza de racordare readusă la `0`, de la `-22,108` până la `44,8` față de acesta. Comanda <Command id="RECTANG" /> își păstrează raza de racordare până când o schimbați.

### Dispuneți scaunele în matrice [#array]

Comanda <Command id="ARRAYPOLAR" /> (matrice polară): selectați șezutul și spătarul, apăsați Enter, indicați centrul mesei, `0,0`, apoi <Keyword command="ARRAYPOLAR" id="Items" />, `6`. Fiecare scaun se întoarce pe măsură ce este plasat, așa că toate șase stau cu fața spre masă.

### Cotați desenul [#dimensions]

Pe stratul „Cote”, comanda <Command id="DIMDIAMETER" /> pe masă, plasată în interior, și <Command id="DIMLINEAR" /> pentru lățimea scaunului de sus, 44, și adâncimea lui cu tot cu spătar, 48.
