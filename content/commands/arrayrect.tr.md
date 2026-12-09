---
title: "AutoCAD ARRAYRECT komutu"
metaTitle: "AutoCAD ARRAYRECT komutu: dikdörtgen çoğaltma"
description: "AutoCAD ARRAYRECT komutu nasıl kullanılır, istem istem: sütunlar, satırlar ve düzeyler, aralıkları, ilişkisel olup olmadığı. Tarayıcıda ücretsiz deneyin."
figure: "Bir kare ve içindeki çember 5 sütun ve 3 satırda, 16 ve 14 aralıkla: önce adet, sonra aralık verilir."
sourceHash: "27ed7142411e"
---

ARRAYRECT bir seçimi sütunlar ve satırlar halinde, isterseniz düzeyler halinde de, tek bir çoğaltma nesnesi olarak kopyalar. Nesneleri sorar, türü ve çoğaltmanın ilişkisel olup olmadığını söyler ve onu hemen gösterir: UCS'nin X ekseni boyunca 4 sütun, Y ekseni boyunca 3 satır, seçimin boyutunun bir buçuk katı aralıklarla. Ardından, AutoCAD'de olduğu gibi, tek bir istem Enter onu oluşturana kadar çoğaltmayı seçenekleri ya da önizlemenin tutamaçlarıyla canlı olarak düzenler: bir adedi ya da aralığı ayarlamak için oklarından birine tıklayın, sonra gitmesi gereken yere tıklayın ya da bir sayı yazın. Orada Esc tuşu da çoğaltmayı oluşturur. Seçilen nesneler ilk öğe olur.

## Options

### ASsociative

Varsayılan olan <Keyword id="Yes" />, tek bir çoğaltma nesnesi oluşturur: tutamaçları ve Özellikler paleti onu sonradan değiştirir, <Command id="EXPLODE" /> da onu öğelerine ayırır. <Keyword id="No" /> seçilen nesnelerin yanında ayrı kopyalar oluşturur. Yanıt oturum boyunca saklanır, ARRAYPOLAR ve ARRAYPATH için de.

### COUnt

Önce sütun, sonra satır sayısı; her biri 1 ile 32767 arası.

### Spacing

Önce sütunlar, sonra satırlar arasındaki mesafe; negatif değer sola ya da aşağıya doğrudur. Ya da <Keyword id="Unit cell" />: kenarları bu iki mesafe olan bir dikdörtgenin iki köşesi.

### COLumns

Sütun sayısı ve aralarındaki mesafe.

### Rows

Satır sayısı, aralarındaki mesafe ve her satırın bir öncekine göre yükseldiği yükselti.

### Levels

UCS'nin Z ekseni boyunca üst üste dizilen kopyalar: düzey sayısı, ardından aralarındaki mesafe ya da <Keyword id="Total" /> ile ilk düzeyden sonuncuya olan mesafe.

### eXit

Enter gibi, çoğaltmayı oluşturur ve komutu bitirir.

## Missing

Base point; sütunlar ve satırlar arasındaki mesafelerde Total (Levels'ta vardır); bir değeri çizimin parametrelerine bağlayan Expression. Bir çoğaltmanın kaynağını düzenleyen ya da öğelerini değiştiren ARRAYEDIT ve ARRAYCLOSE. Bu yüzden seçili bir çoğaltmanın açtığı Çoğaltma sekmesinde Base Point, Options ve Close Array yoktur. Çoğaltmanın tutamaç menüleri (Column Count, Total Column Spacing, Axis Angle…) ve aralarında Ctrl ile dolaşma; bu yüzden toplam aralık ya da eksen açısı bir tutamaçtan ayarlanamaz, bir tutamaç komut satırına satırlarını da yazmaz. Paletteki Temel X ve Temel Y yeniden yazılamaz.

## Questions

### AutoCAD'de dikdörtgen çoğaltma nasıl başlatılır?

Kısayolu olmayan `ARRAYRECT` yazın, ya da <Command id="ARRAY" /> için `AR` yazıp sorusunda Enter tuşuna basın, çünkü varsayılanı dikdörtgendir. Nesneleri seçip Enter tuşuna basın: çoğaltma hemen çizilir, düzenlenmeye hazırdır.

### Satırlar ve sütunlar arasındaki mesafe nasıl ayarlanır?

<Keyword id="Spacing" /> seçin ve önce sütunlar, sonra satırlar arasındaki mesafeyi yazın; negatif bir değer sola ya da aşağıya gider. <Keyword id="Unit cell" /> ile iki köşe ikisini birden verir. Ya da ikinci sütundaki ve satırdaki okları sürükleyin.

### Kopyalar ayrı nesneler olarak nasıl elde edilir?

Enter tuşuna basmadan önce <Keyword id="ASsociative" /> seçin ve <Keyword id="No" /> yanıtını verin: her kopya kendi başına bir nesne olur. İlişkisel bir çoğaltma da sonradan <Command id="EXPLODE" /> ile öğelerine ayrılabilir.

### AutoCAD'de 3D çoğaltma nasıl yapılır?

<Keyword id="Levels" /> seçin: satırlar ve sütunlar UCS'nin Z ekseni boyunca yukarı doğru, söylediğiniz sayıda düzey halinde, verdiğiniz mesafe aralıklarla kopyalanır. <Keyword id="Rows" /> da her satırı bir öncekinin üzerine kaldıran bir yükselti sorar.
