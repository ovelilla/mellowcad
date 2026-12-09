---
title: "AutoCAD 2D çizim örneği: kademeli mil"
metaTitle: "AutoCAD makine parçası çizimi: kademeli mil"
description: "AutoCAD'de kademeli mil çizimi: polyline olarak dış çizgisinin yarısı, pah kırma, eksene göre aynalama ve zincirleme uzunluk ölçüleri. Adım adım, ücretsiz."
figure: "Yan görünüşte 150 uzunluğunda kademeli mil; uzunlukları zincirleme ölçülendirilmiş."
sourceHash: "8c649e73bc55"
---

Bu kademeli mili yan görünüşte, milimetre olarak çizin: 150 uzunluğunda; 40, 60 ve 50 uzunluklarda 30, 40 ve 30 çaplar ve iki ucunda 2'ye 2 pah. Eksenin üstündeki yarıyı tek bir polyline olarak çizin, pahını kırın ve aynalayın; ardından mil boyunca enine görünen kenarları, ekseni ve uzunlukları. Çaplar burada verilenlerdir.

## Steps

### Üst yarıyı çizin [#half]

“Kalın çizgi” katmanında, `0,0` noktasından tek bir <Command id="PLINE" />: yukarı `0,15`, boyunca `40,0`, yukarı `0,5`, boyunca `60,0`, aşağı `0,-5`, boyunca `50,0` ve aşağı `0,-15`, eksene geri. Enter tuşu onu bitirir.

### Uçlara pah kırın [#chamfers]

<Command id="CHAMFER" />, ardından <Keyword command="CHAMFER" id="Distance" />: `2`; Enter tuşu ikinci mesafe için de `2` alır. <Keyword command="CHAMFER" id="Multiple" /> komutu yeniden başlatmadan köşeleri birbiri ardına pahlar: her ucun köşesindeki iki parçayı seçin.

### Aynalayın [#mirror]

<Command id="MIRROR" />: polyline'ı seçin, Enter tuşuna basın, ardından ayna çizgisi olarak `0,0` noktasından `150,0` noktasına ekseni verin ve orijinali korumak için Enter.

### Kenarları çizin [#edges]

<Command id="LINE" /> ile mil boyunca enine görünen kenarlar, her biri alttan `0,30` yukarı: pahlarda `2,-15` ve `148,-15` noktalarından, kademe omuzlarında `40,-15` ve `100,-15` noktalarından.

### Ekseni çizin [#axis]

“Eksen çizgisi” katmanında eksen: `-8,0` noktasından `166,0` ötesine bir çizgi.

### Ölçülendirin [#dimensions]

“Ölçüler” katmanında ilk uzunluk, 40, için <Command id="DIMLINEAR" />, alta yerleştirilmiş. <Command id="DIMCONTINUE" /> onun ikinci ölçü bağlama çizgisinden devam eder: `#100,-20`, ardından `#150,-15`, # ile orijinden yazılarak; bitirmek için iki kez Enter. Son bir <Command id="DIMLINEAR" /> toplam uzunluğu, 150, daha aşağıda verir.
