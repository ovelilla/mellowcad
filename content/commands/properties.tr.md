---
title: "AutoCAD PROPERTIES komutu"
metaTitle: "AutoCAD PROPERTIES (PR, Ctrl+1): Özellikler"
description: "AutoCAD PROPERTIES (PR, Ctrl+1) Özellikler paleti nasıl kullanılır: Genel ve Geometri satırları, *ÇEŞİTLİ*, tür seçimi, geçerli ayarlar. Ücretsiz deneyin."
figure: "Komut isteminde seçilmiş bir çember, tutamaçları görünüyor, ardından PROPERTIES: palet çizimin yanında çemberin satırlarıyla açılır."
sourceHash: "c8d7627a41a5"
---

PROPERTIES, Özellikler paletini açar. AutoCAD'de olduğu gibi bu bir iletişim kutusu değil, bir palettir: siz seçim yapıp çizerken açık kalır, çizimin üzerinde yüzer ya da yanına yerleşik durur; ta ki <Command id="PROPERTIESCLOSE" /> onu kapatana kadar. Ctrl+1 paleti gösterir ve gizler; kesme işaretiyle, `'PROPERTIES` diye yazıldığında çalışan bir komutun içinde açılır. AutoCAD'deki gibi başlangıçta kapalıdır; açık bıraktıysanız bir sonraki ziyaretinizde yeniden açılır.

Nesneler seçiliyken onların özelliklerini gösterir; bir özelliği, satırına yeni bir değer yazarak ya da seçerek değiştirirsiniz. AutoCAD'in sırasıyla önce Genel gelir: Renk, Katman, Çizgi tipi, Çizgi kalınlığı ve Kalınlık; seçili nesnelerin farklı olduğu yerde `*ÇEŞİTLİ*`. Altında her türün kendi satırları bulunur: bir çizginin başlangıç ve bitiş noktaları, uzunluğu ve açısı; bir çemberin merkezi, yarıçapı, çapı, çevresi ve alanı; bir yayın ve bir elipsin satırları, bir polyline'ın köşeleri ve genişlikleri, bir spline'ın noktaları, bir yazının ve bir blok referansının satırları. Koordinatlar geçerli UCS'dedir; bir çizginin Uzunluk satırı gibi yalnızca bilgi veren satırlar gri görünür. Üstteki açılır liste `Tümü` seçeneğini ve sayısıyla birlikte her türü listeler: yalnızca o türü görüp düzenlemek için birini seçin. Hiçbir şey seçili değilken Genel, geçerli katmanı, rengi, çizgi tipini ve çizgi kalınlığını gösterir; yeni nesneler için bunları orada ayarlarsınız. Her düzenleme <Command id="U" /> ile geri alınan tek adımdır. Kategoriler başlıklarından katlanır; AutoCAD'in yaptığı gibi her biri, o nesne türü için bu cihazda katlı ya da açık kalır.

## Missing

Genel bölümünde Çizgi tipi ölçeği, birkaç nesne için aynı anda ya da hiçbir şey seçili değilken yeni nesneler için (CELTSCALE) yoktur; Plot style, Transparency, Hyperlink ve Material satırları da yoktur. Aynı türden birkaç nesnenin geometri satırları aynı anda, bir yazının içeriği ve öznitelik değerleri burada düzenlenemez. Tür listesinin yanındaki üç düğme (Toggle value of PICKADD Sysvar, Select Objects, Quick Select) ve hiçbir şey seçili değilken Genel dışındaki tüm kategoriler de yoktur.

## Questions

### AutoCAD'de PROPERTIES kısayolu nedir?

Ctrl+1; aynı tuşlar paleti yeniden gizler de. Yazarak: `PR`, `CH` ya da `MO`, ardından Enter ya da Space tuşu. Komutun tam adı da çalışır; `_PROPERTIES` ise AutoCAD'in her dil sürümünde çalışır.

### Özellikler paleti kayboldu: nasıl geri getirilir?

Ctrl+1 tuşlarına basın ya da `PR` yazın: palet, bıraktığınız yerde, yüzer hâlde ya da çizimin yanına yerleşik olarak yeniden görünür. Palet görünürken Ctrl+1 tuşlarına basmak onu gizler; çoğu zaman kaybolmasının nedeni budur.

### Birden fazla nesnenin özellikleri aynı anda nasıl değiştirilir?

Hepsini seçin, ardından satırı değiştirin: seçili her nesne yeni değeri alır. Değerleri farklı olan bir satır, siz onu ayarlayana kadar `*ÇEŞİTLİ*` gösterir. Aralarından yalnızca, örneğin, çemberleri değiştirmek için üstteki açılır listeden o türü seçin.

### PROPERTIES ile MATCHPROP arasındaki fark nedir?

PROPERTIES seçili nesnelerin değerlerini gösterir ve ayarlar. <Command id="MATCHPROP" /> ise değer yazmadan, bu değerleri bir nesneden diğerlerine kopyalar.
