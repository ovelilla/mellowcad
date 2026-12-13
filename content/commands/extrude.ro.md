---
title: "Comanda EXTRUDE în AutoCAD: extrudare din 2D în solid 3D"
metaTitle: "EXTRUDE (EXT) în AutoCAD: extrudare"
description: "Cum transformă comanda EXTRUDE (EXT) din AutoCAD un profil 2D închis într-un solid 3D, pas cu pas: înălțimea, Direction, Taper. Încercați-o gratuit în browser."
figure: "O polilinie închisă în formă de L extrudată 20 într-un solid, apoi văzută dinspre sud-est în stilul vizual Ascuns."
sourceHash: "ef16737682ff"
---

Comanda EXTRUDE (extrudare) transformă profile 2D închise în solide 3D, fiecare tras drept din planul lui cu înălțimea pe care o dați. Selectați profilele — cercuri, elipse, polilinii sau curbe spline închise, regiuni — și apăsați Enter, apoi tastați înălțimea sau arătați-o cu un punct; ultima înălțime este valoarea implicită a următoarei rulări. Fiecare profil devine un solid separat, pe stratul curent, și este șters, cum prevede implicit DELOBJ. Toată comanda este un singur pas pe care Anulare îl retrage.

Partea 3D a MellowCAD are doar solide 3D și este încă parțială: un profil deschis, pe care AutoCAD îl transformă într-o suprafață, primește <Message id="sweepRefusedType" /> și este scos din selecție.

## Options

### MOde

Cere <Keyword id="SOlid" /> sau <Keyword id="SUrface" />. <Keyword id="SOlid" /> este valoarea implicită și singura care există: fără obiecte de tip suprafață deocamdată, <Keyword id="SUrface" /> este refuzată.

### Direction

În locul unei înălțimi, două puncte dau direcția și lungimea: profilele sunt extrudate de-a lungul acelei linii, înclinat dacă linia este înclinată. O direcție aflată în planul profilului primește <Message id="directionParallel" />, iar comanda se încheie.

### Path

Cere un traseu — o linie, un arc, o polilinie, o polilinie 3D, o elipsă sau o curbă spline — și trage fiecare profil de-a lungul lui, acolo unde se află profilul: traseul este adus la profil de la capătul lui mai apropiat, iar profilul nu este rotit ca să fie perpendicular pe el, așa că un traseu care pleacă oblic din profil face un solid înclinat. Un traseu aflat în planul profilului primește <Message id="sweepCoplanar" />, iar comanda se încheie; la fel profilul însuși sau un obiect care nu este o curbă. <Keyword id="Taper" /> cere unghiul și din nou traseul, dar o înclinare de-a lungul unui traseu nu există încă: primește <Message id="extrudeUnable" />. Ca să așezați mai întâi profilul perpendicular pe traseu, rulați <Command id="SWEEP" />.

### Taper

Cere un unghi între −90 și 90 de grade, apoi din nou înălțimea: un unghi pozitiv îngustează solidul pe măsură ce urcă, unul negativ îl lărgește. Un cerc care se închide înainte de înălțime se termină într-un punct, un con; un profil pe care înclinarea nu îl poate prelua nu creează nimic.

### Expression

Înălțimea ca expresie: `2*3` înseamnă 6. Deocamdată doar aritmetică.

## Missing

O înclinare de-a lungul unui traseu și o polilinie netezită spline ca traseu. Modul SUrface și profilele deschise, din care AutoCAD face suprafețe: nu există încă obiecte de tip suprafață. Fețele solidelor și zonele pe care un clic le găsește în interiorul obiectelor, pe care le preia <Command id="PRESSPULL" />. O înclinare pe o elipsă, pe o curbă spline sau pe un arc care întâlnește segmentul următor într-un colț. Parametrii și funcțiile din Expression. <Command id="EXPLODE" /> pe un solid extrudat cu laturi curbe, pe care AutoCAD îl transformă în suprafețe și regiuni. Manipulatorii lui, precum și înălțimea și unghiul de înclinare editate în paleta „Proprietăți”.

## Questions

### Care este aliasul comenzii EXTRUDE în AutoCAD?

`EXT`, apoi Enter sau tasta Spațiu. Merge și numele întreg, iar `_EXTRUDE` în orice limbă a AutoCAD-ului.

### Cum transform un desen 2D în 3D?

Desenați conturul ca un singur obiect închis — o polilinie închisă, un cerc sau o regiune —, rulați EXTRUDE, selectați-l, apăsați Enter și tastați înălțimea. Văzut de sus, un solid arată ca propriul contur: rotiți vederea cu ViewCube, sau cu <Command id="-VIEW" /> și <Keyword command="VIEW" id="SEiso" />, ca să îl vedeți în 3D.

### De ce EXTRUDE nu creează un solid?

Profilul este deschis sau se autointersectează. O linie, un arc sau o polilinie deschisă fac o suprafață în AutoCAD, iar MellowCAD nu are încă suprafețe: EXTRUDE spune <Message id="sweepRefusedType" /> și le scoate din selecție; un profil care se autointersectează primește <Message id="sweepSelfIntersecting" /> și este scos și el. Uniți bucățile cu <Command id="JOIN" />, faceți din ele o regiune cu <Command id="REGION" /> sau faceți clic în interiorul lor cu <Command id="PRESSPULL" />.

### Cum extrudez o formă cu o gaură?

Faceți din ea o singură regiune: <Command id="REGION" /> pe contur și pe gaură, apoi <Command id="SUBTRACT" /> pentru a scădea regiunea găurii din cea a conturului. Extrudați acea regiune, iar gaura trece prin tot solidul. Sau rulați <Command id="PRESSPULL" /> și faceți clic între contur și gaură.

### Cum extrudez de-a lungul unui traseu?

Alegeți <Keyword id="Path" /> la solicitarea înălțimii și alegeți traseul: profilul este tras de-a lungul lui de acolo de unde se află, înclinat dacă traseul pleacă oblic din el. <Command id="SWEEP" /> face același lucru, dar așază mai întâi profilul perpendicular pe traseu și adaugă o scară și o răsucire.
