---
title: "Perintah ARRAY di AutoCAD"
metaTitle: "Cara array di AutoCAD (AR): persegi, polar, path"
description: "Cara kerja ARRAY (AR) di AutoCAD, prompt demi prompt: array persegi panjang, polar dan lintasan, diedit langsung sebelum dibuat. Coba gratis di browser."
figure: "Sebuah persegi dan lingkarannya di-array dengan nilai default: Enter untuk array persegi panjang, 4 kolom dan 3 baris."
sourceHash: "5e0a412c9f13"
---

ARRAY menyalin pilihan objek dalam sebuah pola: dalam kolom dan baris, mengelilingi titik pusat, atau sepanjang lintasan. Perintah ini meminta objek, lalu jenis array, dengan Enter memilih array persegi panjang, dan menyerahkan pilihan itu ke <Command id="ARRAYRECT" />, <Command id="ARRAYPOLAR" /> atau <Command id="ARRAYPATH" />, yang melanjutkan tanpa meminta objek lagi. Masing-masing langsung menampilkan array dan mengeditnya secara langsung, melalui opsi dan grip-nya, sampai Enter membuatnya: satu objek array, atau salinan lepas jika Anda menyatakan array tidak asosiatif. Seluruh jalannya perintah adalah satu langkah batalkan, dan Enter di baris perintah mengulangi ARRAY.

## Options

### Rectangular

Kolom dan baris, serta level yang ditumpuk sepanjang Z jika diinginkan: <Command id="ARRAYRECT" />. Dimulai dengan 4 kolom dan 3 baris, berjarak satu setengah kali ukuran pilihan.

### PAth

Sepanjang garis, busur, lingkaran atau polyline: <Command id="ARRAYPATH" />. Meminta kurva lintasan, lalu menempatkan item-item di sepanjangnya, masing-masing berputar mengikuti belokan lintasan.

### POlar

Mengelilingi titik pusat: <Command id="ARRAYPOLAR" />. Meminta titik pusat dan dimulai dengan 6 item dalam satu putaran penuh.

## Missing

Jenis yang ditawarkan selalu Rectangular: ARRAYTYPE, variabel yang menentukan default AutoCAD, tidak dibaca.

## Questions

### Apa singkatan perintah ARRAY di AutoCAD?

`AR`, lalu Enter atau Space. Nama lengkapnya juga bisa, dan `_ARRAY` di AutoCAD bahasa apa pun. <Command id="ARRAYRECT" />, <Command id="ARRAYPOLAR" /> dan <Command id="ARRAYPATH" /> tidak memiliki singkatan, dan jika diketik lengkap, pertanyaan tentang jenis array dilewati.

### Cara membuat array melingkar di AutoCAD?

Pilih <Keyword id="POlar" />, atau jalankan <Command id="ARRAYPOLAR" />, lalu pilih titik pusatnya: pilihan objek disalin mengelilinginya, awalnya 6 item. Ubah jumlahnya dengan <Keyword command="ARRAYPOLAR" id="Items" />, dan atur sudut yang diisinya dengan <Keyword command="ARRAYPOLAR" id="Fill angle" />.

### Cara explode array di AutoCAD?

Pilih array itu dan jalankan <Command id="EXPLODE" />: array berubah menjadi objek-objek item-nya, setiap objek pada layer-nya sendiri. Untuk mendapatkan salinan lepas sejak awal, jawab <Keyword command="ARRAYRECT" id="No" /> pada <Keyword command="ARRAYRECT" id="ASsociative" /> sebelum menekan Enter.

### Cara mengubah array setelah dibuat?

Pilih array itu. Grip-nya mengubahnya: persegi di titik dasar memindahkannya, panah-panah mengatur jumlah dan jarak, dan angka yang diketik saat panah jumlah menjadi grip panas adalah jumlahnya. Palet Properti mencantumkan kolom, baris dan jaraknya, atau item dan sudutnya, untuk diketik ulang. ARRAYEDIT belum tersedia.
