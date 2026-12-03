---
title: "Bài tập AutoCAD 2D: tấm đệm"
metaTitle: "Bài tập AutoCAD 2D cơ bản: tấm đệm"
description: "Vẽ tấm đệm trong AutoCAD: tấm bo góc, lỗ giữa, bốn lỗ sao chép từ một lỗ, đường tâm và kích thước, lời giải từng bước. Luyện tập miễn phí online."
figure: "Tấm đệm 120 × 80, có ghi kích thước."
sourceHash: "dc5c0e2b45b8"
---

Vẽ tấm đệm này, theo milimét: một tấm 120 × 80 với các góc bo bán kính 10, một lỗ giữa đường kính 40 và bốn lỗ đường kính 10, tâm cách mép 12, cùng các đường tâm của lỗ giữa và các kích thước. Mọi thứ đều được gõ vào: điểm đầu tiên của một lệnh là nơi bạn gõ, và mỗi điểm sau đó được tính từ điểm trước. Đường bao, đường tâm và kích thước, mỗi thứ nằm trên lớp riêng của nó.

## Steps

### Vẽ đường bao [#outline]

Đặt “Nét cơ bản” làm lớp hiện hành trong danh sách thả xuống Lớp. Lệnh <Command id="RECTANG" /> (vẽ hình chữ nhật) vẽ tấm trong một lần: chọn <Keyword command="RECTANG" id="Fillet" /> và gõ bán kính, `10`, rồi góc thứ nhất, `0,0`, và góc còn lại, `120,80`, tính từ góc thứ nhất.

### Vẽ lỗ giữa [#bore]

Lệnh <Command id="CIRCLE" /> (vẽ đường tròn) tại giữa tấm, `60,40`: chọn <Keyword command="CIRCLE" id="Diameter" /> và gõ `40`.

### Sao chép các lỗ [#holes]

Vẽ một lỗ, một đường tròn tại `12,12` với <Keyword command="CIRCLE" id="Diameter" /> bằng `10`, rồi sao chép nó bằng lệnh <Command id="COPY" /> (sao chép): chọn đường tròn, nhấn Enter, lấy tâm của nó, `12,12`, làm điểm cơ sở, và gõ vị trí của từng bản sao tính từ đó: `96,0`, rồi `96,56`, rồi `0,56`. Enter kết thúc việc sao chép.

### Vẽ các đường tâm [#centreLines]

Đặt “Đường tâm” làm lớp hiện hành. Hai đoạn thẳng bằng <Command id="LINE" /> cắt nhau tại tâm lỗ giữa và vượt quá mép lỗ 6: từ `60,14`, `0,52` hướng lên; từ `34,40`, `52,0` theo chiều ngang. Enter kết thúc mỗi đoạn.

### Ghi kích thước [#dimensions]

Đặt “Kích thước” làm lớp hiện hành. Lệnh <Command id="DIMLINEAR" /> nhận hai điểm rồi vị trí của đường kích thước: chiều dài từ `0,10` tới `120,0` tính tiếp từ đó, đặt ở dưới; chiều cao ở bên phải; khoảng cách giữa các lỗ, 96 và 56. Một điểm gõ vào tại dòng nhắc của lệnh không chạm vào đối tượng nào, nên mỗi kích thước này được tạo không liên kết, và dòng lệnh báo điều đó. Lệnh <Command id="DIMDIAMETER" /> chọn một đường tròn và đặt kích thước đường kính của nó: của lỗ giữa, rồi của một lỗ.
