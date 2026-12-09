---
title: "AutoCAD 2D çizim örneği: L braket"
metaTitle: "AutoCAD başlangıç çizim örneği: L braket"
description: "AutoCAD'de göreceli koordinatlarla L braket çizimi: dış çizgisi, bir fillet, iki delik ve ortak başlangıçlı ölçüler, adım adım çözümlü. Online ücretsiz."
figure: "Sol alt köşesinden ölçülendirilmiş 100'e 80 L braket."
sourceHash: "5c7cd5d57c92"
---

Bu braketi milimetre olarak çizin: 100 uzunluğunda; 20 yüksekliğinde bir taban ve 30 genişliğinde, 80 yüksekliğinde bir dikey kol; iç köşesi 10 yarıçapla yuvarlatılmış; tabanda 8, dikey kolda 10 çapında, her biri kendi kolunun ortasında birer delik. Dış çizgi tek bir <Command id="LINE" /> komutuyla çizilir, her nokta bir öncekinden ne kadar uzakta olduğu yazılarak; ölçülerin hepsi sol alt köşeden başlar.

## Steps

### Dış çizgiyi çizin [#outline]

“Kalın çizgi” katmanında <Command id="LINE" /> ile `0,0` noktasından başlayın, ardından her noktayı bir öncekinden bir adım olarak yazın: `100,0`, `0,20`, `-70,0`, `0,60` ve `-30,0`. <Keyword command="LINE" id="Close" /> son kenarı başlangıca çizer ve komutu bitirir.

### İç köşeyi yuvarlatın [#fillet]

<Command id="FILLET" />: <Keyword command="FILLET" id="Radius" /> seçeneğini seçin, `10` yazın, ardından iç köşede birleşen iki çizgiyi, tabanın üst kenarını ve dikey kolun yan kenarını seçin.

### Delikleri çizin [#holes]

<Command id="CIRCLE" /> ile, her biri <Keyword command="CIRCLE" id="Diameter" /> seçeneğiyle iki çember: tabanda, `80,10` noktasında `8`; dikey kolda, `15,65` noktasında `10`.

### Ölçülendirin [#dimensions]

“Ölçüler” katmanında `0,0` noktasından tabandaki deliğe, `80,10`, <Command id="DIMLINEAR" />, alta yerleştirilmiş: 80. <Command id="DIMBASELINE" /> aynı ilk ölçü bağlama çizgisinden devam eder: sağ ucu, `#100,0`, yazın (# orijinden ölçer), ardından bitirmek için iki kez Enter tuşuna basın. Sol kenar boyunca da aynısını yapın: üstteki deliğe, sonra tepeye, `#0,80`. Fillet'e <Command id="DIMRADIUS" /> ve her deliğe <Command id="DIMDIAMETER" /> ile çizim tamamlanır.
