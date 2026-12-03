---
title: "Perintah CHAMFER di AutoCAD"
metaTitle: "Cara chamfer di AutoCAD (CHA): jarak dan opsi"
description: "Cara kerja CHAMFER (CHA) di AutoCAD, prompt demi prompt: dua jarak, dua garis atau sudut-sudut polyline, Multiple, Shift. Coba gratis di browser."
figure: "Empat garis, lalu Distance 10 untuk keduanya dan Multiple: dua sudut dipangkas, dua dibiarkan tajam."
sourceHash: "e43c5b72ffc8"
---

CHAMFER (memangkas sudut) memotong sudut di antara dua garis dengan potongan miring yang lurus. Pilih garis pertama, lalu garis kedua: masing-masing dipotong atau diperpanjang sampai potongan miring, yang pertama sejauh jarak pertama dan yang kedua sejauh jarak kedua, dan potongan miring menghubungkan keduanya. Perintah ini bekerja pada dua garis, pada dua segmen lurus sebuah polyline, atau pada garis dan polyline, yang disambungkannya menjadi satu polyline. Seperti di AutoCAD, baris pertamanya menyebutkan jarak yang aktif, yang disimpan di dalam gambar; keduanya 0, default-nya, membuat sudut tajam, dengan garis-garis yang bertemu. Saat Anda memilih garis kedua, sudut yang akan dibuatnya ditampilkan di atas garis-garis itu.

## Options

### Undo

Membatalkan chamfer terakhir dalam jalannya perintah ini, beserta perubahan jaraknya.

### Polyline

Meminta polyline 2D dan memangkas setiap sudutnya, lalu menyebutkan berapa garis yang di-chamfer dan alasan jika ada yang tidak.

### Distance

Meminta jarak chamfer pertama dan kedua. Jarak kedua menawarkan jarak pertama, sehingga Enter di sana membuat potongan miring yang sama, 45 derajat pada sudut siku-siku.

### Multiple

Terus meminta garis pertama setelah setiap chamfer, sampai Enter atau Escape.

## Missing

Angle, yang menentukan potongan miring dengan satu jarak dan satu sudut, Method dan Trim: CHAMFER selalu bekerja dengan dua jarak dan selalu memotong garis-garisnya. Potongan miring mengambil skala jenis garis milik garis kedua di AutoCAD, tetapi tidak di sini.

## Questions

### Apa singkatan perintah CHAMFER di AutoCAD?

`CHA`, lalu Enter atau Space. Nama lengkapnya juga bisa, dan `_CHAMFER` di AutoCAD bahasa apa pun.

### Cara membuat chamfer 45 derajat di AutoCAD?

Pilih <Keyword id="Distance" />, ketik jaraknya dan tekan Enter di jarak kedua: pada sudut siku-siku, dua jarak yang sama membuat potongan miring 45 derajat.

### Apa perbedaan CHAMFER dan FILLET?

CHAMFER menghubungkan dua garis dengan potongan miring yang lurus; <Command id="FILLET" /> dengan busur yang menyinggung keduanya. Keduanya memotong atau memperpanjang garis sampai bentuk itu, dan keduanya membuat sudut tajam pada 0 atau dengan Shift ditahan saat memilih garis kedua.

### Kenapa CHAMFER tidak bisa dipakai?

Perintah ini menyebutkan alasannya: <Message id="chamferDistanceTooLarge" /> jika jarak melewati ujung garisnya, <Message id="linesParallel" /> untuk garis-garis sejajar, dan <Message id="chamferRequiresLines" /> untuk busur atau lingkaran. Dengan kedua jarak 0, perintah ini membuat sudut, bukan potongan miring.

### Cara chamfer semua sudut persegi panjang?

Persegi panjang adalah polyline: pilih <Keyword id="Polyline" /> dan pilih persegi panjang itu, dan setiap sudutnya di-chamfer dengan jarak yang aktif.
