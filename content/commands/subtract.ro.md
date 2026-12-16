---
title: "Comanda SUBTRACT în AutoCAD: diferența solidelor și regiunilor"
metaTitle: "SUBTRACT (SU) în AutoCAD: diferență"
description: "Cum funcționează comanda SUBTRACT (SU) din AutoCAD: ce rămâne, Enter, apoi ce se scade, pentru găuri în solide și regiuni. Încercați-o gratuit în browser."
figure: "Un cilindru scăzut dintr-un paralelipiped cu SUBTRACT, o gaură care îl străbate: întâi a fost selectat paralelipipedul, apoi cilindrul."
sourceHash: "adc21bae6e67"
---

Comanda SUBTRACT (diferență) scade solide 3D din alte solide sau regiuni din regiuni aflate în același plan: un cilindru scăzut dintr-un paralelipiped lasă o gaură prin el, un cerc scăzut dintr-un pătrat lasă un pătrat cu o gaură. Întreabă de două ori. Întâi spune <Message id="subtractFrom" /> și cere obiectele de păstrat, până la Enter; apoi <Message id="subtractWhat" /> și cere obiectele de scăzut, până la un nou Enter. Ca în AutoCAD 2027, o selecție făcută înainte de comandă este abandonată și cerută din nou.

Solidele primului set devin un singur solid, iar fiecare solid al celui de-al doilea set este scăzut din el și șters, fie că se suprapunea, fie că nu. Regiunile se tratează plan cu plan: regiunile primului set dintr-un plan sunt unite, cele ale celui de-al doilea set din acel plan sunt scăzute din ele și șterse, iar o regiune dintr-un plan în care primul set nu are niciuna rămâne cum era. Un rezultat solid este un solid compus, nu mai e paralelipiped sau cilindru, fără istoric. Când nu mai rămâne nimic, comanda spune <Message id="nullSolid" /> sau <Message id="nullRegion" /> și le șterge. Întreaga comandă este un singur pas de anulare. Partea 3D a MellowCAD este încă parțială: există solide, nu și suprafețe sau plase.

## Missing

Suprafețele, care nu există aici. Întâlnirile pe care MellowCAD nu le poate calcula încă, acolo unde AutoCAD combină solidele: două fețe curbe care se unesc și apoi se despart, în afară de cazul în care ambele sunt laturile unor curbe spline extrudate sau rotite în jurul aceleiași axe. Acestea sunt refuzate, iar solidele rămân cum erau; la fel o fâșie foarte subțire între o tăietură și o muchie. Previous după SUBTRACT spune că nu există un set de selecție anterior, acolo unde AutoCAD nu găsește niciunul dintre obiectele șterse. Nu se păstrează istoricul solidelor (SOLIDHIST, SHOWHISTORY).

## Questions

### Care este aliasul comenzii SUBTRACT în AutoCAD?

`SU`, apoi Enter sau tasta Spațiu. Merge și numele complet, iar `_SUBTRACT` în orice limbă a AutoCAD-ului.

### Cum scad un solid din altul?

Desenați solidul de scăzut acolo unde se suprapune peste celălalt: un cilindru prin paralelipiped, pentru o gaură. Rulați SUBTRACT, selectați paralelipipedul și apăsați Enter, apoi selectați cilindrul și apăsați Enter: paralelipipedul rămâne cu o gaură, iar cilindrul dispare. Ordinea contează, căci ce selectați primul este ce rămâne.

### De ce nu funcționează SUBTRACT?

Adesea din cauza ordinii: ce se păstrează intră în primul set, ce se scade în al doilea. Când primul set nu are niciun solid sau regiune, ori al doilea nu are niciunul care să nu fie deja în primul, comanda spune <Message id="noSolidsOrRegionsSelected" /> și se încheie; când nimic din al doilea nu poate fi scăzut din primul, de exemplu un solid dintr-o regiune sau o regiune din alt plan, spune <Message id="subtractNeedsTwo" /> și nu schimbă nimic. Liniile și poliliniile trebuie transformate mai întâi în regiuni. Când spune că o operație booleană a eșuat, solidele se întâlnesc într-un fel pe care MellowCAD nu îl poate calcula încă și rămân cum erau.

### Cum scad o arie în AutoCAD?

Ca să decupați o formă 2D din alta, faceți-le pe amândouă regiuni cu <Command id="REGION" /> și scădeți-o cu SUBTRACT pe cea interioară din cea exterioară: un pătrat din care s-a scăzut un cerc devine o singură regiune cu o gaură. Ca să măsurați o arie fără a schimba desenul, <Command id="AREA" /> scade spații din totalul ei cu <Keyword command="AREA" id="Subtract" />.

### Pot scădea fără a șterge obiectul?

SUBTRACT șterge ce scade, ca în AutoCAD. Ca să-l păstrați, copiați-l mai întâi pe loc: <Command id="COPY" />, obiectul și Enter, un punct de bază 0,0, apoi din nou Enter, ca să-l copiați cu 0,0, peste el însuși. SUBTRACT consumă apoi una dintre cele două copii.
