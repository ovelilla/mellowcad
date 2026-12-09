---
title: "AutoCAD TEXT komutu"
metaTitle: "AutoCAD TEXT komutu (DT): tek satırlı yazı"
description: "AutoCAD TEXT komutu (DT) nasıl kullanılır: başlangıç noktası, yükseklik ve döndürme, Justify ve Style, her satır ayrı nesne. Tarayıcıda ücretsiz deneyin."
figure: "Bir kutunun ortasında, orta merkeze hizalanmış iki satır tek satırlı yazı: her satır ayrı bir nesne."
sourceHash: "7ff166aadef6"
---

TEXT tek satırlı yazı yazar. Bir başlangıç noktası, bir yükseklik ve bir döndürme açısı verirsiniz, sonra bir satır yazıp Enter tuşuna basarsınız: satır ayrı bir nesne olur ve sonraki satır onun bir satır altında başlar. Boş bir satır komutu bitirir. Bundan önce başka bir yere tıklamak sonraki satırları o noktadan başlatır; Esc ise girilmiş satırları korur ve yazılmakta olanı bırakır. Bir genişliğe göre kaydırılan, tek nesne olan bir paragraf için <Command id="MTEXT" /> kullanın.

İlk satır geçerli stili, yüksekliği ve hizalamayı söyler. Yükseklik, <Command id="MTEXT" /> ve <Command id="ATTDEF" /> ile ortak olan, çizimde saklanan yüksekliktir; bir sonraki TEXT onu varsayılan olarak sunar. Kendi yüksekliği olan bir stil yükseklik istemini atlar. Başlangıç noktasında Enter, TEXT'in yazdığı son satırın altından devam eder; yüksekliği ya da açıyı yeniden sormaz. U bütün çalıştırmayı geri alır.

## Options

### Justify

Yazının noktasına göre nasıl yerleşeceğini sorar: <Keyword id="Left" /> (varsayılan), <Keyword id="Center" />, <Keyword id="Right" />, <Keyword id="Middle" /> ya da istemin sıraladığı gibi dokuz noktadan biri: sol, merkez ve sağda üst, orta ve alt. Başlangıç noktası istemi bundan sonra hizalamanın adlandırdığı noktayı sorar: orta merkez için orta noktayı. AutoCAD'deki gibi, dokuz nokta ilk istemde listelenmeden de kabul edilir; orada orta merkezin harflerini yazmak orta noktayı hemen sorar. Hizalama, bir sonraki TEXT için çizimde saklanır.

### Style

Geçerli yapılacak yazı stilinin adını sorar; Enter geçerli olanı korur. <Keyword id="?" /> çizimin stillerini listeler; çizimde olmayan bir ad reddedilir ve yeniden sorulur. Stiller <Command id="STYLE" /> komutunun açtığı Yazı stili iletişim kutusunda oluşturulur.

## Missing

Align ve Fit hizalamaları. Style'ın <Keyword id="?" /> seçeneği, hangilerinin isteneceğini sormadan ve sayfa sayfa durmadan bütün stilleri bir kerede listeler. Yazı, çizim üzerinde bir imleçle değil, Dinamik giriş kutusunda yazılır; metni Özellikler paletinde yeniden yazılamaz, palette Açıklayıcı, Width factor, Obliquing, Upside down ve Backward satırları da yoktur. Bir yazının kutusu içine yapılan tıklama, harflerinin dışında da olsa onu seçer; AutoCAD orada hiçbir şey seçmez.

## Questions

### AutoCAD'de TEXT kısayolu nedir?

`DT`, ardından Enter ya da Space tuşu; `DTEXT` ve `TEXT` de çalışır, AutoCAD'in her dilinde de `_TEXT`. `T` TEXT'in değildir: çok satırlı yazı olan <Command id="MTEXT" /> komutunu başlatır.

### AutoCAD'de yazı nasıl hizalanır?

İlk istemde <Keyword id="Justify" /> seçeneğini seçin ya da orada hizalamanın harflerini yazın, sonra adlandırdığı noktayı verin: orta merkez, bir etiketin bir kutunun ortasına yerleşmesi gibi her satırın ortasını kendi noktasına koyar. Yazıyı açılı bir çizgi boyunca yazmak için döndürme isteminde o açıyı yazın.

### TEXT ile MTEXT arasındaki fark nedir?

TEXT her satır için bir nesne oluşturur; her biri ayrı taşınır, düzenlenir ve hizalanır, hiçbir zaman satır kaydırmaz. <Command id="MTEXT" /> bir kutunun genişliğine göre kaydırılan paragraflardan tek bir nesne oluşturur ve onu bütün olarak hizalar. İkisi yazı yüksekliğini ve yazı stillerini paylaşır.

### AutoCAD'de yazı nasıl düzenlenir?

Üzerine çift tıklayın: <Command id="TEXTEDIT" /> onu yeniden yazılmak üzere açar, sonra Esc tuşuna basana kadar düzenlenecek bir sonraki yazıyı sorar. Yüksekliği ve döndürmesi Özellikler paletinin satırlarıdır, tutamaçları da onu taşır.
