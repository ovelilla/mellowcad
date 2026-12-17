---
title: "Comanda FILLETEDGE în AutoCAD: racordarea muchiilor"
metaTitle: "FILLETEDGE în AutoCAD: racordarea muchiilor 3D"
description: "Cum racordează comanda FILLETEDGE din AutoCAD muchiile unui solid 3D: muchiile, Chain, Loop, Radius și manipulatorul săgeată. Încercați-o gratuit în browser."
figure: "Un paralelipiped văzut dinspre sud-est: FILLETEDGE cu raza 8 racordează cele două muchii verticale din dreapta."
sourceHash: "a2882b6bbd54"
---

Comanda FILLETEDGE (racordarea muchiilor) rotunjește muchiile unui solid 3D. Spune raza curentă, apoi cere muchii, până la Enter: un clic ia muchia de sub cursor, evidențiată când treceți peste ea, iar un punct tastat ia muchia desenată prin el. Pe măsură ce muchiile sunt luate, solidul este desenat cum va fi, cu racordările la locul lor. Enter numără muchiile și vă cere să apăsați din nou Enter ca să acceptați sau să schimbați raza; acel Enter creează racordările. Doar muchiile unui singur solid: cea a altui solid primește <Message id="filletMultipleBodies" />, una luată de două ori <Message id="edgeAlreadyPicked" />.

O muchie dreaptă între două fețe plane devine un sfert de cilindru, la fel ca una de-a lungul unei fețe curbe, cum este buza unui canal; muchia rotundă a unei găuri, o margine circulară, un gât pe o sferă sau umărul unui arbore devine o bucată de tor; iar orice altă muchie, cum este cea în care un bosaj întâlnește un cilindru sau o bară înclinată se sprijină pe un paralelipiped, devine banda pe care o lasă o bilă rostogolită de-a lungul ei. Racordările care se întâlnesc într-un colț sunt unite, trei dintre ele printr-o bucată de sferă; o racordare care se termină pe o față curbă, cum este o racordare anterioară de altă rază sau o crestătură de-a curmezișul unei margini, se termină acolo unde cele două se intersectează, iar una mai lată decât o față alăturată se rostogolește peste muchia îndepărtată a acelei fețe, și de-a lungul unui arc, și este tăiată de fețele de dincolo acolo unde se ridică spre ea, ca în AutoCAD. Raza se salvează în desen și este propusă din nou data viitoare. Solidul își păstrează stratul și proprietățile, dar pierde ce l-a creat: un paralelipiped nu mai este paralelipiped. Toată comanda este un singur pas de anulare. Partea 3D a MellowCAD are doar solide 3D și este încă parțială.

## Options

### Chain

Ia muchia aleasă și fiecare muchie tangentă la ea, una după alta: cele opt din jurul feței de sus a unui bloc ale cărui muchii verticale sunt deja racordate. Dacă nu există nicio muchie tangentă, spune <Message id="noTangentChainEdges" /> și o ia pe cea aleasă. <Keyword id="Edge" /> revine la muchii individuale.

### Loop

Ia fiecare muchie din jurul unei fețe: alegeți o muchie, apoi <Keyword id="Accept" /> pentru bucla afișată sau <Keyword id="Next" /> pentru bucla celeilalte fețe căreia îi aparține muchia.

### Radius

Cere raza, tastată sau ca distanța dintre două puncte; 0 sau mai puțin primește <Message id="radiusTooSmall" />. <Keyword id="Expression" /> o acceptă ca formulă. La solicitarea de acceptare, schimbă raza racordărilor afișate. Manipulatorul săgeată din mijlocul primei racordări o stabilește prin tragere: faceți clic pe el, mutați, faceți clic; <Keyword id="eXit" /> sau Esc o lasă cum era.

## Missing

O racordare mai lată decât o față a cărei muchie îndepărtată se depărtează oblic de muchie, pe care AutoCAD o rostogolește de-a lungul acelei muchii: aici eșuează cu o eroare de modelare. La fel și una pe care ar tăia-o o față curbă de dincolo, și o racordare care se termină acolo unde se întâlnesc două teșiri sau racordări anterioare. Unele colțuri în care racordările se întâlnesc pe muchii cu înclinări diferite. Manipulatorul săgeată pe orice muchie în afară de prima și linia de la el până la cursor. <Command id="FILLET" /> alegând muchia unui solid, ceea ce AutoCAD permite și el. Racordarea desenată ca plasă în timp ce alegeți, și suprafețele. O racordare de-a lungul muchiei unde un plan înclinat taie un con poate ieși cu un volum greșit, care depinde de locul unde se află solidul.

## Questions

### Cum racordez o muchie a unui solid 3D în AutoCAD?

Rulați FILLETEDGE, alegeți <Keyword id="Radius" /> și tastați-o, alegeți muchiile, apoi apăsați Enter de două ori: o dată ca să încheiați alegerea, o dată ca să acceptați. Valoarea `8` din sesiune racordează două muchii ale unui paralelipiped.

### Cum racordez toate muchiile unei fețe?

Alegeți <Keyword id="Loop" /> și alegeți o muchie a feței, apoi <Keyword id="Accept" />, sau <Keyword id="Next" /> dacă bucla afișată este a celeilalte fețe. Pentru muchii care deja trec una în alta, ca fața de sus a unui bloc cu muchii racordate, <Keyword id="Chain" /> le ia pe toate.

### De ce FILLET nu funcționează pe un solid 3D?

<Command id="FILLET" /> din AutoCAD racordează și muchia unui solid, dar cea din MellowCAD nu o face încă: folosiți FILLETEDGE, iar pentru o teșire <Command id="CHAMFEREDGE" />.

### Cum schimb raza de racordare?

Alegeți <Keyword id="Radius" /> înainte de a alege muchiile sau la solicitarea de acceptare, sau trageți manipulatorul săgeată din mijlocul primei racordări. Ultima rază este propusă data viitoare.
