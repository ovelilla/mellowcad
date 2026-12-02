---
title: "Lệnh WEDGE (hình nêm) trong AutoCAD"
metaTitle: "Lệnh WEDGE (WE) vẽ hình nêm 3D trong CAD"
description: "Lệnh WEDGE (WE) vẽ khối rắn hình nêm 3D theo từng dòng nhắc: hai góc và chiều cao, Center, Cube, Length và 2Point. Dùng thử miễn phí trên trình duyệt."
figure: "Một hình nêm 60 x 40 x 25, từ hai góc và chiều cao, mặt dốc hạ xuống từ phía góc thứ nhất, nhìn từ hướng đông nam ở dạng hiển thị Ẩn nét khuất."
sourceHash: "06fba2eeb7be"
---

Lệnh WEDGE (hình nêm) vẽ một khối rắn hình nêm 3D: một hình hộp có mặt trên dốc từ một đầu xuống đầu kia. Lệnh hỏi giống <Command id="BOX" />: góc thứ nhất, góc còn lại, rồi chiều cao. Đầu cao nằm ở góc thứ nhất, và mặt dốc hạ xuống theo trục X của UCS về phía góc còn lại; góc còn lại có X nhỏ hơn thì hình nêm quay ngược lại. Chiều cao dựng lên theo trục Z của UCS, chiều cao âm thì đi xuống. Chiều dài, chiều rộng và chiều cao là các mặc định của <Command id="BOX" />, mà Enter chấp nhận. Hình nêm nằm trên lớp hiện hành, và Hoàn tác lấy lại nó trong một bước.

<Command id="LIST" /> hiện vị trí, chiều dài, chiều rộng, chiều cao và góc xoay của nó, và bảng Thuộc tính cho phép nhập các giá trị đó. Grip của nó giống của <Command id="BOX" />. Nó là một khối rắn 3D cho <Command id="UNION" />, <Command id="SUBTRACT" /> và phần còn lại của 3D trong MellowCAD, vốn chỉ có khối rắn và vẫn chưa đầy đủ; <Command id="EXPLODE" /> biến nó thành một miền cho mỗi mặt.

## Options

### Center

Ở dòng nhắc đầu tiên: hỏi tâm, rồi một góc, <Keyword id="Cube" /> hoặc <Keyword id="Length" />. Hình nêm có tâm tại điểm đó, kể cả theo chiều cao, đầu cao nằm đối diện với góc đã cho.

### Cube

Ở dòng nhắc góc còn lại: hỏi một chiều dài và tạo hình nêm có mọi cạnh dài bằng đó. Khác với của <Command id="BOX" />, nó chạy theo trục X của UCS, ngược lại khi giá trị âm.

### Length

Ở dòng nhắc góc còn lại: hỏi chiều dài, theo trục X của UCS, rồi chiều rộng, theo trục Y; giá trị âm thì chạy ngược lại. Một điểm chỉ cho khoảng cách của nó, không bao giờ cho hướng.

### 2Point

Ở dòng nhắc chiều cao: hỏi hai điểm, và chiều cao là khoảng cách giữa chúng.

## Missing

Những gì <Command id="BOX" /> thiếu: Move, Rotate, Scale và Mirror từ một grip nóng, các lệnh 3D riêng của nó, các kích thước nét chấm trong lúc bạn cho góc, và các dạng hiển thị mà <Command id="VSCURRENT" /> thiếu. Ở hình chiếu bằng, truy bắt Endpoint dưới đầu cao tìm thấy góc của mặt trên, trong khi AutoCAD tìm thấy góc của mặt đáy.

## Questions

### Lệnh tắt của WEDGE trong CAD là gì?

`WE`. Gõ nó rồi nhấn Enter hoặc Space, sau đó cho góc thứ nhất, góc còn lại và chiều cao: `0,0`, `60,40` và `25` vẽ hình nêm trong phần minh họa.

### Hình nêm dốc về phía nào?

Hạ xuống từ phía góc thứ nhất, theo trục X của UCS. Để quay nó, cho góc còn lại ở X nhỏ hơn, việc này quay nó 180°, hoặc xoay nó sau đó bằng <Command id="ROTATE" />.

### Cách vẽ lăng trụ tam giác trong CAD?

Hình nêm chính là một lăng trụ tam giác: một tam giác vuông ở mỗi đầu, kéo dọc theo chiều rộng. Với tam giác bất kỳ khác, vẽ nó khép kín bằng <Command id="PLINE" /> rồi đùn nó bằng <Command id="EXTRUDE" />.

### Cách vẽ hình nêm từ tâm?

Chọn <Keyword id="Center" /> và cho điểm tâm, rồi một góc, <Keyword id="Cube" /> hoặc <Keyword id="Length" />: hình nêm có tâm tại điểm đó, kể cả theo chiều cao.
