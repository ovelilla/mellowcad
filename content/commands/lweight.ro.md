---
title: "Comanda LWEIGHT în AutoCAD: grosimea de linie"
metaTitle: "LWEIGHT (LW) în AutoCAD: grosimea de linie"
description: "LWEIGHT (LW) din AutoCAD: grosimea de linie a obiectelor noi, cele 24 de valori standard, După strat și grosimile pe ecran. Încercați-o gratuit."
figure: "O placă conturată cu 0,70 mm, apoi 0.1 tastat pentru gaura ei, rotunjit la 0,09 mm: cele două grosimi așa cum le arată ecranul."
sourceHash: "154784b2b402"
---

Comanda LWEIGHT (grosime de linie) stabilește grosimea de linie cu care se desenează obiectele noi, în milimetri. AutoCAD deschide caseta de dialog „Lineweight Settings”; MellowCAD nu are încă una, așa că LWEIGHT rulează forma de linie de comandă pe care o are și AutoCAD, <Command id="-LWEIGHT" />. Spune grosimea de linie curentă, la început `BYLAYER`, și cere una nouă: una dintre cele 24 de valori standard ale AutoCAD-ului, de la 0,00 la 2,11 mm. Orice altă valoare este adusă la cea standard cea mai apropiată, cu un mesaj, iar una negativă este refuzată cu <Message id="invalidLineweightNumber" />. Enter păstrează grosimea de linie curentă. Fiecare modificare este un pas pe care <Command id="U" /> îl anulează.

Grosimile de linie se văd pe ecran aici de la început: AutoCAD le arată doar după ce butonul „Afișare grosime de linie” din bara de stare (LWDISPLAY) este activat, dar fără layouturi și fără imprimare în MellowCAD, ecranul este singurul loc unde s-ar putea vedea. Butonul le dezactivează și le activează. O polilinie cu lățime își arată pe ecran lățimea, nu grosimea de linie.

## Options

### ?

Listează valorile pe care le acceptă, După strat și cele 24 de grosimi de linie standard, apoi întreabă din nou.

### BYLAYER

Obiectele noi iau grosimea de linie a stratului lor, ca la început.

## Missing

După bloc (ByBlock) și Default (LWDEFAULT), grosimile de linie în inchi, caseta de dialog „Lineweight Settings” și intrarea Lineweight Settings… din lista verticală.

## Questions

### Care este aliasul comenzii LWEIGHT în AutoCAD?

`LW`, apoi Enter sau tasta Spațiu; și `LINEWEIGHT` este un alias. Funcționează și numele întreg, iar `_LWEIGHT` în orice limbă a AutoCAD-ului.

### De ce nu se vede grosimea de linie în AutoCAD?

În AutoCAD, grosimile de linie se văd pe ecran doar cu butonul „Afișare grosime de linie” din bara de stare activat (LWDISPLAY 1); la început este dezactivat. Aici este activat de la început. Grosimile mici se desenează toate ca cea mai subțire linie a ecranului, așa că diferența se vede la cele mai groase; iar un obiect a cărui grosime de linie este După strat o ia pe cea a stratului.

### Cum schimb grosimea de linie a unui obiect existent?

Selectați-l și alegeți grosimea în rândul „Grosime de linie” din paleta „Proprietăți” sau, când obiectul este După strat, schimbați grosimea de linie a stratului în paleta „Manager proprietăți straturi”. LWEIGHT stabilește doar grosimea de linie a obiectelor desenate după ea.

### Ce grosimi de linie are AutoCAD?

24 de valori fixe în milimetri: 0,00; 0,05; 0,09; 0,13; 0,15; 0,18; 0,20; 0,25; 0,30; 0,35; 0,40; 0,50; 0,53; 0,60; 0,70; 0,80; 0,90; 1,00; 1,06; 1,20; 1,40; 1,58; 2,00 și 2,11. Tastați alta, de exemplu `0.45`, și LWEIGHT o ia pe cea mai apropiată, pe cea mai subțire la egalitate.
