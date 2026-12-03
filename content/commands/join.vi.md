---
title: "Lệnh JOIN (nối đối tượng) trong AutoCAD"
metaTitle: "Lệnh JOIN (J) nối đối tượng trong CAD"
description: "Lệnh JOIN (J): các đoạn thẳng và cung nối tiếp thành một đa tuyến, đoạn thẳng thẳng hàng thành một, cung thành đường tròn. Dùng thử miễn phí trên trình duyệt."
figure: "Ba đoạn thẳng được nối thành một đa tuyến, rồi một lần chọn của OFFSET đi theo toàn bộ đa tuyến đó."
sourceHash: "c4f26ede4174"
---

Lệnh JOIN tạo một đối tượng từ nhiều đối tượng. Chọn chúng, bao nhiêu tùy ý, rồi nhấn Enter: các đoạn thẳng và cung tròn nối đầu với đầu trở thành một đa tuyến, được nối vào đa tuyến có trong số đó nếu có; các đoạn thẳng nằm trên cùng một đường thẳng trở thành một đoạn thẳng, dù có khe hở; các cung của cùng một đường tròn trở thành một cung, và khi chúng khép kín, JOIN hỏi có chuyển thành đường tròn hay không, mặc định là <Keyword id="Yes" />, hoặc giữ là cung với <Keyword id="No" />. Các cung elip của cùng một elip trở thành một cung, và một spline hoặc một cung elip nằm giữa các đường cong nối tiếp nhau tạo thành một spline. Sau đó lệnh cho biết nó đã tạo gì, và đã bỏ qua bao nhiêu đối tượng. Một đa tuyến chỉ nối ở hai đầu, và một đa tuyến kín không nối được gì. Việc nối là một bước hoàn tác.

## Options

### cLose

Khi đối tượng gốc là một cung elip, được chọn riêng: khép kín thành elip đầy đủ.

## Missing

Bước riêng của AutoCAD khi đối tượng gốc là một đoạn thẳng, cung tròn hoặc đa tuyến được chọn riêng (`Select lines to join to source:`): ở đây nó không nối gì. Một đối tượng kín được chọn riêng, mà AutoCAD hỏi lại. Đường xoắn ốc, đối tượng trên mặt phẳng nghiêng hoặc lộn ngược, và các đoạn thẳng không nằm trên một mặt phẳng, mà AutoCAD nối thành đa tuyến 3D hoặc ép phẳng thành đa tuyến.

## Questions

### Lệnh tắt của JOIN trong CAD là gì?

`J`, rồi Enter hoặc Space. Tên đầy đủ cũng dùng được, và `_JOIN` trong AutoCAD ở mọi ngôn ngữ.

### Cách nối các đoạn thẳng thành đa tuyến trong CAD?

Chạy JOIN, chọn các đoạn thẳng, có thể bằng cửa sổ, rồi nhấn Enter: những đoạn nối đầu với đầu trở thành một đa tuyến.

### Vì sao lệnh JOIN không nối được?

Các đối tượng phải gặp nhau chính xác, đầu với đầu và trên cùng một mặt phẳng: một khe hở hoặc một chỗ cắt nhau khiến chúng bị bỏ qua, và JOIN cho biết đã loại bao nhiêu đối tượng. Chỉ các đoạn thẳng thẳng hàng, các cung của cùng một đường tròn và các cung của cùng một elip mới được nối qua khe hở. Một đa tuyến kín không nối được gì.

### Cách nối các cung tròn thành đường tròn?

Chọn các cung của cùng một đường tròn phủ kín cả vòng, rồi nhấn Enter: JOIN hỏi có chuyển chúng thành đường tròn hay không, và <Keyword id="Yes" />, giá trị mặc định, sẽ chuyển.
