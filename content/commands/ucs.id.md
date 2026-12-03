---
title: "Perintah UCS di AutoCAD"
metaTitle: "Perintah UCS di AutoCAD: cara pakai dan World"
description: "Perintah UCS memindah dan memutar sistem koordinat pengguna: titik asal dan 3 titik, Object, View, X, Y, Z, ZAxis, Named, World. Coba gratis di browser."
figure: "Sebuah kotak dilihat dari arah tenggara: UCS memindahkan titik asal ke bagian atasnya, dan lingkaran yang digambar di 30,20 sesudahnya terletak di sisi atas, bukan di dasar."
sourceHash: "d70280c9f3cf"
---

Perintah UCS mengatur sistem koordinat pengguna (UCS): sebuah titik asal serta sumbu X dan Y di mana saja di ruang, sehingga bidang XY-nya dapat miring. Koordinat yang Anda ketik dibaca di dalamnya, dan apa yang Anda gambar terletak pada bidang XY-nya: dengan titik asal dipindah ke bagian atas kotak, lingkaran berpusat di `30,20` terletak di bagian atas itu. Pertama ia menyebutkan nama UCS aktif, `*WORLD*`, `*NO NAME*` atau nama tempat UCS itu disimpan, lalu meminta titik asal baru atau sebuah opsi; Enter di sana kembali ke World. Sebuah titik adalah titik asal, dengan Z-nya, dan titik tanpa Z terletak pada elevasi aktif. Lalu sebuah titik pada sumbu X positif dan sebuah titik pada bidang XY, dibaca dalam UCS aktif: Enter pada salah satunya mempertahankan sumbu seperti semula. Satu titik memindahkan UCS; tiga titik memutarnya ke arah mana pun.

Perintah-perintah lalu bekerja pada bidang XY dari UCS: <Command id="LINE" /> dan <Command id="CIRCLE" /> menggambar di atasnya, dan <Command id="BOX" /> serta <Command id="EXTRUDE" /> naik darinya searah Z-nya. Setiap objek mempertahankan bidangnya sendiri saat UCS berubah, dan <Command id="PLAN" /> melihat tegak lurus ke bawah pada UCS aktif. UCS disimpan di gambar, dan setiap kali dijalankan adalah satu langkah undo. 3D di MellowCAD hanya berupa solid, dan masih parsial.

## Options

### Face

Menyelaraskan UCS dengan sisi sebuah solid: sisi di bawah kursor menyala dan ikon UCS menunjukkan ke mana UCS akan pergi, dan klik mengambilnya, dengan titik asal di titik yang diklik dan Z mengarah keluar dari solid. X mengikuti tepi sisi itu yang paling dekat dengan tempat kursor masuk ke sisi, atau mendatar jika tepi itu tegak. Lalu <Keyword id="Next" /> pindah ke sisi berikutnya di belakangnya menurut garis pandang Anda (pada tepi, ke sisi lainnya), <Keyword id="Xflip" /> dan <Keyword id="Yflip" /> memutar UCS setengah putaran pada sumbu X atau Y-nya, dan Enter menerimanya. Titik yang tidak berada di atas sisi solid menampilkan <Message id="noSolidSurfaceOrMesh" />, dan UCS berakhir.

### NAmed

UCS yang disimpan, menurut nama. <Keyword id="Save" /> menyimpan UCS aktif, dengan menanyakan <Keyword id="Yes" /> atau <Keyword id="No" /> sebelum mengganti nama yang sudah disimpan; <Keyword id="Restore" /> menjadikan UCS yang disimpan sebagai aktif, namanya diketik dengan huruf besar atau kecil; <Keyword id="Delete" /> menerima nama-nama, dengan koma dan karakter wildcard; <Keyword id="?" /> menampilkan daftarnya, masing-masing dengan titik asal dan sumbunya. Nama boleh berisi spasi, tetapi tidak `<>/\":;|,=*?` atau backquote: <Message id="invalidUcsName" />.

### OBject

Menyelaraskan UCS dengan objek yang Anda klik: garis, lingkaran, busur, elips, polyline, spline, teks, teks multibaris, definisi atribut atau referensi blok. Origin dan sumbu X diletakkan di tempat AutoCAD meletakkannya untuk setiap jenis, dan Z adalah normal objek itu sendiri, sehingga UCS terletak pada bidang objek. Objek pada layer yang terkunci dapat diklik. Arsir menampilkan <Message id="ucsNoCoordinateSystem" />, dan UCS berakhir dengan UCS seperti semula.

### Previous

Kembali ke UCS sebelumnya, sampai sepuluh langkah ke belakang dalam satu sesi, termasuk UCS bernama dan UCS ortografis. Jika tidak ada lagi: <Message id="noPreviousUcs" />.

### View

Memutar bidang XY tegak lurus terhadap garis pandang Anda, dengan X searah horizontal layar, dan mempertahankan titik asal: teks yang digambar sesudahnya terbaca datar di layar pada tampilan 3D.

### World

Kembali ke sistem koordinat dunia (WCS), yang tidak pernah bergerak. Ini adalah default prompt pertama, sehingga Enter di sana memilihnya, dan ia juga mengembalikan elevasi ke 0.

### X

Memutar UCS pada sumbu X-nya: 90 derajat secara default, sudut yang diketik, atau titik yang menentukannya. Sudut positif memutarnya menurut aturan tangan kanan, sehingga 90 menegakkan bidang XY pada sumbu X yang lama.

### Y

Memutar UCS pada sumbu Y-nya, seperti <Keyword id="X" /> pada sumbu X.

### Z

Memutar UCS pada sumbu Z-nya, seperti <Keyword id="X" /> pada sumbu X: 30 memutar X dan Y sebesar 30 derajat berlawanan arah jarum jam, dilihat dari atas.

### ZAxis

Origin baru, Enter mempertahankan yang aktif, lalu sebuah titik pada sumbu Z positif: bidang XY berdiri tegak lurus terhadapnya, dengan X tetap mendatar terhadap bidang XY dunia. Dua titik yang berimpit menampilkan <Message id="pointsAreCoincident" />. <Keyword id="Object" />-nya menerima garis, busur, polyline terbuka atau spline: titik asal di ujung yang paling dekat dengan klik, Z searah objek menjauhinya.

## Missing

<Keyword id="Face" /> pada permukaan dan mesh, yang tidak dimiliki MellowCAD, serta mode window dan fence-nya pada solid. Apply dan SEction, didaftar pada prompt pertama dan ditolak di sini, karena hanya ada satu viewport dan tidak ada objek section. Kotak dialog UCS (UCSMAN), grip ikon dan menu klik kanannya, serta ikon yang menampilkan UCS baru selama Anda meletakkannya. Crosshair yang ikut berputar dengan UCS: crosshair tetap tegak di layar sampai <Command id="PLAN" /> menyejajarkan tampilan dengannya. UCSFOLLOW dan UCSVP. <Keyword id="OBject" /> pada dimensi, dan Group saat mengklik. Kedalaman yang dipertahankan UCS ortografis. Jeda, Press ENTER to continue, pada daftar yang panjang.

## Questions

### Cara mengembalikan UCS ke World di AutoCAD?

Jalankan UCS dan tekan Enter: <Keyword id="World" /> adalah default-nya. Untuk kembali melihat gambar tegak lurus dari atas, jalankan <Command id="PLAN" /> dan pilih <Keyword command="PLAN" id="World" />.

### Cara memutar UCS di AutoCAD?

Jalankan UCS, pilih <Keyword id="Z" /> dan ketik sudutnya: `30` memutar X dan Y sebesar 30 derajat berlawanan arah jarum jam. <Keyword id="X" /> dan <Keyword id="Y" /> memiringkan bidang XY ke atas, 90 derajat secara default.

### Apa perbedaan UCS dan WCS?

Sistem koordinat dunia (WCS) tidak pernah bergerak; sistem koordinat pengguna (UCS) adalah yang Anda pindah dan putar. Di awal keduanya sama, dan UCS menyebutkan bahwa yang aktif adalah `*WORLD*`. Koordinat yang Anda ketik dibaca dalam UCS, dan apa yang Anda gambar terletak pada bidang XY-nya.

### Cara menggambar di sisi solid 3D?

Pindahkan UCS ke sisi itu. UCS, <Keyword id="Face" />, lalu klik sisinya dan tekan Enter: UCS terletak di atasnya, dengan Z keluar dari solid. Di bagian atas kotak, titik asal saja juga cukup: UCS, lalu sebuah sudut bagian atas, lalu Enter, seperti dalam sesi ini. Lalu menggambarlah: apa yang Anda gambar terletak pada sisi itu.
