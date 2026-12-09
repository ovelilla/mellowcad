---
title: "AutoCAD COLOR komutu"
metaTitle: "AutoCAD COLOR komutu (COL): nesne rengi, ByLayer"
description: "AutoCAD COLOR (COL) yeni nesnelerin rengini nasıl ayarlar: ByLayer, adı ya da numarasıyla indeks rengi veya RGB ile gerçek renk. Ücretsiz deneyin."
figure: "ByLayer çizilmiş bir plaka, deliği kırmızı, iç çapı 0,128,255 gerçek renginde; ardından COLOR yeniden ByLayer yapılır."
sourceHash: "8f98a2a79cf5"
---

COLOR (renk), yeni nesnelerin hangi renkle çizileceğini ayarlar. AutoCAD'de Select Color iletişim kutusunu açar; MellowCAD'de bu henüz yoktur, bu yüzden COLOR, AutoCAD'de de bulunan komut satırı biçimini, <Command id="-COLOR" /> komutunu çalıştırır. Varsayılan nesne rengini sorar ve geçerli olanı önerir; yeni bir çizimde bu `BYLAYER`'dır. ByLayer, her nesnenin katmanının rengini alması demektir; onun yerine seçilen bir renk ise nesnenin kendi rengidir. 1 ile 255 arasında bir indeks renginin numarasını ya da ilk yedisinden birinin adını yazın veya <Keyword id="Truecolor" /> seçin. Enter geçerli rengi korur; değişiklik, <Command id="U" /> komutunun geri aldığı bir adımdır.

Okuyamadığı bir sözcük <Message id="colorRequired" />, 0, negatif bir sayı ya da 255'ten büyük bir sayı <Message id="invalidColorNumber" /> der; ardından yeniden sorar. Bir komutun içinde kesme işaretiyle `'COLOR` yazıldığında, ondan sonra çizilen her nesne yeni rengi alır: bir <Command id="LINE" /> komutunun her parçası, başladığı anda geçerli olan rengi alır. COLOR yalnızca bundan sonra çizilecekleri ayarlar; daha önce çizilmiş nesneleri Özellikler paleti ya da şeritteki renk listesi (Giriş › Özellikler) değiştirir.

## Options

### Truecolor

Bir rengi, boşluksuz virgüllerle ayrılmış, 0 ile 255 arasında üç değer olarak sorar (kırmızı, yeşil ve mavi): `0,128,255` orta tonda bir mavidir. Bir indeks renginin aynı RGB'ye sahip olduğu yerde bile gerçek renk olarak kalır: `255,0,0`'dan sonra COLOR kırmızıyı değil, `255,0,0`'ı önerir.

### BYLAYER

Yeni nesneler, başlangıçta olduğu gibi, katmanlarının rengini alır.

### RED

İndeks rengi 1, `1` olarak da yazılır.

### YELLOW

İndeks rengi 2, `2` olarak da yazılır.

### GREEN

İndeks rengi 3, `3` olarak da yazılır.

### CYAN

İndeks rengi 4, `4` olarak da yazılır.

### BLUE

İndeks rengi 5, `5` olarak da yazılır.

### MAGENTA

İndeks rengi 6, `6` olarak da yazılır.

### WHITE

İndeks rengi 7, `7` olarak da yazılır: koyu bir arka planda beyaz, açık bir arka planda siyah.

## Missing

Select Color iletişim kutusu, Color Books ve HSL biçimi. ByBlock. Saydamlık (CETRANSPARENCY) ve tür başına varsayılanlar HPCOLOR, HPLAYER, DIMLAYER ve TEXTLAYER.

## Questions

### AutoCAD'de COLOR kısayolu nedir?

`COL`, ardından Enter veya Space; `COLOUR` de olur. Tam adı da çalışır, AutoCAD'in her dilinde `_COLOR` de.

### AutoCAD'de bir nesnenin rengi nasıl değiştirilir?

Nesneyi seçin ve rengi şeritteki renk listesinden (Giriş › Özellikler) ya da Özellikler paletinin Renk satırından seçin: tek adımda değişir. Ya da başka bir nesnenin rengini <Command id="MATCHPROP" /> ile kopyalayın. COLOR yalnızca ondan sonra çizilen nesnelerin rengini ayarlar.

### AutoCAD'de ByLayer ne demek?

Nesnenin katmanının rengini alması demektir; böylece Katman özellikleri yöneticisinde katmanın rengini değiştirmek, o katmandaki her ByLayer nesneyi değiştirir. Varsayılandır ve bir çizimin renklerini katmanlara göre düzenli tutar: <Command id="LAYER" />.

### AutoCAD'de RGB renkler nasıl kullanılır?

<Keyword id="Truecolor" /> seçin ve üç değeri virgülle ayırarak yazın, örneğin `0,128,255`.
