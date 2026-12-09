---
title: "AutoCAD MOVE komutu"
metaTitle: "AutoCAD MOVE komutu (M): nasıl kullanılır"
description: "AutoCAD MOVE (M) komutu nasıl kullanılır: nesneleri seçin, temel nokta ve ikinci nokta ya da X,Y,Z yer değiştirmesi verin. Tarayıcıda ücretsiz deneyin."
figure: "Bir çember 50 sağa taşınmış: tıklanmış, merkezi temel nokta, ikinci nokta yazılmış."
sourceHash: "753ca38448bf"
---

MOVE (taşı) komutu seçtiğiniz nesneleri bir yerden başka bir yere götürür: nesneleri seçin, bir temel nokta, ardından ikinci bir nokta verin; nesneler birinci noktadan ikinciye olan mesafe ve yön kadar taşınır. Başka hiçbir özellikleri değişmez. AutoCAD'de olduğu gibi, komuttan önce seçilmiş nesneler taşınacak nesnelerdir; bir nokta tıklanabilir, kenetlenebilir ya da yazılabilir; ikinci noktayı seçerken seçim kümesi, temel noktadan gelen bir çizgiyle birlikte imleci izler. Taşıma tek adımdır ve Geri al ile geri alınır.

## Options

### Displacement

Temel nokta isteminde seçilir ya da orada varsayılanı olan Enter ile: taşımayı bir vektör olarak sorar; `10,5`, X boyunca 10 ve Y boyunca 5 taşır; varsayılan değer, MOVE'un o çizimde son kullandığıdır. İkinci nokta isteminde Enter aynısını temel noktayla yapar: temel noktanın koordinatları taşıma miktarı olur.

## Missing

Nesne isteminde AutoCAD'in iki seçim modu, Group ve Multiple, yoktur; bir katının yüzeylerini, kenarlarını ya da köşelerini Ctrl ile seçerek biçimini değiştirmek de mümkün değildir. Seçim kümesi imleci izlerken her nesnenin rengini taşır ama çizgi tipini ya da çizgi kalınlığını taşımaz; bir blok referansının tüm nesneleri de referansın rengiyle görünür.

## Questions

### AutoCAD'de MOVE kısayolu nedir?

`M`, ardından Enter ya da Space tuşu. Komutun tam adı da çalışır; `_MOVE` ise AutoCAD'in her dil sürümünde çalışır.

### Nesne belirli bir mesafe kadar nasıl taşınır?

Temel noktayı verin, ardından taşımayı ikinci nokta olarak yazın: `50,0`, X boyunca 50 taşır. Dinamik giriş açıkken (başlangıçta açıktır) ilk noktadan sonraki nokta ona göre görecelidir; bu yüzden komut geçmişi onu `@50,0` diye yazar. Ya da Ortho modu ya da Kutupsal izleme ile imleci gidilecek yöne doğrultun ve yalnızca mesafeyi yazın.

### 3D'de nesneler yukarı nasıl taşınır?

Taşımaya bir Z değeri verin: ikinci nokta olarak ya da <Keyword id="Displacement" /> olarak `0,0,5`, kümeyi 5 yukarı kaldırır. Z'siz yazılan bir nokta geçerli yükseltide (elevation) kalır.

### MOVE ile STRETCH arasındaki fark nedir?

MOVE nesneleri bütün olarak taşır. <Command id="STRETCH" /> ise yalnızca kesen pencerenin içinde kalan uçları ve köşeleri taşır, ait oldukları nesneleri de sündürür.
