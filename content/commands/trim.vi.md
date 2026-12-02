---
title: "Lệnh TRIM (cắt xén) trong AutoCAD"
metaTitle: "Lệnh cắt TRIM (TR) trong CAD: cách dùng"
description: "Lệnh TRIM (TR) cắt đối tượng theo từng dòng nhắc: chế độ Quick, Standard, cạnh cắt, Fence và Crossing, giữ Shift để kéo dài. Dùng thử miễn phí trên trình duyệt."
figure: "Một đoạn thẳng được cắt bỏ đến hai đoạn thẳng cắt ngang nó: mỗi đầu được chọn một lần, ở chế độ Quick."
sourceHash: "fcbf44618cf3"
---

Lệnh TRIM (cắt xén) cắt một đối tượng đến chỗ các đối tượng khác cắt ngang nó: bạn chọn phần cần bỏ đi, và phần đó mất đi đến giao điểm gần nhất ở mỗi phía. Lệnh bắt đầu ở chế độ Quick, như trong AutoCAD: mọi đối tượng đều là cạnh cắt, và một đối tượng không bị gì cắt ngang thì bị xóa toàn bộ. Giữ Shift khi chọn sẽ kéo dài đối tượng đến cạnh gần nhất thay vào đó, như <Command id="EXTEND" />. Mỗi lần chọn là một bước mà Hoàn tác lấy lại; Enter kết thúc lệnh.

## Options

### cuTting

Chọn những đối tượng dùng để cắt: chọn chúng, hoặc nhấn Enter để lấy mọi đối tượng. Từ đó trở đi chỉ những đối tượng đó cắt, dù ở chế độ nào, cho đến khi lệnh kết thúc.

### Fence

Hỏi các điểm của một đường, bao nhiêu tùy ý cho đến khi nhấn Enter: mọi đối tượng mà đường đó cắt qua đều bị cắt tại chỗ giao, trong một bước. Chế độ Standard liệt kê lựa chọn này; chế độ Quick cũng nhận nó, và chọn vào chỗ trống ở đó sẽ tự bắt đầu một đường Fence hai điểm.

### Crossing

Hỏi hai góc của một cửa sổ: mọi thứ mà đường bao của nó cắt qua đều bị cắt, trong một bước. Đối tượng nằm trọn trong cửa sổ không bị đường bao cắt qua.

### mOde

Chuyển giữa <Keyword id="Quick" /> và <Keyword id="Standard" />. Ở chế độ Standard, TRIM trước hết hỏi các cạnh cắt (Enter lấy tất cả), để nguyên một đối tượng không có cạnh nào cắt ngang và báo <Message id="doesNotIntersectCuttingEdge" />, liệt kê Fence và Edge, và chọn vào chỗ trống sẽ bắt đầu một cửa sổ Crossing. Chế độ này dùng chung cho cả TRIM và EXTEND, và được giữ cho đến hết phiên làm việc.

### Edge

Chỉ ở chế độ Standard. Với <Keyword id="Extend" />, một cạnh cũng cắt ở chỗ nó sẽ cắt ngang nếu được kéo dài: đoạn thẳng về cả hai phía, cung tròn theo đường tròn của nó; <Keyword id="No extend" /> là mặc định.

### eRase

Xóa đối tượng mà không thoát lệnh: chọn chúng, rồi Enter xóa chúng, như một bước của TRIM mà Hoàn tác lấy lại được.

### Undo

Được liệt kê khi dòng nhắc đã có một câu trả lời, một lần chọn, một đường Fence, một cửa sổ: hoàn tác lần cắt cuối cùng, và khi không còn gì để hoàn tác thì báo như vậy.

## Missing

Project: lựa chọn chiếu của AutoCAD (None, Ucs, View) không được đưa ra, và mọi thứ được tính khi chiếu lên mặt phẳng XY của UCS, là mặc định Ucs của AutoCAD. Đường Fence chưa kéo được bằng con trỏ, chỉ chọn được từng điểm. Chế độ cắt và lựa chọn của Edge được giữ đến hết phiên làm việc, trong khi AutoCAD giữ chúng từ phiên này sang phiên sau. Một đối tượng nằm nghiêng so với UCS, trừ spline, không cắt và cũng không bị cắt.

## Questions

### Lệnh tắt của TRIM trong CAD là gì?

`TR`, rồi Enter hoặc Space. Tên đầy đủ cũng dùng được, và `_TRIM` trong AutoCAD ở mọi ngôn ngữ.

### Vì sao lệnh TRIM bị lỗi, xóa mất cả đoạn thẳng?

Vì TRIM đang ở chế độ Quick, mặc định của AutoCAD từ phiên bản 2021: chọn vào một đối tượng không có cạnh nào cắt ngang sẽ xóa nó. Chọn <Keyword id="mOde" /> rồi <Keyword id="Standard" /> để TRIM để nguyên đối tượng đó và báo như vậy.

### Cách cắt nhiều đoạn thẳng cùng lúc?

Chọn vào một chỗ trống và chọn điểm thứ hai: mọi đối tượng mà đường Fence đó cắt qua đều bị cắt trong một bước. Hoặc chọn <Keyword id="Crossing" /> và vẽ một cửa sổ qua các phần cần bỏ.

### Cách kéo dài đoạn thẳng bằng lệnh TRIM?

Giữ Shift khi chọn đoạn thẳng gần đầu cần kéo dài: nó dài ra đến cạnh gần nhất, như với <Command id="EXTEND" />, và lần chọn tiếp theo không giữ Shift lại cắt như bình thường.
