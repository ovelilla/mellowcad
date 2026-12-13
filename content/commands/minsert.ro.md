---
title: "Comanda MINSERT în AutoCAD: bloc în rânduri și coloane"
metaTitle: "MINSERT în AutoCAD: inserare multiplă de bloc"
description: "Cum plasează MINSERT din AutoCAD un bloc în rânduri și coloane ca un singur obiect, ce întreabă și de ce EXPLODE îl refuză. Încercați-o gratuit în browser."
figure: "Un scaun transformat în bloc, apoi așezat de MINSERT în trei rânduri de câte cinci: un singur obiect."
sourceHash: "d43a50bbc8fe"
---

Comanda MINSERT (inserare multiplă) inserează de mai multe ori un bloc definit în desen, în rânduri și coloane, ca un singur obiect. Întreabă ce întreabă <Command id="-INSERT" /> — numele blocului (Enter îl ia pe cel propus, ultimul bloc inserat), punctul de inserare, factorii de scară pe X și pe Y și unghiul de rotire —, apoi numărul de rânduri și numărul de coloane (Enter înseamnă 1), apoi distanța dintre rânduri și distanța dintre coloane. Sunt cerute doar distanțele de care au nevoie numerele date, iar un rând cu o coloană este o simplă referință de bloc. Un bloc cu atribute le cere valorile la sfârșit, o singură dată, iar fiecare copie le arată.

Rândurile merg de-a lungul axei Y a blocului, iar coloanele de-a lungul axei X, ambele rotite cu unghiul de rotire; distanțele sunt în unități de desen, oricare ar fi scara, iar una negativă așază copiile în jos sau spre stânga. La distanța dintre rânduri, două puncte indică în schimb o celulă unitate: lățimea ei este distanța dintre coloane, iar înălțimea, distanța dintre rânduri. Rezultatul este blocul MInsert al AutoCAD-ului: se mută, se copiază, se rotește, se scalează și se oglindește ca un întreg, <Command id="LIST" /> îi adaugă rândurile și coloanele, iar paleta „Proprietăți” le arată ca „Coloane”, „Distanță între coloane”, „Rânduri” și „Distanță între rânduri”, fiecare de tastat. <Command id="EXPLODE" /> îl numără ca inserat multiplu și îl lasă întreg, cum face AutoCAD. Un DXF îl deschide și îl salvează ca pe cel al AutoCAD-ului.

## Options

### ?

La numele blocului: listează blocurile din desen, cum face <Command id="BLOCK" />, și se încheie.

### Scale

La punctul de inserare: cere un singur factor pentru ambele axe, apoi cere din nou punctul. După punct, factorii pe X și pe Y nu mai sunt ceruți.

### Rotate

La punctul de inserare: cere unghiul, care rotește fiecare copie și tot ansamblul, apoi cere din nou punctul. După punct, rotirea nu mai este cerută.

## Missing

La punctul de inserare, Basepoint, X, Y și Z, iar la scara pe X, Corner și XYZ, așa cum îi lipsesc și lui -INSERT; caracterul `~`, care deschide un fișier de desen; blocurile adnotative, care aici nu există. O cotă liniară selectează tot obiectul MINSERT, nu un obiect din interiorul uneia dintre copii. Annotative, Block Unit și Unit factor din paleta „Proprietăți”.

## Questions

### Ce este comanda MINSERT în AutoCAD?

Inserare multiplă: plasează un bloc într-o dispunere dreptunghiulară, pe rânduri și coloane, ca un singur obiect. Numărul de rânduri și coloane sau spațierea se schimbă ulterior în paleta „Proprietăți”.

### Cum explodez un bloc MINSERT?

Nu se poate: <Command id="EXPLODE" /> spune că a fost inserat multiplu și îl lasă așa, în AutoCAD ca și aici, chiar și după ce rândurile și coloanele lui sunt setate la 1. Inserați blocul din nou cu <Command id="-INSERT" /> sau așezați copiile cu <Command id="ARRAYRECT" />, a cărei matrice se explodează în elementele ei.

### Are MINSERT un alias?

Nu: AutoCAD nu îi dă comenzii MINSERT niciun alias și niciun buton pe panglică, așa că tastați `MINSERT` întreg. `_MINSERT` funcționează în orice limbă a AutoCAD-ului.

### Care este diferența dintre MINSERT și ARRAY?

MINSERT repetă un bloc ca o singură referință, care nu poate fi explodată. <Command id="ARRAYRECT" /> repetă orice obiecte ca o matrice asociativă, cu manipulatoare pentru schimbarea numărului și a spațierii, pe care <Command id="EXPLODE" /> o desface.
