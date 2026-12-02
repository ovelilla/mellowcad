---
title: "Lệnh PROPERTIES (thuộc tính) trong AutoCAD"
metaTitle: "Lệnh PROPERTIES (PR, Ctrl+1) trong CAD"
description: "Cách dùng bảng Thuộc tính PROPERTIES (PR, Ctrl+1) trong AutoCAD: hàng Chung và Hình học, *VARIES*, từng loại đối tượng, thiết lập hiện hành. Dùng thử miễn phí."
figure: "Một đường tròn được chọn ở dòng lệnh, các grip hiện ra, rồi PROPERTIES: bảng mở bên cạnh bản vẽ với các hàng của đường tròn."
sourceHash: "c8d7627a41a5"
---

Lệnh PROPERTIES mở bảng Thuộc tính. Như trong AutoCAD, đây là một bảng chứ không phải hộp thoại: bảng vẫn mở trong lúc bạn chọn và vẽ, nổi trên bản vẽ hoặc neo ở cạnh bản vẽ, cho đến khi <Command id="PROPERTIESCLOSE" /> đóng nó. Ctrl+1 hiện và ẩn bảng, và gõ kèm dấu nháy đơn, `'PROPERTIES`, bảng mở ngay trong một lệnh đang chạy. Ban đầu bảng đóng, như trong AutoCAD, và mở lại ở lần truy cập sau nếu bạn để nó mở.

Khi có đối tượng được chọn, bảng hiện thuộc tính của chúng, và bạn đổi một thuộc tính bằng cách gõ hoặc chọn giá trị mới ở hàng của nó. Nhóm Chung đứng đầu, theo thứ tự của AutoCAD: Màu, Lớp, Kiểu đường, Độ dày nét và Chiều dày, `*KHÁC NHAU*` ở chỗ các đối tượng đã chọn khác nhau. Bên dưới là các hàng riêng của từng loại: điểm đầu và điểm cuối, chiều dài và góc của đoạn thẳng; tâm, bán kính, đường kính, chu vi và diện tích của đường tròn; các hàng của cung tròn, của elip, các đỉnh và bề rộng của đa tuyến, các điểm của spline, các hàng của văn bản, của tham chiếu khối. Tọa độ tính theo UCS hiện hành, và các hàng chỉ để báo, như Chiều dài của đoạn thẳng, có màu xám. Danh sách thả xuống ở trên cùng liệt kê `Tất cả` và từng loại kèm số lượng: chọn một loại để chỉ xem và sửa loại đó. Khi không chọn gì, nhóm Chung hiện lớp, màu, kiểu đường và độ dày nét hiện hành, mà bạn đặt ở đó cho các đối tượng mới. Mỗi lần sửa là một bước mà <Command id="U" /> lấy lại. Các nhóm thu gọn bằng tiêu đề của chúng, và mỗi nhóm giữ trạng thái thu gọn hay mở cho loại đối tượng đó trên thiết bị này, như AutoCAD giữ chúng.

## Missing

Tỷ lệ kiểu đường của nhóm Chung cho nhiều đối tượng cùng lúc hoặc, khi không chọn gì, cho các đối tượng mới (CELTSCALE); Kiểu in, Độ trong suốt và Siêu liên kết, và Vật liệu. Không sửa được ở đây các hàng hình học của nhiều đối tượng cùng loại cùng lúc, nội dung của văn bản và giá trị thuộc tính khối. Ba nút cạnh danh sách loại (Toggle value of PICKADD Sysvar, Select Objects, Quick Select) và, khi không chọn gì, mọi nhóm trừ Chung.

## Questions

### Lệnh tắt của PROPERTIES trong CAD là gì?

Ctrl+1, phím này cũng ẩn bảng đi. Gõ: `PR`, `CH` hoặc `MO`, rồi Enter hoặc Space. Tên đầy đủ cũng dùng được, và `_PROPERTIES` trong AutoCAD ở bất kỳ ngôn ngữ nào.

### Bảng Thuộc tính bị mất: làm sao hiện lại?

Nhấn Ctrl+1 hoặc gõ `PR`: bảng hiện lại ở chỗ bạn để nó, nổi hoặc neo ở cạnh bản vẽ. Nhấn Ctrl+1 khi bảng đang hiện sẽ ẩn nó, thường là vì thế mà bảng biến mất.

### Cách đổi thuộc tính nhiều đối tượng cùng lúc trong CAD?

Chọn tất cả, rồi đổi hàng: mọi đối tượng đã chọn nhận giá trị mới. Hàng có giá trị khác nhau ghi `*KHÁC NHAU*` cho đến khi bạn đặt nó. Để chỉ đổi, chẳng hạn, các đường tròn trong số đó, chọn loại đó ở danh sách thả xuống trên cùng.

### Lệnh PROPERTIES và MATCHPROP khác nhau thế nào?

PROPERTIES hiện và đặt giá trị của các đối tượng đã chọn. <Command id="MATCHPROP" /> sao chép chúng từ một đối tượng sang các đối tượng khác, không cần gõ giá trị.
