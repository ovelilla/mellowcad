---
title: "AutoCAD LEADER komutu"
metaTitle: "AutoCAD LEADER komutu (LEAD): kılavuz çizgi"
description: "AutoCAD LEADER (LEAD) nasıl kullanılır: ok ucundan nota uzanan kılavuz çizgi, kanca, biçim seçenekleri ve MLEADER'dan farkı. Tarayıcıda ücretsiz deneyin."
figure: "Bir delik ve notu: çemberin kenarından LEADER, iki nokta, ardından iki satır yazı; son segment yükseldiği için bir kanca onu yazıya bağlıyor."
sourceHash: "3e9e26bfe826"
---

LEADER (kılavuz çizgi) bir ok ucundan bir nota uzanan bir çizgi çizer. Okun geleceği başlangıç noktasını, ardından istediğiniz kadar noktayı seçin; ikinci noktadan itibaren istem, Enter'ın da seçtiği <Keyword id="Annotation" /> ile <Keyword id="Format" /> ve <Keyword id="Undo" /> seçeneklerini sunar. İlk iki noktada Enter komutu bitirir ve hiçbir şey çizmez. Ardından notu satır satır, her satırdan sonra Enter tuşuna basarak yazın; bitirmek için boş bir satırda Enter tuşuna basın: kılavuz çizgi ve yazısı (çok satırlı bir yazı) tek adımda, geçerli katmanda, geçerli renk, çizgi tipi ve çizgi kalınlığıyla birlikte oluşturulur.

Yazı yüksekliğini, çizgiden uzaklığını ve yerini geçerli ölçülendirme stilinden alır: kılavuzun ucundan sonra, kılavuz sağdan geliyorsa ucundan önce, ve yazının altından devam eden son çizginin üzerinde. Son segment yataydan 15°'den fazla yükseliyorsa LEADER bir kanca ekler: ok ucu uzunluğunda, seçtiğiniz noktada biten kısa, yatay bir çizgi. Ok ucu kapalı dolu oktur ve yalnızca ilk segment ok uzunluğunun en az iki katı olduğunda çizilir.

Kılavuz yazısını izler: yazıyı taşıyın, döndürün ya da ölçekleyin, kılavuzun ucu da onunla gider ve kanca yeniden hesaplanır; yazıyı silerseniz kılavuz kancasız olarak kalır. Birlikte kopyalanan bir kılavuz ve yazısı çift olarak kalır. Kılavuzun tutamaçları noktalarındadır; Özellikler paleti türünü, ok boyutunu, yazı uzaklığını ve konumunu ve ölçeğini gösterir.

## Options

### Annotation

Yazıyı satır satır ister. İlk satırda Enter, bunun yerine başka bir açıklama türü sorar: <Keyword id="Mtext" /> (varsayılan) kılavuzun ucunda yazı düzenleyiciyi açar, orada Enter satır başı yapar, Ctrl+Enter ya da dışarıya bir tıklama bitirir; <Keyword id="Copy" /> seçtiğiniz bir çok satırlı yazının, tek satırlı yazının ya da blok referansının bir kopyasını uca koyar, başka her şeyi <Message id="leaderCopyRefused" /> ile reddeder; <Keyword id="None" /> yalnızca kılavuzu çizer.

### Format

Kılavuzun nasıl çizileceğini ayarlar, ardından noktalara geri döner: <Keyword id="Spline" /> onu noktalardan geçen yumuşak bir eğri yapar, <Keyword id="STraight" /> yeniden düz segmentlere döndürür, <Keyword id="Arrow" /> ok ucunu geri getirir, <Keyword id="None" /> onu kaldırır. Enter biçimi olduğu gibi bırakır.

### Undo

Son noktayı geri alır ve onu yeniden ister. İkinci noktada geri alınacak bir şey yoktur ve <Message id="invalidInputCapital" /> bunu bildirir.

## Missing

Tolerance ve Block açıklamaları: MellowCAD'de geometrik tolerans nesnesi yoktur ve LEADER içinden blok eklenmez; bu yüzden seçenek istemi Copy, None ve Mtext'i listeler. Kapalı dolu ok dışındaki ok uçları ve kılavuzun ölçülendirme stilinden gelen kendi çizgi rengi ve çizgi kalınlığı. Hızlı kılavuz QLEADER ve çoklu kılavuz MLEADER henüz yoktur: bir DXF'in çoklu kılavuzları açılır ve yeniden kaydedilir, ancak hiçbir komut çoklu kılavuz oluşturmaz ya da kılavuz çizgilerini düzenlemez.

## Questions

### AutoCAD'de LEADER kısayolu nedir?

`LEAD`, ardından Enter ya da Space tuşu. Tam adı da çalışır; `_LEADER` ise AutoCAD hangi dilde olursa olsun çalışır.

### LEADER ile MLEADER arasındaki fark nedir?

LEADER eski komuttur: bir kılavuz çizgi ve çizginin izlediği ayrı bir yazı. AutoCAD'in artık önerdiği MLEADER, kendi stilleri olan ve tek bir nota birden fazla kılavuz çizgi bağlayabilen tek bir çoklu kılavuz nesnesi oluşturur. MellowCAD'de LEADER vardır; bir DXF dosyasının hem kılavuzlarını hem çoklu kılavuzlarını açar ve kaydeder, ancak çoklu kılavuz oluşturacak ya da düzenleyecek bir MLEADER'ı yoktur.

### Yazılı kılavuz çizgi nasıl çizilir?

LEADER'ı çalıştırın, göstermek istediğiniz noktayı, ardından yazının olacağı yeri seçin, Enter tuşuna basın ve yazıyı satır satır yazın. Boş bir satırda Enter bitirir. Bunun yerine ilk satırda Enter, aralarında yazı düzenleyicinin de bulunduğu diğer açıklama türlerini sunar.

### Kılavuz okunun boyutu nasıl değiştirilir?

Kılavuzu seçip Özellikler paletinde Ok boyutu değerini değiştirin; bu yalnızca o kılavuza uygulanır. Ya da ölçülendirme stilinin ok boyutunu değiştirin; o stili kullanan her kılavuz bunu izler. Kancanın uzunluğu da ok boyutunu izler.

### Kılavuz çizgide neden ok yok?

Ya Format'ın None seçeneği oku kaldırmıştır ya da ilk segment ok boyutunun iki katından kısadır; AutoCAD de bu durumda ok çizmez. İkinci noktayı birinciden daha uzakta seçin ya da daha küçük bir ok boyutu ayarlayın.
