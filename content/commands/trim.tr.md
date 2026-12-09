---
title: "AutoCAD TRIM komutu"
metaTitle: "AutoCAD TRIM komutu (TR): nasıl kullanılır"
description: "AutoCAD TRIM komutu (TR) nasıl kullanılır: Quick ve Standard modları, kesici kenarlar, Fence ve Crossing, uzatmak için Shift. Tarayıcıda ücretsiz deneyin."
figure: "Kendisini kesen iki çizgiye kadar budanan bir çizgi: Quick modunda her uç bir kez seçildi."
sourceHash: "fcbf44618cf3"
---

TRIM (buda), bir nesneyi başka nesnelerin onu kestiği yere kadar keser: kaldırılacak parçayı seçersiniz, parça her iki yanda en yakın kesişime kadar gider. AutoCAD'deki gibi Quick modunda başlar: her nesne bir kesici kenardır ve hiçbir şeyin kesmediği bir nesne bütünüyle silinir. Seçerken Shift tuşunu basılı tutmak, bunun yerine nesneyi <Command id="EXTEND" /> gibi en yakın kenara uzatır. Her seçim, Geri al'ın geri aldığı tek bir adımdır; Enter komutu bitirir.

## Options

### cuTting

Hangi nesnelerin keseceğini seçer: onları seçin ya da her nesneyi almak için Enter tuşuna basın. Bundan sonra, mod ne olursa olsun, komut bitene kadar yalnızca onlar keser.

### Fence

Enter'a kadar istediğiniz kadar bir çizginin noktalarını sorar: kestiği her nesne, kestiği yerden tek adımda budanır. Standard modu onu listeler; Quick modu da kabul eder ve orada boşluğa yapılan bir seçim kendiliğinden iki noktalı bir çit başlatır.

### Crossing

Bir pencerenin iki köşesini sorar: çerçevesinin kestiği her şey tek adımda budanır. Tamamen pencerenin içinde kalan bir nesne, çerçevenin kestiği bir nesne sayılmaz.

### mOde

<Keyword id="Quick" /> ile <Keyword id="Standard" /> arasında geçiş yapar. Standard modunda TRIM önce kesici kenarları sorar (Enter hepsini alır), hiçbir kenarın kesmediği bir nesneyi <Message id="doesNotIntersectCuttingEdge" /> ile bırakır, Fence ve Edge seçeneklerini listeler; boşluğa yapılan seçim de bir kesen pencere başlatır. Mod hem TRIM'in hem EXTEND'in modudur ve oturum boyunca sürer.

### Edge

Yalnızca Standard modunda. <Keyword id="Extend" /> ile bir kenar, uzatılsaydı keseceği yerden de keser: bir çizgi iki yöne, bir yay da çemberi boyunca. Varsayılan <Keyword id="No extend" /> seçeneğidir.

### eRase

Komuttan çıkmadan nesneleri siler: onları seçin, sonra Enter onları siler; bu, TRIM'in Geri al ile geri alınabilen bir adımıdır.

### Undo

İstem bir yanıt aldıktan sonra listelenir (bir seçim, bir çit, bir pencere): son budamayı geri alır; geri alınacak bir şey kalmadığında bunu söyler.

## Missing

Project: AutoCAD'in izdüşüm seçeneği (None, Ucs, View) sunulmaz; her şey, AutoCAD'in varsayılanı Ucs gibi, UCS'nin XY düzlemine izdüşürülerek hesaplanır. Bir çit henüz imleçle sürüklenemez, yalnızca nokta nokta seçilir. Budama modu ve Edge'in seçimi oturum boyunca sürer; AutoCAD ise onları bir oturumdan diğerine korur. UCS'ye açılı duran bir nesne, spline dışında, ne keser ne de budanır.

## Questions

### AutoCAD'de TRIM kısayolu nedir?

`TR`, ardından Enter ya da Space tuşu. Tam adı da çalışır, AutoCAD'in her dilinde de `_TRIM`.

### TRIM neden çizginin tamamını siliyor?

Çünkü TRIM, AutoCAD'in 2021 sürümünden beri varsayılanı olan Quick modundadır: hiçbir kenarın kesmediği bir nesneye yapılan seçim onu siler. TRIM'in onu bırakıp bunu söylemesi için <Keyword id="mOde" />, ardından <Keyword id="Standard" /> seçeneğini seçin.

### Birçok çizgi aynı anda nasıl budanır?

Boş bir yere tıklayın ve ikinci bir nokta seçin: o çitin kestiği her nesne tek adımda budanır. Ya da <Keyword id="Crossing" /> seçeneğini seçin ve kaldırılacak parçaların üzerine bir pencere çizin.

### TRIM ile çizgi nasıl uzatılır?

Çizgiyi uzatılacak ucunun yakınından seçerken Shift tuşunu basılı tutun: <Command id="EXTEND" /> ile olduğu gibi en yakın kenara uzar; Shift olmadan yapılan sonraki seçim yine budar.
