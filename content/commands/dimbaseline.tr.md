---
title: "AutoCAD DIMBASELINE komutu"
metaTitle: "AutoCAD DIMBASELINE komutu (DBA)"
description: "AutoCAD DIMBASELINE (DBA) ölçüleri tek bir ortak başlangıçtan dizer, istem istem: sonraki noktalar, aralık, Select ve Undo. Tarayıcıda ücretsiz deneyin."
figure: "Basamaklı bir profil sol kenarından 30 ölçülendirilir, ardından aynı kenardan 70 ve 100; her biri bir çizgi daha dışarıda."
sourceHash: "619fc0d438e9"
---

DIMBASELINE, hepsi aynı ölçü bağlama çizgisinden, yani ortak başlangıçtan ölçen ölçüler çizer: her ölçü son ölçünün birinci ölçü bağlama çizgisinden verdiğiniz sonraki noktaya kadar gider ve ölçü çizgisi bir adım daha dışarıda durur. Çizim açıldığından beri yapılan son doğrusal ya da hizalı ölçüden başlar; bu yüzden genellikle <Command id="DIMLINEAR" /> ya da <Command id="DIMALIGNED" /> komutundan sonra kullanılır; böyle bir ölçü yoksa hangisinden başlanacağını sorar. Komut satırı her ölçünün değerini, ölçü yapıldıkça yazar. Başlangıç noktası isteminde Enter <Keyword id="Select" /> seçeneğini seçer; orada Enter ise komutu, Esc gibi, sona erdirir.

Adım, geçerli ölçülendirme stilinin ortak başlangıç aralığıdır (ISO-25'te 3.75), temel ölçünün genel ölçeğiyle çarpılır. AutoCAD'de olduğu gibi her yeni ölçü temel ölçünün doğrultusunda ölçer, onun ölçülendirme stilini ve katmanını alır; renk, çizgi tipi ve çizgi kalınlığı ise geçerli olanlardır.

## Options

### Select

Temel ölçüyü ister: doğrusal ya da hizalı bir ölçüyü, ölçmeye başlanacak ölçü bağlama çizgisinin yakınından seçin. Burada yazılan bir nokta da seçim yapar. Yarıçap ya da çap ölçüsü <Message id="associativeDimensionRequired" /> iletisiyle reddedilir ve soru yeniden sorulur.

### Undo

Yapılan son ölçüyü geri alır ve bir öncekinden devam eder; bu, ölçü sayısı kadar yinelenebilir. Hiç ölçü kalmayınca yanıtı <Message id="commandCompletelyUndone" /> olur ve istem açık kalır.

## Missing

Ölçü ilişkisel değildir: ölçüler ölçtükleri nesneleri izlemez. Açısal bir ölçü temel olamaz: AutoCAD son yapılan ya da seçilen açısal ölçüyü kabul eder; burada son yapılan açısalsa komut bir ölçü ister, seçilen açısal ölçü ise yarıçap ölçüsü gibi reddedilir. Koordinat ölçüleri (ordinate) henüz yok.

## Questions

### AutoCAD'de DIMBASELINE kısayolu nedir?

`DBA` yazıp Enter ya da Space tuşuna basın. Tam adı da çalışır; `_DIMBASELINE` ise AutoCAD'in her dilinde çalışır.

### Ortak başlangıçlı ölçülerin aralığı nasıl değiştirilir?

Bu, ölçülendirme stilinin ortak başlangıç aralığıdır: <Command id="DIMSTYLE" /> (`D`) Ölçülendirme stili yöneticisini açar; ayar, AutoCAD'de olduğu gibi Çizgiler sekmesindedir. Daha önce çizilmiş ölçüler yerlerinde kalır; <Command id="DIMSPACE" /> onları yeniden ve eşit aralıklarla dizer.

### Başka bir ölçüden nasıl başlanır?

İlk istemde Enter tuşuna basın ya da <Keyword id="Select" /> seçeneğini seçin ve ölçüyü, ölçmeye başlanacak ölçü bağlama çizgisinin yakınından seçin: her yeni ölçü oradan başlar.

### DIMBASELINE ile DIMCONTINUE arasındaki fark nedir?

DIMBASELINE her ölçüyü aynı ölçü bağlama çizgisinden ölçer ve her birini bir çizgi daha dışarıya koyar. <Command id="DIMCONTINUE" /> ise ölçüleri tek bir çizgi üzerinde uç uca dizer; her biri bir öncekinin bittiği yerden başlar.
