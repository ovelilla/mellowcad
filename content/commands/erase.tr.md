---
title: "AutoCAD ERASE komutu"
metaTitle: "AutoCAD ERASE komutu (E): silme ve Delete tuşu"
description: "AutoCAD ERASE (E) nasıl kullanılır: nesneleri seçin, Enter, silinir; Delete tuşu, ALL ve silinenleri geri getirme. Tarayıcıda ücretsiz deneyin."
figure: "Bir dikdörtgen ve iki köşegeni: köşegenlerden biri seçilir, ardından Enter ve silinir."
sourceHash: "2de33971060a"
---

ERASE seçtiğiniz nesneleri çizimden kaldırır. Onları `Select objects:` isteminde tıklayarak ya da AutoCAD'in seçim modlarından herhangi biriyle (pencere ve kesen pencere dahil) seçin, sonra Enter ya da Space tuşuna basın: nesneler silinir ve komut başka bir şey söylemez. Esc hiçbir şey silmeden komutu bitirir. AutoCAD'de olduğu gibi komuttan önce seçilmiş nesneler hemen silinir; nesneler seçiliyken Delete tuşu onlar üzerinde ERASE'i çalıştırır. Seçim yaparken imlecin altındaki nesne ve önceden seçilenler soluk çizilir; AutoCAD de sileceği nesneleri böyle önizler. Silmenin tamamı Geri al ile tek adımda geri alınır.

## Missing

AutoCAD'de ERASE'in son sildiği kümeyi, başka komutlardan sonra bile geri getiren OOPS. Burada <Command id="U" /> ya da Ctrl+Z silmeyi, ondan sonra yapılanlarla birlikte geri alır.

## Questions

### AutoCAD'de ERASE kısayolu nedir?

`E` yazıp Enter ya da Space tuşuna basın; `DELETE` de bir kısayoldur. Ya da nesneleri `Command:` isteminde seçip Delete tuşuna basın. Tam adı da çalışır; `_ERASE` ise AutoCAD'in her dilinde çalışır.

### Çizimdeki her şey nasıl silinir?

ERASE'i çalıştırın, `Select objects:` isteminde `ALL` yazın, sonra Enter tuşuna basın. Kilitli katmandaki nesneler dışarıda kalır ve seçim bunların kaç tane olduğunu söyler.

### Silinen nesneler nasıl geri getirilir?

Hemen <Command id="U" /> yazın ya da Ctrl+Z tuşlarına basın: silme tek bir geri alma adımıdır. Başka komutlardan sonra bile son silinen kümeyi geri getiren OOPS henüz yok.

### ERASE ile TRIM arasındaki fark nedir?

ERASE nesneleri bütün olarak kaldırır. <Command id="TRIM" /> ise bir nesnenin yalnızca karşılaştığı kenarların ötesine geçen kısmını kaldırır ve gerisini korur.
