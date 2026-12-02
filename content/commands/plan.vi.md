---
title: "Lệnh PLAN (góc nhìn mặt bằng) trong AutoCAD"
metaTitle: "Lệnh PLAN trong CAD: về góc nhìn mặt bằng"
description: "Lệnh PLAN trong AutoCAD nhìn thẳng xuống UCS hiện hành, một UCS đã lưu hoặc hệ tọa độ gốc: Current ucs, Ucs, World. Dùng thử miễn phí trên trình duyệt."
figure: "Khối bậc thang nhìn từ hướng tây nam, UCS đã xoay 30 độ quanh trục Z: PLAN và Enter nhìn thẳng xuống UCS đó, trục X hướng sang phải, nên khối hiện ra bị xoay."
sourceHash: "50d157803309"
---

Lệnh PLAN nhìn thẳng xuống mặt phẳng XY của một UCS, trục X hướng sang phải: góc nhìn mặt bằng, đúng như khi bạn vẽ. Lệnh hỏi UCS nào — UCS hiện hành, một UCS đã lưu hay hệ tọa độ gốc — và Enter chọn UCS hiện hành. Sau đó lệnh thu toàn bộ bản vẽ vào màn hình và báo <Message id="regeneratingModel" />.

Không đối tượng nào trong bản vẽ di chuyển, UCS vẫn giữ nguyên: PLAN chỉ xoay góc nhìn. Lệnh là một bước hoàn tác, nên <Command id="U" /> đưa góc nhìn trở lại, và <Command id="ZOOM" /> <Keyword command="ZOOM" id="Previous" /> lùi về góc nhìn trước đó. Đây là cách quay về mặt bằng sau <Command id="3DORBIT" /> hoặc một góc nhìn trục đo của <Command id="VIEW" />. 3D của MellowCAD chỉ có khối rắn, và vẫn mới một phần.

## Options

### Current ucs

Mặt bằng của UCS hiện hành, là mặc định. Sau khi <Command id="UCS" /> xoay UCS 30 độ quanh trục Z, bản vẽ hiện ra xoay 30 độ theo chiều kim đồng hồ để trục X của UCS hướng sang phải; sau một UCS đặt trên mặt nghiêng, góc nhìn vuông góc với mặt đó.

### Ucs

Mặt bằng của một UCS đã lưu bằng lựa chọn <Keyword command="UCS" id="NAmed" /> của <Command id="UCS" />, bạn gõ tên của nó. Với một tên chưa được lưu, lệnh báo không tìm thấy UCS đó và hỏi lại; <Keyword id="?" /> liệt kê các UCS đã lưu, như UCS làm, rồi cũng hỏi lại. UCS hiện hành không thay đổi.

### World

Mặt bằng của hệ tọa độ gốc: bản vẽ như lúc ban đầu, X sang phải và Y lên trên, dù UCS hiện hành là gì, và UCS đó vẫn giữ nguyên.

## Missing

Khi chưa vẽ gì, PLAN giữ nguyên mức thu phóng, còn AutoCAD thu giới hạn bản vẽ vào màn hình.

## Questions

### Cách đưa bản vẽ về góc nhìn mặt bằng trong CAD?

Gõ `PLAN` rồi nhấn Enter hai lần: Enter thứ hai chọn <Keyword id="Current ucs" />. Nếu UCS đang xoay và bạn muốn xem mặt bằng của hệ tọa độ gốc, hãy chọn <Keyword id="World" />.

### Lệnh nào xem mặt bằng theo UCS trong CAD?

PLAN với <Keyword id="Current ucs" />: lệnh nhìn xuống UCS hiện hành, trục X hướng sang phải. Xoay UCS trước bằng <Command id="UCS" />, rồi chạy PLAN và nhấn Enter hai lần, bạn sẽ vẽ trên mặt bằng đã xoay như thể nó nằm ngay ngắn.

### Vì sao bản vẽ bị xoay khi về mặt bằng?

Góc nhìn đó là mặt bằng của một UCS đã xoay. Chạy PLAN và chọn <Keyword id="World" /> để thấy lại bản vẽ với trục X của hệ tọa độ gốc hướng sang phải; <Command id="UCS" /> rồi Enter cũng đưa UCS về World.

### Lệnh PLAN có thay đổi UCS không?

Không. Lệnh chỉ xoay góc nhìn; UCS vẫn giữ nguyên. Các góc nhìn hình chiếu vuông góc của <Command id="VIEW" /> mới là những góc nhìn xoay cả UCS.
