---
title: "Perintah FILLET di AutoCAD"
metaTitle: "Perintah FILLET (F) di AutoCAD: cara menggunakan"
description: "Cara perintah FILLET (F) membulatkan sudut, prompt demi prompt: jari-jari, dua garis, sudut-sudut polyline, jari-jari 0, dan Multiple. Coba gratis di browser."
figure: "Empat garis, lalu Radius 15 dan Multiple: dua sudut dibulatkan, dua dibiarkan tajam."
sourceHash: "f97d737f74a9"
---

FILLET (membulatkan sudut) membulatkan sudut antara dua objek dengan busur berjari-jari sesuai yang Anda tentukan, dan setiap objek di-trim atau diperpanjang sampai busur itu. Baris pertamanya menyebutkan mode dan jari-jari aktif; lalu Anda memilih objek pertama dan kedua, masing-masing di sisi yang dipertahankan, dan perintah selesai. Perintah ini menerima garis, busur, lingkaran, elips, spline, dan segmen polyline 2D. Dua garis tidak harus bertemu: keduanya diperpanjang sampai busur, seperti di AutoCAD. Dengan jari-jari 0, atau dengan menahan Shift saat memilih objek kedua, hasilnya sudut tajam.

## Options

### Undo

Membatalkan fillet, <Keyword id="Polyline" />, atau jari-jari terakhir yang diberikan dalam FILLET ini, satu per satu. Jika tidak ada lagi yang dapat dibatalkan, perintah memunculkan <Message id="commandCompletelyUndone" />

### Polyline

Meminta polyline 2D dan membulatkan setiap sudut tempat dua segmennya bertemu, dalam satu langkah, lalu menyebutkan berapa sudut yang di-fillet dan berapa yang dilewati karena sejajar atau terlalu pendek untuk jari-jarinya. Persegi panjang yang digambar dengan <Command id="RECTANG" /> adalah polyline seperti itu.

### Radius

Meminta jari-jari, yang juga ditawarkan pada prompt kedua. Jari-jari ini milik gambar (FILLETRAD): FILLET berikutnya dimulai dengan jari-jari itu, dan nilainya disimpan bersama gambar. 0 menghasilkan sudut tajam; jari-jari negatif ditolak.

### Multiple

Meminta objek pertama lagi setelah setiap fillet, sehingga Anda dapat membulatkan sudut demi sudut tanpa memulai ulang, sampai Enter.

## Missing

Trim: objek selalu di-trim atau diperpanjang sampai busur, seperti TRIMMODE 1, default AutoCAD; No trim tidak tersedia. Busur tidak mengambil skala jenis garis objek kedua, karena di sini tidak ada objek yang memiliki skala jenis garisnya sendiri. Sebelum klik, keterangan alat menampilkan prompt, bukan alasan pasangan objek tidak dapat di-fillet, dan tidak ada gembok yang menandai objek di layer yang dikunci. Beberapa pasangan elips atau spline yang jarang terjadi berakhir berbeda: spline tertutup dengan garis pada jari-jari 0, busur yang hanya menyinggung offset elips, dan pasangan semacam itu pada bidang miring.

## Questions

### Apa singkatan perintah FILLET di AutoCAD?

`F`, lalu Enter atau Space. Nama lengkapnya juga bisa, dan `_FILLET` di AutoCAD bahasa apa pun.

### Cara fillet dua garis di AutoCAD?

Pilih <Keyword id="Radius" />, ketik nilainya, lalu pilih setiap garis di sisi yang ingin dipertahankan. Garis yang tidak bertemu diperpanjang sampai busur, dan garis yang berpotongan di-trim sampai busur. Dua garis sejajar dihubungkan dengan setengah lingkaran, berapa pun jari-jarinya. Garis dan segmen polyline disambung menjadi satu polyline.

### Apa fungsi fillet dengan jari-jari 0?

Membuat sudut tajam: setiap garis di-trim atau diperpanjang sampai bertemu, dan tidak ada busur yang digambar. Untuk membuat satu sudut tajam tanpa mengubah jari-jari, tahan Shift saat memilih objek kedua.

### Kenapa FILLET tidak bisa digunakan?

Alasannya disebutkan di baris perintah. <Message id="filletRadiusTooLarge" /> berarti busur tidak muat di antara garis; <Message id="segmentsNotConsecutive" /> berarti dua segmen dari satu polyline terlalu berjauhan; teks, blok, dimensi, dan arsiran ditolak, objek pada ketinggian berbeda disebut tidak sebidang, dan objek di layer yang dikunci tidak diterima.

### Cara fillet tepi solid 3D?

Jalankan <Command id="FILLETEDGE" />: pilih <Keyword command="FILLETEDGE" id="Radius" /> jika jari-jarinya bukan yang disebutkan, pilih tepi-tepi solid, lalu tekan Enter, dan Enter lagi untuk menerima fillet. Perintah ini bekerja pada solid 3D, yang di sini masih parsial.
