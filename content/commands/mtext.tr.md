---
title: "AutoCAD MTEXT komutu"
metaTitle: "AutoCAD MTEXT komutu (T): çok satırlı yazı"
description: "AutoCAD MTEXT (T) komutu nasıl kullanılır: iki köşe ya da Width, Height, Justify ve Line spacing; tek nesnede paragraflar. Tarayıcıda ücretsiz deneyin."
figure: "Kutu içinde bir not: önce yükseklik ayarlanmış, sonra karşı köşe verilmiş; tek paragraf aradaki genişliğe göre satır kaydırmış."
sourceHash: "0177fafe871f"
---

MTEXT çok satırlı yazı yazar: belirli bir genişlikte satır kaydıran paragraflardan oluşan tek bir nesne. Birinci köşeyi ve karşı köşeyi seçersiniz, aradaki kutu genişliği belirler; ardından yerinde açılan bir düzenleyicide yazarsınız: Enter yeni bir paragraf başlatır, Ctrl+Enter ya da çerçevenin dışına bir tıklama yazıyı korur. Düzenleyici açıkken şerit Yazı düzenleyici sekmesini gösterir; orada seçilen stil, yükseklik ya da hizalama tüm yazıya uygulanır. Bir şey yazılmışken Esc tuşuna basılırsa, AutoCAD'in Unsaved Changes iletişim kutusu gibi, yazının kaydedilip kaydedilmeyeceği sorulur. Her biri ayrı bir nesne olan satırlar için <Command id="TEXT" /> kullanın.

İlk satır geçerli stili ve yüksekliği bildirir. Her seçenek karşı köşe isteminde sorulur ve yine o isteme döner; böylece kutu kapanmadan önce aynı çalıştırmada yükseklik, hizalama ve diğerleri ayarlanır. Sözcükler, satırın genişliği aşacağı yerde alt satıra kayar; genişlikten uzun bir sözcük genişliğin dışına taşar. Yükseklik <Command id="TEXT" /> ile ortaktır ve çizimde saklanır; hizalama, döndürme ve satır aralığı her çalıştırmada varsayılanlarından başlar. <Command id="-MTEXT" /> aynı soruları sorar, ardından yazıyı komut satırında, satır satır alır.

## Options

### Height

Yazı yüksekliğini ayarlar: değer yazılır ya da birinci köşeden bir noktaya olan mesafe olarak verilir; sıfırdan büyük olmalıdır. Sonraki çalıştırma için ve <Command id="TEXT" /> için de geçerli kalır.

### Justify

Yazının kutunun dokuz noktasından hangisine asılacağını ayarlar: varsayılan olarak sol üst, ya da istemin sıraladığı gibi üst, orta ve alt; her biri sol, orta ve sağ ile. Kutu hangi yöne sürüklenmiş olursa olsun yazı kutunun o noktasından asılır.

### Line spacing

Önce türü sorar: daha uzun harfli bir satıra yer açan at least (varsayılan) ya da exactly; ardından `2x` gibi x ile yazılan bir çarpan ya da bir mesafe. Tek satır aralığı 1x'tir; çarpan 0.25x ile 4x arasındadır.

### Rotation

Kutuyu ve yazısını, yazılan ya da birinci köşeden gösterilen bir açı kadar döndürür.

### Style

Bir yazı stilini adıyla geçerli yapar; <Keyword id="?" /> çizimdeki stilleri listeler, çizimde olmayan bir ad reddedilir. Stiller, <Command id="STYLE" /> komutunun açtığı Yazı stili iletişim kutusunda oluşturulur.

### Width

Karşı köşe yerine genişliği sorar: değer yazılır ya da bir noktaya olan mesafe olarak verilir; ardından düzenleyici açılır. 0 genişlik ya da Enter, satırları kaydırmadan bırakır; her satır yazıldığı kadar uzun olur.

## Missing

AutoCAD 2027'nin karşı köşe isteminde listelediği Columns sunulmaz. Yazının içindeki biçimlendirme, örneğin bir sözcüğün yüksekliği, yazı tipi ya da rengi, yığılmış kesirler ya da alt çizgi, çizilmez ve uygulanmaz; düzenleyicide cetvel, sekme durakları, girintiler ya da listeler yoktur, çizim üzerinde yazma imleci de yoktur. Şeridin Yazı düzenleyici sekmesinde stil galerisi, yükseklik, Hizalama ve Yazı düzenleyiciyi kapat bulunur; ama AutoCAD'deki Annotative, Mask, biçimlendirme, madde işaretleri ve numaralandırma, satır aralığı ve paragraf hizalama, Insert, Spell Check, Tools ve Options yoktur; ayrıca buradaki yükseklik tüm yazıyı değiştirir, AutoCAD'deki ise bundan sonra yazılacak metnin yüksekliğini ayarlar. Arka plan maskesi ya da yazı çerçevesi, tanımlı yükseklik, açıklayıcı (annotative) ölçekleme ve köşelerinde Düğüm kenetlemesi yoktur; kutusunun içine yapılan bir tıklama harflerine denk gelmese bile yazıyı seçer, AutoCAD'de ise hiçbir şey seçilmez.

## Questions

### AutoCAD'de MTEXT kısayolu nedir?

`T` ya da `MT`, ardından Enter ya da Space tuşu; AutoCAD'in her dil sürümünde `_MTEXT`. <Command id="-MTEXT" />, yani `-T`, aynı soruları sorar ve yazıyı komut satırında alır.

### Çok satırlı yazıda yeni satıra nasıl geçilir?

Enter tuşuna basın: yeni bir paragraf başlar. Bir paragrafın içinde satırlar kutunun genişliğinde kendiliğinden alt satıra kayar. Ctrl+Enter ya da çerçevenin dışına bir tıklama düzenleyiciyi kapatır ve yazıyı korur.

### Çok satırlı yazının genişliği nasıl değiştirilir?

Yazıyı seçin ve yanındaki tutamacı sürükleyin: genişlik değiştikçe yazı, hizalama noktasına göre yeniden satır kaydırır. Özellikler paletindeki Tanımlı genişlik bunu sayıyla yapar, satır aralığı satırları da aralığı değiştirir.

### MTEXT tek satırlı yazıya nasıl dönüştürülür?

<Command id="EXPLODE" /> ile patlatın: AutoCAD'de olduğu gibi her satırı, bulunduğu yerde sola yaslı bir <Command id="TEXT" /> olur. Yazıyı düzenleyicisinde yeniden yazmak içinse üzerine çift tıklayın.
