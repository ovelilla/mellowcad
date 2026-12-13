---
title: "Comanda LTSCALE în AutoCAD: scara tipului de linie"
metaTitle: "LTSCALE (LTS) în AutoCAD: scara tipului de linie"
description: "Cum stabilește LTSCALE (LTS) din AutoCAD scara tipului de linie pentru tot desenul, ca liniuțele să se vadă la orice mărime. Încercați-o gratuit în browser."
before: "O placă lungă de 4 metri, cu gaura desenată cu HIDDEN și axele cu CENTER, la scara implicită a tipului de linie, 1: liniuțele sunt prea fine ca să se vadă."
figure: "Aceeași placă după LTSCALE 20: liniuțele găurii și ale axelor desenate de 20 de ori mai lungi."
sourceHash: "33b956c956fa"
---

Comanda LTSCALE (scara tipului de linie) stabilește factorul de scară global al tipurilor de linie: cât de lungi sunt liniuțele și spațiile fiecărui tip de linie întreruptă din desen. Cere noul factor, propunându-l pe cel curent, 1.0000 într-un desen nou: 2 face fiecare liniuță de două ori mai lungă, 0.5 de două ori mai scurtă. Factorul trebuie să fie mai mare decât 0, altfel spune <Message id="positiveNonzero" /> și cere din nou, iar `1/2` și `1e3` sunt citite ca numere. O modificare redesenează tot desenul, `Regenerating model.`, cum spune AutoCAD 2027, și se salvează cu desenul; este un pas pe care <Command id="U" /> îl anulează. Tastată cu apostrof în interiorul unei comenzi, `'LTSCALE`, desenul este redesenat când acea comandă se încheie.

Tipurile de linie sunt modele făcute pentru un desen de mărimea foii: într-un desen lat de 4 metri, în milimetri, modelul lui CENTER, lung de aproximativ 51 de unități, se repetă de vreo 80 de ori de-a lungul lui, prea fin ca să se vadă, iar o linie mai scurtă decât un model este desenată continuă. Scara potrivită este de obicei chiar cea a desenului: 20 pentru un desen citit la 1:20, 50 la 1:50.

## Missing

Linetype Manager, al cărui Global scale factor este LTSCALE, iar Current object scale este CELTSCALE. PSLTSCALE și MSLTSCALE, întrucât nu există spațiu hârtie. Formele tipurilor de linie complexe, cum este BATTING, desenate ca spațiile lor.

## Questions

### Care este aliasul comenzii LTSCALE în AutoCAD?

`LTS`, apoi Enter sau tasta Spațiu. Funcționează și numele întreg, iar `_LTSCALE` în orice limbă a AutoCAD-ului.

### De ce linia mea întreruptă apare ca linie continuă?

Modelul ei nu se potrivește cu desenul la scara curentă. O linie mai scurtă decât o repetare a modelului ei este desenată continuă; una lungă, la o scară mică, își îngrămădește liniuțele atât de aproape încât pare continuă. Măriți LTSCALE pentru un desen mare și micșorați-o pentru unul mic, până când se văd liniuțele.

### Ce valoare LTSCALE să folosesc?

Scara desenului: într-un desen în milimetri care se citește la 1:50, `50`. Pentru un desen de mărimea foii, 1.

### Care este diferența dintre LTSCALE și tipul de linie însuși?

Tipul de linie, stabilit cu <Command id="LINETYPE" /> sau prin strat, este modelul: liniuțe, puncte și spații. LTSCALE este lungimea la care se desenează acel model, același factor pentru fiecare obiect din desen.
