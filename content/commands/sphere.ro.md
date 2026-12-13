---
title: "Comanda SPHERE în AutoCAD: sferă 3D"
metaTitle: "SPHERE în AutoCAD: sferă solidă 3D"
description: "Cum desenează comanda SPHERE din AutoCAD o sferă 3D: centru și rază, Diameter, 3P, 2P, Ttr și de ce apare ca linii. Încercați-o gratuit în browser."
figure: "O sferă cu raza 25 desenată din centrul ei, văzută dinspre sud-est în stilul vizual Conceptual."
sourceHash: "c7bc67d1d847"
---

Comanda SPHERE (sferă) desenează o sferă ca solid 3D: dați centrul, apoi raza. O rază indicată cu mouse-ul se citește în planul care trece prin centru, iar ultima rază este propusă ca valoare implicită pe care Enter o ia, comună cu <Command id="CYLINDER" />, <Command id="CONE" /> și celelalte primitive. Sfera se află pe stratul curent, iar Anulare o ia înapoi într-un singur pas.

În stilurile vizuale „Structură de fire 2D” și „Ascuns” se desenează ca linii: meridiane și paralele, câte spune `ISOLINES`, iar pe ea nu se fixează nimic altceva decât centrul. <Command id="LIST" /> îi arată poziția și raza, iar paleta „Proprietăți” vă lasă să tastați raza sau diametrul. Manipulatoarele ei o mută și, la fiecare sfert al ecuatorului, îi setează raza. Este un solid 3D pentru <Command id="UNION" />, <Command id="SUBTRACT" /> și restul 3D-ului din MellowCAD, care înseamnă doar solide 3D, încă parțiale.

## Options

### 3P

La centru: cere trei puncte, iar sfera are centrul în centrul cercului care trece prin ele și raza acestuia.

### 2P

La centru: cere cele două capete ale unui diametru, oriunde în spațiu.

### Ttr

La centru: indicați două linii, cercuri sau arce, cu fixarea pe obiect Tangentă, și dați o rază: centrul se află pe cercul cu acea rază care le atinge pe amândouă, la înălțimea lor.

### Diameter

La rază: cere în schimb diametrul, propunând dublul ultimei raze.

## Missing

<Command id="EXPLODE" /> pe o sferă, pe care AutoCAD o transformă într-o suprafață: MellowCAD nu are suprafețe, așa că spune că nu a putut-o exploda. Move, Rotate, Scale și Mirror de la un manipulator activ și comenzile 3D proprii (3DSCALE): <Command id="3DMOVE" /> și <Command id="3DROTATE" /> o mută și o rotesc. Silueta pe care o desenează `DISPSILH` în AutoCAD. Stilurile vizuale care îi lipsesc comenzii <Command id="VSCURRENT" /> în afară de „Structură de fire 2D”, „Ascuns” și „Conceptual”.

## Questions

### Cum desenez o sferă în AutoCAD?

Rulați SPHERE, dați centrul, apoi raza: `0,0,0` și `25` desenează sfera din sesiune. Rotiți vederea ca s-o vedeți rotundă, cu un colț al ViewCube sau cu <Command id="-VIEW" /> și <Keyword command="VIEW" id="SEiso" />.

### De ce arată sfera mea ca un cerc cu linii?

„Structură de fire 2D” și „Ascuns” desenează o sferă prin meridianele și paralelele ei; în vederea în plan, acestea sunt un cerc și linii prin el. <Command id="VSCURRENT" /> cu <Keyword command="VSCURRENT" id="Conceptual" /> o umbrește, iar `ISOLINES` stabilește câte linii arată.

### Cum desenez o semisferă în AutoCAD?

Desenați sfera, apoi tăiați-o prin centru cu <Command id="SLICE" />: trei puncte pe plan sau <Keyword command="SLICE" id="XY" /> și centrul, apoi partea de păstrat.

### Cum desenez o sferă după diametru?

La rază, alegeți <Keyword id="Diameter" /> și tastați diametrul. Cu <Keyword id="2P" />, cele două capete ale unui diametru o plasează și ele.
