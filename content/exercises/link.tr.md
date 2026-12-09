---
title: "AutoCAD 2D çizim örneği: teğet çizgili bağlantı kolu"
metaTitle: "AutoCAD çizim örneği: bağlantı kolu"
description: "AutoCAD'de bağlantı kolu çizimi: Teğet nesne kenetlemesiyle iki göbeğe teğet çizgiler, aradaki yayların budanması ve ölçüler. Online ücretsiz."
figure: "Teğet çizgilerle birleştirilmiş, aralarında 90 bulunan iki göbekli, ölçülendirilmiş bir bağlantı kolu."
sourceHash: "383984af61b7"
---

Bu bağlantı kolunu milimetre olarak çizin: aralarında 90 bulunan, 20 ve 12 yarıçaplı, 10 ve 6 yarıçapla delinmiş iki göbek; ikisine de teğet çizgilerle birleştirilmiş, çizgiler arasındaki yaylar budanarak atılmış. Teğet çizgiler iki uçta da Teğet nesne kenetlemesini kullanır; ardından <Command id="TRIM" /> her göbeğin çemberini bir yaya dönüştürür.

## Steps

### Göbekleri çizin [#bosses]

“Kalın çizgi” katmanında, <Command id="CIRCLE" /> ile, her biri yarıçapıyla dört çember: `0,0` noktasında `20` ve `10`, `90,0` noktasında `12` ve `6`.

### Teğet çizgileri çizin [#tangents]

<Command id="LINE" />, ardından tek bir nokta için Teğet nesne kenetlemesi olan `_TAN` yazın ve büyük çemberi üst kısmına yakın bir yerden seçin; yine `_TAN` yazın ve küçük çemberi üst kısmına yakın bir yerden seçin. Çizgi ikisine de teğettir. Alt tarafta da aynısını yapın.

### Yayları budayın [#trim]

<Command id="TRIM" />: her göbeği iki çizginin arasından, diğer göbeğe bakan tarafından seçin. İç yaylar kaybolur ve her çember bir yay olur.

### Eksen çizgilerini çizin [#centreLines]

“Eksen çizgisi” katmanında, iki merkezden geçen eksen ve her göbeği enine kesen birer çizgi.

### Ölçülendirin [#dimensions]

“Ölçüler” katmanında, merkezler arası mesafe <Command id="DIMLINEAR" /> ile, göbeklerin yarıçapları <Command id="DIMRADIUS" /> ile ve deliklerinin çapları <Command id="DIMDIAMETER" /> ile.
