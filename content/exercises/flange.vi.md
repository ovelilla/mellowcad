---
title: "Bài tập AutoCAD 2D: mặt bích"
metaTitle: "Bài tập AutoCAD cơ khí: mặt bích có rãnh then"
description: "Vẽ mặt bích trong AutoCAD: lỗ trục có rãnh then cắt vào, tám lỗ sắp theo dãy tròn, đường tâm và đường kính, lời giải từng bước. Miễn phí, online."
figure: "Mặt bích đường kính 140, với rãnh then, tám lỗ và các kích thước đường kính."
sourceHash: "32f94d57ae25"
---

Vẽ mặt bích này, theo milimét: đường kính 140, một lỗ trục đường kính 60 có rãnh then rộng 16 với đỉnh rãnh cách tâm 36, tám lỗ đường kính 14 trên đường tròn tâm lỗ đường kính 110, và các đường tâm. Rãnh then là một hình chữ nhật được cắt vào lỗ trục; các lỗ là một đường tròn và một dãy tròn.

## Steps

### Vẽ các đường tròn [#circles]

Trên lớp “Nét cơ bản”, hai đường tròn tại `0,0`, mỗi đường theo <Keyword command="CIRCLE" id="Diameter" /> của nó: `140` và `60`.

### Cắt rãnh then [#keyway]

Lệnh <Command id="RECTANG" /> từ `-8,20` tới `16,16` tính tiếp từ đó: nó cắt ngang lỗ trục. Lệnh <Command id="TRIM" /> (cắt xén) cắt một đối tượng tại chỗ các đối tượng khác cắt qua nó: chọn cung của lỗ trục nằm giữa hai cạnh của hình chữ nhật, rồi cạnh dưới của hình chữ nhật, phần nằm trong lỗ trục. Phần còn lại là rãnh then, với hai cạnh bên và đỉnh của nó.

### Tạo dãy lỗ [#holes]

Một lỗ trên đường tròn tâm lỗ: một đường tròn tại `55<22.5`, cách gốc 55 ở góc 22.5°, với <Keyword command="CIRCLE" id="Diameter" /> bằng `14`. Lệnh <Command id="ARRAYPOLAR" /> (sao chép dãy tròn): chọn nó, nhấn Enter và cho tâm, `0,0`; <Keyword command="ARRAYPOLAR" id="ASsociative" /> và <Keyword command="ARRAYPOLAR" id="No" /> để lại tám đường tròn rời nhau, mà kích thước có thể chọn được, và <Keyword command="ARRAYPOLAR" id="Items" />, `8`, rải chúng quanh trọn đường tròn. Rồi trên lớp “Đường tâm”, vẽ đường tròn tâm lỗ tại `0,0`, đường kính `110`.

### Vẽ các đường tâm [#centreLines]

Vẫn trên lớp “Đường tâm”, hai đoạn thẳng bằng <Command id="LINE" /> qua tâm, dài 156: từ `-78,0`, `156,0` theo chiều ngang; từ `0,-78`, `0,156` hướng lên.

### Ghi kích thước [#dimensions]

Trên lớp “Kích thước”, lệnh <Command id="DIMDIAMETER" /> cho lỗ trục, một lỗ, đường tròn tâm lỗ và đường bao, mỗi lần chọn ở chỗ chưa có kích thước nào cắt qua, rồi <Command id="DIMLINEAR" /> ngang qua đỉnh rãnh then: 16.
