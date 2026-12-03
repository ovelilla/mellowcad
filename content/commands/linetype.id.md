---
title: "Perintah LINETYPE di AutoCAD"
metaTitle: "Perintah LINETYPE di AutoCAD (LT): jenis garis"
description: "Cara kerja LINETYPE (LT): memuat jenis garis dari acadiso.lin, yang aktif untuk objek baru, ByLayer, dan kenapa garis putus-putus tampil utuh. Coba gratis."
figure: "Sebuah pelat yang lubangnya digambar dengan HIDDEN sebagai jenis garis aktif dan kedua sumbunya dengan CENTER, lalu LINETYPE dikembalikan ke ByLayer."
sourceHash: "d15530a865c1"
---

LINETYPE mengatur jenis garis yang dipakai untuk menggambar objek baru. AutoCAD membuka Linetype Manager; MellowCAD belum memilikinya, jadi LINETYPE menjalankan versi baris perintah yang juga ada di AutoCAD, <Command id="-LINETYPE" />. Perintah ini menyebutkan jenis garis aktif, mula-mula `ByLayer`, dan menanyakan opsi lagi setelah setiap jawaban, sampai Enter mengakhirinya. ByLayer berarti setiap objek mengambil jenis garis layernya; jenis garis yang disebut namanya menjadi milik objek itu sendiri. Seluruh proses adalah satu langkah yang dibatalkan oleh <Command id="U" />, dan jika diketik dengan apostrof di dalam sebuah perintah, jenis garisnya berlaku untuk apa yang digambar perintah itu berikutnya.

Gambar menyimpan jenis garisnya sendiri, ikut tersimpan bersamanya dan di DXF-nya. Gambar baru memiliki enam: Continuous dan, dari file metrik AutoCAD acadiso.lin, DASHED, HIDDEN, CENTER, PHANTOM dan DASHDOT; yang lain dimuat dari acadiso.lin, dan DXF membawa jenis garisnya sendiri, termasuk jenis garis ISO dan kompleks, yang teksnya, seperti `GAS` pada GAS_LINE, digambar di sepanjang garis. Pola diletakkan pada setiap garis seperti AutoCAD meletakkannya, berpusat di sepanjang garis dengan gores yang sama panjang di kedua ujung, diskalakan oleh <Command id="LTSCALE" /> dan oleh skala jenis garis objek itu sendiri, yang diatur oleh <Command id="CHPROP" /> dan palet Properti, dan yang diberikan CELTSCALE kepada objek baru.

## Options

### ?

Menampilkan daftar jenis garis dalam dua kolom, nama dan deskripsi. Pada prompt opsi, perintah ini menanyakan file mana yang ditampilkan, acadiso.lin secara default atau acad.lin, file AutoCAD dalam inci, lalu menampilkan jenis garisnya sesuai urutan file; pada prompt Set, jenis garis yang dimuat di gambar yang namanya cocok dengan yang Anda ketik, semuanya dengan `*`, diurutkan menurut nama.

### Load

Menanyakan jenis garis mana yang dimuat, satu nama atau beberapa yang dipisahkan koma, juga dengan wildcard (`DASH*`), lalu file mana yang dicari, mula-mula acadiso.lin lalu file yang terakhir Anda cari. Setiap jenis garis yang ditemukan dimuat dan disebutkan, sesuai urutan file; jenis garis yang sudah dimuat ditanyakan dulu, dan <Keyword id="Yes" />, default-nya, memuatnya lagi. Nama yang tidak ada di file, atau file selain acadiso.lin dan acad.lin, disebutkan.

### Set

Menanyakan nama jenis garis, menawarkan yang aktif; ketik nama jenis garis yang sudah dimuat, atau <Keyword id="BYLayer" />. Jenis garis yang ada di acadiso.lin dimuat lebih dulu, seperti di AutoCAD; yang lain tidak ditemukan, sebagaimana AutoCAD menyatakannya, dan prompt opsi muncul lagi. Enter mempertahankan yang aktif.

## Missing

Linetype Manager, serta membuat jenis garis atau memuatnya dari file Anda sendiri. Bentuk jenis garis kompleks seperti BATTING atau ZIGZAG, yang digambar sebagai celah yang menggantikannya. ByBlock. PSLTSCALE dan MSLTSCALE, karena tidak ada paper space. acadiso.lin dari AutoCAD setiap bahasa, yang namanya dimuat oleh AutoCAD bahasa Spanyol atau Jerman (TRAZOS, STRICHLINIE): Load membaca versi bahasa Inggris di setiap bahasa, meskipun gambar yang dibuat dengannya terbuka dengan jenis garisnya sendiri. PLINEGEN: polyline baru memulai polanya lagi di setiap verteks, kecuali Ltype gen pada PEDIT menyalakannya.

## Questions

### Apa singkatan perintah LINETYPE di AutoCAD?

`LT`, lalu Enter atau Space; `LTYPE` dan `DDLTYPE` juga. Nama lengkapnya juga bisa, dan `_LINETYPE` di AutoCAD bahasa apa pun.

### Kenapa garis putus-putus tampil sebagai garis utuh?

Garis yang lebih pendek dari satu ulangan polanya digambar utuh, seperti di AutoCAD: pola CENTER panjangnya sekitar 51 unit pada skala default. Naikkan atau turunkan <Command id="LTSCALE" /> agar pola sesuai dengan gambar. Periksa juga bahwa jenis garis objek, atau jenis garis layernya jika ByLayer, bukan Continuous.

### Cara mengubah jenis garis objek yang sudah ada?

Pilih objeknya dan pilih jenis garis di baris Jenis garis pada palet Properti, atau salin dari objek lain dengan <Command id="MATCHPROP" />. LINETYPE hanya mengatur jenis garis objek yang digambar setelahnya.

### Cara mengubah skala jenis garis di AutoCAD?

Ketik <Command id="LTSCALE" /> dan faktor barunya: 2 membuat setiap gores dua kali lebih panjang, di seluruh gambar.

### Cara memuat jenis garis di AutoCAD?

AutoCAD memuatnya di Linetype Manager. Di sini, ketik `-LINETYPE`, pilih <Keyword id="Load" />, ketik nama jenis garisnya, seperti `HIDDEN2` atau `ACAD_ISO02W100`, lalu tekan Enter untuk mencari di acadiso.lin. <Keyword id="Set" /> memuat jenis garis yang ada di acadiso.lin sekaligus menjadikannya aktif.
