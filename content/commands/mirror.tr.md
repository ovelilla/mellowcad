---
title: "AutoCAD MIRROR komutu"
metaTitle: "AutoCAD MIRROR komutu (MI): nasıl kullanılır"
description: "AutoCAD MIRROR (MI) komutu nasıl kullanılır: nesneleri seçin, ayna çizgisinin iki noktasını verin, kaynağı tutun ya da silin. Tarayıcıda ücretsiz deneyin."
figure: "Kapalı bir dış çizgi, dikey bir ayna çizgisine göre yansıtılmış; kaynak korunmuş."
sourceHash: "fd4b7540311a"
---

MIRROR (aynala) komutu, seçtiğiniz nesnelerin bir çizgiye göre simetriğini alır: nesneleri seçin, ayna çizgisinin birinci ve ikinci noktasını verin, ardından kaynak nesnelerin silinip silinmeyeceğini belirtin. Yansıma bir kopyadır ve varsayılan No ile asıl nesneler yerinde kalır; simetrik bir parça da böyle, yarı yarıya çizilir. İki nokta UCS'nin düzleminde alınır; bu yüzden Ortho modu açıkken çizilen bir ayna çizgisi tam karşıya, yatay ya da dikey olarak yansıtır. AutoCAD'de MIRRTEXT varsayılan değeri olan 0'dayken olduğu gibi, yazı yansımada da soldan sağa okunmaya devam eder, tarama da deseninin açısını korur. İşlemin tamamı tek adımdır ve Geri al ile geri alınır.

## Options

### Yes

Kaynak nesneleri siler, geriye yalnızca yansıma kalır: nesneyi yerinde çevirmek gibi.

### No

Varsayılan: kaynak nesneleri yansımalarının yanında tutar.

## Missing

MIRRTEXT ve MIRRHATCH 0'da kalır: yazı hiçbir zaman ters okunacak şekilde aynalanmaz, tarama deseni de hiçbir zaman yansıtılmaz. Aynalanan bir blok referansının içindeki yazı, serbest bir yazı gibi okunacak şekilde geri döner; AutoCAD ise onu blokla birlikte aynalar. Aynalanan bir elips normalini korur; bu yüzden aynı eğri için Başlangıç açısı ve Bitiş açısı AutoCAD'dekinden farklı okunur. Yansıma imleci izlerken her nesnenin rengini taşır, çizgi tipini ya da çizgi kalınlığını değil.

## Questions

### AutoCAD'de MIRROR kısayolu nedir?

`MI`, ardından Enter ya da Space tuşu. Komutun tam adı da çalışır; `_MIRROR` ise AutoCAD'in her dil sürümünde çalışır.

### MIRROR'da yazının ters çıkmaması için ne yapmalı?

Hiçbir şey yapmanız gerekmez: AutoCAD'de MIRRTEXT 0 iken olduğu gibi, aynalanan yazı normal okunmaya devam eder ve kutusunun yansımasının düştüğü yere yerleşir.

### MIRROR ile aynalayıp asıl nesne nasıl silinir?

MIRROR kaynak nesnelerin silinip silinmeyeceğini sorduğunda <Keyword id="Yes" /> yanıtını verin.

### Yatay ya da dikey aynalama nasıl yapılır?

Ortho modunu açın (F8) ve ayna çizgisinin iki noktasını, yansıtılacak eksen boyunca verin: dikey bir çizgi sağı ve solu, yatay bir çizgi altı ve üstü çevirir.
