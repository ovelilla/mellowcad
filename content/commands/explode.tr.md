---
title: "AutoCAD EXPLODE komutu"
metaTitle: "AutoCAD EXPLODE komutu (X): patlatma"
description: "AutoCAD EXPLODE (X) nasıl kullanılır: polyline çizgi ve yaylara, blok nesnelerine, yazı satırlara, tarama çizgilerine ayrılır. Tarayıcıda ücretsiz deneyin."
figure: "Tek bir polyline olan bir dikdörtgen dört çizgiye patlatılıyor, ardından çizgilerden biri tek başına siliniyor."
sourceHash: "479cf1cd58d9"
---

EXPLODE (patlat) bileşik bir nesneyi, onu oluşturan nesnelere ayırır. Nesneleri seçip Enter tuşuna basın: polyline orta çizgisi boyunca çizgilere ve yaylara, blok referansı bir düzey aşağıya inerek bloğunun nesnelerine, çok satırlı yazı gösterdiği her satır için bir tek satırlı yazıya, desenli tarama da deseninin çizgilerine dönüşür. Her parça nesnenin katmanını ve özelliklerini korur; bir bloğun parçaları ise kendi özelliklerini korur. Genişliği olan bir polyline genişliğini kaybeder ve EXPLODE bunu bildirir. Çizgiler, çemberler, yaylar, tek satırlı yazılar ve ölçüler patlatılamaz: seçilirken reddedilirler; spline, elips ve dolu (solid) tarama ise seçim kapandığında reddedilir. Patlatma, Geri al ile geri alınan tek bir adımdır.

## Missing

AutoCAD'in çizgilere, oklara ve yazıya ayırdığı, MellowCAD'in ise reddettiği ölçüler. Deseni burada bulunmayan bir tarama, dolu tarama gibi reddedilir; patlatılan çok satırlı yazı ise fontun onu çizdiği yerde, AutoCAD'deki konumundan çok az kaymış olarak durur.

## Questions

### AutoCAD'de EXPLODE kısayolu nedir?

`X`, ardından Enter ya da Space tuşu. Tam adı da çalışır; `_EXPLODE` ise AutoCAD hangi dilde olursa olsun çalışır.

### AutoCAD'de EXPLODE nasıl geri alınır?

Hemen ardından <Command id="U" /> yazın ya da Ctrl+Z tuşlarına basın: patlatma tek bir geri alma adımıdır. Daha sonra, <Command id="JOIN" /> uç uca birleşen çizgi ve yayları yeniden tek bir polyline yapar; <Command id="BLOCK" /> da nesneleri yeniden tek bir blok yapar.

### AutoCAD'de yazı patlatılabilir mi?

Çok satırlı yazı, evet: her satırı bir tek satırlı yazı olur. Tek satırlı yazı zaten en küçük parçadır ve EXPLODE onu reddeder.

### AutoCAD'de blok nasıl patlatılır?

Blok referansını seçip Enter tuşuna basın: referans, bloğunun nesnelerine, onları çizdiği yerde dönüşür. İçindeki bir blok, blok olarak kalır: onu da ayrıca patlatın. Öznitelikler değerleri olmadan, tanımları olarak geri gelir.
