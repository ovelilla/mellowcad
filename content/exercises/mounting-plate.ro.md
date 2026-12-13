---
title: "Exercițiu AutoCAD 3D: placă de montaj"
metaTitle: "Exercițiu AutoCAD 3D pentru începători: placă"
description: "Modelați în AutoCAD 3D o placă de montaj: regiuni, o diferență pentru găuri și o singură extrudare dau solidul, pas cu pas. Exersați 3D gratuit online."
figure: "Conturul plăcii, 100 × 60, cu patru găuri, cotat."
model: "Placa drept solid, groasă de 10, văzută din sud-est, fără muchiile acoperite."
sourceHash: "87b8f906b0fd"
---

Modelați o placă de montaj groasă de 10, în milimetri: conturul de 100 × 60 cu colțurile racordate cu raza 8 și patru găuri de Ø10, cu centrele la distanța 15 de margini. Placa pornește plană. Conturul și cercurile devin regiuni, găurile se scad cât placa este încă plană, iar o singură extrudare o transformă într-un corp solid, cu tot cu găuri.

## Steps

### Desenați profilul [#profile]

Pe stratul „Contur”, comanda <Command id="RECTANG" /> cu <Keyword command="RECTANG" id="Fillet" /> `8`, de la `0,0` la `100,60`. Apoi un cerc în `15,15` cu <Keyword command="CIRCLE" id="Diameter" /> `10`, pe care îl copiați cu <Command id="COPY" /> din centrul lui în `70,0`, `70,30` și `0,30`.

### Creați regiunile [#region]

Comanda <Command id="REGION" /> (regiune) transformă obiectele închise în regiuni: selectați conturul și cele patru cercuri, apoi Enter. Cinci bucle, cinci regiuni.

### Scădeți găurile [#subtract]

Comanda <Command id="SUBTRACT" /> (diferență): selectați regiunea plăcii și apăsați Enter, apoi regiunile celor patru cercuri și Enter. Rămâne o singură regiune, cu patru găuri în ea.

### Orientați vederea [#view]

Comenzile <Command id="-VIEW" /> și <Keyword command="VIEW" id="SEiso" /> o arată din sud-est și de sus; <Command id="VSCURRENT" /> și <Keyword command="VSCURRENT" id="Hidden" /> ascund ce este acoperit de fețe. Vederea se schimbă și cu un clic pe ViewCube.

### Extrudați placa [#extrude]

Comanda <Command id="EXTRUDE" /> (extrudare): selectați regiunea, apăsați Enter și tastați înălțimea, `10`. Placa este un corp solid, cu tot cu găuri. <Command id="ZOOM" /> <Keyword command="ZOOM" id="Extents" /> o încadrează, iar un factor de scară de `0.8x` lasă spațiu în jurul ei.
