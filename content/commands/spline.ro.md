---
title: "Comanda SPLINE în AutoCAD: curbă spline"
metaTitle: "SPLINE (SPL) în AutoCAD: curbă spline"
description: "Cum funcționează comanda SPLINE (SPL) din AutoCAD: prin puncte de potrivire sau vârfuri de control, Knots, Degree, tangente, Close. Încercați-o gratuit."
figure: "O curbă spline prin cinci puncte și, sub ea, o spline CV pe cinci vârfuri așezate la fel: prima trece prin ele, a doua doar este trasă spre ele."
sourceHash: "1056b5067125"
---

Comanda SPLINE trasează o curbă netedă, în unul din două moduri: prin punctele pe care le dați (Fit, valoarea implicită) sau trasă spre vârfurile de control pe care le așezați (CV). Începe prin a-și spune setările, `Method=Fit   Knots=Chord`, apoi cere primul punct; Enter acolo este refuzat, ca în AutoCAD. Fiecare punct următor curbează linia, previzualizarea urmând cursorul, iar Enter o încheie. Punctele se pot indica cu clic, prin fixare pe obiect sau tastate, o lungime tastată se măsoară în direcția cursorului, iar fiecare punct își păstrează Z-ul, astfel încât o curbă spline poate urca în spațiu. Esc renunță la curbă; întreaga curbă spline este un singur pas, anulat de <Command id="U" />. Butoanele „Spline prin puncte” și „Spline prin vârfuri de control” ale panglicii rulează SPLINE cu metoda deja aleasă.

## Options

### Method

<Keyword id="Fit" /> sau <Keyword id="CV" />. O curbă spline Fit trece prin fiecare punct dat; o spline CV trece doar prin primul și ultimul vârf, iar celelalte o trag spre ele, așa că iese mai netedă și mai departe de ele. Metoda, ca și opțiunile Knots și Degree, se păstrează pentru restul sesiunii.

### Knots

Cum își distribuie o curbă spline Fit punctele de-a lungul curbei: <Keyword id="Chord" /> (valoarea implicită, după distanța dintre ele), <Keyword id="Square root" /> din acea distanță sau <Keyword id="Uniform" />, toate la fel. Prin aceleași puncte, fiecare dă o curbă puțin diferită.

### Degree

Gradul unei spline CV, de la 1 (segmente drepte între vârfuri) la 10; 3, valoarea implicită, dă o curbă cubică. Cu mai puține vârfuri decât îi trebuie gradului, curba ia cel mai mare grad posibil.

### Object

Transformă o polilinie netezită cu opțiunea Spline a comenzii PEDIT, 2D sau 3D, într-o spline CV cu aceeași curbă și șterge polilinia, într-un singur pas. Orice alt obiect este refuzat cu <Message id="onlySplineFittedPolylines" />.

### start Tangency

Oferită după primul punct: direcția în care curba pleacă din el, indicată cu clic sau tastată față de acel punct.

### end Tangency

Direcția în care curba ajunge în ultimul ei punct; apoi curba spline se încheie.

### Undo

Anulează ultimul punct, până la primul.

### Close

De la al treilea punct: unește capătul cu începutul într-o buclă netedă, fără colț, și încheie comanda.

## Missing

Toleranța de potrivire: o curbă spline Fit trece mereu exact prin punctele ei, iar opțiunea toLerance nu este oferită. Cât timp este trasată, curba spline nu este încă un obiect pe care să se poată face fixare pe obiect sau urmărire, cum este în AutoCAD. Object șterge mereu polilinia (DELOBJ). Pe o curbă spline terminată nu există CVSHOW și CVHIDE, nici meniuri ale manipulatoarelor pentru a adăuga sau elimina un punct, paleta „Proprietăți” îi editează punctele, dar nu și metoda, gradul, nodurile, ponderile sau închiderea, iar fixările Centru geometric, Perpendiculară și Tangentă nu o găsesc. HATCH nu recunoaște o curbă spline drept contur, iar BLEND nu există încă.

## Questions

### Care este aliasul comenzii SPLINE în AutoCAD?

`SPL`, apoi Enter sau tasta Spațiu. Merge și numele complet, iar `_SPLINE` în orice limbă a AutoCAD-ului.

### Care este diferența dintre Fit și CV?

O curbă spline Fit trece prin punctele pe care faceți clic, potrivită pentru o curbă care trebuie să le atingă. O spline CV își ia forma de la vârfurile de control, de care doar se apropie, potrivită pentru o formă netedă și echilibrată. Alegeți cu <Keyword id="Method" /> la prima solicitare.

### Cum transform o curbă spline în polilinie?

Rulați <Command id="PEDIT" /> și selectați curba spline: comanda spune <Message id="objectNotPolyline" /> și se oferă să o transforme, apoi cere o precizie de la 0 la 99, implicit 10. Polilinia urmează curba spline cu segmente drepte scurte, mai multe decât face AutoCAD.

### Cum transform o polilinie în curbă spline?

Netezați polilinia cu opțiunea Spline a comenzii <Command id="PEDIT" />, apoi rulați SPLINE și alegeți <Keyword id="Object" />: polilinia devine o curbă spline cu aceeași formă.

### Pot exploda o curbă spline în AutoCAD?

Nu: <Command id="EXPLODE" /> refuză o curbă spline, ca AutoCAD. Pentru a o împărți în bucăți, transformați-o mai întâi în polilinie cu <Command id="PEDIT" />, apoi explodați polilinia în linii.
