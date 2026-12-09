---
title: "AutoCAD CHPROP komutu"
metaTitle: "AutoCAD CHPROP komutu: özellik değiştirme"
description: "AutoCAD CHPROP: nesneleri seçin, komut satırında renk, katman, çizgi tipi ve ölçeği, çizgi kalınlığı ya da kalınlık değiştirin. Ücretsiz deneyin."
figure: "Bir plakanın deliğinden geçen bir çizgide CHPROP: renk 1 ve çizgi tipi CENTER, bulunduğu katmanda bir eksen."
sourceHash: "1cba888e4b31"
---

CHPROP, seçtiğiniz nesnelerin özelliklerini komut satırında değiştirir: Özellikler paletinin General satırları, istemler halinde sorulur. Nesneleri seçin ya da komuttan önce seçin, ardından değiştirilecek bir özellik seçin; her birinden sonra yeniden sorar, ta ki Enter komutu bitirene kadar. Her özelliğin istemi, kümenin değerini varsayılan olarak önerir; nesneler farklıysa <Message id="varies" /> görünür ve orada Enter her nesneye kendi değerini bırakır. Ayarladıklarınız komut biterken uygulanır, bu yüzden Esc her nesneyi olduğu gibi bırakır. Kilitli bir katmandaki nesneler sayılır ve dışarıda bırakılır, her biri için <Message id="objectOnLockedLayer" /> yazılır. Bütün çalışma, <Command id="U" /> komutunun geri aldığı tek bir adımdır.

## Options

### Color

1 ile 255 arasında bir renk numarası, `red` gibi bir ad, `BYLAYER` ya da <Keyword id="Truecolor" /> ve `Red,Green,Blue` değeri, <Command id="COLOR" /> komutunun aldığı gibi; COLOR'ın reddettiği burada da reddedilir ve yeniden sorulur.

### LAyer

Büyük-küçük harf fark etmeksizin bir katmanın adı. Katman adı olamayacak bir ad <Message id="invalidLayerName" /> der, çizimde olmayan bir ad da bulunamadığını söyler; ikisi de yeniden sorar. CHPROP katman oluşturmaz.

### LType

Büyük-küçük harf fark etmeksizin bir çizgi tipinin adı ya da `ByLayer`. Çizimin yüklemediği bir çizgi tipi, AutoCAD'in inç cinsinden dosyası acad.lin'den yüklenir; AutoCAD de metrik bir çizimde bile böyle yapar. O dosyada da olmayan bir ad bulunamadığını söyler ve özellik istemine geri döner.

### ltScale

Nesnelerin kendi çizgi tipi ölçeği; yalnızca onlar için <Command id="LTSCALE" /> değerini çarpar: yazılan ya da iki noktayla ölçülen bir mesafe. Negatif bir değer büyüklüğü olarak alınır, 0 ise <Message id="valueMustBeNonzero" /> der ve yeniden sorar.

### LWeight

Milimetre cinsinden bir çizgi kalınlığı (<Command id="LWEIGHT" /> gibi en yakın standart değere yuvarlanır) ya da `ByLayer`; `?` bunları listeler.

### Thickness

Yazılan ya da iki noktayla ölçülen bir mesafe; negatif ve sıfır da olabilir. Kümedeki çizgilere, çemberlere, yaylara ve polyline'lara, her birinin kendi normali boyunca uygulanır; diğer her tür için komut biterken kalınlığını değiştiremediğini söyler.

## Missing

Buradaki nesnelerde bulunmayan TRansparency, Material ve Annotative; bu yüzden istem onları listelemez. Color, LType ve LWeight'te ByBlock ve LWeight'in Default seçeneği. Renk kitapları. Bir yazının ve bir öznitelik tanımının kalınlığı, olduğu gibi bırakılır. Properties seçeneği aynı istemi Elev ile birlikte soran CHANGE komutu.

## Questions

### AutoCAD'de CHPROP kısayolu var mı?

Kısayolu yoktur: `CHPROP` yazın ya da AutoCAD'in her dilinde `_CHPROP`. Komut isteminde Enter onu yineler.

### CHPROP ile PROPERTIES arasındaki fark nedir?

Aynı özellikleri değiştirirler. <Command id="PROPERTIES" /> onları her nesnenin geometrisiyle birlikte bir palette gösterir; CHPROP ise komut satırında sorar, bu da ellerinizi klavyede tutar.

### Nesnelerin rengi komut satırından nasıl değiştirilir?

`CHPROP` yazın, nesneleri seçin, Enter tuşuna basın, <Keyword id="Color" /> seçin ve rengi yazın, örneğin kırmızı için `1`. Bitirmek için yeniden Enter tuşuna basın.

### Birkaç nesne başka bir katmana nasıl taşınır?

CHPROP'u çalıştırın, nesneleri seçin, <Keyword id="LAyer" /> seçin ve katmanın adını yazın. Katman var olmalıdır: önce <Command id="LAYER" /> ile oluşturun.
