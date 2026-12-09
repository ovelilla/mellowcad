---
title: "AutoCAD INSERT komutu"
metaTitle: "AutoCAD INSERT komutu (I): blok nasıl eklenir"
description: "AutoCAD INSERT (I) ile blok nasıl eklenir: Bloklar paleti ya da komut satırında ölçek, dönüş açısı ve özniteliklerle -INSERT. Tarayıcıda ücretsiz deneyin."
figure: "Blok yapılan bir sandalye, bir masaya iki kez ekleniyor: biri noktasından sonra 180 döndürülerek, diğeri noktadan önce Rotate ile 90 döndürülerek."
sourceHash: "ea41fdd8000f"
---

INSERT (ekle) çizimde tanımlı bir bloğu referans olarak yerleştirir: <Command id="BLOCK" /> komutunun oluşturduğu tek tanımdan çizilen, kendi noktası, ölçeği ve dönüş açısı olan bir kopya daha. AutoCAD 2027'nin INSERT komutu gibi, çizimin bloklarını gösteren Bloklar paletini açar: birine tıklayın, komut satırı ekleme noktasını ister ve blok imlecin altında sürüklenir; ölçeği ve dönüş açısı paletin Seçenekler bölümündedir ve orada bunların sorulması da sağlanabilir. Palet açık kalır; böylece bloklar ardı ardına, her biri için tek tıklamayla eklenir.

<Command id="-INSERT" /> her şeyi komut satırında sorar: bloğun adı (Enter önerileni alır: son eklenen blok, yoksa son tanımlanan), ekleme noktası, ardından X ölçek faktörü, Y ölçek faktörü (Enter X'inkini alır) ve dönüş açısı. Negatif bir faktör bloğu yansıtır, eşit olmayan faktörler onu uzatır: içindeki bir çember elips olarak çizilir. Öznitelikleri olan bir blok ardından her değeri kendi istemiyle, varsayılanını önererek sorar. Bloğun 0 katmanındaki nesneleri referansın katmanını alır, diğerleri kendi katmanlarını korur. Her ekleme, Geri al ile geri alınan bir adımdır.

## Options

### ?

Blok adı isteminde: <Command id="BLOCK" /> komutunun yaptığı gibi çizimdeki blokları listeler ve sona erer.

### Scale

Ekleme noktası isteminde: her iki eksen için tek bir faktör ister, ardından noktayı yeniden sorar; blok bu boyutta sürüklenir. Noktadan sonra X ve Y faktörleri sorulmaz.

### Rotate

Ekleme noktası isteminde: açıyı yazılarak ya da iki nokta arasında ister, ardından noktayı yeniden sorar; blok döndürülmüş olarak sürüklenir. Noktadan sonra dönüş açısı sorulmaz.

## Missing

Başka bir çizim dosyasını ekleme: yalnızca çizimde tanımlı bloklar eklenebilir, çizimde bulunmayan bir ad reddedilir. Ekleme noktasında Basepoint, X, Y, Z, Explode ve Repeat; X ölçeğinde Corner ve XYZ, ve karşı köşe için seçilen bir nokta. Eşit olmayan X ve Y faktörlerinde bir yazı ya da öznitelik uzatılmak yerine X'in boyutunda çizilir, bir polyline yayı da yay olarak kalır; negatif X bir yazıyı ters yazmaz. ATTDIA 1, ekleme sırasında Edit Attributes iletişim kutusu ve ATTREQ 0. Özellikler paletindeki Açıklayıcı, Blok birimi ve Birim faktörü. ByBlock: bir bloğun içindeki nesne, AutoCAD'de ByBlock çizilmiş bir nesnenin yaptığı gibi referansın kendi rengini, çizgi tipini ya da çizgi kalınlığını alamaz.

## Questions

### AutoCAD'de INSERT kısayolu nedir?

`I`, ardından Enter ya da Space tuşu: AutoCAD 2027'deki gibi Bloklar paletini açar. `-I` ise komut satırında soran <Command id="-INSERT" /> komutudur. `_INSERT` AutoCAD hangi dilde olursa olsun çalışır.

### Komut satırından blok nasıl eklenir?

`-I` ve bloğun adını yazın, ardından ekleme noktasını seçin ve ölçeği ile dönüş açısını yanıtlayın; Enter her varsayılanı korur. Ad isteminde <Keyword id="?" /> mevcut blokları listeler.

### Blok farklı bir ölçekte nasıl eklenir?

Ekleme noktasından sonra X ölçek faktörünü yazın ve ikisini eşit tutmak için Y faktöründe Enter tuşuna basın; ya da noktadan önce <Keyword id="Scale" /> seçeneğini seçip her ikisi için tek bir faktör yazın. Negatif bir faktör bloğu aynalar. Bloklar paletinde faktörü Seçenekler'deki X ve Y alanlarına yazın ya da noktadan sonra sorulması için Ölçek kutusunu işaretleyin.

### Başka bir çizimden blok nasıl eklenir?

Dosyasından eklenemez: INSERT yalnızca çizimde tanımlı blokları yerleştirir. Bunun yerine bloğun bir referansını kopyalayın (Ctrl+C), bloğu istediğiniz çizimi açın ve yapıştırın (Ctrl+V): blok da referansla birlikte gelir; ancak o çizimde aynı adda bir blok zaten varsa, o çizimdeki tanım korunur.
