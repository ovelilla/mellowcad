---
title: "Lệnh RAY (tia) trong AutoCAD"
metaTitle: "Lệnh RAY trong CAD: vẽ tia, nửa đường thẳng"
description: "Cách dùng lệnh RAY trong AutoCAD vẽ đường dựng hình bắt đầu tại một điểm và chạy vô tận về một phía, và cách cắt chúng thành đoạn thẳng. Dùng thử miễn phí."
figure: "Các tia từ một điểm đầu qua ba điểm, mỗi đường chạy tiếp ra ngoài mép vùng nhìn."
sourceHash: "732d6e8c23de"
---

Lệnh RAY vẽ các tia (nửa đường thẳng): đường dựng hình bắt đầu tại một điểm và chạy vô tận theo một hướng. Chọn điểm đầu, rồi một điểm đi qua: tia bắt đầu tại điểm thứ nhất và đi qua điểm thứ hai. Mỗi điểm tiếp theo tạo thêm một tia từ cùng điểm đầu, cho đến khi Enter kết thúc lệnh. Điểm đi qua trùng điểm đầu bị từ chối với <Message id="invalid" />. Mỗi tia nằm trên lớp hiện hành với màu, kiểu đường và độ dày nét hiện hành.

Tia chạy qua vùng nhìn dù bạn di chuyển vùng nhìn hay thu phóng bao xa, và phạm vi bản vẽ không tính nó, như trong AutoCAD. Truy bắt Điểm cuối tìm điểm đầu của nó; Gần nhất, Vuông góc và Giao điểm hoạt động dọc theo nó. <Command id="TRIM" /> và <Command id="BREAK" /> biến đoạn chứa điểm đầu thành một đoạn thẳng, và <Command id="EXTEND" /> kéo điểm đầu lùi về một cạnh biên phía sau nó. <Command id="XLINE" /> vẽ các đường chạy về cả hai phía.

## Missing

LENGTHEN và JOIN trên tia chưa được đối chiếu với AutoCAD, các menu grip của nó cũng vậy.

## Questions

### Lệnh RAY trong CAD là gì?

Một đường dựng hình có điểm đầu: nó bắt đầu tại một điểm và chạy mãi theo một hướng. Dùng nó làm đường tham chiếu để vẽ theo, rồi cắt nó thành đoạn thẳng hoặc xóa đi.

### Lệnh RAY có lệnh tắt không?

Không: AutoCAD không cho RAY lệnh tắt nào, nên hãy gõ đầy đủ `RAY`. Lệnh nằm trong phần mở rộng của nhóm Vẽ trên thanh Ribbon, và ở đây trong các công cụ của nhóm Vẽ, cạnh Đường dựng hình (Construction Line).

### Cách làm tia dừng tại một đường?

Cắt nó: chạy <Command id="TRIM" /> và chọn phần nằm quá đường đó. Phần còn lại từ điểm đầu đến đường đó là một đối tượng đoạn thẳng.

### Tia và đoạn thẳng khác nhau thế nào?

Đoạn thẳng có hai đầu; tia có một đầu, điểm đầu của nó, và chạy tiếp không có điểm cuối. Trong file DXF, tia được lưu dưới dạng RAY, và mở ra cũng là RAY.
