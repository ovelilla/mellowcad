---
title: "Comanda PAN în AutoCAD: panoramare"
metaTitle: "PAN (P) în AutoCAD: panoramarea vederii"
description: "Cum funcționează PAN (P) din AutoCAD: vederea trasă cu mâna sau cu rotița, -PAN prin două puncte și PAN în altă comandă. Încercați-o gratuit în browser."
figure: "PAN trasă spre dreapta și în jos, apoi Enter: placa alunecă în vedere, cu coordonatele neschimbate."
sourceHash: "0ca3050831f3"
---

Comanda PAN (panoramare) deplasează vederea; nimic din desen nu se mută. Pornește cu <Message id="panExit" /> și nu mai cere nimic: cursorul devine o mână, iar tragerea cu butonul stâng mută vederea odată cu el, de câte ori doriți, până când Enter sau Esc o încheie. Fără PAN, tragerea cu butonul rotiței mouse-ului panoramează oricând, chiar și în mijlocul unei comenzi. Fiecare PAN este un pas de anulare, unit cu comenzile ZOOM și PAN din jurul lui, așa că <Command id="U" /> readuce vederea. Tastată cu apostrof, `'PAN` sau `'P`, funcționează în interiorul altei comenzi, care continuă după ea.

<Command id="-PAN" /> panoramează în schimb prin două puncte: un punct de bază și un al doilea punct, vederea mutându-se cu distanța dintre ele; sau o deplasare tastată la prima solicitare, de exemplu `50,0`, și Enter la a doua. Este și ea transparentă și are propriul pas de anulare.

## Missing

Meniul contextual pe care AutoCAD îl arată la un clic dreapta în timpul panoramării, cu Exit, Pan, Zoom, 3D Orbit, Zoom Window, Zoom Original și Zoom Extents.

## Questions

### Care este aliasul comenzii PAN în AutoCAD?

`P`, apoi Enter sau tasta Spațiu. Sau nicio comandă: țineți apăsată rotița mouse-ului și trageți. Funcționează și numele întreg, iar `_PAN` în orice limbă a AutoCAD-ului.

### Cum panoramez cu mouse-ul în AutoCAD?

Țineți apăsat butonul rotiței și trageți: vederea urmează cursorul. Rotiți rotița ca să faceți zoom înainte și înapoi în jurul cursorului. Pe un touchpad, rulați PAN și trageți cu butonul stâng.

### Cum panoramez în timp ce desenez?

Trageți cu butonul rotiței sau tastați `'P` la solicitarea comenzii: comanda așteaptă cât panoramați, apoi întreabă din nou de unde rămăsese.

### Cum panoramez cu o distanță exactă?

Folosiți <Command id="-PAN" />: tastați deplasarea, de exemplu `100,0`, și apăsați Enter la al doilea punct. Vederea se mută cu 100 de unități pe X.
