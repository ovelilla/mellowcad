---
title: "AutoCAD UCSICON komutu"
metaTitle: "AutoCAD UCSICON komutu: UCS simgesi"
description: "AutoCAD UCSICON komutu UCS simgesini nasıl gösterir, gizler, orijine ya da köşeye koyar: ON, OFF, Noorigin, ORigin ve ne gösterdiği. Ücretsiz deneyin."
figure: "UCSICON Noorigin simgeyi köşeye gönderir; UCS orijini bloğun basamağına taşır ve ORigin simgeyi orada çizer: X kırmızı, Y yeşil, Z mavi."
sourceHash: "c431e70eda01"
---

UCSICON, UCS simgesini, yani geçerli UCS'nin nerede olduğunu ve hangi yöne baktığını gösteren X ve Y kollarını gösterir ya da gizler ve nerede duracağını söyler: UCS'nin orijininde ya da çizimin sol alt köşesinde. Tek istemi geçerli durumu varsayılan olarak sunar, bu yüzden Enter onu korur. Ayar çizimde kaydedilir ve her UCSICON bir geri alma adımıdır.

Simge AutoCAD 2027'nin 3D simgesidir: X için bir kol, Y için bir kol, her birinin ucunda bir harf ve UCS dünya sistemi olduğu sürece orijinde bir kare. Plan dışında bir Z kolu UCS'nin Z'sinin nereyi gösterdiğini gösterir; uç tarafından görülen bir kol çizilmez. 2D tel çerçevede beyazdır; Gizli ve Kavramsal stillerde X'i kırmızı, Y'si yeşil, Z'si mavidir. Kesme işaretiyle yazıldığında `'UCSICON` bunun yerine, başka bir komutun içinde bile, UCSICON değişkenini ayarlar: 0 ile 3 arası; 1 simgeyi gösterir, 2 onu orijine koyar.

## Options

### ON

Simgeyi gösterir.

### OFF

Simgeyi gizler. UCS yine de yerindedir ve çizdiğiniz şey yine onda durur.

### Noorigin

Orijin nerede olursa olsun simgeyi çizimin sol alt köşesinde tutar.

### ORigin

Simgeyi UCS'nin orijininde çizer; varsayılan budur. Orijin ekranın dışındaysa ya da kenarına simgenin sığmayacağı kadar yakınsa, simge orijin yeniden görünene kadar sol alt köşeye gider.

## Missing

AutoCAD'de ayarı her görüntü penceresine uygulayan All (burada yalnızca bir tane var); simgenin tutamaçları olan Selectable; 2D stili, boyutu, çizgi genişliği ve renkleriyle UCS Icon iletişim kutusu olan Properties.

## Questions

### AutoCAD'de UCS simgesi nasıl kapatılır?

`UCSICON` yazın, Enter tuşuna basın, sonra <Keyword id="OFF" />. <Keyword id="ON" /> onu geri getirir.

### UCS simgesi orijine nasıl taşınır?

UCSICON, sonra <Keyword id="ORigin" />: simge UCS'nin orijininde durur. Köşede kalıyorsa orijin ekranın dışındadır ya da kenarına çok yakındır: kaydırın ya da uzaklaştırın. <Keyword id="Noorigin" /> onu köşede tutar.

### UCS simgesindeki kare ne anlama gelir?

UCS'nin dünya koordinat sistemi olduğu anlamına gelir. UCS'yi <Command id="UCS" /> ile taşıyın ya da döndürün, kare kaybolur; <Command id="UCS" /> ve Enter dünya sistemini, onunla birlikte kareyi geri getirir.

### UCS simgesinin stili, boyutu ya da rengi nasıl değiştirilir?

AutoCAD'de UCSICON'un Properties seçeneğiyle, UCS Icon iletişim kutusunda. MellowCAD'de henüz yok: simge, AutoCAD 2027'nin varsayılan olarak çizdiği gibi, 3D stilde çizilir.
