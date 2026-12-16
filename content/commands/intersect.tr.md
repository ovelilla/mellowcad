---
title: "AutoCAD INTERSECT komutu"
metaTitle: "AutoCAD INTERSECT komutu (IN): kesişim"
description: "AutoCAD INTERSECT (IN) nasıl kullanılır: iki ya da daha çok 3D katı ya da tek düzlemdeki bölgeler ortak kısma indirilir, gerisi silinir. Ücretsiz deneyin."
figure: "Bir kutu ve onunla örtüşen bir küre kesiştiriliyor: ortak kısımları altı düz yüzlü bir top; güneydoğudan görünüm."
sourceHash: "6a5684650d7d"
---

INTERSECT (kesişim) iki ya da daha fazla 3D katının ya da aynı düzlemdeki iki ya da daha fazla bölgenin yalnızca ortak kısmını korur ve gerisini siler: bir kutu ve onunla örtüşen bir küre, düz yüzlü bir top bırakır. <Command id="UNION" /> gibi Enter tuşuna basılana kadar nesne ister ve katı ya da bölge olmayanları atlar. AutoCAD 2027'deki gibi, komuttan önce seçilmiş bir küme bırakılır ve yeniden sorulur. Katılar ve bölgeler ayrı ayrı, bölgeler de düzlem düzlem hesaplanır.

İlk seçilen nesne, katmanı ve rengiyle sonuç olur, diğerleri silinir; pencere, kesen pencere ya da ALL ile seçimde bu, aralarındaki en yeni nesnedir. Sonuç bileşik bir katıdır: artık kutu ya da küre değildir ve geçmişi yoktur. Nesnelerin ortak hiçbir kısmı yoksa <Message id="nullSolid" /> ya da <Message id="nullRegion" /> der ve AutoCAD'in yaptığı gibi hepsini siler. Komutun tamamı tek bir geri alma adımıdır. MellowCAD'in 3D'si henüz kısmidir: katılar vardır, yüzey nesneleri (surface) ve mesh'ler yoktur.

## Missing

Burada bulunmayan yüzey nesneleri. MellowCAD'in henüz hesaplayamadığı, AutoCAD'in ise katıları birleştirdiği buluşmalar: birlikte ilerleyip sonra ayrılan iki eğri yüz, ikisi de extrude edilmiş ya da aynı eksen etrafında döndürülmüş spline'ların yan yüzleri değilse. Bunlar bir boolean işlemin başarısız olduğunu bildiren bir iletiyle reddedilir ve katılar olduğu gibi bırakılır; bir kesim ile bir kenar arasında kalan çok ince bir şerit de öyle. Bir kutunun yüzü boyunca yatan bir silindir doğru hacimle birleşir, ancak AutoCAD'inkinden bir kenar ve bir yüz eksik olur. Katı geçmişi tutulmaz (SOLIDHIST, SHOWHISTORY) ve Fence ya da Previous ile seçimde hangi nesnenin korunduğu doğrulanmamıştır.

## Questions

### AutoCAD'de INTERSECT kısayolu nedir?

`IN`, ardından Enter ya da Space tuşu. Tam adı da çalışır; `_INTERSECT` ise AutoCAD hangi dilde olursa olsun çalışır.

### UNION, SUBTRACT ve INTERSECT arasındaki fark nedir?

Üçü de 3D katılardan ya da aynı düzlemdeki bölgelerden tek bir nesne oluşturur. <Command id="UNION" /> herhangi birinin kapladığı her şeyi, <Command id="SUBTRACT" /> birinci kümeden ikinci kümenin çıkarılmış hâlini, INTERSECT ise yalnızca hepsinin ortak kısmını korur. Her biri tek bir geri alma adımıdır ve her biri kullandığı nesneleri siler.

### AutoCAD'de çizgiler nasıl kesiştirilir?

INTERSECT ile değil: o katılar ve bölgeler üzerinde çalışır, çizgileri atlar. İki çizginin kesiştiği yeri bulmak için Kesişim nesne kenetlemesiyle oraya kenetlenin; birleşmelerini sağlamak için 0 yarıçaplı <Command id="FILLET" />, <Command id="TRIM" /> ya da <Command id="EXTEND" /> kullanın.

### INTERSECT nesnelerimi neden siliyor?

Çünkü ortak hiçbir kısımları yoktur: ortak kısım olmadığında <Message id="nullSolid" />, bölgeler için <Message id="nullRegion" /> der ve AutoCAD'in yaptığı gibi onları siler. <Command id="U" /> onları geri getirir. Bir katı ile bir bölge ya da farklı düzlemlerdeki iki bölge hiç kesiştirilmez: <Message id="booleanNeedsTwo" /> der ve hiçbir şeyi değiştirmez.
