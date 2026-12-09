---
title: "AutoCAD JOIN komutu"
metaTitle: "AutoCAD JOIN komutu (J): birleştirme"
description: "AutoCAD JOIN (J) nasıl kullanılır: birleşen çizgi ve yaylar polyline, doğrusal çizgiler tek çizgi, yaylar çember, eğriler spline olur. Ücretsiz deneyin."
figure: "Tek bir polyline olarak birleştirilen üç çizgi; OFFSET tek bir seçimle onu bütünüyle izliyor."
sourceHash: "c4f26ede4174"
---

JOIN (birleştir) birkaç nesneden tek bir nesne yapar. İstediğiniz kadar nesne seçip Enter tuşuna basın: uç uca birleşen çizgi ve yaylar tek bir polyline olur, aralarında bir polyline varsa ona eklenir; aynı doğru üzerindeki çizgiler, aralarında boşluk olsa da tek çizgi olur; aynı çemberin yayları tek yay olur ve çemberi kapattıklarında JOIN çembere dönüştürüp dönüştürmeyeceğini sorar: varsayılan <Keyword id="Yes" />, yay olarak bırakmak için <Keyword id="No" />. Aynı elipsin eliptik yayları tek yay olur; birleşen eğriler arasında bir spline ya da eliptik yay varsa sonuç spline olur. Ardından ne oluşturduğunu ve kaç nesneyi dışarıda bıraktığını bildirir. Polyline yalnızca uçlarından birleşir, kapalı bir polyline hiçbir şeyle birleşmez. Birleştirme, Geri al ile geri alınan tek bir adımdır.

## Options

### cLose

Kaynak, tek başına seçilmiş bir eliptik yay olduğunda: elipsini tamamlar.

## Missing

Kaynak olarak tek başına seçilmiş bir çizgi, yay ya da polyline için AutoCAD'in kendi adımı (`Select lines to join to source:`): burada hiçbir şey birleştirmez. Tek başına seçilmiş kapalı bir nesne; AutoCAD bunun için yeniden sorar. Helisler, eğik bir düzlemde ya da ters duran nesneler ve tek bir düzlemde bulunmayan çizgiler; AutoCAD bunları bir 3D polyline olarak birleştirir ya da düzleştirip polyline yapar.

## Questions

### AutoCAD'de JOIN kısayolu nedir?

`J`, ardından Enter ya da Space tuşu. Tam adı da çalışır; `_JOIN` ise AutoCAD hangi dilde olursa olsun çalışır.

### AutoCAD'de çizgiler nasıl polyline yapılır?

JOIN'i çalıştırın, çizgileri (isterseniz bir pencereyle) seçin ve Enter tuşuna basın: uç uca birleşenler tek bir polyline olur.

### AutoCAD'de JOIN neden çalışmıyor?

Nesneler uç uca ve aynı düzlemde tam olarak birleşmelidir: bir boşluk ya da kesişme onları dışarıda bırakır ve JOIN kaç tanesini attığını söyler. Aralarında boşluk olsa da yalnızca aynı doğru üzerindeki çizgiler, aynı çemberin yayları ve aynı elipsin yayları birleştirilir. Kapalı bir polyline hiçbir şeyle birleşmez.

### Yaylar nasıl çembere dönüştürülür?

Çemberin tamamını kaplayan, aynı çembere ait yayları seçip Enter tuşuna basın: JOIN bunları çembere dönüştürüp dönüştürmeyeceğini sorar; varsayılan olan <Keyword id="Yes" /> dönüştürür.
