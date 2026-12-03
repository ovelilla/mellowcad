---
title: "Perintah DIMSPACE di AutoCAD"
metaTitle: "DIMSPACE di AutoCAD: merapikan jarak dimensi"
description: "Cara perintah DIMSPACE meratakan jarak antardimensi atau menyejajarkannya dengan 0, dan jarak Auto dari tinggi teks. Coba gratis di browser."
before: "Sisi atas sebuah pelat diberi rantai tiga dimensi, masing-masing diletakkan pada ketinggiannya sendiri, seperti saat digambar."
figure: "DIMSPACE dari dimensi pertama, dua dimensi lainnya dipilih dan jaraknya 0: rantai itu lurus dalam satu garis."
sourceHash: "7ec7c0eb9883"
---

DIMSPACE mengatur jarak antara dimensi linear dan miring yang saling sejajar. Pilih dimensi dasar, yang tetap di tempatnya, lalu dimensi yang akan diatur jaraknya; Enter mengakhiri pemilihan dan meminta jaraknya. Garis ukur setiap dimensi kemudian dipindahkan, menjauh dari dimensi dasar sesuai urutan letaknya, sejauh jarak itu dari dimensi sebelumnya. Jarak 0 meluruskan semuanya pada garis ukur dasar: rantai yang berselang-seling seperti saat digambar menjadi satu baris. Satu-satunya perubahannya adalah letak garis ukur, dalam satu langkah yang dibatalkan oleh <Command id="U" />.

Dimensi dasar dipilih, atau diketik sebagai titik, atau diambil dengan `Last`; objek yang bukan dimensi memunculkan <Message id="selectedObjectNotDimension" /> dan pertanyaannya diulang. Kumpulan objek yang dipilih sebelum perintah menjadi kumpulan yang diatur jaraknya. Dimensi yang membentuk sudut terhadap dimensi dasar dihitung tetapi dibiarkan di tempatnya, dan jarak negatif ditolak dengan <Message id="negativeSpacing" />.

## Options

### Auto

Default-nya, Enter: jarak sebesar dua kali tinggi teks gaya dimensi milik dimensi dasar, dikalikan skala keseluruhannya, sehingga susunan dimensi pas dengan teksnya sendiri.

## Missing

Dimensi sudut, yang belum diatur jaraknya oleh DIMSPACE. AutoCAD hanya memindahkan dimensi yang perlu dipindahkan; di sini setiap dimensi yang dipilih diatur ulang jaraknya.

## Questions

### Cara meluruskan dimensi di AutoCAD?

Jalankan DIMSPACE, pilih dimensi yang menjadi acuan dimensi lain, pilih dimensi lainnya, tekan Enter, dan ketik `0`: setiap garis ukur pindah ke garis ukur dasar.

### Cara membuat jarak antardimensi sama rata?

Jalankan DIMSPACE, pilih dimensi yang paling dekat dengan objek sebagai dimensi dasar, pilih sisanya, dan tekan Enter dua kali: <Keyword id="Auto" /> memberi jarak dua kali tinggi teks. Atau ketik jarak yang Anda inginkan, misalnya `8`.

### Berapa jarak default antardimensi di AutoCAD?

<Keyword id="Auto" /> pada DIMSPACE adalah dua kali tinggi teks gaya dimensi. <Command id="DIMBASELINE" /> memakai jarak bersusun gaya itu, 3.75 pada ISO-25, untuk setiap dimensi yang ditambahkannya.

### Kenapa DIMSPACE tidak memindahkan dimensi?

DIMSPACE hanya mengatur dimensi yang paralel dengan dimensi dasar: dimensi dengan sudut lain dihitung tetapi dibiarkan di tempatnya. Dimensi sudut belum diatur jaraknya.
