---
title: "AutoCAD OFFSET komutu"
metaTitle: "AutoCAD OFFSET komutu (O): ne işe yarar"
description: "AutoCAD OFFSET (O) komutu ne işe yarar, nasıl kullanılır: mesafe ya da Through, Erase ve Layer; her seferinde bir nesne ve bir taraf. Ücretsiz deneyin."
figure: "Bir dikdörtgen içe doğru 6, bir çember dışa doğru 6 offset edilmiş; her biri önce seçilmiş, sonra tarafı gösterilmiş."
sourceHash: "b495af1e1410"
---

OFFSET (paralel kopya) komutu bir nesnenin ona paralel bir kopyasını, yazdığınız bir mesafede ya da seçtiğiniz bir noktadan geçecek şekilde çizer: bir çizgiden paralel bir çizgi, bir çember ya da yaydan eş merkezli bir çember ya da yay, bir polyline'dan onun içinde ya da dışında bir kontur, bir elips ya da spline'dan onu izleyen bir spline çıkar. AutoCAD'de olduğu gibi her seferinde bir nesne alır: mesafeyi bir kez verirsiniz, ardından bir nesneyi ve kopyasının konacağı tarafı seçersiniz, istediğiniz kadar. Enter komutu bitirir.

## Options

### Through

Mesafe yerine her kopya, tıkladığınız ya da yazdığınız bir noktadan geçer. İlk istemin varsayılanıdır; bu yüzden bir mesafe verilene kadar orada Enter onu seçer; o andan sonra Enter, o çizimde son mesafeyi yineler.

### Erase

Her kaynak nesnenin offset uygulandıktan sonra silinip silinmeyeceğini sorar: <Keyword id="Yes" /> ya da <Keyword id="No" /> (varsayılan). <Keyword id="Yes" /> ile kopya nesnenin yerini alır. Seçim oturumun geri kalanında korunur ve sonraki OFFSET ilk satırında bunu belirtir.

### Layer

Kopyaların hangi katmana gideceğini sorar: geçerli katmana (<Keyword id="Current" />) ya da kaynak nesnenin katmanına (<Keyword id="Source" />, varsayılan). Bu da oturum boyunca korunur.

### Exit

Nesne isteminde Enter tuşunda olduğu gibi komutu bitirir.

### Multiple

Taraf isteminde: aynı nesneyi yeniden seçmeden offset uygulamaya devam eder; Enter ya da <Keyword id="Exit" /> gelene kadar her kopya bir öncekinden bir mesafe daha dışarıda olur.

### Undo

Hangi nesneden gelmiş olursa olsun son kopyayı geri alır ve yeniden nesne sorar. Geri alınacak kopya kalmadıysa bunu bildirir.

## Missing

OFFSETGAPTYPE 1 ve 2 desteklenmez: offset uygulanan bir polyline'ın köşeleri her zaman 0 değerindeki gibi kapatılır, yani parçalar buluşana kadar uzatılır. Bir spline'ın ya da elipsin offset kopyası AutoCAD'in toleransı içindedir, ancak knot'ları AutoCAD'in koyduğu yere değil MellowCAD'in koyduğu yere düşer. Spline üzerinde Through, araç ipucunda mesafeyi değil X ve Y'yi gösterir.

## Questions

### AutoCAD'de OFFSET kısayolu nedir?

`O`, ardından Enter ya da Space tuşu. Komutun tam adı da çalışır; `_OFFSET` ise AutoCAD'in her dil sürümünde çalışır.

### AutoCAD'de OFFSET neden çalışmıyor?

OFFSET çizgilere, yaylara, çemberlere, 2D polyline'lara, elipslere ve spline'lara uygulanır. Yazıyı, çok satırlı yazıyı, blok referanslarını, ölçüleri ve taramaları <Message id="cannotOffsetObject" /> mesajıyla reddeder; mesafe bir çemberi, yayı ya da polyline'ı yok olacak kadar küçültecekse de aynısını yapar. Kilitli bir katmandaki nesne seçilemez, 3D polyline ise atlanır.

### Aynı çizgiye birkaç kez offset nasıl uygulanır?

Çizgiyi seçin, ardından taraf isteminde <Keyword id="Multiple" /> seçeneğinin harfini yazın: o taraftaki her tıklama, bir öncekinden bir mesafe ötede bir kopya daha oluşturur. Ya da varsayılanla devam edip her seferinde en yeni kopyayı seçin.

### Offset kopyaları geçerli katmana nasıl konur?

İlk istemde <Keyword id="Layer" />, ardından <Keyword id="Current" /> seçeneğini seçin. O andan sonra, yeniden <Keyword id="Source" /> seçilene kadar her kopya o sırada geçerli olan katmana gider.
