---
title: "Lệnh TEXT (viết chữ) trong AutoCAD"
metaTitle: "Lệnh TEXT (DT) viết chữ trong CAD: cách dùng"
description: "Lệnh TEXT (DT) viết chữ một dòng: điểm bắt đầu, chiều cao, góc xoay, Justify và Style, mỗi dòng một đối tượng. Dùng thử miễn phí trên trình duyệt."
figure: "Hai dòng văn bản một dòng được căn giữa trong một khung, căn lề Middle Center: mỗi dòng là một đối tượng riêng."
sourceHash: "7ff166aadef6"
---

Lệnh TEXT (viết chữ) viết văn bản một dòng. Bạn cho điểm bắt đầu, chiều cao và góc xoay, rồi gõ một dòng và nhấn Enter: dòng đó trở thành một đối tượng riêng, và dòng tiếp theo bắt đầu ngay bên dưới. Một dòng trống kết thúc lệnh. Nhấp vào chỗ khác trước đó thì các dòng tiếp theo bắt đầu tại điểm đó, và Esc giữ lại các dòng đã nhập, bỏ dòng đang gõ. Với một đoạn văn tự xuống dòng theo một chiều rộng, thành một đối tượng, hãy dùng <Command id="MTEXT" />.

Dòng đầu tiên báo kiểu chữ, chiều cao và căn lề hiện hành. Chiều cao là chiều cao dùng chung với <Command id="MTEXT" /> và <Command id="ATTDEF" />, được lưu trong bản vẽ, và lần TEXT sau đề xuất nó làm mặc định; kiểu chữ có chiều cao riêng thì bỏ qua dòng nhắc chiều cao. Enter ở dòng nhắc điểm bắt đầu viết tiếp bên dưới dòng cuối cùng TEXT đã viết, không hỏi lại chiều cao hay góc xoay. U hoàn tác cả lần chạy.

## Options

### Justify

Hỏi văn bản treo vào điểm của nó ở vị trí nào: <Keyword id="Left" /> (mặc định), <Keyword id="Center" />, <Keyword id="Right" />, <Keyword id="Middle" />, hoặc một trong chín điểm, trên, giữa và dưới kết hợp với trái, giữa và phải, theo thứ tự dòng nhắc liệt kê. Sau đó dòng nhắc điểm bắt đầu hỏi điểm mà kiểu căn lề đó chỉ định: với Middle Center là điểm giữa. Như trong AutoCAD, chín điểm này cũng được nhận ở dòng nhắc đầu tiên dù không được liệt kê, nên gõ các chữ cái của Middle Center ở đó sẽ hỏi ngay điểm giữa. Căn lề được lưu trong bản vẽ cho lần TEXT sau.

### Style

Hỏi tên kiểu chữ cần đặt làm hiện hành, Enter giữ kiểu đang có. <Keyword id="?" /> liệt kê các kiểu chữ của bản vẽ; một tên bản vẽ không có bị từ chối và được hỏi lại. Kiểu chữ được tạo trong hộp thoại Kiểu chữ (Text Style) mà <Command id="STYLE" /> mở.

## Missing

Các kiểu căn lề Align và Fit. <Keyword id="?" /> của Style liệt kê mọi kiểu chữ cùng lúc, không hỏi liệt kê những kiểu nào và không dừng từng trang. Văn bản được gõ trong ô nhập liệu động, không có con trỏ nhập trên bản vẽ, và nội dung của nó không gõ lại được trong bảng Thuộc tính, nơi cũng thiếu các hàng Annotative, Width factor, Obliquing, Upside down và Backward. Nhấp vào trong khung của một văn bản sẽ chọn nó dù không trúng chữ, trong khi AutoCAD không chọn gì.

## Questions

### Lệnh tắt của TEXT trong CAD là gì?

`DT`, rồi Enter hoặc Space; `DTEXT` và `TEXT` cũng được, và `_TEXT` trong AutoCAD ở mọi ngôn ngữ. `T` không phải của TEXT: nó chạy <Command id="MTEXT" />, văn bản nhiều dòng.

### Cách căn lề chữ (text align) trong CAD?

Chọn <Keyword id="Justify" /> ở dòng nhắc đầu tiên, hoặc gõ các chữ cái của kiểu căn lề ở đó, rồi cho điểm mà nó chỉ định: Middle Center đặt điểm giữa của mỗi dòng vào điểm của nó, như một nhãn nằm giữa một khung. Để chữ chạy dọc một đường nghiêng, gõ góc đó ở dòng nhắc góc xoay.

### TEXT và MTEXT khác nhau thế nào?

TEXT tạo một đối tượng cho mỗi dòng, mỗi dòng được di chuyển, sửa và căn lề riêng, và không bao giờ tự xuống dòng. <Command id="MTEXT" /> tạo một đối tượng gồm các đoạn văn tự xuống dòng theo chiều rộng của một khung, căn lề chung cho cả khối. Cả hai dùng chung chiều cao chữ và các kiểu chữ.

### Cách sửa chữ (text) trong CAD?

Nhấp đúp vào nó: <Command id="TEXTEDIT" /> mở nó để gõ lại, rồi hỏi văn bản tiếp theo cần sửa cho đến khi bạn nhấn Esc. Chiều cao và góc xoay của nó là các hàng của bảng Thuộc tính, và grip của nó dùng để di chuyển nó.
