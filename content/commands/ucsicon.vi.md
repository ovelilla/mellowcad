---
title: "Lệnh UCSICON (biểu tượng UCS) trong AutoCAD"
metaTitle: "Lệnh UCSICON: tắt, bật biểu tượng UCS trong CAD"
description: "Lệnh UCSICON bật, tắt biểu tượng UCS, đặt nó tại gốc tọa độ hoặc ở góc: ON, OFF, Noorigin, ORigin, và ý nghĩa của nó. Dùng thử miễn phí trên trình duyệt."
figure: "UCSICON Noorigin đưa biểu tượng về góc; UCS dời gốc tọa độ lên bậc của khối, và ORigin vẽ biểu tượng ở đó, X màu đỏ, Y màu xanh lá và Z màu xanh dương."
sourceHash: "c431e70eda01"
---

Lệnh UCSICON hiện hoặc ẩn biểu tượng UCS, hai nhánh X và Y cho biết UCS hiện hành nằm ở đâu và hướng về phía nào, và cho biết biểu tượng nằm ở đâu: tại gốc tọa độ của UCS, hay ở góc dưới bên trái của vùng vẽ. Dòng nhắc duy nhất của lệnh đề xuất trạng thái hiện tại làm mặc định, nên Enter giữ nguyên nó. Thiết lập được lưu trong bản vẽ, và mỗi lần UCSICON là một bước hoàn tác.

Biểu tượng là biểu tượng 3D của AutoCAD 2027: một nhánh cho X và một nhánh cho Y, một chữ cái ở mỗi đầu, và một hình vuông tại gốc khi UCS là hệ tọa độ thế giới. Khi không ở hình chiếu bằng, một nhánh Z cho biết trục Z của UCS hướng về đâu, và nhánh nào nhìn thấy từ đầu mút thì bị bỏ đi. Ở Khung dây 2D biểu tượng màu trắng; ở Ẩn nét khuất và Khái niệm, X màu đỏ, Y màu xanh lá và Z màu xanh dương. Khi nhập với dấu nháy đơn, `'UCSICON` đặt biến UCSICON thay vào đó, kể cả bên trong một lệnh khác: từ 0 đến 3, trong đó 1 hiện biểu tượng và 2 đặt nó tại gốc tọa độ.

## Options

### ON

Hiện biểu tượng.

### OFF

Ẩn biểu tượng. UCS vẫn còn đó, và những gì bạn vẽ vẫn nằm trong nó.

### Noorigin

Giữ biểu tượng ở góc dưới bên trái của vùng vẽ, dù gốc tọa độ ở đâu.

### ORigin

Vẽ biểu tượng tại gốc tọa độ của UCS, là mặc định. Khi gốc nằm ngoài màn hình, hoặc sát mép đến mức biểu tượng không vừa, biểu tượng chuyển về góc dưới bên trái cho đến khi gốc trở lại trong tầm nhìn.

## Missing

All, mà trong AutoCAD áp dụng thiết lập cho mọi khung nhìn (ở đây chỉ có một); Selectable, các grip của biểu tượng; và Properties, hộp thoại UCS Icon, với kiểu 2D, kích thước, độ rộng nét và màu sắc.

## Questions

### Cách tắt biểu tượng UCS trong CAD?

Gõ `UCSICON`, nhấn Enter, rồi chọn <Keyword id="OFF" />. <Keyword id="ON" /> hiện nó trở lại.

### Cách đưa biểu tượng UCS về gốc tọa độ?

UCSICON, rồi <Keyword id="ORigin" />: biểu tượng nằm tại gốc tọa độ của UCS. Nếu nó vẫn ở góc, gốc đang nằm ngoài màn hình hoặc quá sát mép: hãy di chuyển vùng nhìn hoặc thu nhỏ. <Keyword id="Noorigin" /> giữ nó ở góc.

### Hình vuông trên biểu tượng UCS có ý nghĩa gì?

Nghĩa là UCS là hệ tọa độ thế giới. Dời hoặc xoay UCS bằng <Command id="UCS" /> thì hình vuông biến mất; <Command id="UCS" /> rồi Enter đưa hệ tọa độ thế giới trở lại, cùng với hình vuông.

### Cách đổi kiểu, kích thước hoặc màu của biểu tượng UCS?

Trong AutoCAD, bằng Properties của UCSICON, tức hộp thoại UCS Icon. MellowCAD chưa có nó: biểu tượng được vẽ như AutoCAD 2027 vẽ theo mặc định, kiểu 3D.
