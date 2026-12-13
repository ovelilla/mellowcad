---
title: "Comanda SECTION în AutoCAD: secțiune prin solide 3D"
metaTitle: "SECTION (SEC) în AutoCAD: secțiune 3D"
description: "Cum creează comanda SECTION (SEC) din AutoCAD o regiune acolo unde un plan taie solide 3D: 3points, Object, Zaxis, View, XY, YZ, ZX. Încercați-o gratuit."
figure: "Un bloc cu o gaură străpunsă, tăiat de planul ZX prin centrul găurii: SECTION creează profilul, mutat în față, două dreptunghiuri cu golul găurii între ele."
sourceHash: "145e1e254bd2"
---

Comanda SECTION (secțiune) creează o secțiune transversală prin solide 3D: o regiune acolo unde un plan taie fiecare solid, iar solidele rămân cum erau. Cere solidele, până la Enter: ca în AutoCAD 2027, un set selectat înaintea ei este abandonat și cerut din nou, ce nu este solid este ignorat, iar un set fără niciun solid afișează <Message id="noSolidsSelected" />. Apoi planul: implicit dați trei puncte pe el, iar opțiunile îl dau în alt mod, ca la <Command id="SLICE" />.

Fiecare solid pe care îl taie planul primește regiunea lui, aflată în plan: un bloc cu o gaură străpunsă dă conturul cu golul găurii, un cilindru tăiat de-a lungul axei lui un dreptunghi. Un plan pe una dintre fețele unui solid dă acea față. Pentru unul pe care planul îl ratează, afișează <Message id="sectionMissedOne" />. Regiunile primesc stratul și proprietățile curente, nu pe ale solidului; <Command id="MOVE" /> scoate una afară ca s-o vedeți, <Command id="AREA" /> și <Command id="MASSPROP" /> o măsoară, iar <Command id="EXTRUDE" /> o transformă într-un solid. Toată comanda este un singur pas de anulare. 3D-ul din MellowCAD înseamnă doar solide 3D, încă parțiale.

## Options

### Object

Ia planul unui obiect pe care îl indicați: un cerc, o elipsă, un arc, o curbă spline 2D sau o polilinie 2D.

### Zaxis

Cere un punct pe plan, apoi un punct pe axa lui Z, dreapta perpendiculară pe el.

### View

Planul paralel cu ecranul, printr-un punct pe care îl dați.

### XY

Planul XY al UCS-ului, printr-un punct pe care îl dați: un punct la o anumită înălțime face acolo o secțiune orizontală. Enter ia originea UCS-ului.

### YZ

Planul YZ al UCS-ului, printr-un punct pe care îl dați; Enter ia originea UCS-ului.

### ZX

Planul ZX al UCS-ului, printr-un punct pe care îl dați; Enter ia originea UCS-ului. Secțiunea din sesiune este acest plan prin centrul găurii.

### 3points

Trei puncte pe plan, care se poate apoi înclina în orice fel. Este valoarea implicită a primei solicitări, așa că un punct dat acolo este primul dintre cele trei.

## Missing

Suprafețele și plasele, pe care MellowCAD nu le are. O polilinie 3D plană ca obiect al planului, pe care AutoCAD o acceptă. Tăieturile pe care <Command id="SLICE" /> nu le poate calcula încă, la care spune că o operație booleană a eșuat. SECTIONPLANE și secționarea dinamică, pe care panglica AutoCAD-ului le oferă în locul comenzii SECTION: aici SECTION se tastează.

## Questions

### Cum fac o secțiune printr-un solid 3D în AutoCAD?

Rulați SECTION, selectați solidul și apăsați Enter, apoi dați planul: <Keyword id="ZX" /> și un punct prin mijloc îl taie din față în spate, <Keyword id="XY" /> și un punct la o anumită înălțime îl taie orizontal. Regiunea se află în interiorul solidului: mutați-o afară cu <Command id="MOVE" /> ca s-o vedeți.

### Care este diferența dintre SECTION și SLICE?

<Command id="SLICE" /> taie solidul în două și păstrează o parte sau pe amândouă. SECTION lasă solidul întreg și desenează o regiune acolo unde planul îl taie.

### Care este aliasul comenzii SECTION în AutoCAD?

`SEC`, apoi Enter sau tasta Spațiu.

### De ce spune SECTION că planul nu intersectează solidul?

Planul îl ratează: verificați cum l-ați dat. <Keyword id="XY" />, <Keyword id="YZ" /> și <Keyword id="ZX" /> sunt planele UCS-ului, așa că un punct la înălțimea sau pe partea greșită pune planul în afara solidului.
