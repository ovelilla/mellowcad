---
title: "Comanda UCS în AutoCAD: sistem de coordonate utilizator"
metaTitle: "UCS în AutoCAD: sistem de coordonate utilizator"
description: "Cum mută și rotește comanda UCS din AutoCAD sistemul de coordonate: origine, 3 puncte, Object, View, X, Y, Z, ZAxis, Named, World. Încercați-o gratuit."
figure: "Un paralelipiped văzut dinspre sud-est: UCS mută originea pe fața lui de sus, iar un cerc desenat apoi în 30,20 stă pe această față, nu pe sol."
sourceHash: "d70280c9f3cf"
---

Comanda UCS stabilește sistemul de coordonate utilizator: o origine și axele X și Y oriunde în spațiu, astfel încât planul lui XY se poate înclina. Coordonatele pe care le tastați sunt citite în el, iar ce desenați stă în planul lui XY: cu originea mutată pe fața de sus a unui paralelipiped, un cerc cu centrul în `30,20` stă pe acea față. Comanda spune întâi numele UCS-ului curent — `*WORLD*`, `*NO NAME*` sau numele sub care a fost salvat —, apoi cere noua origine sau o opțiune; Enter acolo revine la World. Un punct este originea, cu Z-ul lui, iar un punct fără Z stă la elevația curentă. Apoi un punct pe axa X pozitivă și un punct în planul XY, citite în UCS-ul curent: Enter la oricare păstrează axele cum sunt. Un singur punct mută UCS-ul; trei îl rotesc în orice fel.

Comenzile lucrează apoi în planul XY al UCS-ului: <Command id="LINE" /> și <Command id="CIRCLE" /> desenează în el, iar <Command id="BOX" /> și <Command id="EXTRUDE" /> se ridică din el de-a lungul axei Z. Fiecare obiect își păstrează planul propriu când UCS-ul se schimbă, iar <Command id="PLAN" /> privește drept de sus spre UCS-ul curent. UCS-ul se salvează în desen, iar fiecare rulare este un singur pas de anulare. Partea 3D a MellowCAD înseamnă doar solide și este încă parțială.

## Options

### Face

Aliniază UCS-ul cu o față a unui solid: fața de sub cursor se luminează, iar pictograma UCS arată unde ar ajunge UCS-ul; un clic îl acceptă, cu originea în punctul indicat și Z ieșind din solid. X merge de-a lungul muchiei feței celei mai apropiate de locul pe unde cursorul a intrat pe ea, sau orizontal când acea muchie stă verticală. Apoi <Keyword id="Next" /> trece la următoarea față din spatele ei pe direcția privirii (pe o muchie, la cealaltă față a ei), <Keyword id="Xflip" /> și <Keyword id="Yflip" /> întorc UCS-ul cu o jumătate de tură în jurul axei X sau Y, iar Enter îl acceptă. Un punct sub care nu se află fața unui solid primește <Message id="noSolidSurfaceOrMesh" />, iar UCS se încheie.

### NAmed

UCS-uri salvate, după nume. <Keyword id="Save" /> îl memorează pe cel curent, întrebând <Keyword id="Yes" /> sau <Keyword id="No" /> înainte să înlocuiască un nume deja salvat; <Keyword id="Restore" /> face curent unul salvat, cu numele tastat cu orice combinație de majuscule și minuscule; <Keyword id="Delete" /> primește nume, cu virgule și metacaractere; <Keyword id="?" /> le listează, fiecare cu originea și axele lui. Un nume poate conține spații, dar nu `<>/\":;|,=*?` sau un apostrof invers: <Message id="invalidUcsName" />.

### OBject

Aliniază UCS-ul cu un obiect pe care îl selectați: o linie, un cerc, un arc, o elipsă, o polilinie, o curbă spline, un text, un text multilinie, o definiție de atribut sau o referință de bloc. Originea și axa X ajung acolo unde le pune AutoCAD pentru fiecare tip, iar Z este normala obiectului, așa că UCS-ul stă în planul obiectului. Un obiect de pe un strat blocat poate fi selectat. O hașură primește <Message id="ucsNoCoordinateSystem" />, iar UCS se încheie cu UCS-ul cum era.

### Previous

Revine la UCS-ul de dinainte, până la zece înapoi într-o sesiune, inclusiv cele cu nume și cele ortografice. Când nu mai rămâne niciunul: <Message id="noPreviousUcs" />.

### View

Așază planul XY perpendicular pe direcția privirii, cu X de-a lungul orizontalei ecranului, păstrând originea: textul desenat după aceea se citește drept pe ecran într-o vedere 3D.

### World

Înapoi la sistemul de coordonate universal, care nu se mișcă niciodată. Este valoarea implicită a primei solicitări, așa că Enter acolo îl alege, și readuce și elevația la 0.

### X

Rotește UCS-ul în jurul axei lui X: implicit 90 de grade, un unghi tastat sau un punct care îl dă. Un unghi pozitiv îl rotește după regula mâinii drepte, așa că 90 ridică planul XY vertical pe vechea axă X.

### Y

Rotește UCS-ul în jurul axei lui Y, cum face <Keyword id="X" /> în jurul lui X.

### Z

Rotește UCS-ul în jurul axei lui Z, cum face <Keyword id="X" /> în jurul lui X: 30 rotește X și Y cu 30 de grade în sens trigonometric, privit de sus.

### ZAxis

O nouă origine, Enter păstrând-o pe cea curentă, apoi un punct pe axa Z pozitivă: planul XY stă perpendicular pe ea, cu X-ul păstrat orizontal față de planul XY universal. Două puncte care coincid primesc <Message id="pointsAreCoincident" />. Opțiunea ei <Keyword id="Object" /> acceptă o linie, un arc, o polilinie deschisă sau o curbă spline: originea la capătul cel mai apropiat de clic, cu Z de-a lungul obiectului, îndreptat în afară.

## Missing

<Keyword id="Face" /> pe suprafețe și plase, pe care MellowCAD nu le are, și modurile ei de fereastră și gard pe un solid. Apply și SEction, listate la prima solicitare și refuzate aici, căci există o singură fereastră de vizualizare și nu există obiecte de secțiune. Caseta de dialog UCS (UCSMAN), manipulatoarele pictogramei și meniul ei contextual, precum și pictograma care arată noul UCS cât timp îl așezați. Cursorul în cruce care se rotește odată cu UCS-ul: rămâne drept pe ecran până când <Command id="PLAN" /> aliniază vederea cu el. UCSFOLLOW și UCSVP. <Keyword id="OBject" /> pe o cotă și Group la selecția ei. Adâncimea pe care o păstrează un UCS ortografic. Pauza Press ENTER to continue dintr-o listă lungă.

## Questions

### Cum readuc UCS-ul la World în AutoCAD?

Rulați UCS și apăsați Enter: <Keyword id="World" /> este valoarea implicită. Ca să priviți din nou drept de sus spre desen, rulați <Command id="PLAN" /> și alegeți <Keyword command="PLAN" id="World" />.

### Cum rotesc UCS-ul?

Rulați UCS, alegeți <Keyword id="Z" /> și tastați unghiul: `30` rotește X și Y cu 30 de grade în sens trigonometric. <Keyword id="X" /> și <Keyword id="Y" /> înclină planul XY în sus, implicit cu 90 de grade.

### Care este diferența dintre UCS și WCS?

Sistemul de coordonate universal (WCS) nu se mișcă niciodată; sistemul de coordonate utilizator (UCS) este cel pe care îl mutați și îl rotiți. La început sunt același lucru, iar UCS spune că cel curent este `*WORLD*`. Coordonatele pe care le tastați sunt citite în UCS, iar ce desenați stă în planul lui XY.

### Cum desenez pe o față a unui solid 3D?

Mutați UCS-ul pe ea. UCS, <Keyword id="Face" />, apoi faceți clic pe față și apăsați Enter: UCS-ul stă pe ea, cu Z ieșind din solid. Pe fața de sus a unui paralelipiped ajunge și doar originea: UCS, apoi un colț al feței de sus, apoi Enter, cum face sesiunea. Apoi desenați: ce desenați stă pe față.
