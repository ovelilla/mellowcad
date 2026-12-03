---
title: "Perintah BREAK di AutoCAD"
metaTitle: "Perintah BREAK di AutoCAD (BR): memutus garis"
description: "Cara kerja BREAK (BR) di AutoCAD, prompt demi prompt: titik pilih adalah titik pertama, lalu yang kedua, atau First point; memutus di satu titik. Coba gratis."
figure: "Garis yang diputus di antara dua titik yang diberikan dengan First point, dan lingkaran yang diputus dari tempat ia dipilih, berlawanan arah jarum jam, sampai titik kedua."
sourceHash: "f351112ef2fc"
---

BREAK memotong celah dari sebuah objek, atau membelahnya menjadi dua. Pilih objeknya: seperti di AutoCAD, titik tempat Anda memilihnya adalah titik putus pertama, sehingga prompt berikutnya hanya meminta titik kedua, dan bagian di antara keduanya dihapus. Garis, busur, polyline terbuka, busur elips atau spline kehilangan bagian di antara titik-titik itu dan menjadi dua objek; lingkaran atau elips kehilangan bagian yang berjalan berlawanan arah jarum jam dari titik pertama ke titik kedua, dan polyline tertutup bagian di antara keduanya menurut urutan verteksnya: masing-masing menjadi satu objek terbuka. Titik di luar objek diambil pada titik terdekatnya, dan titik yang melewati ujung memotong sampai ujung itu. Saat Anda memberikan titik kedua, bagian yang akan dipertahankan BREAK ditampilkan di atas objek. Pemutusan adalah satu langkah yang dibatalkan Undo.

## Options

### First point

Di titik putus kedua: berikan lagi titik putus pertama, lalu yang kedua, jika tempat Anda memilih objek bukan tempat celah dimulai.

## Missing

Busur, lingkaran atau elips yang tidak sejajar dengan UCS, yang diputus AutoCAD tetapi tidak ditemukan MellowCAD. Elips utuh yang dibalik oleh <Command id="MIRROR" />, yang diputus AutoCAD ke arah sebaliknya.

## Questions

### Apa singkatan perintah BREAK di AutoCAD?

`BR`, lalu Enter atau Space. Nama lengkapnya juga bisa, dan `_BREAK` di AutoCAD bahasa apa pun.

### Cara memutus garis di satu titik?

Jalankan <Command id="BREAKATPOINT" />, pilih garisnya dan berikan titiknya: garis menjadi dua garis yang bertemu di titik itu. Di BREAK, ketik `@` di titik putus kedua untuk hasil yang sama.

### Cara memutus garis di antara dua titik?

Pilih garisnya, pilih <Keyword id="First point" />, lalu berikan titik pertama dan kedua: bagian di antara keduanya dihapus. Atau pilih garis tepat di titik pertama, dan berikan titik kedua saja.

### Kenapa blok atau teks tidak bisa di-break?

BREAK memutus garis, busur, lingkaran, polyline, elips dan spline. Referensi blok menampilkan <Message id="cannotBreakBlock" />, dan teks, dimensi atau arsir <Message id="objectCannotBeBroken" />; jalankan <Command id="EXPLODE" /> pada blok terlebih dahulu untuk memutus bagian-bagiannya.

### Ke arah mana BREAK memotong lingkaran?

Berlawanan arah jarum jam, dari titik pertama ke titik kedua, seperti di AutoCAD. Berikan titik-titiknya dalam urutan terbalik untuk mempertahankan bagian yang lain.
