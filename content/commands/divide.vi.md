---
title: "Lệnh DIVIDE (chia đều đối tượng) trong AutoCAD"
metaTitle: "Lệnh DIVIDE (DIV) chia đoạn thẳng trong CAD"
description: "Cách dùng lệnh DIVIDE (DIV): điểm hoặc khối chia đều đoạn thẳng, đường tròn, cung, đa tuyến, và vì sao không thấy điểm. Dùng thử miễn phí trên trình duyệt."
figure: "PDMODE 3 để điểm hiện thành dấu chữ thập, rồi một đoạn thẳng chia 5 và một đường tròn chia 6, bắt đầu tại điểm 0° của nó."
sourceHash: "6f3c52078466"
---

Lệnh DIVIDE (chia đều) đánh dấu một đối tượng thành các phần bằng nhau. Chọn một đoạn thẳng, cung tròn, đường tròn, elip, cung elip, đa tuyến, đa tuyến 3D hoặc spline, bằng cách nhấp vào nó hoặc gõ một điểm trên nó, rồi chỉ định số phân đoạn, từ 2 đến 32767: DIVIDE đặt một đối tượng điểm tại mỗi vị trí chia và kết thúc. Lệnh không cắt đối tượng, đối tượng vẫn nguyên vẹn. Một đối tượng hở chia 5 có 4 điểm, tính từ điểm đầu; một đối tượng kín có 5 điểm, kể cả điểm đầu: đường tròn từ điểm 0° của nó, ngược chiều kim đồng hồ, đa tuyến kín từ đỉnh đầu tiên. Các điểm nằm trên đối tượng, ở cao độ của nó, trên lớp hiện hành với màu, kiểu đường và độ dày nét hiện hành.

Các điểm được vẽ theo kiểu điểm của bản vẽ, và mặc định là một chấm bị khuất dưới đường: hãy đặt trước một hình dễ thấy bằng <Command id="PTYPE" />, hoặc PDMODE. Toàn bộ việc chia là một bước mà <Command id="U" /> hoàn tác được, và các điểm của nó là tập chọn Previous, sẵn sàng để xóa hoặc di chuyển. Đối tượng khác, như văn bản hay tham chiếu khối, nhận thông báo <Message id="cannotDivideObject" />, và lệnh kết thúc. Danh sách thả xuống “Điểm” của các công cụ Vẽ cũng khởi động DIVIDE.

## Options

### Block

Thay cho điểm, các tham chiếu của một khối đã có trong bản vẽ: chỉ định tên khối, rồi có căn chỉnh từng tham chiếu theo đối tượng hay không, <Keyword id="Yes" /> (mặc định) hoặc <Keyword id="No" />, rồi số phân đoạn. Khi căn chỉnh, mỗi tham chiếu xoay theo đối tượng tại vị trí của nó, dọc theo đoạn thẳng hoặc tiếp tuyến với cung; khi không căn chỉnh, tất cả giữ hướng trục X của UCS. Tên không ứng với khối nào bị từ chối, và tên được hỏi lại. Các thuộc tính khối biến đổi của khối bị bỏ qua, như trong AutoCAD.

## Missing

Đường xoắn ốc, mà MellowCAD chưa vẽ được. Khối dọc theo một đối tượng không nằm trong mặt phẳng UCS được đặt trong mặt phẳng UCS, còn trợ giúp của AutoCAD đặt chúng trong mặt phẳng của chính đối tượng. Các điểm của đường tròn luôn bắt đầu theo trục X của UCS, còn AutoCAD bắt đầu chúng theo góc snap, SNAPANG, mà MellowCAD không có.

## Questions

### Lệnh tắt của DIVIDE trong CAD là gì?

`DIV`, rồi Enter hoặc Space. Gõ tên đầy đủ cũng được, và `_DIVIDE` trong AutoCAD ở mọi ngôn ngữ.

### Vì sao lệnh DIVIDE không chia được đối tượng?

Rất có thể lệnh vẫn chia: các điểm vẫn ở đó, được vẽ thành chấm trên đường. Mở <Command id="PTYPE" /> (`DDPTYPE`) và chọn dấu chữ thập hoặc hình tròn, hoặc gõ PDMODE và `3`: mọi điểm trong bản vẽ đổi ngay. Để bắt các điểm này, dùng truy bắt điểm Nút, `NOD`.

### Cách chia đoạn thẳng thành các phần bằng nhau trong CAD?

Chạy DIVIDE, chọn đoạn thẳng và gõ số phần, `5` cho năm phần. Bốn điểm giữa các phần là chỗ để truy bắt: truy bắt điểm Nút tìm ra chúng.

### Cách chia đường tròn thành các phần bằng nhau?

Làm tương tự: chọn đường tròn và gõ số phần. Đối tượng kín có số điểm bằng số phần, nên 6 cho sáu điểm, điểm đầu tại điểm 0° của đường tròn, rồi ngược chiều kim đồng hồ.

### Cách cắt đoạn thẳng thành các đoạn riêng?

DIVIDE chỉ đánh dấu vị trí. Để cắt đoạn thẳng tại đó, dùng <Command id="BREAK" />, hoặc <Command id="BREAKATPOINT" /> tại từng điểm, truy bắt vào điểm bằng Nút.
