---
title: "AutoCAD CIRCLE komutu"
metaTitle: "AutoCAD CIRCLE komutu (C): çember çizimi"
description: "AutoCAD CIRCLE (C) komutu nasıl kullanılır, istem istem: merkez ve yarıçap ya da Diameter, 2P, 3P ve Ttr, iki nesneye teğet çember. Ücretsiz deneyin."
figure: "Üç çember: merkez ve yarıçap, bir çapın iki ucu (2P), merkez ve Diameter."
sourceHash: "ba17b79c10cc"
---

CIRCLE (çember), merkezinden ve yazılan ya da çember üzerindeki bir noktayla verilen yarıçapından ya da ilk isteminin sunduğu diğer yollardan biriyle bir çember çizer. Yarıçapta Enter, çizim için saklanan son çemberin boyutunu yineler. Yarıçapı verirken merkezden imlece kehribar renkli kesikli bir çizgi uzanır; çapı verirken bu çizgi, AutoCAD'in çizdiği gibi çemberin dışına taşar. Çember ilk noktasının düzleminde durur; noktanın kendi Z'si yoksa geçerli yükseltide.

## Options

### 3P

Üç noktadan geçen. Her birinde `_TAN` ile Teğet kenetlemesi yazılırsa AutoCAD'in Tan, Tan, Tan seçeneği olur: üç nesneye değen çember.

### 2P

Bir çapın iki ucundan.

### Ttr

Bir yarıçapla iki nesneye teğet: her çizgiyi, çemberi ya da yayı çemberin ona değmesi gereken yerin yakınından seçin, sonra yarıçapı verin. Sığan çemberlerden seçimlerinize en yakın yerde değeni çizer; hiçbiri sığmazsa <Message id="circleDoesNotExist" /> der.

### Diameter

Yarıçap isteminde: yerine çapı verin, yazarak ya da bir noktayla.

## Missing

AutoCAD'in kabul ettiği, MellowCAD'in reddettiği polyline parçası üzerinde Ttr; şeritteki Tan, Tan, Tan girişi (üç Teğet kenetlemesiyle 3P yazmak çalışır); bir çembere çift tıklayınca açılan Quick Properties.

## Questions

### AutoCAD'de CIRCLE kısayolu nedir?

`C`, ardından Enter veya Space. Tam adı da çalışır, AutoCAD'in her dilinde `_CIRCLE` de.

### İki çizgiye teğet çember nasıl çizilir?

<Keyword id="Ttr" /> seçin, çemberin değmesi gereken yerin yakınından önce birinci, sonra ikinci çizgiyi seçin ve yarıçapı yazın.

### Üç nesneye teğet çember nasıl çizilir?

<Keyword id="3P" /> seçin ve üç noktanın her birinden önce `_TAN` yazın; her nesneyi çemberin ona değmesi gereken yerin yakınından seçin.

### Çapıyla çember nasıl çizilir?

Merkezi verin, ardından <Keyword id="Diameter" /> seçip çapı yazın. Ya da <Keyword id="2P" /> seçin ve çapın iki ucunu verin.
