---
title: "Perintah PURGE di AutoCAD"
metaTitle: "Cara PURGE di AutoCAD (PU): blok tak terpakai"
description: "Perintah PURGE (PU) menghapus blok dan jenis garis yang tidak dipakai, per nama atau sekaligus, dengan atau tanpa verifikasi, juga yang bersarang. Coba gratis."
figure: "Dua blok, TAG yang dipasang pada dinding dan BOX yang satu-satunya referensinya telah dihapus: PURGE, semua nama, tanpa verifikasi, hanya menghapus BOX."
sourceHash: "7a22ff19d409"
---

Perintah PURGE menghapus apa yang didefinisikan sebuah gambar tetapi tidak dipakai; di sini itu adalah blok dan jenis garis. PURGE di AutoCAD membuka kotak dialog Purge; MellowCAD tidak memilikinya, sehingga PURGE bertanya di baris perintah seperti <Command id="-PURGE" />, seperti konsol AutoCAD. Perintah ini menampilkan pengaturan Nested items dan Orphaned data, keduanya mati, dan menanyakan jenis objek tak terpakai yang akan di-purge, dengan menawarkan <Keyword id="Blocks" /> dan <Keyword id="LTypes" />; Enter di sana mengakhirinya.

Sebuah blok dianggap dipakai selama ada referensi dalam gambar yang menempatkannya, atau definisi blok yang dipakai memuatnya, sedalam apa pun. Menghapus referensi terakhir sebuah blok membiarkan definisinya di dalam gambar, sehingga <Command id="INSERT" /> dapat menempatkannya lagi: PURGE-lah yang menghapusnya. Blok yang dimuat oleh blok yang dipertahankan tidak pernah dihapus, dan rangkaian blok yang hanya saling memuat terhapus dalam satu kali jalan. Jika tidak ada yang bisa dihapus, perintah ini menampilkan <Message id="noUnreferencedBlocks" />. Setiap kali jalan adalah satu langkah yang dibatalkan oleh <Command id="U" />.

## Options

### Blocks

Menanyakan nama yang akan di-purge, `*` untuk semua blok tak terpakai secara default, atau nama dengan wildcard, dipisahkan koma. Lalu menanyakan apakah setiap nama akan diverifikasi: <Keyword id="Yes" />, default-nya, bertanya tentang setiap blok sebelum menghapusnya, <Keyword id="No" /> menghapus semuanya dan menampilkan setiap nama serta jumlahnya.

### LTypes

Menanyakan nama dan apakah setiap nama akan diverifikasi, seperti <Keyword id="Blocks" />, lalu menghapus jenis garis yang tidak dipakai. Continuous, jenis garis aktif, dan jenis garis yang dipakai layer atau objek, termasuk di dalam blok, selalu dipertahankan; jika tidak ada yang bisa dihapus, perintah ini menampilkan <Message id="noUnreferencedLinetypes" />. Load dari <Command id="LINETYPE" /> memuatnya kembali.

## Missing

Kotak dialog Purge, dan semua jenis lainnya: layer, gaya teks dan gaya dimensi, grup, material, gaya multileader, tabel dan gaya visual, aplikasi terdaftar, geometri dengan panjang nol, objek teks kosong, data yatim (orphaned data), dan All. Pengaturan Nested items dan Orphaned data tidak dapat diubah.

## Questions

### Apa singkatan perintah PURGE di AutoCAD?

`PU`, lalu Enter atau Space. `-PU` adalah <Command id="-PURGE" />, bentuk baris perintah, yang juga dijalankan PURGE di sini. `_PURGE` berfungsi di AutoCAD bahasa apa pun.

### Cara menghapus blok yang tidak terpakai di AutoCAD?

Ketik `PU`, pilih <Keyword id="Blocks" />, tekan Enter untuk semua nama dan jawab <Keyword id="No" /> untuk menghapus semuanya tanpa ditanya satu per satu.

### Kenapa blok tidak bisa di-purge?

Karena blok itu dipakai: ada referensi dalam gambar yang menempatkannya, atau blok yang dipakai memuatnya, mungkin bersarang beberapa tingkat. Hapus referensinya, atau pecah blok yang memuatnya, dan PURGE dapat menghapusnya.

### Cara purge layer di AutoCAD?

Di AutoCAD, dengan jenis Layers dari PURGE. Belum ada di sini, karena PURGE hanya menghapus blok dan jenis garis; hapus layer yang kosong di Pengelola properti layer.
