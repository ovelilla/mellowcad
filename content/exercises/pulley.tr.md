---
title: "AutoCAD 3D çizim örneği: kasnak"
metaTitle: "AutoCAD 3D çizim örneği: REVOLVE ile kasnak"
description: "AutoCAD 3D'de kasnak modeli: kapalı polyline olarak yarım kesiti, Y ekseni etrafında döndürülerek katıya dönüşür, adım adım. 3D'yi online ücretsiz deneyin."
figure: "Ekseninin yanında kasnağın yarım kesiti; eksene olan mesafeleri ölçülendirilmiş."
model: "Katı olarak kasnak, güneydoğudan, Kavramsal görsel stilde."
sourceHash: "f9c2a81b39fe"
---

Bu kasnağı, yarım kesitini ekseni etrafında döndürerek milimetre olarak modelleyin: 20 çapında bir mil deliği, 30 uzunluğunda ve 40 çapında bir göbek, 10 kalınlığında bir gövde ve göbeğe ortalanmış, 90'dan 110'a kadar çapta, 24 genişliğinde bir çevre (jant). Kesit, Y ekseni boyunca yukarı uzanan eksene olan mesafeler olarak çizilir; bu yüzden her çap yarısı olarak çizilir.

## Steps

### Yarım kesiti çizin [#profile]

“Kalın çizgi” katmanında, `10,0` noktasından tek bir kapalı <Command id="PLINE" />, ondan sonraki her nokta bir öncekinden bir adım olarak: `10,0`, `0,10`, `25,0`, `0,-7`, `10,0`, `0,24`, `-10,0`, `0,-7`, `-25,0`, `0,10` ve `-10,0`, ardından <Keyword command="PLINE" id="Close" />.

### Görünümü çevirin [#view]

<Command id="-VIEW" /> ve <Keyword command="VIEW" id="SEiso" /> modele güneydoğudan ve yukarıdan bakar; <Command id="VSCURRENT" /> ve <Keyword command="VSCURRENT" id="Conceptual" /> yüzeyleri gölgelendirir, bu da tornalanmış bir parçayı en iyi gösterir.

### Döndürün [#revolve]

<Command id="REVOLVE" />: kesiti seçin ve Enter tuşuna basın, ardından <Keyword command="REVOLVE" id="Y" />: Y ekseni kasnağın eksenidir. Enter tuşu varsayılan açıyı, tam bir turu kabul eder. <Command id="ZOOM" /> <Keyword command="ZOOM" id="Extents" /> onu çerçeveler, 0.8x ölçeği de çevresinde boşluk bırakır.
