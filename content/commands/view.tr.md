---
title: "AutoCAD VIEW komutu"
metaTitle: "AutoCAD VIEW komutu: izometrik ve üst görünüm"
description: "AutoCAD VIEW komutu (V, -VIEW) altı ortografik ve dört izometrik görünüme nasıl geçer, her ortografik görünüm hangi UCS'yi ayarlar. Ücretsiz deneyin."
figure: "Planda çizilmiş basamaklı bir blok: -VIEW ve SW Isometric ile güneybatıdan ve yukarıdan, Gizli görsel stilde görünür."
sourceHash: "261c8657f5f7"
---

VIEW görünümü AutoCAD'in on hazır görünümünden birine çevirir: modelin bir yüzüne doğrudan bakan altı ortografik görünüm ve bir köşeden aşağı bakan dört izometrik görünüm. Çizimdeki hiçbir şey kıpırdamaz. VIEW, komut satırı biçimi olan <Command id="-VIEW" /> komutunu çalıştırır: ilk istemi <Keyword id="Orthographic" /> seçeneğini listeler, o da ardından yüzü sorar; AutoCAD'in menülerinin yanıtladığı gibi bir görünümün adını da doğrudan kabul eder: <Command id="-VIEW" />, ardından <Keyword id="SWiso" />. Her görünüm çizimin tamamını çerçeveler ve <Message id="regeneratingModel" /> der.

Çizim alanının sol üstündeki görünüm denetimi aynı on görünümü listeler ve <Command id="-VIEW" /> komutunu çalıştırır; ViewCube'un yüzleri ve köşeleri de UCS'yi olduğu gibi bırakarak onlara çevirir. Her VIEW tek bir geri alma adımıdır, bu yüzden <Command id="U" /> görünümü, ayarladığı UCS ile birlikte geri alır. Başka bir komutun içinde kesme işaretiyle yazıldığında <Message id="requiresRegen" /> ile reddeder. MellowCAD'in 3D'si yalnızca katılardan oluşur ve henüz kısmidir.

## Options

### Orthographic

Bakılacak yüzü sorar, varsayılan <Keyword id="Top" />; bu yüzden orada Enter planı verir: <Keyword id="Top" />, <Keyword id="Bottom" />, <Keyword id="Front" />, <Keyword id="BAck" />, <Keyword id="Left" /> ya da <Keyword id="Right" />. Her biri diktir: Top X'i sağa, Y'yi yukarı; Front X'i sağa, Z'yi yukarı gösterir; alttan görülen Bottom ise X'i sola. İlk istemde yazıldığında her yüz seçenek olmadan da çalışır.

Her biri, <Command id="UCS" /> komutunun ortografik seçeneğinin yaptığı gibi, UCS'yi de önceki UCS ne olursa olsun dünya eksenlerinden, orijini `0,0,0`'da olacak şekilde size doğru çevirir: Front'tan sonra XY düzlemi ön yüzdür, böylece çizdiğiniz şey ekranda düz durur ve UCS'nin adı `*FRONT*` olur. Top'tan sonra dünya eksenlerine sahiptir ve adı `*TOP*` olur.

### SWiso

Güneybatı izometrik: önde ve solda kalan köşeden aşağı bakar; ön yüzü, sol yanı ve üstü görür. UCS olduğu gibi kalır. Oturumdaki görünüm budur.

### SEiso

Güneydoğu izometrik: önde ve sağda kalan köşeden aşağı bakar; ön yüzü, sağ yanı ve üstü görür. UCS olduğu gibi kalır.

### NEiso

Kuzeydoğu izometrik: arkada ve sağda kalan köşeden aşağı bakar; arka yüzü, sağ yanı ve üstü görür. UCS olduğu gibi kalır.

### NWiso

Kuzeybatı izometrik: arkada ve solda kalan köşeden aşağı bakar; arka yüzü, sol yanı ve üstü görür. UCS olduğu gibi kalır.

## Missing

Adlı görünümler: ilk istemin listelediği tek seçenek <Keyword id="Orthographic" /> seçeneğidir; AutoCAD'inki `?`, Delete, Restore, Save, sEttings ve Window seçeneklerini de listeler; orada yazılan bir ad reddedilir. AutoCAD'de VIEW'un açtığı View Manager. Hiçbir şey çizilmemişken görünüm yakınlaştırmayı korur; AutoCAD ise çizim sınırlarını çerçeveler. Değişken olarak UCSORTHO ve UCSBASE: ortografik bir görünüm UCS'yi her zaman dünya eksenlerinden hizalar. Hizalanan UCS'nin <Command id="UCS" /> komutunun <Keyword command="UCS" id="Previous" /> listesinde yer alması.

## Questions

### AutoCAD'de izometrik görünüm nasıl alınır?

<Command id="-VIEW" /> yazın, sonra güneybatı izometrik için <Keyword id="SWiso" />; <Keyword id="SEiso" />, <Keyword id="NEiso" /> ve <Keyword id="NWiso" /> diğer üç köşeyi verir. Ya da sol üstteki görünüm denetiminde Güneybatı izometrik'i seçin ya da ViewCube'un bir üst köşesine tıklayın. <Command id="VSCURRENT" /> ile <Keyword command="VSCURRENT" id="Hidden" /> arkadaki kenarları gizler.

### Üst görünüm komutu nedir?

<Command id="-VIEW" />, ardından <Keyword id="Top" />; bu UCS'yi de dünya eksenlerine ayarlar. <Command id="PLAN" /> ise geçerli UCS'ye yukarıdan bakar ve onu olduğu gibi bırakır.

### Ön görünümden sonra UCS neden değişti?

Ortografik bir görünüm, çizdiğiniz şey ekranda dursun diye UCS'yi size doğru çevirir. <Command id="UCS" /> ve Enter World'e döner; <Command id="U" /> görünümü ve UCS'sini birlikte geri alır.

### İzometrik görünüm ile izometrik çizim aynı şey mi?

Hayır. İzometrik görünüm bir 3D modele bir köşeden bakar. İzometrik çizim ise 2D'dir; SNAP'in, MellowCAD'de henüz olmayan izometrik stiliyle izometrik düzlemler üzerinde çizilir.

### View Manager nerede?

VIEW, komut satırında <Command id="-VIEW" /> komutunu çalıştırır: View Manager yoktur ve adlı görünümler (Save, Restore) burada henüz yok.
