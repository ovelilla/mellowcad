---
title: "Lệnh CHAMFER (vát mép) trong AutoCAD"
metaTitle: "Lệnh CHAMFER (CHA) vát mép trong CAD"
description: "Lệnh CHAMFER (CHA) trong AutoCAD theo từng dòng nhắc: hai khoảng cách, hai đoạn thẳng hoặc các góc của đa tuyến, Multiple, Shift. Dùng thử miễn phí."
figure: "Bốn đoạn thẳng, rồi Distance 10 cho cả hai và Multiple: hai góc được vát, hai góc để nhọn."
sourceHash: "e43c5b72ffc8"
---

CHAMFER cắt góc giữa hai đoạn thẳng bằng một đường vát thẳng. Chọn đoạn thẳng thứ nhất, rồi đoạn thứ hai: mỗi đoạn được cắt xén hoặc kéo dài đến đường vát, đoạn thứ nhất theo khoảng cách thứ nhất và đoạn thứ hai theo khoảng cách thứ hai, và đường vát nối chúng. Lệnh dùng được cho hai đoạn thẳng, hai đoạn thẳng của một đa tuyến, hoặc một đoạn thẳng và một đa tuyến, mà nó nối thành một đa tuyến. Như trong AutoCAD, dòng đầu tiên của lệnh cho biết các khoảng cách hiện hành, được lưu trong bản vẽ; cả hai bằng 0, mặc định, tạo góc nhọn, các đoạn thẳng gặp nhau. Trong khi bạn chọn đoạn thẳng thứ hai, góc sẽ tạo được hiện đè lên các đoạn thẳng.

## Options

### Undo

Hoàn tác lần vát mép cuối cùng của lần chạy này, cùng với thay đổi khoảng cách đi kèm.

### Polyline

Hỏi một đa tuyến 2D và vát mép mọi góc của nó, rồi cho biết bao nhiêu đoạn đã được vát và vì sao có đoạn không được vát.

### Distance

Hỏi khoảng cách vát thứ nhất và thứ hai. Khoảng cách thứ hai đề xuất khoảng cách thứ nhất, nên Enter tại đó tạo đường vát đều, 45 độ trên một góc vuông.

### Multiple

Tiếp tục hỏi đoạn thẳng thứ nhất sau mỗi lần vát mép, cho đến khi nhấn Enter hoặc Escape.

## Missing

Angle, đặt đường vát bằng một khoảng cách và một góc, Method và Trim: CHAMFER luôn dùng hai khoảng cách và luôn cắt xén các đoạn thẳng. Trong AutoCAD đường vát lấy tỷ lệ kiểu đường của đoạn thẳng thứ hai, ở đây thì không.

## Questions

### Lệnh tắt vát mép trong CAD là gì?

`CHA`, rồi Enter hoặc Space. Tên đầy đủ cũng dùng được, và `_CHAMFER` trong AutoCAD ở bất kỳ ngôn ngữ nào.

### Cách vát mép 45 độ trong CAD?

Chọn <Keyword id="Distance" />, gõ khoảng cách và nhấn Enter tại khoảng cách thứ hai: trên một góc vuông, hai khoảng cách bằng nhau tạo đường vát 45 độ.

### CHAMFER và FILLET khác nhau thế nào?

CHAMFER nối hai đoạn thẳng bằng một đường vát thẳng; <Command id="FILLET" /> bằng một cung tròn tiếp tuyến với cả hai. Cả hai lệnh đều cắt xén hoặc kéo dài các đoạn thẳng đến đó, và đều tạo góc nhọn khi giá trị bằng 0 hoặc khi giữ Shift lúc chọn đoạn thẳng thứ hai.

### Vì sao lệnh CHAMFER không vát được?

Lệnh cho biết lý do: <Message id="chamferDistanceTooLarge" /> khi một khoảng cách vượt quá đầu mút của đoạn thẳng, <Message id="linesParallel" /> với hai đoạn thẳng song song, và <Message id="chamferRequiresLines" /> với cung tròn hoặc đường tròn. Khi cả hai khoảng cách bằng 0, lệnh tạo một góc, không phải đường vát.

### Cách vát mép mọi góc của hình chữ nhật?

Hình chữ nhật là một đa tuyến: chọn <Keyword id="Polyline" /> và chọn nó, và mọi góc được vát theo các khoảng cách hiện hành.
