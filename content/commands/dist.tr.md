---
title: "AutoCAD DIST komutu"
metaTitle: "AutoCAD'de mesafe ölçme: DIST komutu (DI)"
description: "AutoCAD DIST (DI) ile mesafe ölçme: iki nokta arası mesafe, açıları ve X, Y, Z farkları ya da bir nokta dizisinin uzunluğu. Tarayıcıda ücretsiz deneyin."
figure: "100'e 60'lık bir plakanın köşegeni boyunca DIST: mesafe, XY düzlemindeki açı ve farklar."
sourceHash: "43624d8b3d78"
---

DIST iki nokta arasındaki mesafeyi ölçer. Birinci ve ikinci noktayı tıklayarak, kenetleyerek ya da yazarak verin; komut satırına mesafeyi, XY düzlemindeki açıyı ve bu düzlemle yaptığı açıyı, X, Y ve Z farklarını yazar ve sona erer. Her nokta, Z değeri de dahil bulunduğu yerde ölçülür; bu yüzden mesafe uzaydaki gerçek mesafedir. Birinci nokta isteminde Enter son verilen noktadan başlar, ikincide ise birinci noktaya geri ölçer. Sayılar çizimin hassasiyetine, açılar ise AUPREC'e uyar.

## Options

### Multiple

İkinci istemde <Keyword id="Multiple" /> (çoklu nokta): tek bir parça yerine bir nokta dizisi; o ana kadarki mesafe her sonraki noktadan önce yazılır ve imlecin üstünde gösterilir; Enter ya da <Keyword id="Total" /> ile biter.

### Arc

Bunun yerine yaylar boyunca ölçer, PLINE'ın yay seçenekleriyle: <Keyword id="Angle" />, <Keyword id="Center" />, <Keyword id="Close" />, <Keyword id="Direction" />, <Keyword id="Line" />, <Keyword id="Radius" />, <Keyword id="Second pt" />, <Keyword id="Undo" />. Her yayın uzunluğu diziye eklenir.

### Close

İlk noktaya döner, bu son parçayı ekler, toplamı yazar ve sona erer.

### Length

Son parçanın doğrultusunda, yazdığınız uzunlukta bir parça ekler.

### Undo

Dizinin son noktasını geri alır.

### Total

Dizinin toplamını yazar ve sona erer; Enter da aynısını yapar.

## Missing

MEASUREGEOM, yani şeritteki Ölç araçları: DIST'in istemlerini Radius, Angle, Area, Volume ve Quick ile birlikte bir döngü içinde sorar; burada şeritteki Mesafe düğmesi DIST'i çalıştırır. Arc seçeneğinin <Keyword id="Center" /> isteminde merkez açı derece olarak okunur; AutoCAD 2027 ise orada yazılan bir sayıyı imleç doğrultusunda bir uzaklık olarak okur.

## Questions

### AutoCAD'de DIST kısayolu nedir?

`DI` yazıp Enter ya da Space tuşuna basın. Tam adı da çalışır; `_DIST` ise AutoCAD'in her dilinde çalışır.

### AutoCAD'de mesafe nasıl ölçülür?

`DI` yazın, sonra iki noktayı seçin; nesnelerin uç noktalarına ya da merkezlerine tam oturmak için nesne kenetlemelerini kullanın. Mesafe, açı ve farklarla birlikte komut satırına yazılır.

### Birkaç parçanın toplam uzunluğu nasıl ölçülür?

İkinci noktada <Keyword id="Multiple" /> seçeneğini seçin ve noktaları seçmeyi sürdürün: o ana kadarki mesafe her noktada gösterilir, Enter da toplamı yazar.

### AutoCAD'de 3D mesafe nasıl ölçülür?

Noktaları Z değerleriyle verin ya da nesnelere kendi yüksekliklerinde kenetleyin: DIST uzaydaki gerçek mesafeyi ölçer, XY düzlemiyle yapılan açıyı ve Z farkını yazar.

### DIST neden yeterince ondalık basamak göstermiyor?

Uzunlukları çizimin hassasiyetiyle yazar; burada yeni bir çizimde bu iki basamaktır. <Command id="UNITS" /> ile sekiz basamağa kadar artırın.
