---
title: "AutoCAD BLOCK komutu"
metaTitle: "AutoCAD BLOCK komutu (B): blok nasıl oluşturulur"
description: "AutoCAD BLOCK (B) komutuyla blok oluşturma, istem istem: ad, temel nokta ve nesneler; bloğu yeniden tanımlama, öznitelikler. Tarayıcıda ücretsiz deneyin."
figure: "Bir sandalye, bir dikdörtgen ve bir çizgi, B1 bloğu yapılır: adı, ön kenarının ortasında bir temel nokta, iki nesne de seçilir."
sourceHash: "ca24f209008c"
---

BLOCK, bir nesne grubunu çizimde bir ad altında saklar; böylece <Command id="INSERT" /> onu istediğiniz kadar yeniden yerleştirebilir, her kopya o tek tanıma bir referanstır. Önce bir ad, ardından ekleme temel noktasını (her referansın yerleştirildiği nokta), sonra nesneleri sorar. Enter seçimi bitirir ve bloğu tanımlar; seçtiğiniz nesneler bulundukları yerde ona bir referans olur. Bütün komut, Geri al ile geri alınan tek bir adımdır.

AutoCAD'in BLOCK komutu, MellowCAD'de bulunmayan Block Definition iletişim kutusunu açar: burada BLOCK, AutoCAD'in konsolunda olduğu gibi, <Command id="-BLOCK" /> komutunun sorduklarını komut satırında sorar. Bir ad boşluk içerebilir ve en fazla 255 karakter olabilir, ama `< > / \ " : ; ? * | , =` karakterlerinden hiçbirini ve ters tırnak içeremez: yalnızca Enter ya da böyle bir ad <Message id="invalidNewBlockName" /> der ve yeniden sorar. Çizimde zaten bulunan bir ad, büyük-küçük harf fark etmeksizin, o bloğun yeniden tanımlanıp tanımlanmayacağını sorar: <Keyword id="Yes" /> ya da <Keyword id="No" /> (varsayılan; komutu bitirir).

## Options

### ?

Çizimdeki blokları listeler: hangilerinin listeleneceğini sorar (varsayılan olarak hepsi için `*` ya da joker karakterli bir ad), eşleşen adları ve her türün sayısını yazar, sonra biter. Bir çoğaltmanınki gibi anonim bloklar sayılır, adları hiç yazılmaz.

## Missing

AutoCAD'in Block Definition iletişim kutusu: BLOCK komut satırında sorar. Temel noktada Annotative ve Mode seçenekleri (Retain, Delete): nesneler her zaman bir referansa dönüştürülür. Öznitelik değerleri kutusunu atlayan ATTREQ 0 ile ATTSYNC, ATTREDEF, BATTMAN ve BATTORDER: yeniden tanımlanan bir blok, AutoCAD'de olduğu gibi, referanslarının özniteliklerini olduğu gibi bırakır. ByBlock: bir bloğun içindeki nesne, AutoCAD'de ByBlock çizilmiş bir nesnenin yaptığı gibi referansın kendi rengini, çizgi tipini ya da çizgi kalınlığını alamaz. Döndürülmüş bir UCS'de AutoCAD 2027 dönüştürdüğü nesneleri taşır; burada bilerek bulundukları yerde kalırlar.

## Questions

### AutoCAD'de BLOCK kısayolu nedir?

`B`, ardından Enter veya Space. AutoCAD'de Block Definition iletişim kutusunu açar; burada `-B` (<Command id="-BLOCK" />) gibi komut satırında sorar. `_BLOCK` AutoCAD'in her dilinde çalışır.

### AutoCAD'de blok nasıl oluşturulur?

`B` ve bir ad yazın, ardından temel noktayı (bir köşe ya da bloğun oturacağı kenarın ortası) seçin ve nesneleri seçin. Enter bloğu tanımlar ve nesneleri ona bir referansa dönüştürür. Komuttan önce yapılmış bir seçim de temel noktadan sonra alınır.

### Blok nasıl yeniden tanımlanır?

BLOCK'u bloğun adıyla çalıştırın ve <Keyword id="Yes" /> yanıtını verin, ardından bir temel nokta verin ve yeni nesneleri seçin: bloğun her referansı yeni tanımı gösterir. Nesneler bloğun kendisine bir referans içeremez; böyle bir küme reddedilir ve komut biter.

### Öznitelikli blok nasıl yapılır?

Önce öznitelikleri <Command id="ATTDEF" /> ile tanımlayın, sonra onları diğer nesnelerle birlikte seçin: bloğa seçtiğiniz sırayla katılırlar. Onların yerini alan referans, her öznitelik için istemiyle adlandırılmış ve varsayılanıyla doldurulmuş bir alan bulunan bir kutu açar: Enter değerleri uygular, Esc varsayılanları korur.

### Blok nasıl patlatılır?

<Command id="EXPLODE" /> bir referansı, gösterdiği nesnelere geri dönüştürür; her seferinde bir iç içe geçme düzeyi, her nesne kendi katmanında ve kendi renginde. Öznitelikler tanımları olarak geri gelir; değerler atılır.
