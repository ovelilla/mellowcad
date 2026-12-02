---
title: "Bài tập AutoCAD 2D: bàn tròn và ghế"
metaTitle: "Bài tập AutoCAD 2D: bàn tròn, sáu ghế"
description: "Vẽ bàn tròn với sáu ghế trong AutoCAD: một ghế, rồi một dãy tròn quanh tâm bàn, và các kích thước, từng bước. Miễn phí, online."
figure: "Bàn tròn đường kính 120 với sáu ghế, trên mặt bằng, ghi kích thước theo centimet."
sourceHash: "1e307bf5e17a"
---

Vẽ một bàn tròn đường kính 120 với sáu ghế, theo centimet: mỗi ghế có mặt ngồi 44 × 40 với các góc bo 4 và lưng tựa sâu 8, mép trước cách mép bàn 8. Vẽ một ghế phía trên bàn và để một dãy tròn đặt cả sáu ghế. Tỷ lệ kích thước của bản vẽ được đặt cho đơn vị centimet.

## Steps

### Vẽ bàn [#table]

Trên lớp “Nét cơ bản”, lệnh <Command id="CIRCLE" /> tại `0,0`, <Keyword command="CIRCLE" id="Diameter" /> `120`.

### Vẽ một ghế [#chair]

Mặt ngồi, phía trên bàn: lệnh <Command id="RECTANG" /> với <Keyword command="RECTANG" id="Fillet" /> bằng `4`, từ `-22,68` tới `44,40` tính tiếp từ đó. Rồi lưng tựa, với bán kính bo đặt lại về `0`, từ `-22,108` tới `44,8` tính tiếp từ đó. Lệnh <Command id="RECTANG" /> giữ bán kính bo cho đến khi bạn thay đổi nó.

### Tạo dãy ghế [#array]

Lệnh <Command id="ARRAYPOLAR" /> (sao chép dãy tròn): chọn mặt ngồi và lưng tựa, nhấn Enter, cho tâm bàn, `0,0`, rồi <Keyword command="ARRAYPOLAR" id="Items" />, `6`. Mỗi ghế xoay theo khi được đặt, nên cả sáu ghế đều hướng vào bàn.

### Ghi kích thước [#dimensions]

Trên lớp “Kích thước”, lệnh <Command id="DIMDIAMETER" /> cho bàn, đặt ở bên trong, và <Command id="DIMLINEAR" /> cho chiều rộng của ghế phía trên, 44, và chiều sâu của nó tính cả lưng tựa, 48.
