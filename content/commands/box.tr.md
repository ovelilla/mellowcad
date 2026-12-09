---
title: "AutoCAD BOX komutu"
metaTitle: "AutoCAD BOX komutu: 3D kutu çizimi"
description: "AutoCAD BOX ile 3D katı kutu nasıl çizilir, istem istem: iki köşe ve yükseklik, Center, Cube, Length ve 2Point. Tarayıcıda ücretsiz deneyin."
figure: "İki köşe ve bir yükseklikle çizilen 60'a 40'a 25'lik bir kutu, Gizli görsel stilinde güneydoğudan görünüş."
sourceHash: "f272a5f0c236"
---

BOX, kenarları UCS'nin eksenleri boyunca uzanan bir 3D katı kutu çizer: ilk köşeyi, diğer köşeyi, ardından yüksekliği verin. Yükseklik UCS'nin Z ekseni boyunca yükselir, negatif bir yükseklik aşağı gider; bir nokta ise yüksekliği köşeye olan uzaklığıyla verir. İlkinden farklı bir Z'de verilen bir köşe, sormadan yüksekliği belirler. Son yükseklik ve bir küpün ya da Length'in son uzunluğu ve genişliği, Enter'ın kabul ettiği varsayılanlar olarak önerilir; bunlar diğer temel katılar ve <Command id="EXTRUDE" /> ile paylaşılır. Kutu geçerli katmanda durur ve Geri al onu tek adımda geri alır.

Kutu boyutlarını korur: <Command id="LIST" /> konumunu, uzunluğunu, genişliğini, yüksekliğini ve dönüşünü gösterir; Özellikler paleti ilk dördünü yazmanıza izin verir. Tutamaçları onu taşır, uzatır ve plan dışındayken yüksekliğini ayarlar. <Command id="UNION" />, <Command id="SUBTRACT" /> ve MellowCAD'in yalnızca katılardan oluşan ve henüz kısmi olan 3D'sinin geri kalanı için bir 3D katıdır.

## Options

### Center

İlk istemde: merkezi, ardından bir köşeyi, <Keyword id="Cube" /> ya da <Keyword id="Length" /> sorar. Kutu, yükseklikte de, noktaya göre ortalanır.

### Cube

Diğer köşede: yazılan ya da gösterilen bir uzunluk sorar ve her kenarı o uzunlukta bir küp yapar. Yazılan bir uzunluk imlece doğru, negatif bir uzunluk imleçten uzağa gider.

### Length

Diğer köşede: uzunluğu, ardından genişliği sorar. Uzunluk imlece doğru gider, böylece kutu açılı durabilir; genişlik imlecin bulunduğu tarafa gider.

### 2Point

Yükseklikte: iki nokta sorar; yükseklik bu iki nokta arasındaki uzaklıktır.

## Missing

AutoCAD'in Enter ile aralarında dolaştığı, sıcak bir tutamaçtan Move, Rotate, Scale ve Mirror. AutoCAD'in kendi 3D komutları (3DSCALE, MIRROR3D, ROTATE3D, ALIGN, 3DALIGN) ve onların gizmoları: <Command id="3DMOVE" /> ve <Command id="3DROTATE" /> kutuyu kendi gizmolarıyla taşır ve döndürür. AutoCAD'in köşeyi, uzunluğu ve genişliği verirken çizdiği noktalı ölçüler. Kenarlarının <Command id="FILLET" /> ve <Command id="CHAMFER" /> ile işlenmesi; bunu <Command id="FILLETEDGE" /> ve <Command id="CHAMFEREDGE" /> yapar. Katı geçmişi grubunun Record History ve Show History seçenekleri ve Material satırı. <Command id="VSCURRENT" /> komutunda 2D tel çerçeve, Gizli ve Kavramsal dışında eksik olan görsel stiller.

## Questions

### AutoCAD'de 3D kutu nasıl çizilir?

BOX'u çalıştırın, bir köşeyi, ardından karşı köşeyi, sonra yüksekliği verin: `0,0`, `60,40` ve `25` oturumdaki kutuyu çizer. Karşı köşe yerine <Keyword id="Length" /> ve bir genişlik, kutuyu herhangi bir açıya döndürür.

### Kutu neden dikdörtgen gibi görünüyor?

Ona yukarıdan, planda bakıyorsunuz. Görünümü çevirin: ViewCube'un bir köşesi, <Command id="-VIEW" /> ve <Keyword command="VIEW" id="SEiso" />, ya da <Command id="3DORBIT" />. <Command id="VSCURRENT" /> ile <Keyword command="VSCURRENT" id="Hidden" />, arkada kalan kenarları gizler.

### Küp nasıl çizilir?

İlk köşeyi verin, ardından <Keyword id="Cube" /> seçin ve bir kenarın uzunluğunu yazın.

### Merkezinden kutu nasıl çizilir?

<Keyword id="Center" /> seçin ve merkez noktasını, ardından bir köşeyi, <Keyword id="Cube" /> ya da <Keyword id="Length" /> verin: kutu, yükseklikte de, noktaya göre ortalanır.
