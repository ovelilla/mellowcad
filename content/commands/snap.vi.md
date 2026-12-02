---
title: "Lệnh SNAP (bước nhảy con trỏ) trong AutoCAD"
metaTitle: "Lệnh SNAP (SN, F9) trong CAD: bước nhảy"
description: "Cách dùng lệnh SNAP (SN, F9) trong AutoCAD: con trỏ bám vào mạng điểm theo khoảng cách bạn đặt, Aspect cho X và Y riêng, bước nhảy theo góc. Dùng thử miễn phí."
figure: "SNAP 10 với lưới bật, rồi LINE chọn điểm lệch khỏi mạng điểm: mọi điểm đều rơi vào mạng điểm, con trỏ cũng vậy."
sourceHash: "a1089484f2f1"
---

Chế độ bước nhảy giữ con trỏ trên một mạng điểm: mỗi lần chọn rơi vào điểm gần nhất của mạng, nên với khoảng cách 10, một cú nhấp tại 13,7 là 10,10. Mạng điểm là của UCS hiện hành, tính từ gốc tọa độ dọc theo các trục của nó. F9 bật và tắt chế độ bước nhảy, ghi `<Snap on>` hoặc `<Snap off>`, nút của nó trên thanh trạng thái cũng vậy. Chỉ các lần chọn được làm tròn: tọa độ gõ vào được nhận đúng như đã gõ, và truy bắt điểm thắng mạng điểm. Lưới (F7) vẽ một mạng điểm riêng, và hiện nó dù chế độ bước nhảy bật hay tắt.

Lệnh SNAP đặt khoảng cách: gõ nó, hoặc cho hai điểm cách nhau chừng đó, và chế độ bước nhảy bật với khoảng cách đó theo cả X và Y. Enter bật chế độ với khoảng cách như hiện tại. Khoảng cách bằng 0 hoặc nhỏ hơn bị từ chối với <Message id="positiveNonzero" />. Gõ kèm dấu nháy đơn, `'SNAP`, lệnh chạy được bên trong một lệnh khác. Chế độ bước nhảy và khoảng cách của nó được lưu cùng bản vẽ, và U lấy lại một lần SNAP.

Menu của nút Chế độ bước nhảy trên thanh trạng thái chọn Bước nhảy cực (Polar Snap) thay thế: dọc theo một đường theo dõi góc, con trỏ nhảy từng bước POLARDIST hoặc, khi POLARDIST là 0, theo khoảng cách X của bước nhảy.

## Options

### ON

Bật chế độ bước nhảy với khoảng cách hiện tại, như Enter.

### OFF

Tắt chế độ bước nhảy; khoảng cách được giữ.

### Aspect

Hỏi khoảng cách ngang, rồi khoảng cách dọc, và bật chế độ bước nhảy: một mạng điểm cao hoặc rộng hơn là vuông. Mặc định của dòng nhắc khi đó là Aspect, nên Enter hỏi lại hai khoảng cách.

## Missing

Style, bước nhảy trục đo, và Type, lưới hoặc theo góc, ở dòng nhắc: menu của thanh trạng thái chọn loại. Legacy, lựa chọn ẩn Rotate (SNAPANG) và SNAPBASE. POLARDIST âm, mà bước nhảy theo góc của AutoCAD lấy theo độ lớn: −10 nhảy từng bước 10.

## Questions

### Lệnh tắt của SNAP trong CAD là gì?

F9 bật và tắt chế độ bước nhảy. Lệnh là `SN`, rồi Enter hoặc Space, để đặt khoảng cách; tên đầy đủ cũng dùng được, và `_SNAP` trong AutoCAD ở bất kỳ ngôn ngữ nào.

### SNAP và OSNAP khác nhau thế nào?

Chế độ bước nhảy làm tròn con trỏ về một mạng điểm trong không gian. Truy bắt điểm (F3) khóa con trỏ vào các điểm trên đối tượng: điểm cuối, trung điểm, tâm. Hai chế độ làm việc cùng nhau, và truy bắt điểm thắng khi cả hai cùng tìm thấy một điểm.

### Vì sao con trỏ chuột trong CAD bị nhảy?

Chế độ bước nhảy đang bật: nhấn F9, hoặc nút Chế độ bước nhảy trên thanh trạng thái, để tắt nó. Đặt khoảng cách nhỏ hơn bằng SNAP nếu bạn muốn bước nhảy mịn hơn.

### Cách đặt khoảng cách bước nhảy X và Y khác nhau?

Chạy SNAP, chọn <Keyword id="Aspect" />, rồi cho khoảng cách ngang, sau đó khoảng cách dọc.

### Có bước nhảy trục đo không?

Chưa có: lựa chọn Style của SNAP, lựa chọn xoay mạng điểm để vẽ trục đo, chưa được cung cấp.
