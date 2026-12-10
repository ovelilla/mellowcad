---
title: "AutoCAD LTSCALE komutu: çizgi tipi ölçeği"
metaTitle: "AutoCAD çizgi tipi ölçeği: LTSCALE (LTS)"
description: "AutoCAD LTSCALE (LTS) tüm çizimin çizgi tipi ölçeğini nasıl ayarlar, böylece kesik çizgi her boyutta parçalarını gösterir. Tarayıcıda ücretsiz deneyin."
before: "4 metre uzunluğunda bir plaka; deliği HIDDEN, eksenleri CENTER ile, varsayılan çizgi tipi ölçeği 1'de çizilmiş: çizgi parçaları görülemeyecek kadar ince."
figure: "LTSCALE 20'den sonra aynı plaka: deliğin ve eksenlerin çizgi parçaları 20 kat uzun çiziliyor."
sourceHash: "33b956c956fa"
---

LTSCALE genel çizgi tipi ölçek faktörünü ayarlar: çizimdeki her kesik çizgi tipinin çizgi parçalarının ve boşluklarının ne uzunlukta olacağını. Geçerli değeri (yeni bir çizimde 1.0000) önererek yeni faktörü sorar: 2 her çizgi parçasını iki kat uzun, 0.5 yarı uzunlukta yapar. Faktör 0'dan büyük olmalıdır, aksi hâlde <Message id="positiveNonzero" /> der ve yeniden sorar; `1/2` ve `1e3` sayı olarak okunur. Bir değişiklik tüm çizimi yeniden çizer (AutoCAD 2027'nin yazdığı gibi `Regenerating model.`) ve çizimle birlikte kaydedilir; <Command id="U" /> ile geri alınan bir adımdır. Bir komutun içinde kesme işaretiyle, `'LTSCALE` olarak yazıldığında, çizim o komut bitince yeniden çizilir.

Çizgi tipleri, kâğıt boyutundaki bir çizim için yapılmış desenlerdir: milimetre cinsinden 4 metre genişliğindeki bir çizimde, yaklaşık 51 birim uzunluğundaki CENTER deseni çizim boyunca 80 kadar kez tekrarlanır ve görülemeyecek kadar incedir; tek bir desenden kısa olan çizgi ise düz çizilir. Kullanılacak ölçek genellikle çizimin kendi ölçeğidir: 1:20 okunacak bir çizim için 20, 1:50 için 50.

## Missing

Global scale factor değeri LTSCALE, Current object scale değeri CELTSCALE olan Linetype Manager. Kâğıt alanı olmadığından PSLTSCALE ve MSLTSCALE. BATTING gibi karmaşık çizgi tiplerinin şekilleri; bunlar boşlukları olarak çizilir.

## Questions

### AutoCAD'de LTSCALE kısayolu nedir?

`LTS`, ardından Enter ya da Space tuşu. Tam adı da çalışır; `_LTSCALE` ise AutoCAD hangi dilde olursa olsun çalışır.

### Kesik çizgim neden düz çizgi olarak görünüyor?

Deseni geçerli ölçekte çizime uymuyordur. Deseninin bir tekrarından kısa olan çizgi düz çizilir; küçük bir ölçekte uzun bir çizgi ise çizgi parçalarını o kadar sık dizer ki düz görünür. Çizgi parçaları görünene kadar büyük bir çizimde LTSCALE'i artırın, küçük bir çizimde azaltın.

### Hangi LTSCALE değeri kullanılmalı?

Çizimin ölçeği: milimetre cinsinden, 1:50 okunacak bir çizimde `50`. Kâğıt boyutundaki bir çizim için 1.

### LTSCALE ile çizgi tipinin kendisi arasındaki fark nedir?

<Command id="LINETYPE" /> ile ya da katmanla ayarlanan çizgi tipi desendir: çizgi parçaları, noktalar ve boşluklar. LTSCALE bu desenin ne uzunlukta çizileceğidir; çizimdeki her nesne için aynı faktördür.
