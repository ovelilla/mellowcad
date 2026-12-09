---
title: "AutoCAD 3D çizim örneği: bağlantı plakası"
metaTitle: "AutoCAD 3D başlangıç çizim örneği: plaka"
description: "AutoCAD 3D'de bağlantı plakası modeli: bölgeler, delikler için çıkarma ve tek bir EXTRUDE katıyı oluşturur, adım adım. 3D'yi online ücretsiz deneyin."
figure: "Plakanın dış çizgisi; 100'e 60, dört delikli, ölçülendirilmiş."
model: "10 kalınlığında katı olarak plaka, güneydoğudan, gizli çizgiler kaldırılmış."
sourceHash: "87b8f906b0fd"
---

Milimetre olarak 10 kalınlığında bir bağlantı plakası modelleyin: köşeleri 8 yarıçaplı, 100'e 60 bir dış çizgi ve merkezleri kenarlardan 15 içeride, 10 çapında dört delik. Plaka düz olarak başlar. Dış çizgi ve çemberler bölgeye dönüştürülür, delikler plaka henüz düzken çıkarılır ve tek bir extrude işlemi onu delikleriyle birlikte bir katıya dönüştürür.

## Steps

### Profili çizin [#profile]

“Kalın çizgi” katmanında, <Keyword command="RECTANG" id="Fillet" /> değeri `8` olan bir <Command id="RECTANG" />, `0,0` noktasından `100,60` noktasına. Ardından `15,15` noktasında <Keyword command="CIRCLE" id="Diameter" /> değeri `10` olan bir çember; onu merkezinden `70,0`, `70,30` ve `0,30` ötesine <Command id="COPY" /> ile kopyalayın.

### Bölgeler oluşturun [#region]

<Command id="REGION" /> kapalı nesneleri bölgelere dönüştürür: dış çizgiyi ve dört çemberi seçin, ardından Enter. Beş kapalı sınır, beş bölge.

### Delikleri çıkarın [#subtract]

<Command id="SUBTRACT" />: plakanın bölgesini seçin ve Enter tuşuna basın, ardından dört çemberin bölgelerini seçip Enter. Geriye içinde dört delik bulunan tek bir bölge kalır.

### Görünümü çevirin [#view]

<Command id="-VIEW" /> ve <Keyword command="VIEW" id="SEiso" /> modele güneydoğudan ve yukarıdan bakar; <Command id="VSCURRENT" /> ve <Keyword command="VSCURRENT" id="Hidden" />, yüzeylerin arkasında kalanı gizler. ViewCube da görünümü tek tıklamayla çevirir.

### Yükseltin [#extrude]

<Command id="EXTRUDE" />: bölgeyi seçin, Enter tuşuna basın ve yüksekliği, `10`, yazın. Plaka, delikleriyle birlikte bir katıdır. <Command id="ZOOM" /> <Keyword command="ZOOM" id="Extents" /> onu çerçeveler, 0.8x ölçeği de çevresinde boşluk bırakır.
