---
title: "Comanda BOX în AutoCAD: paralelipiped 3D"
metaTitle: "BOX în AutoCAD: paralelipiped solid 3D"
description: "Cum desenează BOX din AutoCAD un paralelipiped solid 3D, pas cu pas: două colțuri și o înălțime, Center, Cube, Length și 2Point. Încercați-o gratuit în browser."
figure: "Un paralelipiped de 60 pe 40 pe 25, din două colțuri și o înălțime, văzut dinspre sud-est în stilul vizual Ascuns."
sourceHash: "f272a5f0c236"
---

Comanda BOX desenează un paralelipiped solid 3D cu laturile de-a lungul axelor UCS-ului: dați primul colț, colțul opus, apoi înălțimea. Înălțimea crește de-a lungul axei Z a UCS-ului, una negativă merge în jos, iar un punct o dă prin distanța lui față de colț; un colț dat la alt Z decât primul stabilește înălțimea fără să mai întrebe. Ultima înălțime și ultima lungime și lățime ale unui cub sau ale opțiunii Length sunt oferite ca valori implicite pe care Enter le ia, comune cu celelalte primitive și cu <Command id="EXTRUDE" />. Paralelipipedul se află pe stratul curent, iar anularea îl elimină dintr-un singur pas.

Paralelipipedul își păstrează dimensiunile: <Command id="LIST" /> îi arată poziția, lungimea, lățimea, înălțimea și rotația, iar paleta „Proprietăți” vă lasă să le tastați pe primele patru. Manipulatoarele lui îl mută, îl deformează și, în afara vederii în plan, îi stabilesc înălțimea. Este un solid 3D pentru <Command id="UNION" />, <Command id="SUBTRACT" /> și restul părții 3D a MellowCAD, care înseamnă doar solide 3D, încă parțiale.

## Options

### Center

La prima solicitare: cere centrul, apoi un colț, <Keyword id="Cube" /> sau <Keyword id="Length" />. Paralelipipedul este centrat pe punct, și pe înălțime.

### Cube

La colțul opus: cere o lungime, tastată sau indicată, și creează un cub cu toate laturile de acea lungime. O lungime tastată merge spre cursor, una negativă în sens opus.

### Length

La colțul opus: cere lungimea, apoi lățimea. Lungimea merge spre cursor, deci paralelipipedul poate sta înclinat; lățimea merge în partea în care se află cursorul.

### 2Point

La înălțime: cere două puncte, iar înălțimea este distanța dintre ele.

## Missing

Move, Rotate, Scale și Mirror de la un manipulator activ, prin care AutoCAD trece cu Enter. Comenzile 3D proprii — 3DSCALE, MIRROR3D, ROTATE3D, ALIGN, 3DALIGN — cu gizmo-urile lor: <Command id="3DMOVE" /> și <Command id="3DROTATE" /> îl mută și îl rotesc cu ale lor. Cotele punctate pe care AutoCAD le desenează cât timp dați colțul, lungimea și lățimea. <Command id="FILLET" /> și <Command id="CHAMFER" /> pe muchiile lui, pe care le fac <Command id="FILLETEDGE" /> și <Command id="CHAMFEREDGE" />. Record History și Show History din Solid History, și rândul Material. Stilurile vizuale care îi lipsesc comenzii <Command id="VSCURRENT" /> în afară de Structură de fire 2D, Ascuns și Conceptual.

## Questions

### Cum desenez un paralelipiped 3D în AutoCAD?

Rulați BOX, dați un colț, apoi colțul opus, apoi înălțimea: `0,0`, `60,40` și `25` desenează paralelipipedul din sesiune. <Keyword id="Length" /> și o lățime, în locul colțului opus, rotesc paralelipipedul la orice unghi.

### De ce paralelipipedul meu arată ca un dreptunghi?

Îl priviți de sus, în plan. Rotiți vederea: un colț al ViewCube, <Command id="-VIEW" /> și <Keyword command="VIEW" id="SEiso" />, sau <Command id="3DORBIT" />. <Command id="VSCURRENT" /> cu <Keyword command="VSCURRENT" id="Hidden" /> ascunde muchiile din spate.

### Cum desenez un cub?

Dați primul colț, apoi alegeți <Keyword id="Cube" /> și tastați lungimea unei laturi.

### Cum desenez un paralelipiped pornind de la centrul său?

Alegeți <Keyword id="Center" /> și dați punctul central, apoi un colț, <Keyword id="Cube" /> sau <Keyword id="Length" />: paralelipipedul este centrat pe punct, și pe înălțime.
