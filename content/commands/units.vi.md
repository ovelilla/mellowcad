---
title: "Lệnh UNITS (đơn vị bản vẽ) trong AutoCAD"
metaTitle: "Lệnh UNITS (UN): chỉnh đơn vị trong CAD"
description: "Lệnh UNITS (UN) chỉnh đơn vị bản vẽ (Drawing Units): độ chính xác 0–8 chữ số thập phân, tỷ lệ chèn milimét, centimet, mét. Dùng thử miễn phí trên trình duyệt."
figure: "UNITS mở trên một tấm 100 x 60, rồi ID tại góc xa của tấm: tọa độ hiện theo độ chính xác của bản vẽ, hai chữ số thập phân."
sourceHash: "4dd8ca2f4f5c"
---

Lệnh UNITS mở hộp thoại Đơn vị bản vẽ (Drawing Units), nơi đặt cách bản vẽ ghi chiều dài và một đơn vị bản vẽ ứng với bao nhiêu. Như trong AutoCAD, hộp thoại là dạng modal: lệnh kéo dài cho đến khi OK hoặc Hủy đóng nó, thay đổi bằng OK là một bước mà <Command id="U" /> hoàn tác, còn Hủy hoặc Esc không thay đổi gì. Khi nhập với dấu nháy đơn, `'UNITS`, hộp thoại mở bên trong một lệnh đang chạy, và lệnh đó tiếp tục khi hộp thoại đóng. Mục đơn vị trên thanh trạng thái và Tiện ích bản vẽ ▸ Đơn vị trong menu ứng dụng cũng mở nó.

Loại (Type) của Chiều dài là Thập phân (Decimal), và Độ chính xác của nó, từ 0 đến 8 chữ số thập phân, là độ chính xác dùng để ghi mọi chiều dài: tọa độ, khoảng cách, diện tích, các giá trị mặc định được đề xuất ở dòng nhắc. Một bản vẽ mới ở đây bắt đầu với hai chữ số, trong khi mẫu hệ mét của AutoCAD bắt đầu với bốn. Tỷ lệ chèn (Insertion Scale) cho biết một đơn vị bản vẽ là gì, milimét, centimet hay mét; thanh trạng thái và nhập liệu động hiển thị nó. Kết quả mẫu (Sample Output) hiện một điểm theo độ chính xác đã chọn.

## Missing

Các kiểu chiều dài khác, Architectural, Engineering, Fractional và Scientific, và ký hiệu khoa học cho chiều dài cực lớn. Nhóm Góc: góc là độ thập phân, ngược chiều kim đồng hồ tính từ hướng đông, với độ chính xác do biến AUPREC đặt, gõ ở dòng lệnh. Các đơn vị chèn khác, trong đó có inch và feet; Lighting; Direction; và -UNITS, dạng dòng lệnh.

## Questions

### Lệnh tắt của UNITS trong CAD là gì?

`UN`, rồi Enter hoặc Space; `DDUNITS` cũng được. Tên đầy đủ cũng dùng được, và `_UNITS` trong AutoCAD ở mọi ngôn ngữ.

### Cách chỉnh đơn vị bản vẽ sang milimét hoặc mét trong CAD?

Mở UNITS và chọn Milimét, Centimet hoặc Mét trong Tỷ lệ chèn. Một đơn vị bản vẽ vẫn là một đơn vị: vẽ bức tường 5 m là 5 nếu tính bằng mét hoặc 5000 nếu tính bằng milimét. Lựa chọn này cho biết là đơn vị nào, và thanh trạng thái cùng nhập liệu động hiển thị nó.

### Cách chỉnh số chữ số thập phân trong CAD?

Chọn Độ chính xác trong UNITS, từ `0` đến `0.00000000`. Nó thay đổi cách ghi chiều dài, không bao giờ thay đổi hình học: một đoạn thẳng vẽ dài 10.125 vẫn dài 10.125 ở mọi độ chính xác.

### Vì sao kích thước (dim) không theo độ chính xác đặt trong UNITS?

Kích thước ghi giá trị theo độ chính xác riêng của kiểu kích thước, không theo độ chính xác của bản vẽ. Hãy đổi nó trong <Command id="DIMSTYLE" />, ở tab Đơn vị chính (Primary Units).

### Có vẽ bằng feet và inch được không?

Chưa: chiều dài là số thập phân, và tỷ lệ chèn có milimét, centimet và mét. Đơn vị Architectural và Engineering chưa có.
