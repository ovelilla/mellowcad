---
title: "AutoCAD CHAMFEREDGE komutu"
metaTitle: "AutoCAD CHAMFEREDGE komutu: 3D kenara pah kırma"
description: "AutoCAD CHAMFEREDGE ile 3D katı kenarlarına pah kırma, istem istem: bir yüzün kenarları, Loop, Distance1 ve Distance2. Tarayıcıda ücretsiz deneyin."
figure: "Güneydoğudan görülen bir kutu: iki mesafesi de 6 olan CHAMFEREDGE, ön köşesindeki iki üst kenara pah kırar; pahlar bir çizgide buluşur."
sourceHash: "9663e7fa4d2d"
---

CHAMFEREDGE (kenara pah kır), bir 3D katının kenarlarına pah kırar. Geçerli iki mesafeyi söyler, ardından bir kenar ve ilkinden sonra Enter tuşuna kadar aynı yüz üzerindeki diğer kenarları sorar: bir tıklama imlecin altındaki kenarı, yazılan bir nokta da içinden geçen kenarı alır. İlk kenarlarla ortak yüzü olmayan bir kenar <Message id="edgesOneFace" />, başka bir katıya ait bir kenar <Message id="chamferMultipleBodies" /> der. Kenarlar alındıkça katı, alacağı hâliyle çizilir. Ardından Enter, kabul etmek için yeniden Enter tuşuna basmanızı ya da bu pah için mesafeleri değiştirmenizi ister; o Enter pahı oluşturur.

Birinci mesafe kenarların paylaştığı yüz boyunca uzanır; tek bir kenarda ise AutoCAD'in aldığı yüz boyunca: bir kutunun ön üst kenarında ön yüz, bir silindirin ağzında üst yüz, kenarı bir birleşim, çıkarma ya da dilimleme oluşturduysa da önce birleştirilen ya da kesilen katının yüzü. Eğri bir yüzün yanında her mesafe kenardan düz bir çizgi olarak ölçülür. İki düz yüz arasındaki ya da eğri bir yüz boyunca uzanan düz bir kenar düz bir şerit olur; bir deliğin, ağzın, bir küre üzerindeki boynun ya da bir mil omzunun yuvarlak kenarı bir koni şeridi olur; başka her kenar, örneğin bir çıkıntının bir silindirle buluştuğu ya da eğik bir çubuğun bir kutunun üzerinde durduğu yer, yüzler arasında düz çizgilerden oluşan bir bant olur. Bir köşede buluşan pahlar bir çizgide birleşir ve bir köşenin üçüncü kenarı, komutun daha sonraki bir çalıştırılmasında pah kırıldığında, diğer iki pah tarafından kırpılır; üçü bir noktada buluşur. Mesafeler bir sonraki sefer yeniden önerilir. Katı katmanını ve özelliklerini korur, ama onu oluşturan bilgiyi kaybeder: bir kutu artık kutu değildir. Bütün komut tek bir geri alma adımıdır. MellowCAD'in 3D'si yalnızca katılardan oluşur ve henüz kısmidir.

## Options

### Loop

Bir yüzün çevresindeki her kenarı alır: bir kenar seçin, ardından gösterilen halkayı <Keyword id="Accept" /> ile kabul edin ya da kenarın ait olduğu diğer yüzün halkası için <Keyword id="Next" /> seçin. <Keyword id="Edge" /> tek tek kenarlara geri döner.

### Distance

Önce birinci, sonra ikinci mesafeyi sorar; her biri yazılır ya da iki nokta arasındaki uzaklık olarak verilir; 0 ya da daha küçüğü <Message id="distanceTooSmall" /> der. <Keyword id="Expression" /> bir mesafeyi formül olarak alır. Kabul isteminde, yalnızca bu pah için, temel yüzeyin mesafesini ve diğer yüzeyinkini sorar.

## Missing

Eğri bir yüzün yanında, önceki iki pahın ya da yuvarlatmanın buluştuğu yerde biten bir pah ya da bir köşenin, diğer ikisiyle aralarındaki çizginin ötesinde buluşacak kadar geniş üçüncü pahı: burada bir modelleme hatasıyla başarısız olur. Bir ekstrüzyon, döndürme ya da önceki bir yuvarlatmayla oluşmuş, iki farklı mesafeli tek bir kenar birinci mesafeyi AutoCAD'in aldığı yüz yerine öbür yüz boyunca uygulayabilir. AutoCAD'in kabul isteminde gösterdiği, her mesafe için bir tane olmak üzere iki ok tutamacı. AutoCAD'in de izin verdiği, <Command id="CHAMFER" /> ile bir katının kenarını seçmek. Seçim sırasında pahın mesh olarak çizilmesi ve yüzey nesneleri (surface).

## Questions

### AutoCAD'de 3D katının kenarına nasıl pah kırılır?

CHAMFEREDGE'i çalıştırın, <Keyword id="Distance" /> seçip iki mesafeyi verin, bir yüzün kenarlarını seçin, ardından iki kez Enter tuşuna basın: bir kez seçimi bitirmek, bir kez kabul etmek için. Oturumdaki `6` ve `6`, bir kutunun iki üst kenarına pah kırar.

### CHAMFEREDGE neden kenarların tek bir yüze ait olması gerektiğini söylüyor?

Bir pahın kenarları bir yüzü paylaşır: birinci mesafe o yüz boyunca uzanır. Başka bir yüzün kenarlarına ikinci bir çalıştırmada pah kırın.

### CHAMFER neden 3D katıda çalışmıyor?

AutoCAD'in <Command id="CHAMFER" /> komutu bir katının kenarına da pah kırar, ama MellowCAD'inki henüz kırmaz: CHAMFEREDGE kullanın, bir kenarı yuvarlatmak için de <Command id="FILLETEDGE" />.

### Bir deliğin kenarına nasıl pah kırılır?

Yuvarlak kenarını düz yüzle buluştuğu yerden seçin: pah, deliğin çevresinde bir koni şerididir.
