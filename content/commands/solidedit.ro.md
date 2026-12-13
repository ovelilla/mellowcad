---
title: "Comanda SOLIDEDIT în AutoCAD: editarea solidelor 3D"
metaTitle: "SOLIDEDIT în AutoCAD: fețele solidelor 3D"
description: "Cum editează comanda SOLIDEDIT din AutoCAD fețele unui solid 3D: Extrude, Move, Rotate, Offset, Taper, Delete și Copy. Încercați-o gratuit în browser."
figure: "Fața de sus a unui paralelipiped extrudată 15 în sus cu o înclinare de 15 grade prin SOLIDEDIT: un trunchi de piramidă pe paralelipiped, văzut dinspre sud-est."
sourceHash: "775cdc271d4f"
---

Comanda SOLIDEDIT (editare solide) editează un solid 3D prin fețele lui. Spune dacă fiecare editare este verificată, apoi întreabă ce să editeze: <Keyword id="Face" />, apoi opțiunea pentru fețe, apoi fețele, apoi ce îi trebuie opțiunii. Fiecare editare se face imediat, iar opțiunile pentru fețe sunt cerute din nou, așa că o singură rulare poate face mai multe editări; <Keyword id="eXit" /> sau Enter iese din opțiunile pentru fețe, apoi din comandă. Fețele vecine urmează fața editată: mutați fața de sus a unui paralelipiped în sus, iar laturile lui cresc până o întâlnesc.

Solidul își păstrează stratul și proprietățile, dar pierde ce l-a creat: un paralelipiped nu mai este un paralelipiped. Toată rularea este un singur pas de anulare, iar opțiunea ei <Keyword id="Undo" /> anulează editările una câte una în interiorul ei. Enter la solicitarea `Command:` o rulează din nou de la prima întrebare. Butonul pentru fețe din panoul „Editare solide” rulează direct fiecare opțiune pentru fețe. 3D-ul din MellowCAD înseamnă doar solide 3D, încă parțiale.

## Options

### Face

Opțiunile pentru fețe. Fiecare cere fețe, până la Enter: un clic sau un punct tastat ia fața cea mai apropiată de dumneavoastră de sub el sau cele două fețe ale unei muchii aflate acolo, iar o față deja luată o dă pe cea din spatele ei. Odată ce o față este luată, <Keyword id="ALL" /> ia toate fețele solidului ei; <Keyword id="Remove" /> scoate în schimb fețe din set, iar <Keyword id="Undo" /> anulează ultima indicare. O indicare pe nimic afișează <Message id="noSolidsDetected" />. Doar fețele unui singur solid.

### Extrude

Cere o înălțime și un unghi de înclinare: fiecare față crește într-o prismă, adăugată la solid sau, cu o înălțime negativă, scoasă din el, care se îngustează pe măsură ce urcă la un unghi pozitiv. Enter la înălțime ia ultima înălțime folosită de primitive sau de <Command id="EXTRUDE" />.

### Move

Cere un punct de bază și un al doilea punct: o față plană se mută cu cât măsoară acea distanță de-a lungul normalei ei, iar fețele vecine o urmează. Enter la al doilea punct ia punctul de bază ca deplasare.

### Rotate

Cere o axă, prin două puncte sau de-a lungul axei <Keyword id="Xaxis" />, <Keyword id="Yaxis" /> sau <Keyword id="Zaxis" /> a UCS-ului ori perpendiculară pe ecran cu <Keyword id="View" />, apoi un unghi: fața se rotește în jurul ei după regula mâinii drepte.

### Offset

Cere o distanță: fața se mută spre exterior de-a lungul normalei ei sau spre interior cu una negativă, iar fețele vecine o urmează, inclusiv fețele rotunde, în jurul axei lor. O decalare spre interior cât jumătate din cea mai mare latură a paralelipipedului care cuprinde solidul este refuzată, iar comanda spune cât de departe poate merge.

### Taper

Cere un punct de bază, un punct de-a lungul axei de înclinare și un unghi: fața se înclină în jurul locului unde întâlnește planul prin punctul de bază, iar un unghi pozitiv o înclină spre interior de-a lungul axei.

### Delete

Înlătură peretele unei găuri, închizând gaura, sau fâșia unei racordări ori a unei teșiri, redând muchia pe care a înlocuit-o.

### Copy

Creează o regiune din fiecare față plană, unde se află sau mutată prin două puncte, pe stratul curent și cu proprietățile curente.

### Undo

La opțiunile pentru fețe, anulează ultima editare din această rulare; când nu mai rămâne niciuna, <Message id="commandCompletelyUndone" />.

### eXit

Iese din opțiunile pentru fețe la prima întrebare, iar ieșirea din acea întrebare încheie comanda; Enter face la fel.

## Missing

<Keyword id="Edge" /> și <Keyword id="Body" />, precum și <Keyword id="coLor" /> și <Keyword id="mAterial" /> pentru fețe, care sunt oferite și refuzate, la fel ca <Keyword id="Path" /> de la <Keyword id="Extrude" />, axa după obiect și unghiul <Keyword id="Reference" /> de la <Keyword id="Rotate" />. Fereastra de intersectare, gardul și CPolygon pentru selectarea fețelor. Mutarea, rotirea, înclinarea sau copierea unei fețe curbe, decalarea uneia printre alte fețe vecine, ștergerea uneia care nu este peretele unei găuri sau o fâșie și o editare care schimbă forma solidului atât de mult încât o față o consumă pe alta. Editările de lângă o față extrudată cu înclinare. O decalare prea mare spre exterior ca să poată fi făcută, pe care AutoCAD o abandonează fără niciun mesaj, iar MellowCAD o face. O previzualizare cât timp dați o distanță sau un unghi.

## Questions

### Cum editez un solid 3D în AutoCAD?

Rulați SOLIDEDIT, alegeți <Keyword id="Face" />, apoi ce să facă: <Keyword id="Extrude" /> sau <Keyword id="Move" /> pe o față ca să faceți solidul mai înalt, <Keyword id="Delete" /> ca să umpleți o gaură, <Keyword id="Taper" /> ca să înclinați o latură. Indicați fețele, apăsați Enter și răspundeți la solicitările opțiunii. Pentru o împingere sau o tragere rapidă, <Command id="PRESSPULL" /> trage și ea o față.

### Cum extrudez o față a unui solid 3D?

SOLIDEDIT, <Keyword id="Face" />, <Keyword id="Extrude" />, indicați fața și apăsați Enter, apoi înălțimea și unghiul de înclinare: valorile `15` și `15` din sesiune ridică un trunchi de piramidă pe fața de sus a unui paralelipiped.

### Cum elimin o gaură dintr-un solid în AutoCAD?

SOLIDEDIT, <Keyword id="Face" />, <Keyword id="Delete" />, indicați peretele găurii și apăsați Enter: gaura este umplută. La fel se înlătură o racordare sau o teșire.

### Care este diferența dintre SOLIDEDIT și PRESSPULL?

<Command id="PRESSPULL" /> mută o față prin tragere sau cu o distanță, perpendicular pe ea însăși. SOLIDEDIT face asta și mai mult: înclină, rotește, decalează, șterge și copiază fețe, mai multe deodată.
