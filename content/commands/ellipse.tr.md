---
title: "AutoCAD ELLIPSE komutu"
metaTitle: "AutoCAD ELLIPSE komutu (EL): elips nasıl çizilir"
description: "AutoCAD ELLIPSE (EL) ile elips çizimi, istem istem: bir eksen ve diğer yarı eksen, Center, Rotation ve eliptik yay için Arc. Tarayıcıda ücretsiz deneyin."
figure: "Bir ekseninin iki ucuyla çizilen bir elips, Center ile çizilen bir elips ve 0'dan 180 dereceye yarım bir eliptik yay (Arc)."
sourceHash: "2ee0d1b3a8a4"
---

ELLIPSE bir elipsi bir ekseninin iki ucundan, sonra ortasından diğer eksenin ucuna olan uzaklıktan çizer: bu uzaklık diğer eksenin yarı uzunluğudur. İki eksenden herhangi biri uzun eksen olabilir. AutoCAD'deki gibi gerçek bir elipstir, polyline değil; bu yüzden Merkez, Çeyrek ve En yakın kenetlemeleri ona oturur, tutamaçları onu taşır ve her yarı ekseni ayarlar. İkinci ucu verirken birinci uçtan kehribar renkli kesik bir çizgi uzanır; uzaklık isteminde elips imleci izler. Elips geçerli katmanda, sabitlendiği anda geçerli olan özelliklerle oluşur.

## Options

### Arc

Eliptik bir yay çizer: elipsle aynı istemler, sonra verdiğiniz ilk eksenin ucundan saat yönünün tersine ölçülen bir başlangıç açısı ve bir bitiş açısı.

### Center

Merkezden başlar: sonra bir eksenin ucu, sonra diğer eksene olan uzaklık.

### Rotation

Uzaklık yerine: elipsin ilk ekseni etrafında döndürüldüğü açı; o açıdan görülen bir çember gibi. 0 bir çember çizer; 90 dereceden en çok 0.6 derece farklı bir açı <Message id="invalid" /> iletisiyle reddedilir.

### Parameter

Bir yayda başlangıç ya da bitiş açısı yerine: elipsin türetildiği çember üzerindeki açı, yani AutoCAD'in parametresi. <Keyword id="Angle" /> açılara geri döner.

### Included angle

Bir yayda bitiş açısı yerine: başlangıçtan ne kadar taradığı. Enter 180'i, yani elipsin yarısını alır.

## Missing

AutoCAD'in yalnızca izometrik snap stilinde sunduğu Isocircle; bu stil burada yok. PELLIPSE 1, yani polyline olarak çizilen elips. Elipsi taramak ya da ölçülendirmek, üzerinde Kesişim, Teğet ve Dik kenetlemeleri. Eliptik yayın uçlarındaki ok biçimli tutamaçlar (burada kare çizilir) ve bir tutamaç sıcakken uzunluk ya da açı yazmak. Uzaklık isteminde Z değeri olan bir nokta planda ölçülür; AutoCAD ise onu uzayda ölçer.

## Questions

### AutoCAD'de ELLIPSE kısayolu nedir?

`EL` yazıp Enter ya da Space tuşuna basın. Tam adı da çalışır; `_ELLIPSE` ise AutoCAD'in her dilinde çalışır.

### AutoCAD'de yarım elips nasıl çizilir?

<Keyword id="Arc" /> seçeneğini seçin, ekseni ve uzaklığı verin, sonra başlangıç açısı olarak `0`, bitiş açısı olarak `180` girin. Ya da varsayılan olarak 180 derece tarayan <Keyword id="Included angle" /> isteminde Enter tuşuna basın.

### Elips merkezinden nasıl çizilir?

<Keyword id="Center" /> seçeneğini seçin, merkezi verin, sonra bir eksenin ucunu, sonra merkezden diğer eksenin ucuna olan uzaklığı: elipsin iki yarı ekseni.

### AutoCAD'de izometrik çember nasıl çizilir?

AutoCAD onu, snap stili izometrik olduğunda ELLIPSE'in Isocircle seçeneğiyle çizer. İkisi de MellowCAD'de henüz yok.
