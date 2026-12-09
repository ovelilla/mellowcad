---
title: "AutoCAD SPLINEDIT komutu"
metaTitle: "AutoCAD SPLINEDIT komutu (SPE): spline düzenleme"
description: "AutoCAD SPLINEDIT komutu (SPE) nasıl kullanılır: Close, Join, Fit data, Edit vertex, convert to Polyline ve Reverse. Tarayıcıda ücretsiz deneyin."
figure: "Beş uydurma noktasından geçen, SPLINEDIT ile kapatılmış bir spline: hepsinden geçen düzgün bir halka."
sourceHash: "bedcaab2fac3"
---

SPLINEDIT bir spline'ı düzenler. `Select spline:` isteminde bir spline seçin ya da komuttan önce seçin; bir spline'a çift tıklamak da onun üzerinde SPLINEDIT'i çalıştırır. Başka bir nesne <Message id="objectNotSpline" /> der ve yeniden sorar; PEDIT'in Spline seçeneğiyle eğriye uydurulmuş bir polyline ise hiçbir şey söylenmeden aynı eğrinin spline'ına dönüştürülür. Ardından <Keyword id="eXit" /> ya da Enter'a kadar tekrar tekrar bir seçenek sorar ve her birini hemen uygular. Spline uydurma noktalarının tutamaçlarını, kontrol köşelerini düzenlerken de kontrol köşelerini ve çerçevesini gösterir. Düzenlemenin tamamı <Command id="U" /> ile geri alınan tek bir adımdır. Yazılan `'ZOOM` her isteminde çalışır.

## Options

### Close

Spline'ı düzgünce kapatır: fit spline'ı uydurma noktalarından, CV spline'ı kontrol köşeleri üzerinden. Kapalı bir spline'da seçenek <Keyword id="Open" /> olur ve Join sunulmaz.

### Join

Uçlarına değen açık eğrileri, JOIN'in spline kurallarıyla birleştirir ve kaç tanesini birleştirdiğini söyler.

### Fit data

Spline'ın geçtiği noktaları düzenler. Hiç uydurma noktası olmayan bir CV spline'a önce eğrisi üzerinde uydurma noktaları verilir. Seçenekleri: <Keyword id="Add" /> bir uydurma noktası seçer ve ondan sonra tekrar tekrar yenilerini ekler (açık bir spline'ın ilk noktasında <Keyword id="After" /> ya da <Keyword id="Before" />); <Keyword id="Delete" /> uydurma noktalarını iki taneye, kapalı spline'da üç taneye kadar kaldırır (<Message id="cannotDeleteBeyond" />); <Keyword id="Move" /> uydurma noktaları arasında <Keyword id="Next" /> ve <Keyword id="Previous" /> ile ya da <Keyword id="Select point" /> ile ilerler ve geçerli noktayı verdiğiniz noktaya taşır; <Keyword id="Purge" /> fit verisini atar ve geriye bir CV spline bırakır; <Keyword id="Tangents" /> başlangıç ve bitiş doğrultularını ya da <Keyword id="System default" /> değerini ayarlar; <Keyword id="Close" /> ve <Keyword id="eXit" /> ilk istemdeki gibidir. Uydurma noktası olmayan bir seçim <Message id="notAFitPoint" /> der.

### Edit vertex

Kontrol köşelerini düzenler; fit spline ilk düzenlemede fit verisini kaybeder. <Keyword id="Add" /> spline üzerinde gösterdiğiniz noktaya bir kontrol köşesi koyar; <Keyword id="Delete" /> birini kaldırır, iki taneye, kapalı spline'da üç taneye kadar; <Keyword id="Elevate order" /> mertebeyi 26'ya kadar yükseltir, hiçbir zaman düşürmez; <Keyword id="Move" /> kontrol köşelerini, Fit data'nın Move'u gibi ilerleyerek taşır; <Keyword id="Weight" /> <Message id="splineMadeRational" /> sonrasında bir kontrol köşesinin ağırlığını ayarlar, böylece eğri ona daha çok yaklaşır ya da ondan uzaklaşır. Kontrol köşesi olmayan bir seçim <Message id="notAControlVertex" /> der.

### convert to Polyline

0 ile 99 arasında, varsayılanı 10 olan bir hassasiyet sorar ve spline'ı düz parçalardan oluşan bir polyline ile değiştirir; hassasiyet yükseldikçe parça sayısı artar. Spline XY düzlemine paralel, düz durmuyorsa 3D bir polyline olur. Komutu bitirir. Hassasiyet oturum boyunca korunur ve PEDIT'in dönüştürmesi de onu kullanır.

### Reverse

Spline'ı ters çevirir, ilk noktası son olur: <Message id="splineReversed" />.

### Undo

Son seçeneği geri alır; bütün bir Fit data ya da Edit vertex'i tek seferde. Geri alınacak bir şey kalmadığında: <Message id="commandCompletelyUndone" />.

### eXit

Enter gibi komutu bitirir.

## Missing

Bir uydurma noktasına ya da kontrol köşesine keskin köşe koyan Kink; spline'ı bir tolerans içinde yeniden uyduran toLerance; kapalı spline'ın Tangents'ı. convert to Polyline, bir fit spline'dan AutoCAD'den çok daha fazla köşe noktası üretir, hiçbir zaman yay üretmez ve spline'ı her zaman değiştirir. `Select spline:` isteminde Group. Noktalar arasında ilerlerken AutoCAD'in geçerli noktaya çizdiği `+`.

## Questions

### AutoCAD'de SPLINEDIT kısayolu nedir?

`SPE`, ardından Enter ya da Space tuşu. Tam adı da çalışır, AutoCAD'in her dilinde de `_SPLINEDIT`. Bir spline'a çift tıklamak da komutu çalıştırır.

### Spline polyline'a nasıl dönüştürülür?

SPLINEDIT'i çalıştırın, spline'ı seçin ve <Keyword id="convert to Polyline" /> seçeneğini seçin; 10 hassasiyet düzgün bir polyline verir. Bir spline üzerinde <Command id="PEDIT" /> de onu dönüştürmeyi önerir.

### Spline'a nasıl nokta eklenir ya da noktası taşınır?

Geçtiği noktalar üzerinde çalışmak için <Keyword id="Fit data" />, ardından <Keyword id="Add" /> ya da <Keyword id="Move" /> seçeneğini seçin. Onu çerçeveleyen kontrol köşeleri üzerinde çalışmak için <Keyword id="Edit vertex" /> seçeneğini seçin.

### Spline nasıl kapatılır?

<Keyword id="Close" /> seçeneğini seçin: kendisiyle buluştuğu yerde köşe olmadan düzgünce kapanır. <Keyword id="Open" /> onu yeniden açar.

### İki spline nasıl birleştirilir?

<Keyword id="Join" /> seçeneğini seçin ve ucu bu spline'ın ucuna değen spline'ı seçin ya da <Command id="JOIN" /> kullanın.
