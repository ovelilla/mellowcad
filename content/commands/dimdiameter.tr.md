---
title: "AutoCAD DIMDIAMETER komutu"
metaTitle: "AutoCAD DIMDIAMETER komutu (DDI): çap ölçüsü"
description: "AutoCAD DIMDIAMETER (DDI) ile çember ya da yayın çap ölçüsü, istem istem: nesneyi seçin, çapı içeri ya da dışarı yerleştirin. Tarayıcıda ücretsiz deneyin."
figure: "Büyük bir çember içeriden, küçük bir çember dışarıdan ölçülendirilmiş: her çember seçilir, sonra yazı yerleştirilir."
sourceHash: "76537f5f9854"
---

DIMDIAMETER bir çemberin, yayın ya da polyline yay parçasının çapını <Command id="DIMRADIUS" /> komutunun istemleriyle ölçülendirir: eğriyi seçin, komut satırı ölçü değerini hemen yazar; ardından ölçüyü yerleştirin ve komut sona erer. Yazısı, çap işaretinden sonra gelen çaptır. Çemberin içine yerleştirildiğinde tek bir çizgi yazıdan çemberin kenarındaki bir oka uzanır; dışına yerleştirildiğinde çizgi çemberi kenardan kenara keser ve uzaktaki ok, ISO-25'in çizdiği gibi, kısa bir uzantıdan içeriye doğru bakar.

## Options

### Text

Ölçü değeri yerine yazılacak metni ister ve ölçü değerini varsayılan olarak önerir: Enter ölçü değerini korur. Yazdığınız metinde `<>` işaretiyle birlikte ölçü değerinin yerini tutar, bu yüzden `<> THRU` çapı ve ardından THRU yazar.

### Angle

Yazının açısını ister; yazı bu açıyla, ortası çizginin üzerinde olacak şekilde çizilir ve çizgi yazıda durur. 0 onu yeniden çizgi boyunca yerleştirir.

## Missing

Mtext: bir ölçünün yazısı tek satırdır ve komut satırında <Keyword id="Text" /> ile verilir, yazı düzenleyicisinde asla. İşaret Ø olarak çizilir, AutoCAD ise ∅ yazar: çizim yazı tipinde ∅ yoktur. Bir yayda oklar yayın uçları arasında kalır; AutoCAD ise bir yay uzatma çizgisi çizer. <Command id="DIMRADIUS" /> komutunda olduğu gibi, bir blok referansının içindeki eğri seçilemez, stilin merkez çizgileri çizilmez ve stilin eğri dışındaki yazı için ayarları sunulmaz. Ölçü ilişkisel değildir: ölçtüğü eğriyi izlemez.

## Questions

### AutoCAD'de DIMDIAMETER kısayolu nedir?

`DDI` ya da `DIMDIA` yazıp Enter ya da Space tuşuna basın. Tam adı da çalışır; `_DIMDIAMETER` ise AutoCAD'in her dilinde çalışır.

### Küçük bir delik nasıl ölçülendirilir?

Yazıyı çemberin dışına yerleştirin: ölçü çizgisi deliği keser, iki yanında birer ok olur ve yazı delikten uzakta durur. İçeride ise yazının çemberin içinde yere ihtiyacı vardır.

### DIMDIAMETER yayı ölçülendirebilir mi?

Evet: bir yayı ya da polyline yay parçasını bir çember gibi ölçer ve yayın ait olduğu çemberin çapını bildirir. Başka her nesne için <Message id="notCircleOrArc" /> der ve yeniden sorar.

### Çap ölçüsüne THRU ya da not nasıl eklenir?

Ölçüyü yerleştirmeden önce <Keyword id="Text" /> seçeneğini seçin ve `<> THRU` yazın: `<>` işaretiyle birlikte ölçü değeridir. Yerleştirdikten sonra Özellikler paletindeki Yazı geçersiz kılma satırı onu değiştirir.
