---
title: "AutoCAD SLICE komutu"
metaTitle: "AutoCAD SLICE komutu (SL): 3D katıyı dilimleme"
description: "AutoCAD SLICE (SL) nasıl kullanılır, istem istem: katılar, iki noktayla düzlem, 3points, bir nesne ya da UCS, sonra korunacak taraf. Ücretsiz deneyin."
figure: "Bir silindir ekseninden iki noktayla dilimlenmiş, seçilen taraftaki yarısı korunmuş: güneydoğudan görünüm."
sourceHash: "17eb9edb0355"
---

SLICE (dilimle) 3D katıları bir düzlemle keser ve düzlemin bir tarafındaki parçayı ya da iki parçayı da iki ayrı katı olarak korur. Enter tuşuna basılana kadar dilimlenecek katıları sorar: AutoCAD 2027'de olduğu gibi, komuttan önce seçilmiş bir küme bırakılır ve yeniden sorulur, katı olmayan nesneler atlanır. Ardından düzlemi sorar: varsayılan olarak iki nokta verirsiniz ve düzlem bu noktalardan geçer, UCS'nin XY düzlemine dik durur; seçenekler düzlemi başka yollarla verir. Son olarak korunacak taraf üzerinde bir nokta, ya da ikisini de korumak için Enter.

Kümedeki her katı aynı düzlemle kesilir. Düzlemin ıskaladığı ya da yalnızca bir yüz üzerinde, bir kenar boyunca veya bir köşede değdiği katı olduğu gibi kalır ve SLICE bunu bildirir. Kesilen bir katı artık kutu ya da silindir değildir ve geçmişi (history) yoktur. Komutun tamamı tek bir geri alma adımıdır. MellowCAD'de 3D henüz kısmidir: katılar vardır, yüzey nesneleri ve mesh'ler yoktur.

## Options

### Object

Seçtiğiniz bir nesnenin düzlemini alır: çember, elips, yay, 2D polyline ya da düzlemsel bir spline; eğik bir çember de olur. Bir çizginin ya da katının kendisinin kendine ait bir düzlemi yoktur: <Message id="unableToExtractPlane" /> der ve yeniden sorar. Enter komutu bitirir.

### Surface

Boyunca kesilecek bir yüzey nesnesi (surface) sorar. MellowCAD'de henüz yüzey nesneleri olmadığından bir seçim <Message id="noSurfacesSelected" /> yanıtını alır; Enter ise komutu bitirir.

### Zaxis

Düzlem üzerinde bir nokta, ardından düzlemin Z ekseni, yani ona dik çizgi üzerinde bir nokta sorar. İki nokta aynı olamaz.

### View

Verdiğiniz bir noktadan geçen, ekrana paralel düzlem; Enter 0,0,0 noktasını alır.

### XY

Verdiğiniz bir noktadan geçen UCS'nin XY düzlemi: belirli bir yükseklikteki nokta orada yatay bir kesim yapar. Enter UCS'nin orijinini alır.

### YZ

Verdiğiniz bir noktadan geçen UCS'nin YZ düzlemi; Enter UCS'nin orijinini alır.

### ZX

Verdiğiniz bir noktadan geçen UCS'nin ZX düzlemi; Enter UCS'nin orijinini alır.

### 3points

Düzlem üzerinde üç nokta; düzlem böylece herhangi bir yöne eğilebilir. İlk istemin varsayılanıdır; bu yüzden orada Enter onu seçer. İkinci nokta birinciden farklı olmalı, üçüncüsü de bu ikisinden geçen doğru üzerinde olmamalıdır.

### Both

Taraf isteminde, onun varsayılanı olarak; bu yüzden Enter onu seçer: iki parça da korunur. Katı birini korur, diğeri ise geçerli olanlar değil, aynı katman, renk, çizgi tipi ve çizgi kalınlığıyla yeni bir katı olur. Bunun yerine verilen bir nokta bulunduğu tarafı korur ve diğerini atar; düzlem üzerindeki bir nokta reddedilir.

## Missing

Kesme düzlemi olarak ve dilimlenecek nesne olarak yüzey nesneleri ile mesh'ler desteklenmez. AutoCAD'in kabul ettiği düzlemsel bir 3D polyline, düzlem nesnesi olarak kullanılamaz. <Command id="UNION" /> komutunun henüz hesaplayamadığı, bir Boolean işleminin başarısız olduğunu bildiren kesimler burada da yapılamaz.

## Questions

### AutoCAD'de SLICE kısayolu nedir?

`SL`, ardından Enter ya da Space tuşu. Komutun tam adı da çalışır; `_SLICE` ise AutoCAD'in her dil sürümünde çalışır.

### AutoCAD 3D'de SLICE nasıl kullanılır?

Katıyı seçip Enter tuşuna basın. Kesimin geçeceği iki nokta seçin: düzlem bu noktalardan geçerek dik durur. Ardından korunacak taraf üzerinde bir nokta seçin ya da iki yarıyı da korumak için Enter tuşuna basıp birini <Command id="MOVE" /> ile uzaklaştırın. Açılı bir kesim için <Keyword id="3points" /> seçin ve düzlem üzerinde üç nokta verin.

### SLICE çizgileri ya da 2D nesneleri kesebilir mi?

Hayır: SLICE 3D katıları keser; çizgileri, bölgeleri ve blokları atlar, yalnızca bunlardan oluşan bir küme komutu bitirir. 2D nesneleri kesmek için <Command id="TRIM" /> ya da <Command id="BREAK" /> kullanın. AutoCAD'de SLICE, MellowCAD'de henüz olmayan yüzey nesnelerini ve mesh'leri de keser.

### SLICE neden kesme düzleminin katıyı kesmediğini söylüyor?

Çünkü düzlem katıyı ıskalıyor ya da ona yalnızca bir yüz üzerinde, bir kenar boyunca veya bir köşede değiyordur: o katı bütün kalır. Düzlemin nasıl verildiğini kontrol edin. İki noktayla verilen düzlem dik durur; bu yüzden bir katının üst yüzündeki iki nokta onu yatay değil dikey keser; yatay bir kesim için <Keyword id="XY" /> seçin ve kesimin yüksekliğinde bir nokta verin.
