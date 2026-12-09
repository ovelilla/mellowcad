---
title: "AutoCAD CYLINDER komutu"
metaTitle: "AutoCAD CYLINDER komutu (CYL): silindir"
description: "AutoCAD CYLINDER (CYL) ile 3D katı silindir çizimi, istem istem: taban, yarıçap, yükseklik, 3P, 2P, Ttr, Elliptical ve Axis. Tarayıcıda ücretsiz deneyin."
figure: "Yarıçapı 20, yüksekliği 40 olan, taban merkezinden çizilmiş bir silindir; Gizli görsel stilinde güneydoğudan görünüş."
sourceHash: "ce397d8dcb5d"
---

CYLINDER (silindir) bir 3D katı silindir çizer: önce tabanının merkezini, sonra yarıçapı, sonra yüksekliği verin. Taban, UCS'nin XY düzleminde, merkezin Z değerinde durur ve yükseklik UCS'nin Z ekseni boyunca yükselir; negatif bir yükseklik aşağı iner, bir nokta ise yüksekliği tabana olan uzaklığıyla verir, <Command id="BOX" /> komutunda olduğu gibi. Yarıçap ve yükseklik, Enter tuşuyla kabul edilen varsayılan değerler olarak önerilir; bu değerler diğer temel katılar ve <Command id="EXTRUDE" /> ile ortaktır. Silindir geçerli katmanda oluşur ve Geri al onu tek adımda geri alır.

Silindir boyutlarını korur: <Command id="LIST" /> konumunu, normalini, yarıçapını ve yüksekliğini gösterir; Özellikler paletinde yarıçap ve yükseklik yazılarak değiştirilebilir. Tutamaçları onu taşır, yüksekliğini ve tabanın her çeyreğinde yarıçapını ayarlar. <Command id="UNION" />, <Command id="SUBTRACT" /> ve MellowCAD'in diğer 3D araçları için bir 3D katıdır; MellowCAD'in 3D'si yalnızca katılardan oluşur ve henüz kısmidir.

## Options

### 3P

Taban merkezi isteminde: üç nokta ister; taban, bu noktalardan geçen ve onların düzleminde duran çemberdir. UCS'nin XY düzlemindeki üç nokta yine de silindiri Z boyunca yükseltir.

### 2P

Taban merkezi isteminde: taban çapının iki ucunu ister; ikinci nokta birincinin düzleminde okunur.

### Ttr

Taban merkezi isteminde: Teğet kenetleme altında iki çizgi, çember ya da yay seçin ve bir yarıçap verin: taban, seçilen noktalara en yakın yerde ve onların yüksekliğinde ikisine de teğet olur.

### Elliptical

Taban merkezi isteminde: taban bir elipstir. İlk ekseninin iki ucunu, sonra ikinci eksenin ucunu verin; ya da <Keyword id="Center" /> seçeneğini seçip merkezini, ilk eksenin yarı uzunluğunu, sonra ikinci eksenin ucunu verin.

### Diameter

Yarıçap isteminde: onun yerine çapı ister ve son yarıçapın iki katını önerir.

### 2Point

Yükseklik isteminde: iki nokta ister; yükseklik bu iki nokta arasındaki uzaklıktır.

### Axis

Yükseklik isteminde: eksenin diğer ucunu ister. Silindir, taban merkezinden bu noktaya herhangi bir yönde uzanır ve tabanı eksene diktir.

## Missing

Bir silindire <Command id="EXPLODE" /> uygulamak: AutoCAD onu iki ucuna ve bir yüzey nesnesine (surface) ayırır; MellowCAD'de yüzey nesnesi olmadığından komut onu patlatamadığını söyler. Sıcak tutamaçtan Move, Rotate, Scale ve Mirror; tabanın öbür yanına sürüklenen bir yükseklik. AutoCAD'in yarıçapı, elipsin noktalarını ve ekseni verirken çizdiği noktalı ölçüler. Özellikler paletinde yazarak yuvarlak bir silindiri eliptik bir silindire çevirmek. AutoCAD'in `DISPSILH` ile çizdiği siluetler. Üst çemberin tabandakini örttüğü plan görünüşünde En yakın kenetleme tabanın çemberini bulur; AutoCAD ise üsttekini bulur. <Command id="VSCURRENT" /> komutunda 2D tel çerçeve, Gizli ve Kavramsal dışında eksik olan görsel stiller.

## Questions

### AutoCAD'de CYLINDER kısayolu nedir?

`CYL`. Yazıp Enter ya da Space tuşuna basın, sonra taban merkezini, yarıçapı ve yüksekliği verin: `0,0`, `20` ve `40` bu sayfadaki oturumun silindirini çizer.

### AutoCAD'de yatay silindir nasıl çizilir?

Yükseklik isteminde <Keyword id="Axis" /> seçeneğini seçin ve eksenin diğer ucunu verin: tabanı `0,0,0` noktasında olan silindiri `60,0,0` noktası X boyunca yatırır.

### İçi boş silindir ya da boru nasıl çizilir?

Aynı merkezden iki silindir çizin, içteki daha dar olsun; sonra <Command id="SUBTRACT" /> komutunu çalıştırın: dıştakini seçin, Enter, içtekini seçin, Enter.

### Silindir neden çember gibi görünüyor?

Ona yukarıdan, plan görünüşünde bakıyorsunuz. Görünüşü çevirin: ViewCube'un bir köşesi, <Command id="-VIEW" /> ve <Keyword command="VIEW" id="SEiso" /> ya da <Command id="3DORBIT" />.
