---
title: "AutoCAD VIEW komutu"
metaTitle: "AutoCAD VIEW komutu: adlı ve izometrik görünüm"
description: "AutoCAD VIEW komutu (V, -VIEW) adlı görünümleri nasıl kaydeder ve geri yükler, ortografik ve izometrik görünümlere geçer ve UCS'yi ayarlar. Ücretsiz deneyin."
figure: "Planda çizilmiş basamaklı bir blok: -VIEW ve SW Isometric ile güneybatıdan ve yukarıdan, Gizli görsel stilde görünür."
sourceHash: "6fdc0c0810f8"
---

VIEW görünümü AutoCAD'in on hazır görünümünden birine çevirir (modelin bir yüzüne doğrudan bakan altı ortografik görünüm ve bir köşeden aşağı bakan dört izometrik görünüm) ve kendi görünümlerinizi, onlara geri dönmek için adla saklar. Çizimdeki hiçbir şey kıpırdamaz. VIEW, komut satırı biçimi olan <Command id="-VIEW" /> komutunu çalıştırır: ilk istemi <Keyword id="?" />, <Keyword id="Delete" />, <Keyword id="Orthographic" />, <Keyword id="Restore" />, <Keyword id="Save" />, <Keyword id="sEttings" /> ve <Keyword id="Window" /> seçeneklerini listeler; AutoCAD'in menülerinin yanıtladığı gibi hazır bir görünümün adını da doğrudan kabul eder: <Command id="-VIEW" />, ardından <Keyword id="SWiso" />. Her hazır görünüm çizimin tamamını çerçeveler ve <Message id="regeneratingModel" /> der.

Çizim alanının sol üstündeki görünüm denetimi aynı on görünümü listeler ve <Command id="-VIEW" /> komutunu çalıştırır; ViewCube'un yüzleri ve köşeleri de UCS'yi olduğu gibi bırakarak onlara çevirir. Her VIEW tek bir geri alma adımıdır, bu yüzden <Command id="U" /> görünümü, ayarladığı UCS ile birlikte geri alır; kaydedilen ya da silinen bir görünümü de geri alır. Adlı görünümler çizimde ve bir DXF'in görünüm tablosunda saklanır. Başka bir komutun içinde kesme işaretiyle yazıldığında kaydeder ve listeler, aynı yöne bakan bir görünümü de geri yükler; görünümü döndürecek olanı ise <Message id="requiresRegen" /> ile reddeder. MellowCAD'in 3D'si yalnızca katılardan oluşur ve henüz kısmidir.

## Options

### ?

Kaydedilmiş görünümleri adlarıyla listeler: Enter hepsini listeler; ya da virgülle ayrılmış adlar ve joker karakterler (`*`, `?`) yazın. Her birinin yanında model alanı için `M` yer alır; hiçbiri eşleşmezse <Message id="noMatchingViews" /> der.

### Delete

Adını verdiğiniz görünümleri siler: virgülle ayrılmış adlar ve joker karakterler, büyük ya da küçük harfle. Hiçbir şey demez ya da hiçbiri eşleşmezse <Message id="noMatchingViewNames" /> der; Enter hiçbir şey silmez.

### Orthographic

Bakılacak yüzü sorar, varsayılan <Keyword id="Top" />; bu yüzden orada Enter planı verir: <Keyword id="Top" />, <Keyword id="Bottom" />, <Keyword id="Front" />, <Keyword id="BAck" />, <Keyword id="Left" /> ya da <Keyword id="Right" />. Her biri diktir: Top X'i sağa, Y'yi yukarı; Front X'i sağa, Z'yi yukarı gösterir; alttan görülen Bottom ise X'i sola. İlk istemde yazıldığında her yüz seçenek olmadan da çalışır.

Her biri, <Command id="UCS" /> komutunun ortografik seçeneğinin yaptığı gibi, UCS'yi de önceki UCS ne olursa olsun dünya eksenlerinden, orijini `0,0,0`'da olacak şekilde size doğru çevirir: Front'tan sonra XY düzlemi ön yüzdür, böylece çizdiğiniz şey ekranda düz durur ve UCS'nin adı `*FRONT*` olur. Top'tan sonra dünya eksenlerine sahiptir ve adı `*TOP*` olur.

### Restore

Kaydedilmiş bir görünümü, büyük ya da küçük harfle yazılmış adıyla geri getirir: nereden baktığını, burulmasını (twist), merkezini, yüksekliğini ve genişliğini, pencerenin şimdiki hâline sığdırarak. Onunla kaydedilen UCS'yi ve görsel stilini de geri getirir; yalnız 3D bir stil 2D tel çerçeveyi olduğu gibi bırakır. Kaydedilmemiş bir ad reddedilir ve yeniden sorulur; joker karakter <Message id="invalidViewName" /> der.

### Save

Ekrandaki görünümü UCS ve görsel stille birlikte bir ad altında kaydeder ve <Message id="viewUcsSaved" /> der. Önceden kaydedilmiş bir ad, değiştirilip değiştirilmeyeceğini sorar; varsayılan No'dur. Joker karakter, `<`, `>` ya da tırnak içeren bir ad <Message id="invalidViewName" /> der ve yeniden sorulur; Enter hiçbir şey kaydetmez.

### sEttings

AutoCAD'deki gibi listelenir ama burada henüz yoktur: <Message id="invalidOptionKeyword" /> der.

### Window

Görünümün bir penceresini, göstermeden, bir ad altında kaydeder: adı, ardından iki karşı köşeyi verin. Window görünümü UCS saklamaz ve aynı addaki bir görünümü sormadan değiştirir. Bir köşede Enter ya da yanlış bir yanıt <Message id="invalidWindowSpecification" /> der ve pencereye baştan başlar.

### SWiso

Güneybatı izometrik: önde ve solda kalan köşeden aşağı bakar; ön yüzü, sol yanı ve üstü görür. UCS olduğu gibi kalır. Oturumdaki görünüm budur.

### SEiso

Güneydoğu izometrik: önde ve sağda kalan köşeden aşağı bakar; ön yüzü, sağ yanı ve üstü görür. UCS olduğu gibi kalır.

### NEiso

Kuzeydoğu izometrik: arkada ve sağda kalan köşeden aşağı bakar; arka yüzü, sağ yanı ve üstü görür. UCS olduğu gibi kalır.

### NWiso

Kuzeybatı izometrik: arkada ve solda kalan köşeden aşağı bakar; arka yüzü, sol yanı ve üstü görür. UCS olduğu gibi kalır.

## Missing

<Keyword id="sEttings" />: bir görünümün arka planı, katman anlık görüntüsü, kategorisi, canlı kesiti, ayrıca ayarlanan görsel stili ve görünümün UCS'yi saklayıp saklamadığı (burada her zaman saklar). AutoCAD'de VIEW'un açtığı View Manager. Perspektif görünümler. Hiçbir şey çizilmemişken hazır görünüm yakınlaştırmayı korur; AutoCAD ise çizim sınırlarını çerçeveler. Değişken olarak UCSORTHO ve UCSBASE: ortografik bir görünüm UCS'yi her zaman dünya eksenlerinden hizalar. Hizalanan UCS'nin <Command id="UCS" /> komutunun <Keyword command="UCS" id="Previous" /> listesinde yer alması.

## Questions

### AutoCAD'de görünüm nasıl kaydedilir?

<Command id="-VIEW" /> yazın, ardından <Keyword id="Save" /> ve bir ad: ekrandaki görünüm UCS'siyle birlikte saklanır. <Command id="-VIEW" />, <Keyword id="Restore" /> ve ad onu geri getirir. <Keyword id="Window" /> ise bunun yerine görünümün iki köşeyle seçilen bir penceresini kaydeder.

### AutoCAD'de izometrik görünüm nasıl alınır?

<Command id="-VIEW" /> yazın, sonra güneybatı izometrik için <Keyword id="SWiso" />; <Keyword id="SEiso" />, <Keyword id="NEiso" /> ve <Keyword id="NWiso" /> diğer üç köşeyi verir. Ya da sol üstteki görünüm denetiminde Güneybatı izometrik'i seçin ya da ViewCube'un bir üst köşesine tıklayın. <Command id="VSCURRENT" /> ile <Keyword command="VSCURRENT" id="Hidden" /> arkadaki kenarları gizler.

### Üst görünüm komutu nedir?

<Command id="-VIEW" />, ardından <Keyword id="Top" />; bu UCS'yi de dünya eksenlerine ayarlar. <Command id="PLAN" /> ise geçerli UCS'ye yukarıdan bakar ve onu olduğu gibi bırakır.

### Ön görünümden sonra UCS neden değişti?

Ortografik bir görünüm, çizdiğiniz şey ekranda dursun diye UCS'yi size doğru çevirir; kaydedilmiş bir görünüm ise onunla kaydedilen UCS'yi geri getirir. <Command id="UCS" /> ve Enter World'e döner; <Command id="U" /> görünümü ve UCS'sini birlikte geri alır.

### View Manager nerede?

VIEW, komut satırında <Command id="-VIEW" /> komutunu çalıştırır: View Manager yoktur, ama adlı görünümler vardır: <Keyword id="Save" />, <Keyword id="Restore" />, <Keyword id="Window" />, <Keyword id="Delete" /> ve onları listelemek için <Keyword id="?" />.
