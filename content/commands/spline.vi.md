---
title: "Lệnh SPLINE (đường cong spline) trong AutoCAD"
metaTitle: "Lệnh SPLINE (SPL) vẽ đường cong trong CAD"
description: "Lệnh SPLINE (SPL) vẽ đường cong trơn qua các điểm khớp hoặc theo đỉnh điều khiển: Fit, CV, Knots, Degree, tiếp tuyến, Close. Dùng thử miễn phí trên trình duyệt."
figure: "Một spline điểm khớp đi qua năm điểm, và bên dưới là một spline CV trên năm đỉnh đặt giống như vậy: spline thứ nhất đi qua các điểm, spline thứ hai bị kéo về phía chúng."
sourceHash: "1056b5067125"
---

Lệnh SPLINE (đường cong spline) vẽ một đường cong trơn theo một trong hai cách: đi qua các điểm bạn cho (Fit, mặc định), hoặc bị kéo về phía các đỉnh điều khiển bạn đặt (CV). Lệnh mở đầu bằng cách báo thiết lập của nó, `Method=Fit   Knots=Chord`, rồi hỏi điểm đầu tiên; nhấn Enter ở đó bị từ chối, như trong AutoCAD. Mỗi điểm sau đó uốn đường cong, hình xem trước bám theo con trỏ, và Enter kết thúc lệnh. Các điểm có thể được chọn bằng chuột, truy bắt hoặc nhập; một chiều dài nhập vào được tính theo hướng con trỏ, và mỗi điểm giữ tọa độ Z của nó, nên một spline có thể nâng lên trong không gian. Esc bỏ đường cong; cả spline là một bước mà <Command id="U" /> hoàn tác. Các nút Spline điểm khớp và Spline CV trên thanh Ribbon chạy SPLINE với phương pháp đã được chọn sẵn.

## Options

### Method

<Keyword id="Fit" /> hoặc <Keyword id="CV" />. Spline điểm khớp đi qua mọi điểm bạn cho; spline CV chỉ đi qua đỉnh đầu và đỉnh cuối, còn các đỉnh khác kéo nó về phía chúng, nên đường cong trơn hơn và nằm xa chúng hơn. Phương pháp, cũng như nút và bậc, được giữ cho đến hết phiên làm việc.

### Knots

Cách spline điểm khớp phân bố các điểm dọc theo đường cong: <Keyword id="Chord" /> (mặc định, theo khoảng cách giữa các điểm), <Keyword id="Square root" /> của khoảng cách đó, hoặc <Keyword id="Uniform" />, tất cả bằng nhau. Qua cùng các điểm, mỗi cách cho một đường cong hơi khác.

### Degree

Bậc của spline CV, từ 1 (các đoạn thẳng giữa các đỉnh) đến 10; 3, mặc định, là bậc ba. Khi số đỉnh ít hơn số bậc đó cần, đường cong lấy bậc cao nhất có thể.

### Object

Biến một đa tuyến đã được làm khớp bằng lựa chọn Spline của PEDIT, 2D hoặc 3D, thành một spline CV có cùng đường cong, và xóa đa tuyến, trong một bước. Mọi đối tượng khác bị từ chối với <Message id="onlySplineFittedPolylines" />.

### start Tangency

Xuất hiện sau điểm đầu tiên: hướng đường cong rời khỏi điểm đó, chọn bằng chuột hoặc nhập từ điểm đó.

### end Tangency

Hướng đường cong đi tới điểm cuối cùng, rồi spline kết thúc.

### Undo

Hoàn tác điểm cuối cùng, lùi dần đến điểm đầu tiên.

### Close

Từ điểm thứ ba: nối điểm cuối trở về điểm đầu thành một vòng trơn, không có góc gãy, và kết thúc lệnh.

## Missing

Dung sai khớp: spline điểm khớp luôn đi qua đúng các điểm của nó, và lựa chọn toLerance không được đưa ra. Trong lúc đang vẽ, spline chưa phải là đối tượng để truy bắt hay theo dõi, như spline của AutoCAD. Object luôn xóa đa tuyến (DELOBJ). Trên một spline đã vẽ xong không có CVSHOW hay CVHIDE, không có menu grip để thêm hoặc bớt điểm; bảng Thuộc tính sửa được các điểm nhưng không sửa được phương pháp, bậc, nút, trọng số hay trạng thái đóng; và Geometric Center, Perpendicular và Tangent không truy bắt được vào nó. HATCH không nhận spline làm biên, và BLEND chưa có.

## Questions

### Lệnh tắt của SPLINE trong CAD là gì?

`SPL`, rồi Enter hoặc Space. Tên đầy đủ cũng dùng được, và `_SPLINE` trong AutoCAD ở mọi ngôn ngữ.

### Fit và CV khác nhau thế nào?

Spline điểm khớp đi qua các điểm bạn nhấp, phù hợp với đường cong phải chạm các điểm đó. Spline CV được định hình bởi các đỉnh điều khiển, mà nó chỉ tiến lại gần, phù hợp với một hình dạng đều và trơn. Chọn bằng <Keyword id="Method" /> ở dòng nhắc đầu tiên.

### Cách chuyển spline thành polyline trong CAD?

Chạy <Command id="PEDIT" /> và chọn spline: lệnh báo <Message id="objectNotPolyline" /> và đề nghị biến nó thành đa tuyến, rồi hỏi độ chính xác từ 0 đến 99, mặc định là 10. Đa tuyến bám theo spline bằng các đoạn thẳng ngắn, nhiều đoạn hơn AutoCAD tạo ra.

### Cách chuyển polyline thành spline trong CAD?

Làm khớp đa tuyến bằng lựa chọn Spline của <Command id="PEDIT" />, rồi chạy SPLINE và chọn <Keyword id="Object" />: đa tuyến trở thành một spline có cùng đường cong.

### Có explode được spline trong AutoCAD không?

Không: <Command id="EXPLODE" /> từ chối spline, như AutoCAD. Để tách nó thành từng phần, trước hết chuyển nó thành đa tuyến bằng <Command id="PEDIT" />, rồi phá vỡ đa tuyến đó thành các đoạn thẳng.
