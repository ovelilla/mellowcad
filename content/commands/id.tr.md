---
title: "AutoCAD ID komutu"
metaTitle: "AutoCAD ID komutu: nokta koordinatlarını bulma"
description: "AutoCAD ID komutu nasıl kullanılır: bir nokta seçin ya da ona kenetlenin, geçerli UCS'deki X, Y ve Z değerlerini komut satırında okuyun. Ücretsiz deneyin."
figure: "Bir plakanın deliğinde Merkez kenetlemesiyle ID: merkezin X, Y ve Z değerleri."
sourceHash: "3f6bc32d12e5"
---

ID bir noktanın koordinatlarını yazar. `Specify point:` isteminde noktayı seçin, ona kenetlenin ya da yazın: ID noktanın X, Y ve Z değerlerini komut satırına tek bir satır olarak yazar ve sona erer. Değerler geçerli UCS'de, çizimin hassasiyetindedir. Nesne kenetlemesiyle Z, nesnenin o noktadaki yüksekliğidir; aksi hâlde yükselti düzleminin (elevation) Z değeridir. Enter komutu hiçbir şey yazmadan bitirir; ID'den önce seçilmiş nesneler komut başlarken bırakılır. Kesme işaretiyle `'ID` olarak yazıldığında başka bir komutun içinde çalışır ve o komut ardından kaldığı yerden devam eder.

## Questions

### AutoCAD'de ID komutu ne işe yarar?

Bir noktanın nerede olduğunu bildirir: geçerli UCS'deki X, Y ve Z değerlerini. Hiçbir şey çizmez, hiçbir şeyi değiştirmez.

### Bir noktanın koordinatları nasıl bulunur?

`ID` yazın, ardından noktanın tam üzerine oturması için Uç nokta ya da Merkez gibi bir nesne kenetlemesiyle noktaya tıklayın. Koordinatlar komut satırına yazılır.

### Bir noktanın Z koordinatı nasıl bulunur?

Bir nesne kenetlemesiyle noktaya kenetlenin: ID orada nesnenin Z değerini yazar. Düz bir tıklama yükselti düzleminin Z değerini verir; ELEVATION ya da UCS onu yükseltmedikçe bu değer 0'dır.

### ID neden beklemediğim koordinatları gösteriyor?

ID geçerli UCS'de okur. UCS taşındıysa ya da döndürüldüyse, sayılar onun orijininden ve eksenleri boyunca ölçülür: dünya koordinatlarını okumak için <Command id="UCS" /> komutunda World seçeneğini kullanın.
