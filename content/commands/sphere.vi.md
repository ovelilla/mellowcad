---
title: "Lệnh SPHERE (hình cầu) trong AutoCAD"
metaTitle: "Lệnh SPHERE vẽ hình cầu 3D trong CAD"
description: "Cách dùng lệnh SPHERE vẽ hình cầu 3D trong AutoCAD theo từng dòng nhắc: tâm và bán kính, Diameter, 3P, 2P, Ttr, và vì sao nó hiện thành các đường. Dùng thử."
figure: "Một hình cầu bán kính 25 vẽ từ tâm, nhìn từ hướng đông nam ở dạng hiển thị Khái niệm."
sourceHash: "c7bc67d1d847"
---

Lệnh SPHERE vẽ một khối rắn hình cầu 3D: cho tâm, rồi bán kính. Bán kính chọn bằng chuột được đọc trên mặt phẳng qua tâm, và bán kính trước được đề xuất làm mặc định mà Enter nhận, dùng chung với <Command id="CYLINDER" />, <Command id="CONE" /> và các khối cơ sở khác. Hình cầu nằm trên lớp hiện hành, và Hoàn tác lấy lại nó trong một bước.

Ở Khung dây 2D và Ẩn nét khuất, hình cầu được vẽ bằng các đường: kinh tuyến và vĩ tuyến, số lượng theo `ISOLINES`, và ngoài tâm ra không có gì khác để truy bắt điểm trên nó. <Command id="LIST" /> hiện vị trí và bán kính của nó, và bảng Thuộc tính cho phép gõ bán kính hoặc đường kính. Các grip của nó di chuyển nó và, tại mỗi điểm phần tư trên đường xích đạo, đặt bán kính. Đây là một khối rắn 3D dùng được với <Command id="UNION" />, <Command id="SUBTRACT" /> và phần còn lại của 3D trong MellowCAD, vốn chỉ có khối rắn và vẫn mới một phần.

## Options

### 3P

Ở dòng nhắc tâm: hỏi ba điểm, và hình cầu có tâm là tâm của đường tròn qua ba điểm đó, cùng bán kính với đường tròn.

### 2P

Ở dòng nhắc tâm: hỏi hai đầu của một đường kính, ở bất kỳ đâu trong không gian.

### Ttr

Ở dòng nhắc tâm: chọn hai đoạn thẳng, đường tròn hoặc cung tròn, với truy bắt Tiếp tuyến, và cho bán kính: tâm nằm trên đường tròn có bán kính đó tiếp xúc với cả hai, ở cao độ của chúng.

### Diameter

Ở dòng nhắc bán kính: hỏi đường kính thay vào, đề xuất hai lần bán kính trước.

## Missing

<Command id="EXPLODE" /> một hình cầu, mà AutoCAD biến thành bề mặt: MellowCAD không có bề mặt, nên lệnh báo không thể phá vỡ nó. Move, Rotate, Scale và Mirror từ một grip nóng, và các lệnh 3D riêng của nó (3DSCALE): <Command id="3DMOVE" /> và <Command id="3DROTATE" /> di chuyển và xoay nó. Đường bao ngoài mà `DISPSILH` của AutoCAD vẽ. Các dạng hiển thị mà <Command id="VSCURRENT" /> thiếu ngoài Khung dây 2D, Ẩn nét khuất và Khái niệm.

## Questions

### Cách vẽ hình cầu trong CAD?

Chạy SPHERE, cho tâm, rồi bán kính: `0,0,0` và `25` vẽ hình cầu trong phần minh họa. Xoay góc nhìn để thấy nó tròn, bằng một góc của ViewCube hoặc <Command id="-VIEW" /> và <Keyword command="VIEW" id="SEiso" />.

### Vì sao hình cầu trong CAD trông như đường tròn có các đường kẻ?

Khung dây 2D và Ẩn nét khuất vẽ hình cầu bằng kinh tuyến và vĩ tuyến của nó; trên mặt bằng, chúng là một đường tròn và các đường đi qua nó. <Command id="VSCURRENT" /> với <Keyword command="VSCURRENT" id="Conceptual" /> tô bóng nó, và `ISOLINES` đặt số đường hiện ra.

### Cách vẽ nửa hình cầu trong CAD?

Vẽ hình cầu, rồi cắt nó qua tâm bằng <Command id="SLICE" />: ba điểm trên mặt phẳng, hoặc <Keyword command="SLICE" id="XY" /> và tâm, rồi phía cần giữ.

### Cách vẽ hình cầu theo đường kính trong CAD?

Ở dòng nhắc bán kính, chọn <Keyword id="Diameter" /> và gõ đường kính. Với <Keyword id="2P" />, hai đầu của một đường kính cũng đặt được hình cầu.
