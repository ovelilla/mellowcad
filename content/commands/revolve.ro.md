---
title: "Comanda REVOLVE în AutoCAD: solid de revoluție"
metaTitle: "REVOLVE (REV) în AutoCAD: revoluție"
description: "Cum rotește comanda REVOLVE (REV) din AutoCAD un profil 2D în jurul unei axe pentru a crea un solid 3D: axa, Object, X, Y, Z. Încercați-o gratuit în browser."
figure: "Un profil cu flanșe rotit o tură completă în jurul axei Y: un mosor, văzut dinspre sud-est în stilul vizual Ascuns."
sourceHash: "dc0576311912"
---

Comanda REVOLVE (revoluție) rotește profile 2D închise în jurul unei axe și le transformă în solide 3D: un dreptunghi cu o latură pe axă dă un cilindru, un cerc alături de ea un inel. Selectați profilele – cercuri, elipse, polilinii sau curbe spline închise, regiuni – și apăsați Enter; dați axa prin două puncte sau prin una dintre opțiunile ei, apoi unghiul, iar Enter alege o tură completă. Fiecare profil devine un solid pe stratul curent și este șters, cum spune implicit DELOBJ. Toată comanda este un singur pas pe care Anulare îl ia înapoi.

Axa se află în planul profilului, cu tot profilul de o singură parte a ei, altfel comanda se încheie cu <Message id="revolveOneSide" /> înainte să ceară vreun unghi. Unghiul se rotește după regula mâinii drepte în jurul axei, de la primul ei punct spre al doilea; unul negativ se rotește în sens invers. 3D-ul din MellowCAD înseamnă doar solide 3D, încă parțiale: profilele deschise, pe care AutoCAD le transformă în suprafețe, sunt refuzate.

## Options

### MOde

Cere <Keyword id="SOlid" /> sau <Keyword id="SUrface" />, ca <Command id="EXTRUDE" />: fără obiecte suprafață deocamdată, se acceptă doar <Keyword id="SOlid" />, valoarea implicită.

### Object

Valoarea implicită a solicitării axei, așa că Enter o alege: indicați o linie, o polilinie, un arc sau o curbă spline, iar axa merge în linie dreaptă între cele două capete ale obiectului, de la capătul mai apropiat de punctul indicat. Un obiect închis nu are capete: <Message id="revolveClosedAxis" />, iar comanda se încheie.

### X

Axa X a UCS-ului, prin originea lui.

### Y

Axa Y a UCS-ului, prin originea lui: un profil desenat la dreapta ei, ca în sesiune, devine o piesă culcată de-a lungul axei Y.

### Z

Axa Z a UCS-ului, prin originea lui. Un profil din planul XY al UCS-ului este perpendicular pe ea, așa că REVOLVE răspunde <Message id="revolvePerpendicular" /> și se încheie: Z este pentru un profil ridicat vertical.

### STart

La solicitarea unghiului: unghiul de pornire, implicit întotdeauna 0. Profilul este rotit mai întâi până acolo, apoi unghiul este cerut din nou.

### Reverse

Inversează sensul axei, astfel încât unghiul să meargă în sens invers, și cere din nou unghiul.

### EXpression

Unghiul ca expresie aritmetică, ca în <Command id="EXTRUDE" />.

## Missing

O axă în afara planului profilului, în jurul căreia AutoCAD rotește profilul în suprafețe: aici REVOLVE afișează <Message id="revolveUnable" /> și se încheie. Un arc de elipsă sau o muchie a unui solid ca axă <Keyword id="Object" />. Modul <Keyword id="SUrface" /> și profilele deschise, fără obiecte suprafață deocamdată. Previzualizarea care se rotește odată cu cursorul: cât timp dați unghiul, se arată tura completă. <Command id="EXPLODE" /> pe un solid de revoluție, pe care AutoCAD îl transformă în suprafețe și regiuni. Manipulatoarele lui și unghiul editat în paleta „Proprietăți”.

## Questions

### Care este aliasul comenzii REVOLVE în AutoCAD?

`REV`, apoi Enter sau tasta Spațiu. Merge și numele întreg, precum și `_REVOLVE` în orice limbă a AutoCAD-ului.

### Cum rotesc un profil în jurul unei axe în AutoCAD?

Desenați jumătate din secțiune ca un singur obiect închis alături de linia axei, o polilinie închisă sau o regiune. Rulați REVOLVE, selectați profilul și apăsați Enter; apăsați din nou Enter pentru <Keyword id="Object" /> și indicați linia axei sau dați-i cele două capete; apoi Enter pentru o tură completă.

### De ce nu funcționează REVOLVE?

Cel mai des, axa traversează profilul: REVOLVE afișează <Message id="revolveOneSide" /> și se încheie. Mutați axa pe marginea profilului sau dincolo de ea; o latură aflată pe axă este permisă. O axă perpendiculară pe planul profilului primește <Message id="revolvePerpendicular" />, iar un profil deschis este refuzat, deoarece MellowCAD nu are încă suprafețe.

### Cum fac o revoluție doar pe o parte din tură?

Tastați unghiul, 90 sau 270, la solicitarea unghiului. <Keyword id="STart" /> începe rotirea mai departe pe cerc, iar <Keyword id="Reverse" /> o rotește în sens invers.
