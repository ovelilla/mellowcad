---
title: "AutoCAD SNAP komutu"
metaTitle: "AutoCAD SNAP komutu (SN): Snap modu"
description: "AutoCAD SNAP komutu (SN, F9) nasıl kullanılır: imleç belirlediğiniz aralıktaki nokta kafesine tutunur, X ve Y için Aspect, kutupsal snap. Ücretsiz deneyin."
figure: "Izgara açıkken SNAP 10, ardından kafesin dışında tıklanan LINE: her nokta kafese düşer, imleç de."
sourceHash: "a1089484f2f1"
---

Snap modu imleci bir nokta kafesine tutar: her tıklama kafesin en yakın noktasına düşer; aralık 10 iken 13,7'ye yapılan tıklama 10,10 olur. Kafes geçerli UCS'nin kafesidir, onun orijininden eksenleri boyunca uzanır. F9 Snap modunu açıp kapatır ve `<Snap on>` ya da `<Snap off>` yazar; durum çubuğundaki düğmesi de aynısını yapar. Yalnızca tıklamalar yuvarlanır: yazılan bir koordinat yazıldığı gibi alınır ve nesne kenetleme kafese üstün gelir. Izgara (F7) kendi kafesini çizer ve Snap açık da olsa kapalı da olsa onu gösterir.

SNAP komutu aralığı ayarlar: aralığı yazın ya da aralarında o kadar mesafe olan iki nokta verin; Snap modu X ve Y'de bu aralıkla açılır. Enter geçerli aralıkla açar. 0 veya daha küçük bir aralık <Message id="positiveNonzero" /> ile reddedilir. Kesme işaretiyle `'SNAP` olarak yazıldığında başka bir komutun içinde çalışır. Snap modu ve aralığı çizimle birlikte kaydedilir; U bir SNAP'i geri alır.

Durum çubuğundaki Snap menüsü bunun yerine kutupsal snap'i seçebilir: Kutupsal izleme yolu boyunca imleç POLARDIST kadar, POLARDIST 0 olduğu sürece de Snap'in X aralığı kadar adım atar.

## Options

### ON

Snap modunu geçerli aralıkla açar, Enter gibi.

### OFF

Snap modunu kapatır; aralık korunur.

### Aspect

Önce yatay, sonra düşey aralığı sorar ve Snap modunu açar: kare yerine boyu ya da eni daha uzun bir kafes. İstemin varsayılanı bundan sonra Aspect olur, bu yüzden Enter ikisini yeniden sorar.

## Missing

İstemde Style, izometrik snap ve Type (ızgara ya da kutupsal): türü durum çubuğundaki menü seçer. Legacy, gizli Rotate (SNAPANG) ve SNAPBASE. AutoCAD'in kutupsal snap'inin büyüklük olarak aldığı negatif POLARDIST: −10, 10'luk adımlar attırır.

## Questions

### AutoCAD'de SNAP kısayolu nedir?

F9 Snap modunu açıp kapatır. Aralığı ayarlamak için komut `SN`, ardından Enter ya da Space tuşu; tam adı da çalışır, AutoCAD'in her dilinde de `_SNAP`.

### SNAP ile OSNAP arasındaki fark nedir?

Snap modu imleci uzaydaki bir nokta kafesine yuvarlar. Nesne kenetleme (F3) onu nesnelerin üzerindeki noktalara kilitler: uç noktalar, orta noktalar, merkezler. İkisi birlikte çalışır; ikisi de bir nokta bulduğunda nesne kenetleme kazanır.

### AutoCAD'de imleç neden atlayarak hareket ediyor?

Snap modu açıktır: kapatmak için F9 tuşuna ya da durum çubuğundaki Snap düğmesine basın. Adımları daha ince istiyorsanız SNAP ile daha küçük bir aralık ayarlayın.

### X ve Y için farklı snap aralığı nasıl ayarlanır?

SNAP'i çalıştırın, <Keyword id="Aspect" /> seçeneğini seçin, önce yatay, sonra düşey aralığı verin.

### İzometrik snap var mı?

Henüz yok: SNAP'in kafesi izometrik çizim için döndüren Style seçeneği sunulmuyor.
