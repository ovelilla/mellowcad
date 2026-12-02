---
title: "Lệnh MOVE (di chuyển) trong AutoCAD"
metaTitle: "Lệnh MOVE (M) di chuyển đối tượng trong CAD"
description: "Lệnh MOVE (M) theo từng dòng nhắc: chọn đối tượng, rồi điểm cơ sở và điểm thứ hai, hoặc một độ dời nhập dạng X,Y,Z. Dùng thử miễn phí ngay trên trình duyệt."
figure: "Một đường tròn được di chuyển 50 sang phải: chọn nó, lấy tâm làm điểm cơ sở, nhập điểm thứ hai."
sourceHash: "753ca38448bf"
---

Lệnh MOVE (di chuyển) đưa các đối tượng bạn chọn từ chỗ này sang chỗ khác: chọn chúng, cho một điểm cơ sở, rồi một điểm thứ hai, và chúng dời đi theo khoảng cách và hướng từ điểm thứ nhất đến điểm thứ hai. Ngoài vị trí, không có gì khác của chúng thay đổi. Như trong AutoCAD, các đối tượng đã chọn trước lệnh là những đối tượng được di chuyển, một điểm có thể nhấp chọn, truy bắt hoặc nhập vào, và trong khi bạn chọn điểm thứ hai, tập chọn đi theo con trỏ, với một đường nối từ điểm cơ sở. Việc di chuyển là một bước hoàn tác.

## Options

### Displacement

Chọn ở dòng nhắc điểm cơ sở, hoặc bằng Enter tại đó, vì đây là mặc định: hỏi độ dời dưới dạng vectơ, `10,5` dời 10 theo X và 5 theo Y, mặc định là độ dời MOVE dùng lần trước trong bản vẽ đó. Ở điểm thứ hai, Enter cũng làm tương tự với điểm cơ sở: tọa độ của nó là độ dời.

## Missing

Hai chế độ chọn của AutoCAD ở dòng nhắc chọn đối tượng, Group và Multiple, và việc chọn mặt, cạnh hoặc đỉnh của khối rắn bằng Ctrl để định hình lại nó. Khi tập chọn đi theo con trỏ, nó mang màu của từng đối tượng, nhưng không mang kiểu đường hay độ dày nét, và mọi đối tượng của một tham chiếu khối đều mang màu của tham chiếu.

## Questions

### Lệnh tắt của MOVE trong CAD là gì?

`M`, rồi Enter hoặc Space. Tên đầy đủ cũng dùng được, và `_MOVE` trong AutoCAD ở mọi ngôn ngữ.

### Cách di chuyển đối tượng một khoảng cách cho trước trong CAD?

Cho điểm cơ sở, rồi nhập độ dời làm điểm thứ hai: `50,0` dời 50 theo X. Khi bật nhập liệu động, như lúc khởi đầu, một điểm sau điểm đầu là tương đối so với nó, nên lịch sử lệnh ghi là `@50,0`. Hoặc hướng con trỏ theo chiều cần dời, với chế độ trực giao hoặc theo dõi góc, và chỉ nhập khoảng cách.

### Cách di chuyển đối tượng lên cao trong 3D?

Cho độ dời một giá trị Z: `0,0,5` làm điểm thứ hai, hoặc làm <Keyword id="Displacement" />, nâng tập chọn lên 5. Một điểm nhập không có Z nằm ở cao độ hiện hành.

### MOVE và STRETCH khác nhau thế nào?

MOVE di chuyển nguyên đối tượng. <Command id="STRETCH" /> chỉ dời các điểm đầu và đỉnh nằm trong cửa sổ cắt của nó, và kéo giãn các đối tượng chứa chúng.
