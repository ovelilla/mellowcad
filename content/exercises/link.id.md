---
title: "Latihan AutoCAD 2D: batang penghubung dengan garis singgung"
metaTitle: "Latihan AutoCAD 2D lanjutan: garis singgung"
description: "Gambar batang penghubung di AutoCAD: dua ujung bundar, garis singgung dengan snap Titik singgung, busur di antaranya di-trim, dan dimensi. Gratis."
figure: "Batang penghubung dengan dua ujung bundar berjarak 90, dihubungkan garis singgung, lengkap dengan dimensinya."
sourceHash: "383984af61b7"
---

Gambar batang penghubung ini, dalam milimeter: dua ujung bundar berjarak 90, berjari-jari 20 dan 12, dilubangi berjari-jari 10 dan 6, dihubungkan oleh garis yang menyinggung keduanya, dengan busur di antara garis-garis itu dibuang dengan trim. Garis singgung memakai snap objek Titik singgung di kedua ujungnya; <Command id="TRIM" /> lalu mengubah lingkaran setiap ujung bundar menjadi busur.

## Steps

### Gambar ujung-ujung bundar [#bosses]

Di layer “Garis gambar”, empat lingkaran dengan <Command id="CIRCLE" />, masing-masing dengan jari-jarinya: `20` dan `10` di `0,0`, `12` dan `6` di `90,0`.

### Gambar garis singgung [#tangents]

<Command id="LINE" />, lalu ketik `_TAN`, snap objek Titik singgung untuk satu titik, dan pilih lingkaran besar di dekat bagian atasnya; `_TAN` lagi dan pilih lingkaran kecil di dekat bagian atasnya. Garis menyinggung keduanya. Hal yang sama di sepanjang bagian bawah.

### Trim busurnya [#trim]

<Command id="TRIM" />: pilih setiap ujung bundar di antara kedua garis, pada sisi yang menghadap ujung lainnya. Busur bagian dalam hilang dan setiap lingkaran menjadi busur.

### Gambar garis sumbu [#centreLines]

Di layer “Garis sumbu”, sumbu yang melalui kedua pusat dan sebuah garis melintang di setiap ujung bundar.

### Beri dimensi [#dimensions]

Di layer “Dimensi”, jarak antarpusat dengan <Command id="DIMLINEAR" />, jari-jari ujung bundar dengan <Command id="DIMRADIUS" /> dan lubangnya dengan <Command id="DIMDIAMETER" />.
