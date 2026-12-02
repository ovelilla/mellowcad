---
title: "Lệnh ARRAYPOLAR (dãy tròn) trong AutoCAD"
metaTitle: "Lệnh ARRAYPOLAR: sao chép dãy tròn trong CAD"
description: "Lệnh ARRAYPOLAR trong AutoCAD theo từng dòng nhắc: tâm, số phần tử, góc giữa các phần tử hoặc góc trải, xoay phần tử. Dùng thử miễn phí ngay trên trình duyệt."
figure: "Một lỗ trên mặt bích được sao chép dãy quanh tâm mặt bích: 8 phần tử trên một vòng đầy đủ."
sourceHash: "efed541dea7f"
---

ARRAYPOLAR sao chép một nhóm đối tượng đã chọn quanh một điểm tâm, thành một đối tượng dãy. Lệnh hỏi các đối tượng, cho biết loại dãy và dãy có liên kết hay không, hỏi điểm tâm và hiện dãy ngay lập tức: 6 phần tử trên một vòng đầy đủ, mỗi phần tử xoay khi đi quanh tâm. Sau đó một dòng nhắc hiệu chỉnh dãy trực tiếp cho đến khi Enter tạo dãy, qua các lựa chọn hoặc grip của bản xem trước, như trong AutoCAD. Các đối tượng đã chọn trở thành phần tử đầu tiên.

## Options

### ASsociative

<Keyword id="Yes" />, mặc định, tạo một đối tượng dãy, mà grip và bảng Thuộc tính có thể thay đổi sau này; <Keyword id="No" /> tạo các bản sao riêng bên cạnh các đối tượng đã chọn. Câu trả lời được giữ trong suốt phiên làm việc, cả cho ARRAYRECT và ARRAYPATH.

### Items

Số phần tử, từ 1 đến 32767; góc trải được giữ nguyên.

### Angle between

Góc từ một phần tử đến phần tử tiếp theo. Góc trải trở thành bấy nhiêu bước, giữ nguyên chiều, và là một vòng đầy đủ khi đạt 360°.

### Fill angle

Góc mà các phần tử trải ra, dương là ngược chiều kim đồng hồ và âm là theo chiều kim đồng hồ; số phần tử được giữ nguyên. Trên một vòng đầy đủ, các phần tử cách nhau một vòng chia cho số phần tử; trên góc nhỏ hơn, phần tử cuối nằm ở cuối góc.

### ROTate items

<Keyword id="Yes" />, mặc định, xoay mỗi phần tử khi nó đi quanh tâm; <Keyword id="No" /> chỉ di chuyển nó, nên mọi phần tử đứng như phần tử đầu tiên.

### eXit

Tạo dãy và kết thúc lệnh, như Enter.

## Missing

Base point; Axis of rotation, cho dãy quanh một trục trong không gian; ROWs và Levels, cho các vòng phần tử và các bản sao xếp chồng theo Z; Expression, gắn một giá trị với các tham số của bản vẽ. Menu của các grip của dãy (Stretch Radius, Item Count, Fill Angle…) và Ctrl để chuyển vòng qua chúng.

## Questions

### Cách sao chép dãy tròn trong CAD?

Gõ `ARRAYPOLAR`, chọn các đối tượng, nhấn Enter và chọn điểm tâm; hoặc gõ `AR` cho <Command id="ARRAY" /> và chọn <Keyword command="ARRAY" id="POlar" /> sau khi chọn đối tượng. Rồi chọn <Keyword id="Items" /> để đặt số lượng, và nhấn Enter để tạo dãy.

### Cách sao chép dãy trên một phần đường tròn?

Chọn <Keyword id="Fill angle" /> và gõ góc: 180 đặt các phần tử trên nửa đường tròn theo ngược chiều kim đồng hồ, -180 theo chiều kim đồng hồ. Số phần tử được giữ nguyên, phần tử đầu và cuối nằm ở hai đầu của góc.

### Làm sao để các phần tử không bị xoay?

Chọn <Keyword id="ROTate items" /> và trả lời <Keyword id="No" />: mỗi phần tử được di chuyển quanh tâm mà không xoay.

### Làm sao đổi bán kính của dãy tròn?

Chọn dãy và kéo grip hình vuông ở điểm cơ sở lại gần hoặc ra xa tâm: khoảng cách đến tâm là bán kính mới. Hoặc gõ lại Bán kính trong bảng Thuộc tính.
