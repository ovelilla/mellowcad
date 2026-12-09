---
title: "AutoCAD PLAN komutu"
metaTitle: "AutoCAD PLAN komutu: UCS ya da World planı"
description: "AutoCAD PLAN komutu geçerli UCS'ye, kayıtlı UCS'ye ya da dünyaya nasıl tepeden bakar: Current ucs, Ucs, World ve plan görünümüne dönüş. Ücretsiz deneyin."
figure: "Basamaklı blok güneybatıdan, UCS'yi Z etrafında 30 derece döndürülmüş olarak görülüyor: PLAN ve Enter o UCS'ye tam yukarıdan bakar, X ekseni sağda; bu yüzden blok dönmüş görünür."
sourceHash: "50d157803309"
---

PLAN, bir UCS'nin XY düzlemine, X ekseni sağı gösterecek şekilde tam yukarıdan bakar: çizdiğiniz hâliyle plan görünümü. Hangi UCS olduğunu sorar (geçerli olan, kaydedilmiş bir UCS ya da dünyanınki) ve Enter geçerli olanı alır. Ardından tüm çizimi ekrana sığdırır ve <Message id="regeneratingModel" /> der.

Çizimdeki hiçbir şey yer değiştirmez, UCS de olduğu gibi kalır: PLAN yalnızca görünümü çevirir. Tek bir geri alma adımıdır; bu yüzden <Command id="U" /> görünümü geri getirir, <Command id="ZOOM" /> <Keyword command="ZOOM" id="Previous" /> ise bir önceki görünüme döner. <Command id="3DORBIT" /> ya da izometrik bir <Command id="VIEW" /> sonrasında plana dönmenin yolu budur. MellowCAD'de 3D yalnızca katılardan oluşur ve henüz kısmidir.

## Options

### Current ucs

Geçerli UCS'nin planı; varsayılan budur. <Command id="UCS" /> ile UCS Z etrafında 30 derece döndürüldükten sonra çizim, UCS'nin X ekseni sağı gösterecek şekilde saat yönünde 30 derece dönmüş görünür; eğimli bir yüzeye yerleştirilmiş bir UCS'den sonra ise o yüzeye tam karşıdan bakar.

### Ucs

<Command id="UCS" /> komutunun <Keyword command="UCS" id="NAmed" /> seçeneğiyle kaydedilmiş, adını yazdığınız bir UCS'nin planı. Kaydedilmemiş bir ad için o UCS'yi bulamadığını söyler ve yeniden sorar; <Keyword id="?" />, UCS komutunda olduğu gibi kayıtlı olanları listeler ve o da yeniden sorar. Geçerli UCS değişmez.

### World

Dünya koordinat sisteminin planı: çizimin başlangıçtaki hâli, X sağa ve Y yukarı; geçerli UCS ne olursa olsun, ki o da olduğu gibi kalır.

## Missing

Çizimde hiçbir şey yokken PLAN yakınlaştırmayı olduğu yerde bırakır; AutoCAD ise çizim sınırlarını (limits) ekrana sığdırır.

## Questions

### AutoCAD'de plan görünümüne nasıl dönülür?

`PLAN` yazın ve iki kez Enter tuşuna basın: ikinci Enter <Keyword id="Current ucs" /> seçeneğini alır. UCS döndürülmüşse ve dünyanın planını istiyorsanız bunun yerine <Keyword id="World" /> seçin.

### UCS'ye göre plan görünümü veren komut hangisidir?

<Keyword id="Current ucs" /> ile PLAN: geçerli UCS'ye, X ekseni sağda olacak şekilde yukarıdan bakar. Önce <Command id="UCS" /> ile UCS'yi döndürün, ardından PLAN'ı çalıştırıp iki kez Enter tuşuna basın; döndürülmüş plan üzerinde, sanki düz duruyormuş gibi çizersiniz.

### Plan görünümünde çizim neden dönük görünüyor?

Görünüm, döndürülmüş bir UCS'nin planıdır. Çizimi yeniden dünyanın X ekseni sağda olacak şekilde görmek için PLAN'ı çalıştırıp <Keyword id="World" /> seçin; <Command id="UCS" /> ve Enter da UCS'yi yeniden World'e döndürür.

### PLAN UCS'yi değiştirir mi?

Hayır. Yalnızca görünümü çevirir; UCS olduğu gibi kalır. UCS'yi de döndüren, <Command id="VIEW" /> komutunun ortografik görünümleridir.
