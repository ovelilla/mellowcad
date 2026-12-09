---
title: "AutoCAD VSCURRENT komutu"
metaTitle: "AutoCAD VSCURRENT komutu (VS): görsel stiller"
description: "AutoCAD VSCURRENT komutu (VS) görsel stili nasıl ayarlar: 2D tel çerçeve, Gizli ve Kavramsal, neyi çizdikleri ve tel çerçeveye dönüş. Ücretsiz deneyin."
figure: "İçinden delik geçen bir blok, güneydoğudan görünüm: VSCURRENT Conceptual yüzeylerini gölgelendirir ve kenarlarını üzerlerine çizer."
sourceHash: "d06873f62261"
---

VSCURRENT görsel stili, yani görünümün 3D katıları nasıl çizdiğini ayarlar. Bir stil sorar, geçerli olanı varsayılan olarak sunar; Enter onu korur. <Keyword id="2dwireframe" /> arkadakiler dahil her kenarı çizer; <Keyword id="Hidden" /> yüzeylerin gizlediğini gizler; <Keyword id="Conceptual" /> yüzeyleri gölgeli olarak boyar. Stil görünüme aittir ve çizimle birlikte kaydedilir; her çalıştırma tek bir geri alma adımıdır. Başka bir komutun içinde kullanılamaz.

Katı olmayan şeyler (çizgiler, çemberler, bölgeler, yazılar) stil ne olursa olsun, kendi renkleriyle 2D tel çerçevedeki gibi çizilir. Gizli ve Kavramsal stillerde bir tıklama, imlecin altında yüzeyi size en yakın olan katıyı alır, onu gizleyen bir yüzeyin arkasındakini asla; nesne kenetleme ise yine her kenarı bulur. Kilitli katmandaki bir katının kenarları daha soluk çizilir. MellowCAD'in 3D'si yalnızca katılardan oluşur ve henüz kısmidir.

## Options

### 2dwireframe

Her katının, arkadakiler dahil her kenarı ve eğri yüzeylerini gösteren çizgiler; yeni bir çizimde varsayılan. Başka bir stilden ona dönülürken VSCURRENT <Message id="regeneratingModel" /> der.

### Hidden

Her katının kenarları ve eğri yüzeylerinin dış hatları, hiçbir katının yüzeyinin onları gizlemediği yerlerde, nesnenin renginde: başka bir katının arkasındaki katı onun tarafından gizlenir. 2D tel çerçevede eğri bir yüzeyi gösteren çizgiler çizilmez.

### Conceptual

Size bakan yüzeyler nesnenin renginde boyanır, bakış noktanızı izleyen ışıktan uzak tarafta soğuk maviye döner; Gizli stilin kenarları da nesnenin rengi ne olursa olsun tek renkte üzerlerine çizilir. Burada ve Gizli stilde, planda görülen bir silindir ya da koni, AutoCAD'deki gibi yalnızca çemberini gösterir.

## Missing

AutoCAD'in diğer stilleri (Tel çerçeve, Gerçekçi, Gölgeli, Kenarlı gölgeli, Gri tonlar, Eskiz ve X-ışını), bir stile ad vermek ya da onları `?` ile listelemek: istem yalnızca oluşturulmuş üç stili listeler ve başka her yanıtı reddeder.

## Questions

### AutoCAD'de görsel stil nasıl değiştirilir?

VSCURRENT'ı (ya da `VS`) çalıştırın ve stili seçin: arkadaki kenarları gizlemek için <Keyword id="Hidden" />, yüzeyleri gölgelendirmek için <Keyword id="Conceptual" />. Yalnızca görünümü değiştirir, nesneleri değil. Yazmadan, çizim alanının sol üstünde geçerli stilin adını gösteren etiketten seçin.

### 2D tel çerçeveye nasıl dönülür?

VSCURRENT'ı çalıştırın ve harfi `2` olan <Keyword id="2dwireframe" /> seçeneğini seçin.

### Gizli ile Kavramsal arasındaki fark nedir?

İkisi de yüzeylerin gizlediğini gizler. Gizli, bir çizgi çizimi gibi arka plan üzerinde yalnızca kenarları çizer; Kavramsal yüzeyleri de ışığa göre gölgeli boyar ve aynı kenarları üzerlerine çizer.

### Katının içinden neden hâlâ çizgiler görünüyor?

O çizgiler bir katının parçası değildir. Çizgiler, çemberler ve bölgeler her stilde 2D tel çerçevedeki gibi çizilir; bu yüzden bir kutunun arkasındaki çizgi yine görünür. <Keyword id="2dwireframe" /> stilinde katının kendi arka kenarları da görünür: <Keyword id="Hidden" /> seçeneğini seçin.
