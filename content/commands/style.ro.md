---
title: "Comanda STYLE în AutoCAD: stiluri de text"
metaTitle: "STYLE (ST) în AutoCAD: stil de text"
description: "Comanda STYLE (ST) din AutoCAD și stilurile de text: nou, redenumire, ștergere, curent, înălțime fixă, efectul asupra TEXT și MTEXT. Încercați-o gratuit."
figure: "O plăcuță: STYLE, apoi TEXT, a cărui opțiune Style ? listează stilul desenului, Standard în Arial, și numele plăcuței scris cu el."
sourceHash: "dc2db204a8ac"
---

Comanda STYLE gestionează stilurile de text ale desenului: cu ce este scris un text. Fiecare text, text multilinie și atribut are un stil, iar cele noi primesc stilul curent, Standard într-un desen nou. STYLE deschide caseta de dialog „Stil de text”, ca în AutoCAD. O selecție făcută înainte de comandă este abandonată, cum o abandonează caseta de dialog, iar tastată cu apostrof în interiorul altei comenzi, `'STYLE`, se deschide fără a încheia acea comandă, care continuă după ce caseta se închide.

Caseta de dialog numește stilul curent și listează stilurile, pe toate sau doar pe cele folosite. „Nou…” cere un nume, propunând `style1`, `style2`… primul liber, și face o copie a stilului selectat, care devine curent. „Setare ca curent” face curent stilul selectat; F2 îi editează numele, iar un nume deja folosit, cu orice combinație de majuscule și minuscule, este refuzat, cum îl refuză AutoCAD. „Ștergere” elimină un stil, dar niciodată Standard, stilul curent sau unul folosit. „Înălțime” dă stilului o înălțime fixă, aplicată cu „Aplicați”: 0, valoarea implicită, o lasă liberă, așa că <Command id="TEXT" /> cere înălțimea de fiecare dată; cu o înălțime stabilită, TEXT nu o mai cere. „Anulați” renunță la o înălțime neaplicată și devine „Închideți” de îndată ce s-a schimbat ceva. Tot ce se face în caseta de dialog este un singur pas, anulat de <Command id="U" />. Cu texte selectate, rândul „Stil” al paletei „Proprietăți” le dă alt stil, într-un singur pas.

## Missing

Previzualizarea din caseta de dialog. Fontul, stilul fontului și fontul mare (big font), factorul de lățime, unghiul de înclinare și efectele Upside down, Backwards și Vertical: fiecare stil este desenat în Arial, drept, cu lățimea 1. Stilurile adnotative și stilul Annotative pe care un desen nou din AutoCAD îl are lângă Standard. `-STYLE`, care cere totul în linia de comandă.

## Questions

### Care este aliasul comenzii STYLE în AutoCAD?

`ST`, apoi Enter sau tasta Spațiu; și `DDSTYLE`. `_STYLE` funcționează în orice limbă a AutoCAD-ului.

### Cum schimb stilul de text în AutoCAD?

Pentru textul nou, faceți stilul curent cu „Setare ca curent” în caseta de dialog deschisă de STYLE sau cu opțiunea <Keyword command="TEXT" id="Style" /> a comenzii <Command id="TEXT" />. Pentru textul deja scris, selectați-l și alegeți stilul în rândul „Stil” al paletei „Proprietăți”. Lista „Stil de text” de pe panglică („Adnotare” › „Text” și extensia panoului „Pornire” › „Adnotare”) le face pe amândouă: cu text selectat îi schimbă stilul, fără nimic selectat face stilul curent.

### Cum schimb fontul unui stil de text?

În AutoCAD, în câmpul „Nume font” al casetei de dialog „Stil de text”. Aici încă nu: fiecare stil este desenat în Arial, iar stilurile diferă doar prin nume și înălțime.

### De ce TEXT nu cere înălțimea?

Stilul curent are o înălțime proprie. Setați-i înălțimea la 0 în caseta de dialog „Stil de text”, apoi „Aplicați”, iar <Command id="TEXT" /> cere din nou înălțimea, propunând-o pe ultima folosită.
