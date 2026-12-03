---
title: "Latihan AutoCAD 2D: paking"
metaTitle: "Latihan AutoCAD 2D untuk pemula: paking"
description: "Gambar paking di AutoCAD: pelat bersudut bulat, lubang tengah, empat lubang yang disalin dari satu, garis sumbu dan dimensi, langkah demi langkah. Gratis."
figure: "Paking 120 kali 80, lengkap dengan dimensinya."
sourceHash: "dc5c0e2b45b8"
---

Gambar paking ini, dalam milimeter: pelat 120 kali 80 dengan sudut-sudutnya dibulatkan berjari-jari 10, lubang tengah berdiameter 40 dan empat lubang berdiameter 10 yang pusatnya 12 dari tepi, beserta garis sumbu lubang tengah dan dimensinya. Semuanya diketik: titik pertama sebuah perintah adalah tempat yang Anda ketik, dan setiap titik sesudahnya diukur dari titik terakhir. Garis gambar, garis sumbu dan dimensi masing-masing diletakkan di layer tersendiri.

## Steps

### Gambar garis luar [#outline]

Jadikan “Garis gambar” layer aktif di kontrol Layer. <Command id="RECTANG" /> menggambar pelat sekaligus: pilih <Keyword command="RECTANG" id="Fillet" /> dan ketik jari-jarinya, `10`, lalu sudut pertama, `0,0`, dan sudut lainnya, `120,80`, diukur dari sudut pertama.

### Gambar lubang tengah [#bore]

<Command id="CIRCLE" /> di tengah pelat, `60,40`: pilih <Keyword command="CIRCLE" id="Diameter" /> dan ketik `40`.

### Salin lubang-lubangnya [#holes]

Gambar satu lubang, lingkaran di `12,12` dengan <Keyword command="CIRCLE" id="Diameter" /> `10`, lalu salin dengan <Command id="COPY" />: pilih lingkaran, tekan Enter, ambil pusatnya, `12,12`, sebagai titik dasar, dan ketik letak setiap salinan dari titik itu: `96,0`, lalu `96,56`, lalu `0,56`. Enter mengakhiri penyalinan.

### Gambar garis sumbu [#centreLines]

Jadikan “Garis sumbu” layer aktif. Dua garis dengan <Command id="LINE" /> bersilangan di pusat lubang tengah dan menjorok 6 melewati tepinya: dari `60,14`, `0,52` ke atas; dari `34,40`, `52,0` mendatar. Enter mengakhiri masing-masing.

### Beri dimensi [#dimensions]

Jadikan “Dimensi” layer aktif. <Command id="DIMLINEAR" /> meminta dua titik, lalu letak garis ukurnya: panjang dari `0,10` sampai `120,0` dari titik itu, diletakkan di bawah; tinggi di sebelah kanan; jarak antarlubang, 96 dan 56. Titik yang diketik pada prompt-nya tidak menyentuh objek apa pun, sehingga setiap dimensi ini dibuat tidak asosiatif, dan baris perintah memberitahukannya. <Command id="DIMDIAMETER" /> memilih lingkaran dan meletakkan diameternya: diameter lubang tengah, lalu diameter satu lubang.
