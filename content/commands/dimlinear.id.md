---
title: "Dimensi di AutoCAD: perintah DIMLINEAR"
metaTitle: "Cara membuat dimensi di AutoCAD: DIMLINEAR"
description: "Cara DIMLINEAR (DLI) memberi dimensi, prompt demi prompt: dua titik asal atau satu objek, lalu garis ukur, horizontal atau vertikal. Coba gratis di browser."
figure: "Persegi panjang diberi dimensi dua kali: sisi atasnya dengan kedua sudutnya, sisi kanannya dengan Enter lalu memilih sisi itu."
sourceHash: "711a0bfcb4de"
---

DIMLINEAR mengukur jarak antara dua titik sepanjang X atau sepanjang Y dan menggambarnya sebagai dimensi: dua garis bantu, garis ukur dengan anak panahnya, dan hasil ukur di atasnya. Anda menentukan titik asal garis bantu pertama dan kedua, lalu letak garis ukur, dan letak itu menentukan arahnya, seperti di AutoCAD: di atas atau di bawah kedua titik, dimensi mengukur secara horizontal; di sampingnya, secara vertikal. Atau tekan Enter pada prompt pertama dan pilih garis, busur, segmen polyline, atau lingkaran: kedua ujungnya, atau diameter lingkaran, menjadi titik asal. Baris perintah lalu menyebutkan hasil ukurnya, dan perintah selesai.

Dimensi digambar dengan gaya dimensi aktif, ISO-25 pada gambar baru: koma sebagai pemisah desimal dan tanpa nol di belakang, seperti cara gambar metrik AutoCAD menuliskannya. <Command id="DIMHORIZONTAL" />, <Command id="DIMVERTICAL" />, dan <Command id="DIMROTATED" />, yang hanya dapat diketik, adalah DIMLINEAR yang dikunci pada satu arah.

## Options

### Text

Meminta teks yang ditulis sebagai pengganti hasil ukur, yang ditawarkan sebagai default: Enter mempertahankan hasil ukur. Dalam teks yang Anda ketik, `<>` mewakili hasil ukur, sehingga `<> mm` menuliskannya diikuti satuannya.

### Angle

Meminta sudut teks, yang kemudian digambar pada sudut itu, bukan sepanjang garis ukur. 0 mengembalikannya sepanjang garis.

### Horizontal

Mengukur sepanjang X di mana pun Anda meletakkan garis ukur, yang tetap horizontal; prompt kemudian hanya menawarkan <Keyword id="Text" /> dan <Keyword id="Angle" />.

### Vertical

Mengukur sepanjang Y di mana pun Anda meletakkan garis ukur, yang tetap vertikal.

### Rotated

Meminta sudut garis ukur, `0` secara default, dan mengukur jarak antara kedua titik asal menurut sudut itu. Pada sisi miring, sudut sisi itu sendiri memberi panjangnya, seperti <Command id="DIMALIGNED" />.

## Missing

Mtext: teks dimensi hanya satu baris, diatur dengan <Keyword id="Text" /> di baris perintah, tidak pernah di editor teks. Dengan sudut yang diatur oleh <Keyword id="Angle" />, AutoCAD meletakkan teks di tengah garis ukur; di sini teks tetap di atasnya, seperti tanpa sudut. Dimensi tidak asosiatif: dimensi tidak mengikuti objek yang diukurnya.

## Questions

### Apa singkatan perintah DIMLINEAR di AutoCAD?

`DLI`, atau `DIMLIN`, lalu Enter atau Space. Nama lengkapnya juga bisa, dan `_DIMLINEAR` di AutoCAD bahasa apa pun.

### Apa saja perintah dimensi di AutoCAD?

<Command id="DIMLINEAR" /> untuk jarak horizontal dan vertikal, <Command id="DIMALIGNED" /> untuk jarak sepanjang sisi miring, <Command id="DIMRADIUS" /> dan <Command id="DIMDIAMETER" /> untuk busur dan lingkaran, <Command id="DIMANGULAR" /> untuk sudut, <Command id="DIMCONTINUE" /> dan <Command id="DIMBASELINE" /> untuk rantai dimensi, <Command id="DIMSPACE" /> untuk meratakan jaraknya, dan <Command id="DIMSTYLE" /> untuk tampilannya. DIM di AutoCAD, yang membuat jenis apa pun dari satu prompt, dan QDIM, yang memberi dimensi banyak objek sekaligus, belum ada di MellowCAD.

### Kenapa dimensi tidak ikut berubah saat objeknya diubah?

Dimensi MellowCAD belum asosiatif, seperti yang disebutkan <Message id="nonAssociativeDimension" />: dimensi menyimpan titik yang diberikan kepadanya. Regangkan keduanya bersama-sama: tangkap ujung yang Anda pindahkan dan titik asal dimensi di sana dalam satu jendela crossing <Command id="STRETCH" />, dan hasil ukurnya dihitung ulang; atau seret grip titik asal ke tempat barunya.

### Cara mengubah ukuran teks dan anak panah dimensi?

Di gaya dimensi, seperti di AutoCAD: <Command id="DIMSTYLE" /> (`D`) membuka Pengelola gaya dimensi. Tinggi teks, ukuran anak panah, skala keseluruhan, dan jumlah desimal gaya aktif diatur di sana, dan setiap dimensi dengan gaya itu mengikutinya.
