---
title: "AutoCAD AREA komutu"
metaTitle: "AutoCAD AREA komutu (AA): alan hesaplama"
description: "AutoCAD AREA (AA) komutu nasıl kullanılır: seçtiğiniz noktaların ya da bir nesnenin alanı ve çevresi, Add ve Subtract ile toplam alan. Ücretsiz deneyin."
figure: "Yarıçapı 18 olan bir deliği bulunan 100'e 60'lık bir plaka: AREA plakanın alanını ekler, deliğinkini çıkarır ve kalan toplamı yazar."
sourceHash: "2ca9bb942d1e"
---

AREA, kapalı bir şeklin alanını ve çevresini ölçer: ya köşeleriyle çevrelediğiniz bir şeklin ya da seçtiğiniz bir nesnenin. İlk köşeyi, ardından sonrakileri verin: ikinciden itibaren imleçten geçerek kapanan şekil, AutoCAD'in gölgelediği gibi yarı saydam yeşille dolar. Enter ya da <Keyword id="Total" />, komut satırına `Area = …, Perimeter = …` yazar ve biter; üçüncü köşeden önce Enter reddedilir. Add area ve Subtract area ile birkaç şekil üzerinden sürekli bir toplam tutar. Sayılar çizimin hassasiyetiyle yazılır; ölçülen son alan `'AREA` yazılarak yeniden okunabilir.

## Options

### Object

İlk istemin varsayılanıdır, Enter onu seçer: bir çember, elips, kapalı polyline ya da spline, tarama ya da bölge seçin; AREA alanını ve çevresini, çemberde de çevre uzunluğunu yazar. Açık bir polyline, spline ya da elips yayı uçtan uca düz bir çizgiyle kapatılır ve AREA uzunluğunu yazar. Bir çizginin ya da yazının alanı yoktur: <Message id="objectHasNoArea" /> iletisi verilir ve yeniden sorulur.

### Add

Sürekli bir toplam başlatır: ardından köşelerle ya da <Keyword id="Object" /> ile ölçülen her alan eklenir; AREA bu alanı ve toplamı yazar. Enter nesneleri ya da köşeleri bitirir ve yeniden sorar; ilk istemdeki Enter komutu bitirene kadar böyle sürer.

### Subtract

Aynısı, ama her alanı toplamdan çıkarır: önce plaka, sonra delikleri.

### Undo

Verilen son köşeyi geri alır.

### Total

Verilen köşelerin alanını ve çevresini yazar ve biter.

## Missing

Şeritteki Ölç araçları olan MEASUREGEOM, Radius, Angle, Volume ve Quick seçenekleriyle: burada şeritteki Mesafe ve Alan düğmeleri DIST ve AREA'yı çalıştırır. AREA'nın sonraki nokta istemindeki Arc ve Length seçenekleri. Geçerli UCS'nin düzlemi dışındaki köşeler planda ölçülür, AutoCAD ise onları 3D ölçer; UCS'ye açılı duran bir nesne için AutoCAD'in `Object not parallel with UCS.` iletisi verilmez.

## Questions

### AutoCAD'de AREA kısayolu nedir?

`AA`, ardından Enter veya Space. Tam adı da çalışır, AutoCAD'in her dilinde `_AREA` de.

### Bir polyline'ın ya da taramanın alanı nasıl bulunur?

AREA'yı çalıştırın, <Keyword id="Object" /> için Enter tuşuna basın ve kapalı polyline'ı ya da taramayı seçin: alanı ve çevresi komut satırına yazılır. Bir taramanın alanına adaları dahil edilmez.

### AutoCAD'de alan nasıl çıkarılır?

<Keyword id="Add" />, ardından <Keyword id="Object" /> seçin, dış şekli seçip Enter tuşuna basın; sonra <Keyword id="Subtract" />, <Keyword id="Object" /> seçin ve her deliği seçin. AREA her birinden sonra kalan toplamı yazar; iki kez Enter komutu bitirir.

### Alan metrekare olarak nasıl alınır?

AREA kare çizim birimi yazar. Milimetreyle çiziyorsanız 1.000.000'a bölün: 6.000.000, 6 m²'dir. Santimetreyle çiziyorsanız 10.000'e.

### AREA neden nesnenin alanı olmadığını söylüyor?

Yalnızca kapalı şekillerin ve eğrilerin alanı vardır: çizgilerin, tek başına yayların, yazıların ve ölçülerin yoktur. Kapalı bir polyline, bir çember ya da bir tarama seçin, ya da önce çizgileri <Command id="JOIN" /> ile bir polyline'da birleştirin; veya şekli köşeleriyle çevreleyin.
