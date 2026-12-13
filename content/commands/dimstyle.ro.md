---
title: "Comanda DIMSTYLE în AutoCAD: stil de cotare"
metaTitle: "DIMSTYLE (D) în AutoCAD: stil de cotare"
description: "Comanda DIMSTYLE (D) din AutoCAD: stiluri de cotare de la ISO-25, stil nou și curent, înălțimea textului, săgeți, scară, unități. Încercați-o gratuit."
figure: "Cote desenate în ISO-25, stilul curent: săgeți, textul deasupra liniei și virgula ca separator zecimal."
sourceHash: "b7333ee9b6b4"
---

Comanda DIMSTYLE (stil de cotare) gestionează stilurile de cotare ale desenului: seturi de setări cu nume, mărimea săgeții, înălțimea textului, scara globală, unitățile și celelalte, pe care fiecare cotă le preia din stilul ei. Un desen nou pornește cu ISO-25 curent, stilul metric cu care pornește și AutoCAD. DIMSTYLE deschide „Manager stiluri de cotare”, ca în AutoCAD; tastată cu apostrof în interiorul unei comenzi, `'DIMSTYLE`, se deschide fără să încheie acea comandă.

Managerul numește stilul curent și listează stilurile, pe toate sau doar pe cele folosite. „Setare ca curent” face curent stilul selectat. „Nou…” cere un nume, `Copy of` stilul de la care pornește, apoi deschide setările stilului nou; acesta devine curent când se închide managerul. „Modificare…” deschide setările stilului selectat în filele managerului: „Linii” (spațierea cotelor cu bază comună, depășirea liniei de cotă, distanța față de origine), „Simboluri și săgeți” (mărimea săgeții, marcajele de centru), „Text” (înălțimea textului, distanța față de linia de cotă), „Potrivire” (scara globală și dacă se desenează o linie de cotă între liniile ajutătoare) și „Unități principale” (precizia, separatorul zecimal, zerourile de la final, precizia unghiulară). OK le aplică, iar fiecare cotă din acel stil este redesenată imediat. Un clic dreapta pe un stil îl redenumește sau îl șterge; un nume deja folosit este refuzat, iar ISO-25, stilul curent și un stil folosit nu pot fi șterse. Tot ce faceți în manager este un singur pas pe care U îl anulează.

## Missing

Previzualizarea managerului, Description, Override și Compare, fără substiluri pentru un anumit tip de cotă, fără Alternate Units sau Tolerances și doar setările enumerate mai sus. O variabilă de cotare tastată la linia de comandă, cum ar fi DIMSCALE, nu creează o modificare temporară a stilului curent. Un desen nou are doar ISO-25, fără stilurile Standard și Annotative pe care le conține și un desen metric nou în AutoCAD.

## Questions

### Care este aliasul comenzii DIMSTYLE în AutoCAD?

`D`, apoi Enter sau tasta Spațiu; de asemenea `DST`, `DIMSTY` și `DDIM`, iar `_DIMSTYLE` în orice limbă a AutoCAD-ului. <Command id="-DIMSTYLE" /> lucrează în schimb la linia de comandă: salvează setările curente ca stil nou sau face curent un stil după nume.

### Cum schimb mărimea textului cotelor în AutoCAD?

Selectați stilul în manager, apăsați „Modificare…” și schimbați „Înălțime text”, în fila „Text”, sau „Utilizare scară generală”, în fila „Potrivire”, care înmulțește fiecare mărime a stilului, săgețile și distanțele împreună cu textul. Fiecare cotă din acel stil este redesenată imediat. Ca să schimbați doar unele cote, dați-le un stil propriu.

### Cum aplic un stil de cotare cotelor existente?

Selectați cotele și alegeți stilul pe rândul „Stil de cotare” din paleta „Proprietăți” sau faceți clic dreapta pe ele și alegeți-l din „Stil de cotare”: un singur pas de anulare în ambele cazuri. Cotele noi preiau stilul curent, pe care „Setare ca curent” din manager îl schimbă. Lista „Stil de cotare” din panglică („Adnotare” › „Cote” și panoul extins „Adnotare” din „Pornire”) face același lucru: cu cote selectate le schimbă stilul, fără nimic selectat face stilul curent.

### Cum schimb separatorul zecimal al cotelor?

ISO-25 scrie virgulă, ca `82,5`. În fila „Unități principale”, setați „Separator zecimal” la punct sau la spațiu; tot acolo sunt „Precizie” și „Suprimare zerouri finale”. Linia de comandă raportează totuși valoarea măsurată cu punct, ca în AutoCAD.

### Cum creez un stil de cotare nou?

Apăsați „Nou…”, dați-i un nume și alegeți stilul de la care pornește, apoi „Continuați”: se deschid setările lui, iar OK îl creează. Devine curent când se închide managerul, iar fiecare cotă desenată de atunci încolo îl preia.
