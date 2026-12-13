---
title: "Comanda EATTEDIT în AutoCAD: editarea atributelor de bloc"
metaTitle: "EATTEDIT în AutoCAD: editarea atributelor"
description: "Cum schimbă comanda EATTEDIT din AutoCAD valorile atributelor unui bloc și de ce un dublu clic pe bloc o pornește. Încercați-o gratuit în browser."
figure: "Două birouri, referințe ale unui bloc cu atributele NUM și PART: EATTEDIT o alege pe a doua, iar câmpul ei PART devine B-200."
sourceHash: "3517c89fd5da"
---

Comanda EATTEDIT (editarea atributelor) deschide Enhanced Attribute Editor din AutoCAD pentru o singură referință de bloc: vă cere să selectați un bloc, apoi afișează un câmp pentru fiecare atribut al lui, cu eticheta drept nume și valoarea drept conținut, cum le listează fila Attribute a editorului. Tastați din nou valorile, cu Tab trecând de la un câmp la altul, iar Enter le aplică într-un singur pas pe care <Command id="U" /> îl anulează; Esc nu schimbă nimic.

Un dublu clic pe o referință cu atribute rulează EATTEDIT, ca în AutoCAD: linia de comandă o scrie cu punctul în care ați făcut dublu clic drept răspuns, iar caseta se deschide imediat. Alegerea ia obiectul de sub caseta de selecție: orice nu este referință de bloc este refuzat, la fel și un bloc fără atribute, iar întrebarea se repetă. Se schimbă doar referința aleasă; definiția blocului și celelalte referințe ale lui își păstrează valorile.

## Missing

Fila Text Options a editorului (stilul, alinierea, înălțimea, rotația, factorul de lățime și restul textului fiecărui atribut) și fila Properties (stratul, tipul de linie, culoarea, grosimea de linie), precum și butonul Select Block. ATTIPEDIT, care editează un atribut pe loc, și Ctrl+dublu clic al ei. Manipulatorul propriu al unui atribut deblocat pe o referință și rândurile de atribute ale paletei „Proprietăți”. `-ATTEDIT`.

## Questions

### Cum deschid Enhanced Attribute Editor în AutoCAD?

Faceți dublu clic pe o referință de bloc care are atribute sau tastați `EATTEDIT` și alegeți-o. `_EATTEDIT` funcționează în orice limbă a AutoCAD-ului.

### Cum schimb valoarea unui atribut în AutoCAD?

Faceți dublu clic pe bloc, tastați valoarea nouă în câmpul atributului și apăsați Enter. Fiecare referință își păstrează propriile valori: dacă o schimbați pe una, celelalte rămân cum sunt.

### De ce nu pot edita atributele unui bloc cu dublu clic?

EATTEDIT se deschide pentru o referință al cărei bloc conține atribute, iar un bloc creat fără ele nu are niciunul: definiți-le cu <Command id="ATTDEF" /> și selectați-le împreună cu celelalte obiecte când creați blocul. Dacă valoarea unui atribut nu se vede, verificați <Command id="ATTDISP" />, care poate ascunde atributele invizibile sau pe toate.

### Care este diferența dintre EATTEDIT și ATTEDIT?

Editează aceleași valori. EATTEDIT numește fiecare câmp după eticheta lui, ca fila Attribute din Enhanced Attribute Editor; <Command id="ATTEDIT" /> după solicitarea lui, ca caseta de dialog Edit Attributes. În AutoCAD, EATTEDIT editează și opțiunile de text și proprietățile fiecărui atribut.
