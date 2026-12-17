---
title: "Comanda VIEW în AutoCAD: vederi predefinite"
metaTitle: "VIEW în AutoCAD: vederi denumite și izometrice"
description: "Cum salvează și restaurează comanda VIEW (V, -VIEW) din AutoCAD vederi denumite și trece la cele ortogonale și izometrice, cu UCS-ul lor. Încercați-o gratuit."
figure: "Un bloc în trepte desenat în plan: -VIEW și Izometric SV, iar el se vede dinspre sud-vest și de sus, în stilul vizual Ascuns."
sourceHash: "6fdc0c0810f8"
---

Comanda VIEW rotește vederea spre una dintre cele zece vederi predefinite ale AutoCAD-ului (șase ortogonale, care privesc drept spre o latură a modelului, și patru izometrice, care privesc de sus dintr-un colț) și păstrează după nume vederi proprii, ca să reveniți la ele. Nimic din desen nu se mișcă. VIEW rulează <Command id="-VIEW" />, forma pentru linia de comandă: prima ei solicitare listează <Keyword id="?" />, <Keyword id="Delete" />, <Keyword id="Orthographic" />, <Keyword id="Restore" />, <Keyword id="Save" />, <Keyword id="sEttings" /> și <Keyword id="Window" /> și acceptă direct și numele unei vederi predefinite, cum îi răspund meniurile din AutoCAD: <Command id="-VIEW" />, apoi <Keyword id="SWiso" />. Fiecare vedere predefinită încadrează întregul desen și spune <Message id="regeneratingModel" />.

Controlul vederii din stânga sus a desenului listează aceleași zece vederi și rulează <Command id="-VIEW" />, iar fețele și colțurile ViewCube duc și ele la ele, lăsând UCS-ul cum este. Fiecare VIEW este un singur pas de anulare, așa că <Command id="U" /> anulează vederea, împreună cu UCS-ul pe care l-a setat, și anulează și salvarea sau ștergerea unei vederi. Vederile denumite se salvează în desen și în tabelul de vederi al unui DXF. Tastată cu apostrof în interiorul altei comenzi, salvează și listează și restaurează o vedere care privește în aceeași direcție; una care ar roti vederea refuză cu <Message id="requiresRegen" />. Partea 3D a MellowCAD înseamnă doar solide și este încă parțială.

## Options

### ?

Listează vederile salvate, după nume: Enter le listează pe toate, sau tastați nume și metacaractere (`*`, `?`), separate prin virgule. Fiecare apare cu `M`, pentru spațiul model, iar când niciuna nu corespunde spune <Message id="noMatchingViews" />.

### Delete

Șterge vederile pe care le numiți: nume și metacaractere, separate prin virgule, cu orice combinație de majuscule și minuscule. Nu spune nimic, sau <Message id="noMatchingViewNames" /> când niciuna nu corespunde; Enter nu șterge nimic.

### Orthographic

Cere latura spre care să privească, implicit <Keyword id="Top" />, așa că Enter acolo dă vederea în plan: <Keyword id="Top" />, <Keyword id="Bottom" />, <Keyword id="Front" />, <Keyword id="BAck" />, <Keyword id="Left" /> sau <Keyword id="Right" />. Fiecare este dreaptă: Top arată X spre dreapta și Y în sus, Front X spre dreapta și Z în sus, iar Bottom, văzută de jos, X spre stânga. Tastată la prima solicitare, fiecare latură funcționează fără opțiune.

Fiecare rotește și UCS-ul cu fața spre dumneavoastră, pornind de la axele universale oricare ar fi fost UCS-ul, cu originea în `0,0,0`, cum face opțiunea ortografică a comenzii <Command id="UCS" />: după Front, planul ei XY este fața din față, așa că ce desenați stă plat pe ecran, iar UCS-ul se numește `*FRONT*`. După Top are axele universale și se numește `*TOP*`.

### Restore

Readuce o vedere salvată după numele ei, cu orice combinație de majuscule și minuscule: de unde privea, răsucirea ei (twist), centrul, înălțimea și lățimea, încadrate în fereastră așa cum este acum. Readuce și UCS-ul salvat cu ea și stilul ei vizual, cu excepția unui stil 3D, care lasă stilul Structură de fire 2D cum este. Un nume nesalvat este refuzat și cerut din nou, iar un metacaracter spune <Message id="invalidViewName" />.

### Save

Salvează vederea de pe ecran sub un nume, cu UCS-ul și stilul vizual, și spune <Message id="viewUcsSaved" />. Pentru un nume deja salvat întreabă dacă să-l înlocuiască, implicit No. Un nume cu un metacaracter, `<`, `>` sau ghilimele spune <Message id="invalidViewName" /> și este cerut din nou; Enter nu salvează nimic.

### sEttings

Listată ca în AutoCAD, dar încă nu există aici: spune <Message id="invalidOptionKeyword" />.

### Window

Salvează o fereastră a vederii sub un nume, fără s-o afișeze: dați numele, apoi două colțuri opuse. O vedere Window nu păstrează UCS-ul și înlocuiește fără să întrebe o vedere cu același nume. Enter sau un răspuns greșit la un colț spune <Message id="invalidWindowSpecification" /> și reia fereastra de la început.

### SWiso

Izometrică sud-vest: privește de sus din colțul din față-stânga, văzând fața din față, latura stângă și partea de sus. UCS-ul rămâne cum este. Este vederea din sesiune.

### SEiso

Izometrică sud-est: privește de sus din colțul din față-dreapta, văzând fața din față, latura dreaptă și partea de sus. UCS-ul rămâne cum este.

### NEiso

Izometrică nord-est: privește de sus din colțul din spate-dreapta, văzând spatele, latura dreaptă și partea de sus. UCS-ul rămâne cum este.

### NWiso

Izometrică nord-vest: privește de sus din colțul din spate-stânga, văzând spatele, latura stângă și partea de sus. UCS-ul rămâne cum este.

## Missing

<Keyword id="sEttings" />: fundalul unei vederi, instantaneul straturilor, categoria, secțiunea dinamică (live section), stilul vizual setat separat și dacă o vedere păstrează UCS-ul (aici, mereu). View Manager, pe care VIEW îl deschide în AutoCAD. Vederile în perspectivă. Fără nimic desenat, o vedere predefinită păstrează zoomul, acolo unde AutoCAD încadrează limitele desenului. UCSORTHO și UCSBASE ca variabile: o vedere ortogonală aliniază mereu UCS-ul, pornind de la axele universale. UCS-ul aliniat în lista <Keyword command="UCS" id="Previous" /> a comenzii <Command id="UCS" />.

## Questions

### Cum salvez o vedere în AutoCAD?

Tastați <Command id="-VIEW" />, apoi <Keyword id="Save" /> și un nume: vederea de pe ecran este păstrată, cu UCS-ul ei. <Command id="-VIEW" />, <Keyword id="Restore" /> și numele o readuc. <Keyword id="Window" /> salvează în schimb o fereastră a vederii, aleasă prin două colțuri.

### Cum obțin o vedere izometrică în AutoCAD?

Tastați <Command id="-VIEW" />, apoi <Keyword id="SWiso" /> pentru izometrica sud-vest; <Keyword id="SEiso" />, <Keyword id="NEiso" /> și <Keyword id="NWiso" /> dau celelalte trei colțuri. Sau alegeți Izometric SV în controlul vederii din stânga sus ori faceți clic pe un colț de sus al ViewCube. <Command id="VSCURRENT" /> cu <Keyword command="VSCURRENT" id="Hidden" /> ascunde muchiile din spate.

### Care este comanda pentru vederea de sus?

<Command id="-VIEW" />, apoi <Keyword id="Top" />, care readuce și UCS-ul la axele universale. <Command id="PLAN" /> privește în schimb de sus spre UCS-ul curent și îl lasă cum este.

### De ce s-a schimbat UCS-ul după o vedere din față?

O vedere ortogonală rotește UCS-ul cu fața spre dumneavoastră, ca ce desenați să stea pe ecran; o vedere salvată readuce UCS-ul cu care a fost salvată. <Command id="UCS" /> și Enter revin la World; <Command id="U" /> anulează vederea și UCS-ul ei împreună.

### Unde este View Manager?

VIEW rulează <Command id="-VIEW" /> în linia de comandă: nu există View Manager, dar vederile denumite sunt aici, cu <Keyword id="Save" />, <Keyword id="Restore" />, <Keyword id="Window" />, <Keyword id="Delete" /> și <Keyword id="?" />, ca să le listați.
