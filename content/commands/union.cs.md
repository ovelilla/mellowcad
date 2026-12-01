---
title: "Příkaz SJEDNOCENÍ (UNION) v AutoCADu"
description: "Jak v AutoCADu sjednotit 3D tělesa nebo oblasti v jedné rovině příkazem SJEDNOCENÍ (UNION, zkratka SJE), co přeskočí a proč chce dva objekty."
figure: "Dva kvádry, které se překrývají, sjednocené příkazem SJEDNOCENÍ do jednoho tělesa: pohled od jihovýchodu, se skrytými čarami odstraněnými."
sourceHash: "964f18c5a9ad"
---

Příkaz SJEDNOCENÍ (UNION) spojí dvě nebo více 3D těles do jednoho tělesa, nebo dvě nebo více oblastí ležících v jedné rovině do jedné oblasti: společná část se počítá jednou a hrany uvnitř zmizí. Ptá se na libovolný počet objektů a Enter je sjednotí. Jako v AutoCADu 2027 se sada vybraná předem zahodí a příkaz se zeptá znovu, a co není těleso ani oblast, se přeskočí. Tělesa a oblasti se sjednocují zvlášť: všechna tělesa do jednoho, oblasti rovinu po rovině.

Objekt vybraný jako první se stane výsledkem, se svou hladinou a barvou, a ostatní se vymažou; při výběru oknem, křížovým oknem nebo možností VŠE je to nejnovější z nich. Výsledek je složené těleso: už to není kvádr ani válec a nemá historii (<Command id="LIST" /> u něj uvede `Historie = Žádný`), a když je vybrané, ukáže jeden uzel, který ho posouvá celé. Tělesa, která se nedotýkají, se stanou jedním objektem o dvou částech. Celý příkaz je jeden krok, který lze vrátit zpět. 3D v MellowCAD je zatím částečné: tělesa existují, povrchy a sítě ne.

## Missing

Povrchy, které zde nejsou. Případy setkání těles, které MellowCAD zatím neumí spočítat, ačkoli AutoCAD s nimi operaci provede: dvě zakřivené plochy, které nejprve splývají a pak se rozcházejí, pokud nejsou obě bočními plochami vytažených křivek spline; dvě takové boční plochy, které k sobě přiléhají podél úseku, jenž sdílejí; a dvě vytažené křivky spline se stejnými koncovými body, které se mezi těmito body kříží. Ty se odmítnou a tělesa zůstanou beze změny; stejně tak velmi tenký pásek mezi řezem a hranou. Válec ležící podél plochy kvádru se sjednotí do správného objemu, ale s jednou hranou a jednou plochou méně než v AutoCADu. Historie těles se neuchovává (SOLIDHIST, SHOWHISTORY).

## Questions

### Jak se jmenuje příkaz SJEDNOCENÍ anglicky?

UNION. V české verzi AutoCADu zadejte `SJEDNOCENÍ` nebo zkratku `SJE` a stiskněte Enter nebo mezerník; zkratka `UNI` z anglické verze v české nefunguje. `_UNION` funguje v AutoCADu v každém jazyce.

### Proč příkaz SJEDNOCENÍ nefunguje?

Potřebuje dvě tělesa nebo dvě oblasti ve stejné rovině: s menším počtem vypíše <Message id="booleanNeedsTwo" /> a nic nezmění. Úsečky, oblouky a křivky nejsou oblasti, ani uzavřené: nejprve z nich vytvořte oblasti příkazem <Command id="REGION" />. Objekty vybrané před příkazem SJEDNOCENÍ se zahodí, jako v AutoCADu 2027: vyberte je ve výzvě příkazu. Když oznámí, že jedna booleovská operace selhala, tělesa se stýkají způsobem, který MellowCAD zatím neumí spočítat, a zůstanou beze změny.

### Jak vrátit příkaz SJEDNOCENÍ?

<Command id="U" /> nebo Ctrl+Z hned po něm: celý příkaz se vrátí v jednom kroku a objekty budou jako předtím. Později už není co rozdělit, protože sjednocené těleso si o svých částech nic nepamatuje. Opačnou operací je <Command id="SUBTRACT" />, která tělesa odečítá, místo aby je přidávala.

### Jak v AutoCADu sjednotit oblasti?

Z každého uzavřeného tvaru vytvořte oblast příkazem <Command id="REGION" /> a pak je sjednoťte příkazem SJEDNOCENÍ: oblasti každé roviny se stanou jednou oblastí a jejich společné strany splynou. Tvary, které se uzavírají kolem prázdného místa, zanechají otvor, a oddělené oblasti se stanou jednou oblastí z oddělených částí. Oblast, která je ve své rovině sama, zůstane beze změny.
