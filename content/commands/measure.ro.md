---
title: "Comanda MEASURE în AutoCAD: puncte la o distanță dată"
metaTitle: "MEASURE (ME) în AutoCAD: puncte la distanță dată"
description: "Cum pune MEASURE (ME) din AutoCAD puncte sau blocuri la o lungime fixă pe o linie, un arc, un cerc, o polilinie, de la capătul apropiat. Încercați-o gratuit."
figure: "O polilinie lungă de 190 măsurată din 15 în 15 de la capătul lângă care a fost selectată: douăsprezece puncte, ultimul la 10 de capătul opus."
sourceHash: "3975c3873eff"
---

Comanda MEASURE (măsurare) marchează un obiect la o lungime dată. Selectați o linie, un arc, un cerc, o elipsă, un arc de elipsă, o polilinie, o polilinie 3D sau o spline, apoi dați lungimea, tastată sau prin două puncte: MEASURE pune un obiect punct la fiecare astfel de lungime de-a lungul obiectului, cât încape, și se încheie. Nu măsoară o distanță pentru dumneavoastră și nici nu taie obiectul. Pornește de la capătul mai apropiat de locul unde ați făcut clic, așa că selectați obiectul lângă capătul de la care vreți să măsurați; restul rămâne la celălalt capăt, iar când lungimea intră de un număr întreg de ori în obiect, și capătul opus primește un punct. Un cerc pornește din punctul lui de 0° și merge în sens trigonometric, oriunde ar fi selectat; o polilinie închisă pornește din primul ei vârf.

Punctele sunt desenate așa cum spune stilul de punct al desenului, implicit un punct mic: stabiliți mai întâi o formă vizibilă cu <Command id="PTYPE" /> sau cu PDMODE. Punctele stau pe obiect, pe stratul curent, cu culoarea, tipul de linie și grosimea de linie curente; toată rularea este un singur pas, pe care <Command id="U" /> îl anulează, iar punctele devin setul de selecție Previous. O lungime mai mare decât obiectul primește <Message id="objectNotThatLong" />, iar una atât de mică încât ar face mai mult de 32.767 de puncte, <Message id="objectTooLong" />; în ambele cazuri nu se creează nimic. Orice alt obiect primește <Message id="cannotMeasureObject" />. Lista verticală Puncte din panoul „Desenare” pornește și ea MEASURE.

## Options

### Block

În locul punctelor, referințe ale unui bloc existent deja în desen: dați-i numele, apoi spuneți dacă fiecare să fie aliniată cu obiectul, <Keyword id="Yes" /> (valoarea implicită) sau <Keyword id="No" />, apoi lungimea. Aliniată, fiecare referință se rotește odată cu obiectul în locul ei, de-a lungul unei linii sau tangent la un arc, indiferent de capătul de la care pornește măsurarea; nealiniată, fiecare își păstrează axa X a UCS-ului. Un nume în spatele căruia nu există niciun bloc este refuzat, iar numele este cerut din nou.

## Missing

Sensul în care merge o polilinie închisă selectată dincolo de mijlocul ei: aici este măsurată înapoi de la primul ei vârf, cum măsoară AutoCAD o elipsă sau o spline închisă, dar polilinia AutoCAD-ului însuși nu a fost verificată. Punctele unui cerc pornesc mereu de-a lungul axei X a UCS-ului, unde AutoCAD le pornește de la unghiul de fixare, SNAPANG, pe care MellowCAD nu îl are.

## Questions

### Care este aliasul comenzii MEASURE în AutoCAD?

`ME`, apoi Enter sau tasta Spațiu. Funcționează și numele întreg, iar `_MEASURE` în orice limbă a AutoCAD-ului.

### Măsoară MEASURE distanțe?

Nu: pune puncte la o lungime pe care o dați. Ca să citiți distanța dintre două puncte, folosiți <Command id="DIST" />; pentru lungimea unui obiect, <Command id="LIST" /> sau <Command id="AREA" />.

### De la ce capăt pornește MEASURE?

De la capătul mai apropiat de punctul în care ați selectat obiectul. Selectați-l aproape de capătul de la care vreți să fie măsurată prima lungime.

### De ce nu văd punctele create de MEASURE?

Sunt desenate ca puncte mici, stilul de punct implicit. Deschideți <Command id="PTYPE" /> și alegeți o cruce sau un cerc, sau setați PDMODE la `3`: fiecare punct se schimbă imediat.

### Care este diferența dintre MEASURE și DIVIDE?

<Command id="DIVIDE" /> împarte un obiect într-un număr de părți egale; MEASURE avansează de-a lungul lui cu o lungime dată, lăsând restul la capătul opus.
