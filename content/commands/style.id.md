---
title: "Perintah STYLE di AutoCAD: gaya teks"
metaTitle: "Perintah STYLE (ST) di AutoCAD: gaya teks"
description: "Perintah STYLE (ST) mengatur gaya teks: buat, ganti nama, hapus, jadikan aktif, tinggi tetap, dan pengaruhnya pada TEXT dan MTEXT. Coba gratis di browser."
figure: "Pelat nama: STYLE, lalu TEXT, yang Style ?-nya menampilkan gaya gambar ini, Standard dengan Arial, dan nama pelat ditulis dengan gaya itu."
sourceHash: "dc2db204a8ac"
---

Perintah STYLE mengatur gaya teks (text style) gambar: dengan apa sebuah teks ditulis. Setiap teks, teks multibaris dan atribut memiliki gaya, dan teks baru memakai gaya aktif, Standard pada gambar baru. STYLE membuka kotak dialog Gaya teks (Text Style), seperti di AutoCAD. Pilihan yang dibuat sebelum perintah dibuang, seperti yang dilakukan kotak dialog itu, dan jika diketik dengan apostrof di dalam perintah lain, `'STYLE`, kotak dialog terbuka tanpa mengakhiri perintah tersebut, yang berlanjut setelah kotak dialog ditutup.

Kotak dialog menyebutkan gaya aktif dan menampilkan daftar gaya, semuanya atau hanya yang dipakai. Baru... meminta nama, menawarkan `style1`, `style2`… yang pertama masih kosong, dan membuat salinan gaya yang dipilih, sebagai gaya aktif. Jadikan aktif menjadikan gaya yang dipilih sebagai gaya aktif; F2 mengedit namanya, dan nama yang sudah dipakai, huruf besar atau kecil, ditolak, seperti AutoCAD menolaknya. Hapus menghapus gaya, tetapi tidak pernah Standard, gaya aktif atau gaya yang sedang dipakai. Tinggi memberi gaya ketinggian tetap, yang diterapkan dengan Terapkan: 0, default, membiarkannya bebas, sehingga <Command id="TEXT" /> menanyakannya setiap kali; jika tinggi sudah ditetapkan, TEXT tidak bertanya. Batal membuang tinggi yang belum diterapkan, dan berubah menjadi Tutup setelah ada yang berubah. Semua yang dilakukan di kotak dialog adalah satu langkah yang dibatalkan oleh <Command id="U" />. Jika ada teks yang dipilih, baris Gaya di palet Properti memberinya gaya lain, dalam satu langkah.

## Missing

Pratinjau kotak dialog. Font, gaya font dan big font, faktor lebar, sudut miring, serta efek Upside down, Backwards dan Vertical: setiap gaya digambar dengan Arial, tegak, dengan lebar 1. Gaya anotatif, dan gaya Annotative yang dimiliki gambar baru AutoCAD di samping Standard. `-STYLE`, yang menanyakan semuanya di baris perintah.

## Questions

### Apa singkatan perintah STYLE di AutoCAD?

`ST`, lalu Enter atau Space; juga `DDSTYLE`. `_STYLE` berfungsi di AutoCAD bahasa apa pun.

### Cara mengganti gaya teks di AutoCAD?

Untuk teks baru, jadikan gaya itu aktif dengan Jadikan aktif di kotak dialog yang dibuka STYLE, atau dengan opsi <Keyword command="TEXT" id="Style" /> dari <Command id="TEXT" />. Untuk teks yang sudah ditulis, pilih teksnya dan pilih gaya di baris Gaya pada palet Properti. Daftar Gaya teks di ribbon (Anotasi › Teks, dan panel geser Beranda › Anotasi) melakukan keduanya: jika ada teks yang dipilih, gayanya diganti; jika tidak ada yang dipilih, gaya itu dijadikan aktif.

### Cara mengganti font gaya teks?

Di AutoCAD, pada Font Name di kotak dialog Text Style. Di sini belum bisa: setiap gaya digambar dengan Arial, dan gaya hanya berbeda pada nama dan tingginya.

### Kenapa TEXT tidak menanyakan tinggi teks?

Gaya aktif memiliki tinggi sendiri. Atur tingginya ke 0 di kotak dialog Gaya teks, lalu Terapkan, dan <Command id="TEXT" /> akan menanyakan tinggi lagi, dengan menawarkan tinggi terakhir yang dipakai.
