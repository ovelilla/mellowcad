---
title: "Comanda COPY în AutoCAD: copierea obiectelor"
metaTitle: "COPY (CO) în AutoCAD: copiere"
description: "Comanda COPY (CO, CP) din AutoCAD: un punct de bază, apoi câte copii plasați, cu Undo și Exit, sau una prin deplasare. Încercați-o gratuit în browser."
figure: "Un cerc copiat de trei ori de-a lungul axei X din același punct de bază, apoi Enter."
sourceHash: "e74bbdabf97c"
---

Comanda COPY (copiere) plasează copii ale obiectelor pe care le selectați: selectați-le, dați un punct de bază, apoi un al doilea punct pentru fiecare copie. Ca în AutoCAD, al cărui mod de copiere este implicit Multiple, continuă să ceară încă una până când apăsați Enter sau alegeți Exit, fiecare copie fiind măsurată din același punct de bază. Copiile păstrează stratul, culoarea și toate celelalte proprietăți ale obiectelor. Obiectele selectate înainte de comandă sunt cele pe care le copiază, iar cât timp plasați o copie, setul urmărește cursorul.

## Options

### Displacement

Aleasă la solicitarea punctului de bază, sau prin Enter acolo: cere o singură deplasare ca vector, `30,0` plasând o copie la 30 pe X, și se încheie. Valoarea ei implicită este ultima folosită de COPY în acel desen.

### Exit

Încheie comanda, ca Enter după ce s-a plasat o copie.

### Undo

Anulează ultima copie plasată. Anularea primei copii afișează <Message id="commandCompletelyUndone" /> și cere din nou al doilea punct.

## Missing

Single din COPYMODE (o copie și gata) nu este oferit: COPY este întotdeauna Multiple, deci solicitarea punctului de bază listează doar <Keyword id="Displacement" />. Nici Array de la al doilea punct, șirul de copii la distanțe egale din AutoCAD, nu este oferit.

## Questions

### Care este aliasul comenzii COPY în AutoCAD?

`CO` sau `CP`, apoi Enter sau tasta Spațiu. Funcționează și numele complet, și `_COPY` în orice limbă a AutoCAD-ului.

### Cum fac mai multe copii deodată?

Continuați să plasați: fiecare punct pe care îl dați este încă o copie din același punct de bază, până la Enter. Pentru copii pe rânduri, coloane sau în jurul unui centru, <Command id="ARRAY" /> le creează dintr-o dată.

### Cum copiez un obiect la o anumită distanță?

Dați punctul de bază, apoi tastați al doilea punct ca distanță: `30,0` îl copiază la 30 pe X, deoarece introducerea dinamică citește un punct de după primul ca relativ la el. Sau îndreptați cursorul în direcția dorită, cu modul ortogonal sau urmărirea polară, și tastați doar distanța.

### De ce nu există opțiunea Array în COPY?

MellowCAD nu o oferă încă. Pentru un șir de copii la distanțe egale, <Command id="ARRAYRECT" /> cu un singur rând face același lucru și le păstrează ca o singură matrice pe care o puteți edita.
