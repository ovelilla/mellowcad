---
title: "AutoCAD TEXTEDIT komutu"
metaTitle: "AutoCAD TEXTEDIT komutu (ED): yazı düzenleme"
description: "AutoCAD TEXTEDIT komutu (ED) yazıyı, çok satırlı yazıyı ve öznitelik tanımlarını art arda nasıl düzenler, Undo ve Mode ile. Tarayıcıda ücretsiz deneyin."
figure: "Bir isim plakasında yanlış yazılmış PALTE, TEXTEDIT ile seçilip PLATE olarak yeniden yazıldı, ardından komutu bitirmek için Esc."
sourceHash: "2d0ed6fe5acc"
---

TEXTEDIT açıklama nesnelerini düzenler: geçerli düzenleme modunu söyler, başta Multiple, ve bir nesne seçmenizi ister. Tek satırlı yazı olduğu yerde yeniden yazılmak üzere, çok satırlı yazı <Command id="MTEXT" /> düzenleyicisinde, öznitelik tanımı da etiketi, istemi ve varsayılan değeriyle açılır. Multiple modunda ardından sonraki nesneyi sorar, ta ki Esc ya da Enter komutu bitirene kadar; bütün çalıştırma <Command id="U" /> ile geri alınan tek bir adımdır. Bir yazıya ya da öznitelik tanımına çift tıklamak TEXTEDIT'i çalıştırır; çok satırlı yazıda ise yalnızca o nesne için düzenleyiciyi açar.

Tek satırlı yazının düzenleyicisinde Esc o düzenlemeyi bırakır ve sonraki nesneyi sorar; ikinci bir Esc komutu bitirir. Kilitli katmandaki bir nesne <Message id="objectOnLockedLayer" /> der ve yeniden sorar; başka herhangi bir şeye yapılan seçim sessizce yeniden sorar. Komuttan önce seçilmiş tek bir yazı hemen açılır.

## Options

### Undo

Bu çalıştırmanın son düzenlemesini geri alır ve yeniden sorar; geri alınacak bir şey kalmadığında komutun tamamen geri alındığını söyler.

### Mode

Düzenleme modunu sorar: <Keyword id="Single" /> bir nesneden sonra komutu bitirir, <Keyword id="Multiple" /> bir başkasını sorar. Mod, her çizimde bir sonraki TEXTEDIT için korunur.

## Missing

Ölçü yazısı: TEXTEDIT bir ölçünün yazısını düzenlemez; o yazıyı ölçü yerleştirilirken <Command id="DIMLINEAR" /> komutunun Text seçeneği belirler. Bir yazının içeriğini Özellikler paletinde düzenlemek. Yazılarak MTEDIT ve -MTEDIT. Düzenleyici açıkken komut satırında `TEXTEDIT:` yazar; AutoCAD ise yerinde düzenler ve hiçbir şey sormaz.

## Questions

### AutoCAD'de TEXTEDIT kısayolu nedir?

`ED`, ardından Enter ya da Space tuşu; AutoCAD'in eski adları `DDEDIT` ve `TEDIT` de olur. `_TEXTEDIT` AutoCAD'in her dilinde çalışır.

### AutoCAD'de yazı nasıl düzenlenir?

Üzerine çift tıklayın ya da `ED` yazıp yazıyı seçin; yeniden yazın ve Enter tuşuna basın. TEXTEDIT ardından Esc'e kadar düzenlenecek bir sonraki yazıyı sorar. Yüksekliği ve döndürmesi Özellikler paletinin satırlarıdır, stili de Stil satırı.

### Birkaç yazı art arda nasıl düzenlenir?

TEXTEDIT'i varsayılan modu olan <Keyword id="Multiple" /> modunda bırakın: her yazıdan sonra bir sonrakini sorar. <Keyword id="Mode" /> ve <Keyword id="Single" />, çift tıklamada olduğu gibi onu bir nesneden sonra bitirir.

### Çift tıklama yazımı neden düzenlemiyor?

Yazı kilitli bir katmanda olabilir: katmanın kilidini Katman özellikleri yöneticisinde açın. Bir ölçünün yazısı henüz TEXTEDIT ile düzenlenmiyor; bir bloğun öznitelik değerleri de <Command id="EATTEDIT" /> komutunu açar.
