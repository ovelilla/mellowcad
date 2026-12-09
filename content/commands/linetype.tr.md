---
title: "AutoCAD LINETYPE komutu"
metaTitle: "AutoCAD LINETYPE komutu (LT): çizgi tipleri"
description: "AutoCAD LINETYPE (LT) nasıl kullanılır: acadiso.lin'den çizgi tipi yükleme, yeni nesnelerin geçerli tipi, ByLayer ve kesik çizginin neden düz göründüğü."
figure: "Deliği HIDDEN, iki ekseni CENTER geçerliyken çizilen bir plaka; ardından LINETYPE yeniden ByLayer yapılıyor."
sourceHash: "d15530a865c1"
---

LINETYPE yeni nesnelerin hangi çizgi tipiyle çizileceğini belirler. AutoCAD, Linetype Manager'ı açar; MellowCAD'de henüz böyle bir yönetici yoktur, bu yüzden LINETYPE, AutoCAD'de de bulunan komut satırı biçimini, yani <Command id="-LINETYPE" /> komutunu çalıştırır. Geçerli çizgi tipini bildirir (başlangıçta `ByLayer`) ve Enter komutu bitirene kadar her yanıttan sonra yeniden bir seçenek ister. ByLayer, her nesnenin katmanının çizgi tipini alması demektir; bunun yerine adı verilen bir çizgi tipi nesnenin kendi çizgi tipi olur. Çalıştırmanın tamamı <Command id="U" /> ile geri alınan tek bir adımdır; bir komutun içinde kesme işaretiyle yazıldığında, çizgi tipi o komutun bundan sonra çizeceklerine uygulanır.

Çizim kendi çizgi tiplerini içerir; bunlar çizimle ve onun DXF dosyasıyla birlikte kaydedilir. Yeni bir çizimde altı tane vardır: Continuous ve AutoCAD'in metrik dosyası acadiso.lin'den DASHED, HIDDEN, CENTER, PHANTOM ve DASHDOT. Diğerleri acadiso.lin'den yüklenir; bir DXF ise ISO ve karmaşık olanlar dahil kendi çizgi tiplerini getirir; karmaşık olanların yazısı, örneğin GAS_LINE'ın `GAS` yazısı, çizgi boyunca çizilir. Desen her çizgiye AutoCAD'in yerleştirdiği gibi yerleştirilir: uzunluğu boyunca ortalanır ve iki uçta eşit çizgi parçaları kalır; <Command id="LTSCALE" /> ile ve nesnenin kendi çizgi tipi ölçeğiyle ölçeklenir. Bu ölçeği <Command id="CHPROP" /> ve Özellikler paleti ayarlar, CELTSCALE de yeni nesnelere verir.

## Options

### ?

Çizgi tiplerini ad ve açıklama olmak üzere iki sütunda listeler. Seçenek isteminde hangi dosyanın listeleneceğini sorar (varsayılan olarak acadiso.lin ya da AutoCAD'in inç tabanlı dosyası acad.lin) ve dosyanın çizgi tiplerini dosyadaki sırayla listeler; Set isteminde ise çizimde yüklü olup adı yazdığınızla eşleşenleri (`*` ile hepsini) ada göre sıralı listeler.

### Load

Hangi çizgi tiplerinin yükleneceğini sorar: bir ad ya da virgülle ayrılmış birkaç ad, joker karakterler de olur (`DASH*`); ardından hangi dosyada aranacağını sorar: önce acadiso.lin, sonra en son aradığınız dosya. Bulunan her biri dosyadaki sırayla yüklenir ve bildirilir; zaten yüklü olan için önce sorulur ve varsayılan <Keyword id="Yes" /> onu yeniden yükler. Dosyada olmayan bir ad ya da acadiso.lin ve acad.lin dışında bir dosya bildirilir.

### Set

Geçerli olanı önererek çizgi tipinin adını sorar; yüklü bir çizgi tipinin adını ya da <Keyword id="BYLayer" /> yazın. AutoCAD'deki gibi, acadiso.lin'de bulunan bir çizgi tipi önce yüklenir; başka biri ise AutoCAD'in bildirdiği gibi bulunamaz ve seçenek istemi geri gelir. Enter geçerli olanı korur.

## Missing

Linetype Manager, çizgi tipi oluşturma ve kendi dosyanızdan çizgi tipi yükleme. BATTING ya da ZIGZAG gibi karmaşık çizgi tiplerinin şekilleri; bunlar yerlerini tutan boşluklar olarak çizilir. ByBlock. Kâğıt alanı olmadığından PSLTSCALE ve MSLTSCALE. Her dildeki AutoCAD'in kendi acadiso.lin dosyası; İspanyolca ya da Almanca AutoCAD onun adlarını yükler (TRAZOS, STRICHLINIE): Load her dilde İngilizce dosyayı okur, ancak bu adlarla yapılmış bir çizim kendi çizgi tipleriyle açılır. PLINEGEN: PEDIT'in Ltype gen seçeneği açmadıkça yeni bir polyline desenine her köşede yeniden başlar.

## Questions

### AutoCAD'de LINETYPE kısayolu nedir?

`LT`, ardından Enter ya da Space tuşu; `LTYPE` ve `DDLTYPE` de olur. Tam adı da çalışır; `_LINETYPE` ise AutoCAD hangi dilde olursa olsun çalışır.

### Kesik çizgim neden düz çizgi olarak görünüyor?

Deseninin bir tekrarından kısa olan çizgi, AutoCAD'deki gibi düz çizilir: varsayılan ölçekte CENTER deseni yaklaşık 51 birim uzunluğundadır. Deseni çizime uydurmak için <Command id="LTSCALE" /> değerini artırın ya da azaltın. Nesnenin çizgi tipinin (ByLayer ise katmanının çizgi tipinin) Continuous olmadığını da kontrol edin.

### Var olan bir nesnenin çizgi tipi nasıl değiştirilir?

Nesneyi seçip Özellikler paletinin Çizgi tipi satırında çizgi tipini seçin ya da <Command id="MATCHPROP" /> ile başka bir nesneden kopyalayın. LINETYPE yalnızca kendisinden sonra çizilen nesnelerin çizgi tipini belirler.

### AutoCAD'de çizgi tipi ölçeği nasıl değiştirilir?

<Command id="LTSCALE" /> yazın ve yeni faktörü girin: 2, tüm çizimde her çizgi parçasını iki kat uzun yapar.

### AutoCAD'de çizgi tipi nasıl yüklenir?

AutoCAD'de Linetype Manager ile yüklenir. Burada `-LINETYPE` yazın, <Keyword id="Load" /> seçeneğini seçin, `HIDDEN2` ya da `ACAD_ISO02W100` gibi çizgi tipinin adını yazın ve acadiso.lin'de aramak için Enter tuşuna basın. <Keyword id="Set" /> ise acadiso.lin'de bulunan bir çizgi tipini geçerli yaparken yükler.
