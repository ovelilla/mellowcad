---
title: "AutoCAD REVOLVE komutu"
metaTitle: "AutoCAD REVOLVE komutu (REV): döndürerek katı"
description: "AutoCAD REVOLVE (REV) 2D profili eksen etrafında döndürüp nasıl 3D katı yapar, istem istem: eksen, Object, X, Y, Z. Tarayıcıda ücretsiz deneyin."
figure: "Flanşlı bir profil Y ekseni etrafında tam tur döndürülmüş: bir makara, güneydoğudan Gizli görsel stilde görülüyor."
sourceHash: "dc0576311912"
---

REVOLVE, kapalı 2D profilleri bir eksen etrafında döndürerek 3D katılara dönüştürür: bir kenarı eksen üzerinde olan dikdörtgen bir silindir, eksenin yanındaki bir çember bir halka oluşturur. Profilleri (çemberler, elipsler, kapalı polyline'lar ya da spline'lar, bölgeler) seçip Enter tuşuna basın; ekseni iki noktayla ya da seçeneklerinden biriyle verin, ardından açıyı; Enter tam tur alır. Her profil geçerli katmanda bir katı olur ve DELOBJ varsayılan değerindeyken olduğu gibi silinir. Komutun tamamı Geri al ile geri alınan tek adımdır.

Eksen profilin düzleminde bulunur ve profilin tamamı eksenin bir tarafında kalmalıdır; aksi hâlde komut, açı sorulmadan önce <Message id="revolveOneSide" /> ile biter. Açı, sağ el kuralına göre, eksenin birinci noktasından ikincisine doğru eksen etrafında döner; negatif açı ters yöne döner. MellowCAD'de 3D yalnızca katılardan oluşur ve henüz kısmidir: AutoCAD'in yüzey nesnelerine dönüştürdüğü açık profiller reddedilir.

## Options

### MOde

<Command id="EXTRUDE" /> komutunda olduğu gibi <Keyword id="SOlid" /> ya da <Keyword id="SUrface" /> sorar: henüz yüzey nesneleri olmadığından yalnızca varsayılan <Keyword id="SOlid" /> kabul edilir.

### Object

Eksen isteminin varsayılanıdır, bu yüzden Enter onu seçer: bir çizgi, polyline, yay ya da spline seçin; eksen, tıkladığınız yere yakın olan uçtan başlayarak iki ucu arasında düz uzanır. Kapalı bir nesnenin ucu yoktur: <Message id="revolveClosedAxis" /> der ve komut biter.

### X

UCS'nin orijininden geçen X ekseni.

### Y

UCS'nin orijininden geçen Y ekseni: örnek oturumdaki gibi bu eksenin sağına çizilen bir profil, Y boyunca uzanan bir parçaya dönüşür.

### Z

UCS'nin orijininden geçen Z ekseni. UCS'nin XY düzlemindeki bir profil bu eksene diktir; bu yüzden REVOLVE <Message id="revolvePerpendicular" /> yanıtını verir ve biter: Z, dik duran bir profil içindir.

### STart

Açı isteminde: başlangıç açısı, varsayılanı her zaman 0. Profil önce oraya döndürülür, ardından açı yeniden sorulur.

### Reverse

Ekseni ters çevirir, böylece açı diğer yöne döner; ardından açıyı yeniden sorar.

### EXpression

<Command id="EXTRUDE" /> komutunda olduğu gibi açıyı aritmetik bir ifade olarak verir.

## Missing

Profilin düzleminin dışındaki bir eksen kabul edilmez; AutoCAD profili böyle bir eksen etrafında döndürerek yüzey nesneleri oluşturur, burada ise REVOLVE <Message id="revolveUnable" /> der ve biter. Object ekseni olarak eliptik yay ya da bir katının kenarı kullanılamaz. Henüz yüzey nesneleri olmadığından SUrface modu ve açık profiller de yoktur. Önizleme imleçle birlikte dönmez: açıyı verirken tam tur gösterilir. Döndürülmüş bir katının <Command id="EXPLODE" /> ile patlatılması (AutoCAD onu yüzey nesnelerine ve bölgelere dönüştürür), tutamaçları ve açısının Özellikler paletinde düzenlenmesi de yoktur.

## Questions

### AutoCAD'de REVOLVE kısayolu nedir?

`REV`, ardından Enter ya da Space tuşu. Komutun tam adı da çalışır; `_REVOLVE` ise AutoCAD'in her dil sürümünde çalışır.

### Bir profil eksen etrafında nasıl döndürülür?

Kesitin yarısını, eksen çizgisinin yanında kapalı tek bir nesne olarak çizin: kapalı bir polyline ya da bir bölge. REVOLVE komutunu çalıştırın, profili seçip Enter tuşuna basın; <Keyword id="Object" /> için yeniden Enter tuşuna basıp eksen çizgisini seçin ya da iki ucunu verin; ardından tam tur için Enter.

### AutoCAD'de REVOLVE neden çalışmıyor?

Çoğu zaman eksen profili keser: REVOLVE <Message id="revolveOneSide" /> der ve biter. Ekseni profilin kenarına ya da ötesine taşıyın; eksen üzerinde duran bir kenara izin verilir. Profilin düzlemine dik bir eksen <Message id="revolvePerpendicular" /> yanıtını alır; MellowCAD'de henüz yüzey nesneleri olmadığından açık bir profil de reddedilir.

### REVOLVE ile tam tur yerine belirli bir açı nasıl döndürülür?

Açı isteminde 90 ya da 270 gibi açıyı yazın. <Keyword id="STart" /> dönüşü daha ileriden başlatır, <Keyword id="Reverse" /> ise ters yöne döndürür.
