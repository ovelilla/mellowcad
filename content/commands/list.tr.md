---
title: "AutoCAD LIST komutu"
metaTitle: "AutoCAD LIST komutu (LI): nesne bilgileri"
description: "AutoCAD LIST (LI, LS) nasıl kullanılır: nesneleri seçin, her birinin türünü, katmanını, rengini, noktalarını, uzunluğunu ve alanını komut satırında okuyun."
figure: "Bir plakanın deliğinde LIST: çemberin katmanı, merkezi, yarıçapı, çevresi ve alanı."
sourceHash: "d0b3730b0833"
---

LIST seçtiğiniz her nesnenin raporunu, AutoCAD 2027'nin sütunları ve sözcükleriyle komut satırına yazar. Her rapor nesnenin türü, katmanı ve bulunduğu alanla (space) başlar; ardından ByLayer ya da sıfır olmadıklarında rengi, çizgi tipi, çizgi kalınlığı ve kalınlığı, sonra da türüne özgü bilgiler gelir: çizginin uçları, uzunluğu, açısı ve farkları (delta); çemberin merkezi, yarıçapı, çevresi ve alanı; yayın açıları ve uzunluğu; polyline'ın köşeleri, genişlikleri, alanı ve uzunluğu; spline'ın kontrol köşeleri ve uydurma noktaları; yazının stili, yüksekliği ve hizalaması; ölçünün türü, noktaları ve stili; taramanın deseni, ölçeği ve alanı; blok referansının adı, ekleme noktası, ölçekleri ve öznitelikleri; çoğaltmanın satırları ve öğeleri; bölgenin alanı, çevresi ve sınırlayıcı kutusu.

Noktalar geçerli UCS'de, uzunluklar çizimin hassasiyetinde, açılar AUPREC'te verilir. LIST'ten önce seçilmiş nesneler istem olmadan hemen listelenir; hiçbir şey seçmeden Enter komutu bir şey yazmadan bitirir. Tüm satırlar bir anda gelir: AutoCAD'in metin penceresi her ekran dolusunda `Press ENTER to continue:` ile durur, buradaki geçmiş ise kayar. `Handle` satırı yoktur: buradaki nesnelerin tanıtıcısı (handle) yoktur.

## Missing

Açık, eğri uydurulmuş (curve-fit) bir polyline'ın alanı: burada eğrinin kirişiyle kapatılmış alandır, AutoCAD'inki daha büyüktür. Spline uzunluğu burada kesindir, AutoCAD'inki ise yakın bir yaklaşık değerdir. İki çizgiden yapılmış bir DIMANGULAR üç noktasıyla listelenir ve hiçbir ölçü `associative: yes` olmaz. Döndürülmüş bir UCS'de yapılmış bir tarama, o UCS'de verilen açı ve başlangıç noktasıyla değil, WCS'deki açı ve başlangıç noktasıyla listelenir. AutoCAD'in duraklaması ve metin penceresi. Buradaki nesnelerde olmayanlar: ByBlock, Default çizgi kalınlığı, saydamlık, gruplar, çizim stilleri (plot style), malzemeler ve kılavuz yazısının akış yönü.

## Questions

### AutoCAD'de LIST kısayolu nedir?

`LI` ya da `LS`, ardından Enter ya da Space tuşu. Tam adı da çalışır; `_LIST` ise AutoCAD hangi dilde olursa olsun çalışır.

### LIST komutu ne işe yarar, neyi gösterir?

AutoCAD'in LIST komutunun nesne hakkında söylediği her şeyi: türünü, katmanını, bulunduğu alanı ve ByLayer olmayan özelliklerini, ardından her noktası ve uzunluğu sayı olarak geometrisini. Birkaç nesne seçerseniz her biri kendi raporunu alır.

### Bir nesnenin uzunluğu ya da alanı nasıl bulunur?

Nesneye LIST uygulayın: çizginin uzunluğu, çemberin çevresi ve alanı, polyline'ın uzunluğu ya da çevresi ve alanı. Birkaç alanı toplamak için <Command id="AREA" /> kullanın.

### Bir çizginin uç noktalarının koordinatları nasıl görülür?

Çizgiye LIST uygulayın: geçerli UCS'de `from point` ve `to point`. Tek bir nokta için nesne kenetlemesiyle <Command id="ID" /> kullanın.

### LIST ile PROPERTIES arasındaki fark nedir?

LIST, okuyup geçmişten kopyalayabileceğiniz bir rapor yazar. <Command id="PROPERTIES" /> aynı değerleri, değiştirebileceğiniz bir palette gösterir.
