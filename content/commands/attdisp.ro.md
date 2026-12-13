---
title: "Comanda ATTDISP în AutoCAD: afișarea atributelor de bloc"
metaTitle: "ATTDISP în AutoCAD: afișarea atributelor"
description: "Cum afișează ATTDISP din AutoCAD atributele de bloc: Normal, ON și pentru cele invizibile, OFF le ascunde pe toate. Rămâne în desen. Încercați-o gratuit."
figure: "Două birouri ale căror coduri de piesă sunt atribute invizibile: ATTDISP ON le arată sub fiecare birou, lângă numerele vizibile."
sourceHash: "8821fdeb2077"
---

Comanda ATTDISP stabilește ce atribute arată referințele de bloc din desen. Cere setarea, oferind-o pe cea curentă, Normal într-un desen nou; orice alt cuvânt afișează că opțiunea nu este validă și întreabă din nou, iar Enter o păstrează. O schimbare redesenează tot desenul, `Regenerating model.` cum o spune AutoCAD 2027, și se salvează cu desenul ca ATTMODE, un pas pe care <Command id="U" /> îl anulează. Tastată cu apostrof în interiorul unei comenzi, rulează și acolo.

Schimbă doar ce se vede: un atribut invizibil își păstrează valoarea, iar unul ascuns se poate edita în continuare cu <Command id="ATTEDIT" /> sau <Command id="EATTEDIT" />.

## Options

### Normal

Arată fiecare atribut așa cum a fost definit: pe cele vizibile, nu pe cele definite cu <Keyword command="ATTDEF" id="Invisible" /> al comenzii <Command id="ATTDEF" />.

### ON

Arată toate atributele, și pe cele invizibile.

### OFF

Ascunde toate atributele, și pe cele vizibile.

## Questions

### Cum afișez atributele invizibile în AutoCAD?

Tastați `ATTDISP` și alegeți <Keyword id="ON" />: se văd toate atributele, și cele invizibile. <Keyword id="Normal" /> le ascunde din nou.

### De ce nu se văd atributele blocului meu?

<Command id="ATTDISP" /> poate fi pe <Keyword id="OFF" />, care ascunde toate atributele, sau pe <Keyword id="Normal" />, cu atributele definite ca invizibile. Alegeți <Keyword id="ON" /> ca să le vedeți pe toate. O referință al cărei bloc nu are atribute nu arată niciunul, oricare ar fi setarea.

### Cum ascund valorile atributelor în AutoCAD?

Definiți-le invizibile: modul <Keyword command="ATTDEF" id="Invisible" /> al comenzii <Command id="ATTDEF" />, înainte să creați blocul. ATTDISP <Keyword id="OFF" /> ascunde toate atributele deodată, în tot desenul.
