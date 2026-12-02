---
title: "Lệnh CONE (vẽ hình nón 3D) trong AutoCAD"
metaTitle: "Lệnh CONE vẽ hình nón, nón cụt 3D trong CAD"
description: "Lệnh CONE trong AutoCAD vẽ khối rắn hình nón hoặc nón cụt 3D: đáy, bán kính, chiều cao, Top radius, Elliptical và Axis endpoint. Dùng thử miễn phí."
figure: "Một hình nón bán kính 20 và chiều cao 40, từ tâm đáy, nhìn từ hướng đông nam ở dạng hiển thị Ẩn nét khuất."
sourceHash: "1c40f02e6b3c"
---

CONE vẽ một khối rắn hình nón 3D: cho tâm đáy, rồi bán kính, rồi chiều cao, và hình nón thu nhỏ lại thành một điểm. Lệnh hỏi những gì <Command id="CYLINDER" /> hỏi, cùng với <Keyword id="Top" /> tại chiều cao cho hình nón cụt. Đáy nằm trên mặt phẳng XY của UCS, ở Z của tâm, và chiều cao đi lên theo trục Z; chiều cao âm hướng xuống, và một điểm cho chiều cao bằng khoảng cách từ nó đến đáy. Bán kính và chiều cao được đề xuất làm mặc định mà Enter chấp nhận, dùng chung với các khối cơ bản khác. Hình nón nằm trên lớp hiện hành, và Hoàn tác lấy lại nó trong một bước.

<Command id="LIST" /> hiện vị trí, pháp tuyến, bán kính đáy, bán kính đỉnh và chiều cao của nó, và bảng Thuộc tính cho phép gõ các giá trị đó. Các grip của nó di chuyển nó, đặt chiều cao, bán kính đáy ở mỗi điểm phần tư của đáy, và bán kính đỉnh. Đỉnh nón được bắt như một điểm cuối. Nó là một khối rắn 3D cho <Command id="UNION" />, <Command id="SUBTRACT" /> và phần còn lại của 3D trong MellowCAD, vốn chỉ có khối rắn và vẫn còn một phần.

## Options

### 3P

Tại tâm đáy: hỏi ba điểm, và đáy là đường tròn qua ba điểm đó, trong mặt phẳng của chúng.

### 2P

Tại tâm đáy: hỏi hai đầu của đường kính đáy.

### Ttr

Tại tâm đáy: chọn hai đoạn thẳng, đường tròn hoặc cung tròn, với truy bắt điểm Tiếp tuyến, và cho một bán kính: đáy tiếp xúc cả hai.

### Elliptical

Tại tâm đáy: đáy là một elip, cho bằng hai đầu của trục thứ nhất và đầu của trục thứ hai, hoặc với <Keyword id="Center" /> từ tâm của nó. Bán kính đỉnh thu nhỏ cùng elip đó.

### Diameter

Tại bán kính: hỏi đường kính thay vào, đề xuất gấp đôi bán kính vừa dùng.

### 2Point

Tại chiều cao: hỏi hai điểm, và chiều cao là khoảng cách giữa chúng.

### Axis

Tại chiều cao: hỏi đỉnh nón. Hình nón chạy từ tâm đáy đến điểm đó theo bất kỳ hướng nào, đáy vuông góc với trục.

### Top

Tại chiều cao: hỏi bán kính đỉnh, rồi lại hỏi chiều cao. Hình nón kết thúc bằng một đường tròn thay vì một điểm, thành hình nón cụt; đỉnh rộng bằng đáy tạo mặt bên của hình trụ, đỉnh rộng hơn tạo hình nón loe lên trên. Lệnh đề xuất bán kính đỉnh của hình nón vừa vẽ, ban đầu là 0.

## Missing

<Command id="EXPLODE" /> một hình nón, mà AutoCAD biến thành đáy và một bề mặt: MellowCAD không có bề mặt, nên lệnh báo không thể phá vỡ nó. Gõ trong bảng Thuộc tính để đổi hình nón tròn thành hình nón elip. Khi `ISOLINES` bằng 0, dấu chấm mà AutoCAD vẽ ở đỉnh nón. Và những gì <Command id="CYLINDER" /> thiếu: Move, Rotate, Scale và Mirror của grip nóng, các kích thước nét chấm khi bạn cho bán kính, và các dạng hiển thị mà <Command id="VSCURRENT" /> còn thiếu.

## Questions

### Cách vẽ hình nón trong CAD?

Chạy CONE, cho tâm đáy, bán kính và chiều cao: `0,0`, `20` và `40` vẽ hình nón của phiên minh họa. Xoay góc nhìn để thấy nó, bằng một góc của ViewCube hoặc <Command id="-VIEW" /> và <Keyword command="VIEW" id="SEiso" />.

### Cách vẽ hình nón cụt trong CAD?

Tại chiều cao, chọn <Keyword id="Top" />, gõ bán kính đỉnh, rồi chiều cao. Hình nón kết thúc bằng một đường tròn có bán kính đó.

### Cách vẽ hình nón ngược?

Gõ chiều cao âm: hình nón hướng xuống từ đáy. Hoặc chọn <Keyword id="Axis" /> và cho đỉnh nón ở bất cứ đâu.

### Đáy hình nón có thể là elip không?

Có: chọn <Keyword id="Elliptical" /> tại tâm đáy và cho các trục của nó. Bán kính đỉnh làm cho đỉnh là cùng elip đó, nhỏ hơn.
