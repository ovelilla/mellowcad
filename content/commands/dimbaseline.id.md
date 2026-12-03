---
title: "Perintah DIMBASELINE di AutoCAD"
metaTitle: "DIMBASELINE (DBA): dimensi bersusun di AutoCAD"
description: "Cara DIMBASELINE (DBA) menyusun dimensi dari satu garis dasar, prompt demi prompt: titik asal berikutnya, jarak, Select, dan Undo. Coba gratis di browser."
figure: "Profil bertingkat diberi dimensi 30 dari tepi kirinya, lalu 70 dan 100 dari tepi yang sama, masing-masing satu garis lebih jauh."
sourceHash: "619fc0d438e9"
---

DIMBASELINE membuat dimensi yang semuanya diukur dari satu garis bantu, yaitu garis dasar: masing-masing dari garis bantu pertama dimensi terakhir ke titik berikutnya yang Anda tentukan, dengan garis ukur satu langkah lebih jauh. Perintah ini dimulai dari dimensi linear atau miring terakhir yang dibuat sejak gambar dibuka, sehingga biasanya dipakai setelah <Command id="DIMLINEAR" /> atau <Command id="DIMALIGNED" />; jika tidak ada, perintah menanyakan dimensi mana yang menjadi awal. Baris perintah menyebutkan setiap hasil ukur saat dibuat. Enter pada prompt titik asal memilih <Keyword id="Select" />, dan Enter di sana mengakhiri perintah, seperti Esc.

Langkahnya adalah jarak bersusun gaya dimensi aktif, 3.75 pada ISO-25, dikalikan skala keseluruhan dimensi dasar. Seperti di AutoCAD, setiap dimensi baru mengukur searah dimensi dasarnya, dan mengambil gaya dimensi serta layer dimensi dasar, dengan warna, jenis garis, dan tebal garis yang aktif.

## Options

### Select

Meminta dimensi dasar: pilih dimensi linear atau miring, di dekat garis bantu yang menjadi awal pengukuran. Titik yang diketik di sana juga memilih. Dimensi jari-jari atau diameter ditolak dengan <Message id="associativeDimensionRequired" />, dan pertanyaannya diulang.

### Undo

Membatalkan dimensi terakhir yang dibuat dan melanjutkan dari dimensi sebelumnya, sebanyak dimensi yang ada. Setelah tidak ada yang tersisa, jawabannya <Message id="commandCompletelyUndone" /> dan prompt tetap ada.

## Missing

Dimensi tidak asosiatif: dimensi tidak mengikuti objek yang diukurnya. Dimensi sudut tidak dapat menjadi dasar: AutoCAD menerima dimensi sudut yang dibuat terakhir atau yang dipilih; di sini, jika dibuat terakhir, perintah meminta sebuah dimensi, dan jika dipilih, dimensi itu ditolak seperti dimensi jari-jari. Dimensi ordinat belum ada.

## Questions

### Apa singkatan perintah DIMBASELINE di AutoCAD?

`DBA`, lalu Enter atau Space. Nama lengkapnya juga bisa, dan `_DIMBASELINE` di AutoCAD bahasa apa pun.

### Cara mengubah jarak dimensi bersusun (baseline)?

Itu adalah jarak bersusun gaya dimensi: <Command id="DIMSTYLE" /> (`D`) membuka Pengelola gaya dimensi, dan pengaturannya ada di tab Garis, seperti di AutoCAD. Dimensi yang sudah dibuat tetap di tempatnya; <Command id="DIMSPACE" /> mengatur ulang jaraknya secara merata.

### Cara memulai dari dimensi lain?

Tekan Enter pada prompt pertama, atau pilih <Keyword id="Select" />, lalu pilih dimensi di dekat garis bantu yang menjadi awal pengukuran: setiap dimensi baru dimulai dari sana.

### Apa perbedaan DIMBASELINE dan DIMCONTINUE?

DIMBASELINE mengukur setiap dimensi dari garis bantu yang sama, masing-masing pada garis yang lebih jauh. <Command id="DIMCONTINUE" /> menyambungnya ujung ke ujung pada satu garis, masing-masing dari tempat dimensi sebelumnya berakhir.
