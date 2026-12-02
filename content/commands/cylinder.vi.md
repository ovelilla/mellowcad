---
title: "Lệnh CYLINDER (vẽ hình trụ) trong AutoCAD"
metaTitle: "Lệnh CYLINDER (CYL) vẽ hình trụ 3D trong CAD"
description: "Cách lệnh CYLINDER (CYL) vẽ khối rắn hình trụ 3D, từng dòng nhắc: đáy, bán kính, chiều cao, 3P, 2P, Ttr, Elliptical và Axis. Dùng thử miễn phí trên trình duyệt."
figure: "Hình trụ bán kính 20, cao 40, vẽ từ tâm đáy, nhìn từ hướng đông nam ở dạng hiển thị Ẩn nét khuất."
sourceHash: "ce397d8dcb5d"
---

Lệnh CYLINDER (hình trụ) vẽ một khối rắn hình trụ 3D: chỉ định tâm đáy, rồi bán kính, rồi chiều cao. Đáy nằm trên mặt phẳng XY của UCS, tại cao độ Z của tâm, và chiều cao dựng lên theo trục Z của nó; chiều cao âm thì đi xuống, và một điểm cho chiều cao bằng khoảng cách từ điểm đó đến đáy, như ở <Command id="BOX" />. Bán kính và chiều cao được đề xuất làm giá trị mặc định mà Enter chấp nhận, dùng chung với các khối cơ bản khác và <Command id="EXTRUDE" />. Hình trụ nằm trên lớp hiện hành, và Undo hoàn tác nó trong một bước.

Hình trụ giữ các số đo của nó: <Command id="LIST" /> hiển thị vị trí, pháp tuyến, bán kính và chiều cao, và bảng Thuộc tính cho phép gõ bán kính và chiều cao. Các grip của nó dùng để di chuyển, đặt chiều cao và, tại mỗi điểm phần tư của đáy, đặt bán kính. Nó là một khối rắn 3D cho <Command id="UNION" />, <Command id="SUBTRACT" /> và phần 3D còn lại của MellowCAD, vốn chỉ có khối rắn và vẫn chưa đầy đủ.

## Options

### 3P

Tại dòng nhắc tâm đáy: hỏi ba điểm, và đáy là đường tròn đi qua chúng, trong mặt phẳng của chúng. Ba điểm trên mặt phẳng XY của UCS vẫn cho hình trụ dựng lên theo Z.

### 2P

Tại dòng nhắc tâm đáy: hỏi hai đầu đường kính của đáy; điểm thứ hai được đọc trong mặt phẳng của điểm thứ nhất.

### Ttr

Tại dòng nhắc tâm đáy: chọn hai đoạn thẳng, đường tròn hoặc cung tròn, với truy bắt điểm Tiếp tuyến, và chỉ định bán kính: đáy tiếp xúc với cả hai, gần các điểm đã chọn nhất, ở cao độ của chúng.

### Elliptical

Tại dòng nhắc tâm đáy: đáy là một elip. Chỉ định hai đầu của trục thứ nhất, rồi đầu của trục thứ hai; hoặc chọn <Keyword id="Center" /> và chỉ định tâm, nửa chiều dài trục thứ nhất, rồi đầu của trục thứ hai.

### Diameter

Tại dòng nhắc bán kính: hỏi đường kính thay vào đó, đề xuất gấp đôi bán kính gần nhất.

### 2Point

Tại dòng nhắc chiều cao: hỏi hai điểm, và chiều cao là khoảng cách giữa chúng.

### Axis

Tại dòng nhắc chiều cao: hỏi đầu kia của trục. Hình trụ chạy từ tâm đáy đến điểm đó theo bất kỳ hướng nào, đáy vuông góc với trục.

## Missing

<Command id="EXPLODE" /> một hình trụ, mà AutoCAD biến thành hai mặt đầu và một bề mặt: MellowCAD không có bề mặt, nên lệnh báo không phá vỡ được. Move, Rotate, Scale và Mirror từ một grip nóng, và kéo chiều cao vượt qua đáy. Các kích thước nét chấm mà AutoCAD vẽ khi bạn chỉ định bán kính, các điểm của elip và trục. Gõ trong bảng Thuộc tính để biến hình trụ tròn thành hình trụ elip. Các đường bao mà `DISPSILH` của AutoCAD vẽ. Ở hình chiếu bằng, nơi đường tròn mặt trên che đường tròn đáy, truy bắt Gần nhất tìm đường tròn đáy, còn AutoCAD tìm đường tròn mặt trên. Các dạng hiển thị mà <Command id="VSCURRENT" /> còn thiếu ngoài Khung dây 2D, Ẩn nét khuất và Khái niệm.

## Questions

### Lệnh tắt của CYLINDER trong CAD là gì?

`CYL`. Gõ lệnh này rồi nhấn Enter hoặc Space, sau đó chỉ định tâm đáy, bán kính và chiều cao: `0,0`, `20` và `40` vẽ hình trụ của phiên minh họa.

### Cách vẽ hình trụ nằm ngang trong CAD?

Chọn <Keyword id="Axis" /> tại dòng nhắc chiều cao và chỉ định đầu kia của trục: với đáy tại `0,0,0`, điểm `60,0,0` đặt hình trụ dọc theo X.

### Cách vẽ hình trụ rỗng hoặc ống tròn?

Vẽ hai hình trụ cùng tâm, hình bên trong nhỏ hơn, rồi chạy <Command id="SUBTRACT" />: chọn hình bên ngoài, Enter, hình bên trong, Enter.

### Vì sao hình trụ trông như một đường tròn?

Bạn đang nhìn nó từ trên xuống, ở hình chiếu bằng. Hãy xoay góc nhìn: một góc của ViewCube, <Command id="-VIEW" /> và <Keyword command="VIEW" id="SEiso" />, hoặc <Command id="3DORBIT" />.
