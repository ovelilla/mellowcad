---
title: "Lệnh 3DPOLY (đa tuyến 3D) trong AutoCAD"
metaTitle: "Lệnh 3DPOLY (3P) vẽ đa tuyến 3D trong CAD"
description: "Lệnh 3DPOLY (3P) trong AutoCAD vẽ đa tuyến 3D gồm các đoạn thẳng, mỗi điểm có Z riêng, với Close và Undo, và khác gì PLINE. Dùng thử miễn phí trên trình duyệt."
figure: "Một đa tuyến 3D leo lên 15 ở mỗi góc của một hình chữ nhật 60 x 40 trên mặt đất, nhìn từ hướng đông nam."
sourceHash: "b74d0c411c73"
---

3DPOLY vẽ một đa tuyến 3D: các đoạn thẳng đi qua những điểm mà mỗi điểm có Z riêng, thành một đối tượng. Chọn điểm đầu, rồi điểm cuối của từng đoạn, cho đến khi Enter kết thúc lệnh; ngay cả một điểm đầu duy nhất cũng được giữ lại, thành đa tuyến một đỉnh. Enter tại điểm đầu bị từ chối với <Message id="invalidPoint" />: không có lựa chọn Continue như LINE. Một điểm gõ kèm Z sẽ giữ Z đó, `30,0,15`; điểm gõ không có Z, hoặc được nhấp, nằm ở cao độ của mặt phẳng làm việc, và điểm bắt vào một đối tượng lấy Z của đối tượng tại đó. Các điểm được đọc theo UCS hiện hành.

Khác với <Command id="PLINE" />, nó không có mặt phẳng, không có cung tròn, không có độ rộng và không có độ dày, và luôn được vẽ nét liền dù kiểu đường của nó là gì, kiểu đường vẫn được giữ. Cả đa tuyến là một bước mà <Command id="U" /> hoàn tác; Escape giữ lại phần đã vẽ. PEDIT hiệu chỉnh nó với danh sách lựa chọn ngắn hơn, và lựa chọn Spline curve của PEDIT làm khớp một đường cong trơn với nó.

## Options

### Close

Từ đoạn thứ hai trở đi: vẽ một đoạn trở về điểm đầu và kết thúc.

### Undo

Hoàn tác đỉnh cuối cùng, và tiếp tục từ đỉnh trước nó. Khi không còn đoạn nào: <Message id="all3dSegmentsUndone" />.

## Missing

Một đa tuyến 3D đã làm khớp đường cong hiện Không ở hàng Khớp/Làm trơn của bảng Thuộc tính, nơi AutoCAD ghi Quadratic hoặc Cubic, và không thể đổi ở đó. Nó không thể làm biên mặt cắt hay đường dẫn của ARRAYPATH, và bảng không có hàng Vật liệu. Nhập liệu động hỏi điểm đầu trong một ô, Z gõ sau dấu phẩy thứ hai, trong khi AutoCAD hiện các ô X, Y và Z. Menu khi rê chuột lên grip, Stretch, Add Vertex, Remove Vertex và các mục còn lại.

## Questions

### Lệnh tắt của 3DPOLY trong CAD là gì?

`3P`, rồi Enter hoặc Space. Tên đầy đủ cũng dùng được, và `_3DPOLY` trong AutoCAD ở bất kỳ ngôn ngữ nào.

### PLINE và 3DPOLY khác nhau thế nào?

Một <Command id="PLINE" /> nằm trong một mặt phẳng và có thể có cung tròn và độ rộng. Một đa tuyến 3D chỉ có đoạn thẳng, nhưng mỗi đỉnh có thể ở một độ cao khác: một tuyến ống, tim đường, một đường cáp.

### Cách vẽ đa tuyến 3D ở các độ cao khác nhau?

Gõ mỗi điểm kèm Z, `x,y,z`, hoặc bắt điểm vào các đối tượng ở độ cao bạn muốn. Khi bật nhập liệu động, một điểm sau điểm đầu là tương đối: `60,0,15` đi 60 theo X và lên 15 so với điểm trước.

### Làm sao làm trơn đa tuyến 3D?

Dùng <Command id="PEDIT" /> cho nó và chọn Spline curve: một đường cong trơn nằm trong khung các đỉnh. Decurve làm nó thẳng trở lại.
