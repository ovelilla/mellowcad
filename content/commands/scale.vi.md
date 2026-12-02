---
title: "Lệnh SCALE (phóng to, thu nhỏ) trong AutoCAD"
metaTitle: "Lệnh SCALE (SC) phóng to thu nhỏ trong CAD"
description: "Cách dùng lệnh SCALE (SC) đổi kích thước đối tượng quanh điểm cơ sở trong AutoCAD theo từng dòng nhắc: hệ số, Copy, Reference theo chiều dài đã biết. Dùng thử."
figure: "Một tấm và lỗ của nó được đổi tỷ lệ trên một bản sao bằng Reference, quanh góc của tấm: chọn cạnh dài 40, rồi đổi thành 60."
sourceHash: "005829bf17ad"
---

Lệnh SCALE làm các đối tượng bạn chọn lớn hơn hoặc nhỏ hơn quanh một điểm cơ sở, điểm này đứng yên: hệ số 2 tăng gấp đôi, 0.5 giảm một nửa, như nhau theo mọi hướng. Chọn các đối tượng, chọn điểm cơ sở, rồi gõ hệ số, hoặc di chuyển con trỏ và chọn: các đối tượng đi theo con trỏ. Enter ở đó, khi chưa gõ gì, dùng hệ số đã dùng lần trước. Mỗi lần chạy là một bước mà Hoàn tác lấy lại.

Lệnh đổi tỷ lệ mọi thứ nó nhận như AutoCAD làm: mẫu của mặt cắt to lên cùng biên của nó, một kích thước đo chiều dài mới của nó, một đối tượng nằm cao hơn mặt phẳng cũng đổi tỷ lệ theo Z quanh điểm cơ sở.

## Options

### Copy

Đổi tỷ lệ một bản sao và để các đối tượng như cũ: lệnh báo <Message id="scalingCopy" /> và hỏi lại hệ số, <Keyword id="Copy" /> vẫn có trong danh sách.

### Reference

Hỏi một chiều dài tham chiếu, gõ vào hoặc chọn bằng hai điểm, rồi chiều dài cần có: hệ số là chiều dài mới chia cho chiều dài tham chiếu. Chiều dài mới gõ vào, hoặc là một điểm có khoảng cách đến điểm cơ sở bằng chiều dài đó; <Keyword id="Points" /> thay vào đó hỏi hai điểm và đo khoảng cách giữa chúng. Cả hai chiều dài đề xuất giá trị đã cho lần trước, là 1 trong bản vẽ mới.

## Missing

Enter ở điểm thứ nhất hoặc thứ hai của <Keyword id="Points" /> kết thúc lệnh mà không đổi tỷ lệ, còn AutoCAD đổi tỷ lệ theo số đo của con trỏ ở đó. Một hệ số rất nhỏ được áp dụng mà không báo gì, còn AutoCAD báo rằng nó bỏ qua hệ số đó. Các đối tượng đang kéo được vẽ như khi <Command id="MOVE" /> kéo chúng, chỉ với màu của chúng.

## Questions

### Lệnh tắt của SCALE trong CAD là gì?

`SC`, rồi Enter hoặc Space. `_SCALE` dùng được trong AutoCAD ở bất kỳ ngôn ngữ nào.

### Cách dùng SCALE với Reference trong CAD?

Chọn <Keyword id="Reference" /> ở dòng nhắc hệ số, chọn hai đầu của một cạnh đã biết chiều dài, rồi gõ chiều dài cần có. Mọi thứ đã chọn được đổi tỷ lệ theo chiều dài mới chia cho chiều dài cũ, nên một bản vẽ sai kích thước trở lại đúng chỉ từ một kích thước đã biết.

### Cách phóng to đối tượng mà vẫn giữ bản gốc trong CAD?

Chọn <Keyword id="Copy" /> ở dòng nhắc hệ số: bản sao được đổi tỷ lệ, bản gốc ở nguyên chỗ cũ.

### Cách đổi tỷ lệ kiểu đường trong CAD?

Không dùng SCALE, lệnh này đổi kích thước các đối tượng: <Command id="LTSCALE" /> đặt độ dài vẽ ra của các nét gạch và khoảng hở của mọi kiểu đường.

### Cách đặt tỷ lệ in hoặc tỷ lệ layout trong CAD?

MellowCAD không có layout, khung nhìn layout hay in ấn: bạn vẽ theo kích thước thật trong không gian mô hình, và SCALE đổi kích thước của chính các đối tượng, không phải cách chúng sẽ được in.
