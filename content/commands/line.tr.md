---
title: "AutoCAD LINE komutu"
metaTitle: "AutoCAD LINE komutu (L): nasıl kullanılır"
description: "AutoCAD LINE (L) komutu nasıl kullanılır: seçilen ya da yazılan noktalar, Undo ve Close, son çizgiden devam etmek için Enter. Tarayıcıda ücretsiz deneyin."
figure: "Bir üçgen: ilk noktası yazılıyor, sonraki ikisi son noktaya göre veriliyor, ardından Close."
sourceHash: "5065fc1817a1"
---

LINE (çizgi), her biri ayrı bir nesne olan düz segmentler çizer: ilk noktayı, ardından Enter tuşuna basana kadar sonraki her noktayı verin. Bir nokta seçilir, bir nesne kenetlemesiyle alınır ya da yazılır. AutoCAD'de dinamik giriş açıkken olduğu gibi, ilk noktadan sonra yazılan bir nokta son noktaya göre ölçülür: `80,0` X boyunca 80 çizer ve geçmiş bunu `@80,0` olarak yazar; tek başına bir sayı imlecin yönünde bir uzaklıktır, `<30` ise sonraki noktayı 30°'de sabitler. İlk noktada Enter ya da sağ tıklama son çizginin, polyline'ın ya da yayın ucundan devam eder; yaydan devam ederken ona teğet gider ve yalnızca uzunluğu sorar. Kaç segment çizerse çizsin, tek bir U komutun tamamını geri alır.

## Options

### Undo

Son segmenti geri alır ve önceki noktadan yeniden sorar. Hiç segment kalmadığında <Message id="allLineSegmentsUndone" /> der ve ilk noktayı yeniden ister.

### Close

İkinci segmentten itibaren sunulur: son segmenti ilk noktaya geri çizer ve şekli kapatarak komutu bitirir.

## Missing

İlk noktada yazılan Teğet ya da Dik kenetlemesi, AutoCAD'deki gibi bir sonraki noktayı bekler (ertelenmiş kenetleme), ancak yalnızca çizgi, çember ve yay üzerinde; polyline segmenti, elips ya da spline üzerinde değil. İki ertelenmiş Dik kenetlemesi de çözülmez.

## Questions

### AutoCAD'de LINE kısayolu nedir?

`L`, ardından Enter ya da Space tuşu. Tam adı da çalışır; `_LINE` ise AutoCAD hangi dilde olursa olsun çalışır.

### Belirli bir açı ve uzunlukta çizgi nasıl çizilir?

İlk noktayı verin, ardından sonrakini uzunluk ve açı olarak yazın: `@100<30` 30°'de 100 uzunluğunda bir çizgi çizer. Ya da kutupsal izlemeyi açın, o açıdaki izleme çizgisini takip edin ve yalnızca uzunluğu yazın.

### Son çizdiğim çizgiden nasıl devam ederim?

LINE'ı çalıştırın ve ilk noktada Enter tuşuna basın: son çizginin, polyline'ın ya da yayın ucundan başlar. Bir yaydan devam ederken çizgi ona teğet uzanır ve LINE yalnızca uzunluğunu sorar. Devam edilecek bir şey yoksa <Message id="noLineOrArcToContinue" /> der.

### Çizgim neden ayrı parçalardan oluşuyor?

AutoCAD'deki gibi, LINE'ın çizdiği her segment kendi başına bir çizgidir. Tek bir nesne için <Command id="PLINE" /> ile çizin ya da çizgileri sonradan <Command id="JOIN" /> ile birleştirin.
