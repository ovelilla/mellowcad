---
title: "AutoCAD PEDIT komutu"
metaTitle: "AutoCAD PEDIT komutu (PE): polyline düzenleme"
description: "AutoCAD PEDIT (PE) komutu nasıl kullanılır: çizgileri polyline yapın, Join, Width, Fit ve Spline, Edit vertex, Multiple. Tarayıcıda ücretsiz deneyin."
figure: "Uç uca buluşan üç çizgi: PEDIT ilkini polyline'a dönüştürür, diğer ikisini ona birleştirir ve ona 2 genişlik verir."
sourceHash: "6c9660c15d8a"
---

PEDIT bir polyline'ı düzenler. `Select polyline or [Multiple]:` isteminde bir polyline seçin ya da komuttan önce seçin; bir polyline'a çift tıklamak da üzerinde PEDIT'i çalıştırır. Bunun yerine bir çizgi, yay ya da spline seçilirse <Message id="objectNotPolyline" /> der ve onu polyline'a dönüştürmek isteyip istemediğinizi sorar, varsayılan Yes: yeni polyline onun yerini ve özelliklerini alır. Ardından Enter komutu bitirene kadar tekrar tekrar bir seçenek sorar; her biri hemen uygulanır. 3D polyline daha kısa bir liste alır: genişlik, eğri uydurma ve çizgi tipi üretimi yoktur, spline seçeneği de <Keyword id="Spline curve" /> adını taşır. Esc yapılanı korur; düzenlemenin tamamı <Command id="U" /> ile geri alınan tek adımdır.

## Options

### Multiple

Birkaç polyline'ı aynı anda düzenler: onları seçin, aralarındaki çizgi, yay ve spline'ların dönüştürülüp dönüştürülmeyeceğini belirtin; ardından her seçenek hepsine uygulanır. Buradaki Join bir tolerans (fuzz) mesafesi ve bir <Keyword id="Jointype" /> sorar: <Keyword id="Extend" /> uç parçaları buluşacak şekilde budar ya da uzatır, <Keyword id="Add" /> boşluğu yeni bir parçayla kapatır, <Keyword id="Both" /> uzatabildiği yerde uzatır, uzatamadığı yerde parça ekler.

### Close

Polyline'ı son köşesinden ilk köşesine bir parçayla kapatır; son parça bir yaysa bu parça da yay olur. Kapalı bir polyline'da seçenek <Keyword id="Open" /> olur ve o parçayı kaldırır.

### Join

Polyline'ın uçlarına uç uca değen çizgileri, yayları ve açık polyline'ları ekler ve kaç parça eklediğini bildirir. Kapalı bir polyline'a ekleme yapılamaz: <Message id="cannotJoinClosedPolyline" />.

### Width

Tüm parçalar için tek bir genişlik: yazılır ya da iki noktayla ölçülür; 0 genişliği kaldırır.

### Edit vertex

İlk köşeye bir X koyar ve orada ne yapılacağını sorar: <Keyword id="Next" /> ve <Keyword id="Previous" /> X'i ileri ya da geri götürür, <Keyword id="Move" /> köşeyi taşır, <Keyword id="Insert" /> ondan sonra bir köşe ekler; <Keyword id="Break" /> ve <Keyword id="Straighten" /> köşeyi hatırlar, siz X'i başka bir köşeye götürürsünüz ve <Keyword id="Go" /> polyline'ı ikisinin arasında kırar ya da aradaki kısmı tek bir düz parça yapar; <Keyword id="Width" /> sonraki parçanın başlangıç ve bitiş genişliğini ayarlar, <Keyword id="Tangent" /> köşeye sonraki bir Fit için bir yön verir, <Keyword id="eXit" /> ise geri döner.

### Fit

AutoCAD'in eğri uydurmasının yerleştirdiği gibi, her köşeden geçen ve birleştikleri yerde teğet olan yaylardan düzgün bir eğri çizer. Köşeler yerinde kalır; onları düzenlemek eğrinin biçimini değiştirir.

### Spline

Polyline'a, köşelerinden geçmeyen ama köşelerinin çerçevelediği bir B-spline uydurur: SPLINETYPE değişkenine göre ikinci ya da üçüncü dereceden, SPLINESEGS değeri kadar ince. 3D polyline'da bu seçenek <Keyword id="Spline curve" /> olur. SPLINE komutunun Object seçeneği böyle bir polyline'ı gerçek bir spline'a dönüştürür.

### Decurve

Fit ya da Spline eğrisini kaldırır: köşeler arasında yeniden düz parçalar olur.

### Ltype gen

<Keyword id="ON" />, çizgi tipini tüm polyline boyunca tek bir desen olarak yayar; böylece kısa parçalı, kesik çizgili bir polyline'da da kesikler görünür; varsayılan <Keyword id="OFF" /> ise deseni her köşede yeniden başlatır.

### Reverse

Polyline'ın yönünü çevirir: köşeleri ters sıraya girer, yaylar ve genişlikler de onlarla birlikte.

### Undo

Bu çalıştırmadaki son seçeneği geri alır ve sormaya devam eder.

## Missing

PEDITACCEPT desteklenmez: bir çizgi, yay ya da spline seçildiğinde dönüştürmeden önce her zaman sorulur. PLINECONVERTMODE da yoktur: bir spline, AutoCAD'in oluşturduğundan çok daha fazla düz parçadan oluşan bir polyline'a dönüşür, hiçbir zaman yaylara değil. Eğri uydurulmuş bir polyline Özellikler paletinde, AutoCAD'deki 2D Polyline başlığı ve Uydur/Yumuşat satırı olmadan, sıradan bir polyline olarak görünür. Kümede yalnızca 3D polyline'lar varken Multiple 3D istemini sorar, AutoCAD ise 2D istemini sorar. <Keyword id="Multiple" /> çokgen mesh'leri (polygon mesh) düzenlemez.

## Questions

### AutoCAD'de PEDIT kısayolu nedir?

`PE`, ardından Enter ya da Space tuşu. Komutun tam adı da çalışır; `_PEDIT` ise AutoCAD'in her dil sürümünde çalışır. Bir polyline'a çift tıklamak da komutu çalıştırır.

### Çizgiler nasıl polyline'a birleştirilir?

PEDIT'i çalıştırın, çizgilerden birini seçin ve onu polyline'a dönüştürmek için Enter tuşuna basın; ardından <Keyword id="Join" /> seçeneğini seçin ve diğer çizgileri seçin: uç uca değenler tek bir polyline olur. <Command id="JOIN" /> aynısını tek adımda yapar.

### AutoCAD'de PEDIT neden çalışmıyor?

PEDIT polyline'ları düzenler ve çizgileri, yayları, spline'ları dönüştürmeyi önerir; başka her şey, yazı, çember ya da blok reddedilir ve yeniden sorulur. Kilitli bir katmandaki nesne için <Message id="objectOnLockedLayer" /> der. Join yalnızca uçları polyline'ın uçlarıyla tam olarak çakışan nesneleri ekler: aralıklar için <Keyword id="Multiple" /> ve bir tolerans mesafesi kullanın.

### Polyline genişliği nasıl değiştirilir?

<Keyword id="Width" /> seçeneğini seçin ve genişliği yazın: tüm parçalar bu genişliği alır. Tek bir parça için <Keyword id="Edit vertex" /> kullanın, X'i parçanın başladığı köşeye götürün ve oradaki <Keyword id="Width" /> seçeneğini seçin.

### Polyline nasıl eğri yapılır?

<Keyword id="Fit" /> her köşeden yaylar geçirir; <Keyword id="Spline" /> köşelerinin çerçevelediği daha yumuşak bir eğri yapar. <Keyword id="Decurve" /> onu yeniden düzleştirir.
