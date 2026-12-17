---
title: "Příkaz POHLED (VIEW) v AutoCADu"
metaTitle: "POHLED (VIEW) v AutoCADu: pojmenované, izometrie"
description: "Jak v AutoCADu příkaz POHLED (VIEW, -POHLED) ukládá a obnovuje pojmenované pohledy a natáčí na pravoúhlé a izometrické, s USS, který každý nastaví."
figure: "Kvádr se stupněm nakreslený v půdorysu: -POHLED a JZ iso, a je vidět od jihozápadu a shora, ve vizuálním stylu Skrytý."
sourceHash: "6fdc0c0810f8"
---

Příkaz POHLED (VIEW) nastaví pohled na jeden z deseti předdefinovaných pohledů AutoCADu, šest pravoúhlých, které se dívají přímo na jednu stranu modelu, a čtyři izometrické, které se dívají shora od rohu, a uchová vaše vlastní pohledy pod názvem, abyste se k nim mohli vrátit. Ve výkresu se nic neposune. POHLED spustí <Command id="-VIEW" />, verzi pro příkazový řádek: jeho první výzva vypisuje možnosti <Keyword id="?" />, <Keyword id="Delete" />, <Keyword id="Orthographic" />, <Keyword id="Restore" />, <Keyword id="Save" />, <Keyword id="sEttings" /> a <Keyword id="Window" />, a výzva přijme i rovnou název předdefinovaného pohledu, tak jak ho zadávají nabídky AutoCADu: <Command id="-VIEW" />, pak <Keyword id="SWiso" />. Každý předdefinovaný pohled zobrazí celý výkres a vypíše <Message id="regeneratingModel" />.

Ovládací prvek pohledu v levém horním rohu výkresu vypisuje stejných deset pohledů a spouští <Command id="-VIEW" />, a na tyto pohledy natáčejí i stěny a rohy krychle ViewCube, které USS ponechají beze změny. Každé spuštění příkazu POHLED je jeden krok, který lze vrátit zpět, takže <Command id="U" /> vrátí pohled i s USS, který nastavil, a vrátí i uložení nebo odstranění pohledu. Pojmenované pohledy se ukládají do výkresu a do tabulky pohledů v souboru DXF. Zadaný s apostrofem uvnitř jiného příkazu pohledy ukládá a vypisuje a obnoví pohled, který se dívá stejným směrem; kde by měl pohled natočit, odmítne se zprávou <Message id="requiresRegen" />. 3D v MellowCAD jsou jen 3D tělesa, zatím částečně.

## Options

### ?

Vypíše uložené pohledy podle názvu: Enter vypíše všechny, nebo zadejte názvy a zástupné znaky (`*`, `?`) oddělené čárkami. U každého je `M` pro modelový prostor, a když žádný neodpovídá, vypíše <Message id="noMatchingViews" />.

### Delete

Odstraní pohledy, které zadáte: názvy a zástupné znaky oddělené čárkami, bez ohledu na velikost písmen. Nevypíše nic, nebo <Message id="noMatchingViewNames" />, když žádný neodpovídá; Enter nic neodstraní.

### Orthographic

Zeptá se, na kterou stranu se dívat, ve výchozím nastavení <Keyword id="Top" />, takže Enter dá půdorys: <Keyword id="Top" />, <Keyword id="Bottom" />, <Keyword id="Front" />, <Keyword id="BAck" />, <Keyword id="Left" /> nebo <Keyword id="Right" />. Každý je postavený rovně: <Keyword id="Top" /> ukazuje X doprava a Y nahoru, <Keyword id="Front" /> X doprava a Z nahoru a <Keyword id="Bottom" />, viděný zespodu, X doleva. Každá strana zapsaná v první výzvě funguje i bez této možnosti.

Každý také natočí USS čelem k vám, od os globálního systému bez ohledu na předchozí USS, s počátkem v `0,0,0`, jako to dělá pravoúhlá možnost příkazu <Command id="UCS" />: po pohledu zepředu je rovinou XY přední strana, takže to, co kreslíte, leží na obrazovce rovně, a USS se jmenuje `*PŘEDNÍ*`. Po pohledu shora má osy globálního systému a jmenuje se `*HORNÍ*`.

### Restore

Obnoví uložený pohled podle názvu, bez ohledu na velikost písmen: odkud se díval, jeho natočení, jeho střed a jeho výšku a šířku, přizpůsobené oknu v jeho nynější velikosti. Obnoví i USS uložený s ním a jeho vizuální styl, jen 3D styl ponechá 2D drátový model beze změny. Název, který není uložen, se odmítne a výzva se zeptá znovu, a zástupný znak vypíše <Message id="invalidViewName" />.

### Save

Uloží pohled na obrazovce pod názvem, s USS a vizuálním stylem, a vypíše <Message id="viewUcsSaved" />. U názvu, který už je uložen, se zeptá, zda ho nahradit, ve výchozím nastavení <Keyword id="No" />. Název se zástupným znakem, `<`, `>` nebo uvozovkou vypíše <Message id="invalidViewName" /> a výzva se zeptá znovu; Enter nic neuloží.

### sEttings

Vypsaná jako v AutoCADu, ale zde zatím není: vypíše <Message id="invalidOptionKeyword" />.

### Window

Uloží pod názvem výřez pohledu určený oknem, aniž by ho zobrazila: zadejte název, pak dva protilehlé rohy. Pohled uložený oknem si neuchová USS a pohled stejného názvu nahradí bez dotazu. Enter nebo chybná odpověď u rohu vypíše <Message id="invalidWindowSpecification" /> a okno začne znovu.

### SWiso

Jihozápadní izometrie: dívá se shora od rohu vpředu vlevo a vidí přední stranu, levý bok a horní plochu. USS zůstane beze změny. Je to pohled z ukázky.

### SEiso

Jihovýchodní izometrie: dívá se shora od rohu vpředu vpravo a vidí přední stranu, pravý bok a horní plochu. USS zůstane beze změny.

### NEiso

Severovýchodní izometrie: dívá se shora od rohu vzadu vpravo a vidí zadní stranu, pravý bok a horní plochu. USS zůstane beze změny.

### NWiso

Severozápadní izometrie: dívá se shora od rohu vzadu vlevo a vidí zadní stranu, levý bok a horní plochu. USS zůstane beze změny.

## Missing

<Keyword id="sEttings" />: pozadí pohledu, snímek hladin, kategorie, živý řez, samostatně nastavený vizuální styl a to, zda si pohled uchová USS (zde vždy). Správce zobrazení, který v AutoCADu otevře příkaz POHLED. Perspektivní pohledy. Když není nic nakreslené, předdefinovaný pohled ponechá zvětšení, zatímco AutoCAD zobrazí meze výkresu. UCSORTHO a UCSBASE jako proměnné: pravoúhlý pohled vždy zarovná USS, od os globálního systému. Zarovnaný USS v seznamu <Keyword command="UCS" id="Previous" /> příkazu <Command id="UCS" />.

## Questions

### Jak v AutoCADu uložit pohled?

Zadejte <Command id="-VIEW" />, pak <Keyword id="Save" /> a název: pohled na obrazovce se uchová i s jeho USS. <Command id="-VIEW" />, <Keyword id="Restore" /> a název ho vrátí. <Keyword id="Window" /> místo toho uloží výřez pohledu určený dvěma rohy.

### Jak v AutoCADu získat izometrický pohled?

Zadejte <Command id="-VIEW" />, pak <Keyword id="SWiso" /> pro jihozápadní izometrii; <Keyword id="SEiso" />, <Keyword id="NEiso" /> a <Keyword id="NWiso" /> dají zbylé tři rohy. Nebo zvolte JZ iso v ovládacím prvku pohledu vlevo nahoře, nebo klikněte na horní roh krychle ViewCube. <Command id="VSCURRENT" /> s možností <Keyword command="VSCURRENT" id="Hidden" /> skryje hrany vzadu.

### Jakým příkazem získat pohled shora?

<Command id="-VIEW" />, pak <Keyword id="Top" />, který také nastaví USS na osy globálního systému. <Command id="PLAN" /> místo toho ukáže shora aktuální USS a ponechá ho beze změny.

### Proč se po pohledu zepředu změnil USS?

Pravoúhlý pohled natočí USS čelem k vám, aby to, co kreslíte, leželo na obrazovce; uložený pohled obnoví USS, se kterým byl uložen. <Command id="UCS" /> a Enter se vrátí ke globálnímu systému; <Command id="U" /> vrátí pohled spolu s jeho USS.

### Kde je Správce zobrazení?

POHLED spustí <Command id="-VIEW" /> v příkazovém řádku: Správce zobrazení zde není, ale pojmenované pohledy ano: <Keyword id="Save" />, <Keyword id="Restore" />, <Keyword id="Window" />, <Keyword id="Delete" /> a <Keyword id="?" /> pro jejich výpis.
