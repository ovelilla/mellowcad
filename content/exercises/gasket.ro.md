---
title: "Exercițiu AutoCAD 2D: garnitură"
metaTitle: "Exercițiu AutoCAD pentru începători: garnitură"
description: "Desenați o garnitură în AutoCAD: placă cu colțuri racordate, gaură centrală, patru găuri copiate dintr-una, axe și cote, pas cu pas. Exersați gratuit online."
figure: "Garnitura, 120 × 80, cotată."
sourceHash: "dc5c0e2b45b8"
---

Desenați această garnitură, în milimetri: o placă de 120 × 80 cu colțurile racordate cu raza 10, o gaură centrală de Ø40 și patru găuri de Ø10, cu centrele la distanța 12 de margini, împreună cu axele găurii centrale și cotele. Totul se tastează: primul punct al unei comenzi este acolo unde îl tastați, iar fiecare punct următor se măsoară față de cel anterior. Conturul, axele și cotele stau fiecare pe stratul lor.

## Steps

### Desenați conturul [#outline]

Faceți curent stratul „Contur” din lista verticală a straturilor. Comanda <Command id="RECTANG" /> desenează placa dintr-o dată: alegeți <Keyword command="RECTANG" id="Fillet" /> și tastați raza, `10`, apoi primul colț, `0,0`, și colțul opus, `120,80`, măsurat față de primul.

### Desenați gaura centrală [#bore]

Comanda <Command id="CIRCLE" /> în mijlocul plăcii, `60,40`: alegeți <Keyword command="CIRCLE" id="Diameter" /> și tastați `40`.

### Copiați găurile [#holes]

Desenați o gaură, un cerc în `12,12` cu <Keyword command="CIRCLE" id="Diameter" /> `10`, apoi copiați-o cu comanda <Command id="COPY" /> (copiere): selectați cercul, apăsați Enter, luați centrul lui, `12,12`, drept punct de bază și tastați unde ajunge fiecare copie față de el: `96,0`, apoi `96,56`, apoi `0,56`. Enter încheie copierea.

### Trasați axele [#centreLines]

Faceți curent stratul „Axe”. Două linii trasate cu <Command id="LINE" /> se intersectează în centrul găurii centrale și depășesc marginea ei cu 6: de la `60,14`, `0,52` în sus; de la `34,40`, `52,0` orizontal. Enter o încheie pe fiecare.

### Cotați desenul [#dimensions]

Faceți curent stratul „Cote”. Comanda <Command id="DIMLINEAR" /> cere două puncte, apoi poziția liniei de cotă: lungimea de la `0,10` până la `120,0` față de acesta, plasată dedesubt; înălțimea, în dreapta; distanțele dintre găuri, 96 și 56. Un punct tastat la solicitările ei nu atinge niciun obiect, așa că fiecare dintre aceste cote se creează neasociativă, iar linia de comandă o spune. Comanda <Command id="DIMDIAMETER" /> selectează un cerc și îi plasează diametrul: al găurii centrale, apoi al uneia dintre găuri.
