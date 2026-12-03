---
title: "Perintah OFFSET di AutoCAD"
metaTitle: "Cara OFFSET di AutoCAD (O): fungsi dan opsi"
description: "Cara kerja OFFSET (O) di AutoCAD, prompt demi prompt: jarak atau Through, Erase dan Layer, satu objek dan satu sisi setiap kali. Coba gratis di browser."
figure: "Sebuah persegi panjang di-offset 6 ke dalam dan sebuah lingkaran di-offset 6 ke luar, masing-masing diklik, lalu sisinya."
sourceHash: "b495af1e1410"
---

OFFSET (salin sejajar) menggambar salinan objek yang sejajar dengannya, pada jarak yang Anda ketik atau melalui titik yang Anda klik: garis menghasilkan garis sejajar, lingkaran atau busur menghasilkan yang sepusat, polyline menghasilkan garis luar di dalam atau di luarnya, elips atau spline menghasilkan spline yang mengikutinya. Seperti di AutoCAD, perintah ini menangani satu objek setiap kali: Anda memberikan jarak sekali, lalu mengklik objek dan sisi tempat salinannya, sebanyak yang Anda mau. Enter mengakhirinya.

## Options

### Through

Alih-alih jarak, setiap salinan melalui titik yang Anda klik atau ketik. Ini default prompt pertama, jadi Enter di sana memilihnya sampai sebuah jarak diberikan; sejak itu Enter mengulang jarak terakhir, di gambar itu.

### Erase

Menanyakan apakah setiap objek sumber dihapus setelah di-offset, <Keyword id="Yes" /> atau <Keyword id="No" /> (default). Dengan <Keyword id="Yes" />, salinan menggantikan objeknya. Pilihan ini dipertahankan selama sesi, dan OFFSET berikutnya menyebutkannya di baris pertamanya.

### Layer

Menanyakan ke mana salinan ditempatkan: di layer <Keyword id="Current" />, atau di layer objek <Keyword id="Source" /> (default). Juga dipertahankan selama sesi.

### Exit

Mengakhiri perintah, seperti Enter pada prompt objek.

### Multiple

Pada prompt sisi: terus meng-offset objek yang sama tanpa mengkliknya lagi, setiap salinan sejauh satu jarak lagi dari yang sebelumnya, sampai Enter atau <Keyword id="Exit" />.

### Undo

Membatalkan salinan terakhir, dari objek mana pun asalnya, dan meminta objek lagi. Jika tidak ada lagi salinan yang bisa dibatalkan, perintah ini menyatakannya.

## Missing

OFFSETGAPTYPE 1 dan 2: sudut polyline yang di-offset selalu ditutup seperti dengan 0, segmen-segmennya diperpanjang hingga bertemu. Hasil offset spline atau elips berada dalam toleransi AutoCAD, tetapi knot-nya jatuh di tempat MellowCAD menaruhnya, bukan di tempat AutoCAD. Through pada spline menampilkan X dan Y di keterangan alatnya, bukan jaraknya.

## Questions

### Apa singkatan perintah OFFSET di AutoCAD?

`O`, lalu Enter atau Space. Nama lengkapnya juga bisa, dan `_OFFSET` di AutoCAD bahasa apa pun.

### Kenapa objek tidak bisa di-offset?

OFFSET meng-offset garis, busur, lingkaran, polyline 2D, elips dan spline. Perintah ini menolak teks, teks multibaris, referensi blok, dimensi dan arsiran dengan <Message id="cannotOffsetObject" />, begitu pula jika jaraknya akan menyusutkan lingkaran, busur atau polyline hingga habis. Objek di layer terkunci tidak dapat diklik, dan polyline 3D dilewati.

### Cara offset garis yang sama beberapa kali?

Klik garisnya, lalu ketik huruf <Keyword id="Multiple" /> pada prompt sisi: setiap klik di sisi itu membuat satu salinan lagi, masing-masing satu jarak lebih jauh dari yang sebelumnya. Atau pertahankan default dan klik salinan terbaru setiap kali.

### Cara menaruh hasil offset di layer aktif?

Pilih <Keyword id="Layer" /> pada prompt pertama, lalu <Keyword id="Current" />. Sejak itu setiap salinan ditempatkan di layer yang aktif, sampai Anda memilih <Keyword id="Source" /> lagi.
