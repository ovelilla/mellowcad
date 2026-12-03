---
title: "Perintah EATTEDIT di AutoCAD"
metaTitle: "EATTEDIT di AutoCAD: cara mengedit atribut blok"
description: "Cara perintah EATTEDIT mengedit nilai atribut blok di Editor atribut lanjutan, dan kenapa klik ganda pada blok menjalankannya. Coba gratis di browser."
figure: "Dua meja, referensi blok dengan atribut NUM dan PART: EATTEDIT memilih meja kedua dan kolom PART-nya menjadi B-200."
sourceHash: "3517c89fd5da"
---

EATTEDIT membuka Editor atribut lanjutan (Enhanced Attribute Editor) AutoCAD untuk satu referensi blok: perintah ini meminta Anda memilih blok, lalu menampilkan satu kolom untuk setiap atributnya, berlabel tag-nya dan berisi nilainya, seperti yang dicantumkan tab Attribute pada editor itu. Ketik ulang nilainya, dengan Tab untuk berpindah antarkolom, dan Enter menerapkannya dalam satu langkah yang dibatalkan oleh <Command id="U" />; Esc tidak mengubah apa pun.

Klik ganda pada referensi yang memiliki atribut menjalankan EATTEDIT, seperti di AutoCAD: baris perintah menuliskannya dengan titik yang Anda klik ganda sebagai jawabannya, dan kotak dialog langsung terbuka. Pemilihan mengambil objek di bawah kotak pilih: selain referensi blok ditolak, begitu juga blok tanpa atribut, dan pertanyaannya diulang. Hanya referensi yang dipilih yang berubah; definisi blok dan referensi lainnya tetap dengan nilainya.

## Missing

Tab Text Options pada editor (gaya, perataan, tinggi, rotasi, faktor lebar, dan pengaturan teks lainnya dari setiap atribut) dan tab Properties (layer, jenis garis, warna, tebal garis), serta tombol Select Block. ATTIPEDIT, yang mengedit satu atribut di tempat, dan Ctrl+klik ganda-nya. Grip tersendiri milik atribut yang tidak terkunci pada referensi, dan baris atribut di palet Properti. `-ATTEDIT`.

## Questions

### Cara membuka Enhanced Attribute Editor di AutoCAD?

Klik ganda referensi blok yang memiliki atribut, atau ketik `EATTEDIT` dan pilih bloknya. `_EATTEDIT` bekerja di AutoCAD bahasa apa pun.

### Cara mengubah nilai atribut di AutoCAD?

Klik ganda bloknya, ketik nilai baru di kolom atribut, lalu tekan Enter. Setiap referensi menyimpan nilainya sendiri: mengubah satu referensi tidak mengubah yang lain.

### Kenapa atribut blok tidak bisa diedit dengan klik ganda?

EATTEDIT terbuka untuk referensi yang bloknya memuat atribut, dan blok yang dibuat tanpa atribut tidak memilikinya: definisikan atribut dengan <Command id="ATTDEF" /> dan pilih bersama objek lain saat Anda membuat bloknya. Jika nilai atribut tidak tampil, periksa <Command id="ATTDISP" />, yang dapat menyembunyikan atribut tak terlihat atau semuanya.

### Apa perbedaan EATTEDIT dan ATTEDIT?

Keduanya mengedit nilai yang sama. EATTEDIT memberi label setiap kolom dengan tag-nya, seperti tab Attribute pada Enhanced Attribute Editor; <Command id="ATTEDIT" /> dengan prompt-nya, seperti kotak dialog Edit Attributes. Di AutoCAD, EATTEDIT juga mengedit opsi teks dan properti setiap atribut.
