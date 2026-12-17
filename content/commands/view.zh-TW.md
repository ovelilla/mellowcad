---
title: "AutoCAD VIEW（視圖管理員）指令"
metaTitle: "CAD 具名視圖、等角視圖與上視圖：VIEW 指令"
description: "AutoCAD VIEW（V、-VIEW）如何儲存與還原具名視圖，如何切換到正投影視圖與等角視圖，以及各自所設定的 UCS。可以在瀏覽器中免費試用。"
figure: "在平面視圖中繪製的階梯狀塊體：-VIEW 與「西南等角」後，從西南上方以「隱藏」視覺型式檢視。"
sourceHash: "6fdc0c0810f8"
---

VIEW 將視圖轉到 AutoCAD 的十個預設視圖之一：六個正投影視圖，正對模型的一面；以及四個等角視圖，從一個角向下看。它也能以名稱保留您自己的視圖，供日後返回。圖面中沒有任何東西移動。VIEW 會執行指令行形式的 <Command id="-VIEW" />：其第一個提示列出 <Keyword id="?" />、<Keyword id="Delete" />、<Keyword id="Orthographic" />、<Keyword id="Restore" />、<Keyword id="Save" />、<Keyword id="sEttings" /> 與 <Keyword id="Window" />；它也直接接受預設視圖的名稱，就像 AutoCAD 的功能表所回答的：<Command id="-VIEW" />，再輸入 <Keyword id="SWiso" />。每個預設視圖都會將整個圖面放入畫面，並顯示 <Message id="regeneratingModel" />。

圖面左上角的視圖控制列出同樣的十個視圖並執行 <Command id="-VIEW" />，ViewCube 的面與角也會轉到這些視圖，但 UCS 保持不變。每次 VIEW 都是一個退回步驟，因此 <Command id="U" /> 會退回視圖及其設定的 UCS，也會退回視圖的儲存或刪除。具名視圖會儲存在圖面中，在 DXF 中則儲存在視圖表中。在其他指令中加上單引號輸入時，可以儲存與列出視圖，並還原檢視方向相同的視圖；需要轉動視圖時，會拒絕並顯示 <Message id="requiresRegen" />。MellowCAD 的 3D 只有實體，而且仍不完整。

## Options

### ?

依名稱列出已儲存的視圖：按 Enter 會列出全部，或輸入名稱與萬用字元（`*`、`?`），以逗號分隔。每個視圖都附有表示模型空間的 `M`，沒有相符的視圖時顯示 <Message id="noMatchingViews" />。

### Delete

刪除您指定的視圖：輸入名稱與萬用字元，以逗號分隔，不區分大小寫。不會顯示任何訊息，沒有相符的視圖時則顯示 <Message id="noMatchingViewNames" />；按 Enter 不會刪除任何視圖。

### Orthographic

詢問要看哪一面，預設為 <Keyword id="Top" />，因此在該處按 Enter 會得到平面視圖：<Keyword id="Top" />、<Keyword id="Bottom" />、<Keyword id="Front" />、<Keyword id="BAck" />、<Keyword id="Left" /> 或 <Keyword id="Right" />。每個視圖都是正立的：「上」顯示 X 向右、Y 向上，「前」顯示 X 向右、Z 向上，從下方看的「下」則 X 向左。在第一個提示輸入時，各面不必經過此選項即可使用。

每個面也會將 UCS 轉為面向您，從世界的軸出發（無論原本的 UCS 為何），原點位於 `0,0,0`，與 <Command id="UCS" /> 的正投影選項相同：選擇「前」之後，其 XY 平面就是前面，因此繪製的物件平貼於螢幕，UCS 命名為 `*FRONT*`。選擇「上」之後，UCS 為世界的軸，命名為 `*TOP*`。

### Restore

依名稱還原已儲存的視圖，不區分大小寫：還原其檢視方向、扭轉角度、中心，以及高度與寬度，並配合目前的視窗大小。同時還原與其一起儲存的 UCS 與視覺型式，但 3D 視覺型式不會改變目前的「2D 線架構」。未儲存的名稱會被拒絕並再次詢問，萬用字元則顯示 <Message id="invalidViewName" />。

### Save

將螢幕上的視圖連同 UCS 與視覺型式以名稱儲存，並顯示 <Message id="viewUcsSaved" />。名稱已儲存時，會詢問是否取代，預設為不取代。名稱含有萬用字元、`<`、`>` 或引號時，顯示 <Message id="invalidViewName" /> 並再次詢問；按 Enter 不會儲存任何視圖。

### sEttings

與 AutoCAD 一樣列出，但這裡尚未提供：顯示 <Message id="invalidOptionKeyword" />。

### Window

以名稱儲存視圖中的一個視窗範圍，但不顯示它：輸入名稱，再指定兩個對角點。視窗視圖不保留 UCS，並且會直接取代同名的視圖而不詢問。在角點按 Enter 或回答錯誤時，會顯示 <Message id="invalidWindowSpecification" />，並重新開始指定視窗。

### SWiso

西南等角：從前方偏左的角向下看，看到前面、左面與頂面。UCS 保持不變。這是範例中的視圖。

### SEiso

東南等角：從前方偏右的角向下看，看到前面、右面與頂面。UCS 保持不變。

### NEiso

東北等角：從後方偏右的角向下看，看到後面、右面與頂面。UCS 保持不變。

### NWiso

西北等角：從後方偏左的角向下看，看到後面、左面與頂面。UCS 保持不變。

## Missing

<Keyword id="sEttings" />：視圖的背景、分類、圖層快照、即時剖面、另外設定的視覺型式，以及視圖是否保留 UCS（這裡一律保留）。「視圖管理員」：AutoCAD 中 VIEW 所開啟的對話方塊。透視視圖。沒有繪製任何物件時，預設視圖保持目前的縮放，AutoCAD 則會將圖面範圍放入畫面。UCSORTHO 與 UCSBASE 變數：正投影視圖一律從世界的軸對齊 UCS。<Command id="UCS" /> 的 <Keyword command="UCS" id="Previous" /> 清單中的已對齊 UCS。

## Questions

### CAD 如何儲存視圖？

輸入 <Command id="-VIEW" />，再輸入 <Keyword id="Save" /> 與名稱：螢幕上的視圖會連同其 UCS 一起保留。<Command id="-VIEW" />、<Keyword id="Restore" /> 與該名稱可以將它還原。<Keyword id="Window" /> 則改為儲存以兩個角點指定的視圖視窗範圍。

### CAD 如何切換到等角視圖？

輸入 <Command id="-VIEW" />，再輸入 <Keyword id="SWiso" /> 得到西南等角；<Keyword id="SEiso" />、<Keyword id="NEiso" /> 與 <Keyword id="NWiso" /> 則是其他三個角。或在左上角的視圖控制中選擇「西南等角」，或按一下 ViewCube 頂部的角。<Command id="VSCURRENT" /> 搭配 <Keyword command="VSCURRENT" id="Hidden" /> 會隱藏後方的邊。

### 上視圖的指令是什麼？

<Command id="-VIEW" />，再輸入 <Keyword id="Top" />，同時也會將 UCS 設為世界的軸。<Command id="PLAN" /> 則是俯視目前的 UCS，並保持 UCS 不變。

### 為什麼切換到前視圖後 UCS 改變了？

正投影視圖會將 UCS 轉為面向您，讓繪製的物件位於螢幕上；已儲存的視圖則會還原與其一起儲存的 UCS。<Command id="UCS" /> 加上 Enter 會回到世界；<Command id="U" /> 會同時退回視圖及其 UCS。

### 「視圖管理員」在哪裡？

VIEW 在指令行執行 <Command id="-VIEW" />：沒有「視圖管理員」，但具名視圖都在：<Keyword id="Save" />、<Keyword id="Restore" />、<Keyword id="Window" />、<Keyword id="Delete" />，以及用來列出視圖的 <Keyword id="?" />。
