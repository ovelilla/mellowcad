---
title: "AutoCAD MEASURE komutu"
metaTitle: "AutoCAD MEASURE komutu (ME): ne işe yarar"
description: "AutoCAD MEASURE (ME) ne işe yarar: çizgi, yay, çember ya da polyline boyunca, seçilen uca yakın uçtan belirli aralıkla nokta ya da blok. Ücretsiz deneyin."
figure: "190 uzunluğunda bir polyline, seçilen uca yakın uçtan her 15'te bir ölçülüyor: on iki nokta, sonuncusu uzak uca 10 kala."
sourceHash: "3975c3873eff"
---

MEASURE (ölçerek böl) bir nesneyi belirli bir uzunlukta işaretler. Bir çizgi, yay, çember, elips, eliptik yay, polyline, 3D polyline ya da spline seçin, ardından uzunluğu yazarak ya da iki noktayla verin: MEASURE nesne boyunca, sığdığı yere kadar, her o uzunlukta bir nokta nesnesi koyar ve sona erer. Sizin için bir uzaklık ölçmez, nesneyi de kesmez. Seçtiğiniz yere yakın olan uçtan başlar, bu yüzden ölçmeye başlanacak uca yakın seçin; artan kısım diğer uçta kalır ve uzunluk nesneye tam sayıda sığdığında uzak uca da bir nokta konur. Çember, nereden seçilirse seçilsin 0° noktasından başlar ve saat yönünün tersine ilerler; kapalı polyline ilk köşesinden başlar.

Noktalar çizimin nokta stiline göre çizilir, varsayılan olarak bir nokta: önce <Command id="PTYPE" /> ya da PDMODE ile görünür bir şekil ayarlayın. Noktalar nesnenin üzerinde, geçerli katmanda, geçerli renk, çizgi tipi ve çizgi kalınlığıyla yer alır; çalıştırmanın tamamı <Command id="U" /> ile geri alınan tek bir adımdır ve noktalar Previous seçim kümesi olur. Nesneden uzun bir uzunluk <Message id="objectNotThatLong" />, 32767'den fazla nokta oluşturacak kadar kısa bir uzunluk <Message id="objectTooLong" /> iletisini verir; ikisi de hiçbir şey oluşturmaz. Başka herhangi bir nesne <Message id="cannotMeasureObject" /> iletisini alır. Çizim araçlarındaki Noktalar açılır listesi de MEASURE'ı başlatır.

## Options

### Block

Noktalar yerine çizimde zaten bulunan bir bloğun referanslarını koyar: bloğun adını verin, ardından her birinin nesneyle hizalanıp hizalanmayacağını, <Keyword id="Yes" /> (varsayılan) ya da <Keyword id="No" />, sonra da uzunluğu. Hizalandığında her referans, ölçme hangi uçtan başlarsa başlasın, bulunduğu yerde nesneyle birlikte döner: çizgi boyunca ya da yaya teğet; hizalanmadığında her biri UCS'nin X eksenini korur. Arkasında blok olmayan bir ad reddedilir ve ad yeniden sorulur.

## Missing

Ortasını geçerek seçilen kapalı bir polyline'ın hangi yönde ilerlediği: burada AutoCAD'in kapalı bir elipsi ya da spline'ı ölçtüğü gibi ilk köşesinden geriye doğru ölçülür, ancak AutoCAD'in kendi polyline davranışı doğrulanmamıştır. Çemberin noktaları her zaman UCS'nin X ekseni boyunca başlar; AutoCAD ise onları MellowCAD'de bulunmayan snap açısında (SNAPANG) başlatır.

## Questions

### AutoCAD'de MEASURE kısayolu nedir?

`ME`, ardından Enter ya da Space tuşu. Tam adı da çalışır; `_MEASURE` ise AutoCAD hangi dilde olursa olsun çalışır.

### MEASURE uzaklık ölçer mi?

Hayır: verdiğiniz bir uzunlukta noktalar yerleştirir. İki nokta arasındaki uzaklığı okumak için <Command id="DIST" />, bir nesnenin uzunluğu için <Command id="LIST" /> ya da <Command id="AREA" /> kullanın.

### MEASURE hangi uçtan başlar?

Nesneyi seçtiğiniz noktaya yakın olan uçtan. İlk uzunluğun ölçülmesini istediğiniz uca yakın bir yerden seçin.

### MEASURE'ın koyduğu noktaları neden göremiyorum?

Varsayılan nokta stili olan nokta (dot) olarak çizilirler. <Command id="PTYPE" /> komutunu açıp bir çarpı ya da çember seçin ya da PDMODE'u `3` yapın: tüm noktalar anında değişir.

### MEASURE ile DIVIDE arasındaki fark nedir?

<Command id="DIVIDE" /> bir nesneyi belirli sayıda eşit parçaya böler; MEASURE ise nesne boyunca bir uzunluk adımıyla ilerler ve artan kısmı uzak uçta bırakır.
