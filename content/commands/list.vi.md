---
title: "Lệnh LIST trong AutoCAD"
metaTitle: "Lệnh LIST (LI) xem thông tin đối tượng CAD"
description: "Lệnh LIST (LI, LS): chọn đối tượng và đọc loại, lớp, màu, các điểm, chiều dài và diện tích của từng đối tượng trên dòng lệnh. Dùng thử miễn phí."
figure: "LIST của lỗ trên một tấm: lớp, tâm, bán kính, chu vi và diện tích của đường tròn."
sourceHash: "d0b3730b0833"
---

Lệnh LIST ghi một bản báo cáo về từng đối tượng bạn chọn trên dòng lệnh, theo các cột và từ ngữ của AutoCAD 2027. Mỗi báo cáo bắt đầu với loại đối tượng, lớp và không gian của nó, rồi màu, kiểu đường, độ dày nét và chiều dày (thickness) khi chúng không phải ByLayer hoặc bằng 0, rồi những gì loại đó có: hai đầu, chiều dài, góc và các gia số của đoạn thẳng; tâm, bán kính, chu vi và diện tích của đường tròn; các góc và chiều dài của cung tròn; các đỉnh, bề rộng, diện tích và chiều dài của đa tuyến; các điểm điều khiển và điểm khớp của spline; kiểu chữ, chiều cao và căn lề của văn bản; loại, các điểm và kiểu của kích thước; mẫu, tỷ lệ và diện tích của mặt cắt; tên, điểm chèn, tỷ lệ và thuộc tính khối của tham chiếu khối; số hàng và phần tử của dãy; diện tích, chu vi và hộp bao của miền.

Các điểm tính theo UCS hiện hành, chiều dài theo độ chính xác của bản vẽ và góc theo AUPREC. Các đối tượng đã chọn trước LIST được liệt kê ngay, không có dòng nhắc, và Enter khi chưa chọn gì kết thúc lệnh mà không ghi gì. Mọi dòng xuất hiện cùng lúc: cửa sổ văn bản của AutoCAD dừng ở `Press ENTER to continue:` sau mỗi màn hình, còn lịch sử lệnh ở đây thì cuộn. Không có dòng `Handle`: đối tượng ở đây không có handle.

## Missing

Diện tích của một đa tuyến hở đã làm trơn (curve-fit): ở đây là diện tích của đường cong khép bởi dây cung của nó, còn của AutoCAD thì lớn hơn. Chiều dài của spline ở đây là chính xác, còn của AutoCAD là một giá trị xấp xỉ gần đúng. Một DIMANGULAR tạo từ hai đoạn thẳng được liệt kê bằng ba điểm của nó, và không kích thước nào là `associative: yes`. Một mặt cắt tạo trong UCS đã xoay được liệt kê với góc và gốc mà nó có trong WCS, không phải góc và gốc đã đặt trong UCS đó. Điểm dừng và cửa sổ văn bản của AutoCAD. Những gì đối tượng ở đây không có: ByBlock, độ dày nét Default, độ trong suốt, nhóm, kiểu in, vật liệu và hướng chữ của chú thích đường dẫn.

## Questions

### Lệnh tắt của LIST trong CAD là gì?

`LI` hoặc `LS`, rồi Enter hoặc Space. Tên đầy đủ cũng dùng được, và `_LIST` trong AutoCAD ở mọi ngôn ngữ.

### Lệnh LIST trong CAD hiển thị những gì?

Mọi thứ mà LIST của AutoCAD cho biết về đối tượng: loại, lớp, không gian và các thuộc tính không phải ByLayer, rồi hình học của nó, từng điểm và chiều dài dưới dạng số. Chọn nhiều đối tượng thì mỗi đối tượng có báo cáo riêng.

### Cách xem chiều dài hoặc diện tích của một đối tượng?

Dùng LIST với đối tượng đó: chiều dài của đoạn thẳng, chu vi và diện tích của đường tròn, chiều dài hoặc chu vi và diện tích của đa tuyến. Để cộng nhiều diện tích, dùng <Command id="AREA" />.

### Cách xem tọa độ hai đầu của một đoạn thẳng?

Dùng LIST với đoạn thẳng: `from point` và `to point`, theo UCS hiện hành. Với một điểm riêng lẻ, dùng <Command id="ID" /> với truy bắt điểm.

### LIST và PROPERTIES khác nhau thế nào?

LIST ghi một bản báo cáo để bạn đọc và sao chép từ lịch sử lệnh. <Command id="PROPERTIES" /> hiển thị cùng các giá trị đó trong một bảng, nơi bạn có thể thay đổi chúng.
