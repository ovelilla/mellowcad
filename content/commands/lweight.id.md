---
title: "Perintah LWEIGHT di AutoCAD"
metaTitle: "Perintah LWEIGHT di AutoCAD (LW): tebal garis"
description: "Cara kerja LWEIGHT (LW) di AutoCAD: tebal garis untuk objek baru dalam milimeter, 24 nilai standar, ByLayer, dan tebal garis di layar. Coba gratis di browser."
figure: "Garis luar sebuah pelat dengan 0.70 mm, lalu 0.1 diketik untuk lubangnya, dibulatkan ke 0.09 mm: kedua tebal garis seperti yang ditampilkan layar."
sourceHash: "154784b2b402"
---

LWEIGHT mengatur tebal garis yang dipakai untuk menggambar objek baru, dalam milimeter. AutoCAD membuka kotak dialog Lineweight Settings; MellowCAD belum memilikinya, jadi LWEIGHT menjalankan versi baris perintah yang juga ada di AutoCAD, <Command id="-LWEIGHT" />. Perintah ini menyebutkan tebal garis aktif, mula-mula `BYLAYER`, dan meminta yang baru: salah satu dari 24 nilai standar AutoCAD, dari 0.00 sampai 2.11 mm. Nilai lain diubah ke nilai standar terdekat, dengan pemberitahuan, dan nilai negatif ditolak dengan <Message id="invalidLineweightNumber" />. Enter mempertahankan tebal garis aktif. Setiap perubahan adalah satu langkah yang dibatalkan oleh <Command id="U" />.

Di sini tebal garis tampil di layar sejak awal: AutoCAD baru menampilkannya setelah tombol Tebal garis di bilah status (LWDISPLAY) dinyalakan, tetapi karena MellowCAD tidak memiliki layout atau plotting, layar adalah satu-satunya tempat tebal garis dapat terlihat. Tombol itu mematikan dan menyalakannya. Polyline yang lebar menampilkan lebarnya pada tampak denah, bukan tebal garisnya.

## Options

### ?

Menampilkan daftar nilai yang diterima, ByLayer dan 24 tebal garis standar, lalu bertanya lagi.

### BYLAYER

Objek baru mengambil tebal garis layernya, seperti pada awalnya.

## Missing

ByBlock dan Default (LWDEFAULT), tebal garis dalam inci, kotak dialog Lineweight Settings dan entri Lineweight Settings… di daftar tarik-turun.

## Questions

### Apa singkatan perintah LWEIGHT di AutoCAD?

`LW`, lalu Enter atau Space; `LINEWEIGHT` juga merupakan singkatannya. Nama lengkapnya juga bisa, dan `_LWEIGHT` di AutoCAD bahasa apa pun.

### Kenapa tebal garis tidak terlihat di AutoCAD?

Di AutoCAD, tebal garis tampil di layar hanya jika tombol Tebal garis di bilah status menyala (LWDISPLAY 1); awalnya mati. Di sini awalnya menyala. Tebal garis yang tipis semuanya digambar sebagai garis tertipis layar, jadi perbedaannya terlihat pada yang lebih tebal; dan objek yang tebal garisnya ByLayer mengambil tebal garis layernya.

### Cara mengubah tebal garis objek yang sudah ada?

Pilih objeknya dan pilih tebal garis di baris Tebal garis pada palet Properti, atau ubah tebal garis layernya sendiri di Pengelola properti layer jika objeknya ByLayer. LWEIGHT hanya mengatur tebal garis objek yang digambar setelahnya.

### Apa saja tebal garis yang ada di AutoCAD?

24 nilai tetap dalam milimeter: 0.00, 0.05, 0.09, 0.13, 0.15, 0.18, 0.20, 0.25, 0.30, 0.35, 0.40, 0.50, 0.53, 0.60, 0.70, 0.80, 0.90, 1.00, 1.06, 1.20, 1.40, 1.58, 2.00 dan 2.11. Ketik nilai lain, misalnya 0.45, dan LWEIGHT mengambil yang terdekat, yang lebih tipis jika sama dekatnya.
