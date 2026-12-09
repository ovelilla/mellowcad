---
title: "AutoCAD ROTATE komutu"
metaTitle: "AutoCAD ROTATE komutu (RO): döndürme, Reference"
description: "AutoCAD ROTATE (RO) nasıl kullanılır, istem istem: temel nokta ve açı, aslını korumak için Copy, bir açıya döndürmek için Reference. Ücretsiz deneyin."
figure: "Bir dikdörtgen Copy ile köşesi etrafında 30° döndürülmüş, aslı korunmuş."
sourceHash: "0e5ae021e108"
---

ROTATE (döndür) seçtiğiniz nesneleri bir temel nokta etrafında döndürür: nesneleri seçin, temel noktayı verin, ardından açıyı; açı yazılır ya da temel noktaya göre yönü açıyı veren bir nokta olarak seçilir. İlk satırı hangi yönün pozitif olduğunu (varsayılan olarak saat yönünün tersi, ANGDIR) ve 0'ın nerede olduğunu (ANGBASE) bildirir. Açı isteminde Enter son döndürmeyi yineler; yeni bir çizimde bu 0'dır. Nesneler temel noktadan geçen, UCS'nin Z eksenine paralel bir eksen etrafında döner; bu yüzden 3D'de yüksekliklerini korurlar. Döndürme Geri al ile geri alınan tek adımdır.

## Options

### Copy

Bir kopyayı döndürür ve nesneleri yerinde bırakır; <Message id="rotatingCopy" /> der. Ardından istem açıyı yeniden sorar.

### Reference

Elinizdeki bir açıdan istediğiniz açıya döndürür: referans açıyı (yazılarak ya da onu ölçen iki noktayla), ardından yeni açıyı sorar ve aradaki fark kadar döndürür. Eğik bir kenarı yataya getirmek için iki ucunu referans olarak seçin ve 0 yazın.

### Points

Reference seçeneğinin yeni açı isteminde: yeni açı, seçtiğiniz iki nokta arasındaki çizginin açısıdır; böylece nesneler önceden çizilmiş bir kenarla hizalanır.

## Missing

Açıyı verirken döndürülen küme imleci her nesnenin rengiyle izler, ama çizgi tipiyle ya da çizgi kalınlığıyla değil.

## Questions

### AutoCAD'de ROTATE kısayolu nedir?

`RO`, ardından Enter ya da Space tuşu. Komutun tam adı da çalışır; `_ROTATE` ise AutoCAD'in her dil sürümünde çalışır.

### Bir nesne başka bir nesneyle hizalanacak şekilde nasıl döndürülür?

<Keyword id="Reference" /> seçin, nesnenin kenarı boyunca iki nokta seçin, ardından <Keyword id="Points" /> seçin ve nesnenin izlemesi gereken çizgi boyunca iki nokta seçin.

### Nesne aslı korunarak nasıl döndürülür?

Açıyı vermeden önce <Keyword id="Copy" /> seçin: kopya döner, asıl nesne yerinde kalır.

### ROTATE neden ters yöne döndürüyor?

Pozitif açı, ilk satırdaki ANGDIR değerinin bildirdiği gibi saat yönünün tersine döndürür. Saat yönünde döndürmek için `-30` gibi negatif bir açı yazın.
