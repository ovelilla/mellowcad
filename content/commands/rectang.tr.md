---
title: "AutoCAD RECTANG komutu"
metaTitle: "AutoCAD RECTANG komutu (REC): dikdörtgen çizimi"
description: "AutoCAD RECTANG (REC) ile dikdörtgen nasıl çizilir: iki köşe, Dimensions, Area ve Rotation, Fillet ile yuvarlatma ya da Chamfer ile pah. Ücretsiz deneyin."
figure: "İki köşeden çizilmiş iki dikdörtgen, ikinci köşe birinciye göre göreceli yazılmış: biri Fillet 8 ile, sonraki Chamfer 8 ile."
sourceHash: "a5d4e90c06aa"
---

RECTANG, tıklanan ya da yazılan iki karşı köşeden bir dikdörtgen çizer: `0,0` ve ardından, Dinamik giriş açıkken birinciye göre göreceli olarak `100,50`, 100'e 50'lik bir dikdörtgen oluşturur. Dört köşe noktalı, kapalı tek bir polyline'dır ve geçerli katmanda oluşturulur. İlk istemin seçenekleri sonraki dikdörtgenlerin nasıl çizileceğini belirler ve her biri değerini oturumun geri kalanında korur: sonraki RECTANG geçerli olanları ilk satırında bildirir. Width seçeneği her kenara bir polyline genişliği verir. Diğer köşeyi yerleştirirken dikdörtgen imleci izler; Dinamik giriş açıkken uzunluğunu yazıp Tab tuşuna basarak genişliğini yazabilirsiniz.

## Options

### Chamfer

Birinci ve ikinci pah mesafesini sorar ve her köşeyi bu mesafelerle keser: sekiz köşe noktası. 0 mesafesi pahı kapatır. Fillet'in yerini alır.

### Elevation

Dikdörtgenin çizileceği yükseltiyi, yani Z değerini sorar.

### Fillet

Bir yarıçap sorar ve her köşeyi bu yarıçapla yuvarlatır. 0 yarıçapı bunu kapatır. Chamfer'ın yerini alır.

### Thickness

Bir kalınlık sorar: dikdörtgen 3D görünümde bir duvar gibi o yükseklikte durur.

### Area

Diğer köşe isteminde: alanı, ardından <Keyword id="Length" /> mı yoksa <Keyword id="Width" /> mı verileceğini, sonra o kenarı sorar. Diğer kenar, köşeler de hesaba katılarak hesaplanır ve dikdörtgen hemen oluşturulur.

### Dimensions

Diğer köşe isteminde: uzunluğu ve genişliği, ardından dikdörtgenin birinci köşeden hangi yönde uzanacağını belirleyen bir noktayı sorar.

### Rotation

Diğer köşe isteminde: dikdörtgenin döndürüleceği açıyı sorar; açı yazılarak, birinci köşeden bir nokta olarak ya da <Keyword id="Pick" /> ile iki nokta olarak verilir. Açı oturum boyunca saklanır.

## Missing

<Keyword id="Area" /> altında 0 uzunluk ya da genişlik burada hiçbir şey çizmez, AutoCAD'de ise kırık bir polyline çizer. Rotation isteminde reddedilen bir yanıttan sonra MellowCAD istemi baştan tam olarak yeniden sorar; AutoCAD ise başka bir şey yazmaz.

## Questions

### AutoCAD'de RECTANG kısayolu nedir?

`REC`, ardından Enter ya da Space tuşu; `RECTANGLE` da çalışır. Komutun tam adı da çalışır; `_RECTANG` ise AutoCAD'in her dil sürümünde çalışır.

### Belirli ölçülerde dikdörtgen nasıl çizilir?

Birinci köşeyi verin, ardından diğerini ona göre göreceli yazın: Dinamik giriş açıkken (başlangıçta açıktır) `100,50`, kapalıyken `@100,50`, 100 uzunluğunda ve 50 genişliğinde bir dikdörtgen oluşturur. Ya da <Keyword id="Dimensions" /> seçip iki kenarı yazın.

### Köşeleri yuvarlatılmış dikdörtgen nasıl çizilir?

İlk istemde <Keyword id="Fillet" /> seçip yarıçapı yazın, ardından iki köşeyi verin.

### Dikdörtgenin köşeleri neden yuvarlak ya da pahlı çıkıyor?

RECTANG, Fillet ve Chamfer değerlerini oturum boyunca saklar; bu yüzden bunlardan biriyle çizilen dikdörtgenden sonrakiler de onu taşır: ilk satır bunu bildirir. Yeniden düz köşeler çizmek için <Keyword id="Fillet" /> seçip `0` yazın.

### AutoCAD'de dikdörtgen bir polyline mıdır?

Evet: kapalı tek bir polyline'dır. <Command id="EXPLODE" /> onu dört çizgiye ayırır, <Command id="OFFSET" /> ise tamamına offset uygular.
