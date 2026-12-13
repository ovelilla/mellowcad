---
title: "Comanda SPLINEDIT în AutoCAD: editare spline"
metaTitle: "SPLINEDIT (SPE) în AutoCAD: editare spline"
description: "Cum funcționează comanda SPLINEDIT (SPE) din AutoCAD: Close, Join, Fit data, Edit vertex, conversie în polilinie și Reverse. Încercați-o gratuit în browser."
figure: "O curbă spline prin cinci puncte de potrivire, închisă cu SPLINEDIT: o buclă netedă care trece prin toate."
sourceHash: "bedcaab2fac3"
---

Comanda SPLINEDIT editează o curbă spline. Selectați una la `Select spline:` sau înainte de comandă; un dublu clic pe o curbă spline rulează și el SPLINEDIT pe ea. Orice alt obiect primește <Message id="objectNotSpline" /> și comanda întreabă din nou; o polilinie netezită cu opțiunea Spline a comenzii PEDIT este transformată, fără niciun mesaj, într-o curbă spline cu aceeași formă. Apoi comanda cere o opțiune iar și iar, fiecare aplicată pe loc, până la <Keyword id="eXit" /> sau Enter. Curba spline își arată manipulatoarele punctelor de potrivire și, cât timp îi editați vârfurile, vârfurile de control și poligonul lor. Întreaga editare este un singur pas, anulat de <Command id="U" />. `'ZOOM` tastat funcționează la oricare dintre solicitările ei.

## Options

### Close

Închide curba spline fără colț: o curbă spline Fit prin punctele ei de potrivire, o spline CV pe vârfurile ei. Pe o curbă închisă, opțiunea devine <Keyword id="Open" />, iar Join nu mai este oferită.

### Join

Unește curbele deschise care îi ating capetele, după regulile comenzii JOIN pentru o curbă spline, și spune câte a unit.

### Fit data

Editează punctele prin care trece curba spline. O spline CV, care nu are astfel de puncte, primește mai întâi puncte de potrivire pe curba ei. Opțiunile: <Keyword id="Add" /> selectează un punct de potrivire și adaugă altele noi după el, iar și iar (la primul punct al unei curbe deschise, <Keyword id="After" /> sau <Keyword id="Before" />); <Keyword id="Delete" /> elimină puncte de potrivire, până la două, trei pe o curbă închisă (<Message id="cannotDeleteBeyond" />); <Keyword id="Move" /> parcurge punctele cu <Keyword id="Next" /> și <Keyword id="Previous" /> sau <Keyword id="Select point" /> și mută punctul curent în punctul pe care îl dați; <Keyword id="Purge" /> renunță la datele de potrivire și lasă o spline CV; <Keyword id="Tangents" /> stabilește direcțiile de la început și de la sfârșit, sau <Keyword id="System default" />; <Keyword id="Close" /> și <Keyword id="eXit" /> ca la prima solicitare. Un clic care nu cade pe un punct de potrivire primește <Message id="notAFitPoint" />.

### Edit vertex

Editează vârfurile de control; o curbă spline Fit își pierde datele de potrivire la prima editare. <Keyword id="Add" /> pune un vârf în punctul pe care îl indicați pe curbă; <Keyword id="Delete" /> elimină unul, până la două, trei pe o curbă închisă; <Keyword id="Elevate order" /> ridică ordinul, până la 26, niciodată în jos; <Keyword id="Move" /> mută vârfuri, parcurgându-le ca opțiunea Move din Fit data; <Keyword id="Weight" /> stabilește ponderea unui vârf, după <Message id="splineMadeRational" />, astfel încât curba se apropie de el sau se depărtează. Un clic care nu cade pe un vârf primește <Message id="notAControlVertex" />.

### convert to Polyline

Cere o precizie de la 0 la 99, implicit 10, și înlocuiește curba spline cu o polilinie din segmente drepte, cu atât mai multe cu cât precizia e mai mare; o polilinie 3D acolo unde curba nu stă plană, paralelă cu planul XY. Încheie comanda. Precizia se păstrează pentru sesiune, iar conversia din PEDIT o folosește și ea.

### Reverse

Inversează sensul curbei spline, primul ei punct devenind ultimul: <Message id="splineReversed" />.

### Undo

Anulează ultima opțiune, o întreagă Fit data sau Edit vertex deodată. Când nu mai rămâne nimic: <Message id="commandCompletelyUndone" />.

### eXit

Încheie comanda, ca Enter.

## Missing

Kink, care pune un colț ascuțit într-un punct de potrivire sau într-un vârf; toLerance, care recalculează curba spline într-o toleranță; Tangents pe o curbă închisă. convert to Polyline face mult mai multe vârfuri dintr-o curbă spline Fit decât AutoCAD, niciodată arce, și înlocuiește mereu curba. Group la `Select spline:`. Semnul `+` pe care AutoCAD îl desenează pe punctul curent cât timp parcurgeți punctele.

## Questions

### Care este aliasul comenzii SPLINEDIT în AutoCAD?

`SPE`, apoi Enter sau tasta Spațiu. Merge și numele complet, iar `_SPLINEDIT` în orice limbă a AutoCAD-ului. Un dublu clic pe o curbă spline o rulează și el.

### Cum transform o curbă spline în polilinie cu SPLINEDIT?

Rulați SPLINEDIT, selectați curba spline și alegeți <Keyword id="convert to Polyline" />; o precizie de 10 dă o polilinie netedă. Și <Command id="PEDIT" /> se oferă să convertească o curbă spline.

### Cum adaug sau mut puncte pe o curbă spline?

Alegeți <Keyword id="Fit data" /> pentru punctele prin care trece, apoi <Keyword id="Add" /> sau <Keyword id="Move" />. Alegeți <Keyword id="Edit vertex" /> pentru vârfurile de control care o încadrează.

### Cum închid o curbă spline?

Alegeți <Keyword id="Close" />: se închide neted, fără colț acolo unde se întâlnește cu ea însăși. <Keyword id="Open" /> o deschide din nou.

### Cum unesc două curbe spline?

Alegeți <Keyword id="Join" /> și selectați curba spline al cărei capăt atinge capătul acesteia, sau folosiți <Command id="JOIN" />.
