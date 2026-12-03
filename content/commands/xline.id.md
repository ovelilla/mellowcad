---
title: "Perintah XLINE di AutoCAD"
metaTitle: "Perintah XLINE (XL) di AutoCAD: garis konstruksi"
description: "Perintah XLINE (XL) membuat garis konstruksi tak terhingga: melalui dua titik, horizontal, vertikal, bersudut, bagi sudut atau offset. Coba gratis di browser."
figure: "Garis konstruksi melalui satu titik, satu garis horizontal, dan garis bagi sudut di antara dua garis, masing-masing melintasi seluruh tampilan."
sourceHash: "5b81d2c75993"
---

Perintah XLINE menggambar garis konstruksi: garis dengan panjang tak terhingga, yang melintasi seluruh tampilan sejauh apa pun Anda melakukan pan atau zoom, untuk merancang tata letak gambar sebelum garis yang sebenarnya dibuat. Klik sebuah titik, lalu titik lintasan: xline melewati keduanya, dan setiap titik berikutnya membuat xline lain melalui titik pertama, sampai Enter mengakhiri perintah. Titik lintasan yang sama dengan titik pertama ditolak dengan <Message id="invalid" />. Setiap xline terletak pada layer aktif dengan warna, jenis garis dan tebal garis yang aktif.

Xline tidak memiliki ujung: zoom ke batas gambar (extents) tidak menyertakannya, seperti di AutoCAD. Snap Titik tengah menemukan titik yang dilewatinya saat digambar, Terdekat, Tegak lurus dan Perpotongan berfungsi di sepanjangnya, dan <Command id="TRIM" /> atau <Command id="BREAK" /> mengubahnya menjadi sinar (ray), atau dua, yang merupakan cara garis konstruksi menjadi garis gambar. <Command id="RAY" /> menggambar separuh xline yang dimulai dari satu titik.

## Options

### Hor

Xline horizontal, searah sumbu X dari UCS, masing-masing melalui titik yang Anda berikan, sampai Enter.

### Ver

Xline vertikal, searah sumbu Y dari UCS, masing-masing melalui titik yang Anda berikan.

### Ang

Xline bersudut: ketik sudutnya, atau berikan dua titik, lalu titik-titik lintasannya. Enter pada sudut mengambil 0. <Keyword id="Reference" /> mengukur sudut dari garis yang Anda pilih, berupa garis, xline atau sinar, berlawanan arah jarum jam: objek lain ditolak dengan <Message id="noUsableObjectSelected" />.

### Bisect

Xline yang membagi dua sebuah sudut: berikan titik sudutnya, sebuah titik pada sisi pertamanya, lalu sebuah titik pada sisi keduanya, dan garis bagi melewati titik sudut itu. Setiap titik berikutnya pada sisi kedua membuat garis bagi lain dari sisi pertama yang sama.

### Offset

Xline yang sejajar dengan objek garis, berupa garis, xline atau sinar: berikan jaraknya, pilih objeknya dan klik sisinya, berulang kali sampai Enter. <Keyword id="Through" /> membuat setiap xline melewati titik yang Anda berikan sebagai gantinya. Jaraknya adalah jarak yang diingat <Command id="OFFSET" />, dan yang ditawarkannya berikutnya.

## Missing

LENGTHEN dan JOIN pada garis konstruksi belum diperiksa terhadap AutoCAD, begitu pula menu grip-nya.

## Questions

### Apa singkatan perintah XLINE di AutoCAD?

`XL`, lalu Enter atau Space. Di ribbon AutoCAD namanya Construction Line, pada panel Draw yang diperluas; di sini Garis konstruksi ada di alat Gambar, di samping Sinar.

### Cara membuat garis konstruksi horizontal atau vertikal?

Jalankan XLINE, ketik `H` untuk Hor atau `V` untuk Ver, lalu klik titik-titik yang dilewatinya. Horizontal dan vertikal mengikuti UCS aktif.

### Cara memotong garis konstruksi dengan TRIM?

Dengan <Command id="TRIM" /> seperti garis biasa: dipotong di satu sisi, xline menjadi sinar; dipotong di kedua sisi, menjadi garis. Hal yang sama terjadi dengan <Command id="BREAK" />.

### Kenapa ZOOM Extents tidak menyertakan garis konstruksi?

Xline tidak memiliki batas: garis itu memanjang tak terhingga ke dua arah. AutoCAD tidak menyertakan xline dan ray dalam batas gambar, begitu pula MellowCAD.

### Apa perbedaan XLINE dan RAY?

Xline memanjang tak terhingga ke dua arah; <Command id="RAY" /> dimulai dari satu titik dan hanya memanjang ke satu arah.
