---
title: "AutoCAD LAYER komutu"
metaTitle: "AutoCAD LAYER komutu (LA): katman oluşturma"
description: "AutoCAD LAYER (LA): Katman özellikleri yöneticisinin sütunları; Yeni katman, Katmanı sil, Geçerli yap; Açık ve Kilit'in etkisi. Ücretsiz deneyin."
figure: "Üç katman, her biri üzerine çizilmeden önce geçerli yapılıyor: beyaz duvarlar, sarı bir kapı, Center çizgi tipiyle kırmızı bir eksen."
sourceHash: "e195245adf85"
---

LAYER, bir çizimin katmanlarının oluşturulduğu, adlandırıldığı ve ayarlandığı Katman özellikleri yöneticisini (Layer Properties Manager) açar. AutoCAD'deki gibi bu bir iletişim kutusu değil, bir palettir: siz çizerken, çizimin üzerinde yüzerek ya da kenarına yerleşerek <Command id="LAYERCLOSE" /> onu kapatana kadar açık kalır; başka bir komutun içinde başına kesme işareti konarak yazıldığında o komutu bitirmeden açılır. Her nesne bir katmandadır; rengi, çizgi tipi ve çizgi kalınlığı ByLayer olduğunda bunlar katmanınkidir. Yeni nesneler geçerli katmana yerleşir.

Her katman bir satırdır ve sütunlar AutoCAD'in sırasındadır: Durum (geçerli katmanda bir onay işareti), ardından Ad, Açık, Kilit, Renk, Çizgi tipi ve Çizgi kalınlığı; satırlar ada göre sıralanır ve altlarındaki durum satırı onları sayar. Yeni katman, seçili katmanın rengi, çizgi tipi ve çizgi kalınlığıyla, adı yazılmaya hazır bir katman ekler ve geçerli katmanı olduğu gibi bırakır. Geçerli yap ya da bir satıra çift tıklama bir katmanı geçerli yapar. Seçili katmanın adına tıklama ya da F2 onu yeniden adlandırır; kullanımda olan ya da AutoCAD'in yasakladığı karakterleri içeren bir ad reddedilir, 0 katmanı da yeniden adlandırılamaz. Katmanı sil, bir katmanı kaldırır, ancak 0 katmanını, geçerli katmanı ya da nesne içeren bir katmanı asla: hangisi olduğunu AutoCAD'deki gibi Katman - Silinmedi iletişim kutusu söyler. Yöneticideki her değişiklik U'nun geri aldığı bir adımdır; art arda yapılanlar birlikte geri alınır. Klavye yöneticideyken Alt+Y, Alt+S ve Alt+G, araç ipuçlarında yazdığı gibi Yeni katman, Katmanı sil ve Geçerli yap düğmeleridir; ok tuşları satırlar ve hücreler arasında gezinir. Komut satırında -LAYER aynısını palet olmadan, AutoCAD'in istemleriyle ve betiklerde de yapar.

## Missing

LAYDEL ve Katmanlar panelinin diğer araçları: Make Object's Layer Current, Match Layer, Layer Previous ve diğerleri, ayrıca açılır listesindeki Açık, Dondur ve Kilit simgeleri. Katmanlar dondurulamaz; yöneticide Dondur, Plot, Saydamlık, Plot Style, New VP Freeze ve Açıklama sütunları yoktur; sütunlar yeniden düzenlenemez ya da başka bir sütuna göre sıralanamaz; katman filtreleri, ağacı ya da arama, katman durumları ve ayarlar iletişim kutusu yoktur. LAYER'ı çalıştırmak kendi başına bir geri alma adımı değildir. Yeni bir katman hemen sıralanır, AutoCAD ise onu yeniden adlandırılana kadar seçili katmanın altında gösterir; 0 katmanının çizgi kalınlığı Default değil, 0.25 mm'dir. LAYLOCKFADECTL yazılamaz: kilitli bir katmanın nesneleri her zaman yarı yarıya soluklaştırılır.

## Questions

### AutoCAD'de LAYER kısayolu nedir?

`LA`, ardından Enter ya da Space tuşu; `DDLMODES` de olur, `_LAYER` ise AutoCAD hangi dilde olursa olsun çalışır. Katman özellikleri yöneticisini açar; <Command id="LAYERCLOSE" /> onu kapatır.

### Bir nesnenin katmanı nasıl değiştirilir?

Nesneyi seçin, ardından şeritteki Katmanlar açılır listesinden (Giriş sekmesi) katmanı seçin: nesne tek bir geri alma adımında oraya taşınır ve geçerli katman olduğu gibi kalır. Özellikler paletindeki Katman satırı da aynısını yapar. Hiçbir şey seçili değilken açılır liste, seçilen katmanı geçerli yapar.

### AutoCAD'de katman nasıl silinir?

Katman özellikleri yöneticisinde katmanı seçip Katmanı sil düğmesine basın. 0 katmanı, geçerli katman ve bir blok tanımında da olsa nesne içeren bir katman silinemez: önce nesnelerini silin ya da taşıyın ve başka bir katmanı geçerli yapın.

### Katmanı kapatmak ile kilitlemek arasındaki fark nedir?

Kapatılan bir katman nesnelerini gizler: bu nesneler seçilemez, onlara kenetlenilemez ve seçimden çıkarlar. Kilitli bir katmanın nesneleri soluk olarak görünür kalır, onlara kenetlenilebilir ve seçilebilirler, ancak hiçbir komut onları düzenlemez: bu nesnelerin seçildiği bir komut onları sayar ve dışarıda bırakır. Geçerli katmanı kapatmak, AutoCAD'deki gibi önce onay ister.

### Yeni katman nasıl oluşturulur?

Katman özellikleri yöneticisinde Yeni katman düğmesine basın ve adını yazın: katman seçili olanın rengini, çizgi tipini ve çizgi kalınlığını alır; bunları ardından kendi satırında değiştirirsiniz. Üzerine çizmek için onu geçerli yapın.
