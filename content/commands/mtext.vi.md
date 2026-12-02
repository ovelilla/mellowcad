---
title: "Lệnh MTEXT (viết chữ nhiều dòng) trong AutoCAD"
metaTitle: "Lệnh MTEXT (T) viết chữ nhiều dòng trong CAD"
description: "Lệnh MTEXT (T) theo từng dòng nhắc: hai góc hoặc Width, Height, Justify và Line spacing, các đoạn văn tự xuống dòng trong một đối tượng. Dùng thử miễn phí."
figure: "Một ghi chú trong khung: đặt chiều cao trước, rồi góc đối diện, và một đoạn văn tự xuống dòng theo chiều rộng giữa hai góc."
sourceHash: "0177fafe871f"
---

Lệnh MTEXT viết văn bản nhiều dòng: một đối tượng chứa các đoạn văn tự xuống dòng theo một chiều rộng. Bạn chọn góc thứ nhất và góc đối diện, và khung giữa chúng đặt chiều rộng; rồi bạn gõ chữ trong một trình soạn thảo hiện ngay tại chỗ, nơi Enter bắt đầu một đoạn văn mới và Ctrl+Enter, hoặc một cú nhấp bên ngoài khung, giữ lại văn bản. Khi trình soạn thảo đang mở, thanh Ribbon hiển thị tab Soạn thảo văn bản, nơi kiểu chữ, chiều cao hay căn lề được chọn áp dụng cho toàn bộ văn bản. Nhấn Esc khi đã gõ gì đó thì được hỏi có lưu hay không, như hộp thoại Unsaved Changes của AutoCAD. Với các dòng mà mỗi dòng là một đối tượng riêng, dùng <Command id="TEXT" />.

Dòng đầu tiên cho biết kiểu chữ và chiều cao hiện hành. Mọi lựa chọn đều được hỏi ở dòng nhắc góc đối diện và quay lại dòng nhắc đó, nên một lần chạy đặt chiều cao, căn lề và các thứ khác trước khi khép khung. Chữ xuống dòng ở chỗ một dòng sẽ vượt quá chiều rộng, và một từ dài hơn chiều rộng thì vượt ra ngoài. Chiều cao dùng chung với <Command id="TEXT" /> và được giữ trong bản vẽ; căn lề, góc xoay và khoảng cách dòng bắt đầu từ mặc định ở mỗi lần chạy. <Command id="-MTEXT" /> hỏi giống vậy, rồi nhận văn bản trên dòng lệnh, từng dòng một.

## Options

### Height

Đặt chiều cao chữ, nhập số hoặc bằng khoảng cách từ góc thứ nhất đến một điểm; giá trị phải lớn hơn không. Chiều cao được giữ cho lần chạy sau, và cho <Command id="TEXT" />.

### Justify

Đặt điểm nào trong chín điểm của khung làm điểm treo chữ: mặc định trên bên trái, hoặc trên, giữa và dưới theo trái, giữa và phải, như dòng nhắc liệt kê. Chữ treo từ điểm đó của khung, bất kể khung được kéo theo chiều nào.

### Line spacing

Hỏi loại, at least (mặc định), chừa chỗ cho dòng có chữ cao hơn, hoặc exactly, rồi hỏi một hệ số viết với chữ x, như `2x`, hoặc một khoảng cách. Khoảng cách dòng đơn là 1x, và hệ số từ 0.25x đến 4x.

### Rotation

Xoay khung và chữ trong đó, theo một góc nhập vào hoặc chỉ từ góc thứ nhất.

### Style

Đặt một kiểu chữ làm hiện hành, theo tên; <Keyword id="?" /> liệt kê các kiểu chữ của bản vẽ, và tên không có trong bản vẽ bị từ chối. Kiểu chữ được tạo trong hộp thoại Kiểu chữ mà <Command id="STYLE" /> mở ra.

### Width

Hỏi chiều rộng thay cho góc đối diện, nhập số hoặc bằng khoảng cách đến một điểm, rồi mở trình soạn thảo. Chiều rộng 0, hoặc Enter, để các dòng không tự xuống dòng, mỗi dòng dài như đã gõ.

## Missing

Columns, mà AutoCAD 2027 liệt kê ở dòng nhắc góc đối diện, không có. Định dạng bên trong văn bản, như chiều cao, phông chữ hay màu của một từ, phân số xếp chồng hoặc gạch chân, không được vẽ hay áp dụng, và trình soạn thảo không có thước, tab, thụt lề hay danh sách, cũng không có con trỏ nhập liệu trên bản vẽ. Tab Soạn thảo văn bản trên thanh Ribbon có bộ sưu tập kiểu chữ, chiều cao, Căn lề và Đóng Soạn thảo văn bản, nhưng không có Annotative, Mask, định dạng, ký hiệu đầu dòng và đánh số, khoảng cách dòng và căn lề đoạn văn, Insert, Spell Check, Tools hay Options của AutoCAD, và chiều cao của nó thay đổi toàn bộ văn bản, trong khi của AutoCAD đặt chiều cao cho chữ gõ tiếp theo. Không có nền che (mask) hay khung chữ, không có chiều cao xác định, không có chú thích theo tỷ lệ (annotative) và không có truy bắt điểm Nút ở các góc của nó, và một cú nhấp bên trong khung chọn nó dù ngoài các chữ cái, trong khi AutoCAD không chọn gì.

## Questions

### Lệnh tắt của MTEXT trong CAD là gì?

`T` hoặc `MT`, rồi Enter hoặc Space; `_MTEXT` trong AutoCAD ở mọi ngôn ngữ. <Command id="-MTEXT" />, `-T`, hỏi giống vậy và nhận văn bản trên dòng lệnh.

### Cách xuống dòng khi viết chữ bằng MTEXT?

Nhấn Enter: nó bắt đầu một đoạn văn mới. Trong một đoạn văn, các dòng tự xuống dòng theo chiều rộng của khung. Ctrl+Enter, hoặc một cú nhấp bên ngoài khung, đóng trình soạn thảo và giữ lại văn bản.

### Cách đổi chiều rộng của văn bản nhiều dòng?

Chọn nó và kéo grip ở cạnh bên: chữ xuống dòng lại khi chiều rộng thay đổi, quanh điểm căn lề của nó. Defined width của bảng Thuộc tính làm việc này bằng số, và các hàng khoảng cách dòng của bảng đổi khoảng cách dòng.

### Cách chuyển MTEXT thành văn bản một dòng?

Dùng <Command id="EXPLODE" />: mỗi dòng của nó trở thành một <Command id="TEXT" />, căn trái tại chỗ dòng đó, như AutoCAD làm. Còn để gõ lại nó trong trình soạn thảo, hãy nhấp đúp vào nó.
