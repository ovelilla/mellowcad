---
title: "Lệnh OFFSET (sao chép song song) trong AutoCAD"
metaTitle: "Lệnh OFFSET (O) trong CAD: cách dùng"
description: "Lệnh OFFSET (O) sao chép song song theo từng dòng nhắc: khoảng cách hoặc Through, Erase và Layer, mỗi lần một đối tượng và một phía. Dùng thử miễn phí."
figure: "Một hình chữ nhật được offset 6 vào trong và một đường tròn được offset 6 ra ngoài, mỗi lần chọn đối tượng, rồi chọn phía."
sourceHash: "b495af1e1410"
---

Lệnh OFFSET (sao chép song song) vẽ một bản sao song song với đối tượng, cách nó một khoảng bạn nhập hoặc đi qua một điểm bạn chọn: đoạn thẳng cho một đoạn thẳng song song, đường tròn hay cung tròn cho một đường đồng tâm, đa tuyến cho một đường bao bên trong hoặc bên ngoài nó, elip hay spline cho một spline đi theo nó. Như trong AutoCAD, lệnh xử lý mỗi lần một đối tượng: bạn cho khoảng cách một lần, rồi chọn một đối tượng và phía đặt bản sao của nó, bao nhiêu lần tùy ý. Enter kết thúc lệnh.

## Options

### Through

Thay cho khoảng cách, mỗi bản sao đi qua một điểm bạn chọn hoặc nhập. Đây là mặc định của dòng nhắc đầu tiên, nên Enter tại đó chọn nó cho đến khi đã cho một khoảng cách; từ đó trở đi Enter lặp lại khoảng cách cuối cùng, trong bản vẽ đó.

### Erase

Hỏi có xóa từng đối tượng gốc sau khi offset hay không, <Keyword id="Yes" /> hoặc <Keyword id="No" /> (mặc định). Với <Keyword id="Yes" />, bản sao thay thế đối tượng. Lựa chọn được giữ cho cả phiên làm việc, và lần OFFSET sau ghi nó ở dòng đầu tiên.

### Layer

Hỏi bản sao được đặt ở đâu: trên lớp <Keyword id="Current" />, hoặc trên lớp của đối tượng <Keyword id="Source" /> (mặc định). Cũng được giữ cho cả phiên làm việc.

### Exit

Kết thúc lệnh, như Enter ở dòng nhắc chọn đối tượng.

### Multiple

Ở dòng nhắc chọn phía: tiếp tục offset cùng một đối tượng mà không cần chọn lại, mỗi bản sao xa thêm một khoảng cách so với bản trước, cho đến khi nhấn Enter hoặc chọn <Keyword id="Exit" />.

### Undo

Hủy bản sao cuối cùng, dù nó đến từ đối tượng nào, và hỏi lại đối tượng. Khi không còn bản sao nào để hủy, lệnh báo điều đó.

## Missing

OFFSETGAPTYPE 1 và 2: các góc của đa tuyến được offset luôn khép lại như với 0, các phân đoạn được kéo dài cho gặp nhau. Bản offset của spline hay elip nằm trong dung sai của AutoCAD, nhưng các nút (knot) của nó nằm ở chỗ MellowCAD đặt, không phải chỗ AutoCAD đặt. Through trên spline hiển thị X và Y trong chú giải công cụ, không phải khoảng cách.

## Questions

### Lệnh tắt của OFFSET trong CAD là gì?

`O`, rồi Enter hoặc Space. Tên đầy đủ cũng dùng được, và `_OFFSET` trong AutoCAD ở mọi ngôn ngữ.

### Vì sao không offset được đối tượng?

OFFSET offset được đoạn thẳng, cung tròn, đường tròn, đa tuyến 2D, elip và spline. Lệnh từ chối văn bản, văn bản nhiều dòng, tham chiếu khối, kích thước và mặt cắt với <Message id="cannotOffsetObject" />, và cũng vậy khi khoảng cách làm một đường tròn, cung tròn hay đa tuyến co lại thành không còn gì. Đối tượng trên lớp bị khóa không chọn được, và đa tuyến 3D bị bỏ qua.

### Cách offset một đường nhiều lần?

Chọn đường đó, rồi nhập chữ cái của <Keyword id="Multiple" /> ở dòng nhắc chọn phía: mỗi lần nhấp về phía đó tạo thêm một bản sao, mỗi bản xa hơn bản trước một khoảng cách. Hoặc giữ mặc định và mỗi lần chọn bản sao mới nhất.

### Cách đặt bản sao offset lên lớp hiện hành?

Chọn <Keyword id="Layer" /> ở dòng nhắc đầu tiên, rồi <Keyword id="Current" />. Từ đó mọi bản sao được đặt trên lớp hiện hành, cho đến khi bạn chọn lại <Keyword id="Source" />.
