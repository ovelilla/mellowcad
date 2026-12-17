---
title: "AutoCAD FILLETEDGE komutu"
metaTitle: "AutoCAD FILLETEDGE komutu: katı kenarı"
description: "AutoCAD FILLETEDGE bir 3D katının kenarlarını adım adım nasıl yuvarlatır: kenarlar, Chain, Loop, Radius ve ok tutamacı. Tarayıcıda ücretsiz deneyin."
figure: "Güneydoğudan görülen bir kutu: 8 yarıçaplı FILLETEDGE, sağdaki iki dik kenarını yuvarlatıyor."
sourceHash: "a2882b6bbd54"
---

FILLETEDGE (kenarı fillet) bir 3D katının kenarlarını yuvarlatır. Geçerli yarıçapı bildirir, ardından Enter tuşuna basılana kadar kenar ister: bir tıklama imlecin altındaki kenarı alır (kenar, imleç üzerinden geçerken vurgulanır), yazılan bir nokta da içinden geçen kenarı alır. Kenarlar alındıkça katı, yuvarlatmalar yerinde olmak üzere sonuçta olacağı gibi çizilir. Enter kenarları sayar ve kabul etmek için yeniden Enter tuşuna basmanızı ya da yarıçapı değiştirmenizi ister; bu Enter yuvarlatmaları oluşturur. Yalnızca tek bir katının kenarları alınır: başka bir katınınki <Message id="filletMultipleBodies" />, iki kez alınan bir kenar <Message id="edgeAlreadyPicked" /> iletisini verir.

İki düz yüz arasındaki düz bir kenar çeyrek silindire dönüşür, eğri bir yüz boyunca uzanan bir kenar da, örneğin bir oluğun üst kenarı; bir deliğin, bir ağzın, bir küre üzerindeki boynun ya da bir mil omzunun yuvarlak kenarı bir simit parçasına; başka her kenar da, örneğin bir çıkıntının bir silindirle buluştuğu ya da eğik bir çubuğun bir kutunun üzerinde durduğu yer, boyunca yuvarlanan bir bilyenin bıraktığı banda. Bir köşede buluşan yuvarlatmalar birleştirilir, üç tanesi bir küre parçasıyla; eğri bir yüzün, örneğin farklı yarıçaplı önceki bir yuvarlatmanın ya da bir ağzı enine kesen bir çentiğin üzerinde biten bir yuvarlatma ikisinin kesiştiği yerde biter, yanındaki bir yüzden daha geniş olan ise, AutoCAD'deki gibi, o yüzün karşı kenarının üzerinden, bir yay boyunca da, yuvarlanır ve ötedeki yüzler ona doğru yükseldikleri yerde onu keser. Yarıçap çizime kaydedilir ve bir dahaki sefere yeniden sunulur. Katı katmanını ve özelliklerini korur, ancak onu oluşturan bilgiyi kaybeder: bir kutu artık kutu değildir. Komutun tamamı tek bir geri alma adımıdır. MellowCAD'in 3D'si yalnızca katılardan oluşur ve henüz kısmidir.

## Options

### Chain

Seçtiğiniz kenarı ve ona teğet olan her kenarı birbiri ardına alır: dik kenarları zaten yuvarlatılmış bir bloğun üstünü çevreleyen sekiz kenar gibi. Teğet kenar yoksa <Message id="noTangentChainEdges" /> der ve yalnızca seçilen kenarı alır. <Keyword id="Edge" /> tek tek kenar seçimine geri döner.

### Loop

Bir yüzün çevresindeki her kenarı alır: bir kenar seçin, ardından gösterilen döngü için <Keyword id="Accept" />, kenarın ait olduğu diğer yüzün döngüsü için <Keyword id="Next" /> seçeneğini seçin.

### Radius

Yarıçapı yazılarak ya da iki nokta arasındaki uzaklık olarak ister; 0 ya da daha küçük bir değer <Message id="radiusTooSmall" /> iletisini verir. <Keyword id="Expression" /> yarıçapı bir formül olarak alır. Kabul isteminde, gösterilen yuvarlatmaların yarıçapını değiştirir. İlk yuvarlatmanın ortasındaki ok tutamacı yarıçapı sürükleyerek ayarlar: tıklayın, taşıyın, tıklayın; <Keyword id="eXit" /> ya da Esc onu olduğu gibi bırakır.

## Missing

Karşı kenarı kenardan eğik olarak uzaklaşan bir yüzden daha geniş olan ve AutoCAD'in o kenar boyunca yuvarladığı bir yuvarlatma: burada bir modelleme hatasıyla başarısız olur. Ötedeki eğri bir yüzün keseceği bir yuvarlatma ile önceki iki pahın ya da yuvarlatmanın buluştuğu yerde biten bir yuvarlatma da başarısız olur. Yuvarlatmaların farklı eğimdeki kenarlarda buluştuğu bazı köşeler. İlk kenar dışındaki kenarlarda ok tutamacı ve ondan imlece uzanan çizgi. AutoCAD'in buna da izin verdiği, <Command id="FILLET" /> ile bir katının kenarının seçilmesi. Seçim sırasında yuvarlatmanın mesh olarak çizilmesi ve yüzey nesneleri (surface). Eğik bir düzlemin bir koniyi kestiği kenar boyunca bir yuvarlatma, katının nerede durduğuna bağlı olarak yanlış bir hacimle çıkabilir.

## Questions

### AutoCAD'de 3D katının bir kenarına nasıl fillet atılır?

FILLETEDGE'i çalıştırın, <Keyword id="Radius" /> seçeneğini seçip yarıçapı yazın, kenarları seçin, ardından iki kez Enter tuşuna basın: bir kez seçimi bitirmek, bir kez kabul etmek için. Örnek oturumdaki `8` bir kutunun iki kenarını yuvarlatır.

### Bir yüzün tüm kenarlarına nasıl fillet atılır?

<Keyword id="Loop" /> seçeneğini seçip yüzün bir kenarını seçin, ardından <Keyword id="Accept" /> ya da gösterilen döngü diğer yüz üzerindeyse <Keyword id="Next" /> seçeneğini seçin. Zaten birbirine akan kenarlar için, örneğin kenarları yuvarlatılmış bir bloğun üstünde, <Keyword id="Chain" /> hepsini alır.

### FILLET neden 3D katıda çalışmıyor?

AutoCAD'in <Command id="FILLET" /> komutu bir katının kenarını da yuvarlatır, ancak MellowCAD'inki henüz yuvarlatmaz: FILLETEDGE'i, pah için de <Command id="CHAMFEREDGE" /> komutunu kullanın.

### Fillet yarıçapı nasıl değiştirilir?

Seçimden önce ya da kabul isteminde <Keyword id="Radius" /> seçeneğini seçin ya da ilk yuvarlatmanın ortasındaki ok tutamacını sürükleyin. Son yarıçap bir dahaki sefere sunulur.
