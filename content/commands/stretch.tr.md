---
title: "AutoCAD STRETCH komutu"
metaTitle: "AutoCAD STRETCH komutu (S): nasıl kullanılır"
description: "AutoCAD STRETCH komutu (S) nasıl kullanılır: uçlar üzerinde kesen pencere, temel nokta, ikinci nokta ve neden bazen yalnızca taşır. Ücretsiz deneyin."
figure: "Sağ kenar üzerinde kesen pencereyle 40 sağa sündürülen bir dikdörtgen ve bir çember: pencere içindeki köşeler taşınır, çember de onlarla birlikte."
sourceHash: "de8671fb4290"
---

STRETCH (sündür), çizimin kesen pencerenin yakaladığı kısmını taşır ve onu geri kalanına bağlayan şeyleri uzatır. Taşınacak uçların ve köşelerin üzerinde, sağdan sola sürüklenen bir kesen pencereyle ya da kesen çokgenle seçin; sonra <Command id="MOVE" /> komutundaki gibi bir temel nokta ve ikinci bir nokta verin. Pencerenin yakaladığı şey o mesafe kadar taşınır: bir çizginin uçları, bir polyline'ın köşeleri, bir yayın uçları, bir taramanın sınırı, bir ölçünün başlangıç noktaları. Tamamen içinde kalan şey bütün olarak taşınır; bir çember, bir yazı ya da bir blok referansı, merkezi ya da ekleme noktası içindeyse taşınır. Tek tek seçilen ya da Window ile bulunan nesneler de bütün olarak taşınır. Sündürme, Geri al'ın geri aldığı tek bir adımdır.

## Options

### Displacement

Temel nokta isteminde seçilir ya da orada varsayılanı olduğu için Enter ile: yer değiştirmeyi bir vektör olarak sorar; `40,0` X boyunca 40 sündürür. İkinci noktada Enter aynısını temel noktayla yapar: onun koordinatları yer değiştirme olur.

## Missing

Bir ucu pencere içinde olan eliptik yay; AutoCAD onun biçimini değiştirir: burada merkezi penceredeyse bütün olarak taşınır, değilse yerinde kalır. Kısmen yakalanan ilişkisel olmayan tarama; AutoCAD onu yerinde bırakır. Varsayılan yerindeki bir ölçü yazısı, yalnızca o yakalandığında yerinde kalır.

## Questions

### AutoCAD'de STRETCH kısayolu nedir?

`S`, ardından Enter ya da Space tuşu. Tam adı da çalışır, AutoCAD'in her dilinde de `_STRETCH`.

### STRETCH neden nesneleri yalnızca taşıyor?

Çünkü nesnenin tamamı pencerenin içindedir ya da onu tek tek seçtiniz: STRETCH bunları bütün olarak taşır. Yalnızca taşımak istediğiniz uçların üzerinde, sağdan sola bir kesen pencere sürükleyin.

### Tam bir mesafe kadar nasıl sündürülür?

Temel noktayı verin, sonra yer değiştirmeyi yazın: `40,0` X boyunca 40 sündürür; Dinamik giriş açıkken temel noktaya göre göreceli okunur. Ya da imleci Ortho modu ya da Kutupsal izlemeyle gidilecek yöne doğrultun ve yalnızca mesafeyi yazın.

### AutoCAD'de blok sündürülebilir mi?

Bir blok referansı, ekleme noktası pencerenin içindeyse bütün olarak taşınır, değilse yerinde kalır: içindekiler sündürülmez. Parçalarını sündürmek için önce <Command id="EXPLODE" /> ile patlatın.
