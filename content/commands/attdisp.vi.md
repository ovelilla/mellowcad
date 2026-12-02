---
title: "Lệnh ATTDISP (hiện thuộc tính khối) trong AutoCAD"
metaTitle: "Lệnh ATTDISP: hiện, ẩn thuộc tính khối trong CAD"
description: "Lệnh ATTDISP trong AutoCAD hiện thuộc tính khối: Normal, ON hiện cả thuộc tính ẩn, OFF ẩn tất cả. Được lưu cùng bản vẽ. Dùng thử miễn phí trực tuyến."
figure: "Hai bàn làm việc có số hiệu chi tiết là thuộc tính ẩn: ATTDISP ON hiện chúng dưới mỗi bàn, bên cạnh các số hiện sẵn."
sourceHash: "8821fdeb2077"
---

ATTDISP đặt những thuộc tính nào mà các tham chiếu khối trong bản vẽ hiện ra. Lệnh hỏi thiết lập, đề xuất thiết lập hiện hành, Normal trong bản vẽ mới; một từ khác sẽ báo lựa chọn không hợp lệ và hỏi lại, còn Enter giữ nguyên. Một thay đổi vẽ lại toàn bộ bản vẽ, `Regenerating model.` như AutoCAD 2027 ghi, và được lưu cùng bản vẽ dưới dạng ATTMODE, một bước mà <Command id="U" /> hoàn tác. Gõ kèm dấu nháy đơn bên trong một lệnh, nó cũng chạy ở đó.

Lệnh chỉ thay đổi những gì hiện ra: một thuộc tính ẩn vẫn giữ giá trị, và một thuộc tính bị ẩn vẫn có thể sửa bằng <Command id="ATTEDIT" /> hoặc <Command id="EATTEDIT" />.

## Options

### Normal

Hiện mỗi thuộc tính như khi được định nghĩa: các thuộc tính hiện, không hiện những thuộc tính định nghĩa với <Keyword command="ATTDEF" id="Invisible" /> của <Command id="ATTDEF" />.

### ON

Hiện mọi thuộc tính, kể cả thuộc tính ẩn.

### OFF

Ẩn mọi thuộc tính, kể cả thuộc tính hiện.

## Questions

### Cách hiện thuộc tính ẩn trong CAD?

Gõ `ATTDISP` và chọn <Keyword id="ON" />: mọi thuộc tính hiện ra, kể cả thuộc tính ẩn. <Keyword id="Normal" /> ẩn chúng lại.

### Vì sao thuộc tính khối không hiện trong CAD?

<Command id="ATTDISP" /> có thể đang là <Keyword id="OFF" />, ẩn mọi thuộc tính, hoặc <Keyword id="Normal" /> với các thuộc tính được định nghĩa là ẩn. Chọn <Keyword id="ON" /> để thấy tất cả. Một tham chiếu mà khối của nó không có thuộc tính thì không hiện gì, dù thiết lập là gì.

### Cách ẩn giá trị thuộc tính trong CAD?

Định nghĩa chúng là ẩn: chế độ <Keyword command="ATTDEF" id="Invisible" /> của <Command id="ATTDEF" />, trước khi tạo khối. ATTDISP <Keyword id="OFF" /> ẩn mọi thuộc tính cùng lúc, trong toàn bộ bản vẽ.
