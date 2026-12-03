---
title: "Perintah MEASURE di AutoCAD"
metaTitle: "Cara MEASURE di AutoCAD (ME): titik per jarak"
description: "Cara kerja MEASURE (ME) di AutoCAD: titik atau blok setiap panjang tertentu di garis, busur, lingkaran atau polyline, dari ujung yang diklik. Coba gratis."
figure: "Sebuah polyline sepanjang 190 diukur setiap 15 dari ujung yang diklik: dua belas titik, yang terakhir 10 sebelum ujung seberang."
sourceHash: "3975c3873eff"
---

MEASURE menandai objek pada panjang tertentu. Pilih satu garis, busur, lingkaran, elips, busur elips, polyline, polyline 3D atau spline, lalu berikan panjangnya, diketik atau sebagai dua titik: MEASURE menaruh objek titik setiap panjang itu di sepanjang objek, sejauh masih muat, lalu selesai. Perintah ini tidak mengukur jarak untuk Anda, dan tidak memotong objek. Pengukuran dimulai dari ujung yang lebih dekat ke tempat Anda mengklik, jadi klik dekat ujung tempat pengukuran dimulai; sisanya berada di ujung lain, dan jika panjang objek merupakan kelipatan bulat dari panjang itu, ujung seberang juga mendapat titik. Lingkaran dimulai di titik 0°-nya dan berjalan berlawanan arah jarum jam di mana pun diklik; polyline tertutup dimulai di verteks pertamanya.

Titik digambar sesuai gaya titik gambar, sebuah noktah secara default: atur dulu bentuk yang terlihat dengan <Command id="PTYPE" />, atau PDMODE. Titik-titik itu terletak pada objek, di layer aktif dengan warna, jenis garis dan tebal garis aktif; seluruh proses adalah satu langkah yang dibatalkan oleh <Command id="U" />, dan titik-titik itu menjadi set seleksi Previous. Panjang yang melebihi objek mendapat <Message id="objectNotThatLong" />, dan panjang yang begitu pendek hingga akan menghasilkan lebih dari 32767 titik mendapat <Message id="objectTooLong" />, keduanya tanpa membuat apa pun. Objek lain mendapat <Message id="cannotMeasureObject" />. Daftar tarik-turun Titik di panel Gambar juga menjalankan MEASURE.

## Options

### Block

Alih-alih titik, referensi blok yang sudah ada di gambar: berikan namanya, lalu apakah setiap referensi diselaraskan dengan objek, <Keyword id="Yes" /> (default) atau <Keyword id="No" />, lalu panjangnya. Jika diselaraskan, setiap referensi berputar mengikuti objek di tempatnya, searah garis atau bersinggungan dengan busur, dari ujung mana pun pengukuran dimulai; jika tidak, semuanya mempertahankan arah X UCS. Nama yang tidak memiliki blok ditolak, dan namanya ditanyakan lagi.

## Missing

Arah polyline tertutup yang diklik melewati tengahnya: di sini diukur mundur dari verteks pertamanya, seperti AutoCAD mengukur elips atau spline tertutup, tetapi polyline di AutoCAD sendiri belum diperiksa. Titik-titik lingkaran selalu dimulai searah X UCS, sedangkan AutoCAD memulainya pada sudut snap, SNAPANG, yang tidak dimiliki MellowCAD.

## Questions

### Apa singkatan perintah MEASURE di AutoCAD?

`ME`, lalu Enter atau Space. Nama lengkapnya juga bisa, dan `_MEASURE` di AutoCAD bahasa apa pun.

### Apakah MEASURE mengukur jarak?

Tidak: perintah ini menempatkan titik pada panjang yang Anda berikan. Untuk membaca jarak antara dua titik, gunakan <Command id="DIST" />; untuk panjang objek, <Command id="LIST" /> atau <Command id="AREA" />.

### MEASURE dimulai dari ujung yang mana?

Dari ujung yang lebih dekat ke titik tempat Anda memilih objek. Klik dekat ujung tempat panjang pertama ingin diukur.

### Kenapa titik hasil MEASURE tidak terlihat?

Titik digambar sebagai noktah, gaya titik default. Buka <Command id="PTYPE" /> dan pilih silang atau lingkaran, atau atur PDMODE ke `3`: setiap titik langsung berubah.

### Apa perbedaan MEASURE dan DIVIDE?

<Command id="DIVIDE" /> membagi objek menjadi sejumlah bagian yang sama; MEASURE melangkah di sepanjang objek sejauh suatu panjang, dan sisanya berada di ujung seberang.
