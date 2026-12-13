---
title: "Comanda PRESSPULL în AutoCAD: împingere/tragere de fețe și zone"
metaTitle: "PRESSPULL în AutoCAD: împingere/tragere"
description: "Cum împinge sau trage PRESSPULL din AutoCAD ce selectați: un obiect închis, o zonă închisă între obiecte, fața unui solid. Încercați-o gratuit în browser."
figure: "Zona dintre un dreptunghi și un cerc împinsă 8 în jos: o placă cu o gaură, văzută dinspre sud-est în stilul vizual Ascuns."
sourceHash: "1f06a970bb0e"
---

Comanda PRESSPULL (împingere/tragere) extrudează ce selectați cu un clic: un obiect închis, o zonă pe care obiectele o închid în jurul clicului sau o față plană a unui solid 3D. Faceți clic, apoi tastați înălțimea sau mutați cursorul și faceți clic: o înălțime pozitivă trage, una negativă împinge. Un obiect închis sau o zonă devine un solid nou, cel pe care l-ar crea <Command id="EXTRUDE" />, iar obiectele rămân; insulele unei zone devin găuri în el, ca în sesiune. O față își adaugă prisma la solidul ei sau o scoate din el: fața de sus a unui paralelipiped trasă în sus îl face mai înalt. Solicitarea revine pentru următorul clic până la Enter, iar toată rularea este un singur pas pe care Anulare îl ia înapoi.

Țineți apăsat Ctrl și fața pe care ar lua-o un clic se luminează; Ctrl+clic decalează în schimb acea față, iar fețele vecine o urmează până o întâlnesc, așa că o latură înclinată își păstrează panta. Ca în AutoCAD, PRESSPULL lucrează prin clicuri: la un număr sau un punct tastat la prima ei solicitare răspunde cu <Message id="presspullClick" /> și pune din nou întrebarea.

## Options

### Multiple

La solicitarea înălțimii sau a distanței de decalare: continuați să faceți clic pentru a adăuga mai multe – obiecte închise și zone sau fețe ale aceluiași solid –, apoi apăsați Enter, iar o singură înălțime le servește pe toate. O față pe care faceți clic după un obiect sau o zonă este ignorată.

## Missing

Latura plană a unui solid profilat (SWEEP), care este refuzată. O față curbă, pe care AutoCAD o decalează și ea: aici clicul nu găsește nicio față. O decalare ale cărei fețe vecine sunt conuri, sfere sau tori, ori plane și fețe curbe împreună, sau care ar împinge o față prin cea din fața ei: solidul rămâne cum era. Zonele pe care IMPRINT și IMPLIEDFACE le creează pe o față și Ctrl+Shift+E. Un obiect deschis, pe care AutoCAD îl extrudează într-o suprafață: încă nu există suprafețe. În timp ce trageți, previzualizarea arată prisma feței sau solidul nou, nu solidul așa cum va fi, iar o față se luminează doar cu Ctrl. O zonă delimitată în afara planului UCS-ului nu este testată.

## Questions

### Care este diferența dintre PRESSPULL și EXTRUDE?

<Command id="EXTRUDE" /> ia obiectele închise pe care le selectați, le șterge după cum spune DELOBJ și oferă o direcție, un unghi de înclinare și o expresie. PRESSPULL ia clicuri – un obiect închis, zona dintre mai multe obiecte sau o față a unui solid, pe care o adaugă la acel solid sau o taie din el – și păstrează obiectele. Pornind de la un obiect, amândouă creează același solid.

### Cum extrudez o față a unui solid în AutoCAD?

Rulați PRESSPULL, faceți clic pe față și dați distanța: una pozitivă o trage în afară și solidul crește, una negativă o împinge înăuntru. Țineți apăsat Ctrl când faceți clic pentru a decala în schimb fața. Deocamdată, doar fețe plane.

### De ce nu funcționează PRESSPULL?

Așteaptă un clic pe ceva închis. La un număr sau un punct tastat la prima ei solicitare, la un clic pe un obiect deschis sau pe o față curbă, PRESSPULL răspunde cu <Message id="presspullClick" /> și întreabă din nou. Faceți clic pe un obiect închis, în interiorul unei zone pe care obiectele o închid în plan sau pe o față plană a unui solid.

### Are PRESSPULL un alias?

Nu are alias: tastați PRESSPULL sau `_PRESSPULL` în orice limbă a AutoCAD-ului. Ctrl+Shift+E, comanda rapidă a AutoCAD-ului pentru ea, nu este încă implementată.
