---
title: "Comanda RECTANG în AutoCAD: desenarea unui dreptunghi"
metaTitle: "RECTANG (REC) în AutoCAD: dreptunghi"
description: "Cum desenează comanda RECTANG (REC) din AutoCAD un dreptunghi: două colțuri, Dimensions, Area, Rotation, colțuri cu Fillet sau Chamfer. Încercați-o gratuit."
figure: "Două dreptunghiuri din câte două colțuri, al doilea tastat relativ la primul: unul cu Fillet 8, următorul cu Chamfer 8."
sourceHash: "a5d4e90c06aa"
---

Comanda RECTANG (dreptunghi) desenează un dreptunghi din două colțuri opuse, indicate sau tastate: `0,0`, apoi `100,50`, relativ la primul cu introducerea dinamică activată, face unul de 100 pe 50. Este o singură polilinie închisă cu patru vârfuri, creată pe stratul curent. Opțiunile primei solicitări stabilesc cum se desenează dreptunghiurile următoare și fiecare își păstrează valoarea până la sfârșitul sesiunii: următoarea comandă RECTANG le afișează în primul ei rând pe cele în vigoare. Opțiunea ei de lățime dă fiecărei laturi o lățime de polilinie. Cât timp plasați celălalt colț, dreptunghiul urmărește cursorul; cu introducerea dinamică activată, puteți tasta lungimea, apăsa Tab și tasta lățimea.

## Options

### Chamfer

Cere o primă și o a doua distanță de teșire și teșește fiecare colț cu ele: opt vârfuri. O distanță de 0 o dezactivează. Înlocuiește <Keyword id="Fillet" />.

### Elevation

Cere elevația la care se desenează dreptunghiul, coordonata lui Z.

### Fillet

Cere o rază și racordează fiecare colț cu ea. O rază de 0 o dezactivează. Înlocuiește <Keyword id="Chamfer" />.

### Thickness

Cere o grosime: într-o vedere 3D, dreptunghiul se ridică la acea înălțime, ca un perete.

### Area

La celălalt colț: cere aria, apoi dacă dați <Keyword id="Length" /> sau <Keyword id="Width" />, apoi acea latură. Cealaltă latură se calculează, ținând cont de colțuri, iar dreptunghiul se creează imediat.

### Dimensions

La celălalt colț: cere lungimea și lățimea, apoi un punct care stabilește în ce direcție față de primul colț se află dreptunghiul.

### Rotation

La celălalt colț: cere unghiul la care este rotit dreptunghiul, tastat sau ca punct față de primul colț, ori prin două puncte cu <Keyword id="Pick" />. Unghiul se păstrează pentru toată sesiunea.

## Missing

O lungime sau o lățime de 0 la <Keyword id="Area" />, care aici nu desenează nimic, iar în AutoCAD desenează o polilinie defectă. După un răspuns refuzat la solicitarea lui <Keyword id="Rotation" />, MellowCAD pune din nou solicitarea întreagă, pe când AutoCAD nu mai scrie nimic.

## Questions

### Care este aliasul comenzii RECTANG în AutoCAD?

`REC`, apoi Enter sau tasta Spațiu; merge și `RECTANGLE`. Merge și numele întreg, precum și `_RECTANG` în orice limbă a AutoCAD-ului.

### Cum desenez un dreptunghi cu dimensiuni exacte în AutoCAD?

Dați primul colț, apoi tastați-l pe celălalt relativ la el: `100,50` cu introducerea dinamică activată, cum pornește, sau `@100,50` fără ea, îl face lung de 100 și lat de 50. Sau alegeți <Keyword id="Dimensions" /> și tastați cele două laturi.

### Cum desenez un dreptunghi cu colțuri rotunjite?

Alegeți <Keyword id="Fillet" /> la prima solicitare și tastați raza, apoi dați cele două colțuri.

### De ce îmi iese dreptunghiul cu colțuri rotunjite sau teșite?

RECTANG păstrează <Keyword id="Fillet" /> și <Keyword id="Chamfer" /> pentru toată sesiunea, așa că un dreptunghi desenat după unul racordat sau teșit le are și el: primul rând al comenzii o spune. Alegeți <Keyword id="Fillet" /> și tastați `0` ca să desenați din nou colțuri simple.

### Este dreptunghiul o polilinie în AutoCAD?

Da: o singură polilinie închisă. <Command id="EXPLODE" /> o desface în patru linii, iar <Command id="OFFSET" /> o decalează întreagă.
