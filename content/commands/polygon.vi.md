---
title: "Lệnh POLYGON (đa giác) trong AutoCAD"
metaTitle: "Lệnh POLYGON (POL) vẽ đa giác trong CAD"
description: "Cách dùng lệnh POLYGON (POL) vẽ đa giác đều trong AutoCAD theo từng dòng nhắc: số cạnh, tâm, Inscribed hoặc Circumscribed, Edge. Dùng thử miễn phí."
figure: "Hai đường tròn bán kính 30, một lục giác nội tiếp đường tròn này và ngoại tiếp đường tròn kia, và một ngũ giác vẽ bằng Edge."
sourceHash: "90e1cc9a53c4"
---

Lệnh POLYGON vẽ một đa giác đều, mọi cạnh và mọi góc bằng nhau, dưới dạng một đa tuyến kín. Lệnh hỏi số cạnh, từ 3 đến 1024, rồi tâm và đa giác nội tiếp hay ngoại tiếp một đường tròn, rồi bán kính của đường tròn đó. Hoặc đa giác được dựng trên một cạnh của nó bằng Edge. Số cạnh và lựa chọn nội tiếp hay ngoại tiếp là mặc định của lệnh POLYGON kế tiếp trong bản vẽ đó. Bán kính gõ dưới dạng số vẽ cạnh dưới nằm ngang; bán kính cho bằng một điểm, chọn hoặc gõ vào, định cả kích thước lẫn góc xoay của đa giác. Trong lúc bạn nhập bán kính, đa giác đi theo con trỏ, với một đường nét đứt màu hổ phách từ tâm.

## Options

### Edge

Thay cho tâm: cho hai đầu của một cạnh, và đa giác được dựng từ cạnh đó theo chiều ngược kim đồng hồ.

### Inscribed

Các đỉnh nằm trên đường tròn: bán kính đi từ tâm đến một đỉnh. Là mặc định.

### Circumscribed

Các cạnh tiếp xúc với đường tròn tại trung điểm: bán kính đi từ tâm đến giữa một cạnh.

## Missing

Bước nhảy xoay: bán kính gõ dưới dạng số luôn vẽ cạnh dưới nằm ngang theo UCS, còn AutoCAD xoay nó theo góc của bước nhảy, SNAPANG.

## Questions

### Lệnh tắt của POLYGON trong CAD là gì?

`POL`, rồi Enter hoặc Space. Tên đầy đủ cũng dùng được, và `_POLYGON` trong AutoCAD ở bất kỳ ngôn ngữ nào.

### Cách vẽ lục giác trong CAD?

Chạy POLYGON, gõ `6` cho số cạnh, cho tâm, chọn <Keyword id="Inscribed" /> hoặc <Keyword id="Circumscribed" />, rồi gõ bán kính. Khoảng cách giữa hai cạnh đối của một lục giác ngoại tiếp bằng hai lần bán kính bạn gõ.

### Đa giác nội tiếp và ngoại tiếp khác nhau thế nào?

Với <Keyword id="Inscribed" />, các góc của đa giác chạm đường tròn, nên đa giác nằm trong đường tròn. Với <Keyword id="Circumscribed" />, các cạnh chạm đường tròn, nên đường tròn nằm trong đa giác. Cùng một bán kính, đa giác ngoại tiếp lớn hơn.

### Cách vẽ đa giác theo chiều dài cạnh trong CAD?

Chọn <Keyword id="Edge" /> và cho hai đầu của một cạnh: `0,0`, rồi chiều dài gõ theo tọa độ tương đối với điểm đó, như `40,0`. Các cạnh còn lại theo sau, ngược chiều kim đồng hồ.
