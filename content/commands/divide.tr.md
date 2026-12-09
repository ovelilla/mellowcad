---
title: "AutoCAD DIVIDE komutu"
metaTitle: "AutoCAD DIVIDE komutu (DIV): eşit bölme"
description: "AutoCAD DIVIDE (DIV) nasıl kullanılır: çizgi, çember, yay ya da polyline'ı nokta ya da blokla eşit bölme; noktalar neden görünmez. Ücretsiz deneyin."
figure: "Noktalar çarpı olarak görünsün diye PDMODE 3, ardından 5'e bölünen bir çizgi ve 0° noktasından başlayarak 6'ya bölünen bir çember."
sourceHash: "6f3c52078466"
---

DIVIDE bir nesneyi eşit parçalara ayıran işaretler koyar. Tek bir çizgi, yay, çember, elips, eliptik yay, polyline, 3D polyline ya da spline seçin (üzerine tıklayarak ya da üzerinde bir nokta yazarak), sonra 2 ile 32767 arasında bir parça sayısı verin: DIVIDE her bölme yerine bir nokta nesnesi koyar ve sona erer. Nesneyi kesmez; nesne bütün kalır. 5'e bölünen açık bir nesne başlangıcından itibaren 4 nokta alır; kapalı bir nesne ise başlangıç noktası da dahil 5 nokta alır: çember 0° noktasından saat yönünün tersine, kapalı polyline ilk köşesinden başlayarak. Noktalar nesnenin üzerinde, onun yüksekliğinde, geçerli katmanda ve geçerli renk, çizgi tipi ve çizgi kalınlığıyla oluşur.

Noktalar çizimin nokta stiline göre çizilir ve varsayılan stil, çizginin altında kaybolan bir noktacıktır: önce <Command id="PTYPE" /> ya da PDMODE ile görünür bir şekil ayarlayın. Bölmenin tamamı <Command id="U" /> ile geri alınan tek bir adımdır ve noktaları, silinmeye ya da taşınmaya hazır, Previous seçim kümesidir. Başka bir nesne, örneğin bir yazı ya da blok referansı, <Message id="cannotDivideObject" /> iletisini alır ve komut sona erer. Çizim araçlarındaki Noktalar açılır listesi de DIVIDE'ı başlatır.

## Options

### Block

Noktalar yerine, çizimde zaten bulunan bir bloğun referansları: adını verin, sonra her referansın nesneyle hizalanıp hizalanmayacağını, <Keyword id="Yes" /> (varsayılan) ya da <Keyword id="No" />, sonra parça sayısını. Hizalandığında her referans bulunduğu yerde nesneyle birlikte döner: çizgi boyunca ya da yaya teğet olarak; hizalanmadığında hepsi UCS'nin X yönünü korur. Arkasında blok olmayan bir ad reddedilir ve ad yeniden sorulur. AutoCAD'de olduğu gibi bloğun değişken öznitelikleri dışarıda bırakılır.

## Missing

MellowCAD'in henüz çizemediği helis. UCS düzleminde durmayan bir nesne boyunca bloklar UCS düzlemine yerleştirilir; AutoCAD'in yardımı ise onları nesnenin kendi düzlemine koyar. Bir çemberin noktaları her zaman UCS'nin X yönünden başlar; AutoCAD ise onları, MellowCAD'de bulunmayan snap açısından (SNAPANG) başlatır.

## Questions

### AutoCAD'de DIVIDE kısayolu nedir?

`DIV` yazıp Enter ya da Space tuşuna basın. Tam adı da çalışır; `_DIVIDE` ise AutoCAD'in her dilinde çalışır.

### AutoCAD'de DIVIDE komutu neden çalışmıyor?

Büyük olasılıkla çalışıyor: noktalar oradadır, ama çizginin üzerinde noktacık olarak çizilir. <Command id="PTYPE" /> (`DDPTYPE`) açın ve çarpı ya da çember şeklini seçin ya da PDMODE yazıp `3` girin: çizimdeki her nokta hemen değişir. Noktaları seçmek için Düğüm nesne kenetlemesini (`NOD`) kullanın.

### Çizgi eşit parçalara nasıl bölünür?

DIVIDE'ı çalıştırın, çizgiyi seçin ve parça sayısını yazın, beş parça için `5`. Parçalar arasındaki dört nokta kenetlenecek yerlerdir: Düğüm nesne kenetlemesi onları bulur.

### Çember eşit parçalara nasıl bölünür?

Aynı şekilde: çemberi seçin ve parça sayısını yazın. Kapalı bir nesne parça sayısı kadar nokta alır; bu yüzden 6, ilki çemberin 0° noktasında olmak üzere saat yönünün tersine altı nokta verir.

### Çizgi ayrı parçalara nasıl kesilir?

DIVIDE yalnızca yerleri işaretler. Çizgiyi bu yerlerden kesmek için <Command id="BREAK" /> ya da her noktada Düğüm ile kenetleyerek <Command id="BREAKATPOINT" /> kullanın.
