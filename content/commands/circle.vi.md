---
title: "Lệnh CIRCLE (vẽ đường tròn) trong AutoCAD"
metaTitle: "Lệnh CIRCLE (C) vẽ đường tròn trong CAD"
description: "Lệnh CIRCLE (C) trong AutoCAD theo từng dòng nhắc: tâm và bán kính hoặc Diameter, 2P, 3P và Ttr, đường tròn tiếp xúc hai đối tượng. Dùng thử miễn phí."
figure: "Ba đường tròn: tâm và bán kính, hai đầu của một đường kính (2P), tâm và Diameter."
sourceHash: "ba17b79c10cc"
---

CIRCLE vẽ một đường tròn từ tâm và bán kính, gõ vào hoặc cho bằng một điểm trên đường tròn, hoặc theo một trong các cách khác mà dòng nhắc đầu tiên đề xuất. Enter tại bán kính lặp lại kích thước của đường tròn vừa vẽ, được giữ cho bản vẽ. Trong khi bạn cho bán kính, một đường nét đứt màu hổ phách chạy từ tâm đến con trỏ, vượt qua vành khi bạn cho đường kính, như AutoCAD vẽ. Đường tròn nằm trong mặt phẳng của điểm thứ nhất, ở cao độ hiện hành nếu điểm đó không có Z riêng.

## Options

### 3P

Qua ba điểm. Gõ kèm truy bắt điểm Tiếp tuyến, `_TAN` tại mỗi điểm, đó là Tan, Tan, Tan của AutoCAD: đường tròn tiếp xúc ba đối tượng.

### 2P

Từ hai đầu của một đường kính.

### Ttr

Tiếp xúc hai đối tượng, với một bán kính: chọn từng đoạn thẳng, đường tròn hoặc cung tròn gần chỗ đường tròn cần tiếp xúc, rồi cho bán kính. Trong các đường tròn phù hợp, lệnh vẽ đường tròn tiếp xúc gần các điểm chọn nhất; khi không có đường tròn nào, lệnh báo <Message id="circleDoesNotExist" />.

### Diameter

Tại dòng nhắc bán kính: cho đường kính thay vào, gõ vào hoặc bằng một điểm.

## Missing

Ttr trên một phân đoạn đa tuyến, mà AutoCAD nhận còn MellowCAD từ chối; mục Tan, Tan, Tan trên thanh Ribbon (gõ vào, 3P với ba truy bắt điểm Tiếp tuyến, vẫn dùng được); Quick Properties khi nhấp đúp vào đường tròn.

## Questions

### Lệnh tắt vẽ đường tròn trong CAD là gì?

`C`, rồi Enter hoặc Space. Tên đầy đủ cũng dùng được, và `_CIRCLE` trong AutoCAD ở bất kỳ ngôn ngữ nào.

### Cách vẽ đường tròn tiếp xúc với hai đường thẳng?

Chọn <Keyword id="Ttr" />, chọn đoạn thẳng thứ nhất, rồi đoạn thứ hai, gần chỗ đường tròn cần tiếp xúc, và gõ bán kính.

### Cách vẽ đường tròn tiếp xúc với ba đối tượng?

Chọn <Keyword id="3P" /> và gõ `_TAN` trước mỗi điểm trong ba điểm, chọn mỗi đối tượng gần chỗ đường tròn cần tiếp xúc.

### Cách vẽ đường tròn theo đường kính trong CAD?

Cho tâm, rồi chọn <Keyword id="Diameter" /> và gõ đường kính. Hoặc chọn <Keyword id="2P" /> và cho hai đầu của đường kính.
