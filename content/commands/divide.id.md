---
title: "Perintah DIVIDE di AutoCAD"
metaTitle: "Cara membagi garis di AutoCAD: DIVIDE (DIV)"
description: "DIVIDE (DIV) meletakkan titik atau blok di bagian sama panjang garis, lingkaran, busur, atau polyline, dan kenapa titiknya tak tampak. Coba gratis di browser."
figure: "PDMODE 3 agar titik tampil sebagai silang, lalu garis dibagi 5 dan lingkaran dibagi 6, yang dimulai dari titik 0°-nya."
sourceHash: "6f3c52078466"
---

DIVIDE menandai objek menjadi bagian-bagian yang sama panjang. Pilih satu garis, busur, lingkaran, elips, busur elips, polyline, polyline 3D, atau spline, dengan memilihnya atau mengetik titik padanya, lalu tentukan jumlah segmen, dari 2 sampai 32767: DIVIDE meletakkan objek titik di setiap pembagian lalu selesai. Perintah ini tidak memotong objek, yang tetap utuh. Objek terbuka yang dibagi 5 mendapat 4 titik, dari titik awalnya; objek tertutup mendapat 5, termasuk titik awalnya: lingkaran dari titik 0°-nya, berlawanan arah jarum jam, polyline tertutup dari verteks pertamanya. Titik-titik terletak pada objek, pada ketinggiannya, di layer aktif dengan warna, jenis garis, dan tebal garis yang aktif.

Titik digambar sesuai gaya titik gambar, dan default-nya adalah titik kecil yang tersembunyi di bawah garis: atur bentuk yang terlihat dengan <Command id="PTYPE" />, atau PDMODE, lebih dulu. Seluruh pembagian adalah satu langkah yang dibatalkan oleh <Command id="U" />, dan titik-titiknya menjadi set seleksi Previous, siap dihapus atau dipindahkan. Objek lain, seperti teks atau referensi blok, memunculkan <Message id="cannotDivideObject" />, dan perintah selesai. Daftar tarik-turun Titik pada alat Gambar juga menjalankan DIVIDE.

## Options

### Block

Sebagai ganti titik, referensi dari blok yang sudah ada di gambar: tentukan namanya, lalu apakah setiap referensi disejajarkan dengan objek, <Keyword id="Yes" /> (default) atau <Keyword id="No" />, lalu jumlah segmen. Jika disejajarkan, setiap referensi berputar mengikuti objek di tempatnya, searah garis atau menyinggung busur; jika tidak, semuanya tetap mengikuti sumbu X UCS. Nama yang tidak memiliki blok ditolak, dan namanya diminta lagi. Atribut variabel blok diabaikan, seperti di AutoCAD.

## Missing

Heliks, yang belum dapat digambar MellowCAD. Blok sepanjang objek yang tidak terletak pada bidang UCS diletakkan pada bidang UCS, sedangkan bantuan AutoCAD meletakkannya pada bidang objek itu sendiri. Titik pada lingkaran selalu dimulai searah sumbu X UCS, sedangkan AutoCAD memulainya pada sudut snap, SNAPANG, yang tidak dimiliki MellowCAD.

## Questions

### Apa singkatan perintah DIVIDE di AutoCAD?

`DIV`, lalu Enter atau Space. Nama lengkapnya juga bisa, dan `_DIVIDE` di AutoCAD bahasa apa pun.

### Kenapa perintah DIVIDE tidak bisa?

Kemungkinan besar perintahnya berhasil: titiknya ada, tetapi digambar sebagai titik kecil pada garis. Buka <Command id="PTYPE" /> (`DDPTYPE`) dan pilih silang atau lingkaran, atau ketik PDMODE dan `3`: semua titik dalam gambar langsung berubah. Untuk memilihnya, gunakan snap objek Node, `NOD`.

### Cara membagi garis menjadi beberapa bagian sama panjang?

Jalankan DIVIDE, pilih garisnya, dan ketik jumlah bagian, `5` untuk lima. Empat titik di antara bagian-bagian itu adalah tempat snap: snap objek Node menemukannya.

### Cara membagi lingkaran menjadi beberapa bagian sama besar?

Dengan cara yang sama: pilih lingkaran dan ketik jumlah bagian. Objek tertutup mendapat titik sebanyak jumlah bagiannya, jadi 6 memberi enam titik, yang pertama di titik 0° lingkaran, lalu berlawanan arah jarum jam.

### Cara memotong garis menjadi beberapa potongan terpisah?

DIVIDE hanya menandai tempatnya. Untuk memotong garis di sana, gunakan <Command id="BREAK" />, atau <Command id="BREAKATPOINT" /> di setiap titik, dengan snap Node ke titik itu.
