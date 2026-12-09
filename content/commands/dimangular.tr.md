---
title: "AutoCAD DIMANGULAR komutu"
metaTitle: "AutoCAD DIMANGULAR komutu (DAN): açı ölçüsü"
description: "AutoCAD DIMANGULAR (DAN) ile açı nasıl ölçülendirilir: iki çizgi, yay, çember ya da üç nokta, sonra ölçü yayının yeri. Tarayıcıda ücretsiz deneyin."
figure: "30 derecede birleşen iki çizgi: her çizgi seçilir, ardından ölçü yayı aralarına yerleştirilir."
sourceHash: "840b14037eda"
---

DIMANGULAR bir açıyı, ölçü çizgisi bir yay olan bir ölçüyle ölçülendirir. AutoCAD'de olduğu gibi, ilk seçtiğiniz nesne gerisini belirler: bir çizgi ikinci bir çizgi ister (aynı polyline'ın iki parçası da olabilir); bir yay, merkezi etrafında uçtan uca ölçülür; bir çember, üzerinde seçtiğiniz noktadan vereceğiniz ikinci bir noktaya kadar ölçülür; ilk istemde Enter ise açının köşe noktasını, sonra iki uç noktasını ister. Ardından yayı yerleştirin: yayı koyduğunuz yer ölçülen açıyı seçer. İki çizgi arasında, oluşturdukları dört açıdan yayı içine alan ölçülür; diğer durumlarda açının kendisi ya da, yay kolların öbür yanına konursa, 180°'den büyük olan açı. Komut satırı ölçü değerini derece olarak yazar ve komut sona erer.

## Options

### Text

Ölçü değeri yerine yazılacak metni ister ve ölçü değerini varsayılan olarak önerir: Enter ölçü değerini korur. Yazdığınız metinde `<>` ölçü değerinin yerini tutar.

### Angle

Yazının açısını ister; yazı ölçü yayı boyunca değil, bu açıyla çizilir. 0 onu yeniden yay boyunca yerleştirir.

## Missing

Mtext: bir ölçünün yazısı tek satırdır ve komut satırında <Keyword id="Text" /> ile verilir. Ölçüyü tek bir açı bölgesine kilitleyen ve böylece yazısının bu bölgenin dışına çıkabilmesini sağlayan Quadrant. Ondalık derece dışındaki açı birimleri (DIMAUNIT). Açısal bir ölçü zincirlenemez ve aralığı ayarlanamaz: <Command id="DIMCONTINUE" />, <Command id="DIMBASELINE" /> ve <Command id="DIMSPACE" /> yalnızca doğrusal ve hizalı ölçüleri kabul eder. Bir blok referansının içindeki çizgi ya da yay seçilemez. İki çizgi arasında ölçü, çizgileri değil, yayının onlarla buluştuğu noktaları saklar: sonradan taşınırsa yayı ölçü bağlama çizgilerini bu noktalardan çizmeyi sürdürür; AutoCAD ise çizgilere göre yeniden ölçer. Ölçü ilişkisel değildir: ölçtüğü nesneleri izlemez.

## Questions

### AutoCAD'de DIMANGULAR kısayolu nedir?

`DAN` ya da `DIMANG` yazıp Enter ya da Space tuşuna basın. Tam adı da çalışır; `_DIMANGULAR` ise AutoCAD'in her dilinde çalışır.

### 180 dereceden büyük açı nasıl ölçülendirilir?

İlk istemde Enter tuşuna basın, köşe noktasını ve iki uç noktayı verin, sonra yayı iki kol arasındaki açının dışına yerleştirin: 180°'den büyük olan açıyı, yani 360° eksi diğer açıyı ölçer. Yay ya da çember de aynı şekilde çalışır. İki çizgi arasındaki açı ise her zaman 180°'den küçüktür.

### Yayın açısı nasıl ölçülendirilir?

İlk istemde yayı seçin: merkezi köşe noktası, uçları da ölçü bağlama çizgilerinin başlangıç noktaları olur; bu yüzden sıradaki soru doğrudan ölçünün nereye yerleştirileceğidir.

### DIMANGULAR neden çizgilerin paralel olduğunu söylüyor?

İki paralel çizgi ya da iki kez seçilen aynı çizgi bir açı oluşturmaz: komut <Message id="dimLinesParallel" /> iletisini verir ve sona erer.

### Açı ölçüsünün ondalık basamakları nasıl değiştirilir?

Ölçülendirme stilinde: <Command id="DIMSTYLE" /> (`D`) Ölçülendirme stili yöneticisini açar; burada Birincil birimler sekmesindeki açısal hassasiyet bunu belirler, ISO-25'te 0'dır. O stildeki tüm açısal ölçüler buna uyar.
