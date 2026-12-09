---
title: "AutoCAD REGION komutu"
metaTitle: "AutoCAD REGION komutu (REG): bölge oluşturma"
description: "AutoCAD REGION (REG) kapalı şekilleri nasıl bölgeye dönüştürür: hangi döngüleri bulur, neden bölge oluşturmaz, bölge ne işe yarar. Ücretsiz deneyin."
figure: "Uç uca kapanan dört çizgi ve içlerinde bir çember: ikisini çevreleyen bir pencereyle REGION iki bölge oluşturur ve nesneleri siler."
sourceHash: "69a5423c3d5c"
---

REGION (bölge) kapalı şekilleri bölgelere dönüştürür: her biri döngüleriyle sınırlanan, kalınlığı olmayan düz alanlar. Nesneleri seçip Enter tuşuna basın; oluşturdukları her döngü (loop) bir bölge olur. Kapalı bir nesne kendi başına bir döngüdür: çember, elips, kapalı polyline ya da spline. Açık nesneler (çizgiler, yaylar, eliptik yaylar, açık polyline'lar ve spline'lar) uç uca zincirlenir, kesiştikleri yerde asla zincirlenmez; kapanmayan bir zincir atılır. Ardından komut satırı bulduğu döngüleri, reddettiklerini ve nedenini, oluşturduğu bölgeleri sayar; hiçbir şey seçilmeden Enter <Message id="regionNoneFound" /> der.

Bir bölgeye giren nesneler silinir, diğerleri korunur; bölgeler nesnelerin değil, geçerli katmanın ve geçerli özelliklerin değerlerini alır. Başka bir döngünün içindeki döngü onda bir delik değil, kendi başına bir bölge oluşturur: birini diğerinden <Command id="SUBTRACT" /> çıkarır. Bölge kenarları olarak çizilir ve kenarlarına kenetlenir; Özellikler paleti alanını ve çevresini gösterir, <Command id="AREA" />, <Command id="LIST" /> ve <Command id="MASSPROP" /> da bunları ölçer. <Command id="UNION" />, <Command id="SUBTRACT" /> ve <Command id="INTERSECT" /> aynı düzlemdeki bölgeleri birleştirir; <Command id="EXTRUDE" />, <Command id="REVOLVE" /> ve <Command id="PRESSPULL" /> onları 3D katılara dönüştürür; <Command id="EXPLODE" /> ise çizgilerini, yaylarını ve çemberlerini geri verir. Komutun tamamı tek bir geri alma adımıdır.

## Missing

AutoCAD'in `DELOBJ` değişkeni yoktur: bir bölgeye giren nesneler burada her zaman silinir. Bir noktanın çevresindeki alandan bölge oluşturabilen BOUNDARY ve bir taramanın sınırından bölge oluşturma da yoktur. Bir bölge tutamaçlarıyla düzenlenemez: tutamaçlar görünür ama birini sürüklemek hiçbir şeyi değiştirmez. Kenarları Quick modunda <Command id="TRIM" /> ve <Command id="EXTEND" /> için kesme ya da sınır kenarı olarak kullanılamaz; eliptik ya da spline kenarlı bir bölge <Command id="HATCH" /> ile taranamaz. MellowCAD'de olmayan yüzey nesneleriyle (surface) birleştirilen bölgeler ve Özellikler paletindeki Material satırı da yoktur.

## Questions

### AutoCAD'de REGION komutu nasıl kullanılır?

REGION komutunu (ya da `REG`) çalıştırın, kapalı şekilleri ya da uç uca bir şekli kapatan çizgileri seçin ve Enter tuşuna basın. Örnek oturumda dört çizgiyi ve bir çemberi çevreleyen pencere iki bölge oluşturur; komut satırı da çıkarılan iki döngüyü ve oluşturulan iki bölgeyi sayar.

### REGION neden bölge oluşturmuyor?

Şekil uç uca kapalı değildir. Kesişen ya da birbirine ulaşmadan biten çizgiler hiçbir şeyi kapatmaz: REGION açık nesneleri yalnızca uçlarından zincirler ve kıl kadar bir boşluk bile zinciri atmaya yeter. Papyon gibi kendisini kesen bir döngü reddedilir ve kendi kendini kesme (self intersections) başlığı altında sayılır. Uçları 0 yarıçaplı <Command id="FILLET" /> ile birleştirin ya da taşan kısmı <Command id="TRIM" /> ile budayın ve yeniden deneyin.

### Delikli bölge nasıl oluşturulur?

Dış hattan bir bölge, delikten bir bölge oluşturun, ardından <Command id="SUBTRACT" /> çalıştırın: dış hattı seçin, Enter, deliği seçin, Enter. Sonuç tek bir bölgedir ve <Command id="EXTRUDE" /> onu içinden delik geçen bir katıya dönüştürür.

### Bölgenin alanı nasıl bulunur?

Bölgeyi seçin ve Özellikler paletinde Alan satırını okuyun ya da <Command id="AREA" /> çalıştırın, <Keyword command="AREA" id="Object" /> seçin ve bölgeyi seçin. <Command id="MASSPROP" /> buna çevreyi, ağırlık merkezini ve atalet momentlerini ekler.
