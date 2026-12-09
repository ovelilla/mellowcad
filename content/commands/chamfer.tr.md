---
title: "AutoCAD CHAMFER komutu"
metaTitle: "AutoCAD CHAMFER komutu (CHA): pah kırma"
description: "AutoCAD CHAMFER (CHA) komutu nasıl kullanılır, istem istem: iki mesafe, iki çizgi ya da polyline köşeleri, Multiple, Shift. Tarayıcıda ücretsiz deneyin."
figure: "Dört çizgi, ardından ikisi için de Distance 10 ve Multiple: iki köşeye pah kırılır, ikisi keskin bırakılır."
sourceHash: "e43c5b72ffc8"
---

CHAMFER (pah kır), iki çizgi arasındaki köşeyi düz bir pahla keser. Önce birinci çizgiyi, sonra ikinciyi seçin: her biri paha kadar budanır ya da uzatılır, birincisi birinci mesafe, ikincisi ikinci mesafe kadar; pah da onları birleştirir. İki çizgide, bir polyline'ın iki düz parçasında ya da bir çizgi ile bir polyline'da çalışır; sonuncusunda onları tek bir polyline'da birleştirir. AutoCAD'de olduğu gibi ilk satırı, çizimde saklanan geçerli mesafeleri söyler; varsayılan olan ikisinin de 0 olması, çizgilerin buluştuğu keskin bir köşe yapar. İkinci çizgiyi seçerken oluşacak köşe çizgilerin üzerinde gösterilir.

## Options

### Undo

Bu çalışmadaki son pahı ve onunla birlikte mesafelerde yapılan bir değişikliği geri alır.

### Polyline

Bir 2D polyline sorar ve her köşesine pah kırar, ardından kaç çizgiye pah kırıldığını ve kırılmayanların nedenini söyler.

### Distance

Birinci ve ikinci pah mesafesini sorar. İkincisi birinciyi önerir; orada Enter pahı eşit yapar, dik bir köşede 45 derece.

### Multiple

Her pahtan sonra, Enter ya da Esc tuşuna kadar, birinci çizgiyi sormaya devam eder.

## Missing

Pahı bir mesafe ve bir açıyla belirleyen Angle, Method ve Trim: CHAMFER her zaman iki mesafeyle çalışır ve çizgileri her zaman budar. AutoCAD'de pah ikinci çizginin çizgi tipi ölçeğini alır, burada almaz.

## Questions

### AutoCAD'de CHAMFER kısayolu nedir?

`CHA`, ardından Enter veya Space. Tam adı da çalışır, AutoCAD'in her dilinde `_CHAMFER` de.

### AutoCAD'de 45 derece pah nasıl kırılır?

<Keyword id="Distance" /> seçin, mesafeyi yazın ve ikinci mesafede Enter tuşuna basın: dik bir köşede iki eşit mesafe 45 derecelik bir pah yapar.

### CHAMFER ile FILLET arasındaki fark nedir?

CHAMFER iki çizgiyi düz bir pahla birleştirir; <Command id="FILLET" /> ise ikisine de teğet bir yayla. İkisi de çizgileri ona kadar budar ya da uzatır; ikisi de 0 ile ya da ikinci çizgide Shift tuşu basılıyken keskin bir köşe yapar.

### AutoCAD'de CHAMFER neden çalışmıyor?

Nedenini söyler: bir mesafe çizgisinin ucunu aşınca <Message id="chamferDistanceTooLarge" />, paralel çizgiler için <Message id="linesParallel" />, bir yay ya da çember için <Message id="chamferRequiresLines" />. İki mesafe de 0 iken pah değil, köşe yapar.

### Bir dikdörtgenin bütün köşelerine nasıl pah kırılır?

Dikdörtgen bir polyline'dır: <Keyword id="Polyline" /> seçip onu seçin; her köşeye geçerli mesafelerle pah kırılır.
