---
title: "Comanda VSCURRENT în AutoCAD: stiluri vizuale"
metaTitle: "VSCURRENT (VS) în AutoCAD: stiluri vizuale"
description: "Cum setează comanda VSCURRENT (VS) din AutoCAD stilul vizual: 2D Wireframe, Hidden, Conceptual și revenirea la 2D. Încercați-o gratuit în browser."
figure: "Un bloc străbătut de o gaură, văzut dinspre sud-est: VSCURRENT Conceptual îi umbrește fețele și îi desenează muchiile peste ele."
sourceHash: "b80e2e3ce960"
---

Comanda VSCURRENT setează stilul vizual: cum desenează vederea solidele 3D. Cere un stil, propunându-l pe cel curent ca valoare implicită, iar Enter îl păstrează. <Keyword id="2dwireframe" /> desenează toate muchiile, și pe cele din spate; <Keyword id="Hidden" /> ascunde ce ascund fețele; <Keyword id="Conceptual" /> colorează fețele, umbrite. Stilul aparține vederii și se salvează cu desenul, iar fiecare rulare este un singur pas de anulare. Nu poate fi folosită în interiorul altei comenzi.

Ce nu este solid — linii, cercuri, regiuni, text — se desenează ca în Structură de fire 2D oricare ar fi stilul, în culorile proprii. În Ascuns și Conceptual, un clic selectează solidul a cărui față este cea mai apropiată de dumneavoastră sub cursor, niciodată unul aflat în spatele unei fețe care îl ascunde, iar fixarea pe obiect găsește în continuare toate muchiile. Un solid de pe un strat blocat își desenează muchiile mai estompat. Partea 3D a MellowCAD înseamnă doar solide și este încă parțială.

## Options

### 2dwireframe

Toate muchiile tuturor solidelor, inclusiv cele din spate, cu liniile care le arată fețele curbe; valoarea implicită într-un desen nou. La revenirea la el dintr-un alt stil, VSCURRENT spune <Message id="regeneratingModel" />.

### Hidden

Muchiile fiecărui solid și contururile fețelor lui curbe, acolo unde nicio față a vreunui solid nu le ascunde, în culoarea obiectului: un solid aflat în spatele altuia este ascuns de acesta. Liniile care arată o față curbă în Structură de fire 2D nu se desenează.

### Conceptual

Fețele îndreptate spre dumneavoastră colorate în culoarea obiectului, bătând în albastru rece pe partea dinspre care nu vine lumina, care urmează punctul de vedere, iar muchiile din Ascuns desenate peste ele într-o singură culoare, oricare ar fi a obiectului. Aici și în Ascuns, un cilindru sau un con văzut în plan își arată doar cercul, ca în AutoCAD.

## Missing

Celelalte stiluri ale AutoCAD-ului — Wireframe, Realistic, Shaded, Shaded with edges, Shades of Gray, Sketchy și X-ray — și denumirea unui stil sau listarea lor cu `?`: solicitarea listează doar cele trei stiluri implementate și refuză orice alt răspuns.

## Questions

### Cum schimb stilul vizual în AutoCAD?

Rulați VSCURRENT (sau `VS`) și alegeți stilul: <Keyword id="Hidden" /> ca să ascundeți muchiile din spate, <Keyword id="Conceptual" /> ca să umbriți fețele. Schimbă doar vederea, nu și obiectele. Fără să tastați, alegeți-l în eticheta din stânga sus a desenului care numește stilul curent.

### Cum revin la Structură de fire 2D?

Rulați VSCURRENT și alegeți <Keyword id="2dwireframe" />, cu litera `2`.

### Care este diferența dintre Ascuns și Conceptual?

Amândouă ascund ce ascund fețele. Ascuns desenează doar muchii, pe fundal, ca un desen în linii; Conceptual colorează și fețele, umbrite de lumină, cu aceleași muchii deasupra.

### De ce văd încă linii prin solidul meu?

Nu fac parte dintr-un solid. Liniile, cercurile și regiunile se desenează ca în Structură de fire 2D în orice stil, așa că o linie din spatele unui paralelipiped se vede în continuare. În <Keyword id="2dwireframe" />, se văd și muchiile din spate ale solidului: alegeți <Keyword id="Hidden" />.
