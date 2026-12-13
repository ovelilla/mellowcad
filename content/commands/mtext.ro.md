---
title: "Comanda MTEXT în AutoCAD: text multilinie"
metaTitle: "MTEXT (T) în AutoCAD: text multilinie"
description: "MTEXT (T) din AutoCAD: două colțuri sau Width, Height, Justify și Line spacing, paragrafe rupte pe rânduri într-un obiect. Încercați-o gratuit în browser."
figure: "O notă într-o casetă: întâi înălțimea, apoi colțul opus, și un paragraf rupt pe rânduri la lățimea dintre ele."
sourceHash: "0177fafe871f"
---

Comanda MTEXT (text multilinie) scrie text pe mai multe rânduri: un singur obiect care conține paragrafe rupte pe rânduri la o lățime dată. Indicați un prim colț și pe cel opus, iar caseta dintre ele stabilește lățimea; apoi tastați într-un editor desenat pe loc, unde Enter începe un paragraf nou, iar Ctrl+Enter, sau un clic în afara chenarului, păstrează textul. Cât timp editorul este deschis, panglica arată fila „Editor de text”, unde un stil, o înălțime sau o aliniere aleasă se aplică întregului text. Esc, după ce ați tastat ceva, întreabă dacă să salveze, cum face caseta de dialog „Unsaved Changes” a AutoCAD-ului. Pentru rânduri care să fie fiecare un obiect separat, folosiți <Command id="TEXT" />.

Primul rând spune stilul și înălțimea curente. Fiecare opțiune este cerută la solicitarea colțului opus și revine la ea, așa că într-o rulare se stabilesc înălțimea, alinierea și restul înainte de a închide caseta. Cuvintele trec pe rândul următor acolo unde un rând ar depăși lățimea, iar un cuvânt mai lung decât lățimea o depășește. Înălțimea este comună cu <Command id="TEXT" /> și se păstrează în desen; alinierea, rotirea și spațierea rândurilor pornesc de la valorile lor implicite la fiecare rulare. <Command id="-MTEXT" /> întreabă la fel, apoi preia textul în linia de comandă, rând cu rând.

## Options

### Height

Stabilește înălțimea textului, tastată sau ca distanța de la primul colț la un punct; trebuie să fie mai mare decât zero. Rămâne pentru rularea următoare și pentru <Command id="TEXT" />.

### Justify

Stabilește din care dintre cele nouă puncte ale casetei atârnă textul: implicit stânga sus, sau sus, mijloc și jos, fiecare la stânga, centru și dreapta, cum le listează solicitarea. Textul atârnă din acel punct al casetei, în orice direcție ar fi fost trasă caseta.

### Line spacing

Cere tipul, cel puțin (valoarea implicită), care face loc unui rând cu litere mai înalte, sau exact, apoi un factor scris cu x, ca `2x`, sau o distanță. Spațierea simplă este 1x, iar factorul merge de la 0.25x la 4x.

### Rotation

Rotește caseta și textul ei, cu un unghi tastat sau indicat de la primul colț.

### Style

Face curent un stil de text, după nume; <Keyword id="?" /> listează stilurile desenului, iar un nume pe care desenul nu îl are este refuzat. Stilurile se creează în caseta de dialog „Stil de text”, pe care o deschide <Command id="STYLE" />.

### Width

Cere lățimea în locul colțului opus, tastată sau ca distanța până la un punct, apoi deschide editorul. O lățime de 0, sau Enter, lasă rândurile nerupte, fiecare cât de lung a fost tastat.

## Missing

Columns, pe care AutoCAD 2027 o listează la solicitarea colțului opus, nu este oferită. Formatarea din interiorul textului, cum ar fi înălțimea, fontul sau culoarea unui cuvânt, fracțiile suprapuse sau sublinierea, nu este desenată și nici aplicată, iar editorul nu are riglă, tabulatori, indentări sau liste, nici cursor de text pe desen. Fila „Editor de text” a panglicii are galeria de stiluri, înălțimea, „Aliniere” și „Închidere editor de text”, dar nu și Annotative, Mask, formatarea, marcatorii și numerotarea, spațierea rândurilor și alinierea paragrafelor, Insert, Spell Check, Tools sau Options ale AutoCAD-ului, iar înălțimea ei schimbă tot textul, unde cea a AutoCAD-ului o stabilește pentru textul tastat în continuare. Nu există fundal opac sau chenar al textului, înălțime definită, scalare adnotativă și nici fixare Nod pe colțurile lui, iar un clic în interiorul casetei îl selectează chiar și în afara literelor, unde AutoCAD nu selectează nimic.

## Questions

### Care este aliasul comenzii MTEXT în AutoCAD?

`T` sau `MT`, apoi Enter sau tasta Spațiu; `_MTEXT` în orice limbă a AutoCAD-ului. <Command id="-MTEXT" />, `-T`, întreabă la fel și preia textul în linia de comandă.

### Cum trec la un rând nou în textul multilinie?

Apăsați Enter: începe un paragraf nou. În interiorul unui paragraf, rândurile se rup singure la lățimea casetei. Ctrl+Enter, sau un clic în afara chenarului, închide editorul și păstrează textul.

### Cum schimb lățimea unui text multilinie?

Selectați-l și trageți manipulatorul de pe latura lui: textul se rupe din nou pe rânduri pe măsură ce se schimbă lățimea, în jurul punctului lui de aliniere. Rândul „Lățime definită” din paleta „Proprietăți” o face numeric, iar rândurile ei de interliniere schimbă spațierea.

### Cum transform un MTEXT în text pe o singură linie?

Explodați-l cu <Command id="EXPLODE" />: fiecare rând al lui devine un <Command id="TEXT" />, aliniat la stânga acolo unde era rândul, cum face AutoCAD. Pentru a-l retasta, faceți dublu clic pe el și editați-l în editorul lui.
