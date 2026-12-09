---
title: "AutoCAD DIMCONTINUE komutu"
metaTitle: "AutoCAD DIMCONTINUE komutu: zincirleme ölçü"
description: "AutoCAD DIMCONTINUE (DCO) ölçüleri son ölçüden uç uca nasıl zincirler, istem istem: sonraki noktalar, Select ve Undo. Tarayıcıda ücretsiz deneyin."
figure: "Basamaklı bir profil 30 ölçülendirilir, sonra aynı çizgi üzerinde 40 ve 30 ile sürdürülür: iki başlangıç noktası, ardından iki kez Enter."
sourceHash: "11fa474694fd"
---

DIMCONTINUE uç uca bir ölçü zinciri çizer: her ölçü bir öncekinin ikinci ölçü bağlama çizgisinden başlar ve aynı ölçü çizgisi üzerinde, verdiğiniz sonraki noktaya kadar ölçer. Çizim açıldığından beri yapılan son doğrusal ya da hizalı ölçüyü sürdürür; bu yüzden genellikle <Command id="DIMLINEAR" /> ya da <Command id="DIMALIGNED" /> komutundan sonra kullanılır; böyle bir ölçü yoksa hangisinin sürdürüleceğini sorar. Komut satırı her ölçünün değerini, ölçü yapıldıkça yazar. Başlangıç noktası isteminde Enter <Keyword id="Select" /> seçeneğini seçer; orada Enter ise komutu, Esc gibi, sona erdirir.

AutoCAD'de olduğu gibi her yeni ölçü temel ölçünün doğrultusunda ölçer, onun ölçülendirme stilini ve katmanını alır; renk, çizgi tipi ve çizgi kalınlığı ise geçerli olanlardır.

## Options

### Select

Sürdürülecek ölçüyü ister: doğrusal ya da hizalı bir ölçüyü, devam edilecek ölçü bağlama çizgisinin yakınından seçin. Burada yazılan bir nokta da seçim yapar. Yarıçap ya da çap ölçüsü <Message id="associativeDimensionRequired" /> iletisiyle reddedilir ve soru yeniden sorulur.

### Undo

Zincirin son ölçüsünü geri alır ve bir öncekinden devam eder; bu, ölçü sayısı kadar yinelenebilir. Hiç ölçü kalmayınca yanıtı <Message id="commandCompletelyUndone" /> olur ve istem açık kalır.

## Missing

Ölçü ilişkisel değildir: zincir ölçtüğü nesneleri izlemez. Açısal bir ölçü sürdürülemez: AutoCAD son yapılan ya da seçilen açısal ölçüyü sürdürür; burada son yapılan açısalsa komut bir ölçü ister, seçilen açısal ölçü ise yarıçap ölçüsü gibi reddedilir. Koordinat ölçüleri (ordinate) henüz yok.

## Questions

### AutoCAD'de DIMCONTINUE kısayolu nedir?

`DCO` yazıp Enter ya da Space tuşuna basın. Tam adı da çalışır; `_DIMCONTINUE` ise AutoCAD'in her dilinde çalışır.

### DIMCONTINUE ile DIMBASELINE arasındaki fark nedir?

DIMCONTINUE ölçüleri tek bir çizgi üzerinde uç uca dizer; her biri bir öncekinin bittiği yerden başlar. <Command id="DIMBASELINE" /> ise hepsini aynı ölçü bağlama çizgisinden ölçer ve her birini bir çizgi daha dışarıya koyar.

### Son ölçü olmayan bir ölçüden nasıl devam edilir?

İlk istemde Enter tuşuna basın ya da <Keyword id="Select" /> seçeneğini seçin ve ölçüyü, devam edilecek ölçü bağlama çizgisinin yakınından seçin: zincir oradan uzar.

### DIMCONTINUE neden ölçü seçmemi istiyor?

Sürdürecek bir ölçü yoktur: çizim açıldığından beri doğrusal ya da hizalı bir ölçü yapılmamıştır (AutoCAD'de de bir çizim açıldıktan sonra böyledir) ya da yapılan son ölçü açısaldır. Devam edilecek ölçüyü seçin.
