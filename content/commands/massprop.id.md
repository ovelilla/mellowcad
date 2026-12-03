---
title: "Perintah MASSPROP di AutoCAD"
metaTitle: "Perintah MASSPROP di AutoCAD: volume dan inersia"
description: "Cara kerja MASSPROP di AutoCAD: properti massa solid 3D dan region, yaitu volume, luas, centroid, momen inersia, dan file .mpr. Coba gratis di browser."
figure: "Sebuah kotak 60 kali 40 kali 25 di titik asal: MASSPROP menuliskan volume, kotak pembatas, centroid dan momennya, dan Enter menolak file."
sourceHash: "a0286a5d599e"
---

MASSPROP mengukur solid 3D dan region. Pilih objeknya dan tekan Enter: laporan ditulis di baris perintah, dengan kolom-kolom AutoCAD, lalu perintah ini bertanya apakah laporan ditulis ke file. Set yang tidak berisi keduanya menampilkan <Message id="massPropNoneSelected" />, lalu selesai.

Untuk solid, set diukur sebagai satu benda dengan densitas 1, jadi massanya sama dengan volumenya: massa, volume, kotak pembatas, centroid (titik berat), momen inersia, produk inersia dan jari-jari girasi, semuanya terhadap UCS aktif, lalu momen utama terhadap centroid beserta arahnya. Solid yang bertumpang tindih dihitung dua kali. Untuk region di bidang XY UCS: luas, keliling, kotak pembatas, centroid, momen dan produk inersia, jari-jari girasi dan momen utama; region di luar bidang itu hanya memberikan luas, keliling, kotak pembatas dan centroid. Region didahulukan, lalu solid; region di luar bidang region pertama tidak diikutkan dan dihitung jumlahnya. Angka ditulis dengan presisi gambar, yang diatur dengan <Command id="UNITS" />, dan nilainya eksak, solid diintegrasikan sisi demi sisi. MASSPROP tidak mengubah apa pun di gambar; perintah ini diketik, seperti di AutoCAD, yang ribbon-nya tidak memiliki tombol untuknya.

## Options

### Yes

Pada pertanyaan file, yang default-nya <Keyword id="No" />: menulis laporan ke file, seperti AutoCAD menulisnya, baris demi baris. Di AutoCAD sebuah kotak dialog menanyakan lokasinya; di browser, unduhan adalah kotak dialog itu, dan file-nya dinamai sesuai gambar, `.mpr`.

## Missing

Satuan setelah setiap angka pada satuan arsitektur atau teknik (`sq in`, `cu in`, `lb`), yang ditulis AutoCAD: di sini tidak ada satuan setelah angka. Memilih nama file, dan pertanyaan sebelum menimpa file. Jauh dari titik asal, AutoCAD menulis angka besar dalam bentuk eksponen dan kehilangan digit, dan digit terakhirnya bisa berbeda karena pembulatannya sendiri: angka MellowCAD eksak. Untuk solid dengan dua momen utama yang sama, pasangan arah yang dipilih oleh pembulatan AutoCAD.

## Questions

### Cara menghitung volume solid 3D di AutoCAD?

Jalankan MASSPROP, klik solidnya dan tekan Enter: Volume ada di baris kedua laporan. Kotak 60 kali 40 kali 25 dalam sesi ini memberikan 60000. Tekan Enter pada pertanyaan file untuk selesai.

### Cara mencari titik berat (centroid) sebuah bentuk?

Jadikan region dengan <Command id="REGION" />, atau solid, lalu jalankan MASSPROP dan klik objek itu: Centroid memberikan X dan Y-nya, dan Z untuk solid, dalam UCS aktif.

### Kenapa MASSPROP menyatakan tidak ada solid atau region yang dipilih?

Yang Anda klik bukan keduanya: garis, polyline, lingkaran dan arsiran tidak memiliki properti massa, dan blok yang berisi solid bukanlah solid. Ubah bentuk tertutup menjadi region dengan <Command id="REGION" />, atau menjadi solid dengan <Command id="EXTRUDE" />.

### Kenapa massa sama dengan volume?

MASSPROP mengukur dengan densitas 1, seperti AutoCAD: solid tidak memiliki material di sini. Kalikan volume dengan densitas material untuk mendapatkan massa sebenarnya.
