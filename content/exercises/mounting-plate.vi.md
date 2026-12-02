---
title: "Bài tập AutoCAD 3D: tấm đế lắp"
metaTitle: "Bài tập AutoCAD 3D cơ bản: tấm đế lắp"
description: "Dựng tấm đế lắp trong AutoCAD 3D: các miền, một phép trừ cho các lỗ và một lần đùn tạo nên khối rắn, lời giải từng bước. Luyện tập 3D miễn phí online."
figure: "Đường bao của tấm, 100 × 60 với bốn lỗ, có ghi kích thước."
model: "Tấm dưới dạng khối rắn, dày 10, nhìn từ hướng đông nam với các nét khuất được ẩn."
sourceHash: "87b8f906b0fd"
---

Dựng một tấm đế lắp dày 10, theo milimét: đường bao 100 × 60 với các góc bo bán kính 8, và bốn lỗ đường kính 10 có tâm cách mép 15. Tấm bắt đầu ở dạng phẳng. Đường bao và các đường tròn trở thành miền, các lỗ được trừ đi khi tấm vẫn còn phẳng, và một lần đùn biến nó thành khối rắn cùng các lỗ.

## Steps

### Vẽ biên dạng [#profile]

Trên lớp “Nét cơ bản”, lệnh <Command id="RECTANG" /> với <Keyword command="RECTANG" id="Fillet" /> bằng `8`, từ `0,0` đến `100,60`. Rồi một đường tròn tại `15,15` với <Keyword command="CIRCLE" id="Diameter" /> bằng `10`, và dùng <Command id="COPY" /> sao chép nó từ tâm tới `70,0`, `70,30` và `0,30`.

### Tạo miền [#region]

Lệnh <Command id="REGION" /> (tạo miền) biến các đối tượng kín thành miền: chọn đường bao và bốn đường tròn, rồi Enter. Năm vòng kín, năm miền.

### Trừ các lỗ [#subtract]

Lệnh <Command id="SUBTRACT" /> (trừ khối): chọn miền của tấm và nhấn Enter, rồi chọn các miền của bốn đường tròn và Enter. Còn lại một miền, với bốn lỗ trong đó.

### Xoay hướng nhìn [#view]

<Command id="-VIEW" /> và <Keyword command="VIEW" id="SEiso" /> nhìn nó từ hướng đông nam và từ trên xuống; <Command id="VSCURRENT" /> và <Keyword command="VSCURRENT" id="Hidden" /> ẩn những gì bị các mặt che khuất. ViewCube cũng xoay hướng nhìn chỉ với một cú nhấp.

### Đùn tấm [#extrude]

Lệnh <Command id="EXTRUDE" /> (đùn): chọn miền, nhấn Enter và gõ chiều cao, `10`. Tấm thành một khối rắn, cùng với các lỗ. <Command id="ZOOM" /> <Keyword command="ZOOM" id="Extents" /> đặt nó vừa khung nhìn, và tỷ lệ 0.8x để chừa khoảng trống xung quanh.
