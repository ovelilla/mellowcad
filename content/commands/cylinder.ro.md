---
title: "Comanda CYLINDER în AutoCAD: cilindru 3D"
metaTitle: "CYLINDER (CYL) în AutoCAD: cilindru 3D"
description: "Cum desenează comanda CYLINDER (CYL) din AutoCAD un cilindru solid 3D: bază, rază, înălțime, 3P, 2P, Ttr, Elliptical și Axis. Încercați-o gratuit în browser."
figure: "Un cilindru cu raza 20 și înălțimea 40, din centrul bazei sale, văzut dinspre sud-est în stilul vizual Ascuns."
sourceHash: "ce397d8dcb5d"
---

Comanda CYLINDER (cilindru) desenează un cilindru solid 3D: dați centrul bazei, apoi raza, apoi înălțimea. Baza stă în planul XY al UCS-ului, la coordonata Z a centrului, iar înălțimea crește de-a lungul axei Z; una negativă coboară, iar un punct o dă prin distanța lui față de bază, ca la <Command id="BOX" />. Raza și înălțimea sunt propuse ca valori implicite pe care Enter le acceptă, comune cu celelalte primitive și cu <Command id="EXTRUDE" />. Cilindrul se află pe stratul curent, iar Anulare îl retrage într-un singur pas.

Cilindrul își păstrează dimensiunile: <Command id="LIST" /> arată poziția, normala, raza și înălțimea lui, iar paleta „Proprietăți” vă lasă să tastați raza și înălțimea. Manipulatorii lui îl mută, îi stabilesc înălțimea și, la fiecare sfert al bazei, raza. Este un solid 3D pentru <Command id="UNION" />, <Command id="SUBTRACT" /> și restul părții 3D a MellowCAD, care are doar solide 3D și este încă parțială.

## Options

### 3P

La centrul bazei: cere trei puncte, iar baza este cercul care trece prin ele, în planul lor. Trei puncte în planul XY al UCS-ului fac cilindrul să crească tot de-a lungul axei Z.

### 2P

La centrul bazei: cere cele două capete ale diametrului bazei; al doilea este citit în planul primului.

### Ttr

La centrul bazei: alegeți două linii, cercuri sau arce, cu fixarea Tangentă, și dați o rază: baza le atinge pe amândouă, cât mai aproape de punctele alese, la înălțimea lor.

### Elliptical

La centrul bazei: baza este o elipsă. Dați ambele capete ale primei axe, apoi capătul celei de-a doua; sau alegeți <Keyword id="Center" /> și dați centrul ei, jumătatea lungimii primei axe, apoi capătul celei de-a doua axe.

### Diameter

La rază: cere în schimb diametrul, propunând dublul ultimei raze.

### 2Point

La înălțime: cere două puncte, iar înălțimea este distanța dintre ele.

### Axis

La înălțime: cere celălalt capăt al axei. Cilindrul merge de la centrul bazei la acel punct, în orice direcție, cu baza perpendiculară pe axă.

## Missing

<Command id="EXPLODE" /> pe un cilindru, pe care AutoCAD îl desface în cele două capete și o suprafață: MellowCAD nu are suprafețe, așa că spune că nu l-a putut exploda. Move, Rotate, Scale și Mirror de la un manipulator activ, și o înălțime trasă dincolo de bază. Cotele punctate pe care AutoCAD le desenează în timp ce dați raza, punctele elipsei și axa. Transformarea unui cilindru rotund în unul eliptic tastând în paleta „Proprietăți”. Siluetele pe care le desenează `DISPSILH` din AutoCAD. În vedere de sus, unde cercul de sus îl ascunde pe cel al bazei, fixarea Cel mai apropiat punct găsește cercul bazei, unde AutoCAD îl găsește pe cel de sus. Stilurile vizuale care îi lipsesc lui <Command id="VSCURRENT" /> în afară de Structură de fire 2D, Ascuns și Conceptual.

## Questions

### Care este aliasul comenzii CYLINDER în AutoCAD?

`CYL`. Tastați-l și apăsați Enter sau tasta Spațiu, apoi dați centrul bazei, raza și înălțimea: `0,0`, `20` și `40` desenează cilindrul din sesiune.

### Cum desenez un cilindru orizontal?

Alegeți <Keyword id="Axis" /> la înălțime și dați celălalt capăt al axei: de la o bază în `0,0,0`, punctul `60,0,0` culcă cilindrul de-a lungul axei X.

### Cum fac un cilindru gol sau o țeavă?

Desenați doi cilindri din același centru, cel interior mai îngust, apoi executați <Command id="SUBTRACT" />: alegeți-l pe cel exterior, Enter, pe cel interior, Enter.

### De ce cilindrul meu arată ca un cerc?

Îl priviți de sus, în vedere de plan. Rotiți vederea: un colț al ViewCube, <Command id="-VIEW" /> și <Keyword command="VIEW" id="SEiso" />, sau <Command id="3DORBIT" />.
