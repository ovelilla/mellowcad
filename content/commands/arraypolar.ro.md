---
title: "Comanda ARRAYPOLAR în AutoCAD: matrice polară"
metaTitle: "Matrice polară în AutoCAD: comanda ARRAYPOLAR"
description: "Cum funcționează comanda ARRAYPOLAR din AutoCAD: centrul, elementele, unghiul dintre ele sau unghiul umplut, elementele rotite. Încercați-o gratuit în browser."
figure: "O gaură a unei flanșe multiplicată în matrice în jurul centrului flanșei: 8 elemente pe o rotație completă."
sourceHash: "efed541dea7f"
---

Comanda ARRAYPOLAR copiază o selecție în jurul unui punct central, ca un singur obiect matrice. Cere obiectele, spune tipul și dacă matricea este asociativă, cere punctul central și arată matricea imediat: 6 elemente pe o rotație completă, fiecare rotit pe măsură ce înconjoară centrul. Apoi o singură solicitare o editează live până când Enter o creează, prin opțiunile ei sau prin manipulatoarele previzualizării, ca în AutoCAD. Obiectele selectate devin primul ei element.

## Options

### ASsociative

<Keyword id="Yes" />, valoarea implicită, creează un singur obiect matrice, pe care manipulatoarele și paleta „Proprietăți” îl modifică ulterior; <Keyword id="No" /> creează copii separate lângă obiectele selectate. Răspunsul se păstrează pe durata sesiunii, și pentru ARRAYRECT și ARRAYPATH.

### Items

Numărul de elemente, de la 1 la 32767; unghiul pe care îl umplu se păstrează.

### Angle between

Unghiul de la un element la următorul. Unghiul umplut devine atâția pași, cu direcția păstrată, și o rotație completă odată ce ajung la 360°.

### Fill angle

Unghiul pe care îl umplu elementele, pozitiv în sens invers acelor de ceasornic și negativ în sensul acelor de ceasornic; numărul de elemente se păstrează. Pe o rotație completă, elementele sunt la distanța unei rotații împărțite la numărul lor; pe mai puțin, ultimul cade la capătul unghiului.

### ROTate items

<Keyword id="Yes" />, valoarea implicită, rotește fiecare element pe măsură ce înconjoară centrul; <Keyword id="No" /> doar îl deplasează, astfel încât fiecare element stă ca primul.

### eXit

Creează matricea și încheie comanda, ca Enter.

## Missing

Base point; Axis of rotation, pentru o matrice în jurul unei axe în spațiu; ROWs și Levels, pentru inele de elemente și copii suprapuse pe Z; Expression, care leagă o valoare de parametrii desenului. Meniurile manipulatoarelor matricei (Stretch Radius, Item Count, Fill Angle…) și Ctrl pentru a trece prin ele.

## Questions

### Cum fac o matrice polară?

Tastați `ARRAYPOLAR`, selectați obiectele, apăsați Enter și selectați punctul central; sau tastați `AR` pentru <Command id="ARRAY" /> și alegeți <Keyword command="ARRAY" id="POlar" /> după obiecte. Apoi alegeți <Keyword id="Items" /> pentru a stabili câte și apăsați Enter pentru a o crea.

### Cum multiplic obiecte pe o parte dintr-un cerc?

Alegeți <Keyword id="Fill angle" /> și tastați unghiul: 180 așază elementele pe o jumătate de cerc în sens invers acelor de ceasornic, -180 în sensul acelor de ceasornic. Numărul de elemente se păstrează, primul și ultimul la capetele unghiului.

### Cum împiedic rotirea elementelor?

Alegeți <Keyword id="ROTate items" /> și răspundeți <Keyword id="No" />: fiecare element este deplasat în jurul centrului fără să se rotească.

### Cum schimb raza unei matrice polare?

Selectați matricea și trageți manipulatorul ei pătrat din punctul de bază spre centru sau în sens opus: distanța până la centru este noua rază. Sau tastați din nou „Rază” în paleta „Proprietăți”.
