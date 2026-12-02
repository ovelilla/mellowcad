---
title: "Bài tập AutoCAD 2D: trục bậc"
metaTitle: "Bài tập AutoCAD 2D cơ khí: trục bậc"
description: "Vẽ trục bậc trong AutoCAD: nửa đường bao là một đa tuyến, vát mép, lấy đối xứng qua trục, và các chiều dài ghi kích thước nối tiếp. Miễn phí, từng bước."
figure: "Một trục bậc trên hình chiếu cạnh, dài 150, các chiều dài ghi kích thước nối tiếp."
sourceHash: "8c649e73bc55"
---

Vẽ trục bậc này trên hình chiếu cạnh, theo milimét: dài 150, với các đường kính 30, 40 và 30 trên các đoạn dài 40, 60 và 50, và cả hai đầu vát mép 2 × 2. Vẽ nửa phía trên trục là một đa tuyến, vát mép nó và lấy đối xứng; rồi các cạnh nhìn thấy ngang qua trục, đường trục và các chiều dài. Các đường kính là những giá trị cho ở đây.

## Steps

### Vẽ nửa trên [#half]

Trên lớp “Nét cơ bản”, một đa tuyến bằng lệnh <Command id="PLINE" /> từ `0,0`: lên `0,15`, dọc `40,0`, lên `0,5`, dọc `60,0`, xuống `0,-5`, dọc `50,0` và xuống `0,-15`, trở về trục. Enter kết thúc lệnh.

### Vát mép hai đầu [#chamfers]

Lệnh <Command id="CHAMFER" /> (vát mép), rồi <Keyword command="CHAMFER" id="Distance" />: `2`, và Enter nhận `2` cho cả khoảng cách thứ hai. <Keyword command="CHAMFER" id="Multiple" /> vát mép góc này đến góc khác mà không phải bắt đầu lại: chọn hai phân đoạn tại góc ở mỗi đầu.

### Lấy đối xứng [#mirror]

Lệnh <Command id="MIRROR" /> (lấy đối xứng): chọn đa tuyến, nhấn Enter, rồi trục đối xứng từ `0,0` đến `150,0`, đường trục, và Enter để giữ bản gốc.

### Vẽ các cạnh [#edges]

Bằng <Command id="LINE" />, các cạnh nhìn thấy ngang qua trục, mỗi cạnh `0,30` hướng lên từ phía dưới: từ `2,-15` và `148,-15` tại các chỗ vát mép, và từ `40,-15` và `100,-15` tại các vai trục.

### Vẽ đường trục [#axis]

Trên lớp “Đường tâm”, đường trục: một đoạn thẳng từ `-8,0` tới `166,0` tính tiếp từ đó.

### Ghi kích thước [#dimensions]

Trên lớp “Kích thước”, lệnh <Command id="DIMLINEAR" /> cho chiều dài thứ nhất, 40, đặt ở dưới. Lệnh <Command id="DIMCONTINUE" /> (ghi kích thước nối tiếp) tiếp tục từ đường gióng thứ hai của nó: `#100,-20`, rồi `#150,-15`, gõ tính từ gốc tọa độ với #, và Enter hai lần để kết thúc. Một lệnh <Command id="DIMLINEAR" /> cuối cùng ghi chiều dài toàn bộ, 150, xa hơn về phía dưới.
