---
title: "AutoCAD ATTDISP komutu"
metaTitle: "AutoCAD ATTDISP komutu: öznitelik görünürlüğü"
description: "AutoCAD ATTDISP blok özniteliklerini gösterir: Normal, görünmezleri de göstermek için ON, hepsini gizlemek için OFF. Çizimle kaydedilir. Ücretsiz deneyin."
figure: "Parça numaraları görünmez öznitelik olan iki masa: ATTDISP ON, bunları her masanın altında, görünen numaraların yanında gösterir."
sourceHash: "8821fdeb2077"
---

ATTDISP, çizimdeki blok referanslarının hangi öznitelikleri göstereceğini ayarlar. Ayarı sorar ve geçerli olanı önerir; yeni bir çizimde bu Normal'dir. Başka herhangi bir sözcük seçeneğin geçersiz olduğunu söyler ve yeniden sorar; Enter ayarı korur. Bir değişiklik bütün çizimi yeniden oluşturur (AutoCAD 2027'nin dediği gibi `Regenerating model.`) ve ATTMODE olarak çizimle birlikte kaydedilir; bu, <Command id="U" /> komutunun geri aldığı bir adımdır. Bir komutun içinde kesme işaretiyle yazıldığında orada da çalışır.

Yalnızca görüneni değiştirir: görünmez bir öznitelik değerini korur, gizlenmiş bir öznitelik de yine <Command id="ATTEDIT" /> ya da <Command id="EATTEDIT" /> ile düzenlenebilir.

## Options

### Normal

Her özniteliği tanımlandığı gibi gösterir: görünür olanları gösterir, <Command id="ATTDEF" /> komutunun <Keyword command="ATTDEF" id="Invisible" /> seçeneğiyle tanımlananları göstermez.

### ON

Görünmezler de dahil her özniteliği gösterir.

### OFF

Görünürler de dahil her özniteliği gizler.

## Questions

### AutoCAD'de görünmez öznitelikler nasıl gösterilir?

`ATTDISP` yazın ve <Keyword id="ON" /> seçin: görünmezler de dahil her öznitelik görünür. <Keyword id="Normal" /> onları yeniden gizler.

### Blok öznitelikleri neden görünmüyor?

<Command id="ATTDISP" />, her özniteliği gizleyen <Keyword id="OFF" /> durumunda olabilir, ya da <Keyword id="Normal" /> durumundadır ve öznitelikler görünmez olarak tanımlanmıştır. Hepsini görmek için <Keyword id="ON" /> seçin. Bloğunda hiç öznitelik olmayan bir referans, ayar ne olursa olsun hiçbirini göstermez.

### AutoCAD'de öznitelik değerleri nasıl gizlenir?

Bloğu oluşturmadan önce onları görünmez olarak tanımlayın: <Command id="ATTDEF" /> komutunun <Keyword command="ATTDEF" id="Invisible" /> modu. ATTDISP <Keyword id="OFF" />, bütün çizimdeki her özniteliği bir kerede gizler.
