---
title: "AutoCAD MASSPROP komutu"
metaTitle: "AutoCAD MASSPROP komutu: hacim, ağırlık merkezi"
description: "AutoCAD MASSPROP 3D katı ve bölgelerin kütle özelliklerini nasıl verir: hacim, alan, ağırlık merkezi, atalet momentleri, .mpr dosyası. Ücretsiz deneyin."
figure: "Orijinde 60 × 40 × 25 boyutlarında bir kutu: MASSPROP hacmini, sınırlayıcı kutusunu, ağırlık merkezini ve momentlerini yazıyor; Enter dosyayı reddediyor."
sourceHash: "a0286a5d599e"
---

MASSPROP 3D katıları ve bölgeleri ölçer. Bunları seçip Enter tuşuna basın: rapor AutoCAD'in sütunlarıyla komut satırına yazılır, ardından komut raporun bir dosyaya yazılıp yazılmayacağını sorar. İkisini de içermeyen bir seçim <Message id="massPropNoneSelected" /> iletisini verir ve komut sona erer.

Katılarda seçim, yoğunluğu 1 olan tek bir cisim olarak ölçülür, bu yüzden kütle hacme eşittir: kütle, hacim, sınırlayıcı kutu, ağırlık merkezi, atalet momentleri, atalet çarpımları ve dönme yarıçapları, hepsi geçerli UCS'ye göre; ardından ağırlık merkezine göre asal momentler ve doğrultuları. Örtüşen katılar iki kez sayılır. UCS'nin XY düzlemindeki bölgeler için: alan, çevre, sınırlayıcı kutu, ağırlık merkezi, atalet momentleri ve atalet çarpımı, dönme yarıçapları ve asal momentler; bu düzlemin dışındaki bir bölge yalnızca alanını, çevresini, sınırlayıcı kutusunu ve ağırlık merkezini verir. Önce bölgeler, sonra katılar gelir; ilk bölgenin düzleminin dışındaki bölgeler dışarıda bırakılır ve sayıları bildirilir. Sayılar çizimin <Command id="UNITS" /> ile ayarlanan hassasiyetinde yazılır ve kesindir; katılarınki yüz yüz integralle hesaplanır. MASSPROP çizimde hiçbir şeyi değiştirmez; şeridinde bunun için düğme bulunmayan AutoCAD'deki gibi yazılarak çalıştırılır.

## Options

### Yes

Varsayılanı <Keyword id="No" /> olan dosya sorusunda: raporu, AutoCAD'in yazdığı gibi satırı satırına bir dosyaya yazar. AutoCAD'de nereye kaydedileceğini bir iletişim kutusu sorar; tarayıcıda o iletişim kutusunun yerini indirme alır ve dosya, çizimin adıyla `.mpr` uzantılı olarak adlandırılır.

## Missing

Mimari ya da mühendislik birimlerinde AutoCAD'in her sayının ardından yazdığı birimler (`sq in`, `cu in`, `lb`): burada sayılardan sonra birim gelmez. Dosya adını seçme ve var olan bir dosyanın yerine yazmadan önceki soru. Orijinden uzakta AutoCAD büyük sayıları üslü biçimde yazar ve basamak kaybeder; son basamağı da kendi yuvarlaması yüzünden farklı olabilir: MellowCAD'inkiler kesindir. İki asal momenti eşit olan bir katı için AutoCAD'in yuvarlamasının seçtiği doğrultu çifti.

## Questions

### AutoCAD'de 3D katının hacmi nasıl bulunur?

MASSPROP'u çalıştırın, katıyı seçip Enter tuşuna basın: Volume, raporun ikinci satırıdır. Örnek oturumdaki 60 × 40 × 25 boyutlarındaki kutu 60000 verir. Bitirmek için dosya sorusunda Enter tuşuna basın.

### Bir şeklin ağırlık merkezi nasıl bulunur?

<Command id="REGION" /> ile onu bir bölge ya da bir katı yapın, ardından MASSPROP'u çalıştırıp onu seçin: Centroid satırı, geçerli UCS'de X ve Y değerlerini, katı için Z değerini de verir.

### MASSPROP neden katı ya da bölge seçilmedi diyor?

Seçtiğiniz şey ikisi de değildir: çizgilerin, polyline'ların, çemberlerin ve taramaların kütle özellikleri yoktur, içinde katı bulunan bir blok da katı değildir. Kapalı şekilleri <Command id="REGION" /> ile bölgelere ya da <Command id="EXTRUDE" /> ile katılara dönüştürün.

### Kütle neden hacme eşit?

MASSPROP, AutoCAD'deki gibi 1 yoğunlukla ölçer: burada katıların malzemesi yoktur. Gerçek kütle için hacmi malzemenin yoğunluğuyla çarpın.
