---
title: "AutoCAD UNION komutu"
metaTitle: "AutoCAD UNION komutu (UNI): birleşim"
description: "AutoCAD UNION komutu (UNI) nasıl kullanılır: 3D katılar ya da tek düzlemdeki bölgeler tek nesnede birleşir, neyi atlar, neden iki ister. Ücretsiz deneyin."
figure: "Örtüşen iki kutu, UNION ile tek bir katıda birleştirildi: güneydoğudan, gizli çizgiler kaldırılmış görünüm."
sourceHash: "d648f8df8042"
---

UNION (birleşim) iki ya da daha fazla 3D katıyı tek bir katıda, tek bir düzlemde duran iki ya da daha fazla bölgeyi de tek bir bölgede birleştirir: örtüştükleri yer bir kez sayılır ve içerideki kenarlar kaybolur. İstediğiniz kadar nesne sorar, Enter onları birleştirir. AutoCAD 2027'deki gibi, komuttan önce seçilmiş bir küme bırakılır ve yeniden sorulur; ne katı ne bölge olan her şey atlanır. Katılar ve bölgeler ayrı birleştirilir: bütün katılar tek katıda, bölgeler düzlem düzlem.

İlk seçilen nesne katmanı ve rengiyle sonuç olur, diğerleri silinir; pencere, kesen pencere ya da ALL ile seçildiğinde sonuç bunların en yenisidir. Sonuç bileşik bir katıdır: artık kutu ya da silindir değildir, geçmişi yoktur (<Command id="LIST" /> History = None gösterir); seçildiğinde onu bütün olarak taşıyan tek bir tutamaç gösterir. Birbirine değmeyen katılar iki parçalı tek bir nesne olur. Komutun tamamı tek bir geri alma adımıdır. MellowCAD'in 3D'si henüz kısmidir: katılar vardır, yüzey nesneleri ve mesh'ler yoktur.

## Missing

Burada bulunmayan yüzey nesneleri (surface). AutoCAD'in katıları birleştirdiği ama MellowCAD'in henüz çözemediği buluşmalar: birlikte ilerleyip sonra ayrılan iki eğri yüzey, ikisi de extrude edilmiş spline'ların yan yüzeyleri değilse; böyle iki yan yüzeyin de paylaştıkları kesim boyunca yüz yüze değmesi. Bunlar reddedilir ve katılar olduğu gibi bırakılır; bir kesikle bir kenar arasındaki çok ince bir şerit de öyle. Bir kutunun yüzeyi boyunca yatan silindir doğru hacimle birleşir, ama AutoCAD'inkinden bir kenar ve bir yüzey eksik olur. Katı geçmişi tutulmaz (SOLIDHIST, SHOWHISTORY).

## Questions

### AutoCAD'de UNION kısayolu nedir?

`UNI`, ardından Enter ya da Space tuşu. Tam adı da çalışır, AutoCAD'in her dilinde de `_UNION`.

### AutoCAD'de UNION neden çalışmıyor?

İki katıya ya da aynı düzlemde iki bölgeye ihtiyaç duyar: daha azıyla <Message id="booleanNeedsTwo" /> der ve hiçbir şeyi değiştirmez. Çizgiler, yaylar ve polyline'lar kapalı olsalar bile bölge değildir: önce <Command id="REGION" /> ile bölgeye dönüştürün. UNION'dan önce seçilen nesneler AutoCAD 2027'deki gibi bırakılır: onları komutun isteminde seçin. Bir Boolean işleminin başarısız olduğunu söylüyorsa, katılar MellowCAD'in henüz çözemediği bir biçimde buluşuyordur ve olduğu gibi bırakılır.

### UNION nasıl geri alınır?

Hemen ardından <Command id="U" /> ya da Ctrl+Z: komutun tamamı tek adımda geri gider, nesneler eski hallerine döner. Daha sonra ayrılacak bir şey yoktur, çünkü birleşik katı parçalarının kaydını tutmaz. Tersi işlem, katı eklemek yerine çıkaran <Command id="SUBTRACT" /> komutudur.

### UNION ile bölgeler nasıl birleştirilir?

Her kapalı biçimi <Command id="REGION" /> ile bölge yapın, sonra onları UNION ile birleştirin: her düzlemin bölgeleri, ortak kenarları kaynaşarak tek bir bölge olur. Bir boşluğu çevreleyen biçimler bir delik bırakır; ayrı duran bölgeler de ayrı parçalardan oluşan tek bir bölge olur. Düzleminde tek başına duran bir bölge olduğu gibi bırakılır.
