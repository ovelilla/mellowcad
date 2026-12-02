---
title: "Lệnh ATTDEF (định nghĩa thuộc tính) trong AutoCAD"
metaTitle: "Lệnh ATTDEF (ATT) tạo thuộc tính khối trong CAD"
description: "Lệnh ATTDEF (ATT) trong AutoCAD định nghĩa thuộc tính khối: các chế độ, nhãn, câu nhắc và giá trị mặc định, rồi vị trí văn bản. Dùng thử miễn phí."
figure: "Ký hiệu cửa: thuộc tính NUM căn giữa trong một đường tròn, câu nhắc là chính nhãn và giá trị mặc định là 1, sẵn sàng đưa vào một khối."
sourceHash: "f0fc3d8763e7"
---

ATTDEF định nghĩa một thuộc tính khối: một nhãn, một câu nhắc và một giá trị mặc định, đặt trong bản vẽ thành một dòng văn bản. Chọn nó cùng các đối tượng khác khi bạn tạo khối bằng <Command id="BLOCK" />, và mỗi tham chiếu đến khối đó giữ một giá trị riêng cho thuộc tính: số hiệu cửa, mã chi tiết, tên phòng. Cho đến lúc đó, định nghĩa hiện nhãn của nó.

ATTDEF của AutoCAD mở hộp thoại Attribute Definition, mà MellowCAD không có: ở đây ATTDEF hỏi tại dòng lệnh những gì <Command id="-ATTDEF" /> hỏi, như bản console của AutoCAD. Lệnh cho biết các chế độ hiện hành và hỏi chế độ cần đổi, cho đến khi Enter đi tiếp. Rồi đến nhãn: không có khoảng trắng, vì khoảng trắng kết thúc nó, và chữ thường được đổi thành chữ in hoa; chỉ nhấn Enter sẽ báo <Message id="tagCannotBeNull" />. Rồi đến câu nhắc mà <Command id="INSERT" /> sẽ dùng để hỏi giá trị, Enter lấy nhãn, và giá trị mặc định. Cuối cùng là vị trí của văn bản, với các câu hỏi của <Command id="TEXT" />: điểm bắt đầu, chiều cao và góc xoay. Chiều cao và cách căn lề là của TEXT, dùng chung theo cả hai chiều. Enter tại điểm bắt đầu đặt định nghĩa xuống một dòng dưới định nghĩa vừa tạo, với chiều cao, góc xoay, kiểu chữ và cách căn lề của nó, nên các thuộc tính của một khối xếp dòng này dưới dòng kia.

## Options

### Invisible

Giá trị không hiện trên các tham chiếu, cho đến khi <Command id="ATTDISP" /> bật nó. Mỗi chế độ là một công tắc: chọn nó sẽ đổi giữa `Y` và `N`, ghi lại các chế độ và hỏi thêm một lần. Các chế độ được giữ cho lần ATTDEF tiếp theo.

### Constant

Mọi tham chiếu giữ cùng một giá trị, mà ATTDEF hỏi thay cho câu nhắc và giá trị mặc định; INSERT không bao giờ hỏi giá trị đó.

### Verify

INSERT hỏi giá trị lần thứ hai để kiểm tra, sau khi đã hỏi mỗi giá trị một lần.

### Preset

INSERT không hỏi giá trị: mỗi tham chiếu lấy giá trị mặc định.

### Lock position

Bật từ đầu: thuộc tính nằm yên ở chỗ khối đặt nó.

### Justify

Hỏi văn bản được căn theo điểm của nó thế nào, như TEXT: <Keyword id="Left" />, <Keyword id="Center" />, <Keyword id="Right" />, <Keyword id="Middle" />, hoặc một trong chín điểm theo trên, giữa và dưới, trái, giữa và phải. Dòng nhắc điểm bắt đầu khi đó hỏi điểm mà cách căn lề chỉ định: giữa chính giữa căn giá trị vào giữa một ký hiệu.

### Style

Hỏi kiểu chữ cần dùng, kiểu này trở thành kiểu hiện hành; <Keyword id="?" /> liệt kê các kiểu chữ của bản vẽ.

## Missing

Hộp thoại Attribute Definition: ATTDEF hỏi tại dòng lệnh. Các chế độ Annotative và Multiple lines, mà AutoCAD 2027 liệt kê sau Lock position, và các dòng của thuộc tính nhiều dòng. Field, các cách căn lề Align và Fit, và `?` của Style hỏi liệt kê những kiểu chữ nào.

## Questions

### Lệnh tắt của ATTDEF trong CAD là gì?

`ATT`, rồi Enter hoặc Space; `DDATTDEF` cũng được. `-ATT` là <Command id="-ATTDEF" />, dạng dòng lệnh, mà ở đây ATTDEF cũng chạy. `_ATTDEF` dùng được trong AutoCAD ở bất kỳ ngôn ngữ nào.

### Cách tạo khối có thuộc tính trong CAD?

Vẽ ký hiệu, rồi chạy ATTDEF cho mỗi thuộc tính và đặt văn bản của nó ở chỗ giá trị cần hiện. Chạy <Command id="BLOCK" />, chọn điểm cơ sở và chọn ký hiệu cùng các thuộc tính, theo thứ tự mà INSERT cần hỏi. Sau đó mỗi lần <Command id="INSERT" /> khối sẽ hỏi một giá trị cho mỗi thuộc tính, đề xuất giá trị mặc định của nó.

### Nhãn, câu nhắc và giá trị mặc định khác nhau thế nào?

Nhãn đặt tên cho thuộc tính, như một mã định danh: đó là thứ định nghĩa hiện ra, và là tên ô mà <Command id="EATTEDIT" /> ghi. Câu nhắc là câu hỏi INSERT đặt ra để lấy giá trị. Giá trị mặc định là giá trị được đề xuất, mà Enter chấp nhận.

### Cách sửa định nghĩa thuộc tính trong CAD?

Nhấp đúp vào nó trước khi đưa vào khối: <Command id="TEXTEDIT" /> mở nhãn, câu nhắc và giá trị mặc định của nó. Khi đã ở trong khối, giá trị của từng tham chiếu được sửa bằng <Command id="ATTEDIT" /> hoặc <Command id="EATTEDIT" />.
