---
title: "Comanda TEXTEDIT în AutoCAD: editare text"
metaTitle: "TEXTEDIT (ED) în AutoCAD: editare text"
description: "Cum editează comanda TEXTEDIT (ED) din AutoCAD texte, text multilinie și definiții de atribut, unul după altul, cu Undo și Mode. Încercați-o gratuit în browser."
figure: "Cuvântul PALTE, scris greșit pe o plăcuță, selectat cu TEXTEDIT și retastat PLATE, apoi Esc pentru a încheia comanda."
sourceHash: "2d0ed6fe5acc"
---

Comanda TEXTEDIT editează obiectele de adnotare: spune modul de editare curent, Multiple la început, și vă cere să selectați unul. Un text pe o singură linie se deschide pentru retastare chiar acolo unde este, un text multilinie în editorul comenzii <Command id="MTEXT" />, o definiție de atribut ca etichetă, solicitare și valoare implicită. În modul Multiple, comanda cere apoi următorul obiect, până când Esc sau Enter o încheie, iar întreaga rulare este un singur pas, anulat de <Command id="U" />. Un dublu clic pe un text sau pe o definiție de atribut rulează TEXTEDIT, iar pe un text multilinie deschide editorul pentru acel singur obiect.

Esc în editorul unui text pe o singură linie renunță la acea editare și cere următorul obiect; un al doilea Esc încheie comanda. Un obiect de pe un strat blocat primește <Message id="objectOnLockedLayer" /> și comanda întreabă din nou, iar un clic pe orice altceva întreabă din nou fără niciun mesaj. Un singur text selectat înainte de comandă se deschide imediat.

## Options

### Undo

Anulează ultima editare din această rulare și întreabă din nou; când nu mai rămâne nimic, spune că comanda a fost anulată complet.

### Mode

Cere modul de editare: <Keyword id="Single" /> încheie comanda după un obiect, <Keyword id="Multiple" /> cere încă unul. Modul se păstrează pentru următoarea comandă TEXTEDIT, în orice desen.

## Missing

Textul cotelor: TEXTEDIT nu editează textul unei cote, pe care opțiunea Text a comenzii <Command id="DIMLINEAR" /> îl stabilește la plasare. Editarea conținutului unui text în paleta „Proprietăți”. MTEDIT, tastat, și -MTEDIT. Cât timp editorul este deschis, linia de comandă arată `TEXTEDIT:`, acolo unde AutoCAD editează pe loc și nu cere nimic.

## Questions

### Care este aliasul comenzii TEXTEDIT în AutoCAD?

`ED`, apoi Enter sau tasta Spațiu; și `DDEDIT` și `TEDIT`, numele mai vechi din AutoCAD. `_TEXTEDIT` funcționează în orice limbă a AutoCAD-ului.

### Cum editez un text în AutoCAD?

Faceți dublu clic pe el sau tastați `ED` și selectați-l; retastați-l și apăsați Enter. TEXTEDIT cere apoi următorul text de editat, până la Esc. Înălțimea și rotirea lui sunt rânduri ale paletei „Proprietăți”, iar stilul, rândul „Stil”.

### Cum editez mai multe texte unul după altul?

Lăsați TEXTEDIT în modul <Keyword id="Multiple" />, cel implicit: după fiecare text, comanda îl cere pe următorul. <Keyword id="Mode" /> și <Keyword id="Single" /> o fac să se încheie după unul, ca la un dublu clic.

### De ce dublul clic nu îmi editează textul?

Textul poate fi pe un strat blocat: deblocați stratul în paleta „Manager proprietăți straturi”. Textul unei cote nu este încă editat de TEXTEDIT, iar valorile atributelor unui bloc deschid <Command id="EATTEDIT" />.
