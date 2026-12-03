---
title: "Latihan AutoCAD 2D: denah tangga"
metaTitle: "Latihan AutoCAD arsitektur: denah tangga"
description: "Gambar denah tangga lurus di AutoCAD: sepuluh anak tangga dari satu garis dan array persegi panjang, panah arah naik dan dimensi. Gratis, langkah demi langkah."
figure: "Denah tangga lurus, 280 kali 100 sentimeter, panahnya menunjuk ke arah naik."
sourceHash: "ff6e60262cd9"
---

Gambar denah tangga lurus, dalam sentimeter: panjang 280 dan lebar 100, sepuluh anak tangga selebar 28, dan panah yang menunjukkan arah naik. Skala dimensi gambar ini sudah diatur untuk denah dalam sentimeter, sehingga dimensinya terbaca pada ukuran ini. Tepi satu anak tangga digambar; array persegi panjang menempatkan sisanya.

## Steps

### Gambar garis luar [#outline]

Di layer “Garis gambar”, <Command id="RECTANG" /> dari `0,0` ke `280,100`: garis luar tangga.

### Gambar anak tangga pertama [#tread]

Tepi anak tangga pertama, <Command id="LINE" /> dari `28,0`, `0,100` ke atas, lalu Enter.

### Buat array anak tangga [#array]

<Command id="ARRAYRECT" /> menyalinnya sepanjang tangga: pilih garis dan tekan Enter, lalu pilih <Keyword command="ARRAYRECT" id="COUnt" />, `9` kolom dan `1` baris, dan <Keyword command="ARRAYRECT" id="Spacing" />, `28` antarkolom dan `1` antarbaris, yang tidak berpengaruh untuk satu baris. <Keyword command="ARRAYRECT" id="eXit" /> mempertahankannya sebagai array asosiatif, yang nanti dapat diedit dengan grip-nya.

### Gambar panah [#arrow]

<Command id="PLINE" /> dari `14,50`, sepanjang tangga sampai `226,0` dari titik itu; lalu <Keyword command="PLINE" id="Width" />, `10` di awal dan `0` di akhir, dan segmen terakhir `24,0`: anak panah. Enter mengakhirinya.

### Beri dimensi [#dimensions]

Di layer “Dimensi”, <Command id="DIMLINEAR" /> tiga kali: panjang di bawah, lebar di kanan dan satu anak tangga, 28, di atas.
