---
title: "AutoCAD DIMSTYLE komutu"
metaTitle: "AutoCAD DIMSTYLE komutu (D): ölçülendirme stili"
description: "AutoCAD DIMSTYLE (D) nasıl kullanılır: ISO-25'ten stiller, Yeni, Geçerli yap; yazı yüksekliği, ok, ölçek ve birim ayarları. Tarayıcıda ücretsiz deneyin."
figure: "Geçerli stil olan ISO-25 ile çizilmiş ölçüler: oklar, çizginin üstünde yazı ve ondalık ayırıcı olarak virgül."
sourceHash: "b7333ee9b6b4"
---

DIMSTYLE çizimin ölçülendirme stillerini yönetir: ok boyutu, yazı yüksekliği, genel ölçek, birimler gibi ayarlardan oluşan adlandırılmış kümeler; her ölçü bu ayarları kendi stilinden alır. Yeni bir çizimde geçerli stil, AutoCAD'in de başladığı metrik stil olan ISO-25'tir. DIMSTYLE, AutoCAD'de olduğu gibi Ölçülendirme stili yöneticisini açar; bir komutun içinde kesme işaretiyle yazıldığında (`'DIMSTYLE`) o komutu bitirmeden açılır.

Yönetici geçerli stilin adını gösterir ve stilleri listeler: tümünü ya da yalnızca kullanılanları. Geçerli yap, seçili stili geçerli yapar. Yeni... bir ad ister (varsayılanı, başlangıç stilinin adının önüne `Copy of` eklenmiş halidir), sonra yeni stilin ayarlarını açar; yönetici kapandığında bu stil geçerli olur. Değiştir... seçili stilin ayarlarını yöneticinin sekmelerinde açar: Çizgiler (ortak başlangıç aralığı, ölçü çizgisinin ötesine uzatma, başlangıç noktasından uzaklık), Semboller ve oklar (ok boyutu, merkez işaretleri), Yazı (yazı yüksekliği, ölçü çizgisinden uzaklık), Sığdırma (genel ölçek ve ölçü bağlama çizgileri arasına ölçü çizgisi çizilip çizilmeyeceği) ve Birincil birimler (hassasiyet, ondalık ayırıcı, sondaki sıfırlar, açısal hassasiyet). Tamam ayarları uygular ve o stildeki her ölçü hemen yeniden çizilir. Bir stile sağ tıklayarak onu yeniden adlandırabilir ya da silebilirsiniz; kullanımdaki bir ad reddedilir, ISO-25, geçerli stil ve kullanımdaki bir stil silinemez. Yöneticide yapılan her şey, U'nun geri aldığı tek bir adımdır.

## Missing

Yöneticinin önizlemesi, Description, Override ve Compare; tek bir ölçü türü için alt stiller, Alternate Units ve Tolerances yoktur ve yalnızca yukarıda sayılan ayarlar vardır. Komut satırında yazılan bir ölçü değişkeni, örneğin DIMSCALE, geçerli stil için bir geçersiz kılma (override) oluşturmaz. Yeni bir çizimde yalnızca ISO-25 vardır; AutoCAD'de yeni bir metrik çizimde ayrıca bulunan Standard ve Annotative stilleri yoktur.

## Questions

### AutoCAD'de DIMSTYLE kısayolu nedir?

`D` yazıp Enter ya da Space tuşuna basın; `DST`, `DIMSTY` ve `DDIM` de çalışır, `_DIMSTYLE` ise AutoCAD'in her dilinde. <Command id="-DIMSTYLE" /> ise komut satırında çalışır: geçerli ayarları yeni bir stil olarak kaydeder ya da bir stili adıyla geçerli yapar.

### AutoCAD'de ölçü yazısı boyutu nasıl değiştirilir?

Yöneticide stili seçin, Değiştir... düğmesine basın ve Yazı sekmesindeki Yazı yüksekliği ayarını ya da Sığdırma sekmesindeki Genel ölçek kullan ayarını değiştirin; ikincisi stilin tüm boyutlarını, yazıyla birlikte okları ve uzaklıkları da çarpar. O stildeki her ölçü hemen yeniden çizilir. Yalnızca bazı ölçüleri değiştirmek için onlara kendilerine ait bir stil verin.

### Ölçülendirme stili mevcut ölçülere nasıl uygulanır?

Ölçüleri seçin ve Özellikler paletindeki Ölçülendirme stili satırından stili seçin ya da ölçülere sağ tıklayıp stili Ölçülendirme stili altından seçin: iki yol da tek bir geri alma adımıdır. Yeni ölçüler geçerli stili alır; geçerli stil yöneticideki Geçerli yap ile değişir. Şeritteki Ölçülendirme stili listesi (Açıklama › Ölçülendirme ve Giriş › Açıklama panelinin açılır bölümü) de aynısını yapar: ölçüler seçiliyse stillerini değiştirir, hiçbir şey seçili değilse stili geçerli yapar.

### Ölçülerin ondalık ayırıcısı nasıl değiştirilir?

ISO-25 virgül yazar, `82,5` gibi. Birincil birimler sekmesinde Ondalık ayırıcı ayarını nokta ya da boşluk yapın; Hassasiyet ve sondaki sıfırları gizleme ayarı da oradadır. Komut satırı ise, AutoCAD'deki gibi, ölçü değerini yine noktayla bildirir.

### Yeni ölçülendirme stili nasıl oluşturulur?

Yeni... düğmesine basın, bir ad verin ve başlangıç stilini seçin, sonra Devam: ayarları açılır ve Tamam stili oluşturur. Yönetici kapandığında stil geçerli olur ve o andan sonra çizilen her ölçü onu alır.
