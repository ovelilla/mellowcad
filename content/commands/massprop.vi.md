---
title: "Lệnh MASSPROP trong AutoCAD"
metaTitle: "Lệnh MASSPROP: thể tích, trọng tâm trong CAD"
description: "Lệnh MASSPROP báo đặc tính khối lượng của khối rắn 3D và miền: thể tích, diện tích, trọng tâm, mômen quán tính và file .mpr. Dùng thử miễn phí trên trình duyệt."
figure: "Một hình hộp 60 x 40 x 25 tại gốc tọa độ: MASSPROP ghi thể tích, hộp bao, trọng tâm và các mômen, và Enter từ chối ghi file."
sourceHash: "a0286a5d599e"
---

Lệnh MASSPROP đo khối rắn 3D và miền. Chọn chúng và nhấn Enter: báo cáo được ghi trên dòng lệnh, theo các cột của AutoCAD, rồi lệnh hỏi có ghi nó ra file hay không. Một tập chọn không có khối rắn hay miền nào thì báo <Message id="massPropNoneSelected" /> và kết thúc.

Với khối rắn, tập chọn được đo như một vật thể với khối lượng riêng bằng 1, nên khối lượng bằng thể tích: khối lượng, thể tích, hộp bao, trọng tâm, mômen quán tính, tích quán tính và bán kính quán tính, tất cả theo UCS hiện hành, rồi các mômen quán tính chính quanh trọng tâm cùng hướng của chúng. Các khối rắn chồng lên nhau được tính hai lần. Với miền nằm trên mặt phẳng XY của UCS: diện tích, chu vi, hộp bao, trọng tâm, mômen và tích quán tính, bán kính quán tính và mômen quán tính chính; miền nằm ngoài mặt phẳng đó chỉ cho diện tích, chu vi, hộp bao và trọng tâm. Miền đứng trước, rồi đến khối rắn; các miền nằm ngoài mặt phẳng của miền đầu tiên bị bỏ ra và được đếm. Các số được ghi theo độ chính xác của bản vẽ, đặt bằng <Command id="UNITS" />, và chúng chính xác, các khối rắn được tích phân theo từng mặt. MASSPROP không thay đổi gì trong bản vẽ; lệnh được nhập bằng tay, như trong AutoCAD, nơi thanh Ribbon không có nút cho nó.

## Options

### Yes

Ở câu hỏi ghi file, có mặc định là <Keyword id="No" />: ghi báo cáo ra file, như AutoCAD ghi, từng dòng một. Trong AutoCAD, một hộp thoại hỏi nơi lưu; trong trình duyệt, việc tải xuống thay cho hộp thoại đó, và file được đặt theo tên bản vẽ, đuôi `.mpr`.

## Missing

Đơn vị sau mỗi số khi dùng đơn vị kiến trúc hoặc kỹ thuật (`sq in`, `cu in`, `lb`), mà AutoCAD ghi: ở đây không có đơn vị nào sau số. Chọn tên file, và câu hỏi trước khi ghi đè một file. Ở xa gốc tọa độ, AutoCAD ghi số lớn dưới dạng lũy thừa và mất chữ số, và chữ số cuối của nó có thể khác do cách làm tròn riêng: của MellowCAD thì chính xác. Với khối rắn có hai mômen quán tính chính bằng nhau, cặp hướng mà cách làm tròn của AutoCAD chọn.

## Questions

### Cách tính thể tích khối 3D trong CAD?

Chạy MASSPROP, chọn khối rắn và nhấn Enter: Volume là dòng thứ hai của báo cáo. Hình hộp 60 x 40 x 25 của phiên minh họa cho 60000. Nhấn Enter ở câu hỏi ghi file để kết thúc.

### Cách tìm trọng tâm của một hình trong CAD?

Biến nó thành miền bằng <Command id="REGION" />, hoặc thành khối rắn, rồi chạy MASSPROP và chọn nó: Centroid cho X và Y của trọng tâm, và Z với khối rắn, theo UCS hiện hành.

### Vì sao MASSPROP báo không có khối rắn hay miền nào được chọn?

Những gì bạn chọn không phải khối rắn hay miền: đoạn thẳng, đa tuyến, đường tròn và mặt cắt không có đặc tính khối lượng, và một khối chứa khối rắn không phải là khối rắn. Biến các hình kín thành miền bằng <Command id="REGION" />, hoặc thành khối rắn bằng <Command id="EXTRUDE" />.

### Vì sao khối lượng lại bằng thể tích?

MASSPROP đo với khối lượng riêng bằng 1, như AutoCAD: ở đây khối rắn không có vật liệu. Nhân thể tích với khối lượng riêng của vật liệu để có khối lượng thực.
