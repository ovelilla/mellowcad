---
title: "Lệnh UNDO (hoàn tác) trong AutoCAD"
metaTitle: "Lệnh UNDO trong CAD: Mark, Back, U và Ctrl+Z"
description: "Lệnh UNDO hoàn tác trong CAD: lùi một số bước, Mark và Back, BEgin và End, Control, và khác gì U và Ctrl+Z. Dùng thử miễn phí trên trình duyệt."
before: "Một tấm có hai lỗ và một đoạn thẳng cắt ngang, được vẽ bằng bốn lệnh: RECTANG, CIRCLE hai lần và LINE."
figure: "UNDO 2: hai lệnh cuối cùng được hoàn tác, đoạn thẳng và lỗ thứ hai, và tấm còn giữ lỗ thứ nhất."
sourceHash: "4be486fddde0"
---

Lệnh UNDO (hoàn tác) lấy lại các lệnh đã chạy. Một bước là cả một lệnh: mọi thứ một lần LINE đã vẽ mất đi cùng lúc, dù có bao nhiêu đoạn, và những gì một lệnh đã đặt, như LTSCALE, cũng vậy. UNDO ghi thiết lập hiện tại của nó, rồi hỏi số thao tác cần hoàn tác hoặc một lựa chọn; Enter hoàn tác một bước. Lệnh ghi tên các lệnh đã hoàn tác trên một dòng, `CIRCLE LINE`, và báo <Message id="everythingUndone" /> khi hết; sau đó là <Message id="nothingToUndo" />. Một lệnh không thay đổi gì, như ID hoặc LIST, cũng là một bước, và những gì ZOOM và PAN đã làm với vùng nhìn cũng vậy.

<Command id="U" /> là dạng ngắn: lùi một bước, không hỏi gì. Ctrl+Z ở dòng nhắc Command chạy U; bên trong một lệnh, nó là lựa chọn Undo của chính lệnh đó, như macro của AutoCAD gõ nó: LINE hoàn tác đoạn cuối cùng và tiếp tục. <Command id="REDO" />, chạy ngay sau đó, đặt lại những gì lần U hoặc UNDO cuối cùng đã lấy đi.

## Options

### Auto

Hỏi <Keyword id="ON" /> hoặc <Keyword id="OFF" />, đề xuất thiết lập hiện tại, mà dòng thiết lập sau đó hiển thị. Trong AutoCAD, nó gộp các lệnh mà một mục menu chạy thành một bước; ở đây không có menu nào chạy nhiều hơn một lệnh, nên nó không gộp gì cả.

### Control

Hỏi giữ lại bao nhiêu khả năng hoàn tác, mặc định là <Keyword id="All" />. <Keyword id="None" /> bỏ mọi bước đã lưu và tắt hoàn tác: khi đó U báo <Message id="uDisabled" />, và UNDO hỏi Control ngay. <Keyword id="One" /> chỉ giữ bước cuối cùng, và khi đó UNDO hỏi 1 hoặc Control. All bật lại hoàn tác đầy đủ. <Keyword id="Combine" /> cho biết các lần ZOOM và PAN liên tiếp có là một bước không, và <Keyword id="Layer" /> cho biết các thao tác liên tiếp trong Trình quản lý thuộc tính lớp có là một bước không, cả hai mặc định là Yes. Các thiết lập thuộc về bản vẽ, và không được lưu cùng bản vẽ: một bản vẽ mới hoặc vừa mở bắt đầu với All, Combine Yes và Layer Yes.

### BEgin

Bắt đầu một nhóm: các lệnh chạy cho đến <Keyword id="End" /> tạo thành một bước, mà U hoàn tác toàn bộ và gọi tên là `GROUP`. Khi một nhóm đang mở, U, một con số và Back dừng ở điểm bắt đầu của nhóm. BEgin khi đang có nhóm mở sẽ đóng nhóm đó trước.

### End

Đóng nhóm mà BEgin đã mở.

### Mark

Đặt một dấu giữa các bước. Back, U và một con số dừng lại ở đó, với <Message id="markEncountered" />.

### Back

Hoàn tác mọi bước đến dấu gần nhất, và cả dấu đó. Khi không có dấu, lệnh hỏi có hoàn tác tất cả không, mặc định là Yes.

## Missing

Auto không gộp gì cả, vì ở đây không có menu nào chạy nhiều hơn một lệnh. Combine và Layer chỉ được giữ trong phiên làm việc của trình duyệt, trong khi AutoCAD giữ chúng từ phiên này sang phiên sau. Ctrl+Shift+Z cũng làm lại, không báo gì, dù AutoCAD không gán gì cho tổ hợp này.

## Questions

### Lệnh tắt của UNDO trong CAD là gì?

Ctrl+Z, hoặc `U` rồi Enter: lùi một bước. UNDO không có lệnh tắt; gõ đầy đủ để lùi nhiều bước hoặc dùng các lựa chọn của nó, hoặc `_UNDO` trong AutoCAD ở mọi ngôn ngữ.

### Lệnh U và UNDO khác nhau thế nào?

<Command id="U" /> hoàn tác lệnh cuối cùng và không hỏi gì. UNDO hỏi lùi bao nhiêu bước, và có Mark và Back để quay về một điểm bạn đã đánh dấu, BEgin và End để gộp nhiều lệnh thành một bước, và Control để giới hạn hoặc tắt hoàn tác.

### Cách hoàn tác nhiều lệnh cùng lúc?

Gõ `UNDO` và số lệnh, chẳng hạn `5`. Hoặc chọn <Keyword id="Mark" /> trước một loạt thao tác có thể muốn bỏ, và <Keyword id="Back" /> để quay về đó.

### Vì sao lệnh UNDO bị lỗi, không hoàn tác được?

Hoàn tác đã bị tắt bằng Control <Keyword id="None" />: U báo như vậy, và UNDO hỏi Control. Trả lời <Keyword id="All" /> để bật lại. Các bước trước đó đã mất.

### Cách làm lại thao tác vừa hoàn tác?

<Command id="REDO" /> ngay sau U hoặc UNDO đặt lại toàn bộ những gì đã lấy đi. Ctrl+Y làm lại từng bước một.
