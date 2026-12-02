---
title: "Bài tập AutoCAD 2D: giá đỡ chữ L"
metaTitle: "Bài tập AutoCAD 2D cơ bản: giá đỡ chữ L"
description: "Vẽ giá đỡ chữ L trong AutoCAD bằng tọa độ tương đối: đường bao, bo góc, hai lỗ và kích thước song song, lời giải từng bước. Luyện tập miễn phí online."
figure: "Giá đỡ chữ L, 100 × 80, ghi kích thước từ góc dưới bên trái."
sourceHash: "5c7cd5d57c92"
---

Vẽ giá đỡ này, theo milimét: dài 100, chân đế cao 20 và thân đứng rộng 30, cao 80, góc trong bo bán kính 10, một lỗ đường kính 8 ở chân đế và một lỗ đường kính 10 ở thân đứng, mỗi lỗ nằm giữa nhánh của nó. Đường bao là một lượt lệnh <Command id="LINE" />, mỗi điểm gõ theo khoảng cách tính từ điểm trước, và các kích thước của nó đều bắt đầu từ góc dưới bên trái.

## Steps

### Vẽ đường bao [#outline]

Trên lớp “Nét cơ bản”, lệnh <Command id="LINE" /> từ `0,0`, rồi mỗi điểm là một bước tính từ điểm trước: `100,0`, `0,20`, `-70,0`, `0,60` và `-30,0`. <Keyword command="LINE" id="Close" /> vẽ cạnh cuối về điểm đầu và kết thúc lệnh.

### Bo góc trong [#fillet]

Lệnh <Command id="FILLET" /> (bo góc): chọn <Keyword command="FILLET" id="Radius" />, gõ `10`, rồi chọn hai đoạn thẳng gặp nhau ở góc trong, cạnh trên của chân đế và cạnh bên của thân đứng.

### Vẽ các lỗ [#holes]

Hai đường tròn bằng lệnh <Command id="CIRCLE" />, mỗi đường theo <Keyword command="CIRCLE" id="Diameter" /> của nó: `8` tại `80,10`, ở chân đế, và `10` tại `15,65`, ở thân đứng.

### Ghi kích thước [#dimensions]

Trên lớp “Kích thước”, lệnh <Command id="DIMLINEAR" /> từ `0,0` tới lỗ ở chân đế, `80,10`, đặt ở dưới: 80. Lệnh <Command id="DIMBASELINE" /> (ghi kích thước song song) tiếp tục từ cùng đường gióng thứ nhất: gõ đầu bên phải, `#100,0`, trong đó # tính từ gốc tọa độ, rồi Enter hai lần để kết thúc. Làm tương tự dọc cạnh trái, tới lỗ phía trên rồi tới đỉnh, `#0,80`. Lệnh <Command id="DIMRADIUS" /> cho góc bo và <Command id="DIMDIAMETER" /> cho từng lỗ là xong.
