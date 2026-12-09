---
title: "AutoCAD 3DORBIT komutu"
metaTitle: "AutoCAD 3DORBIT komutu (3DO): 3D yörünge"
description: "AutoCAD'de 3D yörünge (3DORBIT, 3DO, ORBIT) sürükledikçe görünümü döndürür: nasıl çıkılır, Shift ve tekerlekle yörünge, plana dönüş. Ücretsiz deneyin."
figure: "Önce planda görülen bir kutu: 3DORBIT, yana ve aşağı bir sürükleme, ardından Enter; kutu artık ön köşesinin üstünden görülür."
sourceHash: "66fc1859c8fd"
---

3DORBIT, siz sürükledikçe görünümü çizimin çevresinde döndürür; çizimde hiçbir şey yer değiştirmez ya da değişmez. Yana sürüklemek kamerayı dünyanın Z ekseni çevresinde döndürür, yukarı ve aşağı sürüklemek onu yükseltir ya da alçaltır; dönüş, ekranın ortasının altında kalan çizim ortasının çevresinde ve paralel izdüşümde olur. Komut, nasıl çıkılacağını söyleyerek başlar: çalıştığı sürece yalnızca yörünge yapılabilir, Enter ya da Esc de sürüklenmiş olsun olmasın onu bitirir.

Shift tuşunu ve tekerlek düğmesini basılı tutmak, başka bir komutun içinde bile her yerden yörünge yapar; gezinme çubuğundaki Yörünge düğmesi de komutu çalıştırır. Kesme işaretiyle `'3DORBIT` yazıldığında başka bir komutun içinde çalışır, o komut da ardından devam eder. Her sürükleme, <Command id="ZOOM" /> komutunun <Keyword command="ZOOM" id="Previous" /> seçeneği için bir adımdır; komutun bütün çalışması da tek bir geri alma adımıdır, böylece <Command id="U" /> görünümü geri getirir. Katıları tel olarak değil katı olarak görmek için <Command id="VSCURRENT" /> kullanın; MellowCAD'in 3D'si yalnızca katılardan oluşur ve henüz kısmidir.

## Missing

İzdüşümleri, görsel stilleri ve diğer gezinme modlarıyla sağ tık menüsü. Yalnızca seçili nesnelerin çevresinde yörünge. Perspektif. 3DFORBIT, 3DCORBIT ve AutoCAD'in diğer 3D gezinme araçları.

## Questions

### AutoCAD'de 3D yörünge kısayolu nedir?

`3DO` ya da `ORBIT`, ardından Enter veya Space. Hiçbir şey yazmadan da Shift tuşunu ve tekerlek düğmesini basılı tutup sürükleyin.

### Fareyle yörünge nasıl yapılır?

Shift tuşunu basılı tutun, tekerlek düğmesine basın ve sürükleyin: modeli çevirmek için yana, daha yukarıdan ya da aşağıdan bakmak için yukarı ve aşağı. Bıraktığınızda bulunduğunuz komuta geri dönersiniz.

### 3D yörüngeden nasıl çıkılır?

Enter ya da Esc tuşuna basın. Görünüm bıraktığınız yerde kalır.

### Yörüngeden sonra plan görünümüne nasıl dönülür?

<Command id="PLAN" /> komutunu çalıştırıp Enter tuşuna basın, ya da <Command id="-VIEW" /> ve <Keyword command="VIEW" id="Top" />, ya da ViewCube'un üst yüzüne tıklayın. <Command id="ZOOM" /> <Keyword command="ZOOM" id="Previous" /> her seferinde bir sürükleme geri gider.
