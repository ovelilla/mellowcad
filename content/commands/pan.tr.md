---
title: "AutoCAD PAN komutu"
metaTitle: "AutoCAD PAN komutu (P): görünümü kaydırma"
description: "AutoCAD PAN (P) komutu nasıl kullanılır: görünümü el imleci ya da tekerlek tuşuyla sürükleyin, iki noktayla -PAN, başka komut içinde PAN. Ücretsiz deneyin."
figure: "PAN ile sağa ve aşağı sürüklenmiş, ardından Enter: plaka görünümde kaymış, koordinatları değişmemiş."
sourceHash: "0ca3050831f3"
---

PAN görünümü kaydırır; çizimdeki hiçbir şey yer değiştirmez. <Message id="panExit" /> ile başlar ve başka bir şey sormaz: imleç bir ele dönüşür ve sol tuşla sürüklemek görünümü onunla birlikte taşır; Enter ya da Esc komutu bitirene kadar istediğiniz kadar. PAN olmadan da fare tekerleği tuşuyla sürüklemek her an kaydırır, bir komutun ortasında bile. Her PAN, çevresindeki ZOOM ve PAN'larla birleşen bir geri alma adımıdır; bu yüzden <Command id="U" /> görünümü geri getirir. Kesme işaretiyle, `'PAN` ya da `'P` diye yazıldığında başka bir komutun içinde çalışır; o komut ardından devam eder.

<Command id="-PAN" /> ise iki noktayla kaydırır: bir temel nokta ve ikinci bir nokta; görünüm aralarındaki mesafe kadar kayar. Ya da ilk istemde `50,0` gibi bir yer değiştirme yazılır ve ikinci istemde Enter tuşuna basılır. O da şeffaf komut olarak çalışır ve kendi geri alma adımıdır.

## Missing

AutoCAD'in kaydırma sırasında sağ tıklamayla gösterdiği kısayol menüsü, yani Exit, Pan, Zoom, 3D Orbit, Zoom Window, Zoom Original ve Zoom Extents, yoktur.

## Questions

### AutoCAD'de PAN kısayolu nedir?

`P`, ardından Enter ya da Space tuşu. Ya da hiç komut gerekmez: fare tekerleğini basılı tutup sürükleyin. Komutun tam adı da çalışır; `_PAN` ise AutoCAD'in her dil sürümünde çalışır.

### AutoCAD'de fare ile ekran nasıl kaydırılır?

Tekerlek tuşunu basılı tutup sürükleyin: görünüm imleci izler. Tekerleği döndürmek, imlecin bulunduğu nokta çevresinde yakınlaştırır ve uzaklaştırır. Dokunmatik yüzeyde PAN'ı çalıştırın ve sol tuşla sürükleyin.

### Çizim sırasında ekran nasıl kaydırılır?

Tekerlek tuşuyla sürükleyin ya da komutun isteminde `'P` yazın: komut siz kaydırırken bekler, ardından kaldığı yerden yeniden sorar.

### Ekran tam bir mesafe kadar nasıl kaydırılır?

<Command id="-PAN" /> kullanın: `100,0` gibi yer değiştirmeyi yazın ve ikinci noktada Enter tuşuna basın. Görünüm X boyunca 100 birim kayar.
