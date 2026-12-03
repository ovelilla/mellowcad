---
title: "Perintah REDO di AutoCAD"
metaTitle: "Perintah REDO di AutoCAD: Ctrl+Y dan MREDO"
description: "Perintah REDO mengembalikan yang dibatalkan U atau UNDO terakhir, tepat sesudahnya; MREDO dan Ctrl+Y mengulangi langkah demi langkah. Coba gratis di browser."
figure: "Sebuah lubang digambar pada pelat, dibatalkan dengan U dan dikembalikan dengan REDO."
sourceHash: "6017450979c2"
---

Perintah REDO membalik <Command id="U" /> atau <Command id="UNDO" /> terakhir: yang dibatalkannya digambar lagi, seluruhnya, sehingga setelah UNDO lima perintah, REDO mengembalikan kelimanya. Perintah ini menulis nama-nama perintah itu, lalu <Message id="everythingRedone" /> setelah tidak ada lagi yang bisa diulangi. Perintah ini tidak menanyakan apa pun dan tidak punya opsi.

Perintah ini hanya bekerja tepat setelah undo. Di tempat lain perintah ini menampilkan <Message id="redoMustFollowUndo" />, dan setelah perintah lain dijalankan, bahkan yang tidak mengubah apa pun seperti LIST atau ZOOM, <Message id="nothingToRedo" />. Jika undo dimatikan dengan Control None dari UNDO, REDO menyatakan bahwa perintah itu dinonaktifkan.

<Command id="MREDO" /> mengulangi langkah demi langkah: perintah ini menanyakan jumlah tindakan, atau <Keyword command="MREDO" id="All" /> atau <Keyword command="MREDO" id="Last" />, dan mengulangi sejumlah itu dari langkah-langkah yang dibatalkan, apa pun U, UNDO dan REDO yang dijalankan sejak itu; Last adalah seluruh undo terakhir, satu kali (<Message id="alreadyRedone" />). Ctrl+Y dan Ulangi pada menu pintasan menjalankan MREDO dengan 1, dan membatalkan perintah yang sedang berjalan.

## Missing

Ctrl+Shift+Z juga mengulangi, tanpa pesan, meskipun AutoCAD tidak memberi tombol itu fungsi apa pun.

## Questions

### Apa shortcut REDO di AutoCAD?

Ctrl+Y, yang mengulangi satu langkah (MREDO 1). REDO sendiri tidak punya singkatan: ketik `REDO`, atau `_REDO` di AutoCAD bahasa apa pun.

### Kenapa REDO tidak bisa digunakan?

REDO hanya membalik U atau UNDO tepat sebelumnya. Setelah perintah lain apa pun tidak ada lagi yang bisa diulangi, meskipun perintah itu tidak mengubah apa-apa: lakukan undo, lalu langsung redo.

### Apa perbedaan REDO dan MREDO?

REDO mengembalikan seluruh undo terakhir, dan hanya tepat sesudahnya. <Command id="MREDO" /> mengulangi sejumlah langkah yang dibatalkan, satu per satu, atau semuanya, dan tetap bekerja setelah REDO.

### Cara mengulang perintah terakhir di AutoCAD?

Tekan Enter atau Space pada prompt Command: perintah terakhir dimulai lagi. REDO tidak mengulang perintah; REDO membalik undo.
