---
title: "AutoCAD STYLE komutu: yazı stilleri"
metaTitle: "AutoCAD yazı stili komutu: STYLE (ST)"
description: "AutoCAD STYLE komutu (ST) yazı stillerini yönetir: yeni, yeniden adlandır, sil, geçerli yap, sabit yükseklik, TEXT ve MTEXT'e etkisi. Ücretsiz deneyin."
figure: "Bir isim plakası: STYLE, ardından Style ? seçeneği çizimin stilini, Arial'deki Standard'ı listeleyen TEXT ve onunla yazılmış plaka adı."
sourceHash: "dc2db204a8ac"
---

STYLE çizimin yazı stillerini yönetir: bir yazının neyle yazıldığını. Her tek satırlı yazının, çok satırlı yazının ve özniteliğin bir stili vardır; yenileri geçerli stili alır, yeni bir çizimde Standard'ı. STYLE, AutoCAD'deki gibi Yazı stili iletişim kutusunu açar. Ondan önce yapılan bir seçim, iletişim kutusu da bıraktığı için bırakılır; bir komutun içinde kesme işaretiyle `'STYLE` olarak yazıldığında o komutu bitirmeden açılır ve komut, iletişim kutusu kapanınca devam eder.

İletişim kutusu geçerli stilin adını verir ve stilleri listeler: hepsini ya da yalnızca kullanılanları. Yeni... bir ad sorar, `style1`, `style2`… içinden ilk boş olanı önerir ve seçili stilin bir kopyasını oluşturup geçerli yapar. Geçerli yap, seçili stili geçerli yapar; F2 adını düzenler, büyük-küçük harf fark etmeksizin kullanımdaki bir ad AutoCAD'in reddettiği gibi reddedilir. Sil bir stili kaldırır, ama Standard'ı, geçerli stili ya da kullanımdaki bir stili asla. Yükseklik bir stile sabit bir yükseklik verir, Uygula ile uygulanır: varsayılan 0 onu serbest bırakır, böylece <Command id="TEXT" /> her seferinde yükseklik sorar; bir yükseklik ayarlıysa TEXT sormaz. İptal uygulanmamış bir yüksekliği bırakır ve bir şey değiştikten sonra Kapat olur. İletişim kutusunda yapılan her şey <Command id="U" /> ile geri alınan tek bir adımdır. Yazılar seçiliyken Özellikler paletinin Stil satırı onlara tek adımda başka bir stil verir.

## Missing

İletişim kutusunun önizlemesi. Font, font stili ve big font, genişlik faktörü, eğiklik açısı ve Upside down, Backwards ve Vertical efektleri: her stil Arial ile, dik ve 1 genişlikte çizilir. Açıklayıcı (annotative) stiller ve yeni bir AutoCAD çiziminin Standard'ın yanında barındırdığı Annotative stili. Her şeyi komut satırında soran `-STYLE`.

## Questions

### AutoCAD'de STYLE kısayolu nedir?

`ST`, ardından Enter ya da Space tuşu; `DDSTYLE` de olur. `_STYLE` AutoCAD'in her dilinde çalışır.

### AutoCAD'de yazı stili nasıl değiştirilir?

Yeni yazı için stili, STYLE'ın açtığı iletişim kutusundaki Geçerli yap ile ya da <Command id="TEXT" /> komutunun <Keyword command="TEXT" id="Style" /> seçeneğiyle geçerli yapın. Önceden yazılmış yazı için yazıyı seçin ve stili Özellikler paletinin Stil satırında seçin. Şeritteki Yazı stili listesi (Açıklama › Yazı ve Giriş › Açıklama panelinin açılır bölümü) ikisini de yapar: yazı seçiliyken onun stilini değiştirir, hiçbir şey seçili değilken stili geçerli yapar.

### Yazı stilinin fontu nasıl değiştirilir?

AutoCAD'de, Text Style iletişim kutusunun Font Name alanında. Burada henüz yok: her stil Arial ile çizilir ve stiller yalnızca adları ve yükseklikleriyle ayrılır.

### TEXT neden yükseklik sormuyor?

Geçerli stilin kendi yüksekliği vardır. Yazı stili iletişim kutusunda yüksekliğini 0 yapın, sonra Uygula'ya basın; <Command id="TEXT" /> yeniden yükseklik sorar ve son kullanılanı önerir.
