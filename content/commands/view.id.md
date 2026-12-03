---
title: "Perintah VIEW di AutoCAD"
metaTitle: "Perintah VIEW di AutoCAD: tampak isometrik"
description: "Perintah VIEW (V, -VIEW) beralih ke enam tampak ortografis dan empat tampak isometrik, dan UCS yang diatur tampak ortografis. Coba gratis di browser."
figure: "Balok berundak yang digambar dalam denah: -VIEW dan SW Isometric, dan balok itu terlihat dari arah barat daya dan atas, dengan gaya visual Hidden."
sourceHash: "261c8657f5f7"
---

Perintah VIEW memutar tampilan ke salah satu dari sepuluh tampak bawaan AutoCAD: enam tampak ortografis, yang melihat lurus ke satu sisi model, dan empat tampak isometrik, yang melihat ke bawah dari satu sudut. Tidak ada yang bergerak di gambar. VIEW menjalankan <Command id="-VIEW" />, bentuk baris perintahnya: prompt pertamanya mendaftar <Keyword id="Orthographic" />, yang lalu menanyakan sisinya, dan ia juga langsung menerima nama tampak, seperti menu AutoCAD menjawabnya: <Command id="-VIEW" />, lalu <Keyword id="SWiso" />. Setiap tampak membingkai seluruh gambar dan menampilkan <Message id="regeneratingModel" />.

Kontrol tampilan di kiri atas gambar mendaftar sepuluh tampak yang sama dan menjalankan <Command id="-VIEW" />, dan sisi serta sudut ViewCube juga beralih ke tampak itu, dengan membiarkan UCS seperti semula. Setiap VIEW adalah satu langkah undo, sehingga <Command id="U" /> mengembalikan tampilan, beserta UCS yang diaturnya. Jika diketik dengan apostrof di dalam perintah lain, ia menolak dengan <Message id="requiresRegen" />. 3D di MellowCAD hanya berupa solid, dan masih parsial.

## Options

### Orthographic

Menanyakan sisi yang akan dilihat, <Keyword id="Top" /> secara default, sehingga Enter di sana memberikan tampak denah: <Keyword id="Top" />, <Keyword id="Bottom" />, <Keyword id="Front" />, <Keyword id="BAck" />, <Keyword id="Left" /> atau <Keyword id="Right" />. Setiap tampak berdiri tegak: Top menampilkan X ke kanan dan Y ke atas, Front X ke kanan dan Z ke atas, dan Bottom, dilihat dari bawah, X ke kiri. Jika diketik pada prompt pertama, setiap sisi berfungsi tanpa opsi itu.

Setiap tampak juga memutar UCS menghadap Anda, dari sumbu dunia apa pun UCS sebelumnya, dengan titik asal di `0,0,0`, seperti opsi ortografis <Command id="UCS" />: setelah Front, bidang XY-nya adalah bagian depan, sehingga apa yang Anda gambar terletak datar di layar, dan UCS diberi nama `*FRONT*`. Setelah Top, UCS memiliki sumbu dunia, dengan nama `*TOP*`.

### SWiso

Isometrik barat daya: melihat ke bawah dari sudut depan kiri, sehingga terlihat bagian depan, sisi kiri dan bagian atas. UCS tetap seperti semula. Ini adalah tampak pada sesi ini.

### SEiso

Isometrik tenggara: melihat ke bawah dari sudut depan kanan, sehingga terlihat bagian depan, sisi kanan dan bagian atas. UCS tetap seperti semula.

### NEiso

Isometrik timur laut: melihat ke bawah dari sudut belakang kanan, sehingga terlihat bagian belakang, sisi kanan dan bagian atas. UCS tetap seperti semula.

### NWiso

Isometrik barat laut: melihat ke bawah dari sudut belakang kiri, sehingga terlihat bagian belakang, sisi kiri dan bagian atas. UCS tetap seperti semula.

## Missing

Tampak bernama: <Keyword id="Orthographic" /> adalah satu-satunya opsi yang didaftar prompt pertama, sedangkan AutoCAD juga mendaftar `?`, Delete, Restore, Save, sEttings dan Window, dan nama yang diketik di sana ditolak. View Manager, yang dibuka VIEW di AutoCAD. Jika belum ada yang digambar, tampak mempertahankan zoom, sedangkan AutoCAD membingkai batas gambar (limits). UCSORTHO dan UCSBASE sebagai variabel: tampak ortografis selalu menyelaraskan UCS, dari sumbu dunia. UCS yang diselaraskan dalam daftar <Keyword command="UCS" id="Previous" /> dari <Command id="UCS" />.

## Questions

### Cara membuat tampilan isometrik di AutoCAD?

Ketik <Command id="-VIEW" />, lalu <Keyword id="SWiso" /> untuk isometrik barat daya; <Keyword id="SEiso" />, <Keyword id="NEiso" /> dan <Keyword id="NWiso" /> memberikan tiga sudut lainnya. Atau pilih Isometrik barat daya (SW Isometric) di kontrol tampilan di kiri atas, atau klik sudut atas ViewCube. <Command id="VSCURRENT" /> dengan <Keyword command="VSCURRENT" id="Hidden" /> menyembunyikan tepi di belakang.

### Apa perintah untuk tampak atas di AutoCAD?

<Command id="-VIEW" />, lalu <Keyword id="Top" />, yang juga mengatur UCS ke sumbu dunia. <Command id="PLAN" /> sebaliknya melihat ke bawah pada UCS aktif, dan membiarkannya seperti semula.

### Kenapa UCS berubah setelah tampak depan?

Tampak ortografis memutar UCS menghadap Anda, agar apa yang Anda gambar terletak pada layar. <Command id="UCS" /> dan Enter kembali ke World; <Command id="U" /> mengembalikan tampilan beserta UCS-nya sekaligus.

### Apakah tampak isometrik sama dengan gambar isometrik?

Tidak. Tampak isometrik melihat model 3D dari satu sudut. Gambar isometrik adalah 2D, digambar pada bidang-bidang isometrik dengan gaya isometrik SNAP, yang belum dimiliki MellowCAD.

### Di mana View Manager?

VIEW menjalankan <Command id="-VIEW" /> di baris perintah: tidak ada View Manager, dan tampak bernama (Save, Restore) belum ada di sini.
