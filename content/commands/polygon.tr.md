---
title: "AutoCAD POLYGON komutu"
metaTitle: "AutoCAD POLYGON komutu (POL): çokgen çizimi"
description: "AutoCAD POLYGON (POL) komutuyla düzgün çokgen nasıl çizilir: kenar sayısı, merkez, Inscribed ya da Circumscribed veya Edge. Tarayıcıda ücretsiz deneyin."
figure: "Yarıçapı 30 olan iki çember; birinin içine, diğerinin dışına çizilmiş birer altıgen ve Edge ile çizilmiş bir beşgen."
sourceHash: "90e1cc9a53c4"
---

POLYGON (çokgen) komutu tüm kenarları ve açıları eşit, düzgün bir çokgeni tek bir kapalı polyline olarak çizer. Önce kenar sayısını sorar (3 ile 1024 arası), ardından merkezi ve çokgenin bir çemberin içine mi (inscribed) yoksa dışına mı (circumscribed) çizileceğini, sonra da o çemberin yarıçapını. Ya da Edge ile kenarlarından biri üzerine kurulur. Kenar sayısı ve Inscribed ya da Circumscribed seçimi, o çizimde bir sonraki POLYGON çalıştırmasının varsayılanlarıdır. Sayı olarak yazılan bir yarıçap alt kenarı yatay çizer; tıklanarak ya da yazılarak nokta olarak verilen bir yarıçap ise çokgenin hem boyutunu hem de dönüklüğünü belirler. Yarıçapı verirken çokgen, merkezden çıkan kehribar renkli kesik bir çizgiyle birlikte imleci izler.

## Options

### Edge

Merkez yerine: bir kenarın iki ucunu verin; çokgen o kenardan saat yönünün tersine kurulur.

### Inscribed

Köşeler çemberin üzerindedir: yarıçap merkezden bir köşeye uzanır. Varsayılan budur.

### Circumscribed

Kenarlar çembere orta noktalarından değer: yarıçap merkezden bir kenarın ortasına uzanır.

## Missing

Döndürülmüş snap desteklenmez: sayı olarak yazılan bir yarıçap alt kenarı her zaman UCS'ye göre yatay çizer; AutoCAD ise onu snap açısı SNAPANG kadar döndürür.

## Questions

### AutoCAD'de POLYGON kısayolu nedir?

`POL`, ardından Enter ya da Space tuşu. Komutun tam adı da çalışır; `_POLYGON` ise AutoCAD'in her dil sürümünde çalışır.

### AutoCAD'de altıgen nasıl çizilir?

POLYGON komutunu çalıştırın, kenar sayısı için `6` yazın, merkezi verin, <Keyword id="Inscribed" /> ya da <Keyword id="Circumscribed" /> seçin ve yarıçapı yazın. Çemberin dışına çizilmiş (circumscribed) bir altıgende karşılıklı düz kenarlar arası, yazdığınız yarıçapın iki katıdır.

### POLYGON komutunda inscribed ile circumscribed farkı nedir?

<Keyword id="Inscribed" /> ile çokgenin köşeleri çembere değer, yani çokgen çemberin içine sığar. <Keyword id="Circumscribed" /> ile kenarları çembere değer, yani çember çokgenin içine sığar. Aynı yarıçapla dışa çizilen çokgen daha büyüktür.

### Kenar uzunluğu belli bir çokgen nasıl çizilir?

<Keyword id="Edge" /> seçin ve bir kenarın iki ucunu verin: `0,0`, ardından ona göre göreceli yazılan uzunluk, örneğin `40,0`. Diğer kenarlar saat yönünün tersine gelir.
