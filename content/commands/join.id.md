---
title: "Perintah JOIN di AutoCAD"
metaTitle: "Cara JOIN di AutoCAD (J): garis jadi polyline"
description: "Cara kerja JOIN (J): garis dan busur yang bertemu menjadi polyline, garis segaris menjadi satu, busur menjadi lingkaran, kurva menjadi spline. Coba gratis."
figure: "Tiga garis disambung menjadi satu polyline, yang lalu diikuti utuh oleh OFFSET dengan satu klik."
sourceHash: "c4f26ede4174"
---

JOIN membuat satu objek dari beberapa objek. Pilih objek-objeknya, sebanyak yang Anda mau, lalu tekan Enter: garis dan busur yang bertemu ujung ke ujung menjadi satu polyline, disambungkan ke polyline di antaranya jika ada; garis-garis pada satu garis lurus menjadi satu garis, melewati celah apa pun; busur-busur dari satu lingkaran menjadi satu busur, dan jika busurnya menutup, JOIN bertanya apakah akan dijadikan lingkaran, <Keyword id="Yes" /> secara default, atau dibiarkan sebagai busur dengan <Keyword id="No" />. Busur-busur elips dari satu elips menjadi satu busur, dan spline atau busur elips di antara kurva-kurva yang bertemu menghasilkan spline. Perintah ini lalu menyebutkan apa yang dibuatnya, dan berapa objek yang tidak diikutkan. Polyline hanya tersambung melalui ujung-ujungnya, dan polyline tertutup tidak tersambung dengan apa pun. Penyambungan ini adalah satu langkah yang dibatalkan oleh Undo.

## Options

### cLose

Jika busur elips menjadi sumber, dipilih sendirian: menjadikan elipsnya utuh.

## Missing

Langkah AutoCAD sendiri ketika satu garis, busur atau polyline menjadi sumber, dipilih sendirian (`Select lines to join to source:`): di sini tidak ada yang disambungkan. Objek tertutup yang dipilih sendirian, yang membuat AutoCAD meminta objek lagi. Heliks, objek di bidang miring atau terbalik, dan garis yang tidak terletak di satu bidang, yang oleh AutoCAD disambung menjadi polyline 3D atau diratakan menjadi polyline.

## Questions

### Apa singkatan perintah JOIN di AutoCAD?

`J`, lalu Enter atau Space. Nama lengkapnya juga bisa, dan `_JOIN` di AutoCAD bahasa apa pun.

### Cara menyambung garis menjadi polyline di AutoCAD?

Jalankan JOIN, pilih garis-garisnya, dengan window jika mau, lalu tekan Enter: garis yang bertemu ujung ke ujung menjadi satu polyline.

### Kenapa JOIN tidak bisa menyambung objek?

Objek-objeknya harus bertemu tepat, ujung ke ujung dan di satu bidang: celah atau persilangan membuatnya tidak diikutkan, dan JOIN menyebutkan berapa objek yang dibuangnya. Hanya garis segaris, busur dari satu lingkaran dan busur dari satu elips yang disambung melewati celah. Polyline tertutup tidak tersambung dengan apa pun.

### Cara menyambung busur menjadi lingkaran?

Pilih busur-busur dari satu lingkaran yang menutupinya seluruhnya, lalu tekan Enter: JOIN bertanya apakah akan mengubahnya menjadi lingkaran, dan <Keyword id="Yes" />, default-nya, melakukannya.
