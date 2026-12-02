---
title: "Bài tập AutoCAD 3D: puly"
metaTitle: "Bài tập AutoCAD 3D: puly bằng lệnh REVOLVE"
description: "Dựng puly trong AutoCAD 3D: nửa mặt cắt là một đa tuyến kín, xoay quanh trục Y thành khối rắn, lời giải từng bước. Luyện tập 3D miễn phí online."
figure: "Nửa mặt cắt của puly bên cạnh trục của nó, có ghi kích thước khoảng cách tới trục."
model: "Puly dưới dạng khối rắn, nhìn từ hướng đông nam ở dạng hiển thị Khái niệm."
sourceHash: "f9c2a81b39fe"
---

Dựng puly này bằng cách xoay nửa mặt cắt của nó quanh trục, theo milimét: lỗ trục đường kính 20, moay-ơ dài 30 và đường kính 40, vách dày 10 và vành rộng 24, đường kính từ 90 đến 110, nằm giữa moay-ơ. Mặt cắt được vẽ theo khoảng cách tới trục, chạy dọc trục Y, nên mỗi đường kính được vẽ bằng một nửa của nó.

## Steps

### Vẽ nửa mặt cắt [#profile]

Trên lớp “Nét cơ bản”, một đa tuyến kín bằng lệnh <Command id="PLINE" /> từ `10,0`, mỗi điểm sau đó là một bước tính từ điểm trước: `10,0`, `0,10`, `25,0`, `0,-7`, `10,0`, `0,24`, `-10,0`, `0,-7`, `-25,0`, `0,10` và `-10,0`, rồi <Keyword command="PLINE" id="Close" />.

### Xoay hướng nhìn [#view]

<Command id="-VIEW" /> và <Keyword command="VIEW" id="SEiso" /> nhìn nó từ hướng đông nam và từ trên xuống; <Command id="VSCURRENT" /> và <Keyword command="VSCURRENT" id="Conceptual" /> tô bóng các mặt, cách thể hiện tốt nhất một chi tiết tiện.

### Tạo khối tròn xoay [#revolve]

Lệnh <Command id="REVOLVE" /> (tạo khối tròn xoay): chọn mặt cắt và nhấn Enter, rồi <Keyword command="REVOLVE" id="Y" />: trục Y là trục của puly. Enter nhận góc mặc định, trọn một vòng. <Command id="ZOOM" /> <Keyword command="ZOOM" id="Extents" /> đặt nó vừa khung nhìn, và tỷ lệ 0.8x để chừa khoảng trống xung quanh.
