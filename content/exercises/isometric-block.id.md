---
title: "Latihan AutoCAD isometrik: balok bertingkat"
metaTitle: "Latihan gambar isometrik AutoCAD: balok"
description: "Gambar balok bertingkat isometrik di AutoCAD dengan LINE dan koordinat polar sepanjang sumbu 30°, 90° dan 150°, lalu beri dimensi. Gratis, langkah demi langkah."
figure: "Balok bertingkat dalam tampilan isometrik, panjang 60, dalam 40 dan tinggi 40, ukurannya didimensi sepanjang tepinya."
sourceHash: "c1039d3b5e97"
---

Gambar balok bertingkat ini secara isometrik, dalam milimeter: panjang 60, dalam 40 dan tinggi 40, dengan anak tangga sedalam 20 dan setinggi 20 di sepanjang sisi depannya. Setiap tepi mengikuti salah satu sumbu isometrik: 30° dan 210° untuk panjang, 150° dan 330° untuk kedalaman, 90° dan 270° untuk tinggi. MellowCAD belum memiliki fitur gambar isometrik AutoCAD, yaitu snap isometrik dan isocircle, sehingga tepi-tepinya adalah garis yang diketik dengan koordinat polar, panjang dan sudut.

## Steps

### Gambar sisi depan anak tangga [#front]

Di layer “Garis gambar”, <Command id="LINE" /> dari `0,0`, sudut depan bawah: `60<30`, `20<90`, `60<210`, lalu <Keyword command="LINE" id="Close" />.

### Gambar sisi samping [#side]

Dari `0,0` lagi, sisi kiri: `40<150`, `40<90`, `20<330`, `20<270` dan `20<330`. Enter mengakhiri garis di tepi depan anak tangga.

### Gambar sisi atas [#top]

Sisanya berawal dari sudut yang sudah digambar: ketik `_END`, snap objek Titik ujung untuk satu titik, lalu pilih sudutnya. Dari sudut kanan atas sisi depan: `20<150`, `20<90`, `20<150` dan `60<210`. Lalu dua garis `60<210`, dari kaki tanjakan dan dari puncaknya.

### Beri dimensi [#dimensions]

Di layer “Dimensi”, <Command id="DIMALIGNED" /> sepanjang tepi-tepinya, masing-masing diletakkan di samping tepinya sendiri: 60 dan 40 di bawah, 40 di sisi kiri ke atas, 20 di sisi kanan ke atas.
