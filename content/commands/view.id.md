---
title: "Perintah VIEW di AutoCAD"
metaTitle: "Perintah VIEW AutoCAD: tampak bernama, isometrik"
description: "Perintah VIEW (V, -VIEW) menyimpan dan memulihkan tampak bernama, beralih ke tampak ortografis dan isometrik, dan mengatur UCS-nya. Coba gratis di browser."
figure: "Balok berundak yang digambar dalam denah: -VIEW dan SW Isometric, dan balok itu terlihat dari arah barat daya dan atas, dengan gaya visual Hidden."
sourceHash: "6fdc0c0810f8"
---

Perintah VIEW memutar tampilan ke salah satu dari sepuluh tampak bawaan AutoCAD (enam tampak ortografis, yang melihat lurus ke satu sisi model, dan empat tampak isometrik, yang melihat ke bawah dari satu sudut) dan menyimpan tampak Anda sendiri dengan nama, untuk dibuka kembali nanti. Tidak ada yang bergerak di gambar. VIEW menjalankan <Command id="-VIEW" />, bentuk baris perintahnya: prompt pertamanya mendaftar <Keyword id="?" />, <Keyword id="Delete" />, <Keyword id="Orthographic" />, <Keyword id="Restore" />, <Keyword id="Save" />, <Keyword id="sEttings" /> dan <Keyword id="Window" />, dan ia juga langsung menerima nama tampak bawaan, seperti menu AutoCAD menjawabnya: <Command id="-VIEW" />, lalu <Keyword id="SWiso" />. Setiap tampak bawaan membingkai seluruh gambar dan menampilkan <Message id="regeneratingModel" />.

Kontrol tampilan di kiri atas gambar mendaftar sepuluh tampak yang sama dan menjalankan <Command id="-VIEW" />, dan sisi serta sudut ViewCube juga beralih ke tampak itu, dengan membiarkan UCS seperti semula. Setiap VIEW adalah satu langkah undo, sehingga <Command id="U" /> mengembalikan tampilan, beserta UCS yang diaturnya, dan juga membatalkan tampak yang disimpan atau dihapus. Tampak bernama disimpan di dalam gambar, dan di tabel tampak (view table) file DXF. Jika diketik dengan apostrof di dalam perintah lain, ia menyimpan dan mendaftar, dan memulihkan tampak yang melihat ke arah yang sama; tampak yang memutar tampilan ditolak dengan <Message id="requiresRegen" />. 3D di MellowCAD hanya berupa solid, dan masih parsial.

## Options

### ?

Mendaftar tampak yang disimpan, menurut nama: Enter mendaftar semuanya, atau ketik nama dan karakter wildcard (`*`, `?`), dipisahkan koma. Masing-masing disertai `M`, untuk ruang model, dan jika tidak ada yang cocok, ia menampilkan <Message id="noMatchingViews" />.

### Delete

Menghapus tampak yang Anda sebutkan: nama dan karakter wildcard, dipisahkan koma, dengan huruf besar atau kecil. Ia tidak menampilkan apa pun, atau <Message id="noMatchingViewNames" /> jika tidak ada yang cocok; Enter tidak menghapus apa pun.

### Orthographic

Menanyakan sisi yang akan dilihat, <Keyword id="Top" /> secara default, sehingga Enter di sana memberikan tampak denah: <Keyword id="Top" />, <Keyword id="Bottom" />, <Keyword id="Front" />, <Keyword id="BAck" />, <Keyword id="Left" /> atau <Keyword id="Right" />. Setiap tampak berdiri tegak: Top menampilkan X ke kanan dan Y ke atas, Front X ke kanan dan Z ke atas, dan Bottom, dilihat dari bawah, X ke kiri. Jika diketik pada prompt pertama, setiap sisi berfungsi tanpa opsi itu.

Setiap tampak juga memutar UCS menghadap Anda, dari sumbu dunia apa pun UCS sebelumnya, dengan titik asal di `0,0,0`, seperti opsi ortografis <Command id="UCS" />: setelah Front, bidang XY-nya adalah bagian depan, sehingga apa yang Anda gambar terletak datar di layar, dan UCS diberi nama `*FRONT*`. Setelah Top, UCS memiliki sumbu dunia, dengan nama `*TOP*`.

### Restore

Mengembalikan tampak yang disimpan menurut namanya, dengan huruf besar atau kecil: dari mana ia melihat, puntirannya (twist), pusatnya, serta tinggi dan lebarnya, yang dipaskan ke jendela seperti ukurannya sekarang. Ia juga mengembalikan UCS yang disimpan bersamanya, dan gaya visualnya, kecuali gaya 3D, yang membiarkan 2D Wireframe seperti semula. Nama yang tidak disimpan ditolak dan ditanyakan lagi, dan karakter wildcard menampilkan <Message id="invalidViewName" />.

### Save

Menyimpan tampak di layar dengan sebuah nama, beserta UCS dan gaya visualnya, dan menampilkan <Message id="viewUcsSaved" />. Nama yang sudah disimpan menanyakan apakah akan menggantinya, dengan No sebagai default. Nama dengan karakter wildcard, `<`, `>` atau tanda kutip menampilkan <Message id="invalidViewName" /> dan ditanyakan lagi; Enter tidak menyimpan apa pun.

### sEttings

Didaftar seperti di AutoCAD, tetapi belum ada di sini: ia menampilkan <Message id="invalidOptionKeyword" />.

### Window

Menyimpan jendela dari tampilan dengan sebuah nama, tanpa menampilkannya: berikan namanya, lalu dua sudut yang berseberangan. Tampak Window tidak menyimpan UCS, dan mengganti tampak dengan nama yang sama tanpa bertanya. Enter atau jawaban yang salah pada sudut menampilkan <Message id="invalidWindowSpecification" /> dan memulai jendela dari awal.

### SWiso

Isometrik barat daya: melihat ke bawah dari sudut depan kiri, sehingga terlihat bagian depan, sisi kiri dan bagian atas. UCS tetap seperti semula. Ini adalah tampak pada sesi ini.

### SEiso

Isometrik tenggara: melihat ke bawah dari sudut depan kanan, sehingga terlihat bagian depan, sisi kanan dan bagian atas. UCS tetap seperti semula.

### NEiso

Isometrik timur laut: melihat ke bawah dari sudut belakang kanan, sehingga terlihat bagian belakang, sisi kanan dan bagian atas. UCS tetap seperti semula.

### NWiso

Isometrik barat laut: melihat ke bawah dari sudut belakang kiri, sehingga terlihat bagian belakang, sisi kiri dan bagian atas. UCS tetap seperti semula.

## Missing

<Keyword id="sEttings" />: latar belakang tampak, snapshot layer, kategori, potongan langsung (live section), gaya visual yang diatur tersendiri, dan pilihan apakah tampak menyimpan UCS (di sini selalu). View Manager, yang dibuka VIEW di AutoCAD. Tampak perspektif. Jika belum ada yang digambar, tampak bawaan mempertahankan zoom, sedangkan AutoCAD membingkai batas gambar (limits). UCSORTHO dan UCSBASE sebagai variabel: tampak ortografis selalu menyelaraskan UCS, dari sumbu dunia. UCS yang diselaraskan dalam daftar <Keyword command="UCS" id="Previous" /> dari <Command id="UCS" />.

## Questions

### Cara menyimpan tampilan (view) di AutoCAD?

Ketik <Command id="-VIEW" />, lalu <Keyword id="Save" /> dan sebuah nama: tampak di layar disimpan, beserta UCS-nya. <Command id="-VIEW" />, <Keyword id="Restore" /> dan nama itu mengembalikannya. <Keyword id="Window" /> sebaliknya menyimpan jendela dari tampilan, yang dipilih dengan dua sudut.

### Cara membuat tampilan isometrik di AutoCAD?

Ketik <Command id="-VIEW" />, lalu <Keyword id="SWiso" /> untuk isometrik barat daya; <Keyword id="SEiso" />, <Keyword id="NEiso" /> dan <Keyword id="NWiso" /> memberikan tiga sudut lainnya. Atau pilih Isometrik barat daya (SW Isometric) di kontrol tampilan di kiri atas, atau klik sudut atas ViewCube. <Command id="VSCURRENT" /> dengan <Keyword command="VSCURRENT" id="Hidden" /> menyembunyikan tepi di belakang.

### Apa perintah untuk tampak atas di AutoCAD?

<Command id="-VIEW" />, lalu <Keyword id="Top" />, yang juga mengatur UCS ke sumbu dunia. <Command id="PLAN" /> sebaliknya melihat ke bawah pada UCS aktif, dan membiarkannya seperti semula.

### Kenapa UCS berubah setelah tampak depan?

Tampak ortografis memutar UCS menghadap Anda, agar apa yang Anda gambar terletak pada layar; tampak yang disimpan mengembalikan UCS yang disimpan bersamanya. <Command id="UCS" /> dan Enter kembali ke World; <Command id="U" /> mengembalikan tampilan beserta UCS-nya sekaligus.

### Di mana View Manager?

VIEW menjalankan <Command id="-VIEW" /> di baris perintah: tidak ada View Manager, tetapi tampak bernama tersedia, dengan <Keyword id="Save" />, <Keyword id="Restore" />, <Keyword id="Window" />, <Keyword id="Delete" /> dan <Keyword id="?" /> untuk mendaftarnya.
