---
title: "AutoCAD COPY komutu"
metaTitle: "AutoCAD COPY komutu (CO): kopyalama"
description: "AutoCAD COPY (CO, CP) komutu: bir temel nokta, sonra yerleştirdiğiniz kadar kopya, Undo ve Exit ya da yer değiştirmeyle tek kopya. Ücretsiz deneyin."
figure: "Bir temel noktadan X boyunca üç kez kopyalanan bir çember, ardından Enter."
sourceHash: "e74bbdabf97c"
---

COPY (kopyala), seçtiğiniz nesnelerin kopyalarını yerleştirir: nesneleri seçin, bir temel nokta verin, ardından her kopya için ikinci bir nokta. Kopyalama modu varsayılan olarak Multiple olan AutoCAD'de olduğu gibi, siz Enter tuşuna basana ya da Exit seçeneğini seçene kadar bir kopya daha sormayı sürdürür; her kopya aynı temel noktadan ölçülür. Kopyalar nesnelerin katmanını, rengini ve diğer bütün özelliklerini korur. Komuttan önce seçilen nesneler kopyalanacak olanlardır; bir kopyayı yerleştirirken küme imleci izler.

## Options

### Displacement

Temel nokta isteminde seçilir ya da orada Enter ile: tek bir taşımayı vektör olarak sorar (`30,0`, X boyunca 30 ötede bir kopya yerleştirir) ve biter. Varsayılanı, COPY'nin o çizimde kullandığı sonuncudur.

### Exit

Bir kopya yerleştirildikten sonra Enter'ın yaptığı gibi komutu bitirir.

### Undo

Yerleştirilen son kopyayı geri alır. İlkini geri almak <Message id="commandCompletelyUndone" /> der ve ikinci noktayı yeniden sorar.

## Missing

COPYMODE'un Single seçeneği (bir kez kopyala ve bitir) sunulmaz: COPY her zaman Multiple'dır, bu yüzden temel nokta istemi yalnızca <Keyword id="Displacement" /> seçeneğini listeler. AutoCAD'de eşit aralıklı bir kopya sırası oluşturan, ikinci noktadaki Array seçeneği de sunulmaz.

## Questions

### AutoCAD'de COPY kısayolu nedir?

`CO` ya da `CP`, ardından Enter veya Space. Tam adı da çalışır, AutoCAD'in her dilinde `_COPY` de.

### Aynı anda birden fazla kopya nasıl yapılır?

Yerleştirmeyi sürdürün: verdiğiniz her nokta, Enter tuşuna kadar, aynı temel noktadan bir kopya daha demektir. Satırlar, sütunlar halinde ya da bir merkez çevresinde kopyalar için <Command id="ARRAY" /> onları tek seferde yapar.

### Bir nesne belirli bir mesafeye nasıl kopyalanır?

Temel noktayı verin, ardından ikinci noktayı mesafe olarak yazın: dinamik giriş ilkinden sonraki noktayı ona göre okuduğundan `30,0` nesneyi X boyunca 30 öteye kopyalar. Ya da Ortho veya kutupsal izlemeyle imleci gidilecek yöne doğrultun ve yalnızca mesafeyi yazın.

### COPY'de neden Array seçeneği yok?

MellowCAD henüz sunmuyor. Eşit aralıklı bir kopya sırası için tek satırlı <Command id="ARRAYRECT" /> aynısını yapar ve onları düzenleyebileceğiniz tek bir çoğaltma olarak tutar.
