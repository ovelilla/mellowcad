---
title: "Comanda CHAMFEREDGE în AutoCAD: teșirea muchiilor unui solid"
metaTitle: "CHAMFEREDGE: teșirea muchiilor unui solid 3D"
description: "Cum teșește CHAMFEREDGE din AutoCAD muchiile unui solid 3D, solicitare cu solicitare: muchiile unei fețe, Loop, Distance1 și Distance2. Încercați-o gratuit."
figure: "Un paralelipiped văzut dinspre sud-est: CHAMFEREDGE cu ambele distanțe 6 teșește cele două muchii de sus de la colțul din față, care se întâlnesc într-o linie."
sourceHash: "a40d87df177e"
---

Comanda CHAMFEREDGE teșește muchiile unui solid 3D. Spune cele două distanțe curente, apoi cere o muchie și, după prima, altele de pe aceeași față, până la Enter: un clic ia muchia de sub cursor, un punct tastat muchia desenată prin el. O muchie cu care primele nu au nicio față comună afișează <Message id="edgesOneFace" />, una a altui solid <Message id="chamferMultipleBodies" />. Pe măsură ce muchiile sunt luate, solidul se desenează așa cum va fi. Enter cere apoi să apăsați din nou Enter pentru a accepta sau să schimbați distanțele pentru această teșire; acel Enter o creează.

Prima distanță merge de-a lungul feței comune muchiilor; pentru o muchie singură, de-a lungul feței pe care o ia AutoCAD: cea din față, pentru muchia de sus din față a unui paralelipiped, cea de sus, pentru marginea unui cilindru, și, acolo unde muchia a rezultat dintr-o reuniune, o diferență sau o tăiere, fața solidului reunit sau tăiat primul. Lângă o față curbă, fiecare distanță se măsoară în linie dreaptă de la muchie. O muchie dreaptă între două fețe plane, sau de-a lungul uneia curbe, devine o fâșie plană; muchia rotundă a unei găuri, o margine, gâtul unei sfere sau umărul unui arbore, o fâșie de con; orice altă muchie, ca acolo unde un bosaj întâlnește un cilindru sau o bară înclinată stă pe un paralelipiped, o bandă de linii drepte între fețe. Teșirile care se întâlnesc într-un colț sunt unite într-o linie, iar a treia muchie a unui colț, teșită la o execuție ulterioară a comenzii, este retezată de celelalte două teșiri, cele trei întâlnindu-se într-un punct. Distanțele sunt oferite din nou data următoare. Solidul își păstrează stratul și proprietățile, dar pierde ce l-a creat: un paralelipiped nu mai este un paralelipiped. Întreaga comandă este un singur pas de anulare. Partea 3D a MellowCAD înseamnă doar solide 3D, încă parțiale.

## Options

### Loop

Ia toate muchiile din jurul unei fețe: selectați o muchie, apoi <Keyword id="Accept" /> pentru bucla arătată sau <Keyword id="Next" /> pentru bucla celeilalte fețe căreia îi aparține muchia. <Keyword id="Edge" /> revine la muchii individuale.

### Distance

Cere prima distanță, apoi pe a doua, fiecare tastată sau ca distanța dintre două puncte; 0 sau mai puțin afișează <Message id="distanceTooSmall" />. <Keyword id="Expression" /> ia una ca formulă. La solicitarea de acceptare cere distanța suprafeței de bază și pe cea a celeilalte suprafețe, doar pentru această teșire.

## Missing

O teșire care, lângă o față curbă, se termină acolo unde se întâlnesc două teșiri sau racordări anterioare, sau a treia teșire a unui colț atât de lată încât le întâlnește pe celelalte două dincolo de linia dintre ele: aici eșuează cu o eroare de modelare. O muchie singură rezultată dintr-o extrudare, o revoluție sau o racordare anterioară, cu două distanțe diferite, poate lua prima de-a lungul celeilalte fețe decât face AutoCAD. Cele două manipulatoare-săgeată pe care AutoCAD le arată la solicitarea de acceptare, câte unul pentru fiecare distanță. <Command id="CHAMFER" /> selectând muchia unui solid, ceea ce AutoCAD permite și el. Teșirea desenată ca plasă cât timp selectați, și suprafețele.

## Questions

### Cum teșesc o muchie a unui solid 3D în AutoCAD?

Rulați CHAMFEREDGE, alegeți <Keyword id="Distance" /> și dați ambele distanțe, selectați muchiile unei fețe, apoi apăsați de două ori Enter: o dată pentru a încheia selectarea, o dată pentru a accepta. Valorile `6` și `6` din sesiune teșesc două muchii de sus ale unui paralelipiped.

### De ce spune CHAMFEREDGE că muchiile trebuie să aparțină unei singure fețe?

Muchiile unei teșiri au o față comună: prima distanță merge de-a lungul ei. Teșiți muchiile altei fețe într-o a doua rulare.

### De ce nu funcționează CHAMFER pe un solid 3D?

<Command id="CHAMFER" /> din AutoCAD teșește și muchia unui solid, dar cea din MellowCAD încă nu: folosiți CHAMFEREDGE, iar <Command id="FILLETEDGE" /> pentru a racorda o muchie.

### Cum teșesc muchia unei găuri?

Selectați muchia ei rotundă acolo unde întâlnește fața plană: teșitura este o fâșie de con în jurul găurii.
