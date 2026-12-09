---
title: "AutoCAD CONE komutu"
metaTitle: "AutoCAD CONE komutu: 3D koni ve kesik koni"
description: "AutoCAD CONE ile 3D katı koni ya da kesik koni çizimi, istem istem: taban, yarıçap, yükseklik, Top radius, Elliptical ve Axis endpoint. Ücretsiz deneyin."
figure: "Tabanının merkezinden çizilen, yarıçapı 20 ve yüksekliği 40 olan bir koni, Gizli görsel stilinde güneydoğudan görünüş."
sourceHash: "1c40f02e6b3c"
---

CONE bir 3D katı koni çizer: tabanının merkezini, ardından yarıçapı, sonra yüksekliği verin; koni bir noktaya doğru daralır. <Command id="CYLINDER" /> komutunun sorduklarını sorar, yükseklikte de kesik bir koni için <Keyword id="Top" /> seçeneği vardır. Taban, merkezin Z'sinde, UCS'nin XY düzleminde durur, yükseklik de UCS'nin Z ekseni boyunca yükselir; negatif bir yükseklik koniyi aşağı çevirir, bir nokta ise yüksekliği tabana olan uzaklığıyla verir. Yarıçap ve yükseklik, Enter'ın kabul ettiği varsayılanlar olarak önerilir ve diğer temel katılarla paylaşılır. Koni geçerli katmanda durur ve Geri al onu tek adımda geri alır.

<Command id="LIST" /> konumunu, normalini, taban yarıçapını, üst yarıçapını ve yüksekliğini gösterir; Özellikler paleti bunları yazmanıza izin verir. Tutamaçları onu taşır, yüksekliğini, tabanın her çeyreğinde taban yarıçapını ve üst yarıçapını ayarlar. Tepe noktası bir uç nokta olarak kenetlenir. <Command id="UNION" />, <Command id="SUBTRACT" /> ve MellowCAD'in yalnızca katılardan oluşan ve henüz kısmi olan 3D'sinin geri kalanı için bir 3D katıdır.

## Options

### 3P

Tabanın merkezinde: üç nokta sorar; taban, onların düzleminde onlardan geçen çemberdir.

### 2P

Tabanın merkezinde: taban çapının iki ucunu sorar.

### Ttr

Tabanın merkezinde: Teğet kenetlemesiyle iki çizgi, çember ya da yay seçin ve bir yarıçap verin: taban ikisine de değer.

### Elliptical

Tabanın merkezinde: taban bir elipstir; birinci ekseninin iki ucu ve ikincisinin ucuyla ya da <Keyword id="Center" /> ile merkezinden verilir. Bir üst yarıçap aynı elipsi küçültür.

### Diameter

Yarıçapta: yerine çapı sorar, son yarıçapın iki katını önererek.

### 2Point

Yükseklikte: iki nokta sorar; yükseklik bu iki nokta arasındaki uzaklıktır.

### Axis

Yükseklikte: tepe noktasını sorar. Koni tabanın merkezinden o noktaya herhangi bir yönde uzanır, tabanı eksene diktir.

### Top

Yükseklikte: üst yarıçapı, ardından yeniden yüksekliği sorar. Koni bir nokta yerine bir çemberle biter: kesik koni. Tabanla aynı genişlikte bir üst, yanal yüzeyi silindir yapar; daha geniş bir üst ise yukarı doğru genişleyen bir koni. Son koninin üst yarıçapını önerir, başlangıçta 0.

## Missing

AutoCAD'in tabanına ve bir yüzey nesnesine (surface) ayırdığı, bir koninin <Command id="EXPLODE" /> ile patlatılması: MellowCAD'de yüzey nesnesi olmadığından onu patlatamadığını söyler. Özellikler paletinde yuvarlak bir koniyi yazarak eliptik koniye çevirmek. `ISOLINES` 0 iken AutoCAD'in tepe noktasına çizdiği nokta. Ve <Command id="CYLINDER" /> komutunda eksik olanlar: sıcak tutamaçtan Move, Rotate, Scale ve Mirror, yarıçapı verirken çizilen noktalı ölçüler ve <Command id="VSCURRENT" /> komutunda eksik olan görsel stiller.

## Questions

### AutoCAD'de koni nasıl çizilir?

CONE'u çalıştırın, tabanın merkezini, yarıçapı ve yüksekliği verin: `0,0`, `20` ve `40` oturumdaki koniyi çizer. Onu görmek için görünümü ViewCube'un bir köşesiyle ya da <Command id="-VIEW" /> ve <Keyword command="VIEW" id="SEiso" /> ile çevirin.

### Kesik koni nasıl çizilir?

Yükseklikte <Keyword id="Top" /> seçin, üst yarıçapı, ardından yüksekliği yazın. Koni o yarıçapta bir çemberle biter.

### Ters koni nasıl çizilir?

Negatif bir yükseklik yazın: koni tabanından aşağı doğru uzanır. Ya da <Keyword id="Axis" /> seçin ve tepe noktasını nereye gidecekse oraya verin.

### Koninin tabanı elips olabilir mi?

Evet: tabanın merkezinde <Keyword id="Elliptical" /> seçin ve eksenlerini verin. Bir üst yarıçap, üst yüzeyi aynı elipsin küçültülmüş hali yapar.
