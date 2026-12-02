---
title: "Lệnh EXTEND (kéo dài) trong AutoCAD"
metaTitle: "Lệnh EXTEND (EX) kéo dài đối tượng trong CAD"
description: "Cách lệnh EXTEND (EX) hoạt động, từng dòng nhắc: chế độ Quick và Standard, cạnh biên, Fence, Crossing, Edge, Shift để cắt xén. Dùng thử miễn phí."
figure: "Hai đoạn thẳng kéo dài đến đường cắt ngang hướng đi của chúng: mỗi đoạn được chọn một lần gần đầu cần kéo dài, ở chế độ Quick."
sourceHash: "b2c0044f8e87"
---

Lệnh EXTEND (kéo dài) kéo dài một đối tượng đến khi gặp đối tượng khác: bạn chọn nó gần đầu cần kéo dài, và đầu đó kéo tới cạnh gần nhất trên đường đi. Lệnh kéo dài đoạn thẳng, cung tròn, cung elip, đa tuyến hở (theo phân đoạn cuối của nó, thẳng hoặc theo cung), đa tuyến 3D và spline hở. Lệnh bắt đầu ở chế độ Quick, như của AutoCAD: mọi đối tượng đều là đường biên. Giữ Shift khi chọn thì cắt xén thay vì kéo dài, như <Command id="TRIM" />. Mỗi lần chọn là một bước hoàn tác; Enter kết thúc lệnh.

## Options

### Boundary

Chọn những đối tượng làm đường biên: chọn chúng, hoặc nhấn Enter để lấy mọi đối tượng. Từ đó chỉ những đối tượng này làm biên, ở bất kỳ chế độ nào, cho đến khi lệnh kết thúc.

### Fence

Hỏi các điểm của một đường, bao nhiêu cũng được cho đến Enter: mọi đối tượng đường hàng rào này cắt qua được kéo dài từ đầu gần chỗ hàng rào cắt qua nó hơn, trong một bước. Chế độ Standard liệt kê lựa chọn này; chế độ Quick cũng nhận nó.

### Crossing

Hỏi hai góc của một cửa sổ: mọi đối tượng mà viền cửa sổ cắt qua được kéo dài, trong một bước.

### mOde

Chuyển giữa <Keyword id="Quick" /> và <Keyword id="Standard" />. Ở chế độ Standard, EXTEND trước tiên hỏi các cạnh biên (Enter lấy tất cả) và liệt kê Fence và Edge. Chế độ này dùng chung cho EXTEND và TRIM, và giữ trong suốt phiên làm việc.

### Edge

Chỉ ở chế độ Standard. Với <Keyword id="Extend" />, đối tượng còn dừng tại nơi một đường biên sẽ tới nếu nó kéo dài ra — đoạn thẳng về cả hai phía, cung tròn quanh đường tròn của nó — nên một đoạn thẳng có thể kéo tới một đường không chạm tới hướng đi của nó; <Keyword id="No extend" /> là mặc định.

### Undo

Xuất hiện khi dòng nhắc đã có câu trả lời — một lần chọn, một hàng rào, một cửa sổ: hoàn tác lần kéo dài gần nhất, và khi không còn gì để hoàn tác thì báo như vậy.

## Missing

Project: lựa chọn chiếu của AutoCAD (None, Ucs, View) không có, và mọi thứ được tính khi chiếu lên mặt phẳng XY của UCS, là mặc định của AutoCAD, Ucs. Hàng rào chưa thể kéo bằng con trỏ, chỉ chọn từng điểm. Chế độ và lựa chọn của Edge giữ trong phiên làm việc, còn AutoCAD giữ chúng từ phiên này sang phiên sau. Đối tượng nghiêng so với UCS, trừ spline, không làm biên cũng không được kéo dài, và đa tuyến được làm trơn bằng <Keyword command="PEDIT" id="Fit" /> của <Command id="PEDIT" /> bị từ chối, còn AutoCAD kéo dài cung cuối của nó.

## Questions

### Lệnh tắt của EXTEND trong CAD là gì?

`EX`, rồi Enter hoặc Space. Gõ tên đầy đủ cũng được, và `_EXTEND` trong AutoCAD ở mọi ngôn ngữ.

### Vì sao lệnh EXTEND không kéo dài được, báo không có cạnh?

Vì không có gì nằm ngang qua hướng mà đầu đó sẽ đi. Đoạn thẳng báo <Message id="noEdgeInThatDirection" /> khi đầu kia của nó sẽ chạm tới một cạnh, và đoạn thẳng hoặc cung tròn báo <Message id="pathDoesNotIntersectBoundingEdge" /> trong trường hợp khác; đa tuyến hoặc spline báo <Message id="objectDoesNotIntersectEdge" />. Hãy chọn gần đầu kia hơn, hoặc ở chế độ Standard chọn <Keyword id="Edge" /> và <Keyword id="Extend" /> để một đường biên ngắn hơn được tính như thể nó kéo dài ra. Đường tròn, đa tuyến kín, elip trọn vẹn, văn bản hoặc mặt cắt hoàn toàn không kéo dài được: <Message id="cannotExtendObject" />

### Cách kéo dài nhiều đường cùng lúc?

Nhấp vào một chỗ trống và chọn điểm thứ hai: mọi đối tượng mà hàng rào đó cắt qua được kéo dài từ đầu gần hơn, trong một bước. Hoặc chọn <Keyword id="Crossing" /> và vẽ một cửa sổ bao các đầu cần kéo dài.

### Cách cắt xén bằng lệnh EXTEND?

Giữ Shift khi chọn: phần đó bị cắt xén đến các giao điểm gần nhất, như <Command id="TRIM" />, và đối tượng không bị gì cắt qua thì bị xóa. Lần chọn tiếp theo không giữ Shift lại kéo dài.
