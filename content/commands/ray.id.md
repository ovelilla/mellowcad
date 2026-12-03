---
title: "Perintah RAY di AutoCAD"
metaTitle: "Perintah RAY di AutoCAD: garis tak terhingga"
description: "Perintah RAY di AutoCAD menggambar garis konstruksi dari satu titik yang memanjang tanpa batas ke satu arah, dan cara memotongnya jadi garis. Coba gratis."
figure: "Sinar dari satu titik awal melalui tiga titik, masing-masing terus memanjang melewati tepi tampilan."
sourceHash: "732d6e8c23de"
---

Perintah RAY menggambar sinar (ray): garis konstruksi yang berawal di satu titik dan memanjang tanpa batas ke satu arah. Klik titik awal, lalu titik yang dilewati: sinar berawal di titik pertama dan melewati titik kedua. Setiap titik berikutnya membuat sinar lain dari titik awal yang sama, sampai Enter mengakhiri perintah. Titik yang dilewati yang sama dengan titik awal ditolak dengan <Message id="invalid" />. Setiap sinar berada di layer aktif dengan warna, jenis garis dan tebal garis yang aktif.

Sinar melintasi tampilan sejauh apa pun Anda melakukan pan atau zoom, dan batas gambar (extents) tidak menyertakannya, seperti di AutoCAD. Snap Titik ujung menemukan titik awalnya, Terdekat, Tegak lurus dan Perpotongan bekerja di sepanjangnya. <Command id="TRIM" /> dan <Command id="BREAK" /> mengubah bagian yang memuat titik awal menjadi garis, dan <Command id="EXTEND" /> memperpanjang titik awal mundur ke tepi di belakangnya. <Command id="XLINE" /> menggambar garis yang memanjang ke dua arah.

## Missing

LENGTHEN dan JOIN pada sinar belum dicocokkan dengan AutoCAD, begitu pula menu grip-nya.

## Questions

### Perintah RAY digunakan untuk apa di AutoCAD?

Untuk garis konstruksi yang punya titik awal: berawal di satu titik dan memanjang terus ke satu arah. Gunakan sebagai acuan untuk menggambar, lalu potong menjadi garis atau hapus.

### Apa singkatan perintah RAY di AutoCAD?

Tidak ada: AutoCAD tidak memberi RAY singkatan, jadi ketik `RAY` lengkap. Perintah ini ada di panel Gambar yang diperluas pada ribbon, dan di sini di alat Gambar, di samping Garis konstruksi.

### Cara membuat sinar berhenti di sebuah garis?

Potong dengan trim: jalankan <Command id="TRIM" /> dan klik bagian yang melewati garis itu. Yang tersisa dari titik awal sampai garis itu adalah objek garis.

### Apa perbedaan ray dan line di AutoCAD?

Garis (line) punya dua ujung; sinar (ray) punya satu, titik awalnya, dan memanjang tanpa akhir. Dalam file DXF sinar disimpan sebagai RAY, dan dibuka sebagai RAY.
