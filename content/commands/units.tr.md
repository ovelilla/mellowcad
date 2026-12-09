---
title: "AutoCAD UNITS komutu"
metaTitle: "AutoCAD UNITS komutu (UN): birimler"
description: "AutoCAD UNITS komutu (UN) nasıl kullanılır: Çizim birimleri iletişim kutusu, 0 ile 8 basamak hassasiyet, mm, cm ya da m. Ücretsiz deneyin."
figure: "100'e 60'lık bir plakanın üzerinde açılan UNITS, ardından uzak köşesinde ID: çizimin hassasiyetinde, iki basamaklı koordinatlar."
sourceHash: "4dd8ca2f4f5c"
---

UNITS, çizimin uzunlukları nasıl yazdığını ve bir çizim biriminin neyi temsil ettiğini ayarlayan Çizim birimleri iletişim kutusunu açar. AutoCAD'deki gibi iletişim kutusu kipseldir: komut, Tamam ya da İptal onu kapatana kadar sürer; Tamam'ın yaptığı değişiklik <Command id="U" /> ile geri alınan tek bir adımdır, İptal ya da Esc hiçbir şeyi değiştirmez. Kesme işaretiyle `'UNITS` olarak yazıldığında çalışan bir komutun içinde açılır ve komut, iletişim kutusu kapanınca devam eder. Durum çubuğundaki Birimler ve uygulama menüsündeki Çizim yardımcı araçları ▸ Birimler de onu açar.

Uzunluk türü Ondalık'tır; 0 ile 8 ondalık basamak arasındaki Hassasiyet, her uzunluğun yazılış biçimidir: koordinatlar, mesafeler, alanlar, istemlerde sunulan varsayılanlar. Yeni bir çizim burada iki basamakla başlar; AutoCAD'in metrik şablonu dört basamakla başlar. Ekleme ölçeği bir çizim biriminin ne olduğunu söyler: milimetre, santimetre ya da metre; durum çubuğu ve Dinamik giriş bunu gösterir. Örnek çıktı seçilen hassasiyette bir nokta gösterir.

## Missing

Diğer uzunluk türleri (Architectural, Engineering, Fractional ve Scientific) ve çok büyük bir uzunluk için bilimsel gösterim. Açı grubu: açılar doğudan saat yönünün tersine, AUPREC'in yazılarak ayarlanan hassasiyetinde ondalık derecedir. İnç ve fit dahil diğer ekleme birimleri; Lighting; Direction; komut satırı biçimi olan -UNITS.

## Questions

### AutoCAD'de UNITS kısayolu nedir?

`UN`, ardından Enter ya da Space tuşu; `DDUNITS` de olur. Tam adı da çalışır, AutoCAD'in her dilinde de `_UNITS`.

### Çizim birimi milimetre ya da metre olarak nasıl ayarlanır?

UNITS'i açın ve Ekleme ölçeği altında Milimetre, Santimetre ya da Metre'yi seçin. Bir çizim birimi yine bir birimdir: 5 m'lik bir duvarı metre ile 5, milimetre ile 5000 olarak çizin. Seçim hangisi olduğunu söyler; durum çubuğu ve Dinamik giriş de bunu gösterir.

### Ondalık basamak sayısı nasıl değiştirilir?

UNITS'te Hassasiyet'i `0` ile `0.00000000` arasında seçin. Uzunlukların yazılışını değiştirir, geometriyi asla: 10.125 uzunluğunda çizilmiş bir çizgi her hassasiyette 10.125 uzunluğunda kalır.

### Ölçülerim neden UNITS'te ayarlanan hassasiyete uymuyor?

Bir ölçü değerini çizimin değil, ölçülendirme stilinin kendi hassasiyetiyle yazar. Bunu <Command id="DIMSTYLE" /> içinde, Birincil birimler sekmesinde değiştirin.

### Fit ve inç ile çizim yapılabilir mi?

Henüz değil: uzunluklar ondalıktır ve ekleme ölçeği milimetre, santimetre ve metre sunar. Mimari ve mühendislik birimleri eksiktir.
