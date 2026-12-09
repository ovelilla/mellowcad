---
title: "AutoCAD 3D çizim örneği: yatak bloğu"
metaTitle: "AutoCAD 3D çizim örneği: yatak bloğu"
description: "AutoCAD 3D'de yatak bloğu modeli: EXTRUDE, birleşim, ardından silindir olarak mil deliği ve iki cıvata deliği çıkarma, adım adım. 3D online ücretsiz."
figure: "Plan görünüşünde 100'e 60 yatak bloğu; göbeği, mil deliği ve delikleri ölçülendirilmiş."
model: "Katı olarak yatak bloğu, güneydoğudan, Kavramsal görsel stilde."
sourceHash: "5579d6bd5a86"
---

Bu yatak bloğunu milimetre olarak modelleyin: köşeleri 10 yarıçaplı, 12 kalınlığında 100'e 60 bir taban; ortasında 40 yüksekliğinde yükselen 40 çapında bir göbek; göbekten geçen 20 çapında bir mil deliği ve tabandan geçen, aralarında 76 bulunan 10 çapında iki cıvata deliği. Taban ve göbek dış çizgilerinden yükseltilir (extrude) ve tek bir katıda birleştirilir; mil deliği ve cıvata delikleri, ondan çıkarılan silindirlerdir.

## Steps

### Planı çizin [#plan]

“Kalın çizgi” katmanında, <Keyword command="RECTANG" id="Fillet" /> değeri `10` olan bir <Command id="RECTANG" />, `0,0` noktasından `100,60` noktasına; ve merkezinde, `50,30` noktasında, <Keyword command="CIRCLE" id="Diameter" /> değeri `40` olan bir çember.

### Tabanı ve göbeği yükseltin [#extrude]

<Command id="EXTRUDE" /> ile dış çizgiyi `12`, ardından çemberi `40` yükseltin: iki katı.

### Birleştirin [#union]

<Command id="UNION" />: ikisini de seçin ve Enter tuşuna basın. Artık tek bir katıdırlar.

### Silindirleri çizin [#holes]

Mil deliği ve bir cıvata deliği, <Command id="CYLINDER" /> ile silindir olarak: mil deliği `50,30` noktasında, <Keyword command="CYLINDER" id="Diameter" /> `20` ve `40` yüksekliğinde; bir cıvata deliği `12,30` noktasında, çapı `10` ve `12` yüksekliğinde. Ardından deliği <Command id="COPY" /> ile `12,30` noktasından `76,0` ötesine kopyalayın.

### Çıkarın [#subtract]

<Command id="SUBTRACT" />: bloğu seçin ve Enter tuşuna basın, ardından üç silindiri seçip Enter. Mil deliği ve cıvata delikleri bloğun içinden geçer.

### Görünümü çevirin [#view]

<Command id="-VIEW" /> ve <Keyword command="VIEW" id="SEiso" />, <Command id="VSCURRENT" /> ve <Keyword command="VSCURRENT" id="Conceptual" />, ardından modeli çerçevelemek için <Command id="ZOOM" /> <Keyword command="ZOOM" id="Extents" /> ve 0.8x.
