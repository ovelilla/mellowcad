---
title: "AutoCAD ARC komutu"
metaTitle: "AutoCAD ARC komutu (A): yay çizimi"
description: "AutoCAD ARC (A) komutu nasıl kullanılır, istem istem: üç nokta, Start-Center-End ya da Center-Start-End ve saat yönü için Ctrl. Ücretsiz deneyin."
figure: "Üç yay: üç noktadan geçen, bir başlangıçtan bir Center çevresinde bir bitişe giden ve bir Center'dan başlangıcına, sonra bitişine çizilen."
sourceHash: "af9b22e35456"
---

ARC (yay) varsayılan olarak üç noktadan geçen bir yay çizer: başlangıcı, üzerinden geçtiği bir nokta ve bitişi. Ya da şeritteki Başlangıç, merkez, bitiş ve Merkez, başlangıç, bitiş düğmelerinin yaptığı gibi, bir başlangıç noktasından bir bitişe, bir merkez çevresinde yay çizer. AutoCAD'de olduğu gibi merkeziyle verilen bir yay başlangıcından saat yönünün tersine gider; bitiş yalnızca nerede duracağını belirler, yayın üzerinde olması gerekmez. Noktaları yerleştirirken yay imleci izler, başlangıçtan ya da merkezden de kehribar renkli kesikli bir çizgi çıkar. Yay, ilk noktasının düzleminde durur. Oluşturulamayan bir yay, yani tek doğru üzerindeki üç nokta ya da başlangıcın üzerindeki bir bitiş, <Message id="invalid" /> der ve hiçbir şey çizmez.

## Options

### Center

İlk istemde: önce merkezi, sonra başlangıç ve bitiş noktalarını verin. İkinci istemde, başlangıçtan sonra: sırada merkez, ardından bitiş gelir. İkisinde de bitişte Ctrl tuşunu basılı tutarsanız yay saat yönünde gider.

## Missing

Yayı bitiş noktası yerine Angle (açı), kiriş Length (uzunluk), Direction (doğrultu) ya da Radius (yarıçap) ile bitiren seçenekler ve ikinci noktada bunlara götüren End; şeritte bu yolların düğmeleri de eksiktir. Continue: AutoCAD'de son çizgiye ya da yaya teğet bir yay çizen ilk istemdeki Enter, burada ARC'ı bitirir. Merkezli bir modun sonunda dinamik girişin gösterdiği iç açı kutusu.

## Questions

### AutoCAD'de ARC kısayolu nedir?

`A`, ardından Enter veya Space. Tam adı da çalışır, AutoCAD'in her dilinde `_ARC` de.

### AutoCAD'de üç noktadan yay nasıl çizilir?

ARC'ı çalıştırın ve üç nokta verin: başlangıç, yayın üzerinden geçtiği herhangi bir nokta ve bitiş. Bu varsayılandır, seçilecek bir seçenek yoktur.

### Yay neden ters yöne çiziliyor?

Merkeziyle çizilen bir yay, AutoCAD'de olduğu gibi başlangıcından saat yönünün tersine gider. Başlangıçla bitişin yerini değiştirin ya da saat yönünde gitmesi için bitiş noktasını verirken Ctrl tuşunu basılı tutun.

### İki çizgiye teğet yay nasıl çizilir?

Bir yarıçapla <Command id="FILLET" /> kullanın: iki çizgiye teğet yayı çizer ve çizgileri ona göre budar. Önceki parçaya teğet bir yay için onu bir polyline içinde, <Command id="PLINE" /> komutunun yay seçeneğiyle çizin.
