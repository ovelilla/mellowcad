---
title: "AutoCAD SPLINE komutu"
metaTitle: "AutoCAD SPLINE komutu (SPL): Fit ve CV"
description: "AutoCAD SPLINE komutu (SPL) nasıl kullanılır: noktalardan geçen ya da kontrol köşelerine çekilen eğri, Knots, Degree, teğetler, Close. Ücretsiz deneyin."
figure: "Beş noktadan geçen bir fit spline ve altında aynı biçimde yerleştirilmiş beş kontrol köşeli bir CV spline: ilki noktalardan geçer, ikincisi onlara doğru çekilir."
sourceHash: "1056b5067125"
---

SPLINE düzgün bir eğri çizer, iki yoldan biriyle: verdiğiniz noktalardan geçerek (Fit, varsayılan) ya da yerleştirdiğiniz kontrol köşelerine doğru çekilerek (CV). Ayarlarını söyleyerek açılır, `Method=Fit   Knots=Chord`, sonra ilk noktayı sorar; orada Enter, AutoCAD'deki gibi reddedilir. Sonraki her nokta eğriyi büker, önizleme imleci izler, Enter eğriyi bitirir. Noktalar tıklanabilir, kenetlenebilir ya da yazılabilir; yazılan bir uzunluk imleç doğrultusunda uygulanır ve bir nokta Z'sini korur, böylece bir spline uzayda yükselebilir. Esc eğriyi bırakır; spline'ın tamamı <Command id="U" /> ile geri alınan tek bir adımdır. Şeritteki Spline uydurma ve Spline CV düğmeleri SPLINE'ı yöntemi önceden yanıtlanmış olarak çalıştırır.

## Options

### Method

<Keyword id="Fit" /> ya da <Keyword id="CV" />. Fit spline verdiğiniz her noktadan geçer; CV spline yalnızca ilk ve son kontrol köşesinden geçer, diğerleri onu kendilerine doğru çeker, bu yüzden daha düzgün ve onlardan daha uzak çıkar. Yöntem, knot türü ve derece gibi, oturumun geri kalanında korunur.

### Knots

Fit spline'ın noktalarını eğri boyunca nasıl aralıklandırdığı: <Keyword id="Chord" /> (varsayılan, aralarındaki mesafeye göre), o mesafenin <Keyword id="Square root" /> değeri ya da <Keyword id="Uniform" />, hepsi eşit. Aynı noktalardan geçerken her biri biraz farklı bir eğri verir.

### Degree

CV spline'ın derecesi, 1'den (kontrol köşeleri arasında düz çizgiler) 10'a kadar; varsayılan 3 kübik eğridir. Derecenin gerektirdiğinden az kontrol köşesi varsa eğri alabileceği en yüksek dereceyi alır.

### Object

PEDIT'in Spline seçeneğiyle eğriye uydurulmuş 2D ya da 3D bir polyline'ı aynı eğrinin CV spline'ına dönüştürür ve polyline'ı siler, tek adımda. Başka her şey <Message id="onlySplineFittedPolylines" /> ile reddedilir.

### start Tangency

İlk noktadan sonra sunulur: eğrinin o noktadan çıkış doğrultusu, o noktadan gösterilerek ya da yazılarak.

### end Tangency

Eğrinin son noktasına varış doğrultusu; ardından spline biter.

### Undo

Son noktayı geri alır, ilk noktaya kadar.

### Close

Üçüncü noktadan itibaren: sonu başa tek bir düzgün halkayla, köşesiz birleştirir ve komutu bitirir.

## Missing

Fit toleransı: fit spline her zaman noktalarından tam olarak geçer ve toLerance seçeneği sunulmaz. Çizilirken spline, AutoCAD'deki gibi kenetlenecek ya da izlenecek bir nesne değildir henüz. Object polyline'ı her zaman siler (DELOBJ). Bitmiş bir spline'da CVSHOW ya da CVHIDE yok, nokta eklemek ya da kaldırmak için tutamaç menüleri yok; Özellikler paleti noktalarını düzenler ama yöntemini, derecesini, knot'larını, ağırlıklarını ya da kapalılığını düzenlemez; Geometrik merkez, Dik ve Teğet kenetlemeleri ona yapışmaz. HATCH bir spline'ı sınır olarak bulmaz ve BLEND henüz yok.

## Questions

### AutoCAD'de SPLINE kısayolu nedir?

`SPL`, ardından Enter ya da Space tuşu. Tam adı da çalışır, AutoCAD'in her dilinde de `_SPLINE`.

### Fit ile CV arasındaki fark nedir?

Fit spline tıkladığınız noktalardan geçer; bu, noktalara değmesi gereken bir eğriye uyar. CV spline yalnızca yaklaştığı kontrol köşeleriyle biçimlenir; bu da dengeli, düzgün bir biçime uyar. İlk istemde <Keyword id="Method" /> ile seçin.

### Spline polyline'a nasıl dönüştürülür?

<Command id="PEDIT" /> komutunu çalıştırıp spline'ı seçin: <Message id="objectNotPolyline" /> der ve onu polyline'a dönüştürmeyi önerir, sonra 0 ile 99 arasında, varsayılanı 10 olan bir hassasiyet sorar. Polyline spline'ı kısa düz parçalarla izler, AutoCAD'in yaptığından daha fazla parçayla.

### Polyline spline'a nasıl dönüştürülür?

Polyline'ı <Command id="PEDIT" /> komutunun Spline seçeneğiyle eğriye uydurun, sonra SPLINE'ı çalıştırıp <Keyword id="Object" /> seçeneğini seçin: polyline aynı eğrinin spline'ı olur.

### AutoCAD'de spline patlatılabilir mi?

Hayır: <Command id="EXPLODE" />, AutoCAD'deki gibi spline'ı reddeder. Parçalara ayırmak için önce <Command id="PEDIT" /> ile polyline'a dönüştürün, sonra onu çizgilere patlatın.
