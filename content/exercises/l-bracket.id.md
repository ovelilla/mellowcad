---
title: "Latihan AutoCAD 2D: braket L"
metaTitle: "Soal latihan AutoCAD 2D pemula: braket L"
description: "Gambar braket L di AutoCAD dengan koordinat relatif: garis luarnya, fillet, dua lubang dan dimensi bersusun, langkah demi langkah. Latihan gratis online."
figure: "Braket L, 100 kali 80, diberi dimensi dari sudut kiri bawahnya."
sourceHash: "5c7cd5d57c92"
---

Gambar braket ini, dalam milimeter: panjang 100, kaki setinggi 20 dan bagian tegak selebar 30 dan setinggi 80, sudut dalamnya dibulatkan berjari-jari 10, lubang berdiameter 8 di kaki dan satu berdiameter 10 di bagian tegak, masing-masing di tengah kakinya. Garis luarnya satu kali jalan <Command id="LINE" />, setiap titik diketik sebagai jarak dari titik terakhir, dan semua dimensinya berawal dari sudut kiri bawah.

## Steps

### Gambar garis luar [#outline]

Di layer “Garis gambar”, <Command id="LINE" /> dari `0,0`, lalu setiap titik sebagai langkah dari titik terakhir: `100,0`, `0,20`, `-70,0`, `0,60` dan `-30,0`. <Keyword command="LINE" id="Close" /> menggambar sisi terakhir kembali ke titik awal dan mengakhiri perintah.

### Bulatkan sudut dalam [#fillet]

<Command id="FILLET" /> (membulatkan sudut): pilih <Keyword command="FILLET" id="Radius" />, ketik `10`, lalu pilih dua garis yang bertemu di sudut dalam, sisi atas kaki dan sisi bagian tegak.

### Gambar lubang-lubangnya [#holes]

Dua lingkaran dengan <Command id="CIRCLE" />, masing-masing dengan <Keyword command="CIRCLE" id="Diameter" />: `8` di `80,10`, pada kaki, dan `10` di `15,65`, pada bagian tegak.

### Beri dimensi [#dimensions]

Di layer “Dimensi”, <Command id="DIMLINEAR" /> dari `0,0` ke lubang di kaki, `80,10`, diletakkan di bawah: 80. <Command id="DIMBASELINE" /> melanjutkan dari garis bantu pertama yang sama: ketik ujung kanan, `#100,0`, dengan # mengukur dari titik asal, lalu Enter dua kali untuk mengakhirinya. Hal yang sama di sisi kiri, ke lubang atas lalu ke puncak, `#0,80`. <Command id="DIMRADIUS" /> pada fillet dan <Command id="DIMDIAMETER" /> pada setiap lubang menyelesaikannya.
