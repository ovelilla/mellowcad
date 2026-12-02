---
title: "Lệnh COLOR (chọn màu) trong AutoCAD"
metaTitle: "Lệnh COLOR (COL) đặt màu đối tượng trong CAD"
description: "Lệnh COLOR (COL) trong AutoCAD đặt màu cho đối tượng mới: ByLayer, màu chỉ mục theo tên hoặc số, hoặc màu thực RGB. Dùng thử miễn phí ngay trên trình duyệt."
figure: "Một tấm vẽ ByLayer, lỗ của nó màu đỏ, lỗ khoan màu thực 0,128,255, rồi COLOR được đặt lại về ByLayer."
sourceHash: "8f98a2a79cf5"
---

COLOR đặt màu mà các đối tượng mới được vẽ. AutoCAD mở hộp thoại Select Color; MellowCAD chưa có hộp thoại này, nên COLOR chạy dạng dòng lệnh mà AutoCAD cũng có, <Command id="-COLOR" />. Lệnh hỏi màu mặc định của đối tượng, đề xuất màu hiện hành, `BYLAYER` trong bản vẽ mới: ByLayer nghĩa là mỗi đối tượng lấy màu của lớp chứa nó, còn một màu được chọn thay vào là màu riêng của đối tượng. Gõ số của một màu chỉ mục, từ 1 đến 255, hoặc tên của một trong bảy màu đầu, hoặc chọn <Keyword id="Truecolor" />. Enter giữ màu hiện hành, và thay đổi là một bước mà <Command id="U" /> hoàn tác.

Một từ lệnh không đọc được sẽ báo <Message id="colorRequired" />, còn 0, số âm hoặc số lớn hơn 255 báo <Message id="invalidColorNumber" />; lệnh hỏi lại. Gõ kèm dấu nháy đơn bên trong một lệnh, `'COLOR`, mỗi đối tượng vẽ sau đó lấy màu mới: mỗi đoạn của <Command id="LINE" /> lấy màu hiện hành lúc đoạn đó bắt đầu. COLOR chỉ đặt màu cho những gì vẽ tiếp theo; bảng Thuộc tính hoặc danh sách màu trên thanh Ribbon (Trang chủ › Thuộc tính) đổi màu các đối tượng đã vẽ.

## Options

### Truecolor

Hỏi một màu dưới dạng ba giá trị từ 0 đến 255, đỏ, xanh lá và xanh lam, cách nhau bằng dấu phẩy không có khoảng trắng: `0,128,255` là màu xanh lam vừa. Nó vẫn là màu thực ngay cả khi một màu chỉ mục có cùng RGB: sau `255,0,0`, COLOR đề xuất `255,0,0`, không phải màu đỏ.

### BYLAYER

Đối tượng mới lấy màu của lớp chứa nó, như lúc ban đầu.

### RED

Màu chỉ mục 1, cũng có thể gõ `1`.

### YELLOW

Màu chỉ mục 2, cũng có thể gõ `2`.

### GREEN

Màu chỉ mục 3, cũng có thể gõ `3`.

### CYAN

Màu chỉ mục 4, cũng có thể gõ `4`.

### BLUE

Màu chỉ mục 5, cũng có thể gõ `5`.

### MAGENTA

Màu chỉ mục 6, cũng có thể gõ `6`.

### WHITE

Màu chỉ mục 7, cũng có thể gõ `7`: trắng trên nền tối và đen trên nền sáng.

## Missing

Hộp thoại Select Color, Color Books và dạng HSL. ByBlock. Độ trong suốt (CETRANSPARENCY), và các mặc định theo loại HPCOLOR, HPLAYER, DIMLAYER và TEXTLAYER.

## Questions

### Lệnh tắt chọn màu trong CAD là gì?

`COL`, rồi Enter hoặc Space; `COLOUR` cũng được. Tên đầy đủ cũng dùng được, và `_COLOR` trong AutoCAD ở bất kỳ ngôn ngữ nào.

### Cách đổi màu đối tượng trong CAD?

Chọn đối tượng và chọn màu trong danh sách màu trên thanh Ribbon (Trang chủ › Thuộc tính) hoặc ở hàng Màu của bảng Thuộc tính: màu đổi trong một bước. Hoặc sao chép màu của một đối tượng khác bằng <Command id="MATCHPROP" />. COLOR chỉ đặt màu cho các đối tượng vẽ sau nó.

### ByLayer trong CAD là gì?

Là đối tượng lấy màu của lớp chứa nó, nên đổi màu của lớp trong Layer Properties Manager sẽ đổi mọi đối tượng ByLayer trên lớp đó. Đây là mặc định, và giúp màu của bản vẽ được tổ chức theo lớp: <Command id="LAYER" />.

### Cách dùng màu RGB trong CAD?

Chọn <Keyword id="Truecolor" /> và gõ ba giá trị cách nhau bằng dấu phẩy, như `0,128,255`.
