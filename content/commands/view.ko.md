---
title: "AutoCAD VIEW(명명된 뷰) 명령"
metaTitle: "오토캐드 VIEW로 명명된 뷰, 등각투영 뷰, 평면 뷰"
description: "AutoCAD VIEW(V, -VIEW)로 명명된 뷰를 저장하고 복원하는 방법, 정투영 뷰와 등각투영 뷰로 돌리는 방법, 그리고 각각이 설정하는 UCS를 설명합니다. 브라우저에서 무료로 해 볼 수 있습니다."
figure: "평면도로 그린 계단 모양 블록: -VIEW와 남서 등각투영을 고르면 남서쪽 위에서 본 모습이 숨김 비주얼 스타일로 표시됩니다."
sourceHash: "6fdc0c0810f8"
---

VIEW(명명된 뷰) 명령은 AutoCAD에 미리 정의된 뷰 열 가지 중 하나로 뷰를 돌리고, 사용자의 뷰를 이름으로 저장해 두었다가 다시 돌아올 수 있게 합니다. 미리 정의된 뷰는 모형의 한 면을 똑바로 보는 정투영 뷰 여섯 가지와, 구석에서 내려다보는 등각투영 뷰 네 가지입니다. 도면의 객체는 움직이지 않습니다. VIEW는 명령행 형식인 <Command id="-VIEW" />를 실행합니다. 첫 프롬프트에는 <Keyword id="?" />, <Keyword id="Delete" />, <Keyword id="Orthographic" />, <Keyword id="Restore" />, <Keyword id="Save" />, <Keyword id="sEttings" />, <Keyword id="Window" />가 나열되며, AutoCAD의 메뉴가 답하는 것처럼 미리 정의된 뷰의 이름도 바로 받습니다. <Command id="-VIEW" /> 다음에 <Keyword id="SWiso" />를 입력하는 식입니다. 미리 정의된 뷰마다 도면 전체가 화면에 들어오고 <Message id="regeneratingModel" />라는 메시지를 표시합니다.

도면 왼쪽 위의 뷰 컨트롤에도 같은 열 가지 뷰가 나열되어 <Command id="-VIEW" />를 실행하며, ViewCube의 면과 구석도 그 뷰로 돌리되 UCS는 그대로 둡니다. VIEW 한 번이 명령 취소 한 단계이므로, <Command id="U" />는 뷰를 그 뷰가 설정한 UCS와 함께 되돌리고, 저장하거나 삭제한 뷰도 되돌립니다. 명명된 뷰는 도면에 저장되며, DXF에서는 뷰 테이블에 저장됩니다. 다른 명령 안에서 아포스트로피를 붙여 입력하면 뷰를 저장하고 나열하며, 같은 방향을 보는 뷰는 복원합니다. 뷰의 방향을 돌리는 경우는 <Message id="requiresRegen" /> 메시지로 거부합니다. MellowCAD의 3D는 솔리드만 다루며 아직 일부만 구현되어 있습니다.

## Options

### ?

저장된 뷰를 이름으로 나열합니다. Enter 키를 누르면 모두 나열하고, 이름과 와일드카드(`*`, `?`)를 쉼표로 구분해 입력할 수도 있습니다. 각 뷰에는 모형 공간을 뜻하는 `M`이 붙으며, 일치하는 뷰가 없으면 <Message id="noMatchingViews" /> 메시지를 표시합니다.

### Delete

지정한 뷰를 삭제합니다. 이름과 와일드카드를 쉼표로 구분해 입력하며, 대소문자는 구분하지 않습니다. 아무 메시지도 표시하지 않지만, 일치하는 뷰가 없으면 <Message id="noMatchingViewNames" /> 메시지를 표시합니다. Enter 키를 누르면 아무것도 삭제하지 않습니다.

### Orthographic

볼 면을 묻습니다. 기본값이 <Keyword id="Top" />이므로 거기서 Enter 키를 누르면 평면도가 됩니다. <Keyword id="Top" />, <Keyword id="Bottom" />, <Keyword id="Front" />, <Keyword id="BAck" />, <Keyword id="Left" />, <Keyword id="Right" /> 중에서 고릅니다. 모든 뷰는 똑바로 서 있습니다. <Keyword id="Top" />은 X가 오른쪽, Y가 위쪽이고, <Keyword id="Front" />는 X가 오른쪽, Z가 위쪽이며, 아래에서 보는 <Keyword id="Bottom" />은 X가 왼쪽입니다. 첫 프롬프트에서 면을 바로 입력해도 이 옵션 없이 작동합니다.

정투영 뷰는 <Command id="UCS" />의 직교 옵션처럼, 이전 UCS가 무엇이었든 표준 좌표계의 축을 기준으로 UCS를 사용자 쪽으로 돌리고 원점을 `0,0,0`에 둡니다. <Keyword id="Front" /> 다음에는 XY 평면이 정면이므로 그리는 객체가 화면에 평평하게 놓이고, UCS의 이름은 `*FRONT*`가 됩니다. <Keyword id="Top" /> 다음에는 표준 좌표계의 축을 갖고 이름은 `*TOP*`입니다.

### Restore

저장된 뷰를 이름으로 복원하며, 대소문자는 구분하지 않습니다. 보는 방향, 비틀기 각도, 중심, 높이와 너비를 복원하고 현재 창 크기에 맞춥니다. 함께 저장된 UCS와 비주얼 스타일도 복원하지만, 3D 비주얼 스타일은 현재의 2D 와이어프레임을 바꾸지 않습니다. 저장되지 않은 이름은 거부하고 다시 묻고, 와일드카드는 <Message id="invalidViewName" /> 메시지를 표시합니다.

### Save

화면의 뷰를 UCS 및 비주얼 스타일과 함께 이름으로 저장하고 <Message id="viewUcsSaved" /> 메시지를 표시합니다. 이미 저장된 이름이면 바꿀지 묻고, 기본값은 바꾸지 않는 것입니다. 와일드카드, `<`, `>`, 따옴표가 든 이름은 <Message id="invalidViewName" /> 메시지를 표시하고 다시 묻습니다. Enter 키를 누르면 아무것도 저장하지 않습니다.

### sEttings

AutoCAD처럼 나열되지만 아직 여기에는 없습니다. <Message id="invalidOptionKeyword" /> 메시지를 표시합니다.

### Window

뷰의 일부를 윈도우로 지정해 이름으로 저장하며, 화면에 표시하지는 않습니다. 이름을 입력한 다음 반대쪽 두 구석을 지정합니다. 윈도우 뷰는 UCS를 저장하지 않으며, 같은 이름의 뷰를 묻지 않고 대체합니다. 구석에서 Enter 키를 누르거나 잘못 입력하면 <Message id="invalidWindowSpecification" /> 메시지를 표시하고 윈도우를 처음부터 다시 받습니다.

### SWiso

남서 등각투영: 앞쪽 왼쪽 구석에서 내려다보며 정면, 왼쪽 면, 윗면이 보입니다. UCS는 그대로입니다. 세션의 뷰입니다.

### SEiso

남동 등각투영: 앞쪽 오른쪽 구석에서 내려다보며 정면, 오른쪽 면, 윗면이 보입니다. UCS는 그대로입니다.

### NEiso

북동 등각투영: 뒤쪽 오른쪽 구석에서 내려다보며 뒷면, 오른쪽 면, 윗면이 보입니다. UCS는 그대로입니다.

### NWiso

북서 등각투영: 뒤쪽 왼쪽 구석에서 내려다보며 뒷면, 왼쪽 면, 윗면이 보입니다. UCS는 그대로입니다.

## Missing

<Keyword id="sEttings" />: 뷰의 배경, 범주화, 도면층 스냅샷, 라이브 단면, 따로 지정하는 비주얼 스타일, 뷰가 UCS를 저장할지 여부(여기서는 항상 저장). AutoCAD에서 VIEW가 여는 뷰 관리자. 원근 뷰. 아무것도 그리지 않은 도면에서 미리 정의된 뷰는 줌을 그대로 두지만, AutoCAD는 도면 한계를 화면에 맞춥니다. 변수로서의 UCSORTHO와 UCSBASE: 정투영 뷰는 항상 표준 좌표계의 축을 기준으로 UCS를 맞춥니다. <Command id="UCS" />의 <Keyword command="UCS" id="Previous" /> 목록에 들어가는, 뷰가 맞춘 UCS.

## Questions

### 오토캐드에서 뷰를 저장하려면 어떻게 합니까?

<Command id="-VIEW" />를 입력하고 <Keyword id="Save" />와 이름을 입력하면 화면의 뷰가 UCS와 함께 저장됩니다. <Command id="-VIEW" />, <Keyword id="Restore" />, 이름을 입력하면 다시 불러옵니다. <Keyword id="Window" />는 대신 두 구석으로 지정한 뷰의 일부를 저장합니다.

### 오토캐드에서 등각투영 뷰는 어떻게 봅니까?

<Command id="-VIEW" />를 입력하고 남서 등각투영인 <Keyword id="SWiso" />를 입력합니다. <Keyword id="SEiso" />, <Keyword id="NEiso" />, <Keyword id="NWiso" />는 나머지 세 구석입니다. 또는 왼쪽 위의 뷰 컨트롤에서 남서 등각투영을 고르거나, ViewCube의 위쪽 구석을 클릭합니다. <Command id="VSCURRENT" />에서 <Keyword command="VSCURRENT" id="Hidden" />을 고르면 뒤쪽 모서리가 숨겨집니다.

### 평면 뷰(위에서 본 뷰)로 돌아가는 명령은 무엇입니까?

<Command id="-VIEW" /> 다음에 <Keyword id="Top" />이며, UCS도 표준 좌표계의 축으로 설정합니다. <Command id="PLAN" />은 대신 현재 UCS를 내려다보고 UCS를 그대로 둡니다.

### 정면 뷰 다음에 UCS가 바뀐 이유는 무엇입니까?

정투영 뷰는 그리는 객체가 화면에 놓이도록 UCS를 사용자 쪽으로 돌립니다. 저장된 뷰는 함께 저장된 UCS를 복원합니다. <Command id="UCS" />에서 Enter 키를 누르면 표준으로 돌아가고, <Command id="U" />는 뷰와 그 UCS를 함께 되돌립니다.

### 뷰 관리자는 어디에 있습니까?

VIEW는 명령행에서 <Command id="-VIEW" />를 실행합니다. 뷰 관리자는 없지만 명명된 뷰는 있습니다. <Keyword id="Save" />, <Keyword id="Restore" />, <Keyword id="Window" />, <Keyword id="Delete" />, 그리고 목록을 보는 <Keyword id="?" />입니다.
