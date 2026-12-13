---
title: "Comanda PYRAMID în AutoCAD: piramidă solidă 3D"
metaTitle: "PYRAMID (PYR) în AutoCAD: piramidă 3D"
description: "Cum desenează comanda PYRAMID (PYR) din AutoCAD o piramidă solidă 3D: laturi, bază, înălțime, Edge, Inscribed și Top pentru trunchi. Încercați-o gratuit."
figure: "O piramidă cu șase laturi, cu baza de 25 până la mijlocul fiecărei laturi și înaltă de 40, văzută dinspre sud-est în stilul vizual Ascuns."
sourceHash: "acbc5ffa71cb"
---

Comanda PYRAMID (piramidă) desenează o piramidă ca solid 3D: primul ei rând spune câte laturi are baza și cum se citește raza ei, apoi cere centrul bazei, raza și înălțimea. Baza este un poligon regulat, cum îl desenează <Command id="POLYGON" />, la început cu 4 laturi: o rază tastată îl rotește spre cursor, un punct spre el însuși. Înălțimea crește de-a lungul axei Z a UCS-ului, una negativă coboară, iar un punct o dă prin distanța lui față de bază. Laturile și felul în care se citește raza se păstrează pentru următoarea comandă PYRAMID; raza și înălțimea sunt valorile implicite comune ale primitivelor. Piramida se află pe stratul curent, iar Anulare o ia înapoi într-un singur pas.

<Command id="LIST" /> îi arată poziția, cele două raze, a bazei și a vârfului, înălțimea, rotirea și numărul de laturi, iar paleta „Proprietăți” vă lasă să tastați razele, laturile și înălțimea. Manipulatoarele ei o mută, îi setează înălțimea și dimensionează baza dintr-un colț sau de la mijlocul unei laturi. Este un solid 3D pentru <Command id="UNION" />, <Command id="SUBTRACT" /> și restul 3D-ului din MellowCAD, care înseamnă doar solide 3D, încă parțiale; <Command id="EXPLODE" /> o transformă într-o regiune pentru fiecare față.

## Options

### Edge

La centrul bazei: cere ambele capete ale unei laturi a bazei, care se desenează la stânga acelei laturi.

### Sides

La centrul bazei: cere numărul de laturi, de la 3 la 32, apoi din nou centrul.

### Inscribed

La rază: citește raza până la un colț al bazei, poligonul fiind înscris în acel cerc, și o cere din nou.

### Circumscribed

La rază, după ce a fost aleasă <Keyword id="Inscribed" />: citește raza până la mijlocul unei laturi, poligonul fiind circumscris acelui cerc, ca la început, și o cere din nou.

### 2Point

La înălțime: cere două puncte, iar înălțimea este distanța dintre ele.

### Axis

La înălțime: cere vârful. Piramida merge de la centrul bazei până la acel punct, în orice direcție, cu baza perpendiculară pe axă.

### Top

La înălțime: cere raza vârfului, citită ca a bazei, apoi din nou înălțimea. Piramida se termină într-un poligon mai mic în loc de un punct, un trunchi de piramidă; un vârf la fel de mare ca baza face o prismă.

## Missing

Ce îi lipsește și comenzii <Command id="BOX" />: Move, Rotate, Scale și Mirror de la un manipulator activ, comenzile 3D proprii și stilurile vizuale care îi lipsesc comenzii <Command id="VSCURRENT" />. Tipul ei, înscris sau circumscris, tastat în paleta „Proprietăți”. Cotele punctate pe care AutoCAD le desenează cât timp dați raza și o latură.

## Questions

### Care este aliasul comenzii PYRAMID în AutoCAD?

`PYR`. Tastați-l și apăsați Enter sau tasta Spațiu, apoi dați centrul bazei, raza și înălțimea.

### Cum desenez o piramidă hexagonală în AutoCAD?

Alegeți <Keyword id="Sides" /> înainte de centrul bazei și tastați `6`, apoi dați centrul, raza și înălțimea: `0,0`, `25` și `40` desenează piramida din sesiune. Următoarea comandă PYRAMID păstrează șase laturi.

### Cum desenez o piramidă cu o latură dată a bazei?

Alegeți <Keyword id="Edge" /> și dați ambele capete ale unei laturi: o latură de la `0,0` la `50,0` face o bază pătrată de 50, cu cele 4 laturi implicite.

### Cum desenez un trunchi de piramidă în AutoCAD?

La înălțime, alegeți <Keyword id="Top" />, tastați raza vârfului, apoi înălțimea. Piramida se termină într-un poligon mai mic, cu tot atâtea laturi câte are baza.
