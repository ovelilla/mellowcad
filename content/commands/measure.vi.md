---
title: "Lệnh MEASURE (chia theo độ dài) trong AutoCAD"
metaTitle: "Lệnh MEASURE (ME) chia theo độ dài trong CAD"
description: "Lệnh MEASURE (ME) đặt điểm hoặc khối cách đều một độ dài dọc theo đoạn thẳng, cung, đường tròn hay đa tuyến, từ đầu bạn chọn gần. Dùng thử miễn phí."
figure: "Một đa tuyến dài 190 được chia mỗi 15 từ đầu được chọn gần: mười hai điểm, điểm cuối cách đầu xa 10."
sourceHash: "3975c3873eff"
---

Lệnh MEASURE đánh dấu một đối tượng theo một độ dài cho trước. Chọn một đoạn thẳng, cung tròn, đường tròn, elip, cung elip, đa tuyến, đa tuyến 3D hoặc spline, rồi cho độ dài, nhập số hoặc bằng hai điểm: MEASURE đặt một đối tượng điểm sau mỗi độ dài đó dọc theo đối tượng, đến khi không còn đủ chỗ, rồi kết thúc. Lệnh không đo khoảng cách giúp bạn, và cũng không cắt đối tượng. Lệnh bắt đầu từ đầu gần chỗ bạn chọn hơn, nên hãy chọn gần đầu cần đo từ đó; phần dư nằm ở đầu kia, và khi độ dài chia hết chiều dài đối tượng, đầu xa cũng có một điểm. Đường tròn bắt đầu tại điểm 0° và chạy ngược chiều kim đồng hồ dù được chọn ở đâu; đa tuyến kín bắt đầu tại đỉnh đầu tiên.

Các điểm được vẽ theo kiểu điểm của bản vẽ, mặc định là một chấm: trước tiên hãy đặt một hình dễ thấy bằng <Command id="PTYPE" />, hoặc PDMODE. Các điểm nằm trên đối tượng, trên lớp hiện hành với màu, kiểu đường và độ dày nét hiện hành; cả lần chạy là một bước mà <Command id="U" /> hoàn tác, và các điểm là tập chọn Previous. Độ dài lớn hơn đối tượng nhận <Message id="objectNotThatLong" />, và độ dài ngắn đến mức tạo hơn 32767 điểm nhận <Message id="objectTooLong" />, cả hai đều không tạo gì. Mọi đối tượng khác nhận <Message id="cannotMeasureObject" />. Danh sách thả xuống Điểm trong các công cụ Vẽ cũng khởi động MEASURE.

## Options

### Block

Thay cho điểm, là các tham chiếu của một khối đã có trong bản vẽ: cho tên khối, rồi có căn từng tham chiếu theo đối tượng hay không, <Keyword id="Yes" /> (mặc định) hoặc <Keyword id="No" />, rồi độ dài. Khi căn theo, mỗi tham chiếu xoay theo đối tượng tại vị trí của nó, dọc theo đoạn thẳng hoặc tiếp tuyến với cung, bất kể việc đo bắt đầu từ đầu nào; khi không căn theo, mọi tham chiếu giữ hướng X của UCS. Một tên không có khối nào tương ứng bị từ chối, và tên được hỏi lại.

## Missing

Hướng chạy của một đa tuyến kín được chọn quá điểm giữa của nó: ở đây nó được đo ngược lại từ đỉnh đầu tiên, như AutoCAD đo một elip hay spline kín, nhưng đa tuyến của chính AutoCAD chưa được kiểm tra. Các điểm trên đường tròn luôn bắt đầu theo trục X của UCS, trong khi AutoCAD bắt đầu chúng theo góc bước nhảy, SNAPANG, mà MellowCAD không có.

## Questions

### Lệnh tắt của MEASURE trong CAD là gì?

`ME`, rồi Enter hoặc Space. Tên đầy đủ cũng dùng được, và `_MEASURE` trong AutoCAD ở mọi ngôn ngữ.

### Lệnh MEASURE có dùng để đo khoảng cách không?

Không: lệnh đặt các điểm theo độ dài bạn cho. Để đọc khoảng cách giữa hai điểm, dùng <Command id="DIST" />; để biết chiều dài của một đối tượng, dùng <Command id="LIST" /> hoặc <Command id="AREA" />.

### Lệnh MEASURE bắt đầu từ đầu nào?

Từ đầu gần điểm bạn đã chọn đối tượng hơn. Chọn gần đầu mà bạn muốn đo độ dài đầu tiên từ đó.

### Vì sao không thấy các điểm MEASURE đã tạo?

Chúng được vẽ thành chấm, kiểu điểm mặc định. Mở <Command id="PTYPE" /> và chọn dấu chữ thập hoặc vòng tròn, hoặc đặt PDMODE bằng `3`: mọi điểm thay đổi ngay.

### MEASURE và DIVIDE khác nhau thế nào?

<Command id="DIVIDE" /> chia một đối tượng thành một số phần bằng nhau; MEASURE bước dọc theo nó theo một độ dài, để phần dư ở đầu xa.
