---
title: "Comanda REGION în AutoCAD: crearea unei regiuni"
metaTitle: "REGION (REG) în AutoCAD: regiune"
description: "Cum transformă comanda REGION (REG) din AutoCAD formele închise în regiuni, ce bucle găsește, de ce nu creează niciuna, la ce folosesc. Încercați-o gratuit."
figure: "Patru linii închise cap la cap și un cerc în interiorul lor: REGION, cu o fereastră în jurul amândurora, creează două regiuni și șterge obiectele."
sourceHash: "69a5423c3d5c"
---

Comanda REGION (regiune) transformă formele închise în regiuni: suprafețe plane fără grosime, fiecare delimitată de buclele ei. Selectați obiectele și apăsați Enter; fiecare buclă pe care o formează devine o regiune. Un obiect închis este o buclă în sine: un cerc, o elipsă, o polilinie sau o curbă spline închisă. Cele deschise – linii, arce, arce de elipsă, polilinii și curbe spline deschise – se înlănțuie cap la cap, niciodată acolo unde se intersectează, iar un lanț care nu se închide este abandonat. Linia de comandă numără apoi buclele găsite, pe cele respinse și motivul, precum și regiunile create; Enter fără nimic selectat afișează <Message id="regionNoneFound" />.

Obiectele care au intrat într-o regiune sunt șterse, celelalte păstrate, iar regiunile primesc stratul și proprietățile curente, nu pe ale obiectelor. O buclă din interiorul alteia formează o regiune proprie, nu o gaură în ea: <Command id="SUBTRACT" /> o scade pe una din cealaltă. O regiune se desenează prin muchiile ei și se fixează pe ele; paleta „Proprietăți” îi arată aria și perimetrul, pe care le măsoară și <Command id="AREA" />, <Command id="LIST" /> și <Command id="MASSPROP" />. <Command id="UNION" />, <Command id="SUBTRACT" /> și <Command id="INTERSECT" /> combină regiuni din același plan, <Command id="EXTRUDE" />, <Command id="REVOLVE" /> și <Command id="PRESSPULL" /> le transformă în solide 3D, iar <Command id="EXPLODE" /> le redă liniile, arcele și cercurile. Toată comanda este un singur pas de anulare.

## Missing

`DELOBJ` din AutoCAD: aici, obiectele care au intrat într-o regiune sunt întotdeauna șterse. BOUNDARY, care poate crea o regiune din zona din jurul unui punct, și o regiune din conturul unei hașuri. Editarea unei regiuni prin manipulatoarele ei: acestea apar, dar tragerea unuia nu schimbă nimic. Muchiile ei ca muchie de retezare sau muchie de limită pentru <Command id="TRIM" /> și <Command id="EXTEND" /> în modul Quick și <Command id="HATCH" /> pe o regiune cu o muchie eliptică sau spline. Regiuni combinate cu suprafețe, pe care MellowCAD nu le are, și rândul „Material” din paleta „Proprietăți”.

## Questions

### Cum folosesc comanda REGION în AutoCAD?

Rulați REGION (sau `REG`), selectați formele închise sau liniile care închid una cap la cap și apăsați Enter. Fereastra din sesiune, în jurul a patru linii și al unui cerc, creează două regiuni, iar linia de comandă numără două bucle extrase și două regiuni create.

### De ce nu creează REGION o regiune?

Forma nu este închisă cap la cap. Liniile care se intersectează sau care se opresc înainte să se întâlnească nu închid nimic: REGION înlănțuie obiectele deschise doar prin capetele lor, iar un spațiu cât un fir de păr ajunge ca lanțul să fie abandonat. O buclă care se intersectează pe ea însăși, ca un papion, este respinsă și numărată la autointersecții. Uniți capetele cu <Command id="FILLET" /> cu raza 0 sau retezați cu <Command id="TRIM" /> ce depășește, apoi încercați din nou.

### Cum creez o regiune cu o gaură în AutoCAD?

Creați o regiune din contur și una din gaură, apoi rulați <Command id="SUBTRACT" />: indicați conturul, Enter, gaura, Enter. Rezultatul este o singură regiune, iar <Command id="EXTRUDE" /> o transformă într-un solid străpuns de gaură.

### Cum aflu aria unei regiuni?

Selectați-o și citiți „Arie” în paleta „Proprietăți” sau rulați <Command id="AREA" />, alegeți <Keyword command="AREA" id="Object" /> și indicați-o. <Command id="MASSPROP" /> adaugă perimetrul, centroidul și momentele de inerție.
