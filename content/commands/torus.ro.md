---
title: "Comanda TORUS în AutoCAD: tor 3D"
metaTitle: "TORUS (TOR) în AutoCAD: tor 3D"
description: "Cum desenează comanda TORUS (TOR) din AutoCAD un tor solid 3D: centru, raza torului, raza tubului, Diameter, 3P, 2P și Ttr. Încercați-o gratuit în browser."
figure: "Un tor cu raza 30 în jurul unui tub cu raza 8, văzut dinspre sud-est în stilul vizual Conceptual."
sourceHash: "a19600f3e357"
---

Comanda TORUS desenează un inel solid 3D, o gogoașă: dați centrul, apoi raza inelului, de la centru până la mijlocul tubului, apoi raza tubului. Inelul stă în planul XY al UCS-ului, la Z-ul centrului. Un punct dat la solicitarea tubului se măsoară din punctul inelului, cel în care a fost dată raza. Raza inelului este valoarea implicită comună a primitivelor, iar raza tubului are o valoare implicită proprie, pe care Enter o acceptă. Torul stă pe stratul curent, iar Anulare îl ia înapoi într-un singur pas.

O rază negativă a inelului cu un tub mai lat dă un corp ca o minge de rugby, cu capetele ascuțite; un inel mai îngust decât tubul, un măr. În stilurile vizuale „Structură de fire 2D” și „Ascuns” este desenat ca linii în jurul tubului și în jurul inelului, atâtea câte spune `ISOLINES`. <Command id="LIST" /> îi arată poziția, normala, raza torului și raza tubului, iar paleta „Proprietăți” vă lasă să le tastați pe amândouă. Manipulatoarele lui îl mută, stabilesc raza inelului și pe cea a tubului. Este un solid 3D pentru <Command id="UNION" />, <Command id="SUBTRACT" /> și restul părții 3D a MellowCAD, care înseamnă doar solide și este încă parțială.

## Options

### 3P

La centru: cere trei puncte, iar inelul este cercul care trece prin ele, în planul lor.

### 2P

La centru: cere cele două capete ale diametrului inelului.

### Ttr

La centru: selectați două linii, cercuri sau arce, cu fixarea Tangentă, și dați o rază: inelul le atinge pe amândouă, la înălțimea lor.

### Diameter

La raza inelului: cere în schimb diametrul torului. La raza tubului: cere diametrul tubului. Fiecare propune dublul valorii implicite.

### 2Point

La raza tubului: cere două puncte, iar raza tubului este distanța dintre ele.

## Missing

<Command id="EXPLODE" /> pe un tor, pe care AutoCAD îl transformă într-o suprafață: MellowCAD nu are suprafețe, așa că spune că nu l-a putut exploda. Move, Rotate, Scale și Mirror de pe un manipulator activ, și silueta pe care o desenează `DISPSILH` din AutoCAD.

## Questions

### Care este aliasul comenzii TORUS în AutoCAD?

`TOR`. Tastați-l și apăsați Enter sau tasta Spațiu, apoi dați centrul, raza inelului și pe cea a tubului: `0,0,0`, `30` și `8` desenează torul din sesiune.

### Care este diferența dintre rază și raza tubului?

Raza merge de la centrul torului până la mijlocul tubului; raza tubului este a tubului însuși. Un tor cu diametrul exterior de 76 și un tub gros de 16 are raza 30 și raza tubului 8.

### Cum desenez un tor în formă de minge de rugby?

Dați o rază negativă, apoi o rază a tubului mai mare decât mărimea ei: `-5` și `8` fac o formă închisă, ascuțită la ambele capete. O rază a tubului care nu e mai mare este refuzată și cerută din nou.

### De ce torul meu arată ca două cercuri?

Îl priviți de sus, în plan. Rotiți vederea: un colț al ViewCube, <Command id="-VIEW" /> și <Keyword command="VIEW" id="SEiso" /> sau <Command id="3DORBIT" />. <Command id="VSCURRENT" /> cu <Keyword command="VSCURRENT" id="Conceptual" /> îl umbrește.
