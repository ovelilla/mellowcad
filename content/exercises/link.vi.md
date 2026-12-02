---
title: "Bài tập AutoCAD 2D: thanh nối với đường tiếp tuyến"
metaTitle: "Bài tập AutoCAD nâng cao: thanh nối, tiếp tuyến"
description: "Vẽ thanh nối trong AutoCAD: hai vấu nối bằng các đường tiếp tuyến nhờ truy bắt điểm Tangent, cắt bỏ các cung ở giữa và ghi kích thước. Miễn phí, online."
figure: "Thanh nối gồm hai vấu cách nhau 90, nối bằng các đường tiếp tuyến, có ghi kích thước."
sourceHash: "383984af61b7"
---

Vẽ thanh nối này, theo milimét: hai vấu cách nhau 90, bán kính 20 và 12, có lỗ bán kính 10 và 6, nối bằng các đường tiếp tuyến với cả hai, và các cung nằm giữa hai đường đó được cắt bỏ. Các đường tiếp tuyến dùng truy bắt điểm tiếp tuyến (Tangent) ở cả hai đầu; sau đó lệnh <Command id="TRIM" /> biến đường tròn của mỗi vấu thành một cung.

## Steps

### Vẽ các vấu [#bosses]

Trên lớp “Nét cơ bản”, bốn đường tròn bằng lệnh <Command id="CIRCLE" />, mỗi đường theo bán kính: `20` và `10` tại `0,0`, `12` và `6` tại `90,0`.

### Vẽ các đường tiếp tuyến [#tangents]

Lệnh <Command id="LINE" />, rồi gõ `_TAN`, truy bắt điểm tiếp tuyến (Tangent) cho một điểm, và chọn đường tròn lớn gần đỉnh của nó; gõ `_TAN` lần nữa và chọn đường tròn nhỏ gần đỉnh của nó. Đoạn thẳng tiếp xúc với cả hai. Làm tương tự ở phía dưới.

### Cắt các cung [#trim]

Lệnh <Command id="TRIM" /> (cắt xén): chọn mỗi vấu ở giữa hai đường, phía quay về vấu kia. Các cung bên trong biến mất và mỗi đường tròn thành một cung.

### Vẽ các đường tâm [#centreLines]

Trên lớp “Đường tâm”, trục qua cả hai tâm và một đường ngang qua mỗi vấu.

### Ghi kích thước [#dimensions]

Trên lớp “Kích thước”, khoảng cách giữa hai tâm bằng <Command id="DIMLINEAR" />, bán kính các vấu bằng <Command id="DIMRADIUS" /> và các lỗ của chúng bằng <Command id="DIMDIAMETER" />.
