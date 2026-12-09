---
title: "AutoCAD DIMALIGNED komutu"
metaTitle: "AutoCAD DIMALIGNED komutu (DAL): hizalı ölçü"
description: "AutoCAD DIMALIGNED (DAL) ile eğik kenar ölçülendirme, istem istem: iki nokta ya da bir nesne, sonra paralel ölçü çizgisi. Tarayıcıda ücretsiz deneyin."
figure: "Bir üçgenin eğik kenarı boyunca ölçülendirilmesi: iki ucu, ardından ölçü çizgisinin yeri."
sourceHash: "243f7657ed7d"
---

DIMALIGNED iki nokta arasındaki gerçek uzaklığı ölçer: ölçü çizgisi, açısı ne olursa olsun bu noktalardan geçen doğruya paralel uzanır; <Command id="DIMLINEAR" /> ise yalnızca X ya da Y boyunca ölçer. İstemleri <Command id="DIMLINEAR" /> komutununkilerle aynıdır: birinci ve ikinci ölçü bağlama çizgisinin başlangıç noktası ya da Enter tuşuna basıp iki ucu için bir çizgi, yay ya da polyline parçası seçmek; ardından ölçü çizgisinin yeri, iki yandan herhangi birinde. Seçilen bir çember, seçtiğiniz noktadan geçen çapını verir. Komut satırı ölçü değerini yazar ve komut sona erer.

## Options

### Text

Ölçü değeri yerine yazılacak metni ister ve ölçü değerini varsayılan olarak önerir: Enter ölçü değerini korur. Yazdığınız metinde `<>` ölçü değerinin yerini tutar.

### Angle

Yazının açısını ister; yazı ölçü çizgisi boyunca değil, bu açıyla çizilir. 0 onu yeniden çizgi boyunca yerleştirir.

## Missing

Mtext: bir ölçünün yazısı tek satırdır ve komut satırında <Keyword id="Text" /> ile verilir, yazı düzenleyicisinde asla. <Keyword id="Angle" /> ile bir açı verildiğinde AutoCAD yazıyı ölçü çizgisinin ortasına yerleştirir; burada yazı, açı verilmemiş gibi çizginin üstünde kalır. Ölçü ilişkisel değildir: ölçtüğü nesneyi izlemez.

## Questions

### AutoCAD'de DIMALIGNED kısayolu nedir?

`DAL` ya da `DIMALI` yazıp Enter ya da Space tuşuna basın. Tam adı da çalışır; `_DIMALIGNED` ise AutoCAD'in her dilinde çalışır.

### DIMLINEAR ile DIMALIGNED arasındaki fark nedir?

Eğik bir kenarda <Command id="DIMLINEAR" />, ölçü çizgisi yatay ya da dikey olduğu için kenarın genişliğini ya da yüksekliğini verir; DIMALIGNED ise ölçü çizgisini kenara paralel çizerek uzunluğunu verir. X ya da Y boyunca uzanan bir kenarda ikisi de aynı sayıyı verir.

### AutoCAD'de eğik çizgi nasıl ölçülendirilir?

DIMALIGNED ile: ilk istemde Enter tuşuna basın, çizgiyi seçin ve ölçüyü istediğiniz yana yerleştirin. Ya da iki ucunu, başlangıç noktaları tam olsun diye Uç nokta nesne kenetlemesiyle seçin.

### Ölçü yazısı elle nasıl değiştirilir?

Ölçüyü yerleştirmeden önce <Keyword id="Text" /> seçeneğini seçip metni yazın: `<>` ölçü değerinin yerini tutar, bu yüzden `<> mm` değeri ve ardından birimini yazar; hiçbir şey yazmadan basılan Enter yalnızca ölçü değerini korur. Yerleştirdikten sonra Özellikler paletindeki Yazı geçersiz kılma satırı onu değiştirir.
