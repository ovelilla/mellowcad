---
title: "Comanda ATTEDIT în AutoCAD: editarea atributelor de bloc"
metaTitle: "ATTEDIT (ATE) în AutoCAD: atribute de bloc"
description: "Cum schimbă ATTEDIT (ATE) din AutoCAD valorile atributelor unei referințe de bloc, un câmp pe solicitare, într-un pas de anulare. Încercați-o gratuit."
figure: "Trei etichete de ușă, referințe la un bloc cu atributul NUM: ATTEDIT o selectează pe ultima, inserată cu 2, iar caseta ei o face 3."
sourceHash: "4a8ee28ecc53"
---

Comanda ATTEDIT schimbă valorile atributelor unei referințe de bloc. Vă cere să selectați referința, apoi deschide o casetă cu un câmp pentru fiecare dintre atributele ei, etichetat cu solicitarea atributului și completat cu valoarea lui, ca în caseta de dialog Edit Attributes a AutoCAD-ului. Tastați din nou valorile, Tab trecând de la un câmp la următorul, iar Enter, butonul OK din AutoCAD, le aplică într-un singur pas pe care <Command id="U" /> îl anulează; Esc, butonul Cancel, nu schimbă nimic.

Selectarea ia obiectul de sub caseta de selecție. Orice altceva decât o referință de bloc este refuzat, la fel și o referință al cărei bloc nu are atribute, iar întrebarea se repetă; o selectare în gol întreabă din nou fără niciun mesaj. Definiția blocului nu se schimbă și nici celelalte referințe ale lui: fiecare își păstrează propriile valori. <Command id="EATTEDIT" /> editează aceleași valori într-o casetă etichetată după etichete, iar un dublu clic pe o referință cu atribute o rulează.

## Missing

`-ATTEDIT`, forma pentru linia de comandă care editează atributele unul câte unul sau global, și aliasurile ei `-ATE` și `ATTE`. Butoanele Previous și Next din Edit Attributes, pentru un bloc cu mai multe atribute decât încap pe o pagină, și rândul său Block name. ATTIPEDIT, care editează un atribut pe loc, și dublul clic cu Ctrl al ei. Manipulatorul propriu al unui atribut deblocat de pe o referință și rândurile de atribute din paleta „Proprietăți”.

## Questions

### Care este aliasul comenzii ATTEDIT în AutoCAD?

`ATE`, apoi Enter sau Spațiu; și `DDATTE`. `_ATTEDIT` funcționează în orice limbă a AutoCAD-ului.

### Cum editez atributele unui bloc în AutoCAD?

Tastați `ATE` și selectați referința, sau faceți dublu clic pe ea, ceea ce rulează <Command id="EATTEDIT" />. Schimbați valorile în casetă și apăsați Enter. Pentru a schimba atributele însele, eticheta, solicitarea sau poziția lor, editați definițiile și redefiniți blocul cu <Command id="BLOCK" />.

### De ce spune ATTEDIT că blocul nu are atribute editabile?

Pentru că blocul referinței selectate nu conține atribute: ATTEDIT editează valorile unei referințe la un bloc care le are. O definiție care nu a intrat încă într-un bloc se editează cu <Command id="TEXTEDIT" />, printr-un dublu clic pe ea.

### Care este diferența dintre ATTEDIT și EATTEDIT?

Amândouă editează valorile unei singure referințe. Caseta comenzii ATTEDIT etichetează fiecare câmp cu solicitarea atributului, ca în caseta de dialog Edit Attributes a AutoCAD-ului; cea a comenzii <Command id="EATTEDIT" />, Enhanced Attribute Editor, cu eticheta lui. În AutoCAD, EATTEDIT are și file pentru opțiunile de text și proprietățile fiecărui atribut.
