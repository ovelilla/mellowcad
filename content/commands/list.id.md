---
title: "Perintah LIST di AutoCAD"
metaTitle: "Perintah LIST di AutoCAD (LI): properti objek"
description: "Cara kerja LIST (LI, LS) di AutoCAD: pilih objek dan baca jenis, layer, warna, titik, panjang dan luas masing-masing di baris perintah. Coba gratis di browser."
figure: "LIST pada lubang sebuah pelat: layer lingkaran, titik pusat, jari-jari, keliling dan luasnya."
sourceHash: "d0b3730b0833"
---

LIST menuliskan laporan setiap objek yang Anda pilih di baris perintah, dengan kolom dan kata-kata AutoCAD 2027. Setiap laporan dimulai dengan jenis objek, layer dan ruangnya, lalu warna, jenis garis, tebal garis dan ketebalannya jika bukan ByLayer atau nol, lalu apa yang dimiliki jenis itu: ujung-ujung garis, panjang, sudut dan delta; titik pusat, jari-jari, keliling dan luas lingkaran; sudut dan panjang busur; verteks, lebar, luas dan panjang polyline; titik kontrol dan titik fit spline; gaya, tinggi dan justifikasi teks; jenis, titik dan gaya dimensi; pola, skala dan luas arsiran; nama, titik sisip, skala dan atribut referensi blok; baris dan item array; luas, keliling dan kotak pembatas region.

Titik dinyatakan dalam UCS aktif, panjang dengan presisi gambar dan sudut dengan AUPREC. Objek yang dipilih sebelum LIST langsung ditampilkan, tanpa prompt, dan Enter tanpa memilih apa pun mengakhirinya tanpa pesan. Semua baris muncul sekaligus: jendela teks AutoCAD berhenti pada `Press ENTER to continue:` setiap satu layar penuh, sedangkan riwayat di sini bergulir. Tidak ada baris `Handle`: objek di sini tidak memiliki handle.

## Missing

Luas polyline curve-fit yang terbuka: di sini luasnya adalah luas kurva yang ditutup oleh tali busurnya, dan luas menurut AutoCAD lebih besar. Panjang spline di sini eksak, sedangkan panjang menurut AutoCAD adalah pendekatan yang dekat. DIMANGULAR yang dibuat dari dua garis ditampilkan dengan tiga titiknya, dan tidak ada dimensi yang pernah `associative: yes`. Arsiran yang dibuat di UCS yang diputar ditampilkan dengan sudut dan titik asal yang dimilikinya di WCS, bukan yang diberikan di UCS itu. Jeda dan jendela teks AutoCAD. Yang tidak dimiliki objek di sini: ByBlock, tebal garis Default, transparansi, grup, plot style, material dan arah alur teks leader.

## Questions

### Apa singkatan perintah LIST di AutoCAD?

`LI` atau `LS`, lalu Enter atau Space. Nama lengkapnya juga bisa, dan `_LIST` di AutoCAD bahasa apa pun.

### Perintah LIST digunakan untuk apa?

Untuk menampilkan semua yang dikatakan LIST AutoCAD tentang objek: jenis, layer, ruang dan properti yang bukan ByLayer, lalu geometrinya, setiap titik dan panjang sebagai angka. Pilih beberapa objek dan masing-masing mendapat laporannya.

### Cara mengetahui panjang atau luas objek di AutoCAD?

Gunakan LIST pada objek itu: panjang garis, keliling dan luas lingkaran, panjang atau keliling dan luas polyline. Untuk menjumlahkan beberapa luas, gunakan <Command id="AREA" />.

### Cara melihat koordinat ujung-ujung garis?

Gunakan LIST pada garis itu: `from point` dan `to point`, dalam UCS aktif. Untuk satu titik, <Command id="ID" /> dengan snap objek.

### Apa perbedaan LIST dan PROPERTIES?

LIST menuliskan laporan yang Anda baca dan salin dari riwayat. <Command id="PROPERTIES" /> menampilkan nilai yang sama di sebuah palet, tempat Anda dapat mengubahnya.
