---
title: "Comanda INSERT în AutoCAD: inserarea unui bloc"
metaTitle: "INSERT (I) în AutoCAD: inserarea unui bloc"
description: "Cum inserează INSERT (I) din AutoCAD un bloc: din paleta „Blocuri” sau cu -INSERT, cu scară, rotire și atribute. Încercați-o gratuit în browser."
figure: "Un scaun transformat în bloc, apoi inserat de două ori lângă o masă: rotit cu 180 după punctul lui, apoi cu 90 prin Rotate înainte de el."
sourceHash: "ea41fdd8000f"
---

Comanda INSERT (inserare) plasează un bloc definit în desen ca referință: încă o copie a lui, cu propriul punct, propria scară și propria rotire, desenată după singura definiție pe care a făcut-o <Command id="BLOCK" />. Ca INSERT din AutoCAD 2027, deschide paleta „Blocuri”, care arată blocurile desenului; faceți clic pe unul și linia de comandă cere punctul de inserare, cu blocul tras sub cursor; scara și rotirea lui sunt în secțiunea „Opțiuni” a paletei, care le poate și cere. Paleta rămâne deschisă, așa că un bloc după altul înseamnă câte un clic pe fiecare.

<Command id="-INSERT" /> cere totul în linia de comandă: numele blocului (Enter îl ia pe cel propus: ultimul bloc inserat sau, altfel, ultimul definit), punctul de inserare, apoi factorul de scară pe X, factorul de scară pe Y (Enter îl ia pe cel al lui X) și unghiul de rotire. Un factor negativ oglindește blocul, iar factorii inegali îl deformează: un cerc din el este desenat ca elipsă. Un bloc cu atribute cere apoi fiecare valoare prin solicitarea ei, propunând valoarea implicită. Obiectele blocului aflate pe stratul 0 iau stratul referinței, celelalte îl păstrează pe al lor. Fiecare inserare este un singur pas, pe care Anulare îl anulează.

## Options

### ?

La numele blocului: listează blocurile din desen, cum face <Command id="BLOCK" />, și se încheie.

### Scale

La punctul de inserare: cere un singur factor pentru ambele axe, apoi cere din nou punctul, cu blocul tras la acea mărime. După punct, factorii pe X și pe Y nu mai sunt ceruți.

### Rotate

La punctul de inserare: cere unghiul, tastat sau dat prin două puncte, apoi cere din nou punctul, cu blocul tras rotit. După punct, rotirea nu mai este cerută.

## Missing

Inserarea unui alt fișier de desen: se pot insera doar blocurile definite în desen, iar un nume pe care desenul nu îl are este refuzat. La punctul de inserare, Basepoint, X, Y, Z, Explode și Repeat; la scara pe X, Corner și XYZ, precum și un punct indicat pentru colțul opus. Cu factori pe X și pe Y inegali, un text sau un atribut este desenat la mărimea lui X în loc să fie deformat, iar arcul unei polilinii rămâne arc; un X negativ nu scrie textul invers. ATTDIA 1, caseta de dialog Edit Attributes la inserare, și ATTREQ 0. Annotative, Block Unit și Unit factor din paleta „Proprietăți”. După bloc (ByBlock): un obiect din interiorul unui bloc nu poate lua culoarea, tipul de linie sau grosimea de linie ale referinței, cum face în AutoCAD unul desenat După bloc.

## Questions

### Care este aliasul comenzii INSERT în AutoCAD?

`I`, apoi Enter sau tasta Spațiu: deschide paleta „Blocuri”, ca în AutoCAD 2027. `-I` este <Command id="-INSERT" />, care întreabă în linia de comandă. `_INSERT` funcționează în orice limbă a AutoCAD-ului.

### Cum inserez un bloc din linia de comandă?

Tastați `-I` și numele blocului, apoi indicați punctul de inserare și răspundeți la scară și la rotire, Enter păstrând fiecare valoare implicită. <Keyword id="?" /> la nume listează blocurile existente.

### Cum inserez un bloc la altă scară?

Tastați factorul de scară pe X după punctul de inserare și apăsați Enter la factorul pe Y, ca să rămână egale; sau alegeți <Keyword id="Scale" /> înainte de punct și tastați un singur factor pentru ambele. Un factor negativ oglindește blocul. Din paleta „Blocuri”, tastați-l la X și Y în „Opțiuni” sau bifați „Scară”, ca să vă fie cerut după punct.

### Cum inserez un bloc dintr-un alt desen?

Nu din fișierul lui: INSERT plasează doar blocurile definite în desen. Copiați în schimb o referință a lui (Ctrl+C), deschideți desenul în care îl vreți și lipiți-o (Ctrl+V): blocul vine cu ea, cu excepția cazului în care acel desen are deja un bloc cu același nume, a cărui definiție se păstrează.
