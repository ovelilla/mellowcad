---
title: "Lệnh HATCH (vẽ mặt cắt) trong AutoCAD"
metaTitle: "Lệnh HATCH (H) vẽ mặt cắt trong CAD: cách dùng"
description: "Cách lệnh HATCH (H) tô một vùng, từng dòng nhắc: một điểm bên trong hoặc các đối tượng biên, mẫu, tỷ lệ và góc của mẫu, đảo. Dùng thử miễn phí trên trình duyệt."
figure: "Một hình chữ nhật có đường tròn bên trong, vẽ mặt cắt ANSI31 từ một điểm bên trong: đường tròn được để trống, thành một đảo."
sourceHash: "e0fc9a2fa81f"
---

Lệnh HATCH (vẽ mặt cắt) tô một vùng kín bằng một mẫu đường, hoặc tô đặc. Chọn một điểm bên trong vùng và lệnh tìm đường biên trong các đối tượng xung quanh, để trống những gì nằm bên trong như một đảo — một đường tròn trong hình chữ nhật, một dòng văn bản; hoặc chọn các đối tượng bao quanh vùng. Chọn bao nhiêu vùng cũng được: Enter, hoặc Esc, tạo một mặt cắt cho tất cả, trên lớp hiện hành, nằm dưới đường biên của nó. Toàn bộ lệnh là một bước hoàn tác.

Khi lệnh chạy, thanh Ribbon hiện tab “Tạo mặt cắt”, như của AutoCAD: “Chọn điểm” và “Chọn”, thư viện mẫu, “Loại mặt cắt” (“Tô đặc” hoặc “Mẫu”), “Góc”, “Tỷ lệ mẫu mặt cắt” và “Đóng Tạo mặt cắt”. Khi thanh Ribbon đóng, AutoCAD mở hộp thoại “Mặt cắt và chuyển màu”, mà MellowCAD không có: khi đó HATCH hỏi tại dòng lệnh những gì <Command id="-HATCH" /> hỏi, mẫu nằm trong <Keyword id="Properties" />. Esc giữ lại mặt cắt, còn với <Command id="-HATCH" /> thì bỏ các vùng. Mỗi mặt cắt bắt đầu với mẫu, tỷ lệ và góc đã chỉ định cho mặt cắt trước: ANGLE, tỷ lệ 1 và góc 0, trong bản vẽ mới.

Chọn các mặt cắt và thanh Ribbon hiện tab “Sửa mặt cắt”, như của AutoCAD: mẫu, “Loại mặt cắt”, “Góc” hoặc “Tỷ lệ mẫu mặt cắt” được chọn ở đó thay đổi chúng qua -HATCHEDIT, lệnh cũng gõ được, và các mặt cắt vẫn được chọn; “Đóng Sửa mặt cắt” bỏ chọn chúng.

## Options

### Properties

Được hỏi tại dòng lệnh khi thanh Ribbon đóng, hoặc với <Command id="-HATCH" />; khi thanh Ribbon mở, tab đặt cùng ba giá trị này. Hỏi tên mẫu, chữ hoa hay chữ thường đều được, đề xuất mẫu hiện hành: <Keyword id="Solid" /> tô đặc vùng, và <Keyword id="?" /> liệt kê các mẫu kèm mô tả, rồi quay lại dòng nhắc điểm. Với một mẫu, lệnh hỏi tiếp tỷ lệ — một số lớn hơn 0, hoặc hai điểm được đo — và góc, gõ vào hoặc bằng hai điểm. Mặt cắt tiếp theo giữ cả ba.

<Session name="hatchPatterns" caption="SOLID và mười một mẫu của acadiso.pat, mỗi mẫu vẽ trong một hình vuông cạnh 30 ở tỷ lệ 1, AR-CONC và AR-SAND ở 0.08 và 0.1." />

### Select objects

Thay cho một điểm bên trong, chọn các đối tượng bao quanh vùng; khi thanh Ribbon mở, lệnh hỏi lại sau mỗi lần chọn, <Keyword id="Pick internal point" /> quay lại dòng nhắc điểm và Enter kết thúc lệnh, còn khi thanh Ribbon đóng, Enter quay lại dòng nhắc điểm. Đối tượng không khép kín vùng nào bị bỏ qua; khi không đối tượng nào bao được một vùng, Enter báo <Message id="unableToHatchBoundary" /> và không tạo gì. Một miền cho đường bao của nó, các lỗ của nó thành đảo.

### Undo

Có trong danh sách ở dòng nhắc của thanh Ribbon, và được nhận dù không liệt kê ở dòng nhắc của <Command id="-HATCH" />: hoàn tác các vùng của điểm được chọn gần nhất và hỏi lại, vẫn giữ các đối tượng được chọn; khi đang chọn đối tượng, nó hoàn tác lần chọn gần nhất. Lệnh báo <Message id="noBoundaryToUndo" /> khi không còn điểm nào để hoàn tác.

## Missing

Elip và spline làm đường biên: vùng do chúng khép kín không được tìm thấy, và miền có cạnh như vậy bị bỏ qua. Dung sai khe hở (HPGAPTOL): vùng phải khép kín chính xác. Mặt cắt liên kết, các kiểu đảo Normal và Ignore. Chuyển màu, mẫu do người dùng định nghĩa và các mẫu còn lại của acadiso.pat không tạo được ở đây: chỉ mặt cắt của file DXF mang chúng vào, chuyển màu với màu của chúng và mẫu với các đường của chúng. Các lựa chọn khác của -HATCH: vẽ đường biên, bỏ đường biên, Advanced, thứ tự vẽ, điểm gốc, chú thích theo tỷ lệ (annotative), màu, lớp và độ trong suốt; Draw và Settings của dòng nhắc thanh Ribbon. Trong “Tạo mặt cắt”: “Bỏ” và “Tạo lại”, các loại “Chuyển màu” và “Do người dùng định nghĩa”, màu, độ trong suốt, điểm gốc và tùy chọn. Hộp thoại của HATCHEDIT, và cú nhấp đúp mở “Sửa mặt cắt” trong AutoCAD; trong “Sửa mặt cắt”: đường biên, màu, độ trong suốt, điểm gốc và tùy chọn. MIRRHATCH 1: mặt cắt được lấy đối xứng luôn giữ góc của mẫu. Các menu của grip mặt cắt.

## Questions

### Lệnh tắt của HATCH trong CAD là gì?

`H`, rồi Enter hoặc Space; cả `BH`. Lệnh mở tab “Tạo mặt cắt”; `-H` (<Command id="-HATCH" />) hỏi mọi thứ tại dòng lệnh. `_HATCH` dùng được trong AutoCAD ở mọi ngôn ngữ.

### Vì sao lệnh HATCH không tô được vùng?

Thường là vì vùng chưa khép kín: lệnh báo <Message id="hatchNoBoundary" />, và khe hở nhỏ nhất cũng đủ gây lỗi, vì không có gì nối qua khe hở. Hãy khép kín đường bao và chọn lại. Vùng khép kín bởi elip hoặc spline chưa được tìm thấy, và đối tượng trên lớp đang tắt không được nhận ra.

### Có những mẫu hatch nào, và có tải thêm được không?

Một phần của acadiso.pat, file mẫu hệ mét của AutoCAD: SOLID, ANGLE, ANSI31 đến ANSI38, AR-CONC, AR-SAND, BRICK, CROSS, DASH, DOTS, EARTH, HONEY, LINE, NET, NET3, SQUARE, STEEL và ZIGZAG. Tab “Tạo mặt cắt” hiển thị chúng; <Keyword id="?" /> trong <Keyword id="Properties" /> liệt kê chúng. Chưa nạp được file mẫu của riêng bạn hay tải về, nhưng mặt cắt của file DXF mở ra với mẫu mà nó chứa, bất kể là mẫu nào, như AutoCAD vẽ.

### Cách chỉnh tỷ lệ hatch trong CAD?

Trong khi chọn, ở ô “Tỷ lệ mẫu mặt cắt” của tab “Tạo mặt cắt”, hoặc trong <Keyword id="Properties" /> với <Command id="-HATCH" />, sau tên mẫu. Sau khi tạo, chọn mặt cắt và gõ lại “Tỷ lệ” trong bảng Thuộc tính, hoặc cho nó mẫu, tỷ lệ và góc của một mặt cắt khác bằng <Command id="MATCHPROP" />. Tỷ lệ nhỏ đến mức mẫu cần quá nhiều đường thì lệnh báo <Message id="hatchTooDense" /> và không tạo mặt cắt.

### Cách tính diện tích hatch trong CAD?

Chọn nó và đọc “Diện tích” trong nhóm “Hình học” của bảng Thuộc tính, không tính các đảo; khi chọn nhiều mặt cắt, “Diện tích cộng dồn” cộng chúng lại. Hoặc chạy <Command id="AREA" />, chọn <Keyword command="AREA" id="Object" /> và chọn mặt cắt.
