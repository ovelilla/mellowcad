---
title: "Exercițiu AutoCAD 3D: corp de lagăr"
metaTitle: "Exercițiu AutoCAD 3D avansat: corp de lagăr"
description: "Modelați în AutoCAD 3D un corp de lagăr: extrudare, reuniune, apoi diferența cu un alezaj și două găuri de șuruburi ca cilindri, pas cu pas. Solide 3D gratuit."
figure: "Corpul de lagăr în plan, 100 × 60, cu bosajul, alezajul și găurile cotate."
model: "Corpul de lagăr ca solid, văzut din sud-est în stilul vizual Conceptual."
sourceHash: "5579d6bd5a86"
---

Modelați acest corp de lagăr, în milimetri: o bază de 100 × 60 cu colțurile racordate cu raza 10, groasă de 12; un bosaj de Ø40, înalt de 40, la mijloc; un alezaj de Ø20 prin bosaj și două găuri de șuruburi de Ø10 prin bază, la distanța 76 una de alta. Baza și bosajul se extrudează din contururile lor și se reunesc într-un singur solid; alezajul și găurile sunt cilindri scăzuți din acesta.

## Steps

### Desenați vederea în plan [#plan]

Pe stratul „Contur”, comanda <Command id="RECTANG" /> cu <Keyword command="RECTANG" id="Fillet" /> `10`, de la `0,0` la `100,60`, și un cerc în centrul lui, `50,30`, cu <Keyword command="CIRCLE" id="Diameter" /> `40`.

### Extrudați baza și bosajul [#extrude]

Cu <Command id="EXTRUDE" /> (extrudare), conturul la înălțimea `12`, apoi cercul la înălțimea `40`: două solide.

### Reuniți-le [#union]

Comanda <Command id="UNION" /> (reuniune): selectați-le pe amândouă și apăsați Enter. Devin un singur solid.

### Desenați cilindrii [#holes]

Alezajul și o gaură de șurub drept cilindri, cu <Command id="CYLINDER" />: alezajul în `50,30`, <Keyword command="CYLINDER" id="Diameter" /> `20` și înălțimea `40`; o gaură de șurub în `12,30`, diametrul `10` și înălțimea `12`. Apoi copiați gaura cu <Command id="COPY" /> de la `12,30` la `76,0` față de acesta.

### Scădeți cilindrii [#subtract]

Comanda <Command id="SUBTRACT" /> (diferență): selectați piesa și apăsați Enter, apoi cei trei cilindri și Enter. Alezajul și găurile trec prin piesă.

### Orientați vederea [#view]

Comenzile <Command id="-VIEW" /> și <Keyword command="VIEW" id="SEiso" />, <Command id="VSCURRENT" /> și <Keyword command="VSCURRENT" id="Conceptual" />, apoi <Command id="ZOOM" /> <Keyword command="ZOOM" id="Extents" /> și `0.8x`, pentru a o încadra.
