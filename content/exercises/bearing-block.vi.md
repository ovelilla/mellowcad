---
title: "Bài tập AutoCAD 3D: gối đỡ trục"
metaTitle: "Bài tập AutoCAD 3D nâng cao: gối đỡ trục"
description: "Dựng gối đỡ trục trong AutoCAD 3D: đùn, cộng khối, rồi trừ lỗ trục và hai lỗ bu lông là các hình trụ, lời giải từng bước. Luyện tập khối rắn 3D miễn phí online."
figure: "Gối đỡ trục trên hình chiếu bằng, 100 × 60, với kích thước của vấu, lỗ trục và các lỗ bu lông."
model: "Gối đỡ trục dưới dạng khối rắn, nhìn từ hướng đông nam ở dạng hiển thị Khái niệm."
sourceHash: "5579d6bd5a86"
---

Dựng gối đỡ trục này, theo milimét: một đế 100 × 60 với các góc bo bán kính 10, dày 12; một vấu đường kính 40 cao 40 đứng ở giữa; một lỗ trục đường kính 20 xuyên qua vấu và hai lỗ bu lông đường kính 10 xuyên qua đế, cách nhau 76. Đế và vấu được đùn từ đường bao của chúng và cộng thành một khối rắn; lỗ trục và các lỗ bu lông là những hình trụ được trừ khỏi khối đó.

## Steps

### Vẽ hình chiếu bằng [#plan]

Trên lớp “Nét cơ bản”, lệnh <Command id="RECTANG" /> với <Keyword command="RECTANG" id="Fillet" /> bằng `10`, từ `0,0` đến `100,60`, và một đường tròn tại tâm của nó, `50,30`, với <Keyword command="CIRCLE" id="Diameter" /> bằng `40`.

### Đùn đế và vấu [#extrude]

Lệnh <Command id="EXTRUDE" /> (đùn) đường bao cao `12`, rồi đường tròn cao `40`: hai khối rắn.

### Cộng khối [#union]

Lệnh <Command id="UNION" /> (cộng khối): chọn cả hai và nhấn Enter. Chúng thành một khối rắn.

### Vẽ các hình trụ [#holes]

Lỗ trục và một lỗ bu lông là các hình trụ, vẽ bằng lệnh <Command id="CYLINDER" />: lỗ trục tại `50,30`, <Keyword command="CYLINDER" id="Diameter" /> `20` và cao `40`; một lỗ bu lông tại `12,30`, đường kính `10` và cao `12`. Rồi dùng <Command id="COPY" /> sao chép lỗ từ `12,30` tới `76,0` tính tiếp từ đó.

### Trừ khối [#subtract]

Lệnh <Command id="SUBTRACT" /> (trừ khối): chọn khối và nhấn Enter, rồi chọn ba hình trụ và Enter. Lỗ trục và các lỗ bu lông xuyên suốt.

### Xoay hướng nhìn [#view]

<Command id="-VIEW" /> và <Keyword command="VIEW" id="SEiso" />, <Command id="VSCURRENT" /> và <Keyword command="VSCURRENT" id="Conceptual" />, rồi <Command id="ZOOM" /> <Keyword command="ZOOM" id="Extents" /> và 0.8x để đặt khối vừa khung nhìn.
