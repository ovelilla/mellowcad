---
title: "Comanda PTYPE în AutoCAD: stilul punctelor"
metaTitle: "PTYPE (DDPTYPE) în AutoCAD: stil de punct"
description: "Cum funcționează PTYPE (DDPTYPE) din AutoCAD: „Stil de punct”, cele 20 de figuri, dimensiunea, PDMODE și PDSIZE, puncte care nu se văd. Încercați-o gratuit."
figure: "PTYPE deschide caseta „Stil de punct”; OK scrie PDMODE și PDSIZE, tastate aici 35 și 8, apoi se desenează trei puncte în interiorul unei plăci."
sourceHash: "02cea384a2a9"
---

Comanda PTYPE (stil de punct) deschide caseta de dialog „Stil de punct”, care stabilește cum se desenează fiecare obiect punct din desen: cele pe care le desenează <Command id="POINT" /> și cele pe care le lasă <Command id="DIVIDE" /> și <Command id="MEASURE" />. `DDPTYPE` este aliasul ei, ca în AutoCAD. Stilul aparține desenului, nu unui punct: îl schimbați și se schimbă toate deodată, iar el se salvează odată cu desenul. Butonul se află lângă „Identificare punct”, printre instrumentele panoului „Utilitare”; tastată cu apostrof, `'PTYPE`, se deschide în timpul unei comenzi în curs.

Caseta arată douăzeci de figuri în patru rânduri de câte cinci, cu cea curentă aleasă: un punct, nimic, un plus, un x și o liniuță scurtă, apoi fiecare dintre ele într-un cerc, într-un pătrat și în amândouă. Sub ele, „Mărime punct” și felul în care se citește: „Setare mărime relativă la ecran”, un procent din înălțimea vederii, sau „Setare mărime în unități absolute”, unități de desen. Valoarea implicită este 5 % relativ la ecran. OK scrie alegerea ca un singur pas pe care <Command id="U" /> îl anulează; „Anulați” sau Esc nu schimbă nimic. O dimensiune care nu este un număr sau este sub 0 se refuză („Valoare nevalidă.”), iar caseta rămâne deschisă.

Ce scrie caseta sunt două variabile, care se pot tasta și în linia de comandă: PDMODE, figura (de la 0 la 4, plus 32 pentru cerc, 64 pentru pătrat, 96 pentru amândouă: 35 este un x într-un cerc), și PDSIZE, dimensiunea (un număr pozitiv înseamnă unități de desen, unul negativ un procent din ecran, 0 înseamnă 5 %).

## Missing

Butonul Help al casetei. Un punct dimensionat relativ la ecran își păstrează mărimea pe ecran când faceți zoom, pe când AutoCAD o păstrează doar până la următoarea regenerare a desenului.

## Questions

### Ce este DDPTYPE în AutoCAD?

Aliasul comenzii PTYPE: amândouă deschid caseta „Stil de punct”, în orice limbă a AutoCAD-ului.

### De ce nu se văd punctele mele în AutoCAD?

Stilul implicit al punctului este un punct lat de un pixel, pe care o linie desenată prin el îl ascunde, iar PDMODE 1 nu desenează nimic. Deschideți PTYPE și alegeți un x sau o figură încercuită ori tastați PDMODE și `3`. Cu o dimensiune relativă la ecran, rămân vizibile la orice zoom.

### Cum schimb dimensiunea punctelor?

În PTYPE, tastați „Mărime punct”: un procent din ecran cu „Setare mărime relativă la ecran”, ca punctul să-și păstreze mărimea când faceți zoom, sau unități de desen cu „Setare mărime în unități absolute”, ca să crească și să scadă odată cu desenul. Sau tastați PDSIZE: o valoare negativă este procentul.

### Pot da unui singur punct un stil propriu?

Nu: în AutoCAD și aici, stilul punctelor aparține desenului, iar fiecare obiect punct îl urmează. Pentru a marca altfel anumite locuri, inserați acolo un bloc; <Command id="DIVIDE" /> și <Command id="MEASURE" /> pot plasa un bloc în locul punctelor.
