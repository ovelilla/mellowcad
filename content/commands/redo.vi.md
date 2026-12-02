---
title: "Lệnh REDO (làm lại) trong AutoCAD"
metaTitle: "Lệnh REDO trong CAD: làm lại, Ctrl+Y, MREDO"
description: "Lệnh REDO trong AutoCAD lấy lại những gì lệnh U hoặc UNDO vừa hoàn tác, ngay sau đó; MREDO và Ctrl+Y làm lại từng bước. Dùng thử miễn phí trên trình duyệt."
figure: "Một lỗ vẽ trên một tấm, được hoàn tác bằng U và lấy lại bằng REDO."
sourceHash: "6017450979c2"
---

Lệnh REDO đảo ngược lệnh <Command id="U" /> hoặc <Command id="UNDO" /> vừa chạy: những gì đã bị hoàn tác được vẽ lại, toàn bộ, nên sau một lần UNDO năm lệnh, REDO lấy lại cả năm. Lệnh ghi tên các lệnh trong lúc làm, rồi báo <Message id="everythingRedone" /> khi không còn gì để làm lại. Lệnh không hỏi gì và không có lựa chọn.

Lệnh chỉ hoạt động ngay sau lần hoàn tác. Ở mọi chỗ khác, lệnh báo <Message id="redoMustFollowUndo" />, và khi đã có một lệnh khác chạy, kể cả một lệnh không thay đổi gì như LIST hoặc ZOOM, lệnh báo <Message id="nothingToRedo" />. Khi hoàn tác bị tắt bằng Control None của UNDO, REDO báo rằng nó bị vô hiệu hóa.

<Command id="MREDO" /> làm lại từng bước: lệnh hỏi số thao tác, hoặc <Keyword command="MREDO" id="All" /> hoặc <Keyword command="MREDO" id="Last" />, và làm lại ngần ấy bước mà các lần hoàn tác đã lấy đi, dù U, UNDO và REDO đã chạy gì từ đó; Last là toàn bộ lần hoàn tác sau cùng, một lần (<Message id="alreadyRedone" />). Ctrl+Y và mục Làm lại của menu chuột phải chạy MREDO với 1, hủy lệnh đang chạy.

## Missing

Ctrl+Shift+Z cũng làm lại, không báo gì, dù AutoCAD không gán gì cho tổ hợp phím này.

## Questions

### Lệnh tắt của REDO trong CAD là gì?

Ctrl+Y, làm lại một bước (MREDO 1). Bản thân REDO không có lệnh tắt: gõ `REDO`, hoặc `_REDO` trong AutoCAD ở bất kỳ ngôn ngữ nào.

### Vì sao lệnh REDO không dùng được?

REDO chỉ đảo ngược lệnh U hoặc UNDO ngay trước nó. Sau bất kỳ lệnh nào khác, không còn gì để làm lại, kể cả khi lệnh đó không thay đổi gì: hãy hoàn tác, rồi làm lại ngay.

### Lệnh REDO và MREDO khác nhau thế nào?

REDO lấy lại toàn bộ lần hoàn tác sau cùng, và chỉ ngay sau nó. <Command id="MREDO" /> làm lại một số bước đã bị lấy đi, từng bước một, hoặc tất cả, và vẫn hoạt động sau một lần REDO.

### Cách lặp lại lệnh vừa dùng trong CAD?

Nhấn Enter hoặc Space ở dòng nhắc Command: lệnh vừa dùng chạy lại. REDO không lặp lại lệnh; nó đảo ngược một lần hoàn tác.
