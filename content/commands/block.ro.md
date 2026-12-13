---
title: "Comanda BLOCK în AutoCAD: crearea unui bloc"
metaTitle: "BLOCK (B) în AutoCAD: crearea unui bloc"
description: "Cum creează BLOCK (B) din AutoCAD un bloc, solicitare cu solicitare: un nume, un punct de bază și obiectele; redefinirea, atributele. Încercați-o gratuit."
figure: "Un scaun, un dreptunghi și o linie, transformate în blocul B1: numele, un punct de bază la mijlocul muchiei din față, ambele obiecte selectate."
sourceHash: "ca24f209008c"
---

Comanda BLOCK (bloc) păstrează un set de obiecte în desen sub un nume, astfel încât <Command id="INSERT" /> să-l poată plasa din nou de câte ori doriți, fiecare copie fiind o referință la acea unică definiție. Cere un nume, apoi punctul de bază de inserare — punctul după care se plasează fiecare referință —, apoi obiectele. Enter încheie selecția și definește blocul, iar obiectele selectate devin o referință la el, acolo unde erau. Întreaga comandă este un singur pas de anulare.

BLOCK din AutoCAD deschide caseta de dialog Block Definition, pe care MellowCAD nu o are: aici BLOCK întreabă în linia de comandă ce întreabă <Command id="-BLOCK" />, așa cum face consola AutoCAD-ului. Un nume poate conține spații și până la 255 de caractere, dar niciunul dintre `< > / \ " : ; ? * | , =` și nici un apostrof invers: doar Enter sau un astfel de nume afișează <Message id="invalidNewBlockName" /> și întreabă din nou. Un nume pe care desenul îl are deja, scris cu majuscule sau minuscule, întreabă dacă blocul să fie redefinit, <Keyword id="Yes" /> sau <Keyword id="No" /> (valoarea implicită, care încheie comanda).

## Options

### ?

Listează blocurile din desen: întreabă care să le listeze, implicit `*` pentru toate sau un nume cu metacaractere, scrie numele care corespund și câte sunt din fiecare fel, apoi încheie. Blocurile anonime, precum cel al unei matrice, sunt numărate, niciodată numite.

## Missing

Caseta de dialog Block Definition a AutoCAD-ului: BLOCK întreabă în linia de comandă. La punctul de bază, opțiunile Annotative și Mode (Retain, Delete): obiectele sunt convertite întotdeauna într-o referință. ATTREQ 0, care sare peste caseta valorilor atributelor, și ATTSYNC, ATTREDEF, BATTMAN și BATTORDER: un bloc redefinit lasă atributele referințelor sale cum erau, ca AutoCAD. După bloc: un obiect dintr-un bloc nu poate lua culoarea, tipul de linie sau grosimea de linie a referinței înseși, cum face în AutoCAD un obiect desenat După bloc. Într-un UCS rotit, AutoCAD 2027 mută obiectele pe care le convertește; aici ele rămân unde erau, intenționat.

## Questions

### Care este aliasul comenzii BLOCK în AutoCAD?

`B`, apoi Enter sau tasta Spațiu. În AutoCAD deschide caseta de dialog Block Definition; aici întreabă în linia de comandă, ca `-B` (<Command id="-BLOCK" />). `_BLOCK` funcționează în orice limbă a AutoCAD-ului.

### Cum creez un bloc în AutoCAD?

Tastați `B`, un nume, apoi alegeți punctul de bază — un colț sau mijlocul muchiei pe care va sta blocul — și selectați obiectele. Enter definește blocul și transformă obiectele într-o referință la el. O selecție făcută înainte de comandă este luată și ea, după punctul de bază.

### Cum redefinesc un bloc?

Rulați BLOCK cu numele blocului și răspundeți <Keyword id="Yes" />, apoi dați un punct de bază și selectați noile obiecte: fiecare referință la bloc arată noua definiție. Obiectele nu pot include o referință la blocul însuși; un astfel de set este refuzat, iar comanda se încheie.

### Cum creez un bloc cu atribute?

Definiți mai întâi atributele cu <Command id="ATTDEF" />, apoi selectați-le împreună cu celelalte obiecte: intră în bloc în ordinea în care le selectați. Referința care le înlocuiește deschide o casetă cu un câmp pentru fiecare atribut, etichetat cu solicitarea lui și completat cu valoarea implicită: Enter aplică valorile, Esc le păstrează pe cele implicite.

### Cum explodez un bloc?

<Command id="EXPLODE" /> transformă o referință înapoi în obiectele pe care le arată, câte un nivel de imbricare o dată, fiecare pe stratul său și în culoarea sa. Atributele revin ca definiții; valorile se pierd.
