---
title: "Perintah ARRAYPOLAR di AutoCAD"
metaTitle: "Array polar di AutoCAD: perintah ARRAYPOLAR"
description: "Cara kerja ARRAYPOLAR di AutoCAD, prompt demi prompt: titik pusat, jumlah item, sudut antaritem atau sudut isian, item yang diputar. Coba gratis di browser."
figure: "Sebuah lubang pada flensa di-array mengelilingi titik pusat flensa: 8 item dalam satu putaran penuh."
sourceHash: "efed541dea7f"
---

ARRAYPOLAR menyalin pilihan objek mengelilingi titik pusat, sebagai satu objek array. Perintah ini meminta objek, menyebutkan jenis array dan apakah array asosiatif, meminta titik pusat dan langsung menampilkan array: 6 item dalam satu putaran penuh, masing-masing berputar saat mengelilingi pusat. Lalu satu prompt mengeditnya secara langsung sampai Enter membuatnya, melalui opsi-opsinya atau grip pratinjau, seperti di AutoCAD. Objek yang dipilih menjadi item pertamanya.

## Options

### ASsociative

<Keyword id="Yes" />, default-nya, membuat satu objek array, yang nanti bisa diubah dengan grip-nya dan palet Properti; <Keyword id="No" /> membuat salinan terpisah di samping objek yang dipilih. Jawabannya disimpan selama sesi, juga oleh ARRAYRECT dan ARRAYPATH.

### Items

Jumlah item, dari 1 sampai 32767; sudut yang diisinya tetap.

### Angle between

Sudut dari satu item ke item berikutnya. Sudut isian menjadi sebanyak langkah itu, arahnya tetap, dan menjadi satu putaran penuh begitu mencapai 360°.

### Fill angle

Sudut yang diisi item-item, positif berlawanan arah jarum jam dan negatif searah jarum jam; jumlah item tetap. Dalam satu putaran penuh, jarak antaritem adalah satu putaran dibagi jumlahnya; jika kurang, item terakhir jatuh di ujung sudut.

### ROTate items

<Keyword id="Yes" />, default-nya, memutar setiap item saat mengelilingi pusat; <Keyword id="No" /> hanya memindahkannya, sehingga setiap item menghadap seperti item pertama.

### eXit

Membuat array dan mengakhiri perintah, seperti Enter.

## Missing

Base point; Axis of rotation, untuk array mengelilingi sumbu di ruang; ROWs dan Levels, untuk cincin-cincin item dan salinan bertumpuk di Z; Expression, yang mengikat sebuah nilai ke parameter gambar. Menu grip array (Stretch Radius, Item Count, Fill Angle…) dan Ctrl untuk berganti di antaranya.

## Questions

### Cara membuat array polar di AutoCAD?

Ketik `ARRAYPOLAR`, pilih objek, tekan Enter dan pilih titik pusat; atau ketik `AR` untuk <Command id="ARRAY" /> dan pilih <Keyword command="ARRAY" id="POlar" /> setelah objek. Lalu pilih <Keyword id="Items" /> untuk menentukan jumlahnya, dan tekan Enter untuk membuatnya.

### Cara array objek pada sebagian lingkaran?

Pilih <Keyword id="Fill angle" /> dan ketik sudutnya: 180 menempatkan item-item pada setengah lingkaran berlawanan arah jarum jam, -180 searah jarum jam. Jumlah item tetap, yang pertama dan terakhir di masing-masing ujung sudut.

### Cara agar item tidak ikut berputar?

Pilih <Keyword id="ROTate items" /> dan jawab <Keyword id="No" />: setiap item dipindahkan mengelilingi pusat tanpa berputar.

### Cara mengubah radius array polar?

Pilih array itu dan seret grip perseginya di titik dasar mendekati atau menjauhi titik pusat: jarak ke titik pusat menjadi jari-jari baru. Atau ketik ulang Jari-jari di palet Properti.
