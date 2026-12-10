---
title: "AutoCAD PRESSPULL komutu"
metaTitle: "AutoCAD PRESSPULL komutu: yüz ve alan çekme"
description: "AutoCAD PRESSPULL tıkladığınızı nasıl iter ya da çeker: kapalı bir nesne, nesnelerle çevrili bir alan, bir katının yüzü. Tarayıcıda ücretsiz deneyin."
figure: "Bir dikdörtgen ile bir çember arasındaki alan 8 aşağı itilmiş: delikli bir plaka, güneydoğudan Gizli görsel stilde görülüyor."
sourceHash: "1f06a970bb0e"
---

PRESSPULL tıkladığınız şeyi extrude eder: kapalı bir nesneyi, nesnelerin tıklama noktası çevresinde kapattığı bir alanı ya da bir 3D katının düz bir yüzünü. Tıklayın, ardından yüksekliği yazın ya da imleci hareket ettirip tıklayın: pozitif yükseklik çeker, negatif yükseklik iter. Kapalı bir nesne ya da bir alan, <Command id="EXTRUDE" /> komutunun oluşturacağı yeni bir katı olur ve nesneler yerinde kalır; sayfadaki örnek oturumda görüldüğü gibi, bir alanın adaları katıda delik olur. Bir yüz ise prizmasını katısına ekler ya da ondan çıkarır: bir kutunun üst yüzü çekilirse kutu yükselir. İstem, Enter tuşuna basılana kadar sonraki tıklama için yeniden gelir; işlemin tamamı Geri al ile geri alınan tek adımdır.

Ctrl tuşunu basılı tuttuğunuzda tıklamanın alacağı yüz vurgulanır; Ctrl+tıklama ise bunun yerine o yüzü öteler, komşu yüzler de onunla buluşacak şekilde uzatılır; böylece eğimli bir yan yüz eğimini korur. AutoCAD'de olduğu gibi PRESSPULL tıklamayla çalışır: ilk isteminde yazılan bir sayıya ya da noktaya <Message id="presspullClick" /> ile yanıt verir ve istemi yeniden sorar.

## Options

### Multiple

Yükseklik isteminde ya da öteleme mesafesi isteminde: eklemek için tıklamaya devam edin (kapalı nesneler ve alanlar ya da tek bir katının yüzleri), ardından Enter tuşuna basın; tek bir yükseklik hepsine uygulanır. Bir nesneden ya da alandan sonra tıklanan bir yüz dikkate alınmaz.

## Missing

Süpürülmüş bir katının (SWEEP) düz yan yüzü reddedilir. AutoCAD'in de ötelediği eğri bir yüz burada bulunamaz: tıklama hiçbir yüz bulmaz. Komşu yüzleri koni, küre ya da simit olan, düzlemlerle eğri yüzleri birlikte içeren ya da bir yüzü karşısındakinin içinden geçirecek bir ötelemede katı olduğu gibi bırakılır. IMPRINT ve IMPLIEDFACE ile bir yüz üzerinde oluşan alanlar ve Ctrl+Shift+E yoktur. AutoCAD'in bir yüzey nesnesine (surface) extrude ettiği açık bir nesne kabul edilmez: henüz yüzey nesneleri yoktur. Sürüklerken önizleme, katının alacağı son biçimi değil, yüzün prizmasını ya da yeni katıyı gösterir; bir yüz de yalnızca Ctrl ile vurgulanır. UCS düzleminin dışında sınırlanan bir alan test edilmemiştir.

## Questions

### PRESSPULL ile EXTRUDE arasındaki fark nedir?

<Command id="EXTRUDE" /> seçtiğiniz kapalı nesneleri alır, onları DELOBJ değişkenine göre siler ve bir yön, koniklik (taper) ve ifade (expression) seçeneği sunar. PRESSPULL ise tıklamaları alır (kapalı bir nesne, birkaç nesnenin içindeki alan ya da bir katının yüzü; yüzü o katıya ekler ya da ondan keser) ve nesneleri korur. Bir nesneden ikisi de aynı katıyı oluşturur.

### Bir katının yüzü nasıl extrude edilir?

PRESSPULL komutunu çalıştırın, yüze tıklayın ve mesafeyi verin: pozitif mesafe yüzü dışarı çeker ve katı büyür, negatif mesafe içeri iter. Bunun yerine yüzü ötelemek için tıklarken Ctrl tuşunu basılı tutun. Şimdilik yalnızca düz yüzler.

### PRESSPULL neden çalışmıyor?

Kapalı bir şeye tıklanmasını bekler. PRESSPULL ilk isteminde yazılan bir sayıya ya da noktaya, açık bir nesneye ya da eğri bir yüze yapılan tıklamaya <Message id="presspullClick" /> ile yanıt verir ve yeniden sorar. Kapalı bir nesneye, nesnelerin planda kapattığı bir alanın içine ya da bir katının düz yüzüne tıklayın.

### PRESSPULL kısayolu var mı?

Kısayolu yoktur: PRESSPULL ya da AutoCAD'in her dil sürümünde `_PRESSPULL` yazın. AutoCAD'in bu komut için kullandığı Ctrl+Shift+E henüz eklenmedi.
