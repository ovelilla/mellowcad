---
title: "AutoCAD SPHERE komutu"
metaTitle: "AutoCAD SPHERE komutu: 3D küre çizimi"
description: "AutoCAD SPHERE komutu 3D katı küre nasıl çizer: merkez ve yarıçap, Diameter, 3P, 2P ve Ttr, küre neden çizgilerle görünür. Tarayıcıda ücretsiz deneyin."
figure: "Merkezinden 25 yarıçaplı bir küre, Kavramsal görsel stilde güneydoğudan görünüm."
sourceHash: "c7bc67d1d847"
---

SPHERE bir 3D katı küre çizer: önce merkezi, sonra yarıçapı verin. Fareyle gösterilen yarıçap merkezden geçen düzlemde okunur; son yarıçap, Enter'ın kabul ettiği varsayılan olarak sunulur ve <Command id="CYLINDER" />, <Command id="CONE" /> ve diğer temel katılarla ortaktır. Küre geçerli katmanda oluşur ve Geri al onu tek adımda geri alır.

2D tel çerçeve ve Gizli stillerinde çizgilerle çizilir: `ISOLINES` değeri kadar meridyen ve paralel; merkezi dışında üzerinde hiçbir şey kenetlenmez. <Command id="LIST" /> konumunu ve yarıçapını gösterir; Özellikler paletinde yarıçapı ya da çapı yazabilirsiniz. Tutamaçları onu taşır ve ekvatorunun her çeyreğindekiler yarıçapını ayarlar. <Command id="UNION" />, <Command id="SUBTRACT" /> ve MellowCAD'in yalnızca katılardan oluşan, henüz kısmi 3D'sinin geri kalanı için bir 3D katıdır.

## Options

### 3P

Merkezde: üç nokta sorar; küre, bu noktalardan geçen çemberin merkezinde ve onun yarıçapıyla oluşur.

### 2P

Merkezde: uzayın herhangi bir yerinde bir çapın iki ucunu sorar.

### Ttr

Merkezde: Teğet kenetlemesiyle iki çizgi, çember ya da yay seçin ve bir yarıçap verin: merkez, ikisine de değen o yarıçaplı çemberin merkezinde, onların yüksekliğinde olur.

### Diameter

Yarıçapta: bunun yerine çapı sorar ve son yarıçapın iki katını sunar.

## Missing

AutoCAD'in bir yüzey nesnesine (surface) dönüştürdüğü kürenin <Command id="EXPLODE" /> ile patlatılması: MellowCAD'de yüzey nesnesi olmadığı için küreyi patlatamadığını söyler. Sıcak tutamaçtan Move, Rotate, Scale ve Mirror ile kendine ait 3D komutları (3DSCALE): <Command id="3DMOVE" /> ve <Command id="3DROTATE" /> onu taşır ve döndürür. AutoCAD'in `DISPSILH` ile çizdiği siluet. <Command id="VSCURRENT" /> komutunda 2D tel çerçeve, Gizli ve Kavramsal dışında eksik olan görsel stiller.

## Questions

### AutoCAD'de küre nasıl çizilir?

SPHERE'i çalıştırın, merkezi, sonra yarıçapı verin: `0,0,0` ve `25` oturumdaki küreyi çizer. Yuvarlak görmek için görünümü ViewCube'un bir köşesiyle ya da <Command id="-VIEW" /> ve <Keyword command="VIEW" id="SEiso" /> ile döndürün.

### Küre neden çizgili bir çember gibi görünüyor?

2D tel çerçeve ve Gizli, küreyi meridyenleri ve paralelleriyle çizer; planda bunlar bir çember ve içinden geçen çizgilerdir. <Command id="VSCURRENT" /> ile <Keyword command="VSCURRENT" id="Conceptual" /> onu gölgelendirir; `ISOLINES` kaç çizgi göstereceğini belirler.

### Yarım küre nasıl yapılır?

Küreyi çizin, sonra <Command id="SLICE" /> ile merkezinden kesin: düzlem üzerinde üç nokta ya da <Keyword command="SLICE" id="XY" /> ve merkez, ardından saklanacak taraf.

### Küre çapıyla nasıl çizilir?

Yarıçapta <Keyword id="Diameter" /> seçeneğini seçin ve çapı yazın. <Keyword id="2P" /> ile bir çapın iki ucu da küreyi yerleştirir.
