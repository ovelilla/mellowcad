---
title: "Lệnh LINETYPE (kiểu đường) trong AutoCAD"
metaTitle: "Lệnh LINETYPE (LT): kiểu đường trong CAD"
description: "Lệnh LINETYPE (LT): nạp kiểu đường từ acadiso.lin, kiểu đường cho đối tượng mới, ByLayer, và vì sao nét đứt hiện thành nét liền. Dùng thử miễn phí."
figure: "Một tấm có lỗ được vẽ khi HIDDEN là hiện hành và hai trục của nó với CENTER, rồi LINETYPE được đặt lại về ByLayer."
sourceHash: "d15530a865c1"
---

Lệnh LINETYPE đặt kiểu đường dùng để vẽ các đối tượng mới. AutoCAD mở Linetype Manager; MellowCAD chưa có trình này, nên LINETYPE chạy dạng dòng lệnh mà AutoCAD cũng có, <Command id="-LINETYPE" />. Lệnh cho biết kiểu đường hiện hành, ban đầu là `ByLayer`, và hỏi lại lựa chọn sau mỗi câu trả lời, cho đến khi Enter kết thúc. ByLayer nghĩa là mỗi đối tượng lấy kiểu đường của lớp của nó; còn khi đặt tên một kiểu đường, đó là kiểu đường riêng của đối tượng. Cả lần chạy là một bước mà <Command id="U" /> hoàn tác, và khi nhập kèm dấu nháy đơn trong một lệnh, kiểu đường của nó áp dụng cho những gì lệnh đó vẽ tiếp theo.

Một bản vẽ có các kiểu đường riêng, được lưu cùng bản vẽ và trong file DXF của nó. Bản vẽ mới có sáu kiểu: Continuous và, từ file hệ mét acadiso.lin của AutoCAD, DASHED, HIDDEN, CENTER, PHANTOM và DASHDOT; các kiểu khác được nạp từ acadiso.lin, và một file DXF mang theo kiểu đường riêng của nó, cả kiểu ISO và kiểu phức hợp, mà chữ của chúng, như `GAS` của GAS_LINE, được vẽ dọc theo đường. Mẫu được rải trên mỗi đường như AutoCAD rải, căn giữa theo chiều dài với các nét gạch bằng nhau ở hai đầu, nhân theo <Command id="LTSCALE" /> và theo tỷ lệ kiểu đường riêng của đối tượng, do <Command id="CHPROP" /> và bảng Thuộc tính đặt và CELTSCALE gán cho đối tượng mới.

## Options

### ?

Liệt kê kiểu đường thành hai cột, tên và mô tả. Ở dòng nhắc lựa chọn, lệnh hỏi liệt kê file nào, mặc định là acadiso.lin hoặc acad.lin, file theo inch của AutoCAD, và liệt kê kiểu đường theo thứ tự trong file; ở dòng nhắc của Set, liệt kê những kiểu đã nạp trong bản vẽ có tên khớp với những gì bạn nhập, tất cả với `*`, sắp xếp theo tên.

### Load

Hỏi nạp những kiểu đường nào, một tên hoặc nhiều tên cách nhau bằng dấu phẩy, cả ký tự đại diện (`DASH*`), rồi tìm trong file nào, ban đầu là acadiso.lin và sau đó là file bạn tìm lần cuối. Mỗi kiểu tìm thấy được nạp và thông báo, theo thứ tự trong file; một kiểu đã nạp thì được hỏi trước, và <Keyword id="Yes" />, giá trị mặc định, nạp lại nó. Một tên file không có, hoặc một file khác ngoài acadiso.lin và acad.lin, được thông báo.

### Set

Hỏi tên kiểu đường, đề xuất kiểu hiện hành; nhập tên một kiểu đường đã nạp, hoặc <Keyword id="BYLayer" />. Một kiểu có trong acadiso.lin được nạp trước, như AutoCAD làm; mọi kiểu khác không tìm thấy, được báo như AutoCAD báo, và dòng nhắc lựa chọn quay lại. Enter giữ kiểu hiện hành.

## Missing

Linetype Manager, và việc tạo kiểu đường hoặc nạp chúng từ file của riêng bạn. Hình dạng của các kiểu đường phức hợp như BATTING hay ZIGZAG, được vẽ thành các khoảng hở mà chúng chiếm chỗ. ByBlock. PSLTSCALE và MSLTSCALE, vì không có không gian giấy. File acadiso.lin của AutoCAD theo từng ngôn ngữ, với các tên mà AutoCAD tiếng Tây Ban Nha hay tiếng Đức nạp (TRAZOS, STRICHLINIE): Load đọc file tiếng Anh ở mọi ngôn ngữ, dù một bản vẽ tạo bằng các kiểu đó vẫn mở với kiểu riêng của nó. PLINEGEN: một đa tuyến mới bắt đầu lại mẫu ở mỗi đỉnh, trừ khi Ltype gen của PEDIT bật nó lên.

## Questions

### Lệnh tắt của LINETYPE trong CAD là gì?

`LT`, rồi Enter hoặc Space; `LTYPE` và `DDLTYPE` cũng được. Tên đầy đủ cũng dùng được, và `_LINETYPE` trong AutoCAD ở mọi ngôn ngữ.

### Vì sao nét đứt trong CAD lại hiện thành nét liền?

Một đường ngắn hơn một lần lặp của mẫu được vẽ thành nét liền, như trong AutoCAD: mẫu của CENTER dài khoảng 51 đơn vị ở tỷ lệ mặc định. Tăng hoặc giảm <Command id="LTSCALE" /> để mẫu vừa với bản vẽ. Kiểm tra thêm rằng kiểu đường của đối tượng, hoặc của lớp khi là ByLayer, không phải Continuous.

### Cách đổi kiểu đường của đối tượng đã vẽ?

Chọn đối tượng và chọn kiểu đường ở hàng Kiểu đường của bảng Thuộc tính, hoặc sao chép từ một đối tượng khác bằng <Command id="MATCHPROP" />. LINETYPE chỉ đặt kiểu đường cho các đối tượng vẽ sau nó.

### Cách chỉnh tỷ lệ kiểu đường trong CAD?

Nhập <Command id="LTSCALE" /> và hệ số mới: 2 làm mọi nét gạch dài gấp đôi, trên toàn bản vẽ.

### Cách nạp kiểu đường trong CAD?

AutoCAD nạp trong Linetype Manager. Ở đây, nhập `-LINETYPE`, chọn <Keyword id="Load" />, nhập tên kiểu đường, như `HIDDEN2` hoặc `ACAD_ISO02W100`, và nhấn Enter để tìm trong acadiso.lin. <Keyword id="Set" /> nạp một kiểu có trong acadiso.lin khi đặt nó làm hiện hành.
