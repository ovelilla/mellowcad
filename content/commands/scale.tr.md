---
title: "AutoCAD SCALE komutu"
metaTitle: "AutoCAD SCALE komutu (SC): ölçekleme, Reference"
description: "AutoCAD SCALE (SC) nesneleri temel nokta etrafında nasıl ölçekler, istem istem: çarpan, Copy ve bilinen bir uzunluk için Reference. Ücretsiz deneyin."
figure: "Bir plaka ve deliği, köşesi etrafında Reference ile bir kopya üzerinde ölçeklenmiş: 40 uzunluğundaki kenar seçilmiş, sonra 60 yapılmış."
sourceHash: "005829bf17ad"
---

SCALE (ölçekle) seçtiğiniz nesneleri, yerinde kalan bir temel nokta etrafında büyütür ya da küçültür: 2 çarpanı onları iki katına çıkarır, 0.5 yarıya indirir, her yönde aynı oranda. Nesneleri seçin, temel noktayı seçin, ardından çarpanı yazın ya da imleci hareket ettirip tıklayın: nesneler imleci izler. Orada hiçbir şey yazmadan Enter, son kullanılan çarpanla ölçekler. Her çalıştırma Geri al ile geri alınan tek adımdır.

Aldığı her şeyi AutoCAD'in yaptığı gibi ölçekler: bir taramanın deseni sınırıyla birlikte büyür, bir ölçü yeni uzunluğunu ölçer, düzlemin üstündeki bir nesne de temel noktaya göre Z yönünde ölçeklenir.

## Options

### Copy

Bir kopyayı ölçekler ve nesneleri olduğu gibi bırakır: <Message id="scalingCopy" /> der ve çarpanı yeniden sorar; <Keyword id="Copy" /> listede kalır.

### Reference

Yazılan ya da iki nokta olarak seçilen bir referans uzunluğu, ardından olması gereken uzunluğu sorar: çarpan, yeni uzunluğun referansa oranıdır. Yeni uzunluk yazılır ya da temel noktaya uzaklığı bu uzunluk olan bir nokta olarak verilir; <Keyword id="Points" /> ise bunun yerine iki nokta sorar ve aralarını ölçer. İki uzunluk da son verilenleri önerir; yeni bir çizimde 1.

## Missing

<Keyword id="Points" /> seçeneğinin birinci ya da ikinci noktasında Enter komutu ölçeklemeden bitirir; AutoCAD ise o anda imlecin gösterdiği değerle ölçekler. Çok küçük bir çarpan sessizce uygulanır; AutoCAD ise onu yok saydığını bildirir. Sürüklenen nesneler <Command id="MOVE" /> komutundaki gibi, yalnızca renkleriyle çizilir.

## Questions

### AutoCAD'de SCALE kısayolu nedir?

`SC`, ardından Enter ya da Space tuşu. `_SCALE` AutoCAD'in her dil sürümünde çalışır.

### AutoCAD'de referansla ölçekleme nasıl yapılır?

Çarpan isteminde <Keyword id="Reference" /> seçin, uzunluğunu bildiğiniz bir kenarın iki ucunu seçin, ardından olması gereken uzunluğu yazın. Seçilen her şey yeni uzunluğun eskisine oranı kadar ölçeklenir; böylece yanlış boyutta bir çizim, bilinen tek bir ölçüden doğru boyuta gelir.

### Nesne aslı korunarak nasıl ölçeklenir?

Çarpan isteminde <Keyword id="Copy" /> seçin: kopya ölçeklenir, asıl nesne olduğu yerde kalır.

### Çizgi tipi ölçeği nasıl değiştirilir?

SCALE ile değil; o, nesnelerin boyutunu değiştirir. <Command id="LTSCALE" /> her çizgi tipinin çizgi ve boşluklarının ne uzunlukta çizileceğini ayarlar.

### Çizdirme ya da layout ölçeği nasıl ayarlanır?

MellowCAD'de layout, görüntü penceresi (viewport) ya da çizdirme yoktur: model alanında gerçek boyutta çizersiniz ve SCALE nesnelerin kendi boyutunu değiştirir, nasıl çizdirileceklerini değil.
