---
title: "Lệnh MIRROR (đối xứng) trong AutoCAD"
metaTitle: "Lệnh MIRROR (MI) lấy đối xứng trong CAD"
description: "Lệnh MIRROR (MI) theo từng dòng nhắc: chọn đối tượng, hai điểm của trục đối xứng, rồi giữ hay xóa đối tượng gốc. Chữ vẫn đọc xuôi. Dùng thử miễn phí."
figure: "Một đường bao kín được lấy đối xứng qua một trục đứng, đối tượng gốc được giữ lại."
sourceHash: "fd4b7540311a"
---

Lệnh MIRROR lấy đối xứng các đối tượng bạn chọn qua một đường thẳng: chọn chúng, cho điểm thứ nhất và điểm thứ hai của trục đối xứng, rồi cho biết có xóa các đối tượng gốc hay không. Hình đối xứng là một bản sao, và với mặc định, No, các đối tượng gốc vẫn còn, đó là cách vẽ một chi tiết đối xứng theo từng nửa. Hai điểm được lấy trên mặt phẳng của UCS, nên một trục đối xứng vẽ khi bật chế độ trực giao sẽ lấy đối xứng thẳng ngang hoặc thẳng đứng. Như trong AutoCAD với MIRRTEXT bằng 0, giá trị mặc định, chữ trong hình đối xứng vẫn đọc từ trái sang phải, và mặt cắt giữ góc của mẫu. Lần chạy là một bước hoàn tác.

## Options

### Yes

Xóa các đối tượng gốc, chỉ còn lại hình đối xứng: lật tại chỗ.

### No

Mặc định: giữ các đối tượng gốc bên cạnh hình đối xứng của chúng.

## Missing

MIRRTEXT và MIRRHATCH luôn bằng 0: chữ không bao giờ bị lấy đối xứng thành viết ngược, và mẫu mặt cắt không bao giờ bị lật. Chữ bên trong một tham chiếu khối được lấy đối xứng sẽ xoay lại để đọc xuôi như một chữ rời, trong khi AutoCAD lấy đối xứng nó cùng với khối. Một elip được lấy đối xứng giữ nguyên pháp tuyến, nên Start angle và End angle của nó đọc khác với của AutoCAD cho cùng một đường cong. Khi hình đối xứng đi theo con trỏ, nó mang màu của từng đối tượng, nhưng không mang kiểu đường hay độ dày nét.

## Questions

### Lệnh tắt của MIRROR trong CAD là gì?

`MI`, rồi Enter hoặc Space. Tên đầy đủ cũng dùng được, và `_MIRROR` trong AutoCAD ở mọi ngôn ngữ.

### Cách lấy đối xứng mà chữ không bị ngược?

Không cần làm gì: như trong AutoCAD với MIRRTEXT bằng 0, chữ được lấy đối xứng vẫn đọc bình thường, đặt tại chỗ hình đối xứng của khung chữ rơi vào.

### Cách lấy đối xứng và xóa đối tượng gốc?

Trả lời <Keyword id="Yes" /> khi MIRROR hỏi có xóa các đối tượng gốc hay không.

### Cách lấy đối xứng theo phương ngang hoặc phương đứng?

Bật chế độ trực giao (F8) và cho hai điểm của trục đối xứng dọc theo trục cần lấy đối xứng qua: một trục đứng lật trái sang phải, một trục ngang lật trên xuống dưới.
