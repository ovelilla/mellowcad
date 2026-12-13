---
title: "Comanda DIVIDE în AutoCAD: împărțire în părți egale"
metaTitle: "DIVIDE (DIV) în AutoCAD: împărțire egală"
description: "Comanda DIVIDE (DIV) din AutoCAD: puncte sau blocuri în părți egale ale unei linii, unui cerc, arc sau polilinii, și de ce nu se văd. Încercați-o gratuit."
figure: "PDMODE 3 ca punctele să apară drept cruciulițe, apoi o linie împărțită în 5 și un cerc în 6, care pornește de la punctul lui de 0°."
sourceHash: "6f3c52078466"
---

Comanda DIVIDE (împărțire) marchează un obiect în părți egale. Selectați o linie, un arc, un cerc, o elipsă, un arc de elipsă, o polilinie, o polilinie 3D sau o curbă spline, făcând clic pe obiect sau tastând un punct de pe el, apoi dați numărul de segmente, de la 2 la 32767: DIVIDE pune un obiect punct la fiecare diviziune și se încheie. Nu taie obiectul, care rămâne întreg. Un obiect deschis împărțit în 5 primește 4 puncte, de la începutul lui; unul închis primește 5, printre care și începutul: un cerc de la punctul lui de 0°, în sens trigonometric, o polilinie închisă de la primul ei vârf. Punctele stau pe obiect, la înălțimea lui, pe stratul curent, cu culoarea, tipul de linie și grosimea de linie curente.

Punctele sunt desenate după stilul de punct al desenului, iar cel implicit este un punct mic care se ascunde sub linie: setați mai întâi o figură vizibilă cu <Command id="PTYPE" /> sau PDMODE. Toată împărțirea este un singur pas pe care <Command id="U" /> îl anulează, iar punctele ei sunt setul de selecție anterior (Previous), gata de șters sau de mutat. Orice alt obiect, un text sau o referință de bloc, primește <Message id="cannotDivideObject" />, iar comanda se încheie. Lista verticală „Puncte” din instrumentele de desenare pornește și ea DIVIDE.

## Options

### Block

În locul punctelor, referințe ale unui bloc existent deja în desen: dați numele lui, apoi dacă fiecare să fie aliniată cu obiectul, <Keyword id="Yes" /> (implicit) sau <Keyword id="No" />, apoi numărul de segmente. Aliniată, fiecare referință se rotește cu obiectul în locul ei, de-a lungul unei linii sau tangentă la un arc; nealiniată, fiecare păstrează axa X a UCS-ului. Un nume în spatele căruia nu există niciun bloc este refuzat, iar numele este cerut din nou. Atributele variabile ale blocului sunt omise, ca în AutoCAD.

## Missing

Elicea, pe care MellowCAD nu o poate desena încă. Blocurile de-a lungul unui obiect care nu se află în planul UCS-ului sunt așezate în planul UCS-ului, unde ajutorul AutoCAD-ului le pune în planul propriu al obiectului. Punctele unui cerc pornesc întotdeauna de-a lungul axei X a UCS-ului, unde AutoCAD le pornește de la unghiul de fixare, SNAPANG, pe care MellowCAD nu îl are.

## Questions

### Care este aliasul comenzii DIVIDE în AutoCAD?

`DIV`, apoi Enter sau tasta Spațiu. Merge și numele întreg, iar `_DIVIDE` în orice limbă a AutoCAD-ului.

### De ce nu funcționează comanda DIVIDE?

Cel mai probabil funcționează: punctele sunt acolo, desenate ca puncte mici pe linie. Deschideți <Command id="PTYPE" /> (`DDPTYPE`) și alegeți o cruciuliță sau un cerc, sau tastați PDMODE și `3`: toate punctele din desen se schimbă deodată. Ca să le prindeți, folosiți fixarea pe obiect Nod, `NOD`.

### Cum împart o linie în părți egale?

Rulați DIVIDE, selectați linia și tastați numărul de părți, `5` pentru cinci. Cele patru puncte dintre părți sunt locurile pe care le prindeți: fixarea pe obiect Nod le găsește.

### Cum împart un cerc în părți egale?

La fel: selectați cercul și tastați numărul de părți. Un obiect închis primește tot atâtea puncte câte părți, așa că 6 dă șase puncte, primul la punctul de 0° al cercului, apoi în sens trigonometric.

### Cum tai o linie în bucăți separate?

DIVIDE doar marchează locurile. Ca să tăiați linia acolo, folosiți <Command id="BREAK" /> sau <Command id="BREAKATPOINT" /> la fiecare punct, prinzându-l cu Nod.
