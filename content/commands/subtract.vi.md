---
title: "Lệnh SUBTRACT (trừ khối) trong AutoCAD"
metaTitle: "Lệnh SUBTRACT (SU) trừ khối 3D trong CAD"
description: "Lệnh SUBTRACT (SU) trừ khối: chọn khối rắn hoặc miền cần giữ, Enter, rồi những gì cần trừ đi, kể cả tạo lỗ và trừ diện tích. Dùng thử miễn phí trên trình duyệt."
figure: "Một hình trụ được SUBTRACT trừ khỏi một hình hộp, tạo một lỗ xuyên qua: hình hộp được chọn trước, rồi đến hình trụ."
sourceHash: "10e81c6d6e9c"
---

Lệnh SUBTRACT (trừ khối) trừ các khối rắn 3D khỏi các khối rắn khác, hoặc các miền khỏi các miền trong cùng một mặt phẳng: một hình trụ trừ khỏi một hình hộp để lại một lỗ xuyên qua nó, một đường tròn trừ khỏi một hình vuông cho một hình vuông có lỗ. Lệnh hỏi hai lần. Trước hết nó báo <Message id="subtractFrom" /> và hỏi các đối tượng cần giữ, cho đến khi nhấn Enter; rồi báo <Message id="subtractWhat" /> và hỏi các đối tượng cần trừ đi, cho đến khi nhấn Enter lần nữa. Như trong AutoCAD 2027, tập chọn có trước khi chạy lệnh bị bỏ và được hỏi lại.

Các khối rắn của tập thứ nhất trở thành một khối rắn, và mọi khối rắn của tập thứ hai bị trừ khỏi nó rồi bị xóa, dù có giao nhau hay không. Các miền được xử lý theo từng mặt phẳng: các miền của tập thứ nhất trong một mặt phẳng được hợp lại, các miền của tập thứ hai trong mặt phẳng đó bị trừ khỏi chúng rồi bị xóa, và một miền nằm trong mặt phẳng không có miền nào của tập thứ nhất thì được giữ nguyên. Kết quả là khối rắn thì là một khối rắn phức hợp, không còn là hình hộp hay hình trụ, không có lịch sử. Khi không còn gì, lệnh báo <Message id="nullSolid" /> hoặc <Message id="nullRegion" /> và xóa chúng. Cả lệnh là một bước hoàn tác. Phần 3D của MellowCAD vẫn còn chưa đầy đủ: đã có khối rắn, chưa có bề mặt và mặt lưới.

## Missing

Bề mặt, chưa có ở đây. Những chỗ tiếp giáp MellowCAD chưa tính được, trong khi AutoCAD vẫn kết hợp được các khối rắn: hai mặt cong chạy sát nhau rồi tách ra, trừ khi cả hai là mặt bên của spline được đùn hoặc được xoay quanh cùng một trục. Chúng bị từ chối, và các khối rắn được giữ nguyên; một lát rất mỏng giữa vết cắt và một cạnh cũng vậy. Previous sau SUBTRACT báo không có tập chọn trước đó, trong khi AutoCAD không tìm thấy đối tượng nào trong số đã bị xóa. Không giữ lịch sử khối rắn (SOLIDHIST, SHOWHISTORY).

## Questions

### Lệnh tắt của SUBTRACT trong CAD là gì?

`SU`, rồi Enter hoặc Space. Tên đầy đủ cũng dùng được, và `_SUBTRACT` trong AutoCAD ở mọi ngôn ngữ.

### Cách trừ một khối 3D khỏi khối khác trong CAD?

Vẽ khối rắn cần trừ ở chỗ nó giao với khối kia: một hình trụ xuyên qua hình hộp, để tạo lỗ. Chạy SUBTRACT, chọn hình hộp và nhấn Enter, rồi chọn hình trụ và nhấn Enter: hình hộp còn lại với một lỗ và hình trụ biến mất. Thứ tự rất quan trọng, vì đối tượng bạn chọn trước là đối tượng còn lại.

### Vì sao lệnh SUBTRACT bị lỗi, không trừ được?

Thường là do thứ tự: đối tượng cần giữ ở tập thứ nhất, đối tượng cần trừ ở tập thứ hai. Khi tập thứ nhất không có khối rắn hay miền nào, hoặc tập thứ hai không có khối nào chưa nằm sẵn trong tập thứ nhất, lệnh báo <Message id="noSolidsOrRegionsSelected" /> và kết thúc; khi không có gì của tập thứ hai trừ được khỏi tập thứ nhất, chẳng hạn một khối rắn khỏi một miền hay một miền ở mặt phẳng khác, lệnh báo <Message id="subtractNeedsTwo" /> và không thay đổi gì. Đoạn thẳng và đa tuyến phải được biến thành miền trước. Khi lệnh báo một phép toán boolean thất bại, các khối rắn tiếp giáp theo cách MellowCAD chưa tính được, và được giữ nguyên.

### Cách trừ diện tích trong CAD?

Để cắt một hình 2D khỏi một hình khác, biến cả hai thành miền bằng <Command id="REGION" /> rồi dùng SUBTRACT trừ hình bên trong khỏi hình bên ngoài: một hình vuông bị trừ một đường tròn trở thành một miền có lỗ. Để đo diện tích mà không thay đổi bản vẽ, <Command id="AREA" /> trừ các khoảng khỏi tổng đang cộng bằng <Keyword command="AREA" id="Subtract" />.

### Có trừ khối mà không xóa đối tượng được không?

SUBTRACT xóa những gì nó trừ đi, như trong AutoCAD. Để giữ lại, hãy sao chép tại chỗ trước: <Command id="COPY" />, chọn đối tượng và Enter, điểm cơ sở 0,0, rồi Enter lần nữa để sao chép nó một khoảng 0,0, chồng lên chính nó. Sau đó SUBTRACT dùng hết một trong hai bản.
