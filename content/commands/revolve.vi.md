---
title: "Lệnh REVOLVE (tạo khối tròn xoay) trong AutoCAD"
metaTitle: "Lệnh REVOLVE (REV) tạo khối tròn xoay CAD"
description: "Cách dùng lệnh REVOLVE (REV) xoay biên dạng 2D quanh một trục thành khối rắn 3D trong AutoCAD theo từng dòng nhắc: trục, Object, X, Y, Z. Dùng thử miễn phí."
figure: "Một biên dạng có gờ xoay trọn một vòng quanh trục Y: một ống cuộn, nhìn từ hướng đông nam ở dạng hiển thị Ẩn nét khuất."
sourceHash: "dc0576311912"
---

Lệnh REVOLVE xoay các biên dạng 2D kín quanh một trục thành khối rắn 3D: một hình chữ nhật có một cạnh nằm trên trục tạo thành hình trụ, một đường tròn đặt cạnh trục tạo thành vành khuyên. Chọn các biên dạng — đường tròn, elip, đa tuyến hoặc spline kín, miền — rồi nhấn Enter; cho trục bằng hai điểm hoặc bằng một lựa chọn của nó, rồi cho góc, Enter lấy trọn một vòng. Mỗi biên dạng trở thành một khối rắn trên lớp hiện hành và bị xóa, như DELOBJ quy định theo mặc định. Cả lệnh là một bước mà Hoàn tác lấy lại.

Trục nằm trong mặt phẳng của biên dạng, với toàn bộ biên dạng ở một phía của trục, nếu không lệnh kết thúc với <Message id="revolveOneSide" /> trước khi hỏi góc. Góc xoay theo quy tắc bàn tay phải quanh trục, từ điểm thứ nhất đến điểm thứ hai của trục; góc âm xoay theo chiều ngược lại. 3D của MellowCAD chỉ có khối rắn, và vẫn mới một phần: các biên dạng hở, mà AutoCAD biến thành bề mặt, bị từ chối.

## Options

### MOde

Hỏi <Keyword id="SOlid" /> hoặc <Keyword id="SUrface" />, như <Command id="EXTRUDE" />: vì chưa có đối tượng bề mặt, chỉ <Keyword id="SOlid" />, mặc định, được nhận.

### Object

Mặc định của dòng nhắc trục, nên Enter chọn nó: chọn một đoạn thẳng, đa tuyến, cung tròn hoặc spline, và trục chạy thẳng giữa hai đầu của nó, từ đầu gần chỗ bạn chọn hơn. Một đối tượng kín không có đầu: <Message id="revolveClosedAxis" />, và lệnh kết thúc.

### X

Trục X của UCS, đi qua gốc tọa độ.

### Y

Trục Y của UCS, đi qua gốc tọa độ: một biên dạng vẽ ở bên phải trục, như trong phần minh họa, xoay thành một chi tiết nằm dọc theo Y.

### Z

Trục Z của UCS, đi qua gốc tọa độ. Một biên dạng trên mặt phẳng XY của UCS vuông góc với trục này, nên REVOLVE trả lời <Message id="revolvePerpendicular" /> và kết thúc: Z dành cho biên dạng đứng thẳng.

### STart

Ở dòng nhắc góc: góc bắt đầu, mặc định luôn là 0. Biên dạng được xoay đến đó trước, rồi góc được hỏi lại.

### Reverse

Đảo chiều trục, để góc chạy theo chiều ngược lại, rồi hỏi lại góc.

### EXpression

Góc dưới dạng một biểu thức số học, như trong <Command id="EXTRUDE" />.

## Missing

Trục nằm ngoài mặt phẳng của biên dạng, mà AutoCAD xoay biên dạng quanh nó thành bề mặt: ở đây REVOLVE báo <Message id="revolveUnable" /> và kết thúc. Cung elip hoặc cạnh của khối rắn làm trục Object. Chế độ SUrface và các biên dạng hở, vì chưa có đối tượng bề mặt. Bản xem trước xoay theo con trỏ: trong lúc bạn cho góc, trọn một vòng được hiện ra. <Command id="EXPLODE" /> một khối tròn xoay, mà AutoCAD biến thành bề mặt và miền. Các grip của nó, và sửa góc của nó trong bảng Thuộc tính.

## Questions

### Lệnh tắt của REVOLVE trong CAD là gì?

`REV`, rồi Enter hoặc Space. Tên đầy đủ cũng dùng được, và `_REVOLVE` trong AutoCAD ở bất kỳ ngôn ngữ nào.

### Cách xoay biên dạng quanh một trục trong CAD?

Vẽ một nửa mặt cắt thành một đối tượng kín cạnh đường trục, một đa tuyến kín hoặc một miền. Chạy REVOLVE, chọn biên dạng và nhấn Enter; nhấn Enter lần nữa để chọn <Keyword id="Object" /> và chọn đường trục, hoặc cho hai đầu của trục; rồi Enter để xoay trọn một vòng.

### Vì sao lệnh REVOLVE bị lỗi?

Thường gặp nhất là trục cắt qua biên dạng: REVOLVE báo <Message id="revolveOneSide" /> và kết thúc. Dời trục ra mép biên dạng hoặc xa hơn; một cạnh nằm trên trục thì được chấp nhận. Trục vuông góc với mặt phẳng của biên dạng nhận <Message id="revolvePerpendicular" />, và biên dạng hở bị từ chối, vì MellowCAD chưa có bề mặt.

### Cách xoay biên dạng không trọn vòng trong CAD?

Gõ góc, 90 hoặc 270, ở dòng nhắc góc. <Keyword id="STart" /> bắt đầu vòng xoay ở vị trí xa hơn, và <Keyword id="Reverse" /> xoay theo chiều ngược lại.
