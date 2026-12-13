---
title: "Exercițiu AutoCAD 2D: bielă cu linii tangente"
metaTitle: "Exercițiu AutoCAD avansat: bielă, tangente"
description: "Desenați o bielă în AutoCAD: două bosaje unite prin linii tangente cu fixarea pe obiect Tangentă, arcele dintre ele retezate, cotele. Gratuit, online."
figure: "Bielă cu două bosaje la distanța 90, unite prin linii tangente, cotată."
sourceHash: "383984af61b7"
---

Desenați această bielă, în milimetri: două bosaje la distanța 90 unul de altul, cu razele 20 și 12 și alezaje cu razele 10 și 6, unite prin linii tangente la amândouă, cu arcele dintre linii retezate. Liniile tangente folosesc fixarea pe obiect Tangentă la ambele capete; comanda <Command id="TRIM" /> (retezare) transformă apoi cercul fiecărui bosaj într-un arc.

## Steps

### Desenați bosajele [#bosses]

Pe stratul „Contur”, patru cercuri cu <Command id="CIRCLE" />, fiecare prin raza lui: `20` și `10` în `0,0`, `12` și `6` în `90,0`.

### Trasați liniile tangente [#tangents]

Comanda <Command id="LINE" />, apoi tastați `_TAN`, fixarea pe obiect Tangentă pentru un singur punct, și selectați cercul mare lângă partea lui de sus; din nou `_TAN` și selectați cercul mic lângă partea lui de sus. Linia este tangentă la amândouă. La fel pe partea de jos.

### Retezați arcele [#trim]

Comanda <Command id="TRIM" />: selectați fiecare bosaj între cele două linii, pe partea dinspre celălalt. Arcele interioare dispar și fiecare cerc devine un arc.

### Trasați axele [#centreLines]

Pe stratul „Axe”, axa prin ambele centre și câte o linie transversală prin fiecare bosaj.

### Cotați desenul [#dimensions]

Pe stratul „Cote”, distanța dintre centre cu <Command id="DIMLINEAR" />, razele bosajelor cu <Command id="DIMRADIUS" /> și alezajele lor cu <Command id="DIMDIAMETER" />.
