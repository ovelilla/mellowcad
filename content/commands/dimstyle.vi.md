---
title: "Lệnh DIMSTYLE (kiểu kích thước) trong AutoCAD"
metaTitle: "Lệnh D (DIMSTYLE) trong CAD: chỉnh kiểu dim"
description: "Cách dùng lệnh DIMSTYLE (D): kiểu kích thước từ ISO-25, tạo mới, đặt hiện hành, chiều cao chữ, mũi tên, tỷ lệ và đơn vị. Dùng thử miễn phí trên trình duyệt."
figure: "Kích thước vẽ theo ISO-25, kiểu hiện hành: mũi tên, chữ phía trên đường và dấu phẩy làm dấu thập phân."
sourceHash: "b7333ee9b6b4"
---

Lệnh DIMSTYLE (kiểu kích thước) quản lý các kiểu kích thước của bản vẽ: những bộ thiết lập có tên, gồm cỡ mũi tên, chiều cao chữ, tỷ lệ tổng thể, đơn vị và các thiết lập khác, mà mọi kích thước lấy từ kiểu của nó. Bản vẽ mới bắt đầu với ISO-25 là kiểu hiện hành, kiểu hệ mét mà AutoCAD dùng khi bắt đầu. DIMSTYLE mở Trình quản lý kiểu kích thước, như trong AutoCAD; gõ kèm dấu nháy đơn khi đang trong một lệnh, `'DIMSTYLE`, nó mở mà không kết thúc lệnh đó.

Trình quản lý cho biết kiểu hiện hành và liệt kê các kiểu, tất cả hoặc chỉ những kiểu đang dùng. “Đặt hiện hành” đặt kiểu đang chọn làm hiện hành. “Mới...” hỏi tên, đề xuất `Copy of` kèm tên kiểu làm điểm xuất phát, rồi mở các thiết lập của kiểu mới; kiểu này thành hiện hành khi trình quản lý đóng. “Hiệu chỉnh...” mở các thiết lập của kiểu đang chọn trên các tab của trình quản lý: “Đường” (khoảng cách song song, phần kéo dài qua đường kích thước, khoảng hở từ gốc), “Ký hiệu và mũi tên” (cỡ mũi tên, dấu tâm), “Chữ” (chiều cao chữ, khoảng hở với đường kích thước), “Bố trí” (tỷ lệ tổng thể, và có vẽ đường kích thước giữa các đường gióng hay không) và “Đơn vị chính” (độ chính xác, dấu thập phân, số 0 ở cuối, độ chính xác góc). “OK” áp dụng chúng, và mọi kích thước thuộc kiểu đó được vẽ lại ngay. Nhấp chuột phải vào một kiểu để đổi tên hoặc xóa nó; tên đã dùng bị từ chối, và không xóa được ISO-25, kiểu hiện hành và kiểu đang dùng. Mọi thao tác trong trình quản lý là một bước mà U hoàn tác được.

## Missing

Phần xem trước, “Mô tả”, “Ghi đè” và “So sánh” của trình quản lý; không có kiểu con cho một loại kích thước, không có “Đơn vị thay thế” hay “Dung sai”, và chỉ có các thiết lập kể trên. Biến kích thước gõ tại dòng lệnh, như DIMSCALE, không tạo ghi đè cho kiểu hiện hành. Bản vẽ mới chỉ có ISO-25, không có các kiểu Standard và Annotative mà bản vẽ hệ mét mới trong AutoCAD cũng có.

## Questions

### Lệnh tắt của DIMSTYLE trong CAD là gì?

`D`, rồi Enter hoặc Space; cả `DST`, `DIMSTY` và `DDIM`, và `_DIMSTYLE` trong AutoCAD ở mọi ngôn ngữ. <Command id="-DIMSTYLE" /> thì làm việc tại dòng lệnh: lưu các thiết lập hiện hành thành một kiểu mới, hoặc đặt một kiểu làm hiện hành theo tên.

### Cách chỉnh cỡ chữ kích thước trong CAD?

Chọn kiểu trong trình quản lý, nhấn “Hiệu chỉnh...” và đổi “Chiều cao chữ” ở tab “Chữ”, hoặc “Dùng tỷ lệ tổng thể” ở tab “Bố trí”, giá trị nhân mọi kích cỡ của kiểu, cả mũi tên và khoảng hở cùng với chữ. Mọi kích thước thuộc kiểu đó được vẽ lại ngay. Để chỉ đổi một số kích thước, hãy cho chúng một kiểu riêng.

### Cách áp dụng kiểu kích thước cho các kích thước đã vẽ?

Chọn các kích thước và chọn kiểu ở hàng “Kiểu kích thước” của bảng Thuộc tính, hoặc nhấp chuột phải vào chúng và chọn kiểu trong mục “Kiểu kích thước”: cách nào cũng là một bước hoàn tác. Kích thước mới lấy kiểu hiện hành, mà “Đặt hiện hành” trong trình quản lý thay đổi. Danh sách kiểu kích thước trên thanh Ribbon (Chú thích › Kích thước, và phần mở rộng của Trang chủ › Chú thích) làm điều tương tự: khi có kích thước được chọn, nó đổi kiểu của chúng; khi không có gì được chọn, nó đặt kiểu làm hiện hành.

### Cách đổi dấu thập phân của kích thước?

ISO-25 ghi dấu phẩy, như `82,5`. Ở tab “Đơn vị chính”, đặt “Dấu thập phân” là dấu chấm hoặc dấu cách; “Độ chính xác” và “Bỏ số 0 ở cuối” cũng ở đó. Dòng lệnh vẫn báo giá trị đo với dấu chấm, như của AutoCAD.

### Cách tạo kiểu kích thước mới?

Nhấn “Mới...”, đặt tên và chọn kiểu làm điểm xuất phát, rồi “Tiếp tục”: các thiết lập của nó mở ra, và “OK” tạo kiểu. Kiểu này thành hiện hành khi trình quản lý đóng, và mọi kích thước vẽ từ đó trở đi đều lấy nó.
