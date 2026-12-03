---
title: "Perintah MATCHPROP di AutoCAD"
metaTitle: "Cara MATCHPROP di AutoCAD (MA): samakan properti"
description: "Cara kerja MATCHPROP (MA) di AutoCAD: klik objek sumber, lalu objek yang mengambil layer, warna, jenis garis, tebal garis dan gayanya. Coba gratis di browser."
figure: "Sebuah pelat dan lubangnya, sumbu vertikal merah dengan Center di layernya, dan garis horizontal di layer 0 yang diubah MATCHPROP menjadi sumbu yang sama."
sourceHash: "603d5ab849b1"
---

MATCHPROP menyalin properti satu objek ke objek lain, kuas Match Properties AutoCAD. Klik objek sumber, atau pilih satu objek sebelum perintah; objek di layer terkunci juga diterima. Lalu perintah ini menyebutkan properti yang disalinnya, `Current active settings:` dan daftarnya, dan meminta objek tujuan: setiap klik atau window langsung menerapkan properti itu, sampai Enter mengakhirinya. Tujuan di layer terkunci dibiarkan seperti adanya, dengan <Message id="matchpropLockedDestination" />. Kursor membawa kuas cat AutoCAD, dan seluruh proses adalah satu langkah yang dibatalkan oleh <Command id="U" />. Jika diketik dengan apostrof, `'MATCHPROP`, perintah ini berjalan di dalam perintah lain.

Yang disalin adalah default Property Settings: layer, warna dan tebal garis; jenis garis, kecuali ke arsiran, teks multibaris dan definisi atribut; ketebalan; antarteks gaya, tinggi dan rotasi, dan dari satu teks satu baris ke teks satu baris lain juga justifikasinya; antardimensi gaya dimensi; antararsiran pola, skala dan sudut, tetapi bukan titik asalnya.

## Missing

Opsi Settings dan kotak dialog Property Settings-nya: setiap properti yang dikenalnya selalu disalin, dan prompt pertama tidak mencantumkan `[Settings]`. Skala jenis garis, transparansi dan plot style, yang tidak dimiliki objek di sini; lebar polyline, faktor lebar dan sudut miring teks, dan properti anotatif. Pratinjau perubahan di bawah kursor seperti di AutoCAD.

## Questions

### Apa singkatan perintah MATCHPROP di AutoCAD?

`MA`, lalu Enter atau Space; `PAINTER` juga merupakan singkatannya. Nama lengkapnya juga bisa, dan `_MATCHPROP` di AutoCAD bahasa apa pun.

### Cara menyalin properti satu garis ke garis lain?

Jalankan MATCHPROP, klik garis yang propertinya Anda inginkan, lalu klik garis-garis yang harus mengambilnya dan tekan Enter. Garis-garis itu pindah ke layernya, dengan warna, jenis garis dan tebal garisnya.

### Kenapa Match Properties tidak bisa dipakai?

Tujuan di layer terkunci tidak diubah: buka kunci layernya dulu. Properti hanya disalin antarobjek yang memilikinya: gaya dimensi hanya ke dimensi, gaya teks hanya ke teks, pola hanya ke arsiran. Dan jenis garis tidak disalin ke arsiran atau ke teks multibaris, seperti di AutoCAD.

### Cara menyamakan properti dimensi atau arsiran?

Klik sebuah dimensi sebagai sumber dan dimensi lain sebagai tujuan: dimensi-dimensi itu mengambil gaya dimensinya, dengan layer dan warnanya. Arsiran meneruskan pola, skala dan sudutnya ke arsiran lain, dan masing-masing mempertahankan titik asalnya sendiri.
