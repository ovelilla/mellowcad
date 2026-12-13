---
title: "Comanda CONE în AutoCAD: con 3D"
metaTitle: "CONE în AutoCAD: con și trunchi de con"
description: "Cum desenează CONE din AutoCAD un con solid 3D sau un trunchi de con: bază, rază, înălțime, Top radius, Elliptical și Axis endpoint. Încercați-o gratuit online."
figure: "Un con cu raza 20 și înălțimea 40, din centrul bazei sale, văzut dinspre sud-est în stilul vizual Ascuns."
sourceHash: "1c40f02e6b3c"
---

Comanda CONE desenează un con solid 3D: dați centrul bazei, apoi raza, apoi înălțimea, iar conul se îngustează până la un punct. Întreabă ce întreabă <Command id="CYLINDER" />, cu <Keyword id="Top" /> la înălțime pentru un con retezat. Baza stă în planul XY al UCS-ului, la Z-ul centrului, iar înălțimea crește de-a lungul axei lui Z; una negativă îl îndreaptă în jos, iar un punct o dă prin distanța lui față de bază. Raza și înălțimea sunt oferite ca valori implicite pe care Enter le ia, comune cu celelalte primitive. Conul se află pe stratul curent, iar anularea îl elimină dintr-un singur pas.

<Command id="LIST" /> îi arată poziția, normala, raza bazei, raza vârfului și înălțimea, iar paleta „Proprietăți” vă lasă să le tastați. Manipulatoarele lui îl mută, îi stabilesc înălțimea, raza bazei la fiecare sfert al bazei și raza vârfului. Vârful se fixează ca un capăt. Este un solid 3D pentru <Command id="UNION" />, <Command id="SUBTRACT" /> și restul părții 3D a MellowCAD, care înseamnă doar solide 3D, încă parțiale.

## Options

### 3P

La centrul bazei: cere trei puncte, iar baza este cercul care trece prin ele, în planul lor.

### 2P

La centrul bazei: cere cele două capete ale diametrului bazei.

### Ttr

La centrul bazei: selectați două linii, cercuri sau arce, cu fixarea Tangentă, și dați o rază: baza le atinge pe amândouă.

### Elliptical

La centrul bazei: baza este o elipsă, dată prin ambele capete ale primei axe și capătul celei de-a doua, sau cu <Keyword id="Center" /> din centrul ei. O rază a vârfului micșorează aceeași elipsă.

### Diameter

La rază: cere în schimb diametrul, oferind dublul ultimei raze.

### 2Point

La înălțime: cere două puncte, iar înălțimea este distanța dintre ele.

### Axis

La înălțime: cere vârful. Conul merge de la centrul bazei până la acel punct, în orice direcție, cu baza perpendiculară pe axă.

### Top

La înălțime: cere raza vârfului, apoi din nou înălțimea. Conul se termină într-un cerc în loc de un punct, un trunchi de con; un vârf la fel de lat ca baza face pereții unui cilindru, unul mai lat un con care se lărgește în sus. Oferă raza vârfului ultimului con, la început 0.

## Missing

<Command id="EXPLODE" /> pe un con, pe care AutoCAD îl transformă în baza lui și o suprafață: MellowCAD nu are suprafețe, deci spune că nu l-a putut exploda. Transformarea unui con circular într-unul eliptic prin tastare în paleta „Proprietăți”. Cu `ISOLINES` la 0, punctul pe care AutoCAD îl desenează în vârf. Și ce îi lipsește comenzii <Command id="CYLINDER" />: Move, Rotate, Scale și Mirror ale manipulatorului activ, cotele punctate cât timp dați raza și stilurile vizuale care îi lipsesc comenzii <Command id="VSCURRENT" />.

## Questions

### Cum desenez un con în AutoCAD?

Rulați CONE, dați centrul bazei, raza și înălțimea: `0,0`, `20` și `40` desenează conul din sesiune. Rotiți vederea ca să-l vedeți, cu un colț al ViewCube sau cu <Command id="-VIEW" /> și <Keyword command="VIEW" id="SEiso" />.

### Cum desenez un trunchi de con?

La înălțime, alegeți <Keyword id="Top" />, tastați raza vârfului, apoi înălțimea. Conul se termină într-un cerc cu acea rază.

### Cum desenez un con cu vârful în jos?

Tastați o înălțime negativă: conul este îndreptat în jos de la bază. Sau alegeți <Keyword id="Axis" /> și dați vârful oriunde trebuie să fie.

### Poate baza unui con să fie o elipsă?

Da: alegeți <Keyword id="Elliptical" /> la centrul bazei și dați-i axele. O rază a vârfului face vârful aceeași elipsă, mai mică.
