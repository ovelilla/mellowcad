---
title: "AutoCAD ARRAY komutu"
metaTitle: "AutoCAD ARRAY komutu (AR): çoğaltma"
description: "AutoCAD ARRAY (AR) komutu nasıl kullanılır: dikdörtgen, kutupsal ve yol boyunca çoğaltma, oluşturulmadan önce canlı düzenleme. Tarayıcıda ücretsiz deneyin."
figure: "Bir kare ve içindeki çember varsayılanlarla çoğaltılır: dikdörtgen çoğaltma için Enter, 4 sütun ve 3 satır."
sourceHash: "5e0a412c9f13"
---

ARRAY (çoğaltma) bir seçimi bir düzende kopyalar: sütunlar ve satırlar hâlinde, bir merkez çevresinde ya da bir yol boyunca. Önce nesneleri, sonra çoğaltma türünü sorar (Enter dikdörtgen olanı seçer) ve seçimi <Command id="ARRAYRECT" />, <Command id="ARRAYPOLAR" /> ya da <Command id="ARRAYPATH" /> komutuna devreder; bunlar nesneleri yeniden sormadan devam eder. Her biri çoğaltmayı hemen gösterir ve Enter onu oluşturana kadar seçenekleri ve tutamaçlarıyla canlı olarak düzenler: tek bir çoğaltma nesnesi ya da ilişkisel olmamasını söylediyseniz ayrı kopyalar. Bütün çalışma tek bir geri alma adımıdır; komut satırında Enter ARRAY'i yineler.

## Options

### Rectangular

Sütunlar ve satırlar, isterseniz Z boyunca üst üste dizilen düzeyler de: <Command id="ARRAYRECT" />. Seçimin boyutunun bir buçuk katı aralıklarla 4 sütun ve 3 satırla başlar.

### PAth

Bir çizgi, yay, çember ya da polyline boyunca: <Command id="ARRAYPATH" />. Yol eğrisini sorar, sonra öğeleri onun boyunca dizer, her biri yolun döndüğü gibi döner.

### POlar

Bir merkez noktası çevresinde: <Command id="ARRAYPOLAR" />. Merkezi sorar ve tam bir tur üzerinde 6 öğeyle başlar.

## Missing

Sunulan tür her zaman Rectangular'dır: AutoCAD'in varsayılanını belirleyen ARRAYTYPE değişkeni okunmaz.

## Questions

### AutoCAD'de ARRAY kısayolu nedir?

`AR`, ardından Enter veya Space. Tam adı da çalışır, AutoCAD'in her dilinde `_ARRAY` de. <Command id="ARRAYRECT" />, <Command id="ARRAYPOLAR" /> ve <Command id="ARRAYPATH" /> komutlarının kısayolu yoktur; tam adlarıyla yazıldıklarında tür sorusunu atlarlar.

### AutoCAD'de dairesel çoğaltma nasıl yapılır?

<Keyword id="POlar" /> seçin ya da <Command id="ARRAYPOLAR" /> komutunu çalıştırın ve merkez noktasını seçin: seçim onun çevresinde kopyalanır, başlangıçta 6 öğe. Sayıyı <Keyword command="ARRAYPOLAR" id="Items" /> ile değiştirin, doldurdukları açıyı da <Keyword command="ARRAYPOLAR" id="Fill angle" /> ile ayarlayın.

### Çoğaltma nasıl patlatılır?

Onu seçip <Command id="EXPLODE" /> komutunu çalıştırın: çoğaltma, öğelerinin nesnelerine dönüşür, her nesne kendi katmanında kalır. Baştan ayrı kopyalar elde etmek için Enter tuşuna basmadan önce <Keyword command="ARRAYRECT" id="ASsociative" /> sorusuna <Keyword command="ARRAYRECT" id="No" /> yanıtını verin.

### Oluşturulduktan sonra çoğaltma nasıl değiştirilir?

Onu seçin. Tutamaçları onu değiştirir: temel noktadaki kare onu taşır, oklar sayıları ve aralıkları ayarlar, bir adet oku sıcak tutamaç durumundayken yazılan sayı adedi belirler. Özellikler paleti sütunlarını, satırlarını ve aralıklarını ya da öğelerini ve açılarını yeniden yazmak üzere listeler. ARRAYEDIT henüz yoktur.
