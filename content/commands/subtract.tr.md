---
title: "AutoCAD SUBTRACT komutu"
metaTitle: "AutoCAD SUBTRACT komutu (SU): çıkarma"
description: "AutoCAD SUBTRACT komutu (SU) nasıl kullanılır: kalacak katılar ya da bölgeler, Enter, sonra onlardan çıkarılacaklar; delikler ve alanlar. Ücretsiz deneyin."
figure: "SUBTRACT ile bir kutudan çıkarılan silindir, içinden geçen bir delik: önce kutu, sonra silindir seçildi."
sourceHash: "d8bf60586fd6"
---

SUBTRACT (çıkarma) 3D katıları başka katılardan ya da bölgeleri aynı düzlemdeki bölgelerden çıkarır: bir kutudan çıkarılan silindir içinden geçen bir delik bırakır, bir kareden çıkarılan çember de delikli bir kare. İki kez sorar. Önce <Message id="subtractFrom" /> der ve Enter'a kadar kalacak nesneleri ister; sonra <Message id="subtractWhat" /> der ve yine Enter'a kadar çıkarılacak nesneleri ister. AutoCAD 2027'deki gibi, komuttan önce seçilmiş bir küme bırakılır ve yeniden sorulur.

İlk kümenin katıları tek bir katı olur ve ikinci kümenin her katısı, örtüşsün ya da örtüşmesin, ondan çıkarılır ve silinir. Bölgeler düzlem düzlem işlenir: ilk kümenin bir düzlemdeki bölgeleri birleştirilir, ikinci kümenin o düzlemdekileri onlardan çıkarılır ve silinir; ilk kümenin hiç bölgesi olmayan bir düzlemdeki bölge olduğu gibi bırakılır. Katı sonuç bileşik bir katıdır; artık kutu ya da silindir değildir ve geçmişi yoktur. Geriye hiçbir şey kalmadığında <Message id="nullSolid" /> ya da <Message id="nullRegion" /> der ve onları siler. Komutun tamamı tek bir geri alma adımıdır. MellowCAD'in 3D'si henüz kısmidir: katılar vardır, yüzey nesneleri ve mesh'ler yoktur.

## Missing

Burada bulunmayan yüzey nesneleri (surface). AutoCAD'in katıları birleştirdiği ama MellowCAD'in henüz çözemediği buluşmalar: birlikte ilerleyip sonra ayrılan iki eğri yüz, ikisi de extrude edilmiş ya da aynı eksen etrafında döndürülmüş spline'ların yan yüzleri değilse. Bunlar reddedilir ve katılar olduğu gibi bırakılır; bir kesikle bir kenar arasındaki çok ince bir şerit de öyle. SUBTRACT'ten sonra Previous, AutoCAD'in silinen nesnelerin hiçbirini bulamadığı yerde, önceki seçim kümesi olmadığını söyler. Katı geçmişi tutulmaz (SOLIDHIST, SHOWHISTORY).

## Questions

### AutoCAD'de SUBTRACT kısayolu nedir?

`SU`, ardından Enter ya da Space tuşu. Tam adı da çalışır, AutoCAD'in her dilinde de `_SUBTRACT`.

### Bir katı diğerinden nasıl çıkarılır?

Çıkarılacak katıyı diğeriyle örtüştüğü yerde çizin: delik için kutunun içinden geçen bir silindir. SUBTRACT'i çalıştırın, kutuyu seçip Enter tuşuna basın, sonra silindiri seçip Enter tuşuna basın: kutu delikli kalır, silindir gider. Sıra önemlidir, çünkü önce seçtiğiniz şey kalır.

### AutoCAD'de SUBTRACT neden çalışmıyor?

Çoğu zaman sıra yüzünden: kalacak olan ilk kümeye, çıkarılacak olan ikinciye girer. İlk kümede hiç katı ya da bölge yoksa ya da ikincide ilk kümede olmayan hiçbiri yoksa <Message id="noSolidsOrRegionsSelected" /> der ve biter; ikinciden hiçbir şey ilkinden çıkarılamıyorsa, örneğin bir bölgeden katı ya da başka düzlemdeki bir bölge, <Message id="subtractNeedsTwo" /> der ve hiçbir şeyi değiştirmez. Çizgiler ve polyline'lar önce bölgeye dönüştürülmelidir. Bir Boolean işleminin başarısız olduğunu söylüyorsa, katılar MellowCAD'in henüz çözemediği bir biçimde buluşuyordur ve olduğu gibi bırakılır.

### AutoCAD'de alan nasıl çıkarılır?

Bir 2D biçimi başka birinden kesmek için ikisini de <Command id="REGION" /> ile bölge yapın ve içtekini dıştakinden SUBTRACT ile çıkarın: çemberi çıkarılmış bir kare, delikli tek bir bölge olur. Çizimi değiştirmeden alan ölçmek için <Command id="AREA" />, <Keyword command="AREA" id="Subtract" /> ile alanları ara toplamından çıkarır.

### Nesneyi silmeden çıkarma yapılabilir mi?

SUBTRACT, AutoCAD'deki gibi çıkardığını siler. Onu korumak için önce yerinde kopyalayın: <Command id="COPY" />, nesne ve Enter, 0,0 temel noktası, sonra yine Enter; nesne 0,0 kadar, kendi üzerine kopyalanır. SUBTRACT ardından ikisinden birini kullanır.
