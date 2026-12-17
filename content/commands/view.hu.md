---
title: "AutoCAD NÉZET (VIEW) parancs"
metaTitle: "AutoCAD NÉZET: elnevezett és izometrikus nézetek"
description: "Így ment és állít vissza elnevezett nézeteket az AutoCAD NÉZET (VIEW, N, -NÉZET) parancsa, és így fordít ortografikus és izometrikus nézetekre. Próbálja ki!"
figure: "Felülnézetben rajzolt lépcsős tömb: -NÉZET és DNy-i izometrikus, és délnyugatról, felülről látszik, Takartvonalas látványstílusban."
sourceHash: "6fdc0c0810f8"
---

A NÉZET (VIEW) parancs az AutoCAD tíz előre beállított nézetének egyikére fordítja a nézetet, hat ortografikusra, amely egyenesen a modell egyik oldalára néz, és négy izometrikusra, amely egy sarokból néz le, és név szerint megőrzi az Ön saját nézeteit, hogy visszatérhessen hozzájuk. A rajzban semmi sem mozdul el. A NÉZET parancs a <Command id="-VIEW" /> parancsot, a parancssori változatot futtatja: első promptja ezeket az opciókat sorolja fel: <Keyword id="?" />, <Keyword id="Delete" />, <Keyword id="Orthographic" />, <Keyword id="Restore" />, <Keyword id="Save" />, <Keyword id="sEttings" /> és <Keyword id="Window" />, de egy előre beállított nézet nevét is rögtön elfogadja, ahogy az AutoCAD menüi megadják: <Command id="-VIEW" />, majd <Keyword id="SWiso" />. Minden előre beállított nézet a teljes rajzot mutatja, és ezt írja ki: <Message id="regeneratingModel" />.

A rajzterület bal felső sarkában lévő nézetvezérlő ugyanezt a tíz nézetet sorolja fel, és a <Command id="-VIEW" /> parancsot futtatja, a ViewCube lapjai és sarkai pedig szintén ezekre fordítanak, az FKR-t változatlanul hagyva. Minden NÉZET parancs egy visszavonási lépés, így a <Command id="U" /> parancs a nézetet az általa beállított FKR-rel együtt vonja vissza, és egy nézet mentését vagy törlését is visszavonja. Az elnevezett nézeteket a program a rajzba, DXF-fájlban pedig annak nézettáblájába menti. Aposztróffal egy másik parancson belül begépelve ment és listáz, és visszaállítja az ugyanarra néző nézetet; ahol a nézetet el kellene fordítania, ezzel az üzenettel utasítja el: <Message id="requiresRegen" />. A MellowCAD 3D-je csak szilárdtestekből áll, és egyelőre részleges.

## Options

### ?

Név szerint listázza a mentett nézeteket: az Enter mindet listázza, vagy gépeljen be neveket és helyettesítő karaktereket (`*`, `?`), vesszővel elválasztva. Mindegyik mellett `M` áll, a modelltér jele, és ha egyik sem egyezik, ezt írja ki: <Message id="noMatchingViews" />.

### Delete

Törli a megadott nézeteket: neveket és helyettesítő karaktereket fogad el, vesszővel elválasztva, kis- és nagybetűtől függetlenül. Semmit sem ír ki, vagy ha egyik sem egyezik, ezt: <Message id="noMatchingViewNames" />; az Enter semmit sem töröl.

### Orthographic

Azt az oldalt kéri, amelyre nézni szeretne, alapértelmezés szerint a <Keyword id="Top" /> nézetet, így ott az Enter a felülnézetet adja: <Keyword id="Top" />, <Keyword id="Bottom" />, <Keyword id="Front" />, <Keyword id="BAck" />, <Keyword id="Left" /> vagy <Keyword id="Right" />. Mindegyik álló helyzetű: a felülnézetben az X jobbra, az Y felfelé mutat, az elölnézetben az X jobbra, a Z felfelé, az alulnézetben, alulról nézve, az X balra. Az első promptnál begépelve mindegyik oldal az opció nélkül is működik.

Mindegyik az FKR-t is a néző felé fordítja, a világ tengelyeiből kiindulva, bármilyen volt is az FKR, az origót a `0,0,0` pontba téve, ahogy az <Command id="UCS" /> parancs ortografikus opciója: az elölnézet után az XY sík az elülső oldal, így amit rajzol, az laposan fekszik a képernyőn, és az FKR neve `*ELÖL*`. A felülnézet után a világ tengelyei érvényesek, a neve `*FELÜL*`.

### Restore

Név szerint, kis- és nagybetűtől függetlenül visszaállít egy mentett nézetet: ahonnan nézett, az elforgatását, a középpontját, a magasságát és a szélességét, az ablak mostani méretéhez illesztve. A vele mentett FKR-t és a látványstílusát is visszaállítja, kivéve, hogy egy 3D látványstílus a 2D drótvázat változatlanul hagyja. A nem mentett nevet elutasítja és újra kéri, helyettesítő karakterre pedig ezt írja ki: <Message id="invalidViewName" />.

### Save

Név alatt menti a képernyőn látható nézetet, az FKR-rel és a látványstílussal együtt, és ezt írja ki: <Message id="viewUcsSaved" />. Már mentett névnél megkérdezi, hogy lecserélje-e, alapértelmezés szerint <Keyword id="No" />. Helyettesítő karaktert, `<` vagy `>` jelet, illetve idézőjelet tartalmazó névre ezt írja ki: <Message id="invalidViewName" />, és újra kéri; az Enter semmit sem ment.

### sEttings

Az AutoCAD-hez hasonlóan szerepel a listában, de itt még nem érhető el, így ezt írja ki: <Message id="invalidOptionKeyword" />.

### Window

Név alatt menti a nézet egy ablakkal kijelölt részét, megjelenítés nélkül: adja meg a nevet, majd két szemközti sarkot. Az ablakkal mentett nézet nem őriz FKR-t, és kérdés nélkül lecseréli az azonos nevű nézetet. Ha egy saroknál Entert nyom vagy hibás választ ad, ezt írja ki: <Message id="invalidWindowSpecification" />, és az ablakot elölről kezdi.

### SWiso

Délnyugati izometrikus: elölről és balról, a sarokból néz le, és az elülső oldalt, a bal oldalt és a tetejét mutatja. Az FKR változatlan marad. Ez a minta nézete.

### SEiso

Délkeleti izometrikus: elölről és jobbról, a sarokból néz le, és az elülső oldalt, a jobb oldalt és a tetejét mutatja. Az FKR változatlan marad.

### NEiso

Északkeleti izometrikus: hátulról és jobbról, a sarokból néz le, és a hátsó oldalt, a jobb oldalt és a tetejét mutatja. Az FKR változatlan marad.

### NWiso

Északnyugati izometrikus: hátulról és balról, a sarokból néz le, és a hátsó oldalt, a bal oldalt és a tetejét mutatja. Az FKR változatlan marad.

## Missing

<Keyword id="sEttings" />: a nézet háttere, a fóliaállapot-pillanatkép, a kategória, az élő metszet, a külön beállított látványstílus, és hogy a nézet megőrzi-e az FKR-t (itt mindig). A Nézetkezelő, amelyet az AutoCAD-ben a NÉZET parancs nyit meg. A perspektivikus nézetek. Üres rajznál az előre beállított nézet megtartja a nagyítást, míg az AutoCAD a rajzhatárokat mutatja. Az UCSORTHO és az UCSBASE változó: az ortografikus nézet mindig a világ tengelyeiből igazítja az FKR-t. Az igazított FKR az <Command id="UCS" /> parancs <Keyword command="UCS" id="Previous" /> listájában.

## Questions

### Hogyan lehet nézetet menteni az AutoCAD-ben?

Írja be a <Command id="-VIEW" /> parancsot, majd az <Keyword id="Save" /> opciót és egy nevet: a képernyőn látható nézet megmarad, az FKR-jével együtt. A <Command id="-VIEW" />, a <Keyword id="Restore" /> és a név visszahozza. Az <Keyword id="Window" /> ehelyett a nézet két sarokkal kijelölt részét menti.

### Hogyan lehet izometrikus nézetet beállítani az AutoCAD-ben?

Írja be a <Command id="-VIEW" /> parancsot, majd a délnyugati izometrikus nézethez a <Keyword id="SWiso" /> opciót; a <Keyword id="SEiso" />, az <Keyword id="NEiso" /> és az <Keyword id="NWiso" /> a másik három sarkot adja. Vagy válassza a DNy-i izometrikus nézetet a bal felső nézetvezérlőben, vagy kattintson a ViewCube egyik felső sarkára. Az <Command id="VSCURRENT" /> parancs <Keyword command="VSCURRENT" id="Hidden" /> opciója elrejti a hátsó éleket.

### Melyik paranccsal lehet felülnézetet beállítani?

<Command id="-VIEW" />, majd <Keyword id="Top" />, amely az FKR-t is a világ tengelyeire állítja. Az <Command id="PLAN" /> parancs ezzel szemben az aktuális FKR-re néz le, és azt változatlanul hagyja.

### Miért változott meg az FKR az elölnézet után?

Az ortografikus nézet az FKR-t a néző felé fordítja, hogy amit rajzol, a képernyő síkjában feküdjön; a mentett nézet azt az FKR-t állítja vissza, amellyel mentették. Az <Command id="UCS" /> parancs és az Enter visszavisz a világ koordináta-rendszerhez; a <Command id="U" /> parancs a nézetet és az FKR-jét együtt vonja vissza.

### Hol van a Nézetkezelő?

A NÉZET parancs a parancssorban a <Command id="-VIEW" /> parancsot futtatja: Nézetkezelő nincs, de az elnevezett nézetek elérhetők: <Keyword id="Save" />, <Keyword id="Restore" />, <Keyword id="Window" />, <Keyword id="Delete" />, és listázásukhoz <Keyword id="?" />.
