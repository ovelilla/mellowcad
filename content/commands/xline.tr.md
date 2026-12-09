---
title: "AutoCAD XLINE komutu"
metaTitle: "AutoCAD XLINE komutu (XL): yardımcı çizgi"
description: "AutoCAD XLINE komutu (XL) sonsuz uzunlukta yardımcı çizgileri nasıl çizer: iki noktadan, yatay, düşey, açılı, açıortay ya da öteleme. Ücretsiz deneyin."
figure: "Bir noktadan geçen yardımcı çizgiler, yatay bir çizgi ve iki çizgi arasındaki açının açıortayı; her biri bütün görünüm boyunca uzanır."
sourceHash: "5b81d2c75993"
---

XLINE yardımcı çizgiler çizer: ne kadar kaydırırsanız ya da yakınlaştırırsanız yakınlaştırın bütün görünüm boyunca uzanan, gerçek çizgiler gelmeden önce çizimi yerleştirmeye yarayan sonsuz uzunlukta çizgiler. Bir nokta, sonra bir geçiş noktası seçin: xline ikisinden de geçer ve sonraki her nokta, Enter komutu bitirene kadar, ilk noktadan geçen bir başkasını oluşturur. İlk nokta üzerindeki bir geçiş noktası <Message id="invalid" /> ile reddedilir. Her xline geçerli katmanda, geçerli renk, çizgi tipi ve çizgi kalınlığıyla oluşur.

Bir xline'ın ucu yoktur: çizimin sınırlarına yakınlaştırıldığında AutoCAD'deki gibi dışarıda bırakılır. Orta nokta kenetlemesi içinden çizildiği noktayı bulur; En yakın, Dik ve Kesişim onun boyunca çalışır; <Command id="TRIM" /> ya da <Command id="BREAK" /> onu bir ya da iki ışına dönüştürür; yardımcı çizgiler böyle çizim çizgilerine dönüşür. <Command id="RAY" /> onun bir noktadan başlayan yarısını çizer.

## Options

### Hor

UCS'nin X ekseni boyunca, Enter'a kadar her biri verdiğiniz bir noktadan geçen yatay xline'lar.

### Ver

UCS'nin Y ekseni boyunca, her biri verdiğiniz bir noktadan geçen düşey xline'lar.

### Ang

Bir açıda xline'lar: açıyı yazın ya da iki nokta verin, sonra geçiş noktalarını. Açıda Enter 0 alır. <Keyword id="Reference" /> açıyı seçtiğiniz bir çizgiden (bir çizgi, xline ya da ışın) saat yönünün tersine ölçer: başka her şey <Message id="noUsableObjectSelected" /> ile reddedilir.

### Bisect

Bir açıyı ikiye bölen xline: tepe noktasını, ilk kolu üzerinde bir noktayı, sonra ikinci kolu üzerinde bir noktayı verin; açıortay tepe noktasından geçer. İkinci kol üzerindeki sonraki her nokta, aynı ilk kolun bir başka açıortayını oluşturur.

### Offset

Bir çizgi nesnesine (bir çizgi, xline ya da ışın) paralel xline'lar: mesafeyi verin, nesneyi seçin ve tarafı gösterin; Enter'a kadar tekrar tekrar. <Keyword id="Through" /> bunun yerine her birini verdiğiniz bir noktadan geçirir. Mesafe, <Command id="OFFSET" /> komutunun hatırladığı ve bir sonraki sefer sunduğu mesafedir.

## Missing

Bir yardımcı çizginin LENGTHEN ve JOIN ile davranışı ve tutamaç menüleri henüz AutoCAD'e karşı doğrulanmadı.

## Questions

### AutoCAD'de XLINE kısayolu nedir?

`XL`, ardından Enter ya da Space tuşu. Şerit onu genişletilmiş Çizim panelinde Construction Line olarak adlandırır; burada Çizim araçlarında Işın'ın yanında Yardımcı çizgi olarak yer alır.

### Yatay ya da düşey yardımcı çizgi nasıl çizilir?

XLINE'ı çalıştırın, Hor için `H` ya da Ver için `V` yazın ve geçeceği noktaları seçin. Yatay ve düşey, geçerli UCS'ye göredir.

### Yardımcı çizgi nasıl budanır?

Her çizgi gibi <Command id="TRIM" /> ile: bir tarafından kesilen xline ışın, iki tarafından kesilen ise çizgi olur. <Command id="BREAK" /> ile de aynısı olur.

### ZOOM Extents neden yardımcı çizgileri yok sayıyor?

Bir xline'ın sınırı yoktur: iki yöne de sonsuza uzanır. AutoCAD xline'ları ve ışınları çizimin sınırlarının dışında bırakır, MellowCAD de öyle.

### XLINE ile RAY arasındaki fark nedir?

Xline iki yöne de sonsuza uzanır; <Command id="RAY" /> ise bir noktadan başlar ve yalnızca bir yöne uzanır.
