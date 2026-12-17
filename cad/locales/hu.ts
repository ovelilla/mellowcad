// Generated from hu.json by `npm run locales`. Do not edit.
import type { EngineLocale } from "./types"

export const hu: EngineLocale = {
  "tag": "hu",
  "interface": {
    "tool": {
      "rotate3d": "3D elforgatás",
      "move3d": "3D mozgatás",
      "mesh3d": "3D háló",
      "select": "Kijelölés",
      "line": "Vonal",
      "polyline": "Vonallánc",
      "polyline3d": "3D vonallánc",
      "circle": "Kör",
      "circlediameter": "Kör, Középpont, Átmérő",
      "circle2p": "Kör, 2 pont",
      "circle3p": "Kör, 3 pont",
      "arc": "Ív",
      "arcsce": "Ív, Kezdőpont, Középpont, Végpont",
      "arccse": "Ív, Középpont, Kezdőpont, Végpont",
      "ellipse": "Ellipszis",
      "ellipsecenter": "Ellipszis, Középpont",
      "ellipsearc": "Elliptikus ív",
      "spline": "Spline",
      "splinedit": "Spline módosítása",
      "pedit": "Vonallánc módosítása",
      "splinefit": "Spline illesztése",
      "splinecv": "Spline VCS",
      "rectangle": "Téglalap",
      "polygon": "Sokszög",
      "hatch": "Sraffozás",
      "hatchedit": "Sraffozás módosítása (parancssor)",
      "block": "Blokk létrehozása",
      "insert": "Blokk beszúrása",
      "attedit": "Attribútumok szerkesztése",
      "attdef": "Attribútumok definiálása",
      "attdisp": "Attribútumok megjelenítése",
      "purge": "Tisztítás",
      "text": "Szöveg",
      "mtext": "Bekezdéses szöveg",
      "textedit": "Szöveg szerkesztése",
      "dimlinear": "Hosszirányú",
      "dimaligned": "Illesztett",
      "dimhorizontal": "Vízszintes",
      "dimvertical": "Függőleges",
      "dimrotated": "FORGAT",
      "dimradius": "Sugár",
      "dimdiameter": "Átmérő",
      "dimangular": "Szög",
      "dimbaseline": "Bázisvonalas",
      "dimcontinue": "Folytatás",
      "dimspace": "Tér módosítása",
      "offset": "Eltolás",
      "move": "Mozgatás",
      "copy": "Másolás",
      "stretch": "Nyújtás",
      "rotate": "Elforgatás",
      "scale": "Léptékezés",
      "mirror": "Tükrözés",
      "arraycommand": "Kiosztás",
      "array": "Négyszögletes kiosztás",
      "arraypolar": "Poláris kiosztás",
      "arraypath": "Útvonalkiosztás",
      "trim": "Metszés",
      "extend": "Meghosszabbítás",
      "fillet": "Lekerekítés",
      "chamfer": "Letörés",
      "erase": "Törlés",
      "explode": "Szétvetés",
      "join": "Egyesítés",
      "break": "Megtörés",
      "breakatpoint": "Megtörés egy pontban",
      "matchprop": "Tulajdonságok másolása",
      "chprop": "Tulajdonságok módosítása",
      "copyclip": "Másolás",
      "cutclip": "Kivágás",
      "copybase": "Másolás bázisponttal",
      "paste": "Beillesztés",
      "measure": "Mérés",
      "measurearea": "Terület",
      "id": "Pont koordinátái",
      "list": "Lista",
      "massprop": "Lemez és fizikai jellemzők",
      "zoom": "Zoom",
      "pan": "Eltolás",
      "dashpan": "Eltolás, Pont",
      "dashdimstyle": "Méretstílus (parancssor)",
      "ucs": "FKR",
      "ucsicon": "FKR ikon",
      "fill": "Kitöltés",
      "ucsiconvariable": "FKR ikon (változó)",
      "plan": "Normálnézet",
      "elev": "Szintmagasság",
      "vpoint": "Nézőpont",
      "view": "Előre beállított nézetek",
      "orbit": "3D keringés",
      "navvcube": "ViewCube",
      "vscurrent": "Látványstílusok",
      "regen": "Regenerálás",
      "regenall": "Mindent regenerál",
      "ltscale": "Vonaltípuslépték",
      "auprec": "Szög pontosság",
      "setvar": "Rendszerváltozók",
      "undo": "Vissza",
      "mredo": "Többszörös előre",
      "osnap": "Tárgyrasztermódok",
      "color": "Szín",
      "linetype": "Vonaltípus",
      "dashlayer": "Fólia (parancssor)",
      "lweight": "Vonalvastagság",
      "snap": "Raszter mód",
      "region": "Lemez",
      "union": "Egyesítés",
      "subtract": "Kivonás",
      "box": "Téglatest",
      "wedge": "Ék",
      "pyramid": "Gúla",
      "cylinder": "Henger",
      "cone": "Kúp",
      "sphere": "Gömb",
      "torus": "Tórusz",
      "intersect": "Közösrész",
      "extrude": "Kihúzás",
      "revolve": "Megforgatás",
      "loft": "Pásztázás",
      "sweep": "Söprés",
      "presspull": "Tolás-húzás",
      "slice": "Kettészelés",
      "section": "Keresztmetszet",
      "filletedge": "Él lekerekítése",
      "chamferedge": "Él letörése",
      "solidedit": "Szilárdtest szerkesztése",
      "solideditextrude": "Lapok kihúzása",
      "solideditmove": "Lapok mozgatása",
      "solideditrotate": "Lapok elforgatása",
      "solideditoffset": "Lapok eltolása",
      "solidedittaper": "Lapok szűkítése",
      "solideditdelete": "Lapok törlése",
      "solideditcopy": "Lapok másolása",
      "point": "Több pont",
      "divide": "Felosztás",
      "measuresegments": "Beosztás",
      "ptype": "Pontstílus",
      "solid": "2D tömör",
      "face3d": "3D lap",
      "leader": "Mutató",
      "mleader": "Többszörös mutató",
      "wipeout": "Kitakarás",
      "xline": "Szerkesztővonal",
      "ray": "Sugár",
      "minsert": "TBeill Blokk"
    },
    "description": {
      "U": "Az utolsó művelet visszavonása",
      "REDO": "A VISSZA vagy a V parancs előtti állapot visszaállítása",
      "SNAP": "A kurzor mozgásának korlátozása a megadott raszterközökre",
      "-OSNAP": "Futó tárgyrasztermódok beállítása",
      "FROM": "Pontkijelölés egy ideiglenes referenciapontban",
      "NEW": "Új rajzfájl készítése",
      "QNEW": "Új rajzfájl készítése",
      "QSAVE": "Aktuális rajz mentése",
      "SAVEAS": "Aktuális rajz mentése másként",
      "SAVE": "Aktuális rajz mentése",
      "OPEN": "Létező rajzfájl megnyitása",
      "DXFIN": "DXF-fájl megnyitása",
      "DXFOUT": "A rajz mentése DXF-fájlként",
      "PASTECLIP": "Objektumok beillesztése a vágólapról az aktuális rajzba",
      "DIMSTYLE": "Méretstílusok létrehozása és módosítása",
      "STYLE": "Szövegstílusok létrehozása, módosítása vagy megadása",
      "INSERT": "Blokk beszúrása a Blokkok palettáról",
      "BLOCKSPALETTE": "A Blokkok paletta megnyitása",
      "PURGE": "A használaton kívüli blokkdefiníciók eltávolítása a rajzból",
      "LAYER": "Fóliák és fóliatulajdonságok kezelése",
      "LAYERCLOSE": "A Fóliatulajdonság-kezelő bezárása",
      "PROPERTIES": "A kijelölt objektumok tulajdonságainak megjelenítése",
      "PROPERTIESCLOSE": "Bezárja a Tulajdonságok palettát",
      "UNITS": "A koordináták és a távolságok megjelenítési pontosságának és formátumának megadása",
      "CLEANSCREENON": "Az eszköztárak és a paletták eltávolítása a képernyőről",
      "CLEANSCREENOFF": "A Tiszta képernyő előtti megjelenítés visszaállítása",
      "RIBBON": "A szalag megjelenítése",
      "RIBBONCLOSE": "A szalag elrejtése"
    },
    "snap": {
      "endpoint": "Végpont",
      "midpoint": "Felezőpont",
      "center": "Középpont",
      "node": "Pont",
      "intersection": "Metszéspont",
      "apparentIntersection": "Látszólagos metszéspont",
      "perpendicular": "Merőleges",
      "tangent": "Érintő",
      "insertion": "Beszúrási pont",
      "extension": "Meghosszabbítás",
      "parallel": "Párhuzamos",
      "quadrant": "Síknegyed",
      "nearest": "Legközelebbi"
    },
    "color": {
      "red": "Vörös",
      "yellow": "Sárga",
      "green": "Zöld",
      "cyan": "Vkék",
      "blue": "Kék",
      "magenta": "Bíbor",
      "white": "Fehér"
    },
    "byLayer": "Fólia",
    "colorNumber": [
      "Szín: ",
      [
        "index"
      ]
    ],
    "view": {
      "Top": "Felül",
      "Bottom": "Alul",
      "Front": "Elöl",
      "BAck": "Hátul",
      "Left": "Bal",
      "Right": "Jobb",
      "SWiso": "DNy-i izometrikus nézet",
      "SEiso": "DK-i izometrikus nézet",
      "NEiso": "ÉK-i izometrikus nézet",
      "NWiso": "ÉNy-i izometrikus nézet",
      "custom": "Egyéni nézet"
    },
    "visualStyle": {
      "2dWireframe": "2D drótváz",
      "hidden": "Takartvonalas",
      "conceptual": "Koncepcionális"
    },
    "visualStyleFast": "(Gyors)",
    "viewCube": {
      "face": {
        "top": "FELÜL",
        "bottom": "ALUL",
        "front": "ELÖL",
        "back": "HÁTUL",
        "left": "BAL",
        "right": "JOBB"
      },
      "compass": {
        "N": "É",
        "E": "K",
        "S": "D",
        "W": "NY"
      }
    },
    "entity": {
      "polygonMesh": [
        [
          "count",
          2,
          {
            "one": "Poligonháló",
            "other": "Poligonháló"
          }
        ]
      ],
      "line": [
        [
          "count",
          2,
          {
            "one": "Vonal",
            "other": "Vonal"
          }
        ]
      ],
      "circle": [
        [
          "count",
          2,
          {
            "one": "Kör",
            "other": "Kör"
          }
        ]
      ],
      "arc": [
        [
          "count",
          2,
          {
            "one": "Ív",
            "other": "Ív"
          }
        ]
      ],
      "ellipse": [
        [
          "count",
          2,
          {
            "one": "Ellipszis",
            "other": "Ellipszis"
          }
        ]
      ],
      "spline": [
        [
          "count",
          2,
          {
            "one": "Spline",
            "other": "Spline"
          }
        ]
      ],
      "polyline": [
        [
          "count",
          2,
          {
            "one": "Vonallánc",
            "other": "Vonallánc"
          }
        ]
      ],
      "polyline3d": [
        [
          "count",
          2,
          {
            "one": "3D vonallánc",
            "other": "3D vonallánc"
          }
        ]
      ],
      "text": [
        [
          "count",
          2,
          {
            "one": "Szöveg",
            "other": "Szöveg"
          }
        ]
      ],
      "mtext": [
        [
          "count",
          2,
          {
            "one": "Bszöveg",
            "other": "Bszöveg"
          }
        ]
      ],
      "attdef": [
        [
          "count",
          2,
          {
            "one": "Attribútumdefiníció",
            "other": "Attribútumdefiníció"
          }
        ]
      ],
      "dimension": [
        [
          "count",
          2,
          {
            "one": "Méret",
            "other": "Méret"
          }
        ]
      ],
      "hatch": [
        [
          "count",
          2,
          {
            "one": "Sraffozás",
            "other": "Sraffozás"
          }
        ]
      ],
      "insert": [
        [
          "count",
          2,
          {
            "one": "Blokkreferencia",
            "other": "Blokkreferencia"
          }
        ]
      ],
      "solid3d": [
        [
          "count",
          2,
          {
            "one": "3D szilárdtest",
            "other": "3D szilárdtest"
          }
        ]
      ],
      "region": [
        [
          "count",
          2,
          {
            "one": "Lemez",
            "other": "Lemez"
          }
        ]
      ],
      "point": [
        [
          "count",
          2,
          {
            "one": "Pont",
            "other": "Pont"
          }
        ]
      ],
      "solid2d": [
        [
          "count",
          2,
          {
            "one": "Szilárdtest",
            "other": "Szilárdtest"
          }
        ]
      ],
      "face3d": [
        [
          "count",
          2,
          {
            "one": "3D lap",
            "other": "3D lap"
          }
        ]
      ],
      "leader": [
        [
          "count",
          2,
          {
            "one": "Mutató",
            "other": "Mutató"
          }
        ]
      ],
      "wipeout": [
        [
          "count",
          2,
          {
            "one": "Kitakarás",
            "other": "Kitakarás"
          }
        ]
      ],
      "image": [
        [
          "count",
          2,
          {
            "one": "Raszterkép",
            "other": "Raszterkép"
          }
        ]
      ],
      "table": [
        [
          "count",
          2,
          {
            "one": "Táblázat",
            "other": "Táblázat"
          }
        ]
      ],
      "mleader": [
        [
          "count",
          2,
          {
            "one": "Többszörös mutató",
            "other": "Többszörös mutató"
          }
        ]
      ],
      "xline": [
        [
          "count",
          2,
          {
            "one": "Szvonal",
            "other": "Szvonal"
          }
        ]
      ],
      "ray": [
        [
          "count",
          2,
          {
            "one": "Sugárvonal",
            "other": "Sugárvonal"
          }
        ]
      ]
    },
    "array": {
      "rectangular": "Kiosztás (négyszögletes)",
      "polar": "Kiosztás (Poláris)",
      "path": "Kiosztás (útvonal)"
    },
    "property": {
      "title": {
        "ellipticalArc": "Elliptikus ív",
        "objects": [
          [
            "count",
            2,
            {
              "one": [
                0,
                " objektum"
              ],
              "other": [
                0,
                " objektum"
              ]
            }
          ]
        ],
        "all": [
          "Mind (",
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
        "linearDimension": "Elforgatott méret",
        "alignedDimension": "Illesztett méretezés",
        "angularDimension": "Szög méretezés",
        "radiusDimension": "Sugaras méretezés",
        "diameterDimension": "Átmérő méret",
        "minsert": "TBeill Blokk"
      },
      "group": {
        "mesh": "Háló",
        "geometry": "Geometria",
        "solidHistory": "Szilárdtest előzményei",
        "endpoints": "Végpontok",
        "center": "Közép",
        "text": "Szöveg",
        "position": "Pozíció",
        "dimension": "Méretezés",
        "definitionPoints": "Definíciós pontok",
        "pattern": "Minta",
        "block": "Blokk",
        "attributes": "Attribútumok",
        "misc": "Egyéb",
        "dataPoints": "Adatpontok",
        "linesArrows": "Vonalak és nyilak",
        "fit": "Illesztés",
        "primaryUnits": "Elsődleges mértékegységek"
      },
      "row": {
        "meshMClosed": "M zárt",
        "meshNClosed": "N zárt",
        "meshMDensity": "M sűrűség",
        "meshNDensity": "N sűrűség",
        "meshMVertexCount": "M csomópont szám",
        "meshNVertexCount": "N csomópont szám",
        "length": "Hossz",
        "angle": "Szög",
        "deltaX": "Delta X",
        "deltaY": "Delta Y",
        "deltaZ": "Delta Z",
        "startX": "Kezdőpont - X",
        "startY": "Kezdőpont - Y",
        "startZ": "Kezdőpont - Z",
        "endX": "Végpont - X",
        "endY": "Végpont - Y",
        "endZ": "Végpont - Z",
        "centerX": "Középpont - X",
        "centerY": "Középpont - Y",
        "centerZ": "Középpont - Z",
        "radius": "Sugár",
        "diameter": "Átmérő",
        "circumference": "Kerület",
        "area": "Terület",
        "normalX": "Normális X",
        "normalY": "Normális Y",
        "normalZ": "Normális Z",
        "x": "X",
        "y": "Y",
        "z": "Z",
        "elevation": "Szint",
        "thickness": "Vastagság",
        "linetypeScale": "Vonaltípuslépték",
        "startAngle": "Kezdő szög",
        "endAngle": "Vég szög",
        "totalAngle": "Teljes szög",
        "arcLength": "Ívhossz",
        "majorRadius": "Nagyobb sugara",
        "minorRadius": "Kisebb sugara",
        "radiusRatio": "Sugarak aránya",
        "majorAxisVectorX": "Nagyobb sugárvektor - X",
        "majorAxisVectorY": "Nagyobb sugárvektor - Y",
        "majorAxisVectorZ": "Nagyobb sugárvektor - Z",
        "minorAxisVectorX": "Kisebb sugárvektor - X",
        "minorAxisVectorY": "Kisebb sugárvektor - Y",
        "minorAxisVectorZ": "Kisebb sugárvektor - Z",
        "vertices": "Csúcsok",
        "segments": "Szakaszok",
        "solidType": "Szilárdtest típusa",
        "baseRadius": "Alap sugara",
        "topRadius": "Fedőlap sugara",
        "sides": "Oldalak",
        "elliptical": "Elliptikus",
        "baseMajorRadius": "Alap nagyobb sugara",
        "baseMinorRadius": "Alap kisebb sugara",
        "topMajorRadius": "Fedőlap nagyobb sugara",
        "topMinorRadius": "Fedőlap kisebb sugara",
        "torusRadius": "Tórusz sugara",
        "tubeRadius": "Cső sugara",
        "currentVertex": "Aktuális csúcspont",
        "vertex": "Csúcspont",
        "startSegmentWidth": "Kezdő szakasz szélessége",
        "endSegmentWidth": "Befejező szakasz szélessége",
        "globalWidth": "Globális szélesség",
        "closed": "Zárt",
        "contents": "Tartalom",
        "justify": "Igazítás",
        "height": "Magasság",
        "taperAngle": "Kúposság szöge",
        "angleOfRevolution": "Megforgatás szöge",
        "axisDirectionX": "Tengelyirány X",
        "axisDirectionY": "Tengelyirány Y",
        "axisDirectionZ": "Tengelyirány Z",
        "profileRotation": "Profil elforgatása",
        "bank": "Lejtés",
        "twistAlongPath": "Elcsavarás útvonal mentén",
        "scaleAlongPath": "Lépték megadása útvonal mentén",
        "sweepLength": "Hossz",
        "history": "Előzmények",
        "rotation": "Elforgatás",
        "lineSpaceFactor": "Sorköz",
        "lineSpaceDistance": "Sorköz távolság",
        "lineSpaceStyle": "Sorközstílus",
        "definedWidth": "Definiált szélesség",
        "textHeight": "Szöveg - magasság",
        "textAlignmentX": "Szöveg igazítás - X",
        "textAlignmentY": "Szöveg igazítás - Y",
        "textAlignmentZ": "Szöveg igazítás - Z",
        "measurement": "Méret",
        "textOverride": "Méretszöveg felülírás",
        "type": "Típus",
        "vertexX": "Csúcspont - X",
        "vertexY": "Csúcspont - Y",
        "vertexZ": "Csúcspont - Z",
        "fitSmooth": "Illeszt/Simít",
        "firstX": "Első pont - X",
        "firstY": "Első pont - Y",
        "secondX": "Második pont - X",
        "secondY": "Második pont - Y",
        "pattern": "Minta",
        "scale": "Lépték",
        "boundaries": "Határvonalak",
        "patternName": "Minta neve",
        "annotative": "Feliratozási",
        "originX": "Kezdőpont - X",
        "originY": "Kezdőpont - Y",
        "associative": "Asszociatív",
        "islandDetectionStyle": "Szigetfelismerés stílusa",
        "edge1": "1. él",
        "edge2": "2. él",
        "edge3": "3. él",
        "edge4": "4. él",
        "gradientName": "Átmenet neve",
        "color1": "1. szín",
        "color2": "2. szín",
        "gradientAngle": "Átmenet - szög",
        "centered": "Középen",
        "cumulativeArea": "Halmozott terület",
        "name": "Név",
        "tag": "Címke",
        "prompt": "Prompt",
        "value": "Érték",
        "invisible": "Láthatatlan",
        "constant": "Konstans",
        "verify": "Ellenőrző",
        "preset": "Beállító",
        "lockPosition": "Hely rögzítése",
        "method": "Módszer",
        "degree": "Fok",
        "knotParameterization": "Csomópont-parametrizálás",
        "numberOfFitPoints": "Illesztési pontok száma",
        "currentFitPoint": "Aktuális illesztési pont",
        "fitPointX": "Illesztési pont - X",
        "fitPointY": "Illesztési pont - Y",
        "fitPointZ": "Illesztési pont - Z",
        "numberOfControlPoints": "Kontrollpontok száma",
        "currentControlPoint": "Aktuális kontrollpont",
        "controlPointX": "Kontrollpont - X",
        "controlPointY": "Kontrollpont - Y",
        "controlPointZ": "Kontrollpont - Z",
        "weight": "Vastagság",
        "width": "Szélesség",
        "cvFrame": "VCS keret",
        "periodic": "Periodikus",
        "planar": "Sík",
        "startTangentVectorX": "Kezdő érintővektor - X",
        "startTangentVectorY": "Kezdő érintővektor - Y",
        "startTangentVectorZ": "Kezdő érintővektor - Z",
        "endTangentVectorX": "Befejező érintővektor - X",
        "endTangentVectorY": "Befejező érintővektor - Y",
        "endTangentVectorZ": "Befejező érintővektor - Z",
        "fitTolerance": "Illesztés tűrése",
        "positionX": "Pozíció - X",
        "positionY": "Pozíció - Y",
        "positionZ": "Pozíció - Z",
        "insertionPointX": "Beszúrási pont - X",
        "insertionPointY": "Beszúrási pont - Y",
        "insertionPointZ": "Beszúrási pont - Z",
        "minsertColumns": "Oszlopok",
        "minsertColumnSpacing": "Oszlopok közötti távolság",
        "minsertRows": "Sorok",
        "minsertRowSpacing": "Sorok közötti távolság",
        "basePointX": "Bázispont - X",
        "basePointY": "Bázispont - Y",
        "basePointZ": "Bázispont - Z",
        "secondPointX": "Második pont - X",
        "secondPointY": "Második pont - Y",
        "secondPointZ": "Második pont - Z",
        "directionVectorX": "Irányvektor - X",
        "directionVectorY": "Irányvektor - Y",
        "directionVectorZ": "Irányvektor - Z",
        "scaleX": "Lépték - X",
        "scaleY": "Lépték - Y",
        "scaleZ": "Lépték - Z",
        "showHistory": "Előzmények megjelenítése",
        "baseX": "X bázispont",
        "baseY": "Y bázispont",
        "baseZ": "Z bázispont",
        "pathLength": "Útvonalhossz",
        "columns": "Oszlopok",
        "columnSpacing": "Oszlopok közötti távolság",
        "rows": "Sorok",
        "rowSpacing": "Sorok közötti távolság",
        "rowElevationIncrement": "Sorok közötti szintmagasság-növekmény",
        "levels": "Szintek",
        "levelSpacing": "Szinttávolság",
        "includedAxisAngle": "Bezárt tengelyszög",
        "direction": "Irány",
        "items": "Elemek",
        "angleBetweenItems": "Elemek által bezárt szög",
        "fillAngle": "Kitöltési szög",
        "rotateItems": "Elemek elforgatása",
        "itemSpacing": "Elemtávolság",
        "alignItems": "Elemek illesztése",
        "arrowSize": "Nyílfej mérete",
        "centerMarkSize": "Középjel mérete",
        "extLineExt": "Segédvonal túlnyúlása",
        "extLineOffset": "Segédvonal eltolása",
        "textOffset": "Szöveg - eltolás",
        "textPositionX": "Szöveg - X poz.",
        "textPositionY": "Szöveg - Y poz.",
        "textRotation": "Szöveg - elforgatás",
        "dimScaleOverall": "Méretvonal általános lépték",
        "decimalSeparator": "Tizedesjel",
        "suppressTrailingZeros": "Nullák elnyomása, hátul",
        "precision": "Pontosság",
        "perimeter": "Kerület",
        "arrow": "Nyíl",
        "textPosVert": "Szöveg - függőleges poz."
      },
      "value": {
        "meshFitNone": "Nincs",
        "fitQuadratic": "Másodfokú",
        "fitCubic": "Harmadfokú",
        "fitBezier": "Bezier",
        "yes": "Igen",
        "no": "Nem",
        "none": "—",
        "fitNone": "Nincs",
        "atLeast": "Legalább",
        "exactly": "Pontosan",
        "fitPoints": "Illesztés",
        "controlVertices": "Vezérlő csomópontok",
        "box": "Téglatest",
        "wedge": "Ék",
        "pyramid": "Gúla",
        "inscribed": "Beleírt",
        "circumscribed": "Köréírt",
        "cylinder": "Henger",
        "cone": "Kúp",
        "sphere": "Gömb",
        "torus": "Tórusz",
        "chord": "Húr",
        "sqrtChord": "NgyökHúr",
        "uniform": "Egyenletes",
        "custom": "Egyéni",
        "show": "Megjelenítés",
        "hide": "Elrejtés",
        "counterClockwise": "Óramutató járásával ellentétes irányú",
        "clockwise": "Óramutató járásával megegyező irányú",
        "divide": "Felosztás",
        "historyNone": "Nincs",
        "measure": "Beosztás",
        "predefined": "Előre definiált",
        "userDefined": "Felhasználói",
        "customPattern": "Egyedi",
        "edgeVisible": "Látható",
        "edgeHidden": "Láthatatlan",
        "gradient": "Átmenet",
        "gradientLinear": "Lineáris",
        "gradientCylinder": "Hengeres",
        "gradientInvCylinder": "Inverz hengeres",
        "gradientSpherical": "Gömb",
        "gradientHemispherical": "Félgömb",
        "gradientCurved": "Ívelt",
        "gradientInvSpherical": "Inverz gömb",
        "gradientInvHemispherical": "Inverz félgömb",
        "gradientInvCurved": "Inverz ívelt",
        "outer": "Külső",
        "extrusion": "Kihúzás",
        "revolve": "Megforgatás",
        "loft": "Pásztázás",
        "sweep": "Söprés",
        "lineWithNoArrow": "Vonal, nyílfej nélkül",
        "splineWithNoArrow": "Spline, nyílfej nélkül",
        "lineWithArrow": "Vonal, nyílfejjel",
        "splineWithArrow": "Spline, nyílfejjel",
        "closedFilled": "Zárt kitöltött",
        "centered": "Középre",
        "above": "Felülre"
      },
      "justify": {
        "left": "Bal",
        "center": "Felező",
        "right": "Jobb",
        "middle": "Közép",
        "tl": "Bal fent",
        "tc": "Fent felező",
        "tr": "Fent jobb",
        "ml": "Közép bal",
        "mc": "Közép felező",
        "mr": "Közép jobb",
        "bl": "Alsó bal",
        "bc": "Alsó közép",
        "br": "Alsó jobb"
      },
      "dimensionKind": {
        "linear": "Hosszirányú",
        "aligned": "Illesztett",
        "angular": "Szög",
        "radius": "Sugár",
        "diameter": "Átmérő"
      }
    }
  },
  "commands": {
    "names": {
      "3DROTATE": [
        "3DFORGAT",
        "3F"
      ],
      "3DMOVE": [
        "3DMOZGAT",
        "3M"
      ],
      "3DMESH": [
        "3DHÁLÓ"
      ],
      "LINE": [
        "VONAL",
        "VO"
      ],
      "XLINE": [
        "SZVONAL",
        "SV"
      ],
      "RAY": [
        "SUGÁR"
      ],
      "PLINE": [
        "VLÁNC",
        "VL"
      ],
      "3DFACE": [
        "3DLAP",
        "3L"
      ],
      "3DPOLY": [
        "3DVLÁNC",
        "3V"
      ],
      "CIRCLE": [
        "KÖR",
        "K"
      ],
      "CIRCLED": [
        "KÖRÁ"
      ],
      "CIRCLE2P": [
        "KÖR2P"
      ],
      "CIRCLE3P": [
        "KÖR3P"
      ],
      "ARC": [
        "ÍV",
        "I"
      ],
      "ARCSCE": [
        "ÍVKEKÖVÉ"
      ],
      "ARCCSE": [
        "ÍVKÖKEVÉ"
      ],
      "ELLIPSE": [
        "ELLIPSZ",
        "ELL"
      ],
      "ELLIPSEC": [
        "ELLIPSZK"
      ],
      "ELLIPSEARC": [
        "ELLIPSZÍV"
      ],
      "SPLINE": [
        "SPLINE",
        "SPL"
      ],
      "SPLINEDIT": [
        "SPLINEDIT",
        "SPE"
      ],
      "PEDIT": [
        "VLEDIT",
        "VE"
      ],
      "RECTANG": [
        "TÉGL",
        "TE",
        "TÉGLALAP"
      ],
      "POLYGON": [
        "POLIGON",
        "POL"
      ],
      "HATCH": [
        "SRAFFOZ",
        "SF",
        "SR"
      ],
      "-HATCH": [
        "-SRAFFOZ",
        "-SF"
      ],
      "-HATCHEDIT": [
        "-SRAFFEDIT"
      ],
      "BLOCK": [
        "BLOKK",
        "B",
        "ACADBLOCKDIALOG",
        "BKÉSZÍT"
      ],
      "-BLOCK": [
        "-BLOKK",
        "-B"
      ],
      "INSERT": [
        "BEILL",
        "BE",
        "URLBEILL"
      ],
      "-INSERT": [
        "-BEILL",
        "-BE"
      ],
      "MINSERT": [
        "TBEILL"
      ],
      "ATTEDIT": [
        "ATTEDIT",
        "ATE"
      ],
      "EATTEDIT": [
        "BATTEDIT"
      ],
      "ATTDEF": [
        "ATTDEF",
        "ATT",
        "DPATTDEF"
      ],
      "-ATTDEF": [
        "-ATTDEF",
        "-ATT"
      ],
      "ATTDISP": [
        "ATTLÁTH"
      ],
      "TEXT": [
        "SZÖVEG"
      ],
      "-TEXT": [
        "-SZÖVEG"
      ],
      "MTEXT": [
        "BSZÖVEG",
        "BS",
        "SZ"
      ],
      "-MTEXT": [
        "-BSZÖVEG",
        "-BS",
        "-SZ"
      ],
      "TEXTEDIT": [
        "SZÖVSZERK",
        "SZO",
        "DPEDIT",
        "SZERK"
      ],
      "DIMLINEAR": [
        "MÉRETHOSSZ",
        "MHO",
        "MHOSZ"
      ],
      "DIMALIGNED": [
        "MÉRETILLESZT",
        "MIL",
        "MILL"
      ],
      "DIMHORIZONTAL": [
        "MÉRETVÍZSZ"
      ],
      "DIMVERTICAL": [
        "MÉRETFÜGG"
      ],
      "DIMROTATED": [
        "MÉRETELFORGATOTT"
      ],
      "DIMRADIUS": [
        "MÉRETSUGÁR",
        "MSU",
        "MSUG"
      ],
      "DIMDIAMETER": [
        "MÉRETÁTMÉRŐ",
        "MAT",
        "MATM"
      ],
      "DIMANGULAR": [
        "MÉRETSZÖG",
        "MSZ",
        "MSZOG"
      ],
      "DIMBASELINE": [
        "MÉRETBVONAL",
        "MBA",
        "MBAZIS"
      ],
      "DIMCONTINUE": [
        "MÉRETFOLYTAT",
        "MFO",
        "MFOLY"
      ],
      "DIMSPACE": [
        "MÉRETKÖZ"
      ],
      "OFFSET": [
        "PÁRH",
        "P"
      ],
      "MOVE": [
        "MOZGAT",
        "MO"
      ],
      "COPY": [
        "MÁSOL",
        "M",
        "MÁ"
      ],
      "STRETCH": [
        "NYÚJT",
        "NY"
      ],
      "ROTATE": [
        "FORGAT",
        "FOR"
      ],
      "SCALE": [
        "LÉPTÉK",
        "LE"
      ],
      "MIRROR": [
        "TÜKRÖZ",
        "TU"
      ],
      "ARRAY": [
        "KIOSZT",
        "KI"
      ],
      "ARRAYRECT": [
        "KIOSZTNÉGYSZ"
      ],
      "ARRAYPOLAR": [
        "KIOSZTPOLÁRIS"
      ],
      "ARRAYPATH": [
        "KIOSZTÚTVONAL"
      ],
      "TRIM": [
        "METSZ",
        "ME"
      ],
      "EXTEND": [
        "ELÉR",
        "EL"
      ],
      "FILLET": [
        "LEKEREKÍT",
        "LK"
      ],
      "CHAMFER": [
        "LETÖR",
        "LT"
      ],
      "EXPLODE": [
        "SZÉTVET",
        "SZV"
      ],
      "JOIN": [
        "EGYBEFŰZ"
      ],
      "BREAK": [
        "MEGTÖR",
        "MG"
      ],
      "BREAKATPOINT": [
        "MEGTÖRÉSPONTBAN"
      ],
      "MATCHPROP": [
        "TULMÁSOL",
        "TUM",
        "FESTŐ"
      ],
      "CHPROP": [
        "TVÁLT"
      ],
      "COPYCLIP": [
        "VGMÁSOL"
      ],
      "CUTCLIP": [
        "VGVÁG"
      ],
      "COPYBASE": [
        "ALAPMÁSOL"
      ],
      "DIST": [
        "TÁVS",
        "TÁ"
      ],
      "AREA": [
        "TERÜLET",
        "TER"
      ],
      "ID": [
        "KOORD"
      ],
      "LIST": [
        "LISTA",
        "LI",
        "LS",
        "ANYAGLISTA"
      ],
      "MASSPROP": [
        "FIZJELL"
      ],
      "ZOOM": [
        "ZOOM",
        "Z"
      ],
      "PAN": [
        "TOL"
      ],
      "-PAN": [
        "-TOL",
        "-T"
      ],
      "ERASE": [
        "RADÍR",
        "R",
        "DELETE"
      ],
      "U": [
        "T"
      ],
      "UNDO": [
        "VISSZA"
      ],
      "REDO": [
        "ELŐRE"
      ],
      "MREDO": [
        "TELŐRE"
      ],
      "SNAP": [
        "RASZTER",
        "RA"
      ],
      "-OSNAP": [
        "-TRASZTER",
        "-TR"
      ],
      "FROM": [
        "PONTTÓL"
      ],
      "NEW": [
        "ÚJ"
      ],
      "QNEW": [
        "GYÚJ"
      ],
      "QSAVE": [
        "GYMENT"
      ],
      "SAVEAS": [
        "MENTMINT",
        "URLMENT"
      ],
      "SAVE": [
        "ELMENT"
      ],
      "OPEN": [
        "MEGNYIT",
        "MNY",
        "URLMEGNYIT"
      ],
      "DXFIN": [
        "DXFBE"
      ],
      "DXFOUT": [
        "DXFKI"
      ],
      "PASTECLIP": [
        "VGBEILL"
      ],
      "DIMSTYLE": [
        "MÉRETSTÍLUS",
        "D",
        "MSTIL",
        "MST",
        "DPMÉRET"
      ],
      "-DIMSTYLE": [
        "-MÉRETSTÍLUS"
      ],
      "STYLE": [
        "STÍLUS",
        "ST",
        "DPSTÍLUS"
      ],
      "BLOCKSPALETTE": [
        "BLOKKPALETTA"
      ],
      "PURGE": [
        "TISZTÍT",
        "TT"
      ],
      "-PURGE": [
        "-TISZTÍT",
        "-TT"
      ],
      "LAYER": [
        "FÓLIA",
        "FO",
        "DPFMÓD"
      ],
      "LAYERCLOSE": [
        "FÓLIABEZÁR"
      ],
      "PROPERTIES": [
        "TULAJDONSÁGOK",
        "TUL",
        "TVA",
        "MD"
      ],
      "PROPERTIESCLOSE": [
        "TULAJDONSÁGOKBEZÁR",
        "TBZ"
      ],
      "UCS": [
        "FKR",
        "DPFKR"
      ],
      "UCSICON": [
        "FKRIKON"
      ],
      "FILL": [
        "KITÖLT"
      ],
      "PLAN": [
        "NNÉZET"
      ],
      "ELEV": [
        "SZINT"
      ],
      "VPOINT": [
        "NÉZŐPONT",
        "DPNÉZŐPONT",
        "NP"
      ],
      "-VPOINT": [
        "-NÉZŐPONT"
      ],
      "VIEW": [
        "NÉZET",
        "N",
        "DPNÉZET"
      ],
      "-VIEW": [
        "-NÉZET",
        "-N"
      ],
      "3DORBIT": [
        "3DKERINGÉS",
        "3DK",
        "3DO",
        "KERING"
      ],
      "NAVVCUBE": [
        "NAVVCUBE",
        "CUBE"
      ],
      "VSCURRENT": [
        "LSAKTUÁLIS",
        "LSA"
      ],
      "REGEN": [
        "REGEN",
        "RE"
      ],
      "REGENALL": [
        "MINDREG",
        "RM"
      ],
      "UNITS": [
        "MÉRTEGYS",
        "MES",
        "DPMÉRTEGYS"
      ],
      "LTSCALE": [
        "VTLÉPTÉK",
        "VTL"
      ],
      "AUPREC": [
        "AUPREC"
      ],
      "SETVAR": [
        "VÁLTOZÓK",
        "VAL"
      ],
      "CLEANSCREENON": [
        "TISZTAKÉPERNYŐBE"
      ],
      "CLEANSCREENOFF": [
        "TISZTAKÉPERNYŐKI"
      ],
      "RIBBON": [
        "SZALAG"
      ],
      "RIBBONCLOSE": [
        "SZALAGBEZÁR"
      ],
      "COLOR": [
        "SZÍN",
        "S",
        "SZIN",
        "DPSZÍN"
      ],
      "-COLOR": [
        "-SZÍN"
      ],
      "LINETYPE": [
        "VTÍPUS",
        "VT",
        "DPVTÍPUS"
      ],
      "-LINETYPE": [
        "-VTÍPUS",
        "-VT"
      ],
      "-LAYER": [
        "-FÓLIA",
        "-FO"
      ],
      "LWEIGHT": [
        "VVAST",
        "VONALVASTAGSÁG",
        "VV"
      ],
      "-LWEIGHT": [
        "-VVAST"
      ],
      "BOX": [
        "TTEST"
      ],
      "WEDGE": [
        "ÉK",
        "EK"
      ],
      "PYRAMID": [
        "GÚLA",
        "GÚ"
      ],
      "CYLINDER": [
        "HENGER",
        "HEN"
      ],
      "CONE": [
        "KÚP"
      ],
      "SPHERE": [
        "GÖMB"
      ],
      "TORUS": [
        "TÓRUSZ",
        "TOR"
      ],
      "REGION": [
        "LEMEZ",
        "LEM"
      ],
      "UNION": [
        "EGYESÍT",
        "EG",
        "EGY"
      ],
      "SUBTRACT": [
        "KIVON",
        "KV"
      ],
      "INTERSECT": [
        "KÖZÖSRÉSZ",
        "KO"
      ],
      "EXTRUDE": [
        "KIHÚZ",
        "KH"
      ],
      "REVOLVE": [
        "MEGFORGAT",
        "MFR"
      ],
      "LOFT": [
        "PÁSZTÁZ"
      ],
      "SWEEP": [
        "SÖPÖR"
      ],
      "PRESSPULL": [
        "TOLHÚZ"
      ],
      "SLICE": [
        "SZEL",
        "SL"
      ],
      "SECTION": [
        "KMETSZET",
        "KM"
      ],
      "FILLETEDGE": [
        "ÉLLEKEREKÍT"
      ],
      "CHAMFEREDGE": [
        "ÉLLETÖR"
      ],
      "SOLIDEDIT": [
        "SZTESTSZERKESZT"
      ],
      "POINT": [
        "PONT",
        "PO"
      ],
      "DIVIDE": [
        "FELOSZT",
        "FE"
      ],
      "MEASURE": [
        "BEOSZTÁS",
        "BEO"
      ],
      "PTYPE": [
        "PTÍPUS",
        "DPPTÍPUS"
      ],
      "SOLID": [
        "TÖMÖR",
        "TO"
      ],
      "LEADER": [
        "MUTATÓ",
        "MUT"
      ],
      "MLEADER": [
        "TMUTATÓ"
      ],
      "WIPEOUT": [
        "KITAKAR"
      ]
    },
    "keywords": {
      "3DROTATE": {
        "Copy": "Másol",
        "Reference": "Referencia",
        "Points": "Pontok"
      },
      "3DMOVE": {
        "Displacement": "Elmozdulás",
        "Base point": "Bázispont",
        "Copy": "Másol",
        "Undo": "Vissza",
        "eXit": "Kilépés"
      },
      "XLINE": {
        "Hor": "Vízsz",
        "Ver": "Függ",
        "Ang": "sZög",
        "Bisect": "feLező",
        "Offset": "Eltolás",
        "Reference": "Referencia",
        "Through": "Kijelölt",
        "Thru": "Kijel"
      },
      "-OSNAP": {
        "ENDpoint": "VÉGpont",
        "MIDpoint": "FELezőpont",
        "CENter": "KÖZéppont",
        "NODe": "PONt",
        "QUAdrant": "KÖRnegyed",
        "INTersection": "METszéspont",
        "EXTension": "MEGhosszabbítás",
        "INSertion": "ILLesztés",
        "PERpendicular": "MERőleges",
        "TANgent": "ÉRIntő",
        "NEArest": "SZOmszédos",
        "APParent": "LÁTszmet",
        "PARallel": "PÁRhuzamos",
        "NONe": "SEMmi",
        "OFF": "KI"
      },
      "LINE": {
        "Close": "Bezár",
        "Undo": "Vissza"
      },
      "3DFACE": {
        "Invisible": "Láthatatlan"
      },
      "3DPOLY": {
        "Close": "Bezárás",
        "Undo": "Vissza"
      },
      "PLINE": {
        "Arc": "Ív",
        "Line": "voNal",
        "Close": "Bezárás",
        "Halfwidth": "Félszélesség",
        "Undo": "Vissza",
        "Width": "széLesség",
        "Angle": "SZög",
        "Center": "Középpont",
        "Direction": "Irány",
        "Radius": "SUgár",
        "Second pt": "Második",
        "Length": "Hossz"
      },
      "ARC": {
        "Center": "Kö"
      },
      "MOVE": {
        "Displacement": "Elmozdulás"
      },
      "COPY": {
        "Displacement": "Elmozdulás",
        "Exit": "Kilépés",
        "Undo": "VIssza"
      },
      "STRETCH": {
        "Displacement": "Elmozdulás"
      },
      "ARCSCE": {
        "Center": "Kö"
      },
      "CIRCLE": {
        "3P": "3P",
        "2P": "2P",
        "Ttr": "Éés",
        "Diameter": "Átmérő"
      },
      "CIRCLED": {
        "3P": "3P",
        "2P": "2P",
        "Ttr": "Éés"
      },
      "FILL": {
        "0": "0",
        "1": "1",
        "ON": "BE",
        "OFF": "KI"
      },
      "ELLIPSE": {
        "Arc": "Ív",
        "Center": "Középpont",
        "Centre": "Központ",
        "Rotation": "Forgatás",
        "Included angle": "KÖzépponti",
        "Parameter": "Paraméter",
        "Angle": "Szög"
      },
      "ELLIPSEC": {
        "Arc": "Ív",
        "Center": "Középpont",
        "Centre": "Központ",
        "Rotation": "Forgatás",
        "Included angle": "KÖzépponti",
        "Parameter": "Paraméter",
        "Angle": "Szög"
      },
      "ELLIPSEARC": {
        "Arc": "Ív",
        "Center": "Középpont",
        "Centre": "Központ",
        "Rotation": "Forgatás",
        "Included angle": "KÖzépponti",
        "Parameter": "Paraméter",
        "Angle": "Szög"
      },
      "SPLINE": {
        "Method": "móDszer",
        "Knots": "cSomópontok",
        "Degree": "Fok",
        "Fit": "Illesztés",
        "CV": "VCS",
        "Chord": "Húr",
        "Square root": "Négyzetgyök",
        "Uniform": "Egyenletes",
        "start Tangency": "Indítása",
        "end Tangency": "Befejező",
        "Undo": "Vissza",
        "Close": "beZárás",
        "Object": "Objektum"
      },
      "SPLINEDIT": {
        "Close": "Bezárás",
        "Open": "Megnyitás",
        "Join": "EGyesít",
        "Fit data": "Illesztés",
        "Data": "Adatok",
        "Edit vertex": "SZerkeszt",
        "convert to Polyline": "vonaLLánccá",
        "Reverse": "megFOrdít",
        "R": "R",
        "Undo": "Vissza",
        "eXit": "Kilépés",
        "X": "X",
        "Toggle": "VÁltás",
        "Add": "Hozzáadás",
        "Delete": "Törlés",
        "Move": "Mozgatás",
        "Purge": "TIsztít",
        "Tangents": "Érintők",
        "Elevate order": "Növelés",
        "Order": "Rend",
        "Weight": "Súly",
        "Next": "köVetkező",
        "Previous": "Előző",
        "Select point": "Pont",
        "Point": "Kijelölése",
        "System default": "Rendszer",
        "Default": "Alapérték",
        "After": "Hátra",
        "Before": "Előre"
      },
      "PEDIT": {
        "Smooth surface": "Simuló",
        "Desmooth": "éRDesít",
        "Mclose": "Mzár",
        "Mopen": "Mnyit",
        "Nclose": "Nzár",
        "Nopen": "Nnyit",
        "Left": "Bal",
        "Right": "Jobb",
        "Up": "Fel",
        "Down": "Le",
        "Close": "Bezárás",
        "Open": "Megnyitás",
        "Join": "Egyesít",
        "Width": "széLesség",
        "Edit vertex": "SZerkeszt",
        "Ltype gen": "VTípus",
        "Reverse": "megFOrdít",
        "Undo": "VIssza",
        "eXit": "Kilépés",
        "X": "X",
        "Multiple": "Több",
        "Yes": "Igen",
        "No": "Nem",
        "Jointype": "Egyesítés",
        "Extend": "Kiterjesztés",
        "Add": "Hozzáadás",
        "Both": "Mindkettő",
        "ON": "Be",
        "OFF": "Ki",
        "Next": "köVetkező",
        "Previous": "Előző",
        "Break": "MEgtör",
        "Insert": "Beszúr",
        "Move": "MOzgat",
        "Regen": "Regen",
        "Straighten": "egYenesít",
        "Tangent": "Érintő",
        "Go": "Rajta",
        "Fit": "Görbe",
        "Spline": "Spline",
        "Spline curve": "SPline-görbe",
        "Decurve": "Kisimít",
        "Defit": "LEVálaszt"
      },
      "BOX": {
        "Center": "Középpont",
        "Cube": "Kocka",
        "Length": "Hossz",
        "2Point": "2Pont"
      },
      "WEDGE": {
        "Center": "Középpont",
        "Cube": "Kocka",
        "Length": "Hossz",
        "2Point": "2Pont"
      },
      "PYRAMID": {
        "Edge": "Él",
        "Sides": "Oldalak",
        "Inscribed": "Beleírt",
        "Circumscribed": "Körülírt",
        "2Point": "2Pont",
        "Axis": "Tengely",
        "Top": "Felső"
      },
      "CYLINDER": {
        "3P": "3P",
        "2P": "2P",
        "Ttr": "Éés",
        "Elliptical": "Elliptikus",
        "Diameter": "Átmérő",
        "Center": "Középpont",
        "2Point": "2Pont",
        "Axis": "Tengely"
      },
      "CONE": {
        "3P": "3P",
        "2P": "2P",
        "Ttr": "Éés",
        "Elliptical": "Elliptikus",
        "Diameter": "Átmérő",
        "Center": "Középpont",
        "2Point": "2Pont",
        "Axis": "Tengely",
        "Top": "Felső"
      },
      "SPHERE": {
        "3P": "3P",
        "2P": "2P",
        "Ttr": "Éés",
        "Diameter": "Átmérő"
      },
      "TORUS": {
        "3P": "3P",
        "2P": "2P",
        "Ttr": "Éés",
        "Diameter": "Átmérő",
        "2Point": "2Pont"
      },
      "MASSPROP": {
        "Yes": "Igen",
        "No": "Nem"
      },
      "RECTANG": {
        "Chamfer": "leTör",
        "Elevation": "SZInt",
        "Fillet": "leKerekít",
        "Thickness": "Vastagság",
        "Area": "Terület",
        "Dimensions": "Méretek",
        "Rotation": "Forgatás",
        "Length": "Hossz",
        "Width": "sZélesség",
        "Pick": "kijeLölése"
      },
      "POLYGON": {
        "Edge": "Él",
        "Inscribed": "Beleírt",
        "Circumscribed": "Kör"
      },
      "HATCH": {
        "Properties": "Tulajdonságok",
        "Select objects": "kiJelölése",
        "?": "?",
        "Solid": "Tömör",
        "Undo": "Vissza",
        "Pick internal point": "kiJelölés"
      },
      "-HATCHEDIT": {
        "DIsassociate": "megSZüntetése",
        "Properties": "Tulajdonságok",
        "CAncel": "MÉgse",
        "?": "?",
        "Solid": "Tömör"
      },
      "INSERT": {
        "?": "?",
        "Scale": "Lépték",
        "Rotate": "Forgat"
      },
      "MINSERT": {
        "?": "?",
        "Scale": "Lépték",
        "Rotate": "Forgat"
      },
      "BLOCK": {
        "?": "?",
        "Yes": "Igen",
        "No": "Nem"
      },
      "ATTDEF": {
        "Invisible": "Láthatatlan",
        "Constant": "Konstans",
        "Verify": "Ellenőrző",
        "Preset": "Beállító",
        "Lock position": "Rögzítése",
        "Justify": "Igazít",
        "Style": "Stílus",
        "Left": "Bal",
        "Center": "Felező",
        "Right": "Jobb",
        "Middle": "Közép",
        "TL": "FBal",
        "TC": "FFelező",
        "TR": "FJobb",
        "ML": "KBal",
        "MC": "KFelező",
        "MR": "KJobb",
        "BL": "ABal",
        "BC": "AFelező",
        "BR": "AJobb",
        "?": "?"
      },
      "ATTDISP": {
        "OFF": "Ki",
        "Normal": "Normál",
        "ON": "Be"
      },
      "PURGE": {
        "Blocks": "Blokk",
        "LTypes": "VTípus",
        "Yes": "Igen",
        "No": "Nem"
      },
      "SNAP": {
        "ON": "BE",
        "OFF": "KI",
        "Aspect": "Arány"
      },
      "TEXT": {
        "Justify": "Igazít",
        "Style": "Stílus",
        "?": "?",
        "Left": "Bal",
        "Center": "Felező",
        "Right": "Jobb",
        "Middle": "Közép",
        "TL": "FBal",
        "TC": "FFelező",
        "TR": "FJobb",
        "ML": "KBal",
        "MC": "KFelező",
        "MR": "KJobb",
        "BL": "ABal",
        "BC": "AFelező",
        "BR": "AJobb"
      },
      "MTEXT": {
        "Height": "Magasság",
        "Justify": "Igazítás",
        "Line spacing": "sorKöz",
        "Rotation": "sZög",
        "Style": "Stílus",
        "?": "?",
        "Width": "széLesség",
        "TL": "FB",
        "TC": "FF",
        "TR": "FJ",
        "ML": "KB",
        "MC": "KF",
        "MR": "KJ",
        "BL": "AB",
        "BC": "AF",
        "BR": "AJ",
        "At least": "Legalább",
        "Exactly": "Pontosan"
      },
      "TEXTEDIT": {
        "Undo": "Vissza",
        "Mode": "Mód",
        "Single": "Egyszeres",
        "Multiple": "Többszörös"
      },
      "DIMLINEAR": {
        "Text": "sZöveg",
        "Angle": "Dőlésszög",
        "Horizontal": "Vízszintes",
        "Vertical": "FÜggőleges",
        "Rotated": "FOrgat"
      },
      "DIMALIGNED": {
        "Text": "Szöveg",
        "Angle": "Dőlésszög"
      },
      "DIMHORIZONTAL": {
        "Text": "sZöveg",
        "Angle": "Dőlésszög"
      },
      "DIMVERTICAL": {
        "Text": "sZöveg",
        "Angle": "Dőlésszög"
      },
      "DIMROTATED": {
        "Text": "sZöveg",
        "Angle": "Dőlésszög"
      },
      "DIMRADIUS": {
        "Text": "sZöveg",
        "Angle": "Dőlésszög"
      },
      "DIMDIAMETER": {
        "Text": "sZöveg",
        "Angle": "Dőlésszög"
      },
      "DIMANGULAR": {
        "Text": "SZöveg",
        "Angle": "Dőlésszög"
      },
      "DIMBASELINE": {
        "Undo": "Vissza",
        "Select": "Kijelöl"
      },
      "DIMCONTINUE": {
        "Undo": "Vissza",
        "Select": "Kijelöl"
      },
      "DIMSPACE": {
        "Auto": "Auto"
      },
      "-DIMSTYLE": {
        "Save": "Mentés",
        "Restore": "VIsszaállítás",
        "STatus": "Állapot",
        "Variables": "váLtozók",
        "Apply": "Alkalmaz",
        "?": "?",
        "Yes": "Igen",
        "No": "Nem"
      },
      "OFFSET": {
        "Through": "Kijelölt",
        "Thru": "Kijel",
        "Erase": "Töröl",
        "Layer": "Fólia",
        "Yes": "Igen",
        "No": "Nem",
        "Current": "Aktuális",
        "Source": "Forrásobjektum",
        "Exit": "Kilépés",
        "Multiple": "Többször",
        "Undo": "VIssza"
      },
      "ROTATE": {
        "Copy": "Másol",
        "Reference": "Referencia",
        "Points": "Pontok"
      },
      "SCALE": {
        "Copy": "Másol",
        "Reference": "Referencia",
        "Points": "Pontok"
      },
      "MIRROR": {
        "Yes": "Igen",
        "No": "Nem"
      },
      "JOIN": {
        "Yes": "Igen",
        "No": "Nem",
        "cLose": "Zár"
      },
      "ARRAY": {
        "Rectangular": "Négyszögletes",
        "PAth": "Útvonal",
        "POlar": "Poláris"
      },
      "ARRAYRECT": {
        "ASsociative": "Asszociatív",
        "COUnt": "Darabszám",
        "Spacing": "OSZTásköz",
        "COLumns": "OSZLopok",
        "Rows": "SOrok",
        "Levels": "SZintek",
        "Total": "Összesen",
        "eXit": "KIlépés",
        "Unit cell": "Egységcella",
        "Yes": "Igen",
        "No": "Nem"
      },
      "ARRAYPOLAR": {
        "ASsociative": "Asszociatív",
        "Items": "Elem",
        "Angle between": "SZög",
        "Fill angle": "kItöltése",
        "ROWs": "SOr",
        "ROTate items": "Forgat",
        "eXit": "KIlépés",
        "Yes": "Igen",
        "No": "Nem"
      },
      "ARRAYPATH": {
        "ASsociative": "Asszociatív",
        "Method": "Módszer",
        "Items": "Elem",
        "Align items": "Illesztése",
        "eXit": "KIlépés",
        "Divide": "Felosztás",
        "Measure": "Beosztás",
        "Fill entire path": "kItöltése",
        "Yes": "Igen",
        "No": "Nem"
      },
      "TRIM": {
        "Undo": "VIssza",
        "Fence": "Felfűz",
        "Crossing": "Metsző",
        "eRase": "Töröl",
        "cuTting": "váGóélek",
        "mOde": "móD",
        "Quick": "Gyors",
        "Standard": "Szabványos",
        "Edge": "éL",
        "Extend": "Hosszabbít",
        "No extend": "Nemhosszabbít",
        "Noextend": "Nemhosszabbít"
      },
      "EXTEND": {
        "Undo": "VIssza",
        "Fence": "Felfűz",
        "Crossing": "Metsző",
        "Boundary": "Határvonal",
        "mOde": "móD",
        "Quick": "Gyors",
        "Standard": "Szabványos",
        "Edge": "éL",
        "Extend": "Hosszabbít",
        "No extend": "Nemhosszabbít",
        "Noextend": "Nemhosszabbít"
      },
      "FILLET": {
        "Undo": "VIssza",
        "Polyline": "Vonallánc",
        "Radius": "Sugár",
        "Multiple": "töBbszörös",
        "Trim": "metsZése"
      },
      "CHAMFER": {
        "Undo": "VIssza",
        "Polyline": "Vonallánc",
        "Distance": "Távolság",
        "Multiple": "töBbszörös"
      },
      "BREAK": {
        "First point": "Első"
      },
      "DIST": {
        "Multiple": "Több",
        "Close": "Bezárás",
        "Length": "Hossz",
        "Undo": "Vissza",
        "Total": "Teljes",
        "Arc": "Ív",
        "Line": "VOnal",
        "Angle": "SZög",
        "Center": "Középpont",
        "Direction": "Irány",
        "Radius": "SUgár",
        "Second pt": "Második"
      },
      "AREA": {
        "Object": "Objektum",
        "Add": "Hozzáadása",
        "Subtract": "kiVonása",
        "Undo": "Vissza",
        "Total": "Teljes",
        "Entity": "Rajzelem",
        "eXit": "Kilépés"
      },
      "ZOOM": {
        "All": "Mind",
        "Extents": "Terjedelem",
        "Previous": "Előző",
        "Scale": "aRány",
        "Window": "Ablak",
        "Object": "Objektum"
      },
      "UCS": {
        "Yflip": "Yfordít",
        "Xflip": "Xfordít",
        "Next": "Következő",
        "NAmed": "NEve",
        "OBject": "OBjektum",
        "Previous": "eLŐző",
        "View": "Nézet",
        "World": "viLÁg",
        "X": "X",
        "Y": "Y",
        "Z": "Z",
        "ZAxis": "ZTeng",
        "Object": "Objektum",
        "Restore": "Visszaállít",
        "Save": "Ment",
        "Delete": "tÖröl",
        "?": "?",
        "Yes": "Igen",
        "No": "Nem",
        "Origin": "Origó",
        "Face": "laP",
        "3point": "3pont",
        "Entity": "Rajzelem",
        "Move": "átHElyez",
        "orthoGraphic": "ortoGrafikus",
        "New": "Új",
        "Top": "Felül",
        "Bottom": "Alul",
        "Front": "Elöl",
        "BAck": "HÁtul",
        "Left": "Bal",
        "Right": "Jobb",
        "Zdepth": "Zmélység"
      },
      "UNDO": {
        "BEgin": "Kezdet",
        "End": "Vége",
        "Mark": "Jel",
        "Back": "Hátra",
        "Group": "Csoport",
        "Yes": "Igen",
        "No": "Nem",
        "Auto": "Auto",
        "Control": "VEzérlés",
        "All": "Mind",
        "None": "Semmi",
        "One": "Egy",
        "Combine": "eGyesít",
        "Layer": "fóLia",
        "ON": "Be",
        "OFF": "Ki"
      },
      "MREDO": {
        "All": "Mind",
        "Last": "Utolsó"
      },
      "UCSICON": {
        "ON": "Be",
        "OFF": "Ki",
        "Noorigin": "Nincs",
        "ORigin": "Origó"
      },
      "PLAN": {
        "Current ucs": "Aktuális",
        "Ucs": "Fkr",
        "World": "vilÁg",
        "?": "?"
      },
      "VPOINT": {
        "Rotate": "Forgat"
      },
      "VIEW": {
        "?": "?",
        "Delete": "Töröl",
        "Orthographic": "Ortografikus",
        "Restore": "Visszaállít",
        "Save": "elMent",
        "sEttings": "Beállítások",
        "Window": "ABlak",
        "Categorize": "Kategória",
        "lAyer": "fóliaállaPot",
        "Ucs": "Fkr",
        "Top": "fElül",
        "Bottom": "ALul",
        "Front": "eLöl",
        "BAck": "Hátul",
        "Left": "Bal",
        "Right": "Jobb",
        "SWiso": "DNyizo",
        "SEiso": "DKizo",
        "NEiso": "ÉKizo",
        "NWiso": "ÉNyizo",
        "Yes": "Igen",
        "No": "Nem"
      },
      "NAVVCUBE": {
        "ON": "BE",
        "OFF": "KI"
      },
      "VSCURRENT": {
        "2dwireframe": "2ddrótváz",
        "Hidden": "Takartvonalas",
        "Conceptual": "Látványtervi",
        "3DHIDDEN": "3D"
      },
      "SETVAR": {
        "?": "?",
        "ON": "BE",
        "OFF": "KI",
        "True": "Igaz",
        "False": "Hamis",
        "Yes": "Igen",
        "No": "Nem"
      },
      "CHPROP": {
        "Color": "SZín",
        "LAyer": "Fólia",
        "LType": "vonalTípus",
        "ltScale": "vtLépték",
        "LWeight": "vonalVastagság",
        "Thickness": "vastagsáG",
        "Truecolor": "Truecolor",
        "BYLAYER": "FÓlia",
        "RED": "VÖrös",
        "YELLOW": "Sárga",
        "GREEN": "Zöld",
        "CYAN": "VKék",
        "BLUE": "Kék",
        "MAGENTA": "BÍbor",
        "WHITE": "FEhér",
        "BYBLOCK": "BLokk",
        "?": "?"
      },
      "COLOR": {
        "Truecolor": "Truecolor",
        "BYLAYER": "FÓlia",
        "RED": "VÖrös",
        "YELLOW": "Sárga",
        "GREEN": "Zöld",
        "CYAN": "VKék",
        "BLUE": "Kék",
        "MAGENTA": "BÍbor",
        "WHITE": "FEhér",
        "BYBLOCK": "BLokk"
      },
      "LINETYPE": {
        "?": "?",
        "Load": "Tölt",
        "Set": "Beállít",
        "Yes": "Igen",
        "No": "Nem",
        "BYLAYER": "Fólia",
        "BYLayer": "Fólia"
      },
      "LWEIGHT": {
        "?": "?",
        "BYLAYER": "Fólia"
      },
      "-LAYER": {
        "?": "?",
        "Make": "KÉszít",
        "Set": "beÁllít",
        "New": "úJ",
        "Rename": "ÁTnevez",
        "ON": "BE",
        "OFF": "KI",
        "Color": "Szín",
        "Ltype": "VTípus",
        "LWeight": "VVastagság",
        "LOck": "ZÁrol",
        "Unlock": "FElold",
        "DELete": "TÖRöl",
        "Truecolor": "Truecolor",
        "RED": "VÖrös",
        "YELLOW": "Sárga",
        "GREEN": "Zöld",
        "CYAN": "VKék",
        "BLUE": "Kék",
        "MAGENTA": "BÍbor",
        "WHITE": "FEhér",
        "Yes": "Igen",
        "No": "Nem"
      },
      "EXTRUDE": {
        "MOde": "MÓd",
        "SOlid": "SZilárdtest",
        "SUrface": "Felület",
        "Direction": "Irány",
        "Path": "úTVonal",
        "Taper": "Szűkítési",
        "Expression": "KIfejezés",
        "Yes": "Igen",
        "No": "Nem"
      },
      "REVOLVE": {
        "MOde": "MÓd",
        "SOlid": "SZilárdtest",
        "SUrface": "Felület",
        "Object": "Objektum",
        "X": "X",
        "Y": "Y",
        "Z": "Z",
        "STart": "KEzdőszög",
        "Reverse": "megFOrdít",
        "EXpression": "KIfejezés",
        "Yes": "Igen",
        "No": "Nem"
      },
      "SWEEP": {
        "MOde": "MÓd",
        "SOlid": "SZilárdtest",
        "SUrface": "Felület",
        "Alignment": "Illesztés",
        "Base": "Bázispont",
        "Scale": "Lépték",
        "Twist": "cSavarás",
        "Yes": "Igen",
        "No": "Nem",
        "Reference": "Hivatkozás",
        "Expression": "KIfejezés",
        "Bank": "Dőlés",
        "EXpression": "KIfejezés"
      },
      "LOFT": {
        "POint": "POnt",
        "Join": "EGyesít",
        "MOde": "MÓd",
        "SOlid": "SZilárdtest",
        "SUrface": "Felület",
        "Guides": "Vezetők",
        "Path": "úTVonal",
        "Cross": "Keresztmetszetek",
        "Settings": "Beállítások",
        "COntinuity": "FOlytonosság",
        "Bulge": "kITüremkedés",
        "G0": "G0",
        "G1": "G1"
      },
      "PRESSPULL": {
        "Multiple": "Több"
      },
      "SLICE": {
        "Object": "Objektum",
        "Surface": "Felület",
        "Zaxis": "ZTeng",
        "View": "Nézet",
        "XY": "XY",
        "YZ": "YZ",
        "ZX": "ZX",
        "3points": "3pont",
        "Both": "miNdkét"
      },
      "SECTION": {
        "Object": "Objektum",
        "Zaxis": "ZTeng",
        "View": "Nézet",
        "XY": "XY",
        "YZ": "YZ",
        "ZX": "ZX",
        "3points": "3pont"
      },
      "FILLETEDGE": {
        "Chain": "Lánc",
        "Loop": "Hurok",
        "Radius": "Sugár",
        "Edge": "Él",
        "Expression": "KIfejezés",
        "Accept": "Elfogadás",
        "Next": "Következő",
        "eXit": "Kilépés"
      },
      "CHAMFEREDGE": {
        "Loop": "Hurok",
        "Distance": "TÁvolság",
        "Edge": "éL",
        "Expression": "KIfejezés",
        "Accept": "Elfogadás",
        "Next": "Következő"
      },
      "SOLIDEDIT": {
        "Face": "Lap",
        "Edge": "Él",
        "Body": "Test",
        "Undo": "Vissza",
        "eXit": "kiLépés",
        "Extrude": "Kihúz",
        "Move": "Mozgat",
        "Rotate": "Forgat",
        "Offset": "Eltol",
        "Taper": "sZűkít",
        "Delete": "Töröl",
        "Copy": "másOl",
        "coLor": "szíN",
        "mAterial": "Anyag",
        "Remove": "Eltávolít",
        "Add": "Hozzáad",
        "ALL": "MIND",
        "Crossing": "Metsző",
        "Fence": "Felfűz",
        "CPolygon": "MPoligon",
        "Path": "Útvonal",
        "Axis": "Tengely",
        "View": "Nézet",
        "Xaxis": "Xtengely",
        "Yaxis": "Ytengely",
        "Zaxis": "Ztengely",
        "2points": "2pont",
        "Reference": "Referencia"
      },
      "DIVIDE": {
        "Block": "Blokk",
        "Yes": "Igen",
        "No": "Nem"
      },
      "MEASURE": {
        "Block": "Blokk",
        "Yes": "Igen",
        "No": "Nem"
      },
      "LEADER": {
        "Annotation": "Feliratozás",
        "Format": "fOrmátum",
        "Undo": "Vissza",
        "Spline": "Spline",
        "STraight": "Egyenes",
        "Arrow": "NYíl",
        "None": "Nincs",
        "Exit": "Kilépés",
        "Copy": "Másol",
        "Mtext": "Bszöveg"
      },
      "MLEADER": {
        "Text": "Előre",
        "Landing": "Mutatóvége",
        "Content": "tArtalom",
        "Options": "Beállítások",
        "arrowHead": "NYílfeje",
        "Mtext": "bSZöveg",
        "End": "Vége",
        "Leader": "Mutató",
        "lAnding": "vízSZintes",
        "Maxpoints": "MAxpont",
        "First": "Első",
        "Second": "MÁsodik",
        "eXit": "Kilépési",
        "Straight": "Egyenes",
        "sPline": "sPline",
        "None": "Nincs",
        "Yes": "Igen",
        "No": "Nem",
        "Block": "Blokk"
      },
      "WIPEOUT": {
        "Frames": "Keretek",
        "Polyline": "Vonallánc",
        "Undo": "Vissza",
        "Close": "Bezár",
        "ON": "BE",
        "OFF": "KI",
        "Display": "Megjelenítés",
        "Yes": "Igen",
        "No": "Nem"
      }
    },
    "promptKeywords": {
      "mleaderTextCornerOr": {
        "Text": "Előre",
        "arrowHead": "NYílfeje",
        "Landing": "Mutatóvége",
        "Options": "Beállítások"
      },
      "mleaderTextCornerOrTyped": {
        "arrowHead": "NYílfeje",
        "Landing": "Mutatóvége",
        "Options": "Beállítások"
      },
      "mleaderBlockInsertionOr": {
        "arrowHead": "NYílfeje",
        "Landing": "Mutatóvége",
        "Options": "Beállítások"
      },
      "mleaderOption": {
        "Content": "tArtalom"
      },
      "mleaderContentType": {
        "Mtext": "BSzöveg",
        "None": "Nincs"
      },
      "loftOption": {
        "MOde": "MÓd"
      },
      "extrudePathOr": {
        "Taper": "sZűkítési"
      },
      "loftGuideProfiles": {
        "Join": "Egyesítés"
      },
      "selectObjectsOrPickInternalPoint": {
        "Pick internal point": "kiJelölés",
        "Undo": "Vissza"
      },
      "pickInternalPointOr": {
        "Select objects": "Kiválasztása",
        "Undo": "Vissza"
      },
      "peditMeshOption": {
        "eXit": "KIlépés",
        "X": "X",
        "Undo": "VIssza"
      },
      "peditMeshVertexOption": {
        "Regen": "Regen",
        "Previous": "Előző",
        "Move": "Mozgat",
        "eXit": "Kilépés"
      },
      "selectObjects": {
        "Window": "Ablak",
        "Last": "Utolsó",
        "Crossing": "Metsző",
        "BOX": "DOBOZ",
        "ALL": "MIND",
        "Fence": "Felfűz",
        "WPolygon": "APoligon",
        "CPolygon": "MPoligon",
        "Add": "Hozzáad",
        "Remove": "Kivesz",
        "Previous": "Előző",
        "Undo": "Vissza",
        "AUto": "AUto",
        "SIngle": "eGyszerű",
        "SUbobject": "ALobjektum",
        "Object": "Objektum"
      },
      "specifyNextFencePointOr": {
        "Undo": "Vissza"
      },
      "viewOrthographic": {
        "Top": "Felül",
        "Left": "Bal",
        "Right": "Jobb"
      },
      "ucsNewUcs": {
        "ZAxis": "ZTeng"
      },
      "ucsOrthographic": {
        "Top": "Felül",
        "Front": "Elöl",
        "BAck": "Hátul",
        "Left": "Bal",
        "Right": "Jobb",
        "Bottom": "Alul"
      },
      "specifyNextPointOrClose": {
        "Undo": "Vissza"
      },
      "specifyEndpointOfLineOr": {
        "Undo": "Vissza"
      },
      "select2dPolylineOr": {
        "Radius": "Sugár"
      },
      "selectSecondObjectOrApplyCornerOr": {
        "Radius": "Sugár"
      },
      "specifyEndpointOfArcOr": {
        "Close": "Bezárás",
        "Arc": "Ív",
        "Undo": "Vissza",
        "Length": "Hossz"
      },
      "plineNextPointOr": {
        "Line": "voNal"
      },
      "specifyFirstCornerPointOr": {
        "Width": "széLesség"
      },
      "specifyAxisEndpointOfEllipticalArcOr": {
        "Centre": "Központ"
      },
      "splineditOptionClosed": {
        "convert to Polyline": "vOnallánc",
        "Edit vertex": "Szerkesztés",
        "Reverse": "megfoRdítás",
        "eXit": "Kilépés",
        "Open": "Megnyitás"
      },
      "peditOption": {
        "eXit": "KIlépés"
      },
      "peditMultipleOption": {
        "eXit": "KIlépés",
        "Width": "széLesség"
      },
      "peditOption3d": {
        "Join": "Egyesít",
        "eXit": "KIlépés"
      },
      "peditWalkOption": {
        "eXit": "Kilépés"
      },
      "enterFitDataOption": {
        "Add": "Hozzáad",
        "Open": "Nyit",
        "Move": "Mozgat",
        "X": "K",
        "Delete": "TÖröl",
        "Tangents": "Érintők"
      },
      "enterVertexEditingOption": {
        "X": "X",
        "Width": "SZélesség"
      },
      "specifyNewLocationOr": {
        "eXit": "KIlépés",
        "X": "I"
      },
      "enterNewWeightOr": {
        "eXit": "KIlépés",
        "X": "KI"
      },
      "selectSplineFitPolyline": {
        "Undo": "Vissza"
      },
      "selectOpenCurvesToJoinToSource": {
        "Undo": "Vissza"
      },
      "selectObjectsOr": {
        "mOde": "móD"
      },
      "selectEdgesOr": {
        "mOde": "móD"
      },
      "selectFacesOr": {
        "Undo": "Vissza"
      },
      "removeFacesOr": {
        "Undo": "Vissza"
      },
      "leaderFormatOption": {
        "None": "NIncs"
      }
    },
    "prompts": {
      "specifyAngleStartPointOrAngle": "Adja meg a szög kezdőpontját, vagy írja be a szög értékét",
      "pickRotationAxis": "Adjon meg egy elforgatási tengelyt",
      "specifyMovePointOr": "Mozgatási pont megadása vagy",
      "ucsFaceFlipAccept": "elfogadás",
      "ucsFaceAccept": "elfogad",
      "ucsFaceFlip": "Válasszon az opciók közül",
      "pickInternalPointOr": "Válasszon ki belső pontot, vagy",
      "selectObjectsOrPickInternalPoint": "Jelöljön ki objektumokat, vagy",
      "enterMeshSizeM": "Adja meg a háló méretét M irányban",
      "enterMeshSizeN": "Adja meg a háló méretét N irányban",
      "specifyMeshVertex": [
        "Adja meg a csomópont helyét (",
        [
          "m"
        ],
        ", ",
        [
          "n"
        ],
        ")"
      ],
      "peditMeshOption": "Válasszon az opciók közül",
      "peditMeshVertexOption": "Válasszon az opciók közül",
      "leftShort": "B",
      "rightShort": "J",
      "upShort": "F",
      "downShort": "L",
      "length": "Hossz",
      "width": "Szélesség",
      "angle": "Szög",
      "trackingOffset": "Offset",
      "center": "Középpont",
      "radius": "Sugár",
      "diameter": "Átmérő",
      "height": "Magasság",
      "firstPoint": "Első pont",
      "secondPoint": "Második pont",
      "thirdPoint": "Harmadik pont",
      "startPoint": "Kezdőpont",
      "centerPoint": "Középpont",
      "endPoint": "Végpont",
      "axisEndpoint": "Tengely végpontja",
      "otherAxisEndpoint": "Tengely másik végpontja",
      "endpointOfAxis": "Tengely végpontja",
      "distanceToOtherAxis": "Másik féltengely hossza",
      "rotationAroundMajorAxis": "Forgatás a főtengely körül",
      "startAngle": "Kezdő szög",
      "endAngle": "Végszög",
      "startParameter": "Kezdőparaméter",
      "endParameter": "Vég paraméter",
      "includedAngle": "Középponti szög",
      "splineStartTangent": "Adja meg a kezdő érintőt",
      "splineEndTangent": "Adja meg a záró érintőt",
      "splineDegree": "Adja meg a spline fokát",
      "firstCorner": "Első sarokpont",
      "otherCorner": "Másik sarokpont",
      "rectangleElevation": "Adja meg a téglalapok szintjét",
      "rectangleThickness": "Adja meg a téglalapok vastagságát",
      "rectangleFirstChamfer": "Adja meg a téglalapok első letörési távolságát",
      "rectangleSecondChamfer": "Adja meg a téglalapok második letörési távolságát",
      "rectangleFillet": "Adja meg a téglalapok lekerekítési sugarát",
      "rectangleLineWidth": "Adja meg a téglalapok vonalvastagságát",
      "rectangleArea": "Adja meg a téglalap területét az aktuális mértékegységben",
      "rectangleAreaBasis": "Téglalap méretek számításának alapja a",
      "rectangleLength": "Adja meg a téglalap hosszát",
      "rectangleWidth": "Adja meg a téglalap szélességét",
      "rectangleDimensionLength": "Adja meg a téglalapok hosszát",
      "rectangleDimensionWidth": "Adja meg a téglalapok szélességét",
      "rectangleRotation": "Adja meg az elforgatási szöget vagy",
      "numberOfSides": "Oldalak száma",
      "patternName": "Adja meg a minta nevét",
      "patternScale": "Adja meg a minta méretarányát",
      "patternAngle": "Adja meg a minta dőlésszögét",
      "patternScaleVaries": "Adja meg a minta méretarányát",
      "patternAngleVaries": "Adja meg a minta dőlésszögét",
      "selectHatchObjects": "Válasszon sraffozási objektumokat",
      "enterHatchOption": "Válasszon a sraffozási opciók közül",
      "enterHatchOptionSet": "Válasszon a sraffozási opciók közül",
      "hatchOptionSetDefault": "Tulajdonságok",
      "hatchPatternVaries": "változó",
      "hatchValueVaries": "változó",
      "blockName": "Adja meg a blokk nevét vagy",
      "blockExists": [
        "\"",
        [
          "name"
        ],
        "\" nevű blokk már létezik. Újradefiniálja?"
      ],
      "redefineIt": "Újradefiniálja?",
      "blocksToList": "Adja meg a listázni kívánt blokkok nevét",
      "purgeType": "Adja meg a tisztítani kívánt, használaton kívüli objektumok típusát",
      "purgeNames": "Adja meg a törölni kívánt neveket",
      "purgeVerify": "Ellenőrizni kíván minden törlésre kerülő nevet?",
      "massPropWriteFile": "Kívánja az elemzés eredményét fájlba írni?",
      "purgeBlock": [
        "A következő blokk tisztítása: \"",
        [
          "name"
        ],
        "\"?"
      ],
      "purgeLinetype": [
        "A következő vonaltípus tisztítása: \"",
        [
          "name"
        ],
        "\"?"
      ],
      "insertionBasePoint": "Adja meg a beszúrási bázispontot",
      "insertionPoint": "Adja meg a beszúrási pontot vagy",
      "specifyInsertionPoint": "Adja meg a beszúrási pontot",
      "insertScale": "Adja meg az XYZ tengelyek léptéktényezőjét",
      "insertRotation": "Adja meg az elforgatási szöget",
      "insertXScale": "Adja meg az X léptéktényezőt, az ellenkező sarokpontot vagy [Sarok/XYZ]",
      "insertYScale": "Adja meg az Y léptéktényezőt vagy",
      "minsertRows": "Adja meg a sorok számát (---)",
      "minsertColumns": "Adja meg az oszlopok számát (|||)",
      "minsertRowDistance": "Adja meg az egységcellát vagy a sorok közötti távolságot (---)",
      "minsertOppositeCorner": "Adja meg az ellenkező sarokpontot",
      "minsertColumnDistance": "Adja meg az oszlopok közötti távolságot (|||)",
      "attributeTag": "Adja meg az attribútumcímke nevét",
      "attributePrompt": "Adja meg az attribútumpromptot",
      "attributeDefault": "Adja meg az alapértelmezés szerinti attribútumértéket",
      "attributeValue": "Adja meg az attribútum értékét",
      "attributeValuePrompt": [
        [
          "prompt"
        ]
      ],
      "attdefModes": "Adja meg a módosítani kívánt opciót",
      "attdefDone": "kész",
      "definitionTag": "Címke",
      "definitionPrompt": "Prompt",
      "definitionDefault": "Alapérték",
      "textStartPoint": "Adja meg a szöveg kezdőpontját",
      "textHeight": "Adja meg a magasságot",
      "textRotation": "Adja meg a szöveg elforgatási szögét",
      "text": "Szöveg",
      "justify": "Sorkizárt",
      "styleName": "Stílus neve",
      "mtextFirstCorner": "Adja meg az első sarokpontot",
      "mtextOppositeCorner": "Adja meg az ellentétes sarokpontot",
      "mtextRotation": "Adja meg az elforgatási szöget",
      "mtextWidth": "Adja meg a szélességet",
      "mtextLineSpacing": "Adja meg a sorköz tényezőt vagy távolságát",
      "mtextLine": "Bszöveg",
      "firstExtensionOrigin": "Adja meg az első segédvonal kezdőpontját vagy <objektum kijelölése>",
      "secondExtensionOrigin": "Adja meg a második segédvonal kezdőpontját",
      "alignedSecondExtensionOrigin": "Adja meg a második segédvonal kezdőpontját",
      "dimensionLineLocation": "Adja meg a méretvonal helyét",
      "dimensionLineAngle": "Adja meg a méretvonal dőlésszögét",
      "dimensionText": "Adja meg a méretszöveget",
      "dimensionTextAngle": "Adja meg a méretszöveg szögét",
      "angleVertex": "Adja meg a szög kontrollpontját",
      "firstAngleEndpoint": "Adja meg a szög első végpontját",
      "secondAngleEndpoint": "Adja meg a szög második végpontját",
      "circleSecondAngleEndpoint": "Adja meg a szög második végpontját",
      "dimensionArcLocation": "Adja meg a méretív helyét,",
      "dimensionSpacing": "Adjon meg értéket,",
      "offsetDistance": "Párhuzamos távolság",
      "basePoint": "Bázispont",
      "fromOffset": "<Eltolás>",
      "pointFilterOf": "rajzelemnek...",
      "pointFilterNeed": [
        "(",
        [
          "axes"
        ],
        " megadása szükséges)"
      ],
      "distance": "Távolság",
      "rotationAngle": "Forgatás szöge",
      "referenceAngle": "Referenciaszög",
      "newAngle": "Új szög",
      "scaleFactor": "Léptéktényező",
      "referenceLength": "Referenciahossz",
      "newLength": "Új hossz",
      "mirrorFirstPoint": "Tükrözési vonal első pontja",
      "mirrorSecondPoint": "Tükrözési vonal második pontja",
      "columns": "Oszlopok",
      "rows": "Sorok",
      "columnSpacing": "Oszlopok közötti távolság",
      "rowSpacing": "Sorok közötti távolság",
      "levels": "Szintek",
      "levelSpacing": "Szintek közötti távolság",
      "items": "Elemek",
      "fillAngle": "Szög kitöltése",
      "spacing": "Sorköz",
      "filletRadius": "Lekerekítési sugár",
      "firstDistance": "Első letörési távolság",
      "secondDistance": "Második letörési távolság",
      "clipboardBasePoint": "Adja meg a bázispontot",
      "lengthen": "Hosszabbítás",
      "move": "Mozgatás",
      "bulge": "Kitüremkedés",
      "ucsOrigin": "Adja meg az FKR origóját vagy",
      "ucsXAxisPoint": "Adjon meg egy pontot az X tengelyen, vagy",
      "ucsXYPlanePoint": "Adjon meg egy pontot az XY síkon, vagy",
      "ucsRotationX": "Adja meg a forgatási szöget a(z) X tengely körül",
      "ucsRotationY": "Adja meg a forgatási szöget a(z) Y tengely körül",
      "ucsRotationZ": "Adja meg a forgatási szöget a(z) Z tengely körül",
      "ucsZAxisOrigin": "Adja meg az új origót vagy",
      "ucsZAxisPoint": "Jelöljön ki egy pontot a Z tengely pozitív részén",
      "ucsRestoreName": "Adja meg a visszaállítani kívánt FKR nevét vagy",
      "ucsSaveName": "Adja meg az aktuális FKR mentési nevét vagy",
      "ucsDeleteNames": "Adja meg a törölni kívánt FKR-ek nevét",
      "ucsListNames": "Adja meg a listázni kívánt FKR-ek nevét",
      "ucsAccept": "elfogad",
      "ucsNone": "semmi",
      "ucsReplace": [
        "\"",
        [
          "name"
        ],
        "\" nevű FKR már létezik. Felülírja?"
      ],
      "ucsAlignObject": "Válasszon objektumot az FKR igazításához",
      "ucsNewUcs": "Adja meg az új FKR origóját vagy",
      "ucsNewOrigin": "Adja meg az új origó koordinátáit",
      "ucsMoveOrigin": "Adja meg az új origót vagy",
      "ucsZdepth": "Adja meg a Zmélység értéket",
      "ucsOrthographic": "Válasszon az opciók közül",
      "ucs3XAxisPoint": "Jelöljön ki egy pontot az X tengely pozitív részén",
      "ucs3XYPlanePoint": "Jelöljön ki egy pontot az FKR XY síkjának pozitív Y részén",
      "ucsTop": "Felül",
      "ucsBottom": "Alul",
      "ucsFront": "Elöl",
      "ucsBack": "Hátul",
      "ucsLeft": "Bal",
      "ucsRight": "Jobb",
      "ucsSelectFace": "Válassza ki a szilárdtest egy lapját, egy felületet vagy hálót",
      "undoCount": "Adja meg a visszavonni kívánt műveletek számát vagy",
      "undoEverything": "Ez minden szerkesztést érvényteleníteni fog. Rendben?",
      "mredoCount": "Adja meg a műveletek számát vagy",
      "undoYes": "I",
      "undoControl": "Válasszon a VISSZA parancs opciói közül",
      "undoCombine": "Kombinálja a zoom és az eltolás műveletet?",
      "undoLayer": "Összevonja a fólia panelműveleteit?",
      "undoAuto": "Válassza ki a VISSZA parancs AUTO módjának beállítását",
      "undoOn": "Be",
      "undoOff": "Ki",
      "panBasePoint": "Adja meg a bázispontot vagy az elmozdulást",
      "planUcsName": "Adja meg az FKR nevét vagy",
      "planCurrent": "Aktuális",
      "zoomCornerOr": "Adja meg az ablak sarokpontját, a léptéktényezőt (nX vagy nXP) vagy",
      "zoomScaleFactor": "Adjon meg egy léptéktényezőt (nX vagy nXP)",
      "viewOption": "Válasszon az opciók közül",
      "viewOrthographic": "Válasszon az opciók közül",
      "viewListNames": "Adja meg a listázni kívánt nézetek nevét",
      "viewDeleteNames": "Adja meg a törölni kívánt nézetek nevét",
      "viewRestoreName": "Adja meg a visszaállítani kívánt nézet nevét",
      "viewSaveName": "Adja meg a menteni kívánt nézet nevét",
      "viewReplace": [
        "A(z) \"",
        [
          "name"
        ],
        "\" nézet már létezik. Felülírja?"
      ],
      "elevDefaultElevation": "Adja meg az új alapértelmezés szerinti szintet",
      "elevDefaultThickness": "Adja meg az új aktuális vastagságot",
      "ltscaleFactor": "Adja meg a vonaltípus új léptéktényezőjét",
      "enterNewValueFor": [
        "Adja meg ",
        [
          "name"
        ],
        " új értékét"
      ],
      "enterNewValueForOrNone": [
        "Adja meg ",
        [
          "name"
        ],
        " új értékét, vagy . ha semmi"
      ],
      "enterVariableName": "Adja meg a változó nevét vagy",
      "enterVariablesToList": "Adja meg a listázni kívánt változókat",
      "pressEnterToContinue": "A folytatáshoz nyomja meg az ENTER billentyűt",
      "osnapModes": "Adja meg a tárgyraszter módok listáját",
      "snapSpacingOr": "Adja meg a raszterkiosztást vagy",
      "snapAspect": "M",
      "snapHorizontalSpacing": "Adja meg a vízszintes kiosztást",
      "snapVerticalSpacing": "Adja meg a függőleges kiosztást",
      "defaultObjectColor": "Adja meg az alapértelmezés szerinti objektumszínt",
      "trueColor": "Vörös,Zöld,Kék",
      "linetypeName": "Adja meg a vonaltípus nevét vagy",
      "linetypeListNames": "Adja meg a listázni kívánt vonaltípusokat",
      "linetypeFileToList": "Adja meg a listázni kívánt vonaltípusfájl nevét",
      "linetypesToLoad": "Adja meg a betölteni kívánt vonaltípusok nevét",
      "layerNamesToList": "Adja meg listázni kívánt fóliák nevét",
      "layerToMake": "Adja meg az új fólia nevét (ez lesz az aktuális)",
      "layerToSet": "Adja meg az aktuálissá tenni kívánt fólia nevét vagy",
      "layerSelectObject": "válasszon objektumot",
      "newLayerNames": "Adja meg az új fólianevek listáját",
      "oldLayerName": "Adja meg a régi fólia nevet",
      "renamedLayerName": "Adja meg az új fólia nevet",
      "layersToTurnOn": "Adja meg a bekapcsolni kívánt  fóliák nevét",
      "layersToTurnOff": "Adja meg a kikapcsolni kívánt fóliák nevét vagy",
      "layersToLock": "Adja meg a zárolni kívánt fóliák nevét vagy",
      "layersToUnlock": "Adja meg a felszabadítani kívánt fóliák nevét vagy",
      "layerSelectObjects": "válasszon objektumokat",
      "currentLayerOff": [
        "A(z) \"",
        [
          "name"
        ],
        "\" fóliát (az aktuális fóliát) valóban ki kívánja kapcsolni?"
      ],
      "layerColor": "Új szín",
      "layersForColor": [
        "Adja meg a színezni kívánt fóliák nevét: ",
        [
          "color"
        ]
      ],
      "layerLinetype": "Adja meg a betöltött vonaltípus nevét vagy",
      "layersForLinetype": [
        "Adja meg a(z) \"",
        [
          "name"
        ],
        "\" vonaltípussal társítani kívánt fóliák nevét"
      ],
      "layerLineweight": "Adja meg a vonalvastagságot (0.0mm - 2.11mm)",
      "layersForLineweight": [
        "Adja meg azokat a fólianeveket, amelyekhez ezt a vonalvastagságot rendelni kívánja ",
        [
          "value"
        ],
        "mm"
      ],
      "layersToDelete": "Adja meg a törölni kívánt fóliá(ka)t",
      "currentLayerOffNo": "N",
      "linetypeFileToSearch": "Adja meg a keresni kívánt vonaltípusfájl nevét",
      "reloadLinetype": [
        "A(z) \"",
        [
          "name"
        ],
        "\" vonaltípus már be van töltve. Betölti újra?"
      ],
      "defaultLineweight": "Adja meg az új objektumok alapértelmezés szerinti vonalvastagságát vagy",
      "idPoint": "Adja meg a pontot",
      "distSecondPointOr": "Adja meg a második pontot, vagy",
      "specifyLengthOfLine": "Adja meg a vonal hosszát",
      "polylineStartingWidth": "Adja meg a kezdő szélességet",
      "polylineEndingWidth": "Adja meg a befejező szélességet",
      "polylineStartingHalfWidth": "Adja meg a kezdő félszélességet",
      "polylineEndingHalfWidth": "Adja meg a befejező félszélességet",
      "fillMode": "Válasszon üzemmódot",
      "matchpropSource": "Válassza ki a forrásobjektumot",
      "matchpropDestination": "Válasszon célobjektumo(ka)t",
      "propertyToChange": "Adja meg a módosítani kívánt tulajdonságot",
      "newColor": "Új szín",
      "newLayerName": "Adja meg az új fólianevet",
      "newLinetypeName": "Adja meg az új vonaltípus nevet",
      "newLineweight": "Adja meg az új vonalvastagságot",
      "newThickness": "Új vastagság",
      "newLinetypeScale": "Új vonaltípuslépték",
      "viewPoint": "Adjon meg egy nézőpontot,",
      "specifyViewPointOr": "Adjon meg egy nézőpontot, vagy",
      "attributeVisibilitySetting": "Adja meg az attribútum láthatósági beállítását",
      "selectAnnotationObjectOr": "Válasszon ki egy feliratozás objektumot, vagy",
      "selectBlockReference": "Válasszon blokkreferenciát",
      "selectABlock": "Válasszon blokkot",
      "textEditModeOption": "Adja meg a szövegszerkesztési módot",
      "viewAngleInPlane": "Adja meg a szöget az XY síkban, az X tengelytől mérve",
      "viewAngleFromPlane": "Adja meg a szöget az XY síktól",
      "boxFirstCornerOr": "Adja meg az első sarokpontot, vagy",
      "boxOtherCornerOr": "Adjon meg egy másik sarokpontot, vagy",
      "boxCenter": "Adja meg a középpontot",
      "boxCornerOr": "Adja meg a sarokpontot, vagy",
      "boxLength": "Adja meg a hosszt",
      "boxWidth": "Adja meg a szélességet",
      "boxHeightOr": "Adja meg a magasságot vagy",
      "boxHeightNoDefaultOr": "Adja meg a magasságot vagy",
      "pyramidCenterOr": "Adja meg az alap középpontját vagy",
      "specifyBaseRadiusOr": "Adja meg az alap sugarát vagy",
      "pyramidInscribedRadiusOr": "Adja meg az alap sugarát vagy",
      "specifyBaseRadiusNoDefaultOr": "Adja meg az alap sugarát vagy",
      "pyramidBaseRadiusOr": "Adja meg az alap sugarát vagy",
      "solidHeightTopOr": "Adja meg a magasságot vagy",
      "solidHeightOr": "Adja meg a magasságot vagy",
      "specifyAxisEndpoint": "Adja meg a tengely végpontját",
      "specifyTopRadius": "Adja meg a felső sugarat",
      "sphereCenterOr": "Adja meg a középpontot vagy",
      "specifyRadiusOr": "Adja meg a sugarat vagy",
      "specifyRadiusNoDefaultOr": "Adja meg a sugarat vagy",
      "torusDiameter": "Adja meg a tórusz átmérőjét",
      "tubeRadiusOr": "Adja meg a cső sugarát vagy",
      "tubeRadiusNoDefaultOr": "Adja meg a cső sugarát vagy",
      "tubeDiameter": "Adja meg a cső átmérőjét",
      "roundBaseCenterOr": "Adja meg az alap középpontját vagy",
      "specifyDiameter": "Adja meg az átmérőt",
      "specifyThirdPoint": "Adja meg a harmadik pontot",
      "firstEndOfDiameter": "Adja meg az átmérő első végpontját",
      "secondEndOfDiameter": "Adja meg az átmérő második végpontját",
      "firstTangentPoint": "Adja meg az első érintő pontot az objektumon",
      "secondTangentPoint": "Adjon meg egy pontot az objektumon a második érintőnek",
      "firstAxisEndpointOr": "Adja meg az első tengely végpontját vagy",
      "otherFirstAxisEndpoint": "Adja meg az első tengely másik végpontját",
      "secondAxisEndpoint": "Adja meg a második tengely végpontját",
      "specifyCenterPoint": "Adja meg a középpontot",
      "distanceToFirstAxis": "Adja meg az első tengelytől mért távolságot",
      "specifyFirstPoint": "Adja meg az első pontot",
      "specifyNextPointOr": "Adja meg a következő pontot vagy",
      "specifyNextPointOrClose": "Adja meg a következő pontot vagy",
      "plineNextPointOr": "Adja meg a következő pontot vagy",
      "specifyNextPointOrTotal": "Adja meg a következő pontot, vagy",
      "lengthOfLine": "Vonal hossza",
      "specifyStartPoint": "Adja meg a kezdőpontot",
      "specifyStartPointOfPolyline": "Adja meg a vonallánc kezdőpontját",
      "specifyEndpointOfArcOr": "Adja meg az ív végpontját (az irányváltáshoz tartsa lenyomva a Ctrl billentyűt) vagy",
      "specifyCenterPointForCircleOr": "Adja meg a kör középpontját vagy",
      "specifyRadiusOfCircleOr": "Adja meg a kör sugarát vagy",
      "specifyRadiusOfCircle": "Adja meg a kör sugarát",
      "specifyRadiusOfCircleTtr": "Adja meg a kör sugarát",
      "enterNumberOfSides": "Adja meg az oldalak számát",
      "specifyCenterOfPolygonOr": "Adja meg a poligon középpontját vagy",
      "enterAnOption": "Válasszon az opciók közül",
      "textJustifyOption": "Válasszon az opciók közül",
      "ucsiconOption": "Válasszon az opciók közül",
      "navvcubeOption": "Válasszon az opciók közül",
      "vscurrentOption": "Válasszon az opciók közül",
      "vscurrent2dWireframe": "2ddrótváz",
      "vscurrentHidden": "Takartvonalas",
      "vscurrentConceptual": "Koncepcionális",
      "inscribedShort": "B",
      "circumscribedShort": "K",
      "specifyFirstEndpointOfEdge": "Adja meg az él első végpontját",
      "specifySecondEndpointOfEdge": "Adja meg az él második végpontját",
      "polygonFirstEndpointOfEdge": "Adja meg az oldalél első végpontját",
      "polygonSecondEndpointOfEdge": "Adja meg az oldalél második végpontját",
      "specifyAxisEndpointOfEllipseOr": "Adja meg az ellipszis tengelyének végpontját vagy",
      "specifyAxisEndpointOfEllipticalArcOr": "Adja meg az ellipszis ív tengelyének végpontját vagy",
      "specifyCenterOfEllipse": "Adja meg az ellipszis középpontját",
      "specifyCenterOfEllipticalArc": "Adja meg az ellipszis ív középpontját",
      "specifyOtherEndpointOfAxis": "Adja meg a tengely másik végpontját",
      "specifyEndpointOfAxis": "Adja meg a tengely végpontját",
      "specifyDistanceToOtherAxisOr": "Adja meg a másik féltengely hosszát vagy",
      "specifyRotationAroundMajorAxis": "Adja meg a forgatást a főtengely körül",
      "specifyStartAngleOr": "Adja meg a kezdő szöget vagy",
      "specifyEndAngleOr": "Adja meg a végszöget vagy",
      "specifyStartParameterOr": "Adja meg a kezdőparamétert vagy",
      "specifyEndParameterOr": "Adja meg a vég paramétert vagy",
      "specifyIncludedAngleForArc": "Adja meg az ív középponti szögét",
      "specifyFirstPointOr": "Adja meg az első pontot, vagy",
      "enterSplineCreationMethod": "Adja meg a spline-létrehozási módot",
      "enterKnotParameterization": "Adja meg a csomópont-parametrizálást",
      "knotsChord": "Húr",
      "knotsSquareRoot": "Négyzetgyök",
      "knotsUniform": "Egyenletes",
      "enterDegreeOfSpline": "Adja meg a spline fokát",
      "enterNextPoint": "Adja meg a következő pontot",
      "enterNextPointOr": "Adja meg a következő pontot, vagy",
      "enterThirdPointOr": "Adja meg a következő pontot vagy",
      "enterThirdCvPointOr": "Adja meg a következő pontot vagy",
      "specifyStartTangent": "Adja meg a kezdő érintőt",
      "specifyEndTangent": "Adja meg a záró érintőt",
      "specifyDiameterOfCircle": "Adja meg a kör átmérőjét",
      "specifyFirstEndPointOfDiameter": "Adja meg a kör átmérőjének első pontját",
      "specifySecondEndPointOfDiameter": "Adja meg a kör átmérőjének második pontját",
      "specifyFirstPointOnCircle": "Adja meg az első, a körre illeszkedő pontot",
      "specifySecondPointOnCircle": "Adja meg a második, a körre illeszkedő pontot",
      "specifyThirdPointOnCircle": "Adja meg a harmadik, a körre illeszkedő pontot",
      "specifyFirstTangentOfCircle": "Jelölje ki az első érintő objektumot",
      "specifySecondTangentOfCircle": "Jelölje ki a második érintő objektumot",
      "specifySecondPoint": "Adja meg a második pontot",
      "secondPointOfDistance": " Adja meg a második pontot",
      "clarifyKeyword": [
        [
          "keywords"
        ],
        "?"
      ],
      "specifyFirstCornerPointOr": "Adja meg az első sarokpontot vagy",
      "areaFirstCornerPointOr": "Adja meg az első sarokpontot, vagy",
      "addModeNextPointOr": "Adja meg a következő sarokpontot, vagy",
      "subtractModeNextPointOr": "Adja meg a következő sarokpontot, vagy",
      "addModeNextPointOrTotal": " (HOZZÁAD mód)Adja meg a következő pontot, vagy",
      "subtractModeNextPointOrTotal": " (KIVON mód)Adja meg a következő pontot, vagy",
      "addModeSelectObjects": "(HOZZÁAD mód) Válasszon objektumokat",
      "subtractModeSelectObjects": "(KIVON mód) Válasszon objektumokat",
      "specifyOtherCornerPointOr": "Adja meg a másik sarokpontot vagy",
      "specifyStartPointOfArcOr": "Adja meg az ív kezdőpontját vagy",
      "specifySecondPointOfArcOr": "Adja meg az ív második pontját vagy",
      "specifyEndPointOfArc": "Adja meg az ív végpontját",
      "specifyCenterPointOfArc": "Adja meg az ív középpontját",
      "plineCenterPointOfArc": "Adja meg az ív középpontját",
      "specifyIncludedAngle": "Adja meg a bezárt szöget",
      "specifyRadiusOfArc": "Adja meg az ív sugarát",
      "specifyDirectionOfChordForArc": "Adja meg az ív húrjának irányát (az irányváltáshoz tartsa lenyomva a Ctrl billentyűt)",
      "specifyIncludedAngleCtrl": "Adja meg a bezárt szöget (az irányváltáshoz tartsa lenyomva a Ctrl billentyűt)",
      "specifyLengthOfChordCtrl": "Adja meg a húrhosszt (az irányváltáshoz tartsa lenyomva a Ctrl billentyűt)",
      "specifyTangentDirectionForStartPointOfArc": "Adja meg az ív kezdőpontjának érintő irányát",
      "specifyEndpointOfTheArcCtrl": "Adja meg az ív végpontját (az irányváltáshoz tartsa lenyomva a Ctrl billentyűt)",
      "specifySecondPointOnArc": "Adja meg az ívre illeszkedő második pontot",
      "specifyStartPointOfArc": "Adja meg az ív kezdőpontját",
      "specifyEndPointOfArcCtrl": "Adja meg az ív végpontját (az irányváltáshoz tartsa lenyomva a Ctrl billentyűt)",
      "selectObjects": "Válasszon objektumokat",
      "removeObjects": "Távolítson el objektumokat",
      "specifyFirstCorner": "Adja meg az első sarokpontot",
      "specifyOppositeCorner": "Adja meg az ellenkező sarokpontot",
      "specifyFirstFencePoint": "Adja meg a felfűzési vonal első pontját, vagy jelölje ki/vontassa rá a mutatót",
      "specifyNextFencePointOr": "Adja meg a felfűzési vonal következő pontját vagy",
      "firstPolygonPoint": "Poligon első pontja vagy kijelölés/mutató vontatása",
      "specifyEndpointOfLineOr": "Adja meg a vonal végpontját vagy",
      "specifyBasePointOr": "Adja meg a bázispontot vagy",
      "copyBasePointOr": "Adja meg a bázispontot, vagy",
      "copyDisplacement": "Elmozdulás",
      "specifyDisplacement": "Adja meg az elmozdulást",
      "specifySecondPointOr": "Adja meg a második pontot vagy",
      "useFirstPointAsDisplacement": "első pont használata elmozdulásként",
      "copyUseFirstPoint": "az első pontot használja elmozdulásként",
      "useXScaleFactor": "X léptéktényező használata",
      "copySecondPointOr": "Adja meg a második pontot vagy",
      "specifyBasePoint": "Adja meg a bázispontot",
      "specifyRotationAngleOr": "Adja meg a forgatás szögét vagy",
      "specifyTheReferenceAngle": "Adja meg a referenciaszöget",
      "specifyTheNewAngle": "Adja meg az új szöget",
      "specifyTheNewAngleOr": "Adja meg az új szöget vagy",
      "specifyScaleFactorOr": "Adja meg a léptéktényezőt, vagy",
      "specifyReferenceLength": "Adja meg a referenciahosszt",
      "specifyNewLengthOr": "Adja meg az új hosszt vagy",
      "specifyFirstPointOfMirrorLine": "Adja meg a tükrözési vonal első pontját",
      "specifySecondPointOfMirrorLine": "Adja meg a tükrözési vonal második pontját",
      "eraseSourceObjects": "Kívánja a forrásobjektumokat törölni?",
      "selectSourceOrMultipleToJoin": "Válassza ki a forrásobjektumot vagy több, egyszerre egyesíteni kívánt objektumot",
      "selectObjectsToJoin": "Válassza ki az egyesíteni kívánt objektumokat",
      "convertCombinedArcsToCircle": "Az egyesített ív szakaszok kört alkotnak. Konvertálja körré?",
      "selectOpenCurvesToJoinToSource": "Válassza ki a forrással egyesíteni kívánt nyitott görbéket",
      "selectEllipticalArcsToJoinToSourceOr": "Válassza ki a forrással egyesíteni kívánt elliptikus íveket vagy",
      "selectEllipticalArcsToJoinToSource": "Válassza ki a forrással egyesíteni kívánt elliptikus íveket",
      "specifyOffsetDistanceOr": "Adja meg a párhuzamos távolságot vagy",
      "eraseSourceObjectAfterOffsetting": "Törli a forrásobjektumot a párhuzamos rajzolása után?",
      "enterLayerOptionForOffsetObjects": "Adja meg a párhuzamos objektumok fóliáját",
      "selectObjectToOffsetOr": "Válasszon objektumot a párhuzamos szerkesztéshez vagy",
      "specifyPointOnSideToOffsetOr": "Adjon meg egy pontot a párhuzamosrajzolás oldalának kijelöléséhez, vagy",
      "specifyThroughPointOr": "Adja meg, hogy mely ponton keresztül, vagy",
      "nextObject": "következő objektum",
      "enterImpliedEdgeExtensionMode": "Adja meg az él-meghosszabbítási módot",
      "enterTrimModeOption": "Adjon meg egy metszés opciót",
      "enterExtendModeOption": "Adjon meg egy hosszabbítás opciót",
      "selectObjectsOr": "Válasszon objektumokat, vagy",
      "selectEdgesOr": "Válasszon objektumokat vagy",
      "selectAll": "minden kiválasztása",
      "selectObjectsToEraseOrExit": "Válassza ki a törölni kívánt objektumokat, vagy <kilépés>",
      "selectObjectsToErase": "Válassza ki a törölni kívánt objektumokat",
      "selectObjectToTrimOrShiftSelectToExtendOr": "Válasszon metszeni kívánt objektumokat, vagy Shift+kiválasztás a hosszabbítani kívántakhoz, vagy",
      "selectObjectToExtendOrShiftSelectToTrimOr": "Válassza ki a hosszabbítani kívánt objektumokat, vagy Shift+kiválasztás a metszeni kívántakhoz, vagy",
      "selectFirstObjectOr": "Válassza ki az első objektumot vagy",
      "selectSecondObjectOrApplyCornerOr": "Válassza ki a második objektumot vagy Shift+kiválasztás sarokpont készítéséhez vagy",
      "specifyFilletRadius": "Adja meg a lekerekítés sugarát",
      "select2dPolylineOr": "Válasszon ki 2D vonalláncot vagy",
      "selectPolylineToChamferOr": "Válasszon ki 2D vonalláncot vagy",
      "selectFirstLineOr": "Válassza ki az első vonalat vagy",
      "selectSecondLineOrApplyCornerOr": "Válassza ki a második vonalat vagy Shift+kiválasztás sarokpont készítéséhez vagy",
      "specifyFirstChamferDistance": "Adja meg első letörési távolságot",
      "specifySecondChamferDistance": "Adja meg második letörési távolságot",
      "selectObject": "Válasszon objektumot",
      "specifyFirstBreakPoint": "Adja meg az első töréspontot",
      "specifySecondBreakPointOr": "Adja meg a második töréspontot vagy",
      "specifySecondBreakPoint": "Adja meg a második töréspontot",
      "specifyBreakPoint": "Adja meg a töréspontot",
      "enterArrayType": "Adja meg a kiosztás típusát",
      "selectGripToEditArrayOr": "A kiosztás szerkesztéséhez jelölje ki a fogót vagy",
      "selectGripToEditPathArrayOr": "A kiosztás szerkesztéséhez jelölje ki a fogót vagy",
      "enterNumberOfColumns": "Adja meg a(z) Oszlopok elemek számát",
      "enterNumberOfRows": "Adja meg a(z) Sorok elemek számát",
      "specifyDistanceBetweenColumnsOfCell": "Adja meg az oszlopok közötti távolságot, vagy",
      "unitCellFirstCorner": "Adja meg az egységcella első sarokpontját",
      "unitCellOppositeCorner": "Adja meg az ellentétes sarokpontot",
      "specifyDistanceBetweenColumns": "Adja meg, mekkora távolság van a(z) Oszlopok között",
      "specifyDistanceBetweenRows": "Adja meg, mekkora távolság van a(z) Sorok között",
      "specifyDistanceBetweenRowsOfCell": "Adja meg a sorok közötti távolságot",
      "specifyIncrementingElevationBetweenRows": "Adja meg a(z) Sorok közötti növekményes szintmagasság értékét",
      "enterNumberOfLevels": "Adja meg a(z) szintek elemek számát",
      "specifyDistanceBetweenLevelsOr": "Adja meg, mekkora távolság van a(z) szintek között vagy",
      "enterTotalDistanceBetweenLevels": "Adja meg a kezdő és a záró szintek közötti teljes távolságot",
      "specifyCenterPointOfArray": "Adja meg a kiosztás középpontját",
      "enterNumberOfItemsInArray": "Adja meg a kiosztásban található elemek számát",
      "specifyAngleBetweenItems": "Adja meg az elemek közötti szöget",
      "specifyTheAngleToFill": "Adja meg a szög irányát (+=óje, -=ójm)",
      "rotateArrayedItems": "Elforgatja a kiosztott elemeket?",
      "createAssociativeArray": "Asszociatív kiosztás létrehozása",
      "selectPathCurve": "Válassza ki az útvonalgörbét",
      "enterPathMethod": "Adja meg az útvonalmódszert",
      "enterNumberOfItemsAlongPath": "Adja meg az útvonal mentén található elemek számát",
      "specifyDistanceBetweenItemsAlongPath": "Adja meg az útvonal mentén található elemek közötti távolságot",
      "specifyNumberOfItemsOr": "Adja meg az elemek számát vagy",
      "alignArrayedItemsToPath": "Kiosztott elemek illesztése az útvonalhoz?",
      "specifyInternalPointOr": "Adjon meg belső pontot, vagy",
      "enterPatternNameOr": "Adja meg a minta nevét, vagy",
      "enterPatternNameOrVaries": "Adja meg a minta nevét, vagy",
      "specifyStartPointOfText": "Adja meg a szöveg kezdőpontját",
      "specifyStartPointOfTextOr": "Adja meg a szöveg kezdőpontját vagy",
      "specifyCenterPointOfText": "Adja meg a szöveg középpontját",
      "specifyCenterPointOfTextOr": "Adja meg a szöveg középpontját vagy",
      "specifyRightEndpointOfTextBaseline": "Adja meg a szöveg alapvonalának jobb végpontját",
      "specifyRightEndpointOfTextBaselineOr": "Adja meg a szöveg alapvonalának jobb végpontját vagy",
      "specifyMiddlePointOfText": "Adja meg a szöveg felezőpontját",
      "specifyMiddlePointOfTextOr": "Adja meg a szöveg felezőpontját vagy",
      "specifyTopLeftPointOfText": "Adja meg a szöveg bal felső pontját",
      "specifyTopLeftPointOfTextOr": "Adja meg a szöveg bal felső pontját vagy",
      "specifyTopCenterPointOfText": "Adja meg a szöveg felső középpontját",
      "specifyTopCenterPointOfTextOr": "Adja meg a szöveg felső középpontját vagy",
      "specifyTopRightPointOfText": "Adja meg a szöveg jobb felső pontját",
      "specifyTopRightPointOfTextOr": "Adja meg a szöveg jobb felső pontját vagy",
      "specifyMiddleLeftPointOfText": "Adja meg a szöveg bal oldali középső pontját",
      "specifyMiddleLeftPointOfTextOr": "Adja meg a szöveg bal oldali középső pontját vagy",
      "specifyMiddleRightPointOfText": "Adja meg a szöveg jobb oldali középső pontját",
      "specifyMiddleRightPointOfTextOr": "Adja meg a szöveg jobb oldali középső pontját vagy",
      "specifyBottomLeftPointOfText": "Adja meg a szöveg bal alsó pontját",
      "specifyBottomLeftPointOfTextOr": "Adja meg a szöveg bal alsó pontját vagy",
      "specifyBottomCenterPointOfText": "Adja meg a szöveg alsó középpontját",
      "specifyBottomCenterPointOfTextOr": "Adja meg a szöveg alsó középpontját vagy",
      "specifyBottomRightPointOfText": "Adja meg a szöveg jobb alsó pontját",
      "specifyBottomRightPointOfTextOr": "Adja meg a szöveg jobb alsó pontját vagy",
      "enterStyleNameOr": "Adja meg a stílus nevét vagy",
      "enterText": "Adja meg a szöveget",
      "mtextOppositeCornerOr": "Adja meg az átellenes sarokpontot vagy",
      "mtextHeight": "Adja meg a magasságot",
      "enterJustification": "Adja meg az igazítást",
      "enterLineSpacingType": "Adja meg a sorköz típusát",
      "mtextStyleNameOr": "Adja meg a stílus nevét vagy",
      "selectObjectToDimension": "Válassza ki a méretezni kívánt objektumot",
      "dimensionLineLocationOr": "Adja meg a méretvonal helyét vagy",
      "enterDimensionText": "Adja meg a méretszöveget",
      "specifyAngleOfDimensionText": "Adja meg a méretszöveg szögét",
      "selectArcOrCircle": "Válasszon ívet vagy kört",
      "selectArcCircleLineOrVertex": "Válasszon ívet, kört, vonalat vagy <kontrollpont megadása>",
      "selectSecondLine": "Válasszon második vonalat",
      "dimensionArcLocationOr": "Adja meg a méretív helyét, vagy",
      "secondExtensionOriginOr": "Adja meg a második segédvonal kezdőpontját vagy",
      "selectBaseDimension": "Válasszon bázisméretet",
      "selectContinuedDimension": "Válasszon folytatni kívánt méretet",
      "spaceBaseDimension": "Válasszon bázisméretet",
      "selectDimensionsToSpace": "Válassza ki az elhelyezendő méreteket",
      "dimStyleOption": "Válasszon egy méretstílus-beállítást",
      "dimStyleSaveName": "Adja meg az új méretstílus nevét vagy",
      "dimStyleRedefine": "Ez a név már használatban van, újradefiniálja?",
      "dimStyleName": "Adja meg egy méretstílus nevét, [?] vagy",
      "dimStyleSelectDimension": "válasszon méretet",
      "dimStylesToList": "Adja meg a listázni kívánt méretstílus(oka)t",
      "selectDimension": "Válasszon méretet",
      "enterValueOr": "Adjon meg értéket, vagy",
      "selectSpline": "Válasszon spline objektumot",
      "selectSplineFitPolyline": "Jelölje ki a spline-illesztett vonalláncot",
      "splineditOption": "Válasszon az opciók közül",
      "splineditOptionClosed": "Válasszon az opciók közül",
      "enterFitDataOption": "Válasszon az adatillesztési opciók közül",
      "specifyExistingFitPoint": "Adjon meg létező illesztési pontot spline-görbén",
      "specifyNewPointOr": "Adja meg az új pontot vagy",
      "specifyNewFitPointToAdd": "Adja meg a hozzáadni kívánt új illesztési pontot",
      "specifyStartTangentOr": "Adja meg a kezdő érintőt vagy",
      "specifyEndTangentOr": "Adja meg a vég érintőt vagy",
      "enterVertexEditingOption": "Adjon meg egy csúcspontszerkesztési beállítást",
      "specifyPointOnSpline": "Válasszon egy pontot a spline objektumon",
      "specifyControlVertexToDelete": "Adja meg a törölni kívánt vezérlő csomópontot",
      "enterNewOrder": "Adja meg az új rendet",
      "specifyNewLocationOr": "Adja meg az új helyet vagy",
      "enterNewWeightOr": [
        "Adja meg az új súlyt (aktuális = ",
        [
          "weight"
        ],
        ") vagy"
      ],
      "specifyPrecision": "Adjon meg pontosságot",
      "selectPolylineOr": "Válasszon vonalláncot vagy",
      "turnIntoPolyline": "Kívánja, hogy vonallánc legyen?",
      "convertToPolylines": "Vonalak, ívek és spline-ok konvertálása vonallánccá [Igen/Nem]?",
      "specifyPrecisionForSplineConversion": "Adja meg a splinekonverzió pontosságát",
      "peditOption": "Válasszon az opciók közül",
      "peditMultipleOption": "Válasszon az opciók közül",
      "peditOption3d": "Válasszon az opciók közül",
      "enterFuzzDistanceOr": "Adja meg keresési távolságot vagy",
      "enterJoinType": "Adja meg az egyesítés típusát",
      "specifyNewWidthForAllSegments": "Új szélesség értéke az összes szakaszra",
      "linetypeGenerationOption": "Adja meg a vonallánc vonaltípus-generálás beállítását",
      "peditVertexOption": "Válasszon a töréspontszerkesztő funkciók közül",
      "peditWalkOption": "Válasszon az opciók közül",
      "specifyLocationForNewVertex": "Adja meg az új töréspont helyét",
      "specifyNewLocationForMarkedVertex": "Adja meg az megjelölt töréspont új helyét",
      "startingWidthForNextSegment": "Adja meg a következő szakasz kezdő szélességét",
      "endingWidthForNextSegment": "Adja meg a következő szakasz végső szélességét",
      "directionOfVertexTangent": "Adja meg a törésponti érintő irányát",
      "peditNextShort": "V",
      "joinTypeExtend": "Kiterjesztés",
      "joinTypeAdd": "Hozzáadás",
      "joinTypeBoth": "Mindkettő",
      "exitLower": "kilépés",
      "nextShort": "köVetkező",
      "previousShort": "E",
      "extrudeSelectOr": "Jelölje ki a kihúzandó objektumokat, vagy",
      "closedProfilesMode": "Zárt profilok létrehozási módja",
      "closedProfilesSolid": "Szilárdtest",
      "extrudeHeightOr": "Adja meg a kihúzás magasságát, vagy",
      "extrudeHeightDefaultOr": "Adja meg a kihúzás magasságát, vagy",
      "extrudeTaperOr": "Adja meg a kihúzás kúpossági szögét, vagy",
      "extrudePathOr": "Válasszon kihúzási útvonalgörbét vagy",
      "enterExpression": "Adja meg a kifejezést",
      "directionStart": "Adja meg az irány kezdőpontját",
      "directionEnd": "Adja meg az irány végpontját",
      "eraseDefiningObjects": "Törli a meghatározó objektumokat?",
      "revolveSelectOr": "Jelölje ki a megforgatandó objektumokat, vagy",
      "revolveAxisStartOr": "Adja meg a forgástengely kezdőpontját vagy adja meg a tengelyt a következő opciókkal",
      "revolveAxisEnd": "Adja meg a tengely végpontját",
      "revolveSelectAxis": "Válasszon egy objektumot",
      "revolveAngleOr": "Adja meg a megforgatás szögét, vagy",
      "revolveStartAngle": "Adja meg a kezdő szöget",
      "sweepSelectOr": "Jelölje ki az objektumokat a söpréshez, vagy",
      "sweepPathOr": "Válassza ki a söprési útvonalat vagy",
      "sweepAlign": "Illessze a söprés objektumot az útvonalra merőlegesen a söprés előtt",
      "sweepBasePoint": "Adja meg a bázispontot",
      "sweepScaleOr": "Adja meg a léptéktényezőt, vagy",
      "sweepReferenceStart": "Adja meg a kezdő referenciahosszt",
      "sweepReferenceEnd": "Adja meg a befejező referenciahosszt",
      "sweepTwistOr": "Adja meg az elfordulás szögét, vagy engedélyezze a nem síkbeli söprési útvonal dőlését",
      "sweepTwistBankOr": "Adja meg az elfordulás szögét, vagy engedélyezze a nem síkbeli söprési útvonal dőlését",
      "loftSelectOr": "Válasszon keresztmetszeteket a pásztázási sorrendnek megfelelően, vagy",
      "loftOption": "Válasszon az opciók közül",
      "loftStartPoint": "Adja meg a pásztázás kezdőpontját",
      "loftEndPoint": "Adja meg a pásztázás végpontját",
      "loftStartContinuity": "Adja meg a pásztázás kezdeti folytonosságát",
      "loftEndContinuity": "Adja meg a pásztázás befejező folytonosságát",
      "loftStartBulge": "Adja meg a pásztázás kezdeti kitüremkedésének nagyságát",
      "loftEndBulge": "Adja meg a pásztázás befejező kitüremkedésének nagyságát",
      "loftPathProfile": "Jelöljön ki útvonalprofilt",
      "loftGuideProfiles": "Válasszon vezérprofilokat, vagy",
      "presspullSelect": "Válasszon objektumot vagy körülhatárolt területet",
      "presspullHeightOr": "Adja meg a kihúzás magasságát vagy",
      "presspullOffsetOr": "Adja meg az eltolási távolságot vagy",
      "selectObjectsToSlice": "Válassza ki a szelni kívánt objektumokat",
      "sliceStartOr": "Adja meg a(z) szelősík kezdőpontját vagy",
      "sectionFirstPointOr": "Adja meg Metszősík első pontját a következő opciók valamelyikével",
      "planeSecondPoint": "Adja meg a sík második pontját",
      "sliceObject": "Válasszon ki egy kört, ellipszist, ívet, 2D-spline-t, 2d-vonalláncot a metszősík meghatározásához",
      "sectionObject": "Válasszon egy kört, ellipszist, ívet, 2D spline görbét vagy 2D vonalláncot",
      "sliceSurface": "Válasszon felületet",
      "planeSectionPoint": "Adjon meg egy pontot a metszősíkon",
      "planeZAxisPoint": "Adjon meg egy pontot a sík Z tengelyén (normálisán)",
      "planeViewPoint": "Adjon meg egy pontot az aktuális nézeti síkon",
      "planeXYPoint": "Adjon meg egy pontot az XY síkon",
      "planeYZPoint": "Adjon meg egy pontot az YZ síkon",
      "planeZXPoint": "Adjon meg egy pontot a ZX síkon",
      "planeFirstPoint": "Adja meg a sík első pontját",
      "planeThirdPoint": "Adja meg a sík harmadik pontját",
      "sliceSideOr": "Válasszon egy pontot a síknak azon az oldalán, amelyet meg kíván tartani vagy",
      "sliceBoth": "Mindkettő",
      "filletEdgeSelectOr": "Válasszon ki egy élt vagy",
      "filletEdgeChainOr": "Válasszon egy élláncot vagy",
      "filletEdgeLoopOr": "Válassza ki a hurok élét vagy",
      "edgeLoopOption": "Válasszon az opciók közül",
      "filletEdgeAccept": "Nyomja meg az Enter billentyűt a lekerekítés elfogadásához, vagy",
      "filletEdgeRadiusOr": "Adja meg a lekerekítés sugarát, vagy",
      "filletEdgeAcceptRadiusOr": "Adja meg a sugarat, vagy",
      "filletEdgeGripRadiusOr": "Adja meg a sugarat, vagy",
      "chamferEdgeSelectOr": "Válasszon ki élt, vagy",
      "chamferEdgeAnotherOr": "Válasszon ki egy másik élet ugyanazon a felületen vagy",
      "chamferEdgeLoopOr": "Válassza ki a hurok egy élét vagy",
      "chamferEdgeAccept": "Az Enter megnyomásával fogadja el a letörést, vagy",
      "chamferEdgeDistance1Or": "Adja meg a Távolság1 értékét, vagy",
      "chamferEdgeDistance2Or": "Adja meg a Távolság2 értékét, vagy",
      "chamferEdgeBaseDistanceOr": "Adja meg a(z) alapfelület letörési távolságot, vagy",
      "chamferEdgeOtherDistanceOr": "Adja meg a(z) másik felület letörési távolságot, vagy",
      "solideditOption": "Válasszon a szilárdtestszerkesztési opciók közül",
      "solideditFaceOption": "Adjon meg egy lapszerkesztési beállítást",
      "selectFacesOr": "Válasszon lapokat vagy",
      "removeFacesOr": "Távolítson el lapokat vagy",
      "solideditHeightOr": "Adja meg a kihúzás magasságát vagy",
      "solideditExtrudeTaper": "Adja meg a kihúzás szűkítési szögét",
      "solideditBase": "Adja meg a bázispontot vagy az elmozdulást",
      "solideditSecond": "Adja meg az elmozdulás második pontját",
      "solideditAxisOr": "Adjon meg egy pontot a tengelyen vagy",
      "solideditAxisFirst": "Adja meg az első pontot a forgástengelyen",
      "solideditAxisSecond": "Adja meg a második pontot a forgástengelyen",
      "solideditOrigin": "Adja meg az elforgatás bázispontját",
      "solideditAngleOr": "Adjon meg egy elforgatási szöget vagy",
      "solideditOffset": "Adja meg a párhuzamos eltolás távolságát",
      "solideditTaperBase": "Adja meg a bázispontot",
      "solideditTaperAxis": "Adjon meg egy másik pontot a szűkítés tengelyén",
      "solideditTaperAngle": "Adja meg a szűkítési szöget",
      "specifyAPoint": "Adja meg a pontot",
      "specifyAPointOr": "Adjon meg egy pontot vagy",
      "specifyThroughPoint": "Adja meg, hogy mely ponton keresztül",
      "specifyThroughPointAxis": "Adja meg, hogy mely ponton keresztül",
      "xlineAngleOr": [
        "Adja meg a szerkesztővonal szögét (",
        [
          "angle"
        ],
        ") vagy"
      ],
      "xlineAngle": "Adja meg a szerkesztővonal szögét",
      "selectLineObject": "Válasszon ki egy vonalat",
      "specifyAngleVertexPoint": "Adja meg a szög csúcspontját",
      "specifyAngleStartPoint": "Adja meg a szög kezdőpontját",
      "specifyAngleEndPoint": "Adja meg a szög végpontját",
      "xlineOffsetDistanceOr": "Adja meg a párhuzamos távolságot vagy",
      "specifySideToOffset": "Adja meg, hogy melyik oldalra?",
      "rayStartPoint": "Adja meg a kezdőpontot",
      "selectObjectToDivide": "Válasszon felosztani kívánt objektumot",
      "selectObjectToMeasure": "Válasszon beosztani kívánt objektumot",
      "divideCountOr": "Adja meg a szakaszok számát vagy",
      "divideCount": "Adja meg a szakaszok számát",
      "measureLengthOr": "Adja meg a szakaszok hosszát vagy",
      "measureLength": "Adja meg a szakasz hosszát",
      "blockToInsert": "Adja meg a beszúrni kívánt blokk nevét",
      "alignBlockWithObject": "A blokkot az objektumhoz igazítja?",
      "solidFirstPoint": "Adja meg az első pontot",
      "solidSecondPoint": "Adja meg a második pontot",
      "solidThirdPoint": "Adja meg a harmadik pontot",
      "solidFourthPointOr": "Adja meg a negyedik pontot, vagy",
      "face3dFirstPoint": "Adja meg az első pontot vagy",
      "face3dSecondPoint": "Adja meg a második pontot vagy",
      "face3dThirdPoint": "Adja meg a harmadik pontot, vagy",
      "face3dFourthPoint": "Adja meg a negyedik pontot vagy",
      "exitFace3d": "kilépés",
      "createThreeSidedFace": "háromoldalú lap létrehozása",
      "exitSolid": "kilépés",
      "leaderStartPoint": "Adja meg a mutató kezdőpontját",
      "leaderNextPoint": "Adja meg a következő pontot",
      "leaderNextPointOr": "Adja meg a következő pontot, vagy",
      "leaderFormatOption": "Adja meg a mutató formátumát",
      "leaderFirstLine": "Adja meg a feliratozás szövegének első sorát, vagy",
      "leaderOptions": "opciók",
      "leaderNextLine": "A feliratozás szövegének következő sora",
      "leaderAnnotationOption": "Válasszon a feliratozási opciók közül",
      "leaderCopyObject": "Válassza ki a másolni kívánt objektumot",
      "mleaderArrowheadOr": "Adja meg a mutató nyílfejének helyét, vagy",
      "mleaderArrowheadOrTyped": "Adja meg a mutató nyílfejének helyét, vagy",
      "mleaderLandingOr": "Adja meg a mutató vízszintes mutatóvégének helyét, vagy",
      "mleaderLandingOrTyped": "Adja meg a mutató vízszintes mutatóvégének helyét, vagy",
      "mleaderTextCornerOr": "Adja meg a szöveg első sarkát, vagy",
      "mleaderTextCornerOrTyped": "Adja meg a szöveg első sarkát, vagy",
      "mleaderBlockInsertionOr": "Adja meg a blokk beszúrási pontját, vagy",
      "mleaderOption": "Válasszon az opciók közül, vagy",
      "mleaderNextPointOrEnd": "Adja meg a következő pontot, vagy",
      "mleaderLeaderType": "Válasszon mutatótípust",
      "mleaderUseLanding": "Mutatóvég használata",
      "mleaderContentType": "Válasszon tartalomtípust",
      "mleaderNextPoint": "Adja meg a következő pontot",
      "mleaderArrowhead": "Adja meg a mutató nyílfejének helyét",
      "mleaderLanding": "Adja meg a mutató vízszintes mutatóvégének helyét",
      "mleaderOppositeCorner": "Adja meg az ellentétes sarokpontot",
      "mleaderLandingDistance": "Adja meg a mutatóvég rögzített hosszát",
      "mleaderMaxPoints": "Adja meg a mutatóvonal pontjainak maximális számát",
      "mleaderFirstAngle": "Adja meg az első szögkényszert",
      "mleaderSecondAngle": "Adja meg a második szögkényszert",
      "mleaderBlockName": "Adjon meg blokknevet",
      "mleaderSelectMtext": "Válasszon Bszöveg objektumot",
      "mleaderDefaultLandingFirst": "először a mutató vízszintes Mutatóvége",
      "mleaderDefaultArrowheadFirst": "először a mutató NYílfeje",
      "mleaderDefaultContentFirst": "először tArtalom",
      "mleaderDefaultOptions": "Beállítások",
      "mleaderDefaultLeaderType": "Mutatótípus",
      "mleaderDefaultLanding": "mutató víZszintes mutatóvége",
      "mleaderDefaultContentType": "tArtalom típusa",
      "mleaderDefaultMaxpoints": "MAxpont",
      "mleaderDefaultFirstAngle": "ELső szög",
      "mleaderDefaultSecondAngle": "MÁsodik szög",
      "mleaderDefaultExit": "Kilépési beállítások",
      "mleaderDefaultEnd": "Vége",
      "mleaderDefaultYes": "Igen",
      "mleaderDefaultStraight": "EGyenes",
      "mleaderDefaultSpline": "sPline",
      "mleaderDefaultNone": "Nincs",
      "mleaderDefaultBlock": "blOkk",
      "mleaderDefaultMtext": "BSzöveg",
      "wipeoutFirstPoint": "Adja meg az első pontot vagy",
      "wipeoutSecondPoint": "Adja meg a következő pontot",
      "wipeoutNextPointOr": "Adja meg a következő pontot vagy",
      "wipeoutNextPointOrClose": "Adja meg a következő pontot",
      "selectClosedPolyline": "Válasszon zárt vonalláncot",
      "erasePolyline": "Törli a vonalláncot?",
      "wipeoutFrameMode": "Adja meg a módot",
      "wipeoutFramesOn": "BE",
      "wipeoutFramesOff": "KI",
      "wipeoutFramesDisplay": "Megjelenítés nyomtatás nélkül"
    },
    "promptForms": {
      "specifySideToOffset": "open",
      "convertToPolylines": "open",
      "currentLayerOff": "open",
      "purgeBlock": "open",
      "purgeLinetype": "open",
      "reloadLinetype": "open",
      "selectGripToEditArrayOr": "tight",
      "selectGripToEditPathArrayOr": "tight",
      "turnIntoPolyline": "open",
      "ucsMoveOrigin": "spaced",
      "ucsOrthographic": "spaced",
      "ucsReplace": "open",
      "ucsZdepth": "spaced",
      "undoEverything": "open",
      "viewOrthographic": "spaced",
      "viewReplace": "open",
      "sliceStartOr": "spaced",
      "solidHeightTopOr": "spaced",
      "enterPatternNameOrVaries": "open",
      "patternAngleVaries": "spaced",
      "sweepScaleOr": "tight",
      "sweepTwistOr": "tight",
      "sweepTwistBankOr": "tight",
      "sweepAlign": "spaced"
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
      "idle": "Parancs",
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
            "to": " rajzelemhez",
            "of": " rajzelemnek...",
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
      "keywordOr": " vagy ",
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
      "polar": "Táv<Szög"
    },
    "messages": {
      "moveGripMode": "** MOZGAT **",
      "dynamicUcsMode": [
        " <Dinamikus FKR ",
        [
          "state",
          1,
          {
            "on": "bekapcsolva",
            "other": "ki"
          }
        ],
        ">"
      ],
      "cannotTrimPolygonMesh": "poligonháló\nAz objektum nem METSZhető el.",
      "cannotExtendPolygonMesh": "poligonháló\nAz objektumra nem alkalmazható az ELÉR parancs.",
      "polygonMeshNoCoordinateSystem": "3D poligonháló objektum nem határoz meg koordináta-rendszert",
      "meshCurrentVertex": [
        "Aktuális csomópont (",
        [
          "m"
        ],
        ",",
        [
          "n"
        ],
        ")."
      ],
      "noVisibleVertices": "Nincs látható csomópont",
      "tooFewControlVertices": [
        "Kevés vezérlő csomópont van ",
        [
          "direction",
          1,
          {
            "M": "M",
            "N": "N",
            "other": "egyik"
          }
        ],
        " irányban. Többnek kell lenni mint ",
        [
          "count",
          1,
          {
            "2": "kettő",
            "other": "három"
          }
        ],
        "."
      ],
      "tooManyControlVertices": "Túl sok vezérlő csomópont van. Kevesebbnek kell lenni mint 12.",
      "surfuOutOfRange": [
        "SURFU a tartományon kívül van. A használt érték ",
        [
          "value"
        ],
        "."
      ],
      "surfvOutOfRange": [
        "SURFV a tartományon kívül van. A használt érték ",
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
              "spline ",
              [
                "size"
              ],
              " háló (",
              [
                "fit"
              ],
              " illesztési háló)"
            ],
            "other": [
              [
                "size"
              ],
              " háló"
            ]
          }
        ],
        [
          "closed",
          1,
          {
            "m": " M-zárt",
            "n": " N-zárt",
            "both": " M,N-zárt",
            "other": ""
          }
        ]
      ],
      "listMeshVertex": "              Háló",
      "listMeshPoint": [
        "                 pontnál, X=",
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
        "A(z) \"",
        [
          "name"
        ],
        "\" ismeretlen parancs. Információért nyomja meg az F1 billentyűt."
      ],
      "cancel": "*Megszakítva*",
      "commandCancelled": "*Megszakítva*",
      "resumingCommand": [
        "A(z) ",
        [
          "command"
        ],
        " parancs folytatása."
      ],
      "readOnlyVariable": [
        [
          "name"
        ],
        " = ",
        [
          "value"
        ],
        " (csak olvasható)"
      ],
      "readOnlyListed": "(csak olvasható)",
      "unknownVariableName": "Ismeretlen változónév. A változók listájához használja a VÁLTOZÓK ? parancsot.",
      "cannotSetVariable": [
        [
          "name"
        ],
        " erre az értékre nem állítható."
      ],
      "requiresZeroOrOne": "Adja meg vagy a(z) 0 vagy a(z) 1 értéket.",
      "requiresZeroOrOneOrKeyword": "Adja meg vagy a(z) 0 vagy a(z) 1 értéket, vagy kulcsszó opciót.",
      "notTransparent": "** Ez a parancs transzparens módban nem használható **",
      "rotateSettings": [
        "Az FKR aktuális pozitív szöge:  ANGDIR=óje ANGBASE=",
        [
          "angbase"
        ]
      ],
      "rotatingCopy": "Kiválasztott objektumok másolatának elforgatása.",
      "scalingCopy": "Kiválasztott objektumok másolatának léptékezése.",
      "trimExtendSettings": [
        "Aktuális beállítások: Vetítés=FKR, Él=",
        [
          "edge",
          1,
          {
            "extend": "Kiterjesztés",
            "other": "Nincs"
          }
        ],
        ", Mód=",
        [
          "mode",
          1,
          {
            "standard": "Standard",
            "other": "Gyors"
          }
        ]
      ],
      "selectCuttingEdges": "Válasszon vágóéleket...",
      "selectBoundaryEdges": "Válasszon határolóéleket...",
      "doesNotIntersectCuttingEdge": "Nem metszi a vágóélt.",
      "pathDoesNotIntersectBoundingEdge": "Az útvonal nem metszi a határolóélt.",
      "objectDoesNotIntersectEdge": "Az objektum nem metsz vágóélt.",
      "cannotExtendObject": "Az objektumra nem alkalmazható az ELÉR parancs.",
      "cannotExtendThisObject": "Az objektumra nem alkalmazható az ELÉR parancs.",
      "cannotExtendClosedPolyline": "Zárt vonallánc nem hosszabbítható meg.",
      "cannotTrimObject": "Az objektum nem METSZhető el.",
      "cannotTrimThisObject": "Az objektum nem METSZhető el.",
      "objectPerpendicularToUcs": "Az objektum merőleges az FKR XY síkjára.",
      "edgePerpendicularToUcs": "Az él merőleges az FKR XY síkjára.",
      "noEdgeInThatDirection": "Ebben az irányban nincs él.",
      "noObjectsCrossedByCrossingWindow": "A metsző ablak egyetlen objektumot sem metsz.",
      "circleMustIntersectTwice": "A kör esetén két metszéspontra van szükség.",
      "curveMustIntersectTwice": "A görbének a vágóéleket legalább kétszer kell metszenie.",
      "filletSettings": [
        "Aktuális beállítások: Üzemmód = METSZ, Sugár = ",
        [
          "radius"
        ]
      ],
      "chamferSettings": [
        "(METSZ mód) Aktuális letörési távolság1 = ",
        [
          "dist1"
        ],
        ", távolság2 = ",
        [
          "dist2"
        ]
      ],
      "offsetSettings": [
        "Aktuális beállítások: Forrás törlése=",
        [
          "erase",
          1,
          {
            "yes": "Igen",
            "other": "Nem"
          }
        ],
        "  Fólia=",
        [
          "layer",
          1,
          {
            "current": "Aktuális",
            "other": "Forrás"
          }
        ],
        "  OFFSETGAPTYPE=0"
      ],
      "objectOnLockedLayer": "Az objektum lezárt fólián van.",
      "objectNotABlock": " Az objektum nem blokk.",
      "blockHasNoEditableAttributes": " A blokknak nincsenek szerkeszthető attribútumai.",
      "selectedEntityNotABlock": "A kiválasztott rajzelem nem blokk.",
      "selectedBlockHasNoEditableAttributes": "A kiválasztott blokknak nincsenek szerkeszthető attribútumai.",
      "matchpropSettings": "Aktuális aktív beállítások:  Szín Fólia Vtípus Vonalvastagság Vastagság Méretezés Szöveg Sraffozás",
      "matchpropLockedDestination": "A célobjektum lezárt fólián található. Az objektum nem módosítható.",
      "varies": "eltérő",
      "layerNotFound": [
        "fólia - \"",
        [
          "name"
        ],
        "\" nem található."
      ],
      "invalidLayerName": "Érvénytelen fólia név.",
      "currentLayerName": [
        "Aktuális fólia:  \"",
        [
          "name"
        ],
        "\""
      ],
      "layerListColumns": "    Fólianév        Állapot      Szín        Vonaltípus       Vonalvastagság\n------------------  ---------  ------------- --------------  --------------------",
      "layerOn": "Be",
      "layerOff": "Ki",
      "layerLockedFlag": "-Z",
      "layerPlotsFlag": "-P",
      "layerListCurrent": [
        "Aktuális fólia: \"",
        [
          "name"
        ],
        "\""
      ],
      "noMatchingLayerNames": "Egyező fólianév nem található.",
      "layerAlreadyExists": [
        "\"",
        [
          "name"
        ],
        "\" nevű fólia már létezik."
      ],
      "invalidLayerNameQuoted": [
        "\"",
        [
          "name"
        ],
        "\" érvénytelen fólianév."
      ],
      "cannotRenameLayer": [
        "fólia - \"",
        [
          "name"
        ],
        "\" nem nevezhető át."
      ],
      "layerNameInUse": [
        "A(z) fólia - \"",
        [
          "name"
        ],
        "\" már létezik."
      ],
      "layersNotDeleted": "A kijelölt fóliákat nem lehetett törölni.",
      "layerNoObjectFound": "Nem talált objektumot.",
      "layerMadeCurrent": [
        "A(z) \"",
        [
          "name"
        ],
        "\" fólia aktuálissá téve."
      ],
      "invalidColor": "Érvénytelen szín.",
      "layerLoadedLinetypes": "Betöltött vonaltípusok:",
      "layerLinetypeNotFound": [
        "A(z) \"",
        [
          "name"
        ],
        "\" vonaltípus nem található. Betöltéséhez használja a VTÍPUS parancsot."
      ],
      "linetypeNotLoaded": [
        "A(z) \"",
        [
          "name"
        ],
        "\" vonaltípus nem található. Betöltéséhez használja a VTÍPUS parancsot."
      ],
      "invalidLinetypeName": "Érvénytelen vonaltípus név.",
      "cannotChangeThickness": [
        [
          "type",
          1,
          {
            "ellipse": "ELLIPSE",
            "spline": "SPLINE",
            "polyline3d": "3D Vonalláncok",
            "mtext": "MTEXT",
            "dimension": "DIMENSION",
            "hatch": "HATCH",
            "region": "REGION",
            "solid3d": "3DSOLID",
            "face3d": "3DLAPok",
            "polygonMesh": "3D poligonhálók",
            "xline": "XLINE",
            "ray": "RAY",
            "wipeout": "WIPEOUT",
            "image": "IMAGE",
            "table": "ACAD_TABLE",
            "mleader": "MULTILEADER",
            "leader": "LEADER",
            "other": "BLOKKok"
          }
        ],
        " vastagsága nem változtatható meg."
      ],
      "invalidThroughPoint": "Érvénytelen kijelölt pont.",
      "cannotOffsetObject": "Ezzel az objektummal nem szerkeszthető párhuzamos.",
      "cannotOffsetAtViewDirection": "Ezzel az objektummal az aktuális nézeti irányban párhuzamos nem szerkeszthető.",
      "objectsFound": [
        [
          "box",
          1,
          {
            "yes": "Adja meg az ellenkező sarokpontot: ",
            "other": ""
          }
        ],
        [
          "found"
        ],
        " talált",
        [
          "duplicate",
          2,
          {
            "=0": "",
            "other": [
              " (",
              0,
              " másodpéldány)"
            ]
          }
        ],
        [
          "removed",
          2,
          {
            "=0": "",
            "other": [
              ", ",
              0,
              " eltávolított"
            ]
          }
        ],
        [
          "hasTotal",
          1,
          {
            "yes": [
              ", összesen ",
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
            "window": "Ablak",
            "crossing": "Metsző",
            "other": "Felfűz"
          }
        ],
        " – Lasszó  A szóköz billentyű lenyomásával válthat a lehetőségek között"
      ],
      "onLockedLayer": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " objektum lezárt fólián volt."
            ],
            "other": [
              0,
              " objektum lezárt fólián volt."
            ]
          }
        ]
      ],
      "noPreviousSelection": "Nincs előző kiválasztási halmaz.",
      "allSelectionsUndone": "Minden kiválasztás visszaállítva.",
      "invalidWindowSpecification": "Érvénytelen ablak megadás.",
      "invalidResponse": "Érvénytelen válasz.",
      "polygonSegmentZeroLength": "Érvénytelen pont, a poligon szakasz nulla hosszúságú.",
      "polygonSegmentsIntersect": "Érvénytelen pont, a poligon szakaszai nem metszhetik egymást.",
      "copyModeMultiple": "Aktuális beállítások:  Másolási mód = Többszörös",
      "stretchSelection": "Válasszon nyújtani kívánt objektumokat metszőablakkal vagy metszőpoligonnal...",
      "currentLineWidth": [
        "Az aktuális vonalszélesség ",
        [
          "width"
        ],
        " egység"
      ],
      "erased": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " objektum törölve."
            ],
            "other": [
              0,
              " objektum törölve."
            ]
          }
        ]
      ],
      "snapMode": [
        " <Raszter ",
        [
          "state",
          1,
          {
            "on": "Be",
            "other": "Ki"
          }
        ],
        ">"
      ],
      "osnapMode": [
        " <Traszter ",
        [
          "state",
          1,
          {
            "on": "Be",
            "other": "Ki"
          }
        ],
        ">"
      ],
      "orthoMode": [
        " <Orto ",
        [
          "state",
          1,
          {
            "on": "Be",
            "other": "Ki"
          }
        ],
        ">"
      ],
      "polarMode": [
        " <Poláris ",
        [
          "state",
          1,
          {
            "on": "Be",
            "other": "Ki"
          }
        ],
        ">"
      ],
      "otrackMode": [
        " <Tárgyraszterkövetés ",
        [
          "state",
          1,
          {
            "on": "Be",
            "other": "Ki"
          }
        ],
        ">"
      ],
      "gridMode": [
        " <Háló ",
        [
          "state",
          1,
          {
            "on": "Be",
            "other": "Ki"
          }
        ],
        ">"
      ],
      "selectionCyclingMode": [
        " <Ciklikus kiválasztás ",
        [
          "state",
          1,
          {
            "on": "bekapcsolva",
            "other": "ki"
          }
        ],
        ">"
      ],
      "everythingDeselected": "Minden kijelölés megszüntetve",
      "selectingObjectsDone": "Objektumok kiválasztása...Kész.",
      "fromNeedsPoint": "A PONTTÓL csak pontot kérő promptnál használható.",
      "fromBase": "PONTTÓL: jelölje ki a bázispontot.",
      "fromOffset": "PONTTÓL: eltolás a bázisponttól.",
      "angleOverride": [
        "Szög felülírás: ",
        [
          "angle"
        ]
      ],
      "zNotAllowed": "Z koordináta használata ebben az esetben nem megengedett.",
      "saveUnavailable": "A fájlba mentés itt nem érhető el.",
      "openUnavailable": "A fájl megnyitása itt nem érhető el.",
      "openFailed": "A fájl nem nyitható meg.",
      "saveFailed": "A fájl nem menthető.",
      "dxfHeaderError": [
        "Hiba a rajzfejlécben a(z) ",
        [
          "line"
        ],
        ". sorban"
      ],
      "dxfReadError": [
        "DXF olvasási hiba a(z) ",
        [
          "line"
        ],
        ". sorban."
      ],
      "dxfNotValid": [
        [
          "name"
        ],
        " nem érvényes DXF-fájl."
      ],
      "dxfDiscarded": "Érvénytelen vagy hiányos DXF bemenet - rajz elvetve.",
      "dxfLeftOut": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " objektum nem lett megnyitva"
            ],
            "other": [
              0,
              " objektum nem lett megnyitva"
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
        "Xref feloldása \"",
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
        "\" nem található."
      ],
      "xrefLabel": [
        "Xref ",
        [
          "path"
        ]
      ],
      "dxfLowPrecision": "Figyelmeztetés:  Alacsonyabb DXF-fájl felbontást adott meg, és ez a rajz pontosságának vesztését eredményezheti.",
      "dxfNotSaved": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " objektum nem lett mentve"
            ],
            "other": [
              0,
              " objektum nem lett mentve"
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
              " elrendezésben lévő objektum nem lett megnyitva."
            ],
            "other": [
              0,
              " elrendezésekben lévő objektum nem lett megnyitva."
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
              " objektum nem olvasható be."
            ],
            "other": [
              0,
              " objektum nem olvasható be."
            ]
          }
        ]
      ],
      "fileError": {
        "invalidJson": "A fájl nem érvényes JSON-fájl.",
        "unrecognised": "Ismeretlen rajzfájl.",
        "notADrawing": "Ez a fájl nem MellowCAD-rajz.",
        "newerVersion": "Ezt a rajzot a MellowCAD egy újabb verziójával hozták létre. A megnyitásához frissítse az alkalmazást."
      },
      "clipboardEmpty": "A vágólap üres.",
      "noUnusedBlocks": "Nincs fel nem használt blokk.",
      "blocksPurged": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " blokk megtisztítva."
            ],
            "other": [
              0,
              " blokk megtisztítva."
            ]
          }
        ]
      ],
      "purgeSettings": "Beágyazott elemek = Ki    Elárvult adatok = Ki",
      "deletingBlock": [
        "A következő blokk törlése: \"",
        [
          "name"
        ],
        "\"."
      ],
      "blocksDeleted": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " blokk törölve."
            ],
            "other": [
              0,
              " blokk törölve."
            ]
          }
        ]
      ],
      "noUnreferencedBlocks": "Nem találhatók hivatkozás nélküli blokk.",
      "deletingLinetype": [
        "A következő vonaltípus törlése: \"",
        [
          "name"
        ],
        "\"."
      ],
      "linetypesDeleted": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " vonaltípus törölve."
            ],
            "other": [
              0,
              " vonaltípusok törölve."
            ]
          }
        ]
      ],
      "noUnreferencedLinetypes": "Nem találhatók hivatkozás nélküli vonaltípusok.",
      "noBlocks": "Nincsenek definiált blokkok.",
      "blockUndefined": [
        "\"",
        [
          "name"
        ],
        "\" nevű blokk nincs definiálva."
      ],
      "insertXref": "** Hiba: Xref nem illeszthető be. Használja az XREF Illeszt parancsot.",
      "hatchPatternUnknown": "Ismeretlen mintanév.",
      "hatchObjectRequired": "A választott objektumnak sraffozásnak kell lennie.",
      "hatchObjectsRemoved": [
        [
          "count"
        ],
        " objektum el lett távolítva a kiválasztási halmazból."
      ],
      "hatchTooDense": "A sraffozás túl sűrű, vagy a vonalak mérete túl kicsi.",
      "hatchNoBoundary": "Érvényes sraffozási határvonal nem található.",
      "noBoundaryToUndo": "Nincs Visszavonható határvonal.",
      "areaAlreadySpecified": "Ez a terület már meg van adva.",
      "unableToHatchBoundary": "A határvonal nem sraffozható.",
      "pointOnObject": "A pont közvetlenül illeszkedik egy objektumra.",
      "textStyleUndefined": [
        "szövegstílus - \"",
        [
          "name"
        ],
        "\" nem található."
      ],
      "textJustifyOptions": [
        "Válasszon az opciók közül [",
        [
          "keywords"
        ],
        "]:"
      ],
      "attributeModes": [
        "Aktuális attribútummódok:\nLáthatatlan=",
        [
          "invisible",
          1,
          {
            "yes": "I",
            "other": "N"
          }
        ],
        "  Konstans=",
        [
          "constant",
          1,
          {
            "yes": "I",
            "other": "N"
          }
        ],
        "  Ellenőrző=",
        [
          "verify",
          1,
          {
            "yes": "I",
            "other": "N"
          }
        ],
        "  Beállító=",
        [
          "preset",
          1,
          {
            "yes": "I",
            "other": "N"
          }
        ],
        "  Hely rögzítése=",
        [
          "lockPosition",
          1,
          {
            "yes": "I",
            "other": "N"
          }
        ],
        "  Feliratozási=N  Többsoros=N"
      ],
      "enterAttributeValues": "Adja meg az attribútumértékeket",
      "verifyAttributeValues": "Ellenőrizze az attribútumértékeket",
      "explodeRejected": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " objektumot nem lehetett szétvetni."
            ],
            "other": [
              0,
              " objektumot nem lehetett szétvetni."
            ]
          }
        ]
      ],
      "explodeXref": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " objektum külső referencia volt."
            ],
            "other": [
              0,
              " objektum külső referencia volt."
            ]
          }
        ]
      ],
      "explodeMinserted": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " objektum a tbeill paranccsal volt beszúrva."
            ],
            "other": [
              0,
              " objektum a tbeill paranccsal volt beszúrva."
            ]
          }
        ]
      ],
      "requiresNumberOrTwoCorners": "Adjon meg egy számot vagy két 2D sarokpontot.",
      "explodeLostWidth": "A vonallánc szétvetése során a szélességi információk elvesztek.\nA VISSZA parancs visszaállítja őket.",
      "explodeCannot": [
        [
          "name"
        ],
        " nem vethető szét"
      ],
      "noneFound": "Semmit sem talált.",
      "massPropRegionsIgnored": [
        [
          "count",
          2,
          {
            "=1": "1 lemez figyelmen kívül hagyva.",
            "other": [
              0,
              " lemez figyelmen kívül hagyva."
            ]
          }
        ]
      ],
      "massPropNoneSelected": "Szilárdtest vagy lemez nem lett kiválasztva.",
      "massPropNothingSelected": "Nincs kiválasztott objektum.",
      "massPropUnableToOpen": [
        "A(z) ",
        [
          "name"
        ],
        " fizikai jellemzők fájl megnyitása nem lehetséges."
      ],
      "massPropRegions": [
        "\n ----------------   LEMEZEK   ---------------- \n\nTerület:                       ",
        [
          "area"
        ],
        " \nKerület:                       ",
        [
          "perimeter"
        ],
        " \nBefoglaló téglalap:         X: ",
        [
          "minX"
        ],
        "  --  ",
        [
          "maxX"
        ],
        " \n                            Y: ",
        [
          "minY"
        ],
        "  --  ",
        [
          "maxY"
        ],
        " \nSúlypont:                   X: ",
        [
          "x"
        ],
        " \n                            Y: ",
        [
          "y"
        ],
        " \nTehetetlenségi nyomatékok:  X: ",
        [
          "momentX"
        ],
        "  \n                            Y: ",
        [
          "momentY"
        ],
        "  \nCentrifugális nyomaték:    XY: ",
        [
          "productXY"
        ],
        "  \nTehetetlenségi sugár:       X: ",
        [
          "radiusX"
        ],
        " \n                            Y: ",
        [
          "radiusY"
        ],
        " \nFőnyomatékok és X-Y irányuk a súlypontban:\n                            I: ",
        [
          "i"
        ],
        " [",
        [
          "iX"
        ],
        " ",
        [
          "iY"
        ],
        "] irányban\n                            J: ",
        [
          "j"
        ],
        " [",
        [
          "jX"
        ],
        " ",
        [
          "jY"
        ],
        "] irányban\n"
      ],
      "massPropRegionsInSpace": [
        "\n ----------------   LEMEZEK   ---------------- \n\nTerület:                       ",
        [
          "area"
        ],
        " \nKerület:                       ",
        [
          "perimeter"
        ],
        " \nBefoglaló téglalap:         X: ",
        [
          "minX"
        ],
        "  --  ",
        [
          "maxX"
        ],
        " \n                            Y: ",
        [
          "minY"
        ],
        "  --  ",
        [
          "maxY"
        ],
        " \n                            Z: ",
        [
          "minZ"
        ],
        "  --  ",
        [
          "maxZ"
        ],
        " \nSúlypont:                   X: ",
        [
          "x"
        ],
        " \n                            Y: ",
        [
          "y"
        ],
        " \n                            Z: ",
        [
          "z"
        ],
        " \n"
      ],
      "massPropSolids": [
        "\n -------------   SZILÁRDTESTEK   ------------- \n\nTömeg:                         ",
        [
          "mass"
        ],
        " \nTérfogat:                      ",
        [
          "volume"
        ],
        " \nBefoglaló téglalap:         X: ",
        [
          "minX"
        ],
        "  --  ",
        [
          "maxX"
        ],
        " \n                            Y: ",
        [
          "minY"
        ],
        "  --  ",
        [
          "maxY"
        ],
        " \n                            Z: ",
        [
          "minZ"
        ],
        "  --  ",
        [
          "maxZ"
        ],
        " \nSúlypont:                   X: ",
        [
          "x"
        ],
        " \n                            Y: ",
        [
          "y"
        ],
        " \n                            Z: ",
        [
          "z"
        ],
        " \nTehetetlenségi nyomatékok:  X: ",
        [
          "momentX"
        ],
        "  \n                            Y: ",
        [
          "momentY"
        ],
        "  \n                            Z: ",
        [
          "momentZ"
        ],
        "  \nCentrifugális nyomaték:    XY: ",
        [
          "productXY"
        ],
        "  \n                           YZ: ",
        [
          "productYZ"
        ],
        "  \n                           ZX: ",
        [
          "productZX"
        ],
        "  \nTehetetlenségi sugár:       X: ",
        [
          "radiusX"
        ],
        " \n                            Y: ",
        [
          "radiusY"
        ],
        " \n                            Z: ",
        [
          "radiusZ"
        ],
        " \nFőnyomatékok és X-Y-Z irányuk a súlypontban:\n                            I: ",
        [
          "i"
        ],
        " [",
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
        "] irányban\n                            J: ",
        [
          "j"
        ],
        " [",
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
        "] irányban\n                            K: ",
        [
          "k"
        ],
        " [",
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
        "] irányban\n"
      ],
      "noneFoundToConvert": "Semmit sem talált.",
      "onlySplineFittedPolylines": "Csak spline illesztésű vonalláncok konvertálhatók spline objektumokra.",
      "unableToConvertSelectedObject": "A kiválasztott objektum konvertálása nem lehetséges.",
      "currentUcsName": [
        "Aktuális FKR neve:  ",
        [
          "kind",
          1,
          {
            "world": "*VILÁG*",
            "unnamed": "*NÉVTELEN*",
            "top": "*FELÜL*",
            "bottom": "*ALUL*",
            "front": "*ELÖL*",
            "back": "*HÁTUL*",
            "left": "*BAL*",
            "right": "*JOBB*",
            "other": [
              [
                "name"
              ]
            ]
          }
        ]
      ],
      "listedUcsName": [
        "Aktuális FKR neve: ",
        [
          "kind",
          1,
          {
            "world": "*VILÁG*",
            "unnamed": "*NÉVTELEN*",
            "top": "*FELÜL*",
            "bottom": "*ALUL*",
            "front": "*ELÖL*",
            "back": "*HÁTUL*",
            "left": "*BAL*",
            "right": "*JOBB*",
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
      "savedUcsHeader": "Mentett koordinátarendszerek:",
      "savedUcsEntry": [
        "\"",
        [
          "name"
        ],
        "\"\n     Origó     = <",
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
        ">, X tengely = <",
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
        ">\n     Y tengely = <",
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
        ">, Z tengely = <",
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
        "FKR - \"",
        [
          "name"
        ],
        "\" nem található."
      ],
      "planUcsNotFound": [
        "FKR - \"",
        [
          "name"
        ],
        "\" nem található."
      ],
      "noMatchingUcs": "  Egyező FKR név nem található.",
      "ucsDeleted": [
        [
          "count"
        ],
        " FKR ",
        [
          "count",
          2,
          {
            "one": "név",
            "other": "név"
          }
        ],
        " törölve."
      ],
      "invalidUcsName": "Érvénytelen FKR név.",
      "coincidentWithFirstPoint": "A kijelölt pont egybeesik az első ponttal",
      "pointsAreColinear": "A pontok egy egyenesre esnek",
      "pointsAreCoincident": "A pontok egybeesnek",
      "noSolidSurfaceOrMesh": "Nem található 3D szilárdtest, felület vagy háló.",
      "ucsNoCoordinateSystem": "Ez az objektum nem határoz meg koordináta-rendszert",
      "polyline3dNoCoordinateSystem": "3D vonallánc objektum nem határoz meg koordináta-rendszert",
      "zAxisNotSupported": "A Z tengely opció nem támogatott a kijelölt objektumra.",
      "noPreviousUcs": "Nincs előzetesen mentett koordináta-rendszer.",
      "everythingUndone": "Minden szerkesztés érvénytelenítve",
      "nothingToUndo": "Nincs visszavonható parancs",
      "nothingToRedo": "Nincs ismételhető visszavonás",
      "everythingRedone": "Minden visszavont parancs megismételve",
      "redoMustFollowUndo": "Az ELŐRE parancsnak rögtön követnie kell a V vagy VISSZA parancsot.",
      "alreadyRedone": "Az utolsó VISSZA utasítással visszavont parancsot már megismételte.",
      "undoSettings": [
        "Aktuális beállítások: Auto = ",
        [
          "auto",
          1,
          {
            "on": "Be",
            "other": "Ki"
          }
        ],
        ", Vezérlés = ",
        [
          "control",
          1,
          {
            "all": "Mindegyik",
            "one": "Egy",
            "other": "Egyik sem"
          }
        ],
        ", Egyesítés = ",
        [
          "combine",
          1,
          {
            "yes": "Igen",
            "other": "Nem"
          }
        ],
        ", Fólia = ",
        [
          "layer",
          1,
          {
            "yes": "Igen",
            "other": "Nem"
          }
        ]
      ],
      "markEncountered": "Vissza jelet talált",
      "startOfGroup": "Csoport kezdetet talált.\nTovábbi visszalépéshez a VISSZA VÉge parancsot kell megadni.",
      "undoGroup": "CSOPORT",
      "undoListGroup": "Parancsok csoportja",
      "undoListMark": "- Jel -",
      "dropGeometryStep": "DROPGEOM CSOPORT",
      "menuStep": [
        [
          "command"
        ],
        " CSOPORT"
      ],
      "emptyMenuStep": [
        "CSOPORT ",
        [
          "command"
        ]
      ],
      "shortcutMenuEntry": [
        [
          "entry",
          1,
          {
            "erase": "Törlés",
            "move": "Mozgatás",
            "copySelection": "Kijelölés másolása",
            "scale": "Léptékezés",
            "rotate": "Elforgatás",
            "deselectAll": "Kijelölés megszüntetése",
            "properties": "Tulajdonságok",
            "pan": "Eltolás",
            "cut": "Kivágás",
            "copy": "Másolás",
            "copyBase": "Másolás bázisponttal",
            "paste": "Beillesztés",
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
      "menuItemStep": "CSOPORT menüelem",
      "intelliZoomStep": "INTELLIZOOM",
      "intelliPanStep": "INTELLIPAN",
      "viewCubeStep": "'.VIEWCUBEACTION",
      "layerManagerStep": "'.-FÓLIA",
      "changePropertiesStep": "TVÁLT",
      "modifyPropertyStep": "Tulajdonság módosítása",
      "gripEditStep": "Fogó szerkesztés",
      "uDisabled": "V parancs letiltva. Bekapcsolásához használja a VISSZA parancsot",
      "redoDisabled": [
        [
          "command",
          1,
          {
            "mredo": "Az ELŐRE és TELŐRE parancsok ki vannak kapcsolva",
            "other": "ELŐRE parancs letiltva"
          }
        ],
        ". Bekapcsolásához használja a VISSZA VEzérlés parancsot."
      ],
      "requiresIntegerValueOrKeyword": [
        "Adjon meg egy egész értéket - ",
        [
          "value"
        ],
        ", vagy kulcsszó opciót."
      ],
      "requiresIntegerBetweenOrKeyword": [
        "Adjon meg egy ",
        [
          "min"
        ],
        " és ",
        [
          "max"
        ],
        " közé eső egész számot, vagy kulcsszó opciót."
      ],
      "yesOrNoPlease": "A lehetséges válaszok: Igen vagy Nem.",
      "requiresDistanceNumberXOrKeyword": "Adjon meg egy távolságot, egy számX értéket, vagy kulcsszó opciót.",
      "noPreviousView": "Nincs előzőleg mentett nézet.",
      "currentLinetype": [
        "Aktuális vonaltípus:  \"",
        [
          "name"
        ],
        "\""
      ],
      "linetypeByLayer": "Fólia",
      "linetypeNotFound": [
        "A(z) \"",
        [
          "name"
        ],
        "\" vonaltípus nem található a(z) acad.lin fájlban.\nA \"Tölt\" opció alkalmazásával egy másik fájlból betöltheti."
      ],
      "loadedLinetypes": "Fólia, Blokk vagy egy az alábbi betöltött vonaltípusok közül:",
      "linetypeColumns": "      Név           Leírás\n---------------- ------------------",
      "linetypesInFile": [
        "A(z) ",
        [
          "file"
        ],
        " fájlban definiált vonaltípusok:"
      ],
      "fileLinetypeColumns": "      Név             Leírás\n---------------- -------------------",
      "solidLine": "Tömör vonal",
      "noMatchingLinetypes": "  Egyező vonaltípus-név nem található.",
      "linetypeLoaded": [
        "A(z) \"",
        [
          "name"
        ],
        "\" vonaltípus betöltve."
      ],
      "linetypeReloaded": [
        "A(z) \"",
        [
          "name"
        ],
        "\" vonaltípus újra betöltve."
      ],
      "noLinetypesInFile": [
        "Egyező vonaltípus nem található a(z) ",
        [
          "file"
        ],
        " fájlban."
      ],
      "cantFindFile": [
        "\"",
        [
          "file"
        ],
        "\": A fájl nem található."
      ],
      "invalidColorNumber": "Érvénytelen színkód.",
      "tagCannotBeNull": "A címke nem lehet üres",
      "attdefTextStyle": [
        "Aktuális szövegstílus:  \"",
        [
          "style"
        ],
        "\"  Szövegmagasság:  ",
        [
          "height"
        ],
        "  Igazítás:  ",
        [
          "justify"
        ]
      ],
      "blockConversion": "Aktuális beállítások: Objektumok konvertálása=Konvertálás",
      "invalidBlockName": "Érvénytelen blokknév.",
      "invalidNewBlockName": "Érvénytelen blokk név.",
      "blockReferencesItself": [
        "A(z) \"",
        [
          "name"
        ],
        "\" blokk saját magára hivatkozik"
      ],
      "blockRedefined": [
        "A(z) \"",
        [
          "name"
        ],
        "\" blokk újradefiniálva"
      ],
      "blockIsXref": [
        "\"",
        [
          "name"
        ],
        "\" egy Xref. Nem definiálható újra."
      ],
      "zBaseNotZero": "Vigyázat, a Z beszúrási érték nem nulla.",
      "definedBlocks": "Definiált blokkok.",
      "definedBlock": [
        "  \"",
        [
          "name"
        ],
        "\""
      ],
      "definedXref": [
        "  ",
        [
          "name"
        ],
        "   Xref: nem található"
      ],
      "blockCounts": [
        "Felhasz. Külső        Függő       Névtelen\nblokkok  referenciák  blokkok     blokkok\n",
        [
          "user"
        ],
        "    ",
        [
          "external"
        ],
        "       ",
        [
          "dependent"
        ],
        "       ",
        [
          "unnamed"
        ]
      ],
      "insertBlockCounts": [
        "Felhasz. Névtelen\nblokkok  blokkok\n",
        [
          "user"
        ],
        "    ",
        [
          "unnamed"
        ]
      ],
      "rectangleModes": [
        "Aktuális téglalap módok:",
        [
          "corners",
          1,
          {
            "chamfer": [
              "  Letörés=",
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
              "  Szint=",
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
              "  Lekerekítés=",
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
              "  Vastagság=",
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
              "  Szélesség=",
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
              "  Elforgatás=",
              [
                "rotation"
              ]
            ],
            "other": ""
          }
        ]
      ],
      "textEditSettings": [
        "Aktuális beállítások: Szerkesztési mód = ",
        [
          "mode",
          1,
          {
            "single": "Egyszeres",
            "other": "Többszörös"
          }
        ]
      ],
      "totalArea": [
        "Összegzett terület = ",
        [
          "total"
        ]
      ],
      "areaReport": [
        "Terület = ",
        [
          "area"
        ],
        ", ",
        [
          "measured",
          1,
          {
            "circumference": "Kerület",
            "length": "Hossz",
            "other": "Kerület"
          }
        ],
        " = ",
        [
          "around"
        ]
      ],
      "objectHasNoArea": "A kiválasztott objektumnak nincs területe",
      "polylineWidthIgnored": "A vonallánc szélessége a terület kiszámítása során nem lett figyelembe véve.",
      "allSegmentsUndone": "Minden szakasz törölve lett.",
      "polyline3dNotLevel": "A 3D vonallánc töréspontjainak különböző Z koordinátái voltak.",
      "all3dSegmentsUndone": "Minden szakasz törölve lett.",
      "distanceTotal": [
        "Távolság = ",
        [
          "value"
        ]
      ],
      "distanceReport": [
        "Távolság = ",
        [
          "distance"
        ],
        ",  Szög az XY síkban = ",
        [
          "angleInPlane"
        ],
        ",  Szög az XY síktól = ",
        [
          "angleFromPlane"
        ],
        "\nDelta X = ",
        [
          "deltaX"
        ],
        ",  Delta Y = ",
        [
          "deltaY"
        ],
        ",   Delta Z = ",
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
      "linesNonCoplanar": "Vonalak nem esnek egy síkba.",
      "lineAndPolylineNonCoplanar": "A vonal és a vonallánc nem esik egy síkba.",
      "twoEntitiesNonCoplanar": "Két rajzelem nem esik egy síkba.",
      "cannotFilletBetween": "A két rajzelem között a lekerekítés nem hajtható végre.",
      "noValidFillet": [
        "Nincs érvényes lekerekítés a következő sugárral: ",
        [
          "radius"
        ]
      ],
      "cannotFilletItself": "A rajzelem nem kerekíthető le saját magával.",
      "chamferNot3dPolyline": "  3D vonallánc objektumokat nem lehet letörni.",
      "filletNot3dPolyline": "  3D vonallánc objektumokat nem lehet lekerekíteni.",
      "collinearCannotFillet": "Egyvonalú vonalak nem lehetnek lekerekíteni.",
      "capNeedsLineOrRay": "A lezárás lekerekítésénél az első rajzelem vonal vagy sugár kell legyen.",
      "startPointMustDiffer": "A szögszár pontja és a csúcspont nem eshet egybe",
      "noUsableObjectSelected": "Nincs használható objektum kiválasztva",
      "collinearCannotChamfer": "Egyvonalú vonalak nem lehetnek letörni.",
      "cannotChamferItself": "A rajzelem nem törhető le saját magával.",
      "segmentsNotConsecutive": "Vonalláncokhoz tartozó vonalaknak egymást követőnek vagy egy szakasszal elválasztottnak kell lenniük",
      "notA2dPolyline": "A kiválasztott objektum nem 2D vonallánc",
      "cornersSkipped": [
        [
          "parallel",
          2,
          {
            "=0": "",
            "one": [
              0,
              " párhuzamos volt    "
            ],
            "other": [
              0,
              " párhuzamos volt    "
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
              " túl rövid volt    "
            ],
            "other": [
              0,
              " túl rövid volt    "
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
              " széttartó volt    "
            ],
            "other": [
              0,
              " széttartó volt    "
            ]
          }
        ]
      ],
      "invalid": "*Érvénytelen*",
      "styleNameInUse": [
        "A(z) ",
        [
          "table",
          1,
          {
            "dimension": "méretstílus",
            "other": "szövegstílus"
          }
        ],
        " - \"",
        [
          "name"
        ],
        "\" már létezik."
      ],
      "currentDimStyle": [
        "Aktuális méretstílus: ",
        [
          "name"
        ],
        "   Feliratozási: Nem"
      ],
      "dimStyleOfDimension": [
        "Méretstílus: ",
        [
          "name"
        ]
      ],
      "unknownDimStyle": "Ismeretlen méretstílus.",
      "namedDimStyles": "Elnevezett méretstílusok:",
      "noMatchingDimStyles": "  Egyező méretstílus nem található.",
      "splineSettingsFit": [
        "Aktuális beállítások: Módszer=Illesztés   Csomópontok=",
        [
          "knots",
          1,
          {
            "chord": "Húr",
            "sqrtChord": "Négyzetgyök",
            "other": "Egyenletes"
          }
        ]
      ],
      "splineSettingsCv": [
        "Aktuális beállítások: Módszer=VCS   Fok=",
        [
          "degree"
        ]
      ],
      "requiresIntegerBetween": [
        "Adjon meg egy ",
        [
          "min"
        ],
        " és ",
        [
          "max"
        ],
        " közé eső egész számot."
      ],
      "commandCompletelyUndone": "A parancsok hatása a legelső lépésig érvénytelenítve lett.",
      "commandCompletelyUndoneShort": "A parancsok hatása a legelső lépésig érvénytelenítve lett.",
      "linesParallel": "A vonalak párhuzamosak",
      "linesDiverge": "A vonalak széttartanak",
      "filletRadiusTooLarge": "A Lekerekítési sugár túl nagy",
      "chamferDistanceTooLarge": "A Letörési távolság túl nagy",
      "cannotChamferArcSegments": "Vonallánc ív szakaszokat nem lehet letörve.",
      "chamferRequiresLines": "A Letörés 2 vonalra (nem ív szakaszra) van szükség.",
      "cannotFilletBetweenThese": "A két rajzelem között a lekerekítés nem hajtható végre.",
      "filletRequiresObjects": "A Lekerekítés 2 vonalra, ívre vagy körre van szükség.",
      "filletRequiresNotBlocks": "A Lekerekítés 2 vonalra, ívre vagy körre (nem blokkreferenciákra) van szükség.",
      "filletRequiresNotTables": "A Lekerekítés 2 vonalra, ívre vagy körre (nem táblázat objektum) van szükség.",
      "filletRequiresNotDimensions": "A Lekerekítés 2 vonalra, ívre vagy körre (nem méretek) van szükség.",
      "unableToFilletCurves": "A görbék lekerekítése nem lehetséges.",
      "noValidCurveFillet": [
        "Nincs érvényes lekerekítés a következő sugárral: ",
        [
          "radius"
        ]
      ],
      "entitiesNonCoplanar": "A rajzelemek nem esnek egy síkba.",
      "chamferRequiresTwoLines": "A Letörés 2 vonalra van szükség.",
      "chamferRequiresNotBlocks": "A Letörés 2 vonalra (nem blokkreferenciákra) van szükség.",
      "chamferRequiresNotTables": "A Letörés 2 vonalra (nem táblázat objektum) van szükség.",
      "chamferRequiresNotDimensions": "A Letörés 2 vonalra (nem méretek) van szükség.",
      "cannotChamferBetween": "E között a két rajzelem között nem hozható létre letörés.",
      "linesChamfered": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " vonal lett letörve"
            ],
            "other": [
              0,
              " vonal lett letörve"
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
              " vonal lett lekerekíteni"
            ],
            "other": [
              0,
              " vonal lett lekerekíteni"
            ]
          }
        ]
      ],
      "nothingJoined": [
        "0 objektum egyesítve, ",
        [
          "count",
          2,
          {
            "one": [
              0,
              " objektum"
            ],
            "other": [
              0,
              " objektum"
            ]
          }
        ],
        " kihagyva a műveletből"
      ],
      "linesJoined": [
        [
          "count"
        ],
        " vonal egyesítve 1 vonallá",
        [
          "discarded",
          2,
          {
            "=0": "",
            "one": [
              ", ",
              0,
              " objektum kihagyva a műveletből"
            ],
            "other": [
              ", ",
              0,
              " objektum kihagyva a műveletből"
            ]
          }
        ]
      ],
      "arcsJoined": [
        [
          "count"
        ],
        " ív 1 ívvé egyesítve",
        [
          "discarded",
          2,
          {
            "=0": "",
            "one": [
              ", ",
              0,
              " objektum kihagyva a műveletből"
            ],
            "other": [
              ", ",
              0,
              " objektum kihagyva a műveletből"
            ]
          }
        ]
      ],
      "arcsJoinedIntoCircle": [
        [
          "count"
        ],
        " ív egyesítve és körré konvertálva",
        [
          "discarded",
          2,
          {
            "=0": "",
            "one": [
              ", ",
              0,
              " objektum kihagyva a műveletből"
            ],
            "other": [
              ", ",
              0,
              " objektum kihagyva a műveletből"
            ]
          }
        ]
      ],
      "objectsConvertedToPolylines": [
        [
          "count"
        ],
        " objektum konvertálva ",
        [
          "polylines",
          2,
          {
            "one": [
              0,
              " vonallánccá"
            ],
            "other": [
              0,
              " vonallánccá"
            ]
          }
        ],
        [
          "discarded",
          2,
          {
            "=0": "",
            "one": [
              ", ",
              0,
              " objektum kihagyva a műveletből"
            ],
            "other": [
              ", ",
              0,
              " objektum kihagyva a műveletből"
            ]
          }
        ]
      ],
      "segmentsJoinedIntoPolyline": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " szakasz"
            ],
            "other": [
              0,
              " szakasz"
            ]
          }
        ],
        " egyesítve 1 vonallánccá",
        [
          "discarded",
          2,
          {
            "=0": "",
            "one": [
              ", ",
              0,
              " objektum kihagyva a műveletből"
            ],
            "other": [
              ", ",
              0,
              " objektum kihagyva a műveletből"
            ]
          }
        ]
      ],
      "segmentsJoinedInto3dPolylines": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " szakasz"
            ],
            "other": [
              0,
              " szakasz"
            ]
          }
        ],
        " egyesítve ",
        [
          "polylines",
          2,
          {
            "one": [
              0,
              " 3D vonallánccá"
            ],
            "other": [
              0,
              " 3D vonallánccá"
            ]
          }
        ],
        [
          "discarded",
          2,
          {
            "=0": "",
            "one": [
              ", ",
              0,
              " objektum kihagyva a műveletből"
            ],
            "other": [
              ", ",
              0,
              " objektum kihagyva a műveletből"
            ]
          }
        ]
      ],
      "ellipticalArcsJoined": [
        [
          "count"
        ],
        " elliptikus ív 1 ívvé egyesítve",
        [
          "discarded",
          2,
          {
            "=0": "",
            "one": [
              ", ",
              0,
              " objektum kihagyva a műveletből"
            ],
            "other": [
              ", ",
              0,
              " objektum kihagyva a műveletből"
            ]
          }
        ]
      ],
      "objectsJoinedIntoSplines": [
        [
          "count"
        ],
        " objektum egyesítve ",
        [
          "splines",
          2,
          {
            "one": [
              0,
              " spline-görbévé"
            ],
            "other": [
              0,
              " spline-görbévé"
            ]
          }
        ],
        [
          "discarded",
          2,
          {
            "=0": "",
            "one": [
              ", ",
              0,
              " objektum kihagyva a műveletből"
            ],
            "other": [
              ", ",
              0,
              " objektum kihagyva a műveletből"
            ]
          }
        ]
      ],
      "objectsConvertedToSplines": [
        [
          "count"
        ],
        " objektum konvertálva ",
        [
          "splines",
          2,
          {
            "one": [
              0,
              " spline-görbévé"
            ],
            "other": [
              0,
              " spline-görbévé"
            ]
          }
        ],
        [
          "discarded",
          2,
          {
            "=0": "",
            "one": [
              ", ",
              0,
              " objektum kihagyva a műveletből"
            ],
            "other": [
              ", ",
              0,
              " objektum kihagyva a műveletből"
            ]
          }
        ]
      ],
      "objectsJoinedToSource": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " objektum"
            ],
            "other": [
              0,
              " objektum"
            ]
          }
        ],
        " egyesítve a forrással",
        [
          "discarded",
          2,
          {
            "=0": "",
            "one": [
              ", ",
              0,
              " objektum kihagyva a műveletből"
            ],
            "other": [
              ", ",
              0,
              " objektum kihagyva a műveletből"
            ]
          }
        ]
      ],
      "ellipticalArcsJoinedToSource": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " elliptikus ív"
            ],
            "other": [
              0,
              " elliptikus ív"
            ]
          }
        ],
        " egyesítve a forrással",
        [
          "discarded",
          2,
          {
            "=0": "",
            "one": [
              ", ",
              0,
              " objektum kihagyva a műveletből"
            ],
            "other": [
              ", ",
              0,
              " objektum kihagyva a műveletből"
            ]
          }
        ]
      ],
      "ellipseClosed": "Az ellipszis bezárása megtörtént.",
      "currentViewDirection": [
        "Aktuális nézet iránya:  VIEWDIR=",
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
      "switchingToWcs": "*** Átkapcsolás VKR-be ***",
      "returningToUcs": "*** Visszatérés FKR-be ***",
      "invalidInputTryAgain": "Érvénytelen bevitel. Próbálkozzon újra.",
      "regeneratingModel": "Modell regenerálása.",
      "regenQueued": "Regen besorolva.",
      "requiresRegen": "** Regenerálás szükséges, a parancs nem lehet transzparens.",
      "viewUcsSaved": "UCSVIEW = 1  Az FKR el lesz mentve a nézettel együtt",
      "savedViewsHeader": "Mentett nézetek:",
      "viewListHeader": [
        [
          "column"
        ],
        "  Tér"
      ],
      "viewNameColumn": "Nézet neve",
      "viewModelSpace": "M",
      "noMatchingViews": "  Egyező nézet nem található.",
      "noMatchingViewNames": "Egyező nézetnév nem található.",
      "invalidViewName": "Érvénytelen Nézet név.",
      "viewNotFound": [
        "Nézet - \"",
        [
          "name"
        ],
        "\" nem található."
      ],
      "panExit": "A kilépéshez ESC vagy ENTER, vagy kattintson a jobb gombbal a helyi menü aktiválásához.",
      "orbitExit": "A kilépéshez ESC vagy ENTER, vagy kattintson a jobb gombbal a helyi menü aktiválásához.",
      "requiresTwoPointsOrDisplacement": "Két pont vagy egy elmozdulás és utána ENTER megadása szükséges.",
      "currentOsnapModes": [
        "Aktuális traszter módok: ",
        [
          "modes"
        ]
      ],
      "osnapModeName": [
        [
          "mode",
          1,
          {
            "endpoint": "Vég",
            "midpoint": "Fel",
            "center": "Köz",
            "node": "Pont",
            "quadrant": "Körn",
            "intersection": "Met",
            "insertion": "Ill",
            "perpendicular": "Mer",
            "tangent": "Éri",
            "nearest": "Szom",
            "apparentIntersection": "Látszmet",
            "extension": "Megh",
            "other": "Párh"
          }
        ]
      ],
      "currentLineweight": [
        "Az aktuális vonalvastagság: ",
        [
          "value"
        ]
      ],
      "pointingEdgeOn": "Élről nézett FKR-ben a rámutatás nem engedélyezett.",
      "circleDoesNotExist": "A kör nem szerkeszthető meg.",
      "radiusMustBeNonZero": "A sugár nem lehet nulla.",
      "noLineOrArcToContinue": "Nincs folytatható vonal vagy ív.",
      "allLineSegmentsUndone": "Minden szakasz törölve lett.",
      "zeroLengthLineCreated": [
        "Nulla hosszúságú vonal létrehozva a (",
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
        ") pontban."
      ],
      "positiveNonzero": "Az érték legyen pozitív és nem nulla.",
      "parameterCannotBeZero": "A paraméter értéke nem lehet 0. Adjon meg nem nulla számértéket vagy kifejezést.",
      "areaPositiveNonzero": "Az érték legyen pozitív és nem nulla.",
      "valueMustBePositive": "Az érték legyen pozitív.",
      "valueMustBeNonzero": "Az érték legyen nem nulla.",
      "x2dCornerPointOrKeyword": "Xegy 2D sarokpontot vagy kulcsszó opciót.",
      "previousDirectionNotUcsParallel": [
        "Az előző irány nem párhuzamos az FKR-rel, helyette a(z) ",
        [
          "angle"
        ],
        " érték lesz használva."
      ],
      "lineweightRequired": "Vonalvastagság egységekben mért értéket kell megadni.",
      "lineweightRounded": [
        "A vonalvastagság legközelebbi érvényes kerekített értéke: ",
        [
          "value"
        ]
      ],
      "invalidLineweightNumber": "Érvénytelen vonalvastagság.",
      "lineweightNone": "Nincs",
      "lineweightByLayer": "FÓLIA",
      "lineweightListByLayer": "Fólia",
      "colorRequired": "Adjon meg egy színkódot vagy egy szabványos színnevet.",
      "invalidTrueColor": "Érvénytelen szín. Adjon meg három, vesszővel elválasztott, 0 és 255 közé eső értéket.",
      "invalidOsnapModes": "Érvénytelen tárgyraszter mód.",
      "invalidPoint": "Érvénytelen pont.",
      "snapNotFound": [
        "Nincs ",
        [
          "snap",
          1,
          {
            "endpoint": "Végpont ",
            "midpoint": "Felezőpont ",
            "center": "Középpont ",
            "quadrant": "Síknegyed ",
            "intersection": "Metszéspont ",
            "insertion": "Beszúrás ",
            "perpendicular": "Merőleges ",
            "other": ""
          }
        ],
        "a kijelölt pont esetén."
      ],
      "invalidPoint2d": "Érvénytelen 2D pont.",
      "pointOrKeywordRequired": "Adjon meg egy pontot vagy kulcsszó opciót.",
      "point2dOrKeywordRequired": "Adjon meg egy 2D pontot vagy kulcsszó opciót.",
      "pointsMustBeDistinct": "A pontoknak különbözőnek kell lenni.",
      "requiresDistance": [
        "Adjon meg egy numerikus távolságot",
        [
          "keyword",
          1,
          {
            "yes": [
              [
                "points",
                1,
                {
                  "second": ", egy második pontot vagy kulcsszó opciót.",
                  "other": ", két pontot vagy kulcsszó opciót."
                }
              ]
            ],
            "other": [
              [
                "points",
                1,
                {
                  "second": " vagy egy második pontot.",
                  "other": " vagy két pontot."
                }
              ]
            ]
          }
        ]
      ],
      "requiresAngle": [
        "Adjon meg egy érvényes numerikus szöget",
        [
          "keyword",
          1,
          {
            "yes": [
              [
                "points",
                1,
                {
                  "second": ", egy második pontot vagy kulcsszó opciót.",
                  "other": ", két pontot vagy kulcsszó opciót."
                }
              ]
            ],
            "other": [
              [
                "points",
                1,
                {
                  "second": " vagy egy második pontot.",
                  "other": " vagy két pontot."
                }
              ]
            ]
          }
        ]
      ],
      "requiresNumber": [
        "Adjon meg egy numerikus értéket",
        [
          "keyword",
          1,
          {
            "yes": " vagy kulcsszó opciót.",
            "other": "."
          }
        ]
      ],
      "requiresInteger": [
        "Adjon meg egy egész értéket",
        [
          "keyword",
          1,
          {
            "yes": " vagy kulcsszó opciót.",
            "other": "."
          }
        ]
      ],
      "requiresRadius": "Numerikus sugár, kerületi pont vagy \"Á\" megadása szükséges.",
      "requiresTangent": "Használjon ÉRI tárgyrasztert Kör, Ív vagy Vonal kiválasztásával.",
      "requiresTangentSelection": "*Használjon ÉRI tárgyrasztert Kör, Ív vagy Vonal kiválasztásával.",
      "invalidOptionKeyword": "Érvénytelen kulcsszó opció.",
      "ambiguousResponse": "Nem egyértelmű válasz, kérjük, pontosítsa...",
      "invalidSelection": "*Érvénytelen választás*",
      "expectsPointOr": [
        "Megadható egy pont vagy ",
        [
          "keywords"
        ]
      ],
      "textEditExpectsPoint": [
        "Megadható egy pont vagy Utolsó/",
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
            "subobjects": "Ablak/Metsző/DOBOZ/Felfűz/APoligon/MPoligon/Hozzáad/Kivesz/Többször/Előző/Vissza/AUto/eGyszerű/ALobjektum/Objektum",
            "oneObject": "Ablak/Utolsó/Metsző/DOBOZ/MIND/Felfűz/APoligon/MPoligon",
            "singleSet": "Ablak/Utolsó/Metsző/DOBOZ/MIND/Felfűz/APoligon/MPoligon/Csoport",
            "pathCurve": "Ablak/Utolsó/Metsző/DOBOZ/MIND/Felfűz/APoligon/MPoligon/Csoport/Előző/AUto",
            "sweepPath": "Ablak/Utolsó/Metsző/DOBOZ/MIND/Felfűz/APoligon/MPoligon/Csoport/Előző/AUto/ALobjektum/Objektum",
            "crossingObjects": "Ablak/Utolsó/Metsző/DOBOZ/MIND/Felfűz/APoligon/MPoligon/Hozzáad/Kivesz/Többször/Előző/Vissza/AUto/eGyszerű",
            "wholeObjects": "Ablak/Utolsó/Metsző/DOBOZ/MIND/Felfűz/APoligon/MPoligon/Csoport/Hozzáad/Kivesz/Többször/Előző/Vissza/AUto/eGyszerű",
            "faceSet": "Metsző/Felfűz/MPoligon",
            "other": "Ablak/Utolsó/Metsző/DOBOZ/MIND/Felfűz/APoligon/MPoligon/Csoport/Hozzáad/Kivesz/Többször/Előző/Vissza/AUto/eGyszerű/ALobjektum/Objektum"
          }
        ]
      ],
      "noObjectFound": "Nem talált objektumot",
      "arcCannotBeFull360": "Ív nem lehet teljes kör (360 fokos)",
      "objectCannotBeBroken": "Az objektum nem törhető meg",
      "cannotBreakBlock": "Blokk nem törhető meg",
      "cannotBreakClosedAtOnePoint": "Zárt periodikus görbe nem törhető meg egyetlen pontnál.",
      "arrayType": [
        "Típus = ",
        [
          "type",
          1,
          {
            "rectangular": "Négyszögletes",
            "polar": "Poláris",
            "other": "Útvonal"
          }
        ],
        "  Asszociatív = Nem"
      ],
      "arrayTypeAssociative": [
        "Típus = ",
        [
          "type",
          1,
          {
            "rectangular": "Négyszögletes",
            "polar": "Poláris",
            "other": "Útvonal"
          }
        ],
        "  Asszociatív = Igen"
      ],
      "requiresPositiveInteger": "Adjon meg egy nullától különböző pozitív egész számot vagy kulcsszó opciót.",
      "requiresNonzero": "Nem nulla számérték szükséges.",
      "maximumItems": [
        "Elemek maximális száma = ",
        [
          "count"
        ]
      ],
      "pathCurveIsArrayed": "A kiosztásra kiválasztott objektumok nem választhatók ki útvonalgörbének.",
      "filteredOut": [
        [
          "count",
          2,
          {
            "one": "1 kiszűrve",
            "other": [
              0,
              " kiszűrve"
            ]
          }
        ]
      ],
      "currentHatchPattern": [
        "Aktuális sraffozási minta:  ",
        [
          "name"
        ]
      ],
      "selectingEverything": "Összes objektum kijelölése...",
      "selectingEverythingVisible": "Valamennyi látható objektum kiválasztása...",
      "analyzingSelectedData": "A kiválasztott objektumok vizsgálata...",
      "analyzingInternalIslands": "Belső szigetek elemzése...",
      "requiresDistanceOrNumberX": "Adjon meg egy távolságot (vagy számX).",
      "currentTextStyle": [
        "Aktuális szövegstílus:  \"",
        [
          "style"
        ],
        "\"  Szöveg magassága:  ",
        [
          "height"
        ],
        "  Feliratozási:  Nem  Igazítás:  ",
        [
          "justify"
        ]
      ],
      "textJustifyName": [
        [
          "justify",
          1,
          {
            "center": "Felező",
            "right": "Jobbra",
            "middle": "Közép",
            "tl": "FB",
            "tc": "FF",
            "tr": "FJ",
            "ml": "KB",
            "mc": "KF",
            "mr": "KJ",
            "bl": "AB",
            "bc": "AF",
            "br": "AJ",
            "other": "Bal"
          }
        ]
      ],
      "textStylesHeader": "Szövegstílusok:",
      "textStyleEntry": [
        "Stílusnév: ",
        [
          "name"
        ],
        "  Betűtípus laptípus: Arial\n   Magasság: ",
        [
          "height"
        ],
        "  Szélességi tényező: ",
        [
          "width"
        ],
        "  Dőlésszög: 0\n   Generálás: Normál"
      ],
      "currentTextStyleName": [
        "Aktuális szövegstílus: \"",
        [
          "name"
        ],
        "\""
      ],
      "currentMTextStyle": [
        "Aktuális szövegstílus:  \"",
        [
          "style"
        ],
        "\"  Szöveg magassága:  ",
        [
          "height"
        ],
        "  Feliratozási:  Nem"
      ],
      "invalidStyleName": "Érvénytelen stílusnév",
      "lineSpacingRange": [
        "Adjon meg ",
        [
          "min"
        ],
        " (",
        [
          "minFactor"
        ],
        "x) és ",
        [
          "max"
        ],
        " (",
        [
          "maxFactor"
        ],
        "x) közé eső sorköz értéket."
      ],
      "invalidPointInput": "Érvénytelen pont bemenet.",
      "invalidInputCapital": "Érvénytelen bemenet.",
      "nonAssociativeDimension": "Nem-asszociatív méret létrehozva.",
      "dimensionTextIs": [
        "Méretszöveg = ",
        [
          "text"
        ]
      ],
      "expectsSingleObject": "Egy objektumot vár.",
      "expectsCornerObject": [
        "Megadható egy pont vagy Ablak/Utolsó/Metsző/DOBOZ/Felfűz/APoligon/MPoligon/",
        [
          "set",
          1,
          {
            "fillet": "VIssza/Vonallánc/Sugár",
            "filletRadius": "Sugár]:",
            "chamfer": "VIssza/Vonallánc/Távolság",
            "other": "Távolság"
          }
        ]
      ],
      "lastKeyword": "Utolsó",
      "groupKeyword": "Csoport",
      "noObjectSelected": "Nem választott objektumot.",
      "notLineArcOrCircleToDimension": "A kijelölt objektum nem vonal, ív vagy kör.",
      "associativeDimensionRequired": "Asszociatív hossz-, koordináta- vagy szögméret kijelölése szükséges.",
      "selectedObjectNotDimension": "A kijelölt objektum nem méret.",
      "notCircleOrArc": "A kijelölt objektum nem ív vagy kör.",
      "notLineArcOrCircle": "A kijelölt objektum nem vonal, ív vagy kör.",
      "notALine": "A kiválasztott objektum nem vonal.",
      "dimLinesParallel": "A vonalak párhuzamosak.",
      "negativeSpacing": "Érvénytelen a megadott térköz, az érték nem lehet negatív.",
      "objectNotSpline": "A kiválasztott objektum nem spline.",
      "splineReversed": "A spline iránya megfordítva.",
      "splineMadeRational": "A spline nem racionális. Át lesz alakítva ilyen típusúra.",
      "cannotDeleteBeyond": "Ezen túl nem törölhető semmi.",
      "objectNotPolyline": "A választott objektum nem vonallánc",
      "expectsPolylineOr": "Megadható egy pont vagy Ablak/Utolsó/Metsző/DOBOZ/MIND/Felfűz/APoligon/MPoligon/Több]:",
      "cannotJoinClosedPolyline": "Zárt vonallánccal egyesítés nem végezhető",
      "segmentsAddedToPolyline": [
        [
          "count"
        ],
        " szakasz hozzáadva a vonallánchoz"
      ],
      "segmentsAddedToPolylines": [
        [
          "count"
        ],
        " szakasz hozzáadva ",
        [
          "polylines"
        ],
        " vonallánchoz"
      ],
      "joinTypeIs": [
        "Egyesítés típusa = ",
        [
          "type",
          1,
          {
            "extend": "Kiterjesztés",
            "add": "Szakasz hozzáadása",
            "other": "Mindkettő (Kiterjesztés vagy Hozzáadás)"
          }
        ]
      ],
      "notAFitPoint": "Ez nem illesztési pont.",
      "notAControlVertex": "Nem vezérlő csomópont.",
      "allAdditionsUndone": "Minden módosítás visszaállítva.",
      "listObjectName": [
        [
          "name",
          1,
          {
            "line": "VONAL",
            "point": "PONT",
            "circle": "KÖR",
            "arc": "ÍV",
            "ellipse": "ELLIPSE",
            "spline": "SPLINE",
            "lwpolyline": "LWPOLYLINE",
            "polyline": "VLÁNC",
            "vertex": "CSÚCSPONT",
            "endSequence": "LEZÁRÓ RÉSZ",
            "text": "TEXT",
            "mtext": "MTEXT",
            "attdef": "ATTRIBÚTUMDEFINÍCIÓ",
            "attribute": "ATTRIBÚTUM",
            "dimension": "MÉRET",
            "hatch": "HATCH",
            "insert": "BLOKK REFERENCIA",
            "region": "REGION",
            "solid3d": "3DSOLID",
            "solid2d": "SOLID",
            "leader": "LEADER",
            "face3d": "3D FACE",
            "wipeout": "WIPEOUT",
            "image": "IMAGE",
            "table": "ACAD_TABLE",
            "mleader": "MULTILEADER",
            "xline": "XLINE",
            "ray": "RAY",
            "other": "KIOSZT"
          }
        ]
      ],
      "listObject": [
        "                  ",
        [
          "name"
        ],
        "  Fólia: \"",
        [
          "layer"
        ],
        "\""
      ],
      "listSpace": "                            Tér: Modelltér",
      "listColor": [
        "                   Szín: ",
        [
          "color"
        ],
        "    Vonaltípus: \"",
        [
          "linetype"
        ],
        "\""
      ],
      "listLineweight": [
        "                   Vonalvastagság: ",
        [
          "lineweight"
        ],
        " mm"
      ],
      "listThickness": [
        "                   Szélesség = ",
        [
          "thickness"
        ]
      ],
      "listExtrusion": [
        "Kihúzás iránya az FKR-hez viszonyítva:\n                   X=",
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
        "Kihúzás iránya az FKR-hez viszonyítva:\n                   X=",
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
        "Kihúzási irány az FKR-hez viszonyítva:\n                   X=",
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
        "             kezdő pont, X=",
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
        "             végső pont, X=",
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
        "             kezdő pont, X=",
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
        "                és pont, X=",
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
        "              első pont, X=",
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
        "           második pont, X=",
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
        "          harmadik pont, X=",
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
        "          negyedik pont, X=",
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
        "             végső pont, X=",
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
            "yes": "Aktuális FKR-ben, ",
            "other": ""
          }
        ],
        "Hossz =",
        [
          "length"
        ],
        ",  Szög az XY síkban = ",
        [
          "angle"
        ]
      ],
      "listLine3d": [
        "                  3D hossz  =",
        [
          "length"
        ],
        ",  Szög az XY síktól = ",
        [
          "angle"
        ]
      ],
      "listLineDelta": [
        "                  Delta X =",
        [
          "x"
        ],
        ", Delta Y = ",
        [
          "y"
        ],
        ", Delta Z =",
        [
          "z"
        ]
      ],
      "listBasePoint": [
        "                   bázispont, X=",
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
        "                   egységirány, X=",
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
        "                   szög az XY síkban =",
        [
          "angle"
        ]
      ],
      "listAngleFromXy": [
        "                   szög az XY síktól mérve =",
        [
          "angle"
        ]
      ],
      "listCenter": [
        "            Felező pont, X=",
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
        "            Felező pont, X=",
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
        "             sugár ",
        [
          "radius"
        ]
      ],
      "listLwRadius": [
        "            sugár ",
        [
          "radius"
        ]
      ],
      "listCircumference": [
        "           kerület  ",
        [
          "length"
        ]
      ],
      "listArea": [
        "              terület ",
        [
          "area"
        ]
      ],
      "listCircleArea": [
        "           terület  ",
        [
          "area"
        ]
      ],
      "listStartAngle": [
        "             kezdő szög ",
        [
          "angle"
        ]
      ],
      "listEndAngle": [
        "               vég szög ",
        [
          "angle"
        ]
      ],
      "listLength": [
        "            hossz ",
        [
          "length"
        ]
      ],
      "listTotalAngle": [
        "             teljes szög ",
        [
          "angle"
        ]
      ],
      "listCurveArea": [
        "                          Terület: ",
        [
          "area"
        ]
      ],
      "listEllipseArea": [
        "                          Terület: ",
        [
          "area"
        ]
      ],
      "listCurveCircumference": [
        "                          Kerület: ",
        [
          "length"
        ]
      ],
      "listCurveLength": [
        "                            Hossz: ",
        [
          "length"
        ]
      ],
      "listEllipseCenter": [
        "                           KözépJ: X = ",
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
        "                      Nagytengely: X = ",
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
        "                       Kistengely: X = ",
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
        "                        Kezdőpont: X = ",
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
        "                          Végpont: X = ",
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
        "                        Kezdőszög: ",
        [
          "angle"
        ]
      ],
      "listEllipseEndAngle": [
        "                          Végszög: ",
        [
          "angle"
        ]
      ],
      "listEllipseRatio": [
        "                   Sugarak aránya: ",
        [
          "ratio"
        ]
      ],
      "listSplineOrder": [
        "                             Rend: ",
        [
          "order"
        ]
      ],
      "listSplineProperties": [
        "                    Tulajdonságok: ",
        [
          "planar",
          1,
          {
            "yes": "Síkbeli,",
            "other": "Nem síkbeli,"
          }
        ],
        " ",
        [
          "rational",
          1,
          {
            "yes": "Racionális,",
            "other": "Nem racionális,"
          }
        ],
        " ",
        [
          "periodic",
          1,
          {
            "yes": "Periodikus",
            "other": "Nem periodikus"
          }
        ]
      ],
      "listSplineRange": [
        "                 Paraméter-tartomány: Kezdő",
        [
          "start"
        ],
        "\n                                     Vég",
        [
          "end"
        ]
      ],
      "listSplineControlCount": [
        "             Kontrollpontok száma: ",
        [
          "count"
        ]
      ],
      "listSplineControlPoints": [
        "                   Kontrollpontok: X = ",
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
        "                                   Súly",
        [
          "weight"
        ]
      ],
      "listSplineFitCount": [
        "             Illesztési pontok száma: ",
        [
          "count"
        ]
      ],
      "listSplineFitPoints": "                        Felh.adat: Illesztési pontok",
      "listSplineTolerance": [
        "              Illesztési pont tűrése: ",
        [
          "tolerance"
        ]
      ],
      "listSplineStartTangent": "                                   Kezdő érintő",
      "listSplineEndTangent": "                                   Vég érintő",
      "listLwState": [
        [
          "closed",
          1,
          {
            "yes": "            Zárt",
            "other": "              Nyitott"
          }
        ]
      ],
      "listLwThickness": [
        "         Szélesség ",
        [
          "thickness"
        ]
      ],
      "listLwConstantWidth": [
        "Állandó szélesség ",
        [
          "width"
        ]
      ],
      "listLwArea": [
        "         Terület   ",
        [
          "area"
        ]
      ],
      "listLwLength": [
        "            hossz   ",
        [
          "length"
        ]
      ],
      "listLwPerimeter": [
        "         kerület   ",
        [
          "length"
        ]
      ],
      "listLwPoint": [
        "          pontnál  X=",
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
        "    kezdő szélesség ",
        [
          "width"
        ]
      ],
      "listEndingWidth": [
        "      végső szélesség ",
        [
          "width"
        ]
      ],
      "listPolylineStartingWidth": [
        "   kezdő szélesség ",
        [
          "width"
        ]
      ],
      "listPolylineEndingWidth": [
        "   végső szélesség ",
        [
          "width"
        ]
      ],
      "listVertexEndingWidth": [
        "   végső szélesség ",
        [
          "width"
        ]
      ],
      "listBulge": [
        "             kitüremkedés ",
        [
          "bulge"
        ]
      ],
      "listVertexBulge": [
        "      kitüremkedés ",
        [
          "bulge"
        ]
      ],
      "listLwCenter": [
        "            Felező  X=",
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
        "            Felező X=",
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
        "       kezdőszög ",
        [
          "angle"
        ]
      ],
      "listPolylineEndAngle": [
        "         végszög ",
        [
          "angle"
        ]
      ],
      "listVertexStartAngle": [
        "         kezdőszög ",
        [
          "angle"
        ]
      ],
      "listVertexEndAngle": [
        "           végszög ",
        [
          "angle"
        ]
      ],
      "listPolylineState": [
        [
          "state",
          1,
          {
            "open": "           Nyitott",
            "closed": "              Zárt",
            "openSpline": "           Nyitott spline",
            "closedSpline": "              Zárt spline",
            "openSpace": "         Megnyitás tér",
            "closedSpace": "              Zárt tér",
            "openSplineSpace": "         Megnyitás spline tér",
            "other": "              Zárt spline tér"
          }
        ]
      ],
      "listPolylinePerimeter": [
        "         kerület ",
        [
          "length"
        ]
      ],
      "listVertexPoint": [
        "                 pontnál, X=",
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
        "                   pont, X=",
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
        "                   pont, X=",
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
        "Vonaltípus lépték = ",
        [
          "scale"
        ]
      ],
      "listNotCoplanar": "  A pontok nem esnek egy síkba. Terület nincs kiszámítva.",
      "listVertexTotalAngle": [
        "       teljes szög ",
        [
          "angle"
        ]
      ],
      "listVertexSpace": "               Tér",
      "listVertexCurveFit": "                   (görbeillesztéssel beszúrva)",
      "listVertexSplineFit": "                   (Spline illesztése során beszúrva)",
      "listVertexControl": "                   (Spline kontrollpont)",
      "listTextStyle": [
        "             Stílus = \"",
        [
          "style"
        ],
        "\""
      ],
      "listTextAnnotative": "        Feliratozási: Nem",
      "listTypeface": [
        "             Betűtípus = ",
        [
          "font"
        ]
      ],
      "listTextPoint": [
        "  ",
        [
          "point"
        ],
        " pont, X=",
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
            "start": "kezdő",
            "center": "Felező",
            "end": "végső",
            "mid": "közép",
            "topLeft": "felső/bal",
            "topCenter": "felső/felező",
            "topRight": "felső/jobb",
            "midLeft": "közép/bal",
            "midRight": "közép/jobb",
            "bottomLeft": "alsó/bal",
            "bottomCenter": "alsó/felező",
            "other": "alsó/jobb"
          }
        ]
      ],
      "listTextHeight": [
        "          magasság ",
        [
          "height"
        ]
      ],
      "listTextValue": [
        "            szöveg ",
        [
          "text"
        ]
      ],
      "listTextRotation": [
        "        elforgatás szög ",
        [
          "angle"
        ]
      ],
      "listTextWidth": [
        "         szélesség léptéktényező ",
        [
          "factor"
        ]
      ],
      "listTextOblique": [
        "             dőlés szög: ",
        [
          "angle"
        ]
      ],
      "listTextGeneration": "         generáció normális",
      "listAttributeDefault": [
        "         alapérték ",
        [
          "value"
        ]
      ],
      "listAttributePrompt": [
        "            prompt ",
        [
          "prompt"
        ]
      ],
      "listAttributeTag": [
        "             címke ",
        [
          "tag"
        ]
      ],
      "listAttributeValue": [
        "             érték ",
        [
          "value"
        ]
      ],
      "listAttributeFlags": [
        "     jelző értékek ",
        [
          "normal",
          1,
          {
            "yes": "normális",
            "other": [
              [
                "invisible",
                1,
                {
                  "yes": "láthatatlan  ",
                  "other": ""
                }
              ],
              [
                "constant",
                1,
                {
                  "yes": "állandó  ",
                  "other": ""
                }
              ],
              [
                "verify",
                1,
                {
                  "yes": "ellenőrző  ",
                  "other": ""
                }
              ],
              [
                "preset",
                1,
                {
                  "yes": "beállító",
                  "other": ""
                }
              ]
            ]
          }
        ]
      ],
      "listMtextLocation": [
        "Pozíció:         X=",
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
        "Szélesség:       ",
        [
          "width"
        ]
      ],
      "listMtextNormal": [
        "Normál:          X=",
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
        "Forgatás:        ",
        [
          "angle"
        ]
      ],
      "listMtextHeight": [
        "Szövegmagasság:  ",
        [
          "height"
        ]
      ],
      "listMtextSpacing": [
        "Sortávolság:    ",
        [
          "style",
          1,
          {
            "exactly": "Pontosan",
            "other": "Többféle"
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
        "Hozzáfűzés:      ",
        [
          "attachment",
          1,
          {
            "tl": "FelsőBal",
            "tc": "FelsőKözép",
            "tr": "FelsőJobb",
            "ml": "KözépBal",
            "mc": "Közép",
            "mr": "KözépJobb",
            "bl": "AlsóBal",
            "bc": "AlsóKözép",
            "other": "AlsóJobb"
          }
        ]
      ],
      "listMtextFlow": "Írási irány:    StílusAlapján",
      "listMtextContents": [
        "Tartalom:        ",
        [
          "contents"
        ]
      ],
      "listDimensionAssociative": "asszociatív: nem",
      "listDimensionType": [
        "típus: ",
        [
          "type",
          1,
          {
            "horizontal": "vízszintes",
            "vertical": "függőleges",
            "rotated": "elforgatott",
            "aligned": "illesztett",
            "arc": "ív",
            "radial": "sugár",
            "diameter": "átmérő",
            "other": "<lineáris, nem párhuzamos az FKR-rel>"
          }
        ]
      ],
      "listDimensionRotation": [
        " forgatás: ",
        [
          "angle"
        ]
      ],
      "listDimensionFirstExtension": [
        "1. méretsegédvonal  definíciós pont: X=",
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
        "2. méretsegédvonal  definíciós pont: X=",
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
        "méretvonal definíciós pont: X=",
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
        "1. méretsegédvonal definíciós pont: X=",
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
        "2. méretsegédvonal definíciós pont: X=",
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
        "ív középpontja     definíciós pont: X=",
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
        "ív mérete          definíciós pont: X=",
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
        "közép definíciós pont:  X=",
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
        "definíciós pont:        X=",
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
        "       definíciós pont: X=",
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
        "szöveg szöge: ",
        [
          "angle"
        ]
      ],
      "listDimensionTextPosition": [
        [
          "user",
          1,
          {
            "yes": "felhasználó által megadott",
            "other": "alapérték"
          }
        ],
        " szöveg pozíciója: X=",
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
      "listDimensionDefaultText": "alapértelmezett szöveg",
      "listDimensionTextModifier": [
        "méretszöveg módosító: ",
        [
          "text"
        ]
      ],
      "listDimensionStyle": [
        "méretstílus: \"",
        [
          "style"
        ],
        "\""
      ],
      "listDimensionOverrides": "méretstílus felülírások:",
      "listDimensionAnnotative": "Feliratozási: Nem",
      "listHatchPattern": [
        "                 Sraffozási minta ",
        [
          "pattern"
        ]
      ],
      "listHatchAnnotative": "                 Feliratozási: Nem",
      "listHatchScale": [
        "                 Sraff léptéke ",
        [
          "scale"
        ]
      ],
      "listHatchUserPattern": "                 Sraffozási minta U",
      "listHatchUserSpacing": [
        "                 Sraff térköze felhasználói mintához ",
        [
          "scale"
        ]
      ],
      "listHatchAngle": [
        "                 Sraff dőlésszöge ",
        [
          "angle"
        ]
      ],
      "listHatchGradientPattern": "ÁTMENET",
      "listHatchGradientAngle": [
        "                 Átmenet szöge ",
        [
          "angle"
        ]
      ],
      "listHatchGradientCentered": "                 Átmenet középre igazítva",
      "listHatchGradientNotCentered": "                 Átmenet nincs középre igazítva",
      "listHatchNotAssociative": "                 Nemasszociatív",
      "listHatchArea": [
        "                 Terület      ",
        [
          "area"
        ]
      ],
      "listHatchOrigin": [
        "                 Kezdőpont X=",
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
        "       Blokk neve: \"",
        [
          "name"
        ],
        "\""
      ],
      "listInsertXref": "                  Külső referencia",
      "listInsertPoint": [
        "                   pont, X=",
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
        "  X léptéktényező: ",
        [
          "scale"
        ]
      ],
      "listInsertScaleY": [
        "  Y léptéktényező: ",
        [
          "scale"
        ]
      ],
      "listInsertScaleZ": [
        "  Z léptéktényező: ",
        [
          "scale"
        ]
      ],
      "listInsertRotation": [
        " elforgatási szög: ",
        [
          "angle"
        ]
      ],
      "listInsertUnits": [
        "Beillesztési mértékegység: ",
        [
          "unit",
          1,
          {
            "cm": "Centiméter",
            "m": "Méter",
            "other": "Milliméter"
          }
        ]
      ],
      "listInsertConversion": [
        "Mértékegység konvertálása: ",
        [
          "factor"
        ]
      ],
      "listInsertUniform": "  Egységes lépték: Nem",
      "listInsertExploding": "Szétvetés engedélyezése: Igen",
      "listInsertColumns": [
        "          # oszlop ",
        [
          "count"
        ]
      ],
      "listInsertColumnSpacing": [
        "    oszloptávolság ",
        [
          "spacing"
        ]
      ],
      "listInsertRows": [
        "             # sor ",
        [
          "count"
        ]
      ],
      "listInsertRowSpacing": [
        "       sortávolság ",
        [
          "spacing"
        ]
      ],
      "listArrayType": [
        " Kiosztás típusa:  ",
        [
          "kind",
          1,
          {
            "rectangular": "Négyszögletes",
            "polar": "  Poláris",
            "other": "  Útvonal"
          }
        ]
      ],
      "listArrayBasePoint": [
        "       Bázispont:  X=",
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
        "       Középpont:  X=",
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
        "           Oszlopok száma:  ",
        [
          "count"
        ]
      ],
      "listArrayColumnSpacing": [
        "           Oszloptávolság:  ",
        [
          "spacing"
        ]
      ],
      "listArrayRows": [
        "              Sorok száma:  ",
        [
          "count"
        ]
      ],
      "listArrayRowSpacing": [
        "              Sortávolság:  ",
        [
          "spacing"
        ]
      ],
      "listArrayRowElevation": [
        "  Sorok közötti szintmagasság-növekmény:  ",
        [
          "spacing"
        ]
      ],
      "listArrayLevels": [
        "            Szintek száma:  ",
        [
          "count"
        ]
      ],
      "listArrayLevelSpacing": [
        "            Szinttávolság:  ",
        [
          "spacing"
        ]
      ],
      "listArrayAxisAngle": [
        "       Bezárt tengelyszög:  ",
        [
          "angle"
        ]
      ],
      "listArrayRadius": [
        "                    Sugár:  ",
        [
          "radius"
        ]
      ],
      "listArrayItems": [
        "             Elemek száma:  ",
        [
          "count"
        ]
      ],
      "listArrayAngleBetween": [
        "  Az egyes elemek által bezárt szög:  ",
        [
          "angle"
        ]
      ],
      "listArrayFillAngle": [
        "           Kitöltési szög:  ",
        [
          "angle"
        ]
      ],
      "listArrayItemSpacing": [
        "             Elemtávolság:  ",
        [
          "spacing"
        ]
      ],
      "listArrayStartOffset": [
        "            Kezdő eltolás:  ",
        [
          "spacing"
        ]
      ],
      "listArrayEndOffset": [
        "             Záró eltolás:  ",
        [
          "spacing"
        ]
      ],
      "listArrayDirection": [
        "                    Irány:  ",
        [
          "direction",
          1,
          {
            "clockwise": "      ÓJM",
            "other": "      ÓJE"
          }
        ]
      ],
      "listArrayRotate": [
        "   Objektumok elforgatása:  ",
        [
          "answer",
          1,
          {
            "yes": "     Igen",
            "other": "      Nem"
          }
        ]
      ],
      "listArrayMethod": [
        "         Módszer:  ",
        [
          "method",
          1,
          {
            "measure": " Beosztás",
            "other": "Felosztás"
          }
        ]
      ],
      "listArrayAlign": [
        "        Elemek illesztése:  ",
        [
          "answer",
          1,
          {
            "yes": "     Igen",
            "other": "      Nem"
          }
        ]
      ],
      "regionNoneFound": "Semmit sem talált.",
      "regionObjectsRejected": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " zárt, elfajult vagy nem támogatott objektum visszautasítva."
            ],
            "other": [
              0,
              " zárt, elfajult vagy nem támogatott objektum visszautasítva."
            ]
          }
        ]
      ],
      "regionOpenNotCoplanar": "A nyílt objektumoknak egy síkba kell esniük.",
      "regionOpenEdgesColinear": "Nem eshet minden nyílt él egy egyenesre.",
      "regionLoopsExtracted": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " hurok kivonva."
            ],
            "other": [
              0,
              " hurok kivonva."
            ]
          }
        ]
      ],
      "regionLoopsRejected": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " hurok visszautasítva."
            ],
            "other": [
              0,
              " hurok visszautasítva."
            ]
          }
        ]
      ],
      "regionSelfIntersections": [
        "    Önmetszések száma                      : ",
        [
          "count",
          2,
          {
            "one": [
              0,
              " hurok."
            ],
            "other": [
              0,
              " hurok."
            ]
          }
        ]
      ],
      "regionsCreated": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " Lemez létrehozva."
            ],
            "other": [
              0,
              " Lemez létrehozva."
            ]
          }
        ]
      ],
      "nullRegion": "Üres lemez lett létrehozva - törölve",
      "nullSolid": "Üres szilárdtest lett létrehozva - törölve",
      "booleanFailed": [
        [
          "count"
        ],
        " logikai művelet meghiúsult."
      ],
      "booleanNeedsTwo": "Legalább 2 szilárdtestet, felületet vagy egy síkban fekvő lemezt ki kell választani.",
      "subtractFrom": "Válassza ki a kisebbítendő szilárdtesteket, felületeket vagy lemezeket.",
      "subtractWhat": "Válassza ki a kivonni kívánt szilárdtesteket, felületeket, lemezeket.",
      "subtractNeedsTwo": "Legalább két szilárdtestet, felületet vagy egy síkban fekvő lemezt ki kell választani.",
      "noSolidsOrRegionsSelected": "Nincs kiválasztva szilárdtest, felület vagy lemez.",
      "regionAreaReport": [
        "Terület = ",
        [
          "area"
        ],
        ", Metszett terület = ",
        [
          "trimmed"
        ],
        " , Kerület = ",
        [
          "around"
        ]
      ],
      "boxZeroLength": "Nulla hosszúságú Téglatest nem hozható létre.",
      "boxZeroWidth": "Nulla szélességű Téglatest nem hozható létre.",
      "boxValueNonzero": "Az érték nem lehet nulla.",
      "solidAxisNonzero": "Az érték nem lehet nulla.",
      "wedgeZeroLength": "Nulla hosszúságú Ék nem hozható létre.",
      "wedgeZeroWidth": "Nulla szélességű Ék nem hozható létre.",
      "pyramidSettings": [
        " ",
        [
          "sides"
        ],
        " oldalú ",
        [
          "type",
          1,
          {
            "inscribed": "Beleírt",
            "other": "Körülírt"
          }
        ]
      ],
      "pointsCollinear": "A pontok nem eshetnek egy vonalba. *Érvénytelen*",
      "pointsCoincident": "A pontok nem eshetnek egybe. *Érvénytelen*",
      "ellipseAxesNonzero": "Az ellipszis tengelyhosszainak pozitívnak és nullával nem egyenlőnek kell lenniük",
      "solidTangentRequired": [
        [
          "typed",
          1,
          {
            "yes": "*",
            "other": ""
          }
        ],
        "Használjon ÉRI tárgyrasztert Kör, Ív vagy Vonal kiválasztásával."
      ],
      "torusTubeTooSmall": [
        "Ha a tórusz sugara ",
        [
          "radius"
        ],
        ", a cső sugara nagyobb kell legyen mint ",
        [
          "minimum"
        ],
        "."
      ],
      "listSolidHistory": "      Előzmények = Egyik sem\nElőzmények megjelenítése = Nem",
      "listSolidType": [
        "Szilárdtest típusa = ",
        [
          "type",
          1,
          {
            "extrusion": "Kihúzás",
            "revolve": "Megforgatás",
            "sweep": "Söprés",
            "loft": "Pásztázás",
            "wedge": "Ék",
            "pyramid": "Gúla",
            "cylinder": "Henger",
            "cone": "Kúp",
            "sphere": "Gömb",
            "torus": "Tórusz",
            "other": "Négyzet, üres"
          }
        ]
      ],
      "listBoxPosition": [
        "             Hely, X = ",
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
        "           Normál: X = ",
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
        "            Hossz: ",
        [
          "length"
        ]
      ],
      "listBoxWidth": [
        "        Szélesség: ",
        [
          "width"
        ]
      ],
      "listBoxHeight": [
        "         Magasság: ",
        [
          "height"
        ]
      ],
      "listBoxRotation": [
        "       Elforgatás: ",
        [
          "angle"
        ]
      ],
      "listPyramidInscribedBase": [
        "        Beleírt alapsugár: ",
        [
          "radius"
        ]
      ],
      "listPyramidCircumscribedBase": [
        "       Körülírt alapsugár: ",
        [
          "radius"
        ]
      ],
      "listPyramidInscribedTop": [
        "      Beleírt felső sugár: ",
        [
          "radius"
        ]
      ],
      "listPyramidCircumscribedTop": [
        "     Körülírt felső sugár: ",
        [
          "radius"
        ]
      ],
      "listPyramidSides": [
        "    Oldalak száma: ",
        [
          "sides"
        ]
      ],
      "listRoundRadius": [
        "            Sugár: ",
        [
          "radius"
        ]
      ],
      "listRoundMajorRadius": [
        "   Nagyobb sugara: ",
        [
          "radius"
        ]
      ],
      "listRoundMinorRadius": [
        "    Kisebb sugara: ",
        [
          "radius"
        ]
      ],
      "listConeBaseRadius": [
        "        Alapsugár: ",
        [
          "radius"
        ]
      ],
      "listConeTopRadius": [
        "      Felső sugár: ",
        [
          "radius"
        ]
      ],
      "listConeBaseMajorRadius": [
        "Alap nagyobb sugara: ",
        [
          "radius"
        ]
      ],
      "listConeBaseMinorRadius": [
        "Alap kisebb sugara: ",
        [
          "radius"
        ]
      ],
      "listConeTopMajorRadius": [
        "Felső nagyobb sugara: ",
        [
          "radius"
        ]
      ],
      "listTorusRadius": [
        "    Tórusz sugara: ",
        [
          "radius"
        ]
      ],
      "listTubeRadius": [
        "       Cső sugara: ",
        [
          "radius"
        ]
      ],
      "listRegionArea": [
        "                          Terület: ",
        [
          "area"
        ]
      ],
      "listRegionPerimeter": [
        "                          Kerület: ",
        [
          "perimeter"
        ]
      ],
      "listRegionBounds": [
        "Befoglaló téglatest: Alsó korlát X = ",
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
        "\n                 Felső sarokpont X = ",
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
        "Befoglaló téglatest: Alsó korlát X = ",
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
        "\n                 Felső sarokpont X = ",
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
        "Aktuális drózvázsűrűség:  ISOLINES=",
        [
          "isolines"
        ],
        ", Zárt profilok létrehozási módja = Szilárdtest"
      ],
      "sweepRefused": [
        "Ilyen típusú objektumot nem lehet söpörni vagy kihúzni.\n",
        [
          "count",
          2,
          {
            "one": [
              0,
              " objektum a kiválasztási halmazból el lett távolítva."
            ],
            "other": [
              0,
              " objektum a kiválasztási halmazból el lett távolítva."
            ]
          }
        ]
      ],
      "sweepRefusedType": "Ilyen típusú objektumot nem lehet söpörni vagy kihúzni.",
      "sweepRemoved": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " objektum a kiválasztási halmazból el lett távolítva."
            ],
            "other": [
              0,
              " objektum a kiválasztási halmazból el lett távolítva."
            ]
          }
        ]
      ],
      "sweepNothingSelected": "Nincs kiválasztott objektum.",
      "sweepSelfIntersecting": "Önmagát metsző görbét nem lehet söpörni vagy kihúzni.",
      "extrudeValueNonzero": "Az érték nem lehet nulla.",
      "taperAngleRange": "A szög -90 fok és 90 fok közé kell essen.",
      "directionCoincident": "A pontok egybeesnek.",
      "directionParallel": "A kihúzás iránya párhuzamos a söprési görbe síkjával.",
      "expressionSyntax": "Érvénytelen a szintaxis, vagy nincs megadva valamelyik változó. Adja meg újra a kifejezést vagy értéket.",
      "listExtrusionHeight": [
        "Kihúzás magassága: ",
        [
          "height"
        ]
      ],
      "listTaperAngle": [
        "   Kúposság szöge: ",
        [
          "angle"
        ]
      ],
      "revolveRefused": [
        "Ilyen típusú objektum nem forgatható meg.\n",
        [
          "count",
          2,
          {
            "one": [
              0,
              " objektum a kiválasztási halmazból el lett távolítva."
            ],
            "other": [
              0,
              " objektum a kiválasztási halmazból el lett távolítva."
            ]
          }
        ]
      ],
      "revolveOneSide": "Az objektumnak a tengely egyik oldalán kell elhelyezkednie.",
      "revolveUnable": "A kiválasztott objektum nem forgatható meg.",
      "revolvePerpendicular": "A megforgatás tengelye merőleges a megforgatott görbe síkjára.",
      "revolveZeroAxis": "Nulla tengelyhossz nem megengedett.",
      "revolveClosedAxis": "Zárt görbéből vagy élből nem lehet megállapítani a tengelyirányt.",
      "revolveSelfIntersecting": "Önmagát metsző görbét nem lehet megforgatni.",
      "sweepProfileAsPath": "Profilgörbe nem választható útvonalgörbének.",
      "sweepPathInvalid": "A kiválasztott útvonalgörbe nem érvényes.",
      "sweepPathType": "Nem érvényes típusú az útvonalobjektum.",
      "sweepCoplanar": "Az útvonalgörbe egy síkban van vagy érintőleges a profilgörbe síkjával.",
      "extrudeAlongPath": "A kihúzás nem hajtható végre ezen útvonalgörbe mentén.",
      "extrudeUnable": "A kiválasztott objektum kihúzása nem lehetséges.",
      "sweepUnable": [
        "A ",
        [
          "count"
        ],
        " kijelölt objektumok nem söpörhetők."
      ],
      "loftSelected": [
        " ",
        [
          "count"
        ],
        " keresztmetszet kijelölve"
      ],
      "loftTwoProfiles": "Legalább két profilt ki kell választani.",
      "loftInvalidType": "A kijelölt keresztmetszet nem érvényes típusú.",
      "loftOpenOrClosed": "A keresztmetszeti görbéknek vagy mind nyitottnak, vagy mind zártnak kell lenniük.",
      "loftInvalid": "A kiválasztott elemek nem érvényesek.",
      "loftPointClosed": "Pont csak zárt keresztmetszetekkel használható.",
      "loftNeedsCurve": "Legalább egy keresztmetszetnek görbének kell lennie.",
      "loftPointClosedOption": "Zárt opció beállításánál pont nem használható keresztmetszetként.",
      "loftSectionAsPath": "Keresztmetszeti profilt nem lehet útvonalprofilnak választani.",
      "loftPathType": "A kijelölt útvonalgörbe nem érvényes típusú.",
      "loftGuideType": "A kijelölt vezérgörbe nem érvényes típusú.",
      "loftSectionAsGuide": "Keresztmetszeti profilt nem lehet vezérprofilnak választani.",
      "listLoftSections": [
        " Keresztmetszetek: ",
        [
          "count"
        ]
      ],
      "listLoftPath": [
        "     Útvonalgörbe: ",
        [
          "count"
        ]
      ],
      "listLoftGuides": [
        "      Vezérgörbék: ",
        [
          "count"
        ]
      ],
      "listSweepLength": [
        "    Söprés hossza: ",
        [
          "length"
        ]
      ],
      "listProfileRotation": [
        " Profilelforgatás: ",
        [
          "angle"
        ]
      ],
      "listScaleAlongPath": [
        "Lépték megadása útvonal mentén: ",
        [
          "scale"
        ]
      ],
      "listTwistAlongPath": [
        "Elcsavarás útvonal mentén: ",
        [
          "angle"
        ]
      ],
      "listBank": [
        "           Lejtés: ",
        [
          "bank",
          1,
          {
            "on": "Be",
            "other": "Ki"
          }
        ]
      ],
      "listRevolveStart": [
        "       Kezdő szög: ",
        [
          "angle"
        ]
      ],
      "listRevolveAngle": [
        "Megforgatás szöge: ",
        [
          "angle"
        ]
      ],
      "listDirectionVector": [
        "      Irányvektor: X = ",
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
      "presspullClick": "Kattintson egy felületre, ívre vagy a körülhatárolt területen belülre",
      "presspullExtruded": [
        [
          "count"
        ],
        " kihúzás létrehozva"
      ],
      "presspullOffset": [
        [
          "count"
        ],
        " felület eltolva"
      ],
      "presspullSelected": [
        [
          "count"
        ],
        " kijelölve, összesen: ",
        [
          "total"
        ]
      ],
      "presspullFiltered": [
        [
          "count"
        ],
        " kiszűrve, összesen: ",
        [
          "total"
        ]
      ],
      "noSurfacesSelected": "Nincs felület kijelölve.",
      "planeZIdentical": "A síkon és a Z tengelyen levő pont nem lehet ugyanaz.",
      "planeFirstSecondIdentical": "Az első és a második pont nem eshet egybe.",
      "planeThirdCollinear": "Az első és második ponttól különböző és velük nem egy vonalba eső pontot kell megadni.",
      "sliceDistinctXY": "Az első és második pont X,Y koordinátáinak különbözőnek kell lenniük. *Érvénytelen*",
      "sliceOnPlane": "A pontnak nem szabad a szelősíkon lennie.",
      "sliceMissedOne": "A szelősík nem metszi a kiválasztott szilárdtestet.",
      "sliceMissed": [
        "A szelősík nem metsz ",
        [
          "count",
          2,
          {
            "one": [
              0,
              " kiválasztott szilárdtestet"
            ],
            "other": [
              0,
              " kiválasztott szilárdtestet"
            ]
          }
        ],
        "."
      ],
      "sectionMissedOne": "A metszősík nem metszi a kiválasztott szilárdtestet.",
      "sectionMissed": [
        "A metszősík nem metsz ",
        [
          "count",
          2,
          {
            "one": [
              0,
              " kiválasztott szilárdtestet"
            ],
            "other": [
              0,
              " kiválasztott szilárdtestet"
            ]
          }
        ],
        "."
      ],
      "noSolidsSelected": "Nincs kijelölve szilárdtest, felület vagy háló.",
      "noObjectsSelected": "Nincs objektum kijelölve.",
      "noObjectsNoSolidsSelected": "Nincs objektum kijelölve.Nincs kijelölve szilárdtest, felület vagy háló.",
      "unableToExtractPlane": "Nem sikerült meghatározni a síkot a kiválasztott objektumból.",
      "filletEdgeRadius": [
        "Sugár = ",
        [
          "radius"
        ]
      ],
      "chamferEdgeDistances": [
        "Távolság1 = ",
        [
          "distance1"
        ],
        ", Távolság2 = ",
        [
          "distance2"
        ]
      ],
      "filletEdgesSelected": [
        [
          "count"
        ],
        " él lett kiválasztva a lekerekítéshez."
      ],
      "noFilletComputed": "Nincs végrehajtható lekerekítés.",
      "noEdgesToChamfer": "A letöréshez nincsenek élek.",
      "edgesOneFace": "Az éleknek egyazon laphoz kell tartozniuk.",
      "radiusTooSmall": "A sugár túl kicsi. *Érvénytelen*",
      "distanceTooSmall": "A távolság túl kicsi. *Érvénytelen*",
      "filletEdgeFailed": "Modellezési művelet hiba.\nAz egyesítés nem sikerült.\nA lekerekítés nem sikerült.",
      "chamferEdgeFailed": "Modellezési művelet hiba.\nError Code Number is 12069\nAz egyesítés nem sikerült.\nA letörés nem sikerült.",
      "filletMultipleBodies": "Több test nem kerekíthető le egyszerre.",
      "chamferMultipleBodies": "Több test egy lépésben nem törhető le.",
      "edgeAlreadyPicked": "Az él már ki lett választva.",
      "noTangentChainEdges": "Nem találhatók szomszédos, érintőlegesen találkozó élek a láncban.",
      "solideditChecking": [
        "Szilárdtestszerkesztés automatikus ellenőrzése:  SOLIDCHECK=",
        [
          "value"
        ]
      ],
      "facesFound": [
        [
          "count",
          2,
          {
            "one": "1 lap található.",
            "other": [
              0,
              " lap található."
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
              "1 lap található, ",
              [
                "removed"
              ],
              " eltávolítva."
            ],
            "other": [
              0,
              " lap található, ",
              [
                "removed"
              ],
              " eltávolítva."
            ]
          }
        ]
      ],
      "solidValidationStarted": "A szilárdtest érvényességének ellenőrzése folyamatban.",
      "solidValidationCompleted": "A szilárdtest érvényességének ellenőrzése befejeződött.",
      "modelingError": "Modellezési művelet hiba.",
      "modelingErrorCode": [
        "Modellezési művelet hiba.\nError Code Number is ",
        [
          "code"
        ]
      ],
      "faceSelectionUndone": "A lapkiválasztás teljesen vissza lett vonva.",
      "noSolidsDetected": "Szilárdtest nem található.",
      "taperAngleNonzero": "A szűkítési szög nem lehet nulla, és -90 és 90 közé kell esnie.",
      "zeroDisplacement": "Az elmozdulás vektor nulla, nincs változás.",
      "zeroRotation": "A forgatás szöge nulla, nincs változás.",
      "offsetDistanceBound": [
        "Az eltolási távolságnak nagyobbnak kell lennie, mint ",
        [
          "distance"
        ],
        "."
      ],
      "currentPointModes": [
        "Aktuális pont üzemmódok:  PDMODE=",
        [
          "mode"
        ],
        "  PDSIZE=",
        [
          "size"
        ]
      ],
      "cannotDivideObject": "Az objektum nem osztható fel.",
      "cannotMeasureObject": "Az objektum nem osztható be.",
      "objectNotThatLong": "Az objektum nem olyan hosszú.",
      "objectTooLong": "Az objektum túl hosszú.",
      "cannotFindBlock": [
        "A(z) \"",
        [
          "name"
        ],
        "\" nevű blokk nem található."
      ],
      "blockNameNotValid": "Érvénytelen blokknév.",
      "leaderCopyRefused": "Válasszon egy Bszöveg, szöveg, blokk referencia vagy tűrés objektumot.",
      "mleaderMtextReplaced": [
        [
          "removed"
        ],
        " bszövegobjektum eltávolítva, ",
        [
          "added"
        ],
        " tmutató objektum hozzáadva."
      ],
      "requiresPositiveIntegerOnly": "Adjon meg egy pozitív egész számot.",
      "listLeaderNormal": [
        "Normális:             X=",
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
        "Vízszintes irány:     X=",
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
        "Csomópont:     X=",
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
        "Hurokvonal:",
        [
          "on",
          1,
          {
            "yes": "Be",
            "other": "Ki"
          }
        ]
      ],
      "listLeaderArrow": [
        "Nyíl:      ",
        [
          "on",
          1,
          {
            "yes": "Be",
            "other": "Ki"
          }
        ]
      ],
      "listLeaderPath": [
        "Útvonal típus: ",
        [
          "spline",
          1,
          {
            "yes": "Spline",
            "other": "Egyenes"
          }
        ]
      ],
      "listLeaderAnnotative": "        Feliratozási: Nem",
      "wipeoutPolylineNotClosed": "A vonalláncnak zártnak kell lennie, és csak vonalszakaszokból állhat.",
      "listWipeoutPoints": [
        "Határpontok száma: ",
        [
          "count"
        ]
      ],
      "listWipeoutPoint": [
        "       az X=",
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
        ],
        " pontnál"
      ],
      "listImageName": [
        "Kép:                   ",
        [
          "name"
        ]
      ],
      "listImageInsertion": [
        "Beszúrási pont:               X=",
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
        "Lépték:                   ",
        [
          "scale"
        ]
      ],
      "listImageRotation": [
        "Elforgatási szög:          ",
        [
          "angle"
        ]
      ],
      "listImageBrightness": [
        "Fényesség:              ",
        [
          "value"
        ]
      ],
      "listImageContrast": [
        "Kontraszt:                ",
        [
          "value"
        ]
      ],
      "listImageFade": [
        "Halványítás:                    ",
        [
          "value"
        ]
      ],
      "listImageShown": [
        "Kép megjelenítése:              ",
        [
          "shown",
          1,
          {
            "yes": "Igen",
            "other": "Nem"
          }
        ]
      ],
      "listImageNonOrtho": [
        "Nem ortogonális megjelenítés:          ",
        [
          "shown",
          1,
          {
            "yes": "Igen",
            "other": "Nem"
          }
        ]
      ],
      "listImageTransparency": [
        "Háttér átlátszósága: ",
        [
          "on",
          1,
          {
            "yes": "Be",
            "other": "Ki"
          }
        ]
      ],
      "listImageClipping": [
        "Vágás:                ",
        [
          "on",
          1,
          {
            "yes": "Be",
            "other": "Ki"
          }
        ]
      ],
      "listImageClipType": [
        "Vágási határvonal típusa:      ",
        [
          "polygonal",
          1,
          {
            "yes": "Poligon",
            "other": "Négyszög"
          }
        ]
      ],
      "listImagePoint": [
        "       az X=",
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
        ],
        " pontnál"
      ],
      "listImageExtrusion": [
        "Kihúzási irány az FKR-hez képest::\n                   X=",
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
        "Pozíció:        X= ",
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
        "Normális:          X= ",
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
        "Vízszintes irány:  X= ",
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
        "Oszlopok száma:  ",
        [
          "count"
        ]
      ],
      "listTableRows": [
        "Sorok száma:  ",
        [
          "count"
        ]
      ],
      "listTableStyle": [
        "Táblázatstílus:    ",
        [
          "name"
        ]
      ],
      "listMLeaderType": [
        [
          "type",
          1,
          {
            "straight": "Mutató típusa:        EgyenesMutató",
            "spline": "Mutató típusa:        SplineMutató",
            "other": "Mutató típusa:       LáthatatlanMutató"
          }
        ]
      ],
      "listMLeaderContent": [
        [
          "content",
          1,
          {
            "mtext": "Tartalom típusa:      BszövegTartalom",
            "block": "Tartalom típusa:       BlokkTartalom",
            "other": "Mutató típusa:       NIncsTartalom"
          }
        ]
      ],
      "listMLeaderLanding": [
        "Vízszintes mutatóvég:            ",
        [
          "on",
          1,
          {
            "true": "BE",
            "other": "KI"
          }
        ]
      ],
      "listMLeaderNumber": [
        "Mutató száma:      ",
        [
          "number"
        ]
      ],
      "listMLeaderVertex": [
        "Csúcspont:             X = ",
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
        "Többszörösmutató-stílus:  ",
        [
          "name"
        ]
      ],
      "listMLeaderAnnotative": "Feliratozási:         NEM"
    },
    "feedback": {
      "snap": {
        "endpoint": "Végpont",
        "midpoint": "Felezőpont",
        "center": "Középpont",
        "node": "Pont",
        "intersection": "Metszéspont",
        "apparentIntersection": "Látszólagos metszéspont",
        "perpendicular": "Merőleges",
        "tangent": "Érintő",
        "insertion": "Beszúrási pont",
        "extension": "Meghosszabbítás",
        "parallel": "Párhuzamos",
        "quadrant": "Síknegyed",
        "nearest": "Legközelebbi"
      },
      "deferredTangent": "Késleltetett érintő",
      "deferredPerpendicular": "Késleltetett merőleges",
      "polar": [
        "Poláris: ",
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
        "Poláris: ",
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
        "Távolság ",
        [
          "value"
        ],
        " ",
        [
          "unit"
        ]
      ],
      "measureAngle": [
        "Szög ",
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
        "Terület ",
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
        "Kerület ",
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
        "Text": "szöveg megadása Előre",
        "Landing": "először a mutató vízszintes Mutatóvége",
        "Content": "először tArtalom",
        "arrowHead": "először a mutató NYílfeje",
        "Mtext": "bSZöveg kijelölése",
        "Leader": "Mutató típus",
        "lAnding": "mutató vízSZintes mutatóvége",
        "Maxpoints": "MAxpont",
        "First": "Első szög",
        "Second": "MÁsodik szög",
        "eXit": "Kilépési beállítások"
      },
      "CIRCLE": {
        "Ttr": "Éés (érintő érintő sugár)"
      },
      "TRIM": {
        "cuTting": "váGóélek",
        "Noextend": "Nem hosszabbít"
      },
      "EXTEND": {
        "Boundary": "Határvonal élek",
        "Noextend": "Nem hosszabbít"
      },
      "POLYGON": {
        "Inscribed": "Beleírt",
        "Circumscribed": "Kör köré írt"
      },
      "PYRAMID": {
        "Axis": "Tengely végpont",
        "Top": "Felső sugár"
      },
      "CYLINDER": {
        "Axis": "Tengely végpont"
      },
      "CONE": {
        "Axis": "Tengely végpont",
        "Top": "Felső sugár"
      },
      "CIRCLED": {
        "Ttr": "Éés (érintő érintő sugár)"
      },
      "PLINE": {
        "Halfwidth": "Félszélesség",
        "Second pt": "Második pont"
      },
      "DIST": {
        "Line": "voNal",
        "Direction": "Irány",
        "Multiple": "Több pont",
        "Second pt": "Második pont"
      },
      "RECTANG": {
        "Pick": "pontok kijeLölése"
      },
      "AREA": {
        "Add": "területet Hozzáad",
        "Subtract": "területet kiVon"
      },
      "MTEXT": {
        "Line spacing": "sorKöz",
        "At least": "Legalább"
      },
      "TEXT": {
        "TL": "FB",
        "TC": "FF",
        "TR": "FJ",
        "ML": "KB",
        "MC": "KF",
        "MR": "KJ",
        "BL": "AB",
        "BC": "AF",
        "BR": "AJ"
      },
      "ATTDEF": {
        "TL": "FB",
        "TC": "FF",
        "TR": "FJ",
        "ML": "KB",
        "MC": "KF",
        "MR": "KJ",
        "BL": "AB",
        "BC": "AF",
        "BR": "AJ",
        "Lock position": "hely Rögzítése"
      },
      "ATTDISP": {
        "ON": "Be",
        "OFF": "Ki"
      },
      "-LAYER": {
        "OFF": "KI"
      },
      "SNAP": {
        "OFF": "KI"
      },
      "FILL": {
        "OFF": "KI"
      },
      "UNDO": {
        "OFF": "Ki"
      },
      "ARC": {
        "Center": "Középpont"
      },
      "ARCSCE": {
        "Center": "Középpont"
      },
      "ELLIPSE": {
        "Included angle": "KÖzépponti szög"
      },
      "ELLIPSEC": {
        "Included angle": "KÖzépponti szög"
      },
      "ELLIPSEARC": {
        "Included angle": "KÖzépponti szög"
      },
      "PLAN": {
        "Current ucs": "Aktuális fkr"
      },
      "SPLINE": {
        "Square root": "Négyzetgyök",
        "start Tangency": "érintő Indítása",
        "end Tangency": "Befejező érintő"
      },
      "SPLINEDIT": {
        "After": "Hátra",
        "Fit data": "ILleszt adatokat",
        "Edit vertex": "SZerkeszt csomópontot",
        "convert to Polyline": "konvertálás vonaLLánccá",
        "Reverse": "megFOrdít",
        "eXit": "Kilépés",
        "Elevate order": "Rend növelése",
        "Select point": "Pont kijelölése",
        "System default": "Rendszer alapérték"
      },
      "PEDIT": {
        "Smooth surface": "Simuló felület",
        "Desmooth": "éRDesít",
        "Edit vertex": "SZerkeszt csúcspontot",
        "Ltype gen": "VTípus gen",
        "OFF": "KI",
        "Jointype": "Egyesítés típusa",
        "Spline curve": "SPline-görbe"
      },
      "HATCH": {
        "Select objects": "objektumok kiJelölése",
        "Pick internal point": "belső pont kiJelölése"
      },
      "-HATCHEDIT": {
        "DIsassociate": "asszociativitás megSZüntetése",
        "Properties": "Tulajdonságok"
      },
      "BREAK": {
        "First point": "Első pont"
      },
      "ARRAYRECT": {
        "Unit cell": "Egységcella"
      },
      "ARRAYPOLAR": {
        "Angle between": "bezárt SZög",
        "Fill angle": "szög kItöltése",
        "ROTate items": "Forgat"
      },
      "ARRAYPATH": {
        "Align items": "elemek Illesztése",
        "Fill entire path": "teljes útvonal kItöltése"
      },
      "COPY": {
        "Displacement": "Elmozdulás"
      },
      "UCSICON": {
        "Noorigin": "Nincs"
      },
      "OFFSET": {
        "Through": "Kijelölt"
      },
      "XLINE": {
        "Reference": "Referencia",
        "Through": "Kijelölt"
      },
      "EXTRUDE": {
        "Taper": "SZűkítési szög"
      },
      "REVOLVE": {
        "STart": "KEzdőszög"
      },
      "SLICE": {
        "Object": "síkbeli Objektum",
        "Both": "miNdkét oldal megtartása"
      },
      "SOLIDEDIT": {
        "Axis": "Tengely objektum"
      },
      "WIPEOUT": {
        "Close": "Zár",
        "OFF": "KI",
        "Display": "Megjelenítés nyomtatás nélkül"
      },
      "LOFT": {
        "Join": "több él EGyesítése",
        "Cross": "csak Keresztmetszetek",
        "Bulge": "kITüremkedés nagysága"
      },
      "SWEEP": {
        "Base": "Bázispont"
      }
    },
    "promptKeywordLabels": {
      "mleaderArrowheadOrTyped": {
        "Landing": "először a mutató vízszintes Mutatóvége"
      },
      "mleaderLandingOrTyped": {
        "arrowHead": "először mutató NYílfeje"
      },
      "mleaderTextCornerOr": {
        "Text": "szöveg megadása Előre",
        "arrowHead": "először a mutató NYílfeje",
        "Landing": "először a mutató vízszintes Mutatóvége",
        "Options": "Beállítások"
      },
      "mleaderTextCornerOrTyped": {
        "arrowHead": "először a mutató NYílfeje",
        "Landing": "először a mutató vízszintes Mutatóvége",
        "Options": "Beállítások"
      },
      "mleaderBlockInsertionOr": {
        "arrowHead": "először mutató NYílfeje",
        "Landing": "először mutató vízszintes Mutatóvége",
        "Options": "Beállítások"
      },
      "mleaderOption": {
        "Content": "tArtalom"
      },
      "mleaderContentType": {
        "Mtext": "BSzöveg",
        "None": "Nincs"
      },
      "extrudePathOr": {
        "Taper": "sZűkítési szög"
      },
      "loftGuideProfiles": {
        "Join": "több él Egyesítése"
      },
      "specifyMovePointOr": {
        "Base point": "Bázispont",
        "eXit": "Kilépés"
      },
      "ucsFaceFlip": {
        "Xflip": "Xfordít",
        "Yflip": "Yfordít"
      },
      "selectObjectsOrPickInternalPoint": {
        "Undo": "Vissza"
      },
      "pickInternalPointOr": {
        "Select objects": "objektumok Kiválasztása",
        "Undo": "Vissza"
      },
      "peditMeshOption": {
        "Edit vertex": "SZerkeszt töréspontot"
      },
      "ucsNewUcs": {
        "ZAxis": "ZTeng"
      },
      "filletEdgeLoopOr": {
        "Edge": "Él"
      },
      "splineditOptionClosed": {
        "Reverse": "megFOrdít"
      },
      "enterThirdPointOr": {
        "end Tangency": "Befejező érintő"
      },
      "specifyEndTangentOr": {
        "System default": "Rendszer alapérték"
      },
      "peditMultipleOption": {
        "Ltype gen": "VTípus gen"
      },
      "enterHatchOptionSet": {
        "DIsassociate": "asszociativitás megSZüntetése",
        "Properties": "Tulajdonságok"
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
      "dimVariableOn": "Be",
      "dimVariableOff": "Ki",
      "dimVariableDescription": {
        "DIMSTYLE": "Aktuális méretstílus (csak olvasható)",
        "DIMADEC": "Szög tizedesjegyei",
        "DIMASZ": "Nyílfej mérete",
        "DIMCEN": "Középjel mérete",
        "DIMDEC": "Tizedesjegyek",
        "DIMDLI": "Méretvonal távolsága",
        "DIMDSEP": "Tizedesjel",
        "DIMEXE": "Méretsegédvonal túlnyúlása",
        "DIMEXO": "Méretsegédvonal origótól való távolsága",
        "DIMGAP": "Hely a méretvonal és a szöveg között",
        "DIMSCALE": "Általános léptéktényező",
        "DIMTOFL": "Vonal kikényszerítése méretsegédvonalak között",
        "DIMTXT": "Szövegmagasság",
        "DIMZIN": "A nulla letiltása"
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
        "SOLID": "Tömör kitöltés",
        "ANGLE": "Szög acél",
        "ANSI31": "ANSI vas, tégla, kőfal",
        "ANSI32": "ANSI acél",
        "ANSI33": "ANSI bronz, sárgaréz, vörösréz",
        "ANSI34": "ANSI műanyag, gumi",
        "ANSI35": "ANSI tűzálló tégla, kemence bélésanyag",
        "ANSI36": "ANSI márvány, pala, üveg",
        "ANSI37": "ANSI ólom, cink, magnézium, hang/hő/elekt. szigetelés",
        "ANSI38": "ANSI alumínium",
        "LINE": "Párhuzamos vízszintes vonalak",
        "NET": "Vízszintes / függőleges háló",
        "NET3": "Hálózat minta 0-60-120",
        "DASH": "Szaggatott vonalak",
        "SQUARE": "Kis négyszögek",
        "STEEL": "Acél",
        "BRICK": "Tégla vagy falszerű felület",
        "CROSS": "Kereszt sorozat",
        "ZIGZAG": "Lépcsőzetes minta",
        "HONEY": "Méhsejt minta",
        "EARTH": "Föld vagy talaj (földalatti)",
        "DOTS": "Pont sorozat",
        "AR-SAND": " Elszórt pont minta",
        "AR-CONC": " Terméskő minta"
      }
    },
    "defaults": {
      "layer": [
        "Fólia",
        [
          "n"
        ]
      ],
      "textStyle": [
        "stílus",
        [
          "n"
        ]
      ],
      "copyOf": [
        "Másolat - ",
        [
          "name"
        ]
      ],
      "fileName": [
        "rajz-",
        [
          "date"
        ]
      ],
      "drawing": [
        "Rajz",
        [
          "n"
        ],
        ".dwg"
      ]
    }
  }
}
