---
title: "Bài tập AutoCAD 2D: thửa đất"
metaTitle: "Bài tập AutoCAD: diện tích và cạnh thửa đất"
description: "Vẽ thửa đất trong AutoCAD từ chiều dài và góc của các cạnh bằng tọa độ cực, rồi đo diện tích và ghi kích thước. Miễn phí, từng bước, online."
figure: "Một thửa đất năm cạnh, theo mét, có kích thước từng cạnh và một góc."
sourceHash: "f5542a75eef7"
---

Vẽ thửa đất này, theo mét, từ chiều dài và hướng của các cạnh: 40 ở 0°, 30 ở 80°, 35 ở 155° và 25 ở 230°, rồi quay về điểm đầu. Đo diện tích và chu vi của nó, và ghi kích thước từng cạnh cùng góc tại đỉnh thứ hai. Tọa độ cực, một chiều dài và một góc, vẽ mỗi cạnh từ đầu mút của cạnh trước. Tỷ lệ kích thước của bản vẽ được đặt cho đơn vị mét.

## Steps

### Vẽ ranh giới [#boundary]

Trên lớp “Nét cơ bản”, lệnh <Command id="PLINE" /> (vẽ đa tuyến) từ `0,0`, rồi mỗi cạnh theo chiều dài và góc của nó: `40<0`, `30<80`, `35<155` và `25<230`, mỗi cạnh tính từ điểm trước. <Keyword command="PLINE" id="Close" /> vẽ cạnh thứ năm và khép kín ranh giới: một đối tượng duy nhất, mà lệnh <Command id="AREA" /> đo được.

### Đo diện tích [#area]

Lệnh <Command id="AREA" /> (đo diện tích), rồi <Keyword command="AREA" id="Object" />, và chọn ranh giới: dòng lệnh cho biết diện tích, theo mét vuông, và chu vi của nó.

### Ghi kích thước [#dimensions]

Trên lớp “Kích thước”, lệnh <Command id="DIMALIGNED" /> và Enter ở dòng nhắc đầu tiên: sau đó lệnh hỏi một đối tượng, và chọn một cạnh sẽ ghi kích thước cạnh đó, song song với nó. Đặt mỗi kích thước ở phía ngoài thửa đất. Lệnh <Command id="DIMANGULAR" /> cho hai cạnh gặp nhau tại `40,0` ghi góc giữa chúng, 100°.
