---
title: "AutoCAD 2D çizim örneği: conta"
metaTitle: "AutoCAD başlangıç çizim örneği: conta"
description: "AutoCAD'de conta çizimi: köşeleri yuvarlatılmış plaka, merkez deliği, birinden kopyalanan dört delik, eksen çizgileri ve ölçüler, adım adım, ücretsiz."
figure: "Ölçülendirilmiş 120'ye 80 conta."
sourceHash: "dc5c0e2b45b8"
---

Bu contayı milimetre olarak çizin: köşeleri 10 yarıçapla yuvarlatılmış 120'ye 80 bir plaka, ortasında 40 çapında bir merkez deliği ve merkezleri kenarlardan 12 içeride, 10 çapında dört delik; merkez deliğinin eksen çizgileri ve ölçüler. Her şey yazılarak girilir: bir komutun ilk noktası yazdığınız yerdedir, ondan sonraki her nokta son noktadan ölçülür. Dış çizgi, eksen çizgileri ve ölçüler kendi katmanlarına konur.

## Steps

### Dış çizgiyi çizin [#outline]

Katman denetiminde “Kalın çizgi” katmanını geçerli yapın. <Command id="RECTANG" /> plakayı tek seferde çizer: <Keyword command="RECTANG" id="Fillet" /> seçeneğini seçip yarıçapı, `10`, yazın; ardından ilk köşeyi, `0,0`, ve ilkinden ölçülen diğer köşeyi, `120,80`.

### Merkez deliğini çizin [#bore]

Plakanın ortasında, `60,40` noktasında <Command id="CIRCLE" />: <Keyword command="CIRCLE" id="Diameter" /> seçeneğini seçin ve `40` yazın.

### Delikleri kopyalayın [#holes]

Bir delik çizin, `12,12` noktasında <Keyword command="CIRCLE" id="Diameter" /> değeri `10` olan bir çember; sonra onu <Command id="COPY" /> ile kopyalayın: çemberi seçin, Enter tuşuna basın, merkezini, `12,12`, temel nokta olarak alın ve her kopyanın oradan nereye konacağını yazın: `96,0`, sonra `96,56`, sonra `0,56`. Enter tuşu kopyalamayı bitirir.

### Eksen çizgilerini çizin [#centreLines]

“Eksen çizgisi” katmanını geçerli yapın. <Command id="LINE" /> ile çizilen iki çizgi merkez deliğinin merkezinde kesişir ve kenarının 6 ötesine uzanır: `60,14` noktasından `0,52` yukarı; `34,40` noktasından `52,0` yatay. Enter tuşu her birini bitirir.

### Ölçülendirin [#dimensions]

“Ölçüler” katmanını geçerli yapın. <Command id="DIMLINEAR" /> iki nokta ve ardından ölçü çizgisinin yerini alır: `0,10` noktasından `120,0` ötesine uzunluk, alta yerleştirilmiş; sağda yükseklik; deliklerin aralıkları, 96 ve 56. İstemlerinde yazılan bir nokta hiçbir nesneye dokunmaz; bu yüzden bu ölçülerin her biri ilişkisel olmayan ölçü olarak oluşturulur ve komut satırı bunu bildirir. <Command id="DIMDIAMETER" /> bir çember seçer ve çapını yerleştirir: önce merkez deliğinin, sonra bir deliğin.
