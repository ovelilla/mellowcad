---
title: "Comanda -OSNAP în AutoCAD: fixare pe obiect"
metaTitle: "OSNAP în AutoCAD: fixarea pe obiect și F3"
description: "Cum funcționează fixarea pe obiect în AutoCAD: -OSNAP (-OS) setează modurile permanente, F3 o activează, iar END sau MID impun unul. Încercați-o gratuit."
figure: "-OSNAP setează Mijloc și Centru ca fixări permanente; apoi LINE merge de la mijlocul unei laturi la centrul cercului, iar latura de sus își arată marcajul de Mijloc."
sourceHash: "627cd26c12df"
---

Fixarea pe obiect plasează un clic exact pe un punct al unui obiect: un capăt, un mijloc, un centru. Cu fixarea pe obiect activată, cursorul aproape de un astfel de punct îi arată marcajul, în verde, și numele într-un sfat ecran; un clic cade atunci pe acel punct, nu acolo unde este cursorul. Fixările permanente sunt modurile care lucrează la fiecare solicitare a unui punct: la început Capăt, Centru, Punct de intersecție și Prelungire, ca în AutoCAD. F3 activează și dezactivează fixarea pe obiect, scriind `<Osnap on>` sau `<Osnap off>`, la fel ca butonul „Fixare pe obiect” din bara de stare, al cărui meniu are o casetă de selectare pentru fiecare mod. Cu mai multe puncte de fixare sub cursor, câștigă cel mai apropiat, iar Tab trece prin celelalte. Modul ortogonal, urmărirea polară și fixarea la grilă nu deplasează niciodată un punct fixat.

Comanda -OSNAP setează fixările permanente de la linia de comandă. Afișează modurile active acum, apoi cere o listă de moduri: fiecare prin majusculele sale, separate prin virgulă, ca `END,MID,CEN`, sau `_END,_MID` în orice limbă a AutoCAD-ului. Lista înlocuiește setul permanent și activează fixarea pe obiect; <Keyword id="NONe" />, <Keyword id="OFF" /> sau doar Enter îl golește. Un mod pe care nu îl cunoaște primește <Message id="invalidOsnapModes" />, iar întrebarea se repetă. Tastată cu apostrof, `'-OSNAP`, funcționează în interiorul altei comenzi. Fixările permanente rămân până la reîncărcarea paginii, apoi revin la cele patru ale AutoCAD-ului: ca în AutoCAD, desenul nu le păstrează.

Pentru un singur punct, ignorați-le: tastați majusculele unui mod la solicitarea unui punct, `MID` sau `_MID`, sau țineți apăsat Shift și faceți clic dreapta pentru a-l alege dintr-un meniu. Se caută doar acea fixare, oricare ar fi cele permanente, și doar pentru acel punct; dacă nu găsește nimic, refuză punctul și întreabă din nou. Tastat prin majusculele sale, <Keyword id="NONe" /> dezactivează fixarea pentru un punct. Același meniu oferă <Command id="FROM" />: un punct de bază, apoi o deplasare față de el, astfel încât `@10,0` este la 10 unități în dreapta lui.

## Options

### ENDpoint

Cel mai apropiat capăt al unei linii, al unui arc, al unui segment de polilinie, al unui arc de elipsă sau al unei curbe spline: colțurile unui dreptunghi, vârfurile unui poligon. Marcajul său este un pătrat.

### MIDpoint

Mijlocul unei linii, al unui arc, al unui segment de polilinie, al unui arc de elipsă sau al unei curbe spline. Un triunghi.

### CENter

Centrul unui cerc, al unui arc sau al unui arc de polilinie. Treceți cursorul peste curba însăși: în centru nu există nimic de prins. Un cerc.

### NODe

Un obiect punct, cele pe care le creează <Command id="POINT" />, <Command id="DIVIDE" /> și <Command id="MEASURE" />, oricare ar fi forma pe care le-o dă <Command id="PTYPE" />. La început nu este printre fixările permanente. Un cerc cu o cruce.

### QUAdrant

Punctele unui cerc sau ale unui arc la 0°, 90°, 180° și 270°, de-a lungul axelor X și Y ale UCS-ului, și capetele axelor unei elipse. Un romb.

### INTersection

Acolo unde două obiecte se intersectează, sau unde o traiectorie de urmărire polară intersectează un obiect. O cruce.

### EXTension

Dincolo de capătul unei linii, al unui arc sau al unui segment drept de polilinie: treceți cursorul peste capăt, apoi îndepărtați-vă de-a lungul direcției obiectului. De la capăt apare o traiectorie întreruptă, iar o distanță tastată se măsoară pe ea. Un plus.

### INSertion

Punctul de care atârnă un text, o definiție de atribut sau o referință de bloc.

### PERpendicular

Piciorul perpendicularei din ultimul punct pe o linie, și dincolo de capetele ei, pe un cerc, un arc sau un segment de polilinie. La primul punct al comenzii <Command id="LINE" /> așteaptă punctul următor: linia pleacă perpendicular pe obiect. Un unghi drept.

### TANgent

Punctul unui cerc sau al unui arc în care o linie din ultimul punct îl atinge. La primul punct al comenzii <Command id="LINE" /> așteaptă punctul următor: linia pleacă tangentă la curbă. Un cerc cu o bară.

### NEArest

Punctul unui obiect cel mai apropiat de cursor. O clepsidră.

### APParent

Punct de intersecție aparentă: acolo unde două obiecte se intersectează în vedere, deși sunt la înălțimi diferite; acolo unde se întâlnesc cu adevărat, este punctul lor de intersecție.

### PARallel

Țineți cursorul o clipă deasupra unei linii, apoi deplasați-vă pe direcția ei din ultimul punct: o traiectorie paralelă cu linia reține punctul următor.

### NONe

Nicio fixare permanentă: fixarea pe obiect nu găsește nimic până când nu se setează din nou un mod.

### OFF

La fel ca <Keyword id="NONe" />: setul permanent este golit.

## Missing

Caseta de dialog Drafting Settings pe care OSNAP și OS o deschid în AutoCAD: aici sunt comenzi necunoscute, iar modurile se setează din meniul barei de stare. Centru geometric, ca mod și în meniuri. Nod pe punctele de definiție ale unei cote și pe originea textului ei: aici găsește doar obiecte punct. Mid Between 2 Points, punctul de urmărire temporar și tastele ținute apăsate pentru fixarea unui singur punct (Shift + A, Shift + Q…). Punct de intersecție, Perpendiculară și Tangentă pe elipse, Perpendiculară și Tangentă pe curbe spline, și Prelungire de la capătul unui arc de polilinie, sau cu distanța și unghiul ei în sfatul ecran. O Perpendiculară sau o Tangentă care așteaptă celălalt punct la începutul altei comenzi decât <Command id="LINE" /> și <Command id="CIRCLE" />. Setările zonei de captură și ale marcajelor, APERTURE și AUTOSNAP.

## Questions

### Ce este comanda OSNAP în AutoCAD?

În AutoCAD, OSNAP (`OS`) deschide caseta de dialog Drafting Settings la fila Object Snap, pentru a alege fixările permanente. MellowCAD nu are o astfel de casetă: tastați `-OSNAP` sau `-OS` și o listă de moduri, sau bifați-le în meniul butonului „Fixare pe obiect” din bara de stare.

### Care este tasta pentru fixarea pe obiect?

F3 activează și dezactivează fixarea pe obiect, ca în AutoCAD; butonul „Fixare pe obiect” din bara de stare face același lucru. Shift + clic dreapta la solicitarea unui punct deschide meniul fixărilor pentru un singur punct.

### De ce nu funcționează fixarea pe obiect?

Poate că F3 a dezactivat-o: butonul ei din bara de stare o arată. Sau modul nu este permanent: setați-l cu `-OSNAP` sau din meniul butonului. Cursorul trebuie să ajungă la circa 10 pixeli de punct, iar pentru un centru, deasupra cercului sau a arcului însuși. Fixările funcționează doar cât timp o comandă cere un punct.

### Cum fixez pe un punct o singură dată?

La solicitarea punctului, tastați majusculele modului, de exemplu `END` sau `TAN`, sau alegeți-l din meniul de la Shift + clic dreapta. Funcționează doar pentru acel punct, fie că modul este permanent, fie că nu.

### Se păstrează setările fixării pe obiect?

Până la reîncărcarea paginii; apoi sunt din nou Capăt, Centru, Punct de intersecție și Prelungire. Nici AutoCAD nu le păstrează în desen.
