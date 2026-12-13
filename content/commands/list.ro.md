---
title: "Comanda LIST în AutoCAD: proprietățile obiectelor"
metaTitle: "LIST (LI) în AutoCAD: proprietățile obiectelor"
description: "Cum arată LIST (LI, LS) din AutoCAD tipul, stratul, culoarea, punctele, lungimea și aria fiecărui obiect, în linia de comandă. Încercați-o gratuit în browser."
figure: "LIST pe gaura unei plăci: stratul, centrul, raza, circumferința și aria cercului."
sourceHash: "d0b3730b0833"
---

Comanda LIST (listare) scrie în linia de comandă un raport despre fiecare obiect selectat, cu coloanele și cuvintele din AutoCAD 2027. Fiecare începe cu tipul, stratul și spațiul obiectului, apoi culoarea, tipul de linie, grosimea de linie și grosimea, acolo unde nu sunt După strat sau zero, apoi ce are tipul respectiv: capetele, lungimea, unghiul și diferențele de coordonate ale unei linii; centrul, raza, circumferința și aria unui cerc; unghiurile și lungimea unui arc; vârfurile, lățimile, aria și lungimea unei polilinii; punctele de control și de potrivire ale unei spline; stilul, înălțimea și alinierea unui text; tipul, punctele și stilul unei cote; modelul, scara și aria unei hașuri; numele, punctul de inserare, scările și atributele unei referințe de bloc; rândurile și elementele unei matrice; aria, perimetrul și caseta de delimitare a unei regiuni.

Punctele sunt în UCS-ul curent, lungimile cu precizia desenului, iar unghiurile cu AUPREC. Obiectele selectate înainte de LIST sunt listate imediat, fără solicitare, iar Enter fără nimic selectat o încheie fără niciun mesaj. Toate rândurile vin deodată: fereastra de text a AutoCAD-ului se oprește la `Press ENTER to continue:` la fiecare ecran plin, pe când istoricul de aici derulează. Nu există rândul `Handle`: obiectele de aici nu au identificatori.

## Missing

Aria unei polilinii deschise netezite (curve fit): aici este aria curbei închise de coarda ei, iar a AutoCAD-ului este mai mare. Lungimea unei spline este exactă aici, unde a AutoCAD-ului este o aproximare apropiată. O DIMANGULAR făcută din două linii este listată prin cele trei puncte ale ei, iar nicio cotă nu este vreodată `associative: yes`. O hașură făcută într-un UCS rotit este listată cu unghiul și originea pe care le are în sistemul de coordonate universal, nu cu cele date în acel UCS. Pauza și fereastra de text ale AutoCAD-ului. Ce nu au obiectele de aici: După bloc, grosimea de linie Default, transparența, grupurile, stilurile de imprimare, materialele și direcția de scriere a textului unei linii de indicație.

## Questions

### Care este aliasul comenzii LIST în AutoCAD?

`LI` sau `LS`, apoi Enter sau tasta Spațiu. Funcționează și numele întreg, iar `_LIST` în orice limbă a AutoCAD-ului.

### Ce arată comanda LIST?

Tot ce spune LIST din AutoCAD despre obiect: tipul, stratul, spațiul și proprietățile care nu sunt După strat, apoi geometria lui, fiecare punct și fiecare lungime ca numere. Selectați mai multe obiecte și fiecare își primește raportul.

### Cum aflu lungimea sau aria unui obiect?

Listați-l cu LIST: lungimea unei linii, circumferința și aria unui cerc, lungimea sau perimetrul și aria unei polilinii. Ca să adunați mai multe arii, folosiți <Command id="AREA" />.

### Cum văd coordonatele capetelor unei linii?

Listați linia cu LIST: `from point` și `to point`, în UCS-ul curent. Pentru un singur punct, <Command id="ID" /> cu o fixare pe obiect.

### Care este diferența dintre LIST și PROPERTIES?

LIST scrie un raport pe care îl citiți și îl copiați din istoric. <Command id="PROPERTIES" /> arată aceleași valori într-o paletă, unde le puteți modifica.
