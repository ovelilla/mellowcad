---
title: "Lệnh COPY (sao chép) trong AutoCAD"
metaTitle: "Lệnh COPY (CO) sao chép đối tượng trong CAD"
description: "Lệnh COPY (CO, CP) trong AutoCAD theo từng dòng nhắc: một điểm cơ sở, rồi nhiều bản sao, với Undo và Exit, hoặc một bản theo độ dời. Dùng thử miễn phí."
figure: "Một đường tròn được sao chép ba lần theo X từ cùng một điểm cơ sở, rồi Enter."
sourceHash: "e74bbdabf97c"
---

COPY đặt các bản sao của những đối tượng bạn chọn: chọn chúng, cho một điểm cơ sở, rồi một điểm thứ hai cho mỗi bản sao. Như trong AutoCAD, nơi chế độ sao chép mặc định là Multiple, lệnh tiếp tục hỏi thêm một bản cho đến khi bạn nhấn Enter hoặc chọn Exit, mọi bản sao đều đo từ cùng một điểm cơ sở. Các bản sao giữ lớp, màu và mọi thuộc tính khác của đối tượng. Các đối tượng đã chọn trước khi chạy lệnh là những đối tượng được sao chép, và trong khi bạn đặt một bản sao, nhóm đối tượng đi theo con trỏ.

## Options

### Displacement

Chọn tại dòng nhắc điểm cơ sở, hoặc bằng Enter tại đó: hỏi một lần dời dưới dạng vectơ, `30,0` đặt một bản sao cách 30 theo X, và kết thúc. Mặc định của nó là độ dời COPY dùng gần nhất trong bản vẽ đó.

### Exit

Kết thúc lệnh, như Enter khi đã đặt một bản sao.

### Undo

Hoàn tác bản sao vừa đặt. Hoàn tác bản sao đầu tiên sẽ báo <Message id="commandCompletelyUndone" /> và hỏi lại điểm thứ hai.

## Missing

Single của COPYMODE (sao chép một lần rồi kết thúc) chưa có: COPY luôn là Multiple, nên dòng nhắc điểm cơ sở chỉ liệt kê <Keyword id="Displacement" />. Array tại điểm thứ hai, hàng bản sao cách đều của AutoCAD, cũng chưa có.

## Questions

### Lệnh tắt sao chép trong CAD là gì?

`CO` hoặc `CP`, rồi Enter hoặc Space. Tên đầy đủ cũng dùng được, và `_COPY` trong AutoCAD ở bất kỳ ngôn ngữ nào.

### Cách sao chép nhiều bản cùng lúc trong CAD?

Cứ tiếp tục đặt: mỗi điểm bạn cho là thêm một bản sao từ cùng điểm cơ sở, cho đến khi nhấn Enter. Với các bản sao theo hàng, cột hoặc quanh một tâm, <Command id="ARRAY" /> tạo chúng trong một lần.

### Cách sao chép đối tượng theo một khoảng cách cho trước?

Cho điểm cơ sở, rồi gõ điểm thứ hai là khoảng cách: `30,0` sao chép cách 30 theo X, vì nhập liệu động đọc một điểm sau điểm đầu là tương đối so với nó. Hoặc hướng con trỏ theo phía cần đi, với chế độ trực giao hoặc theo dõi góc, và chỉ gõ khoảng cách.

### Vì sao lệnh COPY không có lựa chọn Array?

MellowCAD chưa có lựa chọn đó. Với một hàng bản sao cách đều, <Command id="ARRAYRECT" /> với một hàng cho kết quả tương tự, và giữ chúng thành một dãy có thể hiệu chỉnh.
