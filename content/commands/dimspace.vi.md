---
title: "Lệnh DIMSPACE (giãn cách kích thước) trong AutoCAD"
metaTitle: "Lệnh DIMSPACE: căn chỉnh khoảng cách dim"
description: "Cách lệnh DIMSPACE giãn đều khoảng cách giữa các kích thước hoặc xếp chúng thẳng hàng với 0, và Auto theo chiều cao chữ. Dùng thử miễn phí trên trình duyệt."
before: "Cạnh trên của một tấm được ghi chuỗi ba kích thước, mỗi kích thước đặt ở một độ cao riêng, như khi được vẽ."
figure: "DIMSPACE từ kích thước thứ nhất, chọn hai kích thước còn lại và khoảng cách 0: cả chuỗi thẳng hàng trên một đường."
sourceHash: "7ec7c0eb9883"
---

Lệnh DIMSPACE (giãn cách kích thước) điều chỉnh khoảng cách giữa các kích thước thẳng và xiên song song. Bạn chọn kích thước gốc, kích thước này giữ nguyên vị trí, rồi chọn các kích thước cần giãn cách; Enter kết thúc việc chọn và hỏi khoảng cách. Đường kích thước của mỗi kích thước khi đó được dời, ra xa kích thước gốc theo thứ tự chúng nằm, cách kích thước trước nó đúng khoảng đó. Khoảng cách 0 xếp tất cả thẳng hàng trên đường của kích thước gốc: một chuỗi so le như khi vẽ trở thành một hàng. Lệnh chỉ thay đổi vị trí các đường kích thước, trong một bước mà <Command id="U" /> hoàn tác được.

Kích thước gốc được chọn bằng cách nhấp, gõ một điểm, hoặc lấy bằng `Last`; một đối tượng không phải kích thước thì lệnh báo <Message id="selectedObjectNotDimension" /> và hỏi lại. Tập đối tượng đã chọn trước lệnh là tập cần giãn cách. Kích thước nằm xiên góc so với kích thước gốc được đếm và để nguyên vị trí, và khoảng cách âm bị từ chối với <Message id="negativeSpacing" />.

## Options

### Auto

Mặc định, Enter: khoảng cách bằng hai lần chiều cao chữ của kiểu kích thước của kích thước gốc, nhân với tỷ lệ tổng thể của kiểu, để chồng kích thước vừa với chữ của chính nó.

## Missing

Kích thước góc, mà DIMSPACE chưa giãn cách được. AutoCAD chỉ dời kích thước khi cần; ở đây mọi kích thước được chọn đều được giãn cách lại.

## Questions

### Cách căn thẳng hàng các kích thước (dim) trong CAD?

Chạy DIMSPACE, chọn kích thước mà các kích thước khác cần thẳng hàng theo, chọn chúng, nhấn Enter và gõ `0`: mọi đường kích thước dời về đường của kích thước gốc.

### Cách chỉnh các đường dim cách đều nhau?

Chạy DIMSPACE, chọn kích thước gần đối tượng nhất làm kích thước gốc, chọn các kích thước còn lại và nhấn Enter hai lần: <Keyword id="Auto" /> giãn cách chúng bằng hai lần chiều cao chữ. Hoặc gõ khoảng cách bạn muốn, như `8`.

### Khoảng cách mặc định giữa các kích thước trong CAD là bao nhiêu?

<Keyword id="Auto" /> của DIMSPACE bằng hai lần chiều cao chữ của kiểu kích thước. <Command id="DIMBASELINE" /> thì dùng khoảng cách song song của kiểu, 3.75 trong ISO-25, cho mỗi kích thước nó thêm vào.

### Vì sao DIMSPACE không dời một kích thước?

Lệnh chỉ giãn cách các kích thước song song với kích thước gốc: kích thước ở góc khác được đếm và để nguyên vị trí. Kích thước góc chưa được giãn cách.
