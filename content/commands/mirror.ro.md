---
title: "Comanda MIRROR în AutoCAD: oglindire"
metaTitle: "MIRROR (MI) în AutoCAD: oglindire"
description: "Cum funcționează MIRROR (MI) din AutoCAD: selecție, două puncte ale axei de simetrie, apoi păstrarea sau ștergerea sursei. Încercați-o gratuit în browser."
figure: "Un contur închis oglindit față de o axă de simetrie verticală, cu sursa păstrată."
sourceHash: "fd4b7540311a"
---

Comanda MIRROR (oglindire) oglindește obiectele selectate față de o linie: selectați-le, dați primul și al doilea punct al axei de simetrie, apoi spuneți dacă să fie șterse obiectele sursă. Imaginea oglindită este o copie, iar cu valoarea implicită, No, originalele rămân, așa cum se desenează pe jumătăți o piesă simetrică. Cele două puncte sunt luate în planul UCS-ului, așa că o axă de simetrie desenată cu modul ortogonal activat oglindește drept, pe orizontală sau pe verticală. Ca în AutoCAD cu MIRRTEXT la 0, valoarea ei implicită, un text se citește în continuare de la stânga la dreapta în imaginea oglindită, iar o hașură își păstrează unghiul modelului. Rularea este un singur pas, pe care Anulare îl anulează.

## Options

### Yes

Șterge obiectele sursă, așa că rămâne doar imaginea oglindită: o răsturnare pe loc.

### No

Valoarea implicită: păstrează obiectele sursă alături de imaginea lor oglindită.

## Missing

MIRRTEXT și MIRRHATCH rămân la 0: textul nu este niciodată oglindit ca să se citească invers, iar modelul unei hașuri nu este niciodată oglindit. Un text din interiorul unei referințe de bloc oglindite se întoarce ca să se citească normal, cum face unul independent, pe când AutoCAD îl oglindește odată cu blocul. O elipsă oglindită își păstrează normala, așa că „Unghi de început” și „Unghi de sfârșit” ale ei au alte valori decât cele din AutoCAD pentru aceeași curbă. Cât timp imaginea oglindită urmează cursorul, are culoarea fiecărui obiect, nu și tipul de linie sau grosimea de linie.

## Questions

### Care este aliasul comenzii MIRROR în AutoCAD?

`MI`, apoi Enter sau tasta Spațiu. Funcționează și numele întreg, iar `_MIRROR` în orice limbă a AutoCAD-ului.

### Cum oglindesc fără ca textul să se citească invers?

Nu trebuie să faceți nimic: ca în AutoCAD cu MIRRTEXT la 0, un text oglindit se citește în continuare normal, așezat acolo unde cade imaginea oglindită a casetei lui.

### Cum oglindesc și șterg originalul?

Răspundeți <Keyword id="Yes" /> când MIRROR întreabă dacă să șteargă obiectele sursă.

### Cum oglindesc pe orizontală sau pe verticală?

Activați modul ortogonal (F8) și dați cele două puncte ale axei de simetrie de-a lungul axei față de care oglindiți: o linie verticală schimbă stânga cu dreapta, una orizontală susul cu josul.
