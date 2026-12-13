---
title: "Comanda WEDGE în AutoCAD: pană 3D"
metaTitle: "WEDGE (WE) în AutoCAD: pană 3D"
description: "Cum desenează comanda WEDGE (WE) din AutoCAD o pană solidă 3D: două colțuri, înălțime, Center, Cube, Length, 2Point. Încercați-o gratuit în browser."
figure: "O pană de 60 pe 40 pe 25, din două colțuri și o înălțime, cu panta coborând dinspre capătul primului colț, văzută dinspre sud-est în stilul vizual Ascuns."
sourceHash: "06fba2eeb7be"
---

Comanda WEDGE desenează o pană solidă 3D: un paralelipiped a cărui față de sus coboară în pantă de la un capăt la celălalt. Cere ce cere <Command id="BOX" />: primul colț, celălalt colț, apoi înălțimea. Capătul înalt este la primul colț, iar panta coboară de-a lungul axei X a UCS-ului spre partea celuilalt colț; un colț cu X mai mic o întoarce. Înălțimea crește de-a lungul axei Z a UCS-ului, una negativă coboară. Lungimea, lățimea și înălțimea sunt valorile implicite ale comenzii <Command id="BOX" />, pe care Enter le acceptă. Pana stă pe stratul curent, iar Anulare o ia înapoi într-un singur pas.

<Command id="LIST" /> îi arată poziția, lungimea, lățimea, înălțimea și rotirea, iar paleta „Proprietăți” vă lasă să le tastați. Manipulatoarele ei sunt cele ale comenzii <Command id="BOX" />. Este un solid 3D pentru <Command id="UNION" />, <Command id="SUBTRACT" /> și restul părții 3D a MellowCAD, care înseamnă doar solide și este încă parțială; <Command id="EXPLODE" /> o transformă într-o regiune pentru fiecare față.

## Options

### Center

La prima solicitare: cere centrul, apoi un colț, <Keyword id="Cube" /> sau <Keyword id="Length" />. Pana este centrată pe punct, și pe înălțime, cu capătul înalt opus colțului dat.

### Cube

La celălalt colț: cere o lungime și face o pană cu toate laturile de acea lungime. Spre deosebire de cea a comenzii <Command id="BOX" />, merge de-a lungul axei X a UCS-ului, înapoi când este negativă.

### Length

La celălalt colț: cere lungimea, de-a lungul axei X a UCS-ului, apoi lățimea, de-a lungul axei Y; una negativă merge înapoi. Un punct dă doar distanța lui, niciodată direcția.

### 2Point

La înălțime: cere două puncte, iar înălțimea este distanța dintre ele.

## Missing

Cele ale comenzii <Command id="BOX" />: Move, Rotate, Scale și Mirror de pe un manipulator activ, comenzile 3D proprii, cotele punctate cât timp dați colțul și stilurile vizuale care îi lipsesc comenzii <Command id="VSCURRENT" />. În plan, fixarea Capăt sub capătul înalt găsește colțul feței de sus, acolo unde AutoCAD găsește colțul bazei.

## Questions

### Care este aliasul comenzii WEDGE în AutoCAD?

`WE`. Tastați-l și apăsați Enter sau tasta Spațiu, apoi dați primul colț, celălalt colț și înălțimea: `0,0`, `60,40` și `25` desenează pana din sesiune.

### În ce sens coboară panta penei?

În jos, dinspre capătul primului colț, de-a lungul axei X a UCS-ului. Ca s-o întoarceți, dați celălalt colț la un X mai mic, ceea ce o rotește cu 180°, sau rotiți-o după aceea cu <Command id="ROTATE" />.

### Cum desenez o prismă triunghiulară?

O pană este una: un triunghi dreptunghic la fiecare capăt, extins pe toată lățimea. Pentru orice alt triunghi, desenați-l închis cu <Command id="PLINE" /> și extrudați-l cu <Command id="EXTRUDE" />.

### Cum desenez o pană pornind de la centrul ei?

Alegeți <Keyword id="Center" /> și dați punctul central, apoi un colț, <Keyword id="Cube" /> sau <Keyword id="Length" />: pana este centrată pe punct, și pe înălțime.
