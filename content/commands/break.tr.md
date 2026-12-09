---
title: "AutoCAD BREAK komutu"
metaTitle: "AutoCAD BREAK komutu (BR): kırma"
description: "AutoCAD BREAK (BR) nasıl kullanılır, istem istem: seçim noktası ilk noktadır, sonra ikincisi ya da First point; bir noktada kırma. Ücretsiz deneyin."
figure: "First point ile verilen iki nokta arasından kırılan bir çizgi ve seçildiği yerden saat yönünün tersine ikinci bir noktaya kadar kırılan bir çember."
sourceHash: "f351112ef2fc"
---

BREAK (kır) bir nesneden bir boşluk çıkarır ya da onu ikiye ayırır. Nesneyi seçin: AutoCAD'de olduğu gibi, onu seçtiğiniz nokta ilk kırma noktasıdır; bu yüzden sonraki istem yalnızca ikincisini sorar ve ikisi arasındaki parça silinir. Bir çizgi, yay, açık polyline, elips yayı ya da spline noktalar arasındaki parçayı kaybeder ve iki nesne olur; bir çember ya da elips ilk noktadan ikinciye saat yönünün tersine giden parçayı, kapalı bir polyline ise köşelerinin sırasına göre aralarında kalan parçayı kaybeder: her biri tek bir açık nesne olur. Nesnenin dışındaki bir nokta nesnenin en yakın noktasında alınır, bir ucun ötesindeki nokta da o uca kadar keser. İkinci noktayı verirken BREAK'in koruyacağı parça nesnenin üzerinde gösterilir. Kırma, Geri al ile geri alınan tek bir adımdır.

## Options

### First point

İkinci kırma noktasında: nesneyi seçtiğiniz yer boşluğun başladığı yer değilse, ilk kırma noktasını yeniden, ardından ikincisini verin.

## Missing

AutoCAD'in kırdığı ama MellowCAD'in bulamadığı, UCS'ye paralel durmayan bir yay, çember ya da elips. <Command id="MIRROR" /> ile ters çevrilmiş, AutoCAD'in ters yönde kırdığı tam bir elips.

## Questions

### AutoCAD'de BREAK kısayolu nedir?

`BR`, ardından Enter veya Space. Tam adı da çalışır, AutoCAD'in her dilinde `_BREAK` de.

### Çizgi bir noktadan nasıl kırılır?

<Command id="BREAKATPOINT" /> komutunu çalıştırın, çizgiyi seçin ve noktayı verin: çizgi orada birleşen iki çizgi olur. BREAK'te aynısı için ikinci kırma noktasında `@` yazın.

### Çizgi iki nokta arasından nasıl kırılır?

Çizgiyi seçin, <Keyword id="First point" /> seçin, ardından birinci ve ikinci noktayı verin: aralarındaki parça silinir. Ya da çizgiyi ilk noktadan seçin ve yalnızca ikincisini verin.

### Blok ya da yazı neden kırılamıyor?

BREAK çizgileri, yayları, çemberleri, polyline'ları, elipsleri ve spline'ları kırar. Bir blok referansı <Message id="cannotBreakBlock" />, bir yazı, ölçü ya da tarama da <Message id="objectCannotBeBroken" /> der; parçalarını kırmak için bloğu önce <Command id="EXPLODE" /> ile patlatın.

### BREAK çemberi hangi yönde keser?

AutoCAD'de olduğu gibi, ilk noktadan ikinciye saat yönünün tersine. Diğer parçayı korumak için noktaları ters sırayla verin.
