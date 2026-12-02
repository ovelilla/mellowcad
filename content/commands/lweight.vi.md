---
title: "Lệnh LWEIGHT (độ dày nét) trong AutoCAD"
metaTitle: "Lệnh LWEIGHT (LW) chỉnh độ dày nét trong CAD"
description: "Lệnh LWEIGHT (LW): độ dày nét cho đối tượng mới tính bằng milimét, 24 giá trị chuẩn, ByLayer, và độ dày nét trên màn hình. Dùng thử miễn phí trên trình duyệt."
figure: "Một tấm có đường bao 0.70 mm, rồi nhập 0.1 cho lỗ của nó, được làm tròn thành 0.09 mm: hai độ dày nét như màn hình hiển thị."
sourceHash: "154784b2b402"
---

Lệnh LWEIGHT đặt độ dày nét dùng để vẽ các đối tượng mới, tính bằng milimét. AutoCAD mở hộp thoại Lineweight Settings; MellowCAD chưa có hộp thoại này, nên LWEIGHT chạy dạng dòng lệnh mà AutoCAD cũng có, <Command id="-LWEIGHT" />. Lệnh cho biết độ dày nét hiện hành, ban đầu là `BYLAYER`, và hỏi giá trị mới: một trong 24 giá trị chuẩn của AutoCAD, từ 0.00 đến 2.11 mm. Mọi giá trị khác được đặt thành giá trị chuẩn gần nhất, kèm thông báo, và giá trị âm bị từ chối với <Message id="invalidLineweightNumber" />. Enter giữ độ dày nét hiện hành. Mỗi thay đổi là một bước mà <Command id="U" /> hoàn tác.

Ở đây độ dày nét hiển thị trên màn hình ngay từ đầu: AutoCAD chỉ hiển thị chúng khi nút Lineweight trên thanh trạng thái (LWDISPLAY) được bật, nhưng MellowCAD không có layout và in ấn, nên màn hình là nơi duy nhất chúng có thể hiện ra. Nút Hiển thị độ dày nét trên thanh trạng thái tắt và bật chúng. Một đa tuyến có bề rộng hiển thị bề rộng của nó trên mặt bằng, không phải độ dày nét.

## Options

### ?

Liệt kê các giá trị lệnh nhận, ByLayer và 24 độ dày nét chuẩn, rồi hỏi lại.

### BYLAYER

Đối tượng mới lấy độ dày nét của lớp của chúng, như lúc ban đầu.

## Missing

ByBlock và Default (LWDEFAULT), độ dày nét theo inch, hộp thoại Lineweight Settings và mục Lineweight Settings… trong danh sách thả xuống.

## Questions

### Lệnh tắt của LWEIGHT trong CAD là gì?

`LW`, rồi Enter hoặc Space; `LINEWEIGHT` cũng là một lệnh tắt. Tên đầy đủ cũng dùng được, và `_LWEIGHT` trong AutoCAD ở mọi ngôn ngữ.

### Vì sao độ dày nét không hiển thị trong CAD?

Trong AutoCAD, độ dày nét chỉ hiển thị trên màn hình khi nút Lineweight trên thanh trạng thái được bật (LWDISPLAY 1); ban đầu nút này tắt. Ở đây ban đầu nó bật. Các độ dày nét mỏng đều được vẽ bằng nét mảnh nhất của màn hình, nên sự khác biệt chỉ thấy ở các nét dày hơn; và đối tượng có độ dày nét ByLayer thì lấy độ dày nét của lớp.

### Cách đổi độ dày nét của đối tượng đã vẽ?

Chọn đối tượng và chọn độ dày nét ở hàng Độ dày nét của bảng Thuộc tính, hoặc ở độ dày nét của chính lớp trong Trình quản lý thuộc tính lớp khi đối tượng là ByLayer. LWEIGHT chỉ đặt độ dày nét cho các đối tượng vẽ sau nó.

### AutoCAD có những độ dày nét nào?

24 giá trị cố định tính bằng milimét: 0.00, 0.05, 0.09, 0.13, 0.15, 0.18, 0.20, 0.25, 0.30, 0.35, 0.40, 0.50, 0.53, 0.60, 0.70, 0.80, 0.90, 1.00, 1.06, 1.20, 1.40, 1.58, 2.00 và 2.11. Nhập một giá trị khác, chẳng hạn 0.45, và LWEIGHT lấy giá trị gần nhất, giá trị mỏng hơn khi cách đều.
