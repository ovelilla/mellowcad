---
title: "Comanda MASSPROP în AutoCAD: proprietăți de masă, volum și centru de greutate"
metaTitle: "MASSPROP în AutoCAD: volum și centru de greutate"
description: "Cum dă MASSPROP din AutoCAD proprietățile de masă ale solidelor 3D și ale regiunilor: volum, arie, centru de greutate, momente de inerție. Încercați-o gratuit."
figure: "Un paralelipiped de 60 pe 40 pe 25 în origine: MASSPROP îi scrie volumul, caseta de delimitare, centrul de greutate și momentele, iar Enter refuză fișierul."
sourceHash: "a0286a5d599e"
---

Comanda MASSPROP (proprietăți de masă) măsoară solide 3D și regiuni. Selectați-le și apăsați Enter: raportul este scris în linia de comandă, cu coloanele din AutoCAD, apoi întreabă dacă să-l scrie într-un fișier. Un set fără niciunul dintre ele spune <Message id="massPropNoneSelected" /> și se încheie.

La solide, setul este măsurat ca un singur corp cu densitatea 1, așa că masa este egală cu volumul: masă, volum, casetă de delimitare, centru de greutate, momente de inerție, produse de inerție și raze de girație, toate față de UCS-ul curent, apoi momentele principale față de centrul de greutate, cu direcțiile lor. Solidele care se suprapun sunt numărate de două ori. La regiunile din planul XY al UCS-ului: arie, perimetru, casetă de delimitare, centru de greutate, momente și produs de inerție, raze de girație și momente principale; o regiune din afara acelui plan dă doar aria, perimetrul, caseta de delimitare și centrul de greutate. Regiunile vin primele, apoi solidele; regiunile din afara planului primei regiuni sunt lăsate deoparte și numărate. Numerele sunt scrise cu precizia desenului, stabilită cu <Command id="UNITS" />, și sunt exacte, cele ale solidelor integrate față cu față. MASSPROP nu schimbă nimic în desen; se tastează, ca în AutoCAD, a cărui panglică nu are buton pentru ea.

## Options

### Yes

La întrebarea despre fișier, a cărei valoare implicită este <Keyword id="No" />: scrie raportul într-un fișier, cum îl scrie AutoCAD, rând cu rând. În AutoCAD o casetă de dialog întreabă unde; într-un browser, descărcarea ține locul acelei casete, iar fișierul poartă numele desenului, cu extensia `.mpr`.

## Missing

Unitățile de după fiecare număr cu unități arhitecturale sau inginerești (`sq in`, `cu in`, `lb`), pe care AutoCAD le scrie: aici niciun număr nu este urmat de unitate. Alegerea numelui fișierului și întrebarea dinainte de a înlocui unul. Departe de origine, AutoCAD scrie numerele mari în formă exponențială și pierde cifre, iar ultima lui cifră poate diferi prin propria rotunjire: ale MellowCAD sunt exacte. La un solid cu două momente principale egale, perechea de direcții pe care o alege rotunjirea AutoCAD-ului.

## Questions

### Cum aflu volumul unui solid 3D în AutoCAD?

Rulați MASSPROP, selectați solidul și apăsați Enter: Volume este al doilea rând al raportului. Paralelipipedul de 60 pe 40 pe 25 din sesiune dă 60000. Apăsați Enter la întrebarea despre fișier ca să încheiați.

### Cum aflu centrul de greutate al unei forme?

Transformați-o în regiune cu <Command id="REGION" /> sau în solid, apoi rulați MASSPROP și selectați-o: Centroid dă X și Y ale centrului de greutate, și Z la un solid, în UCS-ul curent.

### De ce spune MASSPROP că nu sunt selectate solide sau regiuni?

Ce ați selectat nu este nici una, nici alta: liniile, poliliniile, cercurile și hașurile nu au proprietăți de masă, iar un bloc care conține un solid nu este un solid. Transformați formele închise în regiuni cu <Command id="REGION" /> sau în solide cu <Command id="EXTRUDE" />.

### De ce masa este egală cu volumul?

MASSPROP măsoară cu densitatea 1, cum face AutoCAD: aici solidele nu au material. Înmulțiți volumul cu densitatea materialului ca să aflați masa reală.
