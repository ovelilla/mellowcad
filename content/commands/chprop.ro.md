---
title: "Comanda CHPROP în AutoCAD: schimbarea proprietăților"
metaTitle: "CHPROP în AutoCAD: schimbarea proprietăților"
description: "CHPROP din AutoCAD schimbă din linia de comandă culoarea, stratul, tipul de linie și scara lui, grosimea de linie sau grosimea. Încercați-o gratuit."
figure: "CHPROP pe o linie care traversează gaura unei plăci: culoarea 1 și tipul de linie CENTER, o axă, pe stratul pe care era."
sourceHash: "1cba888e4b31"
---

Comanda CHPROP schimbă proprietățile obiectelor pe care le selectați, în linia de comandă: rândurile secțiunii „General” din paleta „Proprietăți”, puse ca solicitări. Selectați obiectele, sau selectați-le înainte de comandă, apoi alegeți o proprietate de schimbat; după fiecare cere din nou una, până când Enter o încheie. Solicitarea fiecărei proprietăți oferă ca valoare implicită valoarea setului, <Message id="varies" /> acolo unde obiectele diferă, iar Enter acolo lasă fiecărui obiect valoarea lui. Ce setați se aplică la încheierea comenzii, deci Esc lasă fiecare obiect cum era. Obiectele de pe un strat blocat sunt numărate și lăsate deoparte, fiecare afișând <Message id="objectOnLockedLayer" />. Întreaga rulare este un singur pas pe care <Command id="U" /> îl anulează.

## Options

### Color

Un număr de culoare de la 1 la 255, un nume precum `red`, `BYLAYER`, sau <Keyword id="Truecolor" /> și valorile lui `Red,Green,Blue`, așa cum le ia <Command id="COLOR" />; ce refuză COLOR se refuză și aici și se cere din nou.

### LAyer

Numele unui strat, cu orice fel de litere. Un nume care nu poate fi al unui strat afișează <Message id="invalidLayerName" />, unul care nu există în desen spune că nu poate fi găsit; amândouă întreabă din nou. CHPROP nu creează straturi.

### LType

Numele unui tip de linie, cu orice fel de litere, sau `ByLayer`. Unul pe care desenul nu l-a încărcat se încarcă din acad.lin, fișierul AutoCAD-ului în inci, cum face AutoCAD chiar și într-un desen metric; un nume care lipsește și din acel fișier spune că nu este găsit și revine la solicitarea proprietății.

### ltScale

Scara proprie a tipului de linie a obiectelor, care o înmulțește pe cea a comenzii <Command id="LTSCALE" /> doar pentru ele: o distanță, tastată sau măsurată prin două puncte; una negativă este luată ca mărimea ei, iar 0 afișează <Message id="valueMustBeNonzero" /> și întreabă din nou.

### LWeight

O grosime de linie în milimetri, rotunjită la cea standard cea mai apropiată, cum o rotunjește <Command id="LWEIGHT" />, sau `ByLayer`; `?` le listează.

### Thickness

O distanță, tastată sau măsurată prin două puncte, inclusiv negativă și zero. Se setează pe liniile, cercurile, arcele și poliliniile din set, de-a lungul normalei proprii a fiecăruia; pentru orice alt tip spune, la încheiere, că nu îi poate schimba grosimea.

## Missing

TRansparency, Material și Annotative, pe care obiectele de aici nu le au, deci solicitarea nu le listează. ByBlock la Color, LType și LWeight, și Default la LWeight. Cărțile de culori (color books). Grosimea unui text și a unei definiții de atribut, lăsate cum sunt. CHANGE, a cărei opțiune Properties pune aceeași solicitare, cu Elev.

## Questions

### Există un alias pentru CHPROP în AutoCAD?

Nu are alias: tastați `CHPROP`, sau `_CHPROP` în orice limbă a AutoCAD-ului. Enter în linia de comandă, fără nicio comandă activă, o repetă.

### Care este diferența dintre CHPROP și PROPERTIES?

Schimbă aceleași proprietăți. <Command id="PROPERTIES" /> le arată într-o paletă, împreună cu geometria fiecărui obiect; CHPROP le cere în linia de comandă, ceea ce vă ține mâinile pe tastatură.

### Cum schimb culoarea obiectelor din linia de comandă?

Tastați `CHPROP`, selectați obiectele, apăsați Enter, alegeți <Keyword id="Color" /> și tastați culoarea, de exemplu `1` pentru roșu. Apăsați din nou Enter pentru a termina.

### Cum mut mai multe obiecte pe alt strat?

Rulați CHPROP, selectați-le, alegeți <Keyword id="LAyer" /> și tastați numele stratului. Stratul trebuie să existe: creați-l mai întâi în <Command id="LAYER" />.
