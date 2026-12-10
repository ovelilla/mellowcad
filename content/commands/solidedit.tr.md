---
title: "AutoCAD SOLIDEDIT komutu"
metaTitle: "AutoCAD SOLIDEDIT komutu: katı düzenleme"
description: "AutoCAD SOLIDEDIT komutu 3D katının yüzlerini nasıl düzenler: Extrude, Move, Rotate, Offset, Taper, Delete ve Copy. Tarayıcıda ücretsiz deneyin."
figure: "Bir kutunun üst yüzü SOLIDEDIT ile 15 derece koniklikle 15 yukarı extrude edildi: kutunun üstünde kesik piramit, güneydoğudan görünüm."
sourceHash: "775cdc271d4f"
---

SOLIDEDIT bir 3D katıyı yüzleri üzerinden düzenler. Önce her düzenlemenin denetlenip denetlenmediğini söyler, sonra neyin düzenleneceğini sorar: <Keyword id="Face" />, ardından yüz seçeneği, ardından yüzler, ardından seçeneğin istedikleri. Her düzenleme hemen yapılır ve yüz seçenekleri yeniden sorulur, böylece tek çalıştırmada birkaç düzenleme yapılabilir; <Keyword id="eXit" /> ya da Enter önce yüz seçeneklerinden, sonra komuttan çıkar. Bir yüzün komşuları onu izler: bir kutunun üstünü yukarı taşıyın, yan yüzleri ona ulaşacak kadar uzar.

Katı katmanını ve özelliklerini korur ama onu oluşturan bilgiyi kaybeder: bir kutu artık kutu değildir. Tüm çalıştırma tek bir geri alma adımıdır; içindeki <Keyword id="Undo" /> düzenlemeleri tek tek geri alır. `Command:` isteminde Enter onu ilk sorudan yeniden çalıştırır. Katı düzenleme panelindeki yüzler düğmesi her yüz seçeneğini doğrudan çalıştırır. MellowCAD'in 3D'si yalnızca katılardan oluşur ve henüz kısmidir.

## Options

### Face

Yüz seçenekleri. Her biri Enter'a kadar yüz ister: bir tıklama ya da yazılan bir nokta, altındaki size en yakın yüzü ya da oradaki kenarın iki yüzünü alır; zaten alınmış bir yüz, arkasındakini verir. Bir yüz alındıktan sonra <Keyword id="ALL" /> katısının bütün yüzlerini alır; <Keyword id="Remove" /> bunun yerine yüzleri kümeden çıkarır, <Keyword id="Undo" /> da son seçimi geri alır. Boşluğa yapılan seçim <Message id="noSolidsDetected" /> der. Yalnızca tek bir katının yüzleri.

### Extrude

Bir yükseklik ve bir koniklik açısı sorar: her yüz bir prizmaya dönüşür; prizma katıya eklenir ya da negatif yükseklikte katıdan çıkarılır, pozitif bir açıyla yükseldikçe daralır. Yükseklikte Enter, temel katıların ya da <Command id="EXTRUDE" /> komutunun en son kullandığı yüksekliği alır.

### Move

Bir temel nokta ve ikinci bir nokta sorar: düz bir yüz, bu ikisinin normali boyunca kat ettiği mesafe kadar taşınır, komşuları da onunla gelir. İkinci noktada Enter, temel noktayı yer değiştirme olarak alır.

### Rotate

Bir eksen sorar: iki noktayla, UCS'nin <Keyword id="Xaxis" />, <Keyword id="Yaxis" /> ya da <Keyword id="Zaxis" /> ekseni boyunca ya da <Keyword id="View" /> ile ekrana dik; sonra bir açı: yüz bu eksen etrafında sağ el kuralına göre döner.

### Offset

Bir mesafe sorar: yüz normali boyunca dışarı, negatif bir mesafeyle içeri taşınır, komşuları da onunla gelir; yuvarlak yüzler de kendi eksenleri etrafında. Katıyı saran kutunun en büyük kenarının yarısı kadar içeri yapılan bir öteleme reddedilir ve en fazla ne kadar gidilebileceği söylenir.

### Taper

Bir temel nokta, koniklik ekseni üzerinde bir nokta ve bir açı sorar: yüz, temel noktadan geçen düzlemle buluştuğu yer etrafında eğilir; pozitif açı onu eksen boyunca içeri eğer.

### Delete

Bir deliğin duvarını kaldırarak deliği kapatır ya da bir fillet'in veya pahın şeridini kaldırarak yerine geçtiği kenarı geri getirir.

### Copy

Her düz yüzden, olduğu yerde ya da iki noktayla taşınmış olarak, geçerli katmanda ve geçerli özelliklerle bir bölge oluşturur.

### Undo

Yüz seçeneklerinde bu çalıştırmanın son düzenlemesini geri alır; geri alınacak bir şey kalmadığında <Message id="commandCompletelyUndone" />.

### eXit

Yüz seçeneklerinden ilk soruya döner; o sorudaki ise komuttan çıkar. Enter da aynısını yapar.

## Missing

Sunulan ama reddedilen <Keyword id="Edge" /> ve <Keyword id="Body" />, yüzlerin <Keyword id="coLor" /> ve <Keyword id="mAterial" /> seçenekleri; Extrude'un <Keyword id="Path" /> seçeneği, Rotate'in nesneyle eksen belirlemesi ve <Keyword id="Reference" /> açısı da aynı şekilde. Yüz seçmek için Crossing, Fence ve CPolygon. Eğri bir yüzü taşımak, döndürmek, koniklik vermek ya da kopyalamak; başka komşular arasındaki eğri bir yüzü ötelemek; delik duvarı ya da şerit olmayan bir yüzü silmek; katının biçimini bir yüzün başka birini tüketeceği kadar değiştiren bir düzenleme. Koniklikle extrude edilmiş bir yüzün yanındaki düzenlemeler. Oluşturulamayacak kadar dışarı bir öteleme: AutoCAD bunu sessizce atlar, MellowCAD ise yapar. Mesafe ya da açı verirken önizleme.

## Questions

### AutoCAD'de 3D katı nasıl düzenlenir?

SOLIDEDIT'i çalıştırın, <Keyword id="Face" /> seçeneğini, sonra ne yapılacağını seçin: katıyı yükseltmek için bir yüze <Keyword id="Extrude" /> ya da <Keyword id="Move" />, bir deliği doldurmak için <Keyword id="Delete" />, bir yanı eğimlendirmek için <Keyword id="Taper" />. Yüzleri seçin, Enter tuşuna basın ve seçeneğin istemlerini yanıtlayın. Hızlı bir itme ya da çekme için <Command id="PRESSPULL" /> da bir yüzü sürükler.

### 3D katının bir yüzü nasıl extrude edilir?

SOLIDEDIT, <Keyword id="Face" />, <Keyword id="Extrude" />; yüzü seçip Enter tuşuna basın, sonra yüksekliği ve koniklik açısını verin: oturumdaki `15` ve `15` bir kutunun üstünde kesik piramit yükseltir.

### Katıdaki bir delik nasıl kaldırılır?

SOLIDEDIT, <Keyword id="Face" />, <Keyword id="Delete" />; deliğin duvarını seçip Enter tuşuna basın: delik dolar. Aynı yolla bir fillet ya da pah da kaldırılır.

### SOLIDEDIT ile PRESSPULL arasındaki fark nedir?

<Command id="PRESSPULL" /> tek bir yüzü sürükleyerek ya da bir mesafeyle, kendine dik olarak taşır. SOLIDEDIT bunu ve daha fazlasını yapar: yüzlere koniklik verir, onları döndürür, öteler, siler ve kopyalar, birkaçını birden.
