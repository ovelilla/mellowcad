---
title: "Perintah LAYER di AutoCAD"
metaTitle: "Cara membuat layer di AutoCAD: perintah LAYER"
description: "Cara kerja LAYER (LA) di AutoCAD: kolom Pengelola properti layer, Baru, Hapus dan Jadikan aktif, serta cara Hidup dan Kunci bekerja pada objek. Coba gratis."
figure: "Tiga layer, masing-masing dijadikan aktif sebelum digambari: dinding putih, pintu kuning, sumbu merah dengan jenis garis Center."
sourceHash: "e195245adf85"
---

LAYER membuka Pengelola properti layer (Layer Properties Manager), tempat layer-layer gambar dibuat, diberi nama dan diatur. Seperti di AutoCAD, pengelola ini adalah palet, bukan kotak dialog: tetap terbuka selama Anda menggambar, mengambang di atas gambar atau tertambat di sisinya, sampai <Command id="LAYERCLOSE" /> menutupnya, dan jika diketik dengan apostrof di depannya di dalam perintah lain, palet ini terbuka tanpa mengakhiri perintah itu. Setiap objek berada di sebuah layer, dan warna, jenis garis dan tebal garisnya, jika ByLayer, adalah milik layer itu. Objek baru ditempatkan di layer aktif.

Setiap layer adalah satu baris, dengan urutan kolom AutoCAD: Status, tanda centang di layer aktif, lalu Nama, Hidup, Kunci, Warna, Jenis garis dan Tebal garis; baris-barisnya diurutkan menurut nama, dan baris status di bawahnya menghitung jumlahnya. Layer baru menambahkan layer dengan warna, jenis garis dan tebal garis layer yang dipilih, namanya terbuka untuk diketik, dan membiarkan layer aktif apa adanya. Jadikan aktif, atau klik ganda pada sebuah baris, menjadikan layer itu aktif. Klik pada nama layer yang dipilih, atau F2, mengganti namanya; nama yang sudah dipakai atau berisi karakter yang dilarang AutoCAD ditolak, begitu pula layer 0. Hapus layer membuang layer, tetapi tidak pernah layer 0, layer aktif atau layer yang berisi objek: kotak dialog Layer - Tidak dihapus, seperti di AutoCAD, menyebutkan yang mana. Setiap perubahan di pengelola adalah satu langkah yang dibatalkan oleh U, perubahan yang berurutan sekaligus. Dengan keyboard di pengelola, Alt+N, Alt+D dan Alt+C adalah Layer baru, Hapus layer dan Jadikan aktif, seperti tertulis di keterangan alatnya, dan tombol panah berpindah antarbaris dan antarsel. Di baris perintah, -LAYER melakukan hal yang sama tanpa palet, dengan prompt AutoCAD, juga dalam skrip.

## Missing

LAYDEL dan alat-alat lain di panel Layer: Make Object's Layer Current, Match Layer, Layer Previous dan lainnya, serta ikon Hidup, Freeze dan Kunci di daftar tarik-turunnya. Layer tidak dapat dibekukan, dan pengelola tidak memiliki kolom Freeze, Plot, Transparency, Plot Style, New VP Freeze atau Description, tidak bisa mengurutkan ulang kolom atau mengurutkan menurut kolom lain, tidak ada filter layer, pohon atau pencarian, tidak ada layer state dan tidak ada kotak dialog pengaturan. Menjalankan LAYER bukan langkah undo tersendiri. Layer baru langsung diurutkan, sedangkan AutoCAD menampilkannya di bawah layer yang dipilih sampai namanya diganti, dan tebal garis layer 0 adalah 0.25 mm, bukan Default. LAYLOCKFADECTL tidak dapat diketik: objek layer yang terkunci selalu dipudarkan setengah.

## Questions

### Apa singkatan perintah LAYER di AutoCAD?

`LA`, lalu Enter atau Space; `DDLMODES` juga, dan `_LAYER` di AutoCAD bahasa apa pun. Perintah ini membuka Pengelola properti layer, dan <Command id="LAYERCLOSE" /> menutupnya.

### Cara memindahkan objek ke layer lain di AutoCAD?

Pilih objeknya, lalu pilih layer di daftar tarik-turun Layer pada ribbon (tab Beranda): objek pindah ke sana dalam satu langkah undo, dan layer aktif tetap seperti semula. Baris Layer di palet Properti melakukan hal yang sama. Jika tidak ada yang dipilih, daftar tarik-turun itu menjadikan layer yang dipilih sebagai layer aktif.

### Cara menghapus layer di AutoCAD?

Pilih layer itu di Pengelola properti layer dan tekan Delete. Layer 0, layer aktif dan layer yang berisi objek, termasuk di dalam definisi blok, tidak dapat dihapus: hapus atau pindahkan dulu objek-objeknya dan jadikan layer lain aktif.

### Apa perbedaan mematikan layer dan mengunci layer?

Layer yang dimatikan menyembunyikan objek-objeknya: objek itu tidak dapat dipilih atau di-snap, dan keluar dari seleksi. Objek layer yang terkunci tetap terlihat, dipudarkan, dan dapat di-snap dan dipilih, tetapi tidak ada perintah yang dapat mengeditnya: perintah yang menerimanya menghitungnya lalu tidak mengikutkannya. Mematikan layer aktif akan ditanyakan dulu, seperti di AutoCAD.

### Cara membuat layer baru di AutoCAD?

Tekan Layer baru di Pengelola properti layer dan ketik namanya: layer itu mengambil warna, jenis garis dan tebal garis layer yang dipilih, yang lalu dapat Anda ubah di barisnya. Jadikan aktif untuk menggambar di layer itu.
