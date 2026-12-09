---
title: "AutoCAD ATTEDIT komutu"
metaTitle: "AutoCAD ATTEDIT komutu (ATE): öznitelik"
description: "AutoCAD ATTEDIT (ATE) bir blok referansının öznitelik değerlerini nasıl değiştirir: her istem için bir alan, tek geri alma adımında. Ücretsiz deneyin."
figure: "NUM öznitelikli bir bloğun referansı olan üç kapı etiketi: ATTEDIT, 2 olarak eklenen sonuncuyu seçer ve kutusu onu 3 yapar."
sourceHash: "4a8ee28ecc53"
---

ATTEDIT, bir blok referansının öznitelik değerlerini değiştirir. Referansı seçmenizi ister, ardından AutoCAD'in Edit Attributes iletişim kutusu gibi, her özniteliği için özniteliğin istemiyle adlandırılmış ve değeriyle doldurulmuş bir alan bulunan bir kutu açar. Değerleri yeniden yazın (Tab bir alandan sonrakine geçer); AutoCAD'in OK düğmesine karşılık gelen Enter, değerleri <Command id="U" /> komutunun geri aldığı tek bir adımda uygular; Cancel'a karşılık gelen Esc ise hiçbir şeyi değiştirmez.

Seçim, seçim kutusunun altındaki nesneyi alır. Blok referansı dışındaki her şey reddedilir, bloğunda öznitelik olmayan bir referans da; soru yeniden sorulur. Boşluğa yapılan bir seçimde ise soru sessizce yeniden sorulur. Bloğun tanımı değişmez, diğer referansları da: her biri kendi değerlerini taşır. <Command id="EATTEDIT" /> aynı değerleri etiketle adlandırılmış bir kutuda düzenler; öznitelikli bir referansa çift tıklamak da onu çalıştırır.

## Missing

Öznitelikleri tek tek ya da toptan düzenleyen komut satırı biçimi `-ATTEDIT` ve kısayolları `-ATE` ve `ATTE`. Edit Attributes'un, bir sayfaya sığandan fazla özniteliği olan bir blok için Previous ve Next düğmeleri ve Block name satırı. Tek bir özniteliği yerinde düzenleyen ATTIPEDIT ve onun Ctrl+çift tıklaması. Bir referans üzerinde kilidi açık bir özniteliğin kendi tutamacı ve Özellikler paletinin öznitelik satırları.

## Questions

### AutoCAD'de ATTEDIT kısayolu nedir?

`ATE`, ardından Enter veya Space; `DDATTE` de olur. `_ATTEDIT` AutoCAD'in her dilinde çalışır.

### AutoCAD'de blok öznitelikleri nasıl düzenlenir?

`ATE` yazıp referansı seçin ya da <Command id="EATTEDIT" /> komutunu çalıştıran çift tıklamayı kullanın. Kutudaki değerleri değiştirip Enter tuşuna basın. Özniteliklerin kendisini, yani etiketlerini, istemlerini ya da konumlarını değiştirmek için tanımları düzenleyin ve bloğu <Command id="BLOCK" /> ile yeniden tanımlayın.

### ATTEDIT neden blokta düzenlenebilir öznitelik olmadığını söylüyor?

Çünkü seçtiğiniz referansın bloğunda öznitelik yoktur: ATTEDIT, öznitelikleri olan bir bloğun referansındaki değerleri düzenler. Henüz bir bloğa katılmamış bir tanım <Command id="TEXTEDIT" /> ile, yani üzerine çift tıklanarak düzenlenir.

### ATTEDIT ile EATTEDIT arasındaki fark nedir?

İkisi de bir referansın değerlerini düzenler. ATTEDIT'in kutusu, AutoCAD'in Edit Attributes iletişim kutusu gibi her alanı özniteliğin istemiyle adlandırır; Enhanced Attribute Editor olan <Command id="EATTEDIT" /> ise etiketiyle. AutoCAD'de EATTEDIT'te ayrıca her özniteliğin yazı seçenekleri ve özellikleri için sekmeler de vardır.
