---
title: "AutoCAD INTERSECT（交集）命令"
metaTitle: "CAD 交集命令（INTERSECT）用法与快捷键 IN"
description: "CAD 交集怎么用：AutoCAD 的 INTERSECT（快捷键 IN）将两个或多个三维实体，或同一平面中的面域，修剪为它们的公共部分，其余部分删除。在浏览器中免费试用。"
figure: "一个长方体和一个与之重叠的球体求交集：公共部分是一个带六个平面的球体，从东南方向观察。"
sourceHash: "3f260b313ef9"
---

INTERSECT（交集）命令只保留两个或多个三维实体（或同一平面中两个或多个面域）的公共部分，删除其余部分：一个长方体和一个与之重叠的球体，得到一个带平面的球体。与 <Command id="UNION" /> 相同，命令询问对象，直到按 Enter 键，并忽略既不是实体也不是面域的对象。与 AutoCAD 2027 相同，命令执行前选定的对象会被取消选择，并重新询问。实体和面域分别计算，面域按平面分别计算。

先拾取的对象成为结果，保留其图层和颜色，其他对象被删除；使用窗口、窗交或 ALL 选择时，结果是其中最新的对象。结果是一个复合实体，不再是长方体或球体，也没有历史记录。对象没有公共部分时，显示 <Message id="nullSolid" /> 或 <Message id="nullRegion" />，并将它们全部删除，与 AutoCAD 相同。整个命令是一步放弃。MellowCAD 的三维仍是部分支持：有实体，没有曲面和网格。

## Missing

曲面：这里没有曲面。MellowCAD 还无法计算的几种相交方式（AutoCAD 会合并这些实体）：先贴合在一起、随后又分开的两个曲面，除非二者都是拉伸后的样条曲线或绕同一轴旋转的样条曲线的侧面。这些情况会被拒绝，并显示布尔运算失败的消息，实体保持原样；切割与边之间极薄的薄片也是如此。沿长方体的面放置的圆柱体合并后体积正确，但比 AutoCAD 的结果少一条边和一个面。不保留实体历史记录（SOLIDHIST、SHOWHISTORY），使用栏选或“上一个”时保留哪个对象尚未验证。

## Questions

### CAD 交集的快捷键是什么？

输入 `IN`，然后按 Enter 键或空格键。也可以输入完整命令名，在任何语言版本的 AutoCAD 中都可以输入 `_INTERSECT`。

### CAD 并集、差集、交集有什么区别？

三者都将三维实体（或同一平面中的面域）合为一个对象。<Command id="UNION" /> 保留任一对象覆盖的全部部分，<Command id="SUBTRACT" /> 保留第一组减去第二组后的部分，INTERSECT 只保留所有对象的公共部分。每个命令都是一步放弃，并删除所用的对象。

### CAD 怎么求两条线的交点？

不能用 INTERSECT，它只处理实体和面域，会忽略直线。要找到两条直线的交点，请用“交点”对象捕捉；要使它们相交，请使用半径为 0 的 <Command id="FILLET" />、<Command id="TRIM" /> 或 <Command id="EXTEND" />。

### CAD 中 INTERSECT 为什么把对象删除了？

因为它们没有公共部分：没有公共部分时，命令显示 <Message id="nullSolid" />（面域则显示 <Message id="nullRegion" />），并将它们删除，与 AutoCAD 相同。<Command id="U" /> 可以恢复它们。一个实体和一个面域，或位于不同平面中的两个面域，根本不会求交集：命令显示 <Message id="booleanNeedsTwo" />，不做任何修改。
