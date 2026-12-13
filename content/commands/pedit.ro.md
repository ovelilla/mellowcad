---
title: "Comanda PEDIT în AutoCAD: editarea poliliniilor"
metaTitle: "PEDIT (PE) în AutoCAD: editarea poliliniilor"
description: "Cum funcționează PEDIT (PE) din AutoCAD: linii transformate în polilinie, Join, Width, Fit și Spline, Edit vertex, Multiple. Încercați-o gratuit în browser."
figure: "Trei linii care se întâlnesc cap la cap: PEDIT o transformă pe prima în polilinie, îi unește celelalte două și îi dă lățimea 2."
sourceHash: "6c9660c15d8a"
---

Comanda PEDIT (editare polilinie) editează o polilinie. Selectați una la `Select polyline or [Multiple]:` sau selectați-o înainte de comandă; un dublu clic pe o polilinie rulează și el PEDIT pe ea. Dacă selectați în schimb o linie, un arc sau o spline, spune <Message id="objectNotPolyline" /> și întreabă dacă să-l transforme în polilinie, Yes implicit: noua polilinie îi ia locul și proprietățile. Apoi cere o opțiune iar și iar, fiecare aplicată imediat, până când Enter o încheie. O polilinie 3D primește o listă mai scurtă, fără lățime, fără netezire prin arce și fără generarea tipului de linie, iar opțiunea ei spline este <Keyword id="Spline curve" />. Esc păstrează ce s-a făcut; toată editarea este un singur pas, pe care <Command id="U" /> îl anulează.

## Options

### Multiple

Editează mai multe polilinii deodată: selectați-le, spuneți dacă să fie transformate liniile, arcele și curbele spline dintre ele, apoi fiecare opțiune se aplică tuturor. Join-ul ei cere o distanță de toleranță (fuzz distance) și un <Keyword id="Jointype" />: <Keyword id="Extend" /> retează sau extinde segmentele de capăt până se întâlnesc, <Keyword id="Add" /> umple spațiul cu un segment nou, <Keyword id="Both" /> extinde unde poate și adaugă unde nu poate.

### Close

Închide polilinia cu un segment de la ultimul ei vârf la primul, un arc acolo unde ultimul segment este arc. Pe o polilinie închisă, opțiunea este <Keyword id="Open" />, care elimină acel segment.

### Join

Adaugă liniile, arcele și poliliniile deschise care se întâlnesc cu capetele poliliniei, cap la cap, și spune câte segmente a adăugat. La o polilinie închisă nu se poate uni nimic: <Message id="cannotJoinClosedPolyline" />.

### Width

O singură lățime pentru fiecare segment, tastată sau măsurată prin două puncte; 0 elimină lățimea.

### Edit vertex

Pune un X pe primul vârf și întreabă ce să facă acolo: <Keyword id="Next" /> și <Keyword id="Previous" /> mută X-ul, <Keyword id="Move" /> mută vârful, <Keyword id="Insert" /> adaugă unul după el, <Keyword id="Break" /> și <Keyword id="Straighten" /> rețin vârful, mutați X-ul pe altul, iar <Keyword id="Go" /> întrerupe polilinia între cele două sau face un singur segment drept din ce se află între ele, <Keyword id="Width" /> stabilește lățimile de început și de sfârșit ale segmentului următor, <Keyword id="Tangent" /> dă vârfului o direcție pentru un Fit ulterior, iar <Keyword id="eXit" /> revine.

### Fit

Desenează o curbă netedă din arce prin fiecare vârf, tangente acolo unde se întâlnesc, cum le așază netezirea prin arce a AutoCAD-ului. Vârfurile rămân, iar editarea lor remodelează curba.

### Spline

Potrivește o curbă B-spline pe polilinie, delimitată de vârfurile ei în loc să treacă prin ele: pătratică sau cubică, după SPLINETYPE, și atât de fină cât spune SPLINESEGS. La o polilinie 3D este <Keyword id="Spline curve" />. Object din SPLINE transformă o asemenea polilinie într-o spline adevărată.

### Decurve

Elimină curba Fit sau Spline: din nou segmente drepte între vârfuri.

### Ltype gen

<Keyword id="ON" /> așază tipul de linie într-un singur model de-a lungul întregii polilinii, așa că o polilinie întreruptă cu segmente scurte își arată totuși liniuțele; <Keyword id="OFF" />, valoarea implicită, începe modelul din nou la fiecare vârf.

### Reverse

Întoarce polilinia: vârfurile ei în ordine inversă, cu arcele și lățimile odată cu ele.

### Undo

Anulează ultima opțiune din această rulare și continuă să întrebe.

## Missing

PEDITACCEPT: selectarea unei linii, a unui arc sau a unei spline întreabă mereu înainte de a o transforma. PLINECONVERTMODE: o spline devine o polilinie din segmente drepte, mult mai multe decât face AutoCAD, niciodată din arce. O polilinie netezită apare în paleta „Proprietăți” ca o polilinie simplă, fără titlul 2D Polyline și rândul „Potrivire/Netezire” ale AutoCAD-ului. Multiple, cu doar polilinii 3D în set, pune solicitarea pentru 3D, unde AutoCAD o pune pe cea pentru 2D. <Keyword id="Multiple" /> nu editează plasele poligonale (polygon mesh).

## Questions

### Care este aliasul comenzii PEDIT în AutoCAD?

`PE`, apoi Enter sau tasta Spațiu. Funcționează și numele întreg, iar `_PEDIT` în orice limbă a AutoCAD-ului. Un dublu clic pe o polilinie o rulează și el.

### Cum unesc liniile într-o polilinie cu PEDIT?

Rulați PEDIT, selectați una dintre linii și apăsați Enter ca s-o transformați în polilinie, apoi alegeți <Keyword id="Join" /> și selectați-le pe celelalte: cele care se întâlnesc cap la cap devin o singură polilinie. <Command id="JOIN" /> face același lucru într-un singur pas.

### De ce nu funcționează PEDIT pe obiectul meu?

PEDIT editează polilinii și se oferă să transforme liniile, arcele și curbele spline; orice altceva, un text, un cerc, un bloc, este refuzat și cerut din nou. Un obiect de pe un strat blocat spune <Message id="objectOnLockedLayer" />. Join adaugă doar obiecte ale căror capete se întâlnesc exact cu cele ale poliliniei: pentru spații între ele, folosiți <Keyword id="Multiple" /> și o distanță de toleranță.

### Cum schimb lățimea unei polilinii în AutoCAD?

Alegeți <Keyword id="Width" /> și tastați lățimea: fiecare segment o primește. Pentru un singur segment, folosiți <Keyword id="Edit vertex" />, mutați-vă pe vârful unde începe și alegeți <Keyword id="Width" /> al lui.

### Cum fac o polilinie curbă?

<Keyword id="Fit" /> trece arce prin fiecare vârf; <Keyword id="Spline" /> face o curbă mai netedă, pe care vârfurile ei o delimitează. <Keyword id="Decurve" /> o îndreaptă din nou.
