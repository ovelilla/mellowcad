---
title: "AutoCAD FILLET komutu"
metaTitle: "AutoCAD FILLET komutu (F): ne işe yarar"
description: "AutoCAD FILLET (F) komutu nedir, nasıl kullanılır: yarıçap, iki çizgi, polyline köşeleri, 0 yarıçap ve Multiple, adım adım. Tarayıcıda ücretsiz deneyin."
figure: "Dört çizgi, ardından Radius 15 ve Multiple: iki köşe yuvarlatıldı, ikisi keskin bırakıldı."
sourceHash: "f97d737f74a9"
---

FILLET (köşe yuvarlatma) iki nesne arasındaki köşeyi, verdiğiniz yarıçapta bir yayla yuvarlatır ve her nesneyi bu yaya kadar budar ya da uzatır. İlk satırı modu ve geçerli yarıçapı bildirir; ardından birinci ve ikinci nesneyi, her birini korunacak tarafından seçersiniz ve komut biter. Çizgileri, yayları, çemberleri, elipsleri, spline'ları ve 2D polyline segmentlerini kabul eder. İki çizginin birleşmesi gerekmez: AutoCAD'deki gibi yaya kadar uzatılırlar. Yarıçap 0 iken ya da ikinci seçimde Shift tuşu basılıyken yay yerine keskin bir köşe oluşturur.

## Options

### Undo

Bu FILLET içinde yapılan son yuvarlatmayı, <Keyword id="Polyline" /> işlemini ya da girilen yarıçapı birer birer geri alır. Geri alınacak bir şey kalmadığında <Message id="commandCompletelyUndone" /> der.

### Polyline

Bir 2D polyline ister ve iki segmentinin birleştiği her köşeyi tek adımda yuvarlatır; ardından kaç köşeyi yuvarlattığını ve paralel ya da yarıçap için çok kısa olduğu için kaçını atladığını bildirir. <Command id="RECTANG" /> ile çizilen bir dikdörtgen de böyle bir polyline'dır.

### Radius

Yarıçapı ister; ikinci istemde de sunulur. Yarıçap çizime aittir (FILLETRAD): bir sonraki FILLET onunla başlar ve çizimle birlikte kaydedilir. 0 keskin köşeler oluşturur; negatif yarıçap reddedilir.

### Multiple

Her yuvarlatmadan sonra birinci nesneyi yeniden ister; böylece komutu baştan başlatmadan, Enter tuşuna basana kadar köşe köşe yuvarlatırsınız.

## Missing

Trim: nesneler her zaman yaya kadar budanır ya da uzatılır, AutoCAD'in varsayılanı olan TRIMMODE 1'deki gibi; No trim sunulmaz. Burada hiçbir nesnenin kendine ait bir çizgi tipi ölçeği olmadığından yay, ikinci nesnenin çizgi tipi ölçeğini almaz. Tıklamadan önce araç ipucu, bir çiftin neden yuvarlatılamadığını değil istemi gösterir; kilitli katmandaki bir nesneyi de bir asma kilit simgesi işaretlemez. Birkaç nadir elips ya da spline çifti farklı sonuçlanır: 0 yarıçapta bir çizgiyle kapalı bir spline, bir elipsin ötelenmiş eğrisine yalnızca değen bir yay ve eğik bir düzlemdeki böyle bir çift.

## Questions

### AutoCAD'de FILLET kısayolu nedir?

`F`, ardından Enter ya da Space tuşu. Tam adı da çalışır; `_FILLET` ise AutoCAD hangi dilde olursa olsun çalışır.

### AutoCAD'de iki çizgiye nasıl fillet atılır?

<Keyword id="Radius" /> seçeneğini seçip yarıçapı yazın, ardından her çizgiyi korumak istediğiniz tarafından seçin. Birleşmeyen çizgiler yaya kadar uzatılır, kesişen çizgiler yaya kadar budanır. İki paralel çizgi, yarıçap ne olursa olsun bir yarım çemberle birleştirilir. Bir çizgi ile bir polyline segmenti tek bir polyline olarak birleştirilir.

### Fillet yarıçapı 0 olunca ne olur?

Keskin bir köşe oluşur: her çizgi birleşene kadar budanır ya da uzatılır ve yay çizilmez. Yarıçapı değiştirmeden tek bir keskin köşe yapmak için ikinci nesneyi seçerken Shift tuşunu basılı tutun.

### AutoCAD'de FILLET neden çalışmıyor?

Nedenini komut satırında söyler. <Message id="filletRadiusTooLarge" />, yayın çizgilerin arasına sığmadığı anlamına gelir; <Message id="segmentsNotConsecutive" /> ise aynı polyline'ın iki segmentinin birbirinden çok uzak olduğu anlamına gelir. Yazılar, bloklar, ölçüler ve taramalar reddedilir, farklı yükseklikteki nesneler için aynı düzlemde olmadıkları söylenir ve kilitli katmandaki bir nesne alınmaz.

### 3D katının kenarlarına nasıl fillet atılır?

<Command id="FILLETEDGE" /> komutunu çalıştırın: yarıçap bildirdiği değer değilse <Keyword command="FILLETEDGE" id="Radius" /> seçeneğini seçin, katının kenarlarını seçin, ardından Enter tuşuna, yuvarlatmayı kabul etmek için de bir kez daha Enter tuşuna basın. 3D katılarda çalışır; bunlar burada henüz kısmidir.
