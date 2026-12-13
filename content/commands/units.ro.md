---
title: "Comanda UNITS în AutoCAD: unități de desen"
metaTitle: "UNITS (UN) în AutoCAD: unități de desen"
description: "Comanda UNITS (UN) din AutoCAD: caseta „Unități de desen”, precizie de 0 până la 8 zecimale, scara de inserare în mm, cm sau m. Încercați-o gratuit în browser."
figure: "UNITS deschisă peste o placă de 100 pe 60, apoi ID pe colțul ei opus: coordonatele cu precizia desenului, două zecimale."
sourceHash: "4dd8ca2f4f5c"
---

Comanda UNITS deschide caseta de dialog „Unități de desen”, care stabilește cum scrie desenul lungimile și ce reprezintă o unitate de desen. Ca în AutoCAD, caseta de dialog este modală: comanda durează până când „OK” sau „Anulați” o închide, schimbarea făcută cu „OK” este un singur pas, anulat de <Command id="U" />, iar „Anulați” sau Esc nu schimbă nimic. Tastată cu apostrof, `'UNITS`, se deschide în interiorul unei comenzi în curs, care continuă după ce caseta se închide. O deschid și unitățile din bara de stare și „Utilitare desen” ▸ „Unități” din meniul aplicației.

„Tip” din grupul „Lungime” este „Zecimal”, iar „Precizie”, de la 0 la 8 zecimale, este cea cu care se scrie fiecare lungime: coordonate, distanțe, arii, valorile implicite propuse în solicitări. Un desen nou pornește aici cu două zecimale, acolo unde șablonul metric din AutoCAD pornește cu patru. „Scară de inserare” spune ce este o unitate de desen, milimetri, centimetri sau metri; bara de stare și introducerea dinamică o arată. „Exemplu de afișare” arată un punct cu precizia aleasă.

## Missing

Celelalte tipuri de lungime, Architectural, Engineering, Fractional și Scientific, și notația științifică pentru o lungime uriașă. Grupul Angle: unghiurile sunt grade zecimale, în sens trigonometric de la est, cu precizia stabilită de AUPREC, tastată. Celelalte unități de inserare, printre ele țoli și picioare; Lighting; Direction; și -UNITS, forma pentru linia de comandă.

## Questions

### Care este aliasul comenzii UNITS în AutoCAD?

`UN`, apoi Enter sau tasta Spațiu; și `DDUNITS`. Merge și numele complet, iar `_UNITS` în orice limbă a AutoCAD-ului.

### Cum setez unitățile desenului în milimetri sau metri?

Deschideți UNITS și alegeți „Milimetri”, „Centimetri” sau „Metri” la „Scară de inserare”. O unitate de desen rămâne o unitate: desenați un perete de 5 m ca 5 în metri sau ca 5000 în milimetri. Alegerea spune care dintre ele, iar bara de stare și introducerea dinamică o arată.

### Cum schimb numărul de zecimale?

Alegeți „Precizie” în UNITS, de la `0` la `0.00000000`. Ea schimbă felul în care se scriu lungimile, niciodată geometria: o linie desenată cu lungimea 10,125 rămâne de 10,125 la orice precizie.

### De ce cotele mele nu respectă precizia stabilită în UNITS?

O cotă își scrie valoarea cu precizia propriului stil de cotare, nu cu a desenului. Schimbați-o în <Command id="DIMSTYLE" />, la „Unități principale”.

### Pot desena în picioare și țoli?

Încă nu: lungimile sunt zecimale, iar scara de inserare oferă milimetri, centimetri și metri. Unitățile arhitecturale și inginerești lipsesc.
