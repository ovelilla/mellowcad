---
title: "Perintah POLYGON di AutoCAD"
metaTitle: "Cara POLYGON di AutoCAD (POL): segi banyak"
description: "Perintah POLYGON (POL) menggambar poligon beraturan, prompt demi prompt: jumlah sisi, titik pusat, Inscribed atau Circumscribed, atau Edge. Coba gratis."
figure: "Dua lingkaran berjari-jari 30, segi enam di dalam yang satu dan di luar yang lain, dan segi lima dari Edge-nya."
sourceHash: "90e1cc9a53c4"
---

Perintah POLYGON menggambar poligon beraturan, semua sisi dan sudutnya sama, sebagai satu polyline tertutup. Perintah ini menanyakan jumlah sisi, dari 3 sampai 1024, lalu titik pusat dan apakah poligon berada di dalam lingkaran (inscribed) atau di luarnya (circumscribed), lalu jari-jari lingkaran itu. Atau poligon dibangun di atas salah satu sisinya dengan Edge. Jumlah sisi dan pilihan Inscribed atau Circumscribed menjadi default POLYGON berikutnya, dalam gambar itu. Jari-jari yang diketik sebagai angka menggambar sisi bawah mendatar; jari-jari yang diberikan sebagai titik, diklik atau diketik, menentukan ukuran sekaligus putaran poligon. Selama Anda memberikan jari-jari, poligon mengikuti kursor, dengan garis putus-putus berwarna kuning jingga dari titik pusat.

## Options

### Edge

Sebagai ganti titik pusat: berikan kedua ujung satu sisi, dan poligon dibangun dari sisi itu berlawanan arah jarum jam.

### Inscribed

Verteks berada pada lingkaran: jari-jari diukur dari titik pusat ke sebuah verteks. Ini default-nya.

### Circumscribed

Sisi-sisinya menyinggung lingkaran di titik tengahnya: jari-jari diukur dari titik pusat ke tengah sebuah sisi.

## Missing

Snap yang diputar: jari-jari yang diketik sebagai angka selalu menggambar sisi bawah sejajar dengan UCS, sedangkan AutoCAD memutarnya sebesar sudut snap, SNAPANG.

## Questions

### Apa singkatan perintah POLYGON di AutoCAD?

`POL`, lalu Enter atau Space. Nama lengkapnya juga berfungsi, dan `_POLYGON` di AutoCAD bahasa apa pun.

### Cara membuat segi enam di AutoCAD?

Jalankan POLYGON, ketik `6` untuk jumlah sisi, berikan titik pusat, pilih <Keyword id="Inscribed" /> atau <Keyword id="Circumscribed" />, lalu ketik jari-jarinya. Jarak antara dua sisi yang berhadapan pada segi enam circumscribed adalah dua kali jari-jari yang Anda ketik.

### Apa perbedaan inscribed dan circumscribed?

Dengan <Keyword id="Inscribed" />, sudut-sudut poligon menyentuh lingkaran, sehingga poligon muat di dalamnya. Dengan <Keyword id="Circumscribed" />, sisi-sisinya menyinggung lingkaran, sehingga lingkaran muat di dalam poligon. Dengan jari-jari yang sama, poligon circumscribed lebih besar.

### Cara membuat poligon dengan panjang sisi tertentu di AutoCAD?

Pilih <Keyword id="Edge" /> dan berikan kedua ujung satu sisi: `0,0`, lalu panjangnya diketik relatif terhadap titik itu, misalnya `40,0`. Sisi-sisi lainnya menyusul, berlawanan arah jarum jam.
