---
title: "AutoCAD PRESSPULL komutu"
metaTitle: "AutoCAD PRESSPULL komutu: yüzey ve alan çekme"
description: "AutoCAD PRESSPULL tıkladığınızı nasıl iter ya da çeker: kapalı bir nesne, nesnelerle çevrili bir alan, bir katının yüzeyi. Tarayıcıda ücretsiz deneyin."
figure: "Bir dikdörtgen ile bir çember arasındaki alan 8 aşağı itilmiş: delikli bir plaka, güneydoğudan Gizli görsel stilde görülüyor."
sourceHash: "1f06a970bb0e"
---

PRESSPULL tıkladığınız şeyi extrude eder: kapalı bir nesneyi, nesnelerin tıklama noktası çevresinde kapattığı bir alanı ya da bir 3D katının düz bir yüzeyini. Tıklayın, ardından yüksekliği yazın ya da imleci hareket ettirip tıklayın: pozitif yükseklik çeker, negatif yükseklik iter. Kapalı bir nesne ya da bir alan, <Command id="EXTRUDE" /> komutunun oluşturacağı yeni bir katı olur ve nesneler yerinde kalır; sayfadaki örnek oturumda görüldüğü gibi, bir alanın adaları katıda delik olur. Bir yüzey ise prizmasını katısına ekler ya da ondan çıkarır: bir kutunun üst yüzeyi çekilirse kutu yükselir. İstem, Enter tuşuna basılana kadar sonraki tıklama için yeniden gelir; işlemin tamamı Geri al ile geri alınan tek adımdır.

Ctrl tuşunu basılı tuttuğunuzda tıklamanın alacağı yüzey vurgulanır; Ctrl+tıklama ise bunun yerine o yüzeyi öteler, komşu yüzeyler de onunla buluşacak şekilde uzatılır; böylece eğimli bir yan yüzey eğimini korur. AutoCAD'de olduğu gibi PRESSPULL tıklamayla çalışır: ilk isteminde yazılan bir sayıya ya da noktaya <Message id="presspullClick" /> ile yanıt verir ve istemi yeniden sorar.

## Options

### Multiple

Yükseklik isteminde ya da öteleme mesafesi isteminde: eklemek için tıklamaya devam edin (kapalı nesneler ve alanlar ya da tek bir katının yüzeyleri), ardından Enter tuşuna basın; tek bir yükseklik hepsine uygulanır. Bir nesneden ya da alandan sonra tıklanan bir yüzey dikkate alınmaz.

## Missing

Süpürülmüş bir katının (SWEEP) düz yan yüzeyi reddedilir. AutoCAD'in de ötelediği eğri bir yüzey burada bulunamaz: tıklama hiçbir yüzey bulmaz. Komşu yüzeyleri koni, küre ya da simit olan, düzlemlerle eğri yüzeyleri birlikte içeren ya da bir yüzeyi karşısındakinin içinden geçirecek bir ötelemede katı olduğu gibi bırakılır. IMPRINT ve IMPLIEDFACE ile bir yüzey üzerinde oluşan alanlar ve Ctrl+Shift+E yoktur. AutoCAD'in bir yüzey nesnesine (surface) extrude ettiği açık bir nesne kabul edilmez: henüz yüzey nesneleri yoktur. Sürüklerken önizleme, katının alacağı son biçimi değil, yüzeyin prizmasını ya da yeni katıyı gösterir; bir yüzey de yalnızca Ctrl ile vurgulanır. UCS düzleminin dışında sınırlanan bir alan test edilmemiştir.

## Questions

### PRESSPULL ile EXTRUDE arasındaki fark nedir?

<Command id="EXTRUDE" /> seçtiğiniz kapalı nesneleri alır, onları DELOBJ değişkenine göre siler ve bir yön, koniklik (taper) ve ifade (expression) seçeneği sunar. PRESSPULL ise tıklamaları alır (kapalı bir nesne, birkaç nesnenin içindeki alan ya da bir katının yüzeyi; yüzeyi o katıya ekler ya da ondan keser) ve nesneleri korur. Bir nesneden ikisi de aynı katıyı oluşturur.

### Bir katının yüzeyi nasıl extrude edilir?

PRESSPULL komutunu çalıştırın, yüzeye tıklayın ve mesafeyi verin: pozitif mesafe yüzeyi dışarı çeker ve katı büyür, negatif mesafe içeri iter. Bunun yerine yüzeyi ötelemek için tıklarken Ctrl tuşunu basılı tutun. Şimdilik yalnızca düz yüzeyler.

### PRESSPULL neden çalışmıyor?

Kapalı bir şeye tıklanmasını bekler. PRESSPULL ilk isteminde yazılan bir sayıya ya da noktaya, açık bir nesneye ya da eğri bir yüzeye yapılan tıklamaya <Message id="presspullClick" /> ile yanıt verir ve yeniden sorar. Kapalı bir nesneye, nesnelerin planda kapattığı bir alanın içine ya da bir katının düz yüzeyine tıklayın.

### PRESSPULL kısayolu var mı?

Kısayolu yoktur: PRESSPULL ya da AutoCAD'in her dil sürümünde `_PRESSPULL` yazın. AutoCAD'in bu komut için kullandığı Ctrl+Shift+E henüz eklenmedi.
