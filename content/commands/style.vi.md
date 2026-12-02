---
title: "Lệnh STYLE (kiểu chữ) trong AutoCAD"
metaTitle: "Lệnh STYLE (ST): text style trong CAD"
description: "Lệnh STYLE (ST) quản lý kiểu chữ: tạo mới, đổi tên, xóa, đặt hiện hành, chiều cao cố định, tác động lên TEXT và MTEXT. Dùng thử miễn phí trên trình duyệt."
figure: "Một bảng tên: STYLE, rồi TEXT, với Style ? liệt kê kiểu chữ của bản vẽ, Standard bằng Arial, và tên trên bảng được viết bằng kiểu đó."
sourceHash: "dc2db204a8ac"
---

Lệnh STYLE quản lý các kiểu chữ (text style) của bản vẽ: thứ dùng để viết một văn bản. Mọi văn bản, văn bản nhiều dòng và thuộc tính khối đều có một kiểu chữ, và đối tượng mới lấy kiểu chữ hiện hành, Standard trong một bản vẽ mới. STYLE mở hộp thoại Kiểu chữ (Text Style), như trong AutoCAD. Tập chọn có trước khi chạy lệnh bị bỏ, như hộp thoại bỏ nó, và khi nhập với dấu nháy đơn bên trong một lệnh khác, `'STYLE`, hộp thoại mở ra mà không kết thúc lệnh đó; lệnh đó tiếp tục khi hộp thoại đóng.

Hộp thoại ghi tên kiểu chữ hiện hành và liệt kê các kiểu chữ, tất cả hoặc chỉ những kiểu đang dùng. Mới... hỏi một tên, đề xuất `style1`, `style2`… tên trống đầu tiên, và tạo một bản sao của kiểu đang chọn, đặt làm hiện hành. Đặt hiện hành biến kiểu đang chọn thành kiểu hiện hành; F2 sửa tên của nó, và một tên đã dùng, viết hoa hay thường, bị từ chối, như AutoCAD từ chối. Xóa bỏ một kiểu chữ, nhưng không bao giờ bỏ Standard, kiểu hiện hành hay kiểu đang dùng. Chiều cao cho kiểu chữ một chiều cao cố định, được áp dụng bằng Áp dụng: 0, mặc định, để nó tự do, nên <Command id="TEXT" /> hỏi chiều cao mỗi lần; khi đã đặt chiều cao, TEXT không hỏi. Hủy loại bỏ một chiều cao chưa áp dụng, và đổi thành Đóng khi đã có thay đổi. Mọi thao tác trong hộp thoại là một bước mà <Command id="U" /> hoàn tác. Khi đang chọn văn bản, hàng Kiểu của bảng Thuộc tính đổi chúng sang kiểu khác, trong một bước.

## Missing

Phần xem trước của hộp thoại. Phông chữ, kiểu phông và big font, hệ số chiều rộng, góc nghiêng, và các hiệu ứng Upside down, Backwards và Vertical: mọi kiểu chữ đều được vẽ bằng Arial, đứng thẳng, hệ số rộng 1. Kiểu chữ chú thích theo tỷ lệ (annotative), và kiểu Annotative mà bản vẽ mới của AutoCAD có bên cạnh Standard. `-STYLE`, hỏi tất cả ở dòng lệnh.

## Questions

### Lệnh tắt của STYLE trong CAD là gì?

`ST`, rồi Enter hoặc Space; `DDSTYLE` cũng được. `_STYLE` dùng được trong AutoCAD ở mọi ngôn ngữ.

### Cách đổi kiểu chữ (text style) trong CAD?

Với văn bản mới, đặt kiểu chữ làm hiện hành bằng Đặt hiện hành trong hộp thoại mà STYLE mở, hoặc bằng lựa chọn <Keyword command="TEXT" id="Style" /> của <Command id="TEXT" />. Với văn bản đã viết, chọn nó và chọn kiểu ở hàng Kiểu của bảng Thuộc tính. Danh sách Kiểu chữ trên thanh Ribbon (Chú thích › Văn bản, và phần mở rộng của Trang chủ › Chú thích) làm được cả hai: khi đang chọn văn bản thì đổi kiểu cho nó, khi không chọn gì thì đặt kiểu đó làm hiện hành.

### Cách đổi phông chữ của một kiểu chữ?

Trong AutoCAD, ở Font Name của hộp thoại Text Style. Ở đây thì chưa: mọi kiểu chữ đều được vẽ bằng Arial, và các kiểu chỉ khác nhau ở tên và chiều cao.

### Vì sao lệnh TEXT không hỏi chiều cao chữ?

Kiểu chữ hiện hành có chiều cao riêng. Đặt chiều cao của nó về 0 trong hộp thoại Kiểu chữ, rồi Áp dụng, và <Command id="TEXT" /> lại hỏi chiều cao, đề xuất chiều cao dùng lần trước.
