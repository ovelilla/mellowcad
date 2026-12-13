---
title: "Comanda ARRAYPATH în AutoCAD: matrice pe traseu"
metaTitle: "Matrice pe traseu în AutoCAD: ARRAYPATH"
description: "Cum funcționează comanda ARRAYPATH din AutoCAD, solicitare cu solicitare: curba traseului, Measure sau Divide, elementele și alinierea lor. Încercați-o gratuit."
figure: "Un pătrat mic la începutul unui arc, multiplicat în matrice de-a lungul lui: Divide, 7 elemente, fiecare rotit odată cu arcul."
sourceHash: "d0d77418d682"
---

Comanda ARRAYPATH copiază o selecție de-a lungul unui traseu, o linie, un arc, un cerc sau o polilinie, ca un singur obiect matrice. Cere obiectele, spune tipul și dacă matricea este asociativă, cere curba traseului și arată matricea imediat: elementele la o distanță de o dată și jumătate dimensiunea selecției, câte încap de-a lungul traseului, fiecare rotit pe măsură ce se rotește traseul. Un traseu deschis pornește de la capătul mai apropiat de punctul în care l-ați selectat, un cerc în sens invers acelor de ceasornic de la unghiul său 0. Apoi o singură solicitare editează matricea live până când Enter o creează, prin opțiunile ei sau prin manipulatoarele previzualizării, ca în AutoCAD. Obiectele selectate rămân pe loc, ca primul ei element.

## Options

### ASsociative

<Keyword id="Yes" />, valoarea implicită, creează un singur obiect matrice, pe care manipulatoarele și paleta „Proprietăți” îl modifică ulterior; <Keyword id="No" /> creează copii separate lângă obiectele selectate. Răspunsul se păstrează pe durata sesiunii, și pentru ARRAYRECT și ARRAYPOLAR.

### Method

<Keyword id="Measure" />, valoarea implicită, așază elementele la o anumită distanță unul de altul, câte încap; <Keyword id="Divide" /> distribuie un număr de elemente uniform pe tot traseul, câte unul la fiecare capăt al unui traseu deschis.

### Items

Cu Divide, numărul de elemente. Cu Measure, distanța dintre ele, apoi câte, până la maximul care încape, pe care îl spune; <Keyword id="Fill entire path" /> le ia pe toate.

### Align items

<Keyword id="Yes" />, valoarea implicită, rotește fiecare element pe măsură ce traseul se rotește de la începutul lui; <Keyword id="No" /> doar îl deplasează de-a lungul traseului.

### eXit

Creează matricea și încheie comanda, ca Enter.

## Missing

Matricea nu își urmează traseul: dacă editați traseul ulterior, matricea îl păstrează pe cel pe care a fost creată. Curbele spline, elipsele și poliliniile 3D nu pot fi încă trasee, nici un traseu din afara planului UCS-ului. Base point, Tangent direction, Rows, Levels, Z direction și Expression nu sunt oferite, nici un grup la solicitarea traseului, iar manipulatoarele matricei nu au meniuri.

## Questions

### Cum multiplic obiecte de-a lungul unei curbe?

Tastați `ARRAYPATH`, selectați obiectele, apăsați Enter și selectați traseul aproape de capătul de la care să pornească; sau tastați `AR` pentru <Command id="ARRAY" /> și alegeți <Keyword command="ARRAY" id="PAth" /> după obiecte. Apoi stabiliți distanța sau numărul de elemente și apăsați Enter pentru a o crea.

### De ce matricea mea pe traseu nu urmează traseul?

Aici o matrice păstrează traseul așa cum era când a fost creată: dacă mutați sau deformați traseul mai târziu, matricea rămâne cum este, unde matricea asociativă pe traseu a AutoCAD-ului l-ar urma. Ștergerea traseului lasă și ea matricea pe loc. Dacă elementele nu se rotesc odată cu traseul, alegeți <Keyword id="Align items" /> și răspundeți <Keyword id="Yes" />.

### Cum schimb direcția unei matrice pe traseu?

Selectați traseul aproape de celălalt capăt al său: un traseu deschis pornește de la capătul mai apropiat de punctul selectat. Un cerc merge întotdeauna în sens invers acelor de ceasornic de la unghiul său 0.

### Cum distribui elementele uniform pe tot traseul?

Alegeți <Keyword id="Method" />, apoi <Keyword id="Divide" />, apoi <Keyword id="Items" /> și tastați câte: se distribuie uniform, primul și ultimul la capetele unui traseu deschis.
