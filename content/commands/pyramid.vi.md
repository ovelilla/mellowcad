---
title: "Lệnh PYRAMID (hình chóp) trong AutoCAD"
metaTitle: "Lệnh PYRAMID (PYR) vẽ hình chóp trong CAD"
description: "Cách dùng lệnh PYRAMID (PYR) vẽ khối rắn hình chóp 3D trong AutoCAD theo từng dòng nhắc: số cạnh, đáy, chiều cao, Edge, Inscribed và Top cho chóp cụt. Dùng thử."
figure: "Một hình chóp sáu cạnh, đáy 25 đến giữa mỗi cạnh và cao 40, nhìn từ hướng đông nam ở dạng hiển thị Ẩn nét khuất."
sourceHash: "acbc5ffa71cb"
---

Lệnh PYRAMID vẽ một khối rắn hình chóp 3D: dòng đầu tiên cho biết đáy có bao nhiêu cạnh và bán kính được đọc thế nào, rồi lệnh hỏi tâm đáy, bán kính và chiều cao. Đáy là một đa giác đều, như <Command id="POLYGON" /> vẽ, ban đầu có 4 cạnh: bán kính gõ vào xoay đáy về phía con trỏ, bán kính cho bằng điểm xoay đáy về phía điểm đó. Chiều cao đi lên theo trục Z của UCS, chiều cao âm đi xuống, và một điểm cho chiều cao bằng khoảng cách của nó đến đáy. Số cạnh và cách đọc bán kính được giữ cho lệnh PYRAMID kế tiếp; bán kính và chiều cao là mặc định chung của các khối cơ sở. Hình chóp nằm trên lớp hiện hành, và Hoàn tác lấy lại nó trong một bước.

<Command id="LIST" /> hiện vị trí, cả bán kính đáy và bán kính đỉnh, chiều cao, góc xoay và số cạnh của nó, và bảng Thuộc tính cho phép gõ các bán kính, số cạnh và chiều cao. Các grip của nó di chuyển nó, đặt chiều cao, và định cỡ đáy từ một góc hoặc từ giữa một cạnh. Đây là một khối rắn 3D dùng được với <Command id="UNION" />, <Command id="SUBTRACT" /> và phần còn lại của 3D trong MellowCAD, vốn chỉ có khối rắn và vẫn mới một phần; <Command id="EXPLODE" /> biến nó thành một miền cho mỗi mặt.

## Options

### Edge

Ở dòng nhắc tâm đáy: hỏi hai đầu của một cạnh đáy, và đáy được vẽ ở phía bên trái cạnh đó.

### Sides

Ở dòng nhắc tâm đáy: hỏi số cạnh, từ 3 đến 32, rồi hỏi lại tâm.

### Inscribed

Ở dòng nhắc bán kính: đọc bán kính đến một góc của đáy, đa giác nội tiếp đường tròn đó, rồi hỏi lại bán kính.

### Circumscribed

Ở dòng nhắc bán kính, khi đã chọn <Keyword id="Inscribed" />: đọc bán kính đến giữa một cạnh, đa giác ngoại tiếp đường tròn đó, như lúc đầu, rồi hỏi lại bán kính.

### 2Point

Ở dòng nhắc chiều cao: hỏi hai điểm, và chiều cao là khoảng cách giữa chúng.

### Axis

Ở dòng nhắc chiều cao: hỏi đỉnh chóp. Hình chóp đi từ tâm đáy đến điểm đó theo bất kỳ hướng nào, đáy vuông góc với trục.

### Top

Ở dòng nhắc chiều cao: hỏi bán kính đỉnh, đọc như bán kính đáy, rồi hỏi lại chiều cao. Hình chóp kết thúc bằng một đa giác nhỏ hơn thay cho một điểm, thành hình chóp cụt; đỉnh lớn bằng đáy tạo thành lăng trụ.

## Missing

Những gì <Command id="BOX" /> thiếu: Move, Rotate, Scale và Mirror từ một grip nóng, các lệnh 3D riêng của nó, và các dạng hiển thị mà <Command id="VSCURRENT" /> thiếu. Loại của nó, nội tiếp hay ngoại tiếp, gõ trong bảng Thuộc tính. Các kích thước nét chấm mà AutoCAD vẽ trong lúc bạn nhập bán kính và một cạnh.

## Questions

### Lệnh tắt của PYRAMID trong CAD là gì?

`PYR`. Gõ nó rồi nhấn Enter hoặc Space, sau đó cho tâm đáy, bán kính và chiều cao.

### Cách vẽ hình chóp lục giác trong CAD?

Chọn <Keyword id="Sides" /> trước tâm đáy và gõ `6`, rồi cho tâm, bán kính và chiều cao: `0,0`, `25` và `40` vẽ hình chóp trong phần minh họa. Lệnh PYRAMID kế tiếp giữ sáu cạnh.

### Cách vẽ hình chóp theo cạnh đáy cho trước?

Chọn <Keyword id="Edge" /> và cho hai đầu của một cạnh: một cạnh từ `0,0` đến `50,0` tạo đáy vuông cạnh 50, với 4 cạnh mặc định.

### Cách vẽ hình chóp cụt trong CAD?

Ở dòng nhắc chiều cao, chọn <Keyword id="Top" />, gõ bán kính đỉnh, rồi chiều cao. Hình chóp kết thúc bằng một đa giác nhỏ hơn, có số cạnh bằng số cạnh của đáy.
