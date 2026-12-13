---
title: "Exercițiu AutoCAD 2D: parcelă de teren"
metaTitle: "Exercițiu AutoCAD: aria și laturile unei parcele"
description: "Desenați în AutoCAD o parcelă din lungimile și unghiurile laturilor, cu coordonate polare, apoi măsurați-i aria și cotați-o. Gratuit, pas cu pas, online."
figure: "O parcelă cu cinci laturi, în metri, cu fiecare latură cotată și un unghi."
sourceHash: "f5542a75eef7"
---

Desenați această parcelă, în metri, din lungimile și direcțiile laturilor ei: 40 la 0°, 30 la 80°, 35 la 155° și 25 la 230°, apoi înapoi la punctul de pornire. Măsurați-i aria și perimetrul și cotați fiecare latură și unghiul din al doilea colț. Coordonatele polare, o lungime și un unghi, trasează fiecare latură din capătul celei dinainte. Scara cotelor desenului este setată pentru metri.

## Steps

### Desenați conturul parcelei [#boundary]

Pe stratul „Contur”, comanda <Command id="PLINE" /> de la `0,0`, apoi fiecare latură prin lungimea și unghiul ei: `40<0`, `30<80`, `35<155` și `25<230`, fiecare măsurată față de ultimul punct. Opțiunea <Keyword command="PLINE" id="Close" /> trasează a cincea latură și închide conturul: un singur obiect, pe care comanda <Command id="AREA" /> îl poate măsura.

### Măsurați aria [#area]

Comanda <Command id="AREA" />, apoi <Keyword command="AREA" id="Object" />, și selectați conturul: linia de comandă afișează aria, în metri pătrați, și perimetrul.

### Cotați desenul [#dimensions]

Pe stratul „Cote”, comanda <Command id="DIMALIGNED" /> și Enter la prima ei solicitare: atunci cere un obiect, iar un clic pe o latură cotează latura respectivă, paralel cu ea. Plasați fiecare cotă în afara parcelei. Comanda <Command id="DIMANGULAR" /> pe cele două laturi care se întâlnesc în `40,0` dă unghiul dintre ele, 100°.
