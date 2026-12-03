---
title: "Perintah ARRAYRECT di AutoCAD"
metaTitle: "Array persegi panjang di AutoCAD: ARRAYRECT"
description: "Cara kerja ARRAYRECT di AutoCAD, prompt demi prompt: kolom, baris dan level, jaraknya, asosiatif atau tidak. Coba gratis di browser."
figure: "Sebuah persegi dan lingkarannya dalam 5 kolom dan 3 baris, berjarak 16 dan 14: jumlahnya diberikan, lalu jaraknya."
sourceHash: "27ed7142411e"
---

ARRAYRECT menyalin pilihan objek dalam kolom dan baris, dan dalam level jika diinginkan, sebagai satu objek array. Perintah ini meminta objek, menyebutkan jenis array dan apakah array asosiatif, dan langsung menampilkannya: 4 kolom sepanjang X UCS dan 3 baris sepanjang Y-nya, berjarak satu setengah kali ukuran pilihan. Lalu satu prompt mengeditnya secara langsung sampai Enter membuatnya, melalui opsi-opsinya atau grip pratinjau, seperti di AutoCAD: klik salah satu panahnya, lalu klik tujuan panah itu atau ketik angka, untuk menentukan jumlah atau jarak. Escape di sana juga membuat array. Objek yang dipilih menjadi item pertamanya.

## Options

### ASsociative

<Keyword id="Yes" />, default-nya, membuat satu objek array: grip-nya dan palet Properti mengubahnya nanti, dan <Command id="EXPLODE" /> memecahnya menjadi item-item. <Keyword id="No" /> membuat salinan terpisah di samping objek yang dipilih. Jawabannya disimpan selama sesi, juga oleh ARRAYPOLAR dan ARRAYPATH.

### COUnt

Jumlah kolom, lalu jumlah baris, masing-masing dari 1 sampai 32767.

### Spacing

Jarak antarkolom, lalu antarbaris, negatif ke kiri atau ke bawah. Atau <Keyword id="Unit cell" />: dua sudut persegi panjang yang sisi-sisinya adalah kedua jarak tersebut.

### COLumns

Jumlah kolom dan jarak antarkolom.

### Rows

Jumlah baris, jarak antarbaris, dan elevasi yang dinaikkan setiap baris terhadap baris sebelumnya.

### Levels

Salinan yang ditumpuk sepanjang Z UCS: jumlah level, lalu jarak antarlevel, atau dengan <Keyword id="Total" /> jarak dari level pertama ke level terakhir.

### eXit

Membuat array dan mengakhiri perintah, seperti Enter.

## Missing

Base point; Total pada jarak antarkolom dan antarbaris (Levels memilikinya); Expression, yang mengikat sebuah nilai ke parameter gambar. ARRAYEDIT dan ARRAYCLOSE, yang mengedit sumber array atau mengganti item-itemnya. Karena itu tab Array yang terbuka saat array dipilih tidak memiliki Base Point, Options atau Tutup array. Menu grip array (Column Count, Total Column Spacing, Axis Angle…) dan Ctrl untuk berganti di antaranya, sehingga jarak total atau sudut sumbu tidak bisa diatur dari grip; grip juga tidak menulis barisnya di baris perintah. X dasar dan Y dasar di palet tidak bisa diketik ulang.

## Questions

### Cara memulai array persegi panjang di AutoCAD?

Ketik `ARRAYRECT`, yang tidak memiliki singkatan, atau `AR` untuk <Command id="ARRAY" /> lalu Enter di pertanyaannya, karena persegi panjang adalah default-nya. Pilih objek dan tekan Enter: array langsung digambar, siap diedit.

### Cara mengatur jarak antarbaris dan antarkolom?

Pilih <Keyword id="Spacing" /> dan ketik jarak antarkolom, lalu antarbaris; jarak negatif mengarah ke kiri atau ke bawah. Dengan <Keyword id="Unit cell" />, dua sudut memberikan keduanya sekaligus. Atau seret panah-panah di kolom dan baris kedua.

### Cara membuat salinan array menjadi objek terpisah?

Pilih <Keyword id="ASsociative" /> dan jawab <Keyword id="No" /> sebelum menekan Enter: setiap salinan menjadi objek tersendiri. Array asosiatif bisa dipecah menjadi item-itemnya nanti dengan <Command id="EXPLODE" />.

### Cara membuat array 3D?

Pilih <Keyword id="Levels" />: baris dan kolom disalin ke atas sepanjang Z UCS, sebanyak level yang Anda sebutkan, dengan jarak yang Anda berikan. <Keyword id="Rows" /> juga meminta elevasi, yang menaikkan setiap baris di atas baris sebelumnya.
