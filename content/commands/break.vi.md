---
title: "Lệnh BREAK (ngắt đối tượng) trong AutoCAD"
metaTitle: "Lệnh BREAK (BR) ngắt đối tượng trong CAD"
description: "Lệnh BREAK (BR) trong AutoCAD theo từng dòng nhắc: điểm chọn là điểm ngắt thứ nhất, rồi điểm thứ hai, hoặc First point; ngắt tại một điểm. Dùng thử miễn phí."
figure: "Một đoạn thẳng bị ngắt giữa hai điểm cho bằng First point, và một đường tròn bị ngắt từ chỗ được chọn theo ngược chiều kim đồng hồ đến điểm thứ hai."
sourceHash: "f351112ef2fc"
---

BREAK cắt bỏ một khoảng hở trên một đối tượng, hoặc tách nó làm hai. Chọn đối tượng: như trong AutoCAD, điểm bạn chọn đối tượng là điểm ngắt thứ nhất, nên dòng nhắc tiếp theo chỉ hỏi điểm thứ hai, và phần giữa hai điểm bị xóa. Một đoạn thẳng, cung tròn, đa tuyến hở, cung elip hoặc spline mất phần giữa hai điểm và trở thành hai đối tượng; một đường tròn hoặc elip mất phần chạy ngược chiều kim đồng hồ từ điểm thứ nhất đến điểm thứ hai, và một đa tuyến kín mất phần giữa chúng theo thứ tự các đỉnh: mỗi đối tượng trở thành một đối tượng hở. Một điểm nằm ngoài đối tượng được lấy tại điểm gần nhất trên đối tượng, và một điểm quá đầu mút sẽ cắt đến đầu mút đó. Trong khi bạn cho điểm thứ hai, phần mà BREAK sẽ giữ lại được hiện đè lên đối tượng. Lần ngắt là một bước mà Hoàn tác lấy lại.

## Options

### First point

Tại điểm ngắt thứ hai: cho lại điểm ngắt thứ nhất, rồi điểm thứ hai, khi chỗ bạn chọn đối tượng không phải là chỗ bắt đầu khoảng hở.

## Missing

Một cung tròn, đường tròn hoặc elip không nằm song song với UCS, mà AutoCAD ngắt được còn MellowCAD không tìm thấy. Một elip nguyên vẹn đã bị <Command id="MIRROR" /> lật, mà AutoCAD ngắt theo chiều ngược lại.

## Questions

### Lệnh tắt của BREAK trong CAD là gì?

`BR`, rồi Enter hoặc Space. Tên đầy đủ cũng dùng được, và `_BREAK` trong AutoCAD ở bất kỳ ngôn ngữ nào.

### Cách ngắt một đoạn thẳng tại một điểm trong CAD?

Chạy <Command id="BREAKATPOINT" />, chọn đoạn thẳng và cho điểm: nó trở thành hai đoạn thẳng gặp nhau tại đó. Trong BREAK, gõ `@` tại điểm ngắt thứ hai để làm tương tự.

### Cách ngắt một đoạn thẳng giữa hai điểm?

Chọn đoạn thẳng, chọn <Keyword id="First point" />, rồi cho điểm thứ nhất và điểm thứ hai: phần giữa chúng bị xóa. Hoặc chọn đoạn thẳng tại điểm thứ nhất, và chỉ cho điểm thứ hai.

### Vì sao không ngắt được block hoặc văn bản?

BREAK ngắt đoạn thẳng, cung tròn, đường tròn, đa tuyến, elip và spline. Một tham chiếu khối báo <Message id="cannotBreakBlock" />, còn văn bản, kích thước hoặc mặt cắt báo <Message id="objectCannotBeBroken" />; hãy <Command id="EXPLODE" /> khối trước để ngắt các thành phần của nó.

### BREAK cắt đường tròn theo chiều nào?

Ngược chiều kim đồng hồ, từ điểm thứ nhất đến điểm thứ hai, như trong AutoCAD. Cho các điểm theo thứ tự ngược lại để giữ phần còn lại.
