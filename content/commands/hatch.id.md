---
title: "Perintah HATCH di AutoCAD"
metaTitle: "Cara hatch di AutoCAD (H): pola arsir dan opsi"
description: "Cara HATCH (H) mengarsir area, prompt demi prompt: titik di dalam area atau objek batasnya, pola, skala dan sudutnya, serta pulau. Coba gratis di browser."
figure: "Persegi panjang dengan lingkaran di dalamnya, diarsir dengan ANSI31 dari satu titik di dalam: lingkaran dibiarkan kosong sebagai pulau (island)."
sourceHash: "e0fc9a2fa81f"
---

HATCH (arsir) mengisi area tertutup dengan pola garis, atau dengan isian solid. Klik satu titik di dalam area dan perintah ini menemukan batasnya dari objek-objek di sekitarnya, dengan membiarkan kosong apa yang ada di dalamnya sebagai pulau (island) — lingkaran di dalam persegi panjang, sebuah teks; atau pilih objek yang membatasinya. Pilih area sebanyak yang Anda mau: Enter, atau Esc, membuat satu arsiran dari semuanya, di layer aktif, di belakang batasnya. Seluruh perintah adalah satu langkah yang dibatalkan oleh Batalkan.

Selama perintah berjalan, ribbon menampilkan tab Pembuatan arsir, seperti di AutoCAD: Pilih titik dan Pilih, galeri pola, Jenis (Solid atau Pola), Sudut, Skala, dan Tutup Pembuatan arsir. Jika ribbon ditutup, AutoCAD membuka kotak dialog Hatch and Gradient, yang tidak dimiliki MellowCAD: di sini HATCH menanyakan di baris perintah apa yang ditanyakan <Command id="-HATCH" />, dengan pola di bawah <Keyword id="Properties" />. Esc mempertahankan arsiran, sedangkan pada <Command id="-HATCH" /> Esc membuang area-areanya. Setiap arsiran dimulai dengan pola, skala, dan sudut yang diberikan pada arsiran terakhir: ANGLE, pada skala 1 dan sudut 0, di gambar baru.

Pilih arsiran dan ribbon menampilkan tab Editor arsir, seperti di AutoCAD: pola, Jenis, Sudut, atau Skala yang dipilih di sana mengubahnya melalui -HATCHEDIT, yang juga dapat diketik, dengan arsiran tetap terpilih; Tutup Editor arsir melepaskan pilihannya.

## Options

### Properties

Ditanyakan di baris perintah jika ribbon ditutup, atau pada <Command id="-HATCH" />; jika ribbon terbuka, tab mengatur ketiga hal yang sama. Meminta nama pola, dengan huruf besar atau kecil, dengan tawaran pola aktif: <Keyword id="Solid" /> mengisi area, dan <Keyword id="?" /> mencantumkan pola beserta deskripsinya, lalu kembali ke titik. Untuk pola, perintah lalu meminta skala — angka di atas 0, atau diukur dari dua titik — dan sudut, diketik atau dari dua titik. Arsiran berikutnya mempertahankan ketiganya.

<Session name="hatchPatterns" caption="SOLID dan sebelas pola dari acadiso.pat, masing-masing diarsir dalam persegi bersisi 30 pada skala 1, AR-CONC dan AR-SAND pada 0.08 dan 0.1." />

### Select objects

Sebagai ganti titik di dalam, pilih objek yang membatasi area; jika ribbon terbuka, perintah bertanya lagi setelah setiap seleksi, dengan <Keyword id="Pick internal point" /> kembali ke titik dan Enter mengakhiri perintah, dan jika ribbon ditutup Enter kembali ke titik. Objek yang tidak menutup area diabaikan; jika tidak satu pun membatasi area, Enter memunculkan <Message id="unableToHatchBoundary" /> dan tidak membuat apa pun. Region memberikan garis luarnya, dengan lubang-lubangnya sebagai pulau.

### Undo

Dicantumkan pada prompt ribbon, dan diterima tanpa dicantumkan pada prompt <Command id="-HATCH" />: membatalkan area dari titik terakhir yang dipilih dan bertanya lagi, dengan objek tetap terpilih; saat memilih objek, opsi ini membatalkan seleksi terakhir. Perintah memunculkan <Message id="noBoundaryToUndo" /> jika tidak ada lagi titik yang dapat dibatalkan.

## Missing

Elips dan spline sebagai batas: area yang ditutupnya tidak ditemukan, dan region dengan tepi seperti itu diabaikan. Toleransi celah (HPGAPTOL): area harus tertutup dengan tepat. Arsiran asosiatif, serta gaya pulau Normal dan Ignore. Gradien, pola yang ditentukan pengguna, dan pola acadiso.pat lainnya tidak dibuat di sini: hanya arsiran dari DXF yang membawanya, gradien dengan warnanya dan pola dengan garisnya. Opsi -HATCH lainnya: menggambar batas, menghapus batas, Advanced, urutan gambar, titik asal, anotatif, warna, layer, dan transparansi; Draw dan Settings pada prompt ribbon. Dari Pembuatan arsir: Remove dan Recreate, jenis Gradient dan User defined, warna, transparansi, titik asal, dan opsi. Kotak dialog HATCHEDIT, dan klik ganda yang membuka Hatch Editor di AutoCAD; dari Editor arsir: batas, warna, transparansi, titik asal, dan opsi. MIRRHATCH 1: arsiran yang dicerminkan selalu mempertahankan sudut polanya. Menu grip arsiran.

## Questions

### Apa singkatan perintah HATCH di AutoCAD?

`H`, lalu Enter atau Space; juga `BH`. Perintah ini membuka tab Pembuatan arsir; `-H` (<Command id="-HATCH" />) menanyakan semuanya di baris perintah. `_HATCH` bekerja di AutoCAD bahasa apa pun.

### Kenapa hatch tidak bisa di AutoCAD?

Biasanya karena areanya tidak tertutup: perintah memunculkan <Message id="hatchNoBoundary" />, dan celah sekecil apa pun sudah cukup, karena tidak ada yang menjembatani celah. Tutup garis luarnya dan pilih lagi. Area yang ditutup elips atau spline belum dapat ditemukan, dan objek di layer yang dimatikan tidak terlihat.

### Pola hatch apa saja yang ada, dan bisakah mengunduh pola lain?

Sebagian dari acadiso.pat, file pola metrik AutoCAD: SOLID, ANGLE, ANSI31 sampai ANSI38, AR-CONC, AR-SAND, BRICK, CROSS, DASH, DOTS, EARTH, HONEY, LINE, NET, NET3, SQUARE, STEEL, dan ZIGZAG. Tab Pembuatan arsir menampilkannya; <Keyword id="?" /> di bawah <Keyword id="Properties" /> mencantumkannya. File pola buatan sendiri atau unduhan belum dapat dimuat, tetapi arsiran dari DXF terbuka dengan pola yang dimuatnya, apa pun itu, seperti yang digambar AutoCAD.

### Cara mengubah skala hatch?

Saat memilih, di Skala pada tab Pembuatan arsir, atau di bawah <Keyword id="Properties" /> dengan <Command id="-HATCH" />, setelah nama pola. Setelah dibuat, pilih arsirannya dan ketik ulang Skala di palet Properti, atau berikan pola, skala, dan sudut dari arsiran lain dengan <Command id="MATCHPROP" />. Skala yang begitu kecil sehingga pola memerlukan terlalu banyak garis memunculkan <Message id="hatchTooDense" /> dan tidak membuat arsiran.

### Cara mengetahui luas hatch?

Pilih arsirannya dan baca Luas di bawah Geometri pada palet Properti, tanpa pulau-pulaunya; jika beberapa dipilih, Luas kumulatif menjumlahkannya. Atau jalankan <Command id="AREA" />, pilih <Keyword command="AREA" id="Object" />, lalu pilih arsirannya.
