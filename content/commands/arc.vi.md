---
title: "Lệnh ARC (vẽ cung tròn) trong AutoCAD"
metaTitle: "Lệnh ARC (A) vẽ cung tròn trong CAD: 3 điểm, tâm"
description: "Lệnh ARC (A) trong AutoCAD theo từng dòng nhắc: ba điểm, Start-Center-End hoặc Center-Start-End, và Ctrl để vẽ theo chiều kim đồng hồ. Dùng thử miễn phí."
figure: "Ba cung tròn: qua ba điểm, từ điểm đầu quanh một tâm đến điểm cuối, và từ một tâm, điểm đầu rồi điểm cuối của nó."
sourceHash: "af9b22e35456"
---

Mặc định, ARC vẽ cung tròn qua ba điểm: điểm đầu, một điểm cung đi qua và điểm cuối. Hoặc lệnh vẽ cung quanh một tâm, từ điểm đầu đến điểm cuối, như các nút Đầu, tâm, cuối và Tâm, đầu, cuối trên thanh Ribbon. Như trong AutoCAD, cung cho bằng tâm chạy ngược chiều kim đồng hồ từ điểm đầu, và điểm cuối chỉ xác định chỗ cung dừng: nó không cần nằm trên cung. Trong khi bạn đặt các điểm, cung đi theo con trỏ, với một đường nét đứt màu hổ phách từ điểm đầu hoặc từ tâm. Cung nằm trong mặt phẳng của điểm thứ nhất. Một cung không thể tạo được, ba điểm thẳng hàng hoặc điểm cuối trùng điểm đầu, báo <Message id="invalid" /> và không vẽ gì.

## Options

### Center

Tại dòng nhắc đầu tiên: chọn tâm trước, rồi điểm đầu và điểm cuối. Tại dòng nhắc thứ hai, sau điểm đầu: tâm đến tiếp theo, rồi điểm cuối. Ở điểm cuối của cả hai cách, giữ Ctrl để cung chạy theo chiều kim đồng hồ.

## Missing

Các lựa chọn kết thúc cung bằng Angle (góc), Length (chiều dài dây cung), Direction (hướng) hoặc Radius (bán kính) thay cho điểm cuối, và End ở điểm thứ hai, dẫn đến các lựa chọn đó; các nút trên thanh Ribbon cho những cách vẽ này cũng chưa có. Continue: Enter tại dòng nhắc đầu tiên, trong AutoCAD vẽ một cung tiếp tuyến với đoạn thẳng hoặc cung cuối cùng, ở đây kết thúc ARC. Ô góc ở tâm mà nhập liệu động hiện ở cuối một chế độ vẽ theo tâm.

## Questions

### Lệnh tắt vẽ cung tròn trong CAD là gì?

`A`, rồi Enter hoặc Space. Tên đầy đủ cũng dùng được, và `_ARC` trong AutoCAD ở bất kỳ ngôn ngữ nào.

### Cách vẽ cung tròn qua 3 điểm trong CAD?

Chạy ARC và chọn ba điểm: điểm đầu, một điểm bất kỳ mà cung đi qua, và điểm cuối. Đó là cách mặc định, không cần chọn lựa chọn nào.

### Vì sao cung tròn bị vẽ ngược chiều?

Cung vẽ bằng tâm chạy ngược chiều kim đồng hồ từ điểm đầu, như trong AutoCAD. Đổi chỗ điểm đầu và điểm cuối, hoặc giữ Ctrl khi chọn điểm cuối để cung chạy theo chiều kim đồng hồ.

### Cách vẽ cung tròn tiếp xúc với hai đường thẳng?

Dùng <Command id="FILLET" /> với một bán kính: lệnh vẽ cung tiếp tuyến với cả hai đường và cắt chúng đến cung. Với cung tiếp tuyến với đoạn trước nó, hãy vẽ trong một đa tuyến, bằng lựa chọn cung của <Command id="PLINE" />.
