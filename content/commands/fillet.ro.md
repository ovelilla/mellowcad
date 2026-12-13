---
title: "Comanda FILLET în AutoCAD: racordarea colțurilor"
metaTitle: "FILLET (F) în AutoCAD: racordare"
description: "Cum funcționează comanda FILLET (F) din AutoCAD: raza, două linii, colțurile unei polilinii, raza 0 și Multiple. Încercați-o gratuit în browser."
figure: "Patru linii, apoi Radius 15 și Multiple: două colțuri racordate, două lăsate ascuțite."
sourceHash: "f97d737f74a9"
---

Comanda FILLET (racordare) rotunjește colțul dintre două obiecte cu un arc având raza pe care o dați, retezând sau extinzând fiecare obiect până la el. Primul ei rând spune modul și raza curentă; apoi alegeți primul obiect și pe al doilea, fiecare pe partea de păstrat, iar comanda se încheie. Acceptă linii, arce, cercuri, elipse, curbe spline și segmentele unei polilinii 2D. Nu este nevoie ca două linii să se întâlnească: sunt extinse până la arc, ca în AutoCAD. Cu raza 0, sau ținând apăsat Shift la al doilea clic, face în schimb un colț ascuțit.

## Options

### Undo

Retrage ultima racordare, <Keyword id="Polyline" /> sau rază dată în această rulare a comenzii FILLET, câte una. Când nu mai are nimic de retras, spune <Message id="commandCompletelyUndone" />

### Polyline

Cere o polilinie 2D și racordează fiecare colț în care se întâlnesc două segmente ale ei, într-un singur pas, apoi spune câte a racordat și peste câte a trecut, paralele sau prea scurte pentru rază. Un dreptunghi desenat cu <Command id="RECTANG" /> este o astfel de polilinie.

### Radius

Cere raza, oferită și la a doua solicitare. Este a desenului (FILLETRAD): următoarea comandă FILLET pornește cu ea, iar ea se salvează odată cu desenul. 0 face colțuri ascuțite; o rază negativă este refuzată.

### Multiple

Cere din nou primul obiect după fiecare racordare, ca să racordați colț după colț fără să o luați de la capăt, până la Enter.

## Missing

Trim: obiectele sunt întotdeauna retezate sau extinse până la arc, ca la TRIMMODE 1, valoarea implicită a AutoCAD-ului; No trim nu este oferit. Arcul nu preia scara tipului de linie a celui de-al doilea obiect, pentru că aici niciun obiect nu are una proprie. Înainte de clic, sfatul ecran arată solicitarea, nu motivul pentru care o pereche nu poate fi racordată, iar niciun lacăt nu marchează un obiect de pe un strat blocat. Câteva perechi rare de elipse sau curbe spline se termină altfel: o curbă spline închisă cu o linie la raza 0, un arc care doar atinge decalarea unei elipse și o astfel de pereche într-un plan înclinat.

## Questions

### Care este aliasul comenzii FILLET în AutoCAD?

`F`, apoi Enter sau tasta Spațiu. Merge și numele întreg, iar `_FILLET` în orice limbă a AutoCAD-ului.

### Cum racordez două linii?

Alegeți <Keyword id="Radius" />, tastați-o, apoi alegeți fiecare linie pe partea pe care doriți să o păstrați. Liniile care nu se întâlnesc sunt extinse până la arc, iar cele care se intersectează sunt retezate până la el. Două linii paralele sunt unite printr-un semicerc, oricare ar fi raza. O linie și un segment de polilinie sunt unite într-o singură polilinie.

### Ce face o rază de racordare 0?

Face un colț ascuțit: fiecare linie este retezată sau extinsă până când se întâlnesc, iar niciun arc nu este desenat. Ca să faceți un singur colț ascuțit fără să schimbați raza, țineți apăsat Shift când alegeți al doilea obiect.

### De ce nu funcționează FILLET?

Spune motivul la linia de comandă. <Message id="filletRadiusTooLarge" /> înseamnă că arcul nu încape între linii; <Message id="segmentsNotConsecutive" />, că două segmente ale aceleiași polilinii sunt prea departe unul de altul; textele, blocurile, cotele și hașurile sunt refuzate, despre obiectele aflate la înălțimi diferite se spune că nu sunt coplanare, iar un obiect de pe un strat blocat nu este acceptat.

### Cum racordez muchiile unui solid 3D?

Rulați <Command id="FILLETEDGE" />: alegeți <Keyword command="FILLETEDGE" id="Radius" /> dacă raza nu este cea afișată, alegeți muchiile solidului, apoi apăsați Enter, și încă o dată Enter ca să acceptați racordarea. Funcționează pe solide 3D, care aici sunt încă parțiale.
