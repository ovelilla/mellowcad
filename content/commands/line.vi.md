---
title: "Lệnh LINE (vẽ đường thẳng) trong AutoCAD"
metaTitle: "Lệnh LINE (L) vẽ đường thẳng trong CAD"
description: "Lệnh LINE (L) theo từng dòng nhắc: điểm chọn hoặc nhập, Undo và Close, và Enter để vẽ tiếp từ đường cuối cùng. Dùng thử miễn phí ngay trên trình duyệt."
figure: "Một tam giác: điểm đầu được nhập, hai điểm tiếp theo tính từ điểm cuối cùng, rồi Close."
sourceHash: "5065fc1817a1"
---

Lệnh LINE vẽ các đoạn thẳng, mỗi đoạn là một đối tượng riêng: cho điểm đầu, rồi từng điểm tiếp theo, cho đến khi nhấn Enter. Một điểm được nhấp chọn, lấy bằng truy bắt điểm hoặc nhập vào. Như trong AutoCAD khi bật nhập liệu động, một điểm nhập sau điểm đầu được đo từ điểm cuối cùng, nên `80,0` vẽ 80 theo X và lịch sử lệnh ghi là `@80,0`; một số đứng riêng là khoảng cách theo hướng của con trỏ, và `<30` giữ điểm tiếp theo ở góc 30°. Enter hoặc nhấp chuột phải ở điểm đầu sẽ vẽ tiếp từ điểm cuối của đoạn thẳng, đa tuyến hoặc cung tròn cuối cùng, tiếp tuyến với cung và chỉ hỏi chiều dài. Dù vẽ bao nhiêu đoạn, một lần U hoàn tác cả lệnh.

## Options

### Undo

Hủy đoạn cuối cùng và hỏi lại từ điểm trước đó. Khi không còn đoạn nào, lệnh báo <Message id="allLineSegmentsUndone" /> và hỏi lại điểm đầu.

### Close

Có từ đoạn thứ hai trở đi: vẽ đoạn cuối quay về điểm đầu và kết thúc lệnh, khép kín hình.

## Missing

Tiếp tuyến hoặc Vuông góc nhập ở điểm đầu sẽ chờ điểm tiếp theo (truy bắt điểm trì hoãn), như trong AutoCAD, nhưng chỉ với đoạn thẳng, đường tròn và cung tròn, không với phân đoạn đa tuyến, elip hay spline, và hai Vuông góc trì hoãn không được giải.

## Questions

### Lệnh tắt của LINE trong CAD là gì?

`L`, rồi Enter hoặc Space. Tên đầy đủ cũng dùng được, và `_LINE` trong AutoCAD ở mọi ngôn ngữ.

### Cách vẽ đường thẳng theo góc và chiều dài trong CAD?

Cho điểm đầu, rồi nhập điểm tiếp theo dưới dạng chiều dài và góc: `@100<30` vẽ 100 ở góc 30°. Hoặc bật theo dõi góc, đi theo đường gióng ở góc đó và chỉ nhập chiều dài.

### Cách vẽ tiếp từ đường vừa vẽ?

Chạy LINE và nhấn Enter ở điểm đầu: lệnh bắt đầu từ điểm cuối của đoạn thẳng, đa tuyến hoặc cung tròn cuối cùng. Từ một cung, đoạn thẳng đi tiếp tiếp tuyến với cung và LINE chỉ hỏi chiều dài. Khi không có gì để vẽ tiếp, lệnh báo <Message id="noLineOrArcToContinue" />.

### Vì sao đường vẽ bằng LINE bị rời thành nhiều đoạn?

Mỗi đoạn LINE vẽ là một đối tượng riêng, như trong AutoCAD. Để có một đối tượng, vẽ bằng <Command id="PLINE" />, hoặc nối các đoạn lại sau đó bằng <Command id="JOIN" />.
