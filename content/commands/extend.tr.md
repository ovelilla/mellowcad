---
title: "AutoCAD EXTEND komutu"
metaTitle: "AutoCAD EXTEND komutu (EX): nasıl kullanılır"
description: "AutoCAD EXTEND (EX) nasıl kullanılır: Quick ve Standard modları, sınır kenarları, Fence, Crossing, Edge ve Shift ile budama. Tarayıcıda ücretsiz deneyin."
figure: "Yolları üzerindeki çizgiye kadar uzatılan iki çizgi: Quick modunda her biri, uzayacak ucunun yakınından bir kez seçildi."
sourceHash: "b2c0044f8e87"
---

EXTEND (uzat) bir nesneyi başka bir nesneye değene kadar uzatır: nesneyi uzaması gereken ucunun yakınından seçersiniz ve o uç, yolundaki en yakın kenara kadar uzar. Çizgileri, yayları, eliptik yayları, açık polyline'ları (son segmenti boyunca, düz ya da yayını izleyerek), 3D polyline'ları ve açık spline'ları uzatır. AutoCAD'deki gibi Quick modunda başlar: her nesne bir sınırdır. Seçerken Shift tuşunu basılı tutarsanız, <Command id="TRIM" /> komutunun yaptığı gibi uzatmak yerine budar. Her seçim, Geri al ile geri alınan bir adımdır; Enter komutu bitirir.

## Options

### Boundary

Hangi nesnelerin sınır olacağını belirler: nesneleri seçin ya da tüm nesneleri almak için Enter tuşuna basın. Bundan sonra, mod ne olursa olsun, komut bitene kadar yalnızca bunlar sınır olur.

### Fence

Bir çizginin noktalarını, Enter tuşuna basana kadar istediğiniz sayıda ister: bu çitin (fence) kestiği her nesne, çitin onu kestiği yere yakın olan ucundan, tek adımda uzatılır. Standard modu bu seçeneği listeler; Quick modu da kabul eder.

### Crossing

Bir pencerenin iki köşesini ister: pencerenin sınırının kestiği her nesne tek adımda uzatılır.

### mOde

<Keyword id="Quick" /> ile <Keyword id="Standard" /> arasında geçiş yapar. Standard modunda EXTEND önce sınır kenarlarını ister (Enter hepsini alır) ve Fence ile Edge seçeneklerini listeler. Mod hem EXTEND'in hem TRIM'in modudur ve oturum boyunca geçerli kalır.

### Edge

Yalnızca Standard modunda. <Keyword id="Extend" /> ile bir nesne, bir sınırın uzatılsaydı bulunacağı yerde de durur (çizgi iki yönde, yay kendi çemberi boyunca); böylece bir çizgi, yoluna yetişmeyen bir çizgiye kadar uzatılabilir. Varsayılan <Keyword id="No extend" /> seçeneğidir.

### Undo

İstem bir yanıt aldıktan sonra (bir seçim, bir çit, bir pencere) listelenir: son uzatmayı geri alır; geri alınacak bir şey kalmadığında bunu bildirir.

## Missing

Project: AutoCAD'in izdüşüm seçeneği (None, Ucs, View) sunulmaz; her şey UCS'nin XY düzlemine izdüşürülerek hesaplanır, bu da AutoCAD'in varsayılanı olan Ucs'dir. Çit henüz imleçle sürüklenerek çizilemez, yalnızca nokta nokta seçilir. Mod ve Edge seçimi oturum boyunca geçerlidir; AutoCAD ise bunları bir oturumdan diğerine saklar. UCS'ye açılı duran bir nesne, spline dışında, ne sınır olur ne de uzatılır; <Command id="PEDIT" /> komutunun <Keyword command="PEDIT" id="Fit" /> seçeneğiyle yumuşatılmış bir polyline ise reddedilir, AutoCAD bunun son yayını uzatır.

## Questions

### AutoCAD'de EXTEND kısayolu nedir?

`EX`, ardından Enter ya da Space tuşu. Tam adı da çalışır; `_EXTEND` ise AutoCAD hangi dilde olursa olsun çalışır.

### AutoCAD'de EXTEND neden çalışmıyor, neden kenar yok diyor?

Çünkü o ucun izleyeceği yolun üzerinde hiçbir şey yoktur. Bir çizgi, diğer ucu bir kenara ulaşacaksa <Message id="noEdgeInThatDirection" /> der, aksi halde çizgi ya da yay <Message id="pathDoesNotIntersectBoundingEdge" /> der; polyline ya da spline ise <Message id="objectDoesNotIntersectEdge" /> der. Diğer uca daha yakın seçin ya da Standard modunda <Keyword id="Edge" /> ve <Keyword id="Extend" /> seçeneklerini seçerek yoluna yetişmeyen bir sınırın uzatılmış gibi sayılmasını sağlayın. Çember, kapalı polyline, tam elips, yazı ya da tarama hiç uzatılamaz: <Message id="cannotExtendObject" />

### Birden fazla çizgi aynı anda nasıl uzatılır?

Boş bir yere tıklayın ve ikinci bir nokta seçin: bu çitin kestiği her nesne yakın ucundan, tek adımda uzar. Ya da <Keyword id="Crossing" /> seçeneğini seçip uzatılacak uçların üzerine bir pencere çizin.

### EXTEND ile nasıl budama yapılır?

Seçerken Shift tuşunu basılı tutun: parça, <Command id="TRIM" /> komutunun yapacağı gibi en yakın kesişimlere kadar budanır; hiçbir şeyin kesmediği bir nesne silinir. Shift olmadan yapılan bir sonraki seçim yeniden uzatır.
