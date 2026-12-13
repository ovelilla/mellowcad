---
title: "Comanda COPYCLIP în AutoCAD: copiere în clipboard"
metaTitle: "COPYCLIP (Ctrl+C) în AutoCAD: clipboard"
description: "Comanda COPYCLIP (Ctrl+C) din AutoCAD cu CUTCLIP, COPYBASE și PASTECLIP: obiecte copiate în clipboard, lipite într-un punct. Încercați-o gratuit în browser."
figure: "COPYCLIP pe gaura unei plăci, apoi PASTECLIP în 65,20: copia este așezată acolo cu colțul din stânga jos, o a doua gaură."
sourceHash: "f84c995e7c2b"
---

Comanda COPYCLIP copiază în clipboard obiectele pe care le selectați, cu straturile, stilurile și blocurile pe care le folosesc; desenul nu se schimbă, iar obiectele selectate înaintea ei rămân selectate. Ctrl+C o execută, anulând comanda în curs. <Command id="PASTECLIP" />, Ctrl+V, cere apoi un punct de inserare: obiectele urmează cursorul și se așază cu colțul din stânga jos al conturului lor în acel punct, în UCS-ul curent, totul într-un singur pas pe care <Command id="U" /> îl anulează. Lipiți în același desen sau în altul: clipboardul este al sistemului, așa că un desen dintr-o altă filă a browserului îl poate citi, dacă browserul permite paginii să citească clipboardul. Când un strat, un stil sau un bloc lipit poartă numele unuia pe care desenul îl are deja, se folosește cel al desenului.

<Command id="CUTCLIP" />, Ctrl+X, copiază obiectele și le șterge, ca ERASE. <Command id="COPYBASE" />, Ctrl+Shift+C, cere mai întâi un punct de bază, iar PASTECLIP așază apoi obiectele după acel punct în locul colțului lor, ca să ajungă exact unde doriți. Ctrl+A selectează toate obiectele din desen.

## Missing

PASTEBLOCK și CUTBASE, deci și Ctrl+Shift+V și Ctrl+Shift+X, lăsate browserului, ca și Ctrl+Shift+A. PASTEORIG, PASTESPEC, tragerea obiectelor dintr-o fereastră în alta și textul din alt program lipit ca text multilinie. Opțiunile ascunse ale lui INSERT la punctul lui PASTECLIP, așa că o lipire nu poate fi scalată, rotită sau explodată în momentul în care este așezată.

## Questions

### Care este diferența dintre COPY și COPYCLIP?

<Command id="COPY" /> așază copii în același desen, de la un punct de bază la un al doilea punct. COPYCLIP pune obiectele în clipboard, ca să le lipiți cu PASTECLIP în acest desen sau în altul.

### Cum copiez cu punct de bază?

Apăsați Ctrl+Shift+C sau tastați `COPYBASE`, dați punctul de bază și selectați obiectele. Ctrl+V le așază apoi după acel punct.

### Cum copiez obiecte dintr-un desen în altul?

Selectați-le și apăsați Ctrl+C, deschideți celălalt desen și apăsați Ctrl+V, apoi indicați punctul de inserare. Straturile, stilurile și blocurile lor vin împreună cu ele.

### De ce nu funcționează lipirea?

Browserul poate întreba dacă pagina are voie să citească clipboardul: permiteți-i. Dacă refuză, PASTECLIP lipește ce s-a copiat ultima dată în aceeași pagină. Dacă nu s-a copiat nimic, nu lipește nimic.
