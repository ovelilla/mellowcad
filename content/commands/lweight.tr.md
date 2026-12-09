---
title: "AutoCAD LWEIGHT komutu"
metaTitle: "AutoCAD LWEIGHT komutu (LW): çizgi kalınlığı"
description: "AutoCAD LWEIGHT (LW) nasıl kullanılır: yeni nesnelerin mm cinsinden çizgi kalınlığı, 24 standart değer, ByLayer ve ekranda görünüm. Ücretsiz deneyin."
figure: "Dış hattı 0.70 mm ile çizilen bir plaka, ardından deliği için 0.1 yazılıyor ve 0.09 mm'ye yuvarlanıyor: iki kalınlık ekranda göründüğü gibi."
sourceHash: "154784b2b402"
---

LWEIGHT yeni nesnelerin çizileceği çizgi kalınlığını milimetre cinsinden ayarlar. AutoCAD, Lineweight Settings iletişim kutusunu açar; MellowCAD'de henüz bu yoktur, bu yüzden LWEIGHT, AutoCAD'de de bulunan komut satırı biçimini, yani <Command id="-LWEIGHT" /> komutunu çalıştırır. Geçerli çizgi kalınlığını bildirir (başlangıçta `BYLAYER`) ve yenisini sorar: AutoCAD'in 0.00 ile 2.11 mm arasındaki 24 standart değerinden biri. Başka bir değer, bildirilerek en yakın standart değere ayarlanır; negatif bir değer ise <Message id="invalidLineweightNumber" /> ile reddedilir. Enter geçerli çizgi kalınlığını korur. Her değişiklik <Command id="U" /> ile geri alınan bir adımdır.

Çizgi kalınlıkları burada baştan ekranda görünür: AutoCAD bunları yalnızca durum çubuğundaki Çizgi kalınlığını göster düğmesi (LWDISPLAY) açıkken gösterir, ancak MellowCAD'de layout ve çizdirme olmadığından ekran, kalınlıkların görünebileceği tek yerdir. Düğme onları kapatıp açar. Geniş bir polyline, planda çizgi kalınlığını değil genişliğini gösterir.

## Options

### ?

Kabul ettiği değerleri, ByLayer'ı ve 24 standart çizgi kalınlığını listeler, ardından yeniden sorar.

### BYLAYER

Yeni nesneler, başlangıçta olduğu gibi katmanlarının çizgi kalınlığını alır.

## Missing

ByBlock ve Default (LWDEFAULT), inç cinsinden çizgi kalınlıkları, Lineweight Settings iletişim kutusu ve açılır listedeki Lineweight Settings… girdisi.

## Questions

### AutoCAD'de LWEIGHT kısayolu nedir?

`LW`, ardından Enter ya da Space tuşu; `LINEWEIGHT` de bir kısayoldur. Tam adı da çalışır; `_LWEIGHT` ise AutoCAD hangi dilde olursa olsun çalışır.

### AutoCAD'de çizgi kalınlığı neden görünmüyor?

AutoCAD'de çizgi kalınlıkları ekranda yalnızca durum çubuğundaki Çizgi kalınlığını göster düğmesi açıkken (LWDISPLAY 1) görünür; düğme başlangıçta kapalıdır. Burada başlangıçta açıktır. İnce çizgi kalınlıklarının hepsi ekranın en ince çizgisiyle çizilir, bu yüzden fark kalın olanlarda görünür; çizgi kalınlığı ByLayer olan bir nesne de katmanınkini alır.

### Var olan bir nesnenin çizgi kalınlığı nasıl değiştirilir?

Nesneyi seçip Özellikler paletinin Çizgi kalınlığı satırında çizgi kalınlığını seçin; nesne ByLayer ise Katman özellikleri yöneticisinde katmanın kendi çizgi kalınlığını değiştirin. LWEIGHT yalnızca kendisinden sonra çizilen nesnelerin çizgi kalınlığını belirler.

### AutoCAD'de hangi çizgi kalınlıkları var?

Milimetre cinsinden 24 sabit değer: 0.00, 0.05, 0.09, 0.13, 0.15, 0.18, 0.20, 0.25, 0.30, 0.35, 0.40, 0.50, 0.53, 0.60, 0.70, 0.80, 0.90, 1.00, 1.06, 1.20, 1.40, 1.58, 2.00 ve 2.11. Başka bir değer yazarsanız, örneğin 0.45, LWEIGHT en yakın olanı alır; eşitlikte ince olanı.
