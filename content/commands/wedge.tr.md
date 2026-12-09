---
title: "AutoCAD WEDGE komutu"
metaTitle: "AutoCAD WEDGE komutu (WE): 3D kama"
description: "AutoCAD WEDGE komutu (WE) 3D katı kamayı nasıl çizer: iki köşe ve yükseklik, Center, Cube, Length ve 2Point, istem istem. Tarayıcıda ücretsiz deneyin."
figure: "İki köşe ve bir yükseklikten 60'a 40'a 25'lik bir kama; eğimi ilk köşenin ucundan iner; Gizli görsel stilde güneydoğudan görünüm."
sourceHash: "06fba2eeb7be"
---

WEDGE bir 3D katı kama çizer: üstü bir uçtan diğerine eğimle inen bir kutu. <Command id="BOX" /> komutunun sorduklarını sorar: ilk köşe, diğer köşe, sonra yükseklik. Yüksek uç ilk köşededir ve eğim, UCS'nin X'i boyunca diğer köşenin tarafına iner; daha küçük X'teki bir köşe onu ters çevirir. Yükseklik UCS'nin Z'si boyunca yükselir, negatif bir yükseklik aşağı iner. Uzunluk, genişlik ve yükseklik <Command id="BOX" /> komutunun varsayılanlarıdır ve Enter onları kabul eder. Kama geçerli katmanda oluşur ve Geri al onu tek adımda geri alır.

<Command id="LIST" /> konumunu, uzunluğunu, genişliğini, yüksekliğini ve dönüşünü gösterir; Özellikler paletinde bunları yazabilirsiniz. Tutamaçları <Command id="BOX" /> komutununkilerdir. <Command id="UNION" />, <Command id="SUBTRACT" /> ve MellowCAD'in yalnızca katılardan oluşan, henüz kısmi 3D'sinin geri kalanı için bir 3D katıdır; <Command id="EXPLODE" /> onu her yüzeyi için bir bölgeye dönüştürür.

## Options

### Center

İlk istemde: merkezi, sonra bir köşeyi, <Keyword id="Cube" /> ya da <Keyword id="Length" /> sorar. Kama, yükseklikte de, noktayı merkez alır; yüksek ucu verilen köşenin karşısındadır.

### Cube

Diğer köşede: bir uzunluk sorar ve her kenarı o uzunlukta bir kama oluşturur. <Command id="BOX" /> komutundakinden farklı olarak UCS'nin X'i boyunca, negatifse geriye doğru uzanır.

### Length

Diğer köşede: UCS'nin X'i boyunca uzunluğu, sonra Y'si boyunca genişliği sorar; negatif olan geriye doğru uzanır. Bir nokta yalnızca mesafesini verir, doğrultusunu asla.

### 2Point

Yükseklikte: iki nokta sorar; yükseklik aralarındaki mesafedir.

## Missing

<Command id="BOX" /> komutunda eksik olanlar: sıcak tutamaçtan Move, Rotate, Scale ve Mirror, kendine ait 3D komutları, köşeyi verirken gösterilen noktalı ölçüler ve <Command id="VSCURRENT" /> komutunda eksik olan görsel stiller. Planda, yüksek ucun altındaki Uç nokta kenetlemesi üst yüzeyin köşesini bulur; AutoCAD ise tabanınkini bulur.

## Questions

### AutoCAD'de WEDGE kısayolu nedir?

`WE`. Yazın ve Enter ya da Space tuşuna basın, sonra ilk köşeyi, diğer köşeyi ve yüksekliği verin: `0,0`, `60,40` ve `25` oturumdaki kamayı çizer.

### Kama hangi yöne eğimlidir?

İlk köşenin ucundan aşağı, UCS'nin X'i boyunca. Çevirmek için diğer köşeyi daha küçük bir X'te verin, bu onu 180° döndürür; ya da sonradan <Command id="ROTATE" /> ile döndürün.

### Üçgen prizma nasıl çizilir?

Kama zaten odur: her iki ucunda bir dik üçgen, genişlik boyunca süpürülmüş. Başka herhangi bir üçgen için onu <Command id="PLINE" /> ile kapalı çizin ve <Command id="EXTRUDE" /> ile extrude edin.

### Kama merkezinden nasıl çizilir?

<Keyword id="Center" /> seçeneğini seçin ve merkez noktasını verin, sonra bir köşe, <Keyword id="Cube" /> ya da <Keyword id="Length" />: kama, yükseklikte de, noktayı merkez alır.
