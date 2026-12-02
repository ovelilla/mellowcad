---
title: "Lệnh XLINE (đường dựng hình) trong AutoCAD"
metaTitle: "Lệnh XLINE (XL) vẽ đường thẳng vô hạn CAD"
description: "Lệnh XLINE (XL) vẽ đường dựng hình dài vô hạn: qua hai điểm, nằm ngang, thẳng đứng, theo góc, phân giác hoặc song song. Dùng thử miễn phí trên trình duyệt."
figure: "Các đường dựng hình qua một điểm, một đường nằm ngang, và đường phân giác của góc giữa hai đoạn thẳng, mỗi đường chạy ngang qua toàn bộ vùng nhìn."
sourceHash: "5b81d2c75993"
---

Lệnh XLINE vẽ đường dựng hình (construction line): đường thẳng dài vô hạn, chạy ngang qua toàn bộ vùng nhìn dù bạn di chuyển hay thu phóng bao xa, để bố trí bản vẽ trước khi vẽ các đường thật. Chọn một điểm, rồi một điểm đi qua: đường xline đi qua cả hai, và mỗi điểm tiếp theo tạo thêm một đường khác qua điểm thứ nhất, cho đến khi Enter kết thúc lệnh. Một điểm đi qua trùng với điểm thứ nhất bị từ chối với <Message id="invalid" />. Mỗi đường xline nằm trên lớp hiện hành với màu, kiểu đường và độ dày nét hiện hành.

Đường xline không có đầu mút: thu phóng về phạm vi của bản vẽ thì nó bị bỏ ra ngoài, như trong AutoCAD. Truy bắt Trung điểm tìm thấy điểm mà nó được vẽ đi qua, Gần nhất, Vuông góc và Giao điểm hoạt động dọc theo nó, và <Command id="TRIM" /> hoặc <Command id="BREAK" /> biến nó thành một tia, hoặc hai tia, đó là cách đường dựng hình trở thành đường của bản vẽ. <Command id="RAY" /> vẽ một nửa của nó, bắt đầu từ một điểm.

## Options

### Hor

Các đường xline nằm ngang, theo trục X của UCS, mỗi đường qua một điểm bạn cho, cho đến khi nhấn Enter.

### Ver

Các đường xline thẳng đứng, theo trục Y của UCS, mỗi đường qua một điểm bạn cho.

### Ang

Các đường xline theo một góc: nhập góc, hoặc cho hai điểm, rồi các điểm đi qua. Enter ở dòng nhắc góc lấy 0. <Keyword id="Reference" /> đo góc từ một đối tượng thẳng bạn chọn, một đoạn thẳng, một xline hoặc một tia, ngược chiều kim đồng hồ: mọi thứ khác bị từ chối với <Message id="noUsableObjectSelected" />.

### Bisect

Đường xline chia đôi một góc: cho đỉnh góc, một điểm trên cạnh thứ nhất, rồi một điểm trên cạnh thứ hai, và đường phân giác đi qua đỉnh. Mỗi điểm tiếp theo trên cạnh thứ hai tạo thêm một đường phân giác khác với cùng cạnh thứ nhất.

### Offset

Các đường xline song song với một đối tượng thẳng, một đoạn thẳng, một xline hoặc một tia: cho khoảng cách, chọn đối tượng và chọn phía, lặp lại cho đến khi nhấn Enter. <Keyword id="Through" /> cho mỗi đường đi qua một điểm bạn cho thay vào đó. Khoảng cách là khoảng cách mà <Command id="OFFSET" /> ghi nhớ, và là khoảng cách nó đề xuất lần sau.

## Missing

LENGTHEN và JOIN trên đường dựng hình chưa được đối chiếu với AutoCAD, các menu grip của nó cũng vậy.

## Questions

### Lệnh tắt của XLINE trong CAD là gì?

`XL`, rồi Enter hoặc Space. Thanh Ribbon của AutoCAD gọi nó là Construction Line, trong phần mở rộng của nhóm Draw; ở đây nó là Đường dựng hình, trong các công cụ của nhóm Vẽ, cạnh Tia.

### Cách vẽ đường dựng hình nằm ngang hoặc thẳng đứng?

Chạy XLINE, gõ `H` cho Hor hoặc `V` cho Ver, rồi chọn các điểm mà đường đi qua. Nằm ngang và thẳng đứng là theo UCS hiện hành.

### Cách cắt đường dựng hình?

Bằng <Command id="TRIM" /> như với bất kỳ đoạn thẳng nào: cắt một phía, đường xline thành một tia; cắt cả hai phía, thành một đoạn thẳng. Với <Command id="BREAK" /> cũng vậy.

### Vì sao ZOOM Extents bỏ qua các đường dựng hình?

Đường xline không có phạm vi: nó chạy vô hạn về cả hai phía. AutoCAD bỏ xline và tia ra khỏi phạm vi của bản vẽ, MellowCAD cũng vậy.

### XLINE và RAY khác nhau thế nào?

Đường xline chạy vô hạn về cả hai phía; một <Command id="RAY" /> bắt đầu từ một điểm và chỉ chạy về một phía.
