---
title: "AutoCAD TORUS komutu"
metaTitle: "AutoCAD TORUS komutu (TOR): 3D simit"
description: "AutoCAD TORUS komutu (TOR) 3D katı halkayı nasıl çizer: merkez, halka yarıçapı, boru yarıçapı, Diameter, 3P, 2P ve Ttr. Tarayıcıda ücretsiz deneyin."
figure: "30 yarıçaplı, 8 yarıçaplı bir boru etrafında simit; Kavramsal görsel stilde güneydoğudan görünüm."
sourceHash: "a19600f3e357"
---

TORUS bir 3D katı halka, bir simit çizer: merkezi, sonra merkezden borunun ortasına kadar olan halka yarıçapını, sonra borunun yarıçapını verin. Halka UCS'nin XY düzleminde, merkezin Z'sinde durur. Boru isteminde verilen bir nokta, halkanın yarıçapın verildiği noktasından ölçülür. Halka yarıçapı temel katıların ortak varsayılanıdır, boru yarıçapının ise kendine ait bir varsayılanı vardır; Enter onu kabul eder. Simit geçerli katmanda oluşur ve Geri al onu tek adımda geri alır.

Negatif bir halka yarıçapı ve ondan geniş bir boru, uçları sivri, rugby topu gibi bir top oluşturur; borusundan dar bir halka ise bir elma. 2D tel çerçeve ve Gizli stillerinde, `ISOLINES` değeri kadar, borunun ve halkanın çevresinde dolanan çizgilerle çizilir. <Command id="LIST" /> konumunu, normalini, simit yarıçapını ve boru yarıçapını gösterir; Özellikler paletinde ikisini de yazabilirsiniz. Tutamaçları onu taşır, halkanın yarıçapını ve borunun yarıçapını ayarlar. <Command id="UNION" />, <Command id="SUBTRACT" /> ve MellowCAD'in yalnızca katılardan oluşan, henüz kısmi 3D'sinin geri kalanı için bir 3D katıdır.

## Options

### 3P

Merkezde: üç nokta sorar; halka, onların düzleminde, onlardan geçen çemberdir.

### 2P

Merkezde: halkanın çapının iki ucunu sorar.

### Ttr

Merkezde: Teğet kenetlemesiyle iki çizgi, çember ya da yay seçin ve bir yarıçap verin: halka ikisine de, onların yüksekliğinde değer.

### Diameter

Halka yarıçapında: bunun yerine simidin çapını sorar. Boru yarıçapında: borunun çapını sorar. Her biri kendi varsayılanının iki katını sunar.

### 2Point

Boru yarıçapında: iki nokta sorar; boru yarıçapı aralarındaki mesafedir.

## Missing

AutoCAD'in bir yüzey nesnesine (surface) dönüştürdüğü simidin <Command id="EXPLODE" /> ile patlatılması: MellowCAD'de yüzey nesnesi olmadığı için simidi patlatamadığını söyler. Sıcak tutamaçtan Move, Rotate, Scale ve Mirror; AutoCAD'in `DISPSILH` ile çizdiği siluet.

## Questions

### AutoCAD'de TORUS kısayolu nedir?

`TOR`. Yazın ve Enter ya da Space tuşuna basın, sonra merkezi, halka yarıçapını ve boru yarıçapını verin: `0,0,0`, `30` ve `8` oturumdaki simidi çizer.

### Yarıçap ile boru yarıçapı arasındaki fark nedir?

Yarıçap simidin merkezinden borunun ortasına kadar uzanır; boru yarıçapı borunun kendi yarıçapıdır. Dış çapı 76, boru kalınlığı 16 olan bir simidin yarıçapı 30, boru yarıçapı 8'dir.

### Rugby topu biçiminde simit nasıl çizilir?

Negatif bir yarıçap, ardından onun büyüklüğünden büyük bir boru yarıçapı verin: `-5` ve `8` iki ucu sivri kapalı bir biçim oluşturur. Bundan büyük olmayan bir boru yarıçapı reddedilir ve yeniden sorulur.

### Simit neden iki çember gibi görünüyor?

Ona yukarıdan, planda bakıyorsunuz. Görünümü döndürün: ViewCube'un bir köşesi, <Command id="-VIEW" /> ve <Keyword command="VIEW" id="SEiso" /> ya da <Command id="3DORBIT" />. <Command id="VSCURRENT" /> ile <Keyword command="VSCURRENT" id="Conceptual" /> onu gölgelendirir.
