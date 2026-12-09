---
title: "AutoCAD PURGE komutu"
metaTitle: "AutoCAD PURGE komutu (PU): kullanılmayan bloklar"
description: "AutoCAD PURGE (PU) kullanılmayan blokları ve çizgi tiplerini nasıl siler: adla ya da hepsi, onaylı ya da onaysız, iç içe olanlar dahil. Ücretsiz deneyin."
figure: "İki blok: bir duvara yerleştirilmiş TAG ve tek referansı silinmiş BOX. PURGE, tüm adlar, onaysız: yalnızca BOX silinir."
sourceHash: "7a22ff19d409"
---

PURGE (temizle) komutu, çizimin tanımladığı ama kullanmadığı şeyleri kaldırır; burada bunlar bloklar ve çizgi tipleridir. AutoCAD'in PURGE komutu Purge iletişim kutusunu açar; MellowCAD'de bu kutu yoktur, bu yüzden PURGE, AutoCAD'in konsolunda olduğu gibi <Command id="-PURGE" /> komutunun sorduklarını komut satırında sorar. İkisi de kapalı olan Nested items ve Orphaned data ayarlarını bildirir ve hangi tür kullanılmayan nesnelerin temizleneceğini sorar; <Keyword id="Blocks" /> ve <Keyword id="LTypes" /> seçeneklerini sunar; orada Enter komutu bitirir.

Bir blok, çizimdeki bir referans onu yerleştirdiği ya da kullanımdaki bir bloğun tanımı onu, ne kadar derinde olursa olsun, içerdiği sürece kullanımdadır. Bir bloğun son referansını silmek tanımını çizimde bırakır; <Command id="INSERT" /> onu oradan yeniden yerleştirebilir: tanımı silen PURGE'dür. Korunan bir bloğun içerdiği blok hiçbir zaman alınmaz; yalnızca birbirini içeren bloklardan oluşan bir zincir ise tek çalıştırmada gider. Alınacak blok yoksa <Message id="noUnreferencedBlocks" /> der. Her çalıştırma <Command id="U" /> ile geri alınan tek adımdır.

## Options

### Blocks

Temizlenecek adları sorar: varsayılan olarak kullanılmayan her blok için `*`, ya da virgülle ayrılmış, joker karakterli adlar. Ardından her adın onaylanıp onaylanmayacağını sorar: varsayılan <Keyword id="Yes" /> her bloğu silmeden önce sorar, <Keyword id="No" /> hepsini siler, her adı ve kaç tane olduğunu bildirir.

### LTypes

<Keyword id="Blocks" /> gibi adları ve her birinin onaylanıp onaylanmayacağını sorar ve hiçbir şeyin kullanmadığı çizgi tiplerini siler. Continuous, geçerli çizgi tipi ve bir katmanın ya da bir nesnenin, bir bloğun içinde bile olsa, kullandığı çizgi tipi her zaman kalır; alınacak çizgi tipi yoksa <Message id="noUnreferencedLinetypes" /> der. <Command id="LINETYPE" /> komutunun Load seçeneği bir çizgi tipini geri getirir.

## Missing

Purge iletişim kutusu ve diğer tüm türler yoktur: katmanlar, yazı ve ölçülendirme stilleri, gruplar, malzemeler, çoklu kılavuz, tablo ve görsel stiller, kayıtlı uygulamalar, sıfır uzunluklu geometri, boş yazı nesneleri, sahipsiz veriler (orphaned data) ve All. Nested items ve Orphaned data ayarları değiştirilemez.

## Questions

### AutoCAD'de PURGE kısayolu nedir?

`PU`, ardından Enter ya da Space tuşu. `-PU` ise <Command id="-PURGE" />, yani komut satırı biçimidir; PURGE burada da onu çalıştırır. `_PURGE` AutoCAD'in her dil sürümünde çalışır.

### AutoCAD'de kullanılmayan bloklar nasıl temizlenir?

`PU` yazın, <Keyword id="Blocks" /> seçin, tüm adlar için Enter tuşuna basın ve her birini tek tek sormadan hepsini silmek için <Keyword id="No" /> yanıtını verin.

### AutoCAD'de blok neden temizlenmiyor?

Çünkü kullanımdadır: çizimdeki bir referans onu yerleştirir ya da kullanımdaki bir blok, belki birkaç düzey iç içe, onu içerir. Referanslarını silin ya da onu içeren blokları patlatın; ardından PURGE onu silebilir.

### Katmanlar nasıl temizlenir?

AutoCAD'de PURGE komutunun Layers türüyle. Burada henüz yok, PURGE burada blokları ve çizgi tiplerini temizler; bunun yerine boş bir katmanı Katman özellikleri yöneticisinde silin.
