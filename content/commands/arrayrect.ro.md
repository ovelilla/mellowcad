---
title: "Comanda ARRAYRECT în AutoCAD: matrice rectangulară"
metaTitle: "Matrice rectangulară în AutoCAD: ARRAYRECT"
description: "Comanda ARRAYRECT din AutoCAD, solicitare cu solicitare: coloane, rânduri și niveluri, distanțele dintre ele, asociativă sau nu. Încercați-o gratuit."
figure: "Un pătrat și cercul său în 5 coloane și 3 rânduri, la distanțe de 16 și 14: întâi numărul, apoi distanța."
sourceHash: "27ed7142411e"
---

Comanda ARRAYRECT copiază o selecție pe coloane și rânduri, și pe niveluri dacă le doriți, ca un singur obiect matrice. Cere obiectele, spune tipul și dacă matricea este asociativă și o arată imediat: 4 coloane de-a lungul axei X a UCS-ului și 3 rânduri de-a lungul axei Y, la o distanță de o dată și jumătate dimensiunea selecției. Apoi o singură solicitare o editează live până când Enter o creează, prin opțiunile ei sau prin manipulatoarele previzualizării, ca în AutoCAD: faceți clic pe una dintre săgeți, apoi faceți clic acolo unde trebuie să ajungă sau tastați un număr, pentru a stabili un număr sau o distanță. Esc creează și el matricea în acel moment. Obiectele selectate devin primul ei element.

## Options

### ASsociative

<Keyword id="Yes" />, valoarea implicită, creează un singur obiect matrice: manipulatoarele și paleta „Proprietăți” îl modifică ulterior, iar <Command id="EXPLODE" /> îl desface în elementele sale. <Keyword id="No" /> creează copii separate lângă obiectele selectate. Răspunsul se păstrează pe durata sesiunii, și pentru ARRAYPOLAR și ARRAYPATH.

### COUnt

Numărul de coloane, apoi de rânduri, de la 1 la 32767 fiecare.

### Spacing

Distanța dintre coloane, apoi dintre rânduri, negativă spre stânga sau în jos. Sau <Keyword id="Unit cell" />: cele două colțuri ale unui dreptunghi ale cărui laturi sunt cele două distanțe.

### COLumns

Numărul de coloane și distanța dintre ele.

### Rows

Numărul de rânduri, distanța dintre ele și o elevație cu care fiecare rând se ridică față de cel dinainte.

### Levels

Copii suprapuse de-a lungul axei Z a UCS-ului: numărul de niveluri, apoi distanța dintre ele, sau cu <Keyword id="Total" /> distanța de la primul nivel la ultimul.

### eXit

Creează matricea și încheie comanda, ca Enter.

## Missing

Base point; Total la distanțele dintre coloane și dintre rânduri (Levels îl are); Expression, care leagă o valoare de parametrii desenului. ARRAYEDIT și ARRAYCLOSE, care editează sursa unei matrice sau îi înlocuiesc elementele. Așadar fila „Matrice” pe care o deschide o matrice selectată nu are Base Point, Options sau Close Array. Meniurile manipulatoarelor matricei (Column Count, Total Column Spacing, Axis Angle…) și Ctrl pentru a trece prin ele, deci o distanță totală sau un unghi al axei nu se pot stabili de la un manipulator; nici un manipulator nu își scrie liniile în linia de comandă. „Bază X” și „Bază Y” din paletă nu se pot tasta din nou.

## Questions

### Cum pornesc o matrice rectangulară?

Tastați `ARRAYRECT`, care nu are alias, sau `AR` pentru <Command id="ARRAY" /> și Enter la întrebarea ei, deoarece rectangulară este valoarea implicită. Selectați obiectele și apăsați Enter: matricea se desenează imediat, gata de editat.

### Cum stabilesc distanța dintre rânduri și coloane?

Alegeți <Keyword id="Spacing" /> și tastați distanța dintre coloane, apoi dintre rânduri; una negativă merge spre stânga sau în jos. Cu <Keyword id="Unit cell" />, două colțuri le dau pe amândouă deodată. Sau trageți săgețile de la a doua coloană și de la al doilea rând.

### Cum fac din copii obiecte separate?

Alegeți <Keyword id="ASsociative" /> și răspundeți <Keyword id="No" /> înainte să apăsați Enter: fiecare copie este un obiect de sine stătător. O matrice asociativă se poate desface ulterior în elementele sale cu <Command id="EXPLODE" />.

### Cum fac o matrice 3D?

Alegeți <Keyword id="Levels" />: rândurile și coloanele se copiază în sus de-a lungul axei Z a UCS-ului, în câte niveluri spuneți, la distanța pe care o dați. <Keyword id="Rows" /> cere și o elevație, care ridică fiecare rând față de cel dinainte.
