---
title: "Perintah STRETCH di AutoCAD"
metaTitle: "Cara STRETCH di AutoCAD (S): fungsi dan opsi"
description: "Perintah STRETCH (S) digunakan untuk meregangkan objek: jendela crossing, titik dasar dan titik kedua, dan kenapa objek hanya berpindah. Coba gratis di browser."
figure: "Persegi panjang dan lingkaran diregangkan 40 ke kanan oleh jendela crossing di atas sisi kanan: sudut-sudut di dalamnya bergerak, dan lingkaran ikut bersamanya."
sourceHash: "de8671fb4290"
---

Perintah STRETCH memindahkan bagian gambar yang tertangkap oleh jendela crossing dan meregangkan apa yang menghubungkannya dengan bagian lain. Pilih dengan jendela crossing, ditarik dari kanan ke kiri, atau poligon crossing, di atas ujung dan verteks yang akan dipindahkan; lalu berikan titik dasar dan titik kedua, seperti pada <Command id="MOVE" />. Apa yang tertangkap jendela bergerak sejauh jarak itu: ujung garis, verteks polyline, ujung busur, batas arsir, titik asal dimensi. Apa yang seluruhnya berada di dalam jendela bergerak utuh; lingkaran, teks atau referensi blok bergerak jika titik pusat atau titik sisipnya ada di dalam. Objek yang diklik satu per satu, atau ditemukan dengan Window, juga bergerak utuh. Peregangan ini adalah satu langkah yang dibatalkan oleh Undo.

## Options

### Displacement

Dipilih pada prompt titik dasar, atau dengan Enter di sana, default-nya: meminta perpindahan sebagai vektor, `40,0` meregangkan sejauh 40 searah X. Pada titik kedua, Enter melakukan hal yang sama dengan titik dasar: koordinatnya adalah perpindahannya.

## Missing

Busur elips dengan satu ujung di dalam jendela, yang bentuknya diubah oleh AutoCAD: di sini busur itu bergerak utuh jika pusatnya di dalam jendela, jika tidak tetap di tempat. Arsir non-asosiatif yang tertangkap sebagian, yang dibiarkan di tempatnya oleh AutoCAD. Teks dimensi di tempat default-nya tetap diam jika hanya teks itu yang tertangkap.

## Questions

### Apa singkatan perintah STRETCH di AutoCAD?

`S`, lalu Enter atau Space. Nama lengkapnya juga berfungsi, dan `_STRETCH` di AutoCAD bahasa apa pun.

### Kenapa STRETCH hanya memindahkan objek?

Karena seluruh objek ada di dalam jendela, atau Anda mengkliknya: STRETCH memindahkan objek seperti itu secara utuh. Tarik jendela crossing, dari kanan ke kiri, hanya di atas ujung yang ingin dipindahkan.

### Cara STRETCH dengan jarak yang tepat?

Berikan titik dasar, lalu ketik perpindahannya: `40,0` meregangkan sejauh 40 searah X, dibaca relatif terhadap titik dasar saat input dinamis aktif. Atau arahkan kursor ke arah tujuan, dengan Ortho atau pelacakan polar, dan ketik jaraknya saja.

### Apakah blok bisa di-stretch di AutoCAD?

Referensi blok bergerak utuh jika titik sisipnya ada di dalam jendela, dan tetap di tempat jika tidak: isinya tidak teregang. Lakukan <Command id="EXPLODE" /> terlebih dahulu untuk meregangkan bagian-bagiannya.
