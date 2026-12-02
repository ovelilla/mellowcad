---
title: "Lệnh ROTATE (xoay) trong AutoCAD"
metaTitle: "Lệnh ROTATE (RO) xoay đối tượng trong CAD"
description: "Cách dùng lệnh ROTATE (RO) xoay đối tượng trong AutoCAD theo từng dòng nhắc: điểm cơ sở và góc, Copy giữ bản gốc, Reference xoay về một góc. Dùng thử miễn phí."
figure: "Một hình chữ nhật xoay 30° quanh góc của nó với Copy, bản gốc được giữ."
sourceHash: "0e5ae021e108"
---

Lệnh ROTATE xoay các đối tượng bạn chọn quanh một điểm cơ sở: chọn đối tượng, cho điểm cơ sở, rồi cho góc — gõ vào, hoặc chọn một điểm mà hướng của nó tính từ điểm cơ sở là góc xoay. Dòng đầu tiên của lệnh cho biết chiều nào là dương, mặc định ngược chiều kim đồng hồ (ANGDIR), và góc 0 nằm ở đâu (ANGBASE). Enter ở dòng nhắc góc lặp lại góc xoay trước, là 0 trong bản vẽ mới. Các đối tượng xoay quanh một trục song song với trục Z của UCS đi qua điểm cơ sở, nên trong 3D chúng giữ nguyên cao độ. Lần xoay là một bước mà Hoàn tác lấy lại.

## Options

### Copy

Xoay một bản sao và để các đối tượng ở nguyên chỗ cũ, báo <Message id="rotatingCopy" />. Sau đó dòng nhắc hỏi lại góc.

### Reference

Xoay từ một góc bạn đang có sang góc bạn muốn: hỏi góc tham chiếu (gõ vào, hoặc hai điểm đo góc đó), rồi góc mới, và xoay theo hiệu của hai góc. Để đặt một cạnh nghiêng về nằm ngang, chọn hai đầu của cạnh làm tham chiếu và gõ 0.

### Points

Ở dòng nhắc góc mới của Reference: góc mới là góc của đường nối hai điểm bạn chọn, để các đối tượng thẳng hàng với một cạnh đã vẽ.

## Missing

Trong lúc bạn cho góc, nhóm đối tượng xoay đi theo con trỏ với màu của từng đối tượng, nhưng không với kiểu đường hay độ dày nét của nó.

## Questions

### Lệnh tắt của ROTATE trong CAD là gì?

`RO`, rồi Enter hoặc Space. Tên đầy đủ cũng dùng được, và `_ROTATE` trong AutoCAD ở bất kỳ ngôn ngữ nào.

### Cách xoay đối tượng theo đối tượng khác trong CAD?

Chọn <Keyword id="Reference" />, chọn hai điểm dọc theo cạnh của đối tượng, rồi chọn <Keyword id="Points" /> và chọn hai điểm dọc theo đường mà nó cần theo.

### Cách xoay đối tượng mà vẫn giữ bản gốc trong CAD?

Chọn <Keyword id="Copy" /> trước khi cho góc: bản sao xoay đi và bản gốc được giữ lại.

### Vì sao lệnh ROTATE xoay ngược chiều?

Góc dương xoay ngược chiều kim đồng hồ, như ANGDIR ở dòng đầu tiên cho biết. Gõ góc âm, `-30`, để xoay theo chiều kim đồng hồ.
