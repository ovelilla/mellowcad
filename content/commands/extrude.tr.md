---
title: "AutoCAD EXTRUDE komutu"
metaTitle: "AutoCAD EXTRUDE komutu (EXT): 2D'den 3D'ye"
description: "AutoCAD EXTRUDE (EXT) kapalı bir 2D profili adım adım 3D katıya nasıl çevirir: yükseklik, Direction ve Taper açısı. Tarayıcıda ücretsiz deneyin."
figure: "Kapalı, L biçimli bir polyline 20 yükseklikte katıya çevriliyor, ardından Gizli görsel stilinde güneydoğudan görülüyor."
sourceHash: "ef16737682ff"
---

EXTRUDE kapalı 2D profilleri 3D katılara dönüştürür: her profil, verdiğiniz yükseklik kadar kendi düzleminden dik olarak dışarı çekilir. Profilleri (çemberler, elipsler, kapalı polyline'lar ya da spline'lar, bölgeler) seçip Enter tuşuna basın, ardından yüksekliği yazın ya da bir noktayla gösterin; son yükseklik bir sonraki çalıştırmanın varsayılanı olur. Her profil geçerli katmanda ayrı bir katı olur ve DELOBJ'nin varsayılan değeri gereği silinir. Komutun tamamı, Geri al ile geri alınan tek bir adımdır.

MellowCAD'in 3D'si yalnızca katılardan oluşur ve henüz kısmidir: AutoCAD'in yüzey nesnesine (surface) dönüştürdüğü açık bir profil <Message id="sweepRefusedType" /> iletisini alır ve seçimden çıkarılır.

## Options

### MOde

<Keyword id="SOlid" /> ya da <Keyword id="SUrface" /> seçimini ister. <Keyword id="SOlid" /> varsayılandır ve var olan tek seçenektir: henüz yüzey nesnesi olmadığından <Keyword id="SUrface" /> reddedilir.

### Direction

Yükseklik yerine iki nokta yönü ve uzunluğu verir: profiller bu doğru boyunca, doğru eğikse eğik olarak extrude edilir. Profilin düzleminde yatan bir yön <Message id="directionParallel" /> iletisini alır ve komut sona erer.

### Path

Bir yol ister (çizgi, yay, polyline, 3D polyline, elips ya da spline) ve her profili bulunduğu yerde bu yol boyunca süpürür: yol, profile yakın olan ucundan profile taşınır ve profil yola dönük olacak şekilde çevrilmez; bu yüzden profilden eğik ayrılan bir yol eğik bir katı oluşturur. Profilin düzleminde yatan bir yol <Message id="sweepCoplanar" /> iletisini alır ve komut sona erer; profilin kendisi ya da eğri olmayan bir nesne de aynı sonucu verir. <Keyword id="Taper" /> açıyı ve yolu yeniden ister, ancak yol boyunca koniklik henüz oluşturulamaz: <Message id="extrudeUnable" /> iletisini alır. Profili önce yola dik çevirmek için <Command id="SWEEP" /> komutunu çalıştırın.

### Taper

−90 ile 90 derece arasında bir açı, ardından yeniden yüksekliği ister: pozitif açı katıyı yükseldikçe daraltır, negatif açı genişletir. Yükseklik bitmeden kapanan bir çember bir noktada, yani koni olarak biter; koniklik uygulanamayan bir profil hiçbir şey oluşturmaz.

### Expression

Yüksekliği bir ifade olarak alır: `2*3` 6'dır. Şimdilik yalnızca aritmetik.

## Missing

Yol boyunca koniklik ve yol olarak Spline uydurma uygulanmış bir polyline. AutoCAD'in yüzey nesnesi oluşturduğu SUrface modu ve açık profiller: henüz yüzey nesnesi yoktur. Katıların yüzeyleri ve tıklamanın nesnelerin içinde bulduğu alanlar; bunları <Command id="PRESSPULL" /> alır. Elips, spline ya da bir sonraki segmentle köşe yaparak birleşen bir yay üzerinde koniklik. Expression'ın parametreleri ve fonksiyonları. Yanları eğri olan extrude edilmiş bir katının <Command id="EXPLODE" /> ile patlatılması; AutoCAD onu yüzey nesnelerine ve bölgelere ayırır. Katının tutamaçları, yüksekliğinin ve koniklik açısının Özellikler paletinde düzenlenmesi.

## Questions

### AutoCAD'de EXTRUDE kısayolu nedir?

`EXT`, ardından Enter ya da Space tuşu. Tam adı da çalışır; `_EXTRUDE` ise AutoCAD hangi dilde olursa olsun çalışır.

### AutoCAD'de 2D çizim 3D'ye nasıl çevrilir?

Dış hattı tek bir kapalı nesne olarak çizin (kapalı polyline, çember ya da bölge), EXTRUDE'u çalıştırın, nesneyi seçin, Enter tuşuna basın ve yüksekliği yazın. Üstten bakıldığında katı, dış hattı gibi görünür: 3D görmek için görünümü ViewCube ile ya da <Command id="-VIEW" /> ve <Keyword command="VIEW" id="SEiso" /> ile çevirin.

### EXTRUDE neden katı oluşturmuyor?

Profil açıktır ya da kendini kesiyordur. Çizgi, yay ya da açık polyline AutoCAD'de bir yüzey nesnesi oluşturur ve MellowCAD'de henüz yüzey nesnesi yoktur: EXTRUDE <Message id="sweepRefusedType" /> der ve bunları seçimden çıkarır; kendini kesen bir profil <Message id="sweepSelfIntersecting" /> iletisini alır ve o da çıkarılır. Parçaları <Command id="JOIN" /> ile birleştirin, <Command id="REGION" /> ile onlardan bir bölge yapın ya da <Command id="PRESSPULL" /> ile içlerine tıklayın.

### Delikli bir şekil nasıl extrude edilir?

Ondan tek bir bölge yapın: dış hatta ve deliğe <Command id="REGION" /> uygulayın, ardından deliğin bölgesini dış hattın bölgesinden <Command id="SUBTRACT" /> ile çıkarın. Bu bölgeyi extrude edin; delik katının içinden boydan boya geçer. Ya da <Command id="PRESSPULL" /> komutunu çalıştırıp dış hat ile delik arasına tıklayın.

### Bir yol boyunca nasıl extrude edilir?

Yükseklik isteminde <Keyword id="Path" /> seçeneğini seçin ve yolu seçin: profil bulunduğu yerden yol boyunca süpürülür; yol profilden eğik ayrılıyorsa katı da eğik olur. <Command id="SWEEP" /> aynısını yapar, ancak önce profili yola dik çevirir; ayrıca ölçek ve burulma ekler.
