---
title: "Perintah LTSCALE di AutoCAD: skala jenis garis"
metaTitle: "Skala jenis garis di AutoCAD: LTSCALE (LTS)"
description: "Cara kerja LTSCALE (LTS) di AutoCAD: skala jenis garis seluruh gambar, agar garis putus-putus menampilkan goresnya di ukuran berapa pun. Coba gratis."
before: "Sebuah pelat sepanjang 4 meter, lubangnya digambar dengan HIDDEN dan sumbunya dengan CENTER, pada skala jenis garis default 1: goresnya terlalu halus untuk terlihat."
figure: "Pelat yang sama setelah LTSCALE 20: gores lubang dan sumbunya digambar 20 kali lebih panjang."
sourceHash: "33b956c956fa"
---

LTSCALE mengatur faktor skala jenis garis global: seberapa panjang gores dan celah setiap jenis garis putus-putus di gambar. Perintah ini meminta faktor baru, menawarkan yang aktif, 1.0000 di gambar baru: 2 membuat setiap gores dua kali lebih panjang, 0.5 setengahnya. Faktornya harus lebih dari 0; jika tidak, perintah ini menampilkan <Message id="positiveNonzero" /> dan bertanya lagi, dan `1/2` serta `1e3` dibaca sebagai angka. Perubahan menggambar ulang seluruh gambar, `Regenerating model.` seperti yang ditulis AutoCAD 2027, dan disimpan bersama gambar; perubahan itu satu langkah yang dibatalkan oleh <Command id="U" />. Jika diketik dengan apostrof di dalam sebuah perintah, `'LTSCALE`, gambar digambar ulang ketika perintah itu selesai.

Jenis garis adalah pola yang dibuat untuk gambar seukuran kertas: dalam gambar selebar 4 meter, dalam milimeter, pola CENTER, yang panjangnya sekitar 51 unit, berulang sekitar 80 kali di sepanjangnya, terlalu halus untuk terlihat, dan garis yang lebih pendek dari satu pola digambar utuh. Skala yang dipakai biasanya skala gambar itu sendiri: 20 untuk gambar yang dibaca pada 1:20, 50 pada 1:50.

## Missing

Linetype Manager, yang Global scale factor-nya adalah LTSCALE dan Current object scale-nya CELTSCALE. PSLTSCALE dan MSLTSCALE, karena tidak ada paper space. Bentuk jenis garis kompleks seperti BATTING, yang digambar sebagai celahnya.

## Questions

### Apa singkatan perintah LTSCALE di AutoCAD?

`LTS`, lalu Enter atau Space. Nama lengkapnya juga bisa, dan `_LTSCALE` di AutoCAD bahasa apa pun.

### Kenapa garis putus-putus tampil sebagai garis utuh?

Polanya tidak sesuai dengan gambar pada skala aktif. Garis yang lebih pendek dari satu ulangan polanya digambar utuh; garis panjang pada skala kecil merapatkan goresnya sehingga tampak utuh. Naikkan LTSCALE untuk gambar besar, turunkan untuk gambar kecil, sampai goresnya terlihat.

### Berapa LTSCALE yang harus dipakai?

Skala gambar: dalam gambar bersatuan milimeter yang dibaca pada 1:50, `50`. Untuk gambar seukuran kertas, 1.

### Apa perbedaan LTSCALE dan jenis garis itu sendiri?

Jenis garis, yang diatur dengan <Command id="LINETYPE" /> atau oleh layer, adalah polanya: gores, titik dan celah. LTSCALE adalah seberapa panjang pola itu digambar, dengan faktor yang sama untuk setiap objek di gambar.
