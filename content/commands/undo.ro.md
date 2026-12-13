---
title: "Comanda UNDO în AutoCAD: anulare"
metaTitle: "UNDO în AutoCAD: anulare, U și Ctrl+Z"
description: "Comanda UNDO din AutoCAD: mai mulți pași înapoi, Mark și Back, BEgin și End, Control și diferența față de U și Ctrl+Z. Încercați-o gratuit în browser."
before: "O placă cu două găuri și o linie care o traversează, desenate cu patru comenzi: RECTANG, de două ori CIRCLE și LINE."
figure: "UNDO 2: ultimele două comenzi sunt anulate, linia și a doua gaură, iar placa își păstrează prima gaură."
sourceHash: "4be486fddde0"
---

Comanda UNDO (anulare) anulează comenzi. Un pas este o comandă întreagă: tot ce a desenat o comandă LINE dispare deodată, oricâte segmente ar fi avut, și la fel ce a setat o comandă, cum ar fi LTSCALE. UNDO își scrie setările curente, apoi cere numărul de operații de anulat sau o opțiune; Enter anulează una. Scrie pe un rând numele comenzilor anulate, `CIRCLE LINE`, și <Message id="everythingUndone" /> când nu mai are ce anula; după aceea, <Message id="nothingToUndo" />. O comandă care n-a schimbat nimic, cum ar fi ID sau LIST, este și ea un pas, la fel ca ce au făcut ZOOM și PAN vederii.

<Command id="U" /> este forma scurtă: un pas înapoi, fără nicio întrebare. Ctrl+Z la solicitarea Command rulează U; în interiorul unei comenzi este opțiunea Undo a acelei comenzi, cum o tastează macrocomanda din AutoCAD: LINE își anulează ultimul segment și continuă. <Command id="REDO" />, imediat după, reface ce a anulat ultima comandă U sau UNDO.

## Options

### Auto

Întreabă <Keyword id="ON" /> sau <Keyword id="OFF" />, propunând setarea curentă, pe care rândul setărilor o arată apoi. În AutoCAD face un singur pas din comenzile pe care le rulează un element de meniu; aici niciun meniu nu rulează mai mult de una, așa că aici nu unește nimic.

### Control

Întreabă câtă anulare să păstreze, implicit <Keyword id="All" />. <Keyword id="None" /> renunță la toți pașii păstrați și dezactivează anularea: U spune atunci <Message id="uDisabled" />, iar UNDO cere direct Control. <Keyword id="One" /> păstrează doar ultimul pas, iar UNDO cere apoi 1 sau Control. All reactivează anularea completă. <Keyword id="Combine" /> spune dacă mai multe ZOOM și PAN consecutive sunt un singur pas, iar <Keyword id="Layer" /> dacă editările consecutive din paleta „Manager proprietăți straturi” sunt, Yes implicit pentru amândouă. Setările sunt ale desenului și nu se salvează cu el: un desen nou sau deschis pornește cu All, Combine Yes și Layer Yes.

### BEgin

Începe un grup: comenzile rulate până la <Keyword id="End" /> fac un singur pas, pe care U îl anulează întreg și îl numește `GROUP` împreună cu ele. Cât timp un grup este deschis, U, un număr și Back se opresc la începutul lui. BEgin cu un grup deschis îl închide mai întâi.

### End

Închide grupul deschis de BEgin.

### Mark

Lasă un marcaj printre pași. Back, U și un număr se opresc la el, cu <Message id="markEncountered" />.

### Back

Anulează toți pașii până la ultimul marcaj, și marcajul odată cu ei. Fără marcaj, întreabă dacă să anuleze totul, implicit Yes.

## Missing

Auto nu unește nimic, căci aici niciun meniu nu rulează mai mult de o comandă. Combine și Layer durează cât sesiunea browserului, acolo unde AutoCAD le păstrează de la o sesiune la alta. Ctrl+Shift+Z reface și el, fără niciun mesaj, deși AutoCAD nu îi atribuie nimic.

## Questions

### Care este comanda rapidă pentru UNDO în AutoCAD?

Ctrl+Z sau `U`, apoi Enter: un pas înapoi. UNDO nu are alias; tastați-o complet pentru un număr de pași sau pentru opțiunile ei, ori `_UNDO` în orice limbă a AutoCAD-ului.

### Care este diferența dintre U și UNDO?

<Command id="U" /> anulează ultima comandă și nu întreabă nimic. UNDO întreabă câte să anuleze și are Mark și Back pentru a reveni la un punct marcat, BEgin și End pentru a face din mai multe comenzi un singur pas și Control pentru a limita sau dezactiva anularea.

### Cum anulez mai multe comenzi deodată?

Tastați `UNDO` și numărul de comenzi, de exemplu `5`. Sau alegeți <Keyword id="Mark" /> înaintea unei serii la care s-ar putea să renunțați, iar <Keyword id="Back" /> ca să reveniți la ea.

### De ce nu funcționează comanda UNDO?

Anularea a fost dezactivată cu Control <Keyword id="None" />: U o spune, iar UNDO cere Control. Răspundeți <Keyword id="All" /> pentru a o reactiva. Pașii de dinainte s-au pierdut.

### Cum refac ce am anulat?

<Command id="REDO" /> imediat după U sau UNDO reface tot ce s-a anulat. Ctrl+Y reface câte un pas.
