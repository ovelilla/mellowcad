---
title: "Perintah VSCURRENT di AutoCAD"
metaTitle: "Perintah VSCURRENT (VS) di AutoCAD: gaya visual"
description: "Perintah VSCURRENT (VS) mengatur gaya visual: 2D Wireframe, Hidden dan Conceptual, apa yang digambar masing-masing dan cara kembali. Coba gratis."
figure: "Balok dengan lubang tembus, dilihat dari arah tenggara: VSCURRENT Conceptual mewarnai sisi-sisinya dan menggambar tepinya di atasnya."
sourceHash: "d06873f62261"
---

Perintah VSCURRENT mengatur gaya visual: cara tampilan menggambar solid 3D. Perintah ini meminta gaya, dengan menawarkan gaya aktif sebagai default, dan Enter mempertahankannya. <Keyword id="2dwireframe" /> menggambar setiap tepi, termasuk yang di belakang; <Keyword id="Hidden" /> menyembunyikan apa yang tertutup sisi; <Keyword id="Conceptual" /> mewarnai sisi-sisinya, dengan bayangan. Gaya ini milik tampilan dan disimpan bersama gambar, dan setiap kali dijalankan adalah satu langkah undo. Perintah ini tidak dapat dipakai di dalam perintah lain.

Apa yang bukan solid (garis, lingkaran, region, teks) digambar seperti pada 2D Wireframe apa pun gayanya, dengan warnanya sendiri. Pada Hidden dan Conceptual, klik mengambil solid yang sisinya paling dekat dengan Anda di bawah kursor, tidak pernah solid di balik sisi yang menutupinya, dan snap objek tetap menemukan setiap tepi. Solid pada layer yang terkunci digambar dengan tepi yang lebih pudar. 3D di MellowCAD hanya berupa solid, dan masih parsial.

## Options

### 2dwireframe

Setiap tepi dari setiap solid, termasuk yang di belakang, dengan garis-garis yang menunjukkan sisi lengkungnya; default pada gambar baru. Saat kembali ke gaya ini dari gaya lain, VSCURRENT menampilkan <Message id="regeneratingModel" />.

### Hidden

Tepi setiap solid, dan garis luar sisi lengkungnya, di tempat yang tidak tertutup sisi solid mana pun, dengan warna objek: solid di belakang solid lain tertutup olehnya. Garis-garis yang menunjukkan sisi lengkung pada 2D Wireframe tidak digambar.

### Conceptual

Sisi-sisi yang menghadap Anda diwarnai dengan warna objek, menjadi biru sejuk di bagian yang membelakangi cahaya, yang mengikuti sudut pandang Anda, dan tepi seperti pada Hidden digambar di atasnya dengan satu warna, apa pun warna objeknya. Di sini dan pada Hidden, tabung atau kerucut yang dilihat dalam tampak denah hanya menampilkan lingkarannya, seperti di AutoCAD.

## Missing

Gaya-gaya lain AutoCAD (Wireframe, Realistic, Shaded, Shaded with edges, Shades of Gray, Sketchy dan X-ray), serta menyebut gaya dengan nama atau mendaftarnya dengan `?`: prompt hanya mendaftar tiga gaya yang sudah dibuat, dan menolak jawaban lain.

## Questions

### Cara mengganti gaya visual di AutoCAD?

Jalankan VSCURRENT (atau `VS`) dan pilih gayanya: <Keyword id="Hidden" /> untuk menyembunyikan tepi di belakang, <Keyword id="Conceptual" /> untuk mewarnai sisi-sisinya. Perintah ini hanya mengubah tampilan, bukan objeknya. Tanpa mengetik, pilih gaya pada label di kiri atas gambar yang menyebutkan gaya aktif.

### Cara kembali ke 2D Wireframe?

Jalankan VSCURRENT dan pilih <Keyword id="2dwireframe" />, hurufnya `2`.

### Apa perbedaan Hidden dan Conceptual?

Keduanya menyembunyikan apa yang tertutup sisi. Hidden hanya menggambar tepi, di atas latar belakang, seperti gambar garis; Conceptual juga mewarnai sisi-sisinya, dengan bayangan menurut cahaya, dan tepi yang sama di atasnya.

### Kenapa garis masih terlihat menembus solid?

Garis itu bukan bagian dari solid. Garis, lingkaran dan region digambar seperti pada 2D Wireframe di setiap gaya, sehingga garis di belakang kotak tetap terlihat. Pada <Keyword id="2dwireframe" />, tepi solid itu sendiri yang di belakang juga terlihat: pilih <Keyword id="Hidden" />.
