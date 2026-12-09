---
title: "AutoCAD RAY komutu"
metaTitle: "AutoCAD RAY komutu: sonsuza giden ışın"
description: "AutoCAD RAY komutu bir noktadan başlayıp tek yönde sonsuza giden yardımcı çizgileri nasıl çizer, bunlar nasıl budanıp çizgiye dönüşür. Ücretsiz deneyin."
figure: "Tek bir başlangıç noktasından üç noktadan geçen ışınlar; her biri görünümün kenarının ötesine uzanıyor."
sourceHash: "732d6e8c23de"
---

RAY ışın çizer: bir noktadan başlayıp tek yönde sonsuza uzanan yardımcı çizgiler. Başlangıç noktasını seçin, ardından bir geçiş noktası: ışın birinciden başlar ve ikinciden geçer. Enter komutu bitirene kadar sonraki her nokta, aynı başlangıçtan bir ışın daha oluşturur. Başlangıç noktası üzerine verilen bir geçiş noktası <Message id="invalid" /> ile reddedilir. Her ışın geçerli katmanda, geçerli renk, çizgi tipi ve çizgi kalınlığıyla oluşur.

Işın, ne kadar kaydırırsanız ya da yakınlaştırırsanız yakınlaştırın görünüm boyunca uzanır ve AutoCAD'de olduğu gibi çizimin sınırlarına (extents) dahil edilmez. Uç nokta kenetlemesi başlangıcını bulur; En yakın, Dik ve Kesişim onun boyunca çalışır. <Command id="TRIM" /> ve <Command id="BREAK" />, başlangıcı içeren parçayı bir çizgiye dönüştürür; <Command id="EXTEND" /> ise başlangıcı arkasındaki bir kenara kadar geri uzatır. Her iki yöne uzanan çizgiler <Command id="XLINE" /> ile çizilir.

## Missing

Bir ışında LENGTHEN ve JOIN davranışı da tutamaç menüleri de henüz AutoCAD'e karşı doğrulanmadı.

## Questions

### AutoCAD'de RAY komutu nedir?

Başlangıcı olan bir yardımcı çizgi: bir noktadan başlar ve tek yönde sonsuza dek uzanır. Ona göre çizim yapmak için referans olarak kullanın, sonra budayarak çizgiye dönüştürün ya da silin.

### RAY komutunun kısayolu var mı?

Hayır: AutoCAD RAY komutuna kısayol vermez, bu yüzden `RAY` tam olarak yazılır. Şeritte Çizim panelinin genişletilmiş bölümünde, burada ise Çizim araçlarında Yardımcı çizgi düğmesinin yanında bulunur.

### Işın bir çizgide nasıl durdurulur?

Budayın: <Command id="TRIM" /> komutunu çalıştırın ve çizginin ötesindeki kısmı seçin. Başlangıçtan çizgiye kadar kalan kısım bir çizgi nesnesidir.

### Işın ile çizgi arasındaki fark nedir?

Çizginin iki ucu vardır; ışının tek ucu, yani başlangıcı vardır ve sonsuza uzanır. DXF dosyasında ışın RAY olarak kaydedilir ve öyle açılır.
