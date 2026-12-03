---
title: "Perintah PLINE di AutoCAD"
metaTitle: "Cara PLINE di AutoCAD (PL): polyline dan opsi"
description: "Perintah PLINE (PL) menggambar polyline, prompt demi prompt: garis dan busur dalam satu polyline, Width, Halfwidth, Length, Close, Undo. Coba gratis di browser."
figure: "Sebuah garis, busur yang bersinggungan, dan garis kembali, lalu kepala selebar 10 yang menyempit ke 0: satu polyline."
sourceHash: "216b83656483"
---

Perintah PLINE menggambar polyline: satu objek yang terdiri atas segmen lurus dan busur yang tersambung ujung ke ujung, masing-masing dengan lebarnya. Setelah titik awal, perintah ini menampilkan lebar yang aktif; lalu setiap titik menambah satu segmen, sampai Enter atau <Keyword id="Close" /> mengakhirinya. Seperti di AutoCAD, perintah ini mulai dengan garis: <Keyword id="Arc" /> beralih ke busur, masing-masing bersinggungan dengan segmen sebelumnya, dan <Keyword id="Line" /> kembali ke garis. Enter pada titik awal melanjutkan dari ujung garis, busur atau polyline yang terakhir digambar.

## Options

### Arc

Mode busur: setiap titik ujung menggambar busur yang bersinggungan dengan segmen terakhir, atau, sebagai segmen pertama, berangkat searah ujung garis, busur atau polyline yang terakhir digambar. Tahan Ctrl untuk membalik arahnya. Opsi-opsi di bawah membentuk busur berikutnya.

### Close

Muncul setelah ada satu segmen: menutup polyline kembali ke titik awalnya dan mengakhiri perintah; dalam mode busur, dengan busur yang bersinggungan.

### Halfwidth

Seperti <Keyword id="Width" />, tetapi setiap lebar diukur dari tengah segmen ke tepinya.

### Length

Garis sepanjang yang Anda berikan, mengikuti arah polyline: sepanjang segmen terakhir, atau bersinggungan dengan busur terakhir. Panjang negatif berbalik arah.

### Undo

Membatalkan segmen terakhir dan melanjutkan dalam mode segmen sebelumnya. Jika tidak ada lagi, perintah ini menampilkan <Message id="allSegmentsUndone" />

### Width

Lebar awal, lalu lebar akhir, masing-masing diketik atau diambil dari verteks terakhir: 10 ke 0 menyempit menjadi satu titik, seperti anak panah. Lebar akhir berlaku untuk segmen berikutnya dan, sebagai PLINEWID, untuk PLINE berikutnya.

### Angle

Mode busur: sudut pusat busur, lalu titik ujungnya, titik pusatnya atau jari-jarinya.

### Center

Mode busur: titik pusat busur, lalu titik ujungnya, sudut pusatnya atau panjang tali busurnya.

### Direction

Mode busur: arah busur meninggalkan verteks terakhir, sebagai ganti arah singgung, lalu titik ujungnya.

### Line

Mode busur: kembali ke segmen lurus.

### Radius

Mode busur: jari-jari busur, lalu titik ujungnya atau sudut pusatnya. Jari-jari negatif menggambar busur besar.

### Second pt

Mode busur: satu titik yang dilewati busur, lalu titik ujungnya: busur melalui tiga titik.

## Missing

PLINEGEN: polyline baru menerapkan jenis garisnya segmen demi segmen, seperti dengan PLINEGEN 0 (opsi Ltype gen dari PEDIT menyalakannya untuk satu polyline). Jenis garis putus-putus pada segmen yang lebar digambar penuh. Pratinjau segmen yang lebar tidak digambar dengan warna yang lebih redup, dan prompt busur ditulis dalam satu baris, sedangkan AutoCAD memecahnya menjadi dua.

## Questions

### Apa singkatan perintah PLINE di AutoCAD?

`PL`, lalu Enter atau Space. Nama lengkapnya juga berfungsi, dan `_PLINE` di AutoCAD bahasa apa pun.

### Cara membuat polyline melengkung di AutoCAD?

Pilih <Keyword id="Arc" />: setiap titik lalu mengakhiri busur yang bersinggungan dengan segmen sebelumnya, sampai <Keyword id="Line" />. Untuk menghaluskan polyline yang sudah digambar melalui verteksnya, gunakan <Command id="PEDIT" /> dengan opsi <Keyword command="PEDIT" id="Fit" /> atau <Keyword command="PEDIT" id="Spline" />.

### Kenapa polyline tergambar tebal?

Lebar yang diberikan pada PLINE sebelumnya dipertahankan, dan polyline berikutnya mulai dengan lebar itu, seperti yang ditampilkan baris setelah titik awalnya. Pilih <Keyword id="Width" /> dan ketik 0 dua kali untuk menggambar tipis lagi. Jika <Command id="FILL" /> mati, polyline yang lebar tampil sebagai garis tepi saja.

### Cara menyambung garis menjadi polyline di AutoCAD?

Jalankan <Command id="JOIN" /> dan pilih garis, busur dan polyline yang bertemu ujung ke ujung: setiap rangkaian menjadi satu polyline. Atau jalankan <Command id="PEDIT" /> pada sebuah garis, jawab <Keyword command="PEDIT" id="Yes" /> untuk mengubahnya menjadi polyline, lalu tambahkan sisanya dengan <Keyword command="PEDIT" id="Join" />.

### Cara mengetahui luas atau panjang polyline di AutoCAD?

Jalankan <Command id="AREA" />, tekan Enter untuk <Keyword command="AREA" id="Object" /> dan klik polyline-nya: polyline tertutup melaporkan luas dan kelilingnya, polyline terbuka panjangnya.
