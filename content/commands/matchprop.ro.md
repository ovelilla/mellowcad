---
title: "Comanda MATCHPROP în AutoCAD: copierea proprietăților"
metaTitle: "MATCHPROP (MA) în AutoCAD: copiere proprietăți"
description: "Cum funcționează MATCHPROP (MA) din AutoCAD: un obiect sursă, apoi obiectele care îi iau stratul, culoarea și stilurile. Încercați-o gratuit în browser."
figure: "O placă și gaura ei, o axă verticală roșie și Center din stratul ei, și o linie orizontală pe stratul 0 pe care MATCHPROP o transformă în aceeași axă."
sourceHash: "603d5ab849b1"
---

Comanda MATCHPROP (copiere proprietăți) copiază proprietățile unui obiect pe altele: pensula „Copiere proprietăți” a AutoCAD-ului. Selectați obiectul sursă sau selectați unul înainte de comandă; îl acceptă și pe unul de pe un strat blocat. Spune apoi ce proprietăți copiază, `Current active settings:` și lista, și cere obiectele destinație: fiecare clic sau fereastră de selecție le aplică imediat proprietățile, până când Enter o încheie. O destinație de pe un strat blocat rămâne neschimbată, cu <Message id="matchpropLockedDestination" />. Cursorul poartă pensula AutoCAD-ului, iar toată rularea este un singur pas, pe care <Command id="U" /> îl anulează. Tastată cu apostrof, `'MATCHPROP`, rulează în interiorul altei comenzi.

Ce copiază sunt valorile implicite din Property Settings: stratul, culoarea și grosimea de linie; tipul de linie, cu excepția hașurilor, a textelor multilinie și a definițiilor de atribut; grosimea; între texte, stilul, înălțimea și rotirea, iar de la un text pe o singură linie la altul și alinierea; între cote, stilul de cotare; între hașuri, modelul, scara și unghiul, dar nu originea.

## Missing

Opțiunea Settings și caseta ei de dialog „Property Settings”: fiecare proprietate pe care o cunoaște este copiată mereu, iar prima solicitare nu listează `[Settings]`. Scara tipului de linie, transparența și stilul de imprimare, pe care obiectele de aici nu le au; lățimile unei polilinii, factorul de lățime și unghiul de înclinare ale unui text, precum și proprietățile adnotative. Previzualizarea modificării sub cursor, pe care o arată AutoCAD.

## Questions

### Care este aliasul comenzii MATCHPROP în AutoCAD?

`MA`, apoi Enter sau tasta Spațiu; și `PAINTER` este un alias. Funcționează și numele întreg, iar `_MATCHPROP` în orice limbă a AutoCAD-ului.

### Cum copiez proprietățile unei linii pe alta?

Rulați MATCHPROP, selectați linia ale cărei proprietăți le vreți, apoi selectați liniile care trebuie să le ia și apăsați Enter. Ele trec pe stratul ei, cu culoarea, tipul de linie și grosimea de linie ale ei.

### De ce nu funcționează copierea proprietăților?

O destinație de pe un strat blocat nu este modificată: deblocați mai întâi stratul. O proprietate se copiază doar între obiecte care o au: un stil de cotare doar la cote, un stil de text doar la texte, un model doar la hașuri. Iar tipul de linie nu se copiază la o hașură sau la un text multilinie, ca în AutoCAD.

### Cum copiez proprietățile unei cote sau ale unei hașuri?

Selectați o cotă ca sursă și alte cote ca destinații: ele îi iau stilul de cotare, cu stratul și culoarea ei. O hașură transmite modelul, scara și unghiul ei altor hașuri, iar fiecare își păstrează originea.
