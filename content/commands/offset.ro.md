---
title: "Comanda OFFSET în AutoCAD: decalare"
metaTitle: "OFFSET (O) în AutoCAD: decalare"
description: "Cum funcționează comanda OFFSET (O) din AutoCAD: o distanță sau Through, Erase și Layer, câte un obiect și o parte pe rând. Încercați-o gratuit în browser."
figure: "Un dreptunghi decalat cu 6 spre interior și un cerc decalat cu 6 spre exterior, fiecare selectat, apoi partea lui."
sourceHash: "b495af1e1410"
---

Comanda OFFSET (decalare) desenează o copie a unui obiect paralelă cu el, la o distanță pe care o tastați sau prin punctul pe care îl indicați: o linie dă o linie paralelă, un cerc sau un arc unul concentric, o polilinie un contur în interiorul sau în exteriorul ei, o elipsă sau o spline o spline care o urmează. Ca în AutoCAD, ia câte un obiect pe rând: dați distanța o singură dată, apoi selectați un obiect și partea în care să-i puneți copia, de câte ori doriți. Enter o încheie.

## Options

### Through

În locul unei distanțe, fiecare copie trece printr-un punct pe care îl indicați sau îl tastați. Este valoarea implicită a primei solicitări, așa că Enter acolo o alege cât timp nu s-a dat o distanță; de atunci încolo, Enter repetă ultima distanță, în acel desen.

### Erase

Întreabă dacă să fie șters fiecare obiect sursă după ce a fost decalat, <Keyword id="Yes" /> sau <Keyword id="No" /> (valoarea implicită). Cu <Keyword id="Yes" />, copia înlocuiește obiectul. Alegerea se păstrează tot restul sesiunii, iar următoarea comandă OFFSET o spune în primul ei rând.

### Layer

Întreabă unde merg copiile: pe stratul curent, <Keyword id="Current" />, sau pe cel al obiectului sursă, <Keyword id="Source" /> (valoarea implicită). Se păstrează și ea pentru toată sesiunea.

### Exit

Încheie comanda, cum face Enter la solicitarea obiectului.

### Multiple

La solicitarea părții: continuă decalarea aceluiași obiect fără să-l selectați din nou, fiecare copie la încă o distanță mai departe decât precedenta, până la Enter sau <Keyword id="Exit" />.

### Undo

Anulează ultima copie, de la oricare obiect ar proveni, și cere din nou un obiect. Când nu mai rămâne nicio copie de anulat, spune asta.

## Missing

OFFSETGAPTYPE 1 și 2: colțurile unei polilinii decalate se închid mereu ca la 0, cu segmentele extinse până se întâlnesc. Decalarea unei spline sau a unei elipse este în toleranța AutoCAD-ului, dar nodurile ei cad unde le pune MellowCAD, nu unde le pune AutoCAD. Through pe o spline arată X și Y în sfatul ecran, nu distanța.

## Questions

### Care este aliasul comenzii OFFSET în AutoCAD?

`O`, apoi Enter sau tasta Spațiu. Funcționează și numele întreg, iar `_OFFSET` în orice limbă a AutoCAD-ului.

### De ce nu pot decala un obiect?

OFFSET decalează linii, arce, cercuri, polilinii 2D, elipse și curbe spline. Refuză textele, textele multilinie, referințele de bloc, cotele și hașurile cu <Message id="cannotOffsetObject" />, la fel și când distanța ar reduce un cerc, un arc sau o polilinie la nimic. Un obiect de pe un strat blocat nu poate fi selectat, iar o polilinie 3D este trecută cu vederea.

### Cum decalez aceeași linie de mai multe ori?

Selectați linia, apoi tastați litera lui <Keyword id="Multiple" /> la solicitarea părții: fiecare clic de acea parte face încă o copie, fiecare la o distanță mai departe decât precedenta. Sau păstrați valoarea implicită și selectați de fiecare dată cea mai nouă copie.

### Cum pun copiile decalate pe stratul curent?

Alegeți <Keyword id="Layer" /> la prima solicitare, apoi <Keyword id="Current" />. De atunci încolo, fiecare copie merge pe stratul curent, până când alegeți din nou <Keyword id="Source" />.
