---
title: "Comanda 3DORBIT în AutoCAD: orbită 3D a vederii"
metaTitle: "3DORBIT (3DO) în AutoCAD: orbită 3D"
description: "Cum rotește orbita 3D din AutoCAD (3DORBIT, 3DO, ORBIT) vederea când trageți, cum ieșiți, Shift și rotița, înapoi la vederea în plan. Încercați-o gratuit."
figure: "Un paralelipiped văzut întâi în plan: 3DORBIT, o tragere în lateral și în jos, apoi Enter, iar paralelipipedul se vede de deasupra colțului său din față."
sourceHash: "66fc1859c8fd"
---

Comanda 3DORBIT rotește vederea în jurul desenului pe măsură ce trageți cu mouse-ul; nimic din desen nu se mută și nu se schimbă. Tragerea în lateral rotește camera în jurul axei Z a sistemului de coordonate universal, tragerea în sus și în jos o ridică sau o coboară, în jurul mijlocului desenului de sub centrul ecranului, în proiecție paralelă. Începe prin a spune cum ieșiți din ea: cât timp rulează, puteți doar să orbitați, iar Enter sau Esc o încheie, cu sau fără tragere.

Ținând apăsate Shift și butonul rotiței, orbitați de oriunde, chiar și în interiorul altei comenzi, iar butonul „Orbită” din bara de navigare o rulează și el. Tastată cu apostrof, `'3DORBIT`, funcționează în interiorul altei comenzi, care continuă după ea. Fiecare tragere este un pas pentru <Keyword command="ZOOM" id="Previous" /> al comenzii <Command id="ZOOM" />, iar întreaga rulare este un singur pas de anulare, deci <Command id="U" /> readuce vederea. Pentru a vedea solidele ca solide, nu ca fire, folosiți <Command id="VSCURRENT" />; partea 3D a MellowCAD înseamnă doar solide 3D, încă parțiale.

## Missing

Meniul contextual, cu proiecțiile, stilurile vizuale și celelalte moduri de navigare. Orbitarea doar în jurul obiectelor selectate. Perspectiva. 3DFORBIT, 3DCORBIT și restul navigării 3D a AutoCAD-ului.

## Questions

### Care este aliasul pentru orbita 3D în AutoCAD?

`3DO` sau `ORBIT`, apoi Enter sau Spațiu. Fără să tastați nimic, țineți apăsate Shift și butonul rotiței și trageți.

### Cum orbitez cu mouse-ul?

Țineți apăsat Shift, apăsați butonul rotiței și trageți: în lateral pentru a roti modelul, în sus și în jos pentru a-l privi de mai sus sau de mai jos. Eliberați-le și sunteți din nou în comanda în care erați.

### Cum ies din orbita 3D?

Apăsați Enter sau Esc. Vederea rămâne acolo unde ați lăsat-o.

### Cum revin la vederea în plan după orbitare?

Rulați <Command id="PLAN" /> și apăsați Enter, sau <Command id="-VIEW" /> și <Keyword command="VIEW" id="Top" />, sau faceți clic pe fața de sus a ViewCube. <Command id="ZOOM" /> <Keyword command="ZOOM" id="Previous" /> revine câte o tragere o dată.
