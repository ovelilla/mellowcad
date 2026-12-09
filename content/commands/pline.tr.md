---
title: "AutoCAD PLINE komutu"
metaTitle: "AutoCAD PLINE komutu (PL): polyline çizimi"
description: "AutoCAD PLINE (PL) komutu nasıl kullanılır: tek polyline'da çizgiler ve yaylar, Width ve Halfwidth, Length, Close ve Undo. Tarayıcıda ücretsiz deneyin."
figure: "Bir çizgi, teğet bir yay ve geri dönen bir çizgi, ardından 10 genişlikte başlayıp 0'a daralan bir ok başı: tek bir polyline."
sourceHash: "216b83656483"
---

PLINE bir polyline çizer: uç uca birleşmiş, her birinin bir genişliği olan düz parçalardan ve yaylardan oluşan tek bir nesne. Başlangıç noktasından sonra geçerli genişliği bildirir; ardından Enter ya da <Keyword id="Close" /> komutu bitirene kadar her nokta bir parça ekler. AutoCAD'de olduğu gibi çizgilerle başlar: <Keyword id="Arc" /> yay moduna geçer, her yay bir önceki parçaya teğettir; <Keyword id="Line" /> yeniden çizgilere döner. Başlangıç noktasında Enter, son çizilen çizginin, yayın ya da polyline'ın ucundan devam eder.

## Options

### Arc

Yay modu: her uç nokta, son parçaya teğet bir yay çizer; ilk parçaysa son çizilen çizgi, yay ya da polyline'ın bittiği yönde çıkar. Yönünü değiştirmek için Ctrl tuşunu basılı tutun. Aşağıdaki seçenekler sonraki yayın biçimini belirler.

### Close

Bir parça çizildikten sonra listelenir: polyline'ı başlangıcına kapatır ve komutu bitirir; yay modunda bunu teğet bir yayla yapar.

### Halfwidth

<Keyword id="Width" /> gibidir, ancak her genişlik parçanın ortasından kenarına kadar ölçülür.

### Length

Polyline'ın gittiği yönde, verdiğiniz uzunlukta bir çizgi: son parça boyunca ya da son yaya teğet. Negatif uzunluk geriye gider.

### Undo

Son parçayı geri alır ve bir önceki parçanın modunda devam eder. Hiç parça kalmadığında <Message id="allSegmentsUndone" /> der

### Width

Önce başlangıç genişliği, sonra bitiş genişliği; her biri yazılır ya da son köşeden tıklanarak verilir: 10'dan 0'a, bir ok başı gibi sivri bir uca daralır. Bitiş genişliği sonraki parçalara ve PLINEWID olarak sonraki PLINE'a geçer.

### Angle

Yay modu: yayın merkez açısı, ardından uç noktası, merkezi ya da yarıçapı.

### Center

Yay modu: yayın merkezi, ardından uç noktası, merkez açısı ya da kirişinin uzunluğu.

### Direction

Yay modu: teğet yerine yayın son köşeden çıkış yönü, ardından uç noktası.

### Line

Yay modu: yeniden düz parçalara döner.

### Radius

Yay modu: yayın yarıçapı, ardından uç noktası ya da merkez açısı. Negatif yarıçap büyük yayı çizer.

### Second pt

Yay modu: yayın geçtiği bir nokta, ardından uç noktası: üç noktadan geçen bir yay.

## Missing

PLINEGEN desteklenmez: yeni bir polyline çizgi tipini, PLINEGEN 0'daki gibi parça parça yerleştirir (PEDIT'in Ltype gen seçeneği bunu tek bir polyline için açar). Geniş bir parçadaki kesik çizgi tipi dolu çizilir. Geniş bir parçanın önizlemesi daha soluk bir tonda çizilmez; yay istemi de AutoCAD'in iki satıra böldüğü yerde tek satırda yazılır.

## Questions

### AutoCAD'de PLINE kısayolu nedir?

`PL`, ardından Enter ya da Space tuşu. Komutun tam adı da çalışır; `_PLINE` ise AutoCAD'in her dil sürümünde çalışır.

### Eğri bir polyline nasıl çizilir?

<Keyword id="Arc" /> seçin: bundan sonra, <Keyword id="Line" /> seçilene kadar her nokta bir önceki parçaya teğet bir yayı bitirir. Önceden çizilmiş bir polyline'ı köşelerinden geçecek şekilde yumuşatmak için <Command id="PEDIT" /> komutunu ve onun <Keyword command="PEDIT" id="Fit" /> ya da <Keyword command="PEDIT" id="Spline" /> seçeneğini kullanın.

### Polyline neden kalın çiziliyor?

Önceki bir PLINE'da verilen genişlik saklanır ve sonraki polyline, başlangıç noktasından sonraki satırın bildirdiği gibi bu genişlikle başlar. Yeniden ince çizmek için <Keyword id="Width" /> seçip iki kez 0 verin. <Command id="FILL" /> kapalıyken geniş polyline'lar yalnızca dış hatlarıyla görünür.

### Çizgiler polyline'a nasıl dönüştürülür?

<Command id="JOIN" /> komutunu çalıştırın ve uç uca değen çizgileri, yayları ve polyline'ları seçin: her zincir tek bir polyline olur. Ya da bir çizgi üzerinde <Command id="PEDIT" /> çalıştırın, onu polyline'a dönüştürmek için <Keyword command="PEDIT" id="Yes" /> yanıtını verin ve geri kalanları <Keyword command="PEDIT" id="Join" /> ile ekleyin.

### Polyline'ın alanı ya da uzunluğu nasıl bulunur?

<Command id="AREA" /> komutunu çalıştırın, <Keyword command="AREA" id="Object" /> için Enter tuşuna basın ve polyline'ı seçin: kapalı bir polyline alanını ve çevresini, açık bir polyline ise uzunluğunu bildirir.
