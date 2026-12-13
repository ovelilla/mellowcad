---
title: "Comanda LINETYPE în AutoCAD: tipuri de linie"
metaTitle: "LINETYPE (LT) în AutoCAD: tipuri de linie"
description: "LINETYPE (LT) din AutoCAD: încărcarea tipurilor de linie, tipul curent, După strat și de ce o linie întreruptă apare continuă. Încercați-o gratuit în browser."
figure: "O placă a cărei gaură este desenată cu HIDDEN curent și cele două axe ale ei cu CENTER, apoi LINETYPE readusă la După strat."
sourceHash: "d15530a865c1"
---

Comanda LINETYPE (tip de linie) stabilește tipul de linie cu care se desenează obiectele noi. AutoCAD deschide Linetype Manager; MellowCAD nu are încă unul, așa că LINETYPE rulează forma de linie de comandă pe care o are și AutoCAD, <Command id="-LINETYPE" />. Spune tipul de linie curent, la început `ByLayer`, și cere din nou o opțiune după fiecare răspuns, până când Enter o încheie. După strat (ByLayer) înseamnă că fiecare obiect ia tipul de linie al stratului său; un tip de linie numit în schimb este al obiectului. Toată rularea este un singur pas, pe care <Command id="U" /> îl anulează, iar tastată cu apostrof în interiorul unei comenzi, tipul ei de linie se aplică la ce desenează acea comandă în continuare.

Un desen își păstrează propriile tipuri de linie, salvate cu el și în DXF-ul lui. Unul nou are șase: Continuous și, din fișierul metric al AutoCAD-ului, acadiso.lin, DASHED, HIDDEN, CENTER, PHANTOM și DASHDOT; celelalte se încarcă din acadiso.lin, iar un DXF le aduce pe ale sale, inclusiv tipuri ISO și complexe, al căror text, cum este `GAS` al lui GAS_LINE, este desenat de-a lungul liniei. Modelul este așezat pe fiecare linie așa cum îl așază AutoCAD, centrat pe lungimea ei, cu liniuțe egale la ambele capete, scalat cu <Command id="LTSCALE" /> și cu scara tipului de linie a obiectului, pe care o setează <Command id="CHPROP" /> și paleta „Proprietăți” și pe care CELTSCALE o dă obiectelor noi.

## Options

### ?

Listează tipurile de linie pe două coloane, nume și descriere. La solicitarea de opțiuni întreabă ce fișier să listeze, implicit acadiso.lin, sau acad.lin, fișierul în inchi al AutoCAD-ului, și îi listează tipurile de linie în ordinea din fișier; la solicitarea lui Set, pe cele încărcate în desen ale căror nume se potrivesc cu ce tastați, toate cu `*`, ordonate după nume.

### Load

Întreabă ce tipuri de linie să încarce, un nume sau mai multe separate prin virgulă, inclusiv cu metacaractere (`DASH*`), apoi în ce fișier să caute, la început acadiso.lin și apoi cel în care ați căutat ultima dată. Fiecare tip găsit este încărcat și anunțat, în ordinea din fișier; pentru unul deja încărcat întreabă mai întâi, iar <Keyword id="Yes" />, valoarea implicită, îl reîncarcă. Un nume pe care fișierul nu îl are, sau alt fișier decât acadiso.lin și acad.lin, este semnalat.

### Set

Cere numele tipului de linie, propunându-l pe cel curent; tastați numele unui tip de linie încărcat sau <Keyword id="BYLayer" />. Unul pe care îl are acadiso.lin este mai întâi încărcat, cum face AutoCAD; oricare altul nu este găsit, cum spune AutoCAD, și revine solicitarea de opțiuni. Enter îl păstrează pe cel curent.

## Missing

Linetype Manager, precum și crearea tipurilor de linie sau încărcarea lor dintr-un fișier propriu. Formele tipurilor de linie complexe, cum sunt BATTING sau ZIGZAG, desenate ca spațiile pe care le înlocuiesc. După bloc (ByBlock). PSLTSCALE și MSLTSCALE, întrucât nu există spațiu hârtie. Fișierul acadiso.lin al AutoCAD-ului în fiecare limbă, din care AutoCAD în spaniolă sau germană încarcă alte nume (TRAZOS, STRICHLINIE): Load citește în orice limbă fișierul englez, deși un desen făcut cu ele se deschide cu ale sale. PLINEGEN: o polilinie nouă începe modelul din nou la fiecare vârf, cu excepția cazului în care Ltype gen din PEDIT îl activează.

## Questions

### Care este aliasul comenzii LINETYPE în AutoCAD?

`LT`, apoi Enter sau tasta Spațiu; și `LTYPE` și `DDLTYPE`. Funcționează și numele întreg, iar `_LINETYPE` în orice limbă a AutoCAD-ului.

### De ce linia mea întreruptă apare ca linie continuă?

O linie mai scurtă decât o repetare a modelului ei este desenată continuă, ca în AutoCAD: modelul lui CENTER are aproximativ 51 de unități lungime la scara implicită. Măriți sau micșorați <Command id="LTSCALE" /> ca să potriviți modelul cu desenul. Verificați și ca tipul de linie al obiectului, sau al stratului lui când este După strat, să nu fie Continuous.

### Cum schimb tipul de linie al unui obiect existent?

Selectați-l și alegeți tipul de linie în rândul „Tip de linie” din paleta „Proprietăți” sau copiați-l de la alt obiect cu <Command id="MATCHPROP" />. LINETYPE stabilește doar tipul de linie al obiectelor desenate după ea.

### Cum schimb scara tipului de linie în AutoCAD?

Tastați <Command id="LTSCALE" /> și noul factor: 2 face fiecare liniuță de două ori mai lungă, în tot desenul.

### Cum încarc un tip de linie în AutoCAD?

AutoCAD încarcă unul în Linetype Manager. Aici, tastați `-LINETYPE`, alegeți <Keyword id="Load" />, tastați numele tipului de linie, de exemplu `HIDDEN2` sau `ACAD_ISO02W100`, și apăsați Enter ca să căutați în acadiso.lin. <Keyword id="Set" /> încarcă unul pe care îl are acadiso.lin în timp ce îl face curent.
