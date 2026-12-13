---
title: "Comanda 3DPOLY în AutoCAD: polilinie 3D"
metaTitle: "3DPOLY (3P) în AutoCAD: polilinie 3D"
description: "Comanda 3DPOLY (3P) din AutoCAD: polilinie 3D din segmente drepte, Z pe fiecare punct, Close, Undo, diferența față de PLINE. Încercați-o gratuit."
figure: "O polilinie 3D care urcă 15 la fiecare colț al unui dreptunghi de 60 pe 40 de pe sol, văzută dinspre sud-est."
sourceHash: "b74d0c411c73"
---

Comanda 3DPOLY desenează o polilinie 3D: segmente drepte prin puncte care au fiecare propriul Z, ca un singur obiect. Dați punctul de început, apoi un capăt pentru fiecare segment, până când Enter o încheie; chiar și un punct de început singur se păstrează, ca polilinie cu un singur vârf. Enter la punctul de început este refuzat cu <Message id="invalidPoint" />: nu există opțiunea Continue, pe care LINE o are. Un punct tastat cu Z îl păstrează, `30,0,15`; unul tastat fără Z, sau dat prin clic, se află la elevația planului de lucru, iar un punct fixat pe un obiect ia Z-ul obiectului în acel loc. Punctele se citesc în UCS-ul curent.

Spre deosebire de o <Command id="PLINE" />, nu are plan, arce, lățimi sau grosime, și se desenează continuă oricare i-ar fi tipul de linie, pe care îl păstrează. Întreaga polilinie este un singur pas pe care <Command id="U" /> îl anulează; Esc păstrează ce s-a desenat. PEDIT o editează cu o listă mai scurtă de opțiuni, iar opțiunea ei Spline curve îi potrivește o curbă netedă.

## Options

### Close

De la al doilea segment înainte: desenează un segment înapoi la punctul de început și se încheie.

### Undo

Anulează ultimul vârf și continuă de la cel dinaintea lui. Când nu mai rămâne niciun segment: <Message id="all3dSegmentsUndone" />.

## Missing

O polilinie 3D cu curbă potrivită arată „Niciuna” la rândul „Potrivire/Netezire” din paleta „Proprietăți”, unde AutoCAD spune Quadratic sau Cubic, și nu se poate schimba de acolo. Nu poate fi contur de hașură sau traseul comenzii ARRAYPATH, iar paleta nu are rândul Material. Introducerea dinamică cere punctul de început într-o singură casetă, cu Z-ul tastat după o a doua virgulă, unde AutoCAD arată câmpuri X, Y și Z. Meniurile care apar când cursorul stă pe manipulatoare: Stretch, Add Vertex, Remove Vertex și celelalte.

## Questions

### Care este aliasul comenzii 3DPOLY în AutoCAD?

`3P`, apoi Enter sau Spațiu. Funcționează și numele complet, și `_3DPOLY` în orice limbă a AutoCAD-ului.

### Care este diferența dintre PLINE și 3DPOLY?

O <Command id="PLINE" /> stă într-un singur plan și poate avea arce și lățimi. O polilinie 3D are doar segmente drepte, dar fiecare vârf poate fi la altă înălțime: un traseu de conducte, axul unui drum, un cablu.

### Cum desenez o polilinie 3D la înălțimi diferite?

Tastați fiecare punct cu Z-ul său, `x,y,z`, sau fixați pe obiecte aflate la înălțimile dorite. Cu introducerea dinamică, un punct de după primul este relativ: `60,0,15` merge 60 pe X și 15 în sus față de cel anterior.

### Cum netezesc o polilinie 3D?

Editați-o cu <Command id="PEDIT" /> și alegeți Spline curve: o curbă netedă încadrată de vârfuri. Decurve o îndreaptă din nou.
