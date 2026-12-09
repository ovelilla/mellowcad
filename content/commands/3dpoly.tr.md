---
title: "AutoCAD 3DPOLY komutu"
metaTitle: "AutoCAD 3DPOLY komutu (3P): 3D polyline çizimi"
description: "AutoCAD 3DPOLY (3P) komutu nasıl kullanılır: her noktası kendi Z'sinde, düz parçalı 3D polyline, Close ve Undo, PLINE'dan farkı. Ücretsiz deneyin."
figure: "Zemindeki 60'a 40'lık bir dikdörtgenin her köşesinde 15 yükselen bir 3D polyline, güneydoğudan görünüş."
sourceHash: "b74d0c411c73"
---

3DPOLY bir 3D polyline çizer: her biri kendi Z değerine sahip noktalardan geçen düz parçalar, tek bir nesne olarak. Başlangıç noktasını, ardından her parça için bir bitiş noktası verin, ta ki Enter komutu bitirene kadar; yalnızca bir başlangıç noktası bile tek köşeli bir polyline olarak saklanır. Başlangıç noktasında Enter <Message id="invalidPoint" /> ile reddedilir: LINE'daki Continue seçeneği burada yoktur. Z ile yazılan bir nokta onu korur, `30,0,15`; Z'siz yazılan ya da tıklanan bir nokta çalışma düzleminin yükseltisinde durur, bir nesneye kenetlenen nokta ise nesnenin o noktadaki Z değerini alır. Noktalar geçerli UCS'de okunur.

<Command id="PLINE" /> ile çizilenden farklı olarak düzlemi, yayları, genişlikleri ve kalınlığı yoktur; çizgi tipi ne olursa olsun sürekli çizilir, çizgi tipini yine de saklar. Bütün polyline, <Command id="U" /> komutunun geri aldığı tek bir adımdır; Esc tuşu çizilmiş olanı korur. PEDIT onu daha kısa bir seçenek listesiyle düzenler, Spline curve seçeneği de ona yumuşak bir eğri oturtur.

## Options

### Close

İkinci parçadan itibaren: başlangıç noktasına geri bir parça çizer ve biter.

### Undo

Son köşeyi geri alır ve bir öncekinden devam eder. Hiç parça kalmadığında: <Message id="all3dSegmentsUndone" />.

## Missing

Eğri oturtulmuş bir 3D polyline, Özellikler paletinin Uydur/Yumuşat satırında Yok olarak görünür (AutoCAD buna İkinci derece ya da Kübik der) ve orada değiştirilemez. Tarama sınırı ya da ARRAYPATH'in yolu olamaz, paletin de Material satırı yoktur. Dinamik giriş başlangıç noktasını tek kutuda ister, Z'si ikinci virgülden sonra yazılır; AutoCAD ise X, Y ve Z alanları gösterir. Tutamaçların üzerine gelince açılan menüleri: Stretch, Add Vertex, Remove Vertex ve diğerleri.

## Questions

### AutoCAD'de 3DPOLY kısayolu nedir?

`3P`, ardından Enter veya Space. Tam adı da çalışır, AutoCAD'in her dilinde `_3DPOLY` de.

### PLINE ile 3DPOLY arasındaki fark nedir?

<Command id="PLINE" /> ile çizilen polyline tek bir düzlemde durur, yayları ve genişlikleri olabilir. Bir 3D polyline'ın yalnızca düz parçaları vardır, ama her köşesi farklı bir yükseklikte olabilir: bir boru hattı, bir yolun eksen çizgisi, bir kablo.

### Farklı yüksekliklerde 3D polyline nasıl çizilir?

Her noktayı Z'siyle yazın, `x,y,z`, ya da istediğiniz yükseklikteki nesnelere kenetlenin. Dinamik giriş açıkken ilkinden sonraki noktalar görecelidir: `60,0,15`, son noktadan X boyunca 60, yukarı doğru 15 gider.

### 3D polyline nasıl yumuşatılır?

Onu <Command id="PEDIT" /> ile düzenleyip Spline curve seçeneğini seçin: köşelerin çerçevelediği yumuşak bir eğri. Decurve onu yeniden düzleştirir.
