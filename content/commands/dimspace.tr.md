---
title: "AutoCAD DIMSPACE komutu"
metaTitle: "AutoCAD DIMSPACE komutu: ölçü aralığı"
description: "AutoCAD DIMSPACE ölçüler arasındaki aralığı nasıl eşitler ya da 0 ile hizalar; Auto aralığı yazı yüksekliğinden gelir. Tarayıcıda ücretsiz deneyin."
before: "Bir plakanın üst kenarı üç ölçülük bir zincirle ölçülendirilmiş; her ölçü, çizildiği gibi kendi yüksekliğinde duruyor."
figure: "İlk ölçüden DIMSPACE, diğer ikisi seçili ve aralık 0: zincir tek bir çizgi üzerinde hizalanır."
sourceHash: "7ec7c0eb9883"
---

DIMSPACE paralel doğrusal ve hizalı ölçüler arasındaki aralığı ayarlar. Yerinde kalacak temel ölçüyü, sonra aralığı ayarlanacak ölçüleri seçersiniz; Enter seçimi bitirir ve aralığı sorar. Ardından her ölçünün çizgisi, temel ölçüden uzaklaşarak dizildikleri sırayla, bir öncekinden bu uzaklıkta olacak şekilde taşınır. 0 aralığı hepsini temel ölçünün çizgisi üzerinde hizalar: çizildiği gibi kademeli duran bir zincir tek bir sıra olarak okunur. Değiştirdiği tek şey ölçü çizgilerinin yeridir ve bu, <Command id="U" /> ile geri alınan tek bir adımdır.

Temel ölçü tıklanarak seçilir, bir nokta olarak yazılır ya da `Last` ile alınır; ölçü olmayan bir nesne için <Message id="selectedObjectNotDimension" /> der ve yeniden sorar. Komuttan önce seçilmiş bir küme, aralığı ayarlanacak kümedir. Temel ölçüye açılı duran bir ölçü sayılır ve yerinde bırakılır; negatif bir aralık <Message id="negativeSpacing" /> iletisiyle reddedilir.

## Options

### Auto

Varsayılan, Enter: temel ölçünün ölçülendirme stilindeki yazı yüksekliğinin iki katı, stilin genel ölçeğiyle ölçeklenmiş bir aralık; böylece ölçü yığını kendi yazısına sığar.

## Missing

DIMSPACE'in henüz aralığını ayarlamadığı açısal ölçüler. AutoCAD bir ölçüyü yalnızca gerektiğinde taşır; burada seçilen her ölçünün aralığı yeniden ayarlanır.

## Questions

### AutoCAD'de ölçüler nasıl hizalanır?

DIMSPACE'i çalıştırın, diğerlerinin hizalanacağı ölçüyü seçin, sonra diğerlerini seçin, Enter tuşuna basın ve `0` yazın: her ölçü çizgisi temel ölçünün çizgisine taşınır.

### Ölçüler arasındaki aralık nasıl eşitlenir?

DIMSPACE'i çalıştırın, temel ölçü olarak nesneye en yakın ölçüyü seçin, diğerlerini seçin ve iki kez Enter tuşuna basın: <Keyword id="Auto" /> onları yazı yüksekliğinin iki katı aralıkla dizer. Ya da istediğiniz uzaklığı yazın, örneğin `8`.

### AutoCAD'de varsayılan ölçü aralığı nedir?

DIMSPACE'in <Keyword id="Auto" /> seçeneği, ölçülendirme stilindeki yazı yüksekliğinin iki katıdır. <Command id="DIMBASELINE" /> ise eklediği her ölçü için stilin ortak başlangıç aralığını kullanır; bu, ISO-25'te 3.75'tir.

### DIMSPACE neden bir ölçüyü taşımıyor?

Yalnızca temel ölçüye paralel ölçülerin aralığını ayarlar: başka bir açıda duran ölçü sayılır ve yerinde bırakılır. Açısal ölçülerin aralığı henüz ayarlanmaz.
