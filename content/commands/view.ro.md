---
title: "Comanda VIEW în AutoCAD: vederi predefinite"
metaTitle: "VIEW în AutoCAD: vedere izometrică și de sus"
description: "Cum trece comanda VIEW (V, -VIEW) din AutoCAD la cele șase vederi ortogonale și cele patru izometrice și UCS-ul lor. Încercați-o gratuit în browser."
figure: "Un bloc în trepte desenat în plan: -VIEW și Izometric SV, iar el se vede dinspre sud-vest și de sus, în stilul vizual Ascuns."
sourceHash: "261c8657f5f7"
---

Comanda VIEW rotește vederea spre una dintre cele zece vederi predefinite ale AutoCAD-ului: șase ortogonale, care privesc drept spre o latură a modelului, și patru izometrice, care privesc de sus dintr-un colț. Nimic din desen nu se mișcă. VIEW rulează <Command id="-VIEW" />, forma pentru linia de comandă: prima ei solicitare listează <Keyword id="Orthographic" />, care cere apoi latura, și acceptă direct și numele unei vederi, cum îi răspund meniurile din AutoCAD: <Command id="-VIEW" />, apoi <Keyword id="SWiso" />. Fiecare vedere încadrează întregul desen și spune <Message id="regeneratingModel" />.

Controlul vederii din stânga sus a desenului listează aceleași zece vederi și rulează <Command id="-VIEW" />, iar fețele și colțurile ViewCube duc și ele la ele, lăsând UCS-ul cum este. Fiecare VIEW este un singur pas de anulare, așa că <Command id="U" /> anulează vederea, împreună cu UCS-ul pe care l-a setat. Tastată cu apostrof în interiorul altei comenzi, refuză cu <Message id="requiresRegen" />. Partea 3D a MellowCAD înseamnă doar solide și este încă parțială.

## Options

### Orthographic

Cere latura spre care să privească, implicit <Keyword id="Top" />, așa că Enter acolo dă vederea în plan: <Keyword id="Top" />, <Keyword id="Bottom" />, <Keyword id="Front" />, <Keyword id="BAck" />, <Keyword id="Left" /> sau <Keyword id="Right" />. Fiecare este dreaptă: Top arată X spre dreapta și Y în sus, Front X spre dreapta și Z în sus, iar Bottom, văzută de jos, X spre stânga. Tastată la prima solicitare, fiecare latură funcționează fără opțiune.

Fiecare rotește și UCS-ul cu fața spre dumneavoastră, pornind de la axele universale oricare ar fi fost UCS-ul, cu originea în `0,0,0`, cum face opțiunea ortografică a comenzii <Command id="UCS" />: după Front, planul ei XY este fața din față, așa că ce desenați stă plat pe ecran, iar UCS-ul se numește `*FRONT*`. După Top are axele universale și se numește `*TOP*`.

### SWiso

Izometrică sud-vest: privește de sus din colțul din față-stânga, văzând fața din față, latura stângă și partea de sus. UCS-ul rămâne cum este. Este vederea din sesiune.

### SEiso

Izometrică sud-est: privește de sus din colțul din față-dreapta, văzând fața din față, latura dreaptă și partea de sus. UCS-ul rămâne cum este.

### NEiso

Izometrică nord-est: privește de sus din colțul din spate-dreapta, văzând spatele, latura dreaptă și partea de sus. UCS-ul rămâne cum este.

### NWiso

Izometrică nord-vest: privește de sus din colțul din spate-stânga, văzând spatele, latura stângă și partea de sus. UCS-ul rămâne cum este.

## Missing

Vederile denumite: <Keyword id="Orthographic" /> este singura opțiune listată la prima solicitare, acolo unde AutoCAD listează și `?`, Delete, Restore, Save, sEttings și Window, iar un nume tastat acolo este refuzat. View Manager, pe care VIEW îl deschide în AutoCAD. Fără nimic desenat, o vedere păstrează zoomul, acolo unde AutoCAD încadrează limitele desenului. UCSORTHO și UCSBASE ca variabile: o vedere ortogonală aliniază mereu UCS-ul, pornind de la axele universale. UCS-ul aliniat în lista <Keyword command="UCS" id="Previous" /> a comenzii <Command id="UCS" />.

## Questions

### Cum obțin o vedere izometrică în AutoCAD?

Tastați <Command id="-VIEW" />, apoi <Keyword id="SWiso" /> pentru izometrica sud-vest; <Keyword id="SEiso" />, <Keyword id="NEiso" /> și <Keyword id="NWiso" /> dau celelalte trei colțuri. Sau alegeți Izometric SV în controlul vederii din stânga sus ori faceți clic pe un colț de sus al ViewCube. <Command id="VSCURRENT" /> cu <Keyword command="VSCURRENT" id="Hidden" /> ascunde muchiile din spate.

### Care este comanda pentru vederea de sus?

<Command id="-VIEW" />, apoi <Keyword id="Top" />, care readuce și UCS-ul la axele universale. <Command id="PLAN" /> privește în schimb de sus spre UCS-ul curent și îl lasă cum este.

### De ce s-a schimbat UCS-ul după o vedere din față?

O vedere ortogonală rotește UCS-ul cu fața spre dumneavoastră, ca ce desenați să stea pe ecran. <Command id="UCS" /> și Enter revin la World; <Command id="U" /> anulează vederea și UCS-ul ei împreună.

### Este o vedere izometrică același lucru cu un desen izometric?

Nu. O vedere izometrică privește un model 3D dintr-un colț. Un desen izometric este 2D, desenat pe planele izometrice cu stilul izometric al comenzii SNAP, pe care MellowCAD nu îl are încă.

### Unde este View Manager?

VIEW rulează <Command id="-VIEW" /> în linia de comandă: nu există View Manager, iar vederile denumite (Save, Restore) nu sunt încă aici.
