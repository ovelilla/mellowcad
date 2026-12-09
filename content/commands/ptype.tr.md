---
title: "AutoCAD PTYPE komutu"
metaTitle: "AutoCAD PTYPE: nokta stili, DDPTYPE, PDMODE"
description: "AutoCAD PTYPE (DDPTYPE) nasıl kullanılır: Nokta stili kutusu, yirmi şekil, nokta boyutu, PDMODE ve PDSIZE, noktalar neden görünmez. Ücretsiz deneyin."
figure: "PTYPE, Nokta stili iletişim kutusunu açar; Tamam düğmesi PDMODE ve PDSIZE değerlerini yazar (burada 35 ve 8 yazılmış), ardından bir plakanın içine üç nokta çizilir."
sourceHash: "02cea384a2a9"
---

PTYPE, Nokta stili iletişim kutusunu açar; bu kutu çizimdeki her nokta nesnesinin nasıl çizileceğini belirler: <Command id="POINT" /> ile çizilenlerin ve <Command id="DIVIDE" /> ile <Command id="MEASURE" /> komutlarının bıraktıklarının. AutoCAD'de olduğu gibi `DDPTYPE` onun kısayoludur. Stil tek bir noktaya değil çizime aittir: değiştirdiğinizde tüm noktalar birden değişir ve stil çizimle birlikte kaydedilir. Düğmesi Yardımcı araçlar panelinde, Nokta koordinatı düğmesinin yanındadır; kesme işaretiyle, `'PTYPE` diye yazıldığında çalışan bir komutun içinde açılır.

İletişim kutusu, beşerli dört sıra hâlinde yirmi şekil gösterir, geçerli olan seçili durumdadır: bir nokta, hiçbir şey, bir artı, bir çarpı ve kısa bir çentik; ardından her biri bir çemberin içinde, bir karenin içinde ve her ikisinin içinde. Altında Nokta boyutu ve bunun nasıl okunacağı yer alır: görünüm yüksekliğinin yüzdesi olarak Boyutu ekrana göre ayarla ya da çizim birimi olarak Boyutu mutlak birimlerle ayarla. Varsayılan, ekrana göre %5'tir. Tamam, seçimi <Command id="U" /> ile geri alınan tek bir adım olarak yazar; İptal ya da Esc hiçbir şeyi değiştirmez. Sayı olmayan ya da 0'dan küçük bir boyut reddedilir (Geçersiz giriş.) ve iletişim kutusu açık kalır.

İletişim kutusunun yazdığı şey, komut satırına da yazılabilen iki değişkendir: şekil için PDMODE (0 ile 4 arası; çember için 32, kare için 64, ikisi için 96 eklenir: 35, çember içinde bir çarpıdır) ve boyut için PDSIZE (pozitif sayı çizim birimidir, negatif sayı ekranın yüzdesidir, 0 ise %5'tir).

## Missing

İletişim kutusunun Yardım düğmesi yoktur. Ekrana göre boyutlandırılmış bir nokta, yakınlaştırıp uzaklaştırdıkça ekrandaki boyutunu korur; AutoCAD ise bunu yalnızca çizim bir sonraki kez yenilenene (regen) kadar korur.

## Questions

### AutoCAD'de DDPTYPE nedir?

PTYPE'ın kısayoludur: AutoCAD'in her dil sürümünde ikisi de Nokta stili (Point Style) iletişim kutusunu açar.

### AutoCAD'de noktalar neden görünmüyor?

Varsayılan nokta stili, içinden geçen bir çizginin gizlediği, bir piksel genişliğinde bir noktadır; PDMODE 1 ise hiçbir şey çizmez. PTYPE'ı açıp bir çarpı ya da çember içinde bir şekil seçin veya PDMODE yazıp `3` girin. Ekrana göre bir boyutla noktalar her yakınlaştırma düzeyinde görünür kalır.

### Nokta boyutu nasıl değiştirilir?

PTYPE'ta Nokta boyutunu yazın: Boyutu ekrana göre ayarla ile ekranın yüzdesi olarak, böylece nokta yakınlaştırdıkça boyutunu korur; ya da Boyutu mutlak birimlerle ayarla ile çizim birimi olarak, böylece çizimle birlikte büyüyüp küçülür. Ya da PDSIZE yazın: negatif değer yüzdedir.

### Tek bir noktaya kendi stili verilebilir mi?

Hayır: AutoCAD'de de burada da nokta stili çizime aittir ve her nokta nesnesi ona uyar. Yerleri farklı işaretlemek için oralara bir blok ekleyin; <Command id="DIVIDE" /> ve <Command id="MEASURE" /> noktalar yerine bir blok yerleştirebilir.
