// Generated from pt-BR.json by `npm run locales`. Do not edit.
import type { EngineLocale } from "./types"

export const ptBR: EngineLocale = {
  "tag": "pt-BR",
  "interface": {
    "tool": {
      "rotate3d": "Rotação 3D",
      "move3d": "Mover 3D",
      "mesh3d": "Malha 3D",
      "select": "Selecionar",
      "line": "Linha",
      "polyline": "Polilinha",
      "polyline3d": "Polilinha 3D",
      "circle": "Círculo",
      "circlediameter": "Círculo por diâmetro",
      "circle2p": "Círculo por 2 pontos",
      "circle3p": "Círculo por 3 pontos",
      "arc": "Arco",
      "arcsce": "Arco início, centro, fim",
      "arccse": "Arco centro, início, fim",
      "ellipse": "Elipse",
      "ellipsecenter": "Elipse por centro",
      "ellipsearc": "Arco elíptico",
      "spline": "Spline",
      "splinedit": "Editar spline",
      "pedit": "Editar polilinha",
      "splinefit": "Ajustar a spline",
      "splinecv": "VC da spline",
      "rectangle": "Retângulo",
      "polygon": "Polígono",
      "hatch": "Hachura",
      "hatchedit": "Editar hachura (linha de comando)",
      "block": "Criar bloco",
      "insert": "Inserir bloco",
      "attedit": "Editar atributos",
      "attdef": "Definir atributos",
      "attdisp": "Exibir atributo",
      "purge": "Eliminar",
      "text": "Texto",
      "mtext": "Texto multilinha",
      "textedit": "Editar texto",
      "dimlinear": "Linear",
      "dimaligned": "Alinhada",
      "dimhorizontal": "Horizontal",
      "dimvertical": "Vertical",
      "dimrotated": "Rotacionada",
      "dimradius": "Raio",
      "dimdiameter": "Diâmetro",
      "dimangular": "Angular",
      "dimbaseline": "Linha de base",
      "dimcontinue": "Continuar",
      "dimspace": "Ajustar espaço",
      "offset": "Deslocamento",
      "move": "Mover",
      "copy": "Copiar",
      "stretch": "Esticar",
      "rotate": "Rotacionar",
      "scale": "Escala",
      "mirror": "Espelhar",
      "arraycommand": "Matriz",
      "array": "Matriz retangular",
      "arraypolar": "Matriz polar",
      "arraypath": "Matriz de caminho",
      "trim": "Aparar",
      "extend": "Estender",
      "fillet": "Concordância",
      "chamfer": "Chanfro",
      "erase": "Apagar",
      "explode": "Explodir",
      "join": "Unir",
      "break": "Quebrar",
      "breakatpoint": "Quebrar em um ponto",
      "matchprop": "Corresponder propriedades",
      "chprop": "Alterar propriedades",
      "copyclip": "Copiar",
      "cutclip": "Recortar",
      "copybase": "Copiar com ponto base",
      "paste": "Colar",
      "measure": "Medir",
      "measurearea": "Área",
      "id": "Ponto de identificação",
      "list": "Lista",
      "massprop": "Região/Propriedades de massa",
      "zoom": "Zoom",
      "pan": "Pan",
      "dashpan": "Pan por pontos",
      "dashdimstyle": "Estilo de cota (linha de comando)",
      "ucs": "UCS",
      "ucsicon": "Ícone UCS",
      "fill": "Preencher",
      "ucsiconvariable": "Ícone UCS (variável)",
      "plan": "Vista em planta",
      "elev": "Elevação",
      "vpoint": "Ponto de vista",
      "view": "Vistas predefinidas",
      "orbit": "Órbita 3D",
      "navvcube": "ViewCube",
      "vscurrent": "Estilos visuais",
      "regen": "Regenerar",
      "regenall": "Regenerar tudo",
      "ltscale": "Escala do tipo de linha",
      "auprec": "Precisão do ângulo",
      "setvar": "Variáveis de sistema",
      "undo": "Desfazer",
      "mredo": "Refazer múltiplo",
      "osnap": "Modos de snap ao objeto",
      "color": "Cor",
      "linetype": "Tipo de linha",
      "dashlayer": "Camada (linha de comando)",
      "lweight": "Espessura de linha",
      "snap": "Modo snap",
      "region": "Região",
      "union": "União",
      "subtract": "Subtrair",
      "box": "Caixa",
      "wedge": "Cunha",
      "pyramid": "Pirâmide",
      "cylinder": "Cilindro",
      "cone": "Cone",
      "sphere": "Esfera",
      "torus": "Toroide",
      "intersect": "Intersecção",
      "extrude": "Extrusão",
      "revolve": "Revolução",
      "loft": "Elevar",
      "sweep": "Varredura",
      "presspull": "Pressionar/Puxar",
      "slice": "Fatiar",
      "section": "Corte",
      "filletedge": "Aresta de concordância",
      "chamferedge": "Chanfrar aresta",
      "solidedit": "Editar sólidos",
      "solideditextrude": "Extrusão nas faces",
      "solideditmove": "Mover faces",
      "solideditrotate": "Rotacionar faces",
      "solideditoffset": "Deslocar faces",
      "solidedittaper": "Afilar faces",
      "solideditdelete": "Excluir faces",
      "solideditcopy": "Copiar faces",
      "point": "Múltiplos pontos",
      "divide": "Dividir",
      "measuresegments": "Medir",
      "ptype": "Estilo de ponto",
      "solid": "Sólido 2D",
      "face3d": "Face 3D",
      "leader": "Linha de chamada",
      "mleader": "Linha de chamada múltipla",
      "wipeout": "Cobertura",
      "xline": "Linha de construção",
      "ray": "Raio",
      "minsert": "InserirM bloco"
    },
    "description": {
      "U": "Desfaz a última ação",
      "REDO": "Refaz a última ação desfeita",
      "SNAP": "Restringe o cursor aos incrementos de snap",
      "-OSNAP": "Define os modos de snap ao objeto em execução",
      "FROM": "Seleciona um ponto deslocado a partir de um ponto base",
      "NEW": "Inicia um desenho novo",
      "QNEW": "Inicia um desenho novo",
      "QSAVE": "Salva o desenho em um arquivo",
      "SAVEAS": "Salva o desenho em um arquivo com outro nome",
      "SAVE": "Salva o desenho em um arquivo",
      "OPEN": "Abre um arquivo de desenho",
      "DXFIN": "Abre um arquivo DXF",
      "DXFOUT": "Salva o desenho como arquivo DXF",
      "PASTECLIP": "Cola o conteúdo da área de transferência no desenho",
      "DIMSTYLE": "Cria e modifica estilos de cota",
      "STYLE": "Cria e modifica estilos de texto",
      "INSERT": "Insere um bloco a partir da paleta Blocos",
      "BLOCKSPALETTE": "Exibe a paleta Blocos",
      "PURGE": "Remove as definições de bloco não usadas",
      "LAYER": "Gerencia as camadas e as propriedades de camada",
      "LAYERCLOSE": "Fecha o Gerenciador de propriedades de camada",
      "PROPERTIES": "Exibe as propriedades dos objetos selecionados",
      "PROPERTIESCLOSE": "Fecha a paleta Propriedades",
      "UNITS": "Controla a precisão e o formato de exibição das coordenadas e das distâncias",
      "CLEANSCREENON": "Remove da tela as barras de ferramentas e as paletas",
      "CLEANSCREENOFF": "Restaura a tela como estava antes de Limpar tela",
      "RIBBON": "Exibe a faixa de opções",
      "RIBBONCLOSE": "Oculta a faixa de opções"
    },
    "snap": {
      "endpoint": "Ponto final",
      "midpoint": "Meio",
      "center": "Centro",
      "node": "Ponto",
      "intersection": "Intersecção",
      "apparentIntersection": "Intersecção aparente",
      "perpendicular": "Perpendicular",
      "tangent": "Tangente",
      "insertion": "Inserção",
      "extension": "Extensão",
      "parallel": "Paralela",
      "quadrant": "Quadrante",
      "nearest": "Mais próximo"
    },
    "color": {
      "red": "Vermelho",
      "yellow": "Amarelo",
      "green": "Verde",
      "cyan": "Ciano",
      "blue": "Azul",
      "magenta": "Magenta",
      "white": "Branco"
    },
    "byLayer": "PorCamada",
    "colorNumber": [
      "Cor ",
      [
        "index"
      ]
    ],
    "view": {
      "Top": "Superior",
      "Bottom": "Inferior",
      "Front": "Frontal",
      "BAck": "Posterior",
      "Left": "Esquerda",
      "Right": "Direita",
      "SWiso": "Isométrico SO",
      "SEiso": "Isométrico SE",
      "NEiso": "Isométrico NE",
      "NWiso": "Isométrico NO",
      "custom": "Vista personalizada"
    },
    "visualStyle": {
      "2dWireframe": "Estrutura de arame 2D",
      "hidden": "Oculto",
      "conceptual": "Conceitual"
    },
    "visualStyleFast": "(Rápido)",
    "viewCube": {
      "face": {
        "top": "SUPERIOR",
        "bottom": "INFERIOR",
        "front": "FRONTAL",
        "back": "POSTERIOR",
        "left": "ESQUERDA",
        "right": "DIREITA"
      },
      "compass": {
        "N": "N",
        "E": "L",
        "S": "S",
        "W": "O"
      }
    },
    "entity": {
      "polygonMesh": [
        [
          "count",
          2,
          {
            "one": "Malha poligonal",
            "other": "Malhas poligonais"
          }
        ]
      ],
      "line": [
        [
          "count",
          2,
          {
            "one": "Linha",
            "other": "Linhas"
          }
        ]
      ],
      "circle": [
        [
          "count",
          2,
          {
            "one": "Círculo",
            "other": "Círculos"
          }
        ]
      ],
      "arc": [
        [
          "count",
          2,
          {
            "one": "Arco",
            "other": "Arcos"
          }
        ]
      ],
      "ellipse": [
        [
          "count",
          2,
          {
            "one": "Elipse",
            "other": "Elipses"
          }
        ]
      ],
      "spline": [
        [
          "count",
          2,
          {
            "one": "Spline",
            "other": "Splines"
          }
        ]
      ],
      "polyline": [
        [
          "count",
          2,
          {
            "one": "Polilinha",
            "other": "Polilinhas"
          }
        ]
      ],
      "polyline3d": [
        [
          "count",
          2,
          {
            "one": "Polilinha 3D",
            "other": "Polilinhas 3D"
          }
        ]
      ],
      "text": [
        [
          "count",
          2,
          {
            "one": "Texto",
            "other": "Textos"
          }
        ]
      ],
      "mtext": [
        [
          "count",
          2,
          {
            "one": "TextoM",
            "other": "TextosM"
          }
        ]
      ],
      "attdef": [
        [
          "count",
          2,
          {
            "one": "Definição de atributo",
            "other": "Definições de atributo"
          }
        ]
      ],
      "dimension": [
        [
          "count",
          2,
          {
            "one": "Cota",
            "other": "Cotas"
          }
        ]
      ],
      "hatch": [
        [
          "count",
          2,
          {
            "one": "Hachura",
            "other": "Hachuras"
          }
        ]
      ],
      "insert": [
        [
          "count",
          2,
          {
            "one": "Referência de bloco",
            "other": "Referências de bloco"
          }
        ]
      ],
      "solid3d": [
        [
          "count",
          2,
          {
            "one": "Sólido 3D",
            "other": "Sólidos 3D"
          }
        ]
      ],
      "region": [
        [
          "count",
          2,
          {
            "one": "Região",
            "other": "Regiões"
          }
        ]
      ],
      "point": [
        [
          "count",
          2,
          {
            "one": "Ponto",
            "other": "Pontos"
          }
        ]
      ],
      "solid2d": [
        [
          "count",
          2,
          {
            "one": "Sólido",
            "other": "Sólidos"
          }
        ]
      ],
      "face3d": [
        [
          "count",
          2,
          {
            "one": "Face 3D",
            "other": "Faces 3D"
          }
        ]
      ],
      "leader": [
        [
          "count",
          2,
          {
            "one": "Linha de chamada",
            "other": "Linhas de chamada"
          }
        ]
      ],
      "wipeout": [
        [
          "count",
          2,
          {
            "one": "Cobertura",
            "other": "Coberturas"
          }
        ]
      ],
      "image": [
        [
          "count",
          2,
          {
            "one": "Imagem raster",
            "other": "Imagens raster"
          }
        ]
      ],
      "table": [
        [
          "count",
          2,
          {
            "one": "Tabela",
            "other": "Tabelas"
          }
        ]
      ],
      "mleader": [
        [
          "count",
          2,
          {
            "one": "Linha de chamada múltipla",
            "other": "Linhas de chamada múltiplas"
          }
        ]
      ],
      "xline": [
        [
          "count",
          2,
          {
            "one": "Linha infinita",
            "other": "Linhas infinitas"
          }
        ]
      ],
      "ray": [
        [
          "count",
          2,
          {
            "one": "Linha semi-infinita",
            "other": "Linhas semi-infinitas"
          }
        ]
      ]
    },
    "array": {
      "rectangular": "Matriz (Retangular)",
      "polar": "Matriz (Polar)",
      "path": "Matriz (Caminho)"
    },
    "property": {
      "title": {
        "ellipticalArc": "Arco elíptico",
        "objects": [
          [
            "count",
            2,
            {
              "one": [
                0,
                " objeto"
              ],
              "other": [
                0,
                " objetos"
              ]
            }
          ]
        ],
        "all": [
          "Todos (",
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
        "linearDimension": "Cota rotacionada",
        "alignedDimension": "Cota alinhada",
        "angularDimension": "Cota angular",
        "radiusDimension": "Cota radial",
        "diameterDimension": "Cota de diâmetro",
        "minsert": "InserirM bloco"
      },
      "group": {
        "mesh": "Malha",
        "geometry": "Geometria",
        "solidHistory": "Histórico do sólido",
        "endpoints": "Pontos finais",
        "center": "Centro",
        "text": "Texto",
        "position": "Posição",
        "dimension": "Cota",
        "definitionPoints": "Pontos de definição",
        "pattern": "Padrão",
        "block": "Bloco",
        "attributes": "Atributos",
        "misc": "Diversos",
        "dataPoints": "Pontos de dados",
        "linesArrows": "Linhas e setas",
        "fit": "Ajustar",
        "primaryUnits": "Unidades primárias"
      },
      "row": {
        "meshMClosed": "M fechado",
        "meshNClosed": "N fechado",
        "meshMDensity": "Densidade M",
        "meshNDensity": "Densidade N",
        "meshMVertexCount": "Contagem de vértices M",
        "meshNVertexCount": "Contagem de vértices N",
        "length": "Comprimento",
        "angle": "Ângulo",
        "deltaX": "Delta X",
        "deltaY": "Delta Y",
        "deltaZ": "Delta Z",
        "startX": "X inicial",
        "startY": "Y inicial",
        "startZ": "Z inicial",
        "endX": "X final",
        "endY": "Y final",
        "endZ": "Z final",
        "centerX": "Centro X",
        "centerY": "Centro Y",
        "centerZ": "Centro Z",
        "radius": "Raio",
        "diameter": "Diâmetro",
        "circumference": "Circunferência",
        "area": "Área",
        "normalX": "Normal X",
        "normalY": "Normal Y",
        "normalZ": "Normal Z",
        "x": "X",
        "y": "Y",
        "z": "Z",
        "elevation": "Elevação",
        "thickness": "Espessura",
        "linetypeScale": "Escala do tipo de linha",
        "startAngle": "Ângulo inicial",
        "endAngle": "Ângulo final",
        "totalAngle": "Ângulo total",
        "arcLength": "Comprimento do arco",
        "majorRadius": "Raio maior",
        "minorRadius": "Raio menor",
        "radiusRatio": "Proporção do raio",
        "majorAxisVectorX": "Vetor X do eixo maior",
        "majorAxisVectorY": "Vetor Y do eixo maior",
        "majorAxisVectorZ": "Vetor Z do eixo maior",
        "minorAxisVectorX": "Vetor X do eixo menor",
        "minorAxisVectorY": "Vetor Y do eixo menor",
        "minorAxisVectorZ": "Vetor Z do eixo menor",
        "vertices": "Vértices",
        "segments": "Segmentos",
        "solidType": "Tipo de sólido",
        "baseRadius": "Raio da base",
        "topRadius": "Raio superior",
        "sides": "Lados",
        "elliptical": "Elíptico",
        "baseMajorRadius": "Raio da base maior",
        "baseMinorRadius": "Raio da base menor",
        "topMajorRadius": "Raio superior maior",
        "topMinorRadius": "Raio superior menor",
        "torusRadius": "Raio do toroide",
        "tubeRadius": "Raio do tubo",
        "currentVertex": "Vértice atual",
        "vertex": "Vértice",
        "startSegmentWidth": "Largura inicial do segmento",
        "endSegmentWidth": "Largura do segmento final",
        "globalWidth": "Largura global",
        "closed": "Fechado",
        "contents": "Conteúdo",
        "justify": "Justificar",
        "height": "Altura",
        "taperAngle": "Ângulo de conicidade",
        "angleOfRevolution": "Ângulo de revolução",
        "axisDirectionX": "Direção eixo X",
        "axisDirectionY": "Direção eixo Y",
        "axisDirectionZ": "Direção eixo Z",
        "profileRotation": "Rotação do perfil",
        "bank": "Inclinação",
        "twistAlongPath": "Girar ao longo do caminho",
        "scaleAlongPath": "Escala ao longo do caminho",
        "sweepLength": "Comprimento",
        "history": "Histórico",
        "rotation": "Rotação",
        "lineSpaceFactor": "Fator de espaçamento de linha",
        "lineSpaceDistance": "Distância de espaçamento de linha",
        "lineSpaceStyle": "Estilo de espaçamento de linha",
        "definedWidth": "Largura definida",
        "textHeight": "Altura do texto",
        "textAlignmentX": "Alinhamento de texto X",
        "textAlignmentY": "Alinhamento de texto Y",
        "textAlignmentZ": "Alinhamento de texto Z",
        "measurement": "Medição",
        "textOverride": "Sobrepor texto",
        "type": "Tipo",
        "vertexX": "Vértice X",
        "vertexY": "Vértice Y",
        "vertexZ": "Vértice Z",
        "fitSmooth": "Ajustar/Suavizar",
        "firstX": "Primeiro X",
        "firstY": "Primeiro Y",
        "secondX": "Segundo X",
        "secondY": "Segundo Y",
        "pattern": "Padrão",
        "scale": "Escala",
        "boundaries": "Limites",
        "patternName": "Nome do padrão",
        "annotative": "Anotativo",
        "originX": "Origem X",
        "originY": "Origem Y",
        "associative": "Associativa",
        "islandDetectionStyle": "Estilo de detecção de ilha",
        "edge1": "Aresta 1",
        "edge2": "Aresta 2",
        "edge3": "Aresta 3",
        "edge4": "Aresta 4",
        "gradientName": "Nome do gradiente",
        "color1": "Cor 1",
        "color2": "Cor 2",
        "gradientAngle": "Ângulo do gradiente",
        "centered": "Centralizado",
        "cumulativeArea": "Área cumulativa",
        "name": "Nome",
        "tag": "Identificador",
        "prompt": "Prompt",
        "value": "Valor",
        "invisible": "Invisível",
        "constant": "Constante",
        "verify": "Verificar",
        "preset": "Predefinir",
        "lockPosition": "Bloquear posição",
        "method": "Método",
        "degree": "Grau",
        "knotParameterization": "Parametrização do nó",
        "numberOfFitPoints": "Número de pontos de ajuste",
        "currentFitPoint": "Ponto de ajuste atual",
        "fitPointX": "Ponto de ajuste X",
        "fitPointY": "Ponto de ajuste Y",
        "fitPointZ": "Ponto de ajuste Z",
        "numberOfControlPoints": "Número de pontos de controle",
        "currentControlPoint": "Ponto de controle atual",
        "controlPointX": "Ponto de controle X",
        "controlPointY": "Ponto de controle Y",
        "controlPointZ": "Ponto de controle Z",
        "weight": "Peso",
        "width": "Largura",
        "cvFrame": "Quadro do VC",
        "periodic": "Periódico",
        "planar": "Plana",
        "startTangentVectorX": "Vetor X da tangente inicial",
        "startTangentVectorY": "Vetor Y da tangente inicial",
        "startTangentVectorZ": "Vetor Z da tangente inicial",
        "endTangentVectorX": "Vetor X da tangente final",
        "endTangentVectorY": "Vetor Y da tangente final",
        "endTangentVectorZ": "Vetor Z da tangente final",
        "fitTolerance": "Tolerância de ajuste",
        "positionX": "Posição X",
        "positionY": "Posição Y",
        "positionZ": "Posição Z",
        "insertionPointX": "Ponto de inserção X",
        "insertionPointY": "Ponto de inserção Y",
        "insertionPointZ": "Ponto de inserção Z",
        "minsertColumns": "Colunas",
        "minsertColumnSpacing": "Espaçamento entre colunas",
        "minsertRows": "Linhas",
        "minsertRowSpacing": "Espaçamento entre linhas",
        "basePointX": "Ponto de referência X",
        "basePointY": "Ponto de referência Y",
        "basePointZ": "Ponto de referência Z",
        "secondPointX": "Segundo ponto X",
        "secondPointY": "Segundo ponto Y",
        "secondPointZ": "Segundo ponto Z",
        "directionVectorX": "Vetor X de direção",
        "directionVectorY": "Vetor Y de direção",
        "directionVectorZ": "Vetor Z de direção",
        "scaleX": "Escala X",
        "scaleY": "Escala Y",
        "scaleZ": "Escala Z",
        "showHistory": "Mostrar histórico",
        "baseX": "Base X",
        "baseY": "Base Y",
        "baseZ": "Base Z",
        "pathLength": "Comprimento do caminho",
        "columns": "Colunas",
        "columnSpacing": "Espaçamento entre colunas",
        "rows": "Linhas",
        "rowSpacing": "Espaçamento entre linhas",
        "rowElevationIncrement": "Incremento de elevação de linha",
        "levels": "Níveis",
        "levelSpacing": "Espaçamento entre níveis",
        "includedAxisAngle": "Ângulo do eixo incluso",
        "direction": "Direção",
        "items": "Itens",
        "angleBetweenItems": "Itens de ângulo intermediário",
        "fillAngle": "Ângulo de preenchimento",
        "rotateItems": "Rotacionar itens",
        "itemSpacing": "Espaçamento entre itens",
        "alignItems": "Alinhar itens",
        "arrowSize": "Tamanho da seta",
        "centerMarkSize": "Tamanho da marca de centro",
        "extLineExt": "Extensão da linha de extensão",
        "extLineOffset": "Deslocamento da linha de extensão",
        "textOffset": "Deslocamento do texto",
        "textPositionX": "Texto posição X",
        "textPositionY": "Texto posição Y",
        "textRotation": "Rotação do texto",
        "dimScaleOverall": "Escala de cota global",
        "decimalSeparator": "Separador decimal",
        "suppressTrailingZeros": "Suprimir zeros à direita",
        "precision": "Precisão",
        "perimeter": "Perímetro",
        "arrow": "Seta",
        "textPosVert": "Posição vertical do texto"
      },
      "value": {
        "meshFitNone": "Nenhuma",
        "fitQuadratic": "Quadrática",
        "fitCubic": "Cúbica",
        "fitBezier": "Bezier",
        "yes": "Sim",
        "no": "Não",
        "none": "—",
        "fitNone": "Nenhuma",
        "atLeast": "Pelo menos",
        "exactly": "Exatamente",
        "fitPoints": "Ajustar",
        "controlVertices": "Vértices de controle",
        "box": "Caixa",
        "wedge": "Cunha",
        "pyramid": "Pirâmide",
        "inscribed": "Inscrito",
        "circumscribed": "Circunscrito",
        "cylinder": "Cilindro",
        "cone": "Cone",
        "sphere": "Esfera",
        "torus": "Toroide",
        "chord": "Banzo",
        "sqrtChord": "RaizQuadBanzo",
        "uniform": "Uniforme",
        "custom": "Personalizado",
        "show": "Mostrar",
        "hide": "Ocultar",
        "counterClockwise": "Sentido anti-horário",
        "clockwise": "Sentido horário",
        "divide": "Dividir",
        "historyNone": "Nenhum",
        "measure": "Medir",
        "predefined": "Predefinido",
        "userDefined": "Definido pelo usuário",
        "customPattern": "Personalizado",
        "edgeVisible": "Visível",
        "edgeHidden": "Oculto",
        "gradient": "Gradiente",
        "gradientLinear": "Linear",
        "gradientCylinder": "Cilíndrica",
        "gradientInvCylinder": "Cilíndrica invertida",
        "gradientSpherical": "Esférica",
        "gradientHemispherical": "Hemisférica",
        "gradientCurved": "Curvada",
        "gradientInvSpherical": "Esférica invertida",
        "gradientInvHemispherical": "Hemisférica invertida",
        "gradientInvCurved": "Curvada invertida",
        "outer": "Externa",
        "extrusion": "Extrusão",
        "revolve": "Revolução",
        "loft": "Elevação",
        "sweep": "Varredura",
        "lineWithNoArrow": "Linha sem seta",
        "splineWithNoArrow": "Spline sem seta",
        "lineWithArrow": "Linha com seta",
        "splineWithArrow": "Spline com seta",
        "closedFilled": "Preenchido fechado",
        "centered": "Centralizado",
        "above": "Acima"
      },
      "justify": {
        "left": "Esquerda",
        "center": "Central",
        "right": "Direita",
        "middle": "Meio",
        "tl": "Superior esquerda",
        "tc": "Superior central",
        "tr": "Superior direita",
        "ml": "Meio esquerda",
        "mc": "Meio central",
        "mr": "Meio direita",
        "bl": "Inferior esquerda",
        "bc": "Inferior central",
        "br": "Inferior direita"
      },
      "dimensionKind": {
        "linear": "Linear",
        "aligned": "Alinhada",
        "angular": "Angular",
        "radius": "Raio",
        "diameter": "Diâmetro"
      }
    }
  },
  "commands": {
    "names": {
      "3DROTATE": [
        "ROTACIONAR3D"
      ],
      "3DMOVE": [
        "MOVER3D",
        "3M"
      ],
      "3DMESH": [
        "MALHA3D"
      ],
      "LINE": [
        "LINHA",
        "L"
      ],
      "XLINE": [
        "LINHAINF",
        "LINF"
      ],
      "RAY": [
        "RAIO"
      ],
      "PLINE": [
        "PLINHA",
        "PL"
      ],
      "3DFACE": [
        "FACE3D",
        "F3"
      ],
      "3DPOLY": [
        "POLI3D",
        "P3"
      ],
      "CIRCLE": [
        "CIRCULO",
        "CI"
      ],
      "CIRCLED": [
        "CIRCULOD"
      ],
      "CIRCLE2P": [
        "CIRCULO2P"
      ],
      "CIRCLE3P": [
        "CIRCULO3P"
      ],
      "ARC": [
        "ARCO",
        "A"
      ],
      "ARCSCE": [
        "ARCOICF"
      ],
      "ARCCSE": [
        "ARCOCIF"
      ],
      "ELLIPSE": [
        "ELIPSE",
        "EL"
      ],
      "ELLIPSEC": [
        "ELIPSEC"
      ],
      "ELLIPSEARC": [
        "ELIPSEARCO"
      ],
      "SPLINE": [
        "SPLINE",
        "SPL"
      ],
      "SPLINEDIT": [
        "EDITARSPLINE",
        "ESPL"
      ],
      "PEDIT": [
        "EDITARP",
        "EDP"
      ],
      "RECTANG": [
        "RETANGULO",
        "RET"
      ],
      "POLYGON": [
        "POLIGONO",
        "POL"
      ],
      "HATCH": [
        "HACHURA",
        "HC"
      ],
      "-HATCH": [
        "-HACHURA",
        "-H"
      ],
      "-HATCHEDIT": [
        "-EDITARHACH"
      ],
      "BLOCK": [
        "BLOCO",
        "CB",
        "ACADBLOCKDIALOG",
        "CRIARB",
        "DEFB"
      ],
      "-BLOCK": [
        "-BLOCO",
        "-CB"
      ],
      "INSERT": [
        "INSERIR",
        "I",
        "INSERIRURL",
        "INSERIRD"
      ],
      "-INSERT": [
        "-INSERIR",
        "-I"
      ],
      "MINSERT": [
        "INSERIRM"
      ],
      "ATTEDIT": [
        "EDITARATRIB",
        "EAT",
        "EATRIBD"
      ],
      "EATTEDIT": [
        "EDITARATRIBA"
      ],
      "ATTDEF": [
        "DEFATRIB",
        "DA",
        "DEFATR",
        "DEFATRIBD"
      ],
      "-ATTDEF": [
        "-DEFATRIB",
        "-DA",
        "-DEFATR"
      ],
      "ATTDISP": [
        "VISATRIB"
      ],
      "TEXT": [
        "TEXTO",
        "ETE",
        "ETEXTO"
      ],
      "-TEXT": [
        "-TEXTO"
      ],
      "MTEXT": [
        "TEXTOM",
        "T",
        "TXM"
      ],
      "-MTEXT": [
        "-TEXTOM",
        "-T"
      ],
      "TEXTEDIT": [
        "EDITARTEXTO",
        "TEDIT",
        "DDEDIT",
        "ED"
      ],
      "DIMLINEAR": [
        "COTALINEAR",
        "CLI",
        "DIMLIN"
      ],
      "DIMALIGNED": [
        "COTAALIN",
        "COA",
        "DIMALI"
      ],
      "DIMHORIZONTAL": [
        "COTAHORIZONTAL"
      ],
      "DIMVERTICAL": [
        "COTAVERTICAL"
      ],
      "DIMROTATED": [
        "COTAROTACIONADA"
      ],
      "DIMRADIUS": [
        "COTARAIOS",
        "CRA",
        "DIMRAD"
      ],
      "DIMDIAMETER": [
        "COTADIAMETRO",
        "CDI",
        "DIMDIA"
      ],
      "DIMANGULAR": [
        "COTAANG",
        "CANG",
        "DIMANG"
      ],
      "DIMBASELINE": [
        "COTALINBASE",
        "CLB",
        "DIMBASE"
      ],
      "DIMCONTINUE": [
        "COTASERIE",
        "CSE",
        "DIMCONT"
      ],
      "DIMSPACE": [
        "ESPACOCOTA"
      ],
      "OFFSET": [
        "DESLOCAMENTO"
      ],
      "MOVE": [
        "MOVER",
        "M"
      ],
      "COPY": [
        "COPIAR",
        "CO",
        "CP"
      ],
      "STRETCH": [
        "ESTICAR",
        "E"
      ],
      "ROTATE": [
        "ROTAC",
        "RO"
      ],
      "SCALE": [
        "ESCALA",
        "ES"
      ],
      "MIRROR": [
        "ESPELHAR",
        "ESP"
      ],
      "ARRAY": [
        "MATRIZ",
        "MA"
      ],
      "ARRAYRECT": [
        "MATRIZRETANG"
      ],
      "ARRAYPOLAR": [
        "MATRIZPOLAR"
      ],
      "ARRAYPATH": [
        "MATRIZCAMINHO"
      ],
      "TRIM": [
        "APARAR",
        "AP"
      ],
      "EXTEND": [
        "ESTENDER",
        "EST"
      ],
      "FILLET": [
        "CONCORD",
        "CNC"
      ],
      "CHAMFER": [
        "CHANFRO",
        "CHA"
      ],
      "EXPLODE": [
        "EXPLODIR",
        "X"
      ],
      "JOIN": [
        "UNIR",
        "UNE"
      ],
      "BREAK": [
        "QUEBRAR",
        "QU"
      ],
      "BREAKATPOINT": [
        "QUEBRAREMPONTO"
      ],
      "MATCHPROP": [
        "PROPIG",
        "PI",
        "PINTOR"
      ],
      "CHPROP": [
        "ALTPROP"
      ],
      "COPYCLIP": [
        "COPIACORTE"
      ],
      "CUTCLIP": [
        "RECORTAT"
      ],
      "COPYBASE": [
        "COPIABASE"
      ],
      "DIST": [
        "DIST",
        "DI"
      ],
      "AREA": [
        "AREA",
        "AA"
      ],
      "ID": [
        "ID"
      ],
      "LIST": [
        "LISTA",
        "LI",
        "LS",
        "MOSTRARMAT"
      ],
      "MASSPROP": [
        "PROPMASS"
      ],
      "ZOOM": [
        "ZOOM",
        "Z"
      ],
      "PAN": [
        "PAN",
        "P"
      ],
      "-PAN": [
        "-PAN",
        "-P"
      ],
      "ERASE": [
        "APAGAR",
        "APG",
        "DELETE"
      ],
      "U": [
        "D"
      ],
      "UNDO": [
        "DESFAZER"
      ],
      "REDO": [
        "REFAZER"
      ],
      "MREDO": [
        "REFAZERM"
      ],
      "SNAP": [
        "SNAP",
        "SN"
      ],
      "-OSNAP": [
        "-OSNAP",
        "-OS"
      ],
      "FROM": [
        "DE"
      ],
      "NEW": [
        "NOVO"
      ],
      "QNEW": [
        "NOVOR"
      ],
      "QSAVE": [
        "SALVARR"
      ],
      "SAVEAS": [
        "SALVARCOMO"
      ],
      "SAVE": [
        "SALVAR",
        "SALVARURL"
      ],
      "OPEN": [
        "ABRIR",
        "ABRIRURL",
        "OPENURL"
      ],
      "DXFIN": [
        "IMPDXF"
      ],
      "DXFOUT": [
        "EXPDXF"
      ],
      "PASTECLIP": [
        "COLARAT"
      ],
      "DIMSTYLE": [
        "ESTILOCOTA",
        "EC",
        "DIMSTY"
      ],
      "-DIMSTYLE": [
        "-ESTILOCOTA"
      ],
      "STYLE": [
        "ESTILO",
        "ET",
        "DDSTYLE"
      ],
      "BLOCKSPALETTE": [
        "PALETABLOCOS"
      ],
      "PURGE": [
        "ELIMINAR",
        "ELM"
      ],
      "-PURGE": [
        "-ELIMINAR",
        "-ELM"
      ],
      "LAYER": [
        "CAMADA",
        "CA",
        "LAYER",
        "DDLMODES"
      ],
      "LAYERCLOSE": [
        "FECHARCAMADA"
      ],
      "PROPERTIES": [
        "PROPRIEDADES",
        "ALT",
        "PROPS",
        "ALTPROPD",
        "MODIFICARD"
      ],
      "PROPERTIESCLOSE": [
        "FECHARPROP",
        "FPROP"
      ],
      "UCS": [
        "UCS",
        "UCSDD"
      ],
      "UCSICON": [
        "ICONEUCS"
      ],
      "FILL": [
        "PREENCHER"
      ],
      "PLAN": [
        "PLANTA"
      ],
      "ELEV": [
        "ELEV"
      ],
      "VPOINT": [
        "PONTOV",
        "VP"
      ],
      "-VPOINT": [
        "-PONTOV",
        "-VP"
      ],
      "VIEW": [
        "VISTA",
        "V",
        "VISTADD"
      ],
      "-VIEW": [
        "-VISTA",
        "-V"
      ],
      "3DORBIT": [
        "ORBITA3D",
        "O3D"
      ],
      "NAVVCUBE": [
        "CUBONAV",
        "CUBE"
      ],
      "VSCURRENT": [
        "EVATUAL",
        "EVA"
      ],
      "REGEN": [
        "REGEN",
        "RG"
      ],
      "REGENALL": [
        "REGENTUDO",
        "RGT"
      ],
      "UNITS": [
        "UNIDADES",
        "UN",
        "UNIDADESD"
      ],
      "LTSCALE": [
        "ESCALATL",
        "ETL"
      ],
      "AUPREC": [
        "AUPREC"
      ],
      "SETVAR": [
        "DEFVAR",
        "DEF"
      ],
      "CLEANSCREENON": [
        "TELALIMPAATIV"
      ],
      "CLEANSCREENOFF": [
        "TELALIMPADESAT"
      ],
      "RIBBON": [
        "FAIXAOPCOES"
      ],
      "RIBBONCLOSE": [
        "FECHARFAIXAOPCOES"
      ],
      "COLOR": [
        "COR",
        "C",
        "COLOUR",
        "CORDIAG"
      ],
      "-COLOR": [
        "-COR"
      ],
      "LINETYPE": [
        "TIPOLINHA",
        "TL",
        "DDLTYPE"
      ],
      "-LINETYPE": [
        "-TIPOLINHA",
        "-TL"
      ],
      "-LAYER": [
        "-CAMADA",
        "-CA"
      ],
      "LWEIGHT": [
        "ESPLINHA",
        "ESL"
      ],
      "-LWEIGHT": [
        "-ESPLINHA"
      ],
      "BOX": [
        "CAIXA"
      ],
      "WEDGE": [
        "CUNHA",
        "CN"
      ],
      "PYRAMID": [
        "PIRAMIDE",
        "PIR"
      ],
      "CYLINDER": [
        "CILINDRO",
        "CIL"
      ],
      "CONE": [
        "CONE"
      ],
      "SPHERE": [
        "ESFERA"
      ],
      "TORUS": [
        "TOROIDE",
        "TORO"
      ],
      "REGION": [
        "REGIAO",
        "REG"
      ],
      "UNION": [
        "UNIAO",
        "U"
      ],
      "SUBTRACT": [
        "SUBTRAIR",
        "SU"
      ],
      "INTERSECT": [
        "INTERSEC",
        "INT"
      ],
      "EXTRUDE": [
        "EXTRUSAO",
        "EX"
      ],
      "REVOLVE": [
        "REVOLUCAO",
        "REV"
      ],
      "LOFT": [
        "ELEVAR"
      ],
      "SWEEP": [
        "VARREDURA"
      ],
      "PRESSPULL": [
        "PRESSIONARPUXAR"
      ],
      "SLICE": [
        "FATIAR",
        "FAT"
      ],
      "SECTION": [
        "CORTE",
        "SECAO"
      ],
      "FILLETEDGE": [
        "ARESTACONCORD"
      ],
      "CHAMFEREDGE": [
        "CHANFRARARESTA"
      ],
      "SOLIDEDIT": [
        "EDITARSOLIDO"
      ],
      "POINT": [
        "PONTO",
        "PO"
      ],
      "DIVIDE": [
        "DIVIDIR",
        "DIV"
      ],
      "MEASURE": [
        "MEDIDA",
        "ME"
      ],
      "PTYPE": [
        "TIPOP",
        "TIP",
        "DDPTYPE",
        "TIPOPD"
      ],
      "SOLID": [
        "SÓLIDO"
      ],
      "LEADER": [
        "LINHACHAM",
        "LCHAM",
        "LEAD"
      ],
      "MLEADER": [
        "LINCHMULT",
        "MLD"
      ],
      "WIPEOUT": [
        "COBERTURA"
      ]
    },
    "keywords": {
      "3DROTATE": {
        "Copy": "Cópia",
        "Reference": "Referência",
        "Points": "Pontos"
      },
      "3DMOVE": {
        "Displacement": "Deslocamento",
        "Base point": "Ponto",
        "Copy": "Copiar",
        "Undo": "Desfazer",
        "eXit": "saIr"
      },
      "XLINE": {
        "Hor": "Hor",
        "Ver": "Ver",
        "Ang": "Ang",
        "Bisect": "Bisec",
        "Offset": "Deslocamento",
        "Reference": "Referência",
        "Through": "PAssagem",
        "Thru": "Passag"
      },
      "-OSNAP": {
        "ENDpoint": "pONto",
        "MIDpoint": "MEIo",
        "CENter": "CENtro",
        "NODe": "PONto",
        "QUAdrant": "QUAdrante",
        "INTersection": "INTersecção",
        "EXTension": "EXTensão",
        "INSertion": "INSerção",
        "PERpendicular": "PERpendicular",
        "TANgent": "TANgente",
        "NEArest": "MAIspróximo",
        "APParent": "APArente",
        "PARallel": "PARalela",
        "NONe": "NENhum",
        "OFF": "Desativado"
      },
      "LINE": {
        "Close": "Fechar",
        "Undo": "Desfazer"
      },
      "3DFACE": {
        "Invisible": "Invisível"
      },
      "3DPOLY": {
        "Close": "Fechar",
        "Undo": "Desfazer"
      },
      "PLINE": {
        "Arc": "Arco",
        "Line": "LInha",
        "Close": "Fechar",
        "Halfwidth": "Meialargura",
        "Undo": "Desfazer",
        "Width": "LArgura",
        "Angle": "âNgulo",
        "Center": "CEntro",
        "Direction": "DIreção",
        "Radius": "Raio",
        "Second pt": "Segundo pto",
        "Length": "Comprimento"
      },
      "ARC": {
        "Center": "Ce"
      },
      "MOVE": {
        "Displacement": "Deslocamento"
      },
      "COPY": {
        "Displacement": "Deslocamento",
        "Exit": "Sair",
        "Undo": "Desfazer"
      },
      "STRETCH": {
        "Displacement": "Deslocamento"
      },
      "ARCSCE": {
        "Center": "Ce"
      },
      "CIRCLE": {
        "3P": "3P",
        "2P": "2P",
        "Ttr": "Ttr",
        "Diameter": "Diâmetro"
      },
      "CIRCLED": {
        "3P": "3P",
        "2P": "2P",
        "Ttr": "Ttr"
      },
      "FILL": {
        "0": "0",
        "1": "1",
        "ON": "Ativado",
        "OFF": "Desativado"
      },
      "ELLIPSE": {
        "Arc": "Arco",
        "Center": "Centro",
        "Centre": "Meio",
        "Rotation": "Rotação",
        "Included angle": "Interno",
        "Parameter": "Parâmetro",
        "Angle": "ângUlo"
      },
      "ELLIPSEC": {
        "Arc": "Arco",
        "Center": "Centro",
        "Centre": "Meio",
        "Rotation": "Rotação",
        "Included angle": "Interno",
        "Parameter": "Parâmetro",
        "Angle": "ângUlo"
      },
      "ELLIPSEARC": {
        "Arc": "Arco",
        "Center": "Centro",
        "Centre": "Meio",
        "Rotation": "Rotação",
        "Included angle": "Interno",
        "Parameter": "Parâmetro",
        "Angle": "ângUlo"
      },
      "SPLINE": {
        "Method": "Método",
        "Knots": "Nós",
        "Degree": "Grau",
        "Fit": "Ajustar",
        "CV": "VC",
        "Chord": "Banzo",
        "Square root": "Raiz",
        "Uniform": "Uniforme",
        "start Tangency": "Tangência",
        "end Tangency": "Tangência",
        "Undo": "Desfazer",
        "Close": "Fechar",
        "Object": "Objeto"
      },
      "SPLINEDIT": {
        "Close": "Fechar",
        "Open": "Abrir",
        "Join": "Unir",
        "Fit data": "AJustar",
        "Data": "DAdos",
        "Edit vertex": "Editar",
        "convert to Polyline": "Polilinha",
        "Reverse": "REverter",
        "R": "R",
        "Undo": "Desfazer",
        "eXit": "saIr",
        "X": "X",
        "Toggle": "Alternar",
        "Add": "Adicionar",
        "Delete": "EXcluir",
        "Move": "Mover",
        "Purge": "ELiminar",
        "Tangents": "Tangentes",
        "Elevate order": "Elevação",
        "Order": "Ordem",
        "Weight": "ESpessura",
        "Next": "Próximo",
        "Previous": "Anterior",
        "Select point": "SElecionar",
        "Point": "Ponto",
        "System default": "Sistema",
        "Default": "Padrão",
        "After": "DEpois",
        "Before": "Antes"
      },
      "PEDIT": {
        "Smooth surface": "SUavizar",
        "Desmooth": "desfsuaViz",
        "Mclose": "fecharM",
        "Mopen": "abrirM",
        "Nclose": "fecharN",
        "Nopen": "abrirN",
        "Left": "Esquerda",
        "Right": "Direita",
        "Up": "aCima",
        "Down": "aBaixo",
        "Close": "Fechar",
        "Open": "Abrir",
        "Join": "Unir",
        "Width": "Largura",
        "Edit vertex": "Editar",
        "Ltype gen": "Tipolinha",
        "Reverse": "Reverter",
        "Undo": "Desfazer",
        "eXit": "Sair",
        "X": "X",
        "Multiple": "Múltiplo",
        "Yes": "Sim",
        "No": "Não",
        "Jointype": "Tipounião",
        "Extend": "Estender",
        "Add": "Adicionar",
        "Both": "aMbos",
        "ON": "Ativado",
        "OFF": "Desativado",
        "Next": "Próximo",
        "Previous": "Anterior",
        "Break": "Quebrar",
        "Insert": "Inserir",
        "Move": "Mover",
        "Regen": "Regenerar",
        "Straighten": "rEta",
        "Tangent": "Tangente",
        "Go": "Ir",
        "Fit": "AJustar",
        "Spline": "Spline",
        "Spline curve": "Spline",
        "Decurve": "desfCurva",
        "Defit": "DEsfajuste"
      },
      "BOX": {
        "Center": "Centro",
        "Cube": "CUbo",
        "Length": "COmprimento",
        "2Point": "2Pontos"
      },
      "WEDGE": {
        "Center": "Centro",
        "Cube": "CUbo",
        "Length": "COmprimento",
        "2Point": "2Pontos"
      },
      "PYRAMID": {
        "Edge": "Aresta",
        "Sides": "Lados",
        "Inscribed": "Inscrito",
        "Circumscribed": "Circunscrito",
        "2Point": "2Pontos",
        "Axis": "Eixo",
        "Top": "Raio"
      },
      "CYLINDER": {
        "3P": "3P",
        "2P": "2P",
        "Ttr": "Ttr",
        "Elliptical": "Elíptico",
        "Diameter": "Diâmetro",
        "Center": "Centro",
        "2Point": "2Pontos",
        "Axis": "Eixo"
      },
      "CONE": {
        "3P": "3P",
        "2P": "2P",
        "Ttr": "Ttr",
        "Elliptical": "Elíptico",
        "Diameter": "Diâmetro",
        "Center": "Centro",
        "2Point": "2Pontos",
        "Axis": "Eixo",
        "Top": "Raio"
      },
      "SPHERE": {
        "3P": "3P",
        "2P": "2P",
        "Ttr": "Ttr",
        "Diameter": "Diâmetro"
      },
      "TORUS": {
        "3P": "3P",
        "2P": "2P",
        "Ttr": "Ttr",
        "Diameter": "Diâmetro",
        "2Point": "2Pontos"
      },
      "MASSPROP": {
        "Yes": "Sim",
        "No": "Não"
      },
      "RECTANG": {
        "Chamfer": "CHanfro",
        "Elevation": "Elevação",
        "Fillet": "COncordância",
        "Thickness": "espessURa",
        "Area": "árEa",
        "Dimensions": "Dimensões",
        "Rotation": "Rotação",
        "Length": "Comprimento",
        "Width": "Largura",
        "Pick": "SElecionar"
      },
      "POLYGON": {
        "Edge": "Aresta",
        "Inscribed": "Inscrito",
        "Circumscribed": "Circunscrito"
      },
      "HATCH": {
        "Properties": "Propriedades",
        "Select objects": "Selecionar",
        "?": "?",
        "Solid": "Sólido",
        "Undo": "Desfazer",
        "Pick internal point": "Escolher"
      },
      "-HATCHEDIT": {
        "DIsassociate": "DESassociar",
        "Properties": "Propriedades",
        "CAncel": "canceLAr",
        "?": "?",
        "Solid": "Sólido"
      },
      "INSERT": {
        "?": "?",
        "Scale": "Escala",
        "Rotate": "Rotacionar"
      },
      "MINSERT": {
        "?": "?",
        "Scale": "Escala",
        "Rotate": "Rotacionar"
      },
      "BLOCK": {
        "?": "?",
        "Yes": "Sim",
        "No": "Não"
      },
      "ATTDEF": {
        "Invisible": "Invisível",
        "Constant": "Constante",
        "Verify": "Verificação",
        "Preset": "Predefinido",
        "Lock position": "Bloquear",
        "Justify": "Justificar",
        "Style": "Estilo",
        "Left": "Esquerda",
        "Center": "Centro",
        "Right": "Direita",
        "Middle": "Meio",
        "TL": "SEsquerda",
        "TC": "SCentral",
        "TR": "SDireita",
        "ML": "MEsquerda",
        "MC": "MCentral",
        "MR": "MDireita",
        "BL": "IEsquerda",
        "BC": "ICentral",
        "BR": "IDireita",
        "?": "?"
      },
      "ATTDISP": {
        "OFF": "Desativado",
        "Normal": "Normal",
        "ON": "Ativado"
      },
      "PURGE": {
        "Blocks": "Blocos",
        "LTypes": "TIposdelinha",
        "Yes": "Sim",
        "No": "Não"
      },
      "SNAP": {
        "ON": "Ativado",
        "OFF": "Desativado",
        "Aspect": "ASpecto"
      },
      "TEXT": {
        "Justify": "Justificar",
        "Style": "Estilo",
        "?": "?",
        "Left": "Esquerda",
        "Center": "Centro",
        "Right": "Direita",
        "Middle": "Meio",
        "TL": "SEsquerda",
        "TC": "SCentral",
        "TR": "SDireita",
        "ML": "MEsquerda",
        "MC": "MCentral",
        "MR": "MDireita",
        "BL": "IEsquerda",
        "BC": "ICentral",
        "BR": "IDireita"
      },
      "MTEXT": {
        "Height": "Altura",
        "Justify": "Justificar",
        "Line spacing": "Espaçamentodelinha",
        "Rotation": "Rotação",
        "Style": "eStilo",
        "?": "?",
        "Width": "Largura",
        "TL": "SE",
        "TC": "SC",
        "TR": "SD",
        "ML": "ME",
        "MC": "MC",
        "MR": "MD",
        "BL": "IE",
        "BC": "IC",
        "BR": "ID",
        "At least": "Pelomenos",
        "Exactly": "Exatamente"
      },
      "TEXTEDIT": {
        "Undo": "Desfazer",
        "Mode": "Modo",
        "Single": "Único",
        "Multiple": "Múltiplo"
      },
      "DIMLINEAR": {
        "Text": "Texto",
        "Angle": "âNgulo",
        "Horizontal": "Horizontal",
        "Vertical": "Vertical",
        "Rotated": "Rotacionada"
      },
      "DIMALIGNED": {
        "Text": "Texto",
        "Angle": "âNgulo"
      },
      "DIMHORIZONTAL": {
        "Text": "Texto",
        "Angle": "âNgulo"
      },
      "DIMVERTICAL": {
        "Text": "Texto",
        "Angle": "âNgulo"
      },
      "DIMROTATED": {
        "Text": "Texto",
        "Angle": "âNgulo"
      },
      "DIMRADIUS": {
        "Text": "Texto",
        "Angle": "âNgulo"
      },
      "DIMDIAMETER": {
        "Text": "Texto",
        "Angle": "âNgulo"
      },
      "DIMANGULAR": {
        "Text": "Texto",
        "Angle": "âNgulo"
      },
      "DIMBASELINE": {
        "Undo": "Desfazer",
        "Select": "Selecionar"
      },
      "DIMCONTINUE": {
        "Undo": "Desfazer",
        "Select": "Selecionar"
      },
      "DIMSPACE": {
        "Auto": "Auto"
      },
      "-DIMSTYLE": {
        "Save": "Salvar",
        "Restore": "Restaurar",
        "STatus": "STatus",
        "Variables": "Variáveis",
        "Apply": "Aplicar",
        "?": "?",
        "Yes": "Sim",
        "No": "Não"
      },
      "OFFSET": {
        "Through": "Através",
        "Thru": "aTé",
        "Erase": "aPagar",
        "Layer": "Camada",
        "Yes": "Sim",
        "No": "Não",
        "Current": "Atual",
        "Source": "Origem",
        "Exit": "Sair",
        "Multiple": "Múltiplo",
        "Undo": "Desfazer"
      },
      "ROTATE": {
        "Copy": "Cópia",
        "Reference": "Referência",
        "Points": "Pontos"
      },
      "SCALE": {
        "Copy": "Cópia",
        "Reference": "Referência",
        "Points": "Pontos"
      },
      "MIRROR": {
        "Yes": "Sim",
        "No": "Não"
      },
      "JOIN": {
        "Yes": "Sim",
        "No": "Não",
        "cLose": "Fechar"
      },
      "ARRAY": {
        "Rectangular": "Retangular",
        "PAth": "CAminho",
        "POlar": "POlar"
      },
      "ARRAYRECT": {
        "ASsociative": "ASsociativa",
        "COUnt": "CONtagem",
        "Spacing": "Espaçamento",
        "COLumns": "COLunas",
        "Rows": "Linhas",
        "Levels": "Níveis",
        "Total": "Total",
        "eXit": "saIr",
        "Unit cell": "Unidade",
        "Yes": "Sim",
        "No": "Não"
      },
      "ARRAYPOLAR": {
        "ASsociative": "ASsociativa",
        "Items": "itEns",
        "Angle between": "Ângulo",
        "Fill angle": "Preenchimento",
        "ROWs": "LINHAs",
        "ROTate items": "ROTacionar",
        "eXit": "saIr",
        "Yes": "Sim",
        "No": "Não"
      },
      "ARRAYPATH": {
        "ASsociative": "ASsociativa",
        "Method": "Método",
        "Items": "ITens",
        "Align items": "Alinhar",
        "eXit": "saIr",
        "Divide": "Dividir",
        "Measure": "Medir",
        "Fill entire path": "Preencha",
        "Yes": "Sim",
        "No": "Não"
      },
      "TRIM": {
        "Undo": "Desfazer",
        "Fence": "Cerca",
        "Crossing": "Intersecção",
        "eRase": "aPagar",
        "cuTting": "Arestas",
        "mOde": "mOdo",
        "Quick": "Rápido",
        "Standard": "Padrão",
        "Edge": "Aresta",
        "Extend": "Estender",
        "No extend": "Não",
        "Noextend": "Não"
      },
      "EXTEND": {
        "Undo": "Desfazer",
        "Fence": "Cerca",
        "Crossing": "Intersecção",
        "Boundary": "Arestas",
        "mOde": "mOdo",
        "Quick": "Rápido",
        "Standard": "Padrão",
        "Edge": "aResta",
        "Extend": "Estender",
        "No extend": "Não",
        "Noextend": "Não"
      },
      "FILLET": {
        "Undo": "Desfazer",
        "Polyline": "Polilinha",
        "Radius": "Raio",
        "Multiple": "Múltiplo",
        "Trim": "Aparar"
      },
      "CHAMFER": {
        "Undo": "desFazer",
        "Polyline": "Polilinha",
        "Distance": "Distância",
        "Multiple": "múlTiplo"
      },
      "BREAK": {
        "First point": "Primeiro"
      },
      "DIST": {
        "Multiple": "Múltiplo",
        "Close": "Fechar",
        "Length": "Comprimento",
        "Undo": "Desfazer",
        "Total": "Total",
        "Arc": "Arco",
        "Line": "Linha",
        "Angle": "âNgulo",
        "Center": "CEntro",
        "Direction": "Direção",
        "Radius": "Raio",
        "Second pt": "Segundo pto"
      },
      "AREA": {
        "Object": "Objeto",
        "Add": "Adicionar",
        "Subtract": "Subtrair",
        "Undo": "Desfazer",
        "Total": "Total",
        "Entity": "Entidade",
        "eXit": "saIr"
      },
      "ZOOM": {
        "All": "TOtal",
        "Extents": "ESTendido",
        "Previous": "Anterior",
        "Scale": "ESCala",
        "Window": "Janela",
        "Object": "Objeto"
      },
      "UCS": {
        "Yflip": "inverterY",
        "Xflip": "inverterX",
        "Next": "Próximo",
        "NAmed": "NOMeado",
        "OBject": "OBjeto",
        "Previous": "Anterior",
        "View": "Vista",
        "World": "Universal",
        "X": "X",
        "Y": "Y",
        "Z": "Z",
        "ZAxis": "eixOZ",
        "Object": "Objeto",
        "Restore": "Restaurar",
        "Save": "Salvar",
        "Delete": "Excluir",
        "?": "?",
        "Yes": "Sim",
        "No": "Não",
        "Origin": "Origem",
        "Face": "Face",
        "3point": "3pontos",
        "Entity": "ENtidade",
        "Move": "Mover",
        "orthoGraphic": "ORTogonal",
        "New": "Novo",
        "Top": "SUperior",
        "Bottom": "Inferior",
        "Front": "Frontal",
        "BAck": "POsterior",
        "Left": "ESquerdo",
        "Right": "Direito",
        "Zdepth": "profundidadeZ"
      },
      "UNDO": {
        "BEgin": "cOmeço",
        "End": "Fim",
        "Mark": "Marca",
        "Back": "Voltar",
        "Group": "Grupo",
        "Yes": "Sim",
        "No": "Não",
        "Auto": "Auto",
        "Control": "Controle",
        "All": "Todos",
        "None": "Nenhum",
        "One": "Um",
        "Combine": "COmbinar",
        "Layer": "CAmada",
        "ON": "Ativado",
        "OFF": "Desativado"
      },
      "MREDO": {
        "All": "Tudo",
        "Last": "úLtimo"
      },
      "UCSICON": {
        "ON": "ATIVADO",
        "OFF": "DESATIVADO",
        "Noorigin": "Sem",
        "ORigin": "Origem"
      },
      "PLAN": {
        "Current ucs": "Atual",
        "Ucs": "UCs",
        "World": "UNiversal",
        "?": "?"
      },
      "VPOINT": {
        "Rotate": "Rotacionar"
      },
      "VIEW": {
        "?": "?",
        "Delete": "Excluir",
        "Orthographic": "Ortogonal",
        "Restore": "Restaurar",
        "Save": "Salvar",
        "sEttings": "Configurações",
        "Window": "Janela",
        "Categorize": "caTegorizar",
        "lAyer": "CAmada",
        "Ucs": "Ucs",
        "Top": "SUperior",
        "Bottom": "Inferior",
        "Front": "Frontal",
        "BAck": "Posterior",
        "Left": "ESquerdo",
        "Right": "Direito",
        "SWiso": "isoSO",
        "SEiso": "isoSE",
        "NEiso": "isoNE",
        "NWiso": "isoNO",
        "Yes": "Sim",
        "No": "Não"
      },
      "NAVVCUBE": {
        "ON": "Ativar",
        "OFF": "Desativar"
      },
      "VSCURRENT": {
        "2dwireframe": "estruturadearame2d",
        "Hidden": "ocUlto",
        "Conceptual": "Conceitual",
        "3DHIDDEN": "3DOCULTO"
      },
      "SETVAR": {
        "?": "?",
        "ON": "Ativado",
        "OFF": "Desativado",
        "True": "Verdadeiro",
        "False": "Falso",
        "Yes": "Sim",
        "No": "Não"
      },
      "CHPROP": {
        "Color": "Cor",
        "LAyer": "CAmada",
        "LType": "TIpolinha",
        "ltScale": "escalaTL",
        "LWeight": "ESplinha",
        "Thickness": "espessURa",
        "Truecolor": "Truecolor",
        "BYLAYER": "PORCamada",
        "RED": "Vermelho",
        "YELLOW": "Amarelo",
        "GREEN": "Verde",
        "CYAN": "Ciano",
        "BLUE": "Azul",
        "MAGENTA": "Magenta",
        "WHITE": "Branco",
        "BYBLOCK": "PORBloco",
        "?": "?"
      },
      "COLOR": {
        "Truecolor": "Truecolor",
        "BYLAYER": "PORCamada",
        "RED": "Vermelho",
        "YELLOW": "Amarelo",
        "GREEN": "Verde",
        "CYAN": "Ciano",
        "BLUE": "Azul",
        "MAGENTA": "Magenta",
        "WHITE": "Branco",
        "BYBLOCK": "PORBloco"
      },
      "LINETYPE": {
        "?": "?",
        "Load": "Carregar",
        "Set": "Definir",
        "Yes": "Sim",
        "No": "Não",
        "BYLAYER": "PORCamada",
        "BYLayer": "PORCamada"
      },
      "LWEIGHT": {
        "?": "?",
        "BYLAYER": "PORCamada"
      },
      "-LAYER": {
        "?": "?",
        "Make": "CRiar",
        "Set": "DEFinir",
        "New": "Nova",
        "Rename": "Renomear",
        "ON": "Ativada",
        "OFF": "DESAtivada",
        "Color": "Cor",
        "Ltype": "Tipolinha",
        "LWeight": "ESPlinha",
        "LOck": "Bloquear",
        "Unlock": "DESBloquear",
        "DELete": "EXcluir",
        "Truecolor": "Truecolor",
        "RED": "Vermelho",
        "YELLOW": "Amarelo",
        "GREEN": "Verde",
        "CYAN": "Ciano",
        "BLUE": "Azul",
        "MAGENTA": "Magenta",
        "WHITE": "Branco",
        "Yes": "Sim",
        "No": "Não"
      },
      "EXTRUDE": {
        "MOde": "MOdo",
        "SOlid": "SÓlido",
        "SUrface": "SUperfície",
        "Direction": "Direção",
        "Path": "Caminho",
        "Taper": "COnicidade",
        "Expression": "Expressão",
        "Yes": "Sim",
        "No": "Não"
      },
      "REVOLVE": {
        "MOde": "MOdo",
        "SOlid": "SÓlido",
        "SUrface": "SUperfície",
        "Object": "Objeto",
        "X": "X",
        "Y": "Y",
        "Z": "Z",
        "STart": "INicial",
        "Reverse": "Reverter",
        "EXpression": "EXpressão",
        "Yes": "Sim",
        "No": "Não"
      },
      "SWEEP": {
        "MOde": "MOdo",
        "SOlid": "SÓlido",
        "SUrface": "SUperfície",
        "Alignment": "Alinhamento",
        "Base": "Base",
        "Scale": "Escala",
        "Twist": "GIrar",
        "Yes": "Sim",
        "No": "Não",
        "Reference": "Referência",
        "Expression": "Expressão",
        "Bank": "Inclinar",
        "EXpression": "EXpressão"
      },
      "LOFT": {
        "POint": "POntos",
        "Join": "Unir",
        "MOde": "MOdo",
        "SOlid": "SÓlido",
        "SUrface": "SUperfície",
        "Guides": "Guias",
        "Path": "Caminho",
        "Cross": "Somente",
        "Settings": "conFigurações",
        "COntinuity": "CONtinuidade",
        "Bulge": "Magnitude",
        "G0": "G0",
        "G1": "G1"
      },
      "PRESSPULL": {
        "Multiple": "Múltiplos"
      },
      "SLICE": {
        "Object": "Objeto",
        "Surface": "Superfície",
        "Zaxis": "eixoZ",
        "View": "Vista",
        "XY": "XY",
        "YZ": "YZ",
        "ZX": "ZX",
        "3points": "3pontos",
        "Both": "Ambos"
      },
      "SECTION": {
        "Object": "Objeto",
        "Zaxis": "eixoZ",
        "View": "Vista",
        "XY": "XY",
        "YZ": "YZ",
        "ZX": "ZX",
        "3points": "3pontos"
      },
      "FILLETEDGE": {
        "Chain": "Cadeia",
        "Loop": "Loop",
        "Radius": "Raio",
        "Edge": "Aresta",
        "Expression": "Expressão",
        "Accept": "Aceitar",
        "Next": "Próximo",
        "eXit": "saIr"
      },
      "CHAMFEREDGE": {
        "Loop": "Loop",
        "Distance": "Distância",
        "Edge": "Aresta",
        "Expression": "Expressão",
        "Accept": "Aceitar",
        "Next": "Próximo"
      },
      "SOLIDEDIT": {
        "Face": "Face",
        "Edge": "Aresta",
        "Body": "Corpo",
        "Undo": "Desfazer",
        "eXit": "Sair",
        "Extrude": "Extrusão",
        "Move": "Mover",
        "Rotate": "Rotacionar",
        "Offset": "desLocamento",
        "Taper": "Afilar",
        "Delete": "eXcluir",
        "Copy": "COpiar",
        "coLor": "Cor",
        "mAterial": "maTerial",
        "Remove": "Remover",
        "Add": "Adicionar",
        "ALL": "Todas",
        "Crossing": "Intersecção",
        "Fence": "Cerca",
        "CPolygon": "PIntersecção",
        "Path": "Caminho",
        "Axis": "Eixo",
        "View": "Vista",
        "Xaxis": "eixoX",
        "Yaxis": "eixoY",
        "Zaxis": "eixoZ",
        "2points": "2pontos",
        "Reference": "Referência"
      },
      "DIVIDE": {
        "Block": "Bloco",
        "Yes": "Sim",
        "No": "Não"
      },
      "MEASURE": {
        "Block": "Bloco",
        "Yes": "Sim",
        "No": "Não"
      },
      "LEADER": {
        "Annotation": "Anotação",
        "Format": "Formato",
        "Undo": "Desfazer",
        "Spline": "SPline",
        "STraight": "Reta",
        "Arrow": "SEta",
        "None": "Nenhum",
        "Exit": "Sair",
        "Copy": "Cópia",
        "Mtext": "textoM"
      },
      "MLEADER": {
        "Text": "Pré-inserir",
        "Landing": "Segmento",
        "Content": "Conteúdo",
        "Options": "Opções",
        "arrowHead": "linHa",
        "Mtext": "textoM",
        "End": "Fim",
        "Leader": "Linhadechamada",
        "lAnding": "dAlinhadechamada",
        "Maxpoints": "Máximodepontos",
        "First": "Primeiro",
        "Second": "Segundo",
        "eXit": "saIr",
        "Straight": "Reto",
        "sPline": "sPline",
        "None": "Nenhum",
        "Yes": "Sim",
        "No": "Não",
        "Block": "Bloco"
      },
      "WIPEOUT": {
        "Frames": "Molduras",
        "Polyline": "Polilinha",
        "Undo": "Desfazer",
        "Close": "Fechar",
        "ON": "Ativado",
        "OFF": "Desativado",
        "Display": "Exibir",
        "Yes": "Sim",
        "No": "Não"
      }
    },
    "promptKeywords": {
      "mleaderTextCornerOr": {
        "Text": "Pré-inserir",
        "arrowHead": "linHa",
        "Landing": "Segmento",
        "Options": "Opções"
      },
      "mleaderTextCornerOrTyped": {
        "arrowHead": "linHa",
        "Landing": "Segmento",
        "Options": "Opções"
      },
      "mleaderBlockInsertionOr": {
        "arrowHead": "Pontadeseta",
        "Landing": "Segmentodeconexão",
        "Options": "Opções"
      },
      "mleaderOption": {
        "Content": "Conteúdo"
      },
      "mleaderContentType": {
        "Mtext": "textoM",
        "None": "Nenhum"
      },
      "loftOption": {
        "MOde": "MOdo"
      },
      "extrudePathOr": {
        "Taper": "COnicidade"
      },
      "loftGuideProfiles": {
        "Join": "Unir"
      },
      "selectObjectsOrPickInternalPoint": {
        "Pick internal point": "Escolher",
        "Undo": "Desfazer"
      },
      "pickInternalPointOr": {
        "Select objects": "Selecionar",
        "Undo": "Desfazer"
      },
      "peditMeshOption": {
        "eXit": "SAir",
        "X": "SA",
        "Undo": "Desfazer"
      },
      "peditMeshVertexOption": {
        "Regen": "Regenerar",
        "Previous": "Anterior",
        "Move": "Mover",
        "eXit": "Sair"
      },
      "selectObjects": {
        "Window": "Janela",
        "Last": "Último",
        "Crossing": "Intersecção",
        "BOX": "CAIXA",
        "ALL": "TUDO",
        "Fence": "Cerca",
        "WPolygon": "PSeleção",
        "CPolygon": "PIntersecção",
        "Add": "Adicionar",
        "Remove": "Remover",
        "Previous": "ANterior",
        "Undo": "Desfazer",
        "AUto": "AUto",
        "SIngle": "ÚNico",
        "SUbobject": "SUbobjeto",
        "Object": "Objeto"
      },
      "specifyNextFencePointOr": {
        "Undo": "Desfazer"
      },
      "viewOrthographic": {
        "Top": "Superior",
        "Left": "Esquerda",
        "Right": "Direita"
      },
      "ucsNewUcs": {
        "ZAxis": "EIxoz"
      },
      "ucsOrthographic": {
        "Top": "Superior",
        "Front": "Frontal",
        "BAck": "Posterior",
        "Left": "Esquerdo",
        "Right": "Direito",
        "Bottom": "Inferior"
      },
      "specifyNextPointOrClose": {
        "Undo": "Desfazer"
      },
      "specifyEndpointOfLineOr": {
        "Undo": "Desfazer"
      },
      "select2dPolylineOr": {
        "Radius": "Raio"
      },
      "selectSecondObjectOrApplyCornerOr": {
        "Radius": "Raio"
      },
      "specifyEndpointOfArcOr": {
        "Close": "Fechar",
        "Arc": "Arco",
        "Undo": "Desfazer",
        "Length": "Comprimento"
      },
      "plineNextPointOr": {
        "Line": "LInha"
      },
      "specifyFirstCornerPointOr": {
        "Width": "Largura"
      },
      "specifyAxisEndpointOfEllipticalArcOr": {
        "Centre": "Meio"
      },
      "splineditOptionClosed": {
        "convert to Polyline": "Polilinha",
        "Edit vertex": "Editar",
        "Reverse": "REverter",
        "eXit": "saIr",
        "Open": "Abrir"
      },
      "peditOption": {
        "eXit": "SAir"
      },
      "peditMultipleOption": {
        "eXit": "SAir",
        "Width": "Largura"
      },
      "peditOption3d": {
        "Join": "Unir",
        "eXit": "SAir"
      },
      "peditWalkOption": {
        "eXit": "SAir"
      },
      "enterFitDataOption": {
        "Add": "ADicionar",
        "Open": "ABrir",
        "Move": "Mover",
        "X": "X",
        "Delete": "EXcluir",
        "Tangents": "Tangentes"
      },
      "enterVertexEditingOption": {
        "X": "X",
        "Width": "Largura"
      },
      "specifyNewLocationOr": {
        "eXit": "Sair",
        "X": "S"
      },
      "enterNewWeightOr": {
        "eXit": "Sair",
        "X": "S"
      },
      "selectSplineFitPolyline": {
        "Undo": "Desfazer"
      },
      "selectOpenCurvesToJoinToSource": {
        "Undo": "Desfazer"
      },
      "selectObjectsOr": {
        "mOde": "mOdo"
      },
      "selectEdgesOr": {
        "mOde": "mOdo"
      },
      "selectFacesOr": {
        "Undo": "Desfazer"
      },
      "removeFacesOr": {
        "Undo": "Desfazer"
      },
      "leaderFormatOption": {
        "None": "Nenhum"
      }
    },
    "prompts": {
      "specifyAngleStartPointOrAngle": "Especificar ponto inicial do ângulo ou digitar um ângulo",
      "pickRotationAxis": "Escolher um eixo de rotação",
      "specifyMovePointOr": "Especificar ponto de movimentação ou",
      "ucsFaceFlipAccept": "aceitar",
      "ucsFaceAccept": "aceitar",
      "ucsFaceFlip": "Inserir uma opção",
      "pickInternalPointOr": "Selecionar ponto interno ou",
      "selectObjectsOrPickInternalPoint": "Selecionar objetos ou",
      "enterMeshSizeM": "Digitar o tamanho da malha na direção M",
      "enterMeshSizeN": "Digitar o tamanho da malha na direção N",
      "specifyMeshVertex": [
        "Especificar a localização do vértice (",
        [
          "m"
        ],
        ", ",
        [
          "n"
        ],
        ")"
      ],
      "peditMeshOption": "Inserir uma opção",
      "peditMeshVertexOption": "Inserir uma opção",
      "leftShort": "E",
      "rightShort": "D",
      "upShort": "C",
      "downShort": "B",
      "length": "Comprimento",
      "width": "Largura",
      "angle": "Ângulo",
      "trackingOffset": "Deslocamento",
      "center": "Centro",
      "radius": "Raio",
      "diameter": "Diâmetro",
      "height": "Altura",
      "firstPoint": "Primeiro ponto",
      "secondPoint": "Segundo ponto",
      "thirdPoint": "Terceiro ponto",
      "startPoint": "Ponto inicial",
      "centerPoint": "Ponto central",
      "endPoint": "Ponto final",
      "axisEndpoint": "Ponto final do eixo",
      "otherAxisEndpoint": "Outro ponto final do eixo",
      "endpointOfAxis": "Ponto final do eixo",
      "distanceToOtherAxis": "Distância até o outro eixo",
      "rotationAroundMajorAxis": "Rotação em torno do eixo maior",
      "startAngle": "Ângulo inicial",
      "endAngle": "Ângulo final",
      "startParameter": "Parâmetro inicial",
      "endParameter": "Parâmetro final",
      "includedAngle": "Ângulo interno",
      "splineStartTangent": "Especificar tangente inicial",
      "splineEndTangent": "Especificar tangente final",
      "splineDegree": "Inserir grau da spline",
      "firstCorner": "Primeiro canto",
      "otherCorner": "Outro canto",
      "rectangleElevation": "Especificar elevação para retângulos",
      "rectangleThickness": "Especificar espessura para retângulos",
      "rectangleFirstChamfer": "Especificar primeira distância do chanfro para retângulos",
      "rectangleSecondChamfer": "Especificar segunda distância do chanfro para retângulos",
      "rectangleFillet": "Especificar raio de concordância para retângulos",
      "rectangleLineWidth": "Especificar largura da linha para retângulos",
      "rectangleArea": "Insira a área do retângulo em unidades atuais",
      "rectangleAreaBasis": "Calcular dimensões do retângulo com base em",
      "rectangleLength": "Inserir comprimento do retângulo",
      "rectangleWidth": "Inserir largura do retângulo",
      "rectangleDimensionLength": "Especificar comprimento dos retângulos",
      "rectangleDimensionWidth": "Especificar largura dos retângulos",
      "rectangleRotation": "Especificar ângulo de rotação ou",
      "numberOfSides": "Número de lados",
      "patternName": "Insira um nome de padrão",
      "patternScale": "Especificar escala para o padrão",
      "patternAngle": "Especificar ângulo para o padrão",
      "patternScaleVaries": "Especifique uma escala para o padrão",
      "patternAngleVaries": "Especifique um ângulo para o padrão",
      "selectHatchObjects": "Selecionar objetos de hachura",
      "enterHatchOption": "Insira uma opção de hachura",
      "enterHatchOptionSet": "Insira uma opção de hachura",
      "hatchOptionSetDefault": "Propriedades",
      "hatchPatternVaries": "varia",
      "hatchValueVaries": "varia",
      "blockName": "Inserir nome do bloco ou",
      "blockExists": [
        "O bloco \"",
        [
          "name"
        ],
        "\" já existe. Redefinir?"
      ],
      "redefineIt": "Redefinir?",
      "blocksToList": "Inserir bloco(s) a relacionar",
      "purgeType": "Insira o tipo de objetos não utilizados a eliminar",
      "purgeNames": "Digitar nome(s) a ser eliminado",
      "purgeVerify": "Verificar cada nome a ser eliminado?",
      "massPropWriteFile": "Gravar análise em arquivo?",
      "purgeBlock": [
        "Eliminar bloco \"",
        [
          "name"
        ],
        "\"?"
      ],
      "purgeLinetype": [
        "Eliminar tipo de linha \"",
        [
          "name"
        ],
        "\"?"
      ],
      "insertionBasePoint": "Especifique o ponto base de inserção",
      "insertionPoint": "Especificar ponto de inserção ou",
      "specifyInsertionPoint": "Especificar ponto de inserção",
      "insertScale": "Especificar fator de escala para os eixos XYZ",
      "insertRotation": "Especificar ângulo de rotação",
      "insertXScale": "Inserir fator de escala X, especificar canto oposto ou [Canto/XYZ]",
      "insertYScale": "Especificar fator de escala Y ou",
      "minsertRows": "Inserir número de linhas (---)",
      "minsertColumns": "Inserir número de colunas (|||)",
      "minsertRowDistance": "Inserir distância entre linhas ou especificar célula unitária (---)",
      "minsertOppositeCorner": "Especificar canto oposto",
      "minsertColumnDistance": "Especificar distância entre colunas (|||)",
      "attributeTag": "Digitar o nome do identificador do atributo",
      "attributePrompt": "Digitar o prompt do atributo",
      "attributeDefault": "Digitar o valor padrão do atributo",
      "attributeValue": "Digitar o valor do atributo",
      "attributeValuePrompt": [
        [
          "prompt"
        ],
        "A"
      ],
      "attdefModes": "Insira uma opção para alterar",
      "attdefDone": "concluído",
      "definitionTag": "Identificador",
      "definitionPrompt": "Prompt",
      "definitionDefault": "Padrão",
      "textStartPoint": "Especificar o ponto inicial do texto",
      "textHeight": "Especificar altura",
      "textRotation": "Especificar o ângulo de rotação do texto",
      "text": "Texto",
      "justify": "Justificar",
      "styleName": "Nome do estilo",
      "mtextFirstCorner": "Especificar o primeiro canto",
      "mtextOppositeCorner": "Especificar canto oposto",
      "mtextRotation": "Especificar o ângulo de rotação",
      "mtextWidth": "Especificar largura",
      "mtextLineSpacing": "Insira o fator de espaçamento de linha ou a distância",
      "mtextLine": "TextoM",
      "firstExtensionOrigin": "Especificar origem da primeira linha de extensão ou <selecionar objeto>",
      "secondExtensionOrigin": "Especificar origem da segunda linha de extensão",
      "alignedSecondExtensionOrigin": "Especificar origem da segunda linha de extensão",
      "dimensionLineLocation": "Especificar localização da linha de cota",
      "dimensionLineAngle": "Especificar ângulo da linha de cota",
      "dimensionText": "Inserir texto da cota",
      "dimensionTextAngle": "Especificar ângulo do texto da cota",
      "angleVertex": "Especificar vértice do ângulo",
      "firstAngleEndpoint": "Especificar primeiro ponto final do ângulo",
      "secondAngleEndpoint": "Especificar segundo ponto final do ângulo",
      "circleSecondAngleEndpoint": "Especificar segundo ponto final do ângulo",
      "dimensionArcLocation": "Especificar localização da linha de cota em arco",
      "dimensionSpacing": "Insira um valor",
      "offsetDistance": "Distância de deslocamento",
      "basePoint": "Ponto base",
      "fromOffset": "<Deslocamento>",
      "pointFilterOf": "de",
      "pointFilterNeed": [
        "(é necessário ",
        [
          "axes"
        ],
        ")"
      ],
      "distance": "Distância",
      "rotationAngle": "Ângulo de rotação",
      "referenceAngle": "Ângulo de referência",
      "newAngle": "Novo ângulo",
      "scaleFactor": "Fator de escala",
      "referenceLength": "Comprimento de referência",
      "newLength": "Novo comprimento",
      "mirrorFirstPoint": "Primeiro ponto da linha de espelho",
      "mirrorSecondPoint": "Segundo ponto da linha de espelho",
      "columns": "Colunas",
      "rows": "Linhas",
      "columnSpacing": "Espaçamento entre colunas",
      "rowSpacing": "Espaçamento entre linhas",
      "levels": "Níveis",
      "levelSpacing": "Espaçamento entre níveis",
      "items": "Itens",
      "fillAngle": "Ângulo de preenchimento",
      "spacing": "Espaçamento",
      "filletRadius": "Raio da concordância",
      "firstDistance": "Primeira distância",
      "secondDistance": "Segunda distância",
      "clipboardBasePoint": "Especificar ponto base",
      "lengthen": "Alongar",
      "move": "Mover",
      "bulge": "Volume",
      "ucsOrigin": "Especificar origem de UCS ou",
      "ucsXAxisPoint": "Especificar ponto no eixo X ou",
      "ucsXYPlanePoint": "Especificar ponto no plano XY ou",
      "ucsRotationX": "Especificar o ângulo de rotação sobre o eixo X",
      "ucsRotationY": "Especificar o ângulo de rotação sobre o eixo Y",
      "ucsRotationZ": "Especificar o ângulo de rotação sobre o eixo Z",
      "ucsZAxisOrigin": "Especificar novo ponto de origem ou",
      "ucsZAxisPoint": "Especificar ponto na parte positiva do eixo Z",
      "ucsRestoreName": "Inserir nome do UCS a restaurar ou",
      "ucsSaveName": "Inserir nome para salvar o UCS atual ou",
      "ucsDeleteNames": "Inserir nome(s) de UCS(s) a excluir",
      "ucsListNames": "Inserir nome(s) de UCS(s) a relacionar",
      "ucsAccept": "aceitar",
      "ucsNone": "nenhum",
      "ucsReplace": [
        "UCS \"",
        [
          "name"
        ],
        "\" já existe. Substitui-lo?"
      ],
      "ucsAlignObject": "Selecione o objeto para alinhar o UCS",
      "ucsNewUcs": "Especificar origem do novo UCS ou",
      "ucsNewOrigin": "Especificar novo ponto de origem",
      "ucsMoveOrigin": "Especificar novo ponto de origem ou",
      "ucsZdepth": "Especificar profundidadeZ",
      "ucsOrthographic": "Inserir uma opção",
      "ucs3XAxisPoint": "Especificar ponto na parte positiva do eixo X",
      "ucs3XYPlanePoint": "Especificar ponto na parte positiva do eixo Y do plano XY do UCS",
      "ucsTop": "Superior",
      "ucsBottom": "Inferior",
      "ucsFront": "Frontal",
      "ucsBack": "Posterior",
      "ucsLeft": "Esquerdo",
      "ucsRight": "Direito",
      "ucsSelectFace": "Selecionar face de sólido, superfície ou malha",
      "undoCount": "Inserir número de operações a desfazer ou",
      "undoEverything": "Isto irá desfazer tudo. OK?",
      "mredoCount": "Digitar número de ações ou",
      "undoYes": "S",
      "undoControl": "Inserir uma opção de controle DESFAZER",
      "undoCombine": "Combinar operações de zoom e pan?",
      "undoLayer": "Combinar operações da caixa de diálogo de camada?",
      "undoAuto": "Inserir modo DESFAZER Automático",
      "undoOn": "Ativado",
      "undoOff": "Desativado",
      "panBasePoint": "Especificar ponto base ou deslocamento",
      "planUcsName": "Inserir nome de UCS ou",
      "planCurrent": "Atual",
      "zoomCornerOr": "Especificar canto da janela, inserir fator de escala (nX ou nXP) ou",
      "zoomScaleFactor": "Inserir um fator de escala (nX ou nXP)",
      "viewOption": "Inserir uma opção",
      "viewOrthographic": "Inserir uma opção",
      "viewListNames": "Inserir nome(s) da vista a relacionar",
      "viewDeleteNames": "Inserir nome(s) da vista a excluir",
      "viewRestoreName": "Inserir nome da vista a restaurar",
      "viewSaveName": "Inserir nome da vista a salvar",
      "viewReplace": [
        "Vista \"",
        [
          "name"
        ],
        "\" já existe. Substituir?"
      ],
      "elevDefaultElevation": "Especificar nova elevação padrão",
      "elevDefaultThickness": "Especificar nova espessura padrão",
      "ltscaleFactor": "Inserir novo fator de escala do tipo de linha",
      "enterNewValueFor": [
        "Inserir o novo valor para ",
        [
          "name"
        ]
      ],
      "enterNewValueForOrNone": [
        "Inserir o novo valor para ",
        [
          "name"
        ],
        ", ou . para nenhum"
      ],
      "enterVariableName": "Digitar nome da variável ou",
      "enterVariablesToList": "Digitar variável(is) a relacionar",
      "pressEnterToContinue": "Pressione ENTER para continuar",
      "osnapModes": "Inserir lista de modos de snap ao objeto",
      "snapSpacingOr": "Especificar espaçamento de snap ou",
      "snapAspect": "A",
      "snapHorizontalSpacing": "Especificar espaçamento horizontal",
      "snapVerticalSpacing": "Especificar espaçamento vertical",
      "defaultObjectColor": "Inserir cor do objeto padrão",
      "trueColor": "Vermelho,Verde,Azul",
      "linetypeName": "Especificar nome do tipo de linha ou",
      "linetypeListNames": "Inserir nome(s) de tipo(s) de linha a relacionar",
      "linetypeFileToList": "Inserir nome do arquivo de tipo de linha a relacionar",
      "linetypesToLoad": "Inserir tipo(s) de linha a carregar",
      "layerNamesToList": "Inserir nome(s) de camada(s) a relacionar",
      "layerToMake": "Inserir nome para nova camada (torna-se a camada atual)",
      "layerToSet": "Inserir o nome da camada a ser transformada em atual ou",
      "layerSelectObject": "selecionar objeto",
      "newLayerNames": "Inserir lista de nomes para nova(s) camada(s)",
      "renamedLayerName": "Digitar novo nome de camada",
      "oldLayerName": "Digitar nome de camada antigo",
      "layersToTurnOn": "Inserir lista de nomes de camadas a ativar",
      "layersToTurnOff": "Digitar a lista de nomes de camadas para desativar ou",
      "layersToLock": "Digitar a lista de nomes de camadas para bloquear ou",
      "layersToUnlock": "Digitar a lista de nomes de camadas para desbloquear ou",
      "layerSelectObjects": "selecionar objetos",
      "currentLayerOff": [
        "Deseja realmente desativar a camada \"",
        [
          "name"
        ],
        "\" (a camada ATUAL)?"
      ],
      "layerColor": "Nova cor",
      "layersForColor": [
        "Inserir lista de nomes de camadas para a cor ",
        [
          "color"
        ]
      ],
      "layerLinetype": "Inserir nome do tipo de linha carregado ou",
      "layersForLinetype": [
        "Inserir lista de nomes de camadas para o tipo de linha \"",
        [
          "name"
        ],
        "\""
      ],
      "layerLineweight": "Inserir espessura de linha (0.0mm – 2.11mm)",
      "layersForLineweight": [
        "Inserir lista de nome(s) de camada(s) para espessura de linha ",
        [
          "value"
        ],
        "mm"
      ],
      "layersToDelete": "Insira as camadas a serem excluídas",
      "currentLayerOffNo": "N",
      "linetypeFileToSearch": "Inserir nome do arquivo de tipo de linha a pesquisar",
      "reloadLinetype": [
        "O tipo de linha \"",
        [
          "name"
        ],
        "\" já está carregado. Recarregue-o?"
      ],
      "defaultLineweight": "Inserir espessura de linha padrão para novos objetos ou",
      "idPoint": "Especificar ponto",
      "distSecondPointOr": "Especifique o segundo ponto ou",
      "specifyLengthOfLine": "Especificar o comprimento da linha",
      "polylineStartingWidth": "Especificar a largura inicial",
      "polylineEndingWidth": "Especificar a largura final",
      "polylineStartingHalfWidth": "Especificar a meia-largura inicial",
      "polylineEndingHalfWidth": "Especificar a meia-largura final",
      "fillMode": "Inserir modo",
      "matchpropSource": "Selecionar o objeto de origem",
      "matchpropDestination": "Selecionar o(s) objeto(s) de destino",
      "propertyToChange": "Inserir propriedade a alterar",
      "newColor": "Nova cor",
      "newLayerName": "Inserir nome da nova camada",
      "newLinetypeName": "Inserir nome do novo tipo de linha",
      "newLineweight": "Inserir nova espessura de linha",
      "newThickness": "Especificar nova espessura",
      "newLinetypeScale": "Especificar nova escala do tipo de linha",
      "viewPoint": "Especificar um ponto de vista",
      "specifyViewPointOr": "Especificar um ponto de vista ou",
      "attributeVisibilitySetting": "Inserir configuração de visibilidade de atributo",
      "selectAnnotationObjectOr": "Selecione um objeto de anotação ou",
      "selectBlockReference": "Selecionar referência de bloco",
      "selectABlock": "Selecionar um bloco",
      "textEditModeOption": "Digite uma opção de modo de edição de texto",
      "viewAngleInPlane": "Insira o ângulo no plano XY a partir do eixo X",
      "viewAngleFromPlane": "Insira o ângulo a partir do plano XY",
      "boxFirstCornerOr": "Especificar primeiro canto ou",
      "boxOtherCornerOr": "Especificar outro canto ou",
      "boxCenter": "Especificar centro",
      "boxCornerOr": "Especificar canto ou",
      "boxLength": "Especificar comprimento",
      "boxWidth": "Especificar largura",
      "boxHeightOr": "Especificar altura ou",
      "boxHeightNoDefaultOr": "Especificar altura ou",
      "pyramidCenterOr": "Especificar ponto central da base ou",
      "specifyBaseRadiusOr": "Especificar raio de base ou",
      "pyramidInscribedRadiusOr": "Especificar raio de base ou",
      "specifyBaseRadiusNoDefaultOr": "Especificar raio de base ou",
      "pyramidBaseRadiusOr": "Especificar raio base  ou",
      "solidHeightTopOr": "Especificar altura ou",
      "solidHeightOr": "Especificar altura ou",
      "specifyAxisEndpoint": "Especificar ponto final do eixo",
      "specifyTopRadius": "Especificar raio superior",
      "sphereCenterOr": "Especificar ponto central ou",
      "specifyRadiusOr": "Especificar raio ou",
      "specifyRadiusNoDefaultOr": "Especificar raio ou",
      "torusDiameter": "Especificar o diâmetro do toroide",
      "tubeRadiusOr": "Especificar raio ou",
      "tubeRadiusNoDefaultOr": "Especificar raio ou",
      "tubeDiameter": "Especificar diâmetro",
      "roundBaseCenterOr": "Especificar centro do ponto base ou",
      "specifyDiameter": "Especificar diâmetro",
      "specifyThirdPoint": "Especificar terceiro ponto",
      "firstEndOfDiameter": "Especificar o primeiro ponto final do diâmetro",
      "secondEndOfDiameter": "Especificar o segundo ponto final do diâmetro",
      "firstTangentPoint": "Especificar o ponto no objeto da primeira tangente",
      "secondTangentPoint": "Especificar ponto no objeto para segunda tangente",
      "firstAxisEndpointOr": "Especificar ponto final do primeiro eixo ou",
      "otherFirstAxisEndpoint": "Especificar outro ponto final do primeiro eixo",
      "secondAxisEndpoint": "Especificar ponto final do segundo eixo",
      "specifyCenterPoint": "Especificar centro",
      "distanceToFirstAxis": "Especificar distância do primeiro eixo",
      "specifyFirstPoint": "Especificar primeiro ponto",
      "specifyNextPointOr": "Especificar próximo ponto ou",
      "specifyNextPointOrClose": "Especificar próximo ponto ou",
      "plineNextPointOr": "Especificar o próximo ponto ou",
      "specifyNextPointOrTotal": "Especifique o próximo ponto ou",
      "lengthOfLine": "Comprimento da linha",
      "specifyStartPoint": "Especificar o ponto inicial",
      "specifyStartPointOfPolyline": "Especificar o ponto inicial da polilinha",
      "specifyEndpointOfArcOr": "Especificar ponto final do arco (mantenha pressionada a tecla Ctrl para alternar direção) ou",
      "specifyCenterPointForCircleOr": "Especificar o ponto central do círculo ou",
      "specifyRadiusOfCircleOr": "Especificar o raio do círculo ou",
      "specifyRadiusOfCircle": "Especificar raio do círculo",
      "specifyRadiusOfCircleTtr": "Especificar o raio do círculo",
      "enterNumberOfSides": "Inserir número de lados",
      "specifyCenterOfPolygonOr": "Especificar centro do polígono ou",
      "enterAnOption": "Inserir uma opção",
      "textJustifyOption": "Insira uma opção",
      "ucsiconOption": "Insira uma opção",
      "navvcubeOption": "Insira uma opção",
      "vscurrentOption": "Insira uma opção",
      "vscurrent2dWireframe": "estruturadearame2d",
      "vscurrentHidden": "ocUlto",
      "vscurrentConceptual": "Conceitual",
      "inscribedShort": "I",
      "circumscribedShort": "C",
      "specifyFirstEndpointOfEdge": "Especificar primeiro ponto final da aresta",
      "specifySecondEndpointOfEdge": "Especificar segundo ponto final da aresta",
      "polygonFirstEndpointOfEdge": "Especificar primeiro ponto final da aresta",
      "polygonSecondEndpointOfEdge": "Especificar segundo ponto final da aresta",
      "specifyAxisEndpointOfEllipseOr": "Especificar ponto final do eixo da elipse ou",
      "specifyAxisEndpointOfEllipticalArcOr": "Especificar ponto final do eixo do arco elíptico ou",
      "specifyCenterOfEllipse": "Especificar centro da elipse",
      "specifyCenterOfEllipticalArc": "Especificar centro do arco elíptico",
      "specifyOtherEndpointOfAxis": "Especificar outro ponto final do eixo",
      "specifyEndpointOfAxis": "Especificar ponto final do eixo",
      "specifyDistanceToOtherAxisOr": "Especificar distância para outro eixo ou",
      "specifyRotationAroundMajorAxis": "Especificar rotação em torno do eixo maior",
      "specifyStartAngleOr": "Especificar ângulo inicial ou",
      "specifyEndAngleOr": "Especificar ângulo final ou",
      "specifyStartParameterOr": "Especificar parâmetro inicial ou",
      "specifyEndParameterOr": "Especificar parâmetro final ou",
      "specifyIncludedAngleForArc": "Especificar ângulo interno para arco",
      "specifyFirstPointOr": "Especifique o primeiro ponto ou",
      "enterSplineCreationMethod": "Insira o método de criação da spline",
      "enterKnotParameterization": "Insira a parametrização do nó",
      "knotsChord": "Banzo",
      "knotsSquareRoot": "Raiz quadrada",
      "knotsUniform": "Uniforme",
      "enterDegreeOfSpline": "Insira o grau da spline",
      "enterNextPoint": "Insira o próximo ponto",
      "enterNextPointOr": "Insira o próximo ponto ou",
      "enterThirdPointOr": "Inserir próximo ponto ou",
      "enterThirdCvPointOr": "Inserir próximo ponto ou",
      "specifyStartTangent": "Especificar tangente inicial",
      "specifyEndTangent": "Especificar tangente final",
      "specifyDiameterOfCircle": "Especificar o diâmetro do círculo",
      "specifyFirstEndPointOfDiameter": "Especificar o primeiro ponto final do diâmetro do círculo",
      "specifySecondEndPointOfDiameter": "Especificar o segundo ponto final do diâmetro do círculo",
      "specifyFirstPointOnCircle": "Especificar o primeiro ponto do círculo",
      "specifySecondPointOnCircle": "Especificar o segundo ponto do círculo",
      "specifyThirdPointOnCircle": "Especificar o terceiro ponto do círculo",
      "specifyFirstTangentOfCircle": "Especificar o ponto no objeto da primeira tangente do círculo",
      "specifySecondTangentOfCircle": "Especificar o ponto no objeto da segunda tangente do círculo",
      "specifySecondPoint": "Especificar segundo ponto",
      "secondPointOfDistance": " Especifique o segundo ponto",
      "clarifyKeyword": [
        [
          "keywords"
        ],
        "?"
      ],
      "specifyFirstCornerPointOr": "Especificar primeiro canto ou",
      "areaFirstCornerPointOr": "Especificar o primeiro ponto do canto ou",
      "addModeNextPointOr": " (modo ADICIONAR)Especificar próximo ponto ou",
      "subtractModeNextPointOr": " (modo SUBTRAIR)Especificar próximo ponto ou",
      "addModeNextPointOrTotal": " (modo ADICIONAR)Especifique o próximo ponto ou",
      "subtractModeNextPointOrTotal": " (modo SUBTRAIR)Especifique o próximo ponto ou",
      "addModeSelectObjects": "(modo ADICIONAR) Selecionar objetos",
      "subtractModeSelectObjects": "(modo SUBTRAIR) Selecionar objetos",
      "specifyOtherCornerPointOr": "Especificar outro ponto de canto ou",
      "specifyStartPointOfArcOr": "Especificar ponto inicial do arco ou",
      "specifySecondPointOfArcOr": "Especificar segundo ponto do arco ou",
      "specifyEndPointOfArc": "Especificar o ponto final do arco",
      "specifyCenterPointOfArc": "Especificar ponto central do arco",
      "plineCenterPointOfArc": "Especificar o centro do arco",
      "specifyIncludedAngle": "Especificar o ângulo interno",
      "specifyRadiusOfArc": "Especificar o raio do arco",
      "specifyDirectionOfChordForArc": "Especificar direção da corda do arco (mantenha pressionada a tecla Ctrl para alternar direção)",
      "specifyIncludedAngleCtrl": "Especificar ângulo interno (mantenha pressionada a tecla Ctrl para alternar direção)",
      "specifyLengthOfChordCtrl": "Especificar comprimento da corda (mantenha pressionada a tecla Ctrl para alternar direção)",
      "specifyTangentDirectionForStartPointOfArc": "Especificar a direção da tangente para o ponto inicial do arco",
      "specifyEndpointOfTheArcCtrl": "Especificar ponto final do arco (mantenha pressionada a tecla Ctrl para alternar direção)",
      "specifySecondPointOnArc": "Especificar o segundo ponto do arco",
      "specifyStartPointOfArc": "Especifica o ponto inicial do arco",
      "specifyEndPointOfArcCtrl": "Especificar ponto final do arco (mantenha pressionada a tecla Ctrl para alternar direção)",
      "selectObjects": "Selecionar objetos",
      "removeObjects": "Remover objetos",
      "specifyFirstCorner": "Especificar primeiro canto",
      "specifyOppositeCorner": "Especificar canto oposto",
      "specifyFirstFencePoint": "Especificar primeiro ponto da cerca ou selecionar/arrastar cursor",
      "specifyNextFencePointOr": "Especificar próximo ponto de cerca ou",
      "firstPolygonPoint": "Primeiro ponto do polígono ou selecionar/arrastar cursor",
      "specifyEndpointOfLineOr": "Especificar ponto final da linha ou",
      "specifyBasePointOr": "Especificar ponto base ou",
      "copyBasePointOr": "Especificar um ponto base ou",
      "copyDisplacement": "Deslocamento",
      "specifyDisplacement": "Especificar deslocamento",
      "specifySecondPointOr": "Especificar segundo ponto ou",
      "useFirstPointAsDisplacement": "utilizar primeiro ponto como deslocamento",
      "copyUseFirstPoint": "usar primeiro ponto como deslocamento",
      "useXScaleFactor": "utilizar fator de escala X",
      "copySecondPointOr": "Especificar segundo ponto ou",
      "specifyBasePoint": "Especificar ponto base",
      "specifyRotationAngleOr": "Especificar ângulo de rotação ou",
      "specifyTheReferenceAngle": "Especificar ângulo de referência",
      "specifyTheNewAngle": "Especificar novo ângulo",
      "specifyTheNewAngleOr": "Especificar novo ângulo ou",
      "specifyScaleFactorOr": "Especifique o fator de escala ou",
      "specifyReferenceLength": "Especificar comprimento de referência",
      "specifyNewLengthOr": "Especificar novo comprimento ou",
      "specifyFirstPointOfMirrorLine": "Especificar primeiro ponto da linha de espelhamento",
      "specifySecondPointOfMirrorLine": "Especificar segundo ponto da linha de espelhamento",
      "eraseSourceObjects": "Excluir objetos de origem?",
      "selectSourceOrMultipleToJoin": "Selecionar objeto de origem ou vários objetos para unir de uma vez",
      "selectObjectsToJoin": "Selecionar objetos para união",
      "convertCombinedArcsToCircle": "Segmentos de arcos combinados formam um círculo. Converter para um círculo?",
      "selectOpenCurvesToJoinToSource": "Selecione quaisquer curvas abertas para unir à origem",
      "selectEllipticalArcsToJoinToSourceOr": "Selecionar arcos elípticos para juntar à origem ou",
      "selectEllipticalArcsToJoinToSource": "Selecione arcos elípticos a juntar à origem",
      "specifyOffsetDistanceOr": "Especificar distância de deslocamento ou",
      "eraseSourceObjectAfterOffsetting": "Apagar objeto de origem após deslocar?",
      "enterLayerOptionForOffsetObjects": "Inserir opção de camada para objetos de deslocamento",
      "selectObjectToOffsetOr": "Selecionar objeto a deslocar ou",
      "specifyPointOnSideToOffsetOr": "Especificar ponto do lado a deslocar ou",
      "specifyThroughPointOr": "Especificar ponto de passagem ou",
      "nextObject": "próximo objeto",
      "enterImpliedEdgeExtensionMode": "Inserir um modo de extensão de aresta implícita",
      "enterTrimModeOption": "Insira uma opção de modo de recorte",
      "enterExtendModeOption": "Insira uma opção de modo estendido",
      "selectObjectsOr": "Selecionar objetos ou",
      "selectEdgesOr": "Selecione objetos ou",
      "selectAll": "selecionar tudo",
      "selectObjectsToEraseOrExit": "Selecionar objetos a serem apagados ou <sair>",
      "selectObjectsToErase": "Selecionar objetos a serem apagados",
      "selectObjectToTrimOrShiftSelectToExtendOr": "Selecione o objeto a ser aparado ou pressione shift para estender ou",
      "selectObjectToExtendOrShiftSelectToTrimOr": "Selecione o objeto a ser estendido, pressione shift e selecione para aparar ou",
      "selectFirstObjectOr": "Selecionar primeiro objeto ou",
      "selectSecondObjectOrApplyCornerOr": "Selecionar segundo objeto ou selecionar com a tecla Shift pressionada para aplicar canto ou",
      "specifyFilletRadius": "Especificar raio de concordância",
      "select2dPolylineOr": "Selecionar polilinha 2D ou",
      "selectPolylineToChamferOr": "Selecionar polilinha 2D ou",
      "selectFirstLineOr": "Selecionar primeira linha ou",
      "selectSecondLineOrApplyCornerOr": "Selecionar a segunda linha ou selecionar com a tecla Shift pressionada para aplicar canto ou",
      "specifyFirstChamferDistance": "Especificar primeira distância do chanfro",
      "specifySecondChamferDistance": "Especificar segunda distância do chanfro",
      "selectObject": "Selecionar objeto",
      "specifyFirstBreakPoint": "Especificar primeiro ponto de quebra",
      "specifySecondBreakPointOr": "Especificar segundo ponto de quebra ou",
      "specifySecondBreakPoint": "Especificar segundo ponto de quebra",
      "specifyBreakPoint": "Especificar ponto de quebra",
      "enterArrayType": "Insira o tipo de matriz",
      "selectGripToEditArrayOr": "Selecione Alça para editar a matriz ou",
      "selectGripToEditPathArrayOr": "Selecione Alça para editar a matriz ou",
      "enterNumberOfColumns": "Insira o número de colunas",
      "enterNumberOfRows": "Insira o número de linhas",
      "specifyDistanceBetweenColumnsOfCell": "Especifique a distância entre as colunas ou",
      "unitCellFirstCorner": "Especifique o primeiro ponto de canto de uma célula unitária",
      "unitCellOppositeCorner": "Especificar canto oposto",
      "specifyDistanceBetweenColumns": "Especificar a distância entre colunas",
      "specifyDistanceBetweenRows": "Especificar a distância entre linhas",
      "specifyDistanceBetweenRowsOfCell": "Especifique a distância entre linhas",
      "specifyIncrementingElevationBetweenRows": "Especificar a elevação incremental entre linhas",
      "enterNumberOfLevels": "Insira o número de níveis",
      "specifyDistanceBetweenLevelsOr": "Especificar a distância entre níveis ou",
      "enterTotalDistanceBetweenLevels": "Insira a distância total entre níveis inicial e final",
      "specifyCenterPointOfArray": "Especifique ponto central da matriz",
      "enterNumberOfItemsInArray": "Insira o número de itens na matriz",
      "specifyAngleBetweenItems": "Especificar itens de ângulo intermediário",
      "specifyTheAngleToFill": "Especificar o ângulo a ser preenchido (+=sah, -=sh)",
      "rotateArrayedItems": "Rotacionar itens dispostos em matriz?",
      "createAssociativeArray": "Crie uma matriz associativa",
      "selectPathCurve": "Selecionar curva de caminho",
      "enterPathMethod": "Insira o método de caminho",
      "enterNumberOfItemsAlongPath": "Insira o número de itens ao longo do caminho",
      "specifyDistanceBetweenItemsAlongPath": "Especifique a distância entre os itens ao longo do caminho",
      "specifyNumberOfItemsOr": "Especifique o número de itens ou",
      "alignArrayedItemsToPath": "Alinhar itens dispostos em matriz ao caminho?",
      "specifyInternalPointOr": "Especifique um ponto interno ou",
      "enterPatternNameOr": "Insira um nome de padrão ou",
      "enterPatternNameOrVaries": "Insira um nome de padrão ou",
      "specifyStartPointOfText": "Especificar o ponto inicial do texto",
      "specifyStartPointOfTextOr": "Especificar o ponto inicial do texto ou",
      "specifyCenterPointOfText": "Especificar o ponto central do texto",
      "specifyCenterPointOfTextOr": "Especificar o ponto central do texto ou",
      "specifyRightEndpointOfTextBaseline": "Especificar o ponto final direito da linha de base do texto",
      "specifyRightEndpointOfTextBaselineOr": "Especificar o ponto final direito da linha de base do texto ou",
      "specifyMiddlePointOfText": "Especificar o ponto do meio do texto",
      "specifyMiddlePointOfTextOr": "Especificar o ponto do meio do texto ou",
      "specifyTopLeftPointOfText": "Especificar o ponto superior esquerdo do texto",
      "specifyTopLeftPointOfTextOr": "Especificar o ponto superior esquerdo do texto ou",
      "specifyTopCenterPointOfText": "Especificar o ponto superior central do texto",
      "specifyTopCenterPointOfTextOr": "Especificar o ponto superior central do texto ou",
      "specifyTopRightPointOfText": "Especificar o ponto superior direito do texto",
      "specifyTopRightPointOfTextOr": "Especificar o ponto superior direito do texto ou",
      "specifyMiddleLeftPointOfText": "Especificar o ponto do meio esquerdo do texto",
      "specifyMiddleLeftPointOfTextOr": "Especificar o ponto do meio esquerdo do texto ou",
      "specifyMiddleRightPointOfText": "Especificar o ponto do meio direito do texto",
      "specifyMiddleRightPointOfTextOr": "Especificar o ponto do meio direito do texto ou",
      "specifyBottomLeftPointOfText": "Especificar o ponto inferior esquerdo do texto",
      "specifyBottomLeftPointOfTextOr": "Especificar o ponto inferior esquerdo do texto ou",
      "specifyBottomCenterPointOfText": "Especificar o ponto inferior central do texto",
      "specifyBottomCenterPointOfTextOr": "Especificar o ponto inferior central do texto ou",
      "specifyBottomRightPointOfText": "Especificar o ponto inferior direito do texto",
      "specifyBottomRightPointOfTextOr": "Especificar o ponto inferior direito do texto ou",
      "enterStyleNameOr": "Digite o nome do estilo ou",
      "enterText": "Digitar texto",
      "mtextOppositeCornerOr": "Especificar canto oposto ou",
      "mtextHeight": "Especificar altura",
      "enterJustification": "Inserir justificação",
      "enterLineSpacingType": "Insira o tipo de espaçamento de linha",
      "mtextStyleNameOr": "Inserir nome de estilo ou",
      "selectObjectToDimension": "Selecionar o objeto a ser cotado",
      "dimensionLineLocationOr": "Especificar localização da linha de cota ou",
      "enterDimensionText": "Inserir texto da cota",
      "specifyAngleOfDimensionText": "Especificar ângulo do texto da cota",
      "selectArcOrCircle": "Selecionar arco ou círculo",
      "selectArcCircleLineOrVertex": "Selecionar arco, círculo, linha ou <especificar vértice>",
      "selectSecondLine": "Selecione a segunda linha",
      "dimensionArcLocationOr": "Especificar localização da linha de cota em arco ou",
      "secondExtensionOriginOr": "Especifique uma segunda origem da linha de extensão ou",
      "selectBaseDimension": "Selecionar a cota de base",
      "selectContinuedDimension": "Selecionar a cota em série",
      "spaceBaseDimension": "Selecionar a cota de base",
      "selectDimensionsToSpace": "Selecione as cotas a espaçar",
      "dimStyleOption": "Insira uma opção de estilo de cota",
      "dimStyleSaveName": "Inserir o nome do novo estilo de cota ou",
      "dimStyleRedefine": "Este nome já está sendo usado, redefini-lo?",
      "dimStyleName": "Inserir um nome de estilo de cota, [?] ou",
      "dimStyleSelectDimension": "selecionar cota",
      "dimStylesToList": "Inserir o(s) estilo(s) de cota a relacionar",
      "selectDimension": "Selecionar cota",
      "enterValueOr": "Insira um valor ou",
      "selectSpline": "Selecionar spline",
      "selectSplineFitPolyline": "Selecione a spline ajustada à polilinha",
      "splineditOption": "Insira uma opção",
      "splineditOptionClosed": "Insira uma opção",
      "enterFitDataOption": "Inserir uma opção de ajuste de dados",
      "specifyExistingFitPoint": "Especifique um ponto de ajuste existente na spline",
      "specifyNewPointOr": "Especifique novo ponto ou",
      "specifyNewFitPointToAdd": "Especifique novo ponto de ajuste a ser adicionado",
      "specifyStartTangentOr": "Especificar tangente inicial ou",
      "specifyEndTangentOr": "Especificar tangente final ou",
      "enterVertexEditingOption": "Inserir uma opção de edição de vértice",
      "specifyPointOnSpline": "Especificar um ponto na spline",
      "specifyControlVertexToDelete": "Especifique o vértice de controle a ser excluído",
      "enterNewOrder": "Insira a nova ordem",
      "specifyNewLocationOr": "Especificar nova localização ou",
      "enterNewWeightOr": [
        "Inserir novo peso (atual = ",
        [
          "weight"
        ],
        ") ou"
      ],
      "specifyPrecision": "Especifique uma precisão",
      "selectPolylineOr": "Selecionar polilinha ou",
      "turnIntoPolyline": "Deseja transformá-lo em uma?",
      "convertToPolylines": "Converter linhas, arcos e splines em polilinhas [Sim/Não]?",
      "specifyPrecisionForSplineConversion": "Especifique uma precisão para a conversão da spline",
      "peditOption": "Inserir uma opção",
      "peditMultipleOption": "Inserir uma opção",
      "peditOption3d": "Insira uma opção",
      "enterFuzzDistanceOr": "Inserir distância aproximada ou",
      "enterJoinType": "Inserir tipo de união",
      "specifyNewWidthForAllSegments": "Especificar nova largura para todos os segmentos",
      "linetypeGenerationOption": "Inserir opção de geração de tipo de polilinha",
      "peditVertexOption": "Inserir uma opção de edição de vértice",
      "peditWalkOption": "Inserir uma opção",
      "specifyLocationForNewVertex": "Especificar localização do novo vértice",
      "specifyNewLocationForMarkedVertex": "Especificar nova localização do vértice marcado",
      "startingWidthForNextSegment": "Especificar largura inicial para o próximo segmento",
      "endingWidthForNextSegment": "Especificar largura final para o próximo segmento",
      "directionOfVertexTangent": "Especificar direção da tangente do vértice",
      "peditNextShort": "P",
      "joinTypeExtend": "Estender",
      "joinTypeAdd": "Adicionar",
      "joinTypeBoth": "aMbos",
      "exitLower": "sair",
      "nextShort": "P",
      "previousShort": "A",
      "extrudeSelectOr": "Selecione objetos para extrusão ou",
      "closedProfilesMode": "Modo de criação de perfis fechados",
      "closedProfilesSolid": "Sólido",
      "extrudeHeightOr": "Especifique a altura ou extrusão ou",
      "extrudeHeightDefaultOr": "Especifique a altura da extrusão ou",
      "extrudeTaperOr": "Especifique o ângulo de conicidade para a extrusão ou",
      "extrudePathOr": "Selecionar caminho de extrusão ou",
      "enterExpression": "Insira a expressão",
      "directionStart": "Especificar ponto inicial de direção",
      "directionEnd": "Especificar ponto final de direção",
      "eraseDefiningObjects": "Apagar objetos definidos?",
      "revolveSelectOr": "Selecione objetos para revolução ou",
      "revolveAxisStartOr": "Especificar ponto inicial para eixo ou definir eixo por",
      "revolveAxisEnd": "Especificar ponto final do eixo",
      "revolveSelectAxis": "Selecionar um objeto",
      "revolveAngleOr": "Especifique um ângulo de revolução ou",
      "revolveStartAngle": "Especificar ângulo inicial",
      "sweepSelectOr": "Selecione objetos para varredura ou",
      "sweepPathOr": "Selecionar caminho de varredura ou",
      "sweepAlign": "Alinhar objeto de varredura perpendicular ao caminho antes de varrer",
      "sweepBasePoint": "Especificar ponto base",
      "sweepScaleOr": "Insira um fator de escala ou",
      "sweepReferenceStart": "Especificar comprimento de referência inicial",
      "sweepReferenceEnd": "Especificar comprimento de referência final",
      "sweepTwistOr": "Insira o ângulo de giro para permitir estabelecer para um caminho de varredura não plano",
      "sweepTwistBankOr": "Insira o ângulo de giro ou permita estabelecer para um caminho de varredura não plano",
      "loftSelectOr": "Selecione cortes transversais na ordem de elevação ou",
      "loftOption": "Insira uma opção",
      "loftStartPoint": "Especifique o ponto inicial da elevação",
      "loftEndPoint": "Especifique o ponto final da elevação",
      "loftStartContinuity": "Insira a continuidade inicial da elevação",
      "loftEndContinuity": "Insira a continuidade da extremidade da elevação",
      "loftStartBulge": "Insira a magnitude da saliência inicial da elevação",
      "loftEndBulge": "Insira a magnitude da saliência para o final da elevação",
      "loftPathProfile": "Selecione o perfil do caminho",
      "loftGuideProfiles": "Selecione perfis de guia ou",
      "presspullSelect": "Selecione o objeto ou área delimitada",
      "presspullHeightOr": "Especifique a altura da extrusão ou",
      "presspullOffsetOr": "Especifique a distância de deslocamento ou",
      "selectObjectsToSlice": "Selecionar objetos a serem fatiados",
      "sliceStartOr": "Especificar ponto inicial de plano de fatiamento ou",
      "sectionFirstPointOr": "Especificar o primeiro ponto no Plano de corte por",
      "planeSecondPoint": "Especificar o segundo ponto no plano",
      "sliceObject": "Selecionar um círculo, elipse, arco, splice 2D, polilinha 2D para definir o plano de corte",
      "sectionObject": "Selecionar um círculo, uma elipse, um arco, uma spline 2D, uma polilinha 2D",
      "sliceSurface": "Selecionar uma superfície",
      "planeSectionPoint": "Especificar um ponto no plano de corte",
      "planeZAxisPoint": "Especificar um ponto no eixo Z (normal) do plano",
      "planeViewPoint": "Especificar um ponto no plano de visualização atual",
      "planeXYPoint": "Especificar um ponto no plano XY",
      "planeYZPoint": "Especificar um ponto no plano YZ",
      "planeZXPoint": "Especificar um ponto no plano ZX",
      "planeFirstPoint": "Especificar o primeiro no plano",
      "planeThirdPoint": "Especificar o terceiro ponto no plano",
      "sliceSideOr": "Especificar um ponto no lado desejado ou",
      "sliceBoth": "Ambos",
      "filletEdgeSelectOr": "Selecionar uma aresta ou",
      "filletEdgeChainOr": "Selecionar uma cadeia de aresta ou",
      "filletEdgeLoopOr": "Selecionar aresta de loop ou",
      "edgeLoopOption": "Inserir uma opção",
      "filletEdgeAccept": "Pressione Enter para aceitar a concordância ou",
      "filletEdgeRadiusOr": "Insira o raio da concordância ou",
      "filletEdgeAcceptRadiusOr": "Especifique o raio ou",
      "filletEdgeGripRadiusOr": "Especifique o raio ou",
      "chamferEdgeSelectOr": "Selecione uma aresta ou",
      "chamferEdgeAnotherOr": "Selecionar outra aresta na mesma face ou",
      "chamferEdgeLoopOr": "Selecionar aresta de loop ou",
      "chamferEdgeAccept": "Pressione Enter para aceitar o chanfro ou",
      "chamferEdgeDistance1Or": "Especifique a distância1 ou",
      "chamferEdgeDistance2Or": "Especifique a distância2 ou",
      "chamferEdgeBaseDistanceOr": "Especifique a distância da superfície de base do chanfro ou",
      "chamferEdgeOtherDistanceOr": "Especifique a distância da outra superfície do chanfro ou",
      "solideditOption": "Inserir uma opção de edição de sólidos",
      "solideditFaceOption": "Inserir uma opção de edição de face",
      "selectFacesOr": "Selecionar faces ou",
      "removeFacesOr": "Remover faces ou",
      "solideditHeightOr": "Especificar altura da extrusão ou",
      "solideditExtrudeTaper": "Especificar ângulo de conicidade para extrusão",
      "solideditBase": "Especificar um ponto base ou deslocamento",
      "solideditSecond": "Especificar um segundo ponto de deslocamento",
      "solideditAxisOr": "Especificar um ponto do eixo ou",
      "solideditAxisFirst": "Especificar o primeiro ponto no eixo de rotação",
      "solideditAxisSecond": "Especificar o segundo ponto no eixo de rotação",
      "solideditOrigin": "Especificar a origem da rotação",
      "solideditAngleOr": "Especificar um ângulo de rotação ou",
      "solideditOffset": "Especificar a distância de deslocamento",
      "solideditTaperBase": "Especificar o ponto base",
      "solideditTaperAxis": "Especificar outro ponto ao longo do eixo de conicidade",
      "solideditTaperAngle": "Especificar o ângulo de conicidade",
      "specifyAPoint": "Especificar um ponto",
      "specifyAPointOr": "Especificar um ponto ou",
      "specifyThroughPoint": "Especificar ponto de passagem",
      "specifyThroughPointAxis": "Especificar ponto de passagem",
      "xlineAngleOr": [
        "Inserir ângulo de linha infinita (",
        [
          "angle"
        ],
        ") ou"
      ],
      "xlineAngle": "Inserir ângulo de linha infinita",
      "selectLineObject": "Selecionar um objeto linha",
      "specifyAngleVertexPoint": "Especificar ponto de vértice do ângulo",
      "specifyAngleStartPoint": "Especificar ponto inicial do ângulo",
      "specifyAngleEndPoint": "Especificar ponto final do ângulo",
      "xlineOffsetDistanceOr": "Especificar distância das cópias paralelas ou",
      "specifySideToOffset": "Especificar lado a deslocar",
      "rayStartPoint": "Especificar ponto inicial",
      "selectObjectToDivide": "Selecionar objeto a ser dividido",
      "selectObjectToMeasure": "Selecionar objeto a ser medido",
      "divideCountOr": "Inserir o número de segmentos ou",
      "divideCount": "Inserir o número de segmentos",
      "measureLengthOr": "Especificar o comprimento do segmento ou",
      "measureLength": "Especificar o comprimento do segmento",
      "blockToInsert": "Digitar o nome do bloco a ser inserido",
      "alignBlockWithObject": "Alinhar bloco com objeto?",
      "solidFirstPoint": "Especificar primeiro ponto",
      "solidSecondPoint": "Especificar segundo ponto",
      "solidThirdPoint": "Especificar terceiro ponto",
      "solidFourthPointOr": "Especificar quarto ponto ou",
      "face3dFirstPoint": "Especificar primeiro ponto ou",
      "face3dSecondPoint": "Especificar segundo ponto ou",
      "face3dThirdPoint": "Especificar terceiro ponto ou",
      "face3dFourthPoint": "Especificar quarto ponto ou",
      "exitFace3d": "sair",
      "createThreeSidedFace": "criar face de três lados",
      "exitSolid": "sair",
      "leaderStartPoint": "Especificar ponto inicial da linha de chamada",
      "leaderNextPoint": "Especificar próximo ponto",
      "leaderNextPointOr": "Especificar próximo ponto ou",
      "leaderFormatOption": "Insira a opção de formato da linha de chamada",
      "leaderFirstLine": "Insira a primeira linha do texto de anotação ou",
      "leaderOptions": "opções",
      "leaderNextLine": "Inserir a próxima linha do texto de anotação",
      "leaderAnnotationOption": "Insira uma opção de anotação",
      "leaderCopyObject": "Selecione um objeto a ser copiado",
      "mleaderArrowheadOr": "Especificar local da ponta de seta da linha de chamada ou",
      "mleaderArrowheadOrTyped": "Especifique o local da ponta de seta da linha de chamada ou",
      "mleaderLandingOr": "Especificar local do segmento de conexão da linha de chamada ou",
      "mleaderLandingOrTyped": "Especifique o local do segmento de conexão da linha de chamada ou",
      "mleaderTextCornerOr": "Especificar primeiro canto do texto ou",
      "mleaderTextCornerOrTyped": "Especificar primeiro canto do texto ou",
      "mleaderBlockInsertionOr": "Especifique ponto de inserção para o bloco ou",
      "mleaderOption": "Insira uma opção",
      "mleaderNextPointOrEnd": "Especifique o próximo ponto ou",
      "mleaderLeaderType": "Selecione um tipo de linha de chamada",
      "mleaderUseLanding": "Usar segmento de conexão",
      "mleaderContentType": "Selecione um tipo de conteúdo",
      "mleaderNextPoint": "Especifique o próximo ponto",
      "mleaderArrowhead": "Especifique a localização da ponta de seta da linha de chamada",
      "mleaderLanding": "Especifique a localização do segmento de conexão da linha de chamada",
      "mleaderOppositeCorner": "Especifique o canto oposto",
      "mleaderLandingDistance": "Especifique a distância fixa do segmento de conexão",
      "mleaderMaxPoints": "Insira o máximo de pontos para a linha da linha de chamada",
      "mleaderFirstAngle": "Insira a restrição do primeiro diedro",
      "mleaderSecondAngle": "Insira a restrição do segundo diedro",
      "mleaderBlockName": "Insira o nome do bloco",
      "mleaderSelectMtext": "Selecione um objeto textoM",
      "mleaderDefaultLandingFirst": "primeiro o segmento de conexão da Linha de chamada",
      "mleaderDefaultArrowheadFirst": "primeiro a ponta de seta da linHa de chamada",
      "mleaderDefaultContentFirst": "primeiro o Conteúdo",
      "mleaderDefaultOptions": "Opções",
      "mleaderDefaultLeaderType": "Tipo de Linha de chamada",
      "mleaderDefaultLanding": "segmento de conexão dA linha de chamada",
      "mleaderDefaultContentType": "tipo de Conteúdo",
      "mleaderDefaultMaxpoints": "Máximo de pontos",
      "mleaderDefaultFirstAngle": "Primeiro diedro",
      "mleaderDefaultSecondAngle": "Segundo diedro",
      "mleaderDefaultExit": "opções de saIr",
      "mleaderDefaultEnd": "Fim",
      "mleaderDefaultYes": "Sim",
      "mleaderDefaultStraight": "Reto",
      "mleaderDefaultSpline": "sPline",
      "mleaderDefaultNone": "Nenhum",
      "mleaderDefaultBlock": "Bloco",
      "mleaderDefaultMtext": "TextoM",
      "wipeoutFirstPoint": "Especificar primeiro ponto ou",
      "wipeoutSecondPoint": "Especificar próximo ponto",
      "wipeoutNextPointOr": "Especificar próximo ponto ou",
      "wipeoutNextPointOrClose": "Especificar próximo ponto ou",
      "selectClosedPolyline": "Selecionar polilinha fechada",
      "erasePolyline": "Apagar polilinha?",
      "wipeoutFrameMode": "Inserir modo",
      "wipeoutFramesOn": "Ativado",
      "wipeoutFramesOff": "Desativado",
      "wipeoutFramesDisplay": "Exibir mas não plotar"
    },
    "promptForms": {
      "specifySideToOffset": "spaced",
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
      "sliceStartOr": "open",
      "solidHeightTopOr": "spaced",
      "enterPatternNameOrVaries": "open",
      "patternAngleVaries": "tight",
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
      "dimStyleRedefine": "tight",
      "mredoCount": "tight",
      "presspullHeightOr": "tight",
      "presspullOffsetOr": "tight",
      "presspullSelect": "tight",
      "selectDimensionsToSpace": "tight",
      "selectGripToEditPathArrayOr": "tight",
      "selectPolylineOr": "tight",
      "spaceBaseDimension": "tight",
      "specifyDistanceBetweenRowsOfCell": "tight",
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
      "enterThirdCvPointOr": "spaced",
      "patternScaleVaries": "tight",
      "patternAngleVaries": "tight"
    },
    "promptTails": {
      "layerColor": ""
    },
    "format": {
      "idle": "Comando",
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
            "to": " para",
            "of": " de",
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
      "keywordOr": " ou ",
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
      "polar": "Dist<Ang"
    },
    "messages": {
      "moveGripMode": "** MOVER **",
      "dynamicUcsMode": [
        " <UCS dinâmico ",
        [
          "state",
          1,
          {
            "on": "ativado",
            "other": "desativado"
          }
        ],
        ">"
      ],
      "cannotTrimPolygonMesh": "Malha poligonal\nNão é possível APARAR este objeto.",
      "cannotExtendPolygonMesh": "Malha poligonal\nNão é possível ESTENDER este objeto.",
      "polygonMeshNoCoordinateSystem": "o objeto Malha poligonal 3D não define um sistema de coordenadas",
      "meshCurrentVertex": [
        "Vértice atual (",
        [
          "m"
        ],
        ",",
        [
          "n"
        ],
        ")."
      ],
      "noVisibleVertices": "Não há vértices visíveis",
      "tooFewControlVertices": [
        "Poucos vértices de controle na direção ",
        [
          "direction",
          1,
          {
            "M": "M",
            "N": "N",
            "other": "ambas"
          }
        ],
        ". Devem ser superiores a ",
        [
          "count",
          1,
          {
            "2": "dois",
            "other": "três"
          }
        ],
        "."
      ],
      "tooManyControlVertices": "Muitos vértices de controle. Devem ser inferiores a 12.",
      "surfuOutOfRange": [
        "SURFU está fora do intervalo. Utilizando um valor de ",
        [
          "value"
        ],
        "."
      ],
      "surfvOutOfRange": [
        "SURFV está fora do intervalo. Utilizando um valor de ",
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
              "spline malha ",
              [
                "size"
              ],
              " (malha de ajuste ",
              [
                "fit"
              ],
              ")"
            ],
            "other": [
              "malha ",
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
            "m": " M fechado",
            "n": " N fechado",
            "both": " M,N fechado",
            "other": ""
          }
        ]
      ],
      "listMeshVertex": "             Malha",
      "listMeshPoint": [
        "                no ponto, X=",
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
        "Comando \"",
        [
          "name"
        ],
        "\" desconhecido. Pressione F1 para obter ajuda."
      ],
      "cancel": "*Cancelar*",
      "commandCancelled": "*Cancelar*",
      "resumingCommand": [
        "Retomando o comando ",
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
        " (somente leitura)"
      ],
      "readOnlyListed": "(somente leitura)",
      "unknownVariableName": "Nome de variável desconhecido. Digite DEFVAR ? para obter uma lista de variáveis.",
      "cannotSetVariable": [
        "Não é possível definir ",
        [
          "name"
        ],
        " para esse valor."
      ],
      "requiresZeroOrOne": "Requer apenas 0 ou 1.",
      "requiresZeroOrOneOrKeyword": "Requer apenas 0 ou 1, ou opção.",
      "notTransparent": "** Esse comando não pode ser chamado de modo transparente **",
      "rotateSettings": [
        "Ângulo positivo atual no UCS:  ANGDIR=sentido anti-horário  ANGBASE=",
        [
          "angbase"
        ]
      ],
      "rotatingCopy": "Rotacionando uma cópia dos objetos selecionados.",
      "scalingCopy": "Alterando a escala de uma cópia dos objetos selecionados.",
      "trimExtendSettings": [
        "Configurações atuais: Projeção=UCS, Aresta=",
        [
          "edge",
          1,
          {
            "extend": "Estender",
            "other": "Nenhum"
          }
        ],
        ", Modo=",
        [
          "mode",
          1,
          {
            "standard": "Padrão",
            "other": "Rápido"
          }
        ]
      ],
      "selectCuttingEdges": "Selecionar limites de recorte ...",
      "selectBoundaryEdges": "Selecionar arestas de limite...",
      "doesNotIntersectCuttingEdge": "Não interseciona com a aresta de corte.",
      "pathDoesNotIntersectBoundingEdge": "O caminho não efetua a intersecção com a aresta de limite.",
      "objectDoesNotIntersectEdge": "Objeto não faz intersecção com uma aresta.",
      "cannotExtendObject": "Não é possível ESTENDER este objeto.",
      "cannotExtendThisObject": "Não é possível ESTENDER este objeto.",
      "cannotExtendClosedPolyline": "Não é possível estender uma polilinha fechada.",
      "cannotTrimObject": "Não é possível APARAR este objeto.",
      "cannotTrimThisObject": "Não é possível APARAR este objeto.",
      "objectPerpendicularToUcs": "O objeto é perpendicular ao plano XY do UCS.",
      "edgePerpendicularToUcs": "A aresta é perpendicular ao plano XY do UCS.",
      "noEdgeInThatDirection": "Não há arestas nessa direção.",
      "noObjectsCrossedByCrossingWindow": "Nenhum objeto interseccionado por janela de intersecção.",
      "circleMustIntersectTwice": "O círculo deve fazer intersecção duas vezes.",
      "curveMustIntersectTwice": "A curva deve fazer intersecção com os limites de recorte pelo menos duas vezes.",
      "filletSettings": [
        "Configurações atuais: Modo = APARAR, Raio = ",
        [
          "radius"
        ]
      ],
      "chamferSettings": [
        "(modo APARAR) Chanfro atual Dist1 = ",
        [
          "dist1"
        ],
        ", Dist2 = ",
        [
          "dist2"
        ]
      ],
      "offsetSettings": [
        "Configurações atuais: Apagar fonte=",
        [
          "erase",
          1,
          {
            "yes": "Sim",
            "other": "Não"
          }
        ],
        "  Camada=",
        [
          "layer",
          1,
          {
            "current": "Atual",
            "other": "Origem"
          }
        ],
        "  OFFSETGAPTYPE=0"
      ],
      "objectOnLockedLayer": "O objeto está em uma camada bloqueada.",
      "objectNotABlock": " O objeto não é um bloco.",
      "blockHasNoEditableAttributes": " O bloco não possui atributos editáveis.",
      "selectedEntityNotABlock": "A entidade selecionada não é um bloco.",
      "selectedBlockHasNoEditableAttributes": "O bloco selecionado não tem atributos editáveis.",
      "matchpropSettings": "Configurações ativas atuais:  Cor Camada Tipolinha Espessura de linha Espessura Cota Texto Hachura",
      "matchpropLockedDestination": "O objeto de destino está em uma camada bloqueada.\nNão é possível atualizá-lo.",
      "varies": "vários",
      "layerNotFound": [
        "Não é possível localizar camada \"",
        [
          "name"
        ],
        "\"."
      ],
      "invalidLayerName": "Nome camada inválido.",
      "currentLayerName": [
        "Camada atual:  \"",
        [
          "name"
        ],
        "\""
      ],
      "layerListColumns": "    Nome da camada       Estado       Cor      Tipo de linha  Espessura de linha\n-------------------------  ----------- ----------    --------------  ---------------",
      "layerOn": "ativada",
      "layerOff": "desativada",
      "layerLockedFlag": "-B",
      "layerPlotsFlag": "-P",
      "layerListCurrent": [
        "Camada atual: \"",
        [
          "name"
        ],
        "\""
      ],
      "noMatchingLayerNames": "Não foram encontrados nomes de camadas correspondentes.",
      "layerAlreadyExists": [
        "A camada \"",
        [
          "name"
        ],
        "\" já existe."
      ],
      "invalidLayerNameQuoted": [
        "\"",
        [
          "name"
        ],
        "\" é um nome de camada inválido."
      ],
      "cannotRenameLayer": [
        "Não é possível renomear camada \"",
        [
          "name"
        ],
        "\"."
      ],
      "layerNameInUse": [
        "Já existe um camada nomeado como \"",
        [
          "name"
        ],
        "\"."
      ],
      "layersNotDeleted": "As camadas selecionadas não puderam ser excluídas.",
      "layerNoObjectFound": "Não foi encontrado nenhum objeto.",
      "layerMadeCurrent": [
        "A camada \"",
        [
          "name"
        ],
        "\" se transformou na atual."
      ],
      "invalidColor": "Cor inválida.",
      "layerLoadedLinetypes": "Tipos de linha carregados:",
      "layerLinetypeNotFound": [
        "Tipo de linha \"",
        [
          "name"
        ],
        "\" não encontrado. Use o comando TIPOLINHA para carregá-lo."
      ],
      "linetypeNotLoaded": [
        "Tipo de linha \"",
        [
          "name"
        ],
        "\" não encontrado. Use o comando TIPOLINHA para carregá-lo."
      ],
      "invalidLinetypeName": "Nome tipo de linha inválido.",
      "cannotChangeThickness": [
        "Não é possível alterar a espessura para ",
        [
          "type",
          1,
          {
            "ellipse": "ELLIPSE",
            "spline": "SPLINE",
            "polyline3d": "Polilinhas 3D",
            "mtext": "MTEXT",
            "dimension": "DIMENSION",
            "hatch": "HATCH",
            "region": "REGION",
            "solid3d": "3DSOLID",
            "face3d": "FACE3Ds",
            "polygonMesh": "Malhas poligonais 3D",
            "xline": "XLINE",
            "ray": "RAY",
            "wipeout": "WIPEOUT",
            "image": "IMAGE",
            "table": "ACAD_TABLE",
            "mleader": "MULTILEADER",
            "leader": "LEADER",
            "other": "BLOCOs"
          }
        ],
        "."
      ],
      "invalidThroughPoint": "Ponto de passagem inválido.",
      "cannotOffsetObject": "Não é possível deslocar esse objeto.",
      "cannotOffsetAtViewDirection": "Não é possível deslocar esse objeto na direção da vista atual.",
      "objectsFound": [
        [
          "box",
          1,
          {
            "yes": "Especificar canto oposto: ",
            "other": ""
          }
        ],
        [
          "found"
        ],
        " encontrado(s)",
        [
          "duplicate",
          2,
          {
            "=0": "",
            "other": [
              " (",
              0,
              " duplicado(s))"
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
              " removido"
            ]
          }
        ],
        [
          "hasTotal",
          1,
          {
            "yes": [
              ", total ",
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
            "window": "Janela",
            "crossing": "Intersecção",
            "other": "Cerca"
          }
        ],
        " laço – Pressione a barra de espaço para alternar as opções"
      ],
      "onLockedLayer": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " estava em uma camada bloqueada."
            ],
            "other": [
              0,
              " estavam camadas bloqueadas."
            ]
          }
        ]
      ],
      "noPreviousSelection": "Não há nenhum conjunto de seleção anterior.",
      "allSelectionsUndone": "Todas as seleções foram desfeitas.",
      "invalidWindowSpecification": "Especificação de janela inválida.",
      "invalidResponse": "Resposta inválida.",
      "polygonSegmentZeroLength": "Ponto inválido, segmento poligonal de comprimento zero.",
      "polygonSegmentsIntersect": "Ponto inválido, segmentos poligonais não podem fazer intersecção.",
      "copyModeMultiple": "Configurações atuais: Modo de cópia = Múltiplo",
      "stretchSelection": "Selecione os objetos a esticar interseccionando a janela ou o polígono...",
      "currentLineWidth": [
        "A largura da linha atual é ",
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
              0,
              " objeto apagado."
            ],
            "other": [
              0,
              " objetos apagados."
            ]
          }
        ]
      ],
      "snapMode": [
        " <Snap ",
        [
          "state",
          1,
          {
            "on": "ativado",
            "other": "desativado"
          }
        ],
        ">"
      ],
      "osnapMode": [
        " <Osnap ",
        [
          "state",
          1,
          {
            "on": "ativado",
            "other": "desativado"
          }
        ],
        ">"
      ],
      "orthoMode": [
        " <Ortogonal ",
        [
          "state",
          1,
          {
            "on": "ativado",
            "other": "desativado"
          }
        ],
        ">"
      ],
      "polarMode": [
        " <Polar ",
        [
          "state",
          1,
          {
            "on": "ativado",
            "other": "desativado"
          }
        ],
        ">"
      ],
      "otrackMode": [
        " <Rastreamento de snap ao objeto ",
        [
          "state",
          1,
          {
            "on": "ativado",
            "other": "desativado"
          }
        ],
        ">"
      ],
      "gridMode": [
        " <Grade ",
        [
          "state",
          1,
          {
            "on": "ativado",
            "other": "desativado"
          }
        ],
        ">"
      ],
      "selectionCyclingMode": [
        " <Ciclo de seleção ",
        [
          "state",
          1,
          {
            "on": "ativado",
            "other": "desativado"
          }
        ],
        ">"
      ],
      "everythingDeselected": "A seleção de tudo foi cancelada",
      "selectingObjectsDone": "Selecionando objetos...concluído.",
      "fromNeedsPoint": "DE requer um prompt de ponto.",
      "fromBase": "DE: especifique o ponto base.",
      "fromOffset": "DE: deslocamento a partir do ponto base.",
      "angleOverride": [
        "Sobreposição de ângulo: ",
        [
          "angle"
        ]
      ],
      "zNotAllowed": "Coordenadas Z não são permitidas aqui.",
      "saveUnavailable": "Não é possível salvar em um arquivo aqui.",
      "openUnavailable": "Não é possível abrir um arquivo aqui.",
      "openFailed": "Não foi possível abrir o arquivo.",
      "saveFailed": "Não foi possível salvar o arquivo.",
      "dxfHeaderError": [
        "Erro no cabeçalho do desenho online ",
        [
          "line"
        ],
        "."
      ],
      "dxfReadError": [
        "Erro de leitura DXF online ",
        [
          "line"
        ],
        "."
      ],
      "dxfNotValid": [
        [
          "name"
        ],
        " não é um arquivo DXF válido"
      ],
      "dxfDiscarded": "Entrada DXF inválida ou incompleta - desenho descartado.",
      "dxfLeftOut": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " objeto não aberto"
            ],
            "other": [
              0,
              " objetos não abertos"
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
        "Resolver Refex \"",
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
        "\" não pode ser encontrado."
      ],
      "xrefLabel": [
        "Refex ",
        [
          "path"
        ]
      ],
      "dxfLowPrecision": "Atenção: Você especificou uma precisão baixa para o arquivo DXF, o que pode resultar na perda da exatidão do desenho.",
      "dxfNotSaved": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " objeto não salvo"
            ],
            "other": [
              0,
              " objetos não salvos"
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
              " objeto de um layout não aberto"
            ],
            "other": [
              0,
              " objetos de layouts não abertos"
            ]
          }
        ],
        "."
      ],
      "dxfUnreadable": [
        [
          "count",
          2,
          {
            "one": [
              "Não foi possível ler ",
              0,
              " objeto."
            ],
            "other": [
              "Não foi possível ler ",
              0,
              " objetos."
            ]
          }
        ]
      ],
      "fileError": {
        "invalidJson": "O arquivo não é um JSON válido.",
        "unrecognised": "Arquivo de desenho não reconhecido.",
        "notADrawing": "Este arquivo não é um desenho do MellowCAD.",
        "newerVersion": "Este desenho foi criado com uma versão mais recente do MellowCAD. Atualize para abri-lo."
      },
      "clipboardEmpty": "Não há nada na área de transferência.",
      "noUnusedBlocks": "Não há blocos não utilizados.",
      "blocksPurged": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " bloco eliminado."
            ],
            "other": [
              0,
              " blocos eliminados."
            ]
          }
        ]
      ],
      "purgeSettings": "Itens aninhados = Desativar    Dados órfãos = Desativar",
      "deletingBlock": [
        "Excluindo bloco \"",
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
              " bloco excluído(s)."
            ],
            "other": [
              0,
              " blocos excluído(s)."
            ]
          }
        ]
      ],
      "noUnreferencedBlocks": "Nenhum blocos sem referência encontrado.",
      "deletingLinetype": [
        "Excluindo tipo de linha \"",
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
              " tipo de linha excluído(s)."
            ],
            "other": [
              0,
              " tipos de linha excluído(s)."
            ]
          }
        ]
      ],
      "noUnreferencedLinetypes": "Nenhum tipos de linha sem referência encontrado.",
      "noBlocks": "Nenhum bloco definido.",
      "blockUndefined": [
        "O bloco \"",
        [
          "name"
        ],
        "\" não está definido."
      ],
      "insertXref": "** Erro: Não é possível INSERIR uma refex. Em vez disso, utilize Anexar REFEX.",
      "hatchPatternUnknown": "Nome de padrão desconhecido.",
      "hatchObjectRequired": "O objeto selecionado deve ser um objeto de hachura.",
      "hatchObjectsRemoved": [
        [
          "count"
        ],
        " objetos removidos do conjunto de seleção."
      ],
      "hatchTooDense": "Espaçamento de hachura denso demais, ou tamanho do traço pequeno demais.",
      "hatchNoBoundary": "Não foi encontrado nenhum limite de hachura válido.",
      "noBoundaryToUndo": "Não há limites a serem desfeitos.",
      "areaAlreadySpecified": "Esta área já foi especificada.",
      "unableToHatchBoundary": "Não é possível hachurar o limite.",
      "pointOnObject": "O ponto está diretamente em um objeto.",
      "textStyleUndefined": [
        "Não é possível localizar estilo de texto \"",
        [
          "name"
        ],
        "\"."
      ],
      "textJustifyOptions": [
        "Insira uma opção [",
        [
          "keywords"
        ],
        "]:"
      ],
      "attributeModes": [
        "Modos de atributos atuais:\nInvisível=",
        [
          "invisible",
          1,
          {
            "yes": "S",
            "other": "N"
          }
        ],
        "  Constante=",
        [
          "constant",
          1,
          {
            "yes": "S",
            "other": "N"
          }
        ],
        "  Verificação=",
        [
          "verify",
          1,
          {
            "yes": "S",
            "other": "N"
          }
        ],
        "  Predefinido=",
        [
          "preset",
          1,
          {
            "yes": "S",
            "other": "N"
          }
        ],
        "  Bloquear posição=",
        [
          "lockPosition",
          1,
          {
            "yes": "S",
            "other": "N"
          }
        ],
        "  Anotativo=N  Múltiplas linhas=N"
      ],
      "enterAttributeValues": "Insira os valores do atributo",
      "verifyAttributeValues": "Verifique os valores do atributo",
      "explodeRejected": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " não pôde ser explodido."
            ],
            "other": [
              0,
              " não puderam ser explodidos."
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
              " era uma referência externa."
            ],
            "other": [
              0,
              " eram uma referência externa."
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
              " foi minserido."
            ],
            "other": [
              0,
              " foram minseridos."
            ]
          }
        ]
      ],
      "requiresNumberOrTwoCorners": "Requer um número ou dois pontos de canto 2D.",
      "explodeLostWidth": "A explosão desta polilinha causou a perda das informações de largura.\nO comando DESFAZER irá restaurá-las.",
      "explodeCannot": [
        "Não é possível explodir ",
        [
          "name"
        ]
      ],
      "noneFound": "Nenhum foi encontrado.",
      "massPropRegionsIgnored": [
        [
          "count",
          2,
          {
            "=1": "1 região ignorada.",
            "other": [
              0,
              " regiões ignoradas."
            ]
          }
        ]
      ],
      "massPropNoneSelected": "Não há sólidos ou regiões selecionados.",
      "massPropNothingSelected": "Nada foi selecionado.",
      "massPropUnableToOpen": [
        "Não é possível abrir o arquivo de propriedades de área e de massa ",
        [
          "name"
        ],
        "."
      ],
      "massPropRegions": [
        "\n ----------------   REGIÕES   ---------------- \n\nÁrea:                    ",
        [
          "area"
        ],
        " \nPerímetro:               ",
        [
          "perimeter"
        ],
        " \nCaixa delimitadora:   X: ",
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
        " \nCentroide:            X: ",
        [
          "x"
        ],
        " \n                      Y: ",
        [
          "y"
        ],
        " \nMomentos de inércia:  X: ",
        [
          "momentX"
        ],
        "  \n                      Y: ",
        [
          "momentY"
        ],
        "  \nProduto de inércia:  XY: ",
        [
          "productXY"
        ],
        "  \nRaios de giro:        X: ",
        [
          "radiusX"
        ],
        " \n                      Y: ",
        [
          "radiusY"
        ],
        " \nMomentos principais e direções X-Y em relação ao centroide:\n                      l: ",
        [
          "i"
        ],
        " em [",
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
        " em [",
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
        "\n ----------------   REGIÕES   ---------------- \n\nÁrea:                    ",
        [
          "area"
        ],
        " \nPerímetro:               ",
        [
          "perimeter"
        ],
        " \nCaixa delimitadora:   X: ",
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
        " \nCentroide:            X: ",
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
        "\n ----------------   SÓLIDOS    ---------------- \n\nMassa:                   ",
        [
          "mass"
        ],
        " \nVolume:                  ",
        [
          "volume"
        ],
        " \nCaixa delimitadora:   X: ",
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
        " \nCentroide:            X: ",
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
        " \nMomentos de inércia:  X: ",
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
        "  \nProdutos de inércia: XY: ",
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
        "  \nRaio de giro:         X: ",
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
        " \nPrincipais momentos e direções X Y Z em relação ao centroide.\n                      I: ",
        [
          "i"
        ],
        " com [",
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
        " com [",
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
        "]\n                      K: ",
        [
          "k"
        ],
        " com [",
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
      "noneFoundToConvert": "Nenhum foi encontrado.",
      "onlySplineFittedPolylines": "Somente spline  ajustada a polilinhas podem ser convertidas em splines.",
      "unableToConvertSelectedObject": "Não é possível converter o objeto selecionado.",
      "currentUcsName": [
        "Nome do ucs atual:  ",
        [
          "kind",
          1,
          {
            "world": "*UNIVERSAL*",
            "unnamed": "*SEM NOME*",
            "top": "*SUPERIOR*",
            "bottom": "*INFERIOR*",
            "front": "*FRONTAL*",
            "back": "*POSTERIOR*",
            "left": "*ESQUERDO*",
            "right": "*DIREITO*",
            "other": [
              [
                "name"
              ]
            ]
          }
        ]
      ],
      "listedUcsName": [
        "Nome atual de ucs: ",
        [
          "kind",
          1,
          {
            "world": "*UNIVERSAL*",
            "unnamed": "*SEM NOME*",
            "top": "*SUPERIOR*",
            "bottom": "*INFERIOR*",
            "front": "*FRONTAL*",
            "back": "*POSTERIOR*",
            "left": "*ESQUERDO*",
            "right": "*DIREITO*",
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
      "savedUcsHeader": "Sistemas de coordenadas gravados:",
      "savedUcsEntry": [
        "\"",
        [
          "name"
        ],
        "\"\n     Origem = <",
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
        ">, Eixo X = <",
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
        ">\n     Eixo Y = <",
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
        ">, Eixo Z = <",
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
        "Não é possível localizar UCS \"",
        [
          "name"
        ],
        "\"."
      ],
      "planUcsNotFound": [
        "Não é possível localizar UCS \"",
        [
          "name"
        ],
        "\"."
      ],
      "noMatchingUcs": "  Não foram encontrados nomes de UCS correspondentes.",
      "ucsDeleted": [
        "Foram excluídos ",
        [
          "count"
        ],
        " ",
        [
          "count",
          2,
          {
            "one": "nome",
            "other": "nomes"
          }
        ],
        " de UCS."
      ],
      "invalidUcsName": "Nome UCS inválido.",
      "coincidentWithFirstPoint": "Coincidente com o primeiro ponto",
      "pointsAreColinear": "Os pontos são colineares",
      "pointsAreCoincident": "Os pontos são coincidentes",
      "noSolidSurfaceOrMesh": "Nenhum sólido 3D, superfície ou malha detectados.",
      "ucsNoCoordinateSystem": "Este objeto não define um sistema de coordenadas",
      "polyline3dNoCoordinateSystem": "o objeto Polilinha 3D não define um sistema de coordenadas",
      "zAxisNotSupported": "Opção de eixo Z não é suportada para o objeto selecionado.",
      "noPreviousUcs": "Nenhum sistema de coordenadas anterior foi gravado.",
      "everythingUndone": "Tudo foi desfeito",
      "nothingToUndo": "Nada a desfazer",
      "nothingToRedo": "Nada a refazer",
      "everythingRedone": "Tudo foi refeito",
      "redoMustFollowUndo": "REFAZER deve seguir imediatamente após o comando D ou DESFAZER.",
      "alreadyRedone": "A última operação DESFAZER já foi refeita.",
      "undoSettings": [
        "Configurações atuais: Automático = ",
        [
          "auto",
          1,
          {
            "on": "Ativado",
            "other": "Desativado"
          }
        ],
        ", Controle = ",
        [
          "control",
          1,
          {
            "all": "Todas",
            "one": "Um",
            "other": "Nenhum"
          }
        ],
        ", Combinar = ",
        [
          "combine",
          1,
          {
            "yes": "Sim",
            "other": "Não"
          }
        ],
        ", Camada = ",
        [
          "layer",
          1,
          {
            "yes": "Sim",
            "other": "Não"
          }
        ]
      ],
      "markEncountered": "Marca encontrada",
      "startOfGroup": "Início de grupo encontrado.\nÉ necessário digitar DESFAZER FIM para prosseguir.",
      "undoGroup": "GRUPO",
      "undoListGroup": "Grupo de comandos",
      "undoListMark": "- Marca -",
      "dropGeometryStep": "DROPGEOM GRUPO",
      "menuStep": [
        [
          "command"
        ],
        " GRUPO"
      ],
      "emptyMenuStep": [
        "GRUPO ",
        [
          "command"
        ]
      ],
      "shortcutMenuEntry": [
        [
          "entry",
          1,
          {
            "erase": "Apagar",
            "move": "Mover",
            "copySelection": "Copiar seleção",
            "scale": "Escala",
            "rotate": "Rotacionar",
            "deselectAll": "Desmarcar tudo",
            "properties": "Propriedades",
            "pan": "Pan",
            "cut": "Cortar",
            "copy": "Copiar",
            "copyBase": "Copiar com ponto base",
            "paste": "Colar",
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
      "menuItemStep": "GRUPO item de menu",
      "intelliZoomStep": "INTELLIZOOM",
      "intelliPanStep": "INTELLIPAN",
      "viewCubeStep": "'.VIEWCUBEACTION",
      "layerManagerStep": "'.-CAMADA",
      "changePropertiesStep": "ALTPROP",
      "modifyPropertyStep": "Modify Property",
      "gripEditStep": "Edição de alça",
      "uDisabled": "Comando D desativado. Use DESFAZER para ativá-lo.",
      "redoDisabled": [
        [
          "command",
          1,
          {
            "mredo": "Comandos REFAZER e MREDO desativados",
            "other": "Comando REFAZER desativado"
          }
        ],
        ". Use DESFAZER C para ativá-lo."
      ],
      "requiresIntegerValueOrKeyword": [
        "Requer um valor inteiro ",
        [
          "value"
        ],
        ", ou opção."
      ],
      "requiresIntegerBetweenOrKeyword": [
        "Requer um inteiro entre ",
        [
          "min"
        ],
        " e ",
        [
          "max"
        ],
        ", ou opção."
      ],
      "yesOrNoPlease": "Escolha Sim ou Não.",
      "requiresDistanceNumberXOrKeyword": "Requer uma distância, númeroX ou uma opção.",
      "noPreviousView": "Nenhuma vista anterior foi gravada.",
      "currentLinetype": [
        "Tipo de linha atual:  \"",
        [
          "name"
        ],
        "\""
      ],
      "linetypeByLayer": "PorCamada",
      "linetypeNotFound": [
        "Tipo de linha \"",
        [
          "name"
        ],
        "\" não encontrado em acad.lin.\nUtilize a opção \"Carregar\" para carregá-lo a partir de outro arquivo."
      ],
      "loadedLinetypes": "PorCamada, PorBloco ou um dos tipos de linha carregados:",
      "linetypeColumns": "      Nome          Descrição\n---------------- ------------------",
      "linetypesInFile": [
        "Tipos de linha definidos no arquivo ",
        [
          "file"
        ],
        ":"
      ],
      "fileLinetypeColumns": "      Nome          Descrição\n---------------- -------------------",
      "solidLine": "Linha sólida",
      "noMatchingLinetypes": "  Não foram encontrados nomes de tipos de linha correspondentes.",
      "linetypeLoaded": [
        "Tipo de linha \"",
        [
          "name"
        ],
        "\" carregado."
      ],
      "linetypeReloaded": [
        "Tipo de linha \"",
        [
          "name"
        ],
        "\" recarregado."
      ],
      "noLinetypesInFile": [
        "Não foram encontrados tipos de linha correspondentes no arquivo ",
        [
          "file"
        ],
        "."
      ],
      "cantFindFile": [
        "\"",
        [
          "file"
        ],
        "\": Não é possível localizar o arquivo."
      ],
      "invalidColorNumber": "Número de cor inválido.",
      "tagCannotBeNull": "O identificador não pode ser nulo",
      "attdefTextStyle": [
        "Estilo de texto atual: \"",
        [
          "style"
        ],
        "\"  Altura do texto:  ",
        [
          "height"
        ],
        "  Justificar:  ",
        [
          "justify"
        ]
      ],
      "blockConversion": "Configurações atuais: Conversão de objetos=Converter",
      "invalidBlockName": "Nome de bloco inválido.",
      "invalidNewBlockName": "Nome bloco inválido.",
      "blockReferencesItself": [
        "Bloco \"",
        [
          "name"
        ],
        "\" faz referência a si mesmo"
      ],
      "blockRedefined": [
        "Bloco \"",
        [
          "name"
        ],
        "\" redefinido"
      ],
      "blockIsXref": [
        "\"",
        [
          "name"
        ],
        "\" é um Refex. Não pode ser redefinido."
      ],
      "zBaseNotZero": "Cuidado, a base Z de inserção não é zero.",
      "definedBlocks": "Blocos definidos.",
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
        "   Refex: não encontrada"
      ],
      "blockCounts": [
        "Blocos do   Referências   Blocos        Blocos\nusuário     externas      dependentes   sem nome\n",
        [
          "user"
        ],
        "      ",
        [
          "external"
        ],
        "         ",
        [
          "dependent"
        ],
        "         ",
        [
          "unnamed"
        ]
      ],
      "insertBlockCounts": [
        "Blocos do   Blocos\nusuário     sem nome\n",
        [
          "user"
        ],
        "      ",
        [
          "unnamed"
        ]
      ],
      "rectangleModes": [
        "Modos de retângulo atual:",
        [
          "corners",
          1,
          {
            "chamfer": [
              "  Chanfro=",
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
              "  Elevação=",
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
              "  Concordância=",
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
              "  Espessura=",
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
              "  Largura=",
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
              "  Rotação=",
              [
                "rotation"
              ]
            ],
            "other": ""
          }
        ]
      ],
      "textEditSettings": [
        "Configurações atuais: Modo de edição = ",
        [
          "mode",
          1,
          {
            "single": "Único",
            "other": "Múltiplo"
          }
        ]
      ],
      "totalArea": [
        "Área total = ",
        [
          "total"
        ]
      ],
      "areaReport": [
        "Área = ",
        [
          "area"
        ],
        ", ",
        [
          "measured",
          1,
          {
            "circumference": "Circunferência",
            "length": "Comprimento",
            "other": "Perímetro"
          }
        ],
        " = ",
        [
          "around"
        ]
      ],
      "objectHasNoArea": "O objeto selecionado não tem uma área",
      "polylineWidthIgnored": "Largura da polilinha ignorada no cálculo da área.",
      "allSegmentsUndone": "Todos os segmentos já foram desfeitos.",
      "polyline3dNotLevel": "Os vértices da polilinha 3D tinham coordenadas Z diferentes.",
      "all3dSegmentsUndone": "Todos os segmentos já foram desfeitos.",
      "distanceTotal": [
        "Distância = ",
        [
          "value"
        ]
      ],
      "distanceReport": [
        "Distância = ",
        [
          "distance"
        ],
        ", Ângulo no plano XY = ",
        [
          "angleInPlane"
        ],
        ",  Ângulo a partir do plano XY = ",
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
      "linesNonCoplanar": "As linhas são não coplanares.",
      "lineAndPolylineNonCoplanar": "Linha e polilinha são não coplanares.",
      "twoEntitiesNonCoplanar": "Duas entidades são não coplanares.",
      "cannotFilletBetween": "Não é possível fazer a concordância entre essas duas entidades.",
      "noValidFillet": [
        "Nenhuma concordância válida com raio de ",
        [
          "radius"
        ]
      ],
      "cannotFilletItself": "Não é possível fazer a concordância entre uma entidade e ela mesma.",
      "chamferNot3dPolyline": "  Objetos Polilinha 3D não podem ser chanfrado.",
      "filletNot3dPolyline": "  Objetos Polilinha 3D não podem ser com concordância.",
      "collinearCannotFillet": "As linhas colineares não podem ser com concordância.",
      "capNeedsLineOrRay": "A primeira entidade deve ser uma linha ou uma linha semi-infinita para concordância de capeamento.",
      "startPointMustDiffer": "O ponto inicial deve ser diferente do ponto de vértice",
      "noUsableObjectSelected": "Nenhum objeto utilizável foi selecionado",
      "collinearCannotChamfer": "As linhas colineares não podem ser chanfrado.",
      "cannotChamferItself": "Não é possível fazer o chanfro entre uma entidade e ela mesma.",
      "segmentsNotConsecutive": "Linhas pertencentes a polilinhas devem ser consecutivas ou serem separadas por um segmento",
      "notA2dPolyline": "O objeto selecionado não é uma polilinha 2D",
      "cornersSkipped": [
        [
          "parallel",
          2,
          {
            "=0": "",
            "one": [
              0,
              " era paralela    "
            ],
            "other": [
              0,
              " eram paralelas    "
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
              " era curto demais    "
            ],
            "other": [
              0,
              " eram curtos demais    "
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
              " era divergente    "
            ],
            "other": [
              0,
              " eram divergentes    "
            ]
          }
        ]
      ],
      "invalid": "*Inválido*",
      "styleNameInUse": [
        "Já existe um ",
        [
          "table",
          1,
          {
            "dimension": "estilo de cota",
            "other": "estilo de texto"
          }
        ],
        " nomeado como \"",
        [
          "name"
        ],
        "\"."
      ],
      "currentDimStyle": [
        "Estilo de cota atual:  ",
        [
          "name"
        ],
        "  Anotativo: Não"
      ],
      "dimStyleOfDimension": [
        "Estilo de cota: ",
        [
          "name"
        ]
      ],
      "unknownDimStyle": "Estilo de cota desconhecido.",
      "namedDimStyles": "Estilos de cota nomeados:",
      "noMatchingDimStyles": "  Não foram encontrados estilos de cota coincidentes.",
      "splineSettingsFit": [
        "Configurações atuais: Método=Ajustar Nós=",
        [
          "knots",
          1,
          {
            "chord": "Banzo",
            "sqrtChord": "Raiz quadrada",
            "other": "Uniforme"
          }
        ]
      ],
      "splineSettingsCv": [
        "Configurações atuais: Método=VC Grau=",
        [
          "degree"
        ]
      ],
      "requiresIntegerBetween": [
        "Requer um inteiro entre ",
        [
          "min"
        ],
        " e ",
        [
          "max"
        ],
        "."
      ],
      "commandCompletelyUndone": "O comando foi desfeito completamente.",
      "commandCompletelyUndoneShort": "O comando foi completamente desfeito.",
      "linesParallel": "As linhas são paralelas",
      "linesDiverge": "As linhas divergem",
      "filletRadiusTooLarge": "Raio da concordância é grande demais",
      "chamferDistanceTooLarge": "Distância do chanfro é grande demais",
      "cannotChamferArcSegments": "Não é possível chanfro segmentos de arco de polilinha.",
      "chamferRequiresLines": "Chanfro requer 2 linhas (não segmentos de arco).",
      "cannotFilletBetweenThese": "Não é possível fazer a concordância entre essas duas entidades.",
      "filletRequiresObjects": "Concord requer 2 linhas, arcos ou círculos.",
      "filletRequiresNotBlocks": "Concord requer 2 linhas, arcos ou círculos (não referências de bloco).",
      "filletRequiresNotTables": "Concord requer 2 linhas, arcos ou círculos (sem objetos de Tabela).",
      "filletRequiresNotDimensions": "Concord requer 2 linhas, arcos ou círculos (não cotas).",
      "unableToFilletCurves": "Não é possível fazer a concordância de curvas.",
      "noValidCurveFillet": [
        "Não há concordância válida com raio ",
        [
          "radius"
        ]
      ],
      "entitiesNonCoplanar": "As entidades são do tipo não coplanares.",
      "chamferRequiresTwoLines": "Chanfro requer 2 linhas.",
      "chamferRequiresNotBlocks": "Chanfro requer 2 linhas (não referências de bloco).",
      "chamferRequiresNotTables": "Chanfro requer 2 linhas (sem objetos de Tabela).",
      "chamferRequiresNotDimensions": "Chanfro requer 2 linhas (não cotas).",
      "cannotChamferBetween": "Não é possível chanfrar entre essas duas entidades.",
      "linesChamfered": [
        [
          "count",
          2,
          {
            "one": [
              "Em ",
              0,
              " linha foi aplicado o chanfro"
            ],
            "other": [
              "Em ",
              0,
              " linhas foram aplicada(s) o chanfro"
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
              "Em ",
              0,
              " linha foi aplicada a concordância"
            ],
            "other": [
              "Em ",
              0,
              " linhas foram aplicada(s) a concordância"
            ]
          }
        ]
      ],
      "nothingJoined": [
        "0 objetos unidos, ",
        [
          "count",
          2,
          {
            "one": [
              0,
              " objeto desconsiderado"
            ],
            "other": [
              0,
              " objetos desconsiderados"
            ]
          }
        ],
        " pela operação"
      ],
      "linesJoined": [
        [
          "count"
        ],
        " linhas unidas em 1 linha",
        [
          "discarded",
          2,
          {
            "=0": "",
            "one": [
              ", ",
              0,
              " objeto desconsiderado pela operação"
            ],
            "other": [
              ", ",
              0,
              " objetos desconsiderados pela operação"
            ]
          }
        ]
      ],
      "arcsJoined": [
        [
          "count"
        ],
        " arcos unidos em 1 arco",
        [
          "discarded",
          2,
          {
            "=0": "",
            "one": [
              ", ",
              0,
              " objeto desconsiderado pela operação"
            ],
            "other": [
              ", ",
              0,
              " objetos desconsiderados pela operação"
            ]
          }
        ]
      ],
      "arcsJoinedIntoCircle": [
        [
          "count"
        ],
        " arcos juntados e convertidos para um círculo",
        [
          "discarded",
          2,
          {
            "=0": "",
            "one": [
              ", ",
              0,
              " objeto desconsiderado pela operação"
            ],
            "other": [
              ", ",
              0,
              " objetos desconsiderados pela operação"
            ]
          }
        ]
      ],
      "objectsConvertedToPolylines": [
        [
          "count"
        ],
        " objetos convertidos em ",
        [
          "polylines",
          2,
          {
            "one": [
              0,
              " polilinha"
            ],
            "other": [
              0,
              " polilinhas"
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
              " objeto desconsiderado pela operação"
            ],
            "other": [
              ", ",
              0,
              " objetos desconsiderados pela operação"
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
              " segmento unido"
            ],
            "other": [
              0,
              " segmentos unidos"
            ]
          }
        ],
        " em 1 polilinha",
        [
          "discarded",
          2,
          {
            "=0": "",
            "one": [
              ", ",
              0,
              " objeto desconsiderado pela operação"
            ],
            "other": [
              ", ",
              0,
              " objetos desconsiderados pela operação"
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
              " segmento unido"
            ],
            "other": [
              0,
              " segmentos unidos"
            ]
          }
        ],
        " em ",
        [
          "polylines",
          2,
          {
            "one": [
              0,
              " polilinha 3D"
            ],
            "other": [
              0,
              " polilinhas 3D"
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
              " objeto desconsiderado pela operação"
            ],
            "other": [
              ", ",
              0,
              " objetos desconsiderados pela operação"
            ]
          }
        ]
      ],
      "ellipticalArcsJoined": [
        [
          "count"
        ],
        " arcos elípticos unidos em 1 arco",
        [
          "discarded",
          2,
          {
            "=0": "",
            "one": [
              ", ",
              0,
              " objeto desconsiderado pela operação"
            ],
            "other": [
              ", ",
              0,
              " objetos desconsiderados pela operação"
            ]
          }
        ]
      ],
      "objectsJoinedIntoSplines": [
        [
          "count"
        ],
        " objetos unidos em ",
        [
          "splines",
          2,
          {
            "one": [
              0,
              " spline"
            ],
            "other": [
              0,
              " splines"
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
              " objeto desconsiderado pela operação"
            ],
            "other": [
              ", ",
              0,
              " objetos desconsiderados pela operação"
            ]
          }
        ]
      ],
      "objectsConvertedToSplines": [
        [
          "count"
        ],
        " objetos convertidos em ",
        [
          "splines",
          2,
          {
            "one": [
              0,
              " spline"
            ],
            "other": [
              0,
              " splines"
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
              " objeto desconsiderado pela operação"
            ],
            "other": [
              ", ",
              0,
              " objetos desconsiderados pela operação"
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
              " objeto unido"
            ],
            "other": [
              0,
              " objetos unidos"
            ]
          }
        ],
        " à origem",
        [
          "discarded",
          2,
          {
            "=0": "",
            "one": [
              ", ",
              0,
              " objeto desconsiderado pela operação"
            ],
            "other": [
              ", ",
              0,
              " objetos desconsiderados pela operação"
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
              "arco elíptico juntado"
            ],
            "other": [
              0,
              " arcos elípticos juntados"
            ]
          }
        ],
        " à origem",
        [
          "discarded",
          2,
          {
            "=0": "",
            "one": [
              ", ",
              0,
              " objeto desconsiderado pela operação"
            ],
            "other": [
              ", ",
              0,
              " objetos desconsiderados pela operação"
            ]
          }
        ]
      ],
      "ellipseClosed": "Elipse fechada com êxito.",
      "currentViewDirection": [
        "Direção da vista atual:  VIEWDIR=",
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
      "switchingToWcs": "*** Alternando para o WCS ***",
      "returningToUcs": "*** Retornando para o UCS ***",
      "invalidInputTryAgain": "Entrada inválida. Tente novamente.",
      "regeneratingModel": "Regenerando modelo.",
      "regenQueued": "Regeneração em fila.",
      "requiresRegen": "** Exige uma regeneração, não pode ser transparente.",
      "viewUcsSaved": "UCSVIEW = 1  O UCS será salvo com a vista",
      "savedViewsHeader": "Vistas gravadas:",
      "viewListHeader": [
        "Espaço ",
        [
          "column"
        ]
      ],
      "viewNameColumn": "Nome da vista",
      "viewModelSpace": "M",
      "noMatchingViews": "  Não foram encontradas vistas correspondentes.",
      "noMatchingViewNames": "Não foram encontrados nomes de vistas correspondentes.",
      "invalidViewName": "Nome vista inválido.",
      "viewNotFound": [
        "Não é possível localizar vista \"",
        [
          "name"
        ],
        "\"."
      ],
      "panExit": "Pressione ESC ou ENTER para sair ou clique com o botão direito do mouse para exibir o menu de atalho.",
      "orbitExit": "Pressione ESC ou ENTER para sair ou clique com o botão direito do mouse para exibir o menu de atalho.",
      "requiresTwoPointsOrDisplacement": "Requer dois pontos ou um deslocamento seguido por ENTER.",
      "currentOsnapModes": [
        "Modos de osnap atuais: ",
        [
          "modes"
        ]
      ],
      "osnapModeName": [
        [
          "mode",
          1,
          {
            "endpoint": "Extremidade",
            "midpoint": "Meio",
            "center": "Centro",
            "node": "Ponto",
            "quadrant": "Quadrante",
            "intersection": "Intersecção",
            "insertion": "Inserção",
            "perpendicular": "Perpendicular",
            "tangent": "Tangente",
            "nearest": "Mais próximo",
            "apparentIntersection": "Aparente",
            "extension": "Ext",
            "other": "Paralela"
          }
        ]
      ],
      "currentLineweight": [
        "Espessura de linha atual: ",
        [
          "value"
        ]
      ],
      "pointingEdgeOn": "Não é permitido apontar em um UCS visto de perfil.",
      "circleDoesNotExist": "O círculo não existe.",
      "radiusMustBeNonZero": "O raio não pode ser zero.",
      "noLineOrArcToContinue": "Não há linha ou arco para continuar.",
      "allLineSegmentsUndone": "Todos os segmentos já foram desfeitos.",
      "zeroLengthLineCreated": [
        "Linha de comprimento zero criada em (",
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
        ")"
      ],
      "positiveNonzero": "O valor deve ser positivo e diferente de zero.",
      "parameterCannotBeZero": "O parâmetro não pode ser definido como 0. Insira um número não zero ou expressão.",
      "areaPositiveNonzero": "O valor deve ser positivo e diferente de zero.",
      "valueMustBePositive": "O valor deve ser positivo.",
      "valueMustBeNonzero": "O valor deve ser diferente de zero.",
      "x2dCornerPointOrKeyword": "Xponto de canto 2D ou opção.",
      "previousDirectionNotUcsParallel": [
        "A direção anterior não é paralela ao UCS, utilizando ",
        [
          "angle"
        ],
        "."
      ],
      "lineweightRequired": "É necessário uma espessura em unidades de espessura de linha.",
      "lineweightRounded": [
        "Espessura de linha arredondada para o valor válido mais próximo de ",
        [
          "value"
        ]
      ],
      "invalidLineweightNumber": "Número de espessura de linha inválido.",
      "lineweightNone": "Nenhum",
      "lineweightByLayer": "PORCAMADA",
      "lineweightListByLayer": "PorCamada",
      "colorRequired": "É necessário um número de cor ou um nome de cor padrão.",
      "invalidTrueColor": "Cor inválida. Insira três valores separados por vírgulas de 0 a 255.",
      "invalidOsnapModes": "Modos de snap ao objeto inválidos.",
      "invalidPoint": "Ponto inválido.",
      "snapNotFound": [
        "Nenhum(a) ",
        [
          "snap",
          1,
          {
            "endpoint": "pONto ",
            "midpoint": "Meio ",
            "center": "Centro ",
            "quadrant": "Quadrante ",
            "intersection": "Intersecção ",
            "insertion": "Inserção ",
            "perpendicular": "Perpendicular ",
            "other": ""
          }
        ],
        "foi encontrado(a) no ponto especificado."
      ],
      "invalidPoint2d": "Ponto 2D inválido.",
      "pointOrKeywordRequired": "Ponto ou opção necessário.",
      "point2dOrKeywordRequired": "Ponto 2D ou opção necessário.",
      "pointsMustBeDistinct": "Os pontos devem ser diferentes.",
      "requiresDistance": [
        "Requer distância numérica",
        [
          "keyword",
          1,
          {
            "yes": [
              [
                "points",
                1,
                {
                  "second": ", segundo ponto ou opção.",
                  "other": ", dois pontos ou opção."
                }
              ]
            ],
            "other": [
              [
                "points",
                1,
                {
                  "second": " ou segundo ponto.",
                  "other": " ou dois pontos."
                }
              ]
            ]
          }
        ]
      ],
      "requiresAngle": [
        "Requer um ângulo numérico válido",
        [
          "keyword",
          1,
          {
            "yes": [
              [
                "points",
                1,
                {
                  "second": ", segundo ponto ou opção.",
                  "other": ", dois pontos ou opção."
                }
              ]
            ],
            "other": [
              [
                "points",
                1,
                {
                  "second": " ou segundo ponto.",
                  "other": " ou dois pontos."
                }
              ]
            ]
          }
        ]
      ],
      "requiresNumber": [
        "Requer valor numérico",
        [
          "keyword",
          1,
          {
            "yes": " ou opção.",
            "other": "."
          }
        ]
      ],
      "requiresInteger": [
        "Requer um valor inteiro",
        [
          "keyword",
          1,
          {
            "yes": " ou opção.",
            "other": "."
          }
        ]
      ],
      "requiresRadius": "Requer raio, ponto na circunferência ou \"D\" numéricos.",
      "requiresTangent": "Requer um snap ao objeto TAN e a seleção de um círculo, arco ou linha.",
      "requiresTangentSelection": "*Exige um snap ao objeto TAN e a seleção de um círculo, arco ou linha.",
      "invalidOptionKeyword": "Opção inválida.",
      "ambiguousResponse": "Resposta ambígua, esclareça...",
      "invalidSelection": "*Seleção inválida*",
      "expectsPointOr": [
        "Espera um ponto ou ",
        [
          "keywords"
        ]
      ],
      "textEditExpectsPoint": [
        "Espera um ponto ou Último/",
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
            "subobjects": "Janela/Intersecção/CAIXA/Cerca/PSeleção/PIntersecção/Adicionar/Remover/Múltiplo/ANterior/Desfazer/AUto/ÚNico/SUbobjeto/Objeto",
            "oneObject": "Janela/Último/Intersecção/CAIXA/TUDO/Cerca/PSeleção/PIntersecção",
            "singleSet": "Janela/Último/Intersecção/CAIXA/TUDO/Cerca/PSeleção/PIntersecção/Grupo",
            "pathCurve": "Janela/Último/Intersecção/CAIXA/TUDO/Cerca/PSeleção/PIntersecção/Grupo/ANterior/AUto",
            "sweepPath": "Janela/Último/Intersecção/CAIXA/TUDO/Cerca/PSeleção/PIntersecção/Grupo/ANterior/AUto/SUbobjeto/Objeto",
            "crossingObjects": "Janela/Último/Intersecção/CAIXA/TUDO/Cerca/PSeleção/PIntersecção/Adicionar/Remover/Múltiplo/ANterior/Desfazer/AUto/ÚNico",
            "wholeObjects": "Janela/Último/Intersecção/CAIXA/TUDO/Cerca/PSeleção/PIntersecção/Grupo/Adicionar/Remover/Múltiplo/ANterior/Desfazer/AUto/ÚNico",
            "faceSet": "Intersecção/Cerca/PIntersecção",
            "other": "Janela/Último/Intersecção/CAIXA/TUDO/Cerca/PSeleção/PIntersecção/Grupo/Adicionar/Remover/Múltiplo/ANterior/Desfazer/AUto/ÚNico/SUbobjeto/Objeto"
          }
        ]
      ],
      "noObjectFound": "Nenhum objeto encontrado",
      "arcCannotBeFull360": "O arco não pode ser completo (360 graus)",
      "objectCannotBeBroken": "O objeto não pode ser quebrado",
      "cannotBreakBlock": "Não é possível quebrar um bloco",
      "cannotBreakClosedAtOnePoint": "Não é possível quebrar uma curva periódica fechada em um só ponto.",
      "arrayType": [
        "Tipo = ",
        [
          "type",
          1,
          {
            "rectangular": "Retangular",
            "polar": "Polar",
            "other": "Caminho"
          }
        ],
        "  Associativa = Não"
      ],
      "arrayTypeAssociative": [
        "Tipo = ",
        [
          "type",
          1,
          {
            "rectangular": "Retangular",
            "polar": "Polar",
            "other": "Caminho"
          }
        ],
        "  Associativa = Sim"
      ],
      "requiresPositiveInteger": "Requer um inteiro positivo e diferente de zero ou opção.",
      "requiresNonzero": "Requer valor numérico diferente de zero.",
      "maximumItems": [
        "Máximo de itens = ",
        [
          "count"
        ]
      ],
      "pathCurveIsArrayed": "Os objetos selecionados para disposição em matriz não podem ser selecionados como curva do caminho.",
      "filteredOut": [
        [
          "count",
          2,
          {
            "one": "1 foi filtrado",
            "other": [
              0,
              " foram filtrados"
            ]
          }
        ]
      ],
      "currentHatchPattern": [
        "Padrão de hachura atual:  ",
        [
          "name"
        ]
      ],
      "selectingEverything": "Selecionando tudo...",
      "selectingEverythingVisible": "Selecionando tudo o que é visível...",
      "analyzingSelectedData": "Analisando os dados selecionados...",
      "analyzingInternalIslands": "Analisando ilhas internas...",
      "requiresDistanceOrNumberX": "Requer uma distância (ou númeroX).",
      "currentTextStyle": [
        "Estilo de texto atual: \"",
        [
          "style"
        ],
        "\"  Altura do texto:  ",
        [
          "height"
        ],
        " Anotativo: Não  Justificar:  ",
        [
          "justify"
        ]
      ],
      "textJustifyName": [
        [
          "justify",
          1,
          {
            "center": "Centro",
            "right": "Direita",
            "middle": "Meio",
            "tl": "SE",
            "tc": "SC",
            "tr": "SD",
            "ml": "MES",
            "mc": "MC",
            "mr": "MD",
            "bl": "IE",
            "bc": "IC",
            "br": "ID",
            "other": "Esquerda"
          }
        ]
      ],
      "textStylesHeader": "Estilos de texto:",
      "textStyleEntry": [
        "Nome do estilo: ",
        [
          "name"
        ],
        "  Tipo de fonte: Arial\n   Altura: ",
        [
          "height"
        ],
        "  Fator de largura: ",
        [
          "width"
        ],
        "  Ângulo de inclinação: 0\n   Geração: Normal"
      ],
      "currentTextStyleName": [
        "Estilo de texto atual: \"",
        [
          "name"
        ],
        "\""
      ],
      "currentMTextStyle": [
        "Estilo de texto atual:  \"",
        [
          "style"
        ],
        "\"  Altura do texto:  ",
        [
          "height"
        ],
        " Anotativo: Não"
      ],
      "invalidStyleName": "Nome de estilo não válido",
      "lineSpacingRange": [
        "Especifique um valor de espaçamento de linha entre ",
        [
          "min"
        ],
        " (",
        [
          "minFactor"
        ],
        "x) e ",
        [
          "max"
        ],
        " (",
        [
          "maxFactor"
        ],
        "x), inclusive."
      ],
      "invalidPointInput": "Entrada de ponto inválida.",
      "invalidInputCapital": "Entrada inválida.",
      "nonAssociativeDimension": "Cota não associativa criada.",
      "dimensionTextIs": [
        "Texto da cota = ",
        [
          "text"
        ]
      ],
      "expectsSingleObject": "Espera um único objeto.",
      "expectsCornerObject": [
        "Espera um ponto ou Janela/Último/Intersecção/CAIXA/Cerca/PSeleção/PIntersecção/",
        [
          "set",
          1,
          {
            "fillet": "Desfazer/Polilinha/Raio",
            "filletRadius": "Raio]:",
            "chamfer": "Desfazer/Polilinha/Distância",
            "other": "Distância"
          }
        ]
      ],
      "lastKeyword": "Último",
      "groupKeyword": "Grupo",
      "noObjectSelected": "Nenhum objeto selecionado.",
      "notLineArcOrCircleToDimension": "O objeto selecionado não é uma linha, um arco ou um círculo.",
      "associativeDimensionRequired": "Cotas associativas lineares, ordenadas ou angulares são necessárias.",
      "selectedObjectNotDimension": "O objeto selecionado não é uma cota.",
      "notCircleOrArc": "O objeto selecionado não é um círculo ou um arco.",
      "notLineArcOrCircle": "O objeto selecionado não é uma linha, um arco ou um círculo.",
      "notALine": "O objeto selecionado não é uma linha.",
      "dimLinesParallel": "As linhas são paralelas.",
      "negativeSpacing": "Valor inválido de espaçamento, o valor do espaçamento não pode ser negativo.",
      "objectNotSpline": "O objeto selecionado não é uma spline.",
      "splineReversed": "A spline foi revertida.",
      "splineMadeRational": "A spline não é rotacional. Será transformada em rotacional.",
      "cannotDeleteBeyond": "Não é possível excluir além deste ponto.",
      "objectNotPolyline": "O objeto selecionado não é uma polilinha",
      "expectsPolylineOr": "Espera um ponto ou Janela/Último/Intersecção/CAIXA/TUDO/Cerca/PSeleção/PIntersecção/Múltiplo]:",
      "cannotJoinClosedPolyline": "Não é possível unir a uma polilinha fechada",
      "segmentsAddedToPolyline": [
        [
          "count"
        ],
        " segmentos adicionados à polilinha"
      ],
      "segmentsAddedToPolylines": [
        [
          "count"
        ],
        " segmentos adicionados a ",
        [
          "polylines"
        ],
        " polilinhas"
      ],
      "joinTypeIs": [
        "Tipo de união = ",
        [
          "type",
          1,
          {
            "extend": "Estender",
            "add": "Adicionar segmento",
            "other": "Ambos (Estender ou Adicionar)"
          }
        ]
      ],
      "notAFitPoint": "Não é um ponto de ajuste.",
      "notAControlVertex": "Não é um vértice de controle.",
      "allAdditionsUndone": "Todas as adições foram desfeitas.",
      "listObjectName": [
        [
          "name",
          1,
          {
            "line": "LINHA",
            "point": "PONTO",
            "circle": "CÍRCULO",
            "arc": "ARCO",
            "ellipse": "ELLIPSE",
            "spline": "SPLINE",
            "lwpolyline": "LWPOLYLINE",
            "polyline": "POLILINHA",
            "vertex": "VÉRTICE",
            "endSequence": "END SEQUENCE",
            "text": "TEXT",
            "mtext": "MTEXT",
            "attdef": "DEFINIÇÃO DE ATRIBUTO",
            "attribute": "ATRIBUTO",
            "dimension": "COTA",
            "hatch": "HATCH",
            "insert": "REFERÊNCIA DE BLOCO",
            "region": "REGION",
            "solid3d": "3DSOLID",
            "solid2d": "SÓLIDO",
            "leader": "LEADER",
            "face3d": "FACE 3D",
            "wipeout": "WIPEOUT",
            "image": "IMAGE",
            "table": "ACAD_TABLE",
            "mleader": "MULTILEADER",
            "xline": "XLINE",
            "ray": "RAY",
            "other": "MATRIZ"
          }
        ]
      ],
      "listObject": [
        "                  ",
        [
          "name"
        ],
        "  Camada: \"",
        [
          "layer"
        ],
        "\""
      ],
      "listSpace": "                            Espaço: Espaço do modelo",
      "listColor": [
        "                   Cor: ",
        [
          "color"
        ],
        "    Tipo de linha: \"",
        [
          "linetype"
        ],
        "\""
      ],
      "listLineweight": [
        "                   Espessura de linha: ",
        [
          "lineweight"
        ],
        " mm"
      ],
      "listThickness": [
        "                            Espessura = ",
        [
          "thickness"
        ]
      ],
      "listExtrusion": [
        "Direção de extrusão em relação ao UCS:\n                   X=",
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
        "Direção de extrusão em relação ao UCS:\n                   X=",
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
        "Direção de extrusão em relação ao UCS:\n                   X=",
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
        "                do ponto, X=",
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
        "            para o ponto, X=",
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
        "                de ponto, X=",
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
        "                 e ponto, X=",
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
        "          primeiro ponto, X=",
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
        "           segundo ponto, X=",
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
        "          terceiro ponto, X=",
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
        "            quarto ponto, X=",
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
        "              para ponto, X=",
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
            "yes": "No UCS atual, ",
            "other": ""
          }
        ],
        "Comprimento =",
        [
          "length"
        ],
        ",  Ângulo no plano XY = ",
        [
          "angle"
        ]
      ],
      "listLine3d": [
        "                  Comprimento 3D  =",
        [
          "length"
        ],
        ",  Ângulo do plano XY = ",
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
        "                   ponto base, X=",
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
        "                   direção da unidade, X=",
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
        "                   ângulo no plano XY =",
        [
          "angle"
        ]
      ],
      "listAngleFromXy": [
        "                   ângulo no plano XY =",
        [
          "angle"
        ]
      ],
      "listCenter": [
        "            centro ponto, X=",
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
        "            centro ponto, X=",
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
        "              raio ",
        [
          "radius"
        ]
      ],
      "listLwRadius": [
        "            raio ",
        [
          "radius"
        ]
      ],
      "listCircumference": [
        "     circunferência ",
        [
          "length"
        ]
      ],
      "listArea": [
        "              área ",
        [
          "area"
        ]
      ],
      "listCircleArea": [
        "              área ",
        [
          "area"
        ]
      ],
      "listStartAngle": [
        "    ângulo inicial    ",
        [
          "angle"
        ]
      ],
      "listEndAngle": [
        "      ângulo final    ",
        [
          "angle"
        ]
      ],
      "listLength": [
        "            comprimento ",
        [
          "length"
        ]
      ],
      "listTotalAngle": [
        "             ângulo total ",
        [
          "angle"
        ]
      ],
      "listCurveArea": [
        "                             Área: ",
        [
          "area"
        ]
      ],
      "listEllipseArea": [
        "                             Área. ",
        [
          "area"
        ]
      ],
      "listCurveCircumference": [
        "                   Circunferência: ",
        [
          "length"
        ]
      ],
      "listCurveLength": [
        "                      Comprimento: ",
        [
          "length"
        ]
      ],
      "listEllipseCenter": [
        "                           Centro: X = ",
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
        "                       Eixo maior: X = ",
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
        "                       Eixo menor: X = ",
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
        "                    Ponto inicial: X = ",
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
        "                      Ponto final: X = ",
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
        "                   Ângulo inicial: ",
        [
          "angle"
        ]
      ],
      "listEllipseEndAngle": [
        "                     Ângulo final: ",
        [
          "angle"
        ]
      ],
      "listEllipseRatio": [
        "                  Proporção do raio: ",
        [
          "ratio"
        ]
      ],
      "listSplineOrder": [
        "                            Ordem: ",
        [
          "order"
        ]
      ],
      "listSplineProperties": [
        "                     Propriedades: ",
        [
          "planar",
          1,
          {
            "yes": "Plana,",
            "other": "Não plana,"
          }
        ],
        " ",
        [
          "rational",
          1,
          {
            "yes": "Racional,",
            "other": "Não racional,"
          }
        ],
        " ",
        [
          "periodic",
          1,
          {
            "yes": "Periódico",
            "other": "Não periódico"
          }
        ]
      ],
      "listSplineRange": [
        "                 Intervalo paramétrico: Início",
        [
          "start"
        ],
        "\n                                     Fim",
        [
          "end"
        ]
      ],
      "listSplineControlCount": [
        "         Número de pontos de controle:",
        [
          "count"
        ]
      ],
      "listSplineControlPoints": [
        "                  Pontos de controle: X = ",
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
        "                                   Peso",
        [
          "weight"
        ]
      ],
      "listSplineFitCount": [
        "             Número de pontos de ajuste:",
        [
          "count"
        ]
      ],
      "listSplineFitPoints": "                  Dados do usuário: Pontos de ajuste",
      "listSplineTolerance": [
        "              Tolerância do ponto de ajuste: ",
        [
          "tolerance"
        ]
      ],
      "listSplineStartTangent": "                                   Tangente inicial",
      "listSplineEndTangent": "                                   Tangente final",
      "listLwState": [
        [
          "closed",
          1,
          {
            "yes": "            Fechado",
            "other": "              Abrir"
          }
        ]
      ],
      "listLwThickness": [
        "                            Espessura ",
        [
          "thickness"
        ]
      ],
      "listLwConstantWidth": [
        "    Largura constante ",
        [
          "width"
        ]
      ],
      "listLwArea": [
        "              área   ",
        [
          "area"
        ]
      ],
      "listLwLength": [
        "            comprimento   ",
        [
          "length"
        ]
      ],
      "listLwPerimeter": [
        "         perímetro   ",
        [
          "length"
        ]
      ],
      "listLwPoint": [
        "          no ponto  X=",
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
        "    largura inicial ",
        [
          "width"
        ]
      ],
      "listEndingWidth": [
        "      largura final ",
        [
          "width"
        ]
      ],
      "listPolylineStartingWidth": [
        "   largura inicial ",
        [
          "width"
        ]
      ],
      "listPolylineEndingWidth": [
        "     largura final ",
        [
          "width"
        ]
      ],
      "listVertexEndingWidth": [
        "     largura final ",
        [
          "width"
        ]
      ],
      "listBulge": [
        "             volume ",
        [
          "bulge"
        ]
      ],
      "listVertexBulge": [
        "            volume ",
        [
          "bulge"
        ]
      ],
      "listLwCenter": [
        "            centro  X=",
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
        "            centro X=",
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
        "       ângulo inicial ",
        [
          "angle"
        ]
      ],
      "listPolylineEndAngle": [
        "         ângulo final ",
        [
          "angle"
        ]
      ],
      "listVertexStartAngle": [
        "    ângulo inicial ",
        [
          "angle"
        ]
      ],
      "listVertexEndAngle": [
        "      ângulo final ",
        [
          "angle"
        ]
      ],
      "listPolylineState": [
        [
          "state",
          1,
          {
            "open": "             Abrir",
            "closed": "           Fechado",
            "openSpline": "             Abrir spline",
            "closedSpline": "           Fechado spline",
            "openSpace": "             Abrir espaço",
            "closedSpace": "           Fechado espaço",
            "openSplineSpace": "             Abrir spline espaço",
            "other": "           Fechado spline espaço"
          }
        ]
      ],
      "listPolylinePerimeter": [
        "         perímetro ",
        [
          "length"
        ]
      ],
      "listVertexPoint": [
        "                no ponto, X=",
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
        "                em ponto, X=",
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
        "                em ponto, X=",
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
        "Escala do tipo de linha = ",
        [
          "scale"
        ]
      ],
      "listNotCoplanar": "  Pontos não coplanares. Nenhuma área calculada.",
      "listVertexTotalAngle": [
        "      ângulo total ",
        [
          "angle"
        ]
      ],
      "listVertexSpace": "            Espaço",
      "listVertexCurveFit": "                   (Inserido pelo ajuste de curva)",
      "listVertexSplineFit": "                   (Inserido pelo ajuste de spline)",
      "listVertexControl": "                   (Ponto de controle de spline)",
      "listTextStyle": [
        "             Estilo = \"",
        [
          "style"
        ],
        "\""
      ],
      "listTextAnnotative": "        Anotativo: Não",
      "listTypeface": [
        "             Estilo da fonte = ",
        [
          "font"
        ]
      ],
      "listTextPoint": [
        "  ",
        [
          "point"
        ],
        " ponto, X=",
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
            "start": "início no",
            "center": "centro",
            "end": "fim",
            "mid": "meio",
            "topLeft": "superior/esquerdo",
            "topCenter": "superior/centro",
            "topRight": "superior/direito",
            "midLeft": "meio/esquerdo",
            "midRight": "meio/direito",
            "bottomLeft": "inferior/esquerdo",
            "bottomCenter": "inferior/centro",
            "other": "inferior/direito"
          }
        ]
      ],
      "listTextHeight": [
        "            altura ",
        [
          "height"
        ]
      ],
      "listTextValue": [
        "             texto ",
        [
          "text"
        ]
      ],
      "listTextRotation": [
        "           rotação ângulo ",
        [
          "angle"
        ]
      ],
      "listTextWidth": [
        "           largura fator de escala ",
        [
          "factor"
        ]
      ],
      "listTextOblique": [
        "        inclinação ângulo ",
        [
          "angle"
        ]
      ],
      "listTextGeneration": "           geração normal",
      "listAttributeDefault": [
        "            padrão ",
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
        "     identificador ",
        [
          "tag"
        ]
      ],
      "listAttributeValue": [
        "             valor ",
        [
          "value"
        ]
      ],
      "listAttributeFlags": [
        "     sinalizadores ",
        [
          "normal",
          1,
          {
            "yes": "normal",
            "other": [
              [
                "invisible",
                1,
                {
                  "yes": "invisível  ",
                  "other": ""
                }
              ],
              [
                "constant",
                1,
                {
                  "yes": "constante  ",
                  "other": ""
                }
              ],
              [
                "verify",
                1,
                {
                  "yes": "verificar  ",
                  "other": ""
                }
              ],
              [
                "preset",
                1,
                {
                  "yes": "predefinido",
                  "other": ""
                }
              ]
            ]
          }
        ]
      ],
      "listMtextLocation": [
        "Localização:      X=",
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
        "Largura:          ",
        [
          "width"
        ]
      ],
      "listMtextNormal": [
        "Normal:           X=",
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
        "Rotação:          ",
        [
          "angle"
        ]
      ],
      "listMtextHeight": [
        "Altura do texto   ",
        [
          "height"
        ]
      ],
      "listMtextSpacing": [
        "Espaçamento da linha:    ",
        [
          "style",
          1,
          {
            "exactly": "Exatamente",
            "other": "Múltiplo"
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
        "Anexo:            ",
        [
          "attachment",
          1,
          {
            "tl": "SuperiorEsquerda",
            "tc": "SuperiorCentral",
            "tr": "SuperiorDireita",
            "ml": "MeioEsquerda",
            "mc": "MeioCentral",
            "mr": "MeioDireita",
            "bl": "InferiorEsquerda",
            "bc": "InferiorCentral",
            "other": "InferiorDireita"
          }
        ]
      ],
      "listMtextFlow": "Direção do fluxo: PorEstilo",
      "listMtextContents": [
        "Conteúdo:         ",
        [
          "contents"
        ]
      ],
      "listDimensionAssociative": "associativa: não",
      "listDimensionType": [
        "tipo: ",
        [
          "type",
          1,
          {
            "horizontal": "horizontal",
            "vertical": "vertical",
            "rotated": "rotacionado",
            "aligned": "alinhado",
            "arc": "arco",
            "radial": "radial",
            "diameter": "diâmetro",
            "other": "<linear, não paralelo ao UCS>"
          }
        ]
      ],
      "listDimensionRotation": [
        " rotação: ",
        [
          "angle"
        ]
      ],
      "listDimensionFirstExtension": [
        "1a. extensão   ponto de definição: X=",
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
        "2a. extensão   ponto de definição: X=",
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
        "linha de cota ponto de definição: X=",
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
        "1a. extensão   ponto de definição: X=",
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
        "2a. extensão   ponto de definição: X=",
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
        "centro do arco ponto de definição: X=",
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
        "arco da cota   ponto de definição: X=",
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
        "ponto de definição do centro: X=",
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
        "ponto de definição:        X=",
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
        "       ponto de definição: X=",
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
        "ângulo do texto: ",
        [
          "angle"
        ]
      ],
      "listDimensionTextPosition": [
        [
          "user",
          1,
          {
            "yes": "especificado pelo usuário",
            "other": "padrão"
          }
        ],
        " posição do texto: X=",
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
      "listDimensionDefaultText": "texto padrão",
      "listDimensionTextModifier": [
        "modificador do texto de cota: ",
        [
          "text"
        ]
      ],
      "listDimensionStyle": [
        "estilo de cota: \"",
        [
          "style"
        ],
        "\""
      ],
      "listDimensionOverrides": "sobreposições de estilo de cota:",
      "listDimensionAnnotative": "Anotativo: Não",
      "listHatchPattern": [
        "                 Padrão de hachura ",
        [
          "pattern"
        ]
      ],
      "listHatchAnnotative": "                 Anotativo: Não",
      "listHatchScale": [
        "                 Escala de hachura ",
        [
          "scale"
        ]
      ],
      "listHatchUserPattern": "                 Padrão de hachura U",
      "listHatchUserSpacing": [
        "                 Espaçamento da hachura para o padrão de usuário ",
        [
          "scale"
        ]
      ],
      "listHatchAngle": [
        "                 Ângulo de hachura",
        [
          "angle"
        ]
      ],
      "listHatchGradientPattern": "GRADIENTE",
      "listHatchGradientAngle": [
        "                 Ângulo do gradiente ",
        [
          "angle"
        ]
      ],
      "listHatchGradientCentered": "                 Gradiente centralizado",
      "listHatchGradientNotCentered": "                 Gradiente não centralizado",
      "listHatchNotAssociative": "                 Não associativo",
      "listHatchArea": [
        "                 Área      ",
        [
          "area"
        ]
      ],
      "listHatchOrigin": [
        "                 Origem    X=",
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
        "    Nome do bloco: \"",
        [
          "name"
        ],
        "\""
      ],
      "listInsertXref": "                  Externo Referência",
      "listInsertPoint": [
        "                em ponto, X=",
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
        "Fator de escala X: ",
        [
          "scale"
        ]
      ],
      "listInsertScaleY": [
        "Fator de escala Y: ",
        [
          "scale"
        ]
      ],
      "listInsertScaleZ": [
        "Fator de escala Z: ",
        [
          "scale"
        ]
      ],
      "listInsertRotation": [
        "ângulo de rotação: ",
        [
          "angle"
        ]
      ],
      "listInsertUnits": [
        "      InsUnidades: ",
        [
          "unit",
          1,
          {
            "cm": "Centímetros",
            "m": "Metros",
            "other": "Milímetros"
          }
        ]
      ],
      "listInsertConversion": [
        "Conversão de unidade: ",
        [
          "factor"
        ]
      ],
      "listInsertUniform": "  Escala uniforme: Não",
      "listInsertExploding": "Permitir explosão: Sim",
      "listInsertColumns": [
        "         # colunas ",
        [
          "count"
        ]
      ],
      "listInsertColumnSpacing": [
        "  espaçamento entre colunas ",
        [
          "spacing"
        ]
      ],
      "listInsertRows": [
        "          # linhas ",
        [
          "count"
        ]
      ],
      "listInsertRowSpacing": [
        "  espaçamento entre linhas ",
        [
          "spacing"
        ]
      ],
      "listArrayType": [
        "  Tipo de matriz:  ",
        [
          "kind",
          1,
          {
            "rectangular": "Retangular",
            "polar": "    Polar",
            "other": "  Caminho"
          }
        ]
      ],
      "listArrayBasePoint": [
        "      Ponto base:  X=",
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
        "   Ponto central:  X=",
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
        "                Número de colunas:          ",
        [
          "count"
        ]
      ],
      "listArrayColumnSpacing": [
        "        Espaçamento entre colunas:     ",
        [
          "spacing"
        ]
      ],
      "listArrayRows": [
        "                 Número de linhas:          ",
        [
          "count"
        ]
      ],
      "listArrayRowSpacing": [
        "         Espaçamento entre linhas:     ",
        [
          "spacing"
        ]
      ],
      "listArrayRowElevation": [
        "  Incremento de elevação de linha:     ",
        [
          "spacing"
        ]
      ],
      "listArrayLevels": [
        "                 Número de níveis:          ",
        [
          "count"
        ]
      ],
      "listArrayLevelSpacing": [
        "         Espaçamento entre níveis:     ",
        [
          "spacing"
        ]
      ],
      "listArrayAxisAngle": [
        "           Ângulo do eixo incluso:         ",
        [
          "angle"
        ]
      ],
      "listArrayRadius": [
        "                             Raio:    ",
        [
          "radius"
        ]
      ],
      "listArrayItems": [
        "                  Número de itens:         ",
        [
          "count"
        ]
      ],
      "listArrayAngleBetween": [
        "               Ângulo entre itens:         ",
        [
          "angle"
        ]
      ],
      "listArrayFillAngle": [
        "          Ângulo de preenchimento:        ",
        [
          "angle"
        ]
      ],
      "listArrayItemSpacing": [
        "          Espaçamento entre itens:     ",
        [
          "spacing"
        ]
      ],
      "listArrayStartOffset": [
        "             Deslocamento inicial:     ",
        [
          "spacing"
        ]
      ],
      "listArrayEndOffset": [
        "               Deslocamento final:     ",
        [
          "spacing"
        ]
      ],
      "listArrayDirection": [
        "                          Direção:  ",
        [
          "direction",
          1,
          {
            "clockwise": "       CW",
            "other": "      CCW"
          }
        ]
      ],
      "listArrayRotate": [
        "               Rotacionar objetos:  ",
        [
          "answer",
          1,
          {
            "yes": "      Sim",
            "other": "      Não"
          }
        ]
      ],
      "listArrayMethod": [
        "          Método:  ",
        [
          "method",
          1,
          {
            "measure": "    Medir",
            "other": "  Dividir"
          }
        ]
      ],
      "listArrayAlign": [
        "                    Alinhar itens:  ",
        [
          "answer",
          1,
          {
            "yes": "      Sim",
            "other": "      Não"
          }
        ]
      ],
      "regionNoneFound": "Não foi encontrado nada.",
      "regionObjectsRejected": [
        [
          "count",
          2,
          {
            "=0": [
              0,
              " objetos"
            ],
            "one": [
              0,
              " objeto"
            ],
            "other": [
              0,
              " objetos"
            ]
          }
        ],
        " rejeitado(s), fechado(s), danificado(s) ou não suportado(s)."
      ],
      "regionOpenNotCoplanar": "Objetos abertos devem ser coplanares.",
      "regionOpenEdgesColinear": "Todas as arestas abertas não podem ser colineares.",
      "regionLoopsExtracted": [
        [
          "count",
          2,
          {
            "=0": [
              0,
              " loops"
            ],
            "one": [
              0,
              " loop"
            ],
            "other": [
              0,
              " loops"
            ]
          }
        ],
        " extraído(s)."
      ],
      "regionLoopsRejected": [
        [
          "count",
          2,
          {
            "=0": [
              0,
              " loops"
            ],
            "one": [
              0,
              " loop"
            ],
            "other": [
              0,
              " loops"
            ]
          }
        ],
        " rejeitado(s)."
      ],
      "regionSelfIntersections": [
        "    Autointersecções                     : ",
        [
          "count",
          2,
          {
            "=0": [
              0,
              " loops."
            ],
            "one": [
              0,
              " loop."
            ],
            "other": [
              0,
              " loops."
            ]
          }
        ]
      ],
      "regionsCreated": [
        [
          "count",
          2,
          {
            "=0": [
              0,
              " Regiões"
            ],
            "one": [
              0,
              " Região"
            ],
            "other": [
              0,
              " Regiões"
            ]
          }
        ],
        " criada(s)."
      ],
      "nullRegion": "Foi criada uma região nula - excluída",
      "nullSolid": "Foi criado um sólido nulo - excluído",
      "booleanFailed": [
        "Falha de ",
        [
          "count"
        ],
        " operação(ções) booleana(s)."
      ],
      "booleanNeedsTwo": "Pelo menos 2 sólidos, superfícies ou regiões coplanares precisam estar selecionados.",
      "subtractFrom": "Selecionar sólidos, superfícies e regiões a subtrair de ..",
      "subtractWhat": "Selecionar sólidos, superfícies e regiões a subtrair ..",
      "subtractNeedsTwo": "Pelo menos dois sólidos, superfícies ou regiões coplanares precisam estar selecionados.",
      "noSolidsOrRegionsSelected": "Não há sólidos, superfícies ou regiões selecionados.",
      "regionAreaReport": [
        "Área = ",
        [
          "area"
        ],
        ", Área aparada = ",
        [
          "trimmed"
        ],
        " , Perímetro = ",
        [
          "around"
        ]
      ],
      "boxZeroLength": "Não é permitido uma Caixa de comprimento zero.",
      "boxZeroWidth": "Não é permitida uma Caixa de largura zero.",
      "boxValueNonzero": "Este valor precisa ser diferente de zero.",
      "solidAxisNonzero": "Este valor precisa ser diferente de zero.",
      "wedgeZeroLength": "Não é permitido uma Cunha de comprimento zero.",
      "wedgeZeroWidth": "Não é permitida uma Cunha de largura zero.",
      "pyramidSettings": [
        " ",
        [
          "sides"
        ],
        " lados ",
        [
          "type",
          1,
          {
            "inscribed": "inscritos",
            "other": "circunscritos"
          }
        ]
      ],
      "pointsCollinear": "Pontos não podem ser colineares. *Inválido*",
      "pointsCoincident": "Pontos não podem ser coincidentes. *Inválido*",
      "ellipseAxesNonzero": "Comprimentos de eixos de elipse devem ser positivos e não zero",
      "solidTangentRequired": [
        [
          "typed",
          1,
          {
            "yes": "*",
            "other": ""
          }
        ],
        "Requer um snap ao objeto TAN e a seleção de um círculo, arco ou linha."
      ],
      "torusTubeTooSmall": [
        "Se o raio do toroide for ",
        [
          "radius"
        ],
        ", o raio do tubo deverá ser maior do que ",
        [
          "minimum"
        ],
        "."
      ],
      "listSolidHistory": "       Histórico = Nenhum\nMostrar histórico = Não",
      "listSolidType": [
        "  Tipo de sólido = ",
        [
          "type",
          1,
          {
            "extrusion": "Extrusão",
            "revolve": "Revolução",
            "sweep": "Varrredura",
            "loft": "Elevação",
            "wedge": "Cunha",
            "pyramid": "Pirâmide",
            "cylinder": "Cilindro",
            "cone": "Cone",
            "sphere": "Esfera",
            "torus": "Toroide",
            "other": "Caixa"
          }
        ]
      ],
      "listBoxPosition": [
        "          Posição, X = ",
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
        "           Normal: X = ",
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
        "      Comprimento: ",
        [
          "length"
        ]
      ],
      "listBoxWidth": [
        "          Largura: ",
        [
          "width"
        ]
      ],
      "listBoxHeight": [
        "           Altura: ",
        [
          "height"
        ]
      ],
      "listBoxRotation": [
        "          Rotação: ",
        [
          "angle"
        ]
      ],
      "listPyramidInscribedBase": [
        "    Raio de base inscrito: ",
        [
          "radius"
        ]
      ],
      "listPyramidCircumscribedBase": [
        "Raio de base circunscrito: ",
        [
          "radius"
        ]
      ],
      "listPyramidInscribedTop": [
        "   Raio superior inscrito: ",
        [
          "radius"
        ]
      ],
      "listPyramidCircumscribedTop": [
        "Raio superior circunscrito: ",
        [
          "radius"
        ]
      ],
      "listPyramidSides": [
        "  Número de lados: ",
        [
          "sides"
        ]
      ],
      "listRoundRadius": [
        "             Raio: ",
        [
          "radius"
        ]
      ],
      "listRoundMajorRadius": [
        "       Raio maior: ",
        [
          "radius"
        ]
      ],
      "listRoundMinorRadius": [
        "       Raio menor: ",
        [
          "radius"
        ]
      ],
      "listConeBaseRadius": [
        "     Raio da base: ",
        [
          "radius"
        ]
      ],
      "listConeTopRadius": [
        "    Raio superior: ",
        [
          "radius"
        ]
      ],
      "listConeBaseMajorRadius": [
        "Raio da base maior: ",
        [
          "radius"
        ]
      ],
      "listConeBaseMinorRadius": [
        "Raio da base menor: ",
        [
          "radius"
        ]
      ],
      "listConeTopMajorRadius": [
        "Raio superior maior: ",
        [
          "radius"
        ]
      ],
      "listTorusRadius": [
        "  Raio do toroide: ",
        [
          "radius"
        ]
      ],
      "listTubeRadius": [
        "     Raio do tubo: ",
        [
          "radius"
        ]
      ],
      "listRegionArea": [
        "                             Área: ",
        [
          "area"
        ]
      ],
      "listRegionPerimeter": [
        "                        Perímetro: ",
        [
          "perimeter"
        ]
      ],
      "listRegionBounds": [
        "Caixa delimitadora: Limite inferior X = ",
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
        "\n                 Limite superior X = ",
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
        "Caixa delimitadora. Limite inferior. X = ",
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
        "\n                 Limite superior. X = ",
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
        "Densidade da estrutura de arame atual:  ISOLINES=",
        [
          "isolines"
        ],
        ", Modo de criação de perfis fechados = Sólido"
      ],
      "sweepRefused": [
        "Não é possível efetuar a varredura de um objeto deste tipo.\n",
        [
          "count",
          2,
          {
            "one": [
              0,
              " objeto removido do conjunto de seleção."
            ],
            "other": [
              0,
              " objetos removidos do conjunto de seleção."
            ]
          }
        ]
      ],
      "sweepRefusedType": "Não é possível efetuar a varredura de um objeto deste tipo.",
      "sweepRemoved": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " objeto removido do conjunto de seleção."
            ],
            "other": [
              0,
              " objetos removidos do conjunto de seleção."
            ]
          }
        ]
      ],
      "sweepNothingSelected": "Não há nada selecionado.",
      "sweepSelfIntersecting": "Não é possível efetuar a varredura ou extrusão de uma curva de autointersecção.",
      "extrudeValueNonzero": "O valor deve ser diferente de zero.",
      "taperAngleRange": "O ângulo deve ser maior do que -90 graus e menor do que 90 graus.",
      "directionCoincident": "Pontos são coincidentes.",
      "directionParallel": "A direção de extrusão é paralela ao plano da curva de varredura.",
      "expressionSyntax": "A sintaxe está incorreta ou a variável não está definida. Reinsira a expressão ou valor,",
      "listExtrusionHeight": [
        "Altura de extrusão: ",
        [
          "height"
        ]
      ],
      "listTaperAngle": [
        "Ângulo de conicidade: ",
        [
          "angle"
        ]
      ],
      "revolveRefused": [
        "Não é possível revolver um objeto desse tipo.\n",
        [
          "count",
          2,
          {
            "one": [
              0,
              " objeto removido do conjunto de seleção."
            ],
            "other": [
              0,
              " objetos removidos do conjunto de seleção."
            ]
          }
        ]
      ],
      "revolveOneSide": "O objeto precisa estar em um lado do eixo.",
      "revolveUnable": "Não é possível efetuar a revolução do objeto selecionado.",
      "revolvePerpendicular": "Eixo de revolução é perpendicular ao plano de curva de revolução.",
      "revolveZeroAxis": "Não é permitido comprimento zero para o eixo.",
      "revolveClosedAxis": "Não é possível obter direção do eixo a partir de uma curva ou aresta.",
      "revolveSelfIntersecting": "Não é possível revolver uma curva de autointersecção.",
      "sweepProfileAsPath": "A curva de perfil pode não estar selecionada como curva de caminho.",
      "sweepPathInvalid": "A curva do caminho selecionado não é válida.",
      "sweepPathType": "Objeto do caminho não é um tipo válido.",
      "sweepCoplanar": "Curva do caminho é coplanar ou tangente ao plano da curva de perfil.",
      "extrudeAlongPath": "Não é possível efetuar extrusão por este caminho.",
      "extrudeUnable": "Não é possível efetuar extrusão do objeto selecionado.",
      "sweepUnable": [
        "Não é possível varrer ",
        [
          "count"
        ],
        " objetos selecionados."
      ],
      "loftSelected": [
        " ",
        [
          "count"
        ],
        " cortes transversais selecionados"
      ],
      "loftTwoProfiles": "Ao menos dois perfis devem ser selecionados.",
      "loftInvalidType": "A seção transversal selecionada não é de um tipo válido.",
      "loftOpenOrClosed": "Curvas de seção transversal precisam estarem todas abertas ou todas fechadas.",
      "loftInvalid": "As entidades selecionadas não são válidas.",
      "loftPointClosed": "O ponto somente pode ser usado com seções transversais fechadas.",
      "loftNeedsCurve": "Ao menos uma seção transversal precisa ser uma curva.",
      "loftPointClosedOption": "Ponto não pode ser usado como uma seção transversal quando a opção \"fechado\" estiver definida.",
      "loftSectionAsPath": "O perfil de corte transversal pode não estar selecionado como um perfil de caminho.",
      "loftPathType": "A curva de caminho selecionada não é de um tipo válido.",
      "loftGuideType": "A curva de guia selecionada não é de um tipo válido.",
      "loftSectionAsGuide": "O perfil do corte transversal pode não estar selecionado como um perfil de guia.",
      "listLoftSections": [
        "Seções transversais: ",
        [
          "count"
        ]
      ],
      "listLoftPath": [
        " Curva do caminho: ",
        [
          "count"
        ]
      ],
      "listLoftGuides": [
        "      Curvas guia: ",
        [
          "count"
        ]
      ],
      "listSweepLength": [
        "Comprimento da varredura: ",
        [
          "length"
        ]
      ],
      "listProfileRotation": [
        "Rotação do perfil: ",
        [
          "angle"
        ]
      ],
      "listScaleAlongPath": [
        "Escala ao longo do caminho: ",
        [
          "scale"
        ]
      ],
      "listTwistAlongPath": [
        "Girar ao longo do caminho: ",
        [
          "angle"
        ]
      ],
      "listBank": [
        "       Inclinação: ",
        [
          "bank",
          1,
          {
            "on": "Ativado",
            "other": "Desativado"
          }
        ]
      ],
      "listRevolveStart": [
        "   Ângulo inicial: ",
        [
          "angle"
        ]
      ],
      "listRevolveAngle": [
        "Ângulo de revolução: ",
        [
          "angle"
        ]
      ],
      "listDirectionVector": [
        " Vetor de direção: X = ",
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
      "presspullClick": "Clique em uma face, em uma curva ou dentro de uma área delimitada",
      "presspullExtruded": [
        [
          "count"
        ],
        " extrusões criadas"
      ],
      "presspullOffset": [
        [
          "count"
        ],
        " faces deslocadas"
      ],
      "presspullSelected": [
        [
          "count"
        ],
        " selecionados, ",
        [
          "total"
        ],
        " total"
      ],
      "presspullFiltered": [
        [
          "count"
        ],
        " filtrados, ",
        [
          "total"
        ],
        " total"
      ],
      "noSurfacesSelected": "Nenhuma superfície selecionada.",
      "planeZIdentical": "O ponto sobre o plano e o ponto sobre o eixo Z não podem ser idênticos.",
      "planeFirstSecondIdentical": "O 1o. e o 2o. pontos não podem ser idênticos.",
      "planeThirdCollinear": "É necessário um ponto de partida diferente e não colinear com o 1o. e o 2o. pontos.",
      "sliceDistinctXY": "Primeiro e segundo pontos devem ter coordenadas X,Y distintas. *Inválido*",
      "sliceOnPlane": "O ponto não deve estar no plano de fatiamento.",
      "sliceMissedOne": "O plano de fatiamento não faz intersecção com o sólido selecionado.",
      "sliceMissed": [
        "O plano de fatiamento não faz intersecção com ",
        [
          "count",
          2,
          {
            "one": "o 1o. sólido selecionado",
            "other": [
              0,
              " sólidos selecionados"
            ]
          }
        ],
        "."
      ],
      "sectionMissedOne": "O plano de corte não faz intersecção com o sólido selecionado.",
      "sectionMissed": [
        "O plano de corte não faz intersecção com ",
        [
          "count",
          2,
          {
            "one": [
              0,
              " sólido selecionado"
            ],
            "other": [
              0,
              " sólidos selecionados"
            ]
          }
        ],
        "."
      ],
      "noSolidsSelected": "Nenhum sólido, superfície ou malha selecionado.",
      "noObjectsSelected": "Nenhum objeto selecionado.",
      "noObjectsNoSolidsSelected": "Nenhum objeto selecionado.Nenhum sólido, superfície ou malha selecionado.",
      "unableToExtractPlane": "Não é possível extrair o plano do objeto selecionado.",
      "filletEdgeRadius": [
        "Raio = ",
        [
          "radius"
        ]
      ],
      "chamferEdgeDistances": [
        "Distância1 = ",
        [
          "distance1"
        ],
        ", Distância2 = ",
        [
          "distance2"
        ]
      ],
      "filletEdgesSelected": [
        [
          "count"
        ],
        " aresta(s) selecionada(s) para concordância."
      ],
      "noFilletComputed": "Não há nenhuma concordância a ser computada.",
      "noEdgesToChamfer": "Não há arestas a chanfrar.",
      "edgesOneFace": "As arestas precisam pertencer a uma face.",
      "radiusTooSmall": "O raio é pequeno demais. *Inválido*",
      "distanceTooSmall": "Distância pequena demais. *Inválida*",
      "filletEdgeFailed": "Erro de operação de modelagem:\nFalha na execução da mesclagem.\nFalha durante a concordância.",
      "chamferEdgeFailed": "Erro de operação de modelagem:\nError Code Number is 12069\nFalha na execução da mesclagem.\nFalha durante a aplicação de chanfragem.",
      "filletMultipleBodies": "Não é possível fazer a concordância de corpos múltiplos.",
      "chamferMultipleBodies": "O chanframento de múltiplos corpos não é permitido.",
      "edgeAlreadyPicked": "A aresta já foi selecionada.",
      "noTangentChainEdges": "Nenhuma aresta de tangente adjacente encontrada na cadeia.",
      "solideditChecking": [
        "Verificação automática de edição de sólidos:  SOLIDCHECK=",
        [
          "value"
        ]
      ],
      "facesFound": [
        [
          "count",
          2,
          {
            "one": "1 face encontrada.",
            "other": [
              0,
              " faces encontradas."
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
              "1 face encontrada, ",
              [
                "removed"
              ],
              " removida(s)."
            ],
            "other": [
              0,
              " faces encontradas, ",
              [
                "removed"
              ],
              " removidas."
            ]
          }
        ]
      ],
      "solidValidationStarted": "Validação de sólido iniciada.",
      "solidValidationCompleted": "Validação de sólido concluída.",
      "modelingError": "Erro de operação de modelagem:",
      "modelingErrorCode": [
        "Erro de operação de modelagem:\nError Code Number is ",
        [
          "code"
        ]
      ],
      "faceSelectionUndone": "A seleção de face foi completamente desfeita.",
      "noSolidsDetected": "Sólidos não detectados.",
      "taperAngleNonzero": "O ângulo de conicidade deve ser diferente de zero e estar entre -90 e 90.",
      "zeroDisplacement": "Nenhuma alteração devido ao vetor de deslocamento zero.",
      "zeroRotation": "Nenhuma alteração devido ao ângulo de rotação zero.",
      "offsetDistanceBound": [
        "A distância de deslocamento deve ser maior que ",
        [
          "distance"
        ],
        "."
      ],
      "currentPointModes": [
        "Modos de ponto atuais:  PDMODE=",
        [
          "mode"
        ],
        "  PDSIZE=",
        [
          "size"
        ]
      ],
      "cannotDivideObject": "Não é possível dividir esse objeto.",
      "cannotMeasureObject": "Não é possível medir esse objeto.",
      "objectNotThatLong": "O objeto não é tão longo.",
      "objectTooLong": "O objeto é longo demais.",
      "cannotFindBlock": [
        "Não é possível localizar bloco \"",
        [
          "name"
        ],
        "\"."
      ],
      "blockNameNotValid": "Nome bloco inválido.",
      "leaderCopyRefused": "Selecione um textom, texto, referência de bloco ou objeto de tolerância.",
      "mleaderMtextReplaced": [
        [
          "removed"
        ],
        " objeto TextoM removido, ",
        [
          "added"
        ],
        " objeto de linha de chamada múltipla adicionado."
      ],
      "requiresPositiveIntegerOnly": "Requer um número inteiro positivo.",
      "listLeaderNormal": [
        "Normal:               X=",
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
        "Direção horizontal:   X=",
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
        "Vértice:       X=",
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
        "Linha no gancho: ",
        [
          "on",
          1,
          {
            "yes": "Ativado",
            "other": "Desativado"
          }
        ]
      ],
      "listLeaderArrow": [
        "Seta:            ",
        [
          "on",
          1,
          {
            "yes": "Ativado",
            "other": "Desativado"
          }
        ]
      ],
      "listLeaderPath": [
        "Tipo de caminho: ",
        [
          "spline",
          1,
          {
            "yes": "Spline",
            "other": "Direto"
          }
        ]
      ],
      "listLeaderAnnotative": "        Anotativo: Não",
      "wipeoutPolylineNotClosed": "A polilinha deve estar fechada e ser formada apenas por segmentos de linha.",
      "listWipeoutPoints": [
        "Número de pontos de limite: ",
        [
          "count"
        ]
      ],
      "listWipeoutPoint": [
        "       no ponto, X=",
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
        "Imagem:             ",
        [
          "name"
        ]
      ],
      "listImageInsertion": [
        "Inserção:         X=",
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
        "Escala:             ",
        [
          "scale"
        ]
      ],
      "listImageRotation": [
        "Ângulo de rotação:    ",
        [
          "angle"
        ]
      ],
      "listImageBrightness": [
        "Brilho:        ",
        [
          "value"
        ]
      ],
      "listImageContrast": [
        "Contraste:          ",
        [
          "value"
        ]
      ],
      "listImageFade": [
        "Esmaecimento:              ",
        [
          "value"
        ]
      ],
      "listImageShown": [
        "Mostrar imagem:        ",
        [
          "shown",
          1,
          {
            "yes": "Sim",
            "other": "Não"
          }
        ]
      ],
      "listImageNonOrtho": [
        "Mostrar não ortogonal:    ",
        [
          "shown",
          1,
          {
            "yes": "Sim",
            "other": "Não"
          }
        ]
      ],
      "listImageTransparency": [
        "Transparência do plano de fundo:      ",
        [
          "on",
          1,
          {
            "yes": "Ativado",
            "other": "Desativado"
          }
        ]
      ],
      "listImageClipping": [
        "Corte:          ",
        [
          "on",
          1,
          {
            "yes": "Ativado",
            "other": "Desativado"
          }
        ]
      ],
      "listImageClipType": [
        "Objeto limite de corte: ",
        [
          "polygonal",
          1,
          {
            "yes": "Poligonal",
            "other": "Retangular"
          }
        ]
      ],
      "listImagePoint": [
        "       no ponto, X=",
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
        "Direção de extrusão em relação ao UCS:\n                   X=",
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
        "Posição:        X= ",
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
        "Normal:          X= ",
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
        "Dir horizontal :  X= ",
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
        "Número de colunas:  ",
        [
          "count"
        ]
      ],
      "listTableRows": [
        "Número de linhas:     ",
        [
          "count"
        ]
      ],
      "listTableStyle": [
        "Estilo da tabela:        ",
        [
          "name"
        ]
      ],
      "listMLeaderType": [
        [
          "type",
          1,
          {
            "straight": "Tipo de linha de chamada:       Linha de chamada reta",
            "spline": "Tipo de linha de chamada:       Linha de chamada de spline",
            "other": "Tipo de linha de chamada:       Linha de chamada invisível"
          }
        ]
      ],
      "listMLeaderContent": [
        [
          "content",
          1,
          {
            "mtext": "Tipo de conteúdo:       Conteúdo de TextoM",
            "block": "Tipo de conteúdo:       Conteúdo de bloco",
            "other": "Tipo de conteúdo:       Nenhum conteúdo"
          }
        ]
      ],
      "listMLeaderLanding": [
        "Segmento de conexão:            ",
        [
          "on",
          1,
          {
            "true": "Ativado",
            "other": "Desativado"
          }
        ]
      ],
      "listMLeaderNumber": [
        "Número da linha de chamada:      ",
        [
          "number"
        ]
      ],
      "listMLeaderVertex": [
        "Vértice:             X = ",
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
        "Estilo de linha de chamada múltipla:  ",
        [
          "name"
        ]
      ],
      "listMLeaderAnnotative": "Anotativo:         NÃO"
    },
    "feedback": {
      "snap": {
        "endpoint": "Ponto final",
        "midpoint": "Meio",
        "center": "Centro",
        "node": "Ponto",
        "intersection": "Intersecção",
        "apparentIntersection": "Intersecção aparente",
        "perpendicular": "Perpendicular",
        "tangent": "Tangente",
        "insertion": "Inserção",
        "extension": "Extensão",
        "parallel": "Paralela",
        "quadrant": "Quadrante",
        "nearest": "Mais próximo"
      },
      "deferredTangent": "Tangente adiado",
      "deferredPerpendicular": "Perpendicular adiado",
      "polar": [
        "Polar: ",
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
        "Polar: ",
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
        "Dist  ",
        [
          "value"
        ],
        " ",
        [
          "unit"
        ]
      ],
      "measureAngle": [
        "Âng   ",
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
        "Área  ",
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
        "Perím ",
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
        "Text": "Pré-inserir texto",
        "Landing": "primeiro o Segmento de conexão da linha de chamada",
        "Content": "primeiro o Conteúdo",
        "arrowHead": "primeiro a ponta de seta da linHa de chamada",
        "Mtext": "selecionar textoM",
        "Leader": "tipo de Linha de chamada",
        "lAnding": "segmento de conexão dA linha de chamada",
        "Maxpoints": "Máximo de pontos",
        "First": "Primeiro diedro",
        "Second": "Segundo diedro",
        "eXit": "opções de saIr"
      },
      "CIRCLE": {
        "Ttr": "Ttr (tan tan raio)"
      },
      "TRIM": {
        "cuTting": "Arestas de corte",
        "Noextend": "Não estender"
      },
      "EXTEND": {
        "Boundary": "Arestas de limite",
        "Noextend": "Não estender"
      },
      "POLYGON": {
        "Inscribed": "Inscrito no círculo",
        "Circumscribed": "Circunscrito sobre o círculo"
      },
      "PYRAMID": {
        "Axis": "ponto final Eixo",
        "Top": "Raio superior"
      },
      "CYLINDER": {
        "Axis": "ponto final Eixo"
      },
      "CONE": {
        "Axis": "ponto final Eixo",
        "Top": "Raio superior"
      },
      "CIRCLED": {
        "Ttr": "Ttr (tan tan raio)"
      },
      "PLINE": {
        "Halfwidth": "Meialargura",
        "Second pt": "Segundo pto"
      },
      "DIST": {
        "Line": "LInha",
        "Direction": "DIreção",
        "Multiple": "Múltiplos pontos",
        "Second pt": "Segundo pto"
      },
      "RECTANG": {
        "Pick": "SElecionar pontos"
      },
      "AREA": {
        "Add": "Adicionar área",
        "Subtract": "Subtrair área"
      },
      "MTEXT": {
        "Line spacing": "Espaçamento de linha",
        "At least": "Pelo menos"
      },
      "TEXT": {
        "TL": "TL",
        "TC": "TC",
        "TR": "TR",
        "ML": "ML",
        "MC": "MC",
        "MR": "MR",
        "BL": "BL",
        "BC": "BC",
        "BR": "BR"
      },
      "ATTDEF": {
        "TL": "TL",
        "TC": "TC",
        "TR": "TR",
        "ML": "ML",
        "MC": "MC",
        "MR": "MR",
        "BL": "BL",
        "BC": "BC",
        "BR": "BR",
        "Lock position": "Bloquear posição"
      },
      "ATTDISP": {
        "ON": "ATivado",
        "OFF": "Desativado"
      },
      "-LAYER": {
        "OFF": "DESAtivada"
      },
      "SNAP": {
        "OFF": "Desativado"
      },
      "FILL": {
        "OFF": "Desativado"
      },
      "UNDO": {
        "OFF": "Desativado"
      },
      "ARC": {
        "Center": "Centro"
      },
      "ARCSCE": {
        "Center": "Centro"
      },
      "ELLIPSE": {
        "Included angle": "ângulo Interno"
      },
      "ELLIPSEC": {
        "Included angle": "ângulo Interno"
      },
      "ELLIPSEARC": {
        "Included angle": "ângulo Interno"
      },
      "PLAN": {
        "Current ucs": "ucs Atual"
      },
      "SPLINE": {
        "Square root": "Raiz quadrada",
        "start Tangency": "Tangência inicial",
        "end Tangency": "Tangência final"
      },
      "SPLINEDIT": {
        "After": "Depois",
        "Fit data": "AJustar dados",
        "Edit vertex": "Editar vértice",
        "convert to Polyline": "converter para Polilinha",
        "Reverse": "REverter",
        "eXit": "saIr",
        "Elevate order": "Ordem de elevação",
        "Select point": "SElecionar ponto",
        "System default": "Padrão do sistema"
      },
      "PEDIT": {
        "Smooth surface": "SUavizar superfície",
        "Desmooth": "desfsuaViz",
        "Edit vertex": "Editar vértice",
        "Ltype gen": "gerar Tipolinha",
        "OFF": "Desativado",
        "Jointype": "Tipounião",
        "Spline curve": "curva Spline"
      },
      "HATCH": {
        "Select objects": "Selecionar objetos",
        "Pick internal point": "Escolher ponto interno"
      },
      "-HATCHEDIT": {
        "DIsassociate": "DESassociar",
        "Properties": "Propriedades"
      },
      "BREAK": {
        "First point": "Primeiro ponto"
      },
      "ARRAYRECT": {
        "Unit cell": "célula unitária"
      },
      "ARRAYPOLAR": {
        "Angle between": "Ângulo intermediário",
        "Fill angle": "ângulo de Preenchimento",
        "ROTate items": "ROTacionar itens"
      },
      "ARRAYPATH": {
        "Align items": "Alinhar itens",
        "Fill entire path": "Preencha o caminho inteiro"
      },
      "COPY": {
        "Displacement": "Descolamento"
      },
      "UCSICON": {
        "Noorigin": "Sem origem"
      },
      "OFFSET": {
        "Through": "Através"
      },
      "XLINE": {
        "Reference": "Referência",
        "Through": "PAssagem"
      },
      "EXTRUDE": {
        "Taper": "ângulo de COnicidade"
      },
      "REVOLVE": {
        "STart": "ângulo INicial"
      },
      "SLICE": {
        "Object": "Objeto plano",
        "Both": "manter Ambos os lados"
      },
      "SOLIDEDIT": {
        "Axis": "Eixo por objeto"
      },
      "WIPEOUT": {
        "Close": "Fechar",
        "OFF": "Desativado",
        "Display": "Exibir mas não plotar"
      },
      "LOFT": {
        "Join": "Unir múltiplas arestas",
        "Cross": "Somente cortes transversais",
        "Bulge": "Magnitude de saliência"
      },
      "SWEEP": {
        "Base": "Ponto base"
      }
    },
    "promptKeywordLabels": {
      "mleaderArrowheadOrTyped": {
        "Landing": "primeiro o segmento de conexão da Linha de chamada"
      },
      "mleaderLandingOrTyped": {
        "arrowHead": "primeiro a ponta de seta da linha de chamada"
      },
      "mleaderTextCornerOr": {
        "Text": "Pré-inserir texto",
        "arrowHead": "primeiro a ponta de seta da linHa de chamada",
        "Landing": "primeiro o Segmento de conexão da linha de chamada",
        "Options": "Opções"
      },
      "mleaderTextCornerOrTyped": {
        "arrowHead": "primeiro a ponta de seta da linHa de chamada",
        "Landing": "primeiro o segmento de conexão da Linha de chamada",
        "Options": "Opções"
      },
      "mleaderBlockInsertionOr": {
        "arrowHead": "primeiro a ponta de seta da linHa de chamada",
        "Landing": "primeiro o segmento de conexão da Linha de chamada",
        "Options": "Opções"
      },
      "mleaderOption": {
        "Content": "tipo de Conteúdo"
      },
      "mleaderContentType": {
        "Mtext": "textoM",
        "None": "Nenhum"
      },
      "extrudePathOr": {
        "Taper": "ângulo de COnicidade"
      },
      "loftGuideProfiles": {
        "Join": "Unir múltiplas arestas"
      },
      "specifyMovePointOr": {
        "Base point": "Ponto base",
        "eXit": "Sair"
      },
      "ucsFaceFlip": {
        "Xflip": "inverterX",
        "Yflip": "inverterY"
      },
      "selectObjectsOrPickInternalPoint": {
        "Undo": "Desfazer"
      },
      "pickInternalPointOr": {
        "Select objects": "Selecionar objetos",
        "Undo": "Desfazer"
      },
      "peditMeshOption": {
        "Edit vertex": "Editar vértice"
      },
      "ucsNewUcs": {
        "ZAxis": "EIxo z"
      },
      "filletEdgeLoopOr": {
        "Edge": "arEsta"
      },
      "splineditOptionClosed": {
        "Reverse": "Reverter"
      },
      "enterThirdPointOr": {
        "end Tangency": "Tangência final"
      },
      "specifyEndTangentOr": {
        "System default": "Padrão do sistema"
      },
      "peditMultipleOption": {
        "Ltype gen": "gerar Tipolinha"
      },
      "enterHatchOptionSet": {
        "DIsassociate": "DIsassociate",
        "Properties": "Properties"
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
      "dimVariableOn": "Ativado",
      "dimVariableOff": "Desativado",
      "dimVariableDescription": {
        "DIMSTYLE": "Estilo de cota atual (somente leitura)",
        "DIMADEC": "Casas decimais angulares",
        "DIMASZ": "Tamanho da seta",
        "DIMCEN": "Tamanho da marca de centro",
        "DIMDEC": "Casas decimais",
        "DIMDLI": "Espaçamento da linha de cota",
        "DIMDSEP": "Separador decimal",
        "DIMEXE": "Extensão acima da linha de cota",
        "DIMEXO": "Deslocamento da linha de extensão de origem",
        "DIMGAP": "Distância entre a linha de cota e o texto",
        "DIMSCALE": "Fator de escala global",
        "DIMTOFL": "Forçar a linha para dentro das linhas de extensão",
        "DIMTXT": "Altura do texto",
        "DIMZIN": "Supressão de zero"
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
        "SOLID": " Preenchimento sólido",
        "ANGLE": "Aço inclinado",
        "ANSI31": " Ferro, Tijolo, Construção de pedra  ANSI",
        "ANSI32": "Aço ANSI",
        "ANSI33": "Bronze, Latão, Cobre ANSI",
        "ANSI34": "Plástico, Borracha ANSI",
        "ANSI35": "Tijolo isolante, Material refratário ANSI",
        "ANSI36": "Mármore, Ardósia, Vidro ANSI ",
        "ANSI37": "Chumbo, Zinco, Magnésio, Isolamento acústico/térmico/elétrico ANSI",
        "ANSI38": "Alumínio ANSI",
        "LINE": "Linhas paralelas horizontais",
        "NET": "Grade horizontal / vertical",
        "NET3": "Padrão de rede 0-60-120",
        "DASH": "Linhas tracejadas",
        "SQUARE": " Pequenos quadrados alinhados",
        "STEEL": "Aço",
        "BRICK": "Superfície de tijolo ou pedra",
        "CROSS": "Uma série de cruzes",
        "ZIGZAG": "Efeito de escada",
        "HONEY": "Padrão de favo de mel",
        "EARTH": "Terra ou solo (subterrâneo)",
        "DOTS": "Uma série de pontos",
        "AR-SAND": " padrão de pontos aleatórios",
        "AR-CONC": " padrão aleatório de pontos e pedras"
      }
    },
    "defaults": {
      "layer": [
        "Camada",
        [
          "n"
        ]
      ],
      "textStyle": [
        "estilo",
        [
          "n"
        ]
      ],
      "copyOf": [
        "Cópia de ",
        [
          "name"
        ]
      ],
      "fileName": [
        "desenho-",
        [
          "date"
        ]
      ],
      "drawing": [
        "Desenho",
        [
          "n"
        ],
        ".dwg"
      ]
    }
  }
}
