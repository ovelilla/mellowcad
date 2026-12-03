---
title: "Perintah EXTRUDE di AutoCAD"
metaTitle: "Perintah EXTRUDE (EXT) di AutoCAD: 2D ke 3D"
description: "Cara perintah EXTRUDE (EXT) mengubah profil 2D tertutup menjadi solid 3D, prompt demi prompt: tinggi, Direction, dan sudut Taper. Coba gratis di browser."
figure: "Polyline tertutup berbentuk L di-extrude 20 menjadi solid, lalu dilihat dari arah tenggara dalam gaya visual Hidden."
sourceHash: "ef16737682ff"
---

EXTRUDE (ekstrusi) mengubah profil 2D tertutup menjadi solid 3D, masing-masing ditarik lurus keluar dari bidangnya sejauh tinggi yang Anda tentukan. Pilih profilnya — lingkaran, elips, polyline atau spline tertutup, region — dan tekan Enter, lalu ketik tingginya atau tunjukkan dengan sebuah titik; tinggi terakhir menjadi default pada penggunaan berikutnya. Setiap profil menjadi solid tersendiri, di layer aktif, dan profilnya dihapus, sesuai default DELOBJ. Seluruh perintah adalah satu langkah yang dibatalkan oleh Batalkan.

Fitur 3D MellowCAD hanya mencakup solid, dan masih parsial: profil terbuka, yang diubah AutoCAD menjadi permukaan, memunculkan <Message id="sweepRefusedType" /> dan dikeluarkan dari seleksi.

## Options

### MOde

Meminta <Keyword id="SOlid" /> atau <Keyword id="SUrface" />. <Keyword id="SOlid" /> adalah default-nya dan satu-satunya yang tersedia: karena belum ada objek permukaan, <Keyword id="SUrface" /> ditolak.

### Direction

Sebagai ganti tinggi, dua titik menentukan arah dan panjangnya: profil di-extrude sepanjang garis itu, miring jika garisnya miring. Arah yang terletak pada bidang profil memunculkan <Message id="directionParallel" />, dan perintah selesai.

### Path

Meminta lintasan — garis, busur, polyline, polyline 3D, elips, atau spline — dan menyapu setiap profil sepanjang lintasan itu di tempat profil berada: lintasan dibawa ke profil dari ujung yang lebih dekat dengannya, dan profil tidak diputar menghadap lintasan, sehingga lintasan yang meninggalkan profil secara miring menghasilkan solid miring. Lintasan yang terletak pada bidang profil memunculkan <Message id="sweepCoplanar" />, dan perintah selesai; begitu juga jika lintasannya adalah profil itu sendiri, atau objek yang bukan kurva. <Keyword id="Taper" /> meminta sudut dan lintasan lagi, tetapi taper sepanjang lintasan belum dibuat: hasilnya <Message id="extrudeUnable" />. Untuk memutar profil tegak lurus terhadap lintasan lebih dulu, jalankan <Command id="SWEEP" />.

### Taper

Meminta sudut antara −90 dan 90 derajat, lalu tinggi lagi: sudut positif menyempitkan solid saat naik, sudut negatif melebarkannya. Lingkaran yang menutup sebelum tinggi tercapai berakhir di satu titik, menjadi kerucut; profil yang tidak dapat menerima taper tidak menghasilkan apa pun.

### Expression

Tinggi sebagai ekspresi: `2*3` adalah 6. Sejauh ini hanya aritmetika.

## Missing

Taper sepanjang lintasan, dan polyline yang di-fit dengan spline sebagai lintasan. Mode SUrface dan profil terbuka, yang dijadikan permukaan oleh AutoCAD: belum ada objek permukaan. Sisi solid dan area yang ditemukan dengan klik di dalam objek, yang diterima <Command id="PRESSPULL" />. Taper pada elips, spline, atau busur yang bertemu segmen berikutnya dengan membentuk sudut. Parameter dan fungsi Expression. <Command id="EXPLODE" /> pada solid hasil ekstrusi dengan sisi lengkung, yang diubah AutoCAD menjadi permukaan dan region. Grip-nya, serta tinggi dan sudut taper-nya yang diedit di palet Properti.

## Questions

### Apa singkatan perintah EXTRUDE di AutoCAD?

`EXT`, lalu Enter atau Space. Nama lengkapnya juga bisa, dan `_EXTRUDE` di AutoCAD bahasa apa pun.

### Cara mengubah gambar 2D menjadi 3D dengan EXTRUDE?

Gambar garis luarnya sebagai satu objek tertutup — polyline tertutup, lingkaran, atau region — jalankan EXTRUDE, pilih objeknya, tekan Enter, dan ketik tingginya. Dari atas, solid terlihat seperti garis luarnya: putar tampilan dengan ViewCube, atau <Command id="-VIEW" /> dan <Keyword command="VIEW" id="SEiso" />, untuk melihatnya dalam 3D.

### Kenapa EXTRUDE tidak bisa membuat solid?

Profilnya terbuka, atau memotong dirinya sendiri. Garis, busur, atau polyline terbuka menghasilkan permukaan di AutoCAD, dan MellowCAD belum memilikinya: EXTRUDE memunculkan <Message id="sweepRefusedType" /> dan mengeluarkannya dari seleksi; profil yang memotong dirinya sendiri memunculkan <Message id="sweepSelfIntersecting" />, dan juga dikeluarkan. Sambungkan potongan-potongannya dengan <Command id="JOIN" />, jadikan region dengan <Command id="REGION" />, atau klik di dalamnya dengan <Command id="PRESSPULL" />.

### Cara extrude bentuk yang berlubang?

Jadikan satu region: <Command id="REGION" /> pada garis luar dan lubangnya, lalu <Command id="SUBTRACT" /> region lubang dari region garis luar. Extrude region itu, dan lubangnya menembus solid. Atau jalankan <Command id="PRESSPULL" /> dan klik di antara garis luar dan lubang.

### Cara extrude sepanjang lintasan (path)?

Pilih <Keyword id="Path" /> pada prompt tinggi dan pilih lintasannya: profil disapu sepanjang lintasan dari tempatnya berada, miring jika lintasan meninggalkannya secara miring. <Command id="SWEEP" /> melakukan hal yang sama tetapi memutar profil tegak lurus terhadap lintasan lebih dulu, dan menambahkan skala dan puntiran.
