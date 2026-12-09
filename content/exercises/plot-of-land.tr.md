---
title: "AutoCAD 2D çizim örneği: arsa planı"
metaTitle: "AutoCAD çizim örneği: arsa alanı ve kenarları"
description: "AutoCAD'de kenar uzunlukları ve açılarından kutupsal (polar) koordinatlarla arsa çizimi, alanını ölçme ve ölçülendirme. Adım adım, online ücretsiz."
figure: "Metre cinsinden beş kenarlı bir arsa; her kenarı ve bir açısı ölçülendirilmiş."
sourceHash: "f5542a75eef7"
---

Bu arsayı metre olarak, kenarlarının uzunluk ve doğrultularından çizin: 0°'de 40, 80°'de 30, 155°'de 35 ve 230°'de 25, ardından başlangıca dönüş. Alanını ve çevresini ölçün, her kenarı ve ikinci köşesindeki açıyı ölçülendirin. Kutupsal (polar) koordinatlar, yani bir uzunluk ve bir açı, her kenarı bir öncekinin ucundan çizer. Çizimin ölçü ölçeği metreye göre ayarlanmıştır.

## Steps

### Sınırı çizin [#boundary]

“Kalın çizgi” katmanında, `0,0` noktasından <Command id="PLINE" />, ardından her kenarı uzunluğu ve açısıyla, her biri son noktadan ölçülerek: `40<0`, `30<80`, `35<155` ve `25<230`. <Keyword command="PLINE" id="Close" /> beşinci kenarı çizer ve sınırı kapatır: <Command id="AREA" /> komutunun ölçebileceği tek bir nesne.

### Alanını ölçün [#area]

<Command id="AREA" />, ardından <Keyword command="AREA" id="Object" />, ve sınırı seçin: komut satırı alanını metrekare olarak ve çevresini verir.

### Ölçülendirin [#dimensions]

“Ölçüler” katmanında <Command id="DIMALIGNED" /> ve ilk isteminde Enter: komut bu durumda bir nesne ister ve bir kenara tıklamak o kenarı, ona paralel olarak ölçülendirir. Her ölçüyü arsanın dışına yerleştirin. `40,0` noktasında birleşen iki kenara <Command id="DIMANGULAR" />, aralarındaki açıyı verir: 100°.
