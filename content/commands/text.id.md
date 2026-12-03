---
title: "Perintah TEXT di AutoCAD"
metaTitle: "Perintah TEXT (DT) di AutoCAD: teks satu baris"
description: "Perintah TEXT (DT) digunakan untuk menulis teks satu baris: titik awal, tinggi dan rotasi, Justify dan Style, satu objek per baris. Coba gratis di browser."
figure: "Dua baris teks satu baris di tengah sebuah kotak, dengan justifikasi middle centre: setiap baris adalah objek tersendiri."
sourceHash: "7ff166aadef6"
---

Perintah TEXT menulis teks satu baris. Anda memberikan titik awal, tinggi dan sudut rotasi, lalu mengetik satu baris dan menekan Enter: baris itu menjadi objek tersendiri, dan baris berikutnya dimulai di bawahnya. Baris kosong mengakhiri perintah. Klik di tempat lain sebelum itu memulai baris-baris berikutnya di titik tersebut, dan Esc mempertahankan baris yang sudah dimasukkan dan membuang baris yang sedang diketik. Untuk paragraf yang terlipat sesuai lebar, sebagai satu objek, gunakan <Command id="MTEXT" />.

Baris pertama menyebutkan gaya, tinggi dan justifikasi yang aktif. Tingginya adalah tinggi yang dipakai bersama dengan <Command id="MTEXT" /> dan <Command id="ATTDEF" />, disimpan di gambar, dan TEXT berikutnya menawarkannya sebagai default; gaya yang memiliki tinggi sendiri melewati prompt tinggi. Enter pada titik awal melanjutkan di bawah baris terakhir yang ditulis TEXT, tanpa menanyakan tinggi atau sudut lagi. U membatalkan seluruh rangkaian itu.

## Options

### Justify

Menanyakan dari mana teks menggantung pada titiknya: <Keyword id="Left" /> (default), <Keyword id="Center" />, <Keyword id="Right" />, <Keyword id="Middle" />, atau salah satu dari sembilan titik, atas, tengah dan bawah menurut kiri, tengah dan kanan, seperti yang didaftar prompt. Prompt titik awal lalu meminta titik yang disebut justifikasi itu: untuk middle centre, titik tengahnya. Seperti di AutoCAD, kesembilan titik itu juga diterima tanpa didaftar pada prompt pertama, sehingga mengetik huruf middle centre di sana langsung meminta titik tengah. Justifikasi disimpan di gambar untuk TEXT berikutnya.

### Style

Meminta nama gaya teks yang akan dijadikan aktif, Enter mempertahankan gaya yang ada. <Keyword id="?" /> menampilkan daftar gaya di gambar; nama yang tidak ada di gambar ditolak dan diminta lagi. Gaya dibuat di kotak dialog Gaya teks (Text Style) yang dibuka oleh <Command id="STYLE" />.

## Missing

Justifikasi Align dan Fit. <Keyword id="?" /> pada Style menampilkan semua gaya sekaligus, tanpa menanyakan yang mana atau berhenti per halaman. Teks diketik di kotak input dinamis, bukan dengan kursor teks di gambar, dan isinya tidak dapat diketik ulang di palet Properti, yang juga tidak memiliki baris Annotative, Width factor, Obliquing, Upside down dan Backward. Klik di dalam kotak sebuah teks memilihnya meskipun tidak tepat pada hurufnya, sedangkan AutoCAD tidak memilih apa pun.

## Questions

### Apa singkatan perintah TEXT di AutoCAD?

`DT`, lalu Enter atau Space; `DTEXT` dan `TEXT` juga berfungsi, dan `_TEXT` di AutoCAD bahasa apa pun. `T` bukan milik TEXT: singkatan itu menjalankan <Command id="MTEXT" />, teks multibaris.

### Cara mengatur posisi (rata) teks di AutoCAD?

Pilih <Keyword id="Justify" /> pada prompt pertama, atau ketik huruf justifikasinya di sana, lalu berikan titik yang disebutnya: middle centre meletakkan bagian tengah setiap baris pada titiknya, seperti label di tengah kotak. Untuk menulis teks miring mengikuti garis, ketik sudut itu pada prompt rotasi.

### Apa perbedaan TEXT dan MTEXT?

TEXT membuat satu objek per baris, masing-masing dipindah, diedit dan dijustifikasi sendiri, dan tidak pernah terlipat. <Command id="MTEXT" /> membuat satu objek berisi paragraf yang terlipat sesuai lebar kotak, dijustifikasi sebagai satu kesatuan. Keduanya memakai tinggi teks dan gaya teks yang sama.

### Cara mengedit teks di AutoCAD?

Klik ganda teksnya: <Command id="TEXTEDIT" /> membukanya untuk diketik ulang, lalu meminta teks berikutnya yang akan diedit sampai Anda menekan Esc. Tinggi dan rotasinya adalah baris di palet Properti, dan grip-nya memindahkannya.
