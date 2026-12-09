---
title: "AutoCAD'de ölçülendirme: DIMLINEAR komutu"
metaTitle: "AutoCAD ölçülendirme komutu: DIMLINEAR (DLI)"
description: "AutoCAD DIMLINEAR (DLI) ile ölçülendirme, istem istem: iki nokta ya da bir nesne, sonra yatay ya da dikey ölçü çizgisi. Tarayıcıda ücretsiz deneyin."
figure: "İki kez ölçülendirilmiş bir dikdörtgen: üst kenarı iki köşesiyle, sağ kenarı Enter ve kenarın seçilmesiyle."
sourceHash: "711a0bfcb4de"
---

DIMLINEAR iki nokta arasındaki uzaklığı X ya da Y boyunca ölçer ve bir ölçü olarak çizer: iki ölçü bağlama çizgisi, okları olan bir ölçü çizgisi ve üstünde ölçü değeri. Birinci ve ikinci ölçü bağlama çizgisinin başlangıç noktalarını, sonra ölçü çizgisinin yerini verirsiniz; AutoCAD'de olduğu gibi yönü, çizgiyi yerleştirdiğiniz yer belirler: iki noktanın üstüne ya da altına konursa yatay, yanlarına konursa dikey ölçer. Bunun yerine ilk istemde Enter tuşuna basıp bir çizgi, yay, polyline parçası ya da çember seçebilirsiniz: başlangıç noktaları onun iki ucu ya da çemberin çapıdır. Ardından komut satırı ölçü değerini yazar ve komut sona erer.

Ölçü geçerli ölçülendirme stiliyle çizilir; yeni bir çizimde bu ISO-25'tir: AutoCAD'in metrik çizimlerinde olduğu gibi ondalık ayırıcı virgüldür ve sondaki sıfırlar yazılmaz. Yalnızca yazılarak çalıştırılan <Command id="DIMHORIZONTAL" />, <Command id="DIMVERTICAL" /> ve <Command id="DIMROTATED" />, tek bir yöne sabitlenmiş DIMLINEAR'dır.

## Options

### Text

Ölçü değeri yerine yazılacak metni ister ve ölçü değerini varsayılan olarak önerir: Enter ölçü değerini korur. Yazdığınız metinde `<>` ölçü değerinin yerini tutar, bu yüzden `<> mm` değeri ve ardından birimini yazar.

### Angle

Yazının açısını ister; yazı ölçü çizgisi boyunca değil, bu açıyla çizilir. 0 onu yeniden çizgi boyunca yerleştirir.

### Horizontal

Ölçü çizgisini nereye yerleştirirseniz yerleştirin X boyunca ölçer ve çizgi yatay kalır; istem bundan sonra yalnızca <Keyword id="Text" /> ve <Keyword id="Angle" /> seçeneklerini sunar.

### Vertical

Ölçü çizgisini nereye yerleştirirseniz yerleştirin Y boyunca ölçer ve çizgi dikey kalır.

### Rotated

Ölçü çizgisinin açısını ister (varsayılan `0`) ve başlangıç noktaları arasındaki uzaklığı bu açı boyunca ölçer. Eğik bir kenarda kenarın kendi açısı, <Command id="DIMALIGNED" /> gibi, uzunluğunu verir.

## Missing

Mtext: bir ölçünün yazısı tek satırdır ve komut satırında <Keyword id="Text" /> ile verilir, yazı düzenleyicisinde asla. <Keyword id="Angle" /> ile bir açı verildiğinde AutoCAD yazıyı ölçü çizgisinin ortasına yerleştirir; burada yazı, açı verilmemiş gibi çizginin üstünde kalır. Ölçü ilişkisel değildir: ölçtüğü nesneyi izlemez.

## Questions

### AutoCAD'de DIMLINEAR kısayolu nedir?

`DLI` ya da `DIMLIN` yazıp Enter ya da Space tuşuna basın. Tam adı da çalışır; `_DIMLINEAR` ise AutoCAD'in her dilinde çalışır.

### AutoCAD ölçülendirme komutları nelerdir?

Yatay ve dikey uzaklıklar için <Command id="DIMLINEAR" />, eğik bir kenar boyunca uzaklık için <Command id="DIMALIGNED" />, yaylar ve çemberler için <Command id="DIMRADIUS" /> ve <Command id="DIMDIAMETER" />, açılar için <Command id="DIMANGULAR" />, zincirler için <Command id="DIMCONTINUE" /> ve <Command id="DIMBASELINE" />, aralıklarını eşitlemek için <Command id="DIMSPACE" /> ve görünümleri için <Command id="DIMSTYLE" />. AutoCAD'in her türü tek bir istemden yapan DIM komutu ve birçok nesneyi bir kerede ölçülendiren QDIM henüz MellowCAD'de yok.

### Nesneyi değiştirince ölçü neden onu izlemiyor?

MellowCAD'in ölçüleri, <Message id="nonAssociativeDimension" /> iletisinin de söylediği gibi, henüz ilişkisel değildir: ölçü kendisine verilen noktaları korur. İkisini birlikte sündürün: taşıdığınız ucu ve ölçünün oradaki başlangıç noktasını tek bir <Command id="STRETCH" /> kesen penceresiyle yakalayın, ölçü değeri yeniden hesaplanır; ya da başlangıç noktasının tutamacını yeni yerine sürükleyin.

### Ölçü yazısı ve okların boyutu nasıl değiştirilir?

AutoCAD'de olduğu gibi ölçülendirme stilinde: <Command id="DIMSTYLE" /> (`D`) Ölçülendirme stili yöneticisini açar. Geçerli stilin yazı yüksekliği, ok boyutu, genel ölçeği ve ondalık basamakları orada ayarlanır; o stildeki her ölçü buna uyar.
