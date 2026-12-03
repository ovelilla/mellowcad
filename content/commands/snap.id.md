---
title: "Perintah SNAP di AutoCAD"
metaTitle: "Perintah SNAP di AutoCAD (SN, F9): mode snap"
description: "Perintah SNAP (SN, F9) di AutoCAD: kursor terkunci pada kisi titik dengan spasi yang Anda atur, Aspect untuk X dan Y terpisah, dan snap polar. Coba gratis."
figure: "SNAP 10 dengan grid menyala, lalu LINE diklik di luar kisi: setiap titik jatuh pada kisi, begitu pula kursornya."
sourceHash: "a1089484f2f1"
---

Mode snap mengunci kursor pada kisi titik: setiap klik jatuh pada titik kisi yang terdekat, sehingga dengan spasi 10 klik di 13,7 menjadi 10,10. Kisi ini milik UCS aktif, dari titik asalnya searah sumbu-sumbunya. F9 menyalakan dan mematikan mode snap, dengan menulis `<Snap on>` atau `<Snap off>`, begitu pula tombolnya di bilah status. Hanya klik yang dibulatkan: koordinat yang diketik diambil apa adanya, dan snap objek mengalahkan kisi. Grid (F7) menggambar kisinya sendiri, dan menampilkannya baik snap menyala maupun mati.

Perintah SNAP mengatur spasinya: ketik spasinya, atau berikan dua titik dengan jarak sebesar itu, dan mode snap menyala dengan spasi itu pada X dan Y. Enter menyalakannya dengan spasi yang ada. Spasi 0 atau kurang ditolak dengan <Message id="positiveNonzero" />. Jika diketik dengan apostrof, `'SNAP`, perintah ini bekerja di tengah perintah lain. Mode snap dan spasinya disimpan bersama gambar, dan U membatalkan SNAP.

Menu Snap di bilah status dapat memilih Snap polar sebagai gantinya: di sepanjang lintasan pelacakan polar kursor melangkah sebesar POLARDIST atau, selama POLARDIST bernilai 0, sebesar spasi X snap.

## Options

### ON

Menyalakan mode snap dengan spasi yang aktif, seperti Enter.

### OFF

Mematikan mode snap; spasinya dipertahankan.

### Aspect

Menanyakan spasi horizontal, lalu spasi vertikal, dan menyalakan mode snap: kisi yang lebih tinggi atau lebih lebar daripada persegi. Default prompt lalu menjadi Aspect, sehingga Enter menanyakannya lagi.

## Missing

Style, snap isometrik, dan Type, grid atau polar, pada prompt: menu di bilah status yang memilih jenisnya. Legacy, Rotate yang tersembunyi (SNAPANG) dan SNAPBASE. POLARDIST negatif, yang diambil snap polar AutoCAD sebagai besarnya: −10 melangkah 10.

## Questions

### Apa shortcut SNAP di AutoCAD?

F9 menyalakan dan mematikan mode snap. Perintahnya `SN`, lalu Enter atau Space, untuk mengatur spasi; nama lengkapnya juga berfungsi, dan `_SNAP` di AutoCAD bahasa apa pun.

### Apa perbedaan SNAP dan OSNAP di AutoCAD?

Mode snap membulatkan kursor ke kisi titik di ruang gambar. Snap objek (F3) menguncinya pada titik-titik objek: titik ujung, titik tengah, titik pusat. Keduanya bekerja bersama, dan snap objek menang jika keduanya menemukan titik.

### Kenapa kursor AutoCAD melompat-lompat?

Mode snap menyala: tekan F9, atau tombol snap di bilah status, untuk mematikannya. Atur spasi yang lebih kecil dengan SNAP jika Anda ingin langkahnya lebih halus.

### Cara mengatur spasi snap X dan Y yang berbeda?

Jalankan SNAP, pilih <Keyword id="Aspect" />, lalu berikan spasi horizontal, kemudian spasi vertikal.

### Apakah ada snap isometrik?

Belum: opsi Style dari SNAP, yang memutar kisi untuk gambar isometrik, belum ditawarkan.
