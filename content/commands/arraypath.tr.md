---
title: "AutoCAD ARRAYPATH komutu"
metaTitle: "AutoCAD ARRAYPATH komutu: yol boyunca çoğaltma"
description: "AutoCAD ARRAYPATH komutu nasıl kullanılır, istem istem: yol eğrisi, Measure ya da Divide, öğe sayısı ve hizalanmaları. Tarayıcıda ücretsiz deneyin."
figure: "Bir yayın başındaki küçük bir kare, yay boyunca çoğaltılır: Divide, 7 öğe, her biri yayla birlikte döner."
sourceHash: "d0d77418d682"
---

ARRAYPATH bir seçimi bir yol boyunca, yani bir çizgi, yay, çember ya da polyline boyunca, tek bir çoğaltma nesnesi olarak kopyalar. Nesneleri sorar, türü ve çoğaltmanın ilişkisel olup olmadığını söyler, yol eğrisini sorar ve çoğaltmayı hemen gösterir: öğeler seçimin boyutunun bir buçuk katı aralıklarla, yola sığdığı kadar, her biri yolun döndüğü gibi dönerek dizilir. Açık bir yol, tıkladığınız yere yakın uçtan başlar; bir çember ise 0 açısından saat yönünün tersine gider. Ardından, AutoCAD'de olduğu gibi, tek bir istem Enter onu oluşturana kadar çoğaltmayı seçenekleri ya da önizlemenin tutamaçlarıyla canlı olarak düzenler. Seçilen nesneler yerinde kalır, ilk öğe olarak.

## Options

### ASsociative

Varsayılan olan <Keyword id="Yes" />, tutamaçlarının ve Özellikler paletinin sonradan değiştirdiği tek bir çoğaltma nesnesi oluşturur; <Keyword id="No" /> seçilen nesnelerin yanında ayrı kopyalar oluşturur. Yanıt oturum boyunca saklanır, ARRAYRECT ve ARRAYPOLAR için de.

### Method

Varsayılan olan <Keyword id="Measure" />, öğeleri belirli bir mesafe arayla, sığdığı kadar yerleştirir; <Keyword id="Divide" /> belirli sayıda öğeyi bütün yola eşit olarak dağıtır, açık bir yolun her ucuna birer öğe gelir.

### Items

Divide ile öğe sayısı. Measure ile önce aralarındaki mesafe, sonra en fazla sığan sayıya kadar kaç tane olacağı; komut bu en fazla sayıyı söyler. <Keyword id="Fill entire path" /> hepsini alır.

### Align items

Varsayılan olan <Keyword id="Yes" />, her öğeyi yolun başlangıcından itibaren döndüğü kadar döndürür; <Keyword id="No" /> öğeyi yalnızca yol boyunca taşır.

### eXit

Enter gibi, çoğaltmayı oluşturur ve komutu bitirir.

## Missing

Çoğaltma yolunu izlemez: yolu sonradan düzenlerseniz çoğaltma oluşturulduğu yolu korur. Spline'lar, elipsler ve 3D polyline'lar henüz yol olamaz, UCS düzleminin dışındaki bir yol da. Base point, Tangent direction, Rows, Levels, Z direction ve Expression sunulmaz, yol isteminde bir grup da; çoğaltmanın tutamaçlarının menüsü yoktur.

## Questions

### AutoCAD'de nesneler bir eğri boyunca nasıl çoğaltılır?

`ARRAYPATH` yazın, nesneleri seçin, Enter tuşuna basın ve yolu başlamak istediğiniz uca yakın bir yerden seçin; ya da <Command id="ARRAY" /> için `AR` yazıp nesnelerden sonra <Keyword command="ARRAY" id="PAth" /> seçin. Sonra aralığı ya da öğe sayısını ayarlayın ve oluşturmak için Enter tuşuna basın.

### Yol boyunca çoğaltma neden yolu izlemiyor?

Burada bir çoğaltma, yolu oluşturulduğu andaki haliyle korur: yolu sonradan taşırsanız ya da uzatırsanız çoğaltma olduğu gibi kalır; AutoCAD'in ilişkisel yol çoğaltması ise onu izlerdi. Yolu silmek de çoğaltmayı bırakır. Öğeler yolla birlikte dönmüyorsa <Keyword id="Align items" /> seçin ve <Keyword id="Yes" /> yanıtını verin.

### Yol boyunca çoğaltmanın yönü nasıl değiştirilir?

Yolu diğer ucuna yakın bir yerden seçin: açık bir yol, tıklanan yere yakın uçtan başlar. Bir çember her zaman 0 açısından saat yönünün tersine gider.

### Öğeler bütün yol boyunca eşit aralıklarla nasıl dizilir?

<Keyword id="Method" />, ardından <Keyword id="Divide" />, ardından <Keyword id="Items" /> seçin ve kaç tane olacağını yazın: öğeler eşit dağıtılır, açık bir yolda ilki ve sonuncusu uçlara gelir.
