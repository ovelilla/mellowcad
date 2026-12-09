---
title: "AutoCAD izometrik çizim örneği: kademeli blok"
metaTitle: "AutoCAD izometrik çizim örneği: blok"
description: "AutoCAD'de kademeli bloğun izometrik çizimi: LINE ve 30°, 90° ve 150° eksenleri boyunca kutupsal (polar) koordinatlar ve ölçüler. Adım adım, ücretsiz."
figure: "İzometrik kademeli blok; 60 uzunluğunda, 40 derinliğinde ve 40 yüksekliğinde, boyutları kenarları boyunca ölçülendirilmiş."
sourceHash: "c1039d3b5e97"
---

Bu kademeli bloğu izometrik olarak, milimetre cinsinden çizin: 60 uzunluğunda, 40 derinliğinde ve 40 yüksekliğinde; ön tarafı boyunca 20 derinliğinde ve 20 yüksekliğinde bir kademe. Her kenar izometrik eksenlerden biri boyunca uzanır: uzunluk için 30° ve 210°, derinlik için 150° ve 330°, yükseklik için 90° ve 270°. MellowCAD'de AutoCAD'in izometrik çizim araçları, yani izometrik snap ve izometrik çemberler henüz yoktur; bu yüzden kenarlar kutupsal koordinatlarla, bir uzunluk ve bir açı yazılarak çizilen çizgilerdir.

## Steps

### Kademenin önünü çizin [#front]

“Kalın çizgi” katmanında, alt ön köşe olan `0,0` noktasından <Command id="LINE" />: `60<30`, `20<90`, `60<210`, ardından <Keyword command="LINE" id="Close" />.

### Yan yüzü çizin [#side]

Yine `0,0` noktasından sol yan yüz: `40<150`, `40<90`, `20<330`, `20<270` ve `20<330`. Enter tuşu çizgiyi kademenin ön kenarında bitirir.

### Üst yüzleri çizin [#top]

Geri kalanı zaten çizilmiş köşelerden başlar: tek bir nokta için Uç nokta nesne kenetlemesi olan `_END` yazın ve köşeyi seçin. Ön yüzün sağ üst köşesinden: `20<150`, `20<90`, `20<150` ve `60<210`. Ardından biri kademe alnının alt ucundan, diğeri üst ucundan iki `60<210` çizgisi.

### Ölçülendirin [#dimensions]

“Ölçüler” katmanında kenarlar boyunca <Command id="DIMALIGNED" />, her biri kendi kenarının yanına yerleştirilmiş: altta 60 ve 40, solda yukarı doğru 40, sağda yukarı doğru 20.
