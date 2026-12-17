// Generated from fr.json by `npm run locales`. Do not edit.
import type { EngineLocale } from "./types"

export const fr: EngineLocale = {
  "tag": "fr",
  "interface": {
    "tool": {
      "rotate3d": "Rotation 3D",
      "move3d": "Déplacer 3D",
      "mesh3d": "Maillage 3D",
      "select": "Sélectionner",
      "line": "Ligne",
      "polyline": "Polyligne",
      "polyline3d": "Polyligne 3D",
      "circle": "Cercle",
      "circlediameter": "Cercle par diamètre",
      "circle2p": "Cercle par 2 points",
      "circle3p": "Cercle par 3 points",
      "arc": "Arc",
      "arcsce": "Arc départ, centre, fin",
      "arccse": "Arc centre, départ, fin",
      "ellipse": "Ellipse",
      "ellipsecenter": "Ellipse par centre",
      "ellipsearc": "Arc elliptique",
      "spline": "Spline",
      "splinedit": "Modifier une spline",
      "pedit": "Modifier une polyligne",
      "splinefit": "Spline par PL",
      "splinecv": "Spline par SC",
      "rectangle": "Rectangle",
      "polygon": "Polygone",
      "hatch": "Hachures",
      "hatchedit": "Modifier les hachures (ligne de commande)",
      "block": "Créer un bloc",
      "insert": "Insérer bloc",
      "attedit": "Modifier attributs",
      "attdef": "Définir les attributs",
      "attdisp": "Affichage des attributs",
      "purge": "Purger",
      "text": "Texte",
      "mtext": "Texte multiligne",
      "textedit": "Editer un texte",
      "dimlinear": "Linéaire",
      "dimaligned": "Alignée",
      "dimhorizontal": "Horizontal",
      "dimvertical": "Vertical",
      "dimrotated": "Pivotée",
      "dimradius": "Rayon",
      "dimdiameter": "Diamètre",
      "dimangular": "Angulaire",
      "dimbaseline": "Ligne de base",
      "dimcontinue": "Continuer",
      "dimspace": "Ajuster l'espacement",
      "offset": "Décaler",
      "move": "Déplacer",
      "copy": "Copier",
      "stretch": "Etirer",
      "rotate": "Rotation",
      "scale": "Echelle",
      "mirror": "Miroir",
      "arraycommand": "Réseau",
      "array": "Réseau rectangulaire",
      "arraypolar": "Réseau polaire",
      "arraypath": "Réseau le long d'une trajectoire",
      "trim": "Ajuster",
      "extend": "Prolonger",
      "fillet": "Raccord",
      "chamfer": "Chanfrein",
      "erase": "Effacer",
      "explode": "Décomposer",
      "join": "Joindre",
      "break": "Coupure",
      "breakatpoint": "Couper au niveau du point",
      "matchprop": "Copier les propriétés",
      "chprop": "Modifier les propriétés",
      "copyclip": "Copier",
      "cutclip": "Couper",
      "copybase": "Copier avec point de base",
      "paste": "Coller",
      "measure": "Mesurer",
      "measurearea": "Aire",
      "id": "Localiser un point",
      "list": "Liste",
      "massprop": "Propriétés de masse/de la région",
      "zoom": "Zoom",
      "pan": "Panoramique",
      "dashpan": "Panoramique par points",
      "dashdimstyle": "Style de cote (ligne de commande)",
      "ucs": "SCU",
      "ucsicon": "Icône SCU",
      "fill": "Remplir",
      "ucsiconvariable": "Icône SCU (variable)",
      "plan": "Vue en plan",
      "elev": "Elévation",
      "vpoint": "Point de vue",
      "view": "Vues prédéfinies",
      "orbit": "Orbite 3D",
      "navvcube": "ViewCube",
      "vscurrent": "Styles visuels",
      "regen": "Régénérer",
      "regenall": "Régénérer tout",
      "ltscale": "Echelle du type de ligne",
      "auprec": "Précision de l'angle",
      "setvar": "Variables système",
      "undo": "Annuler",
      "mredo": "Rétablir multiple",
      "osnap": "Modes d'accrochage aux objets",
      "color": "Couleur",
      "linetype": "Type de ligne",
      "dashlayer": "Calque (ligne de commande)",
      "lweight": "Epaisseur de ligne",
      "snap": "Mode Résolution",
      "region": "Région",
      "union": "Union",
      "subtract": "Soustraction",
      "box": "Boîte",
      "wedge": "Biseau",
      "pyramid": "Pyramide",
      "cylinder": "Cylindre",
      "cone": "Cône",
      "sphere": "Sphère",
      "torus": "Tore",
      "intersect": "Intersection",
      "extrude": "Extrusion",
      "revolve": "Révolution",
      "loft": "Lissage",
      "sweep": "Balayage",
      "presspull": "Appuyer/tirer",
      "slice": "Section",
      "section": "Coupe",
      "filletedge": "Arête de raccord",
      "chamferedge": "Arête de chanfrein",
      "solidedit": "Edition de solides",
      "solideditextrude": "Extruder des faces",
      "solideditmove": "Déplacer des faces",
      "solideditrotate": "Rotation des faces",
      "solideditoffset": "Décaler des faces",
      "solidedittaper": "Effiler des faces",
      "solideditdelete": "Supprimer des faces",
      "solideditcopy": "Copier des faces",
      "point": "Plusieurs points",
      "divide": "Diviser",
      "measuresegments": "Mesurer",
      "ptype": "Style de points",
      "solid": "Solide 2D",
      "face3d": "Face 3D",
      "leader": "Ligne de repère",
      "mleader": "Ligne de repère multiple",
      "wipeout": "Nettoyer",
      "xline": "Ligne de construction",
      "ray": "Demi-droite",
      "minsert": "Insérer un bloc"
    },
    "description": {
      "U": "Annule la dernière action",
      "REDO": "Rétablit la dernière action annulée",
      "SNAP": "Limite les déplacements du curseur aux intervalles de résolution",
      "-OSNAP": "Définit les modes d'accrochage aux objets permanents",
      "FROM": "Désigne un point décalé par rapport à un point de base",
      "NEW": "Crée un nouveau dessin",
      "QNEW": "Crée un nouveau dessin",
      "QSAVE": "Enregistre le dessin dans un fichier",
      "SAVEAS": "Enregistre le dessin dans un fichier sous un nouveau nom",
      "SAVE": "Enregistre le dessin dans un fichier",
      "OPEN": "Ouvre un fichier de dessin",
      "DXFIN": "Ouvre un fichier DXF",
      "DXFOUT": "Enregistre le dessin dans un fichier DXF",
      "PASTECLIP": "Colle le contenu du Presse-papiers dans le dessin",
      "DIMSTYLE": "Crée et modifie des styles de cote",
      "STYLE": "Crée et modifie des styles de texte",
      "INSERT": "Insère un bloc à partir de la palette Blocs",
      "BLOCKSPALETTE": "Affiche la palette Blocs",
      "PURGE": "Supprime les définitions de bloc inutilisées",
      "LAYER": "Gère les calques et leurs propriétés",
      "LAYERCLOSE": "Ferme le Gestionnaire des propriétés des calques",
      "PROPERTIES": "Affiche les propriétés des objets sélectionnés",
      "PROPERTIESCLOSE": "Ferme la palette Propriétés",
      "UNITS": "Contrôle la précision et le format d'affichage des coordonnées et des distances",
      "CLEANSCREENON": "Supprime de l'écran les barres d'outils et les palettes",
      "CLEANSCREENOFF": "Restaure l'affichage tel qu'il était avant Nettoyer écran",
      "RIBBON": "Affiche le ruban",
      "RIBBONCLOSE": "Masque le ruban"
    },
    "snap": {
      "endpoint": "Extrémité",
      "midpoint": "Milieu",
      "center": "Centre",
      "node": "Noeud",
      "intersection": "Intersection",
      "apparentIntersection": "Intersection projetée",
      "perpendicular": "Perpendiculaire",
      "tangent": "Tangente",
      "insertion": "Insertion",
      "extension": "Extension",
      "parallel": "Parallèle",
      "quadrant": "Quadrant",
      "nearest": "Le plus proche"
    },
    "color": {
      "red": "Rouge",
      "yellow": "Jaune",
      "green": "Vert",
      "cyan": "Cyan",
      "blue": "Bleu",
      "magenta": "Magenta",
      "white": "Blanc"
    },
    "byLayer": "DuCalque",
    "colorNumber": [
      "Couleur ",
      [
        "index"
      ]
    ],
    "view": {
      "Top": "Haut",
      "Bottom": "Bas",
      "Front": "Avant",
      "BAck": "Arrière",
      "Left": "Gauche",
      "Right": "Droite",
      "SWiso": "Isométrique orientée S-O",
      "SEiso": "Isométrique orientée S-E",
      "NEiso": "Isométrique orientée N-E",
      "NWiso": "Isométrique orientée N-O",
      "custom": "Vue personnalisée"
    },
    "visualStyle": {
      "2dWireframe": "Filaire 2D",
      "hidden": "Masqué",
      "conceptual": "Conceptuel"
    },
    "visualStyleFast": "(Rapide)",
    "viewCube": {
      "face": {
        "top": "HAUT",
        "bottom": "BAS",
        "front": "Avant",
        "back": "ARRIÈRE",
        "left": "GAUCHE",
        "right": "DROITE"
      },
      "compass": {
        "N": "N",
        "E": "E",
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
            "one": "Surface maillée",
            "other": "Surfaces maillées"
          }
        ]
      ],
      "line": [
        [
          "count",
          2,
          {
            "one": "Ligne",
            "other": "Lignes"
          }
        ]
      ],
      "circle": [
        [
          "count",
          2,
          {
            "one": "Cercle",
            "other": "Cercles"
          }
        ]
      ],
      "arc": [
        [
          "count",
          2,
          {
            "one": "Arc",
            "other": "Arcs"
          }
        ]
      ],
      "ellipse": [
        [
          "count",
          2,
          {
            "one": "Ellipse",
            "other": "Ellipses"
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
            "one": "Polyligne",
            "other": "Polylignes"
          }
        ]
      ],
      "polyline3d": [
        [
          "count",
          2,
          {
            "one": "Polyligne 3D",
            "other": "Polylignes 3D"
          }
        ]
      ],
      "text": [
        [
          "count",
          2,
          {
            "one": "Texte",
            "other": "Textes"
          }
        ]
      ],
      "mtext": [
        [
          "count",
          2,
          {
            "one": "Texte multiligne",
            "other": "Textes multilignes"
          }
        ]
      ],
      "attdef": [
        [
          "count",
          2,
          {
            "one": "Définition d'attribut",
            "other": "Définitions d'attribut"
          }
        ]
      ],
      "dimension": [
        [
          "count",
          2,
          {
            "one": "Cote",
            "other": "Cotes"
          }
        ]
      ],
      "hatch": [
        [
          "count",
          2,
          {
            "one": "Hachures",
            "other": "Hachures"
          }
        ]
      ],
      "insert": [
        [
          "count",
          2,
          {
            "one": "Référence de bloc",
            "other": "Références de bloc"
          }
        ]
      ],
      "solid3d": [
        [
          "count",
          2,
          {
            "one": "Solide 3D",
            "other": "Solides 3D"
          }
        ]
      ],
      "region": [
        [
          "count",
          2,
          {
            "one": "Région",
            "other": "Régions"
          }
        ]
      ],
      "point": [
        [
          "count",
          2,
          {
            "one": "Point",
            "other": "Points"
          }
        ]
      ],
      "solid2d": [
        [
          "count",
          2,
          {
            "one": "Solide",
            "other": "Solides"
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
            "one": "Ligne de repère",
            "other": "Lignes de repère"
          }
        ]
      ],
      "wipeout": [
        [
          "count",
          2,
          {
            "one": "Masque",
            "other": "Masques"
          }
        ]
      ],
      "image": [
        [
          "count",
          2,
          {
            "one": "Image raster",
            "other": "Images raster"
          }
        ]
      ],
      "table": [
        [
          "count",
          2,
          {
            "one": "Tableau",
            "other": "Tableaux"
          }
        ]
      ],
      "mleader": [
        [
          "count",
          2,
          {
            "one": "Ligne de repère multiple",
            "other": "Lignes de repère multiples"
          }
        ]
      ],
      "xline": [
        [
          "count",
          2,
          {
            "one": "Droite",
            "other": "Droites"
          }
        ]
      ],
      "ray": [
        [
          "count",
          2,
          {
            "one": "Demi-droite",
            "other": "Demi-droites"
          }
        ]
      ]
    },
    "array": {
      "rectangular": "Réseau (Rectangulaire)",
      "polar": "Réseau (Polaire)",
      "path": "Réseau (Trajectoire)"
    },
    "property": {
      "title": {
        "ellipticalArc": "Arc elliptique",
        "objects": [
          [
            "count",
            2,
            {
              "one": [
                0,
                " objet"
              ],
              "other": [
                0,
                " objets"
              ]
            }
          ]
        ],
        "all": [
          "Tout (",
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
        "linearDimension": "Cote pivotée",
        "alignedDimension": "Cote alignée",
        "angularDimension": "Cote angulaire",
        "radiusDimension": "Cote de rayon",
        "diameterDimension": "Cote de diamètre",
        "minsert": "Insérer un bloc"
      },
      "group": {
        "mesh": "Maillage",
        "geometry": "Géométrie",
        "solidHistory": "Historique du solide",
        "endpoints": "Extrémités",
        "center": "Centre",
        "text": "Texte",
        "position": "Position",
        "dimension": "Cote",
        "definitionPoints": "Points de définition",
        "pattern": "Motif",
        "block": "Bloc",
        "attributes": "Attributs",
        "misc": "Divers",
        "dataPoints": "Points de données",
        "linesArrows": "Lignes & flèches",
        "fit": "Ajuster",
        "primaryUnits": "Unités principale"
      },
      "row": {
        "meshMClosed": "Maillage fermé",
        "meshNClosed": "Surface maillée dans la direction N fermée",
        "meshMDensity": "Densité du maillage",
        "meshNDensity": "Densité de la surface maillée dans la direction N",
        "meshMVertexCount": "Nombre de sommet d'une surface maillée",
        "meshNVertexCount": "Nombre de sommets d'une surface maillée dans la direction N",
        "length": "Longueur",
        "angle": "Angle",
        "deltaX": "Delta X",
        "deltaY": "Delta Y",
        "deltaZ": "Delta Z",
        "startX": "Départ X",
        "startY": "Départ Y",
        "startZ": "Départ Z",
        "endX": "Extrémité X",
        "endY": "Extrémité Y",
        "endZ": "Extrémité Z",
        "centerX": "Centre X",
        "centerY": "Centre Y",
        "centerZ": "Centre Z",
        "radius": "Rayon",
        "diameter": "Diamètre",
        "circumference": "Circonférence",
        "area": "Aire",
        "normalX": "Normale X",
        "normalY": "Normale Y",
        "normalZ": "Normale Z",
        "x": "X",
        "y": "Y",
        "z": "Z",
        "elevation": "Elévation",
        "thickness": "Epaisseur",
        "linetypeScale": "Echelle du type de ligne",
        "startAngle": "Angle de départ",
        "endAngle": "Angle d'arrivée",
        "totalAngle": "Angle total",
        "arcLength": "Longueur de l'arc",
        "majorRadius": "Grand rayon",
        "minorRadius": "Petit rayon",
        "radiusRatio": "Rapport des rayons",
        "majorAxisVectorX": "Vecteur X du grand axe",
        "majorAxisVectorY": "Vecteur Y du grand axe",
        "majorAxisVectorZ": "Vecteur Z du grand axe",
        "minorAxisVectorX": "Vecteur X du petit axe",
        "minorAxisVectorY": "Vecteur Y du petit axe",
        "minorAxisVectorZ": "Vecteur Z du petit axe",
        "vertices": "Sommets",
        "segments": "Segments",
        "solidType": "Type de solide",
        "baseRadius": "Rayon de base",
        "topRadius": "Rayon supérieur",
        "sides": "Côtés",
        "elliptical": "Elliptique",
        "baseMajorRadius": "Grand rayon de base",
        "baseMinorRadius": "Petit rayon de base",
        "topMajorRadius": "Grand rayon supérieur",
        "topMinorRadius": "Petit rayon supérieur",
        "torusRadius": "Rayon de tore",
        "tubeRadius": "Rayon de tube",
        "currentVertex": "Sommet courant",
        "vertex": "Sommet",
        "startSegmentWidth": "Largeur du segment de départ",
        "endSegmentWidth": "Largeur du segment de fin",
        "globalWidth": "Largeur globale",
        "closed": "Fermé",
        "contents": "Index",
        "justify": "Justifier",
        "height": "Hauteur",
        "taperAngle": "Angle d'extrusion",
        "angleOfRevolution": "Angle de révolution",
        "axisDirectionX": "Direction X de l'axe",
        "axisDirectionY": "Direction Y de l'axe",
        "axisDirectionZ": "Direction Z de l'axe",
        "profileRotation": "Rotation du profil",
        "bank": "Inclinaison",
        "twistAlongPath": "Basculement le long de la trajectoire",
        "scaleAlongPath": "Echelle le long de la trajectoire",
        "sweepLength": "Longueur",
        "history": "Historique",
        "rotation": "Rotation",
        "lineSpaceFactor": "Facteur d'espacement des lignes",
        "lineSpaceDistance": "Espacement entre les lignes",
        "lineSpaceStyle": "Style d'espacement des lignes",
        "definedWidth": "Largeur définie",
        "textHeight": "Hauteur du texte",
        "textAlignmentX": "Alignement du texte X",
        "textAlignmentY": "Alignement du texte Y",
        "textAlignmentZ": "Alignement du texte Z",
        "measurement": "Dimensions",
        "textOverride": "Remplacement du texte",
        "type": "Type",
        "vertexX": "Sommet X",
        "vertexY": "Sommet Y",
        "vertexZ": "Sommet Z",
        "fitSmooth": "Ajustage/Lissage",
        "firstX": "Premier X",
        "firstY": "Premier Y",
        "secondX": "Deuxième X",
        "secondY": "Deuxième Y",
        "pattern": "Motif",
        "scale": "Echelle",
        "boundaries": "Contours",
        "patternName": "Nom de motif",
        "annotative": "Annotatif",
        "originX": "Origine X",
        "originY": "Origine Y",
        "associative": "Associatif",
        "islandDetectionStyle": "Style de détection des îlots",
        "edge1": "Arête 1",
        "edge2": "Arête 2",
        "edge3": "Arête 3",
        "edge4": "Arête 4",
        "gradientName": "Nom de gradient",
        "color1": "Couleur 1",
        "color2": "Couleur 2",
        "gradientAngle": "Angle de dégradé",
        "centered": "Centré",
        "cumulativeArea": "Aire cumulée",
        "name": "Nom",
        "tag": "Etiquette",
        "prompt": "Message",
        "value": "Valeur",
        "invisible": "Invisible",
        "constant": "Constant(e)",
        "verify": "Vérifié",
        "preset": "Prédéfini",
        "lockPosition": "Verrouiller la position",
        "method": "Méthode",
        "degree": "Degré",
        "knotParameterization": "Paramétrage de noeud",
        "numberOfFitPoints": "Nombre de points de lissage",
        "currentFitPoint": "Point de lissage courant",
        "fitPointX": "Point de lissage X",
        "fitPointY": "Point de lissage Y",
        "fitPointZ": "Point de lissage Z",
        "numberOfControlPoints": "Nombre de points de contrôle",
        "currentControlPoint": "Point de contrôle courant",
        "controlPointX": "Point de contrôle X",
        "controlPointY": "Point de contrôle Y",
        "controlPointZ": "Point de contrôle Z",
        "weight": "Epaisseur",
        "width": "Largeur",
        "cvFrame": "Armature de SC",
        "periodic": "Périodique",
        "planar": "Plan(e)",
        "startTangentVectorX": "Vecteur X de la tangente de départ",
        "startTangentVectorY": "Vecteur Y de la tangente de départ",
        "startTangentVectorZ": "Vecteur Z de la tangente de départ",
        "endTangentVectorX": "Vecteur X de la tangente de fin",
        "endTangentVectorY": "Vecteur Y de la tangente de fin",
        "endTangentVectorZ": "Vecteur Z de la tangente de fin",
        "fitTolerance": "Tolérance",
        "positionX": "Position X",
        "positionY": "Position Y",
        "positionZ": "Position Z",
        "insertionPointX": "Point d'insertion X",
        "insertionPointY": "Point d'insertion Y",
        "insertionPointZ": "Point d'insertion Z",
        "minsertColumns": "Colonnes",
        "minsertColumnSpacing": "Espacement des colonnes",
        "minsertRows": "Rangées",
        "minsertRowSpacing": "Espacement des rangées",
        "basePointX": "Point de base X",
        "basePointY": "Point de base Y",
        "basePointZ": "Point de base Z",
        "secondPointX": "Second point X",
        "secondPointY": "Second point Y",
        "secondPointZ": "Second point Z",
        "directionVectorX": "Direction vecteur X",
        "directionVectorY": "Direction vecteur Y",
        "directionVectorZ": "Direction vecteur Z",
        "scaleX": "Echelle X",
        "scaleY": "Echelle Y",
        "scaleZ": "Echelle Z",
        "showHistory": "Afficher l'historique",
        "baseX": "Base X",
        "baseY": "Base Y",
        "baseZ": "Base Z",
        "pathLength": "Longueur de la trajectoire",
        "columns": "Colonnes",
        "columnSpacing": "Espacement des colonnes",
        "rows": "Rangées",
        "rowSpacing": "Espacement des rangées",
        "rowElevationIncrement": "Incrément d'élévation de rangée",
        "levels": "Niveaux",
        "levelSpacing": "Espacement des niveaux",
        "includedAxisAngle": "Angle d'axe inclus",
        "direction": "Direction",
        "items": "Eléments",
        "angleBetweenItems": "Angle entre les éléments",
        "fillAngle": "Angle de remplissage",
        "rotateItems": "Faire pivoter les éléments",
        "itemSpacing": "Espacement des éléments",
        "alignItems": "Aligner les éléments",
        "arrowSize": "Taille de la flèche",
        "centerMarkSize": "Taille de la marque centrale",
        "extLineExt": "Extrémité de la ligne d'attache",
        "extLineOffset": "Décalage de la ligne d'attache",
        "textOffset": "Décalage du texte",
        "textPositionX": "Position du texte X",
        "textPositionY": "Position du texte Y",
        "textRotation": "Rotation du texte",
        "dimScaleOverall": "Cote à échelle globale",
        "decimalSeparator": "Séparateur décimal",
        "suppressTrailingZeros": "Supprimer les zéros de fin",
        "precision": "Précision",
        "perimeter": "Périmètre",
        "arrow": "Flèche",
        "textPosVert": "Position verticale du texte"
      },
      "value": {
        "meshFitNone": "Aucune",
        "fitQuadratic": "Second ordre",
        "fitCubic": "Troisième ordre",
        "fitBezier": "Bézier",
        "yes": "Oui",
        "no": "Non",
        "none": "—",
        "fitNone": "Aucun",
        "atLeast": "Au moins",
        "exactly": "Exactement",
        "fitPoints": "Ajuster",
        "controlVertices": "Sommets de contrôle",
        "box": "Boîte",
        "wedge": "Biseau",
        "pyramid": "Pyramide",
        "inscribed": "Inscrit",
        "circumscribed": "Circonscrit",
        "cylinder": "Cylindre",
        "cone": "Cône",
        "sphere": "Sphère",
        "torus": "Tore",
        "chord": "Corde",
        "sqrtChord": "RacineCorde",
        "uniform": "Uniforme",
        "custom": "Personnalisé",
        "show": "Afficher",
        "hide": "Masquer",
        "counterClockwise": "Sens trigonométrique",
        "clockwise": "Sens horaire",
        "divide": "Diviser",
        "historyNone": "Aucun",
        "measure": "Mesurer",
        "predefined": "Prédéfini",
        "userDefined": "Utilisateur",
        "customPattern": "Personnalisées",
        "edgeVisible": "Visible",
        "edgeHidden": "Masquée",
        "gradient": "Gradient",
        "gradientLinear": "Linéaire",
        "gradientCylinder": "Cylindrique",
        "gradientInvCylinder": "Cylindrique inversé",
        "gradientSpherical": "Sphérique",
        "gradientHemispherical": "Hémisphérique",
        "gradientCurved": "Courbe",
        "gradientInvSpherical": "Spérique inversé",
        "gradientInvHemispherical": "Hémisphérique inversé",
        "gradientInvCurved": "Courbe inversé",
        "outer": "Extérieur",
        "extrusion": "Extrusion",
        "revolve": "Révolution",
        "loft": "Lissage",
        "sweep": "Balayage",
        "lineWithNoArrow": "Ligne sans flèche",
        "splineWithNoArrow": "Spline sans flèche",
        "lineWithArrow": "Ligne avec flèche",
        "splineWithArrow": "Spline avec flèche",
        "closedFilled": "Fermé plein",
        "centered": "Centré",
        "above": "Au-dessus"
      },
      "justify": {
        "left": "Gauche",
        "center": "Centre",
        "right": "Droite",
        "middle": "Milieu",
        "tl": "En haut à gauche",
        "tc": "En haut au centre",
        "tr": "En haut à droite",
        "ml": "Au milieu à gauche",
        "mc": "Au milieu au centre",
        "mr": "Au milieu à droite",
        "bl": "En bas à gauche",
        "bc": "En bas au centre",
        "br": "En bas à droite"
      },
      "dimensionKind": {
        "linear": "Linéaire",
        "aligned": "Alignée",
        "angular": "Angulaire",
        "radius": "Rayon",
        "diameter": "Diamètre"
      }
    }
  },
  "commands": {
    "names": {
      "3DROTATE": [
        "ROTATION3D",
        "R3"
      ],
      "3DMOVE": [
        "DEPLACER3D",
        "D3"
      ],
      "3DMESH": [
        "3DMAILLE"
      ],
      "LINE": [
        "LIGNE",
        "L"
      ],
      "XLINE": [
        "DROITE",
        "DO"
      ],
      "RAY": [
        "DEMIDROITE"
      ],
      "PLINE": [
        "POLYLIGNE",
        "PO",
        "POLYLIGN"
      ],
      "3DFACE": [
        "FACE3D",
        "3F"
      ],
      "3DPOLY": [
        "POLY3D",
        "3P"
      ],
      "CIRCLE": [
        "CERCLE",
        "C"
      ],
      "CIRCLED": [
        "CERCLED"
      ],
      "CIRCLE2P": [
        "CERCLE2P"
      ],
      "CIRCLE3P": [
        "CERCLE3P"
      ],
      "ARC": [
        "ARC",
        "A"
      ],
      "ARCSCE": [
        "ARCDCF"
      ],
      "ARCCSE": [
        "ARCCDF"
      ],
      "ELLIPSE": [
        "ELLIPSE",
        "EL"
      ],
      "ELLIPSEC": [
        "ELLIPSEC"
      ],
      "ELLIPSEARC": [
        "ELLIPSEARC"
      ],
      "SPLINE": [
        "SPLINE",
        "SPL"
      ],
      "SPLINEDIT": [
        "EDITSPLINE",
        "ESI"
      ],
      "PEDIT": [
        "PEDIT",
        "PE"
      ],
      "RECTANG": [
        "RECTANGLE",
        "REC",
        "RECTANG"
      ],
      "POLYGON": [
        "POLYGONE",
        "PG"
      ],
      "HATCH": [
        "HACHURES",
        "H"
      ],
      "-HATCH": [
        "-HACHURES",
        "-H"
      ],
      "-HATCHEDIT": [
        "-EDITHACH"
      ],
      "BLOCK": [
        "BLOC",
        "B",
        "ACADBLOCKDIALOG",
        "_BMAKE",
        "BMOD"
      ],
      "-BLOCK": [
        "-BLOC",
        "-B"
      ],
      "INSERT": [
        "INSERER",
        "I",
        "INSERURL"
      ],
      "-INSERT": [
        "-INSERER",
        "-I"
      ],
      "MINSERT": [
        "INSERM"
      ],
      "ATTEDIT": [
        "ATTEDIT",
        "ATE",
        "DDATTE"
      ],
      "EATTEDIT": [
        "EATTEDIT"
      ],
      "ATTDEF": [
        "ATTDEF",
        "AT",
        "DDATTDEF"
      ],
      "-ATTDEF": [
        "-ATTDEF",
        "-AT"
      ],
      "ATTDISP": [
        "ATTECRAN"
      ],
      "TEXT": [
        "TEXTE",
        "T",
        "TEXTDYN"
      ],
      "-TEXT": [
        "-TEXTE"
      ],
      "MTEXT": [
        "TEXTMULT",
        "TT",
        "TX"
      ],
      "-MTEXT": [
        "-TEXTMULT",
        "-TX"
      ],
      "TEXTEDIT": [
        "MODIFTEXTE",
        "ED",
        "DDEDIT",
        "MO"
      ],
      "DIMLINEAR": [
        "COTLIN",
        "LI",
        "COTHOR",
        "COTROTATION",
        "COTVERTICAL"
      ],
      "DIMALIGNED": [
        "COTALI",
        "COTA"
      ],
      "DIMHORIZONTAL": [
        "COTEHORIZONTALE"
      ],
      "DIMVERTICAL": [
        "COTEVERTICALE"
      ],
      "DIMROTATED": [
        "COTEPIVOTEE"
      ],
      "DIMRADIUS": [
        "COTRAYON",
        "COTY"
      ],
      "DIMDIAMETER": [
        "COTDIA",
        "CM"
      ],
      "DIMANGULAR": [
        "COTANG",
        "CAN"
      ],
      "DIMBASELINE": [
        "COTLIGN",
        "COTL"
      ],
      "DIMCONTINUE": [
        "COTCONT",
        "COTN"
      ],
      "DIMSPACE": [
        "ESPACECOTES"
      ],
      "OFFSET": [
        "DECALER",
        "DC"
      ],
      "MOVE": [
        "DEPLACER",
        "DP"
      ],
      "COPY": [
        "COPIER",
        "CP"
      ],
      "STRETCH": [
        "ETIRER",
        "E"
      ],
      "ROTATE": [
        "ROTATION",
        "RI"
      ],
      "SCALE": [
        "ECHELLE",
        "EH"
      ],
      "MIRROR": [
        "MIROIR",
        "MI"
      ],
      "ARRAY": [
        "RESEAU",
        "RE"
      ],
      "ARRAYRECT": [
        "RESEAURECT"
      ],
      "ARRAYPOLAR": [
        "RESEAUPOLAIRE"
      ],
      "ARRAYPATH": [
        "TRAJECTOIRERESEAU"
      ],
      "TRIM": [
        "AJUSTER",
        "AJ"
      ],
      "EXTEND": [
        "PROLONGER",
        "PR",
        "PROLONGE"
      ],
      "FILLET": [
        "RACCORD",
        "RD"
      ],
      "CHAMFER": [
        "CHANFREIN",
        "CF"
      ],
      "EXPLODE": [
        "DECOMPOSER",
        "DE",
        "DECOMPOS"
      ],
      "JOIN": [
        "JOINDRE",
        "J"
      ],
      "BREAK": [
        "COUPURE",
        "CU"
      ],
      "BREAKATPOINT": [
        "COUPUREAUPOINT"
      ],
      "MATCHPROP": [
        "CORRESPROP",
        "COR",
        "COPIERPROP"
      ],
      "CHPROP": [
        "CHPROP"
      ],
      "COPYCLIP": [
        "COPIERPRESS"
      ],
      "CUTCLIP": [
        "COUPERPRESS"
      ],
      "COPYBASE": [
        "COPIERBASE"
      ],
      "DIST": [
        "DIST",
        "DI"
      ],
      "AREA": [
        "AIRE",
        "AI"
      ],
      "ID": [
        "ID"
      ],
      "LIST": [
        "LISTE",
        "LS",
        "LST",
        "AFFMAT"
      ],
      "MASSPROP": [
        "PROPMECA"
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
        "EFFACER",
        "EF",
        "DELETE"
      ],
      "U": [
        "U"
      ],
      "UNDO": [
        "ANNULER"
      ],
      "REDO": [
        "RETABLIR"
      ],
      "MREDO": [
        "MRETABLIR"
      ],
      "SNAP": [
        "RESOL",
        "RL"
      ],
      "-OSNAP": [
        "-ACCROBJ",
        "-AC"
      ],
      "FROM": [
        "DEPUIS"
      ],
      "NEW": [
        "NOUVEAU"
      ],
      "QNEW": [
        "RAPNOUV"
      ],
      "QSAVE": [
        "SAUVERAP"
      ],
      "SAVEAS": [
        "SAUVENOM"
      ],
      "SAVE": [
        "SAUVEGRD",
        "SAUVEURL"
      ],
      "OPEN": [
        "OUVRIR",
        "OUVRIRURL",
        "CHRGDXF"
      ],
      "DXFIN": [
        "CHARGDXF"
      ],
      "DXFOUT": [
        "SAUVEDXF"
      ],
      "PASTECLIP": [
        "COLLERPRESS"
      ],
      "DIMSTYLE": [
        "COTSTYLE",
        "CST",
        "CSTY",
        "DDIM"
      ],
      "-DIMSTYLE": [
        "-COTSTYLE"
      ],
      "STYLE": [
        "STYLE",
        "S",
        "DDSTYLE"
      ],
      "BLOCKSPALETTE": [
        "PALETTEBLOCS"
      ],
      "PURGE": [
        "PURGER",
        "UR"
      ],
      "-PURGE": [
        "-PURGER",
        "-PU"
      ],
      "LAYER": [
        "CALQUE",
        "LAYER",
        "PL",
        "DDLMODES"
      ],
      "LAYERCLOSE": [
        "FERMERCALQUE"
      ],
      "PROPERTIES": [
        "PROPRIETES",
        "PROP",
        "PROPS",
        "DDCHPROP",
        "DDMODIFY"
      ],
      "PROPERTIESCLOSE": [
        "FERMERPROPRIETES",
        "FRPROP"
      ],
      "UCS": [
        "SCU",
        "DDUCS"
      ],
      "UCSICON": [
        "ICONESCU"
      ],
      "FILL": [
        "REMPLIR"
      ],
      "PLAN": [
        "REPERE"
      ],
      "ELEV": [
        "ELEV"
      ],
      "VPOINT": [
        "POINTVUE",
        "DDVPOINT",
        "PV"
      ],
      "-VPOINT": [
        "-POINTVUE",
        "-PV"
      ],
      "VIEW": [
        "VUE",
        "VU",
        "DDVIEW"
      ],
      "-VIEW": [
        "-VUE",
        "-VU"
      ],
      "3DORBIT": [
        "ORBITE3D",
        "3O"
      ],
      "NAVVCUBE": [
        "NAVVCUBE",
        "CUBE"
      ],
      "VSCURRENT": [
        "STYLVISCOURANT",
        "SV"
      ],
      "REGEN": [
        "REGEN",
        "RG"
      ],
      "REGENALL": [
        "REGNTOUT",
        "RGT"
      ],
      "UNITS": [
        "UNITES",
        "UI",
        "DDUNITS"
      ],
      "LTSCALE": [
        "ECHLTP",
        "ECT"
      ],
      "AUPREC": [
        "AUPREC"
      ],
      "SETVAR": [
        "MODIFVAR",
        "MDV"
      ],
      "CLEANSCREENON": [
        "NETECRANACTIF"
      ],
      "CLEANSCREENOFF": [
        "NETECRANINACTIF"
      ],
      "RIBBON": [
        "RUBAN"
      ],
      "RIBBONCLOSE": [
        "FERMERUBAN"
      ],
      "COLOR": [
        "COULEUR",
        "CL",
        "COUL",
        "DDCOLOR"
      ],
      "-COLOR": [
        "-COULEUR"
      ],
      "LINETYPE": [
        "TYPELIGNE",
        "TL",
        "TYPEL",
        "DDLTYPE"
      ],
      "-LINETYPE": [
        "-TYPELIGNE",
        "-TL",
        "-TYPEL"
      ],
      "-LAYER": [
        "-CALQUE",
        "-PL"
      ],
      "LWEIGHT": [
        "EPAISSLIGNE",
        "EPL",
        "EPLIGNE"
      ],
      "-LWEIGHT": [
        "-EPAISSLIGNE"
      ],
      "BOX": [
        "BOITE"
      ],
      "WEDGE": [
        "BISEAU",
        "BI"
      ],
      "PYRAMID": [
        "PYRAMIDE",
        "PYR"
      ],
      "CYLINDER": [
        "CYLINDRE",
        "CYL"
      ],
      "CONE": [
        "CONE"
      ],
      "SPHERE": [
        "SPHERE"
      ],
      "TORUS": [
        "TORE",
        "TOR"
      ],
      "REGION": [
        "REGION",
        "REG"
      ],
      "UNION": [
        "UNION",
        "UNI"
      ],
      "SUBTRACT": [
        "SOUSTRACTION",
        "SU"
      ],
      "INTERSECT": [
        "INTERSECT",
        "IR"
      ],
      "EXTRUDE": [
        "EXTRUSION",
        "ES"
      ],
      "REVOLVE": [
        "REVOLUTION",
        "REV"
      ],
      "LOFT": [
        "LISSAGE"
      ],
      "SWEEP": [
        "BALAYAGE"
      ],
      "PRESSPULL": [
        "APPTIRER"
      ],
      "SLICE": [
        "SECTION",
        "SE"
      ],
      "SECTION": [
        "COUPE",
        "COU"
      ],
      "FILLETEDGE": [
        "ARETERACCORD"
      ],
      "CHAMFEREDGE": [
        "ARETECHANFREIN"
      ],
      "SOLIDEDIT": [
        "EDITSOLIDE"
      ],
      "POINT": [
        "POINT",
        "PT"
      ],
      "DIVIDE": [
        "DIVISER",
        "DIV"
      ],
      "MEASURE": [
        "MESURER",
        "ME"
      ],
      "PTYPE": [
        "TYPEPT",
        "DDPTYPE"
      ],
      "SOLID": [
        "SOLIDE",
        "SO"
      ],
      "LEADER": [
        "LREPERE"
      ],
      "MLEADER": [
        "LIGNEDEREPMULT",
        "LIG"
      ],
      "WIPEOUT": [
        "NETTOYER"
      ]
    },
    "keywords": {
      "3DROTATE": {
        "Copy": "Copier",
        "Reference": "Référence",
        "Points": "Points"
      },
      "3DMOVE": {
        "Displacement": "Déplacement",
        "Base point": "Base",
        "Copy": "Copier",
        "Undo": "annUler",
        "eXit": "Quitter"
      },
      "XLINE": {
        "Hor": "Hor",
        "Ver": "Ver",
        "Ang": "Ang",
        "Bisect": "Bissect",
        "Offset": "Décalage",
        "Reference": "Référence",
        "Through": "Via",
        "Thru": "pAr"
      },
      "-OSNAP": {
        "ENDpoint": "EXTrémité",
        "MIDpoint": "MILieu",
        "CENter": "CENtre",
        "NODe": "NODal",
        "QUAdrant": "QUAdrant",
        "INTersection": "INTersection",
        "EXTension": "EXTEnsion",
        "INSertion": "INSertion",
        "PERpendicular": "PERpendiculaire",
        "TANgent": "TANgent",
        "NEArest": "PROche",
        "APParent": "PROJinter",
        "PARallel": "PARallèle",
        "NONe": "AUCun",
        "OFF": "INactif"
      },
      "LINE": {
        "Close": "Clore",
        "Undo": "annUler"
      },
      "3DFACE": {
        "Invisible": "Invisible"
      },
      "3DPOLY": {
        "Close": "Clore",
        "Undo": "annUler"
      },
      "PLINE": {
        "Arc": "Arc",
        "Line": "LIgne",
        "Close": "Clore",
        "Halfwidth": "Demi-larg",
        "Undo": "annUler",
        "Width": "LArgeur",
        "Angle": "Angle",
        "Center": "CEntre",
        "Direction": "DIrection",
        "Radius": "Rayon",
        "Second pt": "Second",
        "Length": "LOngueur"
      },
      "ARC": {
        "Center": "Ce"
      },
      "MOVE": {
        "Displacement": "Déplacement"
      },
      "COPY": {
        "Displacement": "Déplacement",
        "Exit": "Quitter",
        "Undo": "annUler"
      },
      "STRETCH": {
        "Displacement": "Déplacement"
      },
      "ARCSCE": {
        "Center": "Ce"
      },
      "CIRCLE": {
        "3P": "3P",
        "2P": "2P",
        "Ttr": "Ttr",
        "Diameter": "Diamètre"
      },
      "CIRCLED": {
        "3P": "3P",
        "2P": "2P",
        "Ttr": "Ttr"
      },
      "FILL": {
        "0": "0",
        "1": "1",
        "ON": "ACtif",
        "OFF": "INactif"
      },
      "ELLIPSE": {
        "Arc": "Arc",
        "Center": "Centre",
        "Centre": "cEntre",
        "Rotation": "Rotation",
        "Included angle": "Décrit",
        "Parameter": "Paramètre",
        "Angle": "Angle"
      },
      "ELLIPSEC": {
        "Arc": "Arc",
        "Center": "Centre",
        "Centre": "cEntre",
        "Rotation": "rOtation",
        "Included angle": "Décrit",
        "Parameter": "Paramètre",
        "Angle": "Angle"
      },
      "ELLIPSEARC": {
        "Arc": "Arc",
        "Center": "Centre",
        "Centre": "cEntre",
        "Rotation": "rOtation",
        "Included angle": "Décrit",
        "Parameter": "Paramètre",
        "Angle": "Angle"
      },
      "SPLINE": {
        "Method": "Méthode",
        "Knots": "Noeuds",
        "Degree": "Degré",
        "Fit": "Ajustement",
        "CV": "SC",
        "Chord": "Corde",
        "Square root": "Racine",
        "Uniform": "Uniforme",
        "start Tangency": "Tangence",
        "end Tangency": "Tangence",
        "Undo": "annUler",
        "Close": "Clore",
        "Object": "Objet"
      },
      "SPLINEDIT": {
        "Close": "Clore",
        "Open": "Ouvrir",
        "Join": "Joindre",
        "Fit data": "Lissée",
        "Data": "Données",
        "Edit vertex": "Modif-sommet",
        "convert to Polyline": "Polyligne",
        "Reverse": "Inverser",
        "R": "I",
        "Undo": "annUler",
        "eXit": "Quitter",
        "X": "Q",
        "Toggle": "Basculer",
        "Add": "Ajouter",
        "Delete": "Supprimer",
        "Move": "Déplacer",
        "Purge": "Purger",
        "Tangents": "TAngentes",
        "Elevate order": "Elever",
        "Order": "Ordre",
        "Weight": "EPaisseur",
        "Next": "suivaNt",
        "Previous": "Précédent",
        "Select point": "Sélectionner",
        "Point": "pOint",
        "System default": "Par",
        "Default": "Défaut",
        "After": "APrès",
        "Before": "AVant"
      },
      "PEDIT": {
        "Smooth surface": "Lisser",
        "Desmooth": "Retrouver",
        "Mclose": "MClore",
        "Mopen": "MOUvrir",
        "Nclose": "NClore",
        "Nopen": "NOuvrir",
        "Left": "Gauche",
        "Right": "DRoite",
        "Up": "Haut",
        "Down": "Bas",
        "Close": "Clore",
        "Open": "Ouvrir",
        "Join": "Joindre",
        "Width": "LArgeur",
        "Edit vertex": "Modif-sommet",
        "Ltype gen": "TYpeligne",
        "Reverse": "Inverser",
        "Undo": "annUler",
        "eXit": "Quitter",
        "X": "Q",
        "Multiple": "Multiple",
        "Yes": "Oui",
        "No": "Non",
        "Jointype": "Jointure",
        "Extend": "Prolonger",
        "Add": "Ajouter",
        "Both": "Deux",
        "ON": "ACtif",
        "OFF": "Inactif",
        "Next": "suivaNt",
        "Previous": "Précéd",
        "Break": "Coupure",
        "Insert": "Insér",
        "Move": "Déplacer",
        "Regen": "Régén",
        "Straighten": "Linéair",
        "Tangent": "Tangent",
        "Go": "Aller",
        "Fit": "Ajuster",
        "Spline": "sPline",
        "Spline curve": "sPline",
        "Decurve": "Redresser",
        "Defit": "réTablir"
      },
      "BOX": {
        "Center": "Centre",
        "Cube": "Cube",
        "Length": "Longueur",
        "2Point": "2Point"
      },
      "WEDGE": {
        "Center": "Centre",
        "Cube": "Cube",
        "Length": "Longueur",
        "2Point": "2Point"
      },
      "PYRAMID": {
        "Edge": "Arête",
        "Sides": "Côtés",
        "Inscribed": "Inscrit",
        "Circumscribed": "Circonscrit",
        "2Point": "2Point",
        "Axis": "Axe",
        "Top": "Supérieur"
      },
      "CYLINDER": {
        "3P": "3P",
        "2P": "2P",
        "Ttr": "Ttr",
        "Elliptical": "Elliptique",
        "Diameter": "Diamètre",
        "Center": "Centre",
        "2Point": "2Point",
        "Axis": "Axe"
      },
      "CONE": {
        "3P": "3P",
        "2P": "2P",
        "Ttr": "Ttr",
        "Elliptical": "Elliptique",
        "Diameter": "Diamètre",
        "Center": "Centre",
        "2Point": "2Point",
        "Axis": "Axe",
        "Top": "Supérieur"
      },
      "SPHERE": {
        "3P": "3P",
        "2P": "2P",
        "Ttr": "Ttr",
        "Diameter": "Diamètre"
      },
      "TORUS": {
        "3P": "3P",
        "2P": "2P",
        "Ttr": "Ttr",
        "Diameter": "Diamètre",
        "2Point": "2Point"
      },
      "MASSPROP": {
        "Yes": "Oui",
        "No": "Non"
      },
      "RECTANG": {
        "Chamfer": "Chanfrein",
        "Elevation": "Elévation",
        "Fillet": "Raccord",
        "Thickness": "Hauteur",
        "Area": "Aire",
        "Dimensions": "Cotes",
        "Rotation": "rOtation",
        "Length": "Longueur",
        "Width": "Largeur",
        "Pick": "Choisir"
      },
      "POLYGON": {
        "Edge": "Côté",
        "Inscribed": "Inscrit",
        "Circumscribed": "Circonscrit"
      },
      "HATCH": {
        "Properties": "Propriétés",
        "Select objects": "Sélectionner",
        "?": "?",
        "Solid": "Solide",
        "Undo": "annUler",
        "Pick internal point": "cHoisir"
      },
      "-HATCHEDIT": {
        "DIsassociate": "Dissocier",
        "Properties": "Propriétés",
        "CAncel": "annUler",
        "?": "?",
        "Solid": "Solide"
      },
      "INSERT": {
        "?": "?",
        "Scale": "Echelle",
        "Rotate": "rOtation"
      },
      "MINSERT": {
        "?": "?",
        "Scale": "Echelle",
        "Rotate": "rOtation"
      },
      "BLOCK": {
        "?": "?",
        "Yes": "Oui",
        "No": "Non"
      },
      "ATTDEF": {
        "Invisible": "Invisible",
        "Constant": "Constant",
        "Verify": "Vérifié",
        "Preset": "Prédéfini",
        "Lock position": "veRrouiller",
        "Justify": "Justifier",
        "Style": "Style",
        "Left": "Gauche",
        "Center": "Centre",
        "Right": "Droite",
        "Middle": "Milieu",
        "TL": "HGauche",
        "TC": "HCentre",
        "TR": "HDroite",
        "ML": "MGauche",
        "MC": "MCentre",
        "MR": "MDroite",
        "BL": "BGauche",
        "BC": "BCentre",
        "BR": "BDroite",
        "?": "?"
      },
      "ATTDISP": {
        "OFF": "INactif",
        "Normal": "Normal",
        "ON": "ACtif"
      },
      "PURGE": {
        "Blocks": "Blocs",
        "LTypes": "TYpelignes",
        "Yes": "Oui",
        "No": "Non"
      },
      "SNAP": {
        "ON": "ACtif",
        "OFF": "INactif",
        "Aspect": "Aspect"
      },
      "TEXT": {
        "Justify": "Justifier",
        "Style": "Style",
        "?": "?",
        "Left": "Gauche",
        "Center": "Centre",
        "Right": "Droite",
        "Middle": "Milieu",
        "TL": "HGauche",
        "TC": "HCentre",
        "TR": "HDroite",
        "ML": "MGauche",
        "MC": "MCentre",
        "MR": "MDroite",
        "BL": "BGauche",
        "BC": "BCentre",
        "BR": "BDroite"
      },
      "MTEXT": {
        "Height": "Hauteur",
        "Justify": "Justifier",
        "Line spacing": "Espacementlignes",
        "Rotation": "Rotation",
        "Style": "Style",
        "?": "?",
        "Width": "Largeur",
        "TL": "HG",
        "TC": "HC",
        "TR": "HD",
        "ML": "MG",
        "MC": "MC",
        "MR": "MD",
        "BL": "BG",
        "BC": "BC",
        "BR": "BD",
        "At least": "Aumoins",
        "Exactly": "Exactement"
      },
      "TEXTEDIT": {
        "Undo": "Annuler",
        "Mode": "Mode",
        "Single": "Unique",
        "Multiple": "Multiple"
      },
      "DIMLINEAR": {
        "Text": "TExte",
        "Angle": "Angle",
        "Horizontal": "Horizontale",
        "Vertical": "Verticale",
        "Rotated": "rOtation"
      },
      "DIMALIGNED": {
        "Text": "TExte",
        "Angle": "Angle"
      },
      "DIMHORIZONTAL": {
        "Text": "TExte",
        "Angle": "Angle"
      },
      "DIMVERTICAL": {
        "Text": "TExte",
        "Angle": "Angle"
      },
      "DIMROTATED": {
        "Text": "TExte",
        "Angle": "Angle"
      },
      "DIMRADIUS": {
        "Text": "TExte",
        "Angle": "Angle"
      },
      "DIMDIAMETER": {
        "Text": "TExte",
        "Angle": "Angle"
      },
      "DIMANGULAR": {
        "Text": "TExte",
        "Angle": "Angle"
      },
      "DIMBASELINE": {
        "Undo": "annUler",
        "Select": "Sélectionner"
      },
      "DIMCONTINUE": {
        "Undo": "annUler",
        "Select": "Sélectionner"
      },
      "DIMSPACE": {
        "Auto": "Auto"
      },
      "-DIMSTYLE": {
        "Save": "Sauvegrd",
        "Restore": "Restaurer",
        "STatus": "Etat",
        "Variables": "Variables",
        "Apply": "Appliquer",
        "?": "?",
        "Yes": "Oui",
        "No": "Non"
      },
      "OFFSET": {
        "Through": "Par",
        "Thru": "Pa",
        "Erase": "Effacer",
        "Layer": "Calque",
        "Yes": "Oui",
        "No": "Non",
        "Current": "Courant",
        "Source": "Source",
        "Exit": "Quitter",
        "Multiple": "Multiple",
        "Undo": "annUler"
      },
      "ROTATE": {
        "Copy": "Copier",
        "Reference": "Référence",
        "Points": "Points"
      },
      "SCALE": {
        "Copy": "Copier",
        "Reference": "Référence",
        "Points": "Points"
      },
      "MIRROR": {
        "Yes": "Oui",
        "No": "Non"
      },
      "JOIN": {
        "Yes": "Oui",
        "No": "Non",
        "cLose": "fErmer"
      },
      "ARRAY": {
        "Rectangular": "Rectangulaire",
        "PAth": "Trajectoire",
        "POlar": "Polaire"
      },
      "ARRAYRECT": {
        "ASsociative": "ASsociatif",
        "COUnt": "Nombre",
        "Spacing": "Espacement",
        "COLumns": "Colonnes",
        "Rows": "Lignes",
        "Levels": "NIveaux",
        "Total": "Total",
        "eXit": "Quitter",
        "Unit cell": "Unité",
        "Yes": "Oui",
        "No": "Non"
      },
      "ARRAYPOLAR": {
        "ASsociative": "ASsociatif",
        "Items": "Eléments",
        "Angle between": "ANgle",
        "Fill angle": "remPlir",
        "ROWs": "RAngées",
        "ROTate items": "ROtation",
        "eXit": "Quitter",
        "Yes": "Oui",
        "No": "Non"
      },
      "ARRAYPATH": {
        "ASsociative": "ASsociatif",
        "Method": "Méthode",
        "Items": "Eléments",
        "Align items": "Aligner",
        "eXit": "Quitter",
        "Divide": "Diviser",
        "Measure": "Mesurer",
        "Fill entire path": "remPlir",
        "Yes": "Oui",
        "No": "Non"
      },
      "TRIM": {
        "Undo": "annUler",
        "Fence": "TRajet",
        "Crossing": "Capture",
        "eRase": "Effacer",
        "cuTting": "Sécantes",
        "mOde": "mOde",
        "Quick": "Rapide",
        "Standard": "Standard",
        "Edge": "Arête",
        "Extend": "PRolongement",
        "No extend": "PAs de prolongement",
        "Noextend": "PAs"
      },
      "EXTEND": {
        "Undo": "annUler",
        "Fence": "TRajet",
        "Crossing": "Capture",
        "Boundary": "Limite",
        "mOde": "mOde",
        "Quick": "raPide",
        "Standard": "Standard",
        "Edge": "Arête",
        "Extend": "PRolongement",
        "No extend": "PAs de prolongement",
        "Noextend": "PAs"
      },
      "FILLET": {
        "Undo": "annUler",
        "Polyline": "Polyligne",
        "Radius": "Rayon",
        "Multiple": "Multiple",
        "Trim": "Ajuster"
      },
      "CHAMFER": {
        "Undo": "annUler",
        "Polyline": "Polyligne",
        "Distance": "DIstance",
        "Multiple": "Multiple"
      },
      "BREAK": {
        "First point": "Premier"
      },
      "DIST": {
        "Multiple": "Plusieurs",
        "Close": "Clore",
        "Length": "Longueur",
        "Undo": "annUler",
        "Total": "Total",
        "Arc": "Arc",
        "Line": "Ligne",
        "Angle": "Angle",
        "Center": "CEntre",
        "Direction": "Direction",
        "Radius": "Rayon",
        "Second pt": "Second"
      },
      "AREA": {
        "Object": "Objet",
        "Add": "Ajouter",
        "Subtract": "Soustraire",
        "Undo": "annUler",
        "Total": "Total",
        "Entity": "Entité",
        "eXit": "Quitter"
      },
      "ZOOM": {
        "All": "Tout",
        "Extents": "ETendu",
        "Previous": "Précédent",
        "Scale": "Echelle",
        "Window": "Fenêtre",
        "Object": "Objet"
      },
      "UCS": {
        "Yflip": "inverserY",
        "Xflip": "inverserX",
        "Next": "Suivant",
        "NAmed": "NOmmé",
        "OBject": "OBjet",
        "Previous": "Précédent",
        "View": "Vue",
        "World": "GÉnéral",
        "X": "X",
        "Y": "Y",
        "Z": "Z",
        "ZAxis": "axEZ",
        "Object": "Objet",
        "Restore": "Restaurer",
        "Save": "SAuver",
        "Delete": "Supprimer",
        "?": "?",
        "Yes": "Oui",
        "No": "Non",
        "Origin": "Origine",
        "Face": "Face",
        "3point": "3points",
        "Entity": "ENtité",
        "Move": "Déplacer",
        "orthoGraphic": "orthoGraphique",
        "New": "Nouveau",
        "Top": "Haut",
        "Bottom": "Bas",
        "Front": "Avant",
        "BAck": "ARrière",
        "Left": "GAuche",
        "Right": "Droite",
        "Zdepth": "profondeurZ"
      },
      "UNDO": {
        "BEgin": "Début",
        "End": "Fin",
        "Mark": "Marque",
        "Back": "Retour",
        "Group": "Groupe",
        "Yes": "Oui",
        "No": "Non",
        "Auto": "Auto",
        "Control": "Contrôle",
        "All": "Tout",
        "None": "Aucun",
        "One": "Un",
        "Combine": "aSsocier",
        "Layer": "Calque",
        "ON": "Actif",
        "OFF": "Inactif"
      },
      "MREDO": {
        "All": "Tout",
        "Last": "Dernier"
      },
      "UCSICON": {
        "ON": "ACtif",
        "OFF": "INactif",
        "Noorigin": "Nonorigine",
        "ORigin": "Origine"
      },
      "PLAN": {
        "Current ucs": "Courant",
        "Ucs": "SCU",
        "World": "Général",
        "?": "?"
      },
      "VPOINT": {
        "Rotate": "rOtation"
      },
      "VIEW": {
        "?": "?",
        "Delete": "SUpprimer",
        "Orthographic": "orthoGonal",
        "Restore": "Rappel",
        "Save": "SAuver",
        "sEttings": "Paramètres",
        "Window": "Fenêtre",
        "Categorize": "Classer",
        "lAyer": "éTat",
        "Ucs": "Scu",
        "Top": "Haut",
        "Bottom": "Bas",
        "Front": "AVant",
        "BAck": "ARrière",
        "Left": "GAuche",
        "Right": "Droite",
        "SWiso": "isoSO",
        "SEiso": "isoSE",
        "NEiso": "isoNE",
        "NWiso": "isoNO",
        "Yes": "Oui",
        "No": "Non"
      },
      "NAVVCUBE": {
        "ON": "Actif",
        "OFF": "Inactif"
      },
      "VSCURRENT": {
        "2dwireframe": "filaire2d",
        "Hidden": "Masqué",
        "Conceptual": "Conceptuel",
        "3DHIDDEN": "MASQUÉ3D"
      },
      "SETVAR": {
        "?": "?",
        "ON": "ACtif",
        "OFF": "INactif",
        "True": "Vrai",
        "False": "Faux",
        "Yes": "Oui",
        "No": "Non"
      },
      "CHPROP": {
        "Color": "COuleur",
        "LAyer": "CAlque",
        "LType": "Tligne",
        "ltScale": "EChltl",
        "LWeight": "EPaisseurl",
        "Thickness": "Hauteur",
        "Truecolor": "coUleursvraies",
        "BYLAYER": "DUCalque",
        "RED": "Rouge",
        "YELLOW": "Jaune",
        "GREEN": "Vert",
        "CYAN": "Cyan",
        "BLUE": "Bleu",
        "MAGENTA": "Magenta",
        "WHITE": "blAnc",
        "BYBLOCK": "DUBloc",
        "?": "?"
      },
      "COLOR": {
        "Truecolor": "coUleursvraies",
        "BYLAYER": "DUCalque",
        "RED": "Rouge",
        "YELLOW": "Jaune",
        "GREEN": "Vert",
        "CYAN": "Cyan",
        "BLUE": "Bleu",
        "MAGENTA": "Magenta",
        "WHITE": "blAnc",
        "BYBLOCK": "DUBloc"
      },
      "LINETYPE": {
        "?": "?",
        "Load": "CHarger",
        "Set": "Actuel",
        "Yes": "Oui",
        "No": "Non",
        "BYLAYER": "DUCalque",
        "BYLayer": "DUCalque"
      },
      "LWEIGHT": {
        "?": "?",
        "BYLAYER": "DUCalque"
      },
      "-LAYER": {
        "?": "?",
        "Make": "Etablir",
        "Set": "CHoisir",
        "New": "Nouv",
        "Rename": "Renommer",
        "ON": "ACtif",
        "OFF": "INactif",
        "Color": "COuleur",
        "Ltype": "TLigne",
        "LWeight": "EPaisseurl",
        "LOck": "Verrouiller",
        "Unlock": "Déverrouiller",
        "DELete": "Supprimer",
        "Truecolor": "coUleursvraies",
        "RED": "Rouge",
        "YELLOW": "Jaune",
        "GREEN": "Vert",
        "CYAN": "Cyan",
        "BLUE": "Bleu",
        "MAGENTA": "Magenta",
        "WHITE": "blAnc",
        "Yes": "Oui",
        "No": "Non"
      },
      "EXTRUDE": {
        "MOde": "MOde",
        "SOlid": "SOlide",
        "SUrface": "SUrface",
        "Direction": "Direction",
        "Path": "Chemin",
        "Taper": "Extrusion",
        "Expression": "exPression",
        "Yes": "Oui",
        "No": "Non"
      },
      "REVOLVE": {
        "MOde": "MOde",
        "SOlid": "SOlide",
        "SUrface": "SUrface",
        "Object": "Objet",
        "X": "X",
        "Y": "Y",
        "Z": "Z",
        "STart": "DEpart",
        "Reverse": "Inverser",
        "EXpression": "EXpression",
        "Yes": "Oui",
        "No": "Non"
      },
      "SWEEP": {
        "MOde": "MOde",
        "SOlid": "SOlide",
        "SUrface": "SUrface",
        "Alignment": "Alignement",
        "Base": "Base",
        "Scale": "Echelle",
        "Twist": "baSculement",
        "Yes": "Oui",
        "No": "Non",
        "Reference": "Référence",
        "Expression": "Expression",
        "Bank": "Inclinaison",
        "EXpression": "EXpression"
      },
      "LOFT": {
        "POint": "POint",
        "Join": "Joindre",
        "MOde": "MOde",
        "SOlid": "SOlide",
        "SUrface": "SUrface",
        "Guides": "Guidages",
        "Path": "Chemin",
        "Cross": "cOUpes",
        "Settings": "paramèTres",
        "COntinuity": "COntinuité",
        "Bulge": "Magnitude",
        "G0": "G0",
        "G1": "G1"
      },
      "PRESSPULL": {
        "Multiple": "Multiple"
      },
      "SLICE": {
        "Object": "Objet",
        "Surface": "Surface",
        "Zaxis": "axeZ",
        "View": "Vue",
        "XY": "XY",
        "YZ": "YZ",
        "ZX": "ZX",
        "3points": "3points",
        "Both": "Deux"
      },
      "SECTION": {
        "Object": "Objet",
        "Zaxis": "axeZ",
        "View": "Vue",
        "XY": "XY",
        "YZ": "YZ",
        "ZX": "ZX",
        "3points": "3points"
      },
      "FILLETEDGE": {
        "Chain": "Chaîne",
        "Loop": "Boucle",
        "Radius": "Rayon",
        "Edge": "Arête",
        "Expression": "Expression",
        "Accept": "Accepter",
        "Next": "Suivant",
        "eXit": "Quitter"
      },
      "CHAMFEREDGE": {
        "Loop": "Boucle",
        "Distance": "Distance",
        "Edge": "Arête",
        "Expression": "Expression",
        "Accept": "Accepter",
        "Next": "Suivant"
      },
      "SOLIDEDIT": {
        "Face": "Face",
        "Edge": "Arête",
        "Body": "Corps",
        "Undo": "annUler",
        "eXit": "Quitter",
        "Extrude": "eXtruder",
        "Move": "déPlacer",
        "Rotate": "rOtation",
        "Offset": "Décalage",
        "Taper": "eFfiler",
        "Delete": "Supprimer",
        "Copy": "Copier",
        "coLor": "couLeur",
        "mAterial": "mAtériau",
        "Remove": "Supprimer",
        "Add": "Ajouter",
        "ALL": "TOUT",
        "Crossing": "Capture",
        "Fence": "TRajet",
        "CPolygon": "CPolygone",
        "Path": "Chemin",
        "Axis": "Objet",
        "View": "Vue",
        "Xaxis": "axeX",
        "Yaxis": "axeY",
        "Zaxis": "axeZ",
        "2points": "2points",
        "Reference": "Référence"
      },
      "DIVIDE": {
        "Block": "Bloc",
        "Yes": "Oui",
        "No": "Non"
      },
      "MEASURE": {
        "Block": "Bloc",
        "Yes": "Oui",
        "No": "Non"
      },
      "LEADER": {
        "Annotation": "Annotation",
        "Format": "Format",
        "Undo": "annUler",
        "Spline": "SPline",
        "STraight": "Droite",
        "Arrow": "Flèche",
        "None": "Aucun(e)",
        "Exit": "Quitter",
        "Copy": "Copier",
        "Mtext": "textMult"
      },
      "MLEADER": {
        "Text": "Texte",
        "Landing": "Ligne",
        "Content": "Contenu",
        "Options": "Options",
        "arrowHead": "Pointe",
        "Mtext": "textMult",
        "End": "Fin",
        "Leader": "Type",
        "lAnding": "Ligne",
        "Maxpoints": "Nombre",
        "First": "Premier",
        "Second": "Second",
        "eXit": "Options",
        "Straight": "Rectiligne",
        "sPline": "Spline",
        "None": "Aucun",
        "Yes": "Oui",
        "No": "Non",
        "Block": "Bloc"
      },
      "WIPEOUT": {
        "Frames": "Cadres",
        "Polyline": "Polyligne",
        "Undo": "Annuler",
        "Close": "Fermer",
        "ON": "ACtif",
        "OFF": "INactif",
        "Display": "Afficher",
        "Yes": "Oui",
        "No": "Non"
      }
    },
    "promptKeywords": {
      "mleaderTextCornerOr": {
        "Text": "Texte",
        "arrowHead": "Pointe",
        "Landing": "Ligne",
        "Options": "Options"
      },
      "mleaderTextCornerOrTyped": {
        "arrowHead": "Pointe",
        "Landing": "Ligne",
        "Options": "Options"
      },
      "mleaderBlockInsertionOr": {
        "arrowHead": "Pointe",
        "Landing": "Ligne",
        "Options": "Options"
      },
      "mleaderOption": {
        "Content": "Contenu"
      },
      "mleaderContentType": {
        "Mtext": "Textmult",
        "None": "Aucun"
      },
      "loftOption": {
        "MOde": "MOde"
      },
      "extrudePathOr": {
        "Taper": "Angle"
      },
      "loftGuideProfiles": {
        "Join": "Joindre"
      },
      "selectObjectsOrPickInternalPoint": {
        "Pick internal point": "cHoisir",
        "Undo": "annUler"
      },
      "pickInternalPointOr": {
        "Select objects": "Sélectionner",
        "Undo": "annUler"
      },
      "peditMeshOption": {
        "eXit": "Quitter",
        "X": "Q",
        "Undo": "annUler"
      },
      "peditMeshVertexOption": {
        "Regen": "Régén",
        "Previous": "Précédent",
        "Move": "DEplacer",
        "eXit": "Quitter"
      },
      "selectObjects": {
        "Window": "Fenêtre",
        "Last": "Dernier",
        "Crossing": "Capture",
        "BOX": "BOîte",
        "ALL": "TOUT",
        "Fence": "TRajet",
        "WPolygon": "SPolygone",
        "CPolygon": "CPolygone",
        "Add": "Ajouter",
        "Remove": "Supprimer",
        "Previous": "Précédent",
        "Undo": "annUler",
        "AUto": "AUto",
        "SIngle": "UNique",
        "SUbobject": "SOus-objet",
        "Object": "Objet"
      },
      "specifyNextFencePointOr": {
        "Undo": "annUler"
      },
      "viewOrthographic": {
        "Top": "Haut",
        "Left": "Gauche",
        "Right": "Droite"
      },
      "ucsNewUcs": {
        "ZAxis": "axEZ"
      },
      "ucsOrthographic": {
        "Top": "Haut",
        "Front": "Avant",
        "BAck": "ARrière",
        "Left": "Gauche",
        "Right": "Droite",
        "Bottom": "Bas"
      },
      "specifyNextPointOrClose": {
        "Undo": "annUler"
      },
      "specifyEndpointOfLineOr": {
        "Undo": "annUler"
      },
      "select2dPolylineOr": {
        "Radius": "Rayon"
      },
      "selectSecondObjectOrApplyCornerOr": {
        "Radius": "Rayon"
      },
      "specifyEndpointOfArcOr": {
        "Close": "CLore",
        "Arc": "ARc",
        "Undo": "annUler",
        "Length": "Longueur"
      },
      "plineNextPointOr": {
        "Line": "LIgne"
      },
      "specifyFirstCornerPointOr": {
        "Width": "LArgeur"
      },
      "specifyAxisEndpointOfEllipticalArcOr": {
        "Centre": "cEntre"
      },
      "splineditOptionClosed": {
        "convert to Polyline": "Polyligne",
        "Edit vertex": "Modif-sommet",
        "Reverse": "Inverser",
        "eXit": "Quitter",
        "Open": "Ouvrir"
      },
      "peditOption": {
        "eXit": "Quitter"
      },
      "peditMultipleOption": {
        "eXit": "Quitter",
        "Width": "LArgeur"
      },
      "peditOption3d": {
        "Join": "Joindre",
        "eXit": "Quitter"
      },
      "peditWalkOption": {
        "eXit": "Quitter"
      },
      "enterFitDataOption": {
        "Add": "Ajouter",
        "Open": "Ouvrir",
        "Move": "Déplacer",
        "X": "Q",
        "Delete": "Supprimer",
        "Tangents": "TAngentes"
      },
      "enterVertexEditingOption": {
        "X": "X",
        "Width": "LArgeur"
      },
      "specifyNewLocationOr": {
        "eXit": "Quitter",
        "X": "Q"
      },
      "enterNewWeightOr": {
        "eXit": "Quitter",
        "X": "Q"
      },
      "selectSplineFitPolyline": {
        "Undo": "annUler"
      },
      "selectOpenCurvesToJoinToSource": {
        "Undo": "annUler"
      },
      "selectObjectsOr": {
        "mOde": "mOde"
      },
      "selectEdgesOr": {
        "mOde": "mOde"
      },
      "selectFacesOr": {
        "Undo": "annUler"
      },
      "removeFacesOr": {
        "Undo": "annUler"
      },
      "leaderFormatOption": {
        "None": "Aucun(e)"
      }
    },
    "prompts": {
      "specifyAngleStartPointOrAngle": "Spécifiez un angle point de départ ou tapez un angle",
      "pickRotationAxis": "Choisissez un axe de rotation",
      "specifyMovePointOr": "Spécifiez le point de déplacement ou",
      "ucsFaceFlipAccept": "accepter",
      "ucsFaceAccept": "accepter",
      "ucsFaceFlip": "Entrez une option",
      "pickInternalPointOr": "Choisir un point interne ou",
      "selectObjectsOrPickInternalPoint": "Sélectionnez des objets ou",
      "enterMeshSizeM": "Entrez la taille du maillage dans la direction M",
      "enterMeshSizeN": "Entrez la taille du maillage dans la direction N",
      "specifyMeshVertex": [
        "Spécifiez l'emplacement du sommet (",
        [
          "m"
        ],
        ", ",
        [
          "n"
        ],
        ")"
      ],
      "peditMeshOption": "Entrez une option",
      "peditMeshVertexOption": "Entrez une option",
      "leftShort": "G",
      "rightShort": "DR",
      "upShort": "H",
      "downShort": "B",
      "length": "Longueur",
      "width": "Largeur",
      "angle": "Angle",
      "trackingOffset": "Offset",
      "center": "Centre",
      "radius": "Rayon",
      "diameter": "Diamètre",
      "height": "Hauteur",
      "firstPoint": "Premier point",
      "secondPoint": "Deuxième point",
      "thirdPoint": "Troisième point",
      "startPoint": "Point de départ",
      "centerPoint": "Centre",
      "endPoint": "Extrémité",
      "axisEndpoint": "Extrémité de l'axe",
      "otherAxisEndpoint": "Deuxième extrémité de l'axe",
      "endpointOfAxis": "Extrémité de l'axe",
      "distanceToOtherAxis": "Distance avec l'autre axe",
      "rotationAroundMajorAxis": "Rotation autour du grand axe",
      "startAngle": "Angle de départ",
      "endAngle": "Angle de fin",
      "startParameter": "Paramètre de départ",
      "endParameter": "Paramètre de fin",
      "includedAngle": "Angle décrit",
      "splineStartTangent": "Spécifiez la tangente de départ",
      "splineEndTangent": "Spécifiez la tangente de fin",
      "splineDegree": "Indiquez le degré de la spline",
      "firstCorner": "Premier coin",
      "otherCorner": "Autre coin",
      "rectangleElevation": "Spécifiez l'élévation des rectangles",
      "rectangleThickness": "Spécifiez la hauteur des rectangles",
      "rectangleFirstChamfer": "Spécifiez l'écart du premier chanfrein des rectangles",
      "rectangleSecondChamfer": "Spécifiez l'écart du deuxième chanfrein des rectangles",
      "rectangleFillet": "Spécifiez le rayon du raccord des rectangles",
      "rectangleLineWidth": "Spécifiez la largeur de ligne des rectangles",
      "rectangleArea": "Entrez l'aire du rectangle en unités courantes",
      "rectangleAreaBasis": "Calculez les cotes du rectangle en fonction de la",
      "rectangleLength": "Entrez la longueur du rectangle",
      "rectangleWidth": "Entrez la largeur du rectangle",
      "rectangleDimensionLength": "Spécifiez la longueur des rectangles",
      "rectangleDimensionWidth": "Spécifiez la largeur des rectangles",
      "rectangleRotation": "Spécifiez l'angle de rotation ou",
      "numberOfSides": "Nombre de côtés",
      "patternName": "Entrez un nom de motif",
      "patternScale": "Spécifiez l'échelle du motif",
      "patternAngle": "Spécifiez l'angle du motif",
      "patternScaleVaries": "Spécifiez l'échelle du motif",
      "patternAngleVaries": "Spécifiez un angle pour le motif",
      "selectHatchObjects": "Sélectionnez les objets de hachures",
      "enterHatchOption": "Entrez l'option de hachures",
      "enterHatchOptionSet": "Entrez l'option de hachures",
      "hatchOptionSetDefault": "Propriétés",
      "hatchPatternVaries": "varie",
      "hatchValueVaries": "varie",
      "blockName": "Entrez le nom du bloc ou",
      "blockExists": [
        "Le bloc \"",
        [
          "name"
        ],
        "\" existe déjà. Voulez-vous le redéfinir?"
      ],
      "redefineIt": "Voulez-vous le redéfinir ?",
      "blocksToList": "Entrez le(s) bloc(s) à répertorier",
      "purgeType": "Entrez le type des objets non utilisés à purger",
      "purgeNames": "Entrez le(s) nom(s) à purger",
      "purgeVerify": "Vérifier chaque nom à purger?",
      "massPropWriteFile": "Ecrire analyse dans un fichier ?",
      "purgeBlock": [
        "Purger bloc \"",
        [
          "name"
        ],
        "\"?"
      ],
      "purgeLinetype": [
        "Purger type de ligne \"",
        [
          "name"
        ],
        "\"?"
      ],
      "insertionBasePoint": "Spécifiez le point de base pour l'insertion",
      "insertionPoint": "Spécifiez le point d'insertion ou",
      "specifyInsertionPoint": "Spécifiez un point d'insertion",
      "insertScale": "Spécifiez le facteur d'échelle des axes XYZ",
      "insertRotation": "Spécifiez l'angle de rotation",
      "insertXScale": "Entrez le facteur d'échelle en  X, spécifiez le coin opposé ou [Coin/XYZ]",
      "insertYScale": "Entrez le facteur d'échelle en Y",
      "minsertRows": "Entrez le nombre de rangées (---)",
      "minsertColumns": "Entrez le nombre de colonnes (|||)",
      "minsertRowDistance": "Entrez la distance entre les rangées ou spécifiez la cellule d'unité (---)",
      "minsertOppositeCorner": "Spécifiez le coin opposé",
      "minsertColumnDistance": "Spécifiez la distance entre les colonnes (|||)",
      "attributeTag": "Entrez le nom de l'étiquette d'attribut",
      "attributePrompt": "Entrez le message d'invite de l'attribut",
      "attributeDefault": "Entrez la valeur d'attribut par défaut",
      "attributeValue": "Entrez la valeur d'attribut",
      "attributeValuePrompt": [
        [
          "prompt"
        ]
      ],
      "attdefModes": "Entrez une option à modifier",
      "attdefDone": "terminé",
      "definitionTag": "Etiquette",
      "definitionPrompt": "Message",
      "definitionDefault": "Par défaut",
      "textStartPoint": "Spécifiez le point de départ du texte",
      "textHeight": "Spécifiez la hauteur",
      "textRotation": "Spécifiez l'angle de rotation du texte",
      "text": "Texte",
      "justify": "Justifier",
      "styleName": "Nom du style",
      "mtextFirstCorner": "Spécifiez le premier coin",
      "mtextOppositeCorner": "Spécifiez le coin opposé",
      "mtextRotation": "Spécifiez l'angle de rotation",
      "mtextWidth": "Spécifiez la largeur",
      "mtextLineSpacing": "Entrez un facteur ou une distance pour l'espacement des lignes.",
      "mtextLine": "TextMult",
      "firstExtensionOrigin": "Spécifiez le premier point d'origine de la ligne d'attache ou <sélectionnez un objet>",
      "secondExtensionOrigin": "Indiquez le second point d'origine de la ligne d'attache",
      "alignedSecondExtensionOrigin": "Indiquez un second point d'origine de la ligne d'attache",
      "dimensionLineLocation": "Indiquez la position de la ligne de cote",
      "dimensionLineAngle": "Indiquez un angle de la ligne de cote",
      "dimensionText": "Entrez le texte de cote",
      "dimensionTextAngle": "Indiquez un angle du texte de cote",
      "angleVertex": "Indiquez le sommet de l'angle",
      "firstAngleEndpoint": "Indiquez la première extrémité de l'angle",
      "secondAngleEndpoint": "Indiquez la seconde extrémité de l'angle",
      "circleSecondAngleEndpoint": "Indiquez la seconde extrémité de l'angle",
      "dimensionArcLocation": "Indiquez la position de la dimension de l'arc de cote",
      "dimensionSpacing": "Entrez une valeur",
      "offsetDistance": "Distance de décalage",
      "basePoint": "Point de base",
      "fromOffset": "<Décalage>",
      "pointFilterOf": "de",
      "pointFilterNeed": [
        "(",
        [
          "axes"
        ],
        " nécessaire)"
      ],
      "distance": "Distance",
      "rotationAngle": "Angle de rotation",
      "referenceAngle": "Angle de référence",
      "newAngle": "Nouvel angle",
      "scaleFactor": "Facteur d'échelle",
      "referenceLength": "Longueur de référence",
      "newLength": "Nouvelle longueur",
      "mirrorFirstPoint": "Premier point de la ligne de symétrie",
      "mirrorSecondPoint": "Second point de la ligne de symétrie",
      "columns": "Colonnes",
      "rows": "Rangées",
      "columnSpacing": "Espacement des colonnes",
      "rowSpacing": "Espacement des rangées",
      "levels": "Niveaux",
      "levelSpacing": "Espacement des niveaux",
      "items": "Eléments",
      "fillAngle": "Angle à remplir",
      "spacing": "Espacement des lignes",
      "filletRadius": "Rayon du raccord",
      "firstDistance": "Première distance",
      "secondDistance": "Seconde distance",
      "clipboardBasePoint": "Spécifiez le point de base",
      "lengthen": "Modifier la longueur",
      "move": "Déplacer",
      "bulge": "Renflement",
      "ucsOrigin": "Spécifiez l'origine du SCU ou",
      "ucsXAxisPoint": "Spécifiez un point sur l'axe X ou",
      "ucsXYPlanePoint": "Spécifiez un point sur le plan XY ou",
      "ucsRotationX": "Spécifiez l'angle de rotation autour de l'axe X",
      "ucsRotationY": "Spécifiez l'angle de rotation autour de l'axe Y",
      "ucsRotationZ": "Spécifiez l'angle de rotation autour de l'axe Z",
      "ucsZAxisOrigin": "Spécifiez le nouveau point d'origine ou",
      "ucsZAxisPoint": "Spécifiez un point dans la zone positive de l'axe Z",
      "ucsRestoreName": "Entrez le nom du SCU à restaurer ou",
      "ucsSaveName": "Entrez le nom du SCU courant à enregistrer ou",
      "ucsDeleteNames": "Entrez le(s) nom(s) de SCU à effacer",
      "ucsListNames": "Entrez le(s) nom(s) de SCU à répertorier",
      "ucsAccept": "accepter",
      "ucsNone": "aucun",
      "ucsReplace": [
        "Le SCU \"",
        [
          "name"
        ],
        "\" existe déjà. Redéfinissez-le?"
      ],
      "ucsAlignObject": "Sélectionnez un objet correspondant au SCU",
      "ucsNewUcs": "Spécifiez l'origine du nouveau SCU ou",
      "ucsNewOrigin": "Spécifiez la nouvelle origine",
      "ucsMoveOrigin": "Spécifiez une nouvelle origine ou",
      "ucsZdepth": "Spécifiez profondeurZ",
      "ucsOrthographic": "Entrez une option",
      "ucs3XAxisPoint": "Spécifiez un point dans la zone positive de l'axe X",
      "ucs3XYPlanePoint": "Spécifiez un point dans la zone positive de l'axe Y du plan XY SCU",
      "ucsTop": "Haut",
      "ucsBottom": "Bas",
      "ucsFront": "Avant",
      "ucsBack": "Arrière",
      "ucsLeft": "Gauche",
      "ucsRight": "Droite",
      "ucsSelectFace": "Sélectionnez la face de solide, d'une surface ou d'un maillage",
      "undoCount": "Entrez le nombre d'opérations à annuler ou",
      "undoEverything": "Cela annulera tout. OK?",
      "mredoCount": "Entrez le nombre d'actions ou",
      "undoYes": "O",
      "undoControl": "Entrez une option de contrôle ANNULER",
      "undoCombine": "Associer des opérations de panoramique et de zoom?",
      "undoLayer": "Combiner les opérations de boîte de dialogue de calques?",
      "undoAuto": "Entrez un mode Auto ANNULER",
      "undoOn": "Actif",
      "undoOff": "Inactif",
      "panBasePoint": "Spécifiez le point de base ou déplacement",
      "planUcsName": "Entrez le nom du SCU ou",
      "planCurrent": "Courant",
      "zoomCornerOr": "Spécifiez le coin d'une fenêtre, entrez un facteur d'échelle (nX ou nXP) ou",
      "zoomScaleFactor": "Entrez un facteur d'échelle (nX ou nXP)",
      "viewOption": "Entrez une option",
      "viewOrthographic": "Entrez une option",
      "viewListNames": "Entrez le nom de la vue à répertorier",
      "viewDeleteNames": "Entrez le(s) nom(s) de vue à supprimer",
      "viewRestoreName": "Entrez le nom de la vue à restaurer",
      "viewSaveName": "Entrez le nom de la vue à enregistrer",
      "viewReplace": [
        "La vue \"",
        [
          "name"
        ],
        "\" existe déjà.  Voulez-vous la remplacer?"
      ],
      "elevDefaultElevation": "Spécifiez la nouvelle élévation par défaut",
      "elevDefaultThickness": "Spécifiez la nouvelle hauteur par défaut",
      "ltscaleFactor": "Entrez le nouveau facteur d'échelle du type de ligne",
      "enterNewValueFor": [
        "Entrez une nouvelle valeur pour ",
        [
          "name"
        ]
      ],
      "enterNewValueForOrNone": [
        "Entrez une nouvelle valeur pour ",
        [
          "name"
        ],
        ", ou . pour aucune"
      ],
      "enterVariableName": "Entrez le nom de la variable ou",
      "enterVariablesToList": "Entrez les variables à répertorier",
      "pressEnterToContinue": "Appuyez sur ENTREE pour continuer",
      "osnapModes": "Entrez la liste des modes d'accrochage aux objets",
      "snapSpacingOr": "Spécifiez l'espacement de l'accrochage ou",
      "snapAspect": "A",
      "snapHorizontalSpacing": "Spécifiez l'espacement horizontal",
      "snapVerticalSpacing": "Spécifiez l'espacement vertical",
      "defaultObjectColor": "Entrez la couleur par défaut de l'objet",
      "trueColor": "Rouge,Vert,Bleu",
      "linetypeName": "Spécifiez le nom du type de ligne ou",
      "linetypeListNames": "Entrez les noms de types de ligne à répertorier",
      "linetypeFileToList": "Entrez le nom du fichier type de ligne à répertorier",
      "linetypesToLoad": "Entrez les types de ligne à charger",
      "layerNamesToList": "Entrez le(s) nom(s) de calque à répertorier",
      "layerToMake": "Entrez le nom du nouveau calque (il devient le calque courant)",
      "layerToSet": "Entrez le nom du calque à rendre courant ou",
      "layerSelectObject": "sélectionnez un objet",
      "newLayerNames": "Entrez la liste des noms des nouveaux calques",
      "renamedLayerName": "Entrez un nouveau nom calque",
      "oldLayerName": "Entrez l'ancien nom calque",
      "layersToTurnOn": "Entrez la liste des noms de calque à activer: .",
      "layersToTurnOff": "Entrer la liste des noms de calque de désactiver ou",
      "layersToLock": "Entrer la liste des noms de calque de verrouiller ou",
      "layersToUnlock": "Entrer la liste des noms de calque de déverrouiller ou",
      "layerSelectObjects": "sélectionnez des objets",
      "currentLayerOff": [
        "Voulez-vous réellement désactiver \"",
        [
          "name"
        ],
        "\" (le calque COURANT)?"
      ],
      "layerColor": "Nouvelle couleur",
      "layersForColor": [
        "Entrez la liste de noms des calques pour la couleur ",
        [
          "color"
        ]
      ],
      "layerLinetype": "Entrez le nom du type de ligne chargé ou",
      "layersForLinetype": [
        "Entrez la liste des noms des calques pour le type de ligne \"",
        [
          "name"
        ],
        "\""
      ],
      "layerLineweight": "Entrez l'épaisseur de ligne (0.0mm - 2.11mm)",
      "layersForLineweight": [
        "Entrez la liste des noms de calques pour l'épaisseur de ligne: ",
        [
          "value"
        ],
        "mm"
      ],
      "layersToDelete": "Entrez les calques à supprimer",
      "currentLayerOffNo": "N",
      "linetypeFileToSearch": "Entrez le nom du fichier type de ligne à rechercher",
      "reloadLinetype": [
        "Le type de ligne \"",
        [
          "name"
        ],
        "\" est déjà chargé. Rechargez-le?"
      ],
      "defaultLineweight": "Entrez l'épaisseur de ligne par défaut pour les nouveaux objets ou",
      "idPoint": "Spécifiez un point",
      "distSecondPointOr": "Spécifiez le second point ou",
      "specifyLengthOfLine": "Spécifiez la longueur de la ligne",
      "polylineStartingWidth": "Spécifiez la largeur de départ",
      "polylineEndingWidth": "Spécifier la largeur de fin",
      "polylineStartingHalfWidth": "Spécifiez la demi-largeur de départ",
      "polylineEndingHalfWidth": "Spécifiez la demi-largeur de fin",
      "fillMode": "Entrez le mode",
      "matchpropSource": "Sélectionnez l'objet source",
      "matchpropDestination": "Sélectionnez le ou les objets de destination",
      "propertyToChange": "Entrez la propriété à modifier",
      "newColor": "Nouvelle couleur",
      "newLayerName": "Entrez un nouveau nom du calque",
      "newLinetypeName": "Entrez un nouveau nom de type de ligne",
      "newLineweight": "Entrez une nouvelle épaisseur de ligne",
      "newThickness": "Spécifiez une nouvelle hauteur",
      "newLinetypeScale": "Spécifiez une nouvelle échelle du type de ligne",
      "viewPoint": "Indiquez un point de vue",
      "specifyViewPointOr": "Indiquez un point de vue ou",
      "attributeVisibilitySetting": "Entrez les paramètres de visibilité des attributs",
      "selectAnnotationObjectOr": "Sélectionnez un objet d'annotation ou",
      "selectBlockReference": "Sélectionnez une référence de bloc",
      "selectABlock": "Sélectionnez un bloc",
      "textEditModeOption": "Entrez une option du mode d'édition de texte",
      "viewAngleInPlane": "Entrez l'angle avec l'axe X dans le plan XY",
      "viewAngleFromPlane": "Entrez l'angle avec le plan XY",
      "boxFirstCornerOr": "Spécifiez le premier coin ou",
      "boxOtherCornerOr": "Spécifiez un autre coin ou",
      "boxCenter": "Spécifiez le centre",
      "boxCornerOr": "Spécifiez le coin ou",
      "boxLength": "Spécifiez la longueur",
      "boxWidth": "Spécifiez la largeur",
      "boxHeightOr": "Spécifiez la hauteur ou",
      "boxHeightNoDefaultOr": "Spécifiez la hauteur ou",
      "pyramidCenterOr": "Spécifiez le point central de la base ou",
      "specifyBaseRadiusOr": "Spécifiez le rayon de base ou",
      "pyramidInscribedRadiusOr": "Spécifiez le rayon de base ou",
      "specifyBaseRadiusNoDefaultOr": "Spécifiez le rayon de base ou",
      "pyramidBaseRadiusOr": "Spécifiez le rayon de base ou",
      "solidHeightTopOr": "Spécifiez la hauteur ou",
      "solidHeightOr": "Spécifiez la hauteur ou",
      "specifyAxisEndpoint": "Spécifiez l'extrémité de l'axe",
      "specifyTopRadius": "Spécifiez le rayon supérieur",
      "sphereCenterOr": "Spécifiez le point central ou",
      "specifyRadiusOr": "Spécifiez le rayon ou",
      "specifyRadiusNoDefaultOr": "Spécifiez le rayon ou",
      "torusDiameter": "Spécifiez le diamètre du tore",
      "tubeRadiusOr": "Spécifiez le rayon du tube ou",
      "tubeRadiusNoDefaultOr": "Spécifiez le rayon du tube ou",
      "tubeDiameter": "Spécifiez le diamètre du tube",
      "roundBaseCenterOr": "Spécifiez le point central de la base ou",
      "specifyDiameter": "Spécifiez le diamètre",
      "specifyThirdPoint": "Spécifiez un troisième point",
      "firstEndOfDiameter": "Spécifiez la première extrémité du diamètre",
      "secondEndOfDiameter": "Spécifiez la seconde extrémité du diamètre",
      "firstTangentPoint": "Spécifiez un point de l'objet pour la première tangente",
      "secondTangentPoint": "Spécifiez un point de l'objet pour la deuxième tangente",
      "firstAxisEndpointOr": "Spécifiez l'extrémité du premier axe ou",
      "otherFirstAxisEndpoint": "Spécifiez la deuxième extrémité du premier axe",
      "secondAxisEndpoint": "Spécifiez l'extrémité du second axe",
      "specifyCenterPoint": "Spécifiez le centre",
      "distanceToFirstAxis": "Spécifiez la distance au premier axe",
      "specifyFirstPoint": "Spécifiez le premier point",
      "specifyNextPointOr": "Spécifiez le point suivant ou",
      "specifyNextPointOrClose": "Spécifiez le point suivant ou",
      "plineNextPointOr": "Spécifiez le point suivant ou",
      "specifyNextPointOrTotal": "Spécifiez le point suivant ou",
      "lengthOfLine": "Longueur de la ligne",
      "specifyStartPoint": "Spécifiez le point de départ",
      "specifyStartPointOfPolyline": "Spécifiez le point de départ de la polyligne",
      "specifyEndpointOfArcOr": "Spécifiez l'extrémité de l'arc (maintenez la touche Ctrl enfoncée pour changer de direction) ou",
      "specifyCenterPointForCircleOr": "Spécifiez le centre du cercle ou",
      "specifyRadiusOfCircleOr": "Spécifiez le rayon du cercle ou",
      "specifyRadiusOfCircle": "Spécifiez le rayon du cercle",
      "specifyRadiusOfCircleTtr": "Spécifiez le rayon du cercle",
      "enterNumberOfSides": "Entrez le nombre de côtés",
      "specifyCenterOfPolygonOr": "Spécifiez le centre du polygone ou",
      "enterAnOption": "Entrez une option",
      "textJustifyOption": "Entrez une option",
      "ucsiconOption": "Entrez une option",
      "navvcubeOption": "Entrez une option",
      "vscurrentOption": "Entrez une option",
      "vscurrent2dWireframe": "filaire2d",
      "vscurrentHidden": "Masqué",
      "vscurrentConceptual": "Conceptuel",
      "inscribedShort": "I",
      "circumscribedShort": "C",
      "specifyFirstEndpointOfEdge": "Spécifiez la première extrémité de l'arête",
      "specifySecondEndpointOfEdge": "Spécifiez la seconde extrémité de l'arête",
      "polygonFirstEndpointOfEdge": "Spécifiez la première extrémité du côté",
      "polygonSecondEndpointOfEdge": "Spécifiez la deuxième extrémité du côté",
      "specifyAxisEndpointOfEllipseOr": "Spécifiez l'extrémité de l'axe de l'ellipse ou",
      "specifyAxisEndpointOfEllipticalArcOr": "Spécifiez une extrémité de l'axe de l'arc elliptique ou",
      "specifyCenterOfEllipse": "Spécifiez le centre de l'ellipse",
      "specifyCenterOfEllipticalArc": "Spécifiez le centre de l'arc elliptique",
      "specifyOtherEndpointOfAxis": "Spécifiez la deuxième extrémité de l'axe",
      "specifyEndpointOfAxis": "Spécifiez l'extrémité de l'axe",
      "specifyDistanceToOtherAxisOr": "Spécifiez la distance avec l'autre axe ou",
      "specifyRotationAroundMajorAxis": "Spécifiez la rotation autour du grand axe",
      "specifyStartAngleOr": "Spécifiez l'angle de départ ou",
      "specifyEndAngleOr": "Spécifiez l'angle de fin ou",
      "specifyStartParameterOr": "Spécifiez un paramètre de départ ou",
      "specifyEndParameterOr": "Spécifiez un paramètre de fin ou",
      "specifyIncludedAngleForArc": "Spécifiez l'angle décrit pour l'arc",
      "specifyFirstPointOr": "Spécifiez le premier point ou",
      "enterSplineCreationMethod": "Entrez la méthode de création de spline",
      "enterKnotParameterization": "Entrez le paramétrage du noeud",
      "knotsChord": "Corde",
      "knotsSquareRoot": "Racine carrée",
      "knotsUniform": "Uniforme",
      "enterDegreeOfSpline": "Indiquez le degré de la spline",
      "enterNextPoint": "Indiquez le point suivant",
      "enterNextPointOr": "Indiquez le point suivant ou",
      "enterThirdPointOr": "Indiquez le point suivant ou",
      "enterThirdCvPointOr": "Indiquez le point suivant ou",
      "specifyStartTangent": "Spécifiez la tangente de départ",
      "specifyEndTangent": "Spécifiez la tangente de fin",
      "specifyDiameterOfCircle": "Spécifiez le diamètre du cercle",
      "specifyFirstEndPointOfDiameter": "Spécifiez la première extrémité du diamètre du cercle",
      "specifySecondEndPointOfDiameter": "Spécifiez la deuxième extrémité du diamètre du cercle",
      "specifyFirstPointOnCircle": "Spécifiez un premier point sur le cercle",
      "specifySecondPointOnCircle": "Spécifiez le second point sur le cercle",
      "specifyThirdPointOnCircle": "Spécifiez un troisième point sur le cercle",
      "specifyFirstTangentOfCircle": "Spécifiez un point de l'objet pour la première tangente du cercle",
      "specifySecondTangentOfCircle": "Spécifiez un point de l'objet pour la deuxième tangente du cercle",
      "specifySecondPoint": "Spécifiez le second point",
      "secondPointOfDistance": "Spécifiez le second point",
      "clarifyKeyword": [
        [
          "keywords"
        ],
        "?"
      ],
      "specifyFirstCornerPointOr": "Spécifiez le premier coin ou",
      "areaFirstCornerPointOr": "Spécifiez le premier coin ou",
      "addModeNextPointOr": " (mode AJOUTER)Spécifiez le point suivant ou",
      "subtractModeNextPointOr": " (mode SOUSTRAIRE)Spécifiez le point suivant ou",
      "addModeNextPointOrTotal": " (mode AJOUTER)Spécifiez le point suivant ou",
      "subtractModeNextPointOrTotal": " (mode SOUSTRAIRE)Spécifiez le point suivant ou",
      "addModeSelectObjects": "(mode ADDITION) Sélectionnez des objets",
      "subtractModeSelectObjects": "(mode SOUSTRACTION) Sélectionnez des objets",
      "specifyOtherCornerPointOr": "Spécifiez un autre coin ou",
      "specifyStartPointOfArcOr": "Spécifiez le point de départ de l'arc ou",
      "specifySecondPointOfArcOr": "Spécifiez le second point de l'arc ou",
      "specifyEndPointOfArc": "Spécifiez l'extrémité de l'arc",
      "specifyCenterPointOfArc": "Spécifiez le centre de l'arc",
      "plineCenterPointOfArc": "Spécifiez le centre de l'arc",
      "specifyIncludedAngle": "Spécifiez l'angle décrit",
      "specifyRadiusOfArc": "Spécifiez le rayon de l'arc",
      "specifyDirectionOfChordForArc": "Spécifiez la direction de corde de l'arc (maintenez la touche Ctrl enfoncée pour changer de direction)",
      "specifyIncludedAngleCtrl": "Spécifiez l'angle décrit (maintenez la touche Ctrl enfoncée pour changer de direction)",
      "specifyLengthOfChordCtrl": "Spécifiez la longueur de corde (maintenez la touche Ctrl enfoncée pour changer de direction)",
      "specifyTangentDirectionForStartPointOfArc": "Spécifiez la direction de la tangente pour le point de départ de l'arc",
      "specifyEndpointOfTheArcCtrl": "Spécifiez l'extrémité de l'arc (maintenez la touche Ctrl enfoncée pour changer de direction)",
      "specifySecondPointOnArc": "Spécifiez le second point sur l'arc",
      "specifyStartPointOfArc": "Spécifiez le point de départ de l'arc",
      "specifyEndPointOfArcCtrl": "Spécifiez l'extrémité de l'arc (maintenez la touche Ctrl enfoncée pour changer de direction)",
      "selectObjects": "Sélectionnez des objets",
      "removeObjects": "Supprimer les objets",
      "specifyFirstCorner": "Spécifiez le premier coin",
      "specifyOppositeCorner": "Spécifiez le coin opposé",
      "specifyFirstFencePoint": "Spécifiez le premier point du trajet ou cliquez sur le bouton de sélection/faites glisser le curseur",
      "specifyNextFencePointOr": "Spécifiez le point du trajet suivant ou",
      "firstPolygonPoint": "Spécifiez le premier point du polygone ou cliquez sur le bouton de sélection/faites glisser le curseur",
      "specifyEndpointOfLineOr": "Spécifiez l'extrémité de la ligne ou",
      "specifyBasePointOr": "Spécifiez le point de base ou",
      "copyBasePointOr": "Spécifiez le point de base ou",
      "copyDisplacement": "Déplacement",
      "specifyDisplacement": "Spécifiez le déplacement",
      "specifySecondPointOr": "Spécifiez le second point ou",
      "useFirstPointAsDisplacement": "utiliser le premier point comme déplacement",
      "copyUseFirstPoint": "utiliser le premier point comme déplacement",
      "useXScaleFactor": "utiliser le facteur d'échelle en  X",
      "copySecondPointOr": "Spécifiez le second point ou",
      "specifyBasePoint": "Spécifiez le point de base",
      "specifyRotationAngleOr": "Spécifiez l'angle de rotation ou",
      "specifyTheReferenceAngle": "Spécifiez l'angle de référence",
      "specifyTheNewAngle": "Spécifiez le nouvel angle",
      "specifyTheNewAngleOr": "Spécifiez le nouvel angle ou",
      "specifyScaleFactorOr": "Spécifiez le facteur d'échelle ou",
      "specifyReferenceLength": "Spécifiez la longueur de référence",
      "specifyNewLengthOr": "Spécifiez la nouvelle longueur ou",
      "specifyFirstPointOfMirrorLine": "Spécifiez le premier point de la ligne de symétrie",
      "specifySecondPointOfMirrorLine": "Spécifiez le second point de la ligne de symétrie",
      "eraseSourceObjects": "Effacer les objets source ?",
      "selectSourceOrMultipleToJoin": "Sélectionnez l'objet source ou plusieurs objets à joindre en même temps",
      "selectObjectsToJoin": "Sélectionnez des objets à joindre",
      "convertCombinedArcsToCircle": "Les segments d'arc associés forment un cercle. Convertir en cercle?",
      "selectOpenCurvesToJoinToSource": "Sélectionnez une courbe ouverte à joindre à la source",
      "selectEllipticalArcsToJoinToSourceOr": "Sélectionnez les arcs elliptiques à joindre à la source ou",
      "selectEllipticalArcsToJoinToSource": "Sélectionnez les arcs elliptiques à joindre à la source",
      "specifyOffsetDistanceOr": "Spécifiez la distance de décalage ou",
      "eraseSourceObjectAfterOffsetting": "Effacer l'objet source après le décalage?",
      "enterLayerOptionForOffsetObjects": "Entrez l'option de calque pour les objets de décalage",
      "selectObjectToOffsetOr": "Sélectionnez l'objet à décaler ou",
      "specifyPointOnSideToOffsetOr": "Spécifiez un point sur le côté à décaler ou",
      "specifyThroughPointOr": "Spécifiez un point de passage: ou",
      "nextObject": "objet suivant",
      "enterImpliedEdgeExtensionMode": "Entrez un mode de prolongement du côté implicite",
      "enterTrimModeOption": "Entrez une option de mode d'ajustement",
      "enterExtendModeOption": "Entrez une option de mode de prolongement",
      "selectObjectsOr": "Sélectionnez des objets ou",
      "selectEdgesOr": "Sélectionnez des objets ou",
      "selectAll": "tout sélectionner",
      "selectObjectsToEraseOrExit": "Sélectionnez les objets à effacer ou <quitter>",
      "selectObjectsToErase": "Sélectionnez les objets à effacer",
      "selectObjectToTrimOrShiftSelectToExtendOr": "Sélectionnez l'objet à ajuster ou utilisez la touche Maj pour le prolonger ou",
      "selectObjectToExtendOrShiftSelectToTrimOr": "Sélectionnez l'objet à prolonger ou utilisez la touche Maj pour l'ajuster ou",
      "selectFirstObjectOr": "Sélectionnez le premier objet ou",
      "selectSecondObjectOrApplyCornerOr": "Sélectionnez le deuxième objet ou utilisez la touche Maj pour appliquer un coin ou",
      "specifyFilletRadius": "Spécifiez le rayon du raccord",
      "select2dPolylineOr": "Choix de la polyligne 2D ou",
      "selectPolylineToChamferOr": "Choix de la polyligne 2D ou",
      "selectFirstLineOr": "Sélectionnez la première ligne ou",
      "selectSecondLineOrApplyCornerOr": "Sélectionnez la deuxième ligne ou utilisez la touche Maj pour appliquer un coin ou",
      "specifyFirstChamferDistance": "Spécifiez le 1er écart du chanfrein",
      "specifySecondChamferDistance": "Spécifiez le 2e écart du chanfrein",
      "selectObject": "Sélectionnez un objet",
      "specifyFirstBreakPoint": "Spécifiez le premier point de coupure",
      "specifySecondBreakPointOr": "Spécifiez le deuxième point de coupure ou",
      "specifySecondBreakPoint": "Spécifiez le deuxième point de coupure",
      "specifyBreakPoint": "Spécifiez le point de coupure",
      "enterArrayType": "Entrez le type de réseau",
      "selectGripToEditArrayOr": "Sélectionnez une poignée pour modifier le réseau ou",
      "selectGripToEditPathArrayOr": "Sélectionnez une poignée pour modifier le réseau ou",
      "enterNumberOfColumns": "Entrez le nombre de colonnes",
      "enterNumberOfRows": "Entrez le nombre de rangées",
      "specifyDistanceBetweenColumnsOfCell": "Spécifiez la distance entre les colonnes ou",
      "unitCellFirstCorner": "Spécifiez le premier coin de la cellule d'unité",
      "unitCellOppositeCorner": "Spécifiez le coin opposé",
      "specifyDistanceBetweenColumns": "Spécifiez la distance entre colonnes",
      "specifyDistanceBetweenRows": "Spécifiez la distance entre rangées",
      "specifyDistanceBetweenRowsOfCell": "Spécifiez la distance entre les lignes",
      "specifyIncrementingElevationBetweenRows": "Spécifiez l'incrément d'élévation entre rangées",
      "enterNumberOfLevels": "Entrez le nombre de niveaux",
      "specifyDistanceBetweenLevelsOr": "Spécifiez la distance entre niveaux ou",
      "enterTotalDistanceBetweenLevels": "Entrez la distance totale entre le début et la fin de niveaux",
      "specifyCenterPointOfArray": "Définir un centre de répétition",
      "enterNumberOfItemsInArray": "Entrez le nombre d'éléments dans le réseau",
      "specifyAngleBetweenItems": "Spécifiez l'angle entre les éléments",
      "specifyTheAngleToFill": "Spécifiez l'angle à remplir (+=trigo, -=horaire)",
      "rotateArrayedItems": "Faire pivoter les éléments en réseau ?",
      "createAssociativeArray": "Créer un réseau associatif",
      "selectPathCurve": "Sélectionnez la courbe de la trajectoire",
      "enterPathMethod": "Entrez la méthode de trajectoire",
      "enterNumberOfItemsAlongPath": "Entrez le nombre d'éléments le long de la trajectoire",
      "specifyDistanceBetweenItemsAlongPath": "Spécifiez la distance entre les éléments le long de la trajectoire",
      "specifyNumberOfItemsOr": "Spécifiez le nombre d'éléments ou",
      "alignArrayedItemsToPath": "Aligner les éléments en réseau à la trajectoire ?",
      "specifyInternalPointOr": "Spécifiez le point interne ou",
      "enterPatternNameOr": "Entrez un nom de motif ou",
      "enterPatternNameOrVaries": "Entrez un nom de motif ou",
      "specifyStartPointOfText": "Spécifiez le point de départ du texte",
      "specifyStartPointOfTextOr": "Spécifiez le point de départ du texte ou",
      "specifyCenterPointOfText": "Spécifiez le centre du texte",
      "specifyCenterPointOfTextOr": "Spécifiez le centre du texte ou",
      "specifyRightEndpointOfTextBaseline": "Spécifiez l'extrémité droite de la ligne de base du texte",
      "specifyRightEndpointOfTextBaselineOr": "Spécifiez l'extrémité droite de la ligne de base du texte ou",
      "specifyMiddlePointOfText": "Spécifiez le milieu du texte",
      "specifyMiddlePointOfTextOr": "Spécifiez le milieu du texte ou",
      "specifyTopLeftPointOfText": "Spécifiez le point supérieur gauche du texte",
      "specifyTopLeftPointOfTextOr": "Spécifiez le point supérieur gauche du texte ou",
      "specifyTopCenterPointOfText": "Spécifiez le centre supérieur du texte",
      "specifyTopCenterPointOfTextOr": "Spécifiez le centre supérieur du texte ou",
      "specifyTopRightPointOfText": "Spécifiez le point supérieur droit du texte",
      "specifyTopRightPointOfTextOr": "Spécifiez le point supérieur droit du texte ou",
      "specifyMiddleLeftPointOfText": "Spécifiez le milieu gauche du texte",
      "specifyMiddleLeftPointOfTextOr": "Spécifiez le milieu gauche du texte ou",
      "specifyMiddleRightPointOfText": "Spécifiez le milieu droit du texte",
      "specifyMiddleRightPointOfTextOr": "Spécifiez le milieu droit du texte ou",
      "specifyBottomLeftPointOfText": "Spécifiez le point inférieur gauche du texte",
      "specifyBottomLeftPointOfTextOr": "Spécifiez le point inférieur gauche du texte ou",
      "specifyBottomCenterPointOfText": "Spécifiez le centre bas du texte",
      "specifyBottomCenterPointOfTextOr": "Spécifiez le centre bas du texte ou",
      "specifyBottomRightPointOfText": "Spécifiez le point inférieur droit du texte",
      "specifyBottomRightPointOfTextOr": "Spécifiez le point inférieur droit du texte ou",
      "enterStyleNameOr": "Entrez un nom de style ou",
      "enterText": "Entrez le texte",
      "mtextOppositeCornerOr": "Spécifiez le coin opposé ou",
      "mtextHeight": "Spécifiez la hauteur",
      "enterJustification": "Entrez la justification",
      "enterLineSpacingType": "Entrez un type d'espacement des lignes",
      "mtextStyleNameOr": "Entrez un nom de style ou",
      "selectObjectToDimension": "Sélectionnez un objet à coter",
      "dimensionLineLocationOr": "Indiquez la position de la ligne de cote ou",
      "enterDimensionText": "Entrez le texte de cote",
      "specifyAngleOfDimensionText": "Indiquez un angle du texte de cote",
      "selectArcOrCircle": "Choisissez un arc ou un cercle",
      "selectArcCircleLineOrVertex": "Sélectionnez un arc, un cercle, une ligne ou <spécifiez un sommet>",
      "selectSecondLine": "Choix de la seconde ligne",
      "dimensionArcLocationOr": "Indiquez la position de la dimension de l'arc de cote ou",
      "secondExtensionOriginOr": "Spécifiez le second point d'origine de la ligne d'attache ou",
      "selectBaseDimension": "Sélectionnez la cote de base",
      "selectContinuedDimension": "Sélectionnez la cote continue",
      "spaceBaseDimension": "Sélectionnez la cote de base",
      "selectDimensionsToSpace": "Sélectionnez les cotes à espacer",
      "dimStyleOption": "Entrez une option de style de cote",
      "dimStyleSaveName": "Entrez un nom pour le nouveau style de cote ou",
      "dimStyleRedefine": "Ce nom est déjà utilisé, voulez-vous le redéfinir?",
      "dimStyleName": "Entrez le nom d'un style de cote, [?] ou",
      "dimStyleSelectDimension": "sélectionnez une cote",
      "dimStylesToList": "Entrez le ou les styles de cote à afficher à répertorier",
      "selectDimension": "Choisissez une cote",
      "enterValueOr": "Entrez une valeur ou",
      "selectSpline": "Sélectionnez une spline",
      "selectSplineFitPolyline": "Sélectionnez une polyligne lissée",
      "splineditOption": "Entrez une option",
      "splineditOptionClosed": "Entrez une option",
      "enterFitDataOption": "Entrez une option de lissage",
      "specifyExistingFitPoint": "Spécifiez un point de lissage existant sur la spline",
      "specifyNewPointOr": "Spécifiez un nouveau point ou",
      "specifyNewFitPointToAdd": "Spécifiez un nouveau point de lissage à ajouter",
      "specifyStartTangentOr": "Spécifiez une tangente de début ou",
      "specifyEndTangentOr": "Spécifiez une tangente de fin ou",
      "enterVertexEditingOption": "Entrez une option de modification de sommet",
      "specifyPointOnSpline": "Sélectionnez un point sur la spline",
      "specifyControlVertexToDelete": "Spécifiez le sommet de contrôle à supprimer",
      "enterNewOrder": "Entrez un nouvel ordre",
      "specifyNewLocationOr": "Spécifiez le nouvel emplacement ou",
      "enterNewWeightOr": [
        "Entrez un nouveau point (courant = ",
        [
          "weight"
        ],
        ") ou"
      ],
      "specifyPrecision": "Spécifiez une valeur de précision",
      "selectPolylineOr": "Sélectionnez la polyligne ou",
      "turnIntoPolyline": "Voulez-vous le transformer en polyligne?",
      "convertToPolylines": "Convertir les lignes, les arcs et les splines en polylignes [Oui/Non]?",
      "specifyPrecisionForSplineConversion": "Spécifiez une valeur de précision pour la conversion de spline",
      "peditOption": "Entrez une option",
      "peditMultipleOption": "Entrez une option",
      "peditOption3d": "Entrez une option",
      "enterFuzzDistanceOr": "Entrez une distance approximative ou",
      "enterJoinType": "Entrez un type de jointure",
      "specifyNewWidthForAllSegments": "Spécifiez la nouvelle largeur pour tous les segments",
      "linetypeGenerationOption": "Entrez une option de génération de type de ligne polyligne",
      "peditVertexOption": "Entrez une option de modification de sommet",
      "peditWalkOption": "Entrez une option",
      "specifyLocationForNewVertex": "Spécifiez l'emplacement du nouveau sommet",
      "specifyNewLocationForMarkedVertex": "Spécifiez le nouvel emplacement du sommet marqué",
      "startingWidthForNextSegment": "Spécifiez la largeur de départ du segment suivant",
      "endingWidthForNextSegment": "Spécifiez la largeur de fin du segment suivant",
      "directionOfVertexTangent": "Spécifiez la direction de la tangente du sommet",
      "peditNextShort": "N",
      "joinTypeExtend": "Prolonger",
      "joinTypeAdd": "Ajouter",
      "joinTypeBoth": "les Deux",
      "exitLower": "quitter",
      "nextShort": "N",
      "previousShort": "P",
      "extrudeSelectOr": "Sélectionnez des objets à extruder ou",
      "closedProfilesMode": "Mode de création de profils fermés",
      "closedProfilesSolid": "Solide",
      "extrudeHeightOr": "Spécifiez la hauteur de l'extrusion ou",
      "extrudeHeightDefaultOr": "Spécifiez la hauteur de l'extrusion ou",
      "extrudeTaperOr": "Spécifiez l'angle d'extrusion ou",
      "extrudePathOr": "Sélectionnez le chemin d'extrusion ou",
      "enterExpression": "Entrez l'expression",
      "directionStart": "Spécifiez le point de départ de la direction",
      "directionEnd": "Spécifiez l'extrémité de la direction",
      "eraseDefiningObjects": "Effacer les objets de définition?",
      "revolveSelectOr": "Sélectionnez des objets qui subiront une révolution ou",
      "revolveAxisStartOr": "Spécifiez le point de départ de l'axe ou définissez l'axe par",
      "revolveAxisEnd": "Spécifiez l'extrémité de l'axe",
      "revolveSelectAxis": "Sélectionnez un objet",
      "revolveAngleOr": "Spécifiez un angle de révolution ou",
      "revolveStartAngle": "Spécifiez l'angle de départ",
      "sweepSelectOr": "Sélectionnez des objets à balayer ou",
      "sweepPathOr": "Sélectionnez la trajectoire de balayage ou",
      "sweepAlign": "Aligner l'objet de balayage perpendiculaire à la trajectoire avant le balayage",
      "sweepBasePoint": "Spécifiez le point de base",
      "sweepScaleOr": "Entrez le facteur d'échelle ou",
      "sweepReferenceStart": "Spécifiez la longueur de la référence de départ",
      "sweepReferenceEnd": "Spécifiez la longueur de la référence de fin",
      "sweepTwistOr": "Entrez l'angle de basculement ou autorisez l'inclinaison pour une trajectoire de balayage non plane",
      "sweepTwistBankOr": "Entrez l'angle de basculement ou autorisez l'inclinaison pour une trajectoire de balayage non plane",
      "loftSelectOr": "Sélectionnez les coupes dans l'ordre de lissage ou",
      "loftOption": "Entrez une option",
      "loftStartPoint": "Spécifiez le point de départ du lissage",
      "loftEndPoint": "Spécifiez le point d'arrivée du lissage",
      "loftStartContinuity": "Entrez la continuité de départ de lissage",
      "loftEndContinuity": "Entrez la continuité de fin de lissage",
      "loftStartBulge": "Entrez la magnitude de courbure de départ du lissage",
      "loftEndBulge": "Entrez la magnitude de courbure de fin du lissage",
      "loftPathProfile": "Sélectionnez le profil de la trajectoire",
      "loftGuideProfiles": "Sélectionnez les profils de guidage ou",
      "presspullSelect": "Sélectionnez un objet ou une zone délimitée",
      "presspullHeightOr": "Spécifiez la hauteur d'extrusion ou",
      "presspullOffsetOr": "Spécifiez la distance de décalage ou",
      "selectObjectsToSlice": "Sélectionnez des objets à couper",
      "sliceStartOr": "Spécifiez le point de départ de section ou",
      "sectionFirstPointOr": "Spécifiez le premier point sur Plan de coupe selon",
      "planeSecondPoint": "Spécifiez le second point sur le plan",
      "sliceObject": "Sélectionnez un cercle, une ellipse, un arc, une spline 2D, une polyligne 2D pour définir la section",
      "sectionObject": "Sélectionnez un cercle, une ellipse, un arc, une spline 2D, une polyligne 2D",
      "sliceSurface": "Sélectionnez une surface",
      "planeSectionPoint": "Spécifiez un point sur le plan de coupe",
      "planeZAxisPoint": "Spécifiez un point sur l'axe Z (normal) du plan",
      "planeViewPoint": "Spécifiez un point sur le plan de la vue courante",
      "planeXYPoint": "Spécifiez un point sur le plan XY",
      "planeYZPoint": "Spécifiez un point sur le plan YZ",
      "planeZXPoint": "Spécifiez un point sur le plan XZ",
      "planeFirstPoint": "Spécifiez un premier point sur le plan",
      "planeThirdPoint": "Spécifiez un troisième point sur le plan",
      "sliceSideOr": "Spécifiez un point sur le côté désiré ou",
      "sliceBoth": "les Deux",
      "filletEdgeSelectOr": "Sélectionnez une arête ou",
      "filletEdgeChainOr": "Sélectionnez une chaîne d'arête ou",
      "filletEdgeLoopOr": "Sélectionnez l'arête de la boucle ou",
      "edgeLoopOption": "Entrez une option",
      "filletEdgeAccept": "Appuyez sur Entrée pour accepter le raccord ou",
      "filletEdgeRadiusOr": "Entrez le rayon du raccord ou",
      "filletEdgeAcceptRadiusOr": "Spécifiez le rayon ou",
      "filletEdgeGripRadiusOr": "Spécifiez le rayon ou",
      "chamferEdgeSelectOr": "Sélectionnez une arête ou",
      "chamferEdgeAnotherOr": "Sélectionnez une autre arête de la même face ou",
      "chamferEdgeLoopOr": "Sélectionnez l'arête de la boucle ou",
      "chamferEdgeAccept": "Appuyez sur Entrée pour accepter le chanfrein ou",
      "chamferEdgeDistance1Or": "Spécifiez la distance 1 ou",
      "chamferEdgeDistance2Or": "Spécifiez la distance 2 ou",
      "chamferEdgeBaseDistanceOr": "Spécifiez la distance du chanfrein surface de base ou",
      "chamferEdgeOtherDistanceOr": "Spécifiez la distance du chanfrein autre surface ou",
      "solideditOption": "Entrez une option d'édition des solides",
      "solideditFaceOption": "Entrez une option d'édition des faces",
      "selectFacesOr": "Sélectionnez les faces ou",
      "removeFacesOr": "Supprimez les faces ou",
      "solideditHeightOr": "Spécifiez la hauteur de l'extrusion ou",
      "solideditExtrudeTaper": "Spécifiez l'angle d'extrusion",
      "solideditBase": "Spécifiez un point de base ou déplacement",
      "solideditSecond": "Spécifiez un deuxième point de déplacement",
      "solideditAxisOr": "Spécifiez un point de l'axe ou",
      "solideditAxisFirst": "Spécifiez le premier point de l'axe de rotation",
      "solideditAxisSecond": "Spécifiez le deuxième point de l'axe de rotation",
      "solideditOrigin": "Spécifiez l'origine de la rotation",
      "solideditAngleOr": "Spécifiez l'angle de rotation ou",
      "solideditOffset": "Spécifiez la distance de décalage",
      "solideditTaperBase": "Spécifiez le point de base",
      "solideditTaperAxis": "Spécifiez un autre point le long de l'axe d'effilage",
      "solideditTaperAngle": "Spécifier l'angle d'extrusion",
      "specifyAPoint": "Spécifiez un point",
      "specifyAPointOr": "Spécifiez un point ou",
      "specifyThroughPoint": "Spécifiez un point de passage",
      "specifyThroughPointAxis": "Spécifiez un point de passage",
      "xlineAngleOr": [
        "Entrez l'angle de la droite (",
        [
          "angle"
        ],
        ") ou"
      ],
      "xlineAngle": "Entrez l'angle de la droite",
      "selectLineObject": "Sélectionnez un objet ligne",
      "specifyAngleVertexPoint": "Spécifiez un angle au sommet",
      "specifyAngleStartPoint": "Spécifiez un angle point de départ",
      "specifyAngleEndPoint": "Spécifiez l'angle de l'extrémité",
      "xlineOffsetDistanceOr": "Spécifiez la distance de décalage ou",
      "specifySideToOffset": "Spécifiez le côté à décaler",
      "rayStartPoint": "Spécifiez le point de départ",
      "selectObjectToDivide": "Sélectionnez l'objet à diviser",
      "selectObjectToMeasure": "Sélectionnez l'objet à mesurer",
      "divideCountOr": "Entrez le nombre de segments ou",
      "divideCount": "Entrez le nombre de segments",
      "measureLengthOr": "Spécifiez la longueur du segment ou",
      "measureLength": "Spécifiez la longueur du segment",
      "blockToInsert": "Entrez le nom du bloc à insérer",
      "alignBlockWithObject": "Aligner le bloc avec l'objet ?",
      "solidFirstPoint": "Spécifiez un premier point",
      "solidSecondPoint": "Spécifiez le second point",
      "solidThirdPoint": "Spécifiez un troisième point",
      "solidFourthPointOr": "Spécifiez un quatrième point ou",
      "face3dFirstPoint": "Spécifiez un premier point ou",
      "face3dSecondPoint": "Spécifiez le second point ou",
      "face3dThirdPoint": "Spécifiez un troisième point ou",
      "face3dFourthPoint": "Spécifiez un quatrième point ou",
      "exitFace3d": "Quitter",
      "createThreeSidedFace": "créer face à trois côtés",
      "exitSolid": "Quitter",
      "leaderStartPoint": "Indiquez le point de départ de la ligne de repère",
      "leaderNextPoint": "Indiquez le point suivant",
      "leaderNextPointOr": "Indiquez le point suivant ou",
      "leaderFormatOption": "Entrez une option de format pour la ligne de repère",
      "leaderFirstLine": "Entrez la première ligne du texte d'annotation ou",
      "leaderOptions": "options",
      "leaderNextLine": "Entrez la ligne suivante du texte annotation",
      "leaderAnnotationOption": "Entrez une option d'annotation",
      "leaderCopyObject": "Sélectionnez un objet à copier",
      "mleaderArrowheadOr": "Spécifiez l'emplacement de la pointe de flèche de la ligne de repère ou",
      "mleaderArrowheadOrTyped": "Spécifiez l'emplacement de la pointe de flèche de la ligne de repère ou",
      "mleaderLandingOr": "Spécifiez l'emplacement de la ligne de guidage de la ligne de repère ou",
      "mleaderLandingOrTyped": "Spécifiez l'emplacement de la ligne de guidage de la ligne de repère ou",
      "mleaderTextCornerOr": "Spécifiez le premier coin de texte ou",
      "mleaderTextCornerOrTyped": "Spécifiez le premier coin du texte ou",
      "mleaderBlockInsertionOr": "Spécifiez le point d'insertion du bloc ou",
      "mleaderOption": "Entrez une option",
      "mleaderNextPointOrEnd": "Spécifiez le point suivant ou",
      "mleaderLeaderType": "Sélectionnez un type de ligne de repère",
      "mleaderUseLanding": "Utiliser une ligne de guidage",
      "mleaderContentType": "Sélectionnez un type de contenu",
      "mleaderNextPoint": "Spécifiez le point suivant",
      "mleaderArrowhead": "Spécifiez l'emplacement de la pointe de flèche de la ligne de repère",
      "mleaderLanding": "Spécifiez l'emplacement de la ligne de guidage de la ligne de repère",
      "mleaderOppositeCorner": "Spécifiez le coin opposé",
      "mleaderLandingDistance": "Spécifiez une distance de ligne de guidage fixe",
      "mleaderMaxPoints": "Entrez le nombre maximal de points pour la ligne de repère",
      "mleaderFirstAngle": "Entrez la contrainte du premier angle",
      "mleaderSecondAngle": "Entrez la contrainte du second angle",
      "mleaderBlockName": "Entrez un nom de bloc",
      "mleaderSelectMtext": "Sélectionnez un objet TextMult",
      "mleaderDefaultLandingFirst": "Ligne de guidage de la ligne de repère en premier",
      "mleaderDefaultArrowheadFirst": "Pointe de flèche de la ligne de repère en premier",
      "mleaderDefaultContentFirst": "Contenu en premier",
      "mleaderDefaultOptions": "Options",
      "mleaderDefaultLeaderType": "Type de ligne de repère",
      "mleaderDefaultLanding": "Ligne de guidage de la ligne repère",
      "mleaderDefaultContentType": "type de Contenu",
      "mleaderDefaultMaxpoints": "Nombre maximal de points",
      "mleaderDefaultFirstAngle": "Premier angle",
      "mleaderDefaultSecondAngle": "Second angle",
      "mleaderDefaultExit": "Options quitter",
      "mleaderDefaultEnd": "Fin",
      "mleaderDefaultYes": "Oui",
      "mleaderDefaultStraight": "Rectiligne",
      "mleaderDefaultSpline": "Spline",
      "mleaderDefaultNone": "Aucun",
      "mleaderDefaultBlock": "Bloc",
      "mleaderDefaultMtext": "Textmult",
      "wipeoutFirstPoint": "Spécifiez le premier point ou",
      "wipeoutSecondPoint": "Spécifiez le point suivant",
      "wipeoutNextPointOr": "Spécifiez le point suivant ou",
      "wipeoutNextPointOrClose": "Spécifiez le point suivant ou",
      "selectClosedPolyline": "Sélectionnez une polyligne fermée",
      "erasePolyline": "Effacer la polyligne?",
      "wipeoutFrameMode": "Entrez le mode",
      "wipeoutFramesOn": "ACtif",
      "wipeoutFramesOff": "INactif",
      "wipeoutFramesDisplay": "Afficher mais ne pas tracer"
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
      "sweepAlign": "spaced",
      "sweepScaleOr": "spaced",
      "sweepTwistOr": "spaced",
      "sweepTwistBankOr": "spaced"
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
      "alignArrayedItemsToPath": "tight",
      "enterArrayType": "tight",
      "enterPathMethod": "tight",
      "enterNumberOfColumns": "tight",
      "enterNumberOfRows": "tight",
      "enterNumberOfLevels": "tight",
      "specifyDistanceBetweenColumns": "tight",
      "specifyDistanceBetweenRows": "tight",
      "specifyDistanceBetweenLevelsOr": "tight",
      "specifyIncrementingElevationBetweenRows": "tight",
      "selectArcCircleLineOrVertex": "tight",
      "enterThirdCvPointOr": "tight"
    },
    "promptTails": {
      "layerColor": ""
    },
    "format": {
      "idle": "Commande",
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
            "to": " à",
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
      "moveGripMode": "** DEPLACER **",
      "dynamicUcsMode": [
        " <SCU dynamique ",
        [
          "state",
          1,
          {
            "on": "activé",
            "other": "désactivé"
          }
        ],
        ">"
      ],
      "cannotTrimPolygonMesh": "Surface maillée\nImpossible d'AJUSTER cet objet.",
      "cannotExtendPolygonMesh": "Surface maillée\nImpossible de prolonger cet objet.",
      "polygonMeshNoCoordinateSystem": "Surface maillée 3D objet ne définit pas un système de coordonnées",
      "meshCurrentVertex": [
        "Somment courant (",
        [
          "m"
        ],
        ",",
        [
          "n"
        ],
        ")."
      ],
      "noVisibleVertices": "Pas de sommets visibles",
      "tooFewControlVertices": [
        "Trop peu de sommets de contrôle dans la direction ",
        [
          "direction",
          1,
          {
            "M": "M",
            "N": "N",
            "other": "autre"
          }
        ],
        ".\nIls doivent être plus de ",
        [
          "count",
          1,
          {
            "2": "deux",
            "other": "trois"
          }
        ],
        "."
      ],
      "tooManyControlVertices": "Trop de sommets de contrôle. Ils doivent être moins de 12.",
      "surfuOutOfRange": [
        "SURFU est trop grande. Utilise une valeur de ",
        [
          "value"
        ],
        "."
      ],
      "surfvOutOfRange": [
        "SURFV est trop grande. Utilise une valeur de ",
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
              "spline maille ",
              [
                "size"
              ],
              " (maille lissée ",
              [
                "fit"
              ],
              ")"
            ],
            "other": [
              "maille ",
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
            "m": " M-fermée",
            "n": " N-fermée",
            "both": " M,N-fermée",
            "other": ""
          }
        ]
      ],
      "listMeshVertex": "            Maille",
      "listMeshPoint": [
        "      au niveau du point, X=",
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
        "Commande inconnue \"",
        [
          "name"
        ],
        "\".  Appuyez sur F1 pour obtenir de l'aide."
      ],
      "cancel": "*Annuler*",
      "commandCancelled": "*Annuler*",
      "resumingCommand": [
        "Reprend la commande ",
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
        " (lecture seule)"
      ],
      "readOnlyListed": "(lecture seule)",
      "unknownVariableName": "Variable inconnue. Tapez MODIFVAR ? pour la liste des variables.",
      "cannotSetVariable": [
        "Impossible de mettre ",
        [
          "name"
        ],
        " à cette valeur."
      ],
      "requiresZeroOrOne": "Nécessite seulement 0 ou 1.",
      "requiresZeroOrOneOrKeyword": "Nécessite seulement 0 ou 1, ou une option.",
      "notTransparent": "** Cette commande ne peut pas être utilisée de manière transparente **",
      "rotateSettings": [
        "Angle positif courant dans SCU: ANGDIR=sens horaire contraire ANGBASE=",
        [
          "angbase"
        ]
      ],
      "rotatingCopy": "Rotation d'une copie des objets sélectionnés.",
      "scalingCopy": "Mise à l'échelle d'une copie des objets sélectionnés.",
      "trimExtendSettings": [
        "Paramètres courants: Projection=SCU, Arête=",
        [
          "edge",
          1,
          {
            "extend": "Prolonger",
            "other": "Aucun"
          }
        ],
        ", Mode=",
        [
          "mode",
          1,
          {
            "standard": "Standard",
            "other": "Rapide"
          }
        ]
      ],
      "selectCuttingEdges": "Sélectionnez les arêtes de coupe...",
      "selectBoundaryEdges": "Sélectionner les arêtes de limite ...",
      "doesNotIntersectCuttingEdge": "Ne coupe pas l'arête sécante.",
      "pathDoesNotIntersectBoundingEdge": "La trajectoire ne coupe pas l'arête de délimitation.",
      "objectDoesNotIntersectEdge": "L'objet ne coupe pas une arête.",
      "cannotExtendObject": "Impossible de PROLONGER cet objet.",
      "cannotExtendThisObject": "Impossible de PROLONGER cet objet.",
      "cannotExtendClosedPolyline": "Une polyligne fermée ne peut pas être prolongée.",
      "cannotTrimObject": "Impossible d'AJUSTER cet objet.",
      "cannotTrimThisObject": "Impossible d'AJUSTER cet objet.",
      "objectPerpendicularToUcs": "L'objet est perpendiculaire au plan XY du SCU.",
      "edgePerpendicularToUcs": "Le côté est perpendiculaire au plan XY du SCU.",
      "noEdgeInThatDirection": "Aucun seuil dans cette direction.",
      "noObjectsCrossedByCrossingWindow": "Aucun objet n'est traversé par une fenêtre de capture.",
      "circleMustIntersectTwice": "Il faut deux intersections pour un cercle.",
      "curveMustIntersectTwice": "La courbe doit couper les arêtes sécantes au moins deux fois.",
      "filletSettings": [
        "Paramètres courants: Mode = AJUSTER, Rayon = ",
        [
          "radius"
        ]
      ],
      "chamferSettings": [
        "(mode AJUSTER) chanfreins actuels Ecart1 = ",
        [
          "dist1"
        ],
        ", Ecart2 = ",
        [
          "dist2"
        ]
      ],
      "offsetSettings": [
        "Paramètres courants: Effacer source=",
        [
          "erase",
          1,
          {
            "yes": "Oui",
            "other": "Non"
          }
        ],
        "  Calque=",
        [
          "layer",
          1,
          {
            "current": "Courant",
            "other": "Source"
          }
        ],
        "  OFFSETGAPTYPE=0"
      ],
      "objectOnLockedLayer": "L'objet est sur un calque verrouillé.",
      "objectNotABlock": " Cet objet n'est pas un bloc.",
      "blockHasNoEditableAttributes": " Ce bloc ne possède pas d'attributs modifiables.",
      "selectedEntityNotABlock": "L'entité sélectionnée n'est pas un bloc.",
      "selectedBlockHasNoEditableAttributes": "Le bloc sélectionné ne possède pas d'attributs modifiables.",
      "matchpropSettings": "Paramètres actifs courants:  Couleur Calque Typeligne Epaisseur de ligne Hauteur d'extrusion Cote Texte Hachures",
      "matchpropLockedDestination": "Objet de destination sur un calque verrouillé. Ne peut pas être mis à jour.",
      "varies": "varie",
      "layerNotFound": [
        "Impossible de trouver le calque \"",
        [
          "name"
        ],
        "\"."
      ],
      "invalidLayerName": "Nom calque incorrect.",
      "currentLayerName": [
        "Calque courant:  \"",
        [
          "name"
        ],
        "\""
      ],
      "layerListColumns": "   Nom du calque       Etat          Couleur     Type de ligne Ep. de ligne\n------------------ ----------- ------------------ ------------ ------------",
      "layerOn": "actif",
      "layerOff": "inactif",
      "layerLockedFlag": "-V",
      "layerPlotsFlag": "-T",
      "layerListCurrent": [
        "Calque courant: \"",
        [
          "name"
        ],
        "\""
      ],
      "noMatchingLayerNames": "Pas de noms de calques correspondants trouvés.",
      "layerAlreadyExists": [
        "Le calque \"",
        [
          "name"
        ],
        "\" existe déjà."
      ],
      "invalidLayerNameQuoted": [
        "\"",
        [
          "name"
        ],
        "\" est un nom de calque non valable."
      ],
      "cannotRenameLayer": [
        "Impossible de renommer calque \"",
        [
          "name"
        ],
        "\"."
      ],
      "layerNameInUse": [
        "Un calque nommé \"",
        [
          "name"
        ],
        "\" existe déjà."
      ],
      "layersNotDeleted": "Les calques sélectionnés n'ont pas pu être supprimés.",
      "layerNoObjectFound": "Aucun objet trouvé.",
      "layerMadeCurrent": [
        "Le calque \"",
        [
          "name"
        ],
        "\" est devenu le calque courant."
      ],
      "invalidColor": "Couleur incorrecte.",
      "layerLoadedLinetypes": "Types de lignes chargés:",
      "layerLinetypeNotFound": [
        "Type de ligne \"",
        [
          "name"
        ],
        "\" non trouvé. Utilisez TYPELIGNE pour le charger."
      ],
      "linetypeNotLoaded": [
        "Type de ligne \"",
        [
          "name"
        ],
        "\" non trouvé. Utilisez la commande TYPELIGNE pour le charger."
      ],
      "invalidLinetypeName": "Nom type de ligne incorrect.",
      "cannotChangeThickness": [
        "Impossible de changer la hauteur des ",
        [
          "type",
          1,
          {
            "ellipse": "ELLIPSE",
            "spline": "SPLINE",
            "polyline3d": "3D Polylignes",
            "mtext": "MTEXT",
            "dimension": "DIMENSION",
            "hatch": "HATCH",
            "region": "REGION",
            "solid3d": "3DSOLID",
            "face3d": "3DFACEs",
            "polygonMesh": "Surfaces maillées 3D",
            "xline": "XLINE",
            "ray": "RAY",
            "wipeout": "WIPEOUT",
            "image": "IMAGE",
            "table": "ACAD_TABLE",
            "mleader": "MULTILEADER",
            "leader": "LEADER",
            "other": "BLOCs"
          }
        ],
        "."
      ],
      "invalidThroughPoint": "Point incorrect.",
      "cannotOffsetObject": "L'objet ne peut pas être décalé.",
      "cannotOffsetAtViewDirection": "L'objet ne peut pas être décalé dans la direction de la vue courante.",
      "objectsFound": [
        [
          "box",
          1,
          {
            "yes": "Spécifiez le coin opposé: ",
            "other": ""
          }
        ],
        [
          "found"
        ],
        " trouvé(s)",
        [
          "duplicate",
          2,
          {
            "=0": "",
            "other": [
              " (",
              0,
              " dupliqué(s))"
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
              " supprimé(s)"
            ]
          }
        ],
        [
          "hasTotal",
          1,
          {
            "yes": [
              ", ",
              [
                "total"
              ],
              " au total"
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
            "window": "Fenêtre",
            "crossing": "Capture",
            "other": "Trajet"
          }
        ],
        " Lasso Appuyez sur la barre d'espace pour passer d'une option à l'autre"
      ],
      "onLockedLayer": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " était sur un calque verrouillé."
            ],
            "other": [
              0,
              " étaient sur un calque verrouillé."
            ]
          }
        ]
      ],
      "noPreviousSelection": "Pas de jeu de sélection précédent.",
      "allSelectionsUndone": "Toutes les sélections ont été annulées.",
      "invalidWindowSpecification": "Spécification de fenêtre non valable.",
      "invalidResponse": "Réponse incorrecte.",
      "polygonSegmentZeroLength": "Point incorrect, la longueur du segment de polygone est nulle.",
      "polygonSegmentsIntersect": "Point incorrect, les segments de polygone ne peuvent pas se couper.",
      "copyModeMultiple": "Paramètres courants:  Mode Copier = Multiple",
      "stretchSelection": "Sélectionnez des objets à étirer par fenêtre de capture ou polygone...",
      "currentLineWidth": [
        "La largeur courante est de ",
        [
          "width"
        ],
        "."
      ],
      "erased": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " objet effacé."
            ],
            "other": [
              0,
              " objets effacés."
            ]
          }
        ]
      ],
      "snapMode": [
        " <Accrochage ",
        [
          "state",
          1,
          {
            "on": "actif",
            "other": "inactif"
          }
        ],
        ">"
      ],
      "osnapMode": [
        " <Accrobj ",
        [
          "state",
          1,
          {
            "on": "actif",
            "other": "inactif"
          }
        ],
        ">"
      ],
      "orthoMode": [
        " <Ortho ",
        [
          "state",
          1,
          {
            "on": "actif",
            "other": "inactif"
          }
        ],
        ">"
      ],
      "polarMode": [
        " <Polaire ",
        [
          "state",
          1,
          {
            "on": "actif",
            "other": "inactif"
          }
        ],
        ">"
      ],
      "otrackMode": [
        " <Repérage d'accrochage aux objets ",
        [
          "state",
          1,
          {
            "on": "actif",
            "other": "inactif"
          }
        ],
        ">"
      ],
      "gridMode": [
        " <Grille ",
        [
          "state",
          1,
          {
            "on": "actif",
            "other": "inactif"
          }
        ],
        ">"
      ],
      "selectionCyclingMode": [
        " <Cycle de sélection ",
        [
          "state",
          1,
          {
            "on": "activé",
            "other": "désactivé"
          }
        ],
        ">"
      ],
      "everythingDeselected": "La sélection de tous les éléments a été annulée",
      "selectingObjectsDone": "Choix des objets en cours...terminé.",
      "fromNeedsPoint": "DEPUIS nécessite une invite de point.",
      "fromBase": "DEPUIS: désignez le point de base.",
      "fromOffset": "DEPUIS: décalage à partir du point de base.",
      "angleOverride": [
        "Remplacer angle: ",
        [
          "angle"
        ]
      ],
      "zNotAllowed": "coordonnées en Z non permises dans ce cas.",
      "saveUnavailable": "L'enregistrement dans un fichier n'est pas disponible ici.",
      "openUnavailable": "L'ouverture d'un fichier n'est pas disponible ici.",
      "openFailed": "Impossible d'ouvrir le fichier.",
      "saveFailed": "Impossible d'enregistrer le fichier.",
      "dxfHeaderError": [
        "Erreur dans l'en-tête du dessin à la ligne ",
        [
          "line"
        ],
        "."
      ],
      "dxfReadError": [
        "Erreur de lecture DXF à la ligne ",
        [
          "line"
        ],
        "."
      ],
      "dxfNotValid": [
        [
          "name"
        ],
        " n'est pas un fichier DXF valable"
      ],
      "dxfDiscarded": "Entrée DXF incomplète ou non valable -- dessin ignoré.",
      "dxfLeftOut": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " objet non ouvert"
            ],
            "other": [
              0,
              " objets non ouverts"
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
        "Résolu Xréf \"",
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
        "\" introuvable."
      ],
      "xrefLabel": [
        "Xréf ",
        [
          "path"
        ]
      ],
      "dxfLowPrecision": "Avertissement:  Vous avez spécifié une précision inférieure pour le fichier DXF. Ceci peut entraîner une diminution de la précision du dessin.",
      "dxfNotSaved": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " objet non enregistré"
            ],
            "other": [
              0,
              " objets non enregistrés"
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
              " objet d'une présentation non ouvert"
            ],
            "other": [
              0,
              " objets de présentations non ouverts"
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
              "Impossible de lire ",
              0,
              " objet."
            ],
            "other": [
              "Impossible de lire ",
              0,
              " objets."
            ]
          }
        ]
      ],
      "fileError": {
        "invalidJson": "Le fichier n'est pas un JSON valide.",
        "unrecognised": "Fichier de dessin non reconnu.",
        "notADrawing": "Ce fichier n'est pas un dessin MellowCAD.",
        "newerVersion": "Ce dessin a été créé avec une version plus récente de MellowCAD. Mettez-le à jour pour l'ouvrir."
      },
      "clipboardEmpty": "Le Presse-papiers est vide.",
      "noUnusedBlocks": "Aucun bloc non utilisé.",
      "blocksPurged": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " bloc purgé."
            ],
            "other": [
              0,
              " blocs purgés."
            ]
          }
        ]
      ],
      "purgeSettings": "Eléments imbriqués = Inactivé    Données orphelines = Inactivé",
      "deletingBlock": [
        "Suppression de bloc \"",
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
              " bloc supprimé(s)."
            ],
            "other": [
              0,
              " bloc supprimé(s)."
            ]
          }
        ]
      ],
      "noUnreferencedBlocks": "Aucun élément blocs sans référence trouvé.",
      "deletingLinetype": [
        "Suppression de type de ligne \"",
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
              " type de ligne supprimé(s)."
            ],
            "other": [
              0,
              " types de lignes supprimé(s)."
            ]
          }
        ]
      ],
      "noUnreferencedLinetypes": "Aucun élément types de lignes sans référence trouvé.",
      "noBlocks": "Aucun bloc défini.",
      "blockUndefined": [
        "Bloc \"",
        [
          "name"
        ],
        "\" non défini."
      ],
      "insertXref": "** Erreur: impossible d' INSERER une Xréf. Utilisez XREF AJouter.",
      "hatchPatternUnknown": "Nom du motif de hachures inconnu.",
      "hatchObjectRequired": "L'objet sélectionné doit être un objet de hachures.",
      "hatchObjectsRemoved": [
        [
          "count"
        ],
        " objets supprimés du jeu de sélection."
      ],
      "hatchTooDense": "Les hachures sont trop denses ou la taille des discontinuités est trop petite.",
      "hatchNoBoundary": "Auncun contour de hachures correct n'a été trouvé.",
      "noBoundaryToUndo": "Il n'y a pas de contour à annuler.",
      "areaAlreadySpecified": "Cette zone a déjà été spécifiée.",
      "unableToHatchBoundary": "Impossible de hachurer la zone.",
      "pointOnObject": "Le point est sur un objet.",
      "textStyleUndefined": [
        "Impossible de trouver le style de texte \"",
        [
          "name"
        ],
        "\"."
      ],
      "textJustifyOptions": [
        "Entrez une option [",
        [
          "keywords"
        ],
        "]:"
      ],
      "attributeModes": [
        "Modes d'attribut courants:\nInvisible=",
        [
          "invisible",
          1,
          {
            "yes": "O",
            "other": "N"
          }
        ],
        "  Constant=",
        [
          "constant",
          1,
          {
            "yes": "O",
            "other": "N"
          }
        ],
        "  Vérifier=",
        [
          "verify",
          1,
          {
            "yes": "O",
            "other": "N"
          }
        ],
        "  Prédéfini=",
        [
          "preset",
          1,
          {
            "yes": "O",
            "other": "N"
          }
        ],
        "  Verrouiller la position=",
        [
          "lockPosition",
          1,
          {
            "yes": "O",
            "other": "N"
          }
        ],
        "  Annotatif=N  Multiligne=N"
      ],
      "enterAttributeValues": "Entrez la valeur des attributs.",
      "verifyAttributeValues": "Vérifiez la valeur des attributs.",
      "explodeRejected": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " n'a pas pu être décomposé."
            ],
            "other": [
              0,
              " n'ont pas pu être décomposés."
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
              " était une référence externe."
            ],
            "other": [
              0,
              " étaient des références externes."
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
              " a été inséré plusieurs fois."
            ],
            "other": [
              0,
              " ont été insérés plusieurs fois."
            ]
          }
        ]
      ],
      "requiresNumberOrTwoCorners": "Nécessite un nombre ou deux coins 2D.",
      "explodeLostWidth": "Les informations relatives à la largeur ont été perdues lors de la décomposition de cette polyligne.\nLa commande ANNULER les restaurera.",
      "explodeCannot": [
        "Impossible de décomposer ",
        [
          "name"
        ]
      ],
      "noneFound": "Rien trouvé.",
      "massPropRegionsIgnored": [
        [
          "count",
          2,
          {
            "=1": [
              0,
              " région ignorée."
            ],
            "other": [
              0,
              " régions ignorées."
            ]
          }
        ]
      ],
      "massPropNoneSelected": "Pas de solides ou de régions sélectionnés.",
      "massPropNothingSelected": "Rien de sélectionné.",
      "massPropUnableToOpen": [
        "Impossible d'ouvrir le fichier ",
        [
          "name"
        ],
        " de propriétés mécaniques et de surfaces."
      ],
      "massPropRegions": [
        "\n ----------------   REGIONS   ---------------- \n\nAire:                    ",
        [
          "area"
        ],
        " \nPérimètre:               ",
        [
          "perimeter"
        ],
        " \nZone de contour:      X: ",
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
        " \nCentre de gravité:    X: ",
        [
          "x"
        ],
        " \n                      Y: ",
        [
          "y"
        ],
        " \nMoments d'inertie:    X: ",
        [
          "momentX"
        ],
        "  \n                      Y: ",
        [
          "momentY"
        ],
        "  \nProduit d'inertie:   XY: ",
        [
          "productXY"
        ],
        "  \nRayons de giration:   X: ",
        [
          "radiusX"
        ],
        " \n                      Y: ",
        [
          "radiusY"
        ],
        " \nMoments principaux et directions X-Y autour du centre de gravité:\n                      I: ",
        [
          "i"
        ],
        " le long de [",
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
        " le long de [",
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
        "\n ----------------   REGIONS   ---------------- \n\nAire:                    ",
        [
          "area"
        ],
        " \nPérimètre:               ",
        [
          "perimeter"
        ],
        " \nZone de contour:         X: ",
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
        " \nCentre de gravité:             X: ",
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
        "\n ----------------   SOLIDES   ---------------- \n\nMasse:                   ",
        [
          "mass"
        ],
        " \nVolume:                  ",
        [
          "volume"
        ],
        " \nZone de contour:      X: ",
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
        " \nCentre de gravité:    X: ",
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
        " \nMoments d'inertie:    X: ",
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
        "  \nProduits d'inertie:  XY: ",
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
        "  \nRayon de giration:    X: ",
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
        " \nMoments principaux et directions X-Y-Z autour du centre de gravité:\n                      I: ",
        [
          "i"
        ],
        " le long de [",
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
        " le long de [",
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
        " le long de [",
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
      "noneFoundToConvert": "Rien trouvé.",
      "onlySplineFittedPolylines": "Seules les polylignes encadrées peuvent être converties en splines.",
      "unableToConvertSelectedObject": "Impossible de convertir l'objet choisi.",
      "currentUcsName": [
        "Nom du SCU courant:  ",
        [
          "kind",
          1,
          {
            "world": "*GENERAL*",
            "unnamed": "*AUCUN NOM*",
            "top": "*HAUT*",
            "bottom": "*BAS*",
            "front": "*AVANT*",
            "back": "*ARRIERE*",
            "left": "*GAUCHE*",
            "right": "*DROITE*",
            "other": [
              [
                "name"
              ]
            ]
          }
        ]
      ],
      "listedUcsName": [
        "Nom du SCU courant: ",
        [
          "kind",
          1,
          {
            "world": "*GENERAL*",
            "unnamed": "*SANS NOM*",
            "top": "*HAUT*",
            "bottom": "*BAS*",
            "front": "*AVANT*",
            "back": "*ARRIERE*",
            "left": "*GAUCHE*",
            "right": "*DROITE*",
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
      "savedUcsHeader": "Systèmes de coordonnées enregistrés:",
      "savedUcsEntry": [
        "\"",
        [
          "name"
        ],
        "\"\n     Origine = <",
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
        ">, Axe X   = <",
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
        ">\n     Axe Y   = <",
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
        ">, Axe Z   = <",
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
        "Impossible de trouver le SCU \"",
        [
          "name"
        ],
        "\"."
      ],
      "planUcsNotFound": [
        "Impossible de trouver le SCU \"",
        [
          "name"
        ],
        "\"."
      ],
      "noMatchingUcs": "  Pas de SCU trouvé.",
      "ucsDeleted": [
        [
          "count"
        ],
        " ",
        [
          "count",
          2,
          {
            "one": "Nom",
            "other": "Noms"
          }
        ],
        " de SCU effacé(s)."
      ],
      "invalidUcsName": "Nom SCU incorrect.",
      "coincidentWithFirstPoint": "Identique au premier point",
      "pointsAreColinear": "Les points sont colinéaires.",
      "pointsAreCoincident": "Les points sont confondus.",
      "noSolidSurfaceOrMesh": "Aucun solide ou maillage ni aucune surface 3D n'ont été détectés.",
      "ucsNoCoordinateSystem": "Cet objet ne définit pas un système de coordonnées.",
      "polyline3dNoCoordinateSystem": "3D Polyligne objet ne définit pas un système de coordonnées",
      "zAxisNotSupported": "L'option d'axe Z n'est pas prise en charge pour l'objet sélectionné.",
      "noPreviousUcs": "Aucun système de coordonnées préalablement enregistré.",
      "everythingUndone": "Tout a été annulé",
      "nothingToUndo": "Rien à annuler",
      "nothingToRedo": "Rien à rétablir",
      "everythingRedone": "Tout a été rétabli",
      "redoMustFollowUndo": "La commande RETABLIR doit être exécutée directement après la commande U ou ANNULER.",
      "alreadyRedone": "La dernière opération ANNULER a déjà été relancée.",
      "undoSettings": [
        "Paramètres courants: Auto = ",
        [
          "auto",
          1,
          {
            "on": "Activé",
            "other": "Inactivé"
          }
        ],
        ", Contrôle = ",
        [
          "control",
          1,
          {
            "all": "Tous",
            "one": "Un",
            "other": "Rien"
          }
        ],
        ", Associer = ",
        [
          "combine",
          1,
          {
            "yes": "Oui",
            "other": "Non"
          }
        ],
        ", Calque = ",
        [
          "layer",
          1,
          {
            "yes": "Oui",
            "other": "Non"
          }
        ]
      ],
      "markEncountered": "Marque rencontrée",
      "startOfGroup": "Départ du groupe rencontré.\nVous devez entrer ANNULER Fin pour remonter davantage.",
      "undoGroup": "GROUPE",
      "undoListGroup": "Groupe de commandes",
      "undoListMark": "- Marque -",
      "dropGeometryStep": "DROPGEOM GROUPE",
      "menuStep": [
        [
          "command"
        ],
        " GROUPE"
      ],
      "emptyMenuStep": [
        "GROUPE ",
        [
          "command"
        ]
      ],
      "shortcutMenuEntry": [
        [
          "entry",
          1,
          {
            "erase": "Effacer",
            "move": "Déplacer",
            "copySelection": "Copier la sélection",
            "scale": "Echelle",
            "rotate": "Rotation",
            "deselectAll": "Tout désélectionner",
            "properties": "Propriétés",
            "pan": "Panoramique",
            "cut": "Couper",
            "copy": "Copier",
            "copyBase": "Copier avec point de base",
            "paste": "Coller",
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
            "copyBase": "Ctrl+Maj+C",
            "paste": "Ctrl+V",
            "other": ""
          }
        ]
      ],
      "menuItemStep": "GROUPE élément de menu",
      "intelliZoomStep": "INTELLIZOOM",
      "intelliPanStep": "INTELLIPAN",
      "viewCubeStep": "'.VIEWCUBEACTION",
      "layerManagerStep": "'.-CALQUE",
      "changePropertiesStep": "CHPROP",
      "modifyPropertyStep": "Modify Property",
      "gripEditStep": "Edition à l'aide des poignées",
      "uDisabled": "Commande U désactivée. Utilisez la commande ANNULER pour l'activer",
      "redoDisabled": [
        [
          "command",
          1,
          {
            "mredo": "Les commandes RETABLIR et REPETER sont désactivées.",
            "other": "Commande RETABLIR désactivée"
          }
        ],
        ". Utilisez ANNULER, option Contrôle pour l'activer."
      ],
      "requiresIntegerValueOrKeyword": [
        "Nécessite une valeur positive ",
        [
          "value"
        ],
        "., ou une option."
      ],
      "requiresIntegerBetweenOrKeyword": [
        "Nécessite un entier entre ",
        [
          "min"
        ],
        " et ",
        [
          "max"
        ],
        ", ou une option."
      ],
      "yesOrNoPlease": "Oui ou Non, s'il vous plaît.",
      "requiresDistanceNumberXOrKeyword": "Nécessite une distance, une valeur X ou une option.",
      "noPreviousView": "Pas de vue précédente enregistrée.",
      "currentLinetype": [
        "Type de ligne courant:   \"",
        [
          "name"
        ],
        "\""
      ],
      "linetypeByLayer": "DuCalque",
      "linetypeNotFound": [
        "Le type de ligne \"",
        [
          "name"
        ],
        "\" n'a pas été trouvé dans acad.lin.\nVous pouvez utiliser l'option \"Charger\" pour le charger depuis un autre fichier."
      ],
      "loadedLinetypes": "Dubloc, Ducalque ou l'un des types de ligne chargés:",
      "linetypeColumns": "      Nom           Description\n---------------- ------------------",
      "linetypesInFile": [
        "Types de lignes définis dans le fichier ",
        [
          "file"
        ],
        ":"
      ],
      "fileLinetypeColumns": "      Nom           Description\n---------------- ------------------",
      "solidLine": "Lignes solides",
      "noMatchingLinetypes": "  Pas de type de ligne correspondant trouvé.",
      "linetypeLoaded": [
        "Type de ligne \"",
        [
          "name"
        ],
        "\" chargé."
      ],
      "linetypeReloaded": [
        "Type de ligne \"",
        [
          "name"
        ],
        "\" rechargé."
      ],
      "noLinetypesInFile": [
        "Type(s) de ligne inexistant(s) dans le fichier ",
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
        "\": Impossible de trouver le fichier."
      ],
      "invalidColorNumber": "Numéro de couleur incorrect.",
      "tagCannotBeNull": "L'étiquette ne peut pas être nulle",
      "attdefTextStyle": [
        "Style de texte courant:  \"",
        [
          "style"
        ],
        "\"  Hauteur du texte:  ",
        [
          "height"
        ],
        "  Justifier:  ",
        [
          "justify"
        ]
      ],
      "blockConversion": "Paramètres courants: Conversion d'objet = Convertir",
      "invalidBlockName": "Nom bloc incorrect.",
      "invalidNewBlockName": "Nom bloc incorrect.",
      "blockReferencesItself": [
        "Le bloc \"",
        [
          "name"
        ],
        "\" se réfère à lui-même"
      ],
      "blockRedefined": [
        "Le bloc \"",
        [
          "name"
        ],
        "\" est redéfini."
      ],
      "blockIsXref": [
        "\"",
        [
          "name"
        ],
        "\" est un Xréf. Il ne peut pas être redéfini."
      ],
      "zBaseNotZero": "ATTENTION, la coordonnée Z du point de base est différente de 0.",
      "definedBlocks": "Blocs définis:",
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
        "   Xréf: introuvable"
      ],
      "blockCounts": [
        "Blocs     Références  Blocs       Blocs\nUtilisat. Externes    Dépendants  Sans nom\n",
        [
          "user"
        ],
        "     ",
        [
          "external"
        ],
        "      ",
        [
          "dependent"
        ],
        "       ",
        [
          "unnamed"
        ]
      ],
      "insertBlockCounts": [
        "Blocs     Blocs\nUtilisat  Sans nom\n",
        [
          "user"
        ],
        "     ",
        [
          "unnamed"
        ]
      ],
      "rectangleModes": [
        "Modes rectangle courants:",
        [
          "corners",
          1,
          {
            "chamfer": [
              "  Chanfrein=",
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
              "  Elévation=",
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
              "  Raccord=",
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
              "  Epaisseur=",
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
              "  Largeur=",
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
              "  Rotation=",
              [
                "rotation"
              ]
            ],
            "other": ""
          }
        ]
      ],
      "textEditSettings": [
        "Paramètres courants: Mode d'édition = ",
        [
          "mode",
          1,
          {
            "single": "Unique",
            "other": "Multiple"
          }
        ]
      ],
      "totalArea": [
        "Aire totale = ",
        [
          "total"
        ]
      ],
      "areaReport": [
        "Aire = ",
        [
          "area"
        ],
        ", ",
        [
          "measured",
          1,
          {
            "circumference": "Circonférence",
            "length": "Longueur",
            "other": "Périmètre"
          }
        ],
        " = ",
        [
          "around"
        ]
      ],
      "objectHasNoArea": "L'objet sélectionné n'a pas d'aire",
      "polylineWidthIgnored": "L'épaisseur de la polyligne est ignorée dans le calcul de l'aire.",
      "allSegmentsUndone": "Tous les segments ont déjà été annulés.",
      "polyline3dNotLevel": "Les sommets de la polyligne 3D ont des coordonnées Z différentes.",
      "all3dSegmentsUndone": "Tous les segments ont déjà été annulés.",
      "distanceTotal": [
        "Distance = ",
        [
          "value"
        ]
      ],
      "distanceReport": [
        "Distance = ",
        [
          "distance"
        ],
        ",  Angle dans le plan XY = ",
        [
          "angleInPlane"
        ],
        ",  Angle avec le plan XY = ",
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
      "linesNonCoplanar": "Les lignes ne sont pas coplanaires.",
      "lineAndPolylineNonCoplanar": "La ligne et la polyligne ne sont pas coplanaires.",
      "twoEntitiesNonCoplanar": "Deux objets ne sont pas coplanaires.",
      "cannotFilletBetween": "Impossible de raccorder ces deux objets.",
      "noValidFillet": [
        "Pas de raccord valable avec le rayon ",
        [
          "radius"
        ]
      ],
      "cannotFilletItself": "L'objet ne peut pas être raccordé à lui-même.",
      "chamferNot3dPolyline": "  Les objets 3D Polyligne ne peuvent pas être chanfreinées.",
      "filletNot3dPolyline": "  Les objets 3D Polyligne ne peuvent pas être raccordées.",
      "collinearCannotFillet": "Les lignes colinéaires ne peuvent pas être raccordées.",
      "capNeedsLineOrRay": "Le premier objet doit être une ligne ou une demi-droite pour créer le raccord.",
      "startPointMustDiffer": "Le point de départ doit être différent du sommet",
      "noUsableObjectSelected": "Objet sélectionné inutilisable",
      "collinearCannotChamfer": "Les lignes colinéaires ne peuvent pas être chanfreinées.",
      "cannotChamferItself": "L'objet ne peut pas être chanfreiné par rapport à lui-même.",
      "segmentsNotConsecutive": "Les lignes faisant partie de polylignes doivent être consécutives ou séparées par un segment",
      "notA2dPolyline": "L'objet choisi n'est pas une polyligne 2D",
      "cornersSkipped": [
        [
          "parallel",
          2,
          {
            "=0": "",
            "one": [
              0,
              " était parallèle(s)    "
            ],
            "other": [
              0,
              " étaient parallèle(s)    "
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
              " était trop courte(s)    "
            ],
            "other": [
              0,
              " étaient trop courte(s)    "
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
              " était divergente(s)    "
            ],
            "other": [
              0,
              " étaient divergente(s)    "
            ]
          }
        ]
      ],
      "invalid": "*Incorrect*",
      "styleNameInUse": [
        "Un ",
        [
          "table",
          1,
          {
            "dimension": "style de cote",
            "other": "style de texte"
          }
        ],
        " nommé \"",
        [
          "name"
        ],
        "\" existe déjà."
      ],
      "currentDimStyle": [
        "Style de cote courant: ",
        [
          "name"
        ],
        "   Annotatif: Non"
      ],
      "dimStyleOfDimension": [
        "Style de cote: ",
        [
          "name"
        ]
      ],
      "unknownDimStyle": "Style de cote inconnu.",
      "namedDimStyles": "Nom du style de cote:",
      "noMatchingDimStyles": "  Style de cote correspondant non trouvé.",
      "splineSettingsFit": [
        "Paramètres courants: Méthode=Ajustement   Noeuds=",
        [
          "knots",
          1,
          {
            "chord": "Corde",
            "sqrtChord": "Racine carrée",
            "other": "Uniforme"
          }
        ]
      ],
      "splineSettingsCv": [
        "Paramètres courants: Méthode=SC   Degré=",
        [
          "degree"
        ]
      ],
      "requiresIntegerBetween": [
        "Nécessite un entier entre ",
        [
          "min"
        ],
        " et ",
        [
          "max"
        ],
        "."
      ],
      "commandCompletelyUndone": "La commande a été annulée complètement.",
      "commandCompletelyUndoneShort": "La commande a été annulée complètement.",
      "linesParallel": "Les lignes sont parallèles",
      "linesDiverge": "Les lignes divergent",
      "filletRadiusTooLarge": "Le Rayon du raccord est trop large",
      "chamferDistanceTooLarge": "Le Distance de chanfrein est trop large",
      "cannotChamferArcSegments": "Impossible de chanfreiner les segments arcs d'une polyligne.",
      "chamferRequiresLines": "Chanfrein nécessite deux lignes (pas de segment d'arc)",
      "cannotFilletBetweenThese": "Impossible de raccorder ces deux objets.",
      "filletRequiresObjects": "Raccord nécessite deux lignes, arcs, ou cercles",
      "filletRequiresNotBlocks": "Raccord nécessite deux lignes, arcs, ou cercles (pas de référence de bloc)",
      "filletRequiresNotTables": "Raccord nécessite deux lignes, arcs, ou cercles (aucun objet tableau)",
      "filletRequiresNotDimensions": "Raccord nécessite deux lignes, arcs, ou cercles (pas les cotes)",
      "unableToFilletCurves": "Impossible de raccorder les courbes.",
      "noValidCurveFillet": [
        "Pas de raccord valable avec le rayon ",
        [
          "radius"
        ]
      ],
      "entitiesNonCoplanar": "Les objets sont gauches.",
      "chamferRequiresTwoLines": "Chanfrein nécessite deux lignes",
      "chamferRequiresNotBlocks": "Chanfrein nécessite deux lignes (pas de référence de bloc)",
      "chamferRequiresNotTables": "Chanfrein nécessite deux lignes (aucun objet tableau)",
      "chamferRequiresNotDimensions": "Chanfrein nécessite deux lignes (pas les cotes)",
      "cannotChamferBetween": "Ne peut pas chanfreiner entre ces deux objets.",
      "linesChamfered": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " ligne était chanfreinée"
            ],
            "other": [
              0,
              " lignes étaient chanfreinée(s)"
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
              " ligne était raccordée"
            ],
            "other": [
              0,
              " lignes étaient raccordée(s)"
            ]
          }
        ]
      ],
      "nothingJoined": [
        "0 objet joint, ",
        [
          "count",
          2,
          {
            "one": [
              0,
              " objet supprimé"
            ],
            "other": [
              0,
              " objets supprimés"
            ]
          }
        ],
        " de l'opération"
      ],
      "linesJoined": [
        [
          "count"
        ],
        " lignes jointes dans 1 ligne",
        [
          "discarded",
          2,
          {
            "=0": "",
            "one": [
              ", ",
              0,
              " objet supprimé de l'opération"
            ],
            "other": [
              ", ",
              0,
              " objets supprimés de l'opération"
            ]
          }
        ]
      ],
      "arcsJoined": [
        [
          "count"
        ],
        " arcs joints dans 1 arc",
        [
          "discarded",
          2,
          {
            "=0": "",
            "one": [
              ", ",
              0,
              " objet supprimé de l'opération"
            ],
            "other": [
              ", ",
              0,
              " objets supprimés de l'opération"
            ]
          }
        ]
      ],
      "arcsJoinedIntoCircle": [
        [
          "count"
        ],
        " arcs joints et convertis en cercle",
        [
          "discarded",
          2,
          {
            "=0": "",
            "one": [
              ", ",
              0,
              " objet supprimé de l'opération"
            ],
            "other": [
              ", ",
              0,
              " objets supprimés de l'opération"
            ]
          }
        ]
      ],
      "objectsConvertedToPolylines": [
        [
          "count"
        ],
        " objets convertis en ",
        [
          "polylines",
          2,
          {
            "one": [
              0,
              " polyligne"
            ],
            "other": [
              0,
              " polylignes"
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
              " objet supprimé de l'opération"
            ],
            "other": [
              ", ",
              0,
              " objets supprimés de l'opération"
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
              " segment joint"
            ],
            "other": [
              0,
              " segments joints"
            ]
          }
        ],
        " dans 1 polyligne",
        [
          "discarded",
          2,
          {
            "=0": "",
            "one": [
              ", ",
              0,
              " objet supprimé de l'opération"
            ],
            "other": [
              ", ",
              0,
              " objets supprimés de l'opération"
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
              " segment joint dans ",
              [
                "polylines",
                2,
                {
                  "one": [
                    0,
                    " polyligne 3D"
                  ],
                  "other": [
                    0,
                    " polylignes 3D"
                  ]
                }
              ]
            ],
            "other": [
              0,
              " segments joints dans ",
              [
                "polylines",
                2,
                {
                  "one": [
                    0,
                    " polyligne 3D"
                  ],
                  "other": [
                    0,
                    " polylignes 3D"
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
            "one": [
              ", ",
              0,
              " objet supprimé de l'opération"
            ],
            "other": [
              ", ",
              0,
              " objets supprimés de l'opération"
            ]
          }
        ]
      ],
      "ellipticalArcsJoined": [
        [
          "count"
        ],
        " arcs elliptiques joints dans 1 arc",
        [
          "discarded",
          2,
          {
            "=0": "",
            "one": [
              ", ",
              0,
              " objet supprimé de l'opération"
            ],
            "other": [
              ", ",
              0,
              " objets supprimés de l'opération"
            ]
          }
        ]
      ],
      "objectsJoinedIntoSplines": [
        [
          "count"
        ],
        " objets joints dans ",
        [
          "splines",
          2,
          {
            "one": [
              0,
              " spline"
            ],
            "other": [
              0,
              " splines"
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
              " objet supprimé de l'opération"
            ],
            "other": [
              ", ",
              0,
              " objets supprimés de l'opération"
            ]
          }
        ]
      ],
      "objectsConvertedToSplines": [
        [
          "count"
        ],
        " objets convertis en ",
        [
          "splines",
          2,
          {
            "one": [
              0,
              " spline"
            ],
            "other": [
              0,
              " splines"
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
              " objet supprimé de l'opération"
            ],
            "other": [
              ", ",
              0,
              " objets supprimés de l'opération"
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
              " objet joint"
            ],
            "other": [
              0,
              " objets joints"
            ]
          }
        ],
        " à la source",
        [
          "discarded",
          2,
          {
            "=0": "",
            "one": [
              ", ",
              0,
              " objet supprimé de l'opération"
            ],
            "other": [
              ", ",
              0,
              " objets supprimés de l'opération"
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
              " arc elliptique joint"
            ],
            "other": [
              0,
              " arcs elliptiques joints"
            ]
          }
        ],
        " à la source",
        [
          "discarded",
          2,
          {
            "=0": "",
            "one": [
              ", ",
              0,
              " objet supprimé de l'opération"
            ],
            "other": [
              ", ",
              0,
              " objets supprimés de l'opération"
            ]
          }
        ]
      ],
      "ellipseClosed": "Ellipse correctement fermée.",
      "currentViewDirection": [
        "Direction de la vue courante:  VIEWDIR=",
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
      "switchingToWcs": "*** Commute vers le SCG ***",
      "returningToUcs": "*** Retourne au SCU ***",
      "invalidInputTryAgain": "Entrée incorrecte. Réessayez.",
      "regeneratingModel": "Régénération du modèle.",
      "regenQueued": "Régénération en file d'attente.",
      "requiresRegen": "** Régénération nécessaire, commande transparente impossible.",
      "viewUcsSaved": "VUESCU = 1  SCU sera enregistré avec la vue",
      "savedViewsHeader": "Vues enregistrées:",
      "viewListHeader": [
        [
          "column"
        ],
        "  Espace"
      ],
      "viewNameColumn": "Nom de la vue",
      "viewModelSpace": "o",
      "noMatchingViews": "  Pas de vue correspondante trouvée.",
      "noMatchingViewNames": "Pas de nom de vue correspondant trouvé.",
      "invalidViewName": "Nom vue incorrect.",
      "viewNotFound": [
        "Impossible de trouver le vue \"",
        [
          "name"
        ],
        "\"."
      ],
      "panExit": "Appuyez sur Entrée ou Echap pour sortir ou cliquez avec le bouton droit de la souris pour afficher le menu contextuel.",
      "orbitExit": "Appuyez sur Entrée ou Echap pour sortir ou cliquez avec le bouton droit de la souris pour afficher le menu contextuel.",
      "requiresTwoPointsOrDisplacement": "Nécessite deux points ou un déplacement suivi de ENTREE.",
      "currentOsnapModes": [
        "Modes accrobj courants: ",
        [
          "modes"
        ]
      ],
      "osnapModeName": [
        [
          "mode",
          1,
          {
            "endpoint": "Extr",
            "midpoint": "Mil",
            "center": "Cen",
            "node": "Nod",
            "quadrant": "Qua",
            "intersection": "Int",
            "insertion": "Ins",
            "perpendicular": "Per",
            "tangent": "Tan",
            "nearest": "Pro",
            "apparentIntersection": "Proj",
            "extension": "Exte",
            "other": "Par"
          }
        ]
      ],
      "currentLineweight": [
        "Epaisseur de lignes courante: ",
        [
          "value"
        ]
      ],
      "pointingEdgeOn": "Il est interdit de pointer dans un SCU vu par la tranche.",
      "circleDoesNotExist": "Le cercle n'existe pas.",
      "radiusMustBeNonZero": "Le rayon doit être différent de zéro.",
      "noLineOrArcToContinue": "Pas de ligne ou d'arc pour continuer.",
      "allLineSegmentsUndone": "Tous les segments ont déjà été annulés.",
      "zeroLengthLineCreated": [
        "Ligne de longueur 0 créée à (",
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
      "positiveNonzero": "La valeur doit être positive et non nulle.",
      "parameterCannotBeZero": "Le paramètre ne peut pas être défini sur 0. Entrez une valeur différente de zéro ou une expression.",
      "areaPositiveNonzero": "La valeur doit être positive et non nulle.",
      "valueMustBePositive": "La valeur doit être positive.",
      "valueMustBeNonzero": "La valeur doit être différente de zéro.",
      "x2dCornerPointOrKeyword": "Xun coin 2D ou une option.",
      "previousDirectionNotUcsParallel": [
        "Direction précédente non parallèle au SCU, en utilisant ",
        [
          "angle"
        ],
        "."
      ],
      "lineweightRequired": "Une valeur doit être exprimée en unités d'épaisseur de lignes.",
      "lineweightRounded": [
        "Epaisseur des lignes arrondie à la valeur valable la plus proche ",
        [
          "value"
        ]
      ],
      "invalidLineweightNumber": "Valeur de l'épaisseur de ligne non valable.",
      "lineweightNone": "Aucun",
      "lineweightByLayer": "DUCALQUE",
      "lineweightListByLayer": "DuCalque",
      "colorRequired": "Nécessite un numéro ou un nom de couleur standard.",
      "invalidTrueColor": "Couleur non valide. Entrez trois valeurs comprises entre 0 et 255, séparées par une virgule.",
      "invalidOsnapModes": "Modes incorrects d'accrochage aux objets.",
      "invalidPoint": "Point incorrect.",
      "snapNotFound": [
        "Aucun(e) ",
        [
          "snap",
          1,
          {
            "endpoint": "Extrémité ",
            "midpoint": "Milieu ",
            "center": "Centre ",
            "quadrant": "Quadrant ",
            "intersection": "INtersection ",
            "insertion": "Insertion ",
            "perpendicular": "PErpendiculaire ",
            "other": ""
          }
        ],
        "trouvé pour le point spécifié."
      ],
      "invalidPoint2d": "Point 2D incorrect.",
      "pointOrKeywordRequired": "Point ou option nécessaire.",
      "point2dOrKeywordRequired": "Point 2D ou une entrée clavier.",
      "pointsMustBeDistinct": "Les deux points doivent être distincts.",
      "requiresDistance": [
        "Nécessite une distance numérique",
        [
          "keyword",
          1,
          {
            "yes": [
              [
                "points",
                1,
                {
                  "second": ", 2ème point, ou une entrée au clavier.",
                  "other": ", deux points, ou une entrée au clavier."
                }
              ]
            ],
            "other": [
              [
                "points",
                1,
                {
                  "second": " ou 2ème point.",
                  "other": " ou deux points."
                }
              ]
            ]
          }
        ]
      ],
      "requiresAngle": [
        "Nécessite un angle numérique correct",
        [
          "keyword",
          1,
          {
            "yes": [
              [
                "points",
                1,
                {
                  "second": ", 2ème point, ou une entrée au clavier.",
                  "other": ", deux points, ou une entrée au clavier."
                }
              ]
            ],
            "other": [
              [
                "points",
                1,
                {
                  "second": " ou 2ème point.",
                  "other": " ou deux points."
                }
              ]
            ]
          }
        ]
      ],
      "requiresNumber": [
        "Nécessite une valeur numérique",
        [
          "keyword",
          1,
          {
            "yes": " ou une option.",
            "other": "."
          }
        ]
      ],
      "requiresInteger": [
        "Nécessite une valeur entière",
        [
          "keyword",
          1,
          {
            "yes": " ou un mot-clé d'option.",
            "other": "."
          }
        ]
      ],
      "requiresRadius": "Nécessite un rayon ou un point sur la circonférence.",
      "requiresTangent": "Nécessite un mode d'accrochage TAN et la sélection d'un cercle, d'un arc ou d'une ligne.",
      "requiresTangentSelection": "*Utilisez le mode TAN et sélectionnez un cercle, un arc ou une ligne.",
      "invalidOptionKeyword": "Choix de l'option incorrect.",
      "ambiguousResponse": "Réponse ambiguë, clarifiez SVP...",
      "invalidSelection": "*Sélection non valable*",
      "expectsPointOr": [
        "Attend un point ou ",
        [
          "keywords"
        ]
      ],
      "textEditExpectsPoint": [
        "Attend un point ou Dernier/",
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
            "subobjects": "Fenêtre/Capture/BOîte/TRajet/SPolygone/CPolygone/Ajouter/Supprimer/Multiple/Précédent/annUler/AUto/uniQue/SOus-objet/Objet",
            "oneObject": "Fenêtre/Dernier/Capture/BOîte/TOUT/TRajet/SPolygone/CPolygone",
            "singleSet": "Fenêtre/Dernier/Capture/BOîte/TOUT/TRajet/SPolygone/CPolygone/Groupe",
            "pathCurve": "Fenêtre/Dernier/Capture/BOîte/TOUT/TRajet/SPolygone/CPolygone/Groupe/Précédent/AUto",
            "sweepPath": "Fenêtre/Dernier/Capture/BOîte/TOUT/TRajet/SPolygone/CPolygone/Groupe/Précédent/AUto/SOus-objet/Objet",
            "crossingObjects": "Fenêtre/Dernier/Capture/BOîte/TOUT/TRajet/SPolygone/CPolygone/Ajouter/Supprimer/Multiple/Précédent/annUler/AUto/uniQue",
            "wholeObjects": "Fenêtre/Dernier/Capture/BOîte/TOUT/TRajet/SPolygone/CPolygone/Groupe/Ajouter/Supprimer/Multiple/Précédent/annUler/AUto/uniQue",
            "faceSet": "Capture/TRajet/CPolygone",
            "other": "Fenêtre/Dernier/Capture/BOîte/TOUT/TRajet/SPolygone/CPolygone/Groupe/Ajouter/Supprimer/Multiple/Précédent/annUler/AUto/uniQue/SOus-objet/Objet"
          }
        ]
      ],
      "noObjectFound": "Pas d'objet trouvé",
      "arcCannotBeFull360": "Un arc ne peut pas décrire 360 degrés",
      "objectCannotBeBroken": "L'objet ne peut pas être coupé.",
      "cannotBreakBlock": "Impossible de couper le bloc",
      "cannotBreakClosedAtOnePoint": "Impossible de couper en un seul point une courbe périodique fermée.",
      "arrayType": [
        "Type = ",
        [
          "type",
          1,
          {
            "rectangular": "Rectangulaire",
            "polar": "Polaire",
            "other": "Trajectoire"
          }
        ],
        "  Associatif = Non"
      ],
      "arrayTypeAssociative": [
        "Type = ",
        [
          "type",
          1,
          {
            "rectangular": "Rectangulaire",
            "polar": "Polaire",
            "other": "Trajectoire"
          }
        ],
        "  Associatif = Oui"
      ],
      "requiresPositiveInteger": "Nécessite un entier positif non nul ou une option.",
      "requiresNonzero": "Requiert une valeur numérique différente de zéro.",
      "maximumItems": [
        "Maximum éléments = ",
        [
          "count"
        ]
      ],
      "pathCurveIsArrayed": "Les objets sélectionnés pour être mis en réseau ne doivent pas être sélectionnés en tant que courbe de trajectoire.",
      "filteredOut": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " a été filtré"
            ],
            "other": [
              0,
              " ont été filtrés"
            ]
          }
        ]
      ],
      "currentHatchPattern": [
        "Motif de hachures courant:  ",
        [
          "name"
        ]
      ],
      "selectingEverything": "Choisit tout...",
      "selectingEverythingVisible": "Sélection des éléments visibles...",
      "analyzingSelectedData": "Analyse des données sélectionnées...",
      "analyzingInternalIslands": "Analyse des îlots intérieurs...",
      "requiresDistanceOrNumberX": "Nécessite une distance (ou un nombre X).",
      "currentTextStyle": [
        "Style de texte courant:  \"",
        [
          "style"
        ],
        "\"  Hauteur de texte:  ",
        [
          "height"
        ],
        "  Annotatif:  Non  Justifier:  ",
        [
          "justify"
        ]
      ],
      "textJustifyName": [
        [
          "justify",
          1,
          {
            "center": "Centre",
            "right": "Droite",
            "middle": "Milieu",
            "tl": "HG",
            "tc": "HC",
            "tr": "HD",
            "ml": "MG",
            "mc": "MC",
            "mr": "MD",
            "bl": "BG",
            "bc": "BC",
            "br": "BD",
            "other": "Gauche"
          }
        ]
      ],
      "textStylesHeader": "Styles de texte:",
      "textStyleEntry": [
        "Nom du style: ",
        [
          "name"
        ],
        "  police de caractères: Arial\n   Hauteur: ",
        [
          "height"
        ],
        "  Facteur de largeur: ",
        [
          "width"
        ],
        "\n   Angle d'inclinaison: 0   Génération: Normal"
      ],
      "currentTextStyleName": [
        "Style de texte courant: ",
        [
          "name"
        ]
      ],
      "currentMTextStyle": [
        "Style de texte courant: \"",
        [
          "style"
        ],
        "\"  Hauteur de texte: ",
        [
          "height"
        ],
        "  Annotatif:  Non"
      ],
      "invalidStyleName": "Nom de style incorrect",
      "lineSpacingRange": [
        "Veuillez attribuer une valeur d'espacement des lignes comprise entre ",
        [
          "min"
        ],
        " (",
        [
          "minFactor"
        ],
        "x) et ",
        [
          "max"
        ],
        " (",
        [
          "maxFactor"
        ],
        "x), inclus."
      ],
      "invalidPointInput": "Le point spécifié est incorrect.",
      "invalidInputCapital": "Entrée incorrecte.",
      "nonAssociativeDimension": "La cote non associative a été créée.",
      "dimensionTextIs": [
        "Texte de cote = ",
        [
          "text"
        ]
      ],
      "expectsSingleObject": "Attend un objet unique.",
      "expectsCornerObject": [
        "Attend un point ou Fenêtre/Dernier/Capture/BOîte/TRajet/SPolygone/CPolygone/",
        [
          "set",
          1,
          {
            "fillet": "annUler/Polyligne/Rayon",
            "filletRadius": "Rayon]:",
            "chamfer": "annUler/Polyligne/DIstance",
            "other": "DIstance"
          }
        ]
      ],
      "lastKeyword": "Dernier",
      "groupKeyword": "Groupe",
      "noObjectSelected": "Aucun objet n'est sélectionné.",
      "notLineArcOrCircleToDimension": "L'objet sélectionné n'est pas une ligne, un arc ni un cercle.",
      "associativeDimensionRequired": "Cote associative linéaire, à cotes superposées ou angulaire requise.",
      "selectedObjectNotDimension": "L'objet sélectionné n'est pas une cote.",
      "notCircleOrArc": "L'objet sélectionné n'est ni un cercle ni un arc.",
      "notLineArcOrCircle": "L'objet sélectionné n'est pas une ligne, un arc ni un cercle.",
      "notALine": "L'objet sélectionné n'est pas une ligne.",
      "dimLinesParallel": "Lignes parallèles.",
      "negativeSpacing": "Valeur d'espacement incorrecte, la valeur d'espacement ne peut pas être négative.",
      "objectNotSpline": "L'objet sélectionné n'est pas une spline.",
      "splineReversed": "La spline a été inversée.",
      "splineMadeRational": "La spline n'est pas rationnelle. Rationalisation de celle-ci.",
      "cannotDeleteBeyond": "Ne peut pas supprimer au-delà.",
      "objectNotPolyline": "L'objet sélectionné n'est pas une polyligne",
      "expectsPolylineOr": "Attend un point ou Fenêtre/Dernier/Capture/BOîte/TOUT/TRajet/SPolygone/CPolygone/Multiple]:",
      "cannotJoinClosedPolyline": "Impossible de joindre à une polyligne fermée",
      "segmentsAddedToPolyline": [
        [
          "count"
        ],
        " segments ajoutés à la polyligne"
      ],
      "segmentsAddedToPolylines": [
        [
          "count"
        ],
        " segments ajoutés aux ",
        [
          "polylines"
        ],
        " polylignes"
      ],
      "joinTypeIs": [
        "Type de jointure = ",
        [
          "type",
          1,
          {
            "extend": "Prolonger",
            "add": "Ajouter un segment",
            "other": "Les deux (Prolonger ou Ajouter)"
          }
        ]
      ],
      "notAFitPoint": "Point incorrect.",
      "notAControlVertex": "Ce n'est pas un sommet de contrôle.",
      "allAdditionsUndone": "Tous les ajouts sont annulés.",
      "listObjectName": [
        [
          "name",
          1,
          {
            "line": "LIGNE",
            "point": "POINT",
            "circle": "CERCLE",
            "arc": "ARC",
            "ellipse": "ELLIPSE",
            "spline": "SPLINE",
            "lwpolyline": "LWPOLYLINE",
            "polyline": "POLYLIGNE",
            "vertex": "SOMMET",
            "endSequence": "SEQUENCE FIN",
            "text": "TEXT",
            "mtext": "MTEXT",
            "attdef": "DEFINITION DES ATTRIBUTS",
            "attribute": "ATTRIBUT",
            "dimension": "COTE",
            "hatch": "HATCH",
            "insert": "REFERENCE DE BLOC",
            "region": "REGION",
            "solid3d": "3DSOLID",
            "solid2d": "SOLIDE",
            "leader": "LEADER",
            "face3d": "FACE3D",
            "wipeout": "WIPEOUT",
            "image": "IMAGE",
            "table": "ACAD_TABLE",
            "mleader": "MULTILEADER",
            "xline": "XLINE",
            "ray": "RAY",
            "other": "RESEAU"
          }
        ]
      ],
      "listObject": [
        "                  ",
        [
          "name"
        ],
        "  Calque: \"",
        [
          "layer"
        ],
        "\""
      ],
      "listSpace": "                            Espace: Espace objet",
      "listColor": [
        "                   Couleur: ",
        [
          "color"
        ],
        "    Type de ligne: \"",
        [
          "linetype"
        ],
        "\""
      ],
      "listLineweight": [
        "                   Epaisseur de ligne: ",
        [
          "lineweight"
        ],
        " mm"
      ],
      "listThickness": [
        "                   Hauteur  = ",
        [
          "thickness"
        ]
      ],
      "listExtrusion": [
        "Direction d'extrusion relative au SCU:\n                   X=",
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
        "Direction d'extrusion par rapport au SCU:\n                   X=",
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
        "Direction d'extrusion relative au SCU:\n                   X=",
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
        "                de point, X=",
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
        "              vers point, X=",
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
        "                de point, X=",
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
        "                et point, X=",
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
        "               1er point, X=",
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
        "              2ème point, X=",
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
        "              3ème point, X=",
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
        "              4ème point, X=",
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
        "                 à point, X=",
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
            "yes": "Dans le SCU courant, ",
            "other": ""
          }
        ],
        "Longueur =",
        [
          "length"
        ],
        ",   Angle dans le plan XY = ",
        [
          "angle"
        ]
      ],
      "listLine3d": [
        "                  3D  Longueur  =",
        [
          "length"
        ],
        ",  Angle avec le plan XY = ",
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
        "                   point de base, X=",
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
        "                   direction unitaire, X=",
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
        "                   angle dans le plan XY =",
        [
          "angle"
        ]
      ],
      "listAngleFromXy": [
        "                   angle dans le plan XY =",
        [
          "angle"
        ]
      ],
      "listCenter": [
        "            centre point, X=",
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
        "            centre point, X=",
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
        "             rayon ",
        [
          "radius"
        ]
      ],
      "listLwRadius": [
        "              rayon ",
        [
          "radius"
        ]
      ],
      "listCircumference": [
        "     circonférence ",
        [
          "length"
        ]
      ],
      "listArea": [
        "              aire ",
        [
          "area"
        ]
      ],
      "listCircleArea": [
        "              aire ",
        [
          "area"
        ]
      ],
      "listStartAngle": [
        "            départ angle ",
        [
          "angle"
        ]
      ],
      "listEndAngle": [
        "               fin angle ",
        [
          "angle"
        ]
      ],
      "listLength": [
        "            longueur ",
        [
          "length"
        ]
      ],
      "listTotalAngle": [
        "             angle total ",
        [
          "angle"
        ]
      ],
      "listCurveArea": [
        "                             Aire: ",
        [
          "area"
        ]
      ],
      "listEllipseArea": [
        "                             Aire: ",
        [
          "area"
        ]
      ],
      "listCurveCircumference": [
        "                    Circonférence: ",
        [
          "length"
        ]
      ],
      "listCurveLength": [
        "                         Longueur: ",
        [
          "length"
        ]
      ],
      "listEllipseCenter": [
        "                           Centre: X = ",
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
        "                        Grand axe: X = ",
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
        "                        Petit axe: X = ",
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
        "                  Point de départ: X = ",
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
        "                  Point d'arrivée: X = ",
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
        "                  Angle de départ: ",
        [
          "angle"
        ]
      ],
      "listEllipseEndAngle": [
        "                  Angle d'arrivée: ",
        [
          "angle"
        ]
      ],
      "listEllipseRatio": [
        "                  Rapport des rayons: ",
        [
          "ratio"
        ]
      ],
      "listSplineOrder": [
        "                            Ordre: ",
        [
          "order"
        ]
      ],
      "listSplineProperties": [
        "                       Propriétés: ",
        [
          "planar",
          1,
          {
            "yes": "Plane,",
            "other": "Gauche,"
          }
        ],
        " ",
        [
          "rational",
          1,
          {
            "yes": "Rationnelle,",
            "other": "Non rationnelle,"
          }
        ],
        " ",
        [
          "periodic",
          1,
          {
            "yes": "Périodique",
            "other": "Non périodique"
          }
        ]
      ],
      "listSplineRange": [
        "                 Fourchette paramétrique: Début",
        [
          "start"
        ],
        "\n                                     Fin",
        [
          "end"
        ]
      ],
      "listSplineControlCount": [
        "         Nombre de points de contrôle: ",
        [
          "count"
        ]
      ],
      "listSplineControlPoints": [
        "                  Points de contrôle: X = ",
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
        "                                   Poids",
        [
          "weight"
        ]
      ],
      "listSplineFitCount": [
        "             Nombre de points de lissage: ",
        [
          "count"
        ]
      ],
      "listSplineFitPoints": "                  Données utilisateur: Points de lissage",
      "listSplineTolerance": [
        "              Tolérance du point de lissage: ",
        [
          "tolerance"
        ]
      ],
      "listSplineStartTangent": "                                   Départ tangente",
      "listSplineEndTangent": "                                   Fin tangente",
      "listLwState": [
        [
          "closed",
          1,
          {
            "yes": "             Fermée",
            "other": "            Ouverte"
          }
        ]
      ],
      "listLwThickness": [
        "          Epaisseur ",
        [
          "thickness"
        ]
      ],
      "listLwConstantWidth": [
        "Epaisseur constante ",
        [
          "width"
        ]
      ],
      "listLwArea": [
        "               aire   ",
        [
          "area"
        ]
      ],
      "listLwLength": [
        "           longueur   ",
        [
          "length"
        ]
      ],
      "listLwPerimeter": [
        "         périmètre   ",
        [
          "length"
        ]
      ],
      "listLwPoint": [
        "          au niveau du point  X=",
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
        "épaisseur de départ ",
        [
          "width"
        ]
      ],
      "listEndingWidth": [
        "   épaisseur de fin ",
        [
          "width"
        ]
      ],
      "listPolylineStartingWidth": [
        "  Largeur de départ ",
        [
          "width"
        ]
      ],
      "listPolylineEndingWidth": [
        "    Largeur de fin ",
        [
          "width"
        ]
      ],
      "listVertexEndingWidth": [
        "    largeur de fin ",
        [
          "width"
        ]
      ],
      "listBulge": [
        "           courbure ",
        [
          "bulge"
        ]
      ],
      "listVertexBulge": [
        "          courbure ",
        [
          "bulge"
        ]
      ],
      "listLwCenter": [
        "             centre  X=",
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
        "            centre X=",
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
        "    angle de départ ",
        [
          "angle"
        ]
      ],
      "listPolylineEndAngle": [
        "        angle final ",
        [
          "angle"
        ]
      ],
      "listVertexStartAngle": [
        "   angle de départ ",
        [
          "angle"
        ]
      ],
      "listVertexEndAngle": [
        "       angle final ",
        [
          "angle"
        ]
      ],
      "listPolylineState": [
        [
          "state",
          1,
          {
            "open": "         Ouvert(e)",
            "closed": "          Fermé(e)",
            "openSpline": "         Ouvert(e) spline",
            "closedSpline": "          Fermé(e) spline",
            "openSpace": "         Ouvert(e) espace",
            "closedSpace": "          Fermé(e) espace",
            "openSplineSpace": "         Ouvert(e) spline espace",
            "other": "          Fermé(e) spline espace"
          }
        ]
      ],
      "listPolylinePerimeter": [
        "         périmètre ",
        [
          "length"
        ]
      ],
      "listVertexPoint": [
        "      au niveau du point, X=",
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
        "                en point, X=",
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
        "                au point, X=",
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
        "Echelle de type de ligne = ",
        [
          "scale"
        ]
      ],
      "listNotCoplanar": "  Points non coplanaires. Pas d'aire calculée.",
      "listVertexTotalAngle": [
        "       angle total ",
        [
          "angle"
        ]
      ],
      "listVertexSpace": "            Espace",
      "listVertexCurveFit": "                   (inséré par le lissage)",
      "listVertexSplineFit": "                   (inséré par le lissage spline)",
      "listVertexControl": "                   (point de contrôle de la spline)",
      "listTextStyle": [
        "             Style = \"",
        [
          "style"
        ],
        "\""
      ],
      "listTextAnnotative": "        Annotatif: Non",
      "listTypeface": [
        "             Police de caractères = ",
        [
          "font"
        ]
      ],
      "listTextPoint": [
        "  ",
        [
          "point"
        ],
        " point, X=",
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
            "start": "départ",
            "center": "centre",
            "end": "fin",
            "mid": "milieu",
            "topLeft": "haut/gauche",
            "topCenter": "haut/centre",
            "topRight": "haut/droite",
            "midLeft": "milieu/gauche",
            "midRight": "milieu/droite",
            "bottomLeft": "bas/gauche",
            "bottomCenter": "bas/centre",
            "other": "bas/droite"
          }
        ]
      ],
      "listTextHeight": [
        "           hauteur ",
        [
          "height"
        ]
      ],
      "listTextValue": [
        "             texte ",
        [
          "text"
        ]
      ],
      "listTextRotation": [
        "          rotation angle ",
        [
          "angle"
        ]
      ],
      "listTextWidth": [
        "           largeur facteur d'échelle ",
        [
          "factor"
        ]
      ],
      "listTextOblique": [
        "       inclinaison angle ",
        [
          "angle"
        ]
      ],
      "listTextGeneration": "        génération normal(e)",
      "listAttributeDefault": [
        "        par défaut ",
        [
          "value"
        ]
      ],
      "listAttributePrompt": [
        "           message ",
        [
          "prompt"
        ]
      ],
      "listAttributeTag": [
        "         étiquette ",
        [
          "tag"
        ]
      ],
      "listAttributeValue": [
        "            valeur ",
        [
          "value"
        ]
      ],
      "listAttributeFlags": [
        "       indicateurs ",
        [
          "normal",
          1,
          {
            "yes": "normal(e)",
            "other": [
              [
                "invisible",
                1,
                {
                  "yes": "invisible(s)  ",
                  "other": ""
                }
              ],
              [
                "constant",
                1,
                {
                  "yes": "constant  ",
                  "other": ""
                }
              ],
              [
                "verify",
                1,
                {
                  "yes": "vérifié  ",
                  "other": ""
                }
              ],
              [
                "preset",
                1,
                {
                  "yes": "prédéfini",
                  "other": ""
                }
              ]
            ]
          }
        ]
      ],
      "listMtextLocation": [
        "Emplacement:                X=",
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
        "Largeur:                 ",
        [
          "width"
        ]
      ],
      "listMtextNormal": [
        "Normale:                    X=",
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
        "Rotation:          ",
        [
          "angle"
        ]
      ],
      "listMtextHeight": [
        "Hauteur du texte:        ",
        [
          "height"
        ]
      ],
      "listMtextSpacing": [
        "Espacement:    ",
        [
          "style",
          1,
          {
            "exactly": "Exactement",
            "other": "Multiple"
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
        "Ancrage:                    ",
        [
          "attachment",
          1,
          {
            "tl": "En haut à gauche",
            "tc": "En haut au centre",
            "tr": "En haut à droite",
            "ml": "Au milieu à gauche",
            "mc": "Au milieu au centre",
            "mr": "Au milieu à droite",
            "bl": "En bas à gauche",
            "bc": "En bas au centre",
            "other": "En bas à droite"
          }
        ]
      ],
      "listMtextFlow": "Direction:                  DuStyle",
      "listMtextContents": [
        "Contenu:                    ",
        [
          "contents"
        ]
      ],
      "listDimensionAssociative": "associative: non",
      "listDimensionType": [
        [
          "type",
          1,
          {
            "horizontal": "type: horizontal",
            "vertical": "type: vertical",
            "rotated": "type: tourne",
            "aligned": "type: alignée",
            "arc": "type: arc",
            "radial": "typa: radial",
            "diameter": "type: diamètre",
            "other": "type: <linéaire, non parallèle au SCU>"
          }
        ]
      ],
      "listDimensionRotation": [
        " rotation: ",
        [
          "angle"
        ]
      ],
      "listDimensionFirstExtension": [
        "1ère ligne d'attache point de définition: X=",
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
        "2ème ligne d'attache point de définition: X=",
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
        "ligne de cote point de définition: X=",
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
        "1ère ligne d'attache point de définition: X=",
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
        "2ème ligne d'attache point de définition: X=",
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
        "centre de l'arc      point de définition: X=",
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
        "cote de l'arc        point de définition: X=",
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
        "point de définition du centre: X=",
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
        "point de définition:        X=",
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
        "       point de définition: X=",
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
        "angle du texte: ",
        [
          "angle"
        ]
      ],
      "listDimensionTextPosition": [
        [
          "user",
          1,
          {
            "yes": "spécifié par l'utilisateur",
            "other": "défaut"
          }
        ],
        " position du texte: X=",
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
      "listDimensionDefaultText": "texte par défaut",
      "listDimensionTextModifier": [
        "modificateur du texte de cote: ",
        [
          "text"
        ]
      ],
      "listDimensionStyle": [
        "Style de cote: \"",
        [
          "style"
        ],
        "\""
      ],
      "listDimensionOverrides": "Modifications du style de cote:",
      "listDimensionAnnotative": "Annotatif: Non",
      "listHatchPattern": [
        "                 Motif de hachures ",
        [
          "pattern"
        ]
      ],
      "listHatchAnnotative": "                 Annotatif: Non",
      "listHatchScale": [
        "                 Echelle de hachures ",
        [
          "scale"
        ]
      ],
      "listHatchUserPattern": "                 Motif de hachures U",
      "listHatchUserSpacing": [
        "                 Espace entre hachures pour motif ",
        [
          "scale"
        ]
      ],
      "listHatchAngle": [
        "                 Angle de hachures ",
        [
          "angle"
        ]
      ],
      "listHatchGradientPattern": "GRADIENT",
      "listHatchGradientAngle": [
        "                 Angle de dégradé ",
        [
          "angle"
        ]
      ],
      "listHatchGradientCentered": "                 Gradient centré",
      "listHatchGradientNotCentered": "                 Gradient non centré",
      "listHatchNotAssociative": "                 Non associatif",
      "listHatchArea": [
        "                 Aire      ",
        [
          "area"
        ]
      ],
      "listHatchOrigin": [
        "                 Origine    X=",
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
        "      Nom du bloc: \"",
        [
          "name"
        ],
        "\""
      ],
      "listInsertXref": "                  référence externe",
      "listInsertPoint": [
        "                en point, X=",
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
        "Facteur d'échelle X: ",
        [
          "scale"
        ]
      ],
      "listInsertScaleY": [
        "Facteur d'échelle Y: ",
        [
          "scale"
        ]
      ],
      "listInsertScaleZ": [
        "Facteur d'échelle Z: ",
        [
          "scale"
        ]
      ],
      "listInsertRotation": [
        "Angle de rotation: ",
        [
          "angle"
        ]
      ],
      "listInsertUnits": [
        "        UnitésIns: ",
        [
          "unit",
          1,
          {
            "cm": "Centimètres",
            "m": "Mètres",
            "other": "Millimètres"
          }
        ]
      ],
      "listInsertConversion": [
        "Conversion d'unités: ",
        [
          "factor"
        ]
      ],
      "listInsertUniform": "Mettre à l'échelle uniformément: Non",
      "listInsertExploding": "Autoriser la décomposition: Oui",
      "listInsertColumns": [
        "        # colonnes ",
        [
          "count"
        ]
      ],
      "listInsertColumnSpacing": [
        "  distance entre les colonnes ",
        [
          "spacing"
        ]
      ],
      "listInsertRows": [
        "         # rangées ",
        [
          "count"
        ]
      ],
      "listInsertRowSpacing": [
        "  distance entre les rangées ",
        [
          "spacing"
        ]
      ],
      "listArrayType": [
        "  Type de réseau:  ",
        [
          "kind",
          1,
          {
            "rectangular": "Rectangulaire",
            "polar": "  Polaire",
            "other": "Trajectoire"
          }
        ]
      ],
      "listArrayBasePoint": [
        "   Point de base:  X=",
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
        "    Point central: X=",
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
        "        Nombre de colonnes: ",
        [
          "count"
        ]
      ],
      "listArrayColumnSpacing": [
        "   Espacement des colonnes: ",
        [
          "spacing"
        ]
      ],
      "listArrayRows": [
        "        Nombre de rangées:  ",
        [
          "count"
        ]
      ],
      "listArrayRowSpacing": [
        "   Espacement des rangées:  ",
        [
          "spacing"
        ]
      ],
      "listArrayRowElevation": [
        "  Incrément d'élévation de rangée:  ",
        [
          "spacing"
        ]
      ],
      "listArrayLevels": [
        "         Nombre de niveaux: ",
        [
          "count"
        ]
      ],
      "listArrayLevelSpacing": [
        "   Espacement des niveaux:  ",
        [
          "spacing"
        ]
      ],
      "listArrayAxisAngle": [
        "        Angle d'axe inclus: ",
        [
          "angle"
        ]
      ],
      "listArrayRadius": [
        "                     Rayon: ",
        [
          "radius"
        ]
      ],
      "listArrayItems": [
        "         Nombre d'éléments: ",
        [
          "count"
        ]
      ],
      "listArrayAngleBetween": [
        "  Angle entre les éléments:  ",
        [
          "angle"
        ]
      ],
      "listArrayFillAngle": [
        "     Angle de remplissage:  ",
        [
          "angle"
        ]
      ],
      "listArrayItemSpacing": [
        "  Espacement des éléments:  ",
        [
          "spacing"
        ]
      ],
      "listArrayStartOffset": [
        "         Décalage de début: ",
        [
          "spacing"
        ]
      ],
      "listArrayEndOffset": [
        "           Décalage de fin: ",
        [
          "spacing"
        ]
      ],
      "listArrayDirection": [
        "                 Direction: ",
        [
          "direction",
          1,
          {
            "clockwise": "Sens horaire",
            "other": "Sens trigonométrique"
          }
        ]
      ],
      "listArrayRotate": [
        "  Faire pivoter les objets:  ",
        [
          "answer",
          1,
          {
            "yes": "      Oui",
            "other": "      Non"
          }
        ]
      ],
      "listArrayMethod": [
        "          Méthode: ",
        [
          "method",
          1,
          {
            "measure": "  Mesurer",
            "other": "  Diviser"
          }
        ]
      ],
      "listArrayAlign": [
        "     Aligner les éléments:  ",
        [
          "answer",
          1,
          {
            "yes": "      Oui",
            "other": "      Non"
          }
        ]
      ],
      "regionNoneFound": "Rien trouvé.",
      "regionObjectsRejected": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " fermé, objet dégénéré ou non supporté rejeté."
            ],
            "other": [
              0,
              " fermé, objet dégénéré ou non supporté rejeté."
            ]
          }
        ]
      ],
      "regionOpenNotCoplanar": "Les objets ouverts doivent être coplanaires.",
      "regionOpenEdgesColinear": "Toutes les arêtes ouvertes ne peuvent pas être colinéaires.",
      "regionLoopsExtracted": [
        [
          "count",
          2,
          {
            "one": [
              0,
              " boucle extraits."
            ],
            "other": [
              0,
              " boucle extraits."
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
              " boucles rejetés."
            ],
            "other": [
              0,
              " boucles rejetés."
            ]
          }
        ]
      ],
      "regionSelfIntersections": [
        "    Auto-intersections                     : ",
        [
          "count",
          2,
          {
            "one": [
              0,
              " boucle."
            ],
            "other": [
              0,
              " boucles."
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
              " Région crées."
            ],
            "other": [
              0,
              " Région crées."
            ]
          }
        ]
      ],
      "nullRegion": "Région créée - supprimée nulle",
      "nullSolid": "Solide créé - supprimé nul",
      "booleanFailed": [
        [
          "count"
        ],
        " opération(s) booléenne(s) a (ont) échoué."
      ],
      "booleanNeedsTwo": "Au moins 2 solides, surfaces ou régions coplanaires doivent être sélectionnés.",
      "subtractFrom": "Sélectionnez les solides, les surfaces et les régions à soustraire de ..",
      "subtractWhat": "Sélectionnez les solides, les surfaces et les régions à soustraire ..",
      "subtractNeedsTwo": "Au moins deux solides, surfaces ou régions coplanaires doivent être sélectionnés.",
      "noSolidsOrRegionsSelected": "Aucun(e) solide, surface ou région sélectionné(e).",
      "regionAreaReport": [
        "Aire = ",
        [
          "area"
        ],
        ", zone ajustée = ",
        [
          "trimmed"
        ],
        " , Périmètre = ",
        [
          "around"
        ]
      ],
      "boxZeroLength": "Boîte de longueur zéro n'est pas autorisé.",
      "boxZeroWidth": "Boîte de largeur zéro n'est pas autorisé.",
      "boxValueNonzero": "La valeur doit être différente de zéro.",
      "solidAxisNonzero": "La valeur doit être différente de zéro.",
      "wedgeZeroLength": "Biseau de longueur zéro n'est pas autorisé.",
      "wedgeZeroWidth": "Biseau de largeur zéro n'est pas autorisé.",
      "pyramidSettings": [
        " ",
        [
          "sides"
        ],
        " côtés ",
        [
          "type",
          1,
          {
            "inscribed": "inscrits",
            "other": "circonscrits"
          }
        ]
      ],
      "pointsCollinear": "Les points ne peuvent pas être colinéaires. *Incorrect*",
      "pointsCoincident": "Les points ne peuvent pas être coïncidents. *Incorrect*",
      "ellipseAxesNonzero": "Les longueurs des axes elliptiques doivent être positives et différentes de zéro",
      "solidTangentRequired": [
        [
          "typed",
          1,
          {
            "yes": "*Utilisez le mode TAN et sélectionnez un cercle, un arc ou une ligne.",
            "other": "Nécessite un mode d'accrochage TAN et la sélection d'un cercle, d'un arc ou d'une ligne."
          }
        ]
      ],
      "torusTubeTooSmall": [
        "Si le rayon du tore est de ",
        [
          "radius"
        ],
        ", le rayon du tube doit être supérieur à ",
        [
          "minimum"
        ],
        "."
      ],
      "listSolidHistory": "      Historique = Aucune\nAfficher l'historique = Non",
      "listSolidType": [
        "  Type de solide = ",
        [
          "type",
          1,
          {
            "extrusion": "Extrusion",
            "revolve": "Tourner",
            "sweep": "Balayer",
            "loft": "Lissage",
            "wedge": "Biseau",
            "pyramid": "Pyramide",
            "cylinder": "Cylindre",
            "cone": "Cône",
            "sphere": "Sphère",
            "torus": "Tore",
            "other": "Boîte"
          }
        ]
      ],
      "listBoxPosition": [
        "         Position, X = ",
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
        "         Longueur: ",
        [
          "length"
        ]
      ],
      "listBoxWidth": [
        "          Largeur: ",
        [
          "width"
        ]
      ],
      "listBoxHeight": [
        "          Hauteur: ",
        [
          "height"
        ]
      ],
      "listBoxRotation": [
        "         Rotation: ",
        [
          "angle"
        ]
      ],
      "listPyramidInscribedBase": [
        "    Rayon de base inscrit: ",
        [
          "radius"
        ]
      ],
      "listPyramidCircumscribedBase": [
        "Rayon de base circonscrit: ",
        [
          "radius"
        ]
      ],
      "listPyramidInscribedTop": [
        "  Rayon supérieur inscrit: ",
        [
          "radius"
        ]
      ],
      "listPyramidCircumscribedTop": [
        "Rayon supérieur circonscrit: ",
        [
          "radius"
        ]
      ],
      "listPyramidSides": [
        "  Nombre de côtés: ",
        [
          "sides"
        ]
      ],
      "listRoundRadius": [
        "            Rayon: ",
        [
          "radius"
        ]
      ],
      "listRoundMajorRadius": [
        "      Grand rayon: ",
        [
          "radius"
        ]
      ],
      "listRoundMinorRadius": [
        "      Petit rayon: ",
        [
          "radius"
        ]
      ],
      "listConeBaseRadius": [
        "    Rayon de base: ",
        [
          "radius"
        ]
      ],
      "listConeTopRadius": [
        "  Rayon supérieur: ",
        [
          "radius"
        ]
      ],
      "listConeBaseMajorRadius": [
        "Grand rayon de base: ",
        [
          "radius"
        ]
      ],
      "listConeBaseMinorRadius": [
        "Petit rayon de base: ",
        [
          "radius"
        ]
      ],
      "listConeTopMajorRadius": [
        "Grand rayon supérieur: ",
        [
          "radius"
        ]
      ],
      "listTorusRadius": [
        "    Rayon de tore: ",
        [
          "radius"
        ]
      ],
      "listTubeRadius": [
        "    Rayon de tube: ",
        [
          "radius"
        ]
      ],
      "listRegionArea": [
        "                             Aire: ",
        [
          "area"
        ]
      ],
      "listRegionPerimeter": [
        "                        Périmètre: ",
        [
          "perimeter"
        ]
      ],
      "listRegionBounds": [
        "Zone de contour: Limite inférieure X = ",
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
        "\n                 Limite supérieure X = ",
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
        "Zone de contour: Limite inférieure X = ",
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
        "\n                 Limite supérieure X = ",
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
        "Densité filaire courante: ISOLINES=",
        [
          "isolines"
        ],
        ", Mode de création de profils fermés = Solide"
      ],
      "sweepRefused": [
        "Impossible d'extruder ou de balayer un objet de ce type.\n",
        [
          "count",
          2,
          {
            "one": [
              "L'objet ",
              0,
              " a été supprimé du jeu de sélection."
            ],
            "other": [
              "Les objets ",
              0,
              " ont été supprimés du jeu de sélection."
            ]
          }
        ]
      ],
      "sweepRefusedType": "Impossible de balayer ou d'extruder un objet de ce type.",
      "sweepRemoved": [
        [
          "count",
          2,
          {
            "one": [
              "L'objet ",
              0,
              " a été supprimé du jeu de sélection."
            ],
            "other": [
              "Les objets ",
              0,
              " ont été supprimés du jeu de sélection."
            ]
          }
        ]
      ],
      "sweepNothingSelected": "Rien de sélectionné.",
      "sweepSelfIntersecting": "Impossible de balayer ou d'extruder une courbe auto-sécante.",
      "extrudeValueNonzero": "La valeur doit être différente de zéro.",
      "taperAngleRange": "L'angle doit être supérieur à -90 degrés et inférieur à 90 degrés.",
      "directionCoincident": "Les points sont coïncidents.",
      "directionParallel": "La direction extrudée est parallèle au plan de la courbe de balayage.",
      "expressionSyntax": "La syntaxe est incorrecte ou une variable n'est pas définie. Entrez à nouveau l'expression ou la valeur.",
      "listExtrusionHeight": [
        "Hauteur d'extrusion: ",
        [
          "height"
        ]
      ],
      "listTaperAngle": [
        "Angle d'extrusion: ",
        [
          "angle"
        ]
      ],
      "revolveRefused": [
        "Impossible de faire subir une révolution à un objet de ce type.\n",
        [
          "count",
          2,
          {
            "one": [
              "L'objet ",
              0,
              " a été supprimé du jeu de sélection."
            ],
            "other": [
              "Les objets ",
              0,
              " ont été supprimés du jeu de sélection."
            ]
          }
        ]
      ],
      "revolveOneSide": "L'objet devrait être d'un seul côté de l'axe.",
      "revolveUnable": "Révolution de l'objet sélectionné impossible.",
      "revolvePerpendicular": "L'axe de la révolution est perpendiculaire au plan de la courbe qui subit la révolution.",
      "revolveZeroAxis": "Un axe de longueur zéro n'est pas autorisé.",
      "revolveClosedAxis": "Impossible d'obtenir la direction de l'axe à partir d'une courbe fermée ou d'une arête.",
      "revolveSelfIntersecting": "Impossible de faire subir une révolution à une courbe auto-sécante.",
      "sweepProfileAsPath": "Vous ne pouvez pas sélectionner la courbe du profil comme courbe de la trajectoire.",
      "sweepPathInvalid": "La courbe de la trajectoire sélectionnée n'est pas correcte.",
      "sweepPathType": "L'objet du chemin n'est pas d'un type valide.",
      "sweepCoplanar": "La courbe de la trajectoire est co-planaire ou tangente par rapport au plan de la courbe du profil.",
      "extrudeAlongPath": "Ne peut pas extruder le long de ce chemin.",
      "extrudeUnable": "Impossible d'extruder l'objet sélectionné.",
      "sweepUnable": [
        "Impossible de balayer les ",
        [
          "count"
        ],
        " objets sélectionnés."
      ],
      "loftSelected": [
        " ",
        [
          "count"
        ],
        " coupes transversales sélectionnées"
      ],
      "loftTwoProfiles": "Vous devez sélectionner au moins deux profils.",
      "loftInvalidType": "La coupe sélectionnée n'est pas d'un type correct.",
      "loftOpenOrClosed": "Toutes les courbes de coupe doivent être ouvertes ou fermées.",
      "loftInvalid": "Les entités sélectionnées ne sont pas correctes.",
      "loftPointClosed": "Le point ne peut être utilisé qu'avec des coupes fermées.",
      "loftNeedsCurve": "Une coupe au moins doit être une courbe.",
      "loftPointClosedOption": "Le point ne peut pas être utilisé comme coupe lorsque l'option fermée est définie.",
      "loftSectionAsPath": "Vous ne pouvez pas sélectionner le profil de la coupe comme profil de la trajectoire.",
      "loftPathType": "La courbe de la trajectoire sélectionnée n'est pas un type correct.",
      "loftGuideType": "La courbe de guidage sélectionnée n'est pas un type correct.",
      "loftSectionAsGuide": "Vous ne pouvez pas sélectionner le profil de la coupe comme profil du guidage.",
      "listLoftSections": [
        "           Coupes: ",
        [
          "count"
        ]
      ],
      "listLoftPath": [
        "Courbe de la trajectoire: ",
        [
          "count"
        ]
      ],
      "listLoftGuides": [
        "Courbes de guidage: ",
        [
          "count"
        ]
      ],
      "listSweepLength": [
        "Longueur de balayage: ",
        [
          "length"
        ]
      ],
      "listProfileRotation": [
        "Rotation du profil: ",
        [
          "angle"
        ]
      ],
      "listScaleAlongPath": [
        "Echelle le long de la trajectoire: ",
        [
          "scale"
        ]
      ],
      "listTwistAlongPath": [
        "Basculement le long de la trajectoire: ",
        [
          "angle"
        ]
      ],
      "listBank": [
        "      Inclinaison: ",
        [
          "bank",
          1,
          {
            "on": "Actif",
            "other": "Inactif"
          }
        ]
      ],
      "listRevolveStart": [
        "  Angle de départ: ",
        [
          "angle"
        ]
      ],
      "listRevolveAngle": [
        "Angle de révolution: ",
        [
          "angle"
        ]
      ],
      "listDirectionVector": [
        "Vecteur de direction: X = ",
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
      "presspullClick": "Cliquez sur une face, une courbe ou à l'intérieur d'une zone délimitée",
      "presspullExtruded": [
        [
          "count"
        ],
        " extrusion(s) créée(s)"
      ],
      "presspullOffset": [
        [
          "count"
        ],
        " face(s) décalée(s)"
      ],
      "presspullSelected": [
        [
          "count"
        ],
        " sélectionné(s), ",
        [
          "total"
        ],
        " au total"
      ],
      "presspullFiltered": [
        [
          "count"
        ],
        " filtré(s), ",
        [
          "total"
        ],
        " au total"
      ],
      "noSurfacesSelected": "Pas de surface sélectionnée.",
      "planeZIdentical": "Le point sur le plan et le point sur l'axe Z ne peuvent pas être identiques.",
      "planeFirstSecondIdentical": "Le 1er et le 2ème points du plan ne peuvent pas être identiques.",
      "planeThirdCollinear": "Exige un point distinct et non colinéaire des 1er et 2ème points.",
      "sliceDistinctXY": "Le premier et le deuxième point doivent posséder des coordonnées X,Y distinctes. *Incorrect*",
      "sliceOnPlane": "Le point ne doit pas se trouver sur la section.",
      "sliceMissedOne": "La section ne coupe pas le solide sélectionné.",
      "sliceMissed": [
        "La section ne coupe pas ",
        [
          "count",
          2,
          {
            "one": "un solide sélectionné",
            "other": [
              0,
              " solides sélectionnés"
            ]
          }
        ],
        "."
      ],
      "sectionMissedOne": "Le plan de coupe ne passe pas par le solide sélectionné.",
      "sectionMissed": [
        "Le plan de coupe ne passe pas par ",
        [
          "count",
          2,
          {
            "one": "un solide sélectionné",
            "other": [
              0,
              " solides sélectionnés"
            ]
          }
        ],
        "."
      ],
      "noSolidsSelected": "Aucun(e) solide, surface ou objet maillé n'a été sélectionné(e).",
      "noObjectsSelected": "Pas d'objet sélectionné.",
      "noObjectsNoSolidsSelected": "Pas d'objet sélectionné.Aucun(e) solide, surface ou objet maillé n'a été sélectionné(e).",
      "unableToExtractPlane": "Ne peut pas extraire le plan de l'objet sélectionné.",
      "filletEdgeRadius": [
        "Rayon = ",
        [
          "radius"
        ]
      ],
      "chamferEdgeDistances": [
        "Distance 1 = ",
        [
          "distance1"
        ],
        ", Distance 2 = ",
        [
          "distance2"
        ]
      ],
      "filletEdgesSelected": [
        [
          "count"
        ],
        " arête(s) sélectionnée(s) pour le raccord."
      ],
      "noFilletComputed": "Pas de raccord à créer.",
      "noEdgesToChamfer": "Pas d'arêtes à chanfreiner.",
      "edgesOneFace": "Les arêtes doivent appartenir à une face.",
      "radiusTooSmall": "Le rayon est trop petit. *Non valable*",
      "distanceTooSmall": "Distance trop petite. *Non valable*",
      "filletEdgeFailed": "Erreur d'opération de modélisation:\nLa fusion a échoué.\nErreur lors du raccord.",
      "chamferEdgeFailed": "Erreur d'opération de modélisation:\nError Code Number is 12069\nLa fusion a échoué.\nErreur lors du chanfreinage.",
      "filletMultipleBodies": "Ne peut pas raccorder des corps multiples.",
      "chamferMultipleBodies": "Ne peut pas chanfreiner des corps multiples.",
      "edgeAlreadyPicked": "L'arête a déjà été saisie.",
      "noTangentChainEdges": "Aucune arête de tangente adjacente n'a été trouvée dans la chaîne.",
      "solideditChecking": [
        "Vérification automatique de l'édition des solides:  SOLIDCHECK=",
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
              0,
              " face trouvée."
            ],
            "other": [
              0,
              " faces trouvées."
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
              0,
              " face trouvée, ",
              [
                "removed"
              ],
              " supprimée(s)."
            ],
            "other": [
              0,
              " faces trouvées, ",
              [
                "removed"
              ],
              " supprimées."
            ]
          }
        ]
      ],
      "solidValidationStarted": "Validation du solide lancée.",
      "solidValidationCompleted": "Validation du solide terminée.",
      "modelingError": "Erreur d'opération de modélisation:",
      "modelingErrorCode": [
        "Erreur d'opération de modélisation:\nError Code Number is ",
        [
          "code"
        ]
      ],
      "faceSelectionUndone": "La sélection des faces a été complètement annulée.",
      "noSolidsDetected": "Aucun solide détecté.",
      "taperAngleNonzero": "L'angle d'extrusion doit être différent de zéro ou être compris entre -90 et 90.",
      "zeroDisplacement": "Aucune modification suite à un vecteur de déplacement égal à 0.",
      "zeroRotation": "Aucune modification suite à un angle de rotation égal à 0.",
      "offsetDistanceBound": [
        "La distance de décalage doit être supérieure à ",
        [
          "distance"
        ],
        "."
      ],
      "currentPointModes": [
        "Modes point courants:  PDMODE=",
        [
          "mode"
        ],
        "  PDSIZE=",
        [
          "size"
        ]
      ],
      "cannotDivideObject": "L'objet ne peut pas être divisé.",
      "cannotMeasureObject": "L'objet ne peut pas être mesuré.",
      "objectNotThatLong": "L'objet n'est pas assez long.",
      "objectTooLong": "L'objet est trop long.",
      "cannotFindBlock": [
        "Impossible de trouver le bloc \"",
        [
          "name"
        ],
        "\"."
      ],
      "blockNameNotValid": "Nom bloc incorrect.",
      "leaderCopyRefused": "Sélectionnez un objet textmult, texte, référence de bloc ou tolérance.",
      "mleaderMtextReplaced": [
        [
          "removed"
        ],
        " objet TextMult supprimé, ",
        [
          "added"
        ],
        " objet de ligne de repère multiple ajouté."
      ],
      "requiresPositiveIntegerOnly": "Nécessite un nombre entier positif.",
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
        "Direction horizontale: X=",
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
        "Sommet:        X=",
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
        "Attache de ligne de repère: ",
        [
          "on",
          1,
          {
            "yes": "Actif",
            "other": "Inactif"
          }
        ]
      ],
      "listLeaderArrow": [
        "Flèche:    ",
        [
          "on",
          1,
          {
            "yes": "Actif",
            "other": "Inactif"
          }
        ]
      ],
      "listLeaderPath": [
        "Type de chemin: ",
        [
          "spline",
          1,
          {
            "yes": "Spline",
            "other": "Droit"
          }
        ]
      ],
      "listLeaderAnnotative": "        Annotatif: Non",
      "wipeoutPolylineNotClosed": "La polyligne doit être fermée et uniquement composée de segments de ligne.",
      "listWipeoutPoints": [
        "Nombre de points du contour: ",
        [
          "count"
        ]
      ],
      "listWipeoutPoint": [
        "       au niveau du point, X=",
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
        "Image:                   ",
        [
          "name"
        ]
      ],
      "listImageInsertion": [
        "Insertion:               X=",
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
        "Echelle:                 ",
        [
          "scale"
        ]
      ],
      "listImageRotation": [
        "Angle de rotation:       ",
        [
          "angle"
        ]
      ],
      "listImageBrightness": [
        "Luminosité:              ",
        [
          "value"
        ]
      ],
      "listImageContrast": [
        "Contraste:               ",
        [
          "value"
        ]
      ],
      "listImageFade": [
        "Estompe:                    ",
        [
          "value"
        ]
      ],
      "listImageShown": [
        "Afficher l'image:              ",
        [
          "shown",
          1,
          {
            "yes": "Oui",
            "other": "Non"
          }
        ]
      ],
      "listImageNonOrtho": [
        "Afficher non-ortho:          ",
        [
          "shown",
          1,
          {
            "yes": "Oui",
            "other": "Non"
          }
        ]
      ],
      "listImageTransparency": [
        "Transparence d'arrière-plan: ",
        [
          "on",
          1,
          {
            "yes": "Actif",
            "other": "Inactif"
          }
        ]
      ],
      "listImageClipping": [
        "Délimitation:                    ",
        [
          "on",
          1,
          {
            "yes": "Actif",
            "other": "Inactif"
          }
        ]
      ],
      "listImageClipType": [
        "Type de contour de délimitation: ",
        [
          "polygonal",
          1,
          {
            "yes": "Polygonal",
            "other": "Rectangulaire"
          }
        ]
      ],
      "listImagePoint": [
        "       au niveau du point, X=",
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
        "Direction de l'extrusion par rapport au SCU:\n                   X=",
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
        "Position:        X= ",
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
        "Dir. horizontale:  X= ",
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
        "Nombre de colonnes:  ",
        [
          "count"
        ]
      ],
      "listTableRows": [
        "Nombre de rangées:     ",
        [
          "count"
        ]
      ],
      "listTableStyle": [
        "Style de tableau:     ",
        [
          "name"
        ]
      ],
      "listMLeaderType": [
        [
          "type",
          1,
          {
            "straight": "Type de la ligne de repère:        Droite",
            "spline": "Type de la ligne de repère:        Spline",
            "other": "Type de la ligne de repère:        Invisible"
          }
        ]
      ],
      "listMLeaderContent": [
        [
          "content",
          1,
          {
            "mtext": "Type du contenu:       Texte multiple",
            "block": "Type du contenu:       Bloc",
            "other": "Type du contenu:       Aucun"
          }
        ]
      ],
      "listMLeaderLanding": [
        "Ligne de guidage:           ",
        [
          "on",
          1,
          {
            "true": "Active",
            "other": "Inactive"
          }
        ]
      ],
      "listMLeaderNumber": [
        "Numéro de la ligne de repère:      ",
        [
          "number"
        ]
      ],
      "listMLeaderVertex": [
        "Sommet:             X = ",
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
        "Style de la ligne de repère multiple:  ",
        [
          "name"
        ]
      ],
      "listMLeaderAnnotative": "Annotatif:        NON"
    },
    "feedback": {
      "snap": {
        "endpoint": "Extrémité",
        "midpoint": "Milieu",
        "center": "Centre",
        "node": "Noeud",
        "intersection": "Intersection",
        "apparentIntersection": "Intersection projetée",
        "perpendicular": "Perpendiculaire",
        "tangent": "Tangente",
        "insertion": "Insertion",
        "extension": "Extension",
        "parallel": "Parallèle",
        "quadrant": "Quadrant",
        "nearest": "Le plus proche"
      },
      "deferredTangent": "Tangente différée",
      "deferredPerpendicular": "Perpendiculaire différée",
      "polar": [
        "Polaire: ",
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
        "Polaire: ",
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
        "Angle ",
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
        "Aire  ",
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
        "Périm ",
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
        "Text": "présaisissez un Texte",
        "Landing": "Ligne de guidage de la ligne de repère en premier",
        "Content": "Contenu en premier",
        "arrowHead": "Pointe de flèche de la ligne de repère en premier",
        "Mtext": "sélectionnez textMult",
        "Leader": "Type de repère",
        "lAnding": "Ligne de guidage de repère",
        "Maxpoints": "Nombre maximal de points",
        "First": "Premier angle",
        "Second": "Second angle",
        "eXit": "Options quitter"
      },
      "CIRCLE": {
        "Ttr": "Ttr (tangente tangente rayon)"
      },
      "TRIM": {
        "cuTting": "arêtes Sécantes",
        "Noextend": "PAs de prolongement"
      },
      "EXTEND": {
        "Boundary": "arêtes de Limite",
        "Noextend": "PAs de prolongement"
      },
      "POLYGON": {
        "Inscribed": "Inscrit dans un cercle",
        "Circumscribed": "Circonscrit autour d'un cercle"
      },
      "PYRAMID": {
        "Axis": "extrémité Axe",
        "Top": "rayon Supérieur"
      },
      "CYLINDER": {
        "Axis": "extrémité Axe"
      },
      "CONE": {
        "Axis": "extrémité Axe",
        "Top": "rayon Supérieur"
      },
      "CIRCLED": {
        "Ttr": "Ttr (tangente tangente rayon)"
      },
      "PLINE": {
        "Halfwidth": "Demi-larg",
        "Second pt": "Second point"
      },
      "DIST": {
        "Line": "LIgne",
        "Direction": "DIrection",
        "Multiple": "Plusieurs points",
        "Second pt": "Second point"
      },
      "RECTANG": {
        "Pick": "Choisir points"
      },
      "AREA": {
        "Add": "Ajouter une aire",
        "Subtract": "Soustraire une aire"
      },
      "MTEXT": {
        "Line spacing": "Espacement lignes",
        "At least": "Au moins"
      },
      "TEXT": {
        "TL": "HG",
        "TC": "HC",
        "TR": "HD",
        "ML": "MG",
        "MC": "MC",
        "MR": "MD",
        "BL": "BG",
        "BC": "BC",
        "BR": "BD"
      },
      "ATTDEF": {
        "TL": "HG",
        "TC": "HC",
        "TR": "HD",
        "ML": "MG",
        "MC": "MC",
        "MR": "MD",
        "BL": "BG",
        "BC": "BC",
        "BR": "BD",
        "Lock position": "veRrouiller la position"
      },
      "ATTDISP": {
        "ON": "ACtif",
        "OFF": "INactif"
      },
      "-LAYER": {
        "OFF": "INactif"
      },
      "SNAP": {
        "OFF": "INactif"
      },
      "FILL": {
        "OFF": "INactif"
      },
      "UNDO": {
        "OFF": "INactif"
      },
      "ARC": {
        "Center": "Centre"
      },
      "ARCSCE": {
        "Center": "Centre"
      },
      "ELLIPSE": {
        "Included angle": "angle Décrit"
      },
      "ELLIPSEC": {
        "Included angle": "angle Décrit"
      },
      "ELLIPSEARC": {
        "Included angle": "angle Décrit"
      },
      "PLAN": {
        "Current ucs": "scu Courant"
      },
      "SPLINE": {
        "Square root": "Racine carrée",
        "start Tangency": "Tangence de départ",
        "end Tangency": "fin Tangente"
      },
      "SPLINEDIT": {
        "After": "APrès",
        "Fit data": "Lissée",
        "Edit vertex": "Modif-sommet",
        "convert to Polyline": "convertir en Polyligne",
        "Reverse": "Inverser",
        "eXit": "Quitter",
        "Elevate order": "Elever ordre",
        "Select point": "sélecTionnez point",
        "System default": "Par défaut"
      },
      "PEDIT": {
        "Smooth surface": "Lisser surface",
        "Desmooth": "Retrouver",
        "Edit vertex": "Modif-sommet",
        "Ltype gen": "TYpeligne gén",
        "OFF": "INactif",
        "Jointype": "type de Jointure",
        "Spline curve": "courbe sPline"
      },
      "HATCH": {
        "Select objects": "Sélectionner des objets",
        "Pick internal point": "cHoisir un point interne"
      },
      "-HATCHEDIT": {
        "DIsassociate": "Dissocier",
        "Properties": "Propriétés"
      },
      "BREAK": {
        "First point": "Premier point"
      },
      "ARRAYRECT": {
        "Unit cell": "Cellule d'unité"
      },
      "ARRAYPOLAR": {
        "Angle between": "ANgle entre",
        "Fill angle": "angle à remPlir",
        "ROTate items": "ROtation éléments"
      },
      "ARRAYPATH": {
        "Align items": "Aligner éléments",
        "Fill entire path": "remPlir trajectoire entière"
      },
      "COPY": {
        "Displacement": "Déplacement"
      },
      "UCSICON": {
        "Noorigin": "Nonorigine"
      },
      "OFFSET": {
        "Through": "Par"
      },
      "XLINE": {
        "Reference": "Référence",
        "Through": "Via"
      },
      "EXTRUDE": {
        "Taper": "angle d'Extrusion"
      },
      "REVOLVE": {
        "STart": "angle de DEpart"
      },
      "SLICE": {
        "Object": "Objet planaire",
        "Both": "garder les Deux côtés"
      },
      "SOLIDEDIT": {
        "Axis": "axe par Objet"
      },
      "WIPEOUT": {
        "Close": "Fermer",
        "OFF": "Inactif",
        "Display": "Afficher mais pas tracer"
      },
      "LOFT": {
        "Join": "Joindre plusieurs arêtes",
        "Cross": "cOUpes uniquement",
        "Bulge": "Magnitude de courbure"
      },
      "SWEEP": {
        "Base": "point de Base"
      }
    },
    "promptKeywordLabels": {
      "mleaderArrowheadOrTyped": {
        "Landing": "Ligne de guidage de la ligne de repère en premier"
      },
      "mleaderLandingOrTyped": {
        "arrowHead": "Pointe de flèche de la ligne de repère en premier"
      },
      "mleaderTextCornerOr": {
        "Text": "présaisissez un Texte",
        "arrowHead": "Pointe de flèche de la ligne de repère en premier",
        "Landing": "Ligne de guidage de la ligne de repère en premier",
        "Options": "Options"
      },
      "mleaderTextCornerOrTyped": {
        "arrowHead": "Pointe de flèche de la ligne de repère en premier",
        "Landing": "Ligne de guidage de la ligne de repère en premier",
        "Options": "Options"
      },
      "mleaderBlockInsertionOr": {
        "arrowHead": "Pointe de flèche de la ligne de repère en premier",
        "Landing": "Ligne de guidage de la ligne de repère en premier",
        "Options": "Options"
      },
      "mleaderOption": {
        "Content": "type de Contenu"
      },
      "mleaderContentType": {
        "Mtext": "Textmult",
        "None": "Aucun"
      },
      "extrudePathOr": {
        "Taper": "Angle d'extrusion"
      },
      "loftGuideProfiles": {
        "Join": "Joindre plusieurs arêtes"
      },
      "specifyMovePointOr": {
        "Base point": "point de Base",
        "eXit": "Quitter"
      },
      "ucsFaceFlip": {
        "Xflip": "InverserX",
        "Yflip": "InverserY"
      },
      "selectObjectsOrPickInternalPoint": {
        "Undo": "annUler"
      },
      "pickInternalPointOr": {
        "Select objects": "Sélectionner des objets",
        "Undo": "annUler"
      },
      "peditMeshOption": {
        "Edit vertex": "Modif-sommet"
      },
      "ucsNewUcs": {
        "ZAxis": "axEZ"
      },
      "filletEdgeLoopOr": {
        "Edge": "Arête"
      },
      "splineditOptionClosed": {
        "Reverse": "Inverser"
      },
      "enterThirdPointOr": {
        "end Tangency": "Tangence fin"
      },
      "specifyEndTangentOr": {
        "System default": "Par Défaut"
      },
      "peditMultipleOption": {
        "Ltype gen": "Typeligne gén"
      },
      "enterHatchOptionSet": {
        "DIsassociate": "Dissocier",
        "Properties": "Propriétés"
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
      "dimVariableOn": "Actif",
      "dimVariableOff": "Inactif",
      "dimVariableDescription": {
        "DIMSTYLE": "Style de cote courant (lecture seule)",
        "DIMADEC": "Emplacements des décimales dans les angles",
        "DIMASZ": "Dimension de la flèche",
        "DIMCEN": "Dimension de la marque centrale",
        "DIMDEC": "Changer la précision décimale des tolérances",
        "DIMDLI": "Espacement de la ligne de cote",
        "DIMDSEP": "Séparateur des décimales",
        "DIMEXE": "Prolongement au-dessus de la ligne de cote",
        "DIMEXO": "Décalage de l'origine de la ligne d'attache",
        "DIMGAP": "Espace entre la ligne de cote et le texte",
        "DIMSCALE": "Facteur d'échelle général",
        "DIMTOFL": "Forcer la ligne à l'intérieur des lignes d'attaches",
        "DIMTXT": "Hauteur du texte",
        "DIMZIN": "Suppression zéro"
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
        "SOLID": "Remplissage",
        "ANGLE": "Angle en acier",
        "ANSI31": "fer, brique, maçonnerie en pierres ANSI ",
        "ANSI32": "ANSI Acier",
        "ANSI33": "ANSI Bronze, Laiton, Cuivre",
        "ANSI34": "ANSI Plastique, caoutchouc",
        "ANSI35": "ANSI Brique réfractaire, matériel réfractaire",
        "ANSI36": "ANSI Marbre, Ardoise, Verre",
        "ANSI37": "ANSI Plomb, Zinc, Magnésium, Isolement Son/Chaleur/Elec",
        "ANSI38": "ANSI Aluminium",
        "LINE": "lignes horizontales parallèles",
        "NET": "grille horizontale / verticale",
        "NET3": "motif réseau 0-60-120",
        "DASH": "Lignes interrompues",
        "SQUARE": "Petits carrés alignés",
        "STEEL": "matériau métallique",
        "BRICK": "Surface du type brique ou maçonnerie",
        "CROSS": "Série de croix",
        "ZIGZAG": "effet d'escalier",
        "HONEY": "Modèle en nid d'abeilles",
        "EARTH": "Terre, sol ou sous-sol",
        "DOTS": "Série de points",
        "AR-SAND": "motif de points disposés au hasard",
        "AR-CONC": "point au hasard et motif en pierres"
      }
    },
    "defaults": {
      "layer": [
        "Calque",
        [
          "n"
        ]
      ],
      "textStyle": [
        "style",
        [
          "n"
        ]
      ],
      "copyOf": [
        "Copie de ",
        [
          "name"
        ]
      ],
      "fileName": [
        "dessin-",
        [
          "date"
        ]
      ],
      "drawing": [
        "Dessin",
        [
          "n"
        ],
        ".dwg"
      ]
    }
  }
}
