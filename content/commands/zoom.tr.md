---
title: "AutoCAD ZOOM komutu"
metaTitle: "AutoCAD ZOOM komutu (Z): Extents, Window ve All"
description: "AutoCAD ZOOM komutu (Z) nasıl kullanılır: Extents, Window, Previous, nX ile Scale, Object ve All, fare tekerleği, komut içinde ZOOM. Ücretsiz deneyin."
figure: "Köşesine yakın küçük bir deliği olan plaka: ZOOM Extents, ardından deliğin çevresinde bir pencere; delik görünümü doldurur."
sourceHash: "cd72af4956e4"
---

ZOOM görünümü büyütür ya da küçültür; çizimdeki hiçbir şey kıpırdamaz ya da boyut değiştirmez. İlk istemi bir pencere başlatan bir köşe, bir ölçek faktörü ya da bir seçenek kabul eder. Kesme işaretiyle `'ZOOM` ya da `'Z` olarak yazıldığında başka bir komutun içinde çalışır ve o komut ardından devam eder. Fare tekerleği imlecin çevresinde yakınlaştırır ve uzaklaştırır; tekerlek düğmesine çift tıklamak ZOOM Extents'tir. Her ZOOM bir geri alma adımıdır, art arda olanlar tek adımdır; böylece <Command id="U" /> görünümü de geri alır.

## Options

### All

<Keyword id="Extents" /> gibi, çizilen her şeyi çerçeveler.

### Extents

Çizilen her şeyi pencerenin izin verdiği kadar büyük çerçeveler. Hiçbir şey çizilmemişken <Message id="regeneratingModel" /> der; başka bir komutun içinde yazıldığında da AutoCAD'deki gibi <Message id="requiresRegen" /> ile reddeder.

### Previous

Bir önceki görünüme döner, 20 görünüme kadar geriye. Hiç kalmadığında: <Message id="noPreviousView" />.

### Scale

Bir faktör: `2X` geçerli görünümün iki katı yakına, `0.5X` yarısı kadar yakına yakınlaştırır; X'siz `2` ise ZOOM All görünümünün iki katı ölçek verir. Kâğıt alanı faktörü olan `nXP`, `nX` olarak okunur: burada yalnızca model alanı vardır. İlk istemde yazılan bir faktör, seçeneği seçmeden aynısını yapar.

### Window

Seçilen ya da sürüklenen iki köşe o dikdörtgeni çerçeveler. İlk istemde seçilen bir köşe de aynısını yapar.

### Object

Seçtiğiniz nesneleri ya da ZOOM'dan önce seçilmiş olanları çerçeveler.

## Missing

Realtime: ilk istemde Enter ZOOM'u bitirir; AutoCAD ise fareyle yakınlaştırmaya başlar; burada bunu tekerlek yapar. Dynamic, Center ve gizli Left ile Vmax.

## Questions

### AutoCAD'de ZOOM kısayolu nedir?

`Z`, ardından Enter ya da Space tuşu. Tam adı da çalışır, AutoCAD'in her dilinde de `_ZOOM`. `Z` ardından `E`, ZOOM Extents'tir.

### Çizimin tamamı ekrana nasıl sığdırılır?

<Keyword id="Extents" />: `Z`, Enter, `E`, Enter yazın. Ya da fare tekerleği düğmesine çift tıklayın.

### AutoCAD'de ZOOM XP ne anlama gelir?

`nXP` bir layout görüntü penceresini kâğıt alanına göre bir ölçeğe yakınlaştırır: `1/50XP` modeli paftada 1:50 gösterir. MellowCAD'de layout olmadığı için `XP`, `X` olarak okunur.

### AutoCAD'de bir nesneye nasıl yakınlaştırılır?

<Keyword id="Object" /> seçeneğini seçip nesneyi seçin ya da önce nesneyi seçip sonra ZOOM Object çalıştırın: görünüm onu çerçeveler.

### Önceki görünüme nasıl dönülür?

<Keyword id="Previous" />; daha önceki görünümler için 20'ye kadar tekrar tekrar.
