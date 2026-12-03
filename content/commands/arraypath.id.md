---
title: "Perintah ARRAYPATH di AutoCAD"
metaTitle: "Array lintasan di AutoCAD: perintah ARRAYPATH"
description: "Cara kerja ARRAYPATH di AutoCAD, prompt demi prompt: kurva lintasan, Measure atau Divide, jumlah item dan perataannya. Coba gratis di browser."
figure: "Sebuah persegi kecil di awal busur, di-array sepanjang busur itu: Divide, 7 item, masing-masing berputar mengikuti busur."
sourceHash: "d0d77418d682"
---

ARRAYPATH menyalin pilihan objek sepanjang lintasan, berupa garis, busur, lingkaran atau polyline, sebagai satu objek array. Perintah ini meminta objek, menyebutkan jenis array dan apakah array asosiatif, meminta kurva lintasan dan langsung menampilkan array: item-item berjarak satu setengah kali ukuran pilihan, sebanyak yang muat sepanjang lintasan, masing-masing berputar mengikuti belokan lintasan. Lintasan terbuka berjalan dari ujung yang lebih dekat ke titik pilih Anda, lingkaran berlawanan arah jarum jam dari sudut 0-nya. Lalu satu prompt mengedit array secara langsung sampai Enter membuatnya, melalui opsi-opsinya atau grip pratinjau, seperti di AutoCAD. Objek yang dipilih tetap di tempatnya, sebagai item pertama.

## Options

### ASsociative

<Keyword id="Yes" />, default-nya, membuat satu objek array, yang nanti bisa diubah dengan grip-nya dan palet Properti; <Keyword id="No" /> membuat salinan terpisah di samping objek yang dipilih. Jawabannya disimpan selama sesi, juga oleh ARRAYRECT dan ARRAYPOLAR.

### Method

<Keyword id="Measure" />, default-nya, menempatkan item-item pada jarak tertentu, sebanyak yang muat; <Keyword id="Divide" /> menyebarkan sejumlah item secara merata di seluruh lintasan, satu di setiap ujung lintasan terbuka.

### Items

Dengan Divide, jumlah item. Dengan Measure, jarak antaritem, lalu berapa banyak, sampai jumlah maksimum yang muat, yang disebutkan; <Keyword id="Fill entire path" /> mengambil semuanya.

### Align items

<Keyword id="Yes" />, default-nya, memutar setiap item mengikuti belokan lintasan dari awalnya; <Keyword id="No" /> hanya menggesernya sepanjang lintasan.

### eXit

Membuat array dan mengakhiri perintah, seperti Enter.

## Missing

Array tidak mengikuti lintasannya: jika lintasan diedit kemudian, array tetap pada lintasan saat ia dibuat. Spline, elips dan polyline 3D belum bisa menjadi lintasan, begitu pula lintasan di luar bidang UCS. Base point, Tangent direction, Rows, Levels, Z direction dan Expression tidak ditawarkan, begitu pula grup di prompt lintasan, dan grip array tidak memiliki menu.

## Questions

### Cara array objek sepanjang kurva di AutoCAD?

Ketik `ARRAYPATH`, pilih objek, tekan Enter dan pilih lintasan di dekat ujung tempat array dimulai; atau ketik `AR` untuk <Command id="ARRAY" /> dan pilih <Keyword command="ARRAY" id="PAth" /> setelah objek. Lalu atur jarak atau jumlah item, dan tekan Enter untuk membuatnya.

### Kenapa array lintasan tidak mengikuti lintasannya?

Di sini array menyimpan lintasan seperti saat array dibuat: jika lintasan dipindahkan atau diregangkan kemudian, array tetap seperti semula, sedangkan array lintasan asosiatif AutoCAD akan mengikutinya. Menghapus lintasan juga membiarkan array tetap ada. Jika item tidak berputar mengikuti lintasan, pilih <Keyword id="Align items" /> dan jawab <Keyword id="Yes" />.

### Cara mengubah arah array lintasan?

Pilih lintasan di dekat ujung yang lain: lintasan terbuka berjalan dari ujung yang lebih dekat ke titik pilih. Lingkaran selalu berjalan berlawanan arah jarum jam dari sudut 0-nya.

### Cara menyebarkan item secara merata di seluruh lintasan?

Pilih <Keyword id="Method" />, lalu <Keyword id="Divide" />, lalu <Keyword id="Items" /> dan ketik jumlahnya: item-item disebarkan merata, yang pertama dan terakhir di ujung-ujung lintasan terbuka.
