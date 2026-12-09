---
title: "AutoCAD COPYCLIP komutu"
metaTitle: "AutoCAD'de kopyala yapıştır: COPYCLIP (Ctrl+C)"
description: "AutoCAD COPYCLIP (Ctrl+C) nasıl kullanılır: CUTCLIP, COPYBASE ve PASTECLIP ile nesneleri panoya kopyalayıp bir noktaya yapıştırın. Ücretsiz deneyin."
figure: "Bir plakadaki deliğe COPYCLIP, ardından 65,20 noktasına PASTECLIP: kopya sol alt köşesiyle oraya yerleşir ve ikinci bir delik olur."
sourceHash: "f84c995e7c2b"
---

COPYCLIP, seçtiğiniz nesneleri kullandıkları katman, stil ve bloklarla birlikte panoya kopyalar; çizim değişmez, komuttan önce seçili olan nesneler de seçili kalır. Ctrl+C tuşları komutu çalıştırır ve o anda çalışan bir komutu iptal eder. Ardından <Command id="PASTECLIP" /> (Ctrl+V) bir ekleme noktası ister: nesneler imleci izler ve sınırlarının sol alt köşesi bu noktaya gelecek şekilde, geçerli UCS'de yerleşir; tümü <Command id="U" /> ile geri alınan tek bir adımdır. Aynı çizime ya da başka bir çizime yapıştırabilirsiniz: pano sistemin panosudur, bu yüzden başka bir sekmedeki çizim de onu okuyabilir, yeter ki tarayıcı sayfanın panoyu okumasına izin versin. Yapıştırılan bir katman, stil ya da blok çizimde zaten bulunan biriyle aynı adı taşıyorsa çizimin kendi tanımı kullanılır.

<Command id="CUTCLIP" /> (Ctrl+X) nesneleri kopyalar ve ERASE gibi siler. <Command id="COPYBASE" /> (Ctrl+Shift+C) önce bir temel nokta ister; PASTECLIP de nesneleri köşelerine göre değil bu noktaya göre yerleştirir, böylece tam istediğiniz yere gelirler. Ctrl+A çizimdeki tüm nesneleri seçer.

## Missing

PASTEBLOCK ve CUTBASE; bu yüzden Ctrl+Shift+V ve Ctrl+Shift+X, Ctrl+Shift+A gibi, tarayıcıya bırakılır. PASTEORIG, PASTESPEC, nesneleri pencereler arasında sürüklemek ve başka bir programdan yapıştırılan yazının çok satırlı yazı olarak eklenmesi. PASTECLIP'in ekleme noktasındaki gizli INSERT seçenekleri; bu yüzden yapıştırılan nesneler yerleşirken ölçeklenemez, döndürülemez ya da patlatılamaz.

## Questions

### AutoCAD'de COPY ile COPYCLIP arasındaki fark nedir?

<Command id="COPY" /> kopyaları aynı çizime, bir temel noktadan ikinci bir noktaya yerleştirir. COPYCLIP ise nesneleri panoya alır; bunlar PASTECLIP ile bu çizime ya da başka bir çizime yapıştırılır.

### AutoCAD'de temel noktayla nasıl kopyalanır?

Ctrl+Shift+C tuşlarına basın ya da `COPYBASE` yazın, temel noktayı verin ve nesneleri seçin. Ardından Ctrl+V onları bu noktaya göre yerleştirir.

### Nesneler bir çizimden diğerine nasıl kopyalanır?

Nesneleri seçip Ctrl+C tuşlarına basın, diğer çizimi açıp Ctrl+V tuşlarına basın, sonra ekleme noktasını seçin. Katmanları, stilleri ve blokları da onlarla birlikte gelir.

### AutoCAD'de yapıştırma neden çalışmıyor?

Tarayıcı, sayfanın panoyu okuyup okuyamayacağını sorabilir: izin verin. İzin verilmezse PASTECLIP aynı sayfada en son kopyalananı yapıştırır. Hiçbir şey kopyalanmamışsa hiçbir şey yapıştırmaz.
