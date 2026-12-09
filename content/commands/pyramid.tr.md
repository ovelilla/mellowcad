---
title: "AutoCAD PYRAMID komutu"
metaTitle: "AutoCAD PYRAMID komutu (PYR): 3D piramit"
description: "AutoCAD PYRAMID (PYR) ile 3D piramit nasıl çizilir: kenar sayısı, taban, yükseklik, Edge, Inscribed ve kesik piramit için Top radius. Ücretsiz deneyin."
figure: "Altı kenarlı bir piramit: tabanı her kenarın ortasına kadar 25, yüksekliği 40; güneydoğudan Gizli görsel stilde görülüyor."
sourceHash: "acbc5ffa71cb"
---

PYRAMID (piramit) bir 3D katı piramit çizer: ilk satırı tabanın kaç kenarlı olduğunu ve yarıçapının nasıl okunduğunu bildirir, ardından tabanın merkezini, yarıçapı ve yüksekliği sorar. Taban, <Command id="POLYGON" /> komutunun çizdiği gibi düzgün bir çokgendir, başlangıçta 4 kenarlı: yazılan bir yarıçap onu imlece doğru, bir nokta ise o noktaya doğru döndürür. Yükseklik UCS'nin Z ekseni boyunca yükselir, negatif yükseklik aşağı iner; bir nokta ise yüksekliği tabana olan uzaklığıyla verir. Kenar sayısı ve yarıçapın okunma biçimi sonraki PYRAMID için saklanır; yarıçap ve yükseklik, temel katıların ortak varsayılanlarıdır. Piramit geçerli katmanda yer alır ve Geri al onu tek adımda geri alır.

<Command id="LIST" /> konumunu, tabanın ve tepenin yarıçaplarını, yüksekliğini, dönüşünü ve kenar sayısını gösterir; Özellikler paletinde yarıçapları, kenar sayısını ve yüksekliği yazabilirsiniz. Tutamaçları onu taşır, yüksekliğini ayarlar ve tabanı bir köşeden ya da bir kenarın ortasından boyutlandırır. <Command id="UNION" />, <Command id="SUBTRACT" /> ve MellowCAD'in geri kalan 3D araçları için bir 3D katıdır; MellowCAD'de 3D yalnızca katılardan oluşur ve henüz kısmidir. <Command id="EXPLODE" /> onu her yüzeyi için bir bölgeye dönüştürür.

## Options

### Edge

Taban merkezi isteminde: tabanın bir kenarının iki ucunu sorar; taban o kenarın soluna çizilir.

### Sides

Taban merkezi isteminde: 3 ile 32 arasında kenar sayısını, ardından yeniden merkezi sorar.

### Inscribed

Yarıçap isteminde: yarıçapı tabanın bir köşesine kadar okur, çokgen o çemberin içine çizilir; ardından yarıçapı yeniden sorar.

### Circumscribed

Yarıçap isteminde, <Keyword id="Inscribed" /> seçildikten sonra: yarıçapı başlangıçtaki gibi bir kenarın ortasına kadar okur, çokgen o çemberin dışına çizilir; ardından yarıçapı yeniden sorar.

### 2Point

Yükseklik isteminde: iki nokta sorar; yükseklik aralarındaki mesafedir.

### Axis

Yükseklik isteminde: tepe noktasını sorar. Piramit tabanın merkezinden o noktaya herhangi bir yönde uzanır, tabanı eksene diktir.

### Top

Yükseklik isteminde: tabanınki gibi okunan üst yarıçapı, ardından yeniden yüksekliği sorar. Piramit bir nokta yerine daha küçük bir çokgenle biter, yani kesik piramit olur; tabanla aynı büyüklükte bir üst yüzey prizma oluşturur.

## Missing

<Command id="BOX" /> komutunda eksik olanlar burada da eksiktir: sıcak tutamaçtan Move, Rotate, Scale ve Mirror, kendine ait 3D komutları ve <Command id="VSCURRENT" /> komutunda bulunmayan görsel stiller. Türünü (inscribed ya da circumscribed) Özellikler paletinde yazmak mümkün değildir. AutoCAD'in yarıçapı ve bir kenarı verirken çizdiği noktalı ölçüler de yoktur.

## Questions

### AutoCAD'de PYRAMID kısayolu nedir?

`PYR`. Yazıp Enter ya da Space tuşuna basın, ardından tabanın merkezini, yarıçapı ve yüksekliği verin.

### Altıgen piramit nasıl çizilir?

Tabanın merkezinden önce <Keyword id="Sides" /> seçin ve `6` yazın, ardından merkezi, yarıçapı ve yüksekliği verin: `0,0`, `25` ve `40`, örnek oturumdaki piramidi çizer. Sonraki PYRAMID altı kenarı korur.

### Taban kenarı belli bir piramit nasıl çizilir?

<Keyword id="Edge" /> seçin ve bir kenarın iki ucunu verin: varsayılan 4 kenarla, `0,0` noktasından `50,0` noktasına bir kenar 50'lik kare bir taban oluşturur.

### Kesik piramit nasıl çizilir?

Yükseklik isteminde <Keyword id="Top" /> seçin, üst yarıçapı ve ardından yüksekliği yazın. Piramit, tabanıyla aynı sayıda kenarı olan daha küçük bir çokgenle biter.
