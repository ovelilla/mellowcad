---
title: "Comanda ATTDEF în AutoCAD: definirea unui atribut de bloc"
metaTitle: "ATTDEF (ATT) în AutoCAD: atribute de bloc"
description: "Cum definește ATTDEF (ATT) din AutoCAD un atribut de bloc: modurile, eticheta, solicitarea, valoarea implicită și locul textului. Încercați-o gratuit."
figure: "Eticheta unei uși: atributul NUM centrat într-un cerc, cu solicitarea chiar eticheta și valoarea implicită 1, gata să intre într-un bloc."
sourceHash: "f0fc3d8763e7"
---

Comanda ATTDEF definește un atribut: o etichetă, o solicitare și o valoare implicită, plasate în desen ca o linie de text. Selectați-l împreună cu celelalte obiecte când creați un bloc cu <Command id="BLOCK" />, iar fiecare referință la acel bloc păstrează o valoare proprie pentru el: numărul unei uși, codul unei piese, numele unei încăperi. Până atunci, definiția își arată eticheta.

ATTDEF din AutoCAD deschide caseta de dialog Attribute Definition, pe care MellowCAD nu o are: aici ATTDEF întreabă în linia de comandă ce întreabă <Command id="-ATTDEF" />, așa cum face consola AutoCAD-ului. Afișează modurile curente și cere unul de schimbat, până când Enter merge mai departe. Apoi eticheta: fără spații, deoarece un spațiu o încheie, iar literele mici devin majuscule; doar Enter afișează <Message id="tagCannotBeNull" />. Apoi solicitarea prin care <Command id="INSERT" /> va cere valoarea, Enter luând eticheta, și valoarea implicită. La sfârșit, locul textului, cu întrebările comenzii <Command id="TEXT" />: un punct de început, înălțimea și rotația. Înălțimea și alinierea sunt cele ale comenzii TEXT, comune în ambele sensuri. Enter la punctul de început plasează definiția cu un rând mai jos decât ultima definită, cu înălțimea, rotația, stilul și alinierea ei, astfel încât atributele unui bloc se așază unul sub altul.

## Options

### Invisible

Valoarea nu se vede pe referințe, până când <Command id="ATTDISP" /> o afișează. Fiecare mod este un comutator: alegerea lui îl trece între `Y` și `N`, rescrie modurile și întreabă încă o dată. Modurile rămân setate pentru următoarea ATTDEF.

### Constant

Fiecare referință are aceeași valoare, pe care ATTDEF o cere în locul unei solicitări și al unei valori implicite; INSERT nu o cere niciodată.

### Verify

INSERT cere valoarea a doua oară, pentru verificare, după ce a cerut o dată fiecare valoare.

### Preset

INSERT nu cere valoarea: fiecare referință ia valoarea implicită.

### Lock position

Activat de la început: atributul rămâne acolo unde îl pune blocul.

### Justify

Întreabă de unde atârnă textul față de punctul său, ca TEXT: <Keyword id="Left" />, <Keyword id="Center" />, <Keyword id="Right" />, <Keyword id="Middle" /> sau unul dintre cele nouă puncte după sus, mijloc și jos, stânga, centru și dreapta. Solicitarea punctului de început cere apoi punctul pe care îl numește: mijloc-centru centrează valoarea într-o etichetă.

### Style

Cere stilul de text de folosit, care devine cel curent; <Keyword id="?" /> listează stilurile desenului.

## Missing

Caseta de dialog Attribute Definition: ATTDEF întreabă în linia de comandă. Modurile Annotative și Multiple lines, pe care AutoCAD 2027 le listează după Lock position, și rândurile unui atribut multilinie. Câmpurile, alinierile Align și Fit, și întrebarea opțiunii `?` din Style despre ce stiluri să listeze.

## Questions

### Care este aliasul comenzii ATTDEF în AutoCAD?

`ATT`, apoi Enter sau Spațiu; și `DDATTDEF`. `-ATT` este <Command id="-ATTDEF" />, forma pentru linia de comandă, pe care aici o rulează și ATTDEF. `_ATTDEF` funcționează în orice limbă a AutoCAD-ului.

### Cum creez un bloc cu atribute în AutoCAD?

Desenați simbolul, apoi rulați ATTDEF pentru fiecare atribut și plasați-i textul acolo unde trebuie să apară valoarea. Rulați <Command id="BLOCK" />, alegeți un punct de bază și selectați simbolul și atributele, în ordinea în care INSERT trebuie să le ceară. Fiecare <Command id="INSERT" /> al blocului cere apoi o valoare pentru fiecare atribut, oferind-o pe cea implicită.

### Care este diferența dintre etichetă, solicitare și valoarea implicită?

Eticheta numește atributul, ca un identificator: este ce arată definiția și câmpul pe care îl etichetează <Command id="EATTEDIT" />. Solicitarea este întrebarea pe care o pune INSERT pentru valoarea lui. Valoarea implicită este valoarea oferită, pe care Enter o acceptă.

### Cum editez definiția unui atribut?

Faceți dublu clic pe ea înainte să intre într-un bloc: <Command id="TEXTEDIT" /> îi deschide eticheta, solicitarea și valoarea implicită. Odată intrată într-un bloc, valorile fiecărei referințe se editează cu <Command id="ATTEDIT" /> sau <Command id="EATTEDIT" />.
