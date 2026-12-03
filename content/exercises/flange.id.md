---
title: "Latihan AutoCAD 2D: flensa"
metaTitle: "Latihan gambar AutoCAD: flensa dan alur pasak"
description: "Gambar flensa di AutoCAD: lubang tengah dengan alur pasak yang di-trim, delapan lubang dengan array polar, garis sumbu dan diameter, bertahap. Gratis online."
figure: "Flensa berdiameter 140, dengan alur pasak, delapan lubang dan diameternya."
sourceHash: "32f94d57ae25"
---

Gambar flensa ini, dalam milimeter: diameter 140, lubang tengah berdiameter 60 dengan alur pasak selebar 16 yang puncaknya 36 dari pusat, delapan lubang berdiameter 14 pada lingkaran pitch berdiameter 110, dan garis sumbunya. Alur pasak adalah persegi panjang yang di-trim ke dalam lubang tengah; lubang-lubangnya adalah satu lingkaran dan sebuah array polar.

## Steps

### Gambar lingkaran-lingkarannya [#circles]

Di layer “Garis gambar”, dua lingkaran di `0,0`, masing-masing dengan <Keyword command="CIRCLE" id="Diameter" />: `140` dan `60`.

### Potong alur pasak [#keyway]

<Command id="RECTANG" /> dari `-8,20` sampai `16,16` dari titik itu: memotong lubang tengah. <Command id="TRIM" /> memotong objek di tempat objek lain melintasinya: pilih busur lubang tengah di antara sisi-sisi persegi panjang, lalu sisi bawah persegi panjang, di dalam lubang tengah. Yang tersisa adalah alur pasak, kedua sisinya dan puncaknya.

### Buat array lubang [#holes]

Satu lubang pada lingkaran pitch: lingkaran di `55<22.5`, 55 dari titik asal pada 22.5°, dengan <Keyword command="CIRCLE" id="Diameter" /> `14`. <Command id="ARRAYPOLAR" />: pilih lingkaran itu, tekan Enter dan berikan pusatnya, `0,0`; <Keyword command="ARRAYPOLAR" id="ASsociative" /> dan <Keyword command="ARRAYPOLAR" id="No" /> menghasilkan delapan lingkaran terpisah, yang dapat dipilih oleh dimensi, dan <Keyword command="ARRAYPOLAR" id="Items" />, `8`, menyebarkannya mengelilingi lingkaran penuh. Lalu, di layer “Garis sumbu”, lingkaran pitch di `0,0`, diameternya `110`.

### Gambar garis sumbu [#centreLines]

Masih di layer “Garis sumbu”, dua garis dengan <Command id="LINE" /> melalui pusat, panjangnya 156: dari `-78,0`, `156,0` mendatar; dari `0,-78`, `0,156` ke atas.

### Beri dimensi [#dimensions]

Di layer “Dimensi”, <Command id="DIMDIAMETER" /> pada lubang tengah, satu lubang, lingkaran pitch dan garis luar, masing-masing dipilih di tempat yang belum dilintasi dimensi, lalu <Command id="DIMLINEAR" /> melintasi puncak alur pasak: 16.
