---
title: "Lệnh PEDIT (hiệu chỉnh đa tuyến) trong AutoCAD"
metaTitle: "Lệnh PEDIT (PE) nối và sửa đa tuyến trong CAD"
description: "Lệnh PEDIT (PE) theo từng dòng nhắc: biến đoạn thẳng thành đa tuyến, Join, Width, Fit và Spline, Edit vertex, Multiple. Dùng thử miễn phí ngay trên trình duyệt."
figure: "Ba đoạn thẳng nối đầu với đầu: PEDIT biến đoạn thứ nhất thành đa tuyến, nối hai đoạn còn lại vào nó và cho nó bề rộng 2."
sourceHash: "6c9660c15d8a"
---

Lệnh PEDIT hiệu chỉnh một đa tuyến. Chọn một đa tuyến tại `Select polyline or [Multiple]:`, hoặc chọn nó trước khi chạy lệnh; nhấp đúp vào một đa tuyến cũng chạy PEDIT trên nó. Nếu chọn một đoạn thẳng, cung tròn hoặc spline, lệnh báo <Message id="objectNotPolyline" /> và hỏi có chuyển nó thành đa tuyến hay không, mặc định là Yes: đa tuyến mới thế chỗ và lấy các thuộc tính của nó. Sau đó lệnh hỏi lựa chọn lặp đi lặp lại, mỗi lựa chọn được áp dụng ngay, cho đến khi Enter kết thúc. Đa tuyến 3D có danh sách ngắn hơn, không có bề rộng, không làm trơn bằng cung và không có phát sinh kiểu đường, và lựa chọn spline của nó là <Keyword id="Spline curve" />. Esc giữ lại những gì đã làm; toàn bộ việc hiệu chỉnh là một bước mà <Command id="U" /> hoàn tác.

## Options

### Multiple

Hiệu chỉnh nhiều đa tuyến cùng lúc: chọn chúng, cho biết có chuyển các đoạn thẳng, cung tròn và spline trong số đó hay không, rồi mỗi lựa chọn được áp dụng cho tất cả. Join của nó hỏi khoảng cách dung sai (fuzz distance) và một <Keyword id="Jointype" />: <Keyword id="Extend" /> cắt xén hoặc kéo dài các phân đoạn cuối cho gặp nhau, <Keyword id="Add" /> nối khe hở bằng một phân đoạn mới, <Keyword id="Both" /> kéo dài ở chỗ được và thêm ở chỗ không được.

### Close

Khép kín đa tuyến bằng một phân đoạn từ đỉnh cuối về đỉnh đầu, là cung tròn khi phân đoạn cuối là cung tròn. Với đa tuyến kín, lựa chọn là <Keyword id="Open" />, bỏ phân đoạn đó đi.

### Join

Thêm các đoạn thẳng, cung tròn và đa tuyến hở gặp hai đầu của đa tuyến, đầu với đầu, và cho biết đã thêm bao nhiêu phân đoạn. Không nối được vào một đa tuyến kín: <Message id="cannotJoinClosedPolyline" />.

### Width

Một bề rộng cho mọi phân đoạn, nhập số hoặc đo bằng hai điểm; 0 bỏ bề rộng.

### Edit vertex

Đặt một dấu X tại đỉnh đầu tiên và hỏi làm gì tại đó: <Keyword id="Next" /> và <Keyword id="Previous" /> dời dấu X, <Keyword id="Move" /> di chuyển đỉnh, <Keyword id="Insert" /> thêm một đỉnh sau nó, <Keyword id="Break" /> và <Keyword id="Straighten" /> ghi nhớ đỉnh, bạn dời dấu X sang đỉnh khác, và <Keyword id="Go" /> ngắt đa tuyến giữa hai đỉnh hoặc biến phần nằm giữa thành một phân đoạn thẳng, <Keyword id="Width" /> đặt bề rộng đầu và cuối của phân đoạn tiếp theo, <Keyword id="Tangent" /> cho đỉnh một hướng để dùng cho Fit sau này, và <Keyword id="eXit" /> quay lại.

### Fit

Vẽ một đường cong trơn gồm các cung tròn đi qua mọi đỉnh, tiếp tuyến tại chỗ chúng gặp nhau, như cách làm trơn của AutoCAD đặt chúng. Các đỉnh vẫn còn, và sửa chúng sẽ thay đổi hình dạng đường cong.

### Spline

Khớp một đường B-spline vào đa tuyến, được các đỉnh định khung thay vì đi qua chúng: bậc hai hoặc bậc ba, theo SPLINETYPE, và mịn theo SPLINESEGS. Của đa tuyến 3D là <Keyword id="Spline curve" />. Object của SPLINE biến một đa tuyến như vậy thành một spline thực sự.

### Decurve

Bỏ đường cong Fit hoặc Spline: trở lại các phân đoạn thẳng giữa các đỉnh.

### Ltype gen

<Keyword id="ON" /> rải kiểu đường thành một mẫu liên tục dọc theo toàn bộ đa tuyến, nên một đa tuyến nét đứt có các phân đoạn ngắn vẫn hiện nét gạch; <Keyword id="OFF" />, mặc định, bắt đầu lại mẫu ở mỗi đỉnh.

### Reverse

Đảo chiều đa tuyến: các đỉnh theo thứ tự ngược lại, các cung tròn và bề rộng đi theo.

### Undo

Hủy lựa chọn cuối cùng của lần chạy này, và tiếp tục hỏi.

## Missing

PEDITACCEPT: chọn một đoạn thẳng, cung tròn hoặc spline luôn được hỏi trước khi chuyển đổi. PLINECONVERTMODE: một spline trở thành đa tuyến gồm các phân đoạn thẳng, nhiều hơn hẳn so với AutoCAD tạo ra, không bao giờ là cung tròn. Một đa tuyến đã làm trơn hiển thị trong bảng Thuộc tính như một đa tuyến thường, không có tiêu đề 2D Polyline và hàng Fit/Smooth của AutoCAD. Multiple khi tập chọn chỉ có đa tuyến 3D hỏi dòng nhắc 3D, trong khi AutoCAD hỏi dòng nhắc 2D. <Keyword id="Multiple" /> không hiệu chỉnh lưới đa giác (polygon mesh).

## Questions

### Lệnh tắt của PEDIT trong CAD là gì?

`PE`, rồi Enter hoặc Space. Tên đầy đủ cũng dùng được, và `_PEDIT` trong AutoCAD ở mọi ngôn ngữ. Nhấp đúp vào một đa tuyến cũng chạy lệnh này.

### Cách nối các đoạn thẳng thành đa tuyến bằng PEDIT?

Chạy PEDIT, chọn một trong các đoạn thẳng và nhấn Enter để chuyển nó thành đa tuyến, rồi chọn <Keyword id="Join" /> và chọn các đoạn còn lại: những đoạn nối đầu với đầu trở thành một đa tuyến. <Command id="JOIN" /> làm việc này trong một bước.

### Vì sao lệnh PEDIT không dùng được với đối tượng?

PEDIT hiệu chỉnh đa tuyến, và đề nghị chuyển đổi đoạn thẳng, cung tròn và spline; mọi thứ khác, văn bản, đường tròn, khối, đều bị từ chối và được hỏi lại. Đối tượng trên lớp bị khóa nhận <Message id="objectOnLockedLayer" />. Join chỉ thêm các đối tượng có đầu gặp chính xác đầu của đa tuyến: với khe hở, dùng <Keyword id="Multiple" /> và một khoảng cách dung sai.

### Cách đổi bề rộng của đa tuyến?

Chọn <Keyword id="Width" /> và nhập bề rộng: mọi phân đoạn nhận giá trị đó. Với một phân đoạn, dùng <Keyword id="Edit vertex" />, dời đến đỉnh nơi phân đoạn bắt đầu và chọn <Keyword id="Width" /> của nó.

### Cách làm cong một đa tuyến?

<Keyword id="Fit" /> cho các cung tròn đi qua mọi đỉnh; <Keyword id="Spline" /> tạo một đường cong trơn hơn được các đỉnh định khung. <Keyword id="Decurve" /> làm thẳng lại.
