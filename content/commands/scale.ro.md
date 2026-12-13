---
title: "Comanda SCALE în AutoCAD: scalarea obiectelor"
metaTitle: "SCALE (SC) în AutoCAD: scalare"
description: "Cum mărește sau micșorează SCALE (SC) din AutoCAD obiecte față de un punct de bază: factor, Copy, Reference pentru o lungime cunoscută. Încercați-o gratuit."
figure: "O placă și gaura ei scalate pe o copie cu Reference, față de colțul ei: muchia lungă de 40 este indicată, apoi devine 60."
sourceHash: "005829bf17ad"
---

Comanda SCALE (scalare) mărește sau micșorează obiectele selectate față de un punct de bază, care rămâne pe loc: un factor de 2 le dublează, `0.5` le înjumătățește, la fel în toate direcțiile. Selectați obiectele, indicați punctul de bază, apoi tastați factorul sau mutați cursorul și indicați: obiectele îl urmează. Enter acolo, fără nimic tastat, scalează cu ultimul factor folosit. Fiecare rulare este un singur pas pe care Anulare îl ia înapoi.

Scalează tot ce ia, ca AutoCAD: modelul unei hașuri crește odată cu conturul ei, o cotă își măsoară noua lungime, un obiect aflat deasupra planului se scalează și pe Z față de punctul de bază.

## Options

### Copy

Scalează o copie și lasă obiectele cum erau: afișează <Message id="scalingCopy" /> și cere din nou factorul, cu <Keyword id="Copy" /> încă în listă.

### Reference

Cere o lungime de referință, tastată sau indicată prin două puncte, apoi lungimea pe care trebuie să o aibă: factorul este lungimea nouă împărțită la cea de referință. Lungimea nouă se tastează sau este un punct a cărui distanță față de punctul de bază o dă; <Keyword id="Points" /> cere în schimb două puncte și măsoară între ele. Ambele lungimi propun ultimele valori date, 1 într-un desen nou.

## Missing

Enter la primul sau la al doilea punct al opțiunii <Keyword id="Points" /> încheie comanda fără scalare, pe când AutoCAD scalează cu valoarea citită acolo de cursor. Un factor foarte mic se aplică fără niciun mesaj, pe când AutoCAD spune că îl ignoră. Obiectele trase se desenează cum le trage <Command id="MOVE" />, doar în culoarea lor.

## Questions

### Care este aliasul comenzii SCALE în AutoCAD?

`SC`, apoi Enter sau tasta Spațiu. `_SCALE` merge în orice limbă a AutoCAD-ului.

### Cum scalez cu o referință în AutoCAD?

Alegeți <Keyword id="Reference" /> la factor, indicați cele două capete ale unei muchii a cărei lungime o cunoașteți, apoi tastați lungimea pe care trebuie să o aibă. Tot ce este selectat se scalează cu lungimea nouă împărțită la cea veche, așa că un desen la o mărime greșită se corectează pornind de la o singură cotă cunoscută.

### Cum scalez un obiect și păstrez originalul?

Alegeți <Keyword id="Copy" /> la factor: se scalează copia, iar originalul rămâne unde era.

### Cum schimb scara tipului de linie în AutoCAD?

Nu cu SCALE, care redimensionează obiectele: <Command id="LTSCALE" /> stabilește cât de lungi se desenează liniuțele și spațiile fiecărui tip de linie.

### Cum setez o scară de imprimare sau de layout?

MellowCAD nu are layouturi, ferestre de vizualizare sau imprimare: desenați la scară reală în spațiul model, iar SCALE schimbă mărimea obiectelor înseși, nu felul în care s-ar imprima.
