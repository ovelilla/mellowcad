---
title: "Lệnh ARRAYPATH (dãy theo đường dẫn) trong AutoCAD"
metaTitle: "Lệnh ARRAYPATH: sao chép dãy theo đường cong"
description: "Lệnh ARRAYPATH trong AutoCAD theo từng dòng nhắc: đường dẫn, Measure hoặc Divide, số phần tử và cách căn hướng. Dùng thử miễn phí ngay trên trình duyệt."
figure: "Một hình vuông nhỏ ở đầu một cung tròn, sao chép dãy dọc theo cung: Divide, 7 phần tử, mỗi phần tử xoay theo cung."
sourceHash: "d0d77418d682"
---

ARRAYPATH sao chép một nhóm đối tượng đã chọn dọc theo một đường dẫn, đoạn thẳng, cung tròn, đường tròn hoặc đa tuyến, thành một đối tượng dãy. Lệnh hỏi các đối tượng, cho biết loại dãy và dãy có liên kết hay không, hỏi đường dẫn và hiện dãy ngay lập tức: các phần tử cách nhau một lần rưỡi kích thước của nhóm đã chọn, nhiều nhất có thể trên đường dẫn, mỗi phần tử xoay theo hướng của đường dẫn. Một đường dẫn hở chạy từ đầu gần chỗ bạn chọn hơn, đường tròn chạy ngược chiều kim đồng hồ từ góc 0 của nó. Sau đó một dòng nhắc hiệu chỉnh dãy trực tiếp cho đến khi Enter tạo dãy, qua các lựa chọn hoặc grip của bản xem trước, như trong AutoCAD. Các đối tượng đã chọn nằm yên tại chỗ, làm phần tử đầu tiên.

## Options

### ASsociative

<Keyword id="Yes" />, mặc định, tạo một đối tượng dãy, mà grip và bảng Thuộc tính có thể thay đổi sau này; <Keyword id="No" /> tạo các bản sao riêng bên cạnh các đối tượng đã chọn. Câu trả lời được giữ trong suốt phiên làm việc, cả cho ARRAYRECT và ARRAYPOLAR.

### Method

<Keyword id="Measure" />, mặc định, đặt các phần tử cách nhau một khoảng, nhiều nhất có thể; <Keyword id="Divide" /> chia đều một số phần tử trên toàn bộ đường dẫn, mỗi đầu của đường dẫn hở có một phần tử.

### Items

Với Divide, số phần tử. Với Measure, khoảng cách giữa chúng, rồi số lượng, tối đa là số phần tử vừa trên đường dẫn, lệnh có cho biết số đó; <Keyword id="Fill entire path" /> lấy tất cả.

### Align items

<Keyword id="Yes" />, mặc định, xoay mỗi phần tử theo hướng của đường dẫn tính từ điểm đầu; <Keyword id="No" /> chỉ di chuyển phần tử dọc theo nó.

### eXit

Tạo dãy và kết thúc lệnh, như Enter.

## Missing

Dãy không đi theo đường dẫn của nó: sửa đường dẫn sau này thì dãy vẫn giữ đường dẫn lúc tạo. Spline, elip và đa tuyến 3D chưa thể làm đường dẫn, đường dẫn nằm ngoài mặt phẳng của UCS cũng vậy. Base point, Tangent direction, Rows, Levels, Z direction và Expression chưa có, chọn nhóm tại dòng nhắc đường dẫn cũng chưa có, và grip của dãy không có menu.

## Questions

### Cách sao chép dãy theo đường cong trong CAD?

Gõ `ARRAYPATH`, chọn các đối tượng, nhấn Enter và chọn đường dẫn gần đầu muốn bắt đầu; hoặc gõ `AR` cho <Command id="ARRAY" /> và chọn <Keyword command="ARRAY" id="PAth" /> sau khi chọn đối tượng. Rồi đặt khoảng cách hoặc số phần tử, và nhấn Enter để tạo dãy.

### Vì sao dãy không đi theo đường dẫn?

Ở đây một dãy giữ đường dẫn như lúc dãy được tạo: di chuyển hoặc kéo giãn đường dẫn sau đó thì dãy vẫn giữ nguyên, trong khi dãy theo đường dẫn có liên kết của AutoCAD sẽ đi theo nó. Xóa đường dẫn cũng không làm mất dãy. Nếu các phần tử không xoay theo đường dẫn, chọn <Keyword id="Align items" /> và trả lời <Keyword id="Yes" />.

### Làm sao đổi hướng của dãy theo đường dẫn?

Chọn đường dẫn gần đầu kia của nó: một đường dẫn hở chạy từ đầu gần chỗ chọn hơn. Đường tròn luôn chạy ngược chiều kim đồng hồ từ góc 0 của nó.

### Làm sao chia đều phần tử trên toàn bộ đường dẫn?

Chọn <Keyword id="Method" />, rồi <Keyword id="Divide" />, rồi <Keyword id="Items" /> và gõ số lượng: các phần tử được chia đều, phần tử đầu và cuối nằm ở hai đầu của đường dẫn hở.
