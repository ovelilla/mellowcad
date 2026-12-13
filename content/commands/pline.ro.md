---
title: "Comanda PLINE în AutoCAD: desenarea unei polilinii"
metaTitle: "PLINE (PL) în AutoCAD: polilinie"
description: "Cum funcționează comanda PLINE (PL) din AutoCAD, pas cu pas: linii și arce într-o polilinie, Width, Length, Close. Încercați-o gratuit în browser."
figure: "O linie, un arc tangent și o linie înapoi, apoi un vârf de săgeată lat de 10 care se îngustează până la 0: o singură polilinie."
sourceHash: "216b83656483"
---

Comanda PLINE (polilinie) desenează o polilinie: un singur obiect alcătuit din segmente drepte și arce unite cap la cap, fiecare cu lățimea sa. După punctul de start afișează lățimea curentă; apoi fiecare punct adaugă un segment, până când Enter sau <Keyword id="Close" /> o încheie. Ca în AutoCAD, începe cu linii: <Keyword id="Arc" /> trece la arce, fiecare tangent la segmentul dinaintea lui, iar <Keyword id="Line" /> revine la linii. Enter la punctul de start continuă de la capătul ultimei linii, ultimului arc sau ultimei polilinii desenate.

## Options

### Arc

Modul arc: fiecare punct final desenează un arc tangent la ultimul segment sau, ca prim segment, pornind în direcția în care se termină ultima linie, ultimul arc sau ultima polilinie desenată. Țineți apăsat Ctrl pentru a-i schimba sensul. Opțiunile de mai jos dau forma arcului următor.

### Close

Apare odată ce există un segment: închide polilinia înapoi la începutul ei și încheie comanda; în modul arc, cu un arc tangent.

### Halfwidth

Ca <Keyword id="Width" />, dar fiecare lățime se măsoară de la axa segmentului la marginea lui.

### Length

O linie de lungimea pe care o dați, în direcția în care merge polilinia: în prelungirea ultimului segment sau tangentă la ultimul arc. O lungime negativă merge înapoi.

### Undo

Anulează ultimul segment și continuă în modul celui dinainte. Când nu mai rămâne niciunul, afișează <Message id="allSegmentsUndone" />

### Width

Lățimea de start, apoi lățimea de capăt, fiecare tastată sau indicată de la ultimul vârf: de la 10 la 0 se îngustează până la un punct, ca un vârf de săgeată. Lățimea de capăt se păstrează pentru segmentele următoare și, ca PLINEWID, pentru următoarea comandă PLINE.

### Angle

Modul arc: unghiul la centru al arcului, apoi punctul lui final, centrul sau raza.

### Center

Modul arc: centrul arcului, apoi punctul lui final, unghiul la centru sau lungimea coardei.

### Direction

Modul arc: direcția în care arcul pleacă din ultimul vârf, în locul tangentei, apoi punctul lui final.

### Line

Modul arc: revenire la segmente drepte.

### Radius

Modul arc: raza arcului, apoi punctul lui final sau unghiul la centru. O rază negativă desenează arcul mare.

### Second pt

Modul arc: un punct prin care trece arcul, apoi punctul lui final: un arc prin trei puncte.

## Missing

PLINEGEN: o polilinie nouă își așază tipul de linie segment cu segment, ca la PLINEGEN 0 (opțiunea Ltype gen a comenzii PEDIT îl activează pentru o polilinie). Un tip de linie întreruptă pe un segment lat se desenează plin. Previzualizarea unui segment lat nu se desenează într-o nuanță mai estompată, iar solicitarea arcului este scrisă pe un singur rând, acolo unde AutoCAD o rupe în două.

## Questions

### Care este aliasul comenzii PLINE în AutoCAD?

`PL`, apoi Enter sau tasta Spațiu. Merge și numele întreg, precum și `_PLINE` în orice limbă a AutoCAD-ului.

### Cum desenez o polilinie curbă în AutoCAD?

Alegeți <Keyword id="Arc" />: fiecare punct încheie apoi un arc tangent la segmentul dinaintea lui, până la <Keyword id="Line" />. Pentru a netezi prin vârfurile ei o polilinie deja desenată, folosiți <Command id="PEDIT" /> cu opțiunea <Keyword command="PEDIT" id="Fit" /> sau <Keyword command="PEDIT" id="Spline" />.

### De ce se desenează polilinia mea groasă?

O lățime dată într-o comandă PLINE anterioară se păstrează, iar următoarea polilinie pornește cu ea, cum spune rândul de după punctul ei de start. Alegeți <Keyword id="Width" /> și dați 0 de două ori pentru a desena din nou subțire. Cu modul <Command id="FILL" /> dezactivat, poliliniile late apar doar cu contur.

### Cum unesc liniile într-o polilinie?

Rulați <Command id="JOIN" /> și selectați linii, arce și polilinii care se întâlnesc cap la cap: fiecare lanț devine o singură polilinie. Sau rulați <Command id="PEDIT" /> pe o linie, răspundeți <Keyword command="PEDIT" id="Yes" /> ca s-o transformați în polilinie și adăugați restul cu <Keyword command="PEDIT" id="Join" />.

### Cum aflu aria sau lungimea unei polilinii?

Rulați <Command id="AREA" />, apăsați Enter pentru <Keyword command="AREA" id="Object" /> și indicați polilinia: una închisă își raportează aria și perimetrul, una deschisă lungimea.
