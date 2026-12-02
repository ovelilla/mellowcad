---
title: "Lệnh EXPLODE (phá vỡ) trong AutoCAD"
metaTitle: "Lệnh EXPLODE (X) phá khối, phá vỡ trong CAD"
description: "Cách dùng lệnh EXPLODE (X): đa tuyến thành đoạn thẳng và cung, khối thành các đối tượng, văn bản thành từng dòng, mặt cắt thành đường. Dùng thử miễn phí."
figure: "Một hình chữ nhật, là một đa tuyến, được phá vỡ thành bốn đoạn thẳng, rồi xóa riêng một đoạn."
sourceHash: "479cf1cd58d9"
---

Lệnh EXPLODE (phá vỡ) tách một đối tượng phức hợp thành các đối tượng tạo nên nó. Chọn đối tượng và nhấn Enter: đa tuyến thành các đoạn thẳng và cung tròn dọc theo đường tâm của nó, tham chiếu khối thành các đối tượng của khối, xuống một cấp, văn bản nhiều dòng thành một văn bản một dòng cho mỗi dòng hiển thị, và mặt cắt dạng mẫu thành các đường của mẫu. Mỗi phần giữ lớp và thuộc tính của đối tượng; các phần của khối giữ thuộc tính riêng của chúng. Đa tuyến có bề rộng mất bề rộng, và EXPLODE báo điều đó. Đoạn thẳng, đường tròn, cung tròn, văn bản một dòng và kích thước không phá vỡ được: chúng bị từ chối khi được chọn, còn spline, elip hoặc mặt cắt tô đặc bị từ chối khi kết thúc chọn. Lần phá vỡ là một bước hoàn tác.

## Missing

Kích thước, mà AutoCAD phá vỡ thành đường, mũi tên và chữ còn MellowCAD từ chối. Mặt cắt có mẫu không có sẵn ở đây bị từ chối như mặt cắt tô đặc, và văn bản nhiều dòng sau khi phá vỡ nằm ở chỗ phông chữ vẽ nó, lệch rất nhỏ so với vị trí của AutoCAD.

## Questions

### Lệnh tắt của EXPLODE trong CAD là gì?

`X`, rồi Enter hoặc Space. Gõ tên đầy đủ cũng được, và `_EXPLODE` trong AutoCAD ở mọi ngôn ngữ.

### Cách hoàn tác lệnh phá vỡ (EXPLODE)?

Gõ <Command id="U" /> hoặc nhấn Ctrl+Z ngay: lần phá vỡ là một bước hoàn tác. Về sau, <Command id="JOIN" /> nối các đoạn thẳng và cung gặp nhau đầu nối đầu trở lại thành một đa tuyến, và <Command id="BLOCK" /> gộp các đối tượng thành một khối lần nữa.

### Có phá vỡ được văn bản (text) trong CAD không?

Văn bản nhiều dòng thì được: mỗi dòng thành một văn bản một dòng. Văn bản một dòng đã là phần nhỏ nhất, và EXPLODE từ chối nó.

### Cách phá khối (block) trong CAD?

Chọn tham chiếu khối và nhấn Enter: nó thành các đối tượng của khối, tại nơi tham chiếu vẽ chúng. Khối lồng bên trong vẫn là khối: phá vỡ nó thêm lần nữa. Thuộc tính khối trở lại dạng định nghĩa, không có giá trị.
