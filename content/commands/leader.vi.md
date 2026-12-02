---
title: "Lệnh LEADER (đường dẫn chú thích) trong AutoCAD"
metaTitle: "Lệnh LEADER (LEAD) ghi chú thích trong CAD"
description: "Lệnh LEADER (LEAD): đường dẫn từ mũi tên đến dòng chú thích, đoạn móc ngang, các lựa chọn định dạng và khác gì MLEADER. Dùng thử miễn phí trên trình duyệt."
figure: "Một lỗ và ghi chú của nó: LEADER từ mép đường tròn, hai điểm, rồi hai dòng chữ; đoạn cuối đi lên, nên một đoạn móc ngang nối nó với chữ."
sourceHash: "3e9e26bfe826"
---

Lệnh LEADER vẽ một đường từ mũi tên đến một ghi chú. Chọn điểm đầu, nơi đặt mũi tên, rồi bao nhiêu điểm tùy ý; từ điểm thứ hai, dòng nhắc đưa ra <Keyword id="Annotation" />, mà Enter cũng chọn, <Keyword id="Format" /> và <Keyword id="Undo" />. Enter ở hai điểm đầu tiên kết thúc lệnh và không vẽ gì. Sau đó nhập ghi chú từng dòng một, Enter sau mỗi dòng, và Enter ở một dòng trống để kết thúc: đường dẫn và chữ của nó, một văn bản nhiều dòng, được tạo cùng nhau trong một bước, trên lớp hiện hành với màu, kiểu đường và độ dày nét hiện hành.

Chữ lấy chiều cao, khoảng cách tới đường và vị trí từ kiểu kích thước hiện hành: sau điểm cuối của đường dẫn, hoặc phía trước nó khi đường dẫn đi vào từ bên phải, và nằm trên đoạn cuối, đoạn này kéo dài bên dưới chữ. Khi đoạn cuối dốc lên hơn 15° so với phương ngang, LEADER thêm một đoạn móc ngang, một đoạn nằm ngang ngắn dài bằng mũi tên, kết thúc tại điểm bạn đã chọn. Mũi tên là loại tam giác kín tô đặc, chỉ được vẽ khi đoạn đầu tiên dài ít nhất gấp đôi mũi tên.

Đường dẫn đi theo chữ của nó: di chuyển, xoay hoặc thay đổi tỷ lệ chữ thì điểm cuối của đường dẫn đi theo, đoạn móc ngang được tính lại; xóa chữ thì đường dẫn vẫn còn, không có đoạn móc ngang. Đường dẫn và chữ được sao chép cùng nhau vẫn là một cặp. Grip của đường dẫn nằm tại các điểm của nó; bảng Thuộc tính hiển thị loại, kích thước mũi tên, khoảng cách và vị trí chữ, và tỷ lệ của nó.

## Options

### Annotation

Hỏi chữ, từng dòng một. Enter ở dòng đầu tiên sẽ hỏi một loại chú thích khác thay vào đó: <Keyword id="Mtext" /> (mặc định) mở trình soạn thảo văn bản tại điểm cuối của đường dẫn, nơi Enter xuống dòng và Ctrl+Enter hoặc một cú nhấp bên ngoài kết thúc; <Keyword id="Copy" /> đặt tại điểm cuối một bản sao của văn bản nhiều dòng, văn bản một dòng hoặc tham chiếu khối mà bạn chọn, từ chối mọi thứ khác với <Message id="leaderCopyRefused" />; <Keyword id="None" /> chỉ vẽ đường dẫn.

### Format

Đặt cách vẽ đường dẫn, rồi quay lại các điểm: <Keyword id="Spline" /> biến nó thành một đường cong trơn qua các điểm, <Keyword id="STraight" /> trở lại các đoạn thẳng, <Keyword id="Arrow" /> đặt lại mũi tên và <Keyword id="None" /> bỏ mũi tên. Enter giữ nguyên định dạng.

### Undo

Hủy điểm cuối cùng và hỏi lại điểm đó. Ở điểm thứ hai không có gì để hủy, và <Message id="invalidInputCapital" /> báo điều đó.

## Missing

Các chú thích Tolerance và Block: MellowCAD không có đối tượng dung sai hình học, và không chèn được khối từ bên trong LEADER, nên dòng nhắc lựa chọn liệt kê Copy, None và Mtext. Các kiểu mũi tên khác ngoài tam giác kín tô đặc, và màu, độ dày nét riêng của đường dẫn lấy từ kiểu kích thước. QLEADER và MLEADER, đường dẫn nhanh và đa đường dẫn chú thích (multileader), chưa có: các đa đường dẫn chú thích của file DXF vẫn mở và lưu lại được, nhưng không lệnh nào tạo hay sửa đường dẫn của chúng.

## Questions

### Lệnh tắt của LEADER trong CAD là gì?

`LEAD`, rồi Enter hoặc Space. Tên đầy đủ cũng dùng được, và `_LEADER` trong AutoCAD ở mọi ngôn ngữ.

### LEADER và MLEADER khác nhau thế nào?

LEADER là lệnh cũ hơn: một đường dẫn và một chữ riêng mà đường dẫn đi theo. MLEADER, lệnh AutoCAD hiện khuyên dùng, tạo một đối tượng đa đường dẫn chú thích (multileader) duy nhất, có kiểu riêng và nhiều đường dẫn tới một ghi chú. MellowCAD có LEADER; nó mở và lưu cả đường dẫn chú thích lẫn đa đường dẫn chú thích của file DXF, nhưng không có MLEADER để tạo hay sửa chúng.

### Cách ghi chú thích có đường dẫn trong CAD?

Chạy LEADER, chọn điểm cần chỉ vào, rồi chỗ đặt chữ, nhấn Enter và nhập chữ, từng dòng một. Enter ở một dòng trống để kết thúc. Còn Enter ngay ở dòng đầu tiên sẽ đưa ra các loại chú thích khác, trong đó có trình soạn thảo văn bản.

### Cách đổi kích thước mũi tên của đường dẫn?

Chọn đường dẫn và đổi kích thước mũi tên trong bảng Thuộc tính, thay đổi chỉ áp dụng cho đường dẫn đó; hoặc đổi kích thước mũi tên của kiểu kích thước, mọi đường dẫn dùng kiểu đó sẽ theo. Chiều dài đoạn móc ngang cũng theo kích thước mũi tên.

### Vì sao đường dẫn không có mũi tên?

Hoặc lựa chọn None của Format đã bỏ nó, hoặc đoạn đầu tiên ngắn hơn hai lần kích thước mũi tên, khi đó AutoCAD cũng không vẽ mũi tên. Chọn điểm thứ hai xa điểm đầu hơn, hoặc đặt kích thước mũi tên nhỏ hơn.
