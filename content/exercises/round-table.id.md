---
title: "Latihan AutoCAD 2D: meja bundar dan kursi"
metaTitle: "Latihan AutoCAD 2D: meja bundar, enam kursi"
description: "Gambar meja bundar dengan enam kursi di AutoCAD: satu kursi, lalu array polar mengelilingi pusat meja, dan dimensinya, langkah demi langkah. Gratis online."
figure: "Meja bundar berdiameter 120 dengan enam kursi, tampak atas, didimensi dalam sentimeter."
sourceHash: "1e307bf5e17a"
---

Gambar meja bundar berdiameter 120 dengan enam kursi, dalam sentimeter: setiap kursi terdiri dari dudukan 44 kali 40 dengan sudut dibulatkan berjari-jari 4 dan sandaran sedalam 8, sisi depannya 8 dari tepi meja. Gambar satu kursi di atas meja dan biarkan array polar menempatkan keenamnya. Skala dimensi gambar ini sudah diatur untuk sentimeter.

## Steps

### Gambar meja [#table]

Di layer “Garis gambar”, <Command id="CIRCLE" /> di `0,0`, <Keyword command="CIRCLE" id="Diameter" /> `120`.

### Gambar satu kursi [#chair]

Dudukan, di atas meja: <Command id="RECTANG" /> dengan <Keyword command="RECTANG" id="Fillet" /> `4`, dari `-22,68` sampai `44,40` dari titik itu. Lalu sandaran, dengan fillet dikembalikan ke `0`, dari `-22,108` sampai `44,8` dari titik itu. <Command id="RECTANG" /> mempertahankan jari-jari fillet-nya sampai Anda mengubahnya.

### Buat array kursi [#array]

<Command id="ARRAYPOLAR" />: pilih dudukan dan sandaran, tekan Enter, berikan pusat meja, `0,0`, lalu <Keyword command="ARRAYPOLAR" id="Items" />, `6`. Setiap kursi berputar saat ditempatkan, sehingga keenamnya menghadap meja.

### Beri dimensi [#dimensions]

Di layer “Dimensi”, <Command id="DIMDIAMETER" /> pada meja, diletakkan di dalam, dan <Command id="DIMLINEAR" /> untuk lebar kursi atas, 44, dan kedalamannya beserta sandaran, 48.
