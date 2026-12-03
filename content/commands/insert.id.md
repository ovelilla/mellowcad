---
title: "Perintah INSERT di AutoCAD"
metaTitle: "Cara insert blok di AutoCAD: perintah INSERT (I)"
description: "Cara kerja INSERT (I) di AutoCAD untuk menyisipkan blok: palet Blok, atau -INSERT di baris perintah dengan skala, rotasi dan atribut. Coba gratis di browser."
figure: "Sebuah kursi dijadikan blok, lalu disisipkan dua kali di meja: diputar 180 setelah titiknya, lalu 90 dengan Rotate sebelum titiknya."
sourceHash: "ea41fdd8000f"
---

INSERT menempatkan blok yang didefinisikan di dalam gambar sebagai referensi: satu salinan lagi, dengan titik, skala dan rotasinya sendiri, digambar dari satu definisi yang dibuat oleh <Command id="BLOCK" />. Seperti INSERT di AutoCAD 2027, perintah ini membuka palet Blok, yang menampilkan blok-blok di gambar; klik salah satunya dan baris perintah meminta titik sisipnya, dengan blok mengikuti kursor; skala dan rotasinya ada di Opsi palet, yang juga dapat membuat keduanya ditanyakan. Palet tetap terbuka, jadi menyisipkan blok demi blok cukup dengan satu klik untuk masing-masing.

<Command id="-INSERT" /> menanyakan semuanya di baris perintah: nama blok (Enter mengambil yang ditawarkan: blok terakhir yang disisipkan, atau jika tidak ada, yang terakhir didefinisikan), titik sisip, lalu faktor skala X, faktor skala Y (Enter mengambil nilai X) dan sudut rotasi. Faktor negatif mencerminkan blok, dan faktor yang tidak sama meregangkannya: lingkaran di dalamnya digambar sebagai elips. Blok dengan atribut kemudian menanyakan setiap nilai dengan prompt-nya, menawarkan nilai default-nya. Objek blok yang berada di layer 0 mengikuti layer referensi, yang lain tetap di layernya sendiri. Setiap penyisipan adalah satu langkah yang dibatalkan oleh Undo.

## Options

### ?

Pada nama blok: menampilkan daftar blok di dalam gambar, seperti <Command id="BLOCK" />, lalu selesai.

### Scale

Pada titik sisip: menanyakan satu faktor untuk kedua sumbu, lalu menanyakan titiknya lagi, dengan blok mengikuti kursor pada ukuran itu. Setelah titik, faktor X dan Y tidak ditanyakan.

### Rotate

Pada titik sisip: menanyakan sudutnya, diketik atau di antara dua titik, lalu menanyakan titiknya lagi, dengan blok mengikuti kursor dalam keadaan terputar. Setelah titik, rotasi tidak ditanyakan.

## Missing

Menyisipkan file gambar lain: hanya blok yang didefinisikan di dalam gambar yang dapat disisipkan, dan nama yang tidak ada di gambar ditolak. Pada titik sisip, Basepoint, X, Y, Z, Explode dan Repeat; pada skala X, Corner dan XYZ, serta titik yang diklik sebagai sudut seberang. Dengan faktor X dan Y yang tidak sama, teks atau atribut digambar dengan ukuran X alih-alih diregangkan, dan busur polyline tetap busur; X negatif tidak menulis teks secara terbalik. ATTDIA 1, kotak dialog Edit Attributes saat penyisipan, dan ATTREQ 0. Annotative, Block Unit dan Unit factor di palet Properti. ByBlock: objek di dalam blok tidak dapat mengambil warna, jenis garis atau tebal garis milik referensinya, seperti objek yang digambar ByBlock di AutoCAD.

## Questions

### Apa singkatan perintah INSERT di AutoCAD?

`I`, lalu Enter atau Space: membuka palet Blok, seperti di AutoCAD 2027. `-I` adalah <Command id="-INSERT" />, yang bertanya di baris perintah. `_INSERT` bisa dipakai di AutoCAD bahasa apa pun.

### Cara insert blok lewat baris perintah?

Ketik `-I` dan nama bloknya, lalu klik titik sisip dan jawab skala dan rotasinya; Enter mempertahankan setiap nilai default. <Keyword id="?" /> pada nama menampilkan daftar blok yang ada.

### Cara insert blok dengan skala berbeda di AutoCAD?

Ketik faktor skala X setelah titik sisip, dan tekan Enter pada faktor Y agar keduanya sama; atau pilih <Keyword id="Scale" /> sebelum titik dan ketik satu faktor untuk keduanya. Faktor negatif mencerminkan blok. Dari palet Blok, ketik di X dan Y pada Opsi, atau centang Skala agar ditanyakan setelah titik.

### Cara insert blok dari gambar lain?

Tidak dari file-nya: INSERT hanya menempatkan blok yang didefinisikan di dalam gambar. Sebagai gantinya, salin referensinya (Ctrl+C), buka gambar tujuan dan tempelkan (Ctrl+V): bloknya ikut terbawa, kecuali gambar itu sudah memiliki blok dengan nama yang sama, yang definisinya dipertahankan.
