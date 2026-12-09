---
title: "AutoCAD ARRAYPOLAR komutu"
metaTitle: "AutoCAD ARRAYPOLAR komutu: kutupsal çoğaltma"
description: "AutoCAD ARRAYPOLAR komutu nasıl kullanılır, istem istem: merkez, öğe sayısı, aradaki ya da doldurulan açı, döndürülen öğeler. Tarayıcıda ücretsiz deneyin."
figure: "Bir flanştaki delik, flanşın merkezi çevresinde çoğaltılır: tam bir turda 8 öğe."
sourceHash: "efed541dea7f"
---

ARRAYPOLAR bir seçimi bir merkez noktası çevresinde, tek bir çoğaltma nesnesi olarak kopyalar. Nesneleri sorar, türü ve çoğaltmanın ilişkisel olup olmadığını söyler, merkez noktasını sorar ve çoğaltmayı hemen gösterir: tam bir tur üzerinde 6 öğe, her biri döndükçe kendisi de döner. Ardından, AutoCAD'de olduğu gibi, tek bir istem Enter onu oluşturana kadar çoğaltmayı seçenekleri ya da önizlemenin tutamaçlarıyla canlı olarak düzenler. Seçilen nesneler ilk öğe olur.

## Options

### ASsociative

Varsayılan olan <Keyword id="Yes" />, tutamaçlarının ve Özellikler paletinin sonradan değiştirdiği tek bir çoğaltma nesnesi oluşturur; <Keyword id="No" /> seçilen nesnelerin yanında ayrı kopyalar oluşturur. Yanıt oturum boyunca saklanır, ARRAYRECT ve ARRAYPATH için de.

### Items

Öğe sayısı, 1 ile 32767 arası; doldurdukları açı korunur.

### Angle between

Bir öğeden sonrakine olan açı. Doldurulan açı, yönü korunarak bu adımların toplamı olur; 360°'ye ulaştıklarında da tam bir tur olur.

### Fill angle

Öğelerin doldurduğu açı: pozitifse saat yönünün tersine, negatifse saat yönünde; öğe sayısı korunur. Tam bir turda öğeler, bir turun öğe sayısına bölümü kadar aralıklıdır; daha azında sonuncusu açının sonuna gelir.

### ROTate items

Varsayılan olan <Keyword id="Yes" />, her öğeyi merkez çevresinde dönerken döndürür; <Keyword id="No" /> onu yalnızca taşır, böylece her öğe ilki gibi durur.

### eXit

Enter gibi, çoğaltmayı oluşturur ve komutu bitirir.

## Missing

Base point; uzayda bir eksen çevresinde çoğaltma için Axis of rotation; öğe halkaları ve Z boyunca üst üste kopyalar için ROWs ve Levels; bir değeri çizimin parametrelerine bağlayan Expression. Çoğaltmanın tutamaç menüleri (Stretch Radius, Item Count, Fill Angle…) ve aralarında Ctrl ile dolaşma.

## Questions

### AutoCAD'de kutupsal çoğaltma nasıl yapılır?

`ARRAYPOLAR` yazın, nesneleri seçin, Enter tuşuna basın ve merkez noktasını seçin; ya da <Command id="ARRAY" /> için `AR` yazıp nesnelerden sonra <Keyword command="ARRAY" id="POlar" /> seçin. Ardından kaç tane olacağını ayarlamak için <Keyword id="Items" /> seçin ve oluşturmak için Enter tuşuna basın.

### Nesneler çemberin bir bölümü boyunca nasıl çoğaltılır?

<Keyword id="Fill angle" /> seçin ve açıyı yazın: 180 öğeleri yarım çember üzerine saat yönünün tersine, -180 saat yönünde dizer. Öğe sayısı korunur, ilki ve sonuncusu açının iki ucunda olur.

### Öğelerin dönmesi nasıl engellenir?

<Keyword id="ROTate items" /> seçin ve <Keyword id="No" /> yanıtını verin: her öğe dönmeden merkez çevresinde taşınır.

### Kutupsal çoğaltmanın yarıçapı nasıl değiştirilir?

Çoğaltmayı seçin ve temel noktadaki kare tutamacını merkeze doğru ya da merkezden uzağa sürükleyin: merkeze olan mesafe yeni yarıçaptır. Ya da Özellikler paletinde Yarıçap değerini yeniden yazın.
