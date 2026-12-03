---
title: "Perintah MOVE di AutoCAD"
metaTitle: "Cara MOVE di AutoCAD (M): titik dasar dan jarak"
description: "Cara kerja MOVE (M) di AutoCAD, prompt demi prompt: pilih objek, titik dasar dan titik kedua, atau perpindahan yang diketik sebagai X,Y,Z. Coba gratis."
figure: "Sebuah lingkaran dipindah 50 ke kanan: diklik, titik pusatnya sebagai titik dasar, titik kedua diketik."
sourceHash: "753ca38448bf"
---

MOVE memindahkan objek yang Anda pilih dari satu tempat ke tempat lain: pilih objeknya, berikan titik dasar, lalu titik kedua, dan objek-objek itu berpindah sejauh dan searah garis dari titik pertama ke titik kedua. Tidak ada hal lain yang berubah. Seperti di AutoCAD, objek yang dipilih sebelum perintah adalah yang dipindahkannya, titik dapat diklik, di-snap atau diketik, dan saat Anda memilih titik kedua, set objek mengikuti kursor, dengan garis dari titik dasar. Pemindahan adalah satu langkah yang dibatalkan oleh Undo.

## Options

### Displacement

Dipilih pada prompt titik dasar, atau dengan Enter di sana, default-nya: meminta perpindahan sebagai vektor, `10,5` memindahkan 10 sepanjang X dan 5 sepanjang Y, dengan default perpindahan terakhir yang dipakai MOVE di gambar itu. Pada titik kedua, Enter melakukan hal yang sama dengan titik dasar: koordinatnya menjadi perpindahannya.

## Missing

Dua mode seleksi AutoCAD pada prompt objek, Group dan Multiple, serta memilih sisi, tepi atau verteks solid dengan Ctrl untuk mengubah bentuknya. Selama set mengikuti kursor, objek memakai warna masing-masing, tetapi bukan jenis garis atau tebal garisnya, dan objek-objek referensi blok semuanya memakai warna referensinya.

## Questions

### Apa singkatan perintah MOVE di AutoCAD?

`M`, lalu Enter atau Space. Nama lengkapnya juga bisa, dan `_MOVE` di AutoCAD bahasa apa pun.

### Cara memindahkan objek dengan jarak tertentu di AutoCAD?

Berikan titik dasar, lalu ketik perpindahannya sebagai titik kedua: `50,0` memindahkan 50 sepanjang X. Dengan input dinamis menyala, seperti pengaturan awalnya, titik setelah titik pertama relatif terhadapnya, jadi riwayat menuliskannya `@50,0`. Atau arahkan kursor ke arah tujuan, dengan Ortho atau pelacakan polar, dan ketik jaraknya saja.

### Cara memindahkan objek ke atas dalam 3D?

Berikan Z pada perpindahannya: `0,0,5` sebagai titik kedua, atau sebagai <Keyword id="Displacement" />, mengangkat set setinggi 5. Titik yang diketik tanpa Z terletak pada elevasi aktif.

### Apa perbedaan MOVE dan STRETCH?

MOVE memindahkan objek secara utuh. <Command id="STRETCH" /> hanya memindahkan ujung dan verteks di dalam jendela crossing-nya, dan meregangkan objek pemiliknya.
