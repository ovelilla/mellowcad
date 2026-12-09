---
title: "AutoCAD 2D çizim örneği: plan görünüşünde merdiven"
metaTitle: "AutoCAD mimari çizim örneği: merdiven planı"
description: "AutoCAD'de düz merdiven planı çizimi: bir çizgi ve dikdörtgen çoğaltmayla on basamak, çıkış yönü oku ve ölçüler. Adım adım, online ücretsiz."
figure: "Plan görünüşünde 280'e 100 santimetre düz bir merdiven kolu; oku çıkış yönünü gösteriyor."
sourceHash: "ff6e60262cd9"
---

Plan görünüşünde düz bir merdiven kolunu santimetre olarak çizin: 280 uzunluğunda ve 100 genişliğinde, 28'lik on basamak ve çıkış yönünü gösteren ok. Çizimin ölçü ölçeği santimetre cinsinden bir plana göre ayarlanmıştır; böylece ölçüler bu boyutta okunur. Tek bir basamağın kenarı çizilir; diğerlerini dikdörtgen çoğaltma yerleştirir.

## Steps

### Dış çizgiyi çizin [#outline]

“Kalın çizgi” katmanında `0,0` noktasından `280,100` noktasına <Command id="RECTANG" />: merdiven kolunun dış çizgisi.

### İlk basamağı çizin [#tread]

İlk basamağın kenarı: `28,0` noktasından `0,100` yukarı bir <Command id="LINE" /> ve Enter.

### Basamakları çoğaltın [#array]

<Command id="ARRAYRECT" /> onu merdiven kolu boyunca kopyalar: çizgiyi seçin ve Enter tuşuna basın, ardından <Keyword command="ARRAYRECT" id="COUnt" /> seçeneğini seçin, `9` sütun ve `1` satır; sonra <Keyword command="ARRAYRECT" id="Spacing" />, sütunlar arasında `28` ve satırlar arasında `1`, ki tek satırda bunun hiçbir etkisi yoktur. <Keyword command="ARRAYRECT" id="eXit" />, onu sonradan tutamaçlarıyla düzenlenebilen ilişkisel bir çoğaltma olarak bırakır.

### Oku çizin [#arrow]

`14,50` noktasından, merdiven kolu boyunca `226,0` ötesine <Command id="PLINE" />; ardından <Keyword command="PLINE" id="Width" />, başlangıçta `10` ve sonda `0`, ve son bir `24,0` parçası: ok ucu. Enter tuşu onu bitirir.

### Ölçülendirin [#dimensions]

“Ölçüler” katmanında üç kez <Command id="DIMLINEAR" />: altta uzunluk, sağda genişlik ve üstte bir basamak, 28.
