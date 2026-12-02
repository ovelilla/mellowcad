---
title: "Lệnh EXTRUDE (đùn khối) trong AutoCAD"
metaTitle: "Lệnh EXTRUDE (EXT) đùn khối 3D trong CAD"
description: "Cách lệnh EXTRUDE (EXT) biến biên dạng 2D kín thành khối rắn 3D, từng dòng nhắc: chiều cao, Direction, góc Taper. Dùng thử miễn phí trên trình duyệt."
figure: "Một đa tuyến kín hình chữ L được đùn cao 20 thành khối rắn, rồi nhìn từ hướng đông nam ở dạng hiển thị Ẩn nét khuất."
sourceHash: "ef16737682ff"
---

Lệnh EXTRUDE (đùn) biến các biên dạng 2D kín thành khối rắn 3D, mỗi biên dạng được kéo thẳng ra khỏi mặt phẳng của nó theo chiều cao bạn chỉ định. Chọn các biên dạng — đường tròn, elip, đa tuyến hoặc spline kín, miền — và nhấn Enter, rồi gõ chiều cao hoặc chỉ ra bằng một điểm; chiều cao gần nhất là mặc định cho lần chạy sau. Mỗi biên dạng thành một khối rắn riêng, trên lớp hiện hành, và bị xóa, như DELOBJ quy định theo mặc định. Toàn bộ lệnh là một bước hoàn tác.

Phần 3D của MellowCAD chỉ có khối rắn, và vẫn chưa đầy đủ: một biên dạng hở, mà AutoCAD biến thành bề mặt, nhận thông báo <Message id="sweepRefusedType" /> và bị loại khỏi tập chọn.

## Options

### MOde

Hỏi <Keyword id="SOlid" /> hoặc <Keyword id="SUrface" />. <Keyword id="SOlid" /> là mặc định và là chế độ duy nhất có: chưa có đối tượng bề mặt, nên <Keyword id="SUrface" /> bị từ chối.

### Direction

Thay cho chiều cao, hai điểm cho hướng và chiều dài: các biên dạng được đùn dọc theo đường đó, xiên nếu đường xiên. Hướng nằm trong mặt phẳng của biên dạng nhận thông báo <Message id="directionParallel" />, và lệnh kết thúc.

### Path

Hỏi một đường dẫn — đoạn thẳng, cung tròn, đa tuyến, đa tuyến 3D, elip hoặc spline — và quét từng biên dạng dọc theo nó tại chỗ biên dạng nằm: đường dẫn được đưa tới biên dạng từ đầu gần biên dạng hơn, và biên dạng không được xoay để đối diện với đường dẫn, nên đường dẫn rời biên dạng theo hướng xiên sẽ tạo khối rắn xiên. Đường dẫn nằm trong mặt phẳng của biên dạng nhận thông báo <Message id="sweepCoplanar" />, và lệnh kết thúc; chính biên dạng đó, hoặc một đối tượng không phải đường cong, cũng vậy. <Keyword id="Taper" /> hỏi lại góc và đường dẫn, nhưng góc côn dọc theo đường dẫn chưa có: nó nhận thông báo <Message id="extrudeUnable" />. Để xoay biên dạng vuông góc với đường dẫn trước, hãy chạy <Command id="SWEEP" />.

### Taper

Hỏi một góc từ −90 đến 90 độ, rồi hỏi lại chiều cao: góc dương thu hẹp khối rắn khi nó lên cao, góc âm mở rộng nó. Đường tròn khép lại trước khi hết chiều cao thì kết thúc ở một điểm, thành hình nón; biên dạng mà góc côn không áp dụng được thì không tạo gì.

### Expression

Chiều cao dưới dạng biểu thức: `2*3` là 6. Hiện chỉ có phép tính số học.

## Missing

Góc côn dọc theo đường dẫn, và đa tuyến làm trơn bằng spline làm đường dẫn. Chế độ SUrface và biên dạng hở, mà AutoCAD tạo thành bề mặt: chưa có đối tượng bề mặt. Các mặt của khối rắn và các vùng mà một cú nhấp tìm thấy bên trong đối tượng, những thứ mà <Command id="PRESSPULL" /> nhận. Góc côn trên elip, spline, hoặc cung tròn gặp phân đoạn tiếp theo ở một góc gấp. Tham số và hàm của Expression. <Command id="EXPLODE" /> khối rắn đùn có mặt bên cong, mà AutoCAD biến thành bề mặt và miền. Grip của nó, và sửa chiều cao và góc côn trong bảng Thuộc tính.

## Questions

### Lệnh tắt của EXTRUDE trong CAD là gì?

`EXT`, rồi Enter hoặc Space. Gõ tên đầy đủ cũng được, và `_EXTRUDE` trong AutoCAD ở mọi ngôn ngữ.

### Cách đùn bản vẽ 2D thành 3D trong CAD?

Vẽ đường bao thành một đối tượng kín — đa tuyến kín, đường tròn hoặc miền — chạy EXTRUDE, chọn nó, nhấn Enter và gõ chiều cao. Nhìn từ trên xuống, khối rắn trông giống đường bao của nó: hãy xoay góc nhìn bằng ViewCube, hoặc <Command id="-VIEW" /> và <Keyword command="VIEW" id="SEiso" />, để thấy nó ở dạng 3D.

### Vì sao lệnh EXTRUDE không tạo được khối rắn?

Biên dạng hở, hoặc tự cắt chính nó. Đoạn thẳng, cung tròn hoặc đa tuyến hở tạo bề mặt trong AutoCAD, mà MellowCAD chưa có: EXTRUDE báo <Message id="sweepRefusedType" /> và loại chúng khỏi tập chọn; biên dạng tự cắt nhận thông báo <Message id="sweepSelfIntersecting" />, và cũng bị loại. Nối các phần bằng <Command id="JOIN" />, tạo miền từ chúng bằng <Command id="REGION" />, hoặc nhấp vào bên trong chúng với <Command id="PRESSPULL" />.

### Cách đùn một hình có lỗ?

Tạo một miền từ nó: <Command id="REGION" /> cho đường bao và lỗ, rồi dùng <Command id="SUBTRACT" /> trừ miền của lỗ khỏi miền của đường bao. Đùn miền đó, và lỗ xuyên qua khối rắn. Hoặc chạy <Command id="PRESSPULL" /> và nhấp vào giữa đường bao và lỗ.

### Cách đùn theo đường dẫn?

Chọn <Keyword id="Path" /> tại dòng nhắc chiều cao và chọn đường dẫn: biên dạng được quét dọc theo nó từ chỗ biên dạng nằm, xiên nếu đường dẫn rời nó theo hướng xiên. <Command id="SWEEP" /> làm điều tương tự nhưng xoay biên dạng vuông góc với đường dẫn trước, và thêm tỷ lệ và độ xoắn.
