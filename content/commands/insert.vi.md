---
title: "Lệnh INSERT (chèn khối) trong AutoCAD"
metaTitle: "Lệnh INSERT (I) chèn khối (block) trong CAD"
description: "Lệnh INSERT (I) chèn một khối: từ bảng Khối, hoặc -INSERT trên dòng lệnh với tỷ lệ, góc xoay và thuộc tính khối. Dùng thử miễn phí ngay trên trình duyệt."
figure: "Một chiếc ghế được tạo thành khối, rồi chèn hai lần cạnh một chiếc bàn: xoay 180 sau điểm chèn, rồi xoay 90 bằng Rotate trước điểm chèn."
sourceHash: "ea41fdd8000f"
---

Lệnh INSERT đặt một khối đã định nghĩa trong bản vẽ dưới dạng tham chiếu: thêm một bản của khối, có điểm chèn, tỷ lệ và góc xoay riêng, được vẽ từ một định nghĩa duy nhất mà <Command id="BLOCK" /> đã tạo. Như INSERT của AutoCAD 2027, lệnh mở bảng Khối, nơi hiển thị các khối của bản vẽ; nhấp vào một khối và dòng lệnh hỏi điểm chèn, khối được kéo theo con trỏ; tỷ lệ và góc xoay lấy từ phần Tùy chọn của bảng, nơi cũng có thể đặt để lệnh hỏi chúng. Bảng vẫn mở, nên chèn hết khối này đến khối khác chỉ là nhấp vào từng khối.

<Command id="-INSERT" /> hỏi tất cả trên dòng lệnh: tên khối (Enter nhận tên được đề xuất: khối chèn gần nhất, nếu không thì khối định nghĩa gần nhất), điểm chèn, rồi hệ số tỷ lệ X, hệ số tỷ lệ Y (Enter lấy hệ số của X) và góc xoay. Hệ số âm lấy đối xứng khối, còn các hệ số khác nhau kéo giãn nó: một đường tròn trong khối được vẽ thành elip. Khối có thuộc tính khối sau đó hỏi từng giá trị theo dòng nhắc của nó, đề xuất giá trị mặc định. Các đối tượng của khối nằm trên lớp 0 lấy lớp của tham chiếu, các đối tượng khác giữ lớp của mình. Mỗi lần chèn là một bước hoàn tác.

## Options

### ?

Tại dòng nhắc tên khối: liệt kê các khối trong bản vẽ, như <Command id="BLOCK" />, rồi kết thúc.

### Scale

Tại dòng nhắc điểm chèn: hỏi một hệ số cho cả hai trục, rồi hỏi lại điểm chèn, khối được kéo theo ở kích thước đó. Sau điểm chèn, hệ số X và Y không được hỏi nữa.

### Rotate

Tại dòng nhắc điểm chèn: hỏi góc, nhập số hoặc chỉ bằng hai điểm, rồi hỏi lại điểm chèn, khối được kéo theo ở góc đã xoay. Sau điểm chèn, góc xoay không được hỏi nữa.

## Missing

Chèn một file bản vẽ khác: chỉ chèn được các khối đã định nghĩa trong bản vẽ, và tên không có trong bản vẽ bị từ chối. Tại dòng nhắc điểm chèn, Basepoint, X, Y, Z, Explode và Repeat; tại dòng nhắc tỷ lệ X, Corner và XYZ, và việc chọn một điểm làm góc đối diện. Với hệ số X và Y khác nhau, văn bản hoặc thuộc tính khối được vẽ theo kích thước của X thay vì bị kéo giãn, và cung tròn của đa tuyến vẫn là cung tròn; hệ số X âm không làm văn bản viết ngược. ATTDIA 1, hộp thoại Edit Attributes khi chèn, và ATTREQ 0. Annotative, Block Unit và Unit factor của bảng Thuộc tính. ByBlock: đối tượng bên trong khối không thể lấy màu, kiểu đường hay độ dày nét của chính tham chiếu, như đối tượng vẽ với ByBlock làm được trong AutoCAD.

## Questions

### Lệnh tắt của INSERT trong CAD là gì?

`I`, rồi Enter hoặc Space: lệnh mở bảng Khối, như INSERT của AutoCAD 2027. `-I` là <Command id="-INSERT" />, hỏi trên dòng lệnh. `_INSERT` dùng được trong AutoCAD ở mọi ngôn ngữ.

### Cách chèn khối từ dòng lệnh?

Nhập `-I` và tên khối, rồi chọn điểm chèn và trả lời tỷ lệ và góc xoay, Enter giữ từng giá trị mặc định. <Keyword id="?" /> tại dòng nhắc tên liệt kê các khối hiện có.

### Cách chèn khối với tỷ lệ khác?

Nhập hệ số tỷ lệ X sau điểm chèn, và Enter tại hệ số Y để giữ hai hệ số bằng nhau; hoặc chọn <Keyword id="Scale" /> trước điểm chèn và nhập một hệ số cho cả hai. Hệ số âm lấy đối xứng khối. Từ bảng Khối, nhập hệ số vào X và Y trong Tùy chọn, hoặc đánh dấu Tỷ lệ để được hỏi sau điểm chèn.

### Cách chèn khối từ bản vẽ khác?

Không chèn từ file của nó được: INSERT chỉ đặt các khối đã định nghĩa trong bản vẽ. Thay vào đó, sao chép một tham chiếu của khối (Ctrl+C), mở bản vẽ cần đưa khối vào và dán (Ctrl+V): khối đi kèm theo, trừ khi bản vẽ đó đã có khối cùng tên, khi đó định nghĩa sẵn có được giữ.
