---
title: "AutoCAD MATCHPROP komutu"
metaTitle: "AutoCAD MATCHPROP komutu (MA): özellik kopyalama"
description: "AutoCAD MATCHPROP (MA): bir kaynak nesne seçin, sonra onun katmanını, rengini, çizgi tipini, kalınlığını ve stillerini alacak nesneleri. Ücretsiz deneyin."
figure: "Bir plaka ve deliği, katmanında kırmızı ve Center olan dikey bir eksen ve 0 katmanında, MATCHPROP'un aynı eksene dönüştürdüğü yatay bir çizgi."
sourceHash: "603d5ab849b1"
---

MATCHPROP bir nesnenin özelliklerini diğerlerine kopyalar; AutoCAD'in Özellikleri eşle fırçasıdır. Kaynak nesneyi seçin ya da komuttan önce birini seçili tutun; kilitli katmandaki bir nesneyi de kabul eder. Ardından hangi özellikleri kopyaladığını (`Current active settings:` ve liste) bildirir ve hedef nesneleri ister: Enter komutu bitirene kadar her seçim ya da pencere hedefleri anında boyar. Kilitli katmandaki bir hedef olduğu gibi bırakılır ve <Message id="matchpropLockedDestination" /> iletisi verilir. İmleç AutoCAD'in boya fırçasını taşır; çalıştırmanın tamamı <Command id="U" /> ile geri alınan tek bir adımdır. Kesme işaretiyle `'MATCHPROP` olarak yazıldığında başka bir komutun içinde çalışır.

Kopyaladıkları, Property Settings'in varsayılanlarıdır: katman, renk ve çizgi kalınlığı; taramalar, çok satırlı yazılar ve öznitelik tanımları dışında çizgi tipi; kalınlık; yazılar arasında stil, yükseklik ve dönüş açısı, bir tek satırlı yazıdan diğerine hizalama da; ölçüler arasında ölçülendirme stili; taramalar arasında desen, ölçek ve açı, ancak başlangıç noktası değil.

## Missing

Settings seçeneği ve Property Settings iletişim kutusu: bildiği her özellik her zaman kopyalanır ve ilk istem `[Settings]` listelemez. Burada nesnelerde bulunmayan çizgi tipi ölçeği, saydamlık ve çizim stili (plot style); polyline genişlikleri, yazının genişlik faktörü ve eğiklik açısı ve açıklayıcı (annotative) özellikler. AutoCAD'in, değişikliği imlecin altında önizlemesi.

## Questions

### AutoCAD'de MATCHPROP kısayolu nedir?

`MA`, ardından Enter ya da Space tuşu; `PAINTER` de bir kısayoldur. Tam adı da çalışır; `_MATCHPROP` ise AutoCAD hangi dilde olursa olsun çalışır.

### Bir çizginin özellikleri başka bir çizgiye nasıl kopyalanır?

MATCHPROP'u çalıştırın, özelliklerini istediğiniz çizgiyi seçin, ardından bunları alacak çizgileri seçip Enter tuşuna basın. Bu çizgiler onun katmanına geçer, rengini, çizgi tipini ve çizgi kalınlığını alır.

### Özellikleri eşle (MATCHPROP) neden çalışmıyor?

Kilitli katmandaki bir hedef değiştirilmez: önce katmanın kilidini açın. Bir özellik yalnızca ona sahip nesneler arasında kopyalanır: ölçülendirme stili yalnızca ölçülere, yazı stili yalnızca yazılara, desen yalnızca taramalara gider. Ayrıca AutoCAD'deki gibi çizgi tipi taramalara ya da çok satırlı yazılara kopyalanmaz.

### Bir ölçünün ya da taramanın özellikleri nasıl eşlenir?

Kaynak olarak bir ölçü, hedef olarak diğer ölçüleri seçin: bunlar katmanı ve rengiyle birlikte onun ölçülendirme stilini alır. Bir tarama desenini, ölçeğini ve açısını diğer taramalara aktarır; her biri kendi başlangıç noktasını korur.
