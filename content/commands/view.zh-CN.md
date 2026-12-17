---
title: "AutoCAD VIEW（视图管理器）命令"
metaTitle: "CAD 命名视图保存与等轴测、俯视图切换（VIEW）"
description: "AutoCAD VIEW（快捷键 V、-VIEW）怎么保存和恢复命名视图，怎么切换到正交视图和等轴测视图，以及各自设置的 UCS。在线免费试用。"
figure: "以平面方式画出的阶梯块：执行 -VIEW 和 SW Isometric 后，以“隐藏”视觉样式从西南上方观察。"
sourceHash: "6fdc0c0810f8"
---

VIEW（视图管理器）命令将视图转到 AutoCAD 的十个预设视图之一：六个正交视图，正对模型的某一面；四个等轴测视图，从某个角向下看。它还可以按名称保存自己的视图，以便以后返回。图形中的对象都不移动。VIEW 执行命令行形式 <Command id="-VIEW" />：其第一个提示列出 <Keyword id="?" />、<Keyword id="Delete" />、<Keyword id="Orthographic" />、<Keyword id="Restore" />、<Keyword id="Save" />、<Keyword id="sEttings" /> 和 <Keyword id="Window" />；它也直接接受预设视图名，与 AutoCAD 的菜单所回答的一样：<Command id="-VIEW" />，然后 <Keyword id="SWiso" />。每个预设视图都会缩放到整个图形，并显示 <Message id="regeneratingModel" />。

图形左上角的视图控件列出同样的十个视图并执行 <Command id="-VIEW" />；ViewCube 的面和角也会转到这些视图，但保持 UCS 不变。每次 VIEW 是一个放弃步骤，因此 <Command id="U" /> 可以放弃视图及其设置的 UCS，也可以放弃视图的保存或删除。命名视图保存在图形中，在 DXF 文件中保存在视图表中。在其他命令中加撇号输入时，可以保存和列出视图，并恢复观察方向相同的视图；需要转动视图时会拒绝并显示 <Message id="requiresRegen" />。MellowCAD 的三维只有实体，并且仍不完整。

## Options

### ?

按名称列出已保存的视图：按 Enter 键列出全部，或输入名称和通配符（`*`、`?`），用逗号分隔。每个视图后带有表示模型空间的 `M`；没有匹配项时显示 <Message id="noMatchingViews" />。

### Delete

删除指定的视图：输入名称和通配符，用逗号分隔，不区分大小写。不显示任何信息，没有匹配项时显示 <Message id="noMatchingViewNames" />；按 Enter 键不删除任何视图。

### Orthographic

询问要看哪一面，默认为 <Keyword id="Top" />，因此在此处按 Enter 键得到平面视图：<Keyword id="Top" />、<Keyword id="Bottom" />、<Keyword id="Front" />、<Keyword id="BAck" />、<Keyword id="Left" /> 或 <Keyword id="Right" />。每个视图都是正立的：俯视 X 向右、Y 向上，前视 X 向右、Z 向上，仰视从下方看，X 向左。在第一个提示下直接输入各面，不选择该选项也可以。

每个正交视图还会将 UCS 转为正对观察者，无论原来的 UCS 如何，都从世界坐标系的轴出发，原点位于 `0,0,0`，与 <Command id="UCS" /> 的正交选项相同：前视之后，其 XY 平面为前面，因此绘制的对象平贴屏幕，UCS 命名为 `*FRONT*`。俯视之后，UCS 具有世界坐标系的轴，命名为 `*TOP*`。

### Restore

按名称恢复已保存的视图，不区分大小写：恢复其观察方向、扭曲角度、中心以及高度和宽度，并适应当前窗口的大小。同时恢复与其一起保存的 UCS 和视觉样式，但三维视觉样式不会改变当前的“二维线框”。未保存的名称会被拒绝并再次询问，通配符显示 <Message id="invalidViewName" />。

### Save

将屏幕上的视图连同 UCS 和视觉样式按名称保存，并显示 <Message id="viewUcsSaved" />。名称已保存时询问是否替换，默认为不替换。名称中含有通配符、`<`、`>` 或引号时显示 <Message id="invalidViewName" /> 并再次询问；按 Enter 键不保存任何视图。

### sEttings

与 AutoCAD 一样列出，但这里尚不具备：显示 <Message id="invalidOptionKeyword" />。

### Window

按名称保存视图中的一个窗口区域，但不显示它：输入名称，然后指定两个对角点。窗口视图不保存 UCS，并且不经询问即替换同名视图。在指定角点时按 Enter 键或输入错误，会显示 <Message id="invalidWindowSpecification" />，并重新开始指定窗口。

### SWiso

西南等轴测：从前方偏左的角向下看，可以看到前面、左侧面和顶面。UCS 保持不变。这是演示中的视图。

### SEiso

东南等轴测：从前方偏右的角向下看，可以看到前面、右侧面和顶面。UCS 保持不变。

### NEiso

东北等轴测：从后方偏右的角向下看，可以看到后面、右侧面和顶面。UCS 保持不变。

### NWiso

西北等轴测：从后方偏左的角向下看，可以看到后面、左侧面和顶面。UCS 保持不变。

## Missing

没有 <Keyword id="sEttings" /> 的各项设置：视图的背景、分类、图层快照、活动截面、单独设置的视觉样式，以及视图是否保存 UCS（这里总是保存）。没有视图管理器（AutoCAD 中 VIEW 打开它）。没有透视视图。没有绘制任何对象时，预设视图保持当前缩放，而 AutoCAD 会缩放到图形界限。没有 UCSORTHO 和 UCSBASE 变量：正交视图总是从世界坐标系的轴出发对齐 UCS。对齐后的 UCS 不在 <Command id="UCS" /> 的 <Keyword command="UCS" id="Previous" /> 列表中。

## Questions

### CAD 怎么保存视图？

输入 <Command id="-VIEW" />，然后选择 <Keyword id="Save" /> 并输入名称：屏幕上的视图连同其 UCS 一起保存。<Command id="-VIEW" />、<Keyword id="Restore" /> 和该名称可以恢复它。<Keyword id="Window" /> 则保存视图中由两个角点指定的窗口区域。

### CAD 等轴测视图怎么调出来？

输入 <Command id="-VIEW" />，然后选择 <Keyword id="SWiso" /> 得到西南等轴测；<Keyword id="SEiso" />、<Keyword id="NEiso" /> 和 <Keyword id="NWiso" /> 得到其他三个角。也可以在左上角的视图控件中选择“西南等轴测”，或单击 ViewCube 的一个上角。用 <Command id="VSCURRENT" /> 选择 <Keyword command="VSCURRENT" id="Hidden" /> 可以隐藏后面的边。

### CAD 俯视图的命令是什么？

<Command id="-VIEW" />，然后选择 <Keyword id="Top" />，它还会将 UCS 设置为世界坐标系的轴。<Command id="PLAN" /> 则从正上方观察当前 UCS，并保持其不变。

### CAD 切换到前视图后 UCS 为什么变了？

正交视图会将 UCS 转为正对观察者，使绘制的对象平贴屏幕；已保存的视图会恢复与其一起保存的 UCS。执行 <Command id="UCS" /> 并按 Enter 键恢复为世界坐标系；<Command id="U" /> 将视图及其 UCS 一起放弃。

### CAD 视图管理器在哪里？

VIEW 在命令行中执行 <Command id="-VIEW" />：没有视图管理器，但有命名视图：<Keyword id="Save" />、<Keyword id="Restore" />、<Keyword id="Window" />、<Keyword id="Delete" />，以及用于列出视图的 <Keyword id="?" />。
