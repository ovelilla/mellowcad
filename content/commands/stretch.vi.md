---
title: "Lệnh STRETCH (kéo giãn) trong AutoCAD"
metaTitle: "Lệnh STRETCH (S) kéo giãn trong CAD"
description: "Lệnh STRETCH (S) kéo giãn đối tượng: cửa sổ cắt quanh đầu cần dời, điểm cơ sở, điểm thứ hai, vì sao có lúc chỉ di chuyển. Dùng thử miễn phí trên trình duyệt."
figure: "Một hình chữ nhật và một đường tròn được kéo giãn 40 sang phải bằng một cửa sổ cắt quanh cạnh phải: các góc nằm trong cửa sổ di chuyển, và đường tròn di chuyển theo."
sourceHash: "de8671fb4290"
---

Lệnh STRETCH (kéo giãn) dời phần bản vẽ mà cửa sổ cắt bắt được và kéo giãn những gì nối phần đó với phần còn lại. Chọn bằng cửa sổ cắt, kéo từ phải sang trái, hoặc đa giác cắt, quanh các đầu mút và đỉnh cần dời; rồi cho điểm cơ sở và điểm thứ hai, như trong <Command id="MOVE" />. Những gì cửa sổ bắt được dời đi đúng khoảng đó: đầu mút của đoạn thẳng, đỉnh của đa tuyến, đầu mút của cung tròn, biên của mặt cắt, các điểm gốc của kích thước. Đối tượng nằm trọn trong cửa sổ được dời nguyên khối; đường tròn, văn bản hoặc tham chiếu khối được dời khi tâm hoặc điểm chèn của nó nằm trong cửa sổ. Đối tượng được chọn từng cái một, hoặc tìm thấy bằng Window, cũng được dời nguyên khối. Lần kéo giãn là một bước mà Hoàn tác lấy lại.

## Options

### Displacement

Chọn ở dòng nhắc điểm cơ sở, hoặc nhấn Enter ở đó, vì đây là mặc định: lệnh hỏi độ dời dưới dạng vectơ, `40,0` kéo giãn 40 theo trục X. Ở dòng nhắc điểm thứ hai, Enter làm điều tương tự với điểm cơ sở: tọa độ của nó là độ dời.

## Missing

Cung elip có một đầu nằm trong cửa sổ, mà AutoCAD sửa lại hình dạng: ở đây nó được dời nguyên khối nếu tâm nằm trong cửa sổ, nếu không thì giữ nguyên. Mặt cắt không liên kết bị bắt một phần, mà AutoCAD để nguyên tại chỗ. Chữ của kích thước ở vị trí mặc định đứng yên khi chỉ có nó bị bắt.

## Questions

### Lệnh tắt của STRETCH trong CAD là gì?

`S`, rồi Enter hoặc Space. Tên đầy đủ cũng dùng được, và `_STRETCH` trong AutoCAD ở mọi ngôn ngữ.

### Vì sao lệnh STRETCH bị lỗi, chỉ di chuyển đối tượng?

Vì toàn bộ đối tượng nằm trong cửa sổ, hoặc bạn đã chọn nó từng cái một: STRETCH dời những đối tượng đó nguyên khối. Kéo một cửa sổ cắt, từ phải sang trái, chỉ bao quanh các đầu mút muốn dời.

### Cách kéo giãn một khoảng chính xác?

Cho điểm cơ sở, rồi nhập độ dời: `40,0` kéo giãn 40 theo trục X, được hiểu là tương đối so với điểm cơ sở khi nhập liệu động đang bật. Hoặc hướng con trỏ theo phía cần đi, với chế độ trực giao hoặc theo dõi góc, và chỉ nhập khoảng cách.

### Có dùng lệnh STRETCH cho block được không?

Tham chiếu khối được dời nguyên khối khi điểm chèn của nó nằm trong cửa sổ, và đứng yên khi không: các thành phần bên trong không bị kéo giãn. Dùng <Command id="EXPLODE" /> phá vỡ nó trước để kéo giãn từng thành phần.
