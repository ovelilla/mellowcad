---
title: "Comanda PROPERTIES în AutoCAD: paleta „Proprietăți”"
metaTitle: "PROPERTIES (PR, Ctrl+1) în AutoCAD"
description: "Cum funcționează paleta „Proprietăți” din AutoCAD (PR, Ctrl+1): rândurile „General” și „Geometrie”, valori diferite, un tip pe rând. Încercați-o gratuit."
figure: "Un cerc selectat la solicitarea Command, cu manipulatoarele vizibile, apoi PROPERTIES: paleta se deschide lângă desen, cu rândurile cercului."
sourceHash: "c8d7627a41a5"
---

Comanda PROPERTIES deschide paleta „Proprietăți”. Ca în AutoCAD, este o paletă, nu o casetă de dialog: rămâne deschisă cât timp selectați și desenați, flotantă deasupra desenului sau andocată lângă el, până când <Command id="PROPERTIESCLOSE" /> o închide. Ctrl+1 o afișează și o ascunde, iar tastată cu apostrof, `'PROPERTIES`, se deschide în timpul unei comenzi în curs. Închisă la început, ca în AutoCAD, se deschide din nou la următoarea vizită dacă ați lăsat-o deschisă.

Cu obiecte selectate, le arată proprietățile, iar pe una o schimbați tastând sau alegând o valoare nouă în rândul ei. Mai întâi vine categoria „General”, în ordinea din AutoCAD: „Culoare”, „Strat”, „Tip de linie”, „Grosime de linie” și „Grosime”, cu `*VARIAZĂ*` acolo unde obiectele selectate diferă. Sub ea, rândurile proprii fiecărui tip: punctele de start și de capăt, lungimea și unghiul unei linii; centrul, raza, diametrul, circumferința și aria unui cerc; cele ale unui arc, ale unei elipse, vârfurile și lățimile unei polilinii, punctele unei curbe spline, cele ale unui text, ale unei referințe de bloc. Coordonatele sunt în UCS-ul curent, iar rândurile care doar informează, cum ar fi lungimea unei linii, sunt estompate. Lista verticală din partea de sus arată „Toate” și fiecare tip cu numărul de obiecte: alegeți unul pentru a vedea și edita doar acel tip. Fără nimic selectat, „General” arată stratul, culoarea, tipul de linie și grosimea de linie curente, pe care le setați acolo pentru obiectele noi. Fiecare modificare este un singur pas pe care <Command id="U" /> îl anulează. Categoriile ei se pliază din antetele lor și fiecare rămâne pliată sau deschisă pentru acel tip de obiect pe acest dispozitiv, așa cum le păstrează AutoCAD.

## Missing

„Scară tip de linie” din „General” pentru mai multe obiecte deodată sau, fără selecție, pentru cele noi (CELTSCALE); Plot style, Transparency și Hyperlink, precum și Material. Rândurile de geometrie ale mai multor obiecte de același tip deodată, conținutul unui text și valorile atributelor nu se pot edita aici. Cele trei butoane de lângă lista tipurilor (Toggle value of PICKADD Sysvar, Select Objects, Quick Select) și, fără nimic selectat, toate categoriile în afară de „General”.

## Questions

### Care este comanda rapidă pentru PROPERTIES în AutoCAD?

Ctrl+1, care și ascunde din nou paleta. Tastat: `PR`, `CH` sau `MO`, apoi Enter sau tasta Spațiu. Merge și numele întreg, precum și `_PROPERTIES` în orice limbă a AutoCAD-ului.

### A dispărut paleta „Proprietăți”: cum o readuc?

Apăsați Ctrl+1 sau tastați `PR`: paleta reapare unde ați lăsat-o, flotantă sau andocată lângă desen. Ctrl+1 apăsat cât timp este afișată o ascunde, iar de obicei așa a dispărut.

### Cum schimb proprietățile mai multor obiecte deodată în AutoCAD?

Selectați-le pe toate, apoi modificați rândul: fiecare obiect selectat primește valoarea nouă. Un rând ale cărui valori diferă arată `*VARIAZĂ*` până când îl setați. Pentru a schimba, de exemplu, doar cercurile dintre ele, alegeți acel tip în lista verticală din partea de sus.

### Care este diferența dintre PROPERTIES și MATCHPROP?

PROPERTIES arată și setează valorile obiectelor selectate. <Command id="MATCHPROP" /> le copiază de la un obiect la altele, fără să tastați vreo valoare.
