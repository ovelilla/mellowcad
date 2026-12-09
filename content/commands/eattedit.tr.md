---
title: "AutoCAD EATTEDIT komutu"
metaTitle: "AutoCAD EATTEDIT komutu: öznitelik düzenleme"
description: "AutoCAD EATTEDIT ile blok öznitelik değerleri Enhanced Attribute Editor'da nasıl düzenlenir; bloğa çift tıklamak neden onu açar. Ücretsiz deneyin."
figure: "İki masa, NUM ve PART öznitelikleri olan bir bloğun referansları: EATTEDIT ikincisini seçer ve PART alanı B-200 olur."
sourceHash: "3517c89fd5da"
---

EATTEDIT, AutoCAD'in Enhanced Attribute Editor iletişim kutusunu tek bir blok referansı için açar: bir blok seçmenizi ister, sonra düzenleyicinin Attribute sekmesindeki gibi, her öznitelik için etiketiyle adlandırılmış ve değeriyle doldurulmuş bir alan gösterir. Değerleri yeniden yazın, alanlar arasında Tab tuşuyla geçin; Enter onları <Command id="U" /> ile geri alınan tek bir adımda uygular; Esc hiçbir şeyi değiştirmez.

Öznitelikleri olan bir referansa çift tıklamak, AutoCAD'de olduğu gibi EATTEDIT'i çalıştırır: komut satırı komutu, çift tıkladığınız noktayı yanıtı olarak yazar ve kutu hemen açılır. Seçim, seçim kutusunun altındaki nesneyi alır: blok referansı olmayan her şey reddedilir, özniteliği olmayan bir blok da; soru yeniden sorulur. Yalnızca seçilen referans değişir; bloğun tanımı ve diğer referansları değerlerini korur.

## Missing

Düzenleyicinin Text Options sekmesi (her özniteliğin yazısının stili, yaslaması, yüksekliği, döndürmesi, genişlik faktörü ve diğerleri), Properties sekmesi (katman, çizgi tipi, renk, çizgi kalınlığı) ve Select Block düğmesi. Tek bir özniteliği yerinde düzenleyen ATTIPEDIT ve onun Ctrl+çift tıklaması. Kilitsiz bir özniteliğin referans üzerindeki kendi tutamacı ve Özellikler paletinin öznitelik satırları. `-ATTEDIT`.

## Questions

### AutoCAD'de Enhanced Attribute Editor nasıl açılır?

Öznitelikleri olan bir blok referansına çift tıklayın ya da `EATTEDIT` yazıp referansı seçin. `_EATTEDIT` AutoCAD'in her dilinde çalışır.

### AutoCAD'de öznitelik değeri nasıl değiştirilir?

Bloğa çift tıklayın, özniteliğin alanına yeni değeri yazın ve Enter tuşuna basın. Her referans kendi değerlerini korur: birini değiştirmek diğerlerini olduğu gibi bırakır.

### Blok öznitelikleri neden çift tıklayarak düzenlenemiyor?

EATTEDIT, bloğu öznitelik içeren bir referans için açılır; öznitelik olmadan yapılmış bir blokta öznitelik yoktur: öznitelikleri <Command id="ATTDEF" /> ile tanımlayın ve bloğu yaparken diğer nesnelerle birlikte seçin. Bir özniteliğin değeri görünmüyorsa görünmez öznitelikleri ya da hepsini gizleyebilen <Command id="ATTDISP" /> ayarını denetleyin.

### EATTEDIT ile ATTEDIT arasındaki fark nedir?

İkisi de aynı değerleri düzenler. EATTEDIT, Enhanced Attribute Editor'ın Attribute sekmesindeki gibi her alanı etiketiyle adlandırır; <Command id="ATTEDIT" /> ise Edit Attributes iletişim kutusundaki gibi istemiyle. AutoCAD'de EATTEDIT ayrıca her özniteliğin yazı seçeneklerini ve özelliklerini de düzenler.
