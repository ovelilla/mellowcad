---
title: "Comanda UCSICON în AutoCAD: pictograma UCS"
metaTitle: "UCSICON în AutoCAD: pictograma UCS"
description: "Cum afișează, ascunde și așază comanda UCSICON din AutoCAD pictograma UCS: ON, OFF, Noorigin, ORigin și ce arată ea. Încercați-o gratuit în browser."
figure: "UCSICON Noorigin trimite pictograma în colț; UCS mută originea pe treapta blocului, iar ORigin desenează pictograma acolo, cu X roșu, Y verde și Z albastru."
sourceHash: "c431e70eda01"
---

Comanda UCSICON afișează sau ascunde pictograma UCS, brațele X și Y care arată unde se află UCS-ul curent și încotro e orientat, și spune unde stă: în originea UCS-ului sau în colțul din stânga jos al desenului. Singura ei solicitare propune starea curentă ca valoare implicită, așa că Enter o păstrează. Setarea se salvează în desen, iar fiecare UCSICON este un pas de anulare.

Pictograma este cea 3D din AutoCAD 2027: un braț pentru X și unul pentru Y, cu câte o literă la capăt, și un pătrat în origine cât timp UCS-ul este cel universal. În afara vederii în plan, un braț Z arată încotro e îndreptat Z-ul UCS-ului, iar un braț văzut din capăt este omis. În stilul vizual „Structură de fire 2D” este albă; în „Ascuns” și „Conceptual”, X-ul ei este roșu, Y verde și Z albastru. Tastată cu apostrof, `'UCSICON` setează în schimb variabila UCSICON, chiar și în interiorul altei comenzi: de la 0 la 3, unde 1 afișează pictograma, iar 2 o pune în origine.

## Options

### ON

Afișează pictograma.

### OFF

Ascunde pictograma. UCS-ul există în continuare, iar ce desenați stă tot în el.

### Noorigin

Ține pictograma în colțul din stânga jos al desenului, oriunde ar fi originea.

### ORigin

Desenează pictograma în originea UCS-ului, valoarea implicită. Când originea este în afara ecranului sau atât de aproape de margine încât pictograma nu ar încăpea, pictograma trece în colțul din stânga jos până când originea revine în vedere.

## Missing

All, care în AutoCAD aplică setarea tuturor ferestrelor de vizualizare (aici există doar una); Selectable, manipulatoarele pictogramei; și Properties, caseta de dialog „UCS Icon”, cu stilul 2D, mărimea, grosimea liniilor și culorile.

## Questions

### Cum ascund pictograma UCS în AutoCAD?

Tastați `UCSICON`, apăsați Enter, apoi <Keyword id="OFF" />. <Keyword id="ON" /> o readuce.

### Cum mut pictograma UCS în origine?

UCSICON, apoi <Keyword id="ORigin" />: pictograma stă în originea UCS-ului. Dacă rămâne în colț, originea este în afara ecranului sau prea aproape de margine: faceți panoramare sau zoom înapoi. <Keyword id="Noorigin" /> o ține în colț.

### Ce înseamnă pătratul de pe pictograma UCS?

Că UCS-ul este sistemul de coordonate universal. Mutați sau rotiți UCS-ul cu <Command id="UCS" /> și pătratul dispare; <Command id="UCS" /> și Enter readuc sistemul universal, și pătratul odată cu el.

### Cum schimb stilul, mărimea sau culoarea pictogramei UCS?

În AutoCAD, cu opțiunea Properties a comenzii UCSICON, caseta de dialog „UCS Icon”. MellowCAD nu o are încă: pictograma este desenată cum o desenează implicit AutoCAD 2027, în stilul 3D.
