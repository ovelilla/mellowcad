---
title: "Perintah UNDO di AutoCAD"
metaTitle: "Perintah UNDO di AutoCAD: Mark, Back, U, Ctrl+Z"
description: "Perintah UNDO membatalkan perintah: sejumlah langkah, Mark dan Back, BEgin dan End, Control, dan bedanya dengan U dan Ctrl+Z. Coba gratis di browser."
before: "Pelat dengan dua lubang dan satu garis melintang, digambar dengan empat perintah: RECTANG, CIRCLE dua kali dan LINE."
figure: "UNDO 2: dua perintah terakhir dibatalkan, garis dan lubang kedua, dan pelat tetap memiliki lubang pertamanya."
sourceHash: "4be486fddde0"
---

Perintah UNDO membatalkan perintah. Satu langkah adalah satu perintah utuh: semua yang digambar oleh satu LINE hilang sekaligus, berapa pun segmennya, begitu pula apa pun yang diatur oleh suatu perintah, seperti LTSCALE. UNDO menuliskan pengaturan aktifnya, lalu meminta jumlah operasi yang dibatalkan atau sebuah opsi; Enter membatalkan satu. Ia menuliskan nama perintah yang dibatalkan dalam satu baris, `CIRCLE LINE`, dan <Message id="everythingUndone" /> jika semuanya habis; sesudah itu, <Message id="nothingToUndo" />. Perintah yang tidak mengubah apa pun, seperti ID atau LIST, juga satu langkah, begitu pula apa yang dilakukan ZOOM dan PAN pada tampilan.

<Command id="U" /> adalah bentuk singkatnya: mundur satu langkah, tanpa pertanyaan. Ctrl+Z pada prompt Command menjalankan U; di dalam perintah, Ctrl+Z adalah Undo milik perintah itu, seperti yang diketik makro AutoCAD: LINE membatalkan segmen terakhirnya dan berlanjut. <Command id="REDO" />, tepat sesudahnya, mengembalikan apa yang dibatalkan U atau UNDO terakhir.

## Options

### Auto

Menanyakan <Keyword id="ON" /> atau <Keyword id="OFF" />, dengan menawarkan pengaturan aktif, yang lalu ditampilkan di baris pengaturan. Di AutoCAD opsi ini menjadikan perintah-perintah yang dijalankan satu item menu sebagai satu langkah; di sini tidak ada menu yang menjalankan lebih dari satu perintah, sehingga opsi ini tidak menggabungkan apa pun.

### Control

Menanyakan seberapa banyak undo yang disimpan, <Keyword id="All" /> secara default. <Keyword id="None" /> membuang setiap langkah yang disimpan dan mematikan undo: U lalu menampilkan <Message id="uDisabled" />, dan UNDO langsung menanyakan Control. <Keyword id="One" /> hanya menyimpan langkah terakhir, dan UNDO lalu menanyakan 1 atau Control. All menghidupkan kembali undo penuh. <Keyword id="Combine" /> menentukan apakah ZOOM dan PAN berturut-turut menjadi satu langkah, dan <Keyword id="Layer" /> apakah pengeditan berturut-turut di Pengelola properti layer menjadi satu langkah, keduanya Yes secara default. Pengaturan ini milik gambar, dan tidak disimpan bersamanya: gambar baru atau yang dibuka dimulai dengan All, Combine Yes dan Layer Yes.

### BEgin

Memulai sebuah grup: perintah-perintah yang dijalankan sampai <Keyword id="End" /> menjadi satu langkah, yang dibatalkan U secara utuh dan diberi nama `GROUP`. Selama grup terbuka, U, sebuah angka dan Back berhenti di awal grup. BEgin saat grup terbuka menutup grup itu terlebih dahulu.

### End

Menutup grup yang dibuka BEgin.

### Mark

Meninggalkan tanda di antara langkah-langkah. Back, U dan sebuah angka berhenti di tanda itu, dengan <Message id="markEncountered" />.

### Back

Membatalkan setiap langkah sampai tanda terakhir, beserta tandanya. Jika tidak ada tanda, ia menanyakan apakah semuanya dibatalkan, Yes secara default.

## Missing

Auto tidak menggabungkan apa pun, karena di sini tidak ada menu yang menjalankan lebih dari satu perintah. Combine dan Layer bertahan selama sesi browser, sedangkan AutoCAD menyimpannya dari satu sesi ke sesi berikutnya. Ctrl+Shift+Z juga melakukan redo, tanpa pesan, padahal AutoCAD tidak memasangkan apa pun padanya.

## Questions

### Apa singkatan perintah UNDO di AutoCAD?

Ctrl+Z, atau `U` lalu Enter: mundur satu langkah. UNDO tidak memiliki singkatan; ketik lengkap untuk sejumlah langkah atau opsinya, atau `_UNDO` di AutoCAD bahasa apa pun.

### Apa perbedaan U dan UNDO?

<Command id="U" /> membatalkan perintah terakhir dan tidak bertanya apa pun. UNDO menanyakan berapa banyak yang dibatalkan, dan memiliki Mark dan Back untuk kembali ke titik yang Anda tandai, BEgin dan End untuk menjadikan beberapa perintah satu langkah, serta Control untuk membatasi undo atau mematikannya.

### Cara membatalkan beberapa perintah sekaligus?

Ketik `UNDO` dan jumlah perintahnya, misalnya `5`. Atau pilih <Keyword id="Mark" /> sebelum serangkaian perintah yang mungkin ingin Anda buang, dan <Keyword id="Back" /> untuk kembali ke tanda itu.

### Kenapa perintah UNDO tidak bisa?

Undo dimatikan dengan Control <Keyword id="None" />: U menyatakannya, dan UNDO menanyakan Control. Jawab <Keyword id="All" /> untuk menghidupkannya kembali. Langkah-langkah sebelum itu sudah hilang.

### Cara mengembalikan yang sudah dibatalkan?

<Command id="REDO" /> tepat setelah U atau UNDO mengembalikan semuanya. Ctrl+Y melakukan redo satu langkah demi satu langkah.
