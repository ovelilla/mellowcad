---
title: "Perintah ID di AutoCAD"
metaTitle: "Perintah ID di AutoCAD: koordinat titik"
description: "Cara kerja ID di AutoCAD: klik atau snap sebuah titik dan baca X, Y dan Z-nya dalam UCS aktif di baris perintah, juga di dalam perintah lain. Coba gratis."
figure: "ID dengan snap Titik pusat pada lubang sebuah pelat: X, Y dan Z titik pusatnya."
sourceHash: "3f6bc32d12e5"
---

ID menuliskan koordinat sebuah titik. Pada `Specify point:` klik titiknya, snap ke titik itu atau ketikkan, dan ID menuliskan X, Y dan Z-nya dalam satu baris di baris perintah, lalu selesai. Nilainya dalam UCS aktif, dengan presisi gambar. Dengan snap objek, Z adalah ketinggian objek di titik itu; tanpa snap, Z adalah Z bidang elevasi. Enter mengakhirinya tanpa pesan apa pun, dan objek yang dipilih sebelum ID dilepas saat perintah dimulai. Jika diketik dengan apostrof, `'ID`, perintah ini berjalan di dalam perintah lain, yang berlanjut setelahnya.

## Questions

### Perintah ID di AutoCAD digunakan untuk apa?

Untuk mengetahui letak sebuah titik: X, Y dan Z, dalam UCS aktif. Perintah ini tidak menggambar dan tidak mengubah apa pun.

### Cara mengetahui koordinat titik di AutoCAD?

Ketik `ID`, lalu klik titiknya dengan snap objek, Titik ujung atau Titik pusat, agar jatuh tepat di titik itu. Koordinatnya ditulis di baris perintah.

### Cara melihat koordinat Z sebuah titik?

Snap ke titik itu dengan snap objek: ID menuliskan Z objek di sana. Klik biasa memberikan Z bidang elevasi, yaitu 0 kecuali ELEVATION atau UCS menaikkannya.

### Kenapa ID menampilkan koordinat yang tidak sesuai?

ID membaca dalam UCS aktif. Jika UCS dipindah atau diputar, angkanya diukur dari titik asalnya sepanjang sumbu-sumbunya: <Command id="UCS" /> World untuk membaca koordinat dunia.
