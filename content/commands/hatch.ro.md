---
title: "Comanda HATCH în AutoCAD: hașurare"
metaTitle: "HATCH (H) în AutoCAD: hașurare"
description: "Cum umple comanda HATCH (H) din AutoCAD o zonă: un punct în interior sau obiectele ei, modelul, scara, unghiul, insulele. Încercați-o gratuit în browser."
figure: "Un dreptunghi cu un cerc în interior, hașurat cu ANSI31 dintr-un singur punct din interior: cercul rămâne liber, o insulă."
sourceHash: "e0fc9a2fa81f"
---

Comanda HATCH (hașurare) umple o zonă închisă cu un model de linii sau plin. Indicați un punct în interiorul zonei, iar ea găsește conturul în obiectele din jur, lăsând liber ce se află înăuntru ca insulă — un cerc într-un dreptunghi, un text; sau selectați obiectele care o mărginesc. Indicați câte zone doriți: Enter, sau Esc, face din toate o singură hașură, pe stratul curent, în spatele conturului ei. Toată comanda este un singur pas pe care Anulare îl retrage.

Cât timp rulează, panglica afișează fila „Creare hașură”, ca în AutoCAD: „Alegere puncte” și „Selectare”, galeria de modele, „Tip de hașură” („Plin” sau „Model”), „Unghi”, „Scară model hașură” și „Închidere creare hașură”. Cu panglica închisă, AutoCAD deschide caseta de dialog Hatch and Gradient, pe care MellowCAD nu o are: aici HATCH întreabă la linia de comandă ce întreabă <Command id="-HATCH" />, cu modelul la <Keyword id="Properties" />. Esc păstrează hașura, pe când la <Command id="-HATCH" /> renunță la zone. Fiecare hașură pornește cu modelul, scara și unghiul date celei dinainte: ANGLE, la scara 1 și unghiul 0, într-un desen nou.

Selectați hașuri, iar panglica afișează fila „Editor de hașuri”, ca în AutoCAD: un model, „Tip de hașură”, „Unghi” sau „Scară model hașură” ales acolo le schimbă prin -HATCHEDIT, care poate fi și tastată, iar hașurile rămân selectate; „Închidere editor de hașuri” le deselectează.

## Options

### Properties

Cerută la linia de comandă cu panglica închisă sau la <Command id="-HATCH" />; cu panglica deschisă, fila stabilește aceleași trei valori. Cere numele modelului, cu majuscule sau minuscule, propunându-l pe cel curent: <Keyword id="Solid" /> umple zona, iar <Keyword id="?" /> listează modelele cu descrierile lor, apoi revine la punct. Pentru un model de linii cere apoi scara — un număr mai mare decât 0 sau două puncte măsurate — și unghiul, tastat sau prin două puncte. Hașura următoare le păstrează pe toate trei.

<Session name="hatchPatterns" caption="SOLID și unsprezece modele din acadiso.pat, fiecare hașurat într-un pătrat cu latura de 30 la scara 1, AR-CONC și AR-SAND la 0,08 și 0,1." />

### Select objects

În locul unui punct în interior, selectați obiectele care mărginesc zona; cu panglica deschisă, întreabă din nou după fiecare selecție, <Keyword id="Pick internal point" /> revenind la punct și Enter încheind comanda, iar cu ea închisă Enter revine la punct. Un obiect care nu închide nicio zonă este omis; când niciunul nu mărginește o zonă, Enter spune <Message id="unableToHatchBoundary" /> și nu creează nimic. O regiune dă conturul ei, cu golurile ca insule.

### Undo

Afișată la solicitarea panglicii și acceptată neafișată la cea a lui <Command id="-HATCH" />: retrage zonele ultimului punct indicat și întreabă din nou, lăsând obiectele selectate; în timpul selectării obiectelor, retrage ultima selecție. Spune <Message id="noBoundaryToUndo" /> când nu mai rămâne niciun punct de retras.

## Missing

Elipsele și curbele spline drept contur: o zonă pe care o închid nu este găsită, iar o regiune cu o astfel de muchie este omisă. Toleranța la goluri (HPGAPTOL): o zonă trebuie să fie închisă exact. Hașurile asociative, stilurile de insule Normal și Ignore. Gradienții, modelele definite de utilizator și restul modelelor din acadiso.pat nu se creează aici: doar hașurile dintr-un DXF le aduc, gradienții în culorile lor și modelele cu liniile lor. Celelalte opțiuni ale lui -HATCH: desenarea unui contur, eliminarea contururilor, Advanced, ordinea de afișare, originea, adnotativ, culoarea, stratul și transparența; Draw și Settings ale solicitării panglicii. Din „Creare hașură”, Remove și Recreate, tipurile Gradient și User defined, culorile, transparența, originea și opțiunile. Caseta de dialog a lui HATCHEDIT și dublul clic care deschide „Editor de hașuri” în AutoCAD; din „Editor de hașuri”, contururile, culorile, transparența, originea și opțiunile. MIRRHATCH 1: o hașură oglindită își păstrează întotdeauna unghiul modelului. Meniurile manipulatorilor unei hașuri.

## Questions

### Care este aliasul comenzii HATCH în AutoCAD?

`H`, apoi Enter sau tasta Spațiu; și `BH`. Deschide fila „Creare hașură”; `-H` (<Command id="-HATCH" />) întreabă totul la linia de comandă. `_HATCH` funcționează în orice limbă a AutoCAD-ului.

### De ce nu funcționează HATCH?

Cel mai des pentru că zona nu este închisă: spune <Message id="hatchNoBoundary" />, iar cel mai mic gol ajunge, pentru că nimic nu îl acoperă. Închideți conturul și indicați din nou. O zonă închisă de o elipsă sau de o curbă spline nu este găsită încă, iar obiectele de pe un strat dezactivat nu sunt văzute.

### Ce modele de hașură există și pot descărca altele?

O selecție din acadiso.pat, fișierul de modele metric al AutoCAD-ului: SOLID, ANGLE, ANSI31–ANSI38, AR-CONC, AR-SAND, BRICK, CROSS, DASH, DOTS, EARTH, HONEY, LINE, NET, NET3, SQUARE, STEEL și ZIGZAG. Fila „Creare hașură” le afișează; <Keyword id="?" /> la <Keyword id="Properties" /> le listează. Un fișier de modele propriu sau descărcat nu poate fi încărcat încă, dar hașurile unui DXF se deschid cu modelul pe care îl conțin, oricare ar fi, așa cum le desenează AutoCAD.

### Cum schimb scara unei hașuri?

În timp ce indicați, în „Scară model hașură” din fila „Creare hașură”, sau la <Keyword id="Properties" /> cu <Command id="-HATCH" />, după numele modelului. După creare, selectați hașura și tastați din nou valoarea „Scară” în paleta „Proprietăți”, sau dați-i modelul, scara și unghiul altei hașuri cu <Command id="MATCHPROP" />. O scară atât de mică încât modelul ar avea nevoie de prea multe linii spune <Message id="hatchTooDense" /> și nu creează nicio hașură.

### Cum aflu aria unei hașuri?

Selectați-o și citiți „Arie” la „Geometrie” în paleta „Proprietăți”, fără insulele ei; cu mai multe selectate, „Arie cumulată” le adună. Sau rulați <Command id="AREA" />, alegeți <Keyword command="AREA" id="Object" /> și selectați hașura.
