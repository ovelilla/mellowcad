---
title: "Lệnh -OSNAP (truy bắt điểm) trong AutoCAD"
metaTitle: "Bắt điểm trong CAD: lệnh -OSNAP (-OS) và F3"
description: "Truy bắt điểm trong AutoCAD: -OSNAP (-OS) đặt các chế độ thường trú, F3 bật tắt, END, MID hoặc Shift + chuột phải bắt một điểm. Dùng thử miễn phí."
figure: "-OSNAP đặt Trung điểm và Tâm làm truy bắt điểm thường trú; sau đó LINE đi từ trung điểm của một cạnh đến tâm đường tròn, và cạnh trên hiện ký hiệu Trung điểm."
sourceHash: "627cd26c12df"
---

Truy bắt điểm đặt một lần chọn đúng vào một điểm của đối tượng: điểm cuối, trung điểm, tâm. Khi truy bắt điểm đang bật, con trỏ đến gần một điểm như vậy sẽ hiện ký hiệu của điểm đó, màu xanh lá, và tên của nó trong chú giải công cụ; khi đó một cú nhấp rơi đúng vào điểm đó, không phải vào chỗ con trỏ đang đứng. Truy bắt điểm thường trú là các chế độ có tác dụng ở mọi dòng nhắc chọn điểm: ban đầu là Điểm cuối, Tâm, Giao điểm và Kéo dài, như trong AutoCAD. F3 bật và tắt truy bắt điểm, ghi `<Osnap on>` hoặc `<Osnap off>`, và nút Truy bắt điểm trên thanh trạng thái cũng vậy; menu của nút này có một hộp kiểm cho mỗi chế độ. Khi có nhiều điểm bắt dưới con trỏ, điểm gần nhất được chọn, và phím Tab chuyển vòng qua các điểm còn lại. Chế độ trực giao, theo dõi góc và chế độ bước nhảy không bao giờ làm lệch một điểm đã bắt.

-OSNAP đặt truy bắt điểm thường trú tại dòng lệnh. Lệnh liệt kê các chế độ đang chạy, rồi hỏi một danh sách chế độ: mỗi chế độ bằng các chữ in hoa của nó, cách nhau bằng dấu phẩy, như `END,MID,CEN`, hoặc `_END,_MID` trong AutoCAD ở bất kỳ ngôn ngữ nào. Danh sách này thay thế tập chế độ thường trú và bật truy bắt điểm; <Keyword id="NONe" />, <Keyword id="OFF" /> hoặc chỉ nhấn Enter sẽ xóa tập đó. Một chế độ không được nhận ra sẽ nhận <Message id="invalidOsnapModes" />, và câu hỏi được lặp lại. Gõ kèm dấu nháy đơn, `'-OSNAP`, lệnh chạy được bên trong một lệnh khác. Truy bắt điểm thường trú giữ nguyên đến khi tải lại trang, sau đó trở về bốn chế độ của AutoCAD: giống AutoCAD, bản vẽ không lưu chúng.

Để dùng cho một điểm duy nhất, hãy ghi đè chúng: gõ các chữ in hoa của một chế độ tại dòng nhắc chọn điểm, `MID` hoặc `_MID`, hoặc giữ Shift và nhấp chuột phải để chọn chế độ từ menu. Chỉ điểm bắt đó được tìm, bất kể chế độ nào đang chạy, và chỉ cho điểm đó; nếu không tìm thấy gì, điểm bị từ chối và dòng nhắc hỏi lại. Gõ bằng các chữ in hoa, <Keyword id="NONe" /> tắt truy bắt điểm cho một điểm. Cùng menu đó có <Command id="FROM" />: một điểm gốc, rồi một độ dời từ điểm đó, nên `@10,0` là cách điểm gốc 10 về bên phải.

## Options

### ENDpoint

Đầu mút gần nhất của một đoạn thẳng, cung tròn, phân đoạn đa tuyến, cung elip hoặc spline: các góc của hình chữ nhật, các đỉnh của đa giác. Ký hiệu là một hình vuông.

### MIDpoint

Điểm chính giữa của một đoạn thẳng, cung tròn, phân đoạn đa tuyến, cung elip hoặc spline. Một hình tam giác.

### CENter

Tâm của đường tròn, cung tròn hoặc cung của đa tuyến. Đưa con trỏ qua chính đường cong: ở tâm không có gì để bắt. Một hình tròn.

### NODe

Một đối tượng điểm, loại mà <Command id="POINT" />, <Command id="DIVIDE" /> và <Command id="MEASURE" /> tạo ra, dù <Command id="PTYPE" /> cho chúng hình dạng nào. Ban đầu không nằm trong truy bắt điểm thường trú. Một hình tròn có dấu chéo.

### QUAdrant

Các điểm của đường tròn hoặc cung tròn ở 0°, 90°, 180° và 270°, theo trục X và Y của UCS, và các đầu trục của elip. Một hình thoi.

### INTersection

Nơi hai đối tượng cắt nhau, hoặc nơi một đường theo dõi góc cắt một đối tượng. Một dấu chéo.

### EXTension

Phía ngoài đầu mút của một đoạn thẳng, cung tròn hoặc phân đoạn thẳng của đa tuyến: đưa con trỏ qua đầu mút, rồi di chuyển ra xa theo phương của đối tượng. Một đường nét đứt hiện ra từ đầu mút, và một khoảng cách gõ vào được đo dọc theo đường đó. Một dấu cộng.

### INSertion

Điểm mà một văn bản, một định nghĩa thuộc tính khối hoặc một tham chiếu khối được đặt theo.

### PERpendicular

Chân đường vuông góc hạ từ điểm vừa chọn xuống một đoạn thẳng, kể cả quá đầu mút của nó, một đường tròn, cung tròn hoặc phân đoạn đa tuyến. Tại điểm đầu tiên của <Command id="LINE" />, nó chờ điểm tiếp theo: đoạn thẳng rời đối tượng theo phương vuông góc với đối tượng. Một góc vuông.

### TANgent

Điểm của đường tròn hoặc cung tròn mà một đường thẳng từ điểm vừa chọn tiếp xúc với nó. Tại điểm đầu tiên của <Command id="LINE" />, nó chờ điểm tiếp theo: đoạn thẳng rời đường cong theo phương tiếp tuyến. Một hình tròn có gạch ngang.

### NEArest

Điểm trên đối tượng gần con trỏ nhất. Một hình đồng hồ cát.

### APParent

Giao điểm biểu kiến: nơi hai đối tượng cắt nhau trên màn hình dù chúng ở độ cao khác nhau; nơi chúng thật sự gặp nhau, đó là giao điểm của chúng.

### PARallel

Giữ con trỏ trên một đoạn thẳng trong giây lát, rồi di chuyển theo phương của nó từ điểm vừa chọn: một đường song song với đoạn thẳng đó giữ điểm tiếp theo.

### NONe

Không có truy bắt điểm thường trú: truy bắt điểm không tìm thấy gì cho đến khi một chế độ được đặt lại.

### OFF

Giống <Keyword id="NONe" />: tập chế độ thường trú bị xóa.

## Missing

Hộp thoại Drafting Settings mà OSNAP và OS mở trong AutoCAD: ở đây chúng là lệnh không xác định, và menu trên thanh trạng thái đặt các chế độ. Tâm hình học (Geometric Center), cả như một chế độ lẫn trong các menu. Nút trên các điểm định nghĩa của kích thước và gốc văn bản của nó: ở đây chế độ này chỉ tìm đối tượng điểm. Trung điểm giữa 2 điểm (Mid Between 2 Points), điểm theo dõi tạm thời và các phím giữ để bắt một điểm (Shift + A, Shift + Q…). Giao điểm, Vuông góc và Tiếp tuyến trên elip, Vuông góc và Tiếp tuyến trên spline, và Kéo dài từ đầu mút cung của đa tuyến, hoặc có khoảng cách và góc trong chú giải công cụ. Vuông góc hoặc Tiếp tuyến chờ điểm còn lại ở đầu một lệnh khác ngoài <Command id="LINE" /> và <Command id="CIRCLE" />. Các thiết lập ô bắt điểm và ký hiệu, APERTURE và AUTOSNAP.

## Questions

### Lệnh OSNAP trong CAD là gì?

Trong AutoCAD, OSNAP (`OS`) mở hộp thoại Drafting Settings ở tab Object Snap, để chọn truy bắt điểm thường trú. MellowCAD không có hộp thoại đó: gõ `-OSNAP` hoặc `-OS` và một danh sách chế độ, hoặc đánh dấu chúng trong menu của nút Truy bắt điểm trên thanh trạng thái.

### Phím tắt bật tắt truy bắt điểm trong CAD là gì?

F3 bật và tắt truy bắt điểm, như trong AutoCAD; nút Truy bắt điểm trên thanh trạng thái cũng làm vậy. Shift + nhấp chuột phải tại dòng nhắc chọn điểm mở menu truy bắt điểm cho một điểm.

### Vì sao không bắt điểm được trong CAD?

Có thể F3 đã tắt truy bắt điểm: nút của nó trên thanh trạng thái cho biết điều đó. Hoặc chế độ đó không chạy: đặt nó bằng `-OSNAP` hoặc menu của nút. Con trỏ phải đến cách điểm khoảng 10 pixel, và với tâm thì phải ở trên chính đường tròn hoặc cung tròn. Truy bắt điểm chỉ hoạt động khi một lệnh đang hỏi một điểm.

### Làm sao bắt một điểm chỉ một lần?

Tại dòng nhắc chọn điểm, gõ các chữ in hoa của chế độ, như `END` hoặc `TAN`, hoặc chọn nó từ menu Shift + nhấp chuột phải. Nó chỉ có tác dụng cho điểm đó, dù chế độ đó có đang chạy hay không.

### Thiết lập truy bắt điểm có được giữ lại không?

Đến khi tải lại trang; sau đó chúng lại là Điểm cuối, Tâm, Giao điểm và Kéo dài. AutoCAD cũng không lưu chúng trong bản vẽ.
