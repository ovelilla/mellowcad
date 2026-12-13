---
title: "Comanda TEXT în AutoCAD: text pe o singură linie"
metaTitle: "TEXT (DT) în AutoCAD: text pe o singură linie"
description: "Cum funcționează comanda TEXT (DT) din AutoCAD: punct de început, înălțime, rotire, Justify și Style, un obiect pe linie. Încercați-o gratuit în browser."
figure: "Două linii de text pe o singură linie centrate într-un chenar, cu alinierea mijloc-centru: fiecare linie este un obiect separat."
sourceHash: "7ff166aadef6"
---

Comanda TEXT scrie text pe o singură linie. Dați un punct de început, o înălțime și un unghi de rotire, apoi tastați o linie și apăsați Enter: linia devine un obiect separat, iar următoarea începe cu un rând mai jos. O linie goală încheie comanda. Un clic în altă parte înainte de asta începe liniile următoare în acel punct, iar Esc păstrează liniile deja introduse și renunță la cea care se tastează. Pentru un paragraf care se încadrează într-o lățime, ca un singur obiect, folosiți <Command id="MTEXT" />.

Primul rând afișat de comandă spune stilul, înălțimea și alinierea curente. Înălțimea este cea pe care o împarte cu <Command id="MTEXT" /> și <Command id="ATTDEF" />, păstrată în desen, iar următoarea comandă TEXT o propune ca valoare implicită; un stil cu înălțime proprie sare peste solicitarea înălțimii. Enter la punctul de început continuă sub ultima linie scrisă de TEXT, fără a mai cere înălțimea sau unghiul. U anulează toată rularea.

## Options

### Justify

Întreabă de unde atârnă textul față de punctul lui: <Keyword id="Left" /> (valoarea implicită), <Keyword id="Center" />, <Keyword id="Right" />, <Keyword id="Middle" /> sau unul din nouă puncte, sus, mijloc și jos combinate cu stânga, centru și dreapta, cum le listează solicitarea. Solicitarea punctului de început cere apoi punctul numit de aliniere: pentru mijloc-centru, punctul din mijloc. Ca în AutoCAD, cele nouă sunt acceptate și nelistate la prima solicitare, așa că literele lui mijloc-centru tastate acolo cer direct punctul din mijloc. Alinierea se păstrează în desen pentru următoarea comandă TEXT.

### Style

Cere numele stilului de text care devine curent, Enter păstrându-l pe cel existent. <Keyword id="?" /> listează stilurile desenului; un nume pe care desenul nu îl are este refuzat și cerut din nou. Stilurile se creează în caseta de dialog „Stil de text”, deschisă de <Command id="STYLE" />.

## Missing

Alinierile Align și Fit. <Keyword id="?" /> din Style listează toate stilurile deodată, fără să întrebe care și fără pauză pagină cu pagină. Textul se tastează în caseta introducerii dinamice, nu cu un cursor de text pe desen, iar conținutul lui nu poate fi retastat în paleta „Proprietăți”, căreia îi lipsesc și rândurile Annotative, Width factor, Obliquing, Upside down și Backward. Un clic în interiorul chenarului unui text îl selectează chiar și în afara literelor, acolo unde AutoCAD nu selectează nimic.

## Questions

### Care este aliasul comenzii TEXT în AutoCAD?

`DT`, apoi Enter sau tasta Spațiu; merg și `DTEXT` și `TEXT`, iar `_TEXT` în orice limbă a AutoCAD-ului. `T` nu este al comenzii TEXT: pornește <Command id="MTEXT" />, textul multilinie.

### Cum aliniez textul în AutoCAD?

Alegeți <Keyword id="Justify" /> la prima solicitare sau tastați acolo literele alinierii, apoi dați punctul pe care îl numește: mijloc-centru pune mijlocul fiecărei linii pe punctul ei, cum stă o etichetă în mijlocul unui chenar. Ca textul să meargă de-a lungul unei linii înclinate, tastați unghiul ei la solicitarea rotirii.

### Care este diferența dintre TEXT și MTEXT?

TEXT face un obiect pe fiecare linie, fiecare mutat, editat și aliniat separat, și nu trece niciodată la rând nou singur. <Command id="MTEXT" /> face un singur obiect din paragrafe care se încadrează în lățimea unui chenar, aliniat ca întreg. Amândouă împart înălțimea textului și stilurile de text.

### Cum editez un text în AutoCAD?

Faceți dublu clic pe el: <Command id="TEXTEDIT" /> îl deschide pentru retastare, apoi cere următorul text de editat până apăsați Esc. Înălțimea și rotirea lui sunt rânduri ale paletei „Proprietăți”, iar manipulatoarele lui îl mută.
