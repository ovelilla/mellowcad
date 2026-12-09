---
title: "AutoCAD 2D çizim örneği: yuvarlak masa ve sandalyeler"
metaTitle: "AutoCAD çizim örneği: yuvarlak masa, 6 sandalye"
description: "AutoCAD'de altı sandalyeli yuvarlak masa çizimi: bir sandalye, masanın merkezi etrafında kutupsal çoğaltma ve ölçüler, adım adım. Online ücretsiz."
figure: "Plan görünüşünde altı sandalyeli 120 çapında yuvarlak masa, santimetre cinsinden ölçülendirilmiş."
sourceHash: "1e307bf5e17a"
---

Santimetre olarak 120 çapında, altı sandalyeli yuvarlak bir masa çizin: her sandalye, köşeleri 4 yarıçapla yuvarlatılmış 44'e 40 bir oturak ve 8 derinliğinde bir arkalıktan oluşur, ön kenarı masanın kenarından 8 uzaktadır. Masanın üstüne bir sandalye çizin ve altısını da bir kutupsal çoğaltmanın yerleştirmesine bırakın. Çizimin ölçü ölçeği santimetreye göre ayarlanmıştır.

## Steps

### Masayı çizin [#table]

“Kalın çizgi” katmanında `0,0` noktasında <Command id="CIRCLE" />, <Keyword command="CIRCLE" id="Diameter" /> `120`.

### Bir sandalye çizin [#chair]

Masanın üstünde oturak: <Keyword command="RECTANG" id="Fillet" /> değeri `4` olan bir <Command id="RECTANG" />, `-22,68` noktasından `44,40` ötesine. Ardından fillet yeniden `0` yapılarak arkalık, `-22,108` noktasından `44,8` ötesine. <Command id="RECTANG" />, siz değiştirene kadar fillet yarıçapını korur.

### Sandalyeleri çoğaltın [#array]

<Command id="ARRAYPOLAR" />: oturağı ve arkalığı seçin, Enter tuşuna basın, masanın merkezini, `0,0`, verin, ardından <Keyword command="ARRAYPOLAR" id="Items" />, `6`. Her sandalye yerleştirilirken döner; böylece altısı da masaya bakar.

### Ölçülendirin [#dimensions]

“Ölçüler” katmanında masaya, içine yerleştirilmiş bir <Command id="DIMDIAMETER" />; üstteki sandalyenin genişliği, 44, ve arkalıkla birlikte derinliği, 48, için <Command id="DIMLINEAR" />.
