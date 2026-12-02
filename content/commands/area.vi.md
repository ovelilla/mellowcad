---
title: "Lệnh AREA (đo diện tích) trong AutoCAD"
metaTitle: "Lệnh AREA (AA) đo diện tích trong CAD"
description: "Lệnh AREA (AA) trong AutoCAD đo diện tích và chu vi của các điểm bạn chọn hoặc của một đối tượng, cộng trừ diện tích với Add và Subtract. Dùng thử miễn phí."
figure: "Một tấm 100 x 60 có lỗ bán kính 18: AREA cộng diện tích tấm, trừ diện tích lỗ, và ghi tổng còn lại."
sourceHash: "2ca9bb942d1e"
---

AREA đo diện tích và chu vi của một hình kín, hoặc hình bạn vạch theo các góc của nó, hoặc một đối tượng bạn chọn. Chọn góc thứ nhất, rồi các góc tiếp theo: từ góc thứ hai, hình khép kín qua con trỏ được tô màu xanh lá trong mờ, như AutoCAD tô. Enter hoặc <Keyword id="Total" /> ghi `Area = …, Perimeter = …` tại dòng lệnh và kết thúc; Enter trước góc thứ ba bị từ chối. Với Add area và Subtract area, lệnh giữ một tổng cộng dồn qua nhiều hình. Các số được ghi theo độ chính xác của bản vẽ, và diện tích đo gần nhất có thể đọc lại bằng cách gõ `'AREA`.

## Options

### Object

Mặc định của dòng nhắc đầu tiên, nên Enter chọn nó: chọn một đường tròn, elip, đa tuyến hoặc spline kín, mặt cắt hoặc miền, và AREA ghi diện tích kèm chu vi của nó, hoặc chu vi của đường tròn. Một đa tuyến, spline hoặc cung elip hở được khép bằng một đoạn thẳng từ đầu này đến đầu kia, và AREA ghi chiều dài của nó. Đoạn thẳng hoặc văn bản không có diện tích: <Message id="objectHasNoArea" />, và lệnh hỏi lại.

### Add

Bắt đầu một tổng cộng dồn: mỗi diện tích đo sau đó, theo các góc hoặc bằng <Keyword id="Object" />, được cộng vào, và AREA ghi diện tích đó cùng tổng. Enter kết thúc các đối tượng hoặc các góc và hỏi lại, cho đến khi Enter tại dòng nhắc đầu tiên kết thúc lệnh.

### Subtract

Tương tự, nhưng trừ mỗi diện tích khỏi tổng: tấm trước, rồi các lỗ của nó.

### Undo

Hoàn tác góc vừa chọn.

### Total

Ghi diện tích và chu vi của các góc đã chọn, và kết thúc.

## Missing

MEASUREGEOM, các công cụ đo trên thanh Ribbon, với Radius, Angle, Volume và Quick: ở đây các nút Khoảng cách và Diện tích trên thanh Ribbon chạy DIST và AREA. Các lựa chọn Arc và Length tại điểm tiếp theo của AREA. Các góc nằm ngoài mặt phẳng của UCS hiện hành được đo trên hình chiếu bằng, trong khi AutoCAD đo chúng trong 3D, và thông báo `Object not parallel with UCS.` của AutoCAD cho một đối tượng nghiêng so với UCS không được đưa ra.

## Questions

### Lệnh tắt đo diện tích trong CAD là gì?

`AA`, rồi Enter hoặc Space. Tên đầy đủ cũng dùng được, và `_AREA` trong AutoCAD ở bất kỳ ngôn ngữ nào.

### Cách đo diện tích đa tuyến hoặc mặt cắt trong CAD?

Chạy AREA, nhấn Enter để chọn <Keyword id="Object" />, và chọn đa tuyến kín hoặc mặt cắt: diện tích và chu vi của nó được ghi tại dòng lệnh. Diện tích của mặt cắt không tính các đảo bên trong nó.

### Cách trừ diện tích trong CAD?

Chọn <Keyword id="Add" /> rồi <Keyword id="Object" />, chọn hình bao ngoài và nhấn Enter; sau đó chọn <Keyword id="Subtract" />, <Keyword id="Object" />, và chọn từng lỗ. AREA ghi tổng còn lại sau mỗi lỗ; nhấn Enter hai lần để kết thúc.

### Làm sao đổi diện tích sang mét vuông?

AREA ghi theo đơn vị bản vẽ bình phương. Nếu bạn vẽ bằng milimét, chia cho 1.000.000: 6.000.000 là 6 m². Nếu bằng centimet, chia cho 10.000.

### Vì sao AREA báo đối tượng không có diện tích?

Chỉ hình và đường cong kín mới có diện tích: đoạn thẳng, cung tròn riêng lẻ, văn bản và kích thước thì không. Chọn một đa tuyến kín, đường tròn hoặc mặt cắt, hoặc nối các đoạn thẳng thành đa tuyến bằng <Command id="JOIN" /> trước; hoặc vạch hình theo các góc của nó.
