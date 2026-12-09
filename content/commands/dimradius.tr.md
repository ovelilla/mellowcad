---
title: "AutoCAD DIMRADIUS komutu"
metaTitle: "AutoCAD DIMRADIUS komutu (DRA): yarıçap ölçüsü"
description: "AutoCAD DIMRADIUS (DRA) ile çember, yay ya da fillet ölçülendirme: eğriyi seçin, R yazısını içeri ya da dışarı yerleştirin. Tarayıcıda ücretsiz deneyin."
figure: "Bir plakanın yuvarlatılmış köşesi dışarıdan, deliği içeriden ölçülendirilmiş: her eğri seçilir, sonra yazı yerleştirilir."
sourceHash: "6b1cdea584be"
---

DIMRADIUS bir çemberin, yayın ya da polyline yay parçasının yarıçapını ölçülendirir. Eğriyi seçin, komut satırı ölçü değerini hemen yazar; ardından ölçüyü yerleştirin ve komut sona erer. AutoCAD'de olduğu gibi yazısı, R harfinden sonra gelen yarıçaptır ve yarıçap doğrultusunda uzanan, eğri üzerinde tek bir okla biten bir çizgi üzerinde durur; ölçüyü nereye koyduğunuza göre eğrinin içinde ya da dışında. Dışarıda çizgi, ISO-25'in çizdiği gibi, eğriyi geçerek merkeze kadar uzanır.

## Options

### Text

Ölçü değeri yerine yazılacak metni ister ve ölçü değerini varsayılan olarak önerir: Enter ölçü değerini korur. Yazdığınız metinde `<>` R harfiyle birlikte ölçü değerinin yerini tutar, bu yüzden yarıçapı 10 olan bir eğride `<> TYP` yazmak `R10 TYP` sonucunu verir.

### Angle

Yazının açısını ister; yazı bu açıyla, ortası çizginin üzerinde olacak şekilde çizilir ve çizgi yazıda durur. 0 onu yeniden çizgi boyunca yerleştirir.

## Missing

Mtext: bir ölçünün yazısı tek satırdır ve komut satırında <Keyword id="Text" /> ile verilir, yazı düzenleyicisinde asla. Bir yayda ok yayın uçları arasında kalır; AutoCAD ise uçların ötesine yerleştirilen bir ölçü için bir yay uzatma çizgisi çizer. Bir blok referansının içindeki eğri seçilemez. Stilin merkez çizgileri (negatif bir merkez işareti boyutu) çizilmez ve stilin eğri dışındaki yazı için ayarları sunulmaz: yazı, ISO-25'in çizdiği gibi, her zaman çizgi boyunca uzanır ve yatay bağlantı çizgisi (landing) yoktur. Ölçü ilişkisel değildir: ölçtüğü eğriyi izlemez.

## Questions

### AutoCAD'de DIMRADIUS kısayolu nedir?

`DRA` ya da `DIMRAD` yazıp Enter ya da Space tuşuna basın. Tam adı da çalışır; `_DIMRADIUS` ise AutoCAD'in her dilinde çalışır.

### Fillet ya da yuvarlatılmış köşe nasıl ölçülendirilir?

Yuvarlatılmış kısmı seçin: fillet bir yaydır ya da, <Command id="RECTANG" /> komutunun <Keyword command="RECTANG" id="Fillet" /> seçeneğiyle yuvarlattığı köşeler gibi, bir polyline yay parçasıdır; DIMRADIUS ikisini de kabul eder.

### Ölçülendirilecek nesne neden seçilemiyor?

DIMRADIUS bir çemberi, yayı ya da polyline yay parçasını kabul eder; kilitli bir katmanda olsa da. Elips dahil başka her nesne için <Message id="notCircleOrArc" /> der ve yeniden sorar; bir blok referansının içindeki eğri henüz seçilemez.

### Yarıçap ölçüsüne TYP nasıl eklenir?

Ölçüyü yerleştirmeden önce <Keyword id="Text" /> seçeneğini seçin ve `<> TYP` yazın: `<>` R harfiyle birlikte ölçü değeridir, bu yüzden ölçü `R10 TYP` olarak okunur. Yerleştirdikten sonra Özellikler paletindeki Yazı geçersiz kılma satırı onu değiştirir.
