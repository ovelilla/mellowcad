---
title: "Comanda ARRAY în AutoCAD: matrice rectangulară, polară și pe traseu"
metaTitle: "ARRAY (AR) în AutoCAD: matrice"
description: "Comanda ARRAY (AR) din AutoCAD, solicitare cu solicitare: matrice rectangulară, polară și pe traseu, editată live înainte de a fi creată. Încercați-o gratuit."
figure: "Un pătrat și cercul său multiplicate în matrice cu valorile implicite: Enter pentru o matrice rectangulară, 4 coloane și 3 rânduri."
sourceHash: "5e0a412c9f13"
---

Comanda ARRAY (matrice) copiază o selecție după un model: pe coloane și rânduri, în jurul unui centru sau de-a lungul unui traseu. Cere obiectele, apoi tipul de matrice, Enter alegând una rectangulară, și predă selecția comenzii <Command id="ARRAYRECT" />, <Command id="ARRAYPOLAR" /> sau <Command id="ARRAYPATH" />, care continuă fără să mai ceară obiectele. Fiecare arată matricea imediat și o editează live, prin opțiunile și manipulatoarele ei, până când Enter o creează: un singur obiect matrice, sau copii separate dacă ați spus că nu trebuie să fie asociativă. Întreaga rulare este un singur pas de anulare, iar Enter în linia de comandă repetă ARRAY.

## Options

### Rectangular

Coloane și rânduri, și niveluri suprapuse pe Z dacă le doriți: <Command id="ARRAYRECT" />. Începe cu 4 coloane și 3 rânduri, la o distanță de o dată și jumătate dimensiunea selecției.

### PAth

De-a lungul unei linii, al unui arc, al unui cerc sau al unei polilinii: <Command id="ARRAYPATH" />. Cere curba traseului, apoi așază elementele de-a lungul ei, fiecare rotit pe măsură ce traseul își schimbă direcția.

### POlar

În jurul unui punct central: <Command id="ARRAYPOLAR" />. Cere centrul și începe cu 6 elemente pe o rotație completă.

## Missing

Tipul propus este întotdeauna Rectangular: ARRAYTYPE, variabila care stabilește valoarea implicită în AutoCAD, nu este citită.

## Questions

### Care este aliasul comenzii ARRAY în AutoCAD?

`AR`, apoi Enter sau tasta Spațiu. Funcționează și numele complet, și `_ARRAY` în orice limbă a AutoCAD-ului. <Command id="ARRAYRECT" />, <Command id="ARRAYPOLAR" /> și <Command id="ARRAYPATH" /> nu au alias, iar tastate în întregime sar peste întrebarea despre tip.

### Cum fac o matrice circulară?

Alegeți <Keyword id="POlar" />, sau rulați <Command id="ARRAYPOLAR" />, și selectați punctul central: selecția se copiază în jurul lui, la început în 6 elemente. Schimbați numărul cu <Keyword command="ARRAYPOLAR" id="Items" /> și stabiliți unghiul pe care îl umplu cu <Keyword command="ARRAYPOLAR" id="Fill angle" />.

### Cum explodez o matrice?

Selectați-o și rulați <Command id="EXPLODE" />: matricea devine obiectele elementelor ei, fiecare obiect pe stratul său. Pentru copii separate de la început, răspundeți <Keyword command="ARRAYRECT" id="No" /> la <Keyword command="ARRAYRECT" id="ASsociative" /> înainte să apăsați Enter.

### Cum modific o matrice după ce a fost creată?

Selectați-o. Manipulatoarele ei o modifică: pătratul din punctul de bază o mută, săgețile stabilesc numerele și distanțele, iar un număr tastat cât timp o săgeată de număr este activă devine numărul. Paleta „Proprietăți” îi listează coloanele, rândurile și distanțele, sau elementele și unghiurile, ca să le tastați din nou. ARRAYEDIT nu există încă.
