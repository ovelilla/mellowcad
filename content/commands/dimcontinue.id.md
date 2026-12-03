---
title: "Perintah DIMCONTINUE di AutoCAD"
metaTitle: "DIMCONTINUE (DCO): dimensi lanjutan di AutoCAD"
description: "Cara DIMCONTINUE (DCO) merangkai dimensi ujung ke ujung dari yang terakhir, prompt demi prompt: titik asal berikutnya, Select, dan Undo. Coba gratis di browser."
figure: "Profil bertingkat diberi dimensi 30, lalu dilanjutkan 40 dan 30 pada garis yang sama: dua titik asal, lalu Enter dua kali."
sourceHash: "11fa474694fd"
---

DIMCONTINUE membuat rantai dimensi yang bersambung ujung ke ujung: masing-masing dimulai dari garis bantu kedua dimensi sebelumnya dan mengukur ke titik berikutnya yang Anda tentukan, pada garis ukur yang sama. Perintah ini melanjutkan dimensi linear atau miring terakhir yang dibuat sejak gambar dibuka, sehingga biasanya dipakai setelah <Command id="DIMLINEAR" /> atau <Command id="DIMALIGNED" />; jika tidak ada, perintah menanyakan dimensi mana yang dilanjutkan. Baris perintah menyebutkan setiap hasil ukur saat dibuat. Enter pada prompt titik asal memilih <Keyword id="Select" />, dan Enter di sana mengakhiri perintah, seperti Esc.

Seperti di AutoCAD, setiap dimensi baru mengukur searah dimensi dasarnya, dan mengambil gaya dimensi serta layer dimensi dasar, dengan warna, jenis garis, dan tebal garis yang aktif.

## Options

### Select

Meminta dimensi yang akan dilanjutkan: pilih dimensi linear atau miring, di dekat garis bantu tempat rantai berlanjut. Titik yang diketik di sana juga memilih. Dimensi jari-jari atau diameter ditolak dengan <Message id="associativeDimensionRequired" />, dan pertanyaannya diulang.

### Undo

Membatalkan dimensi terakhir dalam rantai dan melanjutkan dari dimensi sebelumnya, sebanyak dimensi yang ada. Setelah tidak ada yang tersisa, jawabannya <Message id="commandCompletelyUndone" /> dan prompt tetap ada.

## Missing

Dimensi tidak asosiatif: rantai tidak mengikuti objek yang diukurnya. Dimensi sudut tidak dapat dilanjutkan: AutoCAD melanjutkan dimensi sudut yang dibuat terakhir atau yang dipilih; di sini, jika dibuat terakhir, perintah meminta sebuah dimensi, dan jika dipilih, dimensi itu ditolak seperti dimensi jari-jari. Dimensi ordinat belum ada.

## Questions

### Apa singkatan perintah DIMCONTINUE di AutoCAD?

`DCO`, lalu Enter atau Space. Nama lengkapnya juga bisa, dan `_DIMCONTINUE` di AutoCAD bahasa apa pun.

### Apa perbedaan DIMCONTINUE dan DIMBASELINE?

DIMCONTINUE menyambung dimensi ujung ke ujung pada satu garis, masing-masing dari tempat dimensi sebelumnya berakhir. <Command id="DIMBASELINE" /> mengukur semuanya dari garis bantu yang sama, masing-masing pada garis yang lebih jauh.

### Cara melanjutkan dari dimensi yang bukan terakhir?

Tekan Enter pada prompt pertama, atau pilih <Keyword id="Select" />, lalu pilih dimensi di dekat garis bantu tempat rantai berlanjut: rantainya bertambah dari sana.

### Kenapa DIMCONTINUE meminta memilih dimensi?

Tidak ada dimensi yang dapat dilanjutkan: belum ada dimensi linear atau miring yang dibuat sejak gambar dibuka, seperti di AutoCAD setelah membuka gambar, atau dimensi terakhir yang dibuat adalah dimensi sudut. Pilih dimensi yang akan dilanjutkan.
