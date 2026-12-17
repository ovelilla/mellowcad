---
title: "Příkaz ZAOBLIHRANU (FILLETEDGE) v AutoCADu"
description: "Jak v AutoCADu zaoblit hrany 3D tělesa příkazem ZAOBLIHRANU (FILLETEDGE): hrany, řetěz, smyčka, poloměr a šipkový uzel. Vyzkoušejte zdarma online."
figure: "Kvádr viděný od jihovýchodu: ZAOBLIHRANU s poloměrem 8 zaoblí jeho dvě svislé hrany vpravo."
sourceHash: "339454c64b04"
---

Příkaz ZAOBLIHRANU (FILLETEDGE) zaoblí hrany 3D tělesa. Uvede aktuální poloměr a pak se ptá na hrany, až do Enter: kliknutí vezme hranu pod kurzorem, zvýrazněnou, když nad ní kurzor přejde, a zadaný bod vezme hranu, která jím prochází. Jak hrany přibývají, kreslí se těleso tak, jak bude vypadat, se zaobleními na místě. Enter hrany spočítá a vyzve vás, abyste znovu stiskli Enter pro potvrzení, nebo změnili poloměr; tento Enter zaoblení vytvoří. Jen hrany jednoho tělesa: hrana jiného vyvolá <Message id="filletMultipleBodies" />, hrana vybraná dvakrát <Message id="edgeAlreadyPicked" />.

Přímá hrana mezi dvěma rovinnými plochami se stane čtvrtinou válce, stejně jako hrana podél zakřivené plochy, například okraj drážky; kruhová hrana otvoru, okraje, krčku na kouli nebo osazení hřídele kusem anuloidu; a každá jiná hrana, například tam, kde se nálitek stýká s válcem nebo šikmá tyč leží na kvádru, pásem, který za sebou zanechá koule valící se podél ní. Zaoblení, která se setkají v rohu, se spojí, tři z nich kusem koule; zaoblení, které končí na zakřivené ploše, například na dřívějším zaoblení jiného poloměru nebo na výřezu napříč okrajem, skončí tam, kde se obě protnou, a zaoblení širší než sousední plocha se převalí přes protější hranu této plochy, i podél oblouku, a plochy za ní ho oříznou tam, kde do něj stoupají, stejně jako v AutoCADu. Poloměr se uloží ve výkresu a příště se nabídne znovu. Těleso si ponechá hladinu a vlastnosti, ale ztratí to, z čeho vzniklo: kvádr už není kvádr. Celý příkaz je jeden krok zpět. MellowCAD umí ve 3D jen 3D tělesa, zatím částečně.

## Options

### Chain

Vezme vybranou hranu a každou hranu k ní tečnou, jednu za druhou: osm kolem horní plochy kvádru, jehož svislé hrany už jsou zaoblené. Když žádná tečná není, vypíše <Message id="noTangentChainEdges" /> a vezme jen vybranou. <Keyword id="Edge" /> se vrátí k jednotlivým hranám.

### Loop

Vezme každou hranu kolem plochy: vyberte jednu hranu a pak <Keyword id="Accept" /> pro zobrazenou smyčku nebo <Keyword id="Next" /> pro smyčku druhé plochy, ke které hrana patří.

### Radius

Zeptá se na poloměr, zadaný nebo jako vzdálenost mezi dvěma body; 0 nebo méně vyvolá <Message id="radiusTooSmall" />. <Keyword id="Expression" /> ho přijme jako vzorec. U výzvy k potvrzení změní poloměr zobrazených zaoblení. Šipkový uzel uprostřed prvního zaoblení ho nastaví tažením: klikněte na něj, posuňte, klikněte; <Keyword id="eXit" /> nebo Esc ho ponechá beze změny.

## Missing

Zaoblení širší než plocha, jejíž protější hrana se šikmo vzdaluje od hrany, které AutoCAD převalí podél této hrany: zde skončí chybou modelování. Totéž platí pro zaoblení, které by ořízla zakřivená plocha za ní, a pro zaoblení, které končí tam, kde se setkávají dvě dřívější zkosení nebo zaoblení. Některé rohy, kde se zaoblení setkávají na hranách s různým sklonem. Šipkový uzel na jiné než první hraně a čára od něj ke kurzoru. Výběr hrany tělesa v příkazu <Command id="FILLET" />, který AutoCAD také umožňuje. Zaoblení kreslené jako síť během výběru a povrchy. Zaoblení podél hrany, kde šikmá rovina řeže kužel, může mít chybný objem, který závisí na tom, kde těleso leží.

## Questions

### Jak v AutoCADu zaoblit hranu 3D tělesa?

Spusťte příkaz ZAOBLIHRANU, zvolte <Keyword id="Radius" /> a zadejte ho, vyberte hrany a pak dvakrát stiskněte Enter: jednou pro ukončení výběru, podruhé pro potvrzení. V ukázce `8` zaoblí dvě hrany kvádru.

### Jak zaoblit všechny hrany plochy?

Zvolte <Keyword id="Loop" /> a vyberte hranu plochy, pak <Keyword id="Accept" />, nebo <Keyword id="Next" />, pokud zobrazená smyčka patří druhé ploše. Pro hrany, které už plynule přecházejí jedna v druhou, jako kolem horní plochy zaobleného kvádru, vezme je všechny možnost <Keyword id="Chain" />.

### Proč příkaz ZAOBLI nefunguje na 3D tělese?

Příkaz <Command id="FILLET" /> v AutoCADu hranu tělesa také zaoblí, ale v MellowCAD zatím ne: použijte příkaz ZAOBLIHRANU a pro zkosení příkaz <Command id="CHAMFEREDGE" />.

### Jak změnit poloměr zaoblení?

Zvolte <Keyword id="Radius" /> před výběrem nebo u výzvy k potvrzení, nebo přetáhněte šipkový uzel uprostřed prvního zaoblení. Poslední poloměr se příště nabídne znovu.
