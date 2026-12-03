---
title: "Perintah PLAN di AutoCAD"
metaTitle: "Perintah PLAN di AutoCAD: tampilan denah UCS"
description: "Perintah PLAN di AutoCAD melihat tegak lurus ke UCS aktif, UCS tersimpan atau World: Current ucs, Ucs, World, dan cara kembali ke denah. Coba gratis di browser."
figure: "Blok berundak dilihat dari barat daya dengan UCS diputar 30 derajat terhadap Z: PLAN dan Enter melihat tegak lurus ke UCS itu, sumbu X-nya ke kanan, sehingga blok tampak terputar."
sourceHash: "50d157803309"
---

Perintah PLAN melihat tegak lurus ke bidang XY sebuah UCS, dengan sumbu X-nya mengarah ke kanan: tampilan denah, seperti saat Anda menggambar. Perintah ini menanyakan UCS mana — UCS aktif, UCS yang tersimpan, atau UCS World — dan Enter memilih UCS aktif. Lalu seluruh gambar dimuat ke layar dan perintah menampilkan <Message id="regeneratingModel" />.

Tidak ada objek dalam gambar yang berpindah, dan UCS tetap seperti semula: PLAN hanya memutar tampilan. Perintah ini adalah satu langkah undo, sehingga <Command id="U" /> mengembalikan tampilan, dan <Command id="ZOOM" /> <Keyword command="ZOOM" id="Previous" /> kembali ke tampilan sebelumnya. Inilah cara kembali ke denah setelah <Command id="3DORBIT" /> atau tampilan isometrik dari <Command id="VIEW" />. 3D di MellowCAD hanya berupa solid, dan masih parsial.

## Options

### Current ucs

Denah UCS aktif, default-nya. Setelah <Command id="UCS" /> memutar UCS 30 derajat terhadap Z, gambar tampak terputar 30 derajat searah jarum jam, sehingga sumbu X UCS mengarah ke kanan; setelah UCS pada sisi yang miring, tampilan menghadap tegak lurus ke sisi itu.

### Ucs

Denah sebuah UCS yang disimpan dengan opsi <Keyword command="UCS" id="NAmed" /> dari <Command id="UCS" />, yang Anda ketik namanya. Untuk nama yang tidak tersimpan, perintah ini menyatakan tidak dapat menemukan UCS itu dan bertanya lagi; <Keyword id="?" /> menampilkan daftar UCS yang tersimpan, seperti pada UCS, lalu juga bertanya lagi. UCS aktif tidak berubah.

### World

Denah sistem koordinat World: gambar seperti pada awalnya, X ke kanan dan Y ke atas, apa pun UCS aktifnya, yang tetap seperti semula.

## Missing

Jika belum ada yang digambar, PLAN mempertahankan zoom seperti sebelumnya, sedangkan AutoCAD memuat batas gambar (limits) ke layar.

## Questions

### Cara kembali ke tampilan denah di AutoCAD?

Ketik `PLAN` lalu tekan Enter dua kali: Enter kedua memilih <Keyword id="Current ucs" />. Jika UCS terputar dan Anda ingin denah World, pilih <Keyword id="World" />.

### Perintah apa untuk melihat denah UCS di AutoCAD?

PLAN dengan <Keyword id="Current ucs" />: perintah ini melihat ke bawah, ke UCS aktif, dengan sumbu X-nya ke kanan. Putar UCS terlebih dahulu dengan <Command id="UCS" />, lalu jalankan PLAN dan tekan Enter dua kali, dan Anda menggambar pada denah yang terputar seolah-olah lurus.

### Kenapa gambar terputar di tampilan denah?

Tampilan itu adalah denah sebuah UCS yang terputar. Jalankan PLAN dan pilih <Keyword id="World" /> untuk melihat gambar dengan sumbu X World ke kanan lagi; <Command id="UCS" /> lalu Enter juga mengembalikan UCS ke World.

### Apakah perintah PLAN mengubah UCS?

Tidak. Perintah ini hanya memutar tampilan; UCS tetap seperti semula. Yang ikut memutar UCS adalah tampilan ortografis dari <Command id="VIEW" />.
