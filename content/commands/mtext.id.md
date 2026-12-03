---
title: "Perintah MTEXT di AutoCAD"
metaTitle: "Perintah MTEXT di AutoCAD (T): teks multibaris"
description: "Cara kerja MTEXT (T) di AutoCAD, prompt demi prompt: dua titik sudut atau Width, Height, Justify dan Line spacing, paragraf dalam satu objek. Coba gratis."
figure: "Sebuah catatan dalam kotak: tinggi diatur dulu, lalu titik sudut seberang, dan satu paragraf otomatis pindah baris sesuai lebar di antaranya."
sourceHash: "0177fafe871f"
---

MTEXT menulis teks multibaris: satu objek berisi paragraf yang otomatis pindah baris pada lebar tertentu. Anda mengklik titik sudut pertama dan titik sudut seberangnya, dan kotak di antaranya menentukan lebar; lalu Anda mengetik di editor yang tampil di tempat, tempat Enter memulai paragraf baru dan Ctrl+Enter, atau klik di luar bingkai, menyimpan teksnya. Selama editor terbuka, ribbon menampilkan tab Editor teks, tempat gaya, tinggi atau justifikasi yang dipilih berlaku untuk seluruh teks. Esc ketika sudah ada yang diketik menanyakan apakah teks disimpan, seperti kotak dialog Unsaved Changes AutoCAD. Untuk baris yang masing-masing merupakan objek tersendiri, gunakan <Command id="TEXT" />.

Baris pertama menyebutkan gaya dan tinggi aktif. Setiap opsi ditanyakan pada prompt titik sudut seberang dan kembali ke prompt itu, jadi dalam satu proses Anda mengatur tinggi, justifikasi dan lainnya sebelum kotaknya ditutup. Kata pindah baris di tempat sebuah baris akan melewati lebar, dan kata yang lebih panjang dari lebar melewatinya. Tinggi dipakai bersama dengan <Command id="TEXT" /> dan disimpan di gambar; justifikasi, rotasi dan spasi baris dimulai dari default-nya pada setiap proses. <Command id="-MTEXT" /> menanyakan hal yang sama, lalu menerima teks di baris perintah, baris demi baris.

## Options

### Height

Mengatur tinggi teks, diketik atau sebagai jarak dari titik sudut pertama ke sebuah titik; harus lebih dari nol. Nilainya tetap untuk proses berikutnya, dan untuk <Command id="TEXT" />.

### Justify

Mengatur dari titik mana di antara sembilan titik kotak teks itu menggantung: kiri atas secara default, atau atas, tengah dan bawah dengan kiri, tengah dan kanan, seperti yang dicantumkan prompt. Teks menggantung dari titik kotak itu, ke arah mana pun kotak diseret.

### Line spacing

Menanyakan jenisnya, at least (default), yang memberi ruang bagi baris dengan huruf yang lebih tinggi, atau exactly, lalu faktor yang ditulis dengan x, seperti `2x`, atau jarak. Spasi tunggal adalah 1x, dan faktornya dari 0.25x sampai 4x.

### Rotation

Memutar kotak dan teksnya, dengan sudut yang diketik atau ditunjuk dari titik sudut pertama.

### Style

Menjadikan gaya teks aktif, berdasarkan nama; <Keyword id="?" /> menampilkan daftar gaya di gambar, dan nama yang tidak ada ditolak. Gaya dibuat di kotak dialog Gaya teks yang dibuka oleh <Command id="STYLE" />.

### Width

Meminta lebar alih-alih titik sudut seberang, diketik atau sebagai jarak ke sebuah titik, lalu membuka editor. Lebar 0, atau Enter, membuat baris tidak pindah baris otomatis, masing-masing sepanjang yang diketik.

## Missing

Kolom, yang dicantumkan AutoCAD 2027 pada prompt titik sudut seberang, tidak ditawarkan. Format di dalam teks, seperti tinggi, font atau warna sebuah kata, pecahan bertumpuk atau garis bawah, tidak digambar atau diterapkan, dan editor tidak memiliki penggaris, tab, indentasi atau daftar, maupun kursor teks di gambar. Tab Editor teks pada ribbon memiliki galeri gaya, tinggi, Justifikasi dan Tutup editor teks, tetapi tidak memiliki Annotative, Mask, format, bullet dan penomoran, spasi baris dan perataan paragraf, Insert, Spell Check, Tools atau Options milik AutoCAD, dan tingginya mengubah seluruh teks, sedangkan milik AutoCAD mengatur teks yang diketik berikutnya. Tidak ada background mask atau bingkai teks, tidak ada tinggi tertentu (defined height), tidak ada penskalaan anotatif dan tidak ada snap Node pada sudut-sudutnya, dan klik di dalam kotaknya memilihnya bahkan di luar hurufnya, sedangkan AutoCAD tidak memilih apa pun.

## Questions

### Apa singkatan perintah MTEXT di AutoCAD?

`T` atau `MT`, lalu Enter atau Space; `_MTEXT` di AutoCAD bahasa apa pun. <Command id="-MTEXT" />, `-T`, menanyakan hal yang sama dan menerima teks di baris perintah.

### Cara membuat baris baru di teks multibaris?

Tekan Enter: memulai paragraf baru. Di dalam paragraf, baris pindah dengan sendirinya pada lebar kotak. Ctrl+Enter, atau klik di luar bingkai, menutup editor dan menyimpan teks.

### Cara mengubah lebar teks multibaris?

Pilih teksnya dan seret grip di sisinya: teks pindah baris ulang saat lebar berubah, terhadap titik justifikasinya. Lebar yang ditentukan di palet Properti melakukannya dengan angka, dan baris-baris spasi barisnya mengubah spasi.

### Cara mengubah MTEXT menjadi teks satu baris?

Gunakan <Command id="EXPLODE" />: setiap barisnya menjadi <Command id="TEXT" />, rata kiri di tempat baris itu berada, seperti AutoCAD. Atau klik ganda teksnya untuk mengetik ulang di editornya.
