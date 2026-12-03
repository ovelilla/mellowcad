---
title: "Perintah PAN di AutoCAD"
metaTitle: "Perintah PAN di AutoCAD (P): menggeser tampilan"
description: "Cara kerja PAN (P) di AutoCAD: geser tampilan dengan kursor tangan atau roda mouse, -PAN dengan dua titik, dan PAN di dalam perintah lain. Coba gratis."
figure: "PAN diseret ke kanan dan ke bawah, lalu Enter: pelat bergeser dalam tampilan, koordinatnya tidak berubah."
sourceHash: "0ca3050831f3"
---

PAN menggeser tampilan; tidak ada yang bergerak di gambar. Perintah ini dimulai dengan <Message id="panExit" /> dan tidak menanyakan apa pun lagi: kursor menjadi tangan, dan menyeret dengan tombol kiri menggeser tampilan bersamanya, sesering yang Anda mau, sampai Enter atau Esc mengakhirinya. Tanpa PAN, menyeret dengan tombol roda mouse menggeser tampilan kapan saja, bahkan di tengah perintah. Setiap PAN adalah satu langkah undo, digabung dengan ZOOM dan PAN di sekitarnya, jadi <Command id="U" /> mengembalikan tampilan. Jika diketik dengan apostrof, `'PAN` atau `'P`, perintah ini bekerja di dalam perintah lain, yang berlanjut setelahnya.

<Command id="-PAN" /> menggeser dengan dua titik: titik dasar dan titik kedua, tampilan bergeser sejauh jarak di antara keduanya; atau dengan perpindahan yang diketik pada prompt pertama, seperti `50,0`, dan Enter pada prompt kedua. Perintah ini juga transparan, dan merupakan langkah undo tersendiri.

## Missing

Menu pintasan yang ditampilkan AutoCAD saat klik kanan selama menggeser, dengan Exit, Pan, Zoom, 3D Orbit, Zoom Window, Zoom Original dan Zoom Extents.

## Questions

### Apa singkatan perintah PAN di AutoCAD?

`P`, lalu Enter atau Space. Atau tanpa perintah sama sekali: tahan roda mouse dan seret. Nama lengkapnya juga bisa, dan `_PAN` di AutoCAD bahasa apa pun.

### Cara pan dengan mouse di AutoCAD?

Tahan tombol roda dan seret: tampilan mengikuti kursor. Putar roda untuk zoom in dan zoom out di sekitar kursor. Pada trackpad, jalankan PAN dan seret dengan tombol kiri.

### Cara pan saat sedang menggambar?

Seret dengan tombol roda, atau ketik `'P` pada prompt perintah: perintah menunggu selama Anda menggeser, lalu bertanya lagi dari tempatnya terhenti.

### Cara pan dengan jarak yang tepat?

Gunakan <Command id="-PAN" />: ketik perpindahannya, seperti `100,0`, lalu tekan Enter pada titik kedua. Tampilan bergeser 100 unit sepanjang X.
