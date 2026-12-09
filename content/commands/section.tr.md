---
title: "AutoCAD SECTION komutu"
metaTitle: "AutoCAD SECTION komutu (SEC): 3D katı kesiti"
description: "AutoCAD SECTION (SEC) bir düzlemin 3D katıları kestiği yerde nasıl bölge oluşturur: 3points, Object, Zaxis, View, XY, YZ, ZX. Ücretsiz deneyin."
figure: "İçinden delik geçen bir blok, deliğin merkezinden geçen ZX düzlemiyle kesilmiş: SECTION kesit profilini oluşturur; öne taşınan profil, aralarında deliğin boşluğu olan iki dikdörtgendir."
sourceHash: "145e1e254bd2"
---

SECTION (kesit) 3D katıların kesitini çıkarır: bir düzlemin her katıyı kestiği yerde bir bölge oluşturur, katılar ise olduğu gibi kalır. Enter tuşuna basılana kadar katıları sorar: AutoCAD 2027'de olduğu gibi, komuttan önce seçilmiş bir küme bırakılır ve yeniden sorulur, katı olmayan nesneler atlanır, hiç katı içermeyen bir küme için <Message id="noSolidsSelected" /> der. Ardından düzlemi sorar: varsayılan olarak düzlem üzerinde üç nokta verirsiniz; seçenekler, <Command id="SLICE" /> komutunda olduğu gibi, düzlemi başka yollarla verir.

Düzlemin kestiği her katı, düzlem üzerinde yer alan kendi bölgesini alır: içinden delik geçen bir blok, deliğin boşluğuyla birlikte dış hattı verir; ekseni boyunca kesilen bir silindir bir dikdörtgen verir. Bir katının yüzeylerinden biri üzerindeki düzlem o yüzeyi verir. Düzlemin ıskaladığı bir katı için <Message id="sectionMissedOne" /> der. Bölgeler katının değil, geçerli katmanın ve geçerli özelliklerin değerlerini alır; <Command id="MOVE" /> görmek için birini dışarı taşır, <Command id="AREA" /> ve <Command id="MASSPROP" /> onu ölçer, <Command id="EXTRUDE" /> onu bir katıya dönüştürür. Komutun tamamı tek bir geri alma adımıdır. MellowCAD'de 3D yalnızca katılardan oluşur ve henüz kısmidir.

## Options

### Object

Seçtiğiniz bir nesnenin düzlemini alır: çember, elips, yay, 2D spline ya da 2D polyline.

### Zaxis

Düzlem üzerinde bir nokta, ardından düzlemin Z ekseni, yani ona dik çizgi üzerinde bir nokta sorar.

### View

Verdiğiniz bir noktadan geçen, ekrana paralel düzlem.

### XY

Verdiğiniz bir noktadan geçen UCS'nin XY düzlemi: belirli bir yükseklikteki nokta orada yatay bir kesit oluşturur. Enter UCS'nin orijinini alır.

### YZ

Verdiğiniz bir noktadan geçen UCS'nin YZ düzlemi; Enter UCS'nin orijinini alır.

### ZX

Verdiğiniz bir noktadan geçen UCS'nin ZX düzlemi; Enter UCS'nin orijinini alır. Örnek oturumdaki kesit, deliğin merkezinden geçen bu düzlemdir.

### 3points

Düzlem üzerinde üç nokta; düzlem böylece herhangi bir yöne eğilebilir. İlk istemin varsayılanıdır; bu yüzden orada verilen bir nokta üç noktanın ilkidir.

## Missing

MellowCAD'de olmayan yüzey nesneleri (surface) ve mesh'ler desteklenmez. AutoCAD'in kabul ettiği düzlemsel bir 3D polyline, düzlem nesnesi olarak kullanılamaz. <Command id="SLICE" /> komutunun henüz hesaplayamadığı, bir Boolean işleminin başarısız olduğunu bildiren kesimler burada da yapılamaz. AutoCAD şeridinin SECTION yerine sunduğu SECTIONPLANE ve canlı kesit (live sectioning) yoktur: burada SECTION yazılarak çalıştırılır.

## Questions

### AutoCAD'de 3D katının kesiti nasıl alınır?

SECTION komutunu çalıştırın, katıyı seçip Enter tuşuna basın, ardından düzlemi verin: <Keyword id="ZX" /> ve ortadan geçen bir nokta katıyı önden arkaya keser, <Keyword id="XY" /> ve belirli bir yükseklikteki bir nokta onu yatay keser. Bölge katının içinde kalır: görmek için <Command id="MOVE" /> ile dışarı taşıyın.

### SECTION ile SLICE arasındaki fark nedir?

<Command id="SLICE" /> katıyı ikiye keser ve bir parçasını ya da ikisini birden korur. SECTION katıyı bütün bırakır ve düzlemin onu kestiği yerde bir bölge çizer.

### AutoCAD'de SECTION kısayolu nedir?

`SEC`, ardından Enter ya da Space tuşu.

### SECTION neden düzlemin katıyı kesmediğini söylüyor?

Düzlem katıyı ıskalıyordur: düzlemi nasıl verdiğinizi kontrol edin. <Keyword id="XY" />, <Keyword id="YZ" /> ve <Keyword id="ZX" /> UCS'nin düzlemleridir; bu yüzden yanlış yükseklikte ya da yanlış taraftaki bir nokta düzlemi katının dışına koyar.
