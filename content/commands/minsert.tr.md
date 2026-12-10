---
title: "AutoCAD MINSERT komutu"
metaTitle: "AutoCAD MINSERT komutu: blok dizisi"
description: "AutoCAD MINSERT bir bloğu tek nesne olarak satır ve sütunlara nasıl yerleştirir, ne sorar ve EXPLODE onu neden reddeder. Tarayıcıda ücretsiz deneyin."
figure: "Blok yapılan bir koltuk, MINSERT ile beşerli üç sıra hâlinde diziliyor: tek bir nesne."
sourceHash: "d43a50bbc8fe"
---

MINSERT, çizimde tanımlı bir bloğu satırlar ve sütunlar hâlinde defalarca, tek bir nesne olarak ekler. <Command id="-INSERT" /> komutunun sorduklarını sorar: bloğun adı (Enter önerileni, yani son eklenen bloğu alır), ekleme noktası, X ve Y ölçek faktörleri ve dönüş açısı; ardından satır sayısını ve sütun sayısını (Enter 1 alır), sonra da satırlar arası ve sütunlar arası uzaklığı. Yalnızca sayıların gerektirdiği uzaklıklar sorulur; bir satır ve bir sütun sıradan bir blok referansıdır. Öznitelikli bir blok değerlerini en sonda, bir kez sorar ve her kopya bunları gösterir.

Satırlar bloğun Y ekseni, sütunlar X ekseni boyunca uzanır; ikisi de dönüş açısı kadar döndürülür. Uzaklıklar, ölçek ne olursa olsun çizim birimindedir ve negatif bir uzaklık kopyaları aşağıya ya da sola dizer. Satırlar arası uzaklık isteminde iki nokta, bunun yerine bir birim hücre belirler: genişliği sütunlar arası, yüksekliği satırlar arası uzaklıktır. Sonuç AutoCAD'in MInsert bloğudur: tek parça olarak taşınır, kopyalanır, döndürülür, ölçeklenir ve aynalanır; <Command id="LIST" /> satır ve sütunlarını da yazar; Özellikler paleti bunları, her biri yazılarak değiştirilebilen Sütunlar, Sütun aralığı, Satırlar ve Satır aralığı olarak gösterir. <Command id="EXPLODE" />, AutoCAD'deki gibi onu minsert edilmiş olarak sayar ve bütün bırakır. Bir DXF onu AutoCAD'in kendi nesnesi olarak açar ve kaydeder.

## Options

### ?

Blok adı isteminde: <Command id="BLOCK" /> komutunun yaptığı gibi çizimdeki blokları listeler ve sona erer.

### Scale

Ekleme noktası isteminde: her iki eksen için tek bir faktör ister, ardından noktayı yeniden sorar. Noktadan sonra X ve Y faktörleri sorulmaz.

### Rotate

Ekleme noktası isteminde: her kopyayı ve tüm ızgarayı döndüren açıyı ister, ardından noktayı yeniden sorar. Noktadan sonra dönüş açısı sorulmaz.

## Missing

-INSERT'te de eksik oldukları gibi, ekleme noktasında Basepoint, X, Y ve Z, X ölçeğinde de Corner ve XYZ; bir çizim dosyasını açan `~`; burada bulunmayan açıklayıcı (annotative) bloklar. Doğrusal bir ölçü, kopyalardan birinin içindeki bir nesneyi değil, MINSERT'ün tamamını seçer. Özellikler paletindeki Açıklayıcı, Blok birimi ve Birim faktörü.

## Questions

### AutoCAD'de MINSERT komutu nedir?

Çoklu ekleme (multiple insert): bir bloğu satır ve sütunlardan oluşan dikdörtgen bir ızgarada, tek bir nesne olarak yerleştirir. Sayıları ya da aralıkları sonradan Özellikler paletinde değiştirebilirsiniz.

### MINSERT bloğu nasıl patlatılır?

Patlatılamaz: <Command id="EXPLODE" />, burada olduğu gibi AutoCAD'de de, satır ve sütunları 1'e ayarlandıktan sonra bile onun minsert edildiğini söyler ve olduğu gibi bırakır. Bloğu <Command id="-INSERT" /> ile yeniden ekleyin ya da kopyaları, çoğaltması öğelerine patlatılabilen <Command id="ARRAYRECT" /> ile dizin.

### MINSERT'ün kısayolu var mı?

Hayır: AutoCAD MINSERT'e ne kısayol ne de şerit düğmesi verir; bu yüzden `MINSERT` komutunu tam adıyla yazın. `_MINSERT` ise AutoCAD hangi dilde olursa olsun çalışır.

### MINSERT ile ARRAY arasındaki fark nedir?

MINSERT tek bir bloğu, patlatılamayan tek bir referans olarak tekrarlar. <Command id="ARRAYRECT" /> ise herhangi nesneleri, sayılarını ve aralıklarını değiştirmek için tutamaçları olan ilişkisel bir çoğaltma olarak tekrarlar; bu çoğaltmayı <Command id="EXPLODE" /> parçalarına ayırır.
