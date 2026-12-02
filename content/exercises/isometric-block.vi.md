---
title: "Bài tập AutoCAD hình chiếu trục đo: khối bậc"
metaTitle: "Bài tập vẽ isometric trong CAD: khối bậc"
description: "Vẽ khối bậc trong hình chiếu trục đo trong AutoCAD bằng LINE và tọa độ cực theo các trục 30°, 90° và 150°, rồi ghi kích thước. Miễn phí, từng bước, online."
figure: "Một khối bậc trong hình chiếu trục đo, dài 60, sâu 40 và cao 40, kích thước ghi dọc theo các cạnh."
sourceHash: "c1039d3b5e97"
---

Vẽ khối bậc này trong hình chiếu trục đo, theo milimét: dài 60, sâu 40 và cao 40, với một bậc sâu 20 và cao 20 dọc mặt trước. Mọi cạnh đều chạy theo một trong các trục đo: 30° và 210° cho chiều dài, 150° và 330° cho chiều sâu, 90° và 270° cho chiều cao. MellowCAD chưa có chế độ vẽ isometric của AutoCAD, tức bước nhảy isometric và đường tròn isometric, nên các cạnh là những đoạn thẳng gõ bằng tọa độ cực, một chiều dài và một góc.

## Steps

### Vẽ mặt trước của bậc [#front]

Trên lớp “Nét cơ bản”, lệnh <Command id="LINE" /> từ `0,0`, góc dưới phía trước: `60<30`, `20<90`, `60<210`, rồi <Keyword command="LINE" id="Close" />.

### Vẽ mặt bên [#side]

Lại từ `0,0`, mặt bên trái: `40<150`, `40<90`, `20<330`, `20<270` và `20<330`. Enter kết thúc đoạn thẳng trên cạnh trước của bậc.

### Vẽ mặt trên [#top]

Phần còn lại bắt đầu tại các góc đã vẽ: gõ `_END`, truy bắt điểm cuối (Endpoint) cho một điểm, và chọn góc đó. Từ góc trên bên phải của mặt trước: `20<150`, `20<90`, `20<150` và `60<210`. Rồi hai đoạn `60<210`, từ chân của mặt đứng bậc và từ đỉnh của nó.

### Ghi kích thước [#dimensions]

Trên lớp “Kích thước”, lệnh <Command id="DIMALIGNED" /> (ghi kích thước xiên) dọc theo các cạnh, mỗi kích thước đặt bên cạnh mà nó đo: 60 và 40 ở dưới, 40 dọc bên trái, 20 dọc bên phải.
