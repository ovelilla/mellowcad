---
title: "AutoCAD CHAMFEREDGE komutu"
metaTitle: "AutoCAD CHAMFEREDGE komutu: 3D kenara pah kırma"
description: "AutoCAD CHAMFEREDGE ile 3D katı kenarlarına pah kırma, istem istem: bir yüzeyin kenarları, Loop, Distance1 ve Distance2. Tarayıcıda ücretsiz deneyin."
figure: "Güneydoğudan görülen bir kutu: iki mesafesi de 6 olan CHAMFEREDGE, ön köşesindeki iki üst kenara pah kırar; pahlar bir çizgide buluşur."
sourceHash: "43b1908ad4b3"
---

CHAMFEREDGE (kenara pah kır), bir 3D katının kenarlarına pah kırar. Geçerli iki mesafeyi söyler, ardından bir kenar ve ilkinden sonra Enter tuşuna kadar aynı yüzeydeki diğer kenarları sorar: bir tıklama imlecin altındaki kenarı, yazılan bir nokta da içinden geçen kenarı alır. İlk kenarlarla ortak yüzeyi olmayan bir kenar <Message id="edgesOneFace" />, başka bir katıya ait bir kenar <Message id="chamferMultipleBodies" /> der. Kenarlar alındıkça katı, alacağı haliyle çizilir. Ardından Enter, kabul etmek için yeniden Enter tuşuna basmanızı ya da bu pah için mesafeleri değiştirmenizi ister; o Enter pahı oluşturur.

Birinci mesafe kenarların paylaştığı yüzey boyunca uzanır; tek bir kenarda ise AutoCAD'in aldığı yüzey boyunca: bir kutunun ön üst kenarında ön yüzey, bir silindirin ağzında üst yüzey. İki düz yüzey arasındaki düz bir kenar düz bir şerit olur, bir deliğin ya da ağzın yuvarlak kenarı bir koni şeridi olur; bir köşede buluşan pahlar bir çizgide birleşir. Mesafeler bir sonraki sefer yeniden önerilir. Katı katmanını ve özelliklerini korur, ama onu oluşturan bilgiyi kaybeder: bir kutu artık kutu değildir. Bütün komut tek bir geri alma adımıdır. MellowCAD'in 3D'si yalnızca katılardan oluşur ve henüz kısmidir.

## Options

### Loop

Bir yüzeyin çevresindeki her kenarı alır: bir kenar seçin, ardından gösterilen halkayı <Keyword id="Accept" /> ile kabul edin ya da kenarın ait olduğu diğer yüzeyin halkası için <Keyword id="Next" /> seçin. <Keyword id="Edge" /> tek tek kenarlara geri döner.

### Distance

Önce birinci, sonra ikinci mesafeyi sorar; her biri yazılır ya da iki nokta arasındaki uzaklık olarak verilir; 0 ya da daha küçüğü <Message id="distanceTooSmall" /> der. <Keyword id="Expression" /> bir mesafeyi formül olarak alır. Kabul isteminde, yalnızca bu pah için, temel yüzeyin mesafesini ve diğer yüzeyinkini sorar.

## Missing

Pah kırılmış üç kenarın buluştuğu bir köşe. Eğri bir yüzeyin yanındaki düz bir kenar, silindirinin ekseni dışındaki yuvarlak bir kenar ve bir kürenin, simidin, extrude edilmiş ya da döndürülerek oluşturulmuş bir katının herhangi bir kenarı: burada bir modelleme hatasıyla başarısız olurlar. AutoCAD'in kabul isteminde gösterdiği, her mesafe için bir tane olmak üzere iki ok tutamacı. AutoCAD'in de izin verdiği, <Command id="CHAMFER" /> ile bir katının kenarını seçmek. Seçim sırasında pahın mesh olarak çizilmesi ve yüzey nesneleri (surface).

## Questions

### AutoCAD'de 3D katının kenarına nasıl pah kırılır?

CHAMFEREDGE'i çalıştırın, <Keyword id="Distance" /> seçip iki mesafeyi verin, bir yüzeyin kenarlarını seçin, ardından iki kez Enter tuşuna basın: bir kez seçimi bitirmek, bir kez kabul etmek için. Oturumdaki `6` ve `6`, bir kutunun iki üst kenarına pah kırar.

### CHAMFEREDGE neden kenarların tek bir yüzeye ait olması gerektiğini söylüyor?

Bir pahın kenarları bir yüzeyi paylaşır: birinci mesafe o yüzey boyunca uzanır. Başka bir yüzeyin kenarlarına ikinci bir çalıştırmada pah kırın.

### CHAMFER neden 3D katıda çalışmıyor?

AutoCAD'in <Command id="CHAMFER" /> komutu bir katının kenarına da pah kırar, ama MellowCAD'inki henüz kırmaz: CHAMFEREDGE kullanın, bir kenarı yuvarlatmak için de <Command id="FILLETEDGE" />.

### Bir deliğin kenarına nasıl pah kırılır?

Yuvarlak kenarını düz yüzeyle buluştuğu yerden seçin: pah, deliğin çevresinde bir koni şerididir.
