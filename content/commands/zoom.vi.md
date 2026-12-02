---
title: "Lệnh ZOOM (thu phóng) trong AutoCAD"
metaTitle: "Lệnh ZOOM (Z) phóng to, thu nhỏ trong CAD"
description: "Lệnh ZOOM (Z) phóng to, thu nhỏ: Extents, Window, Previous, Scale nX, Object, All, con lăn chuột, thu phóng trong lệnh khác. Dùng thử miễn phí trên trình duyệt."
figure: "Một tấm có một lỗ nhỏ gần góc: ZOOM Extents, rồi một cửa sổ quanh lỗ, khi đó lỗ lấp đầy vùng nhìn."
sourceHash: "cd72af4956e4"
---

Lệnh ZOOM (thu phóng) làm vùng nhìn lớn hơn hoặc nhỏ hơn; không có gì trong bản vẽ di chuyển hay đổi kích thước. Dòng nhắc đầu tiên nhận một góc, để bắt đầu một cửa sổ, một hệ số tỷ lệ, hoặc một lựa chọn. Khi nhập với dấu nháy đơn, `'ZOOM` hoặc `'Z`, lệnh hoạt động bên trong một lệnh khác, và lệnh đó tiếp tục sau đó. Con lăn chuột phóng to và thu nhỏ quanh con trỏ, và nhấp đúp nút con lăn là ZOOM Extents. Mỗi lần ZOOM là một bước hoàn tác, các lần liên tiếp là một bước duy nhất, nên <Command id="U" /> cũng lấy lại vùng nhìn.

## Options

### All

Bao trọn mọi thứ đã vẽ, như <Keyword id="Extents" />.

### Extents

Bao trọn mọi thứ đã vẽ, lớn nhất mà cửa sổ cho phép. Khi chưa vẽ gì, lệnh báo <Message id="regeneratingModel" />, và khi gõ bên trong một lệnh khác thì lệnh từ chối với <Message id="requiresRegen" />, như trong AutoCAD.

### Previous

Trở về vùng nhìn trước đó, tối đa 20 vùng nhìn. Khi không còn: <Message id="noPreviousView" />.

### Scale

Một hệ số: `2X` phóng to gấp đôi so với vùng nhìn hiện tại, `0.5X` thu nhỏ một nửa, và `2` không có X là gấp đôi tỷ lệ của vùng nhìn ZOOM All. `nXP`, hệ số của không gian giấy, được hiểu là `nX`: ở đây chỉ có không gian mô hình. Một hệ số gõ ở dòng nhắc đầu tiên cũng làm như vậy mà không cần chọn lựa chọn này.

### Window

Hai góc, chọn bằng chuột hoặc kéo, bao trọn hình chữ nhật đó. Một góc chọn ở dòng nhắc đầu tiên cũng làm như vậy.

### Object

Bao trọn các đối tượng bạn chọn, hoặc các đối tượng đã chọn trước khi chạy ZOOM.

## Missing

Realtime: Enter ở dòng nhắc đầu tiên kết thúc ZOOM, trong khi AutoCAD bắt đầu thu phóng bằng chuột; ở đây con lăn làm việc đó. Dynamic, Center và các lựa chọn ẩn Left và Vmax.

## Questions

### Lệnh tắt của ZOOM trong CAD là gì?

`Z`, rồi Enter hoặc Space. Tên đầy đủ cũng dùng được, và `_ZOOM` trong AutoCAD ở mọi ngôn ngữ. `Z` rồi `E` là ZOOM Extents.

### Cách thu phóng để thấy toàn bộ bản vẽ?

<Keyword id="Extents" />: gõ `Z`, Enter, `E`, Enter. Hoặc nhấp đúp nút con lăn chuột.

### ZOOM XP trong AutoCAD nghĩa là gì?

`nXP` thu phóng một khung nhìn trong layout theo tỷ lệ so với không gian giấy: `1/50XP` hiện mô hình ở tỷ lệ 1:50 trên tờ giấy. MellowCAD không có layout, nên `XP` được hiểu là `X`.

### Cách phóng to vào một đối tượng trong CAD?

Chọn <Keyword id="Object" /> rồi chọn đối tượng, hoặc chọn nó trước rồi chạy ZOOM Object: vùng nhìn bao trọn nó.

### Cách quay lại vùng nhìn trước đó?

<Keyword id="Previous" />, lặp lại nhiều lần để về các vùng nhìn trước nữa, tối đa 20.
