---
title: "AutoCAD HATCH komutu"
metaTitle: "AutoCAD HATCH komutu (H): tarama desenleri"
description: "AutoCAD HATCH (H) ile tarama nasıl yapılır: alanın içinde bir nokta ya da sınır nesneleri, desen, ölçeği ve açısı, adalar. Tarayıcıda ücretsiz deneyin."
figure: "İçinde bir çember bulunan bir dikdörtgen, içindeki tek bir noktadan ANSI31 ile taranıyor: çember ada olarak boş bırakılıyor."
sourceHash: "e0fc9a2fa81f"
---

HATCH (tarama) kapalı bir alanı çizgilerden oluşan bir desenle ya da dolu olarak doldurur. Alanın içinde bir nokta seçin: komut, çevresindeki nesnelerde sınırı bulur ve içinde kalanı (dikdörtgen içindeki bir çember, bir yazı) ada olarak boş bırakır; ya da alanı sınırlayan nesneleri seçin. İstediğiniz kadar alan seçin: Enter ya da Esc, hepsinden geçerli katmanda, sınırının arkasında tek bir tarama oluşturur. Komutun tamamı, Geri al ile geri alınan tek bir adımdır.

Komut çalışırken şerit, AutoCAD'deki gibi Tarama oluşturma (Hatch Creation) sekmesini gösterir: Noktaları seç ve Seç, desen galerisi, Tür (Dolgu ya da Desen), Açı, Ölçek ve Tarama oluşturmayı kapat. Şerit kapalıyken AutoCAD, MellowCAD'de bulunmayan Hatch and Gradient iletişim kutusunu açar: burada HATCH, <Command id="-HATCH" /> komutunun sorduklarını komut satırında sorar; desen <Keyword id="Properties" /> altındadır. Esc taramayı korur, <Command id="-HATCH" /> komutunda ise seçilen alanları iptal eder. Her tarama, son taramaya verilen desen, ölçek ve açıyla başlar: yeni bir çizimde ölçek 1 ve açı 0 ile ANGLE.

Taramaları seçtiğinizde şerit, AutoCAD'deki gibi Tarama düzenleyici (Hatch Editor) sekmesini gösterir: orada seçilen bir desen, Tür, Açı ya da Ölçek bunları yazılarak da kullanılabilen -HATCHEDIT aracılığıyla değiştirir ve taramalar seçili kalır; Tarama düzenleyiciyi kapat seçimi bırakır.

## Options

### Properties

Şerit kapalıyken ya da <Command id="-HATCH" /> komutunda komut satırında sorulur; şerit açıkken sekme aynı üç ayarı yapar. Desenin adını, büyük ya da küçük harfle, geçerli olanı önererek ister: <Keyword id="Solid" /> alanı doldurur, <Keyword id="?" /> ise desenleri açıklamalarıyla listeleyip noktaya geri döner. Bir desen için ardından ölçeği (0'dan büyük bir sayı ya da ölçülen iki nokta) ve açıyı (yazılarak ya da iki noktayla) ister. Bir sonraki tarama üçünü de korur.

<Session name="hatchPatterns" caption="SOLID ve acadiso.pat'tan on bir desen, her biri 30 genişliğinde bir karede ölçek 1 ile taranmış; AR-CONC ve AR-SAND 0.08 ve 0.1 ile." />

### Select objects

İçerideki bir nokta yerine alanı sınırlayan nesneleri seçin. Şerit açıkken her seçimden sonra yeniden sorar: <Keyword id="Pick internal point" /> noktaya geri döner, Enter komutu bitirir; şerit kapalıyken Enter noktaya geri döner. Hiçbir alanı kapatmayan nesne dışarıda bırakılır; hiçbiri bir alan sınırlamıyorsa Enter <Message id="unableToHatchBoundary" /> der ve hiçbir şey oluşturmaz. Bir bölge dış hattını, deliklerini de ada olarak verir.

### Undo

Şeridin isteminde listelenir, <Command id="-HATCH" /> isteminde ise listelenmeden kabul edilir: seçilen son noktanın alanlarını geri alır ve nesneleri seçili bırakarak yeniden sorar; nesne seçerken son seçimi geri alır. Geri alınacak nokta kalmadığında <Message id="noBoundaryToUndo" /> der.

## Missing

Sınır olarak elipsler ve spline'lar: bunların kapattığı alan bulunmaz, böyle bir kenarı olan bölge de dışarıda bırakılır. Boşluk toleransı (HPGAPTOL): alan tam olarak kapalı olmalıdır. İlişkisel taramalar, Normal ve Ignore ada stilleri. Gradyanlar, kullanıcı tanımlı desenler ve acadiso.pat'ın diğer desenleri burada oluşturulmaz: bunları yalnızca bir DXF'in taramaları getirir; gradyanlar kendi renkleriyle, desenler kendi çizgileriyle. -HATCH'in diğer seçenekleri: sınır çizme, sınır kaldırma, Advanced, çizim sırası, başlangıç noktası, açıklayıcı (annotative), renk, katman ve saydamlık; şerit istemindeki Draw ve Settings. Tarama oluşturma sekmesinin Kaldır ve Yeniden oluştur araçları, Gradyan ve Kullanıcı tanımlı türleri, renkleri, saydamlığı, başlangıç noktası ve seçenekleri. HATCHEDIT'in iletişim kutusu ve AutoCAD'de Tarama düzenleyiciyi açan çift tıklama; Tarama düzenleyicinin sınırları, renkleri, saydamlığı, başlangıç noktası ve seçenekleri. MIRRHATCH 1: aynalanan bir tarama her zaman deseninin açısını korur. Tarama tutamaçlarının menüleri.

## Questions

### AutoCAD'de HATCH kısayolu nedir?

`H`, ardından Enter ya da Space tuşu; `BH` de olur. Tarama oluşturma sekmesini açar; `-H` (<Command id="-HATCH" />) her şeyi komut satırında sorar. `_HATCH` ise AutoCAD hangi dilde olursa olsun çalışır.

### AutoCAD'de HATCH neden çalışmıyor?

Çoğunlukla alan kapalı olmadığı için: <Message id="hatchNoBoundary" /> der; hiçbir şey boşlukları kapatmadığından en küçük boşluk bile yeter. Dış hattı kapatıp yeniden seçin. Bir elips ya da spline ile kapanan alan henüz bulunmaz, kapalı bir katmandaki nesneler de görülmez.

### Hangi tarama desenleri var, daha fazlası indirilebilir mi?

AutoCAD'in metrik desen dosyası acadiso.pat'tan bir seçki: SOLID, ANGLE, ANSI31'den ANSI38'e, AR-CONC, AR-SAND, BRICK, CROSS, DASH, DOTS, EARTH, HONEY, LINE, NET, NET3, SQUARE, STEEL ve ZIGZAG. Tarama oluşturma sekmesi bunları gösterir; <Keyword id="Properties" /> altında <Keyword id="?" /> bunları listeler. Kendinize ait ya da indirilmiş bir desen dosyası henüz yüklenemez, ancak bir DXF'in taramaları, içerdikleri desen ne olursa olsun, AutoCAD'in çizdiği gibi açılır.

### Taramanın ölçeği nasıl değiştirilir?

Seçim sırasında Tarama oluşturma sekmesindeki Ölçek alanında ya da <Command id="-HATCH" /> komutunda, desenin adından sonra <Keyword id="Properties" /> altında. Tarama oluşturulduktan sonra, onu seçip Özellikler paletinde Ölçek değerini yeniden yazın ya da <Command id="MATCHPROP" /> ile ona başka bir taramanın desenini, ölçeğini ve açısını verin. Desenin çok fazla çizgi gerektireceği kadar küçük bir ölçek <Message id="hatchTooDense" /> der ve tarama oluşturmaz.

### Taramanın alanı nasıl bulunur?

Taramayı seçip Özellikler paletinde Geometri altındaki Alan değerini okuyun; adalar hariç tutulur. Birkaç tarama seçiliyse Toplam alan bunları toplar. Ya da <Command id="AREA" /> komutunu çalıştırın, <Keyword command="AREA" id="Object" /> seçeneğini seçin ve taramayı seçin.
