---
title: "AutoCAD 2D çizim örneği: flanş"
metaTitle: "AutoCAD çizim örneği: kama yuvalı flanş"
description: "AutoCAD'de flanş çizimi: kama yuvası budanmış merkez deliği, kutupsal çoğaltmayla sekiz delik, eksen çizgileri ve çaplar, adım adım. Online ücretsiz."
figure: "140 çapında flanş; kama yuvası, sekiz deliği ve çap ölçüleriyle."
sourceHash: "32f94d57ae25"
---

Bu flanşı milimetre olarak çizin: 140 çapında; 60 çapında bir merkez deliği ve bu delikte, üst kenarı merkezden 36 uzakta, 16 genişliğinde bir kama yuvası; 110 çapında bir bölüm çemberi üzerinde 14 çapında sekiz delik ve eksen çizgileri. Kama yuvası, merkez deliğine budanarak açılan bir dikdörtgendir; delikler ise tek bir çember ve bir kutupsal çoğaltmadır.

## Steps

### Çemberleri çizin [#circles]

“Kalın çizgi” katmanında, `0,0` noktasında, her biri <Keyword command="CIRCLE" id="Diameter" /> seçeneğiyle iki çember: `140` ve `60`.

### Kama yuvasını açın [#keyway]

<Command id="RECTANG" /> ile `-8,20` noktasından, oradan `16,16` ötesine: dikdörtgen merkez deliğini keser. <Command id="TRIM" />, bir nesneyi diğerlerinin onu kestiği yerden budar: merkez deliğinin yayını dikdörtgenin kenarları arasından, ardından dikdörtgenin alt kenarını merkez deliğinin içinden seçin. Geriye kama yuvası, yani iki yan kenarı ve üst kenarı kalır.

### Delikleri çoğaltın [#holes]

Bölüm çemberi üzerinde bir delik: `55<22.5` noktasında, yani orijinden 22.5°'de 55 uzakta, <Keyword command="CIRCLE" id="Diameter" /> değeri `14` olan bir çember. <Command id="ARRAYPOLAR" />: çemberi seçin, Enter tuşuna basın ve merkezi verin, `0,0`; <Keyword command="ARRAYPOLAR" id="ASsociative" /> ve <Keyword command="ARRAYPOLAR" id="No" /> bir ölçünün seçebileceği sekiz ayrı çember bırakır, <Keyword command="ARRAYPOLAR" id="Items" />, `8`, ise onları tam çemberin çevresine dağıtır. Ardından “Eksen çizgisi” katmanında, `0,0` noktasında, çapı `110` olan bölüm çemberi.

### Eksen çizgilerini çizin [#centreLines]

Yine “Eksen çizgisi” katmanında, <Command id="LINE" /> ile merkezden geçen, 156 uzunluğunda iki çizgi: `-78,0` noktasından `156,0` yatay; `0,-78` noktasından `0,156` yukarı.

### Ölçülendirin [#dimensions]

“Ölçüler” katmanında merkez deliğine, bir deliğe, bölüm çemberine ve dış çembere <Command id="DIMDIAMETER" />, her birini henüz hiçbir ölçünün kesmediği bir yerinden seçerek; ardından kama yuvasının üst kenarı boyunca <Command id="DIMLINEAR" />: 16.
