// Generated from ru.json by `npm run locales`. Do not edit.
import type { EngineLocale } from "./types"

export const ru: EngineLocale = {
  "tag": "ru",
  "interface": {
    "tool": {
      "rotate3d": "3D-поворот",
      "move3d": "3D-перенос",
      "mesh3d": "3D-сеть",
      "select": "Выбрать",
      "line": "Отрезок",
      "polyline": "Полилиния",
      "polyline3d": "3D полилиния",
      "circle": "Круг",
      "circlediameter": "Круг, Центр, диаметр",
      "circle2p": "Круг, 2 точки",
      "circle3p": "Круг, 3 точки",
      "arc": "Дуга",
      "arcsce": "Дуга, Начало, центр, конец",
      "arccse": "Дуга, Центр, начало, конец",
      "ellipse": "Эллипс",
      "ellipsecenter": "Эллипс, Центр",
      "ellipsearc": "Эллиптическая дуга",
      "spline": "Сплайн",
      "splinedit": "Редактировать сплайн",
      "pedit": "Редактировать полилинию",
      "splinefit": "Сплайн по определяющим точкам",
      "splinecv": "Сплайн по управляющим вершинам",
      "rectangle": "Прямоугольник",
      "polygon": "Полигон",
      "hatch": "Штриховка",
      "hatchedit": "Редактирование штриховки (командная строка)",
      "block": "Создать блок",
      "insert": "Вставить блок",
      "attedit": "Редактировать атрибуты",
      "attdef": "Определение атрибутов",
      "attdisp": "Атрибуты",
      "purge": "Очистить",
      "text": "Текст",
      "mtext": "Многострочный текст",
      "textedit": "Редактирование текста",
      "dimlinear": "Линейный",
      "dimaligned": "Параллельный",
      "dimhorizontal": "Горизонтальный",
      "dimvertical": "Вертикальный",
      "dimrotated": "Повернутый",
      "dimradius": "Радиус",
      "dimdiameter": "Диаметр",
      "dimangular": "Угловой",
      "dimbaseline": "Базовый",
      "dimcontinue": "Продолжить",
      "dimspace": "Отрегулировать пространство",
      "offset": "Сместить",
      "move": "Перенести",
      "copy": "Копировать",
      "stretch": "Растянуть",
      "rotate": "Повернуть",
      "scale": "Масштаб",
      "mirror": "Отразить зеркально",
      "arraycommand": "Массив",
      "array": "Прямоугольный массив",
      "arraypolar": "Круговой массив",
      "arraypath": "Массив по траектории",
      "trim": "Обрезать",
      "extend": "Удлинить",
      "fillet": "Сопряжение",
      "chamfer": "Фаска",
      "erase": "Стереть",
      "explode": "Расчленить",
      "join": "Соединить",
      "break": "Разорвать",
      "breakatpoint": "Разорвать в точке",
      "matchprop": "Копирование свойств",
      "chprop": "Изменить свойства",
      "copyclip": "Копировать в буфер",
      "cutclip": "Вырезать",
      "copybase": "Копировать с базовой точкой",
      "paste": "Вставить",
      "measure": "Измерить",
      "measurearea": "Площадь",
      "id": "Координаты",
      "list": "Список",
      "massprop": "Геометрия и масса",
      "zoom": "Зумирование",
      "pan": "Панорамирование",
      "dashpan": "Панорамирование по точкам",
      "dashdimstyle": "Размерный стиль (командная строка)",
      "ucs": "ПСК",
      "ucsicon": "Знак ПСК",
      "fill": "Заливка",
      "ucsiconvariable": "Знак ПСК (переменная)",
      "plan": "Вид в плане",
      "elev": "Отметка",
      "vpoint": "Точка обзора",
      "view": "Стандартные виды",
      "orbit": "3D-орбита",
      "navvcube": "ViewCube",
      "vscurrent": "Визуальные стили",
      "regen": "Регенерировать",
      "regenall": "Регенерировать все",
      "ltscale": "Масштаб типа линий",
      "auprec": "Точность углов",
      "setvar": "Системные переменные",
      "undo": "Отменить",
      "mredo": "Многократное повторение",
      "osnap": "Режимы объектной привязки",
      "color": "Цвет",
      "linetype": "Тип линий",
      "dashlayer": "Слой (командная строка)",
      "lweight": "Вес линий",
      "snap": "Шаговая привязка",
      "region": "Область",
      "union": "Объединение",
      "subtract": "Вычитание",
      "box": "Ящик",
      "wedge": "Клин",
      "pyramid": "Пирамида",
      "cylinder": "Цилиндр",
      "cone": "Конус",
      "sphere": "Сфера",
      "torus": "Тор",
      "intersect": "Пересечение",
      "extrude": "Выдавить",
      "revolve": "Вращать",
      "loft": "Лофт",
      "sweep": "Сдвиг",
      "presspull": "Вытягивание",
      "slice": "Сечение",
      "section": "Сечение",
      "filletedge": "Сопряжение по кромке",
      "chamferedge": "Фаска по кромке",
      "solidedit": "Редактирование тела",
      "solideditextrude": "Выдавить грани",
      "solideditmove": "Перенести грани",
      "solideditrotate": "Повернуть грани",
      "solideditoffset": "Сместить грани",
      "solidedittaper": "Грани конуса",
      "solideditdelete": "Удалить грани",
      "solideditcopy": "Копировать грани",
      "point": "Несколько точек",
      "divide": "Поделить",
      "measuresegments": "Разметить",
      "ptype": "Отображение точек",
      "solid": "2D-фигура",
      "face3d": "3D-грань",
      "leader": "Выноска",
      "mleader": "Мультивыноска",
      "wipeout": "Маскировка",
      "xline": "Вспомогательная линия",
      "ray": "Луч",
      "minsert": "Мн-блок"
    },
    "description": {
      "U": "Отмена предыдущей операции",
      "REDO": "Отмена действия последней команды ОТМЕНИТЬ или О",
      "SNAP": "Ограничение перемещения перекрестья заданным шагом привязки",
      "-OSNAP": "Установка текущих режимов объектной привязки",
      "FROM": "Привязка со смещением от временной опорной точки",
      "NEW": "Создание нового файла чертежа",
      "QNEW": "Создание нового файла чертежа",
      "QSAVE": "Сохранение текущего чертежа",
      "SAVEAS": "Сохранение текущего чертежа под другим именем",
      "SAVE": "Сохранение текущего чертежа",
      "OPEN": "Открытие существующего файла чертежа",
      "DXFIN": "Открытие файла DXF",
      "DXFOUT": "Сохранение чертежа в файле DXF",
      "PASTECLIP": "Вставка объектов из буфера обмена в текущий чертеж",
      "DIMSTYLE": "Создание и изменение размерных стилей",
      "STYLE": "Создание, изменение или задание стилей текста",
      "INSERT": "Вставка блока из палитры блоков",
      "BLOCKSPALETTE": "Открытие палитры блоков",
      "PURGE": "Удаление неиспользуемых определений блоков",
      "LAYER": "Управление слоями и их свойствами",
      "LAYERCLOSE": "Закрытие диспетчера свойств слоев",
      "PROPERTIES": "Отображение свойств выбранных объектов",
      "PROPERTIESCLOSE": "Закрытие палитры свойств",
      "UNITS": "Управление точностью и форматом отображения координат и расстояний",
      "CLEANSCREENON": "Скрытие панелей инструментов и палитр с экрана",
      "CLEANSCREENOFF": "Восстановление экрана в состояние до включения режима чистого экрана",
      "RIBBON": "Отображение ленты",
      "RIBBONCLOSE": "Скрытие ленты"
    },
    "snap": {
      "endpoint": "Конточка",
      "midpoint": "Середина",
      "center": "Центр",
      "node": "Узел",
      "intersection": "Пересечение",
      "apparentIntersection": "Кажущееся пересечение",
      "perpendicular": "Нормаль",
      "tangent": "Касательная",
      "insertion": "Твставки",
      "extension": "Продолжение",
      "parallel": "Параллельно",
      "quadrant": "Квадрант",
      "nearest": "Ближайшая"
    },
    "color": {
      "red": "Красный",
      "yellow": "Желтый",
      "green": "Зеленый",
      "cyan": "Голубой",
      "blue": "Синий",
      "magenta": "Фиолетовый",
      "white": "Белый"
    },
    "byLayer": "ПоСлою",
    "colorNumber": [
      "Цвет ",
      [
        "index"
      ]
    ],
    "view": {
      "Top": "Сверху",
      "Bottom": "Снизу",
      "Front": "Спереди",
      "BAck": "Сзади",
      "Left": "Слева",
      "Right": "Справа",
      "SWiso": "ЮЗ изометрия",
      "SEiso": "ЮВ изометрия",
      "NEiso": "СВ изометрия",
      "NWiso": "СЗ изометрия",
      "custom": "Пользовательский вид"
    },
    "visualStyle": {
      "2dWireframe": "2D-каркас",
      "hidden": "Скрытие линий",
      "conceptual": "Концептуальный"
    },
    "visualStyleFast": "(быстрое)",
    "viewCube": {
      "face": {
        "top": "Сверху",
        "bottom": "Снизу",
        "front": "Спереди",
        "back": "Сзади",
        "left": "Слева",
        "right": "Справа"
      },
      "compass": {
        "N": "С",
        "E": "В",
        "S": "Ю",
        "W": "З"
      }
    },
    "entity": {
      "polygonMesh": [
        [
          "count",
          2,
          {
            "one": "Полигональная сеть",
            "few": "Полигональные сети",
            "many": "Полигональных сетей",
            "other": "Полигональной сети"
          }
        ]
      ],
      "line": [
        [
          "count",
          2,
          {
            "one": "Отрезок",
            "few": "Отрезки",
            "many": "Отрезки",
            "other": "Отрезки"
          }
        ]
      ],
      "circle": [
        [
          "count",
          2,
          {
            "one": "Круг",
            "few": "Круги",
            "many": "Круги",
            "other": "Круги"
          }
        ]
      ],
      "arc": [
        [
          "count",
          2,
          {
            "one": "Дуга",
            "few": "Дуги",
            "many": "Дуги",
            "other": "Дуги"
          }
        ]
      ],
      "ellipse": [
        [
          "count",
          2,
          {
            "one": "Эллипс",
            "few": "Эллипсы",
            "many": "Эллипсы",
            "other": "Эллипсы"
          }
        ]
      ],
      "spline": [
        [
          "count",
          2,
          {
            "one": "Сплайн",
            "few": "Сплайны",
            "many": "Сплайны",
            "other": "Сплайны"
          }
        ]
      ],
      "polyline": [
        [
          "count",
          2,
          {
            "one": "Полилиния",
            "few": "Полилинии",
            "many": "Полилинии",
            "other": "Полилинии"
          }
        ]
      ],
      "polyline3d": [
        [
          "count",
          2,
          {
            "one": "3D-полилиния",
            "few": "3D-полилинии",
            "many": "3D-полилинии",
            "other": "3D-полилинии"
          }
        ]
      ],
      "text": [
        [
          "count",
          2,
          {
            "one": "Текст",
            "few": "Тексты",
            "many": "Тексты",
            "other": "Тексты"
          }
        ]
      ],
      "mtext": [
        [
          "count",
          2,
          {
            "one": "МТекст",
            "few": "МТексты",
            "many": "МТексты",
            "other": "МТексты"
          }
        ]
      ],
      "attdef": [
        [
          "count",
          2,
          {
            "one": "Определение атрибута",
            "few": "Определения атрибутов",
            "many": "Определения атрибутов",
            "other": "Определения атрибутов"
          }
        ]
      ],
      "dimension": [
        [
          "count",
          2,
          {
            "one": "Размер",
            "few": "Размеры",
            "many": "Размеры",
            "other": "Размеры"
          }
        ]
      ],
      "hatch": [
        [
          "count",
          2,
          {
            "one": "Штриховка",
            "few": "Штриховки",
            "many": "Штриховки",
            "other": "Штриховки"
          }
        ]
      ],
      "insert": [
        [
          "count",
          2,
          {
            "one": "Вхождение блока",
            "few": "Вхождения блоков",
            "many": "Вхождения блоков",
            "other": "Вхождения блоков"
          }
        ]
      ],
      "solid3d": [
        [
          "count",
          2,
          {
            "one": "3D-тело",
            "few": "3D-тела",
            "many": "3D-тела",
            "other": "3D-тела"
          }
        ]
      ],
      "region": [
        [
          "count",
          2,
          {
            "one": "Область",
            "few": "Области",
            "many": "Области",
            "other": "Области"
          }
        ]
      ],
      "point": [
        [
          "count",
          2,
          {
            "one": "Точка",
            "few": "Точки",
            "many": "Точки",
            "other": "Точки"
          }
        ]
      ],
      "solid2d": [
        [
          "count",
          2,
          {
            "one": "Тело",
            "few": "Тела",
            "many": "Тела",
            "other": "Тела"
          }
        ]
      ],
      "face3d": [
        [
          "count",
          2,
          {
            "one": "3D-грань",
            "few": "3D-грани",
            "many": "3D-грани",
            "other": "3D-грани"
          }
        ]
      ],
      "leader": [
        [
          "count",
          2,
          {
            "one": "Выноска",
            "few": "Выноски",
            "many": "Выноски",
            "other": "Выноски"
          }
        ]
      ],
      "wipeout": [
        [
          "count",
          2,
          {
            "one": "Маскировка",
            "few": "Маскировки",
            "many": "Маскировок",
            "other": "Маскировки"
          }
        ]
      ],
      "image": [
        [
          "count",
          2,
          {
            "one": "Растровое изображение",
            "few": "Растровых изображения",
            "many": "Растровых изображений",
            "other": "Растрового изображения"
          }
        ]
      ],
      "table": [
        [
          "count",
          2,
          {
            "one": "Таблица",
            "few": "Таблицы",
            "many": "Таблиц",
            "other": "Таблицы"
          }
        ]
      ],
      "mleader": [
        [
          "count",
          2,
          {
            "one": "Мультивыноска",
            "few": "Мультивыноски",
            "many": "Мультивыносок",
            "other": "Мультивыноски"
          }
        ]
      ],
      "xline": [
        [
          "count",
          2,
          {
            "one": "Прямая",
            "few": "Прямые",
            "many": "Прямые",
            "other": "Прямые"
          }
        ]
      ],
      "ray": [
        [
          "count",
          2,
          {
            "one": "Луч",
            "few": "Лучи",
            "many": "Лучи",
            "other": "Лучи"
          }
        ]
      ]
    },
    "array": {
      "rectangular": "Массив (прямоугольный)",
      "polar": "Массив (круговой)",
      "path": "Массив (по траектории)"
    },
    "property": {
      "title": {
        "ellipticalArc": "Эллиптическая дуга",
        "objects": [
          [
            "count",
            2,
            {
              "one": [
                0,
                " объект"
              ],
              "few": [
                0,
                " объекта"
              ],
              "many": [
                0,
                " объектов"
              ],
              "other": [
                0,
                " объекта"
              ]
            }
          ]
        ],
        "all": [
          "Все (",
          [
            "count"
          ],
          ")"
        ],
        "type": [
          [
            "type"
          ],
          " (",
          [
            "count"
          ],
          ")"
        ],
        "linearDimension": "Повернутый размер",
        "alignedDimension": "Параллельный размер",
        "angularDimension": "Угловой размер",
        "radiusDimension": "Размер радиуса",
        "diameterDimension": "Диаметр",
        "minsert": "Мн-блок"
      },
      "group": {
        "mesh": "Сеть",
        "geometry": "Геометрия",
        "solidHistory": "Журнал тела",
        "endpoints": "Концы",
        "center": "Центр",
        "text": "Текст",
        "position": "Положение",
        "dimension": "Размер",
        "definitionPoints": "Точки определения",
        "pattern": "Образец",
        "block": "Блок",
        "attributes": "Атрибуты",
        "misc": "Разное",
        "dataPoints": "Опорные точки",
        "linesArrows": "Линии и стрелки",
        "fit": "Размещение",
        "primaryUnits": "Основные единицы"
      },
      "row": {
        "meshMClosed": "M-замкнутая",
        "meshNClosed": "N-замкнутая",
        "meshMDensity": "Плотность по M",
        "meshNDensity": "Плотность по N",
        "meshMVertexCount": "Число вершин по M",
        "meshNVertexCount": "Число вершин по N",
        "length": "Длина",
        "angle": "Угол",
        "deltaX": "Дельта X",
        "deltaY": "Дельта Y",
        "deltaZ": "Дельта Z",
        "startX": "Начало X",
        "startY": "Начало Y",
        "startZ": "Начало Z",
        "endX": "Конец X",
        "endY": "Конец Y",
        "endZ": "Конец Z",
        "centerX": "Центр X",
        "centerY": "Центр Y",
        "centerZ": "Центр Z",
        "radius": "Радиус",
        "diameter": "Диаметр",
        "circumference": "Длина окружности",
        "area": "Площадь",
        "normalX": "Нормаль X",
        "normalY": "Нормаль Y",
        "normalZ": "Нормаль Z",
        "x": "X",
        "y": "Y",
        "z": "Z",
        "elevation": "Уровень",
        "thickness": "Толщина",
        "linetypeScale": "Масштаб типа линий",
        "startAngle": "Начальный угол",
        "endAngle": "Конечный угол",
        "totalAngle": "Полный угол",
        "arcLength": "Длина дуги",
        "majorRadius": "Большая полуось",
        "minorRadius": "Малая полуось",
        "radiusRatio": "Отношение полуосей",
        "majorAxisVectorX": "Вектор большой оси X",
        "majorAxisVectorY": "Вектор большой оси Y",
        "majorAxisVectorZ": "Вектор большой оси Z",
        "minorAxisVectorX": "Вектор малой оси X",
        "minorAxisVectorY": "Вектор малой оси Y",
        "minorAxisVectorZ": "Вектор малой оси Z",
        "vertices": "Вершины",
        "segments": "Сегменты",
        "solidType": "Тип тела",
        "baseRadius": "Радиус в основании",
        "topRadius": "Радиус верхнего основания",
        "sides": "Стороны",
        "elliptical": "Эллиптический",
        "baseMajorRadius": "Радиус большой полуоси в основании",
        "baseMinorRadius": "Радиус малой полуоси в основании",
        "topMajorRadius": "Радиус большой полуоси при вершине",
        "topMinorRadius": "Верхняя малая полуось",
        "torusRadius": "Радиус тора",
        "tubeRadius": "Радиус трубы",
        "currentVertex": "Текущая вершина",
        "vertex": "Вершина",
        "startSegmentWidth": "Начальная ширина сегмента",
        "endSegmentWidth": "Конечная ширина сегмента",
        "globalWidth": "Глобальная ширина",
        "closed": "Замкнуто",
        "contents": "Содержимое",
        "justify": "Выравнивание",
        "height": "Высота",
        "taperAngle": "Угол конуса",
        "angleOfRevolution": "Угол вращения",
        "axisDirectionX": "Направление по оси X",
        "axisDirectionY": "Направление по оси Y",
        "axisDirectionZ": "Направление по оси Z",
        "profileRotation": "Вращение профиля",
        "bank": "Крен",
        "twistAlongPath": "Закручивание вдоль траектории",
        "scaleAlongPath": "Масштабирование вдоль траектории",
        "sweepLength": "Длина",
        "history": "Журнал",
        "rotation": "Поворот",
        "lineSpaceFactor": "Межстрочный интервал",
        "lineSpaceDistance": "Интервал между линиями",
        "lineSpaceStyle": "Стиль межстр. интервала",
        "definedWidth": "Пользовательская ширина",
        "textHeight": "Высота текста",
        "textAlignmentX": "Привязка текста по X",
        "textAlignmentY": "Привязка текста по Y",
        "textAlignmentZ": "Привязка текста по Z",
        "measurement": "Величина размера",
        "textOverride": "Текстовая строка",
        "type": "Тип",
        "vertexX": "Вершина X",
        "vertexY": "Вершина Y",
        "vertexZ": "Вершина Z",
        "fitSmooth": "Сглаживание",
        "firstX": "Первая точка X",
        "firstY": "Первая точка Y",
        "secondX": "Вторая точка X",
        "secondY": "Вторая точка Y",
        "pattern": "Образец",
        "scale": "Масштаб",
        "boundaries": "Контуры",
        "patternName": "Имя образца",
        "annotative": "Аннотативный",
        "originX": "Исходная точка X",
        "originY": "Исходная точка Y",
        "associative": "Ассоциативный",
        "islandDetectionStyle": "Стиль решения островков",
        "edge1": "Кромка 1",
        "edge2": "Кромка 2",
        "edge3": "Кромка 3",
        "edge4": "Кромка 4",
        "gradientName": "Имя градиента",
        "color1": "Цвет 1",
        "color2": "Цвет 2",
        "gradientAngle": "Угол градиента",
        "centered": "Центрированный",
        "cumulativeArea": "Вычисление свойств",
        "name": "Имя",
        "tag": "Тег",
        "prompt": "Подсказка",
        "value": "Значение",
        "invisible": "Скрытый",
        "constant": "Постоянный",
        "verify": "Контролируемый",
        "preset": "Установленный",
        "lockPosition": "Фиксированное положение",
        "method": "Способ",
        "degree": "Степень",
        "knotParameterization": "Узловая параметризация",
        "numberOfFitPoints": "Число определяющих точек",
        "currentFitPoint": "Текущая определяющая точка",
        "fitPointX": "Определяющая точка X",
        "fitPointY": "Определяющая точка Y",
        "fitPointZ": "Определяющая точка Z",
        "numberOfControlPoints": "Число управляющих точек",
        "currentControlPoint": "Текущая управляющая точка",
        "controlPointX": "Управляющая точка X",
        "controlPointY": "Управляющая точка Y",
        "controlPointZ": "Управляющая точка Z",
        "weight": "Вес",
        "width": "Ширина",
        "cvFrame": "Каркас УВ",
        "periodic": "Периодический",
        "planar": "Плоскость",
        "startTangentVectorX": "Вектор касательной в начале X",
        "startTangentVectorY": "Вектор касательной в начале Y",
        "startTangentVectorZ": "Вектор касательной в начале Z",
        "endTangentVectorX": "Вектор касательной в конце X",
        "endTangentVectorY": "Вектор касательной в конце Y",
        "endTangentVectorZ": "Вектор касательной в конце Z",
        "fitTolerance": "Допуск",
        "positionX": "Положение X",
        "positionY": "Положение Y",
        "positionZ": "Положение Z",
        "insertionPointX": "Точка вставки X",
        "insertionPointY": "Точка вставки Y",
        "insertionPointZ": "Точка вставки Z",
        "minsertColumns": "Столбцов",
        "minsertColumnSpacing": "Интервал для столбцов",
        "minsertRows": "Рядов",
        "minsertRowSpacing": "Интервал для рядов",
        "basePointX": "Базовая точка X",
        "basePointY": "Базовая точка Y",
        "basePointZ": "Базовая точка Z",
        "secondPointX": "Вторая точка X",
        "secondPointY": "Вторая точка Y",
        "secondPointZ": "Вторая точка Z",
        "directionVectorX": "Направляющий вектор X",
        "directionVectorY": "Направляющий вектор Y",
        "directionVectorZ": "Направляющий вектор Z",
        "scaleX": "Масштаб X",
        "scaleY": "Масштаб Y",
        "scaleZ": "Масштаб Z",
        "showHistory": "Показать журнал",
        "baseX": "Базовая X",
        "baseY": "Базовая Y",
        "baseZ": "Базовая Z",
        "pathLength": "Длина траектории",
        "columns": "Столбцы",
        "columnSpacing": "Интервал для столбцов",
        "rows": "Строки",
        "rowSpacing": "Интервал между строками",
        "rowElevationIncrement": "Приращение отметки строки",
        "levels": "Уровни",
        "levelSpacing": "Интервал между уровнями",
        "includedAxisAngle": "Включенный угол с осью",
        "direction": "Направление",
        "items": "Элементы",
        "angleBetweenItems": "Угол между элементами",
        "fillAngle": "Угол заполнения",
        "rotateItems": "Поворот элементов",
        "itemSpacing": "Интервал между элементами",
        "alignItems": "Выровнять элементы",
        "arrowSize": "Величина стрелки",
        "centerMarkSize": "Разм маркера центра",
        "extLineExt": "Удлинение вын линий",
        "extLineOffset": "Отступ вын линий",
        "textOffset": "Отступ текста",
        "textPositionX": "Положение текста X",
        "textPositionY": "Положение текста Y",
        "textRotation": "Поворот текста",
        "dimScaleOverall": "Глобальный масштаб размеров",
        "decimalSeparator": "Десятичный разделитель",
        "suppressTrailingZeros": "Подавление хвостовых нулей",
        "precision": "Точность",
        "perimeter": "Периметр",
        "arrow": "Стрелка",
        "textPosVert": "Текст по вертикали"
      },
      "value": {
        "meshFitNone": "Нет",
        "fitQuadratic": "Квадратичное",
        "fitCubic": "Кубическое",
        "fitBezier": "Безье",
        "yes": "Да",
        "no": "Нет",
        "none": "—",
        "fitNone": "Нет",
        "atLeast": "Минимум",
        "exactly": "Точно",
        "fitPoints": "Определяющие",
        "controlVertices": "Управляющие вершины",
        "box": "Ящик",
        "wedge": "Клин",
        "pyramid": "Пирамида",
        "inscribed": "Вписанный",
        "circumscribed": "Описанный",
        "cylinder": "Цилиндр",
        "cone": "Конус",
        "sphere": "Сфера",
        "torus": "Тор",
        "chord": "Хорда",
        "sqrtChord": "КвКрХорда",
        "uniform": "Равномерно",
        "custom": "Пользовательский",
        "show": "Показать",
        "hide": "Скрыть",
        "counterClockwise": "Против часовой стрелки",
        "clockwise": "По часовой стрелке",
        "divide": "Разделить",
        "historyNone": "Нет",
        "measure": "Разметить",
        "predefined": "Стандартный",
        "userDefined": "Из линий",
        "customPattern": "Пользовательский",
        "edgeVisible": "Видимый",
        "edgeHidden": "Скрытый",
        "gradient": "Градиент",
        "gradientLinear": "Линейный",
        "gradientCylinder": "Цилиндрический",
        "gradientInvCylinder": "Инверсно-цилиндрический",
        "gradientSpherical": "Сферический",
        "gradientHemispherical": "Полусферический",
        "gradientCurved": "Криволинейный",
        "gradientInvSpherical": "Инверсно-сферический",
        "gradientInvHemispherical": "Инверсно-полусферический",
        "gradientInvCurved": "Инверсно-криволинейный",
        "outer": "Внешний",
        "extrusion": "Выдавливание",
        "revolve": "Вращать",
        "loft": "Лофт",
        "sweep": "Сдвиг",
        "lineWithNoArrow": "Линейная без стрелки",
        "splineWithNoArrow": "Сплайн без стрелки",
        "lineWithArrow": "Линейная со стрелкой",
        "splineWithArrow": "Сплайн со стрелкой",
        "closedFilled": "Закрашенная замкнутая",
        "centered": "По центру",
        "above": "Над линией"
      },
      "justify": {
        "left": "Влево",
        "center": "Центр",
        "right": "Вправо",
        "middle": "Середина",
        "tl": "Вверх влево",
        "tc": "Вверх по центру",
        "tr": "Вверх вправо",
        "ml": "Середина влево",
        "mc": "Середина по центру",
        "mr": "Середина вправо",
        "bl": "Вниз влево",
        "bc": "Вниз по центру",
        "br": "Вниз вправо"
      },
      "dimensionKind": {
        "linear": "Линейный",
        "aligned": "Параллельный",
        "angular": "Угловой",
        "radius": "Радиус",
        "diameter": "Диаметр"
      }
    }
  },
  "commands": {
    "names": {
      "3DROTATE": [
        "3DПОВЕРНУТЬ",
        "3ПО",
        "3-ПОВЕРНУТЬ"
      ],
      "3DMOVE": [
        "3DПЕРЕНЕСТИ",
        "3ПЕ"
      ],
      "3DMESH": [
        "3DСЕТЬ"
      ],
      "LINE": [
        "ОТРЕЗОК",
        "ОТ"
      ],
      "XLINE": [
        "ПРЯМАЯ",
        "ПР"
      ],
      "RAY": [
        "ЛУЧ"
      ],
      "PLINE": [
        "ПЛИНИЯ",
        "ПЛ"
      ],
      "3DFACE": [
        "3DГРАНЬ",
        "3Г",
        "3-ГРАНЬ"
      ],
      "3DPOLY": [
        "3DПЛИНИЯ",
        "3П",
        "3-ПЛИНИЯ"
      ],
      "CIRCLE": [
        "КРУГ",
        "К"
      ],
      "CIRCLED": [
        "КРУГД"
      ],
      "CIRCLE2P": [
        "КРУГ2Т"
      ],
      "CIRCLE3P": [
        "КРУГ3Т"
      ],
      "ARC": [
        "ДУГА",
        "Д"
      ],
      "ARCSCE": [
        "ДУГАНЦК"
      ],
      "ARCCSE": [
        "ДУГАЦНК"
      ],
      "ELLIPSE": [
        "ЭЛЛИПС",
        "Э"
      ],
      "ELLIPSEC": [
        "ЭЛЛИПСЦ"
      ],
      "ELLIPSEARC": [
        "ЭЛЛИПСДУГА"
      ],
      "SPLINE": [
        "СПЛАЙН",
        "СПЛ"
      ],
      "SPLINEDIT": [
        "РЕДСПЛАЙН",
        "РСП"
      ],
      "PEDIT": [
        "ПОЛРЕД",
        "ПРД"
      ],
      "RECTANG": [
        "ПРЯМОУГОЛЬНИК",
        "ПРЯМОУГ",
        "ПРЯ"
      ],
      "POLYGON": [
        "МН-УГОЛ",
        "МН"
      ],
      "HATCH": [
        "ШТРИХ"
      ],
      "-HATCH": [
        "-ШТРИХ",
        "-Ш"
      ],
      "-HATCHEDIT": [
        "-РЕДШТРИХ"
      ],
      "BLOCK": [
        "БЛОК",
        "Б",
        "ACADBLOCKDIALOG",
        "BMOD",
        "СБЛОК"
      ],
      "-BLOCK": [
        "-БЛОК",
        "-Б"
      ],
      "INSERT": [
        "ВСТАВИТЬ",
        "В",
        "УРЛВСТАВЬ",
        "ДИАЛВСТ"
      ],
      "-INSERT": [
        "-ВСТАВИТЬ",
        "-В"
      ],
      "MINSERT": [
        "МВСТАВИТЬ"
      ],
      "ATTEDIT": [
        "АТРЕД",
        "АТР",
        "ДИАЛАТР"
      ],
      "EATTEDIT": [
        "АТРЕДАКТ"
      ],
      "ATTDEF": [
        "АТОПР",
        "АТ",
        "ДИАЛАТОП"
      ],
      "-ATTDEF": [
        "-АТОПР",
        "-АТ"
      ],
      "ATTDISP": [
        "АТЭКР"
      ],
      "TEXT": [
        "ТЕКСТ",
        "ДТ",
        "ДТЕКСТ"
      ],
      "-TEXT": [
        "-ТЕКСТ"
      ],
      "MTEXT": [
        "МТЕКСТ",
        "МТ"
      ],
      "-MTEXT": [
        "-МТЕКСТ",
        "-МТ"
      ],
      "TEXTEDIT": [
        "ТЕКСТРЕД",
        "ТР",
        "ДИАЛРЕД",
        "РЕД"
      ],
      "DIMLINEAR": [
        "РЗМЛИНЕЙНЫЙ",
        "РЛИ"
      ],
      "DIMALIGNED": [
        "РЗМПАРАЛ",
        "РПА"
      ],
      "DIMHORIZONTAL": [
        "РЗМГОРИЗ"
      ],
      "DIMVERTICAL": [
        "РЗМВЕРТИК"
      ],
      "DIMROTATED": [
        "РЗМПОВЕРН"
      ],
      "DIMRADIUS": [
        "РЗМРАДИУС",
        "РРА"
      ],
      "DIMDIAMETER": [
        "РЗМДИАМЕТР",
        "РДИ"
      ],
      "DIMANGULAR": [
        "РЗМУГЛОВОЙ",
        "РУГ"
      ],
      "DIMBASELINE": [
        "РЗМБАЗОВЫЙ",
        "РБА"
      ],
      "DIMCONTINUE": [
        "РЗМЦЕПЬ",
        "РЦП"
      ],
      "DIMSPACE": [
        "РЗМСМЕЩ"
      ],
      "OFFSET": [
        "ПОДОБИЕ",
        "ПОД"
      ],
      "MOVE": [
        "ПЕРЕНЕСТИ",
        "П"
      ],
      "COPY": [
        "КОПИРОВАТЬ",
        "КП"
      ],
      "STRETCH": [
        "РАСТЯНУТЬ",
        "РАС"
      ],
      "ROTATE": [
        "ПОВЕРНУТЬ",
        "ПОВ"
      ],
      "SCALE": [
        "МАСШТАБ",
        "МШ"
      ],
      "MIRROR": [
        "ЗЕРКАЛО",
        "З"
      ],
      "ARRAY": [
        "МАССИВ",
        "МС"
      ],
      "ARRAYRECT": [
        "МАССИВПРЯМОУГ"
      ],
      "ARRAYPOLAR": [
        "МАССИВКРУГ"
      ],
      "ARRAYPATH": [
        "МАССИВТРАЕКТ"
      ],
      "TRIM": [
        "ОБРЕЗАТЬ",
        "ОБР"
      ],
      "EXTEND": [
        "УДЛИНИТЬ",
        "У"
      ],
      "FILLET": [
        "СОПРЯЖЕНИЕ",
        "СОП"
      ],
      "CHAMFER": [
        "ФАСКА",
        "ФАС"
      ],
      "EXPLODE": [
        "РАСЧЛЕНИТЬ",
        "РАСЧ"
      ],
      "JOIN": [
        "СОЕДИНИТЬ",
        "СО"
      ],
      "BREAK": [
        "РАЗОРВАТЬ",
        "РА"
      ],
      "BREAKATPOINT": [
        "РАЗОРВАТЬВТОЧКЕ"
      ],
      "MATCHPROP": [
        "КОПИРОВАТЬСВ",
        "КПС",
        "КИСТЬ"
      ],
      "CHPROP": [
        "СВОЙСТВА"
      ],
      "COPYCLIP": [
        "КБУФЕР"
      ],
      "CUTCLIP": [
        "ВБУФЕР"
      ],
      "COPYBASE": [
        "БТКОПИРОВАТЬ"
      ],
      "DIST": [
        "ДИСТ",
        "ДИ"
      ],
      "AREA": [
        "ПЛОЩАДЬ",
        "ПЩ"
      ],
      "ID": [
        "КООРД"
      ],
      "LIST": [
        "СПИСОК",
        "СП",
        "ПОКМАТ"
      ],
      "MASSPROP": [
        "МАСС-ХАР"
      ],
      "ZOOM": [
        "ПОКАЗАТЬ",
        "ПО"
      ],
      "PAN": [
        "ПАН"
      ],
      "-PAN": [
        "-ПАН"
      ],
      "ERASE": [
        "СТЕРЕТЬ",
        "С",
        "DELETE"
      ],
      "U": [
        "О"
      ],
      "UNDO": [
        "ОТМЕНИТЬ"
      ],
      "REDO": [
        "ПОВТОРИТЬ"
      ],
      "MREDO": [
        "МПОВТОРИТЬ"
      ],
      "SNAP": [
        "ШАГ"
      ],
      "-OSNAP": [
        "-ПРИВЯЗКА",
        "-ПРИ"
      ],
      "FROM": [
        "ОТ"
      ],
      "NEW": [
        "НОВЫЙ"
      ],
      "QNEW": [
        "БСОЗДАТЬ"
      ],
      "QSAVE": [
        "БСОХРАНИТЬ"
      ],
      "SAVEAS": [
        "СОХРАНИТЬКАК"
      ],
      "SAVE": [
        "СОХРАНИТЬ",
        "УРЛСОХРАНИ"
      ],
      "OPEN": [
        "ОТКРЫТЬ",
        "УРЛОТКРОЙ"
      ],
      "DXFIN": [
        "ИМПОРТА"
      ],
      "DXFOUT": [
        "ЭКСПОРТА"
      ],
      "PASTECLIP": [
        "ВСТБУФЕР"
      ],
      "DIMSTYLE": [
        "РЗМСТИЛЬ",
        "РСТ",
        "ДИАЛРАЗМ"
      ],
      "-DIMSTYLE": [
        "-РЗМСТИЛЬ"
      ],
      "STYLE": [
        "СТИЛЬ",
        "СТ",
        "ДИАЛСТИЛЬ"
      ],
      "BLOCKSPALETTE": [
        "ПАЛБЛОКИ"
      ],
      "PURGE": [
        "ОЧИСТИТЬ",
        "ОЧ",
        "УДАЛИ"
      ],
      "-PURGE": [
        "-ОЧИСТИТЬ"
      ],
      "LAYER": [
        "СЛОЙ",
        "СЛ",
        "ДИАЛСЛОЙ"
      ],
      "LAYERCLOSE": [
        "СЛОЙЗАКРЫТЬ"
      ],
      "PROPERTIES": [
        "ОКНОСВ",
        "ИЗ",
        "ДИАЛСВОЙ",
        "ДИАЛИЗМ"
      ],
      "PROPERTIESCLOSE": [
        "ОКНОСВЗАКР",
        "ОСЗ"
      ],
      "UCS": [
        "ПСК",
        "ДИАЛПСК"
      ],
      "UCSICON": [
        "ЗНАКПСК"
      ],
      "FILL": [
        "ЗАКРАСИТЬ"
      ],
      "PLAN": [
        "ПЛАН"
      ],
      "ELEV": [
        "УРОВЕНЬ"
      ],
      "VPOINT": [
        "ТЗРЕНИЯ",
        "ДИАЛТЗРЕН",
        "ТЗ"
      ],
      "-VPOINT": [
        "-ТЗРЕНИЯ",
        "-ТЗ"
      ],
      "VIEW": [
        "ВИД",
        "ДИАЛВИД"
      ],
      "-VIEW": [
        "-ВИД"
      ],
      "3DORBIT": [
        "3DОРБИТА",
        "3О",
        "ОРБИТА",
        "3-ОРБИТА"
      ],
      "NAVVCUBE": [
        "НАВВКУБ",
        "КУБ"
      ],
      "VSCURRENT": [
        "ТЕКВИЗСТИЛЬ"
      ],
      "REGEN": [
        "РЕГЕН",
        "РГ"
      ],
      "REGENALL": [
        "ВСЕРЕГЕН",
        "ВРГ"
      ],
      "UNITS": [
        "ЕДИНИЦЫ",
        "ЕД",
        "ДИАЛЕДИН"
      ],
      "LTSCALE": [
        "ЛМАСШТАБ",
        "ЛМ"
      ],
      "AUPREC": [
        "AUPREC"
      ],
      "SETVAR": [
        "УСТПЕРЕМ",
        "УП"
      ],
      "CLEANSCREENON": [
        "ЧИСТЭКРВКЛ"
      ],
      "CLEANSCREENOFF": [
        "ЧИСТЭКРОТКЛ"
      ],
      "RIBBON": [
        "ЛЕНТА"
      ],
      "RIBBONCLOSE": [
        "ЛЕНТАЗАКР"
      ],
      "COLOR": [
        "ЦВЕТ",
        "ЦВ",
        "ДИАЛЦВЕТ"
      ],
      "-COLOR": [
        "-ЦВЕТ"
      ],
      "LINETYPE": [
        "ТИПЛИН",
        "ТЛ",
        "ДИАЛТИПЛИН"
      ],
      "-LINETYPE": [
        "-ТИПЛИН",
        "-ТЛ"
      ],
      "-LAYER": [
        "-СЛОЙ",
        "-СЛ"
      ],
      "LWEIGHT": [
        "ВЕСЛИН",
        "ВЛИ"
      ],
      "-LWEIGHT": [
        "-ВЕСЛИН"
      ],
      "BOX": [
        "ЯЩИК"
      ],
      "WEDGE": [
        "КЛИН",
        "КЛ"
      ],
      "PYRAMID": [
        "ПИРАМИДА",
        "ПИ"
      ],
      "CYLINDER": [
        "ЦИЛИНДР",
        "ЦИ"
      ],
      "CONE": [
        "КОНУС"
      ],
      "SPHERE": [
        "ШАР"
      ],
      "TORUS": [
        "ТОР"
      ],
      "REGION": [
        "ОБЛАСТЬ",
        "ОБЛ"
      ],
      "UNION": [
        "ОБЪЕДИНЕНИЕ"
      ],
      "SUBTRACT": [
        "ВЫЧИТАНИЕ",
        "ВЫЧ"
      ],
      "INTERSECT": [
        "ПЕРЕСЕЧЕНИЕ",
        "ПЕР"
      ],
      "EXTRUDE": [
        "ВЫДАВИТЬ",
        "ВЫД"
      ],
      "REVOLVE": [
        "ВРАЩАТЬ",
        "ВЩ"
      ],
      "LOFT": [
        "ПОСЕЧЕНИЯМ"
      ],
      "SWEEP": [
        "СДВИГ"
      ],
      "PRESSPULL": [
        "ВЫДАВГРАНЬ"
      ],
      "SLICE": [
        "РАЗРЕЗ",
        "РАЗ"
      ],
      "SECTION": [
        "СЕЧЕНИЕ",
        "СЕЧ"
      ],
      "FILLETEDGE": [
        "СОПРЯЖЕНИЕКРОМКИ"
      ],
      "CHAMFEREDGE": [
        "ФАСКАКРОМКИ"
      ],
      "SOLIDEDIT": [
        "РЕДТЕЛ"
      ],
      "POINT": [
        "ТОЧКА",
        "ТО"
      ],
      "DIVIDE": [
        "ПОДЕЛИТЬ",
        "ПД"
      ],
      "MEASURE": [
        "РАЗМЕТИТЬ",
        "РМ"
      ],
      "PTYPE": [
        "ТИПТОЧКИ",
        "ДИАЛТТОЧ"
      ],
      "SOLID": [
        "ФИГУРА",
        "ФИ"
      ],
      "LEADER": [
        "ВЫНОСКА"
      ],
      "MLEADER": [
        "МВЫНОСКА"
      ],
      "WIPEOUT": [
        "МАСКИРОВКА"
      ]
    },
    "keywords": {
      "3DROTATE": {
        "Copy": "Копия",
        "Reference": "Опорный",
        "Points": "Точки"
      },
      "3DMOVE": {
        "Displacement": "Смещение",
        "Base point": "Базовая",
        "Copy": "Копировать",
        "Undo": "ОТменить",
        "eXit": "выХод"
      },
      "XLINE": {
        "Hor": "Гор",
        "Ver": "Вер",
        "Ang": "Угол",
        "Bisect": "Биссект",
        "Offset": "Отступ",
        "Reference": "Базовая",
        "Through": "Точка",
        "Thru": "Точка"
      },
      "-OSNAP": {
        "ENDpoint": "КОНточка",
        "MIDpoint": "СЕРедина",
        "CENter": "ЦЕНтр",
        "NODe": "УЗЕл",
        "QUAdrant": "КВАдрант",
        "INTersection": "ПЕРесечение",
        "EXTension": "ПРОдолжение",
        "INSertion": "ТВСтавки",
        "PERpendicular": "НОРмаль",
        "TANgent": "КАСательная",
        "NEArest": "БЛИжайшая",
        "APParent": "КАЖущееся",
        "PARallel": "ПАРаллельно",
        "NONe": "НИЧего",
        "OFF": "ОТКЛ"
      },
      "LINE": {
        "Close": "Замкнуть",
        "Undo": "оТменить"
      },
      "3DFACE": {
        "Invisible": "Невидимая"
      },
      "3DPOLY": {
        "Close": "Замкнуть",
        "Undo": "Отменить"
      },
      "PLINE": {
        "Arc": "Дуга",
        "Line": "Линейный",
        "Close": "Замкнуть",
        "Halfwidth": "Полуширина",
        "Undo": "Отменить",
        "Width": "Ширина",
        "Angle": "Угол",
        "Center": "Центр",
        "Direction": "Направление",
        "Radius": "Радиус",
        "Second pt": "Вторая",
        "Length": "длИна"
      },
      "ARC": {
        "Center": "Центр"
      },
      "MOVE": {
        "Displacement": "Смещение"
      },
      "COPY": {
        "Displacement": "Смещение",
        "Exit": "Выход",
        "Undo": "Отменить"
      },
      "STRETCH": {
        "Displacement": "Смещение"
      },
      "ARCSCE": {
        "Center": "Центр"
      },
      "CIRCLE": {
        "3P": "3Т",
        "2P": "2Т",
        "Ttr": "ККР",
        "Diameter": "Диаметр"
      },
      "CIRCLED": {
        "3P": "3Т",
        "2P": "2Т",
        "Ttr": "ККР"
      },
      "FILL": {
        "0": "0",
        "1": "1",
        "ON": "Вкл",
        "OFF": "Откл"
      },
      "ELLIPSE": {
        "Arc": "Дуга",
        "Center": "Центр",
        "Centre": "Центр",
        "Rotation": "Поворот",
        "Included angle": "Внутренний",
        "Parameter": "Параметр",
        "Angle": "Угол"
      },
      "ELLIPSEC": {
        "Arc": "Дуга",
        "Center": "Центр",
        "Centre": "Центр",
        "Rotation": "Поворот",
        "Included angle": "Внутренний",
        "Parameter": "Параметр",
        "Angle": "Угол"
      },
      "ELLIPSEARC": {
        "Arc": "Дуга",
        "Center": "Центр",
        "Centre": "Центр",
        "Rotation": "Поворот",
        "Included angle": "Внутренний",
        "Parameter": "Параметр",
        "Angle": "Угол"
      },
      "SPLINE": {
        "Method": "Способ",
        "Knots": "Узлы",
        "Degree": "стеПень",
        "Fit": "Определяющие",
        "CV": "УВ",
        "Chord": "Хорда",
        "Square root": "Квадратный",
        "Uniform": "Равномерные",
        "start Tangency": "Касание",
        "end Tangency": "Касание",
        "Undo": "Отменить",
        "Close": "Замкнуть",
        "Object": "Объект"
      },
      "SPLINEDIT": {
        "Close": "Замкнуть",
        "Open": "Разомкнуть",
        "Join": "Добавить",
        "Fit data": "Определяющие",
        "Data": "точки",
        "Edit vertex": "Вершина",
        "convert to Polyline": "Полилинию",
        "Reverse": "оБратить",
        "R": "R",
        "Undo": "ОТМенить",
        "eXit": "вЫход",
        "X": "X",
        "Toggle": "пЕреключение",
        "Add": "Добавить",
        "Delete": "Удалить",
        "Move": "пЕренести",
        "Purge": "Очистить",
        "Tangents": "Касательные",
        "Elevate order": "Повысить",
        "Order": "порядок",
        "Weight": "Вес",
        "Next": "След",
        "Previous": "Пред",
        "Select point": "Выбрать",
        "Point": "dummy",
        "System default": "Умолчанию",
        "Default": "dummy",
        "After": "После",
        "Before": "До"
      },
      "PEDIT": {
        "Smooth surface": "Сгладить",
        "Desmooth": "Убрать",
        "Mclose": "Mзамкнуть",
        "Mopen": "Mразомкнуть",
        "Nclose": "Nзамкнуть",
        "Nopen": "Nразомкнуть",
        "Left": "Левая",
        "Right": "прАвая",
        "Up": "Верхняя",
        "Down": "Нижняя",
        "Close": "Замкнуть",
        "Open": "Разомкнуть",
        "Join": "Добавить",
        "Width": "Ширина",
        "Edit vertex": "Вершина",
        "Ltype gen": "Тип",
        "Reverse": "оБратить",
        "Undo": "ОТменить",
        "eXit": "выХод",
        "X": "Х",
        "Multiple": "Несколько",
        "Yes": "Да",
        "No": "Нет",
        "Jointype": "Способ",
        "Extend": "Удлинить",
        "Add": "Добавить",
        "Both": "Оба",
        "ON": "Вкл",
        "OFF": "Откл",
        "Next": "След",
        "Previous": "Пред",
        "Break": "РАзорвать",
        "Insert": "ВСтавить",
        "Move": "ПЕренести",
        "Regen": "РЕген",
        "Straighten": "ВЫпрямить",
        "Tangent": "Касательная",
        "Go": "Выполнить",
        "Fit": "СГладить",
        "Spline": "СПлайн",
        "Spline curve": "СПлайн",
        "Decurve": "Убрать",
        "Defit": "Убрать"
      },
      "BOX": {
        "Center": "Центр",
        "Cube": "Куб",
        "Length": "Длина",
        "2Point": "2Точки"
      },
      "WEDGE": {
        "Center": "Центр",
        "Cube": "Куб",
        "Length": "Длина",
        "2Point": "2Точки"
      },
      "PYRAMID": {
        "Edge": "Кромка",
        "Sides": "Стороны",
        "Inscribed": "Вписанный",
        "Circumscribed": "Описанный",
        "2Point": "2Точки",
        "Axis": "Конечная",
        "Top": "Радиус"
      },
      "CYLINDER": {
        "3P": "3Т",
        "2P": "2Т",
        "Ttr": "ККР",
        "Elliptical": "Эллиптический",
        "Diameter": "Диаметр",
        "Center": "Ц-тр",
        "2Point": "2Точки",
        "Axis": "Конечная"
      },
      "CONE": {
        "3P": "3Т",
        "2P": "2Т",
        "Ttr": "ККР",
        "Elliptical": "Эллиптический",
        "Diameter": "Диаметр",
        "Center": "Ц-тр",
        "2Point": "2Точки",
        "Axis": "Конечная",
        "Top": "Радиус"
      },
      "SPHERE": {
        "3P": "3Т",
        "2P": "2Т",
        "Ttr": "ККР",
        "Diameter": "Диаметр"
      },
      "TORUS": {
        "3P": "3Т",
        "2P": "2Т",
        "Ttr": "ККР",
        "Diameter": "Диаметр",
        "2Point": "2Точки"
      },
      "MASSPROP": {
        "Yes": "Да",
        "No": "Нет"
      },
      "RECTANG": {
        "Chamfer": "Фаска",
        "Elevation": "Уровень",
        "Fillet": "Сопряжение",
        "Thickness": "Толщина",
        "Area": "Площадь",
        "Dimensions": "Размеры",
        "Rotation": "поВорот",
        "Length": "Длина",
        "Width": "Ширина",
        "Pick": "Точки"
      },
      "POLYGON": {
        "Edge": "Сторона",
        "Inscribed": "Вписанный",
        "Circumscribed": "Описанный"
      },
      "HATCH": {
        "Properties": "Свойства",
        "Select objects": "Выбрать",
        "?": "?",
        "Solid": "Заливка",
        "Undo": "Отменить",
        "Pick internal point": "Указать"
      },
      "-HATCHEDIT": {
        "DIsassociate": "Неассоциативная",
        "Properties": "Свойства",
        "CAncel": "Отмена",
        "?": "?",
        "Solid": "Заливка"
      },
      "INSERT": {
        "?": "?",
        "Scale": "Масштаб",
        "Rotate": "Поворот"
      },
      "MINSERT": {
        "?": "?",
        "Scale": "Масштаб",
        "Rotate": "Поворот"
      },
      "BLOCK": {
        "?": "?",
        "Yes": "Да",
        "No": "Нет"
      },
      "ATTDEF": {
        "Invisible": "Скрытый",
        "Constant": "Постоянный",
        "Verify": "Контролируемый",
        "Preset": "Установленный",
        "Lock position": "Фиксированное",
        "Justify": "Выравнивание",
        "Style": "Стиль",
        "Left": "сЛева",
        "Center": "Центр",
        "Right": "впРаво",
        "Middle": "сЕредина",
        "TL": "ВЛ",
        "TC": "ВЦ",
        "TR": "ВП",
        "ML": "СЛ",
        "MC": "СЦ",
        "MR": "СП",
        "BL": "НЛ",
        "BC": "НЦ",
        "BR": "НП",
        "?": "?"
      },
      "ATTDISP": {
        "OFF": "Откл",
        "Normal": "Нормальное",
        "ON": "Вкл"
      },
      "PURGE": {
        "Blocks": "Блоки",
        "LTypes": "типыЛиний",
        "Yes": "Да",
        "No": "Нет"
      },
      "SNAP": {
        "ON": "Вкл",
        "OFF": "Откл",
        "Aspect": "Аспект"
      },
      "TEXT": {
        "Justify": "Выравнивание",
        "Style": "Стиль",
        "?": "?",
        "Left": "сЛева",
        "Center": "Центр",
        "Right": "впРаво",
        "Middle": "сЕредина",
        "TL": "ВЛ",
        "TC": "ВЦ",
        "TR": "ВП",
        "ML": "СЛ",
        "MC": "СЦ",
        "MR": "СП",
        "BL": "НЛ",
        "BC": "НЦ",
        "BR": "НП"
      },
      "MTEXT": {
        "Height": "Высота",
        "Justify": "вЫравнивание",
        "Line spacing": "Межстрочныйинтервал",
        "Rotation": "Поворот",
        "Style": "Стиль",
        "?": "?",
        "Width": "Ширина",
        "TL": "ВЛ",
        "TC": "ВЦ",
        "TR": "ВП",
        "ML": "СЛ",
        "MC": "СЦ",
        "MR": "СП",
        "BL": "НЛ",
        "BC": "НЦ",
        "BR": "НП",
        "At least": "Минимум",
        "Exactly": "Точно"
      },
      "TEXTEDIT": {
        "Undo": "Отменить",
        "Mode": "Режим",
        "Single": "Один",
        "Multiple": "Несколько"
      },
      "DIMLINEAR": {
        "Text": "Текст",
        "Angle": "Угол",
        "Horizontal": "Горизонтальный",
        "Vertical": "Вертикальный",
        "Rotated": "Повернутый"
      },
      "DIMALIGNED": {
        "Text": "Текст",
        "Angle": "Угол"
      },
      "DIMHORIZONTAL": {
        "Text": "Текст",
        "Angle": "Угол"
      },
      "DIMVERTICAL": {
        "Text": "Текст",
        "Angle": "Угол"
      },
      "DIMROTATED": {
        "Text": "Текст",
        "Angle": "Угол"
      },
      "DIMRADIUS": {
        "Text": "Текст",
        "Angle": "Угол"
      },
      "DIMDIAMETER": {
        "Text": "Текст",
        "Angle": "Угол"
      },
      "DIMANGULAR": {
        "Text": "Текст",
        "Angle": "Угол"
      },
      "DIMBASELINE": {
        "Undo": "оТменить",
        "Select": "Выбрать"
      },
      "DIMCONTINUE": {
        "Undo": "оТменить",
        "Select": "Выбрать"
      },
      "DIMSPACE": {
        "Auto": "Авто"
      },
      "-DIMSTYLE": {
        "Save": "Сохранить",
        "Restore": "Восстановить",
        "STatus": "СТатус",
        "Variables": "ПЕременные",
        "Apply": "Применить",
        "?": "?",
        "Yes": "Да",
        "No": "Нет"
      },
      "OFFSET": {
        "Through": "Через",
        "Thru": "Чрз",
        "Erase": "Удалить",
        "Layer": "Слой",
        "Yes": "Да",
        "No": "Нет",
        "Current": "Текущий",
        "Source": "Источник",
        "Exit": "Выход",
        "Multiple": "Несколько",
        "Undo": "Отменить"
      },
      "ROTATE": {
        "Copy": "Копия",
        "Reference": "Опорный",
        "Points": "Точки"
      },
      "SCALE": {
        "Copy": "Копия",
        "Reference": "Опорный",
        "Points": "Точки"
      },
      "MIRROR": {
        "Yes": "Да",
        "No": "Нет"
      },
      "JOIN": {
        "Yes": "Да",
        "No": "Нет",
        "cLose": "Замкнуть"
      },
      "ARRAY": {
        "Rectangular": "Прямоугольный",
        "PAth": "Траектория",
        "POlar": "Круговой"
      },
      "ARRAYRECT": {
        "ASsociative": "Ассоциативный",
        "COUnt": "Количество",
        "Spacing": "Интервал",
        "COLumns": "стоЛбцы",
        "Rows": "сТроки",
        "Levels": "Уровни",
        "Total": "ВСего",
        "eXit": "вЫход",
        "Unit cell": "Единица",
        "Yes": "Да",
        "No": "Нет"
      },
      "ARRAYPOLAR": {
        "ASsociative": "Ассоциативный",
        "Items": "Объекты",
        "Angle between": "уГол",
        "Fill angle": "ЗАполнить",
        "ROWs": "сТроки",
        "ROTate items": "Поворот",
        "eXit": "вЫход",
        "Yes": "Да",
        "No": "Нет"
      },
      "ARRAYPATH": {
        "ASsociative": "Ассоциативный",
        "Method": "Метод",
        "Items": "Объекты",
        "Align items": "Выравнивание",
        "eXit": "вЫход",
        "Divide": "Поделить",
        "Measure": "Разметить",
        "Fill entire path": "ЗАполнения",
        "Yes": "Да",
        "No": "Нет"
      },
      "TRIM": {
        "Undo": "Отменить",
        "Fence": "Линия",
        "Crossing": "Секрамка",
        "eRase": "уДалить",
        "cuTting": "реЖущие",
        "mOde": "Режим",
        "Quick": "Быстрый",
        "Standard": "Стандартный",
        "Edge": "Кромка",
        "Extend": "С",
        "No extend": "Без",
        "Noextend": "Без"
      },
      "EXTEND": {
        "Undo": "Отменить",
        "Fence": "Линия",
        "Crossing": "Секрамка",
        "Boundary": "Кромки",
        "mOde": "РЕжим",
        "Quick": "Быстрый",
        "Standard": "Стандартный",
        "Edge": "кРомка",
        "Extend": "С",
        "No extend": "Без",
        "Noextend": "Без"
      },
      "FILLET": {
        "Undo": "оТменить",
        "Polyline": "полИлиния",
        "Radius": "раДиус",
        "Multiple": "Несколько",
        "Trim": "оБрезка"
      },
      "CHAMFER": {
        "Undo": "оТменить",
        "Polyline": "полИлиния",
        "Distance": "Длина",
        "Multiple": "Несколько"
      },
      "BREAK": {
        "First point": "Первая"
      },
      "DIST": {
        "Multiple": "Несколько",
        "Close": "Замкнуть",
        "Length": "длИна",
        "Undo": "Отменить",
        "Total": "Всего",
        "Arc": "Дуга",
        "Line": "Линейный",
        "Angle": "Угол",
        "Center": "Центр",
        "Direction": "Направление",
        "Radius": "Радиус",
        "Second pt": "Вторая"
      },
      "AREA": {
        "Object": "Объект",
        "Add": "Добавить",
        "Subtract": "Вычесть",
        "Undo": "Отменить",
        "Total": "Всего",
        "Entity": "оБъект",
        "eXit": "выХод"
      },
      "ZOOM": {
        "All": "Все",
        "Extents": "Границы",
        "Previous": "Предыдущий",
        "Scale": "Масштаб",
        "Window": "Рамка",
        "Object": "Объект"
      },
      "UCS": {
        "Yflip": "обратитьY",
        "Xflip": "обратитьX",
        "Next": "Сменить",
        "NAmed": "именоваННая",
        "OBject": "ОБъект",
        "Previous": "преДыдущая",
        "View": "Вид",
        "World": "Мир",
        "X": "X",
        "Y": "Y",
        "Z": "Z",
        "ZAxis": "ZОсь",
        "Object": "Объект",
        "Restore": "ВОсстановить",
        "Save": "Сохранить",
        "Delete": "Удалить",
        "?": "?",
        "Yes": "Да",
        "No": "Нет",
        "Origin": "Начало",
        "Face": "Грань",
        "3point": "3точки",
        "Entity": "ПРИмитив",
        "Move": "Перенести",
        "orthoGraphic": "ОРтогональная",
        "New": "НОвая",
        "Top": "ВЕрхняя",
        "Bottom": "НИжняя",
        "Front": "ПЕредняя",
        "BAck": "ЗАдняя",
        "Left": "ЛЕвая",
        "Right": "ПРавая",
        "Zdepth": "Z-смещение"
      },
      "UNDO": {
        "BEgin": "Начало",
        "End": "Конец",
        "Mark": "Метка",
        "Back": "Обратно",
        "Group": "Группа",
        "Yes": "Да",
        "No": "Нет",
        "Auto": "Авто",
        "Control": "Управление",
        "All": "Все",
        "None": "Ничего",
        "One": "Одну",
        "Combine": "объЕдинить",
        "Layer": "Слой",
        "ON": "Вкл",
        "OFF": "Откл"
      },
      "MREDO": {
        "All": "Все",
        "Last": "Последняя"
      },
      "UCSICON": {
        "ON": "Вкл",
        "OFF": "Откл",
        "Noorigin": "Без",
        "ORigin": "Начало"
      },
      "PLAN": {
        "Current ucs": "Текущая",
        "Ucs": "Пск",
        "World": "Мир",
        "?": "?"
      },
      "VPOINT": {
        "Rotate": "Повернуть"
      },
      "VIEW": {
        "?": "?",
        "Delete": "Удалить",
        "Orthographic": "Ортогонально",
        "Restore": "Восстановить",
        "Save": "Сохранить",
        "sEttings": "Настройка",
        "Window": "Рамка",
        "Categorize": "Категории",
        "lAyer": "сЛои",
        "Ucs": "Пск",
        "Top": "сВЕрху",
        "Bottom": "сНИзу",
        "Front": "сПЕреди",
        "BAck": "сЗАди",
        "Left": "сЛЕва",
        "Right": "сПРава",
        "SWiso": "ЮЗизо",
        "SEiso": "ЮВизо",
        "NEiso": "СВизо",
        "NWiso": "СЗизо",
        "Yes": "Да",
        "No": "Нет"
      },
      "NAVVCUBE": {
        "ON": "Вкл",
        "OFF": "Откл"
      },
      "VSCURRENT": {
        "2dwireframe": "2dкаркас",
        "Hidden": "Скрытие",
        "Conceptual": "КОнцептуальный",
        "3DHIDDEN": "3DСКРЫТЫЙ"
      },
      "SETVAR": {
        "?": "?",
        "ON": "Вкл",
        "OFF": "Откл",
        "True": "Истина",
        "False": "Ложь",
        "Yes": "Да",
        "No": "Нет"
      },
      "CHPROP": {
        "Color": "Цвет",
        "LAyer": "Слой",
        "LType": "Тип",
        "ltScale": "Лмасштаб",
        "LWeight": "вЕс",
        "Thickness": "тОлщина",
        "Truecolor": "изПалитры",
        "BYLAYER": "ПОСлою",
        "RED": "Красный",
        "YELLOW": "Желтый",
        "GREEN": "Зеленый",
        "CYAN": "Голубой",
        "BLUE": "Синий",
        "MAGENTA": "Фиолетовый",
        "WHITE": "Белый",
        "BYBLOCK": "ПОБлоку",
        "?": "?"
      },
      "COLOR": {
        "Truecolor": "изПалитры",
        "BYLAYER": "ПОСлою",
        "RED": "Красный",
        "YELLOW": "Желтый",
        "GREEN": "Зеленый",
        "CYAN": "Голубой",
        "BLUE": "Синий",
        "MAGENTA": "Фиолетовый",
        "WHITE": "Белый",
        "BYBLOCK": "ПОБлоку"
      },
      "LINETYPE": {
        "?": "?",
        "Load": "Загрузить",
        "Set": "Установить",
        "Yes": "Да",
        "No": "Нет",
        "BYLAYER": "ПОСлою",
        "BYLayer": "ПОСлою"
      },
      "LWEIGHT": {
        "?": "?",
        "BYLAYER": "ПОСлою"
      },
      "-LAYER": {
        "?": "?",
        "Make": "Создать",
        "Set": "Установить",
        "New": "Новый",
        "Rename": "ПЕРеименоватЬ",
        "ON": "Вкл",
        "OFF": "Откл",
        "Color": "Цвет",
        "Ltype": "Тип",
        "LWeight": "вЕс",
        "LOck": "Блок",
        "Unlock": "рАзблок",
        "DELete": "Удалить",
        "Truecolor": "изПалитры",
        "RED": "Красный",
        "YELLOW": "Желтый",
        "GREEN": "Зеленый",
        "CYAN": "Голубой",
        "BLUE": "Синий",
        "MAGENTA": "Фиолетовый",
        "WHITE": "Белый",
        "Yes": "Да",
        "No": "Нет"
      },
      "EXTRUDE": {
        "MOde": "РEжим",
        "SOlid": "Тело",
        "SUrface": "Поверхность",
        "Direction": "Направление",
        "Path": "Траектория",
        "Taper": "Угол",
        "Expression": "Выражение",
        "Yes": "Да",
        "No": "Нет"
      },
      "REVOLVE": {
        "MOde": "РEжим",
        "SOlid": "Тело",
        "SUrface": "Поверхность",
        "Object": "оБъект",
        "X": "X",
        "Y": "Y",
        "Z": "Z",
        "STart": "Начальный",
        "Reverse": "оБратить",
        "EXpression": "ВЫражение",
        "Yes": "Да",
        "No": "Нет"
      },
      "SWEEP": {
        "MOde": "РEжим",
        "SOlid": "Тело",
        "SUrface": "Поверхность",
        "Alignment": "вЫравнивание",
        "Base": "Базовая",
        "Scale": "Масштаб",
        "Twist": "Закручивание",
        "Yes": "Да",
        "No": "Нет",
        "Reference": "Опорный",
        "Expression": "Выражение",
        "Bank": "Перекос",
        "EXpression": "ВЫражение"
      },
      "LOFT": {
        "POint": "ТОчка",
        "Join": "СОединить",
        "MOde": "реЖим",
        "SOlid": "Тело",
        "SUrface": "Поверхность",
        "Guides": "Направляющие",
        "Path": "Траектория",
        "Cross": "Сечения",
        "Settings": "ПАраметры",
        "COntinuity": "НЕПрерывность",
        "Bulge": "Величина",
        "G0": "G0",
        "G1": "G1"
      },
      "PRESSPULL": {
        "Multiple": "Несколько"
      },
      "SLICE": {
        "Object": "Объект",
        "Surface": "Поверхность",
        "Zaxis": "Zось",
        "View": "Вид",
        "XY": "XY",
        "YZ": "YZ",
        "ZX": "ZX",
        "3points": "3точки",
        "Both": "Обе"
      },
      "SECTION": {
        "Object": "Объект",
        "Zaxis": "Zось",
        "View": "Вид",
        "XY": "XY",
        "YZ": "YZ",
        "ZX": "ZX",
        "3points": "3точки"
      },
      "FILLETEDGE": {
        "Chain": "Цепь",
        "Loop": "Контур",
        "Radius": "РАдиус",
        "Edge": "РЕбро",
        "Expression": "Выражение",
        "Accept": "Принять",
        "Next": "Далее",
        "eXit": "выХод"
      },
      "CHAMFEREDGE": {
        "Loop": "КОнтур",
        "Distance": "Расстояние",
        "Edge": "Кромка",
        "Expression": "Выражение",
        "Accept": "Принять",
        "Next": "Далее"
      },
      "SOLIDEDIT": {
        "Face": "Грань",
        "Edge": "Ребро",
        "Body": "Тело",
        "Undo": "Отменить",
        "eXit": "выХод",
        "Extrude": "Выдавить",
        "Move": "пеРенести",
        "Rotate": "Повернуть",
        "Offset": "Сместить",
        "Taper": "коНус",
        "Delete": "Удалить",
        "Copy": "Копировать",
        "coLor": "Цвет",
        "mAterial": "Материал",
        "Remove": "Исключить",
        "Add": "Добавить",
        "ALL": "Все",
        "Crossing": "Секрамка",
        "Fence": "Линия",
        "CPolygon": "СМн-угол",
        "Path": "Траектория",
        "Axis": "Объект",
        "View": "Вид",
        "Xaxis": "Xось",
        "Yaxis": "Yось",
        "Zaxis": "Zось",
        "2points": "2точки",
        "Reference": "Опорный"
      },
      "DIVIDE": {
        "Block": "Блок",
        "Yes": "Да",
        "No": "Нет"
      },
      "MEASURE": {
        "Block": "Блок",
        "Yes": "Да",
        "No": "Нет"
      },
      "LEADER": {
        "Annotation": "Надпись",
        "Format": "Формат",
        "Undo": "Отменить",
        "Spline": "Сплайн",
        "STraight": "Отрезки",
        "Arrow": "сТрелка",
        "None": "Ничего",
        "Exit": "выХод",
        "Copy": "Копировать",
        "Mtext": "Мтекст"
      },
      "MLEADER": {
        "Text": "Текста",
        "Landing": "пОлка",
        "Content": "Вначале",
        "Options": "Параметры",
        "arrowHead": "Стрелка",
        "Mtext": "Мтекст",
        "End": "Конец",
        "Leader": "Тип",
        "lAnding": "пОлка",
        "Maxpoints": "Максимум",
        "First": "Первый",
        "Second": "Второй",
        "eXit": "выХода",
        "Straight": "Прямая",
        "sPline": "Сплайн",
        "None": "Нет",
        "Yes": "Да",
        "No": "Нет",
        "Block": "Блок"
      },
      "WIPEOUT": {
        "Frames": "Контуры",
        "Polyline": "Полилиния",
        "Undo": "Отменить",
        "Close": "Закрыть",
        "ON": "Вкл",
        "OFF": "Откл",
        "Display": "оТображать",
        "Yes": "Да",
        "No": "Нет"
      }
    },
    "promptKeywords": {
      "mleaderTextCornerOr": {
        "Text": "Текста",
        "arrowHead": "Стрелка",
        "Landing": "пОлка",
        "Options": "Параметры"
      },
      "mleaderTextCornerOrTyped": {
        "arrowHead": "Стрелка",
        "Landing": "пОлка",
        "Options": "Параметры"
      },
      "mleaderBlockInsertionOr": {
        "arrowHead": "Стрелка",
        "Landing": "пОлка",
        "Options": "Параметры"
      },
      "mleaderOption": {
        "Content": "Содержимого"
      },
      "mleaderContentType": {
        "Mtext": "Мтекст",
        "None": "Нет"
      },
      "loftOption": {
        "MOde": "РЕжим"
      },
      "extrudePathOr": {
        "Taper": "Угол"
      },
      "loftGuideProfiles": {
        "Join": "Добавить"
      },
      "selectObjectsOrPickInternalPoint": {
        "Pick internal point": "Указать",
        "Undo": "Отменить"
      },
      "pickInternalPointOr": {
        "Select objects": "Выбрать",
        "Undo": "Отменить"
      },
      "peditMeshOption": {
        "eXit": "выХод",
        "X": "Х",
        "Undo": "Отменить"
      },
      "peditMeshVertexOption": {
        "Regen": "РЕген",
        "Previous": "Пред",
        "Move": "ПЕренести",
        "eXit": "выХод"
      },
      "selectObjects": {
        "Window": "Рамка",
        "Last": "Последний",
        "Crossing": "Секрамка",
        "BOX": "БОКС",
        "ALL": "Все",
        "Fence": "Линия",
        "WPolygon": "РМн-угол",
        "CPolygon": "СМн-угол",
        "Add": "Добавить",
        "Remove": "Исключить",
        "Previous": "Текущий",
        "Undo": "Отменить",
        "AUto": "Авто",
        "SIngle": "Единственный",
        "SUbobject": "ПОДобъект",
        "Object": "Объект"
      },
      "specifyNextFencePointOr": {
        "Undo": "Отменить"
      },
      "viewOrthographic": {
        "Top": "сВерху",
        "Left": "сЛева",
        "Right": "сПрава"
      },
      "ucsNewUcs": {
        "ZAxis": "ZОсь"
      },
      "ucsOrthographic": {
        "Top": "сВерху",
        "Front": "сПереди",
        "BAck": "сЗади",
        "Left": "сЛева",
        "Right": "спРава",
        "Bottom": "сНизу"
      },
      "specifyNextPointOrClose": {
        "Undo": "Отменить"
      },
      "specifyEndpointOfLineOr": {
        "Undo": "Отменить"
      },
      "select2dPolylineOr": {
        "Radius": "Радиус"
      },
      "selectSecondObjectOrApplyCornerOr": {
        "Radius": "Радиус"
      },
      "specifyEndpointOfArcOr": {
        "Close": "Замкнуть",
        "Arc": "Дуга",
        "Undo": "Отменить",
        "Length": "Длина"
      },
      "plineNextPointOr": {
        "Line": "Линейный"
      },
      "specifyFirstCornerPointOr": {
        "Width": "Ширина"
      },
      "specifyAxisEndpointOfEllipticalArcOr": {
        "Centre": "Центр"
      },
      "splineditOptionClosed": {
        "convert to Polyline": "ПОлилиния",
        "Edit vertex": "Вершина",
        "Reverse": "оБратить",
        "eXit": "вЫход",
        "Open": "Разомкнуть"
      },
      "peditOption": {
        "eXit": "выХод"
      },
      "peditMultipleOption": {
        "eXit": "выХод",
        "Width": "Ширина"
      },
      "peditOption3d": {
        "Join": "Добавить",
        "eXit": "выХод"
      },
      "peditWalkOption": {
        "eXit": "выХод"
      },
      "enterFitDataOption": {
        "Add": "Добавить",
        "Open": "Разомкнуть",
        "Move": "ПЕренести",
        "X": "Х",
        "Delete": "Удалить",
        "Tangents": "Касательные"
      },
      "enterVertexEditingOption": {
        "X": "X",
        "Width": "Ширина"
      },
      "specifyNewLocationOr": {
        "eXit": "выХод",
        "X": "Х"
      },
      "enterNewWeightOr": {
        "eXit": "выХод",
        "X": "Х"
      },
      "selectSplineFitPolyline": {
        "Undo": "Отменить"
      },
      "selectOpenCurvesToJoinToSource": {
        "Undo": "Отменить"
      },
      "selectObjectsOr": {
        "mOde": "РЕжим"
      },
      "selectEdgesOr": {
        "mOde": "РЕжим"
      },
      "selectFacesOr": {
        "Undo": "Отменить"
      },
      "removeFacesOr": {
        "Undo": "Отменить"
      },
      "leaderFormatOption": {
        "None": "Ничего"
      }
    },
    "prompts": {
      "specifyAngleStartPointOrAngle": "Точка на первом луче угла или угол",
      "pickRotationAxis": "Ось вращения",
      "specifyMovePointOr": "Точка переноса или",
      "ucsFaceFlipAccept": "принять",
      "ucsFaceAccept": "принять",
      "ucsFaceFlip": "Задайте параметр",
      "pickInternalPointOr": "Укажите внутреннюю точку или",
      "selectObjectsOrPickInternalPoint": "Выберите объекты или",
      "enterMeshSizeM": "Размер сети в направлении M",
      "enterMeshSizeN": "Размер сети в направлении N",
      "specifyMeshVertex": [
        "Положение вершины (",
        [
          "m"
        ],
        ", ",
        [
          "n"
        ],
        ")"
      ],
      "peditMeshOption": "Задайте параметр",
      "peditMeshVertexOption": "Задайте параметр",
      "leftShort": "Л",
      "rightShort": "А",
      "upShort": "В",
      "downShort": "Н",
      "length": "Длина",
      "width": "Ширина",
      "angle": "Угол",
      "trackingOffset": "Смещение",
      "center": "Центр",
      "radius": "Радиус",
      "diameter": "Диаметр",
      "height": "Высота",
      "firstPoint": "Первая точка",
      "secondPoint": "Вторая точка",
      "thirdPoint": "Третья точка",
      "startPoint": "Начальная точка",
      "centerPoint": "Центральная точка",
      "endPoint": "Конечная точка",
      "axisEndpoint": "Конечная точка оси",
      "otherAxisEndpoint": "Вторая конечная точка оси",
      "endpointOfAxis": "Конечная точка оси",
      "distanceToOtherAxis": "Длина другой оси",
      "rotationAroundMajorAxis": "Поворот относительно главной оси",
      "startAngle": "Начальный угол",
      "endAngle": "Конечный угол",
      "startParameter": "Начальный параметр",
      "endParameter": "Конечный параметр",
      "includedAngle": "Центральный угол",
      "splineStartTangent": "Касательная в начальной точке",
      "splineEndTangent": "Касательная в конечной точке",
      "splineDegree": "Введите порядок сплайна",
      "firstCorner": "Первый угол",
      "otherCorner": "Противоположный угол",
      "rectangleElevation": "Уровень прямоугольников",
      "rectangleThickness": "Толщина прямоугольников",
      "rectangleFirstChamfer": "Длина первой фаски прямоугольников",
      "rectangleSecondChamfer": "Длина второй фаски прямоугольников",
      "rectangleFillet": "Радиус сопряжения прямоугольников",
      "rectangleLineWidth": "Ширина линии прямоугольников",
      "rectangleArea": "Введите площадь прямоугольника в текущих единицах",
      "rectangleAreaBasis": "Вычислять размеры прямоугольника на основе параметра",
      "rectangleLength": "Введите длину прямоугольника",
      "rectangleWidth": "Введите ширину прямоугольника",
      "rectangleDimensionLength": "Длина прямоугольника",
      "rectangleDimensionWidth": "Ширина прямоугольника",
      "rectangleRotation": "Укажите угол поворота или",
      "numberOfSides": "Число сторон",
      "patternName": "Имя образца",
      "patternScale": "Масштаб штриховки",
      "patternAngle": "Наклон штриховки",
      "patternScaleVaries": "Задайте масштаб образца",
      "patternAngleVaries": "Задайте угол для образца",
      "selectHatchObjects": "Выберите объекты штриховки",
      "enterHatchOption": "Задайте параметр штриховки",
      "enterHatchOptionSet": "Задайте параметр штриховки",
      "hatchOptionSetDefault": "Свойства",
      "hatchPatternVaries": "переменная",
      "hatchValueVaries": "переменная",
      "blockName": "Имя блока или",
      "blockExists": [
        "Блок \"",
        [
          "name"
        ],
        "\" уже существует. Переопределить его?"
      ],
      "redefineIt": "Переопределить его?",
      "blocksToList": "Имена каких блоков вывести",
      "purgeType": "Укажите тип неиспользуемых объектов для удаления",
      "purgeNames": "Введите удаляемые имена",
      "purgeVerify": "Запрашивать подтверждение на удаление каждого элемента?",
      "massPropWriteFile": "Записать результаты анализа в файл?",
      "purgeBlock": [
        "Удалить блок «",
        [
          "name"
        ],
        "»?"
      ],
      "purgeLinetype": [
        "Удалить тип линий «",
        [
          "name"
        ],
        "»?"
      ],
      "insertionBasePoint": "Задайте базовую точку вставки",
      "insertionPoint": "Укажите точку вставки или",
      "specifyInsertionPoint": "Точка вставки",
      "insertScale": "Масштаб по осям XYZ",
      "insertRotation": "Угол поворота",
      "insertXScale": "Введите масштаб по оси X, укажите второй угол или [Угол/XYZ]",
      "insertYScale": "Масштаб по оси Y",
      "minsertRows": "Число рядов (---)",
      "minsertColumns": "Число столбцов (|||)",
      "minsertRowDistance": "Расстояние между рядами или размер ячейки (---)",
      "minsertOppositeCorner": "Противоположный угол",
      "minsertColumnDistance": "Расстояние между столбцами (|||)",
      "attributeTag": "Тег атрибута",
      "attributePrompt": "Подсказка атрибута",
      "attributeDefault": "Значение атрибута по умолчанию",
      "attributeValue": "Значение атрибута",
      "attributeValuePrompt": [
        [
          "prompt"
        ]
      ],
      "attdefModes": "Введите название изменяемого режима",
      "attdefDone": "готово",
      "definitionTag": "Тег",
      "definitionPrompt": "Подсказка",
      "definitionDefault": "По умолчанию",
      "textStartPoint": "Укажите начальную точку текста",
      "textHeight": "Высота",
      "textRotation": "Угол поворота текста",
      "text": "Текст",
      "justify": "Выравнивание",
      "styleName": "Имя стиля",
      "mtextFirstCorner": "Первый угол",
      "mtextOppositeCorner": "Противоположный угол",
      "mtextRotation": "Угол поворота",
      "mtextWidth": "Ширина",
      "mtextLineSpacing": "Задайте множитель или значение межстрочного интервала",
      "mtextLine": "МТекст",
      "firstExtensionOrigin": "Начало первой выносной линии или <выбрать объект>",
      "secondExtensionOrigin": "Начало второй выносной линии",
      "alignedSecondExtensionOrigin": "Начало второй выносной линии",
      "dimensionLineLocation": "Положение размерной линии",
      "dimensionLineAngle": "Угол поворота размерной линии",
      "dimensionText": "Размерный текст",
      "dimensionTextAngle": "Угол поворота размерного текста",
      "angleVertex": "Вершина угла",
      "firstAngleEndpoint": "Первая конечная точка угла",
      "secondAngleEndpoint": "Вторая конечная точка угла",
      "circleSecondAngleEndpoint": "Вторая конечная точка угла",
      "dimensionArcLocation": "Укажите положение размерной дуги",
      "dimensionSpacing": "Введите значение",
      "offsetDistance": "Расстояние смещения",
      "basePoint": "Базовая точка",
      "fromOffset": "<Смещение>",
      "pointFilterOf": "",
      "pointFilterNeed": [
        "(требуется ",
        [
          "axes"
        ],
        ")"
      ],
      "distance": "Расстояние",
      "rotationAngle": "Угол поворота",
      "referenceAngle": "Опорный угол",
      "newAngle": "Новый угол",
      "scaleFactor": "Масштаб",
      "referenceLength": "Длина опорного отрезка",
      "newLength": "Новая длина",
      "mirrorFirstPoint": "Первая точка оси отражения",
      "mirrorSecondPoint": "Вторая точка оси отражения",
      "columns": "Столбцы",
      "rows": "Строки",
      "columnSpacing": "Расстояние между столбцами",
      "rowSpacing": "Расстояние между строками",
      "levels": "Уровни",
      "levelSpacing": "Расстояние между уровнями",
      "items": "Элементы",
      "fillAngle": "Угол заполнения",
      "spacing": "Интервал",
      "filletRadius": "Радиус сопряжения",
      "firstDistance": "Первая длина фаски",
      "secondDistance": "Вторая длина фаски",
      "clipboardBasePoint": "Базовая точка",
      "lengthen": "Увеличить",
      "move": "Перенести",
      "bulge": "Величина прогиба",
      "ucsOrigin": "Начало ПСК или",
      "ucsXAxisPoint": "Точка на оси X или",
      "ucsXYPlanePoint": "Точка на плоскости XY или",
      "ucsRotationX": "Угол поворота вокруг оси X",
      "ucsRotationY": "Угол поворота вокруг оси Y",
      "ucsRotationZ": "Угол поворота вокруг оси Z",
      "ucsZAxisOrigin": "Новое начало координат или",
      "ucsZAxisPoint": "Точка на положительном луче оси Z",
      "ucsRestoreName": "Имя ПСК для восстановления или",
      "ucsSaveName": "Имя для сохранения текущей ПСК или",
      "ucsDeleteNames": "Имена ПСК для удаления",
      "ucsListNames": "Имена ПСК для вывода",
      "ucsAccept": "принять",
      "ucsNone": "нет",
      "ucsReplace": [
        "ПСК \"",
        [
          "name"
        ],
        "\" уже существует. Заменить ее?"
      ],
      "ucsAlignObject": "Выберите объект для задания ПСК",
      "ucsNewUcs": "Укажите начало новой ПСК или",
      "ucsNewOrigin": "Новое начало координат",
      "ucsMoveOrigin": "Новое начало координат или",
      "ucsZdepth": "Смещение по Z",
      "ucsOrthographic": "Задайте параметр",
      "ucs3XAxisPoint": "Точка на положительном луче оси X",
      "ucs3XYPlanePoint": "Точка на положительном луче оси Y в плоскости XY ПСК",
      "ucsTop": "Сверху",
      "ucsBottom": "Снизу",
      "ucsFront": "Спереди",
      "ucsBack": "Сзади",
      "ucsLeft": "Слева",
      "ucsRight": "Справа",
      "ucsSelectFace": "Выберите грань тела, поверхности или сетки",
      "undoCount": "Количество отменяемых операций или",
      "undoEverything": "Метка не найдена. \nДанная операция отменит все. Продолжить?",
      "mredoCount": "Количество операций или",
      "undoYes": "Д",
      "undoControl": "Задайте параметр управления отменой",
      "undoCombine": "Объединить операции зумирования и панорамирования?",
      "undoLayer": "Объединить операции диалогового окна слоев?",
      "undoAuto": "Задайте состояние режима автоотмены",
      "undoOn": "Вкл",
      "undoOff": "Откл",
      "panBasePoint": "Базовая точка или смещение",
      "planUcsName": "Имя ПСК или",
      "planCurrent": "Текущая",
      "zoomCornerOr": "Укажите угол рамки, введите масштаб (nX или nXП), или",
      "zoomScaleFactor": "Масштабный коэффициент (nX или nXП)",
      "viewOption": "Задайте параметр",
      "viewOrthographic": "Задайте параметр",
      "viewListNames": "Имена каких видов вывести",
      "viewDeleteNames": "Имена видов для удаления",
      "viewRestoreName": "Имя вида для восстановления",
      "viewSaveName": "Имя вида для сохранения",
      "viewReplace": [
        "Вид \"",
        [
          "name"
        ],
        "\" уже существует.  Заменить его?"
      ],
      "elevDefaultElevation": "Новый уровень по умолчанию",
      "elevDefaultThickness": "Новая толщина по умолчанию",
      "ltscaleFactor": "Новый масштаб типа линий",
      "enterNewValueFor": [
        "Новое значение ",
        [
          "name"
        ]
      ],
      "enterNewValueForOrNone": [
        "Новое значение ",
        [
          "name"
        ],
        ", или . если нет"
      ],
      "enterVariableName": "Имя переменной или",
      "enterVariablesToList": "Список переменных для вывода",
      "pressEnterToContinue": "Нажмите ENTER для продолжения",
      "osnapModes": "Список режимов объектной привязки",
      "snapSpacingOr": "Шаг привязки или",
      "snapAspect": "А",
      "snapHorizontalSpacing": "Шаг по горизонтали",
      "snapVerticalSpacing": "Шаг по вертикали",
      "defaultObjectColor": "Цвет объектов по умолчанию",
      "trueColor": "Компоненты R,G,B",
      "linetypeName": "Имя типа линий или",
      "linetypeListNames": "Имена каких типов линий вывести",
      "linetypeFileToList": "Из какого файла извлечь список имен типов линий",
      "linetypesToLoad": "Какие типы линий загрузить",
      "layerNamesToList": "Имена каких слоев вывести",
      "layerToMake": "Введите имя нового слоя (этот слой станет текущим)",
      "layerToSet": "Имя слоя для установки текущим или",
      "layerSelectObject": "выбрать объект",
      "newLayerNames": "Имя нового слоя(ев)",
      "renamedLayerName": "Новое имя элемента слой",
      "oldLayerName": "Старое имя элемента слой",
      "layersToTurnOn": "Список имен слоев для включения",
      "layersToTurnOff": "Список имен слоев для отключения или",
      "layersToLock": "Список имен слоев для блокирования или",
      "layersToUnlock": "Список имен слоев для разблокирования или",
      "layerSelectObjects": "выбрать объекты",
      "currentLayerOff": [
        "Отключить слой \"",
        [
          "name"
        ],
        "\" (ТЕКУЩИЙ слой)?"
      ],
      "layerColor": "Новый цвет",
      "layersForColor": [
        "Список имен слоев для присвоения цвета ",
        [
          "color"
        ]
      ],
      "layerLinetype": "Введите имя загруженного типа линий или",
      "layersForLinetype": [
        "Список имен слоев для присвоения типа линий \"",
        [
          "name"
        ],
        "\""
      ],
      "layerLineweight": "Вес линий (0.0мм - 2.11мм)",
      "layersForLineweight": [
        "Список имен слоев для присвоения веса линий ",
        [
          "value"
        ],
        "мм"
      ],
      "layersToDelete": "Слои для удаления",
      "currentLayerOffNo": "Н",
      "linetypeFileToSearch": "В каком файле проводить поиск",
      "reloadLinetype": [
        "Тип линий \"",
        [
          "name"
        ],
        "\" уже загружен. Перезагрузить его?"
      ],
      "defaultLineweight": "Вес линий по умолчанию для новых объектов или",
      "idPoint": "Точка",
      "distSecondPointOr": "Вторая точка или",
      "specifyLengthOfLine": "Длина линейного сегмента",
      "polylineStartingWidth": "Начальная ширина",
      "polylineEndingWidth": "Конечная ширина",
      "polylineStartingHalfWidth": "Начальная полуширина",
      "polylineEndingHalfWidth": "Конечная полуширина",
      "fillMode": "Выберите режим",
      "matchpropSource": "Выберите исходный объект",
      "matchpropDestination": "Выберите целевой объект(ы)",
      "propertyToChange": "Укажите изменяемое свойство",
      "newColor": "Новый цвет",
      "newLayerName": "Имя нового слоя",
      "newLinetypeName": "Имя нового типа линий",
      "newLineweight": "Новый вес линий",
      "newThickness": "Толщина",
      "newLinetypeScale": "Масштаб типа линий",
      "viewPoint": "Задайте точку обзора",
      "specifyViewPointOr": "Задайте точку обзора или",
      "attributeVisibilitySetting": "Состояние видимости атрибута",
      "selectAnnotationObjectOr": "Выберите аннотационный объект или",
      "selectBlockReference": "Выберите вхождение блока",
      "selectABlock": "Выберите блок",
      "textEditModeOption": "Вариант режима редактирования текста",
      "viewAngleInPlane": "Угол в плоскости XY относительно оси X",
      "viewAngleFromPlane": "Угол с плоскостью XY",
      "boxFirstCornerOr": "Первый угол или",
      "boxOtherCornerOr": "Другой угол или",
      "boxCenter": "Центр",
      "boxCornerOr": "Угол или",
      "boxLength": "Длина",
      "boxWidth": "Ширина",
      "boxHeightOr": "Высота или",
      "boxHeightNoDefaultOr": "Высота или",
      "pyramidCenterOr": "Центральная точка основания или",
      "specifyBaseRadiusOr": "Радиус основания или",
      "pyramidInscribedRadiusOr": "Радиус основания или",
      "specifyBaseRadiusNoDefaultOr": "Радиус основания или",
      "pyramidBaseRadiusOr": "Радиус основания или",
      "solidHeightTopOr": "Высота или",
      "solidHeightOr": "Высота или",
      "specifyAxisEndpoint": "Конечная точка оси",
      "specifyTopRadius": "Радиус верхнего основания",
      "sphereCenterOr": "Центр или",
      "specifyRadiusOr": "Радиус или",
      "specifyRadiusNoDefaultOr": "Радиус или",
      "torusDiameter": "Диаметр тора",
      "tubeRadiusOr": "Радиус полости или",
      "tubeRadiusNoDefaultOr": "Радиус полости или",
      "tubeDiameter": "Диаметр полости",
      "roundBaseCenterOr": "Центр основания или",
      "specifyDiameter": "Диаметр",
      "specifyThirdPoint": "Третья точка",
      "firstEndOfDiameter": "Первая конечная точка диаметра",
      "secondEndOfDiameter": "Вторая конечная точка диаметра",
      "firstTangentPoint": "Укажите на объекте точку для первой касательной",
      "secondTangentPoint": "Укажите на объекте точку для второй касательной",
      "firstAxisEndpointOr": "Конечная точка первой оси или",
      "otherFirstAxisEndpoint": "Вторая конечная точка первой оси",
      "secondAxisEndpoint": "Конечная точка второй оси",
      "specifyCenterPoint": "Центральная точка",
      "distanceToFirstAxis": "Расстояние до первой оси",
      "specifyFirstPoint": "Первая точка",
      "specifyNextPointOr": "Следующая точка или",
      "specifyNextPointOrClose": "Следующая точка или",
      "plineNextPointOr": "Следующая точка или",
      "specifyNextPointOrTotal": "Следующая точка или",
      "lengthOfLine": "Длина отрезка",
      "specifyStartPoint": "Начальная точка",
      "specifyStartPointOfPolyline": "Начальная точка полилинии",
      "specifyEndpointOfArcOr": "Укажите конечную точку дуги (удерживайте клавишу CTRL для переключения направления) или",
      "specifyCenterPointForCircleOr": "Центр круга или",
      "specifyRadiusOfCircleOr": "Радиус круга или",
      "specifyRadiusOfCircle": "Радиус круга",
      "specifyRadiusOfCircleTtr": "Радиус круга",
      "enterNumberOfSides": "Число сторон",
      "specifyCenterOfPolygonOr": "Укажите центр многоугольника или",
      "enterAnOption": "Задайте параметр",
      "textJustifyOption": "Задайте параметр",
      "ucsiconOption": "Задайте параметр",
      "navvcubeOption": "Задайте параметр",
      "vscurrentOption": "Выберите вариант",
      "vscurrent2dWireframe": "2dкаркас",
      "vscurrentHidden": "Скрытие линий",
      "vscurrentConceptual": "Концептуальный",
      "inscribedShort": "В",
      "circumscribedShort": "О",
      "specifyFirstEndpointOfEdge": "Первая конечная точка стороны",
      "specifySecondEndpointOfEdge": "Вторая конечная точка стороны",
      "polygonFirstEndpointOfEdge": "Первая конечная точка стороны",
      "polygonSecondEndpointOfEdge": "Вторая конечная точка стороны",
      "specifyAxisEndpointOfEllipseOr": "Конечная точка оси эллипса или",
      "specifyAxisEndpointOfEllipticalArcOr": "Конечная точка оси эллиптической дуги или",
      "specifyCenterOfEllipse": "Центр эллипса",
      "specifyCenterOfEllipticalArc": "Центр эллиптической дуги",
      "specifyOtherEndpointOfAxis": "Вторая конечная точка оси",
      "specifyEndpointOfAxis": "Конечная точка оси",
      "specifyDistanceToOtherAxisOr": "Длина другой оси или",
      "specifyRotationAroundMajorAxis": "Поворот относительно главной оси",
      "specifyStartAngleOr": "Начальный угол или",
      "specifyEndAngleOr": "Конечный угол или",
      "specifyStartParameterOr": "Начальный параметр или",
      "specifyEndParameterOr": "Конечный параметр или",
      "specifyIncludedAngleForArc": "Внутренний угол дуги",
      "specifyFirstPointOr": "Первая точка или",
      "enterSplineCreationMethod": "Введите способ создания сплайнов",
      "enterKnotParameterization": "Задайте узловую параметризацию",
      "knotsChord": "Хорда",
      "knotsSquareRoot": "Квадратный корень",
      "knotsUniform": "Равномерные",
      "enterDegreeOfSpline": "Введите порядок сплайна",
      "enterNextPoint": "Следующая точка",
      "enterNextPointOr": "Следующая точка или",
      "enterThirdPointOr": "Следующая точка или",
      "enterThirdCvPointOr": "Следующая точка или",
      "specifyStartTangent": "Касательная в начальной точке",
      "specifyEndTangent": "Касательная в конечной точке",
      "specifyDiameterOfCircle": "Диаметр круга",
      "specifyFirstEndPointOfDiameter": "Первая конечная точка диаметра круга",
      "specifySecondEndPointOfDiameter": "Вторая конечная точка диаметра круга",
      "specifyFirstPointOnCircle": "Первая точка круга",
      "specifySecondPointOnCircle": "Вторая точка круга",
      "specifyThirdPointOnCircle": "Третья точка круга",
      "specifyFirstTangentOfCircle": "Укажите точку на объекте, задающую первую касательную",
      "specifySecondTangentOfCircle": "Укажите точку на объекте, задающую вторую касательную",
      "specifySecondPoint": "Вторая точка",
      "secondPointOfDistance": " Вторая точка",
      "clarifyKeyword": [
        [
          "keywords"
        ],
        "?"
      ],
      "specifyFirstCornerPointOr": "Укажите точку первого угла или",
      "areaFirstCornerPointOr": "Укажите точку первого угла или",
      "addModeNextPointOr": " (Режим добавления)Следующая точка или",
      "subtractModeNextPointOr": " (Режим вычитания)Следующая точка или",
      "addModeNextPointOrTotal": " (Режим добавления)Следующая точка или",
      "subtractModeNextPointOrTotal": " (Режим вычитания)Следующая точка или",
      "addModeSelectObjects": "(Режим добавления) Выберите объекты",
      "subtractModeSelectObjects": "(Режим вычитания) Выберите объекты",
      "specifyOtherCornerPointOr": "Укажите точку второго угла или",
      "specifyStartPointOfArcOr": "Начальная точка дуги или",
      "specifySecondPointOfArcOr": "Вторая точка дуги или",
      "specifyEndPointOfArc": "Конечная точка дуги",
      "specifyCenterPointOfArc": "Укажите центральную точку дуги",
      "plineCenterPointOfArc": "Центр дуги",
      "specifyIncludedAngle": "Центральный угол",
      "specifyRadiusOfArc": "Радиус дуги",
      "specifyDirectionOfChordForArc": "Укажите направление хорды для дуги (удерживайте клавишу CTRL для переключения направления)",
      "specifyIncludedAngleCtrl": "Укажите центральный угол (удерживайте клавишу CTRL для переключения направления)",
      "specifyLengthOfChordCtrl": "Укажите длину хорды (удерживайте клавишу CTRL для переключения направления)",
      "specifyTangentDirectionForStartPointOfArc": "Направление касательной для начальной точки дуги",
      "specifyEndpointOfTheArcCtrl": "Укажите конечную точку дуги (удерживайте клавишу CTRL для переключения направления)",
      "specifySecondPointOnArc": "Вторая точка дуги",
      "specifyStartPointOfArc": "Начальная точка дуги",
      "specifyEndPointOfArcCtrl": "Укажите конечную точку дуги (удерживайте клавишу CTRL для переключения направления)",
      "selectObjects": "Выберите объекты",
      "removeObjects": "Выберите объекты для исключения",
      "specifyFirstCorner": "Первый угол",
      "specifyOppositeCorner": "Противоположный угол",
      "specifyFirstFencePoint": "Укажите первую точку линии выбора или создайте динамическую рамку курсором",
      "specifyNextFencePointOr": "Укажите следующую точку линии выбора или",
      "firstPolygonPoint": "Укажите первую точку многоугольника или создайте динамическую рамку курсором",
      "specifyEndpointOfLineOr": "Конечная точка отрезка или",
      "specifyBasePointOr": "Базовая точка или",
      "copyBasePointOr": "Базовая точка или",
      "copyDisplacement": "Смещение",
      "specifyDisplacement": "Укажите смещение",
      "specifySecondPointOr": "Вторая точка или",
      "useFirstPointAsDisplacement": "считать смещением первую точку",
      "copyUseFirstPoint": "использовать для смещения первую точку",
      "useXScaleFactor": "равен масштабу по X",
      "copySecondPointOr": "Укажите вторую точку или",
      "specifyBasePoint": "Базовая точка",
      "specifyRotationAngleOr": "Угол поворота или",
      "specifyTheReferenceAngle": "Опорный угол",
      "specifyTheNewAngle": "Новый угол",
      "specifyTheNewAngleOr": "Новый угол или",
      "specifyScaleFactorOr": "Масштаб или",
      "specifyReferenceLength": "Длина опорного отрезка",
      "specifyNewLengthOr": "Новая длина или",
      "specifyFirstPointOfMirrorLine": "Первая точка оси отражения",
      "specifySecondPointOfMirrorLine": "Вторая точка оси отражения",
      "eraseSourceObjects": "Удалить исходные объекты?",
      "selectSourceOrMultipleToJoin": "Выберите исходный объект или несколько объектов для присоединения",
      "selectObjectsToJoin": "Выберите объекты для объединения",
      "convertCombinedArcsToCircle": "Объединенные сегменты дуги образуют окружность.  Преобразовать в окружность?",
      "selectOpenCurvesToJoinToSource": "Выберите любые разомкнутые кривые для соединения с исходными",
      "selectEllipticalArcsToJoinToSourceOr": "Выберите эллиптические дуги, которые необходимо объединить с источником, или",
      "selectEllipticalArcsToJoinToSource": "Выберите эллиптические дуги, которые необходимо объединить с источником",
      "specifyOffsetDistanceOr": "Укажите расстояние смещения или",
      "eraseSourceObjectAfterOffsetting": "Удалить исходный объект после смещения?",
      "enterLayerOptionForOffsetObjects": "Задайте параметр слоя для смещаемых объектов",
      "selectObjectToOffsetOr": "Выберите объект для смещения или",
      "specifyPointOnSideToOffsetOr": "Укажите точку, определяющую сторону смещения, или",
      "specifyThroughPointOr": "Укажите точку, через которую проходит объект, или",
      "nextObject": "следующий объект",
      "enterImpliedEdgeExtensionMode": "Режим продолжения кромки до воображаемого пересечения",
      "enterTrimModeOption": "Задайте параметр режима обрезки",
      "enterExtendModeOption": "Задайте параметр режима удлинения",
      "selectObjectsOr": "Выберите объекты или",
      "selectEdgesOr": "Выберите объекты или",
      "selectAll": "выбрать все",
      "selectObjectsToEraseOrExit": "Выберите объекты для удаления или <выход>",
      "selectObjectsToErase": "Выберите объекты для удаления",
      "selectObjectToTrimOrShiftSelectToExtendOr": "Выберите обрезаемый или удлиняемый объект (плюс SHIFT) либо",
      "selectObjectToExtendOrShiftSelectToTrimOr": "Выберите объект для удлинения или обрезки (SHIFT + выбор) либо",
      "selectFirstObjectOr": "Выберите первый объект или",
      "selectSecondObjectOrApplyCornerOr": "Выберите второй объект или нажмите клавишу Shift при выборе, чтобы создать угол, или",
      "specifyFilletRadius": "Радиус сопряжения",
      "select2dPolylineOr": "Выберите 2D-полилинию или",
      "selectPolylineToChamferOr": "Выберите 2D-полилинию или",
      "selectFirstLineOr": "Выберите первый отрезок или",
      "selectSecondLineOrApplyCornerOr": "Выберите второй отрезок или нажмите клавишу Shift при выборе, чтобы создать угол, или",
      "specifyFirstChamferDistance": "Первая длина фаски",
      "specifySecondChamferDistance": "Вторая длина фаски",
      "selectObject": "Выберите объект",
      "specifyFirstBreakPoint": "Первая точка разрыва",
      "specifySecondBreakPointOr": "Вторая точка разрыва или",
      "specifySecondBreakPoint": "Вторая точка разрыва",
      "specifyBreakPoint": "Укажите точку разрыва",
      "enterArrayType": "Введите тип массива",
      "selectGripToEditArrayOr": "Выберите ручку, чтобы редактировать массив, или",
      "selectGripToEditPathArrayOr": "Выберите ручку, чтобы редактировать массив, или",
      "enterNumberOfColumns": "Количество столбцов",
      "enterNumberOfRows": "Количество строк",
      "specifyDistanceBetweenColumnsOfCell": "Задайте расстояние между столбцами или",
      "unitCellFirstCorner": "Укажите точку первого угла для ячейки единицы",
      "unitCellOppositeCorner": "Противоположный угол",
      "specifyDistanceBetweenColumns": "Расстояние между столбцов",
      "specifyDistanceBetweenRows": "Расстояние между строк",
      "specifyDistanceBetweenRowsOfCell": "Задайте расстояние между строками",
      "specifyIncrementingElevationBetweenRows": "Укажите приращение отметок между строк",
      "enterNumberOfLevels": "Количество уровни",
      "specifyDistanceBetweenLevelsOr": "Расстояние между уровни или",
      "enterTotalDistanceBetweenLevels": "Введите расстояние между начальной и конечной уровни",
      "specifyCenterPointOfArray": "Укажите центральную точку массива",
      "enterNumberOfItemsInArray": "Количество элементов в массиве",
      "specifyAngleBetweenItems": "Угол между элементами",
      "specifyTheAngleToFill": "Укажите угол для заполнения (+ =прчс, -=пчс)",
      "rotateArrayedItems": "Поворачивать элементы массива?",
      "createAssociativeArray": "Создать ассоциативный массив",
      "selectPathCurve": "Выберите криволинейную траекторию",
      "enterPathMethod": "Введите метод траектории",
      "enterNumberOfItemsAlongPath": "Введите количество элементов вдоль траектории",
      "specifyDistanceBetweenItemsAlongPath": "Задайте расстояние между элементами вдоль траектории",
      "specifyNumberOfItemsOr": "Введите количество элементов или",
      "alignArrayedItemsToPath": "Выровнять элементы массива по траектории?",
      "specifyInternalPointOr": "Внутренняя точка или",
      "enterPatternNameOr": "Имя образца или",
      "enterPatternNameOrVaries": "Имя образца или",
      "specifyStartPointOfText": "Укажите начальную точку текста",
      "specifyStartPointOfTextOr": "Укажите начальную точку текста или",
      "specifyCenterPointOfText": "Укажите центральную точку текста",
      "specifyCenterPointOfTextOr": "Укажите центральную точку текста или",
      "specifyRightEndpointOfTextBaseline": "Укажите правую конечную точку базовой линии текста",
      "specifyRightEndpointOfTextBaselineOr": "Укажите правую конечную точку базовой линии текста или",
      "specifyMiddlePointOfText": "Укажите среднюю точку текста",
      "specifyMiddlePointOfTextOr": "Укажите среднюю точку текста или",
      "specifyTopLeftPointOfText": "Укажите верхнюю левую точку текста",
      "specifyTopLeftPointOfTextOr": "Укажите верхнюю левую точку текста или",
      "specifyTopCenterPointOfText": "Укажите верхнюю центральную точку текста",
      "specifyTopCenterPointOfTextOr": "Укажите верхнюю центральную точку текста или",
      "specifyTopRightPointOfText": "Укажите верхнюю правую точку текста",
      "specifyTopRightPointOfTextOr": "Укажите верхнюю правую точку текста или",
      "specifyMiddleLeftPointOfText": "Укажите среднюю левую точку текста",
      "specifyMiddleLeftPointOfTextOr": "Укажите среднюю левую точку текста или",
      "specifyMiddleRightPointOfText": "Укажите среднюю правую точку текста",
      "specifyMiddleRightPointOfTextOr": "Укажите среднюю правую точку текста или",
      "specifyBottomLeftPointOfText": "Укажите нижнюю левую точка текста",
      "specifyBottomLeftPointOfTextOr": "Укажите нижнюю левую точка текста или",
      "specifyBottomCenterPointOfText": "Укажите нижнюю центральную точку текста",
      "specifyBottomCenterPointOfTextOr": "Укажите нижнюю центральную точку текста или",
      "specifyBottomRightPointOfText": "Укажите нижнюю правую точку текста",
      "specifyBottomRightPointOfTextOr": "Укажите нижнюю правую точку текста или",
      "enterStyleNameOr": "Имя стиля или",
      "enterText": "Введите текст",
      "mtextOppositeCornerOr": "Противоположный угол или",
      "mtextHeight": "Высота",
      "enterJustification": "Выравнивание",
      "enterLineSpacingType": "Укажите способ задания межстрочного интервала",
      "mtextStyleNameOr": "Имя стиля или",
      "selectObjectToDimension": "Выберите объект для нанесения размера",
      "dimensionLineLocationOr": "Положение размерной линии или",
      "enterDimensionText": "Размерный текст",
      "specifyAngleOfDimensionText": "Угол поворота размерного текста",
      "selectArcOrCircle": "Выберите дугу или круг",
      "selectArcCircleLineOrVertex": "Выберите дугу, круг, отрезок или <указать вершину>",
      "selectSecondLine": "Второй отрезок",
      "dimensionArcLocationOr": "Укажите положение размерной дуги или",
      "secondExtensionOriginOr": "Укажите начало второй выносной линии или",
      "selectBaseDimension": "Выберите исходный размер",
      "selectContinuedDimension": "Выберите исходный размер",
      "spaceBaseDimension": "Выберите исходный размер",
      "selectDimensionsToSpace": "Выберите размеры для помещения",
      "dimStyleOption": "Параметры размерного стиля",
      "dimStyleSaveName": "Имя нового размерного стиля или",
      "dimStyleRedefine": "Это имя уже используется. Переопределить его?",
      "dimStyleName": "Введите имя размерного стиля, [?] или",
      "dimStyleSelectDimension": "выбрать размер",
      "dimStylesToList": "Имена каких размерных стилей вывести",
      "selectDimension": "Выберите размер",
      "enterValueOr": "Введите значение или",
      "selectSpline": "Выберите сплайн",
      "selectSplineFitPolyline": "Выберите полилинию, сглаживаемую сплайном",
      "splineditOption": "Задайте параметр",
      "splineditOptionClosed": "Задайте параметр",
      "enterFitDataOption": "Задайте параметр для определяющих точек",
      "specifyExistingFitPoint": "Задайте существующую определяющую точку на сплайне",
      "specifyNewPointOr": "Новая точка или",
      "specifyNewFitPointToAdd": "Задайте новую определяющую точку, которая будет добавлена",
      "specifyStartTangentOr": "Касательная в начальной точке или",
      "specifyEndTangentOr": "Касательная в конечной точке или",
      "enterVertexEditingOption": "Задайте параметр редактирования вершин",
      "specifyPointOnSpline": "Точка на сплайне",
      "specifyControlVertexToDelete": "Укажите удаляемую управляющую вершину",
      "enterNewOrder": "Новое значение порядка",
      "specifyNewLocationOr": "Новое положение или",
      "enterNewWeightOr": [
        "Новое значение веса (текущее = ",
        [
          "weight"
        ],
        ") или"
      ],
      "specifyPrecision": "Точность",
      "selectPolylineOr": "Выберите полилинию или",
      "turnIntoPolyline": "Сделать его полилинией?",
      "convertToPolylines": "Преобразовать отрезки, дуги и сплайны в полилинии [Да/Нет]?",
      "specifyPrecisionForSplineConversion": "Задайте точность для преобразования сплайна",
      "peditOption": "Задайте параметр",
      "peditMultipleOption": "Задайте параметр",
      "peditOption3d": "Задайте параметр",
      "enterFuzzDistanceOr": "Значение допуска или",
      "enterJoinType": "Способ добавления элементов",
      "specifyNewWidthForAllSegments": "Новая ширина для всех сегментов",
      "linetypeGenerationOption": "Генерация типа линий по всей полилинии",
      "peditVertexOption": "Задайте параметр редактирования вершины",
      "peditWalkOption": "Задайте параметр",
      "specifyLocationForNewVertex": "Положение новой вершины",
      "specifyNewLocationForMarkedVertex": "Новое положение помеченной вершины",
      "startingWidthForNextSegment": "Начальная ширина следующего сегмента",
      "endingWidthForNextSegment": "Конечная ширина следующего сегмента",
      "directionOfVertexTangent": "Направление касательной в вершине",
      "peditNextShort": "С",
      "joinTypeExtend": "Удлинить",
      "joinTypeAdd": "Добавить",
      "joinTypeBoth": "Оба",
      "exitLower": "выход",
      "nextShort": "С",
      "previousShort": "П",
      "extrudeSelectOr": "Выберите объекты для выдавливания или",
      "closedProfilesMode": "Режим создания замкнутых профилей",
      "closedProfilesSolid": "Тело",
      "extrudeHeightOr": "Высота выдавливания или",
      "extrudeHeightDefaultOr": "Высота выдавливания или",
      "extrudeTaperOr": "Угол конусности для выдавливания или",
      "extrudePathOr": "Выберите траекторию выдавливания или",
      "enterExpression": "Введите выражение",
      "directionStart": "Начальная точка направления",
      "directionEnd": "Конечная точка направления",
      "eraseDefiningObjects": "Удалить определяющие объекты?",
      "revolveSelectOr": "Выберите объекты для вращения или",
      "revolveAxisStartOr": "Начальная точка оси вращения или",
      "revolveAxisEnd": "Конечная точка оси",
      "revolveSelectAxis": "Выберите объект",
      "revolveAngleOr": "Угол вращения или",
      "revolveStartAngle": "Начальный угол",
      "sweepSelectOr": "Выберите объекты для сдвига или",
      "sweepPathOr": "Выберите траекторию сдвига или",
      "sweepAlign": "Перед сдвигом установить объект сдвига перпендикулярно траектории",
      "sweepBasePoint": "Базовая точка",
      "sweepScaleOr": "Введите масштаб или",
      "sweepReferenceStart": "Длина начального опорного отрезка",
      "sweepReferenceEnd": "Длина конечного опорного отрезка",
      "sweepTwistOr": "Введите угол закручивания или разрешите перекос для неплоской траектории сдвига",
      "sweepTwistBankOr": "Введите угол закручивания или разрешите перекос для неплоской траектории сдвига",
      "loftSelectOr": "Выберите поперечные сечения в порядке, требуемом для лофтинга, или",
      "loftOption": "Задайте параметр",
      "loftStartPoint": "Начальная точка для лофта",
      "loftEndPoint": "Конечная точка лофта",
      "loftStartContinuity": "Введите начальную непрерывность для лофта",
      "loftEndContinuity": "Введите конечную непрерывность для лофта",
      "loftStartBulge": "Начальная величина прогиба для лофта",
      "loftEndBulge": "Конечная величина прогиба для лофта",
      "loftPathProfile": "Выберите профиль траектории",
      "loftGuideProfiles": "Выберите направляющие профили или",
      "presspullSelect": "Выберите объект или ограниченную область",
      "presspullHeightOr": "Задайте высоту выдавливания или",
      "presspullOffsetOr": "Укажите расстояние для смещения или",
      "selectObjectsToSlice": "Выберите объекты для разрезания",
      "sliceStartOr": "Начальная точка режущей плоскости или",
      "sectionFirstPointOr": "Первая точка на секущей плоскости",
      "planeSecondPoint": "Вторая точка на плоскости",
      "sliceObject": "Выберите круг, эллипс, дугу, 2D-сплайн, 2D-полилинию для определения режущей плоскости",
      "sectionObject": "Выберите круг, эллипс, дугу, 2D-сплайн, 2D-полилинию",
      "sliceSurface": "Выберите поверхность",
      "planeSectionPoint": "Точка на плоскости",
      "planeZAxisPoint": "Точка на оси Z (нормали) плоскости",
      "planeViewPoint": "Точка на текущей плоскости вида",
      "planeXYPoint": "Точка на плоскости XY",
      "planeYZPoint": "Точка на плоскости YZ",
      "planeZXPoint": "Точка на плоскости ZX",
      "planeFirstPoint": "Первая точка на плоскости",
      "planeThirdPoint": "Третья точка на плоскости",
      "sliceSideOr": "Укажите точку с нужной стороны или",
      "sliceBoth": "Обе",
      "filletEdgeSelectOr": "Выберите ребро или",
      "filletEdgeChainOr": "Выберите цепь ребер или",
      "filletEdgeLoopOr": "Выберите ребро контура или",
      "edgeLoopOption": "Задайте параметр",
      "filletEdgeAccept": "Нажмите Enter, чтобы принять сопряжение, или",
      "filletEdgeRadiusOr": "Введите радиус сопряжения или",
      "filletEdgeAcceptRadiusOr": "Радиус или",
      "filletEdgeGripRadiusOr": "Радиус или",
      "chamferEdgeSelectOr": "Выберите кромку или",
      "chamferEdgeAnotherOr": "Выберите другую кромку на той же грани или",
      "chamferEdgeLoopOr": "Выберите ребро замкнутого контура или",
      "chamferEdgeAccept": "Нажмите Enter, чтобы принять фаску, или",
      "chamferEdgeDistance1Or": "Расстояние1 или",
      "chamferEdgeDistance2Or": "Расстояние2 или",
      "chamferEdgeBaseDistanceOr": "Задайте длину фаски базовой поверхности или",
      "chamferEdgeOtherDistanceOr": "Задайте длину фаски другой поверхности или",
      "solideditOption": "Задайте параметр редактирования тела",
      "solideditFaceOption": "Задайте параметр редактирования грани",
      "selectFacesOr": "Выберите грани или",
      "removeFacesOr": "Выберите грани для исключения или",
      "solideditHeightOr": "Глубина выдавливания или",
      "solideditExtrudeTaper": "Угол сужения для выдавливания",
      "solideditBase": "Базовая точка или смещение",
      "solideditSecond": "Вторая точка смещения",
      "solideditAxisOr": "Точка на оси или",
      "solideditAxisFirst": "Первая точка оси вращения",
      "solideditAxisSecond": "Вторая точка оси вращения",
      "solideditOrigin": "Начальная точка вращения",
      "solideditAngleOr": "Угол поворота или",
      "solideditOffset": "Расстояние смещения",
      "solideditTaperBase": "Базовая точка",
      "solideditTaperAxis": "Укажите другую точку на оси конуса",
      "solideditTaperAngle": "Угол сужения",
      "specifyAPoint": "Укажите точку",
      "specifyAPointOr": "Укажите точку или",
      "specifyThroughPoint": "Через точку",
      "specifyThroughPointAxis": "Через точку",
      "xlineAngleOr": [
        "Угол прямой (",
        [
          "angle"
        ],
        ") или"
      ],
      "xlineAngle": "Угол прямой",
      "selectLineObject": "Выберите линейный объект",
      "specifyAngleVertexPoint": "Укажите вершину угла",
      "specifyAngleStartPoint": "Точка на первом луче угла",
      "specifyAngleEndPoint": "Точка на втором луче угла",
      "xlineOffsetDistanceOr": "Величина смещения или",
      "specifySideToOffset": "Укажите сторону смещения",
      "rayStartPoint": "Начальная точка",
      "selectObjectToDivide": "Выберите объект для деления",
      "selectObjectToMeasure": "Выберите объект для разметки",
      "divideCountOr": "Число сегментов или",
      "divideCount": "Число сегментов",
      "measureLengthOr": "Длина сегмента или",
      "measureLength": "Длина сегмента",
      "blockToInsert": "Имя блока для вставки",
      "alignBlockWithObject": "Согласовать ориентацию блока с ориентацией объекта?",
      "solidFirstPoint": "Первая точка",
      "solidSecondPoint": "Вторая точка",
      "solidThirdPoint": "Третья точка",
      "solidFourthPointOr": "Четвертая точка или",
      "face3dFirstPoint": "Первая точка или",
      "face3dSecondPoint": "Вторая точка или",
      "face3dThirdPoint": "Третья точка или",
      "face3dFourthPoint": "Четвертая точка или",
      "exitFace3d": "выход",
      "createThreeSidedFace": "создать треугольную грань",
      "exitSolid": "выход",
      "leaderStartPoint": "Начальная точка выноски",
      "leaderNextPoint": "Следующая точка",
      "leaderNextPointOr": "Следующая точка или",
      "leaderFormatOption": "Задайте параметр для формата выноски",
      "leaderFirstLine": "Первая строка текста надписи или",
      "leaderOptions": "параметры",
      "leaderNextLine": "Следующая строка текста надписи",
      "leaderAnnotationOption": "Задайте параметр для аннотативного текста",
      "leaderCopyObject": "Выберите копируемый объект",
      "mleaderArrowheadOr": "Укажите местоположение стрелки выноски или",
      "mleaderArrowheadOrTyped": "Укажите местоположение стрелки выноски или",
      "mleaderLandingOr": "Укажите местоположение полки выноски или",
      "mleaderLandingOrTyped": "Укажите местоположение полки выноски или",
      "mleaderTextCornerOr": "Укажите первый угол текста или",
      "mleaderTextCornerOrTyped": "Укажите первый угол текста или",
      "mleaderBlockInsertionOr": "Укажите точку вставки блока или",
      "mleaderOption": "Задайте параметр",
      "mleaderNextPointOrEnd": "Следующая точка или",
      "mleaderLeaderType": "Выберите тип выноски",
      "mleaderUseLanding": "Использовать полку",
      "mleaderContentType": "Выберите тип содержимого",
      "mleaderNextPoint": "Следующая точка",
      "mleaderArrowhead": "Положение стрелки выноски",
      "mleaderLanding": "Положение полки выноски",
      "mleaderOppositeCorner": "Противоположный угол",
      "mleaderLandingDistance": "Фиксированная величина полки",
      "mleaderMaxPoints": "Максимум точек для линии выноски",
      "mleaderFirstAngle": "Зависимость первого угла",
      "mleaderSecondAngle": "Зависимость второго угла",
      "mleaderBlockName": "Введите имя блока",
      "mleaderSelectMtext": "Выберите многострочный текст",
      "mleaderDefaultLandingFirst": "вначале пОлка выноски",
      "mleaderDefaultArrowheadFirst": "вначале Стрелка выноски",
      "mleaderDefaultContentFirst": "Вначале содержимое",
      "mleaderDefaultOptions": "Параметры",
      "mleaderDefaultLeaderType": "Тип выноски",
      "mleaderDefaultLanding": "пОлка выноски",
      "mleaderDefaultContentType": "Содержимого",
      "mleaderDefaultMaxpoints": "Максимум",
      "mleaderDefaultFirstAngle": "Первый",
      "mleaderDefaultSecondAngle": "Второй угол",
      "mleaderDefaultExit": "параметры выХода",
      "mleaderDefaultEnd": "Конец",
      "mleaderDefaultYes": "Да",
      "mleaderDefaultStraight": "Прямая",
      "mleaderDefaultSpline": "Сплайн",
      "mleaderDefaultNone": "Нет",
      "mleaderDefaultBlock": "Блок",
      "mleaderDefaultMtext": "Мтекст",
      "wipeoutFirstPoint": "Первая точка или",
      "wipeoutSecondPoint": "Следующая точка",
      "wipeoutNextPointOr": "Следующая точка или",
      "wipeoutNextPointOrClose": "Следующая точка или",
      "selectClosedPolyline": "Выберите замкнутую полилинию",
      "erasePolyline": "Стереть полилинию?",
      "wipeoutFrameMode": "Выберите режим",
      "wipeoutFramesOn": "ВКЛ",
      "wipeoutFramesOff": "ОТКЛ",
      "wipeoutFramesDisplay": "Отображать без печати"
    },
    "promptForms": {
      "specifySideToOffset": "spaced",
      "convertToPolylines": "open",
      "currentLayerOff": "open",
      "purgeBlock": "open",
      "purgeLinetype": "open",
      "reloadLinetype": "open",
      "selectGripToEditArrayOr": "spaced",
      "selectGripToEditPathArrayOr": "spaced",
      "turnIntoPolyline": "open",
      "ucsMoveOrigin": "tight",
      "ucsOrthographic": "tight",
      "ucsReplace": "open",
      "ucsZdepth": "tight",
      "undoEverything": "open",
      "viewOrthographic": "tight",
      "viewReplace": "open",
      "sliceStartOr": "spaced",
      "solidHeightTopOr": "spaced",
      "enterPatternNameOrVaries": "open",
      "patternAngleVaries": "spaced",
      "sweepAlign": "tight",
      "sweepScaleOr": "tight",
      "sweepTwistOr": "tight",
      "sweepTwistBankOr": "tight"
    },
    "answerForms": {
      "loftStartPoint": "tight",
      "loftEndPoint": "tight",
      "loftPathProfile": "tight",
      "loftGuideProfiles": "tight",
      "patternScaleVaries": "spaced",
      "patternAngleVaries": "spaced",
      "dimStyleRedefine": "tight",
      "mredoCount": "spaced",
      "presspullHeightOr": "tight",
      "presspullOffsetOr": "tight",
      "presspullSelect": "tight",
      "selectDimensionsToSpace": "tight",
      "selectGripToEditPathArrayOr": "spaced",
      "selectPolylineOr": "spaced",
      "spaceBaseDimension": "tight",
      "specifyDistanceBetweenRowsOfCell": "spaced",
      "unitCellFirstCorner": "spaced",
      "filletEdgeAccept": "tight",
      "chamferEdgeAccept": "tight",
      "filletEdgeGripRadiusOr": "tight",
      "alignArrayedItemsToPath": "spaced",
      "enterArrayType": "spaced",
      "enterPathMethod": "spaced",
      "enterNumberOfColumns": "spaced",
      "enterNumberOfRows": "spaced",
      "enterNumberOfLevels": "spaced",
      "specifyDistanceBetweenColumns": "spaced",
      "specifyDistanceBetweenRows": "spaced",
      "specifyDistanceBetweenLevelsOr": "spaced",
      "specifyIncrementingElevationBetweenRows": "spaced",
      "selectArcCircleLineOrVertex": "spaced",
      "enterThirdCvPointOr": "spaced"
    },
    "promptTails": {
      "layerColor": ""
    },
    "format": {
      "idle": "Команда",
      "commandPrompt": [
        [
          "command"
        ],
        " ",
        [
          "question"
        ]
      ],
      "answered": [
        [
          "prompt"
        ],
        " ",
        [
          "answer"
        ]
      ],
      "answeredTight": [
        [
          "prompt"
        ],
        [
          "answer"
        ]
      ],
      "snapOverride": [
        [
          "snap"
        ],
        [
          "preposition",
          1,
          {
            "to": " к",
            "of": "",
            "other": ""
          }
        ]
      ],
      "transparentCommand": [
        "'",
        [
          "command"
        ]
      ],
      "transparentPrompt": [
        ">>",
        [
          "question"
        ]
      ],
      "prompt": [
        [
          "head"
        ],
        ":"
      ],
      "promptWithValue": [
        [
          "head"
        ],
        " <",
        [
          "value"
        ],
        ">:"
      ],
      "promptWithValueTight": [
        [
          "head"
        ],
        "<",
        [
          "value"
        ],
        ">:"
      ],
      "promptWithValueOpen": [
        [
          "head"
        ],
        " <",
        [
          "value"
        ],
        ">"
      ],
      "promptWithKeywords": [
        [
          "head"
        ],
        " ",
        [
          "keywords",
          "[",
          [
            "list"
          ],
          "]"
        ],
        ":"
      ],
      "promptWithDefault": [
        [
          "head"
        ],
        " ",
        [
          "keywords",
          "[",
          [
            "list"
          ],
          "]"
        ],
        " <",
        [
          "value"
        ],
        ">:"
      ],
      "promptWithDefaultTight": [
        [
          "head"
        ],
        " ",
        [
          "keywords",
          "[",
          [
            "list"
          ],
          "]"
        ],
        "<",
        [
          "value"
        ],
        ">:"
      ],
      "promptWithDefaultOpen": [
        [
          "head"
        ],
        " ",
        [
          "keywords",
          "[",
          [
            "list"
          ],
          "]"
        ],
        " <",
        [
          "value"
        ],
        ">"
      ],
      "promptWithKeywordsTail": [
        [
          "head"
        ],
        " ",
        [
          "keywords",
          "[",
          [
            "list"
          ],
          "]"
        ],
        " ",
        [
          "tail"
        ],
        ":"
      ],
      "promptWithDefaultTail": [
        [
          "head"
        ],
        " ",
        [
          "keywords",
          "[",
          [
            "list"
          ],
          "]"
        ],
        " ",
        [
          "tail"
        ],
        " <",
        [
          "value"
        ],
        ">:"
      ],
      "promptWithDefaultBeforeTail": [
        [
          "head"
        ],
        " ",
        [
          "keywords",
          "[",
          [
            "list"
          ],
          "]"
        ],
        " <",
        [
          "value"
        ],
        "> ",
        [
          "tail"
        ],
        ":"
      ],
      "keywordSeparator": "/",
      "keywordOr": " или ",
      "optionValue": [
        [
          "keyword"
        ],
        ": ",
        [
          "value"
        ]
      ],
      "cartesian": "X,Y",
      "polar": "Расстояние<Угол"
    },
    "messages": {
      "moveGripMode": "** ПЕРЕНЕСТИ **",
      "dynamicUcsMode": [
        " <Динамическая ПСК ",
        [
          "state",
          1,
          {
            "on": "вкл.",
            "other": "откл."
          }
        ],
        ">"
      ],
      "cannotTrimPolygonMesh": "Полигональные сети\nНевозможно применить команду ОБРЕЗАТЬ к этому объекту.",
      "cannotExtendPolygonMesh": "Полигональные сети\nЭтот объект невозможно УДЛИНИТЬ.",
      "polygonMeshNoCoordinateSystem": "Объект ЗD полигональная сеть не определяет систему координат",
      "meshCurrentVertex": [
        "Текущая вершина (",
        [
          "m"
        ],
        ",",
        [
          "n"
        ],
        ")."
      ],
      "noVisibleVertices": "Нет видимых вершин",
      "tooFewControlVertices": [
        "Слишком мало управляющих вершин в направлении ",
        [
          "direction",
          1,
          {
            "M": "M",
            "N": "N",
            "other": "или"
          }
        ],
        ". Должно быть больше ",
        [
          "count",
          1,
          {
            "2": "двух",
            "other": "трех"
          }
        ],
        "."
      ],
      "tooManyControlVertices": "Избыточное число управляющих вершин.  Должно быть меньше 12.",
      "surfuOutOfRange": [
        "SURFU вне допустимого диапазона. Используется значение ",
        [
          "value"
        ],
        "."
      ],
      "surfvOutOfRange": [
        "SURFV вне допустимого диапазона. Используется значение ",
        [
          "value"
        ],
        "."
      ],
      "listMeshState": [
        "                   ",
        [
          "smoothed",
          1,
          {
            "yes": [
              "сплайн сеть ",
              [
                "size"
              ],
              " (сглаженная сеть ",
              [
                "fit"
              ],
              ")"
            ],
            "other": [
              "сеть ",
              [
                "size"
              ]
            ]
          }
        ],
        [
          "closed",
          1,
          {
            "m": " M-замкнутая",
            "n": " N-замкнутая",
            "both": " M,N-замкнутая",
            "other": ""
          }
        ]
      ],
      "listMeshVertex": "              Сеть",
      "listMeshPoint": [
        "                 в точке, X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "unknownCommand": [
        "Неизвестная команда \"",
        [
          "name"
        ],
        "\".  Для вызова справки нажмите F1."
      ],
      "cancel": "*Прервано*",
      "commandCancelled": "*Прервано*",
      "resumingCommand": [
        "Возобновляется команда ",
        [
          "command"
        ],
        "."
      ],
      "readOnlyVariable": [
        [
          "name"
        ],
        " = ",
        [
          "value"
        ],
        " (только чтение)"
      ],
      "readOnlyListed": "(только чтение)",
      "unknownVariableName": "Неизвестная переменная. Введите УСТПЕРЕМ ? для вывода списка переменных.",
      "cannotSetVariable": [
        "Не удается присвоить данное значение переменной ",
        [
          "name"
        ],
        "."
      ],
      "requiresZeroOrOne": "Требуется только 0 или 1.",
      "requiresZeroOrOneOrKeyword": "Требуется только 0 или 1, или ключевое слово.",
      "notTransparent": "** Эту команду нельзя вызывать прозрачно **",
      "rotateSettings": [
        "Текущие установки отсчета углов в ПСК:  ANGDIR=против ч/с  ANGBASE=",
        [
          "angbase"
        ]
      ],
      "rotatingCopy": "Поворот копии выбранных объектов.",
      "scalingCopy": "Изменение масштаба копии выбранных объектов.",
      "trimExtendSettings": [
        "Текущие параметры: проекция = ПСК, кромка = ",
        [
          "edge",
          1,
          {
            "extend": "Удлинить",
            "other": "Нет"
          }
        ],
        ", режим = ",
        [
          "mode",
          1,
          {
            "standard": "Стандартный",
            "other": "Быстрый"
          }
        ]
      ],
      "selectCuttingEdges": "Выбрать режущие кромки...",
      "selectBoundaryEdges": "Выбрать кромки границы...",
      "doesNotIntersectCuttingEdge": "Нет пересечения с режущей кромкой.",
      "pathDoesNotIntersectBoundingEdge": "Траектория не пересекается с ограничивающей кромкой.",
      "objectDoesNotIntersectEdge": "Объект не пересекает кромку.",
      "cannotExtendObject": "Этот объект невозможно УДЛИНИТЬ.",
      "cannotExtendThisObject": "Этот объект невозможно УДЛИНИТЬ.",
      "cannotExtendClosedPolyline": "Замкнутую полилинию удлинить нельзя.",
      "cannotTrimObject": "Этот объект невозможно ОБРЕЗАТЬ.",
      "cannotTrimThisObject": "Этот объект невозможно ОБРЕЗАТЬ.",
      "objectPerpendicularToUcs": "Объект перпендикулярен плоскости XY ПСК.",
      "edgePerpendicularToUcs": "Кромка перпендикулярна плоскости XY ПСК.",
      "noEdgeInThatDirection": "В данном направлении кромки нет.",
      "noObjectsCrossedByCrossingWindow": "Ни один из объектов не пересекается рамкой.",
      "circleMustIntersectTwice": "Окружность должна пересекаться в двух точках.",
      "curveMustIntersectTwice": "Кривая должна по крайней мере дважды пересекать режущие кромки.",
      "filletSettings": [
        "Текущие настройки: Режим = С ОБРЕЗКОЙ, Радиус сопряжения = ",
        [
          "radius"
        ]
      ],
      "chamferSettings": [
        "(Режим С ОБРЕЗКОЙ) Параметры фаски: Длина1 = ",
        [
          "dist1"
        ],
        ", Длина2 = ",
        [
          "dist2"
        ]
      ],
      "offsetSettings": [
        "Текущие настройки: Удалить исходные=",
        [
          "erase",
          1,
          {
            "yes": "Есть",
            "other": "Нет"
          }
        ],
        "  Слой=",
        [
          "layer",
          1,
          {
            "current": "Текущий",
            "other": "Источник"
          }
        ],
        "  OFFSETGAPTYPE=0"
      ],
      "objectOnLockedLayer": "Объект находится на блокированном слое.",
      "objectNotABlock": " Этот объект - не блок.",
      "blockHasNoEditableAttributes": " Этот блок не содержит редактируемых атрибутов.",
      "selectedEntityNotABlock": "Выбранный объект не является блоком.",
      "selectedBlockHasNoEditableAttributes": "Выбранный блок не имеет редактируемых атрибутов.",
      "matchpropSettings": "Текущие активные настройки:  Цвет Слой Тип Вес линий Толщина Размер Текст Штриховка",
      "matchpropLockedDestination": "Объект назначения находится на заблокированном слое. Обновление не производится.",
      "varies": "разные",
      "layerNotFound": [
        "Не удается найти слой \"",
        [
          "name"
        ],
        "\"."
      ],
      "invalidLayerName": "слой -- неверное имя.",
      "currentLayerName": [
        "Текущий слой:  \"",
        [
          "name"
        ],
        "\""
      ],
      "layerListColumns": "    Имя слоя      Состояние     Цвет       Тип линий   Вес линий\n------------------ ----------- ------------- ------------ ------------",
      "layerOn": "вкл",
      "layerOff": "откл",
      "layerLockedFlag": "-L",
      "layerPlotsFlag": "-P",
      "layerListCurrent": [
        "Текущий слой: \"",
        [
          "name"
        ],
        "\""
      ],
      "noMatchingLayerNames": "Не найдены соответствующие имена слоев.",
      "layerAlreadyExists": [
        "Слой \"",
        [
          "name"
        ],
        "\" уже существует."
      ],
      "invalidLayerNameQuoted": [
        "Недопустимое имя слоя: \"",
        [
          "name"
        ],
        "\"."
      ],
      "cannotRenameLayer": [
        "Не удается переименовать слой \"",
        [
          "name"
        ],
        "\"."
      ],
      "layerNameInUse": [
        "слой с именем \"",
        [
          "name"
        ],
        "\" уже существует."
      ],
      "layersNotDeleted": "Невозможно удалить выбранные слои.",
      "layerNoObjectFound": "Объект не найден.",
      "layerMadeCurrent": [
        "Слой \"",
        [
          "name"
        ],
        "\" установлен текущим."
      ],
      "invalidColor": "Неверный цвет.",
      "layerLoadedLinetypes": "Загруженные типы линий:",
      "layerLinetypeNotFound": [
        "Тип линий \"",
        [
          "name"
        ],
        "\" не найден. Для загрузки используйте команду ТИПЛИН."
      ],
      "linetypeNotLoaded": [
        "Тип линий \"",
        [
          "name"
        ],
        "\" не найден. Для загрузки используйте команду ТИПЛИН."
      ],
      "invalidLinetypeName": "тип линий -- неверное имя.",
      "cannotChangeThickness": [
        "Невозможно изменить толщину для ",
        [
          "type",
          1,
          {
            "ellipse": "ELLIPSE",
            "spline": "SPLINE",
            "polyline3d": "3D-полилиний",
            "mtext": "MTEXT",
            "dimension": "DIMENSION",
            "hatch": "HATCH",
            "region": "REGION",
            "solid3d": "3DSOLID",
            "face3d": "3D-граней",
            "polygonMesh": "полигональных 3D-сетей",
            "xline": "XLINE",
            "ray": "RAY",
            "wipeout": "WIPEOUT",
            "image": "IMAGE",
            "table": "ACAD_TABLE",
            "mleader": "MULTILEADER",
            "leader": "LEADER",
            "other": "блоков"
          }
        ],
        "."
      ],
      "invalidThroughPoint": "Неверная точка.",
      "cannotOffsetObject": "Не удается создать объект, подобный данному.",
      "cannotOffsetAtViewDirection": "Не удается создать объект, подобный данному, \nпри текущем направлении взгляда.",
      "objectsFound": [
        [
          "box",
          1,
          {
            "yes": "Противоположный угол: ",
            "other": ""
          }
        ],
        "найдено: ",
        [
          "found"
        ],
        [
          "duplicate",
          2,
          {
            "=0": "",
            "one": [
              " (",
              0,
              " повторно)"
            ],
            "few": [
              " (",
              0,
              " повторно)"
            ],
            "many": [
              " (",
              0,
              " повторно)"
            ],
            "other": [
              " (",
              0,
              " повторно)"
            ]
          }
        ],
        [
          "removed",
          2,
          {
            "=0": "",
            "one": [
              ", исключено: ",
              0
            ],
            "few": [
              ", исключено: ",
              0
            ],
            "many": [
              ", исключено: ",
              0
            ],
            "other": [
              ", исключено: ",
              0
            ]
          }
        ],
        [
          "hasTotal",
          1,
          {
            "yes": [
              ", всего: ",
              [
                "total"
              ]
            ],
            "other": ""
          }
        ]
      ],
      "lassoMode": [
        [
          "mode",
          1,
          {
            "window": "Рамка",
            "crossing": "Секрамка",
            "other": "Линия"
          }
        ],
        " Лассо: нажмите клавишу ПРОБЕЛ для циклического перебора параметров"
      ],
      "onLockedLayer": [
        [
          "count",
          2,
          {
            "=1": "Находится на блокированном слое: 1.",
            "one": [
              "Находятся на блокированном слое: ",
              0,
              "."
            ],
            "few": [
              "Находятся на блокированном слое: ",
              0,
              "."
            ],
            "many": [
              "Находятся на блокированном слое: ",
              0,
              "."
            ],
            "other": [
              "Находятся на блокированном слое: ",
              0,
              "."
            ]
          }
        ]
      ],
      "noPreviousSelection": "Текущего набора нет.",
      "allSelectionsUndone": "Все наборы отменены.",
      "invalidWindowSpecification": "Неверное определение рамки.",
      "invalidResponse": "Неверный ответ.",
      "polygonSegmentZeroLength": "Неверная точка. Сторона многоугольника имеет нулевую длину.",
      "polygonSegmentsIntersect": "Неверная точка. Стороны многоугольника не должны пересекаться.",
      "copyModeMultiple": "Текущая настройка:  Режим копирования  = Несколько",
      "stretchSelection": "Выберите растягиваемые объекты секущей рамкой или секущим многоугольником...",
      "currentLineWidth": [
        "Текущая ширина полилинии равна ",
        [
          "width"
        ]
      ],
      "erased": [
        [
          "count",
          2,
          {
            "one": [
              "Стерт ",
              0,
              " объект."
            ],
            "few": [
              "Стерто ",
              0,
              " объекта."
            ],
            "many": [
              "Стерто ",
              0,
              " объектов."
            ],
            "other": [
              "Стерто ",
              0,
              " объекта."
            ]
          }
        ]
      ],
      "snapMode": [
        " <Шаг ",
        [
          "state",
          1,
          {
            "on": "вкл",
            "other": "откл"
          }
        ],
        ">"
      ],
      "osnapMode": [
        " <Привязка ",
        [
          "state",
          1,
          {
            "on": "вкл",
            "other": "откл"
          }
        ],
        ">"
      ],
      "orthoMode": [
        " <Орто ",
        [
          "state",
          1,
          {
            "on": "вкл",
            "other": "откл"
          }
        ],
        ">"
      ],
      "polarMode": [
        " <Полярная ",
        [
          "state",
          1,
          {
            "on": "вкл",
            "other": "откл"
          }
        ],
        ">"
      ],
      "otrackMode": [
        " <Объектное отслеживание ",
        [
          "state",
          1,
          {
            "on": "вкл",
            "other": "откл"
          }
        ],
        ">"
      ],
      "gridMode": [
        " <Сетка ",
        [
          "state",
          1,
          {
            "on": "вкл",
            "other": "откл"
          }
        ],
        ">"
      ],
      "selectionCyclingMode": [
        " <Циклический выбор ",
        [
          "state",
          1,
          {
            "on": "вкл.",
            "other": "откл."
          }
        ],
        ">"
      ],
      "everythingDeselected": "Выбор всех объектов отменен",
      "selectingObjectsDone": "Выбор объектов...готово.",
      "fromNeedsPoint": "ОТ требует запроса точки.",
      "fromBase": "ОТ: укажите базовую точку.",
      "fromOffset": "ОТ: смещение от базовой точки.",
      "angleOverride": [
        "Угол отслеживания: ",
        [
          "angle"
        ]
      ],
      "zNotAllowed": "Z координаты здесь не разрешены.",
      "saveUnavailable": "Сохранение в файл здесь недоступно.",
      "openUnavailable": "Открытие файла здесь недоступно.",
      "openFailed": "Не удается открыть файл.",
      "saveFailed": "Не удается сохранить файл.",
      "dxfHeaderError": [
        "Ошибка в заголовке чертежа в строке ",
        [
          "line"
        ],
        "."
      ],
      "dxfReadError": [
        "Ошибка чтения DXF в строке ",
        [
          "line"
        ],
        "."
      ],
      "dxfNotValid": [
        [
          "name"
        ],
        " -- некорректный DXF-файл"
      ],
      "dxfDiscarded": "Испорченный или неполный входной DXF-файл -- импорт чертежа не выполнен.",
      "dxfLeftOut": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " объект не открыт"
            ],
            "few": [
              0,
              " объекта не открыты"
            ],
            "many": [
              0,
              " объектов не открыты"
            ],
            "other": [
              0,
              " объекта не открыты"
            ]
          }
        ],
        ": ",
        [
          "types"
        ],
        "."
      ],
      "xrefResolve": [
        "Разрешить Вн-ссылки \"",
        [
          "name"
        ],
        "\": ",
        [
          "path"
        ]
      ],
      "xrefNotFound": [
        "\"",
        [
          "file"
        ],
        "\" не найдена."
      ],
      "xrefLabel": [
        "Вн-ссылка ",
        [
          "path"
        ]
      ],
      "dxfLowPrecision": "Внимание:  Вы задали малую точность для DXF-файла. Это может привести к снижению достоверности информации в чертеже.",
      "dxfNotSaved": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " объект не сохранен"
            ],
            "few": [
              0,
              " объекта не сохранены"
            ],
            "many": [
              0,
              " объектов не сохранены"
            ],
            "other": [
              0,
              " объекта не сохранены"
            ]
          }
        ],
        ": ",
        [
          "types"
        ],
        "."
      ],
      "dxfInLayouts": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " объект на листе не открыт."
            ],
            "few": [
              0,
              " объекта на листах не открыты."
            ],
            "many": [
              0,
              " объектов на листах не открыты."
            ],
            "other": [
              0,
              " объекта на листах не открыты."
            ]
          }
        ]
      ],
      "dxfUnreadable": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " объект не удалось прочитать."
            ],
            "few": [
              0,
              " объекта не удалось прочитать."
            ],
            "many": [
              0,
              " объектов не удалось прочитать."
            ],
            "other": [
              0,
              " объекта не удалось прочитать."
            ]
          }
        ]
      ],
      "fileError": {
        "invalidJson": "Файл не является допустимым файлом JSON.",
        "unrecognised": "Нераспознанный файл чертежа.",
        "notADrawing": "Этот файл не является чертежом MellowCAD.",
        "newerVersion": "Этот чертеж создан в более новой версии MellowCAD. Обновите приложение, чтобы открыть его."
      },
      "clipboardEmpty": "Буфер обмена пуст.",
      "noUnusedBlocks": "Не найдены несвязанные блоки.",
      "blocksPurged": [
        [
          "count",
          2,
          {
            "one": [
              "Очищен ",
              0,
              " блок."
            ],
            "few": [
              "Очищено ",
              0,
              " блока."
            ],
            "many": [
              "Очищено ",
              0,
              " блоков."
            ],
            "other": [
              "Очищено ",
              0,
              " блока."
            ]
          }
        ]
      ],
      "purgeSettings": "Вложенные элементы = Откл.    Несвязанные данные = Откл.",
      "deletingBlock": [
        "Удаление блок «",
        [
          "name"
        ],
        "»."
      ],
      "blocksDeleted": [
        [
          "count",
          2,
          {
            "one": [
              "Удалено: ",
              0,
              " блок."
            ],
            "few": [
              "Удалено: ",
              0,
              " блока."
            ],
            "many": [
              "Удалено: ",
              0,
              " блоков."
            ],
            "other": [
              "Удалено: ",
              0,
              " блока."
            ]
          }
        ]
      ],
      "noUnreferencedBlocks": "Не найдены несвязанные блоки.",
      "deletingLinetype": [
        "Удаление тип линий «",
        [
          "name"
        ],
        "»."
      ],
      "linetypesDeleted": [
        [
          "count",
          2,
          {
            "one": [
              "Удалено: ",
              0,
              " тип линий."
            ],
            "few": [
              "Удалено: ",
              0,
              " типа линий."
            ],
            "many": [
              "Удалено: ",
              0,
              " типов линий."
            ],
            "other": [
              "Удалено: ",
              0,
              " типа линий."
            ]
          }
        ]
      ],
      "noUnreferencedLinetypes": "Не найдены несвязанные типы линий.",
      "noBlocks": "Блоки не определены.",
      "blockUndefined": [
        "Блок \"",
        [
          "name"
        ],
        "\" не определен"
      ],
      "insertXref": "** Ошибка: Не удается вставить Вн-ссылку. Используйте \"ССЫЛКА Вставить\".",
      "hatchPatternUnknown": "Неизвестное имя образца.",
      "hatchObjectRequired": "Выбранный объект должен быть объектом штриховки.",
      "hatchObjectsRemoved": [
        "Удалено объектов из набора: ",
        [
          "count"
        ],
        "."
      ],
      "hatchTooDense": "Либо слишком плотна штриховка, либо слишком мала длина штриха.",
      "hatchNoBoundary": "Не найден допустимый контур штриховки.",
      "noBoundaryToUndo": "Нет контуров для отмены.",
      "areaAlreadySpecified": "Эта область уже задана.",
      "unableToHatchBoundary": "Невозможно выполнить штриховку внутри контура.",
      "pointOnObject": "Точка находится непосредственно на объекте.",
      "textStyleUndefined": [
        "Не удается найти стиль текста \"",
        [
          "name"
        ],
        "\"."
      ],
      "textJustifyOptions": [
        "Задайте параметр [",
        [
          "keywords"
        ],
        "]:"
      ],
      "attributeModes": [
        "Текущие режимы атрибутов:\nСкрытый=",
        [
          "invisible",
          1,
          {
            "yes": "Д",
            "other": "Н"
          }
        ],
        "  Постоянный=",
        [
          "constant",
          1,
          {
            "yes": "Д",
            "other": "Н"
          }
        ],
        "  Контролируемый=",
        [
          "verify",
          1,
          {
            "yes": "Д",
            "other": "Н"
          }
        ],
        "  Установленный=",
        [
          "preset",
          1,
          {
            "yes": "Д",
            "other": "Н"
          }
        ],
        "  Фиксированное положение=",
        [
          "lockPosition",
          1,
          {
            "yes": "Д",
            "other": "Н"
          }
        ],
        "  Аннотативный=Н  Несколько строк=Н"
      ],
      "enterAttributeValues": "Введите значения атрибутов",
      "verifyAttributeValues": "Проверьте значения атрибутов",
      "explodeRejected": [
        [
          "count",
          2,
          {
            "=1": "Не может быть расчленен: 1.",
            "one": [
              "Не могут быть расчленены: ",
              0,
              "."
            ],
            "few": [
              "Не могут быть расчленены: ",
              0,
              "."
            ],
            "many": [
              "Не могут быть расчленены: ",
              0,
              "."
            ],
            "other": [
              "Не могут быть расчленены: ",
              0,
              "."
            ]
          }
        ]
      ],
      "explodeXref": [
        [
          "count",
          2,
          {
            "=1": "Является внешней ссылкой: 1.",
            "one": [
              "Являются внешними ссылками: ",
              0,
              "."
            ],
            "few": [
              "Являются внешними ссылками: ",
              0,
              "."
            ],
            "many": [
              "Являются внешними ссылками: ",
              0,
              "."
            ],
            "other": [
              "Являются внешними ссылками: ",
              0,
              "."
            ]
          }
        ]
      ],
      "explodeMinserted": [
        [
          "count",
          2,
          {
            "=1": "Вставлен массивом: 1.",
            "one": [
              "Вставлены массивом: ",
              0,
              "."
            ],
            "few": [
              "Вставлены массивом: ",
              0,
              "."
            ],
            "many": [
              "Вставлены массивом: ",
              0,
              "."
            ],
            "other": [
              "Вставлены массивом: ",
              0,
              "."
            ]
          }
        ]
      ],
      "requiresNumberOrTwoCorners": "Требуется число или две точки 2D-угла.",
      "explodeLostWidth": "При расчленении этой полилинии потеряны сведения о ширине.\nИх можно восстановить командой ОТМЕНИТЬ.",
      "explodeCannot": [
        "Не удалось расчленить ",
        [
          "name"
        ]
      ],
      "noneFound": "Ничего не найдено.",
      "massPropRegionsIgnored": [
        [
          "count",
          2,
          {
            "one": [
              "Проигнорировано областей: ",
              0,
              "."
            ],
            "few": [
              "Проигнорировано областей: ",
              0,
              "."
            ],
            "many": [
              "Проигнорировано областей: ",
              0,
              "."
            ],
            "other": [
              "Проигнорировано областей: ",
              0,
              "."
            ]
          }
        ]
      ],
      "massPropNoneSelected": "Не выбраны тела или области.",
      "massPropNothingSelected": "Ничего не выбрано.",
      "massPropUnableToOpen": [
        "Не удается открыть файл характеристик массы и площади ",
        [
          "name"
        ],
        "."
      ],
      "massPropRegions": [
        "\n ----------------------   ОБЛАСТИ   ---------------------- \n\nПлощадь:                 ",
        [
          "area"
        ],
        " \nПериметр:                ",
        [
          "perimeter"
        ],
        " \nОграничивающая рамка: X: ",
        [
          "minX"
        ],
        "  --  ",
        [
          "maxX"
        ],
        " \n                      Y: ",
        [
          "minY"
        ],
        "  --  ",
        [
          "maxY"
        ],
        " \nЦентр масс:           X: ",
        [
          "x"
        ],
        " \n                      Y: ",
        [
          "y"
        ],
        " \nМоменты инерции:      X: ",
        [
          "momentX"
        ],
        "  \n                      Y: ",
        [
          "momentY"
        ],
        "  \nЦ/беж. мом. инерции: XY: ",
        [
          "productXY"
        ],
        "  \nРадиусы инерции:      X: ",
        [
          "radiusX"
        ],
        " \n                      Y: ",
        [
          "radiusY"
        ],
        " \nГлавные моменты и направления X-Y относительно центра масс:\n                      I: ",
        [
          "i"
        ],
        " вдоль [",
        [
          "iX"
        ],
        " ",
        [
          "iY"
        ],
        "]\n                      J: ",
        [
          "j"
        ],
        " вдоль [",
        [
          "jX"
        ],
        " ",
        [
          "jY"
        ],
        "]\n"
      ],
      "massPropRegionsInSpace": [
        "\n ----------------------   ОБЛАСТИ   ---------------------- \n\nПлощадь:                 ",
        [
          "area"
        ],
        " \nПериметр:                ",
        [
          "perimeter"
        ],
        " \nОграничивающая рамка: X: ",
        [
          "minX"
        ],
        "  --  ",
        [
          "maxX"
        ],
        " \n                      Y: ",
        [
          "minY"
        ],
        "  --  ",
        [
          "maxY"
        ],
        " \n                      Z: ",
        [
          "minZ"
        ],
        "  --  ",
        [
          "maxZ"
        ],
        " \nЦентр масс:           X: ",
        [
          "x"
        ],
        " \n                      Y: ",
        [
          "y"
        ],
        " \n                      Z: ",
        [
          "z"
        ],
        " \n"
      ],
      "massPropSolids": [
        "\n ----------------    ТЕЛА     ---------------- \n\nМасса:                   ",
        [
          "mass"
        ],
        " \nОбъем:                   ",
        [
          "volume"
        ],
        " \nОграничивающая рамка: X: ",
        [
          "minX"
        ],
        "  --  ",
        [
          "maxX"
        ],
        " \n                      Y: ",
        [
          "minY"
        ],
        "  --  ",
        [
          "maxY"
        ],
        " \n                      Z: ",
        [
          "minZ"
        ],
        "  --  ",
        [
          "maxZ"
        ],
        " \nЦентр масс:           X: ",
        [
          "x"
        ],
        " \n                      Y: ",
        [
          "y"
        ],
        " \n                      Z: ",
        [
          "z"
        ],
        " \nМоменты инерции:      X: ",
        [
          "momentX"
        ],
        "  \n                      Y: ",
        [
          "momentY"
        ],
        "  \n                      Z: ",
        [
          "momentZ"
        ],
        "  \nЦ/беж. мом. инерции: XY: ",
        [
          "productXY"
        ],
        "  \n                     YZ: ",
        [
          "productYZ"
        ],
        "  \n                     ZX: ",
        [
          "productZX"
        ],
        "  \nРадиусы инерции:      X: ",
        [
          "radiusX"
        ],
        " \n                      Y: ",
        [
          "radiusY"
        ],
        " \n                      Z: ",
        [
          "radiusZ"
        ],
        " \nГлавные моменты и направления X-Y-Z относительно центра масс:\n                      I: ",
        [
          "i"
        ],
        " вдоль [",
        [
          "iX"
        ],
        " ",
        [
          "iY"
        ],
        " ",
        [
          "iZ"
        ],
        "]\n                      J: ",
        [
          "j"
        ],
        " вдоль [",
        [
          "jX"
        ],
        " ",
        [
          "jY"
        ],
        " ",
        [
          "jZ"
        ],
        "]\n                      К: ",
        [
          "k"
        ],
        " вдоль [",
        [
          "kX"
        ],
        " ",
        [
          "kY"
        ],
        " ",
        [
          "kZ"
        ],
        "]\n"
      ],
      "noneFoundToConvert": "Ничего не найдено.",
      "onlySplineFittedPolylines": "В сплайн могут быть преобразованы только сглаженные сплайном полилинии.",
      "unableToConvertSelectedObject": "Не удается преобразовать выбранный объект.",
      "currentUcsName": [
        "Текущая ПСК:  ",
        [
          "kind",
          1,
          {
            "world": "*МИРОВАЯ*",
            "unnamed": "*БЕЗ ИМЕНИ*",
            "top": "*ВЕРХНЯЯ*",
            "bottom": "*НИЖНЯЯ*",
            "front": "*ПЕРЕДНЯЯ*",
            "back": "*ЗАДНЯЯ*",
            "left": "*ЛЕВАЯ*",
            "right": "*ПРАВАЯ*",
            "other": [
              [
                "name"
              ]
            ]
          }
        ]
      ],
      "listedUcsName": [
        "Имя текущей ПСК: ",
        [
          "kind",
          1,
          {
            "world": "*МИРОВАЯ*",
            "unnamed": "*БЕЗ ИМЕНИ*",
            "top": "*ВЕРХНЯЯ*",
            "bottom": "*НИЖНЯЯ*",
            "front": "*ПЕРЕДНЯЯ*",
            "back": "*ЗАДНЯЯ*",
            "left": "*ЛЕВАЯ*",
            "right": "*ПРАВАЯ*",
            "other": [
              "\"",
              [
                "name"
              ],
              "\""
            ]
          }
        ]
      ],
      "savedUcsHeader": "Именованные системы координат:",
      "savedUcsEntry": [
        "\"",
        [
          "name"
        ],
        "\"\n     Начало = <",
        [
          "originX"
        ],
        ",",
        [
          "originY"
        ],
        ",",
        [
          "originZ"
        ],
        ">, Ось X = <",
        [
          "xAxisX"
        ],
        ",",
        [
          "xAxisY"
        ],
        ",",
        [
          "xAxisZ"
        ],
        ">\n     Ось Y = <",
        [
          "yAxisX"
        ],
        ",",
        [
          "yAxisY"
        ],
        ",",
        [
          "yAxisZ"
        ],
        ">, Ось Z = <",
        [
          "zAxisX"
        ],
        ",",
        [
          "zAxisY"
        ],
        ",",
        [
          "zAxisZ"
        ],
        ">"
      ],
      "ucsUndefined": [
        "Не удается найти ПСК \"",
        [
          "name"
        ],
        "\"."
      ],
      "planUcsNotFound": [
        "Не удается найти ПСК \"",
        [
          "name"
        ],
        "\"."
      ],
      "noMatchingUcs": "  Не найдены соответствующие ПСК.",
      "ucsDeleted": [
        "Удалено ",
        [
          "count"
        ],
        " ",
        [
          "count",
          2,
          {
            "=1": "имя",
            "one": "имен",
            "few": "имен",
            "many": "имен",
            "other": "имен"
          }
        ],
        " ПСК."
      ],
      "invalidUcsName": "ПСК -- неверное имя.",
      "coincidentWithFirstPoint": "Совпадение с первой точкой",
      "pointsAreColinear": "Точки лежат на одной прямой",
      "pointsAreCoincident": "Точки совпадают",
      "noSolidSurfaceOrMesh": "Нет 3D-тела, поверхности или сети.",
      "ucsNoCoordinateSystem": "Этот объект не определяет систему координат",
      "polyline3dNoCoordinateSystem": "Объект трехмерная полилиния не определяет систему координат",
      "zAxisNotSupported": "Параметр \"Ось Z\" для выбранного объекта не поддерживается.",
      "noPreviousUcs": "Список последних использовавшихся систем координат пуст.",
      "everythingUndone": "Все было отменено",
      "nothingToUndo": "Нечего отменять",
      "nothingToRedo": "Нечего восстанавливать",
      "everythingRedone": "Все было восстановлено",
      "redoMustFollowUndo": "Команда ПОВТОРИТЬ должна следовать сразу после О или ОТМЕНИТЬ.",
      "alreadyRedone": "Последняя из отмененных операций уже была повторена.",
      "undoSettings": [
        "Текущие настройки: Авто = ",
        [
          "auto",
          1,
          {
            "on": "Вкл",
            "other": "Откл"
          }
        ],
        ", Управление = ",
        [
          "control",
          1,
          {
            "all": "Все",
            "one": "Один",
            "other": "Нет"
          }
        ],
        ", Объединить = ",
        [
          "combine",
          1,
          {
            "yes": "Есть",
            "other": "Нет"
          }
        ],
        ", Слой = ",
        [
          "layer",
          1,
          {
            "yes": "Есть",
            "other": "Нет"
          }
        ]
      ],
      "markEncountered": "Найдена метка",
      "startOfGroup": "Найдено начало группы.\nДля продолжения введите \"ОТМЕНИТЬ КОНЕЦ\".",
      "undoGroup": "ГРУППА",
      "undoListGroup": "Группа команд",
      "undoListMark": "- Метка -",
      "dropGeometryStep": "DROPGEOM ГРУППА",
      "menuStep": [
        [
          "command"
        ],
        " ГРУППА"
      ],
      "emptyMenuStep": [
        "ГРУППА ",
        [
          "command"
        ]
      ],
      "shortcutMenuEntry": [
        [
          "entry",
          1,
          {
            "erase": "Стереть",
            "move": "Перенести",
            "copySelection": "Копировать выбранные",
            "scale": "Масштаб",
            "rotate": "Повернуть",
            "deselectAll": "Отменить выбор",
            "properties": "Свойства",
            "pan": "Панорамирование",
            "cut": "Вырезать",
            "copy": "Копировать",
            "copyBase": "Копировать с базовой точкой",
            "paste": "Вставить",
            "other": ""
          }
        ]
      ],
      "shortcutMenuEntryKey": [
        [
          "entry",
          1,
          {
            "cut": "Ctrl+X",
            "copy": "Ctrl+C",
            "copyBase": "Ctrl+Shift+C",
            "paste": "Ctrl+V",
            "other": ""
          }
        ]
      ],
      "menuItemStep": "ГРУППА menu item",
      "intelliZoomStep": "INTELLIZOOM",
      "intelliPanStep": "INTELLIPAN",
      "viewCubeStep": "'.VIEWCUBEACTION",
      "layerManagerStep": "'.-LAYER",
      "changePropertiesStep": "СВОЙСТВА",
      "modifyPropertyStep": "Изменение свойства",
      "gripEditStep": "Редактирование с помощью ручек",
      "uDisabled": "Команда О отключена. Для ее включения используйте команду ОТМЕНИТЬ",
      "redoDisabled": [
        [
          "command",
          1,
          {
            "mredo": "Команды ПОВТОРИТЬ и МПОВТОРИТЬ отключены",
            "other": "Команда ПОВТОРИТЬ отключена"
          }
        ],
        ". Для включения режима используйте команду ОТМЕНИТЬ У."
      ],
      "requiresIntegerValueOrKeyword": [
        "Требуется целое число ",
        [
          "value"
        ],
        ", или ключевое слово."
      ],
      "requiresIntegerBetweenOrKeyword": [
        "Требуется целое значение от ",
        [
          "min"
        ],
        " до ",
        [
          "max"
        ],
        ", или ключевое слово."
      ],
      "yesOrNoPlease": "Ответьте Да или Нет.",
      "requiresDistanceNumberXOrKeyword": "Требуется расстояние, числоX или ключевое слово.",
      "noPreviousView": "Предыдущего вида нет.",
      "currentLinetype": [
        "Текущий тип линий:  \"",
        [
          "name"
        ],
        "\""
      ],
      "linetypeByLayer": "ПоСлою",
      "linetypeNotFound": [
        "Тип линий \"",
        [
          "name"
        ],
        "\" не найден в acad.lin.\nИспользуйте параметр \"Загрузить\" для загрузки его из другого файла."
      ],
      "loadedLinetypes": "ПоСлою, ПоБлоку, или один из загруженных типов линий:",
      "linetypeColumns": "      Имя             Описание\n---------------- ------------------",
      "linetypesInFile": [
        "Типы линий, описанные в файле ",
        [
          "file"
        ],
        ":"
      ],
      "fileLinetypeColumns": "      Имя            Описание\n---------------- -------------------",
      "solidLine": "Сплошная линия",
      "noMatchingLinetypes": "  Не найдены соответствующие имена типов линий.",
      "linetypeLoaded": [
        "Тип линий \"",
        [
          "name"
        ],
        "\" загружен."
      ],
      "linetypeReloaded": [
        "Тип линий \"",
        [
          "name"
        ],
        "\" перезагружен."
      ],
      "noLinetypesInFile": [
        "В файле ",
        [
          "file"
        ],
        " не найдено соответствующих типов линий."
      ],
      "cantFindFile": [
        "\"",
        [
          "file"
        ],
        "\": Не удается найти файл."
      ],
      "invalidColorNumber": "Неверный номер цвета.",
      "tagCannotBeNull": "Тег не может быть пустым",
      "attdefTextStyle": [
        "Текущий стиль текста:  \"",
        [
          "style"
        ],
        "\"  Высота текста:  ",
        [
          "height"
        ],
        "  Выравнивание:  ",
        [
          "justify"
        ]
      ],
      "blockConversion": "Текущие настройки: преобразование объектов = Преобразовать",
      "invalidBlockName": "Неверное имя блока.",
      "invalidNewBlockName": "блок -- неверное имя.",
      "blockReferencesItself": [
        "Блок \"",
        [
          "name"
        ],
        "\" ссылается сам на себя"
      ],
      "blockRedefined": [
        "Блок \"",
        [
          "name"
        ],
        "\" переопределен"
      ],
      "blockIsXref": [
        "\"",
        [
          "name"
        ],
        "\" во Вн-ссыл.. Переопределение невозможно."
      ],
      "zBaseNotZero": "ВНИМАНИЕ! Координата Z базовой точки вставки не равна нулю.",
      "definedBlocks": "Определенные блоки.",
      "definedBlock": [
        "  \"",
        [
          "name"
        ],
        "\""
      ],
      "definedXref": [
        "  Вн-ссылка  ",
        [
          "name"
        ],
        ": не найдено"
      ],
      "blockCounts": [
        "Собственные     Внешние     Зависимые     Анонимные\nблоки           ссылки      блоки         блоки\n",
        [
          "user"
        ],
        "        ",
        [
          "external"
        ],
        "        ",
        [
          "dependent"
        ],
        "         ",
        [
          "unnamed"
        ]
      ],
      "insertBlockCounts": [
        "Собственные     Анонимные\nблоки           блоки\n",
        [
          "user"
        ],
        "           ",
        [
          "unnamed"
        ]
      ],
      "rectangleModes": [
        "Текущие режимы:",
        [
          "corners",
          1,
          {
            "chamfer": [
              "  Фаска=",
              [
                "first"
              ],
              " x ",
              [
                "second"
              ]
            ],
            "other": ""
          }
        ],
        [
          "hasElevation",
          1,
          {
            "yes": [
              "  Уровень=",
              [
                "elevation"
              ]
            ],
            "other": ""
          }
        ],
        [
          "corners",
          1,
          {
            "fillet": [
              "  Радиус сопряжения=",
              [
                "first"
              ]
            ],
            "other": ""
          }
        ],
        [
          "hasThickness",
          1,
          {
            "yes": [
              "  Толщина=",
              [
                "thickness"
              ]
            ],
            "other": ""
          }
        ],
        [
          "hasWidth",
          1,
          {
            "yes": [
              "  Ширина=",
              [
                "width"
              ]
            ],
            "other": ""
          }
        ],
        [
          "hasRotation",
          1,
          {
            "yes": [
              "  Поворот=",
              [
                "rotation"
              ]
            ],
            "other": ""
          }
        ]
      ],
      "textEditSettings": [
        "Текущие настройки: режим редактирования = ",
        [
          "mode",
          1,
          {
            "single": "Один",
            "other": "Несколько"
          }
        ]
      ],
      "totalArea": [
        "Общая площадь = ",
        [
          "total"
        ]
      ],
      "areaReport": [
        "Площадь = ",
        [
          "area"
        ],
        ", ",
        [
          "measured",
          1,
          {
            "circumference": "Длина окружности",
            "length": "Длина",
            "other": "Периметр"
          }
        ],
        " = ",
        [
          "around"
        ]
      ],
      "objectHasNoArea": "Выбранный объект не обладает площадью",
      "polylineWidthIgnored": "При вычислении площади ширина полилиний не учитывается.",
      "allSegmentsUndone": "Все сегменты уже удалены.",
      "polyline3dNotLevel": "Вершины 3D-полилинии имеют различные координаты Z.",
      "all3dSegmentsUndone": "Все сегменты уже удалены.",
      "distanceTotal": [
        "Расстояние = ",
        [
          "value"
        ]
      ],
      "distanceReport": [
        "Расстояние = ",
        [
          "distance"
        ],
        ",  Угол в плоскости XY = ",
        [
          "angleInPlane"
        ],
        ",  Угол от плоскости XY = ",
        [
          "angleFromPlane"
        ],
        "\nДельта X = ",
        [
          "deltaX"
        ],
        ",  Дельта Y = ",
        [
          "deltaY"
        ],
        ",   Дельта Z = ",
        [
          "deltaZ"
        ]
      ],
      "idReport": [
        " X = ",
        [
          "x"
        ],
        "     Y = ",
        [
          "y"
        ],
        "     Z = ",
        [
          "z"
        ]
      ],
      "linesNonCoplanar": "Отрезки не компланарны.",
      "lineAndPolylineNonCoplanar": "Отрезок и полилиния не компланарны.",
      "twoEntitiesNonCoplanar": "Исходные объекты не компланарны.",
      "cannotFilletBetween": "Невозможно выполнить сопряжение данных объектов.",
      "noValidFillet": [
        "Отсутствует допустимое сопряжение с радиусом ",
        [
          "radius"
        ]
      ],
      "cannotFilletItself": "Невозможно соединить сопряжением объект с самим собой.",
      "chamferNot3dPolyline": "  Для 3D-объектов полилинии нельзя построить фаску.",
      "filletNot3dPolyline": "  Для 3D-объектов полилинии нельзя построить сопряжение.",
      "collinearCannotFillet": "\"сопряжение\" — недопустимое свойство для коллинеарных отрезков.",
      "capNeedsLineOrRay": "Для \"cap\"-сопряжения первый объект должен быть отрезком или лучом.",
      "startPointMustDiffer": "Точка на луче угла должна отличаться от точки вершины",
      "noUsableObjectSelected": "Среди выбранных объектов нет пригодных",
      "collinearCannotChamfer": "\"фаску\" — недопустимое свойство для коллинеарных отрезков.",
      "cannotChamferItself": "Невозможно соединить фаской объект с самим собой.",
      "segmentsNotConsecutive": "Сегменты полилинии должны быть смежными или разделенными одним сегментом",
      "notA2dPolyline": "Выбранный объект не является 2D-полилинией",
      "cornersSkipped": [
        [
          "parallel",
          2,
          {
            "=0": "",
            "one": [
              0,
              " были параллельны    "
            ],
            "few": [
              0,
              " были параллельны    "
            ],
            "many": [
              0,
              " были параллельны    "
            ],
            "other": [
              0,
              " были параллельны    "
            ]
          }
        ],
        [
          "tooShort",
          2,
          {
            "=0": "",
            "one": [
              0,
              " были меньше допустимой величины    "
            ],
            "few": [
              0,
              " были меньше допустимой величины    "
            ],
            "many": [
              0,
              " были меньше допустимой величины    "
            ],
            "other": [
              0,
              " были меньше допустимой величины    "
            ]
          }
        ],
        [
          "divergent",
          2,
          {
            "=0": "",
            "one": [
              0,
              " были расходящимися    "
            ],
            "few": [
              0,
              " были расходящимися    "
            ],
            "many": [
              0,
              " были расходящимися    "
            ],
            "other": [
              0,
              " были расходящимися    "
            ]
          }
        ]
      ],
      "invalid": "*Неверно*",
      "styleNameInUse": [
        [
          "table",
          1,
          {
            "dimension": "размерный стиль",
            "other": "стиль текста"
          }
        ],
        " с именем \"",
        [
          "name"
        ],
        "\" уже существует."
      ],
      "currentDimStyle": [
        "Текущий размерный стиль:  ",
        [
          "name"
        ],
        "  Аннотативный: Нет"
      ],
      "dimStyleOfDimension": [
        "Размерный стиль: ",
        [
          "name"
        ]
      ],
      "unknownDimStyle": "Неизвестный размерный стиль.",
      "namedDimStyles": "Именованные размерные стили:",
      "noMatchingDimStyles": "  Соответствующие размерные стили не найдены.",
      "splineSettingsFit": [
        "Текущие настройки: Способ=Определяющие   Узлы=",
        [
          "knots",
          1,
          {
            "chord": "Хорда",
            "sqrtChord": "Квадратный корень",
            "other": "Равномерные"
          }
        ]
      ],
      "splineSettingsCv": [
        "Текущие настройки: Способ=УВ   Порядок=",
        [
          "degree"
        ]
      ],
      "requiresIntegerBetween": [
        "Требуется целое значение от ",
        [
          "min"
        ],
        " до ",
        [
          "max"
        ],
        "."
      ],
      "commandCompletelyUndone": "Команда полностью отменена.",
      "commandCompletelyUndoneShort": "Команда полностью отменена.",
      "linesParallel": "Отрезки параллельны",
      "linesDiverge": "Отрезки расходятся",
      "filletRadiusTooLarge": "Радиус сопряжения превосходит допустимую величину",
      "chamferDistanceTooLarge": "Размер фаски превосходит допустимую величину",
      "cannotChamferArcSegments": "Невозможно построить фаской между дуговыми сегментами полилинии.",
      "chamferRequiresLines": "Фаска строится между двумя отрезками (не дуговые сегменты).",
      "cannotFilletBetweenThese": "Невозможно выполнить сопряжение данных объектов.",
      "filletRequiresObjects": "Сопряжение строится между двумя отрезками, дугами или кругами.",
      "filletRequiresNotBlocks": "Сопряжение строится между двумя отрезками, дугами или кругами (не вхождения блоков).",
      "filletRequiresNotTables": "Сопряжение строится между двумя отрезками, дугами или кругами (не таблицы).",
      "filletRequiresNotDimensions": "Сопряжение строится между двумя отрезками, дугами или кругами (не размеры).",
      "unableToFilletCurves": "Невозможно выполнить сопряжение кривых.",
      "noValidCurveFillet": [
        "Сопряжение с радиусом ",
        [
          "radius"
        ],
        " невозможно"
      ],
      "entitiesNonCoplanar": "Исходные объекты не компланарны.",
      "chamferRequiresTwoLines": "Фаска строится между двумя отрезками.",
      "chamferRequiresNotBlocks": "Фаска строится между двумя отрезками (не вхождения блоков).",
      "chamferRequiresNotTables": "Фаска строится между двумя отрезками (не таблицы).",
      "chamferRequiresNotDimensions": "Фаска строится между двумя отрезками (не размеры).",
      "cannotChamferBetween": "Не удается построить фаску для данных объектов",
      "linesChamfered": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " отрезка(ов) были соединены фаской"
            ],
            "few": [
              0,
              " отрезка(ов) были соединены фаской"
            ],
            "many": [
              0,
              " отрезка(ов) были соединены фаской"
            ],
            "other": [
              0,
              " отрезка(ов) были соединены фаской"
            ]
          }
        ]
      ],
      "linesFilleted": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " отрезка(ов) были соединены сопряжением"
            ],
            "few": [
              0,
              " отрезка(ов) были соединены сопряжением"
            ],
            "many": [
              0,
              " отрезка(ов) были соединены сопряжением"
            ],
            "other": [
              0,
              " отрезка(ов) были соединены сопряжением"
            ]
          }
        ]
      ],
      "nothingJoined": [
        "0 объектов объединено",
        [
          "count",
          2,
          {
            "=1": ", 1 объект пропущен при обработке",
            "one": [
              ", пропущено объектов при обработке: ",
              0
            ],
            "few": [
              ", пропущено объектов при обработке: ",
              0
            ],
            "many": [
              ", пропущено объектов при обработке: ",
              0
            ],
            "other": [
              ", пропущено объектов при обработке: ",
              0
            ]
          }
        ]
      ],
      "linesJoined": [
        "Объединено линий: ",
        [
          "count"
        ],
        ", получена 1 линия",
        [
          "discarded",
          2,
          {
            "=0": "",
            "=1": ", 1 объект пропущен при обработке",
            "one": [
              ", пропущено объектов при обработке: ",
              0
            ],
            "few": [
              ", пропущено объектов при обработке: ",
              0
            ],
            "many": [
              ", пропущено объектов при обработке: ",
              0
            ],
            "other": [
              ", пропущено объектов при обработке: ",
              0
            ]
          }
        ]
      ],
      "arcsJoined": [
        "Объединено дуг: ",
        [
          "count"
        ],
        ", получена 1 дуга",
        [
          "discarded",
          2,
          {
            "=0": "",
            "=1": ", 1 объект пропущен при обработке",
            "one": [
              ", пропущено объектов при обработке: ",
              0
            ],
            "few": [
              ", пропущено объектов при обработке: ",
              0
            ],
            "many": [
              ", пропущено объектов при обработке: ",
              0
            ],
            "other": [
              ", пропущено объектов при обработке: ",
              0
            ]
          }
        ]
      ],
      "arcsJoinedIntoCircle": [
        [
          "count"
        ],
        " дуг объединено и преобразовано в окружность",
        [
          "discarded",
          2,
          {
            "=0": "",
            "=1": ", 1 объект пропущен при обработке",
            "one": [
              ", пропущено объектов при обработке: ",
              0
            ],
            "few": [
              ", пропущено объектов при обработке: ",
              0
            ],
            "many": [
              ", пропущено объектов при обработке: ",
              0
            ],
            "other": [
              ", пропущено объектов при обработке: ",
              0
            ]
          }
        ]
      ],
      "objectsConvertedToPolylines": [
        "Преобразовано объектов: ",
        [
          "count"
        ],
        ", ",
        [
          "polylines",
          2,
          {
            "=1": "получена 1 полилиния",
            "one": [
              "получено полилиний: ",
              0
            ],
            "few": [
              "получено полилиний: ",
              0
            ],
            "many": [
              "получено полилиний: ",
              0
            ],
            "other": [
              "получено полилиний: ",
              0
            ]
          }
        ],
        [
          "discarded",
          2,
          {
            "=0": "",
            "=1": ", 1 объект пропущен при обработке",
            "one": [
              ", пропущено объектов при обработке: ",
              0
            ],
            "few": [
              ", пропущено объектов при обработке: ",
              0
            ],
            "many": [
              ", пропущено объектов при обработке: ",
              0
            ],
            "other": [
              ", пропущено объектов при обработке: ",
              0
            ]
          }
        ]
      ],
      "segmentsJoinedIntoPolyline": [
        [
          "count",
          2,
          {
            "=1": "1 сегмент полилинии объединен в 1 полилинию",
            "one": [
              "Объединено сегментов: ",
              0,
              ", получена 1 полилиния"
            ],
            "few": [
              "Объединено сегментов: ",
              0,
              ", получена 1 полилиния"
            ],
            "many": [
              "Объединено сегментов: ",
              0,
              ", получена 1 полилиния"
            ],
            "other": [
              "Объединено сегментов: ",
              0,
              ", получена 1 полилиния"
            ]
          }
        ],
        [
          "discarded",
          2,
          {
            "=0": "",
            "=1": ", 1 объект пропущен при обработке",
            "one": [
              ", пропущено объектов при обработке: ",
              0
            ],
            "few": [
              ", пропущено объектов при обработке: ",
              0
            ],
            "many": [
              ", пропущено объектов при обработке: ",
              0
            ],
            "other": [
              ", пропущено объектов при обработке: ",
              0
            ]
          }
        ]
      ],
      "segmentsJoinedInto3dPolylines": [
        [
          "count",
          2,
          {
            "=1": "1 сегмент объединен в 1 3D-полилинию",
            "one": [
              "Объединено сегментов: ",
              0,
              ", ",
              [
                "polylines",
                2,
                {
                  "=1": "получена 1 3D-полилиния",
                  "one": [
                    "получено 3D-полилиний: ",
                    0
                  ],
                  "few": [
                    "получено 3D-полилиний: ",
                    0
                  ],
                  "many": [
                    "получено 3D-полилиний: ",
                    0
                  ],
                  "other": [
                    "получено 3D-полилиний: ",
                    0
                  ]
                }
              ]
            ],
            "few": [
              "Объединено сегментов: ",
              0,
              ", ",
              [
                "polylines",
                2,
                {
                  "=1": "получена 1 3D-полилиния",
                  "one": [
                    "получено 3D-полилиний: ",
                    0
                  ],
                  "few": [
                    "получено 3D-полилиний: ",
                    0
                  ],
                  "many": [
                    "получено 3D-полилиний: ",
                    0
                  ],
                  "other": [
                    "получено 3D-полилиний: ",
                    0
                  ]
                }
              ]
            ],
            "many": [
              "Объединено сегментов: ",
              0,
              ", ",
              [
                "polylines",
                2,
                {
                  "=1": "получена 1 3D-полилиния",
                  "one": [
                    "получено 3D-полилиний: ",
                    0
                  ],
                  "few": [
                    "получено 3D-полилиний: ",
                    0
                  ],
                  "many": [
                    "получено 3D-полилиний: ",
                    0
                  ],
                  "other": [
                    "получено 3D-полилиний: ",
                    0
                  ]
                }
              ]
            ],
            "other": [
              "Объединено сегментов: ",
              0,
              ", ",
              [
                "polylines",
                2,
                {
                  "=1": "получена 1 3D-полилиния",
                  "one": [
                    "получено 3D-полилиний: ",
                    0
                  ],
                  "few": [
                    "получено 3D-полилиний: ",
                    0
                  ],
                  "many": [
                    "получено 3D-полилиний: ",
                    0
                  ],
                  "other": [
                    "получено 3D-полилиний: ",
                    0
                  ]
                }
              ]
            ]
          }
        ],
        [
          "discarded",
          2,
          {
            "=0": "",
            "=1": ", 1 объект пропущен при обработке",
            "one": [
              ", пропущено объектов при обработке: ",
              0
            ],
            "few": [
              ", пропущено объектов при обработке: ",
              0
            ],
            "many": [
              ", пропущено объектов при обработке: ",
              0
            ],
            "other": [
              ", пропущено объектов при обработке: ",
              0
            ]
          }
        ]
      ],
      "ellipticalArcsJoined": [
        "Объединено эллиптических дуг: ",
        [
          "count"
        ],
        ", получена 1 дуга",
        [
          "discarded",
          2,
          {
            "=0": "",
            "=1": ", 1 объект пропущен при обработке",
            "one": [
              ", пропущено объектов при обработке: ",
              0
            ],
            "few": [
              ", пропущено объектов при обработке: ",
              0
            ],
            "many": [
              ", пропущено объектов при обработке: ",
              0
            ],
            "other": [
              ", пропущено объектов при обработке: ",
              0
            ]
          }
        ]
      ],
      "objectsJoinedIntoSplines": [
        "Объединено объектов: ",
        [
          "count"
        ],
        ", ",
        [
          "splines",
          2,
          {
            "=1": "получен 1 сплайн",
            "one": [
              "получено сплайнов: ",
              0
            ],
            "few": [
              "получено сплайнов: ",
              0
            ],
            "many": [
              "получено сплайнов: ",
              0
            ],
            "other": [
              "получено сплайнов: ",
              0
            ]
          }
        ],
        [
          "discarded",
          2,
          {
            "=0": "",
            "=1": ", 1 объект пропущен при обработке",
            "one": [
              ", пропущено объектов при обработке: ",
              0
            ],
            "few": [
              ", пропущено объектов при обработке: ",
              0
            ],
            "many": [
              ", пропущено объектов при обработке: ",
              0
            ],
            "other": [
              ", пропущено объектов при обработке: ",
              0
            ]
          }
        ]
      ],
      "objectsConvertedToSplines": [
        "Преобразовано объектов: ",
        [
          "count"
        ],
        ", ",
        [
          "splines",
          2,
          {
            "=1": "получен 1 сплайн",
            "one": [
              "получено сплайнов: ",
              0
            ],
            "few": [
              "получено сплайнов: ",
              0
            ],
            "many": [
              "получено сплайнов: ",
              0
            ],
            "other": [
              "получено сплайнов: ",
              0
            ]
          }
        ],
        [
          "discarded",
          2,
          {
            "=0": "",
            "=1": ", 1 объект пропущен при обработке",
            "one": [
              ", пропущено объектов при обработке: ",
              0
            ],
            "few": [
              ", пропущено объектов при обработке: ",
              0
            ],
            "many": [
              ", пропущено объектов при обработке: ",
              0
            ],
            "other": [
              ", пропущено объектов при обработке: ",
              0
            ]
          }
        ]
      ],
      "objectsJoinedToSource": [
        [
          "count",
          2,
          {
            "=1": "Соединен с исходными: 1 объект",
            "one": [
              "Объектов, соединенных с исходными: ",
              0
            ],
            "few": [
              "Объектов, соединенных с исходными: ",
              0
            ],
            "many": [
              "Объектов, соединенных с исходными: ",
              0
            ],
            "other": [
              "Объектов, соединенных с исходными: ",
              0
            ]
          }
        ],
        [
          "discarded",
          2,
          {
            "=0": "",
            "=1": ", 1 объект пропущен при обработке",
            "one": [
              ", пропущено объектов при обработке: ",
              0
            ],
            "few": [
              ", пропущено объектов при обработке: ",
              0
            ],
            "many": [
              ", пропущено объектов при обработке: ",
              0
            ],
            "other": [
              ", пропущено объектов при обработке: ",
              0
            ]
          }
        ]
      ],
      "ellipticalArcsJoinedToSource": [
        [
          "count",
          2,
          {
            "=1": "1 эллиптическая дуга объединена с источником",
            "one": [
              0,
              " эллиптических дуг объединено с источником"
            ],
            "few": [
              0,
              " эллиптических дуг объединено с источником"
            ],
            "many": [
              0,
              " эллиптических дуг объединено с источником"
            ],
            "other": [
              0,
              " эллиптических дуг объединено с источником"
            ]
          }
        ],
        [
          "discarded",
          2,
          {
            "=0": "",
            "=1": ", 1 объект пропущен при обработке",
            "one": [
              ", пропущено объектов при обработке: ",
              0
            ],
            "few": [
              ", пропущено объектов при обработке: ",
              0
            ],
            "many": [
              ", пропущено объектов при обработке: ",
              0
            ],
            "other": [
              ", пропущено объектов при обработке: ",
              0
            ]
          }
        ]
      ],
      "ellipseClosed": "Эллипс успешно замкнут.",
      "currentViewDirection": [
        "Текущее направление взгляда:  VIEWDIR=",
        [
          "x"
        ],
        ",",
        [
          "y"
        ],
        ",",
        [
          "z"
        ]
      ],
      "switchingToWcs": "*** Переключение в МСК ***",
      "returningToUcs": "*** Возврат в ПСК ***",
      "invalidInputTryAgain": "Неверный ввод. Повторите.",
      "regeneratingModel": "Выполняется регенерация модели.",
      "regenQueued": "Регенерация отложена.",
      "requiresRegen": "** Не может быть прозрачной, - требуется регенерация.",
      "viewUcsSaved": "UCSVIEW = 1  ПСК будет сохранена с видом",
      "savedViewsHeader": "Сохраненные виды:",
      "viewListHeader": [
        [
          "column"
        ],
        "  Пространство"
      ],
      "viewNameColumn": "Имя вида",
      "viewModelSpace": "М",
      "noMatchingViews": "  Не найдены соответствующие виды.",
      "noMatchingViewNames": "Не найдены соответствующие имена видов.",
      "invalidViewName": "вид -- неверное имя.",
      "viewNotFound": [
        "Не удается найти вид \"",
        [
          "name"
        ],
        "\"."
      ],
      "panExit": "Нажмите ESC или ENTER для выхода, или правую кнопку мыши для вывода контекстного меню.",
      "orbitExit": "Нажмите ESC или ENTER для выхода, либо щелкните правой кнопкой мыши для вызова контекстного меню.",
      "requiresTwoPointsOrDisplacement": "Требуется две точки, либо смещение и нажатие ENTER.",
      "currentOsnapModes": [
        "Текущие режимы привязки: ",
        [
          "modes"
        ]
      ],
      "osnapModeName": [
        [
          "mode",
          1,
          {
            "endpoint": "Кон",
            "midpoint": "Сер",
            "center": "Цен",
            "node": "Узе",
            "quadrant": "Ква",
            "intersection": "Пер",
            "insertion": "Твс",
            "perpendicular": "Нор",
            "tangent": "Кас",
            "nearest": "Бли",
            "apparentIntersection": "Каж Пер",
            "extension": "Про",
            "other": "Пар"
          }
        ]
      ],
      "currentLineweight": [
        "Текущий вес линий: ",
        [
          "value"
        ]
      ],
      "pointingEdgeOn": "Указание точек в ПСК, повернутой ребром, не допускается.",
      "circleDoesNotExist": "Круг не существует.",
      "radiusMustBeNonZero": "Радиус должен быть ненулевым.",
      "noLineOrArcToContinue": "Нет ни отрезка, ни дуги, которые можно продолжить.",
      "allLineSegmentsUndone": "Все сегменты уже удалены.",
      "zeroLengthLineCreated": [
        "В точке (",
        [
          "x"
        ],
        ", ",
        [
          "y"
        ],
        ", ",
        [
          "z"
        ],
        ") создана линия нулевой длины"
      ],
      "positiveNonzero": "Значение должно быть положительным и ненулевым.",
      "parameterCannotBeZero": "Для параметра нельзя задать значение 0. Введите ненулевое число или выражение.",
      "areaPositiveNonzero": "Значение должно быть положительным и ненулевым.",
      "valueMustBePositive": "Значение должно быть положительным.",
      "valueMustBeNonzero": "Значение должно быть ненулевым.",
      "x2dCornerPointOrKeyword": "XТочка 2D-угла или ключевое слово.",
      "previousDirectionNotUcsParallel": [
        "Предыдущее направление не параллельно ПСК, использую ",
        [
          "angle"
        ],
        "."
      ],
      "lineweightRequired": "Требуется вес в единицах веса линий.",
      "lineweightRounded": [
        "Вес линий округляется до ближайшего станлартного значения ",
        [
          "value"
        ]
      ],
      "invalidLineweightNumber": "Неверное значение веса линий.",
      "lineweightNone": "Нет",
      "lineweightByLayer": "BYLAYER",
      "lineweightListByLayer": "ПоСлою",
      "colorRequired": "Требуется стандартное имя или номер цвета.",
      "invalidTrueColor": "Недопустимый цвет. Введите три разделенных запятыми значения от 0 до 255.",
      "invalidOsnapModes": "Неверные режимы объектной привязки.",
      "invalidPoint": "Неверная точка.",
      "snapNotFound": [
        "Режим ",
        [
          "snap",
          1,
          {
            "endpoint": "Конточка ",
            "midpoint": "Середина ",
            "center": "Центр ",
            "quadrant": "Квадрант ",
            "intersection": "Пересечение ",
            "insertion": "Вставка ",
            "perpendicular": "Нормаль ",
            "other": ""
          }
        ],
        "не определен для заданной точки."
      ],
      "invalidPoint2d": "Неверная 2D-точка.",
      "pointOrKeywordRequired": "Требуется точка или ключевое слово.",
      "point2dOrKeywordRequired": "Требуется 2D-точка или ключевое слово.",
      "pointsMustBeDistinct": "Точки не должны совпадать.",
      "requiresDistance": [
        "Требуется численное значение расстояния",
        [
          "keyword",
          1,
          {
            "yes": [
              [
                "points",
                1,
                {
                  "second": ", вторая точка или ключевое слово.",
                  "other": ", две точки или ключевое слово."
                }
              ]
            ],
            "other": [
              [
                "points",
                1,
                {
                  "second": " или вторая точка.",
                  "other": " или две точки."
                }
              ]
            ]
          }
        ]
      ],
      "requiresAngle": [
        "Требуется корректное численное значение угла",
        [
          "keyword",
          1,
          {
            "yes": [
              [
                "points",
                1,
                {
                  "second": ", вторая точка или ключевое слово.",
                  "other": ", две точки или ключевое слово."
                }
              ]
            ],
            "other": [
              [
                "points",
                1,
                {
                  "second": " или вторая точка.",
                  "other": " или две точки."
                }
              ]
            ]
          }
        ]
      ],
      "requiresNumber": [
        "Требуется численное значение",
        [
          "keyword",
          1,
          {
            "yes": " или ключевое слово.",
            "other": "."
          }
        ]
      ],
      "requiresInteger": [
        "Требуется целое значение",
        [
          "keyword",
          1,
          {
            "yes": " или ключевое слово.",
            "other": "."
          }
        ]
      ],
      "requiresRadius": "Требуется численное значение радиуса, точка на окружности или \"Д\".",
      "requiresTangent": "Требуется привязка по касательной и выбор круга, дуги или отрезка.",
      "requiresTangentSelection": "*Требуется режим объектной привязки КАС и выбор круга, дуги или отрезка.",
      "invalidOptionKeyword": "Неправильное ключевое слово.",
      "ambiguousResponse": "Неоднозначный ответ, поясните...",
      "invalidSelection": "*Неверный выбор*",
      "expectsPointOr": [
        "Требуется точка или ",
        [
          "keywords"
        ]
      ],
      "textEditExpectsPoint": [
        "Требуется точка или Последний/",
        [
          "keywords"
        ],
        [
          "mode",
          1,
          {
            "single": "]:",
            "other": ""
          }
        ]
      ],
      "selectionModes": [
        [
          "set",
          1,
          {
            "subobjects": "Рамка/Секрамка/БОКС/Линия/РМн-угол/СМн-угол/Добавить/Исключить/Несколько/Текущий/Отменить/Авто/Единственный/ПОДобъект/ОБъект",
            "oneObject": "Рамка/Последний/Секрамка/БОКС/Все/Линия/РМн-угол/СМн-угол",
            "singleSet": "Рамка/Последний/Секрамка/БОКС/Все/Линия/РМн-угол/СМн-угол/Группа",
            "pathCurve": "Рамка/Последний/Секрамка/БОКС/Все/Линия/РМн-угол/СМн-угол/Группа/Текущий/Авто",
            "sweepPath": "Рамка/Последний/Секрамка/БОКС/Все/Линия/РМн-угол/СМн-угол/Группа/Текущий/Авто/ПОДобъект/ОБъект",
            "crossingObjects": "Рамка/Последний/Секрамка/БОКС/Все/Линия/РМн-угол/СМн-угол/Добавить/Исключить/Несколько/Текущий/Отменить/Авто/Единственный",
            "wholeObjects": "Рамка/Последний/Секрамка/БОКС/Все/Линия/РМн-угол/СМн-угол/Группа/Добавить/Исключить/Несколько/Текущий/Отменить/Авто/Единственный",
            "faceSet": "Секрамка/Линия/СМн-угол",
            "other": "Рамка/Последний/Секрамка/БОКС/Все/Линия/РМн-угол/СМн-угол/Группа/Добавить/Исключить/Несколько/Текущий/Отменить/Авто/Единственный/ПОДобъект/ОБъект"
          }
        ]
      ],
      "noObjectFound": "Объект не найден",
      "arcCannotBeFull360": "Дуга должна быть меньше 360 градусов",
      "objectCannotBeBroken": "Объект не может быть разорван",
      "cannotBreakBlock": "Невозможно разорвать блок",
      "cannotBreakClosedAtOnePoint": "Нельзя разрывать замкнутую периодическую кривую только в одной точке.",
      "arrayType": [
        "Тип = ",
        [
          "type",
          1,
          {
            "rectangular": "Прямоугольный",
            "polar": "Круговой",
            "other": "Траектория"
          }
        ],
        "  Ассоциативный = Нет"
      ],
      "arrayTypeAssociative": [
        "Тип = ",
        [
          "type",
          1,
          {
            "rectangular": "Прямоугольный",
            "polar": "Круговой",
            "other": "Траектория"
          }
        ],
        "  Ассоциативный = Да"
      ],
      "requiresPositiveInteger": "Требуется положительное ненулевое целое число или ключевое слово.",
      "requiresNonzero": "Требуется ненулевое численное значение.",
      "maximumItems": [
        "Максимальное количество элементов = ",
        [
          "count"
        ]
      ],
      "pathCurveIsArrayed": "Объекты, выбранные для создания массива, нельзя использовать в качестве криволинейной траектории.",
      "filteredOut": [
        [
          "count",
          2,
          {
            "one": [
              "Отфильтровано: ",
              0
            ],
            "few": [
              "Отфильтровано: ",
              0
            ],
            "many": [
              "Отфильтровано: ",
              0
            ],
            "other": [
              "Отфильтровано: ",
              0
            ]
          }
        ]
      ],
      "currentHatchPattern": [
        "Текущий образец штриховки:  ",
        [
          "name"
        ]
      ],
      "selectingEverything": "Выбор всех объектов...",
      "selectingEverythingVisible": "Выбираются все видимые объекты...",
      "analyzingSelectedData": "Анализ выбранных данных...",
      "analyzingInternalIslands": "Анализ внутренних островков...",
      "requiresDistanceOrNumberX": "Требуется расстояние (или числоX).",
      "currentTextStyle": [
        "Текущий стиль текста:  \"",
        [
          "style"
        ],
        "\"  Высота текста:  ",
        [
          "height"
        ],
        "  Аннотативный:  Нет  Выравнивание: ",
        [
          "justify"
        ]
      ],
      "textJustifyName": [
        [
          "justify",
          1,
          {
            "center": "Центр",
            "right": "впРаво",
            "middle": "сЕредина",
            "tl": "ВЛ",
            "tc": "ВЦ",
            "tr": "ВП",
            "ml": "СЛ",
            "mc": "СЦ",
            "mr": "СП",
            "bl": "НЛ",
            "bc": "НЦ",
            "br": "НП",
            "other": "сЛева"
          }
        ]
      ],
      "textStylesHeader": "Стили текста:",
      "textStyleEntry": [
        "Имя стиля: ",
        [
          "name"
        ],
        "  Имя шрифта: Arial\n   Высота: ",
        [
          "height"
        ],
        "  Степень сжатия-растяжения: ",
        [
          "width"
        ],
        "  Угол наклона: 0\n   Генерация: Нормальный"
      ],
      "currentTextStyleName": [
        "Текущий стиль текста: \"",
        [
          "name"
        ],
        "\""
      ],
      "currentMTextStyle": [
        "Текущий стиль текста: \"",
        [
          "style"
        ],
        "\". Высота текста: ",
        [
          "height"
        ],
        "  Аннотативный:  Нет"
      ],
      "invalidStyleName": "Неверное имя стиля",
      "lineSpacingRange": [
        "Задайте значение межстрочного интервала от ",
        [
          "min"
        ],
        " (",
        [
          "minFactor"
        ],
        "x) до ",
        [
          "max"
        ],
        " (",
        [
          "maxFactor"
        ],
        "x) включительно."
      ],
      "invalidPointInput": "Введена неверная точка.",
      "invalidInputCapital": "Неверный ввод.",
      "nonAssociativeDimension": "Создан неассоциативный размер.",
      "dimensionTextIs": [
        "Размерный текст = ",
        [
          "text"
        ]
      ],
      "expectsSingleObject": "Требуется один объект.",
      "expectsCornerObject": [
        "Требуется точка или Рамка/Последний/Секрамка/БОКС/Линия/РМн-угол/СМн-угол/",
        [
          "set",
          1,
          {
            "fillet": "оТменить/полИлиния/раДиус",
            "filletRadius": "Радиус]:",
            "chamfer": "оТменить/полИлиния/Длина",
            "other": "Расстояние"
          }
        ]
      ],
      "lastKeyword": "Последний",
      "groupKeyword": "Группа",
      "noObjectSelected": "Объект не выбран.",
      "notLineArcOrCircleToDimension": "Выбранный объект -- не отрезок, не дуга и не круг.",
      "associativeDimensionRequired": "Требуется линейный, ординатный или угловой ассоциативный размер.",
      "selectedObjectNotDimension": "Выбранный объект не является размером.",
      "notCircleOrArc": "Выбранный объект -- не круг и не дуга.",
      "notLineArcOrCircle": "Выбранный объект -- не отрезок, не дуга и не круг.",
      "notALine": "Выбранный объект -- не отрезок.",
      "dimLinesParallel": "Отрезки параллельны.",
      "negativeSpacing": "Недопустимое значение шага, оно не может быть отрицательным.",
      "objectNotSpline": "Выбранный объект - не сплайн.",
      "splineReversed": "Направление сплайна изменено на обратное.",
      "splineMadeRational": "Сплайн не рациональный. Сделаем его таким.",
      "cannotDeleteBeyond": "Невозможно удалить после этого.",
      "objectNotPolyline": "Выбранный объект - не полилиния",
      "expectsPolylineOr": "Требуется точка или Рамка/Последний/Секрамка/БОКС/Все/Линия/РМн-угол/СМн-угол/Несколько]:",
      "cannotJoinClosedPolyline": "Добавление объектов к замкнутой полилинии невозможно",
      "segmentsAddedToPolyline": [
        "Добавлено сегментов: ",
        [
          "count"
        ]
      ],
      "segmentsAddedToPolylines": [
        "Добавлено сегментов: ",
        [
          "count"
        ],
        " (к ",
        [
          "polylines"
        ],
        " полилиниям)"
      ],
      "joinTypeIs": [
        "Способ добавления = ",
        [
          "type",
          1,
          {
            "extend": "Удлинить",
            "add": "Добавить сегмент",
            "other": "Оба (Удлинить или Добавить)"
          }
        ]
      ],
      "notAFitPoint": "Не определяющая точка.",
      "notAControlVertex": "Не является управляющей вершиной.",
      "allAdditionsUndone": "Все добавления отменены.",
      "listObjectName": [
        [
          "name",
          1,
          {
            "line": "ОТРЕЗОК",
            "point": "ТОЧКА",
            "circle": "КРУГ",
            "arc": "ДУГА",
            "ellipse": "ELLIPSE",
            "spline": "SPLINE",
            "lwpolyline": "LWPOLYLINE",
            "polyline": "ПОЛИЛИНИЯ",
            "vertex": "ВЕРШИНА",
            "endSequence": "КОНЕЦ ПОСЛЕДОВАТЕЛЬНОСТИ",
            "text": "TEXT",
            "mtext": "MTEXT",
            "attdef": "ОПРЕДЕЛЕНИЕ АТРИБУТА",
            "attribute": "АТРИБУТ",
            "dimension": "РАЗМЕР",
            "hatch": "HATCH",
            "insert": "ВХОЖДЕНИЕ БЛОКА",
            "region": "REGION",
            "solid3d": "3DSOLID",
            "solid2d": "SOLID",
            "leader": "LEADER",
            "face3d": "3D-ГРАНЬ",
            "wipeout": "WIPEOUT",
            "image": "IMAGE",
            "table": "ACAD_TABLE",
            "mleader": "MULTILEADER",
            "xline": "XLINE",
            "ray": "RAY",
            "other": "МАССИВ"
          }
        ]
      ],
      "listObject": [
        "                  ",
        [
          "name"
        ],
        " Слой: \"",
        [
          "layer"
        ],
        "\""
      ],
      "listSpace": "                           Пространство: Пространство модели",
      "listColor": [
        "                   Цвет: ",
        [
          "color"
        ],
        "    Тип линий: \"",
        [
          "linetype"
        ],
        "\""
      ],
      "listLineweight": [
        "                   Вес линий: ",
        [
          "lineweight"
        ],
        " мм"
      ],
      "listThickness": [
        "                   Толщина = ",
        [
          "thickness"
        ]
      ],
      "listExtrusion": [
        "Направление выдавливания относительно ПСК:\n                   X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listPolylineExtrusion": [
        "Направление выдавливания относительно ПСК:\n                   X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listLwExtrusion": [
        "Направление выдавливания относительно ПСК:\n                   X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listLineFrom": [
        "                от точки, X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listLineTo": [
        "                до точки, X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listSolidFrom": [
        "                от точки, X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listSolidAnd": [
        "                 и точка, X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listFace3dFirst": [
        "            первая точка, X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listFace3dSecond": [
        "            вторая точка, X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listFace3dThird": [
        "            третья точка, X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listFace3dFourth": [
        "         четвертая точка, X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listSolidTo": [
        "                до точки, X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listLineLength": [
        "          ",
        [
          "inUcs",
          1,
          {
            "yes": "В текущей ПСК, ",
            "other": ""
          }
        ],
        "Длина =",
        [
          "length"
        ],
        ", Угол в плоскости XY = ",
        [
          "angle"
        ]
      ],
      "listLine3d": [
        "                  3D Длина  =",
        [
          "length"
        ],
        ", Угол от плоскости XY = ",
        [
          "angle"
        ]
      ],
      "listLineDelta": [
        "                  Дельта X =   ",
        [
          "x"
        ],
        ", Дельта Y =   ",
        [
          "y"
        ],
        ", Дельта Z =   ",
        [
          "z"
        ]
      ],
      "listBasePoint": [
        "                   базовая точка, X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listUnitDirection": [
        "                   единич. направление, X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listAngleInXy": [
        "                   угол в плоскости XY =",
        [
          "angle"
        ]
      ],
      "listAngleFromXy": [
        "                   угол от плоскости XY =",
        [
          "angle"
        ]
      ],
      "listCenter": [
        "       центральная точка, X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listArcCenter": [
        "             центр точка, X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listRadius": [
        "            радиус ",
        [
          "radius"
        ]
      ],
      "listLwRadius": [
        "            радиус ",
        [
          "radius"
        ]
      ],
      "listCircumference": [
        "     длина окружности ",
        [
          "length"
        ]
      ],
      "listArea": [
        "              площадь ",
        [
          "area"
        ]
      ],
      "listCircleArea": [
        "              площадь ",
        [
          "area"
        ]
      ],
      "listStartAngle": [
        "         начальный угол ",
        [
          "angle"
        ]
      ],
      "listEndAngle": [
        "          конечный угол ",
        [
          "angle"
        ]
      ],
      "listLength": [
        "            длина ",
        [
          "length"
        ]
      ],
      "listTotalAngle": [
        "             полный угол ",
        [
          "angle"
        ]
      ],
      "listCurveArea": [
        "                          Площадь: ",
        [
          "area"
        ]
      ],
      "listEllipseArea": [
        "                          Площадь: ",
        [
          "area"
        ]
      ],
      "listCurveCircumference": [
        "                  Длина окружности: ",
        [
          "length"
        ]
      ],
      "listCurveLength": [
        "                            Длина: ",
        [
          "length"
        ]
      ],
      "listEllipseCenter": [
        "                            Центр: X = ",
        [
          "x"
        ],
        ", Y = ",
        [
          "y"
        ],
        ", Z = ",
        [
          "z"
        ]
      ],
      "listEllipseMajor": [
        "                      Большая ось: X = ",
        [
          "x"
        ],
        ", Y = ",
        [
          "y"
        ],
        ", Z = ",
        [
          "z"
        ]
      ],
      "listEllipseMinor": [
        "                        Малая ось: X = ",
        [
          "x"
        ],
        ", Y = ",
        [
          "y"
        ],
        ", Z = ",
        [
          "z"
        ]
      ],
      "listEllipseStart": [
        "                  Начальная точка: X = ",
        [
          "x"
        ],
        ", Y = ",
        [
          "y"
        ],
        ", Z = ",
        [
          "z"
        ]
      ],
      "listEllipseEnd": [
        "                   Конечная точка: X = ",
        [
          "x"
        ],
        ", Y = ",
        [
          "y"
        ],
        ", Z = ",
        [
          "z"
        ]
      ],
      "listEllipseStartAngle": [
        "                   Начальный угол: ",
        [
          "angle"
        ]
      ],
      "listEllipseEndAngle": [
        "                    Конечный угол: ",
        [
          "angle"
        ]
      ],
      "listEllipseRatio": [
        "                  Отношение радиусов: ",
        [
          "ratio"
        ]
      ],
      "listSplineOrder": [
        "                          Порядок: ",
        [
          "order"
        ]
      ],
      "listSplineProperties": [
        "                         Свойства: ",
        [
          "planar",
          1,
          {
            "yes": "Плоский,",
            "other": "Неплоский,"
          }
        ],
        " ",
        [
          "rational",
          1,
          {
            "yes": "Рациональный,",
            "other": "Нерациональный,"
          }
        ],
        " ",
        [
          "periodic",
          1,
          {
            "yes": "Периодический",
            "other": "Непериодический"
          }
        ]
      ],
      "listSplineRange": [
        "                 Диапазон параметров Начало",
        [
          "start"
        ],
        "\n                                   Конец",
        [
          "end"
        ]
      ],
      "listSplineControlCount": [
        "         Количество управляющих точек: ",
        [
          "count"
        ]
      ],
      "listSplineControlPoints": [
        "                  Управляющие точки: X = ",
        [
          "x"
        ],
        ", Y = ",
        [
          "y"
        ],
        ", Z = ",
        [
          "z"
        ]
      ],
      "listPointMore": [
        "                                   X = ",
        [
          "x"
        ],
        ", Y = ",
        [
          "y"
        ],
        ", Z = ",
        [
          "z"
        ]
      ],
      "listSplineWeight": [
        "                                   Вес",
        [
          "weight"
        ]
      ],
      "listSplineFitCount": [
        "             Количество определяющих точек ",
        [
          "count"
        ]
      ],
      "listSplineFitPoints": "                  Данные пользователя: Определяющие точки",
      "listSplineTolerance": [
        "              Допуск для определяющих точек: ",
        [
          "tolerance"
        ]
      ],
      "listSplineStartTangent": "                                   Касательная в начале",
      "listSplineEndTangent": "                                   Касательная в конце",
      "listLwState": [
        [
          "closed",
          1,
          {
            "yes": "            Замкнутая",
            "other": "              Разомкнутая"
          }
        ]
      ],
      "listLwThickness": [
        "         Толщина ",
        [
          "thickness"
        ]
      ],
      "listLwConstantWidth": [
        "    Постоянная ширина ",
        [
          "width"
        ]
      ],
      "listLwArea": [
        "              площадь   ",
        [
          "area"
        ]
      ],
      "listLwLength": [
        "            длина   ",
        [
          "length"
        ]
      ],
      "listLwPerimeter": [
        "         периметр   ",
        [
          "length"
        ]
      ],
      "listLwPoint": [
        "          в точке  X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listStartingWidth": [
        "    начальная ширина ",
        [
          "width"
        ]
      ],
      "listEndingWidth": [
        "      конечная ширина ",
        [
          "width"
        ]
      ],
      "listPolylineStartingWidth": [
        "  начальная ширина ",
        [
          "width"
        ]
      ],
      "listPolylineEndingWidth": [
        "   конечная ширина ",
        [
          "width"
        ]
      ],
      "listVertexEndingWidth": [
        "   конечная ширина ",
        [
          "width"
        ]
      ],
      "listBulge": [
        "             прогиб ",
        [
          "bulge"
        ]
      ],
      "listVertexBulge": [
        "            прогиб ",
        [
          "bulge"
        ]
      ],
      "listLwCenter": [
        "            центр  X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listVertexCenter": [
        "             центр X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listPolylineStartAngle": [
        "       начальный угол ",
        [
          "angle"
        ]
      ],
      "listPolylineEndAngle": [
        "         конечный угол ",
        [
          "angle"
        ]
      ],
      "listVertexStartAngle": [
        "    начальный угол ",
        [
          "angle"
        ]
      ],
      "listVertexEndAngle": [
        "     конечный угол ",
        [
          "angle"
        ]
      ],
      "listPolylineState": [
        [
          "state",
          1,
          {
            "open": "       Разомкнутая",
            "closed": "          Замкнуто",
            "openSpline": "       Разомкнутая сплайн",
            "closedSpline": "          Замкнуто сплайн",
            "openSpace": "       Разомкнутая пространство",
            "closedSpace": "          Замкнуто пространство",
            "openSplineSpace": "       Разомкнутая сплайн пространство",
            "other": "          Замкнуто сплайн пространство"
          }
        ]
      ],
      "listPolylinePerimeter": [
        "         периметр ",
        [
          "length"
        ]
      ],
      "listVertexPoint": [
        "                 в точке, X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listVertex3dPoint": [
        "                 в точке, X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listPointAt": [
        "                 в точке. X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listLinetypeScale": [
        "Масштаб типа линий = ",
        [
          "scale"
        ]
      ],
      "listNotCoplanar": "  Точки не компланарны. Площадь не вычислена.",
      "listVertexTotalAngle": [
        "       полный угол ",
        [
          "angle"
        ]
      ],
      "listVertexSpace": "      Пространство",
      "listVertexCurveFit": "                   (Вставлено при дуговом сглаживании)",
      "listVertexSplineFit": "                   (Вставлено при сплайновом сглаживании)",
      "listVertexControl": "                   (Управляющая точка сплайна)",
      "listTextStyle": [
        "             Стиль = \"",
        [
          "style"
        ],
        "\""
      ],
      "listTextAnnotative": "        Аннотативный: Нет",
      "listTypeface": [
        "             Начертание = ",
        [
          "font"
        ]
      ],
      "listTextPoint": [
        "  ",
        [
          "point"
        ],
        " точка, X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listJustifyPoint": [
        [
          "justify",
          1,
          {
            "start": "начальная",
            "center": "центр",
            "end": "конечная",
            "mid": "средняя",
            "topLeft": "вверх влево",
            "topCenter": "вверх по центру",
            "topRight": "вверх вправо",
            "midLeft": "середина влево",
            "midRight": "середина вправо",
            "bottomLeft": "вниз влево",
            "bottomCenter": "вниз по центру",
            "other": "вниз вправо"
          }
        ]
      ],
      "listTextHeight": [
        "            высота ",
        [
          "height"
        ]
      ],
      "listTextValue": [
        "             текст ",
        [
          "text"
        ]
      ],
      "listTextRotation": [
        "     угол поворота : ",
        [
          "angle"
        ]
      ],
      "listTextWidth": [
        "  сжатие/растяжение масштаб ",
        [
          "factor"
        ]
      ],
      "listTextOblique": [
        "      угол наклона угол ",
        [
          "angle"
        ]
      ],
      "listTextGeneration": "         генерация нормальная",
      "listAttributeDefault": [
        "      по умолчанию ",
        [
          "value"
        ]
      ],
      "listAttributePrompt": [
        "         подсказка ",
        [
          "prompt"
        ]
      ],
      "listAttributeTag": [
        "               тег ",
        [
          "tag"
        ]
      ],
      "listAttributeValue": [
        "          значение ",
        [
          "value"
        ]
      ],
      "listAttributeFlags": [
        "             флаги ",
        [
          "normal",
          1,
          {
            "yes": "нормальный",
            "other": [
              [
                "invisible",
                1,
                {
                  "yes": "скрытый  ",
                  "other": ""
                }
              ],
              [
                "constant",
                1,
                {
                  "yes": "постоянный  ",
                  "other": ""
                }
              ],
              [
                "verify",
                1,
                {
                  "yes": "контролируемый  ",
                  "other": ""
                }
              ],
              [
                "preset",
                1,
                {
                  "yes": "установленный",
                  "other": ""
                }
              ]
            ]
          }
        ]
      ],
      "listMtextLocation": [
        "Точка вставки:          X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listMtextWidth": [
        "Ширина рамки:           ",
        [
          "width"
        ]
      ],
      "listMtextNormal": [
        "Нормаль:                X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listMtextRotation": [
        "Угол поворота:          ",
        [
          "angle"
        ]
      ],
      "listMtextHeight": [
        "Высота текста:          ",
        [
          "height"
        ]
      ],
      "listMtextSpacing": [
        "Межстрочный интервал:    ",
        [
          "style",
          1,
          {
            "exactly": "Точно",
            "other": "Разные"
          }
        ],
        " (",
        [
          "factor"
        ],
        "x = ",
        [
          "distance"
        ],
        ")"
      ],
      "listMtextAttachment": [
        "Расположение:           ",
        [
          "attachment",
          1,
          {
            "tl": "Вверх влево",
            "tc": "Вверх по центру",
            "tr": "Вверх вправо",
            "ml": "Середина влево",
            "mc": "Середина по центру",
            "mr": "Середина вправо",
            "bl": "Вниз влево",
            "bc": "Вниз по центру",
            "other": "Вниз вправо"
          }
        ]
      ],
      "listMtextFlow": "Направление:            Постилю",
      "listMtextContents": [
        "Содержание:             ",
        [
          "contents"
        ]
      ],
      "listDimensionAssociative": "ассоциативность: нет",
      "listDimensionType": [
        "тип: ",
        [
          "type",
          1,
          {
            "horizontal": "горизонтальный",
            "vertical": "вертикальный",
            "rotated": "повернутый",
            "aligned": "паралелльный",
            "arc": "размер дуги",
            "radial": "радиус",
            "diameter": "диаметр",
            "other": "<линейный, не параллельный ПСК>"
          }
        ]
      ],
      "listDimensionRotation": [
        " угол поворота: ",
        [
          "angle"
        ]
      ],
      "listDimensionFirstExtension": [
        "1-я выносная -    определяющая точка: X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listDimensionSecondExtension": [
        "2-я выносная -    определяющая точка: X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listDimensionLine": [
        "размерная линия - определяющая точка: X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listDimensionArcFirst": [
        "1-я выносная -   определяющая точка: X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listDimensionArcSecond": [
        "2-я выносная -   определяющая точка: X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listDimensionArcCenter": [
        "центр дуги -     определяющая точка: X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listDimensionArc": [
        "размерная дуга - определяющая точка: X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listDimensionRadialCenter": [
        "центральная определяющая точка: X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listDimensionDefiningPoint": [
        "определяющая точка:        X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listDimensionFarPoint": [
        "       определяющая точка: X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listDimensionTextAngle": [
        "угол текста: ",
        [
          "angle"
        ]
      ],
      "listDimensionTextPosition": [
        [
          "user",
          1,
          {
            "yes": "заданное положение текста",
            "other": "положение текста по умолчанию"
          }
        ],
        " : X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listDimensionDefaultText": "текст по умолчанию",
      "listDimensionTextModifier": [
        "модификатор размерного текста: ",
        [
          "text"
        ]
      ],
      "listDimensionStyle": [
        "размерный стиль: \"",
        [
          "style"
        ],
        "\""
      ],
      "listDimensionOverrides": "переопределения размерного стиля:",
      "listDimensionAnnotative": "Аннотативный: Нет",
      "listHatchPattern": [
        "                 Образец штриховки ",
        [
          "pattern"
        ]
      ],
      "listHatchAnnotative": "                 Аннотативный: Нет",
      "listHatchScale": [
        "                 Масштаб штриховки ",
        [
          "scale"
        ]
      ],
      "listHatchUserPattern": "                 Образец штриховки П",
      "listHatchUserSpacing": [
        "                 Интервал штриховки для пользовательского образца ",
        [
          "scale"
        ]
      ],
      "listHatchAngle": [
        "                 Угол наклона штриховки ",
        [
          "angle"
        ]
      ],
      "listHatchGradientPattern": "ГРАДИЕНТ",
      "listHatchGradientAngle": [
        "                 Угол градиента ",
        [
          "angle"
        ]
      ],
      "listHatchGradientCentered": "                 Центрированный градиент",
      "listHatchGradientNotCentered": "                 Не центрированный градиент",
      "listHatchNotAssociative": "                 Неассоциативная",
      "listHatchArea": [
        "                 Площадь      ",
        [
          "area"
        ]
      ],
      "listHatchOrigin": [
        "                 Исходная точка    X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listInsertName": [
        "        Имя блока: \"",
        [
          "name"
        ],
        "\""
      ],
      "listInsertXref": "                  Внешн. ссылка",
      "listInsertPoint": [
        "                 в точка, X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listInsertScaleX": [
        " Масштаб по оси X: ",
        [
          "scale"
        ]
      ],
      "listInsertScaleY": [
        " Масштаб по оси Y: ",
        [
          "scale"
        ]
      ],
      "listInsertScaleZ": [
        " Масштаб по оси Z: ",
        [
          "scale"
        ]
      ],
      "listInsertRotation": [
        "    угол поворота: ",
        [
          "angle"
        ]
      ],
      "listInsertUnits": [
        "  Единицы вставки: ",
        [
          "unit",
          1,
          {
            "cm": "Сантиметры",
            "m": "Метры",
            "other": "Миллиметры"
          }
        ]
      ],
      "listInsertConversion": [
        "Преобразование единиц: ",
        [
          "factor"
        ]
      ],
      "listInsertUniform": "Одинаковый масштаб: Нет",
      "listInsertExploding": "Разрешить расчленение: Да",
      "listInsertColumns": [
        "  количество столбцов ",
        [
          "count"
        ]
      ],
      "listInsertColumnSpacing": [
        "  интервал между столбцами ",
        [
          "spacing"
        ]
      ],
      "listInsertRows": [
        "  количество строк ",
        [
          "count"
        ]
      ],
      "listInsertRowSpacing": [
        "  интервал между строками ",
        [
          "spacing"
        ]
      ],
      "listArrayType": [
        "      Тип массива:  ",
        [
          "kind",
          1,
          {
            "rectangular": "Прямоугольный",
            "polar": " Полярная",
            "other": "     Путь"
          }
        ]
      ],
      "listArrayBasePoint": [
        "    Базовая точка:  X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listArrayCenter": [
        "Центральная точка:  X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listArrayColumns": [
        "        Количество столбцов:  ",
        [
          "count"
        ]
      ],
      "listArrayColumnSpacing": [
        "   Интервал между столбцами:  ",
        [
          "spacing"
        ]
      ],
      "listArrayRows": [
        "           Количество строк:  ",
        [
          "count"
        ]
      ],
      "listArrayRowSpacing": [
        "    Интервал между строками:  ",
        [
          "spacing"
        ]
      ],
      "listArrayRowElevation": [
        "   Приращение отметки строк:  ",
        [
          "spacing"
        ]
      ],
      "listArrayLevels": [
        "         Количество уровней:  ",
        [
          "count"
        ]
      ],
      "listArrayLevelSpacing": [
        "    Интервал между уровнями:  ",
        [
          "spacing"
        ]
      ],
      "listArrayAxisAngle": [
        "     Включенный угол с осью:  ",
        [
          "angle"
        ]
      ],
      "listArrayRadius": [
        "                     Радиус:  ",
        [
          "radius"
        ]
      ],
      "listArrayItems": [
        "       Количество элементов:  ",
        [
          "count"
        ]
      ],
      "listArrayAngleBetween": [
        "      Угол между элементами:  ",
        [
          "angle"
        ]
      ],
      "listArrayFillAngle": [
        "            Угол заполнения:  ",
        [
          "angle"
        ]
      ],
      "listArrayItemSpacing": [
        "  Интервал между элементами:  ",
        [
          "spacing"
        ]
      ],
      "listArrayStartOffset": [
        "         Смещение от начала:  ",
        [
          "spacing"
        ]
      ],
      "listArrayEndOffset": [
        "          Смещение от конца:  ",
        [
          "spacing"
        ]
      ],
      "listArrayDirection": [
        "                Направление:  ",
        [
          "direction",
          1,
          {
            "clockwise": "     ПОЧС",
            "other": "     ПРЧС"
          }
        ]
      ],
      "listArrayRotate": [
        "           Поворот объектов:  ",
        [
          "answer",
          1,
          {
            "yes": "       Да",
            "other": "      Нет"
          }
        ]
      ],
      "listArrayMethod": [
        "            Метод:  ",
        [
          "method",
          1,
          {
            "measure": "Разметить",
            "other": " Поделить"
          }
        ]
      ],
      "listArrayAlign": [
        "     Выравнивание элементов:  ",
        [
          "answer",
          1,
          {
            "yes": "       Да",
            "other": "      Нет"
          }
        ]
      ],
      "regionNoneFound": "Ничего не найдено.",
      "regionObjectsRejected": [
        [
          "count",
          2,
          {
            "=1": "Забраковано замкнутых, вырожденных или неподдерживаемых объектов: 1 объект",
            "one": [
              "Забраковано замкнутых, вырожденных или неподдерживаемых объектов: ",
              0,
              " объекта (ов)"
            ],
            "few": [
              "Забраковано замкнутых, вырожденных или неподдерживаемых объектов: ",
              0,
              " объекта (ов)"
            ],
            "many": [
              "Забраковано замкнутых, вырожденных или неподдерживаемых объектов: ",
              0,
              " объекта (ов)"
            ],
            "other": [
              "Забраковано замкнутых, вырожденных или неподдерживаемых объектов: ",
              0,
              " объекта (ов)"
            ]
          }
        ]
      ],
      "regionOpenNotCoplanar": "Разомкнутые объекты должны быть компланарными.",
      "regionOpenEdgesColinear": "Все разомкнутые ребра не могут быть коллинеарными.",
      "regionLoopsExtracted": [
        [
          "count",
          2,
          {
            "=1": "Извлечено: 1 замкнутый контур",
            "one": [
              "Извлечено: ",
              0,
              " замкнутых контуров"
            ],
            "few": [
              "Извлечено: ",
              0,
              " замкнутых контуров"
            ],
            "many": [
              "Извлечено: ",
              0,
              " замкнутых контуров"
            ],
            "other": [
              "Извлечено: ",
              0,
              " замкнутых контуров"
            ]
          }
        ]
      ],
      "regionLoopsRejected": [
        [
          "count",
          2,
          {
            "=1": "Забраковано: 1 замкнутый контур.",
            "one": [
              "Забраковано: ",
              0,
              " замкнутых контуров."
            ],
            "few": [
              "Забраковано: ",
              0,
              " замкнутых контуров."
            ],
            "many": [
              "Забраковано: ",
              0,
              " замкнутых контуров."
            ],
            "other": [
              "Забраковано: ",
              0,
              " замкнутых контуров."
            ]
          }
        ]
      ],
      "regionSelfIntersections": [
        "    Самопересечений                                 : ",
        [
          "count",
          2,
          {
            "=1": "1 замкнутый контур.",
            "one": [
              0,
              " замкнутых контуров."
            ],
            "few": [
              0,
              " замкнутых контуров."
            ],
            "many": [
              0,
              " замкнутых контуров."
            ],
            "other": [
              0,
              " замкнутых контуров."
            ]
          }
        ]
      ],
      "regionsCreated": [
        [
          "count",
          2,
          {
            "=1": "Создано: 1 область.",
            "one": [
              "Создано: ",
              0,
              " области(ей)."
            ],
            "few": [
              "Создано: ",
              0,
              " области(ей)."
            ],
            "many": [
              "Создано: ",
              0,
              " области(ей)."
            ],
            "other": [
              "Создано: ",
              0,
              " области(ей)."
            ]
          }
        ]
      ],
      "nullRegion": "Образована пустая область - удалена",
      "nullSolid": "Образовано пустое тело - удалено",
      "booleanFailed": [
        "Не удалось выполнить логических операций: ",
        [
          "count"
        ],
        "."
      ],
      "booleanNeedsTwo": "Необходимо выбрать не менее 2 тел, поверхностей или компланарных областей.",
      "subtractFrom": "Выберите тела, поверхности и области, из которых будет выполняться вычитание ..",
      "subtractWhat": "Выберите тела, поверхности или области для вычитания ..",
      "subtractNeedsTwo": "Необходимо выбрать хотя бы два объекта, представляющие собой тела, поверхности или компланарные области.",
      "noSolidsOrRegionsSelected": "Тела, поверхности или области не выбраны.",
      "regionAreaReport": [
        "Площадь = ",
        [
          "area"
        ],
        ", обрезанная область = ",
        [
          "trimmed"
        ],
        " , Периметр = ",
        [
          "around"
        ]
      ],
      "boxZeroLength": "Ящик нулевой длины не допускается.",
      "boxZeroWidth": "Ящик нулевой ширины не допускается.",
      "boxValueNonzero": "Значение должно быть ненулевым.",
      "solidAxisNonzero": "Значение должно быть ненулевым.",
      "wedgeZeroLength": "Клин нулевой длины не допускается.",
      "wedgeZeroWidth": "Клин нулевой ширины не допускается.",
      "pyramidSettings": [
        " ",
        [
          "sides"
        ],
        " сторон  ",
        [
          "type",
          1,
          {
            "inscribed": "Вписанный",
            "other": "Описанный"
          }
        ]
      ],
      "pointsCollinear": "Точки не должны лежать на одной прямой. *Неверно*",
      "pointsCoincident": "Точки не должны совпадать. *Неверно*",
      "ellipseAxesNonzero": "Длины осей эллипса должны быть положительными и ненулевыми",
      "solidTangentRequired": [
        [
          "typed",
          1,
          {
            "yes": "*Требуется режим объектной привязки КАС и выбор круга, дуги или отрезка.",
            "other": "Требуется привязка по касательной и выбор круга, дуги или отрезка."
          }
        ]
      ],
      "torusTubeTooSmall": [
        "Если радиус тора равен ",
        [
          "radius"
        ],
        ", радиус полости должен быть больше чем ",
        [
          "minimum"
        ],
        "."
      ],
      "listSolidHistory": "          Журнал = Нет\n Показать журнал = Нет",
      "listSolidType": [
        "        Тип тела = ",
        [
          "type",
          1,
          {
            "extrusion": "Выдавливание",
            "revolve": "Вращать",
            "sweep": "Сдвиг",
            "loft": "Лофт",
            "wedge": "Клин",
            "pyramid": "Пирамида",
            "cylinder": "Цилиндр",
            "cone": "Конус",
            "sphere": "Сфера",
            "torus": "Тор",
            "other": "Ящик"
          }
        ]
      ],
      "listBoxPosition": [
        "        Положение, X = ",
        [
          "x"
        ],
        " Y = ",
        [
          "y"
        ],
        " Z = ",
        [
          "z"
        ]
      ],
      "listBoxNormal": [
        "       Нормальный: X = ",
        [
          "x"
        ],
        " Y = ",
        [
          "y"
        ],
        " Z = ",
        [
          "z"
        ]
      ],
      "listBoxLength": [
        "            Длина: ",
        [
          "length"
        ]
      ],
      "listBoxWidth": [
        "           Ширина: ",
        [
          "width"
        ]
      ],
      "listBoxHeight": [
        "           Высота: ",
        [
          "height"
        ]
      ],
      "listBoxRotation": [
        "          Поворот: ",
        [
          "angle"
        ]
      ],
      "listPyramidInscribedBase": [
        "Вписанный радиус в основании: ",
        [
          "radius"
        ]
      ],
      "listPyramidCircumscribedBase": [
        "Описанный радиус в основании: ",
        [
          "radius"
        ]
      ],
      "listPyramidInscribedTop": [
        "Вписанный радиус верхнего основания: ",
        [
          "radius"
        ]
      ],
      "listPyramidCircumscribedTop": [
        "Описанный радиус верхнего основания: ",
        [
          "radius"
        ]
      ],
      "listPyramidSides": [
        "Количество сторон: ",
        [
          "sides"
        ]
      ],
      "listRoundRadius": [
        "           Радиус: ",
        [
          "radius"
        ]
      ],
      "listRoundMajorRadius": [
        "  Большая полуось: ",
        [
          "radius"
        ]
      ],
      "listRoundMinorRadius": [
        "    Малая полуось: ",
        [
          "radius"
        ]
      ],
      "listConeBaseRadius": [
        " Радиус основания: ",
        [
          "radius"
        ]
      ],
      "listConeTopRadius": [
        "Радиус верхнего основания: ",
        [
          "radius"
        ]
      ],
      "listConeBaseMajorRadius": [
        "Большая полуось основания: ",
        [
          "radius"
        ]
      ],
      "listConeBaseMinorRadius": [
        "Малая полуось основания: ",
        [
          "radius"
        ]
      ],
      "listConeTopMajorRadius": [
        "Большая полуось верхнего основания: ",
        [
          "radius"
        ]
      ],
      "listTorusRadius": [
        "      Радиус тора: ",
        [
          "radius"
        ]
      ],
      "listTubeRadius": [
        "     Радиус трубы: ",
        [
          "radius"
        ]
      ],
      "listRegionArea": [
        "                          Площадь: ",
        [
          "area"
        ]
      ],
      "listRegionPerimeter": [
        "                         Периметр: ",
        [
          "perimeter"
        ]
      ],
      "listRegionBounds": [
        "Ограничивающая рамка: Нижняя граница X = ",
        [
          "minX"
        ],
        ", Y = ",
        [
          "minY"
        ],
        ", Z = ",
        [
          "minZ"
        ],
        "\n                 Верхняя граница X = ",
        [
          "maxX"
        ],
        ", Y = ",
        [
          "maxY"
        ],
        ", Z = ",
        [
          "maxZ"
        ]
      ],
      "listSolidBounds": [
        "Ограничивающая рамка: Нижняя граница X = ",
        [
          "minX"
        ],
        ", Y = ",
        [
          "minY"
        ],
        ", Z = ",
        [
          "minZ"
        ],
        "\n                 Верхняя граница X = ",
        [
          "maxX"
        ],
        ", Y = ",
        [
          "maxY"
        ],
        ", Z = ",
        [
          "maxZ"
        ]
      ],
      "sweepDensity": [
        "Текущая плотность каркаса:  ISOLINES=",
        [
          "isolines"
        ],
        ", Режим создания замкнутых профилей = Тело"
      ],
      "sweepRefused": [
        "Нельзя сдвинуть или выдавить объект данного типа.\n",
        [
          "count",
          2,
          {
            "=1": "1 объект изъят из набора.",
            "one": [
              0,
              " объектов изъято из набора."
            ],
            "few": [
              0,
              " объектов изъято из набора."
            ],
            "many": [
              0,
              " объектов изъято из набора."
            ],
            "other": [
              0,
              " объектов изъято из набора."
            ]
          }
        ]
      ],
      "sweepRefusedType": "Нельзя сдвинуть или выдавить объект данного типа.",
      "sweepRemoved": [
        [
          "count",
          2,
          {
            "=1": "1 объект изъят из набора.",
            "one": [
              0,
              " объектов изъято из набора."
            ],
            "few": [
              0,
              " объектов изъято из набора."
            ],
            "many": [
              0,
              " объектов изъято из набора."
            ],
            "other": [
              0,
              " объектов изъято из набора."
            ]
          }
        ]
      ],
      "sweepNothingSelected": "Ничего не выбрано.",
      "sweepSelfIntersecting": "Нельзя сдвинуть или выдавить самопересекающуюся кривую.",
      "extrudeValueNonzero": "Значение должно быть ненулевым.",
      "taperAngleRange": "Угол должен лежать в диапазоне от -90 до 90 градусов.",
      "directionCoincident": "Точки совпадают.",
      "directionParallel": "Направление выдавливания параллельно плоскости кривой сдвига.",
      "expressionSyntax": "Неверный синтаксис, или переменная не определена. Введите выражение или значение повторно.",
      "listExtrusionHeight": [
        "Высота выдавливания: ",
        [
          "height"
        ]
      ],
      "listTaperAngle": [
        "      Угол конуса: ",
        [
          "angle"
        ]
      ],
      "revolveRefused": [
        "Невозможно выполнить операцию вращения с объектом этого типа.\n",
        [
          "count",
          2,
          {
            "=1": "1 объект изъят из набора.",
            "one": [
              0,
              " объектов изъято из набора."
            ],
            "few": [
              0,
              " объектов изъято из набора."
            ],
            "many": [
              0,
              " объектов изъято из набора."
            ],
            "other": [
              0,
              " объектов изъято из набора."
            ]
          }
        ]
      ],
      "revolveOneSide": "Объект должен находиться по одну сторону от оси.",
      "revolveUnable": "Не удается выполнить операцию вращения для выбранного объекта.",
      "revolvePerpendicular": "Ось вращения перпендикулярна плоскости контура вращения.",
      "revolveZeroAxis": "Нулевая длина оси не допускается.",
      "revolveClosedAxis": "Направление оси не определено замкнутой кривой или кромкой.",
      "revolveSelfIntersecting": "Нельзя вращать самопересекающуюся кривую.",
      "sweepProfileAsPath": "Кривая профиля не может быть выбрана в качестве криволинейной траектории.",
      "sweepPathInvalid": "Выбранная криволинейная траектория недействительна.",
      "sweepPathType": "Объект, выбранный в качестве траектории, недопустимого типа.",
      "sweepCoplanar": "Криволинейная траектория лежит в одной плоскости с кривой профиля или касается ее.",
      "extrudeAlongPath": "Выдавливание по данной траектории невозможно.",
      "extrudeUnable": "Не удается выдавить выбранный объект.",
      "sweepUnable": [
        "Сдвиг ",
        [
          "count"
        ],
        " выбранных объектов невозможен."
      ],
      "loftSelected": [
        " Выбрано поперечных сечений: ",
        [
          "count"
        ]
      ],
      "loftTwoProfiles": "Следует выбрать как минимум два профиля.",
      "loftInvalidType": "Выбранное поперечное сечение недопустимого типа.",
      "loftOpenOrClosed": "Все кривые поперечных сечений должны быть или незамкнутыми или замкнутыми.",
      "loftInvalid": "Выбранные объекты недействительны.",
      "loftPointClosed": "Точку нельзя использовать вместе с замкнутыми поперечными сечениями.",
      "loftNeedsCurve": "Хотя бы одно поперечное сечение должно быть кривой.",
      "loftPointClosedOption": "Точку нельзя использовать в качестве поперечного сечения, если выбрана функция \"замкнуть\".",
      "loftSectionAsPath": "Профиль поперечного сечения не может быть выбран в качестве профиля траектории.",
      "loftPathType": "Выбрана криволинейная траектория недопустимого типа.",
      "loftGuideType": "Выбрана направляющая недопустимого типа.",
      "loftSectionAsGuide": "Профиль поперечного сечения не может быть выбран в качестве направляющего профиля.",
      "listLoftSections": [
        "Поперечные сечения: ",
        [
          "count"
        ]
      ],
      "listLoftPath": [
        "Криволинейная траектория: ",
        [
          "count"
        ]
      ],
      "listLoftGuides": [
        "     Направляющие: ",
        [
          "count"
        ]
      ],
      "listSweepLength": [
        "     Длина сдвига: ",
        [
          "length"
        ]
      ],
      "listProfileRotation": [
        " Вращение профиля: ",
        [
          "angle"
        ]
      ],
      "listScaleAlongPath": [
        "Масштабирование вдоль траектории: ",
        [
          "scale"
        ]
      ],
      "listTwistAlongPath": [
        "Закручивание вдоль траектории: ",
        [
          "angle"
        ]
      ],
      "listBank": [
        "             Крен: ",
        [
          "bank",
          1,
          {
            "on": "Вкл",
            "other": "Откл"
          }
        ]
      ],
      "listRevolveStart": [
        "   Начальный угол: ",
        [
          "angle"
        ]
      ],
      "listRevolveAngle": [
        "    Угол вращения: ",
        [
          "angle"
        ]
      ],
      "listDirectionVector": [
        "Вектор направления: X = ",
        [
          "x"
        ],
        "Y = ",
        [
          "y"
        ],
        "Z = ",
        [
          "z"
        ]
      ],
      "presspullClick": "Щелкните грань, кривую или внутри ограниченной области",
      "presspullExtruded": [
        "Создано выдавленных объектов: ",
        [
          "count"
        ]
      ],
      "presspullOffset": [
        "Смещение граней: ",
        [
          "count"
        ]
      ],
      "presspullSelected": [
        "Выбрано: ",
        [
          "count"
        ],
        ", всего: ",
        [
          "total"
        ]
      ],
      "presspullFiltered": [
        "Отфильтровано: ",
        [
          "count"
        ],
        ", всего: ",
        [
          "total"
        ]
      ],
      "noSurfacesSelected": "Нет выбранных поверхностей.",
      "planeZIdentical": "Точка на плоскости и точка на оси Z не могут совпадать.",
      "planeFirstSecondIdentical": "1-ая и 2-ая точки не могут совпадать.",
      "planeThirdCollinear": "Точка не должна совпадать или лежать на одной прямой с 1-ой и 2-ой точками.",
      "sliceDistinctXY": "Координаты X,Y первой и второй точек не должны совпадать. *Недопустимо*",
      "sliceOnPlane": "Точка не может лежать в режущей плоскости.",
      "sliceMissedOne": "Режущая плоскость не пересекает выбранное тело.",
      "sliceMissed": [
        "Режущая плоскость не пересекает ",
        [
          "count",
          2,
          {
            "=1": "1 выбранное тело",
            "one": [
              0,
              " выбранных тел"
            ],
            "few": [
              0,
              " выбранных тел"
            ],
            "many": [
              0,
              " выбранных тел"
            ],
            "other": [
              0,
              " выбранных тел"
            ]
          }
        ],
        "."
      ],
      "sectionMissedOne": "Секущая плоскость не пересекает выбранное тело.",
      "sectionMissed": [
        "Секущая плоскость не пересекает ",
        [
          "count",
          2,
          {
            "=1": "1 выбранное тело",
            "one": [
              0,
              " выбранных тел"
            ],
            "few": [
              0,
              " выбранных тел"
            ],
            "many": [
              0,
              " выбранных тел"
            ],
            "other": [
              0,
              " выбранных тел"
            ]
          }
        ],
        "."
      ],
      "noSolidsSelected": "Тела, поверхности и сети не выбраны.",
      "noObjectsSelected": "Нет выбранных объектов.",
      "noObjectsNoSolidsSelected": "Нет выбранных объектов.Тела, поверхности и сети не выбраны.",
      "unableToExtractPlane": "Невозможно выделить плоскость выбранных объектов.",
      "filletEdgeRadius": [
        "Радиус = ",
        [
          "radius"
        ]
      ],
      "chamferEdgeDistances": [
        "Расстояние1 = ",
        [
          "distance1"
        ],
        ", Расстояние2 = ",
        [
          "distance2"
        ]
      ],
      "filletEdgesSelected": [
        "Выбрано ребер для сопряжения: ",
        [
          "count"
        ],
        "."
      ],
      "noFilletComputed": "Сопряжения не были выполнены.",
      "noEdgesToChamfer": "Нет ребер для выполнения фаски.",
      "edgesOneFace": "Ребра должны принадлежать к одной грани.",
      "radiusTooSmall": "Радиус слишком мал. *Неверно*",
      "distanceTooSmall": "Длина слишком мала. *Неверно*",
      "filletEdgeFailed": "Ошибка операции моделирования:\nСбой при построении сопряжения.\nСбой при построении сопряжения.",
      "chamferEdgeFailed": "Ошибка операции моделирования:\nError Code Number is 12069\nСбой при построении сопряжения.\nСбой при построении фаски.",
      "filletMultipleBodies": "Не удается выполнить сопряжение для нескольких тел.",
      "chamferMultipleBodies": "Не разрешается соединять фаской несколько тел.",
      "edgeAlreadyPicked": "Ребро уже было выбрано.",
      "noTangentChainEdges": "Смежные ребра касательных не найдены в цепи.",
      "solideditChecking": [
        "Автоматическая проверка тел при редактировании:  SOLIDCHECK=",
        [
          "value"
        ]
      ],
      "facesFound": [
        [
          "count",
          2,
          {
            "one": [
              "Найдено граней: ",
              0,
              "."
            ],
            "few": [
              "Найдено граней: ",
              0,
              "."
            ],
            "many": [
              "Найдено граней: ",
              0,
              "."
            ],
            "other": [
              "Найдено граней: ",
              0,
              "."
            ]
          }
        ]
      ],
      "facesFoundRemoved": [
        [
          "count",
          2,
          {
            "one": [
              "Найдено граней: ",
              0,
              ". Исключено: ",
              [
                "removed"
              ],
              "."
            ],
            "few": [
              "Найдено граней: ",
              0,
              ". Исключено: ",
              [
                "removed"
              ],
              "."
            ],
            "many": [
              "Найдено граней: ",
              0,
              ". Исключено: ",
              [
                "removed"
              ],
              "."
            ],
            "other": [
              "Найдено граней: ",
              0,
              ". Исключено: ",
              [
                "removed"
              ],
              "."
            ]
          }
        ]
      ],
      "solidValidationStarted": "Выполняется проверка тела.",
      "solidValidationCompleted": "Проверка тела завершена.",
      "modelingError": "Ошибка операции моделирования:",
      "modelingErrorCode": [
        "Ошибка операции моделирования:\nError Code Number is ",
        [
          "code"
        ]
      ],
      "faceSelectionUndone": "Выбор граней полностью отменен.",
      "noSolidsDetected": "Не обнаружено ни одного тела.",
      "taperAngleNonzero": "Значение угла сужения не может быть нулевым и должно лежать в интервале от -90  до 90.",
      "zeroDisplacement": "Нулевой вектор смещения. Изменений не произошло.",
      "zeroRotation": "Нулевой угол поворота. Изменений не произошло.",
      "offsetDistanceBound": [
        "Значение смещения должно превышать ",
        [
          "distance"
        ],
        "."
      ],
      "currentPointModes": [
        "Текущие режимы точек:  PDMODE=",
        [
          "mode"
        ],
        "  PDSIZE=",
        [
          "size"
        ]
      ],
      "cannotDivideObject": "Невозможно поделить этот объект.",
      "cannotMeasureObject": "Невозможно разметить этот объект.",
      "objectNotThatLong": "Длина объекта не столь велика.",
      "objectTooLong": "Длина объекта слишком велика.",
      "cannotFindBlock": [
        "Не удается найти блок \"",
        [
          "name"
        ],
        "\"."
      ],
      "blockNameNotValid": "Неверное имя блока.",
      "leaderCopyRefused": "Выберите Мтекст, текст, вхождение блока или рамку допуска.",
      "mleaderMtextReplaced": [
        "Удален объект мтекста: ",
        [
          "removed"
        ],
        ". Добавлен объект мвыноски: ",
        [
          "added"
        ],
        "."
      ],
      "requiresPositiveIntegerOnly": "Требуется положительное целое число.",
      "listLeaderNormal": [
        "Нормаль:              X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listLeaderHorizontal": [
        "Горизонтальное направление: X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listLeaderVertex": [
        "Вершина:       X=",
        [
          "x"
        ],
        "  Y=",
        [
          "y"
        ],
        "  Z=",
        [
          "z"
        ]
      ],
      "listLeaderHook": [
        "Полка: ",
        [
          "on",
          1,
          {
            "yes": "Вкл",
            "other": "Откл"
          }
        ]
      ],
      "listLeaderArrow": [
        "Стрелка:     ",
        [
          "on",
          1,
          {
            "yes": "Вкл",
            "other": "Откл"
          }
        ]
      ],
      "listLeaderPath": [
        "Тип выноски: ",
        [
          "spline",
          1,
          {
            "yes": "Сплайн",
            "other": "Прямая"
          }
        ]
      ],
      "listLeaderAnnotative": "        Аннотативный: Нет",
      "wipeoutPolylineNotClosed": "Полилиния должна быть замкнутой и состоять только из прямолинейных сегментов.",
      "listWipeoutPoints": [
        "Число точек контура: ",
        [
          "count"
        ]
      ],
      "listWipeoutPoint": [
        "       в точке, X=",
        [
          "x"
        ],
        ",  Y=",
        [
          "y"
        ],
        ",  Z=",
        [
          "z"
        ]
      ],
      "listImageName": [
        "Изображение:                   ",
        [
          "name"
        ]
      ],
      "listImageInsertion": [
        "Вставка:                       X=",
        [
          "x"
        ],
        ",  Y=",
        [
          "y"
        ],
        ",  Z=",
        [
          "z"
        ]
      ],
      "listImageScale": [
        "Масштаб:                       ",
        [
          "scale"
        ]
      ],
      "listImageRotation": [
        "Угол поворота:                 ",
        [
          "angle"
        ]
      ],
      "listImageBrightness": [
        "Яркость:                       ",
        [
          "value"
        ]
      ],
      "listImageContrast": [
        "Контрастность:                 ",
        [
          "value"
        ]
      ],
      "listImageFade": [
        "Слияние с фоном:               ",
        [
          "value"
        ]
      ],
      "listImageShown": [
        "Показывать изображение:        ",
        [
          "shown",
          1,
          {
            "yes": "Да",
            "other": "Нет"
          }
        ]
      ],
      "listImageNonOrtho": [
        "Показывать неортогональные:    ",
        [
          "shown",
          1,
          {
            "yes": "Да",
            "other": "Нет"
          }
        ]
      ],
      "listImageTransparency": [
        "Прозрачность:                  ",
        [
          "on",
          1,
          {
            "yes": "Вкл",
            "other": "Откл"
          }
        ]
      ],
      "listImageClipping": [
        "Подрезка:                      ",
        [
          "on",
          1,
          {
            "yes": "Вкл",
            "other": "Откл"
          }
        ]
      ],
      "listImageClipType": [
        "Тип контура подрезки:          ",
        [
          "polygonal",
          1,
          {
            "yes": "Многоугольный",
            "other": "Прямоугольный"
          }
        ]
      ],
      "listImagePoint": [
        "       в точке, X=",
        [
          "x"
        ],
        ",  Y=",
        [
          "y"
        ],
        ",  Z=",
        [
          "z"
        ]
      ],
      "listImageExtrusion": [
        "Направление выдавливания относительно ПСК:\n                   X=",
        [
          "x"
        ],
        "    Y=",
        [
          "y"
        ],
        "    Z= ",
        [
          "z"
        ]
      ],
      "listTablePosition": [
        "Расположение:        X= ",
        [
          "x"
        ],
        ", Y= ",
        [
          "y"
        ],
        ", Z= ",
        [
          "z"
        ]
      ],
      "listTableNormal": [
        "Нормаль:          X= ",
        [
          "x"
        ],
        ", Y= ",
        [
          "y"
        ],
        ", Z= ",
        [
          "z"
        ]
      ],
      "listTableDirection": [
        "Направление по горизонтали:  X= ",
        [
          "x"
        ],
        ", Y= ",
        [
          "y"
        ],
        ", Z= ",
        [
          "z"
        ]
      ],
      "listTableColumns": [
        "Число столбцов:  ",
        [
          "count"
        ]
      ],
      "listTableRows": [
        "Число строк:     ",
        [
          "count"
        ]
      ],
      "listTableStyle": [
        "Стиль таблицы:     ",
        [
          "name"
        ]
      ],
      "listMLeaderType": [
        [
          "type",
          1,
          {
            "straight": "Тип выноски:        прямая выноска",
            "spline": "Тип выноски:        выноска-сплайн",
            "other": "Тип выноски:        скрытая выноска"
          }
        ]
      ],
      "listMLeaderContent": [
        [
          "content",
          1,
          {
            "mtext": "Тип содержимого:       Содержимое Мтекста",
            "block": "Тип содержимого:       содержимое блока",
            "other": "Тип содержимого:       без содержимого"
          }
        ]
      ],
      "listMLeaderLanding": [
        "Полка:            ",
        [
          "on",
          1,
          {
            "true": "Вкл",
            "other": "Откл"
          }
        ]
      ],
      "listMLeaderNumber": [
        "Количество выносок:      ",
        [
          "number"
        ]
      ],
      "listMLeaderVertex": [
        "Вершина:              X = ",
        [
          "x"
        ],
        ", Y = ",
        [
          "y"
        ],
        ", Z = ",
        [
          "z"
        ]
      ],
      "listMLeaderStyle": [
        "Стиль мультивыносок: ",
        [
          "name"
        ]
      ],
      "listMLeaderAnnotative": "Аннотативный:         НЕТ"
    },
    "feedback": {
      "snap": {
        "endpoint": "Конточка",
        "midpoint": "Середина",
        "center": "Центр",
        "node": "Узел",
        "intersection": "Пересечение",
        "apparentIntersection": "Кажущееся пересечение",
        "perpendicular": "Нормаль",
        "tangent": "Касательная",
        "insertion": "Твставки",
        "extension": "Продолжение",
        "parallel": "Параллельно",
        "quadrant": "Квадрант",
        "nearest": "Ближайшая"
      },
      "deferredTangent": "Задержанная касательная",
      "deferredPerpendicular": "Задержанная нормаль",
      "polar": [
        "Полярная: ",
        [
          "distance"
        ],
        [
          "unit"
        ],
        " < ",
        [
          "angle"
        ],
        "°"
      ],
      "polarZ": [
        "Полярная: ",
        [
          "distance"
        ],
        [
          "unit"
        ],
        " < ",
        [
          "axis"
        ]
      ],
      "zPositive": "+Z",
      "zNegative": "-Z",
      "ucsIconX": "X",
      "ucsIconY": "Y",
      "ucsIconZ": "Z",
      "measureDistance": [
        "Расстояние ",
        [
          "value"
        ],
        " ",
        [
          "unit"
        ]
      ],
      "measureAngle": [
        "Угол ",
        [
          "value"
        ],
        "°"
      ],
      "measureDeltaX": [
        "ΔX    ",
        [
          "value"
        ]
      ],
      "measureDeltaY": [
        "ΔY    ",
        [
          "value"
        ]
      ],
      "measureDeltaZ": [
        "ΔZ    ",
        [
          "value"
        ]
      ],
      "measureArea": [
        "Площадь ",
        [
          "value"
        ],
        " ",
        [
          "unit"
        ],
        "²"
      ],
      "measurePerimeter": [
        "Периметр ",
        [
          "value"
        ],
        " ",
        [
          "unit"
        ]
      ]
    },
    "keywordLabels": {
      "MLEADER": {
        "Text": "сначала ввод Текста",
        "Landing": "вначале пОлка выноски",
        "Content": "Вначале содержимое",
        "arrowHead": "вначале Стрелка выноски",
        "Mtext": "выберите Мтекст",
        "Leader": "Тип выноски",
        "lAnding": "пОлка выноски",
        "Maxpoints": "Максимум точек",
        "First": "Первый угол",
        "Second": "Второй угол",
        "eXit": "параметры выХода"
      },
      "CIRCLE": {
        "Ttr": "ККР (кас кас радиус)"
      },
      "TRIM": {
        "cuTting": "реЖущие кромки",
        "Noextend": "Без продолжения"
      },
      "EXTEND": {
        "Boundary": "Кромки границы",
        "Noextend": "Без продолжения"
      },
      "POLYGON": {
        "Inscribed": "Вписанный в окружность",
        "Circumscribed": "Описанный вокруг окружности"
      },
      "PYRAMID": {
        "Axis": "Конечная точка оси",
        "Top": "Радиус верхнего основания"
      },
      "CYLINDER": {
        "Axis": "Конечная точка оси"
      },
      "CONE": {
        "Axis": "Конечная точка оси",
        "Top": "Радиус верхнего основания"
      },
      "CIRCLED": {
        "Ttr": "ККР (кас кас радиус)"
      },
      "PLINE": {
        "Halfwidth": "Полуширина",
        "Second pt": "Вторая"
      },
      "DIST": {
        "Line": "Линейный",
        "Direction": "Направление",
        "Multiple": "Несколько точек",
        "Second pt": "Вторая"
      },
      "RECTANG": {
        "Pick": "Точки выбора"
      },
      "AREA": {
        "Add": "Добавить площадь",
        "Subtract": "Вычесть площадь"
      },
      "MTEXT": {
        "Line spacing": "Межстрочный интервал",
        "At least": "Минимум"
      },
      "TEXT": {
        "TL": "ВЛ",
        "TC": "ВЦ",
        "TR": "ВП",
        "ML": "СЛ",
        "MC": "СЦ",
        "MR": "СП",
        "BL": "НЛ",
        "BC": "НЦ",
        "BR": "НП"
      },
      "ATTDEF": {
        "TL": "ВЛ",
        "TC": "ВЦ",
        "TR": "ВП",
        "ML": "СЛ",
        "MC": "СЦ",
        "MR": "СП",
        "BL": "НЛ",
        "BC": "НЦ",
        "BR": "НП",
        "Lock position": "Фиксированное положение"
      },
      "ATTDISP": {
        "ON": "Вкл",
        "OFF": "Откл"
      },
      "-LAYER": {
        "OFF": "Откл"
      },
      "SNAP": {
        "OFF": "Откл"
      },
      "FILL": {
        "OFF": "Откл"
      },
      "UNDO": {
        "OFF": "Откл"
      },
      "ARC": {
        "Center": "Центр"
      },
      "ARCSCE": {
        "Center": "Центр"
      },
      "ELLIPSE": {
        "Included angle": "Внутренний угол"
      },
      "ELLIPSEC": {
        "Included angle": "Внутренний угол"
      },
      "ELLIPSEARC": {
        "Included angle": "Внутренний угол"
      },
      "PLAN": {
        "Current ucs": "Текущая"
      },
      "SPLINE": {
        "Square root": "Квадратный корень",
        "start Tangency": "Касание в начале",
        "end Tangency": "Касание в конце"
      },
      "SPLINEDIT": {
        "After": "После",
        "Fit data": "Определяющие точки",
        "Edit vertex": "Вершина",
        "convert to Polyline": "преобразовать в Полилинию",
        "Reverse": "оБратить",
        "eXit": "вЫход",
        "Elevate order": "Повысить порядок",
        "Select point": "Выбрать точку",
        "System default": "по Умолчанию"
      },
      "PEDIT": {
        "Smooth surface": "Сгладить",
        "Desmooth": "Убрать сглаживание",
        "Edit vertex": "Вершина",
        "Ltype gen": "Типлин",
        "OFF": "Откл",
        "Jointype": "Способ",
        "Spline curve": "СПлайн"
      },
      "HATCH": {
        "Select objects": "Выбрать объекты",
        "Pick internal point": "Указать внутреннюю точку"
      },
      "-HATCHEDIT": {
        "DIsassociate": "Неассоциативная",
        "Properties": "Свойства"
      },
      "BREAK": {
        "First point": "Первая точка"
      },
      "ARRAYRECT": {
        "Unit cell": "ячейка Единицы"
      },
      "ARRAYPOLAR": {
        "Angle between": "уГол между",
        "Fill angle": "угол ЗАполнения",
        "ROTate items": "Поворот элементов"
      },
      "ARRAYPATH": {
        "Align items": "Выравнивание элементов",
        "Fill entire path": "Заполнить всю траекторию"
      },
      "COPY": {
        "Displacement": "Смещение"
      },
      "UCSICON": {
        "Noorigin": "Без начала"
      },
      "OFFSET": {
        "Through": "Через"
      },
      "XLINE": {
        "Reference": "Базовая линия",
        "Through": "Точка"
      },
      "EXTRUDE": {
        "Taper": "Угол конусности"
      },
      "REVOLVE": {
        "STart": "Начальный угол"
      },
      "SLICE": {
        "Object": "плоский Объект",
        "Both": "выберите Обе стороны"
      },
      "SOLIDEDIT": {
        "Axis": "Объект"
      },
      "WIPEOUT": {
        "Close": "Замкнуть",
        "OFF": "Откл",
        "Display": "оТображать без печати"
      },
      "LOFT": {
        "Join": "СОединить несколько кромок",
        "Cross": "только поперечные Сечения",
        "Bulge": "Величина прогиба"
      },
      "SWEEP": {
        "Base": "Базовая точка"
      }
    },
    "promptKeywordLabels": {
      "mleaderArrowheadOrTyped": {
        "Landing": "вначале пОлка выноски"
      },
      "mleaderLandingOrTyped": {
        "arrowHead": "вначале Стрелка выноски"
      },
      "mleaderTextCornerOr": {
        "Text": "сначала ввод Текста",
        "arrowHead": "вначале Стрелка выноски",
        "Landing": "вначале пОлка выноски",
        "Options": "Параметры"
      },
      "mleaderTextCornerOrTyped": {
        "arrowHead": "вначале Стрелка выноски",
        "Landing": "вначале пОлка выноски",
        "Options": "Параметры"
      },
      "mleaderBlockInsertionOr": {
        "arrowHead": "вначале Стрелка выноски",
        "Landing": "вначале пОлка выноски",
        "Options": "Параметры"
      },
      "mleaderOption": {
        "Content": "тип Содержимого"
      },
      "mleaderContentType": {
        "Mtext": "Мтекст",
        "None": "Нет"
      },
      "extrudePathOr": {
        "Taper": "Угол сужения"
      },
      "loftGuideProfiles": {
        "Join": "Соединить несколько кромок"
      },
      "specifyMovePointOr": {
        "Base point": "Базовая точка",
        "eXit": "выХод"
      },
      "ucsFaceFlip": {
        "Xflip": "обратитьX",
        "Yflip": "обратитьY"
      },
      "selectObjectsOrPickInternalPoint": {
        "Undo": "Отменить"
      },
      "pickInternalPointOr": {
        "Select objects": "Выбрать объекты",
        "Undo": "Отменить"
      },
      "peditMeshOption": {
        "Edit vertex": "Вершина"
      },
      "ucsNewUcs": {
        "ZAxis": "ZОсь"
      },
      "filletEdgeLoopOr": {
        "Edge": "РЕбро"
      },
      "splineditOptionClosed": {
        "Reverse": "оБратить"
      },
      "enterThirdPointOr": {
        "end Tangency": "Касание в конце"
      },
      "specifyEndTangentOr": {
        "System default": "по Умолчанию"
      },
      "peditMultipleOption": {
        "Ltype gen": "Типлин"
      },
      "enterHatchOptionSet": {
        "DIsassociate": "Неассоциативная",
        "Properties": "Свойства"
      }
    },
    "listing": {
      "dimVariable": [
        [
          "name"
        ],
        [
          "value"
        ],
        [
          "description"
        ]
      ],
      "dimVariableOn": "Вкл",
      "dimVariableOff": "Откл",
      "dimVariableDescription": {
        "DIMSTYLE": "Текущий размерный стиль (только чтение)",
        "DIMADEC": "Количество десятичных знаков в угловых размерах",
        "DIMASZ": "Величина стрелки",
        "DIMCEN": "Разм маркера центра",
        "DIMDEC": "Количество десятичных знаков",
        "DIMDLI": "Отступ размерных линий",
        "DIMDSEP": "Десятичный разделитель",
        "DIMEXE": "Удлинение выносных линий за размерную",
        "DIMEXO": "Отступ начала выносных линий от объекта",
        "DIMGAP": "Зазор между размерной линией и текстом",
        "DIMSCALE": "Общий масштабный коэффициент",
        "DIMTOFL": "Размерная линия между выносными",
        "DIMTXT": "Высота текста",
        "DIMZIN": "Подавление нулей"
      },
      "hatchPattern": [
        [
          "name"
        ],
        " - ",
        [
          "description"
        ]
      ],
      "hatchPatternDescription": {
        "SOLID": " Заливка",
        "ANGLE": " Уголки",
        "ANSI31": "ANSI металл, кирпич, каменная кладка",
        "ANSI32": "ANSI сталь",
        "ANSI33": "ANSI бронза, латунь, медь",
        "ANSI34": "ANSI пластик, резина",
        "ANSI35": "ANSI огнеупорный кирпич, огнеупорный материал",
        "ANSI36": "ANSI мрамор, сланец, стекло",
        "ANSI37": "ANSI свинец, цинк, магний, звуковая/тепловая/электрическая изоляция",
        "ANSI38": "ANSI алюминий",
        "LINE": "Параллельные горизонтальные линии",
        "NET": "Горизонтальная / вертикальная сетка",
        "NET3": "Сетчатый узор 0-60-120",
        "DASH": "Штриховые линии",
        "SQUARE": "Небольшие выровненные квадраты",
        "STEEL": "Стальной материал",
        "BRICK": "Кирпич или материал для кладки",
        "CROSS": "Кресты",
        "ZIGZAG": "Ступенчатый узор",
        "HONEY": "Соты",
        "EARTH": "Грунт",
        "DOTS": "Точки",
        "AR-SAND": " Раствор",
        "AR-CONC": " Бетон"
      }
    },
    "defaults": {
      "layer": [
        "Слой",
        [
          "n"
        ]
      ],
      "textStyle": [
        "стиль",
        [
          "n"
        ]
      ],
      "copyOf": [
        "Копия ",
        [
          "name"
        ]
      ],
      "fileName": [
        "чертеж-",
        [
          "date"
        ]
      ],
      "drawing": [
        "Чертеж",
        [
          "n"
        ],
        ".dwg"
      ]
    }
  }
}
