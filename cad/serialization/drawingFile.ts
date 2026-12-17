/**
 * Drawing persistence format. Geometry is stored as plain, human-readable JSON
 * in world coordinates so a saved file is resolution/zoom independent and can
 * be consumed by other tools. The schema is intentionally small and versioned:
 *
 * ```jsonc
 * {
 *   "type": "easycad-drawing",   // magic string identifying the format
 *   "version": 3,                 // schema version (readers reject newer ones)
 *   "generator": "mellowcad",     // free-form provenance hint
 *   "settings": { "unit": "mm", "precision": 2 },
 *   "layers": [
 *     { "id": "0", "name": "0", "color": "#e2e8f0", "visible": true, "locked": false }
 *   ],
 *   "currentLayerId": "0",
 *   "entities": [
 *     { "id": "e1", "type": "line",   "layerId": "0", "start": {"x":0,"y":0}, "end": {"x":10,"y":0} },
 *     { "id": "e2", "type": "circle", "layerId": "0", "center": {"x":0,"y":0}, "radius": 5 }
 *   ]
 * }
 * ```
 *
 * The reader is deliberately tolerant (forward-compatible): unknown fields are
 * ignored and unknown / malformed entities are skipped rather than aborting the
 * whole load, so files produced by other or newer minor tooling still open.
 */

import {
  COLOR_BYLAYER,
  EntityColor,
  legacyColor,
  normalizeColor,
  normalizeTrueColor,
} from "../domain/colors"
import { MAX_ARRAY_COUNT, arrayPathOfPieces } from "../domain/arrays"
import {
  ArrayParameters,
  ArrayPathPiece,
  AttributeModes,
  BlockAttribute,
  BlockDefinition,
  XrefSource,
  createAttributeDefinition,
  createBlockDefinition,
  withInsertGrid,
  createEllipse,
  createSpline,
  createMText,
  DEFAULT_ATTRIBUTE_MODES,
  Entity,
  isAnonymousBlock,
  isPointMode,
  nextEntityId,
  DimensionKind,
  HatchLoop,
  hasThickness,
  isWidePolyline,
  polylineConstantWidth,
  PolylineEntity,
  polylineSegments,
  polylineWidth,
  PolylineWidth,
  PolylineFit,
  FitArcs,
  Polyline3dFit,
  MTEXT_ATTACHMENTS,
  MTextAttachment,
  TEXT_JUSTIFICATIONS,
  TextJustify,
  withDeltaZ,
  withElevation,
  withNormal,
  withThickness,
  withLinetypeScale,
  SolidPrimitive,
  SolidSweep,
  LeaderAnnotation,
  LeaderOverrides,
  TableCell,
  TableRowStyle,
  TableStyleData,
  MLeaderBranch,
  MLeaderColor,
  MLeaderContent,
  MLeaderStyleData,
  STANDARD_MLEADER_STYLE,
  mleaderDoglegEnd,
  clampLineSpacingFactor,
  isValidMeshSmoothing,
} from "../domain/entities"
import {
  DEFAULT_HATCH_ANGLE,
  DEFAULT_HATCH_PATTERN_ID,
  DEFAULT_HATCH_SCALE,
  HatchPatternLine,
} from "../domain/hatchPatterns"
import { HatchGradient, isHatchGradientName } from "../domain/hatchGradients"
import {
  createDefaultTextStyle,
  DEFAULT_TEXT_HEIGHT,
  DEFAULT_TEXT_STYLE_ID,
  TextStyle,
  TextStyleId,
} from "../domain/textStyles"
import {
  clampDecimalSeparator,
  clampDimScale,
  createDefaultDimStyle,
  DEFAULT_DIM_STYLE,
  DEFAULT_DIM_STYLE_ID,
  DimStyle,
  DimStyleId,
  DimStyleOverrides,
} from "../domain/dimStyles"
import {
  createDefaultLayer,
  DEFAULT_LAYER_COLOR,
  DEFAULT_LAYER_ID,
  Layer,
  LayerId,
} from "../domain/layers"
import {
  CONTINUOUS,
  DEFAULT_LINETYPE_ID,
  LINETYPES,
  LINETYPE_BYLAYER,
  Linetype,
  LinetypeElement,
  MAX_LINETYPE_DESCRIPTION,
  linetypeNamed,
  sameLinetypeName,
} from "../domain/linetypes"
import {
  clampLineweight,
  DEFAULT_LINEWEIGHT,
  LINEWEIGHT_BYLAYER,
} from "../domain/lineweights"
import {
  createUcs,
  isUpright,
  NamedUcs,
  ORTHOGRAPHIC_UCS,
  OrthographicUcs,
  Ucs,
  ucsFromAxes,
  WORLD_UCS,
} from "../domain/ucs"
import { Vec2 } from "../geometry/Vec2"
import { BSplineCurve, bsplineDomain } from "../geometry/nurbs"
import { PlanarCurve } from "../geometry/planarCurves"
import { RegionFace } from "../geometry/planarRegions"
import type { NurbsSurface } from "../geometry/nurbsSurfaces"
import {
  Brep,
  BrepCurve,
  BrepFace,
  BrepSurface,
  FaceDomain,
  RailCurve,
  SweepMotion,
  SweptCurve,
  brepIsClosed,
} from "../geometry/solids"
import { Vec3, dot3, length3 } from "../geometry/Vec3"
import {
  DEFAULT_DOCUMENT_SETTINGS,
  DocumentSettings,
  LengthUnit,
  LENGTH_UNITS,
  NamedView,
  SavedView,
  SavedViewUcs,
  VISUAL_STYLES,
} from "../domain/units"
import { DRAWING_FILE_TYPE } from "./drawingSummary"

export { DRAWING_FILE_TYPE }

/** Current schema version written by {@link serializeDrawing}. */
export const DRAWING_FILE_VERSION = 73

/** MIME type a serialised drawing is handed to the host as. */
export const DRAWING_FILE_MIME_TYPE = "application/json"

/** `accept` filter for a file picker offering mellowcad drawings. */
export const DRAWING_FILE_ACCEPT = ".json,.ecad,application/json"

/** Everything that persists: the pure data view of a document. */
export interface DrawingSnapshot {
  readonly settings: DocumentSettings
  readonly layers: readonly Layer[]
  readonly currentLayerId: LayerId
  readonly linetypes: readonly Linetype[]
  readonly textStyles: readonly TextStyle[]
  readonly currentTextStyleId: TextStyleId
  readonly dimStyles: readonly DimStyle[]
  readonly currentDimStyleId: DimStyleId
  readonly blocks: readonly BlockDefinition[]
  readonly entities: readonly Entity[]
}

/**
 * The settings as written: a zero ELEVATION or THICKNESS is left out, as on
 * objects, and so are a shown ViewCube (NAVVCUBEDISPLAY 3) and the default
 * Home view, so a drawing that never touched them reads as before 24, and a
 * current colour, linetype or lineweight that is ByLayer, as before 25, and a
 * UCS set as no orthographic one, as before 26, and FILLMODE on and PLINEWID 0,
 * as before 27, and FILLETRAD, CHAMFERA, CHAMFERB, TEXTSIZE, TEXT's
 * justification, ORTHOMODE, SNAPMODE, SNAPUNIT and GRIDMODE at acadiso's,
 * as before 28.
 */
export type StoredSettings = Omit<
  DocumentSettings,
  | SavedCommandSetting
  | "textRotation"
  | "hatchPatternName"
  | "hatchPatternScale"
  | "hatchPatternAngle"
  | "fillMode"
  | "polylineWidth"
  | "anglePrecision"
  | "elevation"
  | "thickness"
  | "ucs"
  | "ucsOrthographic"
  | "namedUcs"
  | "namedViews"
  | "viewCube"
  | "currentColor"
  | "currentLinetype"
  | "currentLineweight"
> &
  Partial<
    Pick<
      DocumentSettings,
      | "anglePrecision"
      | "elevation"
      | "thickness"
      | "currentColor"
      | "currentLinetype"
      | "currentLineweight"
    >
  > &
  Partial<Pick<DocumentSettings, SavedCommandSetting>> & {
    readonly ucsOrthographic?: OrthographicUcs
    readonly fillMode?: false
    readonly polylineWidth?: number
    readonly ucs: StoredUcs
    readonly namedUcs: readonly { name: string; ucs: StoredUcs }[]
    /** From 73; none written while the table is empty. */
    readonly namedViews?: readonly StoredNamedView[]
    readonly navVCubeDisplay?: 0
    readonly homeView?: SavedView
  }

/** The command settings AutoCAD saves in the drawing, written only when not the default. */
type SavedCommandSetting =
  | "currentLinetypeScale"
  | "filletRadius"
  | "splineType"
  | "splineSegments"
  | "surfaceType"
  | "surfaceU"
  | "surfaceV"
  | "isolines"
  | "visualStyle"
  | "pointMode"
  | "pointSize"
  | "wipeoutFrame"
  | "imageFrame"
  | "filletRadius3d"
  | "loftNormals"
  | "loftAngle1"
  | "loftAngle2"
  | "loftMagnitude1"
  | "loftMagnitude2"
  | "loftParam"
  | "chamferDistance1"
  | "chamferDistance2"
  | "textSize"
  | "textJustify"
  | "orthoMode"
  | "snapMode"
  | "snapUnit"
  | "gridMode"

/** A level UCS is written as before 23, its X axis in plan; a tilted one gives both axes. */
export type StoredUcs =
  | { readonly origin: Vec3; readonly xAxis: Vec2 }
  | { readonly origin: Vec3; readonly xAxis: Vec3; readonly yAxis: Vec3 }

/** A named view as the file holds it: its UCS stored as the current one is. */
export type StoredNamedView = Omit<NamedView, "ucs"> & {
  readonly ucs?: Omit<SavedViewUcs, "ucs"> & { readonly ucs: StoredUcs }
}

/** Shape of a serialised drawing on disk. */
export interface DrawingFile {
  readonly type: typeof DRAWING_FILE_TYPE
  readonly version: number
  readonly generator: string
  readonly settings: StoredSettings
  readonly layers: Layer[]
  readonly currentLayerId: LayerId
  /** The drawing's linetypes, from 53: before, the six every drawing held. */
  readonly linetypes: Linetype[]
  readonly textStyles: TextStyle[]
  readonly currentTextStyleId: TextStyleId
  readonly dimStyles: DimStyle[]
  readonly currentDimStyleId: DimStyleId
  readonly blocks: BlockDefinition[]
  readonly entities: Entity[]
}

/** Result of parsing a drawing file: everything needed to rebuild a document. */
export interface ParsedDrawing {
  readonly settings: DocumentSettings
  readonly layers: Layer[]
  readonly currentLayerId: LayerId
  readonly linetypes: Linetype[]
  readonly textStyles: TextStyle[]
  readonly currentTextStyleId: TextStyleId
  readonly dimStyles: DimStyle[]
  readonly currentDimStyleId: DimStyleId
  readonly blocks: BlockDefinition[]
  readonly entities: Entity[]
}

export function toDrawingFile(snapshot: DrawingSnapshot): DrawingFile {
  return {
    type: DRAWING_FILE_TYPE,
    version: DRAWING_FILE_VERSION,
    generator: "mellowcad",
    settings: storedSettings(snapshot.settings),
    layers: snapshot.layers.map(cloneLayer),
    currentLayerId: snapshot.currentLayerId,
    linetypes: snapshot.linetypes.map(cloneLinetype),
    textStyles: snapshot.textStyles.map(cloneTextStyle),
    currentTextStyleId: snapshot.currentTextStyleId,
    dimStyles: snapshot.dimStyles.map(cloneDimStyle),
    currentDimStyleId: snapshot.currentDimStyleId,
    blocks: savedBlocks(snapshot.blocks, snapshot.entities).map(cloneBlock),
    entities: snapshot.entities.map(cloneEntity),
  }
}

/**
 * The block table as written: an anonymous block (an array's) no reference
 * places any more is left out. WHY only on writing: in the session an undo
 * can bring its reference back, which a loaded drawing's cleared history
 * cannot. AutoCAD drops unreferenced anonymous blocks when it saves too
 * (**unverified** by a probe).
 */
function savedBlocks(
  blocks: readonly BlockDefinition[],
  entities: readonly Entity[]
): readonly BlockDefinition[] {
  const byId = new Map(blocks.map((block) => [block.id, block]))
  const placed = new Set<string>()
  const place = (id: string): void => {
    if (placed.has(id)) return
    placed.add(id)
    visit(byId.get(id)?.entities ?? [])
  }
  // A table's block cells and a multileader's block place theirs as a
  // reference does.
  const visit = (list: readonly Entity[]): void => {
    for (const entity of list) {
      if (entity.type === "insert") place(entity.blockId)
      if (entity.type === "mleader" && entity.content?.kind === "block") {
        place(entity.content.blockId)
      }
      if (entity.type === "table") {
        for (const cell of entity.cells)
          if (cell.block) place(cell.block.blockId)
      }
    }
  }
  visit(entities)
  for (const block of blocks) {
    if (!isAnonymousBlock(block.name)) visit(block.entities)
  }
  return blocks.filter(
    (block) => !isAnonymousBlock(block.name) || placed.has(block.id)
  )
}

export function serializeDrawing(snapshot: DrawingSnapshot): string {
  return JSON.stringify(toDrawingFile(snapshot), null, 2)
}

/** Why a drawing could not be read. */
export type DrawingFileErrorCode =
  "invalidJson" | "unrecognised" | "notADrawing" | "newerVersion"

const DRAWING_FILE_ERRORS: Readonly<Record<DrawingFileErrorCode, string>> = {
  invalidJson: "The file is not valid JSON.",
  unrecognised: "Unrecognised drawing file.",
  notADrawing: "This file is not a MellowCAD drawing.",
  newerVersion:
    "This drawing was created with a newer version of MellowCAD. Please update to open it.",
}

/**
 * A drawing that cannot be read. `code` is what a user is told, worded by the
 * engine's catalog in their language; `message` stays English, for logs.
 */
export class DrawingFileError extends Error {
  constructor(readonly code: DrawingFileErrorCode) {
    super(DRAWING_FILE_ERRORS[code])
    this.name = "DrawingFileError"
  }
}

/**
 * Parses and validates a drawing file's text. Throws a {@link DrawingFileError}
 * when the text is not JSON, is not a MellowCAD drawing, or was written by a
 * newer schema version. Individual malformed entities are skipped, not fatal.
 */
export function parseDrawingFile(text: string): ParsedDrawing {
  let data: unknown
  try {
    data = JSON.parse(text)
  } catch {
    throw new DrawingFileError("invalidJson")
  }
  return parseDrawingData(data)
}

/**
 * The half of {@link parseDrawingFile} that works on already-parsed JSON, so a
 * drawing nested inside another document — a clipboard fragment — is read by
 * the same tolerant reader instead of being re-stringified to get at it.
 */
export function parseDrawingData(data: unknown): ParsedDrawing {
  if (!isRecord(data)) throw new DrawingFileError("unrecognised")
  if (data.type !== DRAWING_FILE_TYPE) {
    throw new DrawingFileError("notADrawing")
  }

  const version = isFiniteNumber(data.version) ? data.version : 0
  if (version > DRAWING_FILE_VERSION) {
    throw new DrawingFileError("newerVersion")
  }

  const blocks = parseBlocks(data.blocks, version)
  const defined = new Set(blocks.map((block) => block.id))
  const entities = parseEntities(data.entities, version)

  return withLinetypeTable({
    settings: parseSettings(data.settings, version),
    layers: parseLayers(data.layers, version),
    currentLayerId: parseLayerId(data.currentLayerId),
    // Before 53 every drawing held the six (`LINETYPES`) and nothing else.
    linetypes: version < 53 ? [...LINETYPES] : parseLinetypes(data.linetypes),
    textStyles: parseTextStyles(data.textStyles),
    currentTextStyleId: parseId(data.currentTextStyleId, DEFAULT_TEXT_STYLE_ID),
    dimStyles: parseDimStyles(data.dimStyles),
    currentDimStyleId: parseId(data.currentDimStyleId, DEFAULT_DIM_STYLE_ID),
    blocks,
    // A reference to a block this file does not define draws nothing and can
    // never be repaired, so it is dropped like any other malformed entity.
    entities: entities.filter(
      (entity) => entity.type !== "insert" || defined.has(entity.blockId)
    ),
  })
}

function cloneEntity(entity: Entity): Entity {
  return {
    ...cloneEntityShape(entity),
    ...(entity.linetypeScale !== undefined
      ? { linetypeScale: entity.linetypeScale }
      : {}),
    ...planeOf(entity),
  }
}

/** The plane fields, written only when they are not 0 (or, the normal, +Z). */
function planeOf(entity: Entity): {
  elevation?: number
  deltaZ?: number
  thickness?: number
  normal?: Vec3
} {
  return {
    ...(entity.elevation ? { elevation: entity.elevation } : {}),
    ...(entity.type === "line" && entity.deltaZ
      ? { deltaZ: entity.deltaZ }
      : {}),
    ...(hasThickness(entity) && entity.thickness
      ? { thickness: entity.thickness }
      : {}),
    ...(entity.normal ? { normal: { ...entity.normal } } : {}),
  }
}

function cloneEntityShape(entity: Entity): Entity {
  const color = entity.color ? { color: entity.color } : {}
  const linetype = entity.linetype ? { linetype: entity.linetype } : {}
  const lineweight =
    entity.lineweight !== undefined ? { lineweight: entity.lineweight } : {}
  const overrides = { ...color, ...linetype, ...lineweight }
  switch (entity.type) {
    case "line":
      return {
        id: entity.id,
        type: "line",
        layerId: entity.layerId,
        ...overrides,
        start: { x: entity.start.x, y: entity.start.y },
        end: { x: entity.end.x, y: entity.end.y },
      }
    case "circle":
      return {
        id: entity.id,
        type: "circle",
        layerId: entity.layerId,
        ...overrides,
        center: { x: entity.center.x, y: entity.center.y },
        radius: entity.radius,
      }
    case "arc":
      return {
        id: entity.id,
        type: "arc",
        layerId: entity.layerId,
        ...overrides,
        center: { x: entity.center.x, y: entity.center.y },
        radius: entity.radius,
        startAngle: entity.startAngle,
        endAngle: entity.endAngle,
      }
    case "ellipse":
      return {
        id: entity.id,
        type: "ellipse",
        layerId: entity.layerId,
        ...overrides,
        center: { x: entity.center.x, y: entity.center.y },
        majorAxis: { x: entity.majorAxis.x, y: entity.majorAxis.y },
        ratio: entity.ratio,
        // Absent on a full ellipse, exactly as DXF omits nothing but means the
        // same by writing the whole 0..2π range.
        ...(entity.startParam !== undefined && entity.endParam !== undefined
          ? { startParam: entity.startParam, endParam: entity.endParam }
          : {}),
      }
    case "spline":
      return {
        id: entity.id,
        type: "spline",
        layerId: entity.layerId,
        ...overrides,
        method: entity.method,
        points: entity.points.map((p) => ({ x: p.x, y: p.y, z: p.z })),
        degree: entity.degree,
        knots: entity.knots,
        closed: entity.closed,
        ...(entity.startTangent
          ? { startTangent: { ...entity.startTangent } }
          : {}),
        ...(entity.endTangent ? { endTangent: { ...entity.endTangent } } : {}),
        ...(entity.knotVector ? { knotVector: [...entity.knotVector] } : {}),
        ...(entity.weights ? { weights: [...entity.weights] } : {}),
      }
    case "polyline":
      return {
        id: entity.id,
        type: "polyline",
        layerId: entity.layerId,
        ...overrides,
        vertices: entity.vertices.map((v) => ({ x: v.x, y: v.y })),
        closed: entity.closed,
        ...(entity.bulges ? { bulges: entity.bulges.slice() } : {}),
        ...storedWidths(entity),
        ...(entity.linetypeGeneration ? { linetypeGeneration: true } : {}),
        ...(entity.fit ? { fit: storedFit(entity.fit) } : {}),
      }
    case "polyline3d":
      return {
        id: entity.id,
        type: "polyline3d",
        layerId: entity.layerId,
        ...overrides,
        vertices: entity.vertices.map((v) => ({ x: v.x, y: v.y, z: v.z })),
        closed: entity.closed,
        ...(entity.fit ? { fit: { ...entity.fit } } : {}),
      }
    case "face3d": {
      const [a, b, c, d] = entity.corners
      const at = (v: Vec3): Vec3 => ({ x: v.x, y: v.y, z: v.z })
      return {
        id: entity.id,
        type: "face3d",
        layerId: entity.layerId,
        ...overrides,
        corners: [at(a), at(b), at(c), at(d)],
        ...(entity.invisibleEdges
          ? { invisibleEdges: entity.invisibleEdges }
          : {}),
      }
    }
    case "polygonMesh": {
      const at = (v: Vec3): Vec3 => ({ x: v.x, y: v.y, z: v.z })
      return {
        id: entity.id,
        type: "polygonMesh",
        layerId: entity.layerId,
        ...overrides,
        m: entity.m,
        n: entity.n,
        vertices: entity.vertices.map(at),
        closedM: entity.closedM,
        closedN: entity.closedN,
        ...(entity.smooth ? { smooth: { ...entity.smooth } } : {}),
      }
    }
    case "text":
      return {
        id: entity.id,
        type: "text",
        layerId: entity.layerId,
        ...overrides,
        position: { x: entity.position.x, y: entity.position.y },
        value: entity.value,
        height: entity.height,
        rotation: entity.rotation,
        justify: entity.justify,
        styleId: entity.styleId,
      }
    case "mtext":
      return {
        id: entity.id,
        type: "mtext",
        layerId: entity.layerId,
        ...overrides,
        position: { x: entity.position.x, y: entity.position.y },
        contents: entity.contents,
        height: entity.height,
        width: entity.width,
        rotation: entity.rotation,
        attachment: entity.attachment,
        lineSpacingStyle: entity.lineSpacingStyle,
        lineSpacingFactor: entity.lineSpacingFactor,
        styleId: entity.styleId,
      }
    case "attdef":
      return {
        id: entity.id,
        type: "attdef",
        layerId: entity.layerId,
        ...overrides,
        position: { x: entity.position.x, y: entity.position.y },
        height: entity.height,
        rotation: entity.rotation,
        justify: entity.justify,
        styleId: entity.styleId,
        tag: entity.tag,
        prompt: entity.prompt,
        value: entity.value,
        modes: { ...entity.modes },
      }
    case "dimension":
      return {
        id: entity.id,
        type: "dimension",
        layerId: entity.layerId,
        ...overrides,
        kind: entity.kind,
        first: { x: entity.first.x, y: entity.first.y },
        second: { x: entity.second.x, y: entity.second.y },
        linePoint: { x: entity.linePoint.x, y: entity.linePoint.y },
        ...(entity.vertex
          ? { vertex: { x: entity.vertex.x, y: entity.vertex.y } }
          : {}),
        ...(entity.textPoint
          ? { textPoint: { x: entity.textPoint.x, y: entity.textPoint.y } }
          : {}),
        rotation: entity.rotation,
        ...(entity.text !== undefined ? { text: entity.text } : {}),
        ...(entity.textAngle !== undefined
          ? { textAngle: entity.textAngle }
          : {}),
        styleId: entity.styleId,
        ...(entity.overrides ? { overrides: { ...entity.overrides } } : {}),
      }
    case "hatch":
      return {
        id: entity.id,
        type: "hatch",
        layerId: entity.layerId,
        ...overrides,
        loops: entity.loops.map((loop) => ({
          vertices: loop.vertices.map((v) => ({ x: v.x, y: v.y })),
          ...(loop.bulges ? { bulges: loop.bulges.slice() } : {}),
        })),
        patternId: entity.patternId,
        ...(entity.patternType ? { patternType: entity.patternType } : {}),
        ...(entity.patternLines
          ? {
              patternLines: entity.patternLines.map((l) => ({
                angle: l.angle,
                origin: { x: l.origin.x, y: l.origin.y },
                deltaX: l.deltaX,
                deltaY: l.deltaY,
                dashes: l.dashes.slice(),
              })),
            }
          : {}),
        patternScale: entity.patternScale,
        patternAngle: entity.patternAngle,
        origin: { x: entity.origin.x, y: entity.origin.y },
        ...(entity.gradient
          ? {
              gradient: {
                name: entity.gradient.name,
                colors: [entity.gradient.colors[0], entity.gradient.colors[1]],
                ...(entity.gradient.tint !== undefined
                  ? { tint: entity.gradient.tint }
                  : {}),
                angle: entity.gradient.angle,
                centered: entity.gradient.centered,
              },
            }
          : {}),
      }
    case "insert":
      return {
        id: entity.id,
        type: "insert",
        layerId: entity.layerId,
        ...overrides,
        blockId: entity.blockId,
        position: { x: entity.position.x, y: entity.position.y },
        scaleX: entity.scaleX,
        scaleY: entity.scaleY,
        rotation: entity.rotation,
        ...(entity.attributes
          ? { attributes: entity.attributes.map(cloneBlockAttribute) }
          : {}),
        ...(entity.array ? { array: cloneArray(entity.array) } : {}),
        ...(entity.grid ? { grid: { ...entity.grid } } : {}),
      }
    case "region":
      return {
        id: entity.id,
        type: "region",
        layerId: entity.layerId,
        ...overrides,
        faces: entity.faces.map((face) => ({
          loops: face.loops.map((loop) => loop.map(storedEdge)),
        })),
      }
    case "solid3d":
      return {
        id: entity.id,
        type: "solid3d",
        layerId: entity.layerId,
        ...overrides,
        brep: storedBrep(entity.brep),
        ...(entity.primitive ? { primitive: { ...entity.primitive } } : {}),
        ...(entity.sweep ? { sweep: storedSweep(entity.sweep) } : {}),
      }
    case "point":
      return {
        id: entity.id,
        type: "point",
        layerId: entity.layerId,
        ...overrides,
        position: { x: entity.position.x, y: entity.position.y },
        ...(entity.xAxisAngle ? { xAxisAngle: entity.xAxisAngle } : {}),
      }
    case "wipeout":
      return {
        id: entity.id,
        type: "wipeout",
        layerId: entity.layerId,
        ...overrides,
        vertices: entity.vertices.map((p) => ({ x: p.x, y: p.y })),
      }
    case "xline":
    case "ray":
      return {
        id: entity.id,
        type: entity.type,
        layerId: entity.layerId,
        ...overrides,
        base: { x: entity.base.x, y: entity.base.y },
        direction: { x: entity.direction.x, y: entity.direction.y },
        ...(entity.directionZ ? { directionZ: entity.directionZ } : {}),
      }
    case "mleader": {
      const xy = (p: Vec2): Vec2 => ({ x: p.x, y: p.y })
      const content = entity.content
      return {
        id: entity.id,
        type: "mleader",
        layerId: entity.layerId,
        ...overrides,
        branches: entity.branches.map((branch) => ({
          landing: xy(branch.landing),
          direction: xy(branch.direction),
          doglegLength: branch.doglegLength,
          lines: branch.lines.map((line) => line.map(xy)),
        })),
        path: entity.path,
        dogleg: entity.dogleg,
        arrowSize: entity.arrowSize,
        landingGap: entity.landingGap,
        ...(content?.kind === "mtext"
          ? { content: { ...content, position: xy(content.position) } }
          : content?.kind === "block"
            ? { content: { ...content, position: xy(content.position) } }
            : {}),
        ...(entity.lineColor ? { lineColor: entity.lineColor } : {}),
        style: { ...entity.style },
        kept: {
          ...entity.kept,
          base: xy(entity.kept.base),
          planeOrigin: xy(entity.kept.planeOrigin),
        },
      }
    }
    case "table":
      return {
        id: entity.id,
        type: "table",
        layerId: entity.layerId,
        ...overrides,
        position: { x: entity.position.x, y: entity.position.y },
        direction: { x: entity.direction.x, y: entity.direction.y },
        rowHeights: [...entity.rowHeights],
        columnWidths: [...entity.columnWidths],
        // In the order the reader writes them, so a file reads back the same.
        cells: entity.cells.map((cell) => ({
          ...(cell.text !== undefined ? { text: cell.text } : {}),
          ...(cell.block
            ? {
                block: {
                  blockId: cell.block.blockId,
                  scale: cell.block.scale,
                  autoFit: cell.block.autoFit,
                },
              }
            : {}),
          ...(cell.span
            ? { span: { columns: cell.span.columns, rows: cell.span.rows } }
            : {}),
          ...(cell.merged ? { merged: true as const } : {}),
          ...(cell.alignment ? { alignment: cell.alignment } : {}),
          ...(cell.textStyleId ? { textStyleId: cell.textStyleId } : {}),
          ...(cell.textHeight !== undefined
            ? { textHeight: cell.textHeight }
            : {}),
          ...(cell.rotation !== undefined ? { rotation: cell.rotation } : {}),
          ...(cell.flags !== undefined ? { flags: cell.flags } : {}),
        })),
        style: {
          ...entity.style,
          data: { ...entity.style.data },
          title: { ...entity.style.title },
          header: { ...entity.style.header },
        },
        ...(entity.overrides
          ? {
              overrides: {
                ...entity.overrides,
                ...(entity.overrides.textHeights
                  ? { textHeights: { ...entity.overrides.textHeights } }
                  : {}),
              },
            }
          : {}),
      }
    case "image":
      return {
        id: entity.id,
        type: "image",
        layerId: entity.layerId,
        ...overrides,
        position: { x: entity.position.x, y: entity.position.y },
        u: { x: entity.u.x, y: entity.u.y },
        v: { x: entity.v.x, y: entity.v.y },
        width: entity.width,
        height: entity.height,
        image: {
          name: entity.image.name,
          path: entity.image.path,
          ...(entity.image.pixelSize !== undefined
            ? { pixelSize: entity.image.pixelSize }
            : {}),
          ...(entity.image.units !== undefined
            ? { units: entity.image.units }
            : {}),
        },
        ...(entity.display !== undefined ? { display: entity.display } : {}),
        ...(entity.brightness !== undefined
          ? { brightness: entity.brightness }
          : {}),
        ...(entity.contrast !== undefined ? { contrast: entity.contrast } : {}),
        ...(entity.fade !== undefined ? { fade: entity.fade } : {}),
        ...(entity.clip
          ? {
              clip: {
                polygonal: entity.clip.polygonal,
                points: entity.clip.points.map((p) => ({ x: p.x, y: p.y })),
                ...(entity.clip.off ? { off: true } : {}),
              },
            }
          : {}),
      }
    case "solid2d": {
      const [a, b, c, d] = entity.corners
      const at = (p: Vec2): Vec2 => ({ x: p.x, y: p.y })
      return {
        id: entity.id,
        type: "solid2d",
        layerId: entity.layerId,
        ...overrides,
        corners: [at(a), at(b), at(c), at(d)],
      }
    }
    case "leader": {
      const at = (p: Vec2): Vec2 => ({ x: p.x, y: p.y })
      return {
        id: entity.id,
        type: "leader",
        layerId: entity.layerId,
        ...overrides,
        vertices: entity.vertices.map(at),
        arrow: entity.arrow,
        spline: entity.spline,
        hook: entity.hook,
        ...(entity.horizontal ? { horizontal: entity.horizontal } : {}),
        ...(entity.annotation ? { annotation: { ...entity.annotation } } : {}),
        ...(entity.textWidth !== undefined
          ? { textWidth: entity.textWidth }
          : {}),
        ...(entity.textHeight !== undefined
          ? { textHeight: entity.textHeight }
          : {}),
        ...(entity.textOffset ? { textOffset: at(entity.textOffset) } : {}),
        ...(entity.blockOffset ? { blockOffset: at(entity.blockOffset) } : {}),
        styleId: entity.styleId,
        ...(entity.overrides
          ? { overrides: storedLeaderOverrides(entity.overrides) }
          : {}),
      }
    }
  }
}

function storedSweep(sweep: SolidSweep): SolidSweep {
  switch (sweep.kind) {
    case "extrusion":
      return { kind: "extrusion", height: sweep.height, taper: sweep.taper }
    case "revolve":
      return {
        kind: "revolve",
        start: sweep.start,
        angle: sweep.angle,
        axis: storedVec3(sweep.axis),
      }
    case "sweep":
      return {
        kind: "sweep",
        length: sweep.length,
        rotation: sweep.rotation,
        scale: sweep.scale,
        twist: sweep.twist,
        bank: sweep.bank,
      }
    case "loft":
      return {
        kind: "loft",
        sections: sweep.sections,
        ...(sweep.path ? { path: true as const } : {}),
        ...(sweep.guides ? { guides: sweep.guides } : {}),
      }
  }
}

/** A solid's boundary as the file holds it, nothing but its own fields. */
function storedBrep(brep: Brep): Brep {
  return {
    vertices: brep.vertices.map(storedVec3),
    edges: brep.edges.map((e) => ({
      start: e.start,
      end: e.end,
      curve: storedCurve(e.curve),
    })),
    faces: brep.faces.map((face) => ({
      surface: storedSurface(face.surface),
      loops: face.loops.map((loop) =>
        loop.map((c) => ({ edge: c.edge, reversed: c.reversed }))
      ),
      ...(face.domain
        ? {
            domain: {
              u: [face.domain.u[0], face.domain.u[1]] as const,
              v: [face.domain.v[0], face.domain.v[1]] as const,
            },
          }
        : {}),
    })),
  }
}

/** A solid's NURBS as the file holds it, its control points in space. */
function storedNurbs(curve: BSplineCurve): BSplineCurve {
  return {
    degree: curve.degree,
    knots: [...curve.knots],
    controlPoints: curve.controlPoints.map(storedVec3),
    ...(curve.weights ? { weights: [...curve.weights] } : {}),
  }
}

function storedSwept(c: SweptCurve): SweptCurve {
  return c.kind === "ellipse"
    ? {
        kind: "ellipse",
        center: storedVec3(c.center),
        majorAxis: storedVec3(c.majorAxis),
        minorAxis: storedVec3(c.minorAxis),
      }
    : { kind: "spline", curve: storedNurbs(c.curve) }
}

const storedVec3 = (v: Vec3): Vec3 => ({ x: v.x, y: v.y, z: v.z })

function storedMotion(m: SweepMotion): SweepMotion {
  const rail: RailCurve =
    m.rail.kind === "line"
      ? {
          kind: "line",
          start: storedVec3(m.rail.start),
          end: storedVec3(m.rail.end),
        }
      : storedSwept(m.rail)
  return {
    rail,
    range: [m.range[0], m.range[1]],
    scale: m.scale,
    twist: m.twist,
    ...(m.fixed ? { fixed: true as const } : {}),
  }
}

function storedCurve(c: BrepCurve): BrepCurve {
  switch (c.kind) {
    case "line":
    case "point":
      return { kind: c.kind }
    case "circle":
      return {
        kind: "circle",
        center: storedVec3(c.center),
        normal: storedVec3(c.normal),
        radius: c.radius,
      }
    case "ellipse":
      return {
        kind: "ellipse",
        center: storedVec3(c.center),
        normal: storedVec3(c.normal),
        majorAxis: storedVec3(c.majorAxis),
        ratio: c.ratio,
      }
    case "spline":
      return { kind: "spline", curve: storedNurbs(c.curve) }
    case "swept":
      return {
        kind: "swept",
        motion: storedMotion(c.motion),
        point: storedVec3(c.point),
        ...(c.span ? { span: [c.span[0], c.span[1]] } : {}),
        ...(c.track ? { track: storedNurbs(c.track) } : {}),
      }
  }
}

function storedSurface(s: BrepSurface): BrepSurface {
  switch (s.kind) {
    case "plane":
      return {
        kind: "plane",
        origin: storedVec3(s.origin),
        normal: storedVec3(s.normal),
      }
    case "cylinder":
      return {
        kind: "cylinder",
        origin: storedVec3(s.origin),
        axis: storedVec3(s.axis),
        xAxis: storedVec3(s.xAxis),
        radius: s.radius,
        ratio: s.ratio,
      }
    case "cone":
      return {
        kind: "cone",
        apex: storedVec3(s.apex),
        axis: storedVec3(s.axis),
        xAxis: storedVec3(s.xAxis),
        slope: s.slope,
        ratio: s.ratio,
      }
    case "sphere":
      return {
        kind: "sphere",
        center: storedVec3(s.center),
        axis: storedVec3(s.axis),
        xAxis: storedVec3(s.xAxis),
        radius: s.radius,
      }
    case "torus":
      return {
        kind: "torus",
        center: storedVec3(s.center),
        axis: storedVec3(s.axis),
        xAxis: storedVec3(s.xAxis),
        majorRadius: s.majorRadius,
        minorRadius: s.minorRadius,
      }
    case "extrusion":
      return {
        kind: "extrusion",
        profile: storedSwept(s.profile),
        direction: storedVec3(s.direction),
      }
    case "revolution":
      return {
        kind: "revolution",
        profile: storedSwept(s.profile),
        origin: storedVec3(s.origin),
        axis: storedVec3(s.axis),
      }
    case "sweep":
      return {
        kind: "sweep",
        profile: storedSwept(s.profile),
        motion: storedMotion(s.motion),
      }
    case "nurbs":
      return { kind: "nurbs", surface: storedNurbsSurface(s.surface) }
    case "pathLoft":
      return {
        kind: "pathLoft",
        net: storedNurbsSurface(s.net),
        motion: storedMotion(s.motion),
      }
  }
}

function storedNurbsSurface(n: NurbsSurface): NurbsSurface {
  return {
    degreeU: n.degreeU,
    degreeV: n.degreeV,
    knotsU: [...n.knotsU],
    knotsV: [...n.knotsV],
    points: n.points.map((row) => row.map(storedVec3)),
    ...(n.weights ? { weights: n.weights.map((row) => [...row]) } : {}),
  }
}

/** A region's edge as the file holds it, nothing but its own fields. */
function storedEdge(edge: PlanarCurve): PlanarCurve {
  switch (edge.kind) {
    case "line":
      return {
        kind: "line",
        start: { x: edge.start.x, y: edge.start.y },
        end: { x: edge.end.x, y: edge.end.y },
      }
    case "arc":
      return {
        kind: "arc",
        center: { x: edge.center.x, y: edge.center.y },
        radius: edge.radius,
        startAngle: edge.startAngle,
        sweep: edge.sweep,
      }
    case "ellipse":
      return {
        kind: "ellipse",
        center: { x: edge.center.x, y: edge.center.y },
        majorAxis: { x: edge.majorAxis.x, y: edge.majorAxis.y },
        ratio: edge.ratio,
        startParam: edge.startParam,
        sweep: edge.sweep,
      }
    case "spline":
      return {
        kind: "spline",
        curve: {
          degree: edge.curve.degree,
          knots: [...edge.curve.knots],
          controlPoints: edge.curve.controlPoints.map((p) => ({
            x: p.x,
            y: p.y,
            z: 0,
          })),
          ...(edge.curve.weights ? { weights: [...edge.curve.weights] } : {}),
        },
        from: edge.from,
        to: edge.to,
      }
  }
}

function cloneArray(array: ArrayParameters): ArrayParameters {
  switch (array.kind) {
    case "rectangular":
      return {
        kind: "rectangular",
        columns: array.columns,
        rows: array.rows,
        colSpacing: array.colSpacing,
        rowSpacing: array.rowSpacing,
        rowElevation: array.rowElevation,
        levels: array.levels,
        levelSpacing: array.levelSpacing,
        axis: { x: array.axis.x, y: array.axis.y },
      }
    case "polar":
      return {
        kind: "polar",
        center: { x: array.center.x, y: array.center.y },
        basePoint: { x: array.basePoint.x, y: array.basePoint.y },
        items: array.items,
        fill: array.fill,
        clockwise: array.clockwise,
        rotate: array.rotate,
        ...(array.sourceBase
          ? { sourceBase: { x: array.sourceBase.x, y: array.sourceBase.y } }
          : {}),
      }
    case "path":
      return {
        kind: "path",
        path: {
          pieces: array.path.pieces.map(clonePathPiece),
          length: array.path.length,
          closed: array.path.closed,
        },
        pathId: array.pathId,
        method: array.method,
        items: array.items,
        spacing: array.spacing,
        align: array.align,
      }
  }
}

function clonePathPiece(piece: ArrayPathPiece): ArrayPathPiece {
  return piece.kind === "line"
    ? {
        kind: "line",
        a: { x: piece.a.x, y: piece.a.y },
        b: { x: piece.b.x, y: piece.b.y },
      }
    : {
        kind: "arc",
        center: { x: piece.center.x, y: piece.center.y },
        radius: piece.radius,
        start: piece.start,
        sweep: piece.sweep,
      }
}

function cloneBlockAttribute(attribute: BlockAttribute): BlockAttribute {
  return {
    tag: attribute.tag,
    value: attribute.value,
    position: { x: attribute.position.x, y: attribute.position.y },
    ...(attribute.elevation ? { elevation: attribute.elevation } : {}),
    height: attribute.height,
    rotation: attribute.rotation,
    justify: attribute.justify,
    styleId: attribute.styleId,
    invisible: attribute.invisible,
    layerId: attribute.layerId,
    ...(attribute.color ? { color: attribute.color } : {}),
    ...(attribute.linetype ? { linetype: attribute.linetype } : {}),
    ...(attribute.lineweight !== undefined
      ? { lineweight: attribute.lineweight }
      : {}),
  }
}

function cloneBlock(block: BlockDefinition): BlockDefinition {
  return {
    id: block.id,
    name: block.name,
    basePoint: { x: block.basePoint.x, y: block.basePoint.y },
    ...(block.baseElevation ? { baseElevation: block.baseElevation } : {}),
    entities: block.entities.map(cloneEntity),
    ...(block.xref
      ? {
          xref: {
            path: block.xref.path,
            ...(block.xref.overlay ? { overlay: true } : {}),
          },
        }
      : {}),
  }
}

/** An external reference's source, from 54: a path, or no xref at all. */
function parseXref(value: unknown): XrefSource | undefined {
  if (!isRecord(value) || typeof value.path !== "string") return undefined
  return {
    path: value.path,
    ...(value.overlay === true ? { overlay: true } : {}),
  }
}

/**
 * The block table. A definition needs a name (which is its identity) and at
 * least one object; anything else is skipped, like a malformed entity.
 */
function parseBlocks(value: unknown, version: number): BlockDefinition[] {
  if (!Array.isArray(value)) return []
  const blocks: BlockDefinition[] = []
  const seen = new Set<string>()
  for (const raw of value) {
    if (!isRecord(raw)) continue
    const name =
      typeof raw.name === "string" && raw.name.length > 0
        ? raw.name
        : typeof raw.id === "string" && raw.id.length > 0
          ? raw.id
          : null
    if (!name || seen.has(name)) continue
    const entities = parseEntities(raw.entities, version)
    const xref = parseXref(raw.xref)
    // An external reference's objects are only its label, drawn in its place.
    if (entities.length === 0 && !xref) continue
    seen.add(name)
    const block = createBlockDefinition(
      name,
      parseVec2(raw.basePoint) ?? { x: 0, y: 0 },
      entities,
      isFiniteNumber(raw.baseElevation) ? raw.baseElevation : 0
    )
    blocks.push(xref ? { ...block, xref } : block)
  }
  return blocks
}

function cloneDimStyle(style: DimStyle): DimStyle {
  return { ...style }
}

function cloneLinetype(linetype: Linetype): Linetype {
  return {
    name: linetype.name,
    description: linetype.description,
    pattern: [...linetype.pattern],
    ...(linetype.elements && {
      elements: linetype.elements.map((element) => ({
        ...element,
        offset: { ...element.offset },
      })),
    }),
  }
}

function cloneTextStyle(style: TextStyle): TextStyle {
  return { id: style.id, name: style.name, height: style.height }
}

function cloneLayer(layer: Layer): Layer {
  return {
    id: layer.id,
    name: layer.name,
    color: layer.color,
    linetype: layer.linetype,
    lineweight: layer.lineweight,
    visible: layer.visible,
    locked: layer.locked,
  }
}

/** SURFU's or SURFV's 0 to 200, else acadiso's 6. */
function surfaceDensity(value: unknown): number {
  return Number.isInteger(value) &&
    (value as number) >= 0 &&
    (value as number) <= 200
    ? (value as number)
    : 6
}

function storedSettings(settings: DocumentSettings): StoredSettings {
  const {
    currentLinetypeScale,
    filletRadius,
    splineType,
    splineSegments,
    surfaceType,
    surfaceU,
    surfaceV,
    isolines,
    visualStyle,
    pointMode,
    pointSize,
    wipeoutFrame,
    imageFrame,
    filletRadius3d,
    loftNormals,
    loftAngle1,
    loftAngle2,
    loftMagnitude1,
    loftMagnitude2,
    loftParam,
    chamferDistance1,
    chamferDistance2,
    textSize,
    textJustify,
    textRotation,
    hatchPatternName,
    hatchPatternScale,
    hatchPatternAngle,
    orthoMode,
    snapMode,
    snapUnit,
    gridMode,
    fillMode,
    polylineWidth,
    anglePrecision,
    elevation,
    thickness,
    ucs,
    ucsOrthographic,
    namedUcs,
    namedViews,
    viewCube,
    currentColor,
    currentLinetype,
    currentLineweight,
    ...rest
  } = settings
  // TEXT's rotation and the HP variables are per drawing, never saved
  // (rectang/p311, p303).
  void textRotation
  void hatchPatternName
  void hatchPatternScale
  void hatchPatternAngle
  return {
    ...rest,
    ...(currentColor !== COLOR_BYLAYER ? { currentColor } : {}),
    ...(currentLinetype !== LINETYPE_BYLAYER ? { currentLinetype } : {}),
    ...(currentLineweight !== LINEWEIGHT_BYLAYER ? { currentLineweight } : {}),
    ucs: storedUcs(ucs),
    ...(ucsOrthographic ? { ucsOrthographic } : {}),
    namedUcs: namedUcs.map((entry) => ({
      name: entry.name,
      ucs: storedUcs(entry.ucs),
    })),
    ...(namedViews.length > 0
      ? { namedViews: namedViews.map(storedNamedView) }
      : {}),
    ...(anglePrecision ? { anglePrecision } : {}),
    ...(elevation ? { elevation } : {}),
    ...(thickness ? { thickness } : {}),
    ...(fillMode ? {} : { fillMode: false as const }),
    ...(polylineWidth ? { polylineWidth } : {}),
    ...(currentLinetypeScale !== 1 ? { currentLinetypeScale } : {}),
    ...(filletRadius ? { filletRadius } : {}),
    ...(splineType !== 6 ? { splineType } : {}),
    ...(splineSegments !== 8 ? { splineSegments } : {}),
    ...(surfaceType !== 6 ? { surfaceType } : {}),
    ...(surfaceU !== 6 ? { surfaceU } : {}),
    ...(surfaceV !== 6 ? { surfaceV } : {}),
    ...(isolines !== 4 ? { isolines } : {}),
    ...(visualStyle !== "2dWireframe" ? { visualStyle } : {}),
    ...(pointMode ? { pointMode } : {}),
    ...(pointSize ? { pointSize } : {}),
    ...(wipeoutFrame !== 1 ? { wipeoutFrame } : {}),
    ...(imageFrame !== 1 ? { imageFrame } : {}),
    ...(filletRadius3d !== 1 ? { filletRadius3d } : {}),
    ...(loftNormals !== 1 ? { loftNormals } : {}),
    ...(loftAngle1 !== Math.PI / 2 ? { loftAngle1 } : {}),
    ...(loftAngle2 !== Math.PI / 2 ? { loftAngle2 } : {}),
    ...(loftMagnitude1 ? { loftMagnitude1 } : {}),
    ...(loftMagnitude2 ? { loftMagnitude2 } : {}),
    ...(loftParam !== 7 ? { loftParam } : {}),
    ...(chamferDistance1 ? { chamferDistance1 } : {}),
    ...(chamferDistance2 ? { chamferDistance2 } : {}),
    ...(textSize !== DEFAULT_DOCUMENT_SETTINGS.textSize ? { textSize } : {}),
    ...(textJustify !== "left" ? { textJustify } : {}),
    ...(orthoMode ? { orthoMode } : {}),
    ...(snapMode ? { snapMode } : {}),
    ...(snapUnit.x !== DEFAULT_DOCUMENT_SETTINGS.snapUnit.x ||
    snapUnit.y !== DEFAULT_DOCUMENT_SETTINGS.snapUnit.y
      ? { snapUnit: { x: snapUnit.x, y: snapUnit.y } }
      : {}),
    ...(gridMode ? {} : { gridMode }),
    ...(viewCube.visible ? {} : { navVCubeDisplay: 0 as const }),
    ...(viewCube.home
      ? {
          homeView: {
            direction: { ...viewCube.home.direction },
            up: { ...viewCube.home.up },
          },
        }
      : {}),
  }
}

function storedNamedView(view: NamedView): StoredNamedView {
  const { ucs, ...rest } = view
  return {
    ...rest,
    center: { ...view.center },
    direction: { ...view.direction },
    right: { ...view.right },
    ...(ucs ? { ucs: { ...ucs, ucs: storedUcs(ucs.ucs) } } : {}),
  }
}

function storedUcs(ucs: Ucs): StoredUcs {
  const origin = { ...ucs.origin }
  return isUpright(ucs)
    ? { origin, xAxis: { x: ucs.xAxis.x, y: ucs.xAxis.y } }
    : { origin, xAxis: { ...ucs.xAxis }, yAxis: { ...ucs.yAxis } }
}

/**
 * A colour as the file holds it: from version 64 an index colour's number or
 * a true colour's `#rrggbb`; before, every colour was its RGB (`legacyColor`).
 */
function fileColor(value: unknown, version: number): EntityColor | null {
  if (typeof value !== "string") return null
  return version < 64 ? legacyColor(value) : normalizeColor(value)
}

function parseSettings(value: unknown, version: number): DocumentSettings {
  if (!isRecord(value)) return DEFAULT_DOCUMENT_SETTINGS
  const unit = LENGTH_UNITS.includes(value.unit as LengthUnit)
    ? (value.unit as LengthUnit)
    : DEFAULT_DOCUMENT_SETTINGS.unit
  const precision = isFiniteNumber(value.precision)
    ? Math.max(0, Math.min(8, Math.round(value.precision)))
    : DEFAULT_DOCUMENT_SETTINGS.precision
  const ltScale =
    isFiniteNumber(value.ltScale) && value.ltScale > 0
      ? Math.max(0.01, Math.min(1000, value.ltScale))
      : DEFAULT_DOCUMENT_SETTINGS.ltScale
  const lwDisplay =
    typeof value.lwDisplay === "boolean"
      ? value.lwDisplay
      : DEFAULT_DOCUMENT_SETTINGS.lwDisplay
  const attributeDisplay =
    value.attributeDisplay === "on" || value.attributeDisplay === "off"
      ? value.attributeDisplay
      : "normal"
  const ucs = parseUcs(value.ucs) ?? WORLD_UCS
  const namedUcs = parseNamedUcs(value.namedUcs)
  const ucsName =
    typeof value.ucsName === "string" &&
    namedUcs.some((entry) => entry.name === value.ucsName)
      ? value.ucsName
      : null
  const ucsOrthographic = ORTHOGRAPHIC_UCS.find(
    (kind) => kind === value.ucsOrthographic
  )
  const icon = isRecord(value.ucsIcon) ? value.ucsIcon : {}
  const ucsIcon = {
    visible:
      typeof icon.visible === "boolean"
        ? icon.visible
        : DEFAULT_DOCUMENT_SETTINGS.ucsIcon.visible,
    atOrigin:
      typeof icon.atOrigin === "boolean"
        ? icon.atOrigin
        : DEFAULT_DOCUMENT_SETTINGS.ucsIcon.atOrigin,
  }
  return {
    unit,
    precision,
    // A drawing from before AUPREC has the starting 0.
    anglePrecision: isFiniteNumber(value.anglePrecision)
      ? Math.max(0, Math.min(8, Math.round(value.anglePrecision)))
      : DEFAULT_DOCUMENT_SETTINGS.anglePrecision,
    ltScale,
    lwDisplay,
    attributeDisplay,
    ucs,
    ucsName,
    ucsOrthographic: ucsOrthographic ?? null,
    namedUcs,
    // A drawing from before 73 has no VIEW table.
    namedViews: parseNamedViews(value.namedViews),
    ucsIcon,
    elevation: isFiniteNumber(value.elevation) ? value.elevation : 0,
    thickness: isFiniteNumber(value.thickness) ? value.thickness : 0,
    viewCube: {
      visible: value.navVCubeDisplay !== 0,
      home: parseSavedView(value.homeView),
    },
    // A drawing from before 25 has none of them: everything new is ByLayer.
    currentColor: fileColor(value.currentColor, version) ?? COLOR_BYLAYER,
    currentLinetype:
      typeof value.currentLinetype === "string" &&
      value.currentLinetype.length > 0
        ? value.currentLinetype
        : LINETYPE_BYLAYER,
    currentLineweight: isFiniteNumber(value.currentLineweight)
      ? clampLineweight(value.currentLineweight)
      : LINEWEIGHT_BYLAYER,
    // A drawing from before 53 has the starting 1.
    currentLinetypeScale:
      isFiniteNumber(value.currentLinetypeScale) &&
      value.currentLinetypeScale > 0
        ? value.currentLinetypeScale
        : 1,
    // A drawing from before 27 fills, and PLINE starts at 0.
    fillMode: value.fillMode !== false,
    polylineWidth:
      isFiniteNumber(value.polylineWidth) && value.polylineWidth > 0
        ? value.polylineWidth
        : 0,
    // A drawing from before 28 has acadiso's.
    filletRadius: nonNegative(value.filletRadius),
    // A drawing from before 40 has acadiso's.
    splineType: value.splineType === 5 ? 5 : 6,
    splineSegments:
      Number.isInteger(value.splineSegments) &&
      value.splineSegments !== 0 &&
      Math.abs(value.splineSegments as number) <= 32768
        ? (value.splineSegments as number)
        : 8,
    // A drawing from before 65 has acadiso's.
    surfaceType:
      value.surfaceType === 5 || value.surfaceType === 8
        ? value.surfaceType
        : 6,
    surfaceU: surfaceDensity(value.surfaceU),
    surfaceV: surfaceDensity(value.surfaceV),
    // A drawing from before 43 has acadiso's.
    isolines:
      Number.isInteger(value.isolines) &&
      (value.isolines as number) >= 0 &&
      (value.isolines as number) <= 2047
        ? (value.isolines as number)
        : 4,
    // A drawing from before 48 is in 2D Wireframe.
    visualStyle:
      VISUAL_STYLES.find((style) => style === value.visualStyle) ??
      "2dWireframe",
    // A drawing from before 50 has no points: acadiso's.
    pointMode:
      typeof value.pointMode === "number" && isPointMode(value.pointMode)
        ? value.pointMode
        : 0,
    pointSize: isFiniteNumber(value.pointSize) ? value.pointSize : 0,
    // A drawing from before 58 has no wipeouts: acadiso's.
    wipeoutFrame:
      value.wipeoutFrame === 0 || value.wipeoutFrame === 2
        ? value.wipeoutFrame
        : 1,
    // A drawing from before 59 has no images: acadiso's.
    imageFrame:
      value.imageFrame === 0 || value.imageFrame === 2 ? value.imageFrame : 1,
    // A drawing from before 49 has acadiso's.
    filletRadius3d:
      isFiniteNumber(value.filletRadius3d) && value.filletRadius3d > 0
        ? value.filletRadius3d
        : 1,
    // A drawing from before 69 has acadiso's.
    loftNormals: integerIn(value.loftNormals, 0, 6, 1),
    loftAngle1: loftAngle(value.loftAngle1),
    loftAngle2: loftAngle(value.loftAngle2),
    loftMagnitude1: nonNegative(value.loftMagnitude1),
    loftMagnitude2: nonNegative(value.loftMagnitude2),
    loftParam: integerIn(value.loftParam, 0, 31, 7),
    chamferDistance1: nonNegative(value.chamferDistance1),
    chamferDistance2: nonNegative(value.chamferDistance2),
    textSize:
      isFiniteNumber(value.textSize) && value.textSize > 0
        ? value.textSize
        : DEFAULT_DOCUMENT_SETTINGS.textSize,
    textJustify:
      TEXT_JUSTIFICATIONS.find((justify) => justify === value.textJustify) ??
      DEFAULT_DOCUMENT_SETTINGS.textJustify,
    textRotation: DEFAULT_DOCUMENT_SETTINGS.textRotation,
    hatchPatternName: DEFAULT_DOCUMENT_SETTINGS.hatchPatternName,
    hatchPatternScale: DEFAULT_DOCUMENT_SETTINGS.hatchPatternScale,
    hatchPatternAngle: DEFAULT_DOCUMENT_SETTINGS.hatchPatternAngle,
    orthoMode: value.orthoMode === true,
    snapMode: value.snapMode === true,
    snapUnit: parseSnapUnit(value.snapUnit),
    gridMode: value.gridMode !== false,
  }
}

function nonNegative(value: unknown): number {
  return isFiniteNumber(value) && value > 0 ? value : 0
}

/** A whole number from `min` to `max`, else `fallback`. */
function integerIn(
  value: unknown,
  min: number,
  max: number,
  fallback: number
): number {
  return Number.isInteger(value) &&
    (value as number) >= min &&
    (value as number) <= max
    ? (value as number)
    : fallback
}

/** A LOFT draft angle in `[0, 2π)`, else acadiso's quarter turn. */
function loftAngle(value: unknown): number {
  return isFiniteNumber(value) && value >= 0 && value < 2 * Math.PI
    ? value
    : Math.PI / 2
}

/** A spacing not above zero is no lattice, and the default stands. */
function parseSnapUnit(value: unknown): Vec2 {
  const unit = parseVec2(value)
  return unit && unit.x > 0 && unit.y > 0
    ? unit
    : DEFAULT_DOCUMENT_SETTINGS.snapUnit
}

/** A Home view whose two directions are not unit and square is no view, and the default stands. */
function parseSavedView(value: unknown): SavedView | null {
  if (!isRecord(value)) return null
  const direction = parseVec3(value.direction)
  const up = parseVec3(value.up)
  if (!direction || !up) return null
  const square =
    Math.abs(length3(direction) - 1) < 1e-9 &&
    Math.abs(length3(up) - 1) < 1e-9 &&
    Math.abs(dot3(direction, up)) < 1e-9
  return square ? { direction, up } : null
}

function parseUcs(value: unknown): Ucs | null {
  if (!isRecord(value)) return null
  const origin = parseVec2(value.origin)
  const xAxis = parseVec2(value.xAxis)
  if (!origin || !xAxis) return null
  const z = isRecord(value.origin) ? value.origin.z : undefined
  const at = { ...origin, z: isFiniteNumber(z) ? z : 0 }
  const yAxis = parseVec3(value.yAxis)
  const x3 = parseVec3(value.xAxis)
  if (!yAxis || !x3) return createUcs(at, xAxis)
  // Axes already square and of unit length are kept to the bit, so saving a
  // loaded drawing writes the same bytes.
  const square =
    Math.abs(length3(x3) - 1) < 1e-9 &&
    Math.abs(length3(yAxis) - 1) < 1e-9 &&
    Math.abs(dot3(x3, yAxis)) < 1e-9
  return square ? { origin: at, xAxis: x3, yAxis } : ucsFromAxes(at, x3, yAxis)
}

function parseNamedUcs(value: unknown): NamedUcs[] {
  if (!Array.isArray(value)) return []
  const table: NamedUcs[] = []
  for (const raw of value) {
    if (!isRecord(raw) || typeof raw.name !== "string") continue
    const name = raw.name.trim()
    const ucs = parseUcs(raw.ucs)
    const taken = table.some(
      (entry) => entry.name.toUpperCase() === name.toUpperCase()
    )
    if (name.length > 0 && ucs && !taken) table.push({ name, ucs })
  }
  return table
}

/**
 * The VIEW table: an entry with no name, a name taken, a negative size or
 * none at all, or a direction and right that are not square unit vectors is left
 * out; a UCS that does not read is dropped from its view, which keeps the rest.
 */
function parseNamedViews(value: unknown): NamedView[] {
  if (!Array.isArray(value)) return []
  const table: NamedView[] = []
  for (const raw of value) {
    if (!isRecord(raw) || typeof raw.name !== "string") continue
    const name = raw.name.trim()
    const center = parseVec3(raw.center)
    const direction = parseVec3(raw.direction)
    const right = parseVec3(raw.right)
    const { height, width } = raw
    if (
      name.length === 0 ||
      !center ||
      !direction ||
      !right ||
      !isFiniteNumber(height) ||
      !isFiniteNumber(width) ||
      // A Window of no height keeps its width, which Restore fits (view/p388).
      !(height >= 0) ||
      !(width >= 0) ||
      !(height + width > 0) ||
      Math.abs(length3(direction) - 1) > 1e-9 ||
      Math.abs(length3(right) - 1) > 1e-9 ||
      Math.abs(dot3(direction, right)) > 1e-9 ||
      table.some((entry) => entry.name.toUpperCase() === name.toUpperCase())
    ) {
      continue
    }
    table.push({
      name,
      center,
      height,
      width,
      direction,
      right,
      ucs: parseViewUcs(raw.ucs),
      visualStyle:
        VISUAL_STYLES.find((style) => style === raw.visualStyle) ??
        "2dWireframe",
    })
  }
  return table
}

function parseViewUcs(value: unknown): SavedViewUcs | null {
  if (!isRecord(value)) return null
  const ucs = parseUcs(value.ucs)
  if (!ucs) return null
  return {
    ucs,
    name:
      typeof value.name === "string" && value.name.length > 0
        ? value.name
        : null,
    orthographic:
      ORTHOGRAPHIC_UCS.find((kind) => kind === value.orthographic) ?? null,
  }
}

function parseEntities(value: unknown, version: number): Entity[] {
  if (!Array.isArray(value)) return []
  const entities: Entity[] = []
  for (const raw of value) {
    const entity = parseEntity(raw, version)
    if (entity) entities.push(entity)
  }
  return entities
}

function parseEntity(raw: unknown, version: number): Entity | null {
  const shape = parseEntityShape(raw, version)
  if (!shape || !isRecord(raw)) return shape
  return parsePlane(
    raw,
    isFiniteNumber(raw.linetypeScale)
      ? withLinetypeScale(shape, raw.linetypeScale)
      : shape
  )
}

/**
 * A drawing from before version 22 has none of these: everything lies on
 * Z = 0; one from before 23 has no normal, so everything faces +Z.
 */
function parsePlane(raw: Record<string, unknown>, entity: Entity): Entity {
  // Its vertices hold their Z: a plane in the file is not its own.
  if (
    entity.type === "polyline3d" ||
    entity.type === "face3d" ||
    entity.type === "polygonMesh" ||
    entity.type === "solid3d"
  ) {
    return entity
  }
  let placed = isFiniteNumber(raw.elevation)
    ? withElevation(entity, raw.elevation)
    : entity
  if (placed.type === "line" && isFiniteNumber(raw.deltaZ)) {
    placed = withDeltaZ(placed, raw.deltaZ)
  }
  if (hasThickness(placed) && isFiniteNumber(raw.thickness)) {
    placed = withThickness(placed, raw.thickness)
  }
  const normal = parseVec3(raw.normal)
  if (normal) placed = withNormal(placed, normal)
  return placed
}

function parseVec3(value: unknown): Vec3 | null {
  if (!isRecord(value)) return null
  const { x, y, z } = value
  return isFiniteNumber(x) && isFiniteNumber(y) && isFiniteNumber(z)
    ? { x, y, z }
    : null
}

/**
 * A spline's end tangent is the curve's derivative there, which SPLINE gives
 * unit (spline/p306). Before 29 it was only a direction, stored at the length
 * picked: read as AutoCAD would have stored that pick.
 */
function endTangentOf(value: unknown, version: number): Vec3 | undefined {
  const tangent = parseSplineVector(value)
  if (!tangent || version >= 29) return tangent ?? undefined
  const length = Math.hypot(tangent.x, tangent.y)
  return length > 0
    ? { x: tangent.x / length, y: tangent.y / length, z: 0 }
    : undefined
}

/** A list of finite numbers, or nothing when it is not one whole. */
function parseNumbers(value: unknown): number[] | undefined {
  return Array.isArray(value) && value.every(isFiniteNumber)
    ? [...value]
    : undefined
}

/**
 * A spline's point or tangent. Before 37 it had no Z, its points lying at the
 * elevation `parsePlane` then gives them; a Z left out is 0.
 */
function parseSplineVector(value: unknown): Vec3 | null {
  const point = parseVec2(value)
  if (!point || !isRecord(value)) return null
  return { ...point, z: isFiniteNumber(value.z) ? value.z : 0 }
}

/**
 * Before 32 the registry held acad.pat's imperial ANSI31 (spacing 0.125); it
 * holds acadiso.pat's (3.175) since (HATCH-D63). An older ANSI31 hatch is read
 * at its scale over 25.4, so it draws as it was saved.
 */
function hatchScaleOf(
  patternId: string,
  value: unknown,
  version: number
): number {
  const scale = isFiniteNumber(value) && value > 0 ? value : DEFAULT_HATCH_SCALE
  return version < 32 && patternId === "ANSI31" ? scale / 25.4 : scale
}

function parseEntityShape(raw: unknown, version: number): Entity | null {
  if (!isRecord(raw)) return null
  const id =
    typeof raw.id === "string" && raw.id.length > 0 ? raw.id : nextEntityId()
  const layerId =
    typeof raw.layerId === "string" && raw.layerId.length > 0
      ? raw.layerId
      : DEFAULT_LAYER_ID
  const own = fileColor(raw.color, version)
  const color = own ? { color: own } : {}
  const linetype =
    typeof raw.linetype === "string" && raw.linetype.length > 0
      ? { linetype: raw.linetype }
      : {}
  const lineweight = isFiniteNumber(raw.lineweight)
    ? { lineweight: clampLineweight(raw.lineweight) }
    : {}
  const overrides = { ...color, ...linetype, ...lineweight }

  switch (raw.type) {
    case "line": {
      const start = parseVec2(raw.start)
      const end = parseVec2(raw.end)
      if (!start || !end) return null
      return { id, type: "line", layerId, ...overrides, start, end }
    }
    case "circle": {
      const center = parseVec2(raw.center)
      if (!center || !isFiniteNumber(raw.radius) || raw.radius <= 0) return null
      return {
        id,
        type: "circle",
        layerId,
        ...overrides,
        center,
        radius: raw.radius,
      }
    }
    case "arc": {
      const center = parseVec2(raw.center)
      if (!center || !isFiniteNumber(raw.radius) || raw.radius <= 0) return null
      if (!isFiniteNumber(raw.startAngle) || !isFiniteNumber(raw.endAngle)) {
        return null
      }
      return {
        id,
        type: "arc",
        layerId,
        ...overrides,
        center,
        radius: raw.radius,
        startAngle: raw.startAngle,
        endAngle: raw.endAngle,
      }
    }
    case "ellipse": {
      const center = parseVec2(raw.center)
      const majorAxis = parseVec2(raw.majorAxis)
      if (!center || !majorAxis) return null
      if (majorAxis.x === 0 && majorAxis.y === 0) return null
      if (!isFiniteNumber(raw.ratio) || raw.ratio <= 0) return null
      // A stored range is trusted only when both ends are there; half of one
      // describes no sweep, so the ellipse loads whole rather than being lost.
      const swept =
        isFiniteNumber(raw.startParam) && isFiniteNumber(raw.endParam)
          ? { startParam: raw.startParam, endParam: raw.endParam }
          : {}
      // Built through the factory so a hand-edited file whose stored axis is
      // the shorter one is normalised instead of loading inside out.
      return {
        ...createEllipse(center, majorAxis, raw.ratio, {
          ...swept,
          layerId,
          id,
        }),
        ...overrides,
      }
    }
    case "spline": {
      const method = raw.method === "cv" ? "cv" : "fit"
      const points = Array.isArray(raw.points)
        ? raw.points.flatMap((p) => parseSplineVector(p) ?? [])
        : []
      if (points.length < 2) return null
      const knots =
        raw.knots === "sqrtChord" || raw.knots === "uniform"
          ? raw.knots
          : "chord"
      // Through the factory, so a hand-edited degree is clamped to 1–10 and
      // lowered to what the vertex count allows, and knots or weights that
      // do not fit the points are dropped. Version 38 brought them; an older
      // spline has neither.
      return {
        ...createSpline(method, points, {
          ...(isFiniteNumber(raw.degree) ? { degree: raw.degree } : {}),
          knots,
          closed: raw.closed === true,
          startTangent: parseSplineVector(raw.startTangent) ?? undefined,
          endTangent: endTangentOf(raw.endTangent, version),
          knotVector: parseNumbers(raw.knotVector),
          weights: parseNumbers(raw.weights),
          layerId,
          id,
        }),
        ...overrides,
      }
    }
    case "polyline": {
      const vertices = parseVertices(raw.vertices)
      if (vertices.length < 2) return null
      const closed = typeof raw.closed === "boolean" ? raw.closed : false
      const bulges = parseBulges(raw.bulges)
      const widths = parseWidths(raw, vertices.length, closed)
      return {
        id,
        type: "polyline",
        layerId,
        ...overrides,
        vertices,
        closed,
        ...(bulges ? { bulges } : {}),
        ...(widths ? { widths } : {}),
        // Version 39 brought it; anything but true is off.
        ...(raw.linetypeGeneration === true
          ? { linetypeGeneration: true as const }
          : {}),
        ...parsedFit(raw.fit, vertices.length, closed),
      }
    }
    case "face3d": {
      // Since 57; four corners with their Z, or nothing.
      if (!Array.isArray(raw.corners) || raw.corners.length !== 4) return null
      const [a, b, c, d] = raw.corners.map(parseVec3)
      if (!a || !b || !c || !d) return null
      const bits = raw.invisibleEdges
      return {
        id,
        type: "face3d",
        layerId,
        ...overrides,
        corners: [a, b, c, d],
        ...(typeof bits === "number" && Number.isInteger(bits) && bits & 15
          ? { invisibleEdges: bits & 15 }
          : {}),
      }
    }
    case "polygonMesh": {
      // Since 65; m × n vertices with their Z, 2 to 256 each way, or nothing.
      const { m, n } = raw
      const size = (k: unknown): k is number =>
        typeof k === "number" && Number.isInteger(k) && k >= 2 && k <= 256
      if (!size(m) || !size(n) || !Array.isArray(raw.vertices)) return null
      const vertices = raw.vertices.flatMap((v) => parseVec3(v) ?? [])
      if (vertices.length !== m * n) return null
      const smooth = raw.smooth as Record<string, unknown> | undefined
      const density = (k: unknown): k is number => typeof k === "number"
      const kind = smooth?.kind
      return {
        id,
        type: "polygonMesh",
        layerId,
        ...overrides,
        m,
        n,
        vertices,
        closedM: raw.closedM === true,
        closedN: raw.closedN === true,
        ...(smooth &&
        (kind === 5 || kind === 6 || kind === 8) &&
        density(smooth.mDensity) &&
        density(smooth.nDensity) &&
        isValidMeshSmoothing(m, n, {
          kind,
          mDensity: smooth.mDensity,
          nDensity: smooth.nDensity,
        })
          ? {
              smooth: {
                kind,
                mDensity: smooth.mDensity,
                nDensity: smooth.nDensity,
              },
            }
          : {}),
      }
    }
    case "polyline3d": {
      // Version 36 brought it; a vertex without its Z is dropped as malformed.
      const vertices = Array.isArray(raw.vertices)
        ? raw.vertices.flatMap((v) => parseVec3(v) ?? [])
        : []
      if (vertices.length < 1) return null
      return {
        id,
        type: "polyline3d",
        layerId,
        ...overrides,
        vertices,
        closed: typeof raw.closed === "boolean" ? raw.closed : false,
        ...parsedSplineFit(raw.fit),
      }
    }
    case "text": {
      const position = parseVec2(raw.position)
      if (!position || typeof raw.value !== "string") return null
      return {
        id,
        type: "text",
        layerId,
        ...overrides,
        position,
        value: raw.value,
        height:
          isFiniteNumber(raw.height) && raw.height > 0
            ? raw.height
            : DEFAULT_TEXT_HEIGHT,
        rotation: isFiniteNumber(raw.rotation) ? raw.rotation : 0,
        justify: TEXT_JUSTIFICATIONS.includes(raw.justify as TextJustify)
          ? (raw.justify as TextJustify)
          : "left",
        styleId: parseId(raw.styleId, DEFAULT_TEXT_STYLE_ID),
      }
    }
    case "mtext": {
      const position = parseVec2(raw.position)
      if (!position || typeof raw.contents !== "string") return null
      return {
        ...createMText(position, raw.contents, {
          height:
            isFiniteNumber(raw.height) && raw.height > 0
              ? raw.height
              : DEFAULT_TEXT_HEIGHT,
          width: isFiniteNumber(raw.width) ? raw.width : 0,
          rotation: isFiniteNumber(raw.rotation) ? raw.rotation : 0,
          attachment: MTEXT_ATTACHMENTS.includes(
            raw.attachment as MTextAttachment
          )
            ? (raw.attachment as MTextAttachment)
            : "tl",
          lineSpacingStyle:
            raw.lineSpacingStyle === "exactly" ? "exactly" : "atLeast",
          lineSpacingFactor: isFiniteNumber(raw.lineSpacingFactor)
            ? raw.lineSpacingFactor
            : 1,
          styleId: parseId(raw.styleId, DEFAULT_TEXT_STYLE_ID),
          layerId,
          id,
        }),
        ...overrides,
      }
    }
    case "attdef": {
      const position = parseVec2(raw.position)
      const tag = typeof raw.tag === "string" ? raw.tag.trim() : ""
      if (!position || tag.length === 0) return null
      return {
        ...createAttributeDefinition(position, tag, {
          prompt: typeof raw.prompt === "string" ? raw.prompt : "",
          value: typeof raw.value === "string" ? raw.value : "",
          modes: parseAttributeModes(raw.modes),
          ...parseTextLayout(raw),
          layerId,
          id,
        }),
        ...overrides,
      }
    }
    case "dimension": {
      const first = parseVec2(raw.first)
      const second = parseVec2(raw.second)
      const linePoint = parseVec2(raw.linePoint)
      if (!first || !second || !linePoint) return null
      const vertex = parseVec2(raw.vertex)
      const textPoint = parseVec2(raw.textPoint)
      return {
        id,
        type: "dimension",
        layerId,
        ...overrides,
        kind: parseDimensionKind(raw.kind),
        first,
        second,
        linePoint,
        ...(vertex ? { vertex } : {}),
        // Before 34 no text had been moved: absent, it keeps its place.
        ...(textPoint ? { textPoint } : {}),
        rotation: isFiniteNumber(raw.rotation) ? raw.rotation : 0,
        ...(typeof raw.text === "string" ? { text: raw.text } : {}),
        ...(isFiniteNumber(raw.textAngle) ? { textAngle: raw.textAngle } : {}),
        styleId: parseId(raw.styleId, DEFAULT_DIM_STYLE_ID),
        // From 64: what it overrides of its style (a DXF's DSTYLE).
        ...parseDimStyleOverrides(raw.overrides),
      }
    }
    case "hatch": {
      const loops = parseHatchLoops(raw.loops)
      if (loops.length === 0) return null
      // Before 32 a hatch without a name was the default then, ANSI31.
      // From 56: a DXF's gradient, which is always on SOLID, as AutoCAD keeps it.
      const gradient = gradientOf(raw.gradient)
      const patternId = gradient.gradient
        ? "SOLID"
        : parseId(
            raw.patternId,
            version < 32 ? "ANSI31" : DEFAULT_HATCH_PATTERN_ID
          )
      return {
        id,
        type: "hatch",
        layerId,
        ...overrides,
        loops,
        patternId,
        // From 55: the type and lines a DXF's pattern brought.
        ...(!gradient.gradient &&
        (raw.patternType === "user" || raw.patternType === "custom")
          ? { patternType: raw.patternType }
          : {}),
        ...(gradient.gradient ? {} : patternLinesOf(raw.patternLines)),
        patternScale: hatchScaleOf(patternId, raw.patternScale, version),
        patternAngle: isFiniteNumber(raw.patternAngle)
          ? raw.patternAngle
          : DEFAULT_HATCH_ANGLE,
        origin: parseVec2(raw.origin) ?? { x: 0, y: 0 },
        ...gradient,
      }
    }
    case "insert": {
      const position = parseVec2(raw.position)
      if (!position) return null
      if (typeof raw.blockId !== "string" || raw.blockId.length === 0) {
        return null
      }
      return {
        id,
        type: "insert",
        layerId,
        ...overrides,
        blockId: raw.blockId,
        position,
        ...insertScalesOf(raw),
        rotation: isFiniteNumber(raw.rotation) ? raw.rotation : 0,
        ...parseBlockAttributes(raw.attributes, version),
        ...parseArray(raw.array),
        // Since 63: a MINSERT's rows and columns.
        ...(isRecord(raw.grid)
          ? withInsertGrid({
              columns: isFiniteNumber(raw.grid.columns) ? raw.grid.columns : 1,
              rows: isFiniteNumber(raw.grid.rows) ? raw.grid.rows : 1,
              columnSpacing: isFiniteNumber(raw.grid.columnSpacing)
                ? raw.grid.columnSpacing
                : 0,
              rowSpacing: isFiniteNumber(raw.grid.rowSpacing)
                ? raw.grid.rowSpacing
                : 0,
            })
          : {}),
      }
    }
    case "region": {
      // Since 42. A face missing its outline, or an edge malformed, loses the
      // region: a loop with a gap bounds nothing.
      if (!Array.isArray(raw.faces)) return null
      const faces: RegionFace[] = []
      for (const face of raw.faces) {
        if (!isRecord(face) || !Array.isArray(face.loops)) return null
        const loops: PlanarCurve[][] = []
        for (const loop of face.loops) {
          if (!Array.isArray(loop) || loop.length === 0) return null
          const edges = loop.map(parseEdge)
          if (edges.some((edge) => edge === null)) return null
          loops.push(edges as PlanarCurve[])
        }
        if (loops.length > 0) faces.push({ loops })
      }
      if (faces.length === 0) return null
      return { id, type: "region", layerId, ...overrides, faces }
    }
    case "solid3d": {
      // Since 43; a wedge or a pyramid since 44, a cylinder or a cone 45, a
      // sphere or a torus 46, an extrusion or a revolution 47. A boundary that does not
      // close loses the solid; a malformed primitive only its history.
      const brep = parseBrep(raw.brep)
      if (!brep) return null
      const primitive = parsePrimitive(raw.primitive)
      const sweep = primitive ? null : parseSweep(raw.sweep)
      return {
        id,
        type: "solid3d",
        layerId,
        ...overrides,
        brep,
        ...(primitive ? { primitive } : {}),
        ...(sweep ? { sweep } : {}),
      }
    }
    case "point": {
      // Since 50.
      const position = parseVec2(raw.position)
      if (!position) return null
      return {
        id,
        type: "point",
        layerId,
        ...overrides,
        position,
        ...(isFiniteNumber(raw.xAxisAngle) && raw.xAxisAngle !== 0
          ? { xAxisAngle: raw.xAxisAngle }
          : {}),
      }
    }
    case "wipeout": {
      // Since 58; three vertices or more, or nothing.
      if (!Array.isArray(raw.vertices)) return null
      const vertices = raw.vertices.map(parseVec2)
      if (vertices.length < 3 || vertices.some((v) => v === null)) return null
      return {
        id,
        type: "wipeout",
        layerId,
        ...overrides,
        vertices: vertices as Vec2[],
      }
    }
    case "xline":
    case "ray": {
      // Since 62; a direction of no length, nothing.
      const base = parseVec2(raw.base)
      const direction = parseVec2(raw.direction)
      const directionZ = isFiniteNumber(raw.directionZ) ? raw.directionZ : 0
      if (!base || !direction) return null
      if (!(Math.hypot(direction.x, direction.y, directionZ) > 0)) return null
      return {
        id,
        type: raw.type,
        layerId,
        ...overrides,
        base,
        direction,
        ...(directionZ !== 0 ? { directionZ } : {}),
      }
    }
    case "mleader": {
      // Since 61.
      if (!Array.isArray(raw.branches)) return null
      const branches: MLeaderBranch[] = []
      for (const item of raw.branches) {
        const branch = parseMLeaderBranch(item)
        if (branch) branches.push(branch)
      }
      const path = MLEADER_PATHS.find((p) => p === raw.path)
      const style = parseMLeaderStyle(raw.style)
      if (!path || !style) return null
      const size = (value: unknown, fallback: number) =>
        isFiniteNumber(value) && value >= 0 ? value : fallback
      const content = parseMLeaderContent(raw.content)
      const first = branches[0]
      const base = first ? mleaderDoglegEnd(first) : { x: 0, y: 0 }
      const kept = isRecord(raw.kept) ? raw.kept : {}
      const lineColor = parseMLeaderColor(raw.lineColor, version)
      return {
        id,
        type: "mleader",
        layerId,
        ...overrides,
        branches,
        path,
        dogleg: raw.dogleg !== false,
        arrowSize: size(raw.arrowSize, style.arrowSize),
        landingGap: size(raw.landingGap, style.landingGap),
        ...(content ? { content } : {}),
        ...(lineColor ? { lineColor } : {}),
        style,
        kept: {
          base: parseVec2(kept.base) ?? base,
          planeOrigin: parseVec2(kept.planeOrigin) ?? base,
          scale: isFiniteNumber(kept.scale) && kept.scale > 0 ? kept.scale : 1,
          overrideFlags: Number.isInteger(kept.overrideFlags)
            ? (kept.overrideFlags as number)
            : 0,
          doglegLength: size(kept.doglegLength, style.doglegLength),
          arrowSize: size(kept.arrowSize, style.arrowSize),
          landing: kept.landing !== false,
        },
      }
    }
    case "table": {
      // Since 60.
      const position = parseVec2(raw.position)
      const direction = parseVec2(raw.direction)
      if (!position || !direction) return null
      const length = Math.hypot(direction.x, direction.y)
      if (!(length > 0)) return null
      const sizes = (value: unknown) =>
        Array.isArray(value) &&
        value.length > 0 &&
        value.every((n) => isFiniteNumber(n) && n > 0)
          ? (value as number[])
          : null
      const rowHeights = sizes(raw.rowHeights)
      const columnWidths = sizes(raw.columnWidths)
      const style = parseTableStyle(raw.style)
      if (!rowHeights || !columnWidths || !style) return null
      const count = rowHeights.length * columnWidths.length
      if (!Array.isArray(raw.cells) || raw.cells.length !== count) return null
      const own = isRecord(raw.overrides) ? raw.overrides : null
      const heights = own && isRecord(own.textHeights) ? own.textHeights : null
      const positive = (value: unknown) =>
        isFiniteNumber(value) && value > 0 ? value : undefined
      const margin = (value: unknown) =>
        isFiniteNumber(value) && value >= 0 ? value : undefined
      const textHeights =
        heights &&
        positive(heights.data) &&
        positive(heights.title) &&
        positive(heights.header)
          ? {
              data: heights.data as number,
              title: heights.title as number,
              header: heights.header as number,
            }
          : undefined
      const horizontalMargin = margin(own?.horizontalMargin)
      const verticalMargin = margin(own?.verticalMargin)
      const tableOverrides = {
        ...(horizontalMargin !== undefined ? { horizontalMargin } : {}),
        ...(verticalMargin !== undefined ? { verticalMargin } : {}),
        ...(textHeights ? { textHeights } : {}),
      }
      return {
        id,
        type: "table",
        layerId,
        ...overrides,
        position,
        // As written when it is a unit already, so a file reads back the same.
        direction:
          Math.abs(length - 1) < 1e-9
            ? direction
            : { x: direction.x / length, y: direction.y / length },
        rowHeights,
        columnWidths,
        cells: raw.cells.map(parseTableCell),
        style,
        ...(Object.keys(tableOverrides).length > 0
          ? { overrides: tableOverrides }
          : {}),
      }
    }
    case "image": {
      // Since 59: an image whose file the page never has (its path).
      const position = parseVec2(raw.position)
      const u = parseVec2(raw.u)
      const v = parseVec2(raw.v)
      const reference = isRecord(raw.image) ? raw.image : null
      if (!position || !u || !v || !reference) return null
      if (!isFiniteNumber(raw.width) || !isFiniteNumber(raw.height)) return null
      if (raw.width <= 0 || raw.height <= 0) return null
      if (typeof reference.name !== "string") return null
      if (typeof reference.path !== "string") return null
      const byte = (value: unknown) =>
        isFiniteNumber(value) && value >= 0 && value <= 100 ? value : undefined
      const brightness = byte(raw.brightness)
      const contrast = byte(raw.contrast)
      const fade = byte(raw.fade)
      const clip = isRecord(raw.clip) ? raw.clip : null
      const clipPoints =
        clip && Array.isArray(clip.points) ? clip.points.map(parseVec2) : []
      return {
        id,
        type: "image",
        layerId,
        ...overrides,
        position,
        u,
        v,
        width: raw.width,
        height: raw.height,
        image: {
          name: reference.name,
          path: reference.path,
          ...(isFiniteNumber(reference.pixelSize) && reference.pixelSize > 0
            ? { pixelSize: reference.pixelSize }
            : {}),
          ...(Number.isInteger(reference.units)
            ? { units: reference.units as number }
            : {}),
        },
        ...(Number.isInteger(raw.display)
          ? { display: raw.display as number }
          : {}),
        ...(brightness !== undefined ? { brightness } : {}),
        ...(contrast !== undefined ? { contrast } : {}),
        ...(fade !== undefined ? { fade } : {}),
        ...(clip &&
        clipPoints.length >= 2 &&
        clipPoints.every((p) => p !== null)
          ? {
              clip: {
                polygonal: clip.polygonal === true,
                points: clipPoints as Vec2[],
                ...(clip.off === true ? { off: true as const } : {}),
              },
            }
          : {}),
      }
    }
    case "solid2d": {
      // Since 51.
      if (!Array.isArray(raw.corners) || raw.corners.length !== 4) return null
      const [a, b, c, d] = raw.corners.map(parseVec2)
      if (!a || !b || !c || !d) return null
      return {
        id,
        type: "solid2d",
        layerId,
        ...overrides,
        corners: [a, b, c, d],
      }
    }
    case "leader": {
      // Since 52.
      if (!Array.isArray(raw.vertices)) return null
      const vertices = raw.vertices.map(parseVec2)
      if (vertices.length < 2) return null
      if (vertices.some((v) => v === null)) return null
      const annotation = isRecord(raw.annotation) ? raw.annotation : undefined
      const kind = annotation?.kind
      const target: LeaderAnnotation | undefined =
        annotation &&
        (kind === "mtext" || kind === "block") &&
        typeof annotation.id === "string"
          ? { kind, id: annotation.id }
          : undefined
      const size = (value: unknown) =>
        isFiniteNumber(value) && value >= 0 ? value : undefined
      const textWidth = size(raw.textWidth)
      const textHeight = size(raw.textHeight)
      const textOffset = parseVec2(raw.textOffset)
      const blockOffset = parseVec2(raw.blockOffset)
      const own = parseLeaderOverrides(raw.overrides)
      return {
        id,
        type: "leader",
        layerId,
        ...overrides,
        vertices: vertices as Vec2[],
        arrow: raw.arrow !== false,
        spline: raw.spline === true,
        hook: raw.hook === true && vertices.length > 2,
        ...(isFiniteNumber(raw.horizontal) && raw.horizontal !== 0
          ? { horizontal: raw.horizontal }
          : {}),
        ...(target ? { annotation: target } : {}),
        ...(textWidth !== undefined ? { textWidth } : {}),
        ...(textHeight !== undefined ? { textHeight } : {}),
        ...(textOffset ? { textOffset } : {}),
        ...(blockOffset ? { blockOffset } : {}),
        styleId: parseId(raw.styleId, DEFAULT_DIM_STYLE_ID),
        ...(own ? { overrides: own } : {}),
      }
    }
    default:
      return null
  }
}

/** A leader's overrides in one order, whatever order they were set in. */
function storedLeaderOverrides(o: LeaderOverrides): LeaderOverrides {
  return {
    ...(o.arrowSize !== undefined ? { arrowSize: o.arrowSize } : {}),
    ...(o.scale !== undefined ? { scale: o.scale } : {}),
    ...(o.textGap !== undefined ? { textGap: o.textGap } : {}),
    ...(o.textAbove !== undefined ? { textAbove: o.textAbove } : {}),
  }
}

/** A leader's overrides of its style: each a number in range, DIMTAD a boolean. */
const DIM_NUMBERS = [
  "textHeight",
  "arrowSize",
  "extensionOffset",
  "extensionBeyond",
  "textGap",
  "baselineSpacing",
  "centerMark",
  "decimals",
  "angleDecimals",
  "scale",
] as const
const DIM_SWITCHES = ["suppressTrailingZeros", "forceLineInside"] as const

/** A dimension's overrides: each a variable its style holds, of its type. */
function parseDimStyleOverrides(raw: unknown): {
  overrides?: DimStyleOverrides
} {
  if (!isRecord(raw)) return {}
  const found: Record<string, number | boolean | string> = {}
  for (const key of DIM_NUMBERS) {
    if (isFiniteNumber(raw[key])) found[key] = raw[key]
  }
  for (const key of DIM_SWITCHES) {
    if (typeof raw[key] === "boolean") found[key] = raw[key]
  }
  if (typeof raw.decimalSeparator === "string") {
    found.decimalSeparator = raw.decimalSeparator
  }
  return Object.keys(found).length > 0
    ? { overrides: found as DimStyleOverrides }
    : {}
}

function parseLeaderOverrides(raw: unknown): LeaderOverrides | undefined {
  if (!isRecord(raw)) return undefined
  const size = (value: unknown) =>
    isFiniteNumber(value) && value >= 0 ? value : undefined
  const arrowSize = size(raw.arrowSize)
  const scale =
    isFiniteNumber(raw.scale) && raw.scale > 0 ? raw.scale : undefined
  const textGap = isFiniteNumber(raw.textGap) ? raw.textGap : undefined
  const textAbove =
    typeof raw.textAbove === "boolean" ? raw.textAbove : undefined
  const overrides: LeaderOverrides = {
    ...(arrowSize !== undefined ? { arrowSize } : {}),
    ...(scale !== undefined ? { scale } : {}),
    ...(textGap !== undefined ? { textGap } : {}),
    ...(textAbove !== undefined ? { textAbove } : {}),
  }
  return Object.keys(overrides).length > 0 ? overrides : undefined
}

function parseBrep(raw: unknown): Brep | null {
  if (!isRecord(raw)) return null
  const { vertices, edges, faces } = raw
  if (!Array.isArray(vertices) || !Array.isArray(edges)) return null
  if (!Array.isArray(faces) || faces.length === 0) return null
  const points = vertices.map(parseVec3)
  if (points.some((p) => p === null)) return null
  const index = (value: unknown) =>
    Number.isInteger(value) && (value as number) >= 0 ? (value as number) : -1
  const curves = edges.map((e) => (isRecord(e) ? parseCurve(e.curve) : null))
  const surfaces = faces.map((f) =>
    isRecord(f) ? parseSurface(f.surface) : null
  )
  if (curves.some((c) => c === null) || surfaces.some((s) => s === null)) {
    return null
  }
  const brep: Brep = {
    vertices: points as Vec3[],
    edges: edges.map((e, i) => ({
      start: isRecord(e) ? index(e.start) : -1,
      end: isRecord(e) ? index(e.end) : -1,
      curve: curves[i] as BrepCurve,
    })),
    faces: faces.map((f, i): BrepFace => {
      const loops = isRecord(f) && Array.isArray(f.loops) ? f.loops : []
      const domain = isRecord(f) ? parseDomain(f.domain) : null
      return {
        surface: surfaces[i] as BrepSurface,
        ...(domain ? { domain } : {}),
        loops: loops.map((loop) =>
          (Array.isArray(loop) ? loop : []).map((c) => ({
            edge: isRecord(c) ? index(c.edge) : -1,
            reversed: isRecord(c) && c.reversed === true,
          }))
        ),
      }
    }),
  }
  return brepIsClosed(brep) ? brep : null
}

/** Where a swept face lies on its surface (since 47): two ranges of two numbers. */
function parseDomain(raw: unknown): FaceDomain | null {
  if (!isRecord(raw)) return null
  const range = (r: unknown): [number, number] | null =>
    Array.isArray(r) && r.length === 2 && r.every(isFiniteNumber)
      ? [r[0] as number, r[1] as number]
      : null
  const u = range(raw.u)
  const v = range(raw.v)
  return u && v ? { u, v } : null
}

/** A solid's NURBS in space (since 47); brepIsClosed checks the rest. */
function parseNurbs(raw: unknown): BSplineCurve | null {
  if (!isRecord(raw)) return null
  const { degree } = raw
  const knots = parseNumbers(raw.knots)
  const points = Array.isArray(raw.controlPoints)
    ? raw.controlPoints.map(parseVec3)
    : []
  if (!isFiniteNumber(degree) || !knots || points.length < 2) return null
  if (points.some((p) => p === null)) return null
  const weights = parseNumbers(raw.weights)
  return {
    degree,
    knots,
    controlPoints: points as Vec3[],
    ...(weights ? { weights } : {}),
  }
}

/** A face's NURBS surface (since 68): its rows of points and weights; brepIsClosed checks the rest. */
function parseNurbsSurface(raw: unknown): NurbsSurface | null {
  if (!isRecord(raw) || !Array.isArray(raw.points)) return null
  const { degreeU, degreeV } = raw
  const knotsU = parseNumbers(raw.knotsU)
  const knotsV = parseNumbers(raw.knotsV)
  if (!isFiniteNumber(degreeU) || !isFiniteNumber(degreeV)) return null
  if (!knotsU || !knotsV) return null
  const points: Vec3[][] = []
  for (const row of raw.points) {
    if (!Array.isArray(row)) return null
    const parsed = row.map(parseVec3)
    if (parsed.some((p) => p === null)) return null
    points.push(parsed as Vec3[])
  }
  let weights: number[][] | undefined
  if (raw.weights !== undefined) {
    if (!Array.isArray(raw.weights)) return null
    weights = []
    for (const row of raw.weights) {
      const parsed = parseNumbers(row)
      if (!parsed) return null
      weights.push(parsed)
    }
  }
  return {
    degreeU,
    degreeV,
    knotsU,
    knotsV,
    points,
    ...(weights ? { weights } : {}),
  }
}

function parseSwept(raw: unknown): SweptCurve | null {
  if (!isRecord(raw)) return null
  if (raw.kind === "spline") {
    const curve = parseNurbs(raw.curve)
    return curve ? { kind: "spline", curve } : null
  }
  if (raw.kind !== "ellipse") return null
  const center = parseVec3(raw.center)
  const majorAxis = parseVec3(raw.majorAxis)
  const minorAxis = parseVec3(raw.minorAxis)
  return center && majorAxis && minorAxis
    ? { kind: "ellipse", center, majorAxis, minorAxis }
    : null
}

/** A general sweep's motion (since 67): its rail, its range forwards, a positive scale; never turned (`fixed`) since 72. */
function parseMotion(raw: unknown): SweepMotion | null {
  if (!isRecord(raw) || !isRecord(raw.rail)) return null
  let rail: RailCurve | null
  if (raw.rail.kind === "line") {
    const start = parseVec3(raw.rail.start)
    const end = parseVec3(raw.rail.end)
    rail = start && end ? { kind: "line", start, end } : null
  } else {
    rail = parseSwept(raw.rail)
  }
  const range = parseNumbers(raw.range)
  const { scale, twist } = raw
  if (!rail || !range || range.length !== 2 || !(range[1] > range[0])) {
    return null
  }
  if (!positive(scale) || !isFiniteNumber(twist)) return null
  if (raw.fixed !== undefined && raw.fixed !== true) return null
  return {
    rail,
    range: [range[0], range[1]],
    scale,
    twist,
    ...(raw.fixed === true ? { fixed: true as const } : {}),
  }
}

/** An edge's curve; a circle or an ellipse since 45, a spline 47, a general sweep's trajectory 67. */
function parseCurve(raw: unknown): BrepCurve | null {
  if (!isRecord(raw)) return null
  switch (raw.kind) {
    case "line":
    case "point":
      return { kind: raw.kind }
    case "circle": {
      const center = parseVec3(raw.center)
      const normal = parseVec3(raw.normal)
      if (!center || !normal || !positive(raw.radius)) return null
      return { kind: "circle", center, normal, radius: raw.radius }
    }
    case "ellipse": {
      const center = parseVec3(raw.center)
      const normal = parseVec3(raw.normal)
      const majorAxis = parseVec3(raw.majorAxis)
      if (!center || !normal || !majorAxis || !positive(raw.ratio)) {
        return null
      }
      return { kind: "ellipse", center, normal, majorAxis, ratio: raw.ratio }
    }
    case "spline": {
      const curve = parseNurbs(raw.curve)
      return curve ? { kind: "spline", curve } : null
    }
    case "swept": {
      const motion = parseMotion(raw.motion)
      const point = parseVec3(raw.point)
      if (!motion || !point) return null
      // A path loft's corner since 71: the point's way across its sections.
      const track = raw.track === undefined ? undefined : parseNurbs(raw.track)
      if (track === null) return null
      const moving = track ? { track } : {}
      const span = raw.span
      if (span === undefined) return { kind: "swept", motion, point, ...moving }
      return Array.isArray(span) &&
        span.length === 2 &&
        span.every((t) => typeof t === "number" && Number.isFinite(t))
        ? {
            kind: "swept",
            motion,
            point,
            span: [span[0], span[1]],
            ...moving,
          }
        : null
    }
    default:
      return null
  }
}

/**
 * A face's surface; a cylinder or a cone since 45, a sphere or a torus 46,
 * an extrusion or a revolution 47, a general sweep 67, a NURBS 68, a path
 * loft 71.
 */
function parseSurface(raw: unknown): BrepSurface | null {
  if (!isRecord(raw)) return null
  switch (raw.kind) {
    case "nurbs": {
      const surface = parseNurbsSurface(raw.surface)
      return surface ? { kind: "nurbs", surface } : null
    }
    case "pathLoft": {
      const net = parseNurbsSurface(raw.net)
      const motion = parseMotion(raw.motion)
      return net && motion && motion.scale === 1 && motion.twist === 0
        ? { kind: "pathLoft", net, motion }
        : null
    }
    case "sweep": {
      const profile = parseSwept(raw.profile)
      const motion = parseMotion(raw.motion)
      return profile && motion ? { kind: "sweep", profile, motion } : null
    }
    case "extrusion": {
      const profile = parseSwept(raw.profile)
      const direction = parseVec3(raw.direction)
      return profile && direction
        ? { kind: "extrusion", profile, direction }
        : null
    }
    case "revolution": {
      const profile = parseSwept(raw.profile)
      const origin = parseVec3(raw.origin)
      const axis = parseVec3(raw.axis)
      return profile && origin && axis
        ? { kind: "revolution", profile, origin, axis }
        : null
    }
    case "plane": {
      const origin = parseVec3(raw.origin)
      const normal = parseVec3(raw.normal)
      return origin && normal ? { kind: "plane", origin, normal } : null
    }
    case "cylinder":
    case "cone": {
      const axis = parseVec3(raw.axis)
      const xAxis = parseVec3(raw.xAxis)
      if (!axis || !xAxis || !positive(raw.ratio)) return null
      if (raw.kind === "cylinder") {
        const origin = parseVec3(raw.origin)
        if (!origin || !positive(raw.radius)) return null
        return {
          kind: "cylinder",
          origin,
          axis,
          xAxis,
          radius: raw.radius,
          ratio: raw.ratio,
        }
      }
      const apex = parseVec3(raw.apex)
      if (!apex || !positive(raw.slope)) return null
      return {
        kind: "cone",
        apex,
        axis,
        xAxis,
        slope: raw.slope,
        ratio: raw.ratio,
      }
    }
    case "sphere":
    case "torus": {
      const center = parseVec3(raw.center)
      const axis = parseVec3(raw.axis)
      const xAxis = parseVec3(raw.xAxis)
      if (!center || !axis || !xAxis) return null
      if (raw.kind === "sphere") {
        if (!positive(raw.radius)) return null
        return { kind: "sphere", center, axis, xAxis, radius: raw.radius }
      }
      const { majorRadius, minorRadius } = raw
      if (!isFiniteNumber(majorRadius) || !positive(minorRadius)) return null
      return { kind: "torus", center, axis, xAxis, majorRadius, minorRadius }
    }
    default:
      return null
  }
}

/** What swept a solid (since 47); malformed, the solid keeps no history. */
function parseSweep(raw: unknown): SolidSweep | null {
  if (!isRecord(raw)) return null
  switch (raw.kind) {
    case "extrusion": {
      const { height, taper } = raw
      return isFiniteNumber(height) && height !== 0 && isFiniteNumber(taper)
        ? { kind: "extrusion", height, taper }
        : null
    }
    case "revolve": {
      const { start, angle } = raw
      const axis = parseVec3(raw.axis)
      if (!axis || !isFiniteNumber(start) || !isFiniteNumber(angle)) return null
      return angle !== 0 ? { kind: "revolve", start, angle, axis } : null
    }
    case "sweep": {
      // Since 66: SWEEP's.
      const { length, rotation, scale, twist, bank } = raw
      if (!isFiniteNumber(length) || length < 0) return null
      if (!isFiniteNumber(rotation) || !isFiniteNumber(twist)) return null
      if (!positive(scale) || typeof bank !== "boolean") return null
      return { kind: "sweep", length, rotation, scale, twist, bank }
    }
    case "loft": {
      // Since 69: LOFT's; along a path since 71, a guide 72.
      const { sections, path, guides } = raw
      if (path !== undefined && path !== true) return null
      if (
        guides !== undefined &&
        !(Number.isInteger(guides) && (guides as number) >= 1)
      ) {
        return null
      }
      return Number.isInteger(sections) && (sections as number) >= 2
        ? {
            kind: "loft",
            sections: sections as number,
            ...(path ? { path: true as const } : {}),
            ...(guides !== undefined ? { guides: guides as number } : {}),
          }
        : null
    }
    default:
      return null
  }
}

/** A primitive's frame: a position and two unit axes square to each other. */
function parseFrame(
  raw: Record<string, unknown>
): { position: Vec3; xAxis: Vec3; normal: Vec3 } | null {
  const position = parseVec3(raw.position)
  const xAxis = parseVec3(raw.xAxis)
  const normal = parseVec3(raw.normal)
  const unit = (v: Vec3) => Math.abs(length3(v) - 1) < 1e-9
  if (!position || !xAxis || !normal || !unit(xAxis) || !unit(normal)) {
    return null
  }
  if (Math.abs(dot3(xAxis, normal)) > 1e-9) return null
  return { position, xAxis, normal }
}

const positive = (v: unknown): v is number => isFiniteNumber(v) && v > 0

function parsePrimitive(raw: unknown): SolidPrimitive | null {
  if (!isRecord(raw)) return null
  const frame = parseFrame(raw)
  if (!frame) return null
  switch (raw.kind) {
    case "box":
    case "wedge": {
      const { length, width, height } = raw
      if (!positive(length) || !positive(width) || !positive(height)) {
        return null
      }
      return { kind: raw.kind, ...frame, length, width, height }
    }
    case "pyramid": {
      const { sides, radius, topRadius, height, inscribed } = raw
      if (!Number.isInteger(sides) || (sides as number) < 3) return null
      if (!positive(radius) || !positive(height)) return null
      if (!isFiniteNumber(topRadius) || topRadius < 0) return null
      return {
        kind: "pyramid",
        ...frame,
        sides: sides as number,
        radius,
        topRadius,
        height,
        inscribed: inscribed === true,
      }
    }
    case "cylinder":
    case "cone": {
      // Since 45.
      const { radius, radiusY, height, topRadius } = raw
      if (!positive(radius) || !positive(height)) return null
      if (radiusY !== undefined && !positive(radiusY)) return null
      const common = {
        ...frame,
        radius,
        ...(radiusY !== undefined ? { radiusY } : {}),
        height,
      }
      if (raw.kind === "cylinder") return { kind: "cylinder", ...common }
      if (!isFiniteNumber(topRadius) || topRadius < 0) return null
      return { kind: "cone", ...common, topRadius }
    }
    case "sphere":
      // Since 46.
      return positive(raw.radius)
        ? { kind: "sphere", ...frame, radius: raw.radius }
        : null
    case "torus": {
      // A negative ring needs a tube wider than it, as TORUS asks (r06).
      const { radius, tubeRadius } = raw
      if (!isFiniteNumber(radius) || radius === 0 || !positive(tubeRadius)) {
        return null
      }
      if (radius + tubeRadius <= 0) return null
      return { kind: "torus", ...frame, radius, tubeRadius }
    }
    default:
      return null
  }
}

function parseEdge(raw: unknown): PlanarCurve | null {
  if (!isRecord(raw)) return null
  switch (raw.kind) {
    case "line": {
      const start = parseVec2(raw.start)
      const end = parseVec2(raw.end)
      return start && end ? { kind: "line", start, end } : null
    }
    case "arc": {
      const center = parseVec2(raw.center)
      const { radius, startAngle, sweep } = raw
      if (!center || !isFiniteNumber(radius) || !(radius > 0)) return null
      if (!isFiniteNumber(startAngle) || !isFiniteNumber(sweep) || sweep === 0)
        return null
      return { kind: "arc", center, radius, startAngle, sweep }
    }
    case "ellipse": {
      const center = parseVec2(raw.center)
      const majorAxis = parseVec2(raw.majorAxis)
      const { ratio, startParam, sweep } = raw
      if (!center || !majorAxis || !isFiniteNumber(ratio)) return null
      if (!(ratio > 0 && ratio <= 1)) return null
      if (!isFiniteNumber(startParam) || !isFiniteNumber(sweep) || sweep === 0)
        return null
      return { kind: "ellipse", center, majorAxis, ratio, startParam, sweep }
    }
    case "spline": {
      const { from, to } = raw
      if (!isRecord(raw.curve)) return null
      const { degree } = raw.curve
      const knots = parseNumbers(raw.curve.knots)
      const points = Array.isArray(raw.curve.controlPoints)
        ? raw.curve.controlPoints.map(parseVec2)
        : []
      if (!isFiniteNumber(degree) || !Number.isInteger(degree) || degree < 1)
        return null
      if (!knots || points.length < 2 || points.some((p) => p === null))
        return null
      if (knots.length !== points.length + degree + 1) return null
      if (!isFiniteNumber(from) || !isFiniteNumber(to) || from === to)
        return null
      const weights = parseNumbers(raw.curve.weights)
      const curve = {
        degree,
        knots,
        controlPoints: (points as Vec2[]).map((p) => ({ ...p, z: 0 })),
        ...(weights?.length === points.length && weights.every((w) => w > 0)
          ? { weights }
          : {}),
      }
      const domain = bsplineDomain(curve)
      const inside = (u: number) => u >= domain.start && u <= domain.end
      return inside(from) && inside(to)
        ? { kind: "spline", curve, from, to }
        : null
    }
    default:
      return null
  }
}

/**
 * A reference's X and Y scale. Before version 33 a file held one positive
 * `scale` and a `mirrored` flag, a negative X: read into the two, as a field
 * missing or 0 reads as the other factor, or 1.
 */
function insertScalesOf(raw: Record<string, unknown>): {
  scaleX: number
  scaleY: number
} {
  const factor = (value: unknown) =>
    isFiniteNumber(value) && value !== 0 ? value : null
  const legacy =
    isFiniteNumber(raw.scale) && raw.scale > 0 ? (raw.scale as number) : 1
  const scaleX =
    factor(raw.scaleX) ?? (raw.mirrored === true ? -legacy : legacy)
  return { scaleX, scaleY: factor(raw.scaleY) ?? Math.abs(scaleX) }
}

/** The height, rotation, justification and style every text-like object carries. */
function parseTextLayout(raw: Record<string, unknown>): {
  height: number
  rotation: number
  justify: TextJustify
  styleId: TextStyleId
} {
  return {
    height:
      isFiniteNumber(raw.height) && raw.height > 0
        ? raw.height
        : DEFAULT_TEXT_HEIGHT,
    rotation: isFiniteNumber(raw.rotation) ? raw.rotation : 0,
    justify: TEXT_JUSTIFICATIONS.includes(raw.justify as TextJustify)
      ? (raw.justify as TextJustify)
      : "left",
    styleId: parseId(raw.styleId, DEFAULT_TEXT_STYLE_ID),
  }
}

function parseAttributeModes(value: unknown): AttributeModes {
  if (!isRecord(value)) return DEFAULT_ATTRIBUTE_MODES
  const flag = (key: keyof AttributeModes) =>
    typeof value[key] === "boolean"
      ? (value[key] as boolean)
      : DEFAULT_ATTRIBUTE_MODES[key]
  return {
    invisible: flag("invisible"),
    constant: flag("constant"),
    verify: flag("verify"),
    preset: flag("preset"),
    lockPosition: flag("lockPosition"),
  }
}

/** A reference's attributes; one without a position or a tag is skipped. */
function parseBlockAttributes(
  value: unknown,
  version: number
): {
  attributes?: BlockAttribute[]
} {
  if (!Array.isArray(value)) return {}
  const attributes: BlockAttribute[] = []
  for (const raw of value) {
    if (!isRecord(raw)) continue
    const position = parseVec2(raw.position)
    if (!position || typeof raw.tag !== "string" || raw.tag.length === 0) {
      continue
    }
    attributes.push({
      tag: raw.tag,
      value: typeof raw.value === "string" ? raw.value : "",
      position,
      ...(isFiniteNumber(raw.elevation) && raw.elevation !== 0
        ? { elevation: raw.elevation }
        : {}),
      ...parseTextLayout(raw),
      invisible: raw.invisible === true,
      layerId:
        typeof raw.layerId === "string" && raw.layerId.length > 0
          ? raw.layerId
          : DEFAULT_LAYER_ID,
      ...(fileColor(raw.color, version)
        ? { color: fileColor(raw.color, version)! }
        : {}),
      ...(typeof raw.linetype === "string" && raw.linetype.length > 0
        ? { linetype: raw.linetype }
        : {}),
      ...(isFiniteNumber(raw.lineweight)
        ? { lineweight: clampLineweight(raw.lineweight) }
        : {}),
    })
  }
  return attributes.length > 0 ? { attributes } : {}
}

/**
 * An array's parameters, from 30. WHY a malformed one leaves a plain
 * reference rather than dropping it: the block still holds the source, item
 * 1, which is the drawing's; only the derived items are lost.
 */
function parseArray(value: unknown): { array?: ArrayParameters } {
  if (!isRecord(value)) return {}
  const count = (n: unknown): n is number =>
    Number.isInteger(n) &&
    (n as number) >= 1 &&
    (n as number) <= MAX_ARRAY_COUNT
  const flag = (b: unknown): b is boolean => typeof b === "boolean"
  switch (value.kind) {
    case "rectangular": {
      const axis = parseVec2(value.axis)
      const size = axis ? Math.hypot(axis.x, axis.y) : 0
      const { columns, rows, colSpacing, rowSpacing, rowElevation } = value
      // Version 41 brought the levels; before it, one level 1 apart, as
      // ARRAYRECT starts a flat source (probe arrays/p139).
      const { levels = 1, levelSpacing = 1 } = value
      if (
        !axis ||
        !(size > 0) ||
        !count(columns) ||
        !count(rows) ||
        !count(levels) ||
        !isFiniteNumber(colSpacing) ||
        !isFiniteNumber(rowSpacing) ||
        !isFiniteNumber(rowElevation) ||
        !isFiniteNumber(levelSpacing)
      ) {
        return {}
      }
      return {
        array: {
          kind: "rectangular",
          columns,
          rows,
          colSpacing,
          rowSpacing,
          rowElevation,
          levels,
          levelSpacing,
          axis:
            Math.abs(size - 1) < 1e-9
              ? axis
              : { x: axis.x / size, y: axis.y / size },
        },
      }
    }
    case "polar": {
      const center = parseVec2(value.center)
      const basePoint = parseVec2(value.basePoint)
      const { items, fill, clockwise, rotate } = value
      if (
        !center ||
        !basePoint ||
        !count(items) ||
        !isFiniteNumber(fill) ||
        !(fill > 0 && fill <= 360) ||
        !flag(clockwise) ||
        !flag(rotate)
      ) {
        return {}
      }
      // From 31; a malformed one reads as none, the source where it stands.
      const sourceBase = parseVec2(value.sourceBase)
      return {
        array: {
          kind: "polar",
          center,
          basePoint,
          items,
          fill,
          clockwise,
          rotate,
          ...(sourceBase ? { sourceBase } : {}),
        },
      }
    }
    case "path": {
      const raw = isRecord(value.path) ? value.path : null
      const pieces = raw && Array.isArray(raw.pieces) ? raw.pieces : null
      const parsed = pieces?.map(parsePathPiece) ?? []
      const path =
        raw && flag(raw.closed) && parsed.every((piece) => piece !== null)
          ? arrayPathOfPieces(parsed as ArrayPathPiece[], raw.closed)
          : null
      const { pathId, method, items, spacing, align } = value
      if (
        !path ||
        typeof pathId !== "string" ||
        (method !== "divide" && method !== "measure") ||
        !count(items) ||
        !isFiniteNumber(spacing) ||
        !(spacing > 0) ||
        !flag(align)
      ) {
        return {}
      }
      return {
        array: { kind: "path", path, pathId, method, items, spacing, align },
      }
    }
    default:
      return {}
  }
}

function parsePathPiece(value: unknown): ArrayPathPiece | null {
  if (!isRecord(value)) return null
  if (value.kind === "line") {
    const a = parseVec2(value.a)
    const b = parseVec2(value.b)
    return a && b ? { kind: "line", a, b } : null
  }
  const center = parseVec2(value.center)
  const { radius, start, sweep } = value
  return value.kind === "arc" &&
    center &&
    isFiniteNumber(radius) &&
    radius > 0 &&
    isFiniteNumber(start) &&
    isFiniteNumber(sweep)
    ? { kind: "arc", center, radius, start, sweep }
    : null
}

/** Boundary loops. Two vertices are enough when they carry arc bulges. */
/** A hatch's gradient, none kept unless it names one and two colours. */
function gradientOf(value: unknown): { gradient?: HatchGradient } {
  if (!isRecord(value) || typeof value.name !== "string") return {}
  if (!isHatchGradientName(value.name)) return {}
  const colors = Array.isArray(value.colors)
    ? value.colors.map((c) =>
        typeof c === "string" ? normalizeTrueColor(c) : null
      )
    : []
  const [first, second] = colors
  if (colors.length !== 2 || !first || !second) return {}
  return {
    gradient: {
      name: value.name,
      colors: [first, second],
      ...(isFiniteNumber(value.tint)
        ? { tint: Math.min(Math.max(value.tint, 0), 1) }
        : {}),
      angle: isFiniteNumber(value.angle) ? value.angle : 0,
      centered: value.centered !== false,
    },
  }
}

/** A hatch's own pattern lines, none kept if none is well formed. */
function patternLinesOf(value: unknown): {
  patternLines?: HatchPatternLine[]
} {
  const lines = Array.isArray(value) ? parsePatternLines(value) : []
  return lines.length > 0 ? { patternLines: lines } : {}
}

/** A hatch's own pattern lines; a malformed one is skipped. */
function parsePatternLines(value: unknown[]): HatchPatternLine[] {
  const lines: HatchPatternLine[] = []
  for (const raw of value) {
    if (!isRecord(raw)) continue
    const origin = parseVec2(raw.origin)
    const { angle, deltaX, deltaY } = raw
    if (
      !origin ||
      !isFiniteNumber(angle) ||
      !isFiniteNumber(deltaX) ||
      !isFiniteNumber(deltaY) ||
      deltaY === 0
    ) {
      continue
    }
    const dashes = Array.isArray(raw.dashes)
      ? raw.dashes.filter(isFiniteNumber)
      : []
    lines.push({ angle, origin, deltaX, deltaY, dashes })
  }
  return lines
}

function parseHatchLoops(value: unknown): HatchLoop[] {
  if (!Array.isArray(value)) return []
  const loops: HatchLoop[] = []
  for (const raw of value) {
    if (!isRecord(raw)) continue
    const vertices = parseVertices(raw.vertices)
    if (vertices.length < 2) continue
    const bulges = parseBulges(raw.bulges)
    loops.push(bulges ? { vertices, bulges } : { vertices })
  }
  return loops
}

/**
 * Parses the layer table. Always yields at least the base layer `0`; older
 * files without a `layers` array open with just the base layer and every entity
 * on it. Malformed entries are skipped, not fatal.
 */
function parseLayers(value: unknown, version: number): Layer[] {
  const layers: Layer[] = []
  const seen = new Set<LayerId>()
  if (Array.isArray(value)) {
    for (const raw of value) {
      const layer = parseLayer(raw, version)
      if (layer && !seen.has(layer.id)) {
        seen.add(layer.id)
        layers.push(layer)
      }
    }
  }
  if (!seen.has(DEFAULT_LAYER_ID)) layers.unshift(createDefaultLayer())
  return layers
}

/**
 * What layer 0 and every new layer stored before they took colour 7: the stand-in
 * for it (the theme's foreground), which no picker offered, so it reads as 7.
 */
const LEGACY_LAYER_COLOR = "#e2e8f0"

function parseLayer(raw: unknown, version: number): Layer | null {
  if (!isRecord(raw)) return null
  if (typeof raw.id !== "string" || raw.id.length === 0) return null
  const name =
    typeof raw.name === "string" && raw.name.length > 0 ? raw.name : raw.id
  const color =
    ((version >= 64 || raw.color !== LEGACY_LAYER_COLOR) &&
      fileColor(raw.color, version)) ||
    DEFAULT_LAYER_COLOR
  const visible = typeof raw.visible === "boolean" ? raw.visible : true
  const locked = typeof raw.locked === "boolean" ? raw.locked : false
  const linetype =
    typeof raw.linetype === "string" && raw.linetype.length > 0
      ? raw.linetype
      : DEFAULT_LINETYPE_ID
  const lineweight = isFiniteNumber(raw.lineweight)
    ? clampLineweight(raw.lineweight)
    : DEFAULT_LINEWEIGHT
  return { id: raw.id, name, color, linetype, lineweight, visible, locked }
}

function parseLayerId(value: unknown): LayerId {
  return typeof value === "string" && value.length > 0
    ? value
    : DEFAULT_LAYER_ID
}

function parseId(value: unknown, fallback: string): string {
  return typeof value === "string" && value.length > 0 ? value : fallback
}

/**
 * Parses the linetype table: a linetype without a name, or with a length that
 * is no number, is left out, and so is an element that cannot be drawn; the
 * first of two names one but for case wins. Continuous is the document's to
 * keep (`CadDocument.load`).
 */
function parseLinetypes(value: unknown): Linetype[] {
  const linetypes: Linetype[] = []
  if (!Array.isArray(value)) return linetypes
  for (const raw of value) {
    if (!isRecord(raw) || typeof raw.name !== "string") continue
    const name = raw.name.trim()
    if (name === "" || linetypeNamed(linetypes, name)) continue
    const pattern = parseNumbers(raw.pattern) ?? []
    const elements = Array.isArray(raw.elements)
      ? raw.elements.flatMap((element) => {
          const parsed = parseLinetypeElement(element, pattern.length)
          return parsed ? [parsed] : []
        })
      : []
    linetypes.push({
      name,
      description:
        typeof raw.description === "string"
          ? raw.description.slice(0, MAX_LINETYPE_DESCRIPTION)
          : "",
      pattern,
      ...(elements.length > 0 && { elements }),
    })
  }
  return linetypes
}

function parseLinetypeElement(
  raw: unknown,
  count: number
): LinetypeElement | null {
  if (!isRecord(raw)) return null
  const { index, scale, rotation } = raw
  const offset = parseVec2(raw.offset) ?? { x: 0, y: 0 }
  if (!isFiniteNumber(index) || !Number.isInteger(index)) return null
  if (index < 0 || index >= count) return null
  const placement = {
    index,
    scale: isFiniteNumber(scale) ? scale : 1,
    rotation: isFiniteNumber(rotation) ? rotation : 0,
    rotationMode: (raw.rotationMode === "absolute" ||
    raw.rotationMode === "upright"
      ? raw.rotationMode
      : "relative") as LinetypeElement["rotationMode"],
    offset: { x: offset.x, y: offset.y },
  }
  if (raw.kind === "text" && typeof raw.text === "string") {
    return {
      kind: "text",
      text: raw.text,
      style: typeof raw.style === "string" ? raw.style : "",
      ...placement,
    }
  }
  if (
    raw.kind === "shape" &&
    isFiniteNumber(raw.shape) &&
    typeof raw.shapeFile === "string"
  ) {
    return {
      kind: "shape",
      shape: raw.shape,
      shapeFile: raw.shapeFile,
      ...placement,
    }
  }
  return null
}

/**
 * The drawing with every linetype a layer, an object or CELTYPE names in its
 * table, under the table's name: one named in another case takes the table's
 * (`Dashed`, as files before 53 wrote the six, is `DASHED`), and one the table
 * lacks is added without dashes, drawn continuous as before. WHY added, not
 * dropped: the name is the object's, and saved again it is written with it.
 */
export function withLinetypeTable(drawing: ParsedDrawing): ParsedDrawing {
  const linetypes = [...drawing.linetypes]
  const named = (name: string): string => {
    const held = linetypeNamed(linetypes, name)
    if (held) return held.name
    const added = sameLinetypeName(name, DEFAULT_LINETYPE_ID)
      ? CONTINUOUS
      : { name, description: "", pattern: [] }
    linetypes.push(added)
    return added.name
  }
  const entity = <T extends Entity>(e: T): T => {
    let renamed: Entity = e.linetype ? { ...e, linetype: named(e.linetype) } : e
    if (renamed.type === "insert" && renamed.attributes) {
      renamed = {
        ...renamed,
        attributes: renamed.attributes.map((attribute) =>
          attribute.linetype
            ? { ...attribute, linetype: named(attribute.linetype) }
            : attribute
        ),
      }
    }
    return renamed as T
  }
  const layers = drawing.layers.map((layer) => ({
    ...layer,
    linetype: named(layer.linetype),
  }))
  const { currentLinetype } = drawing.settings
  const settings =
    currentLinetype === LINETYPE_BYLAYER
      ? drawing.settings
      : { ...drawing.settings, currentLinetype: named(currentLinetype) }
  const blocks = drawing.blocks.map((block) => ({
    ...block,
    entities: block.entities.map(entity),
  }))
  const entities = drawing.entities.map(entity)
  return { ...drawing, settings, layers, blocks, entities, linetypes }
}

/**
 * Parses the text-style table. Always yields at least the base `Standard`
 * style, so drawings written before styles existed still open.
 */
function parseTextStyles(value: unknown): TextStyle[] {
  const styles: TextStyle[] = []
  const seen = new Set<TextStyleId>()
  if (Array.isArray(value)) {
    for (const raw of value) {
      if (!isRecord(raw)) continue
      if (typeof raw.id !== "string" || raw.id.length === 0) continue
      if (seen.has(raw.id)) continue
      seen.add(raw.id)
      styles.push({
        id: raw.id,
        name: typeof raw.name === "string" && raw.name ? raw.name : raw.id,
        height: isFiniteNumber(raw.height) && raw.height > 0 ? raw.height : 0,
      })
    }
  }
  if (!seen.has(DEFAULT_TEXT_STYLE_ID)) styles.unshift(createDefaultTextStyle())
  return styles
}

/**
 * Parses the dimension-style table. Always yields at least the base `ISO-25`
 * style, and fills any missing setting from it, so drawings written before
 * dimensions existed still open.
 */
function parseDimStyles(value: unknown): DimStyle[] {
  const styles: DimStyle[] = []
  const seen = new Set<DimStyleId>()
  if (Array.isArray(value)) {
    for (const raw of value) {
      if (!isRecord(raw)) continue
      if (typeof raw.id !== "string" || raw.id.length === 0) continue
      if (seen.has(raw.id)) continue
      seen.add(raw.id)
      const size = (
        key:
          | "textHeight"
          | "arrowSize"
          | "extensionOffset"
          | "extensionBeyond"
          | "textGap"
          | "baselineSpacing"
          | "centerMark"
      ): number => {
        const candidate = raw[key]
        return isFiniteNumber(candidate) && candidate >= 0
          ? candidate
          : DEFAULT_DIM_STYLE[key]
      }
      styles.push({
        id: raw.id,
        name: typeof raw.name === "string" && raw.name ? raw.name : raw.id,
        textHeight: size("textHeight"),
        arrowSize: size("arrowSize"),
        extensionOffset: size("extensionOffset"),
        extensionBeyond: size("extensionBeyond"),
        textGap: size("textGap"),
        baselineSpacing: size("baselineSpacing"),
        centerMark: size("centerMark"),
        decimals: isFiniteNumber(raw.decimals)
          ? Math.max(0, Math.min(8, Math.round(raw.decimals)))
          : DEFAULT_DIM_STYLE.decimals,
        // DIMADEC's −1 ("use DIMDEC") is a meaningful value, so the floor is
        // −1 here rather than 0.
        angleDecimals: isFiniteNumber(raw.angleDecimals)
          ? Math.max(-1, Math.min(8, Math.round(raw.angleDecimals)))
          : DEFAULT_DIM_STYLE.angleDecimals,
        // Before 34 every style drew ISO-25's DIMDSEP and DIMZIN 8 unread.
        decimalSeparator: clampDecimalSeparator(raw.decimalSeparator),
        suppressTrailingZeros:
          typeof raw.suppressTrailingZeros === "boolean"
            ? raw.suppressTrailingZeros
            : DEFAULT_DIM_STYLE.suppressTrailingZeros,
        // Before 35 every style drew ISO-25's DIMTOFL On unread.
        forceLineInside:
          typeof raw.forceLineInside === "boolean"
            ? raw.forceLineInside
            : DEFAULT_DIM_STYLE.forceLineInside,
        scale:
          isFiniteNumber(raw.scale) && raw.scale > 0
            ? clampDimScale(raw.scale)
            : DEFAULT_DIM_STYLE.scale,
      })
    }
  }
  if (!seen.has(DEFAULT_DIM_STYLE_ID)) styles.unshift(createDefaultDimStyle())
  return styles
}

/** Reads a dimension's kind, defaulting to `linear` for anything unknown. */
function parseDimensionKind(value: unknown): DimensionKind {
  return value === "aligned" ||
    value === "angular" ||
    value === "radius" ||
    value === "diameter"
    ? value
    : "linear"
}

function parseVec2(value: unknown): Vec2 | null {
  if (!isRecord(value)) return null
  if (!isFiniteNumber(value.x) || !isFiniteNumber(value.y)) return null
  return { x: value.x, y: value.y }
}

function storedFit(fit: PolylineFit): PolylineFit {
  const tangents = fit.tangents ? { tangents: [...fit.tangents] } : {}
  if (fit.kind !== "curve") {
    return { kind: fit.kind, segments: fit.segments, ...tangents }
  }
  return {
    kind: "curve",
    arcs: fit.arcs.map((arc) =>
      arc
        ? {
            joint: { x: arc.joint.x, y: arc.joint.y },
            bulges: [arc.bulges[0], arc.bulges[1]] as const,
          }
        : null
    ),
    ...tangents,
  }
}

/**
 * A polyline's PEDIT Fit or Spline, version 40 on; one that does not fit its
 * vertices is dropped, the polyline read as its frame.
 */
function parsedFit(
  value: unknown,
  vertexCount: number,
  closed: boolean
): { fit?: PolylineFit } {
  if (!isRecord(value)) return {}
  const tangents = Array.isArray(value.tangents)
    ? value.tangents.map((t) => (isFiniteNumber(t) ? t : null))
    : null
  const given =
    tangents &&
    tangents.length === vertexCount &&
    tangents.some((t) => t !== null)
      ? { tangents }
      : {}
  if (value.kind === "curve") {
    if (!Array.isArray(value.arcs)) return {}
    const count = closed ? vertexCount : vertexCount - 1
    if (value.arcs.length !== count) return {}
    const arcs = value.arcs.map((arc): FitArcs | null => {
      if (!isRecord(arc)) return null
      const joint = parseVec2(arc.joint)
      const bulges = Array.isArray(arc.bulges) ? arc.bulges : []
      const [first, second] = bulges
      return joint && isFiniteNumber(first) && isFiniteNumber(second)
        ? { joint, bulges: [first, second] }
        : null
    })
    return { fit: { kind: "curve", arcs, ...given } }
  }
  const spline = parsedSplineFit(value).fit
  return spline ? { fit: { ...spline, ...given } } : {}
}

function parsedSplineFit(value: unknown): { fit?: Polyline3dFit } {
  if (!isRecord(value)) return {}
  const segments = value.segments
  if (
    (value.kind !== "quadratic" && value.kind !== "cubic") ||
    !Number.isInteger(segments) ||
    segments === 0
  ) {
    return {}
  }
  return { fit: { kind: value.kind, segments: segments as number } }
}

/** Parses a polyline's vertex array, skipping any malformed points. */
function parseVertices(value: unknown): Vec2[] {
  if (!Array.isArray(value)) return []
  const vertices: Vec2[] = []
  for (const raw of value) {
    const point = parseVec2(raw)
    if (point) vertices.push(point)
  }
  return vertices
}

/**
 * Parses a polyline's optional bulge array (finite numbers, non-finite entries
 * coerced to 0). Returns undefined when absent or all-zero, so straight
 * polylines never carry a redundant array.
 */
function parseBulges(value: unknown): number[] | undefined {
  if (!Array.isArray(value)) return undefined
  const bulges = value.map((b) => (isFiniteNumber(b) ? b : 0))
  return bulges.some((b) => b !== 0) ? bulges : undefined
}

/**
 * A polyline's widths as DXF writes them: one `constantWidth` (43) when every
 * segment has it, else each segment's `[start, end]` (40 / 41).
 */
function storedWidths(
  poly: PolylineEntity
): { constantWidth: number } | { widths: [number, number][] } | object {
  if (!isWidePolyline(poly)) return {}
  const constant = polylineConstantWidth(poly)
  if (constant !== null) return { constantWidth: constant }
  return {
    widths: polylineSegments(poly).map((_, i): [number, number] => {
      const [start, end] = polylineWidth(poly, i)
      return [start, end]
    }),
  }
}

/**
 * Reads a polyline's widths, tolerantly: a malformed or negative width is 0,
 * a short list is padded and a long one cut to the segments. None at all
 * (before 27) is none.
 */
function parseWidths(
  raw: Record<string, unknown>,
  vertexCount: number,
  closed: boolean
): PolylineWidth[] | undefined {
  const count = closed && vertexCount > 1 ? vertexCount : vertexCount - 1
  const width = (value: unknown) =>
    isFiniteNumber(value) && value > 0 ? value : 0
  let widths: PolylineWidth[]
  if (isFiniteNumber(raw.constantWidth)) {
    const constant = width(raw.constantWidth)
    widths = Array.from({ length: count }, () => [constant, constant])
  } else if (Array.isArray(raw.widths)) {
    widths = Array.from({ length: count }, (_, i): PolylineWidth => {
      const pair: unknown = (raw.widths as unknown[])[i]
      return Array.isArray(pair) ? [width(pair[0]), width(pair[1])] : [0, 0]
    })
  } else {
    return undefined
  }
  return widths.some(([start, end]) => start > 0 || end > 0)
    ? widths
    : undefined
}

function parseAttachment(value: unknown): MTextAttachment | undefined {
  return typeof value === "string" &&
    (MTEXT_ATTACHMENTS as readonly string[]).includes(value)
    ? (value as MTextAttachment)
    : undefined
}

const MLEADER_PATHS = ["none", "straight", "spline"] as const

function parseMLeaderColor(
  value: unknown,
  version: number
): MLeaderColor | undefined {
  return value === "ByBlock" ? value : (fileColor(value, version) ?? undefined)
}

/** A branch whose landing and direction read; its lines' unreadable points dropped. */
function parseMLeaderBranch(raw: unknown): MLeaderBranch | null {
  if (!isRecord(raw)) return null
  const landing = parseVec2(raw.landing)
  const direction = parseVec2(raw.direction)
  if (!landing || !direction) return null
  const length = Math.hypot(direction.x, direction.y)
  if (!(length > 0)) return null
  const lines = Array.isArray(raw.lines)
    ? raw.lines.flatMap((line) => {
        if (!Array.isArray(line)) return []
        const points = line.map(parseVec2).filter((p): p is Vec2 => p !== null)
        return points.length > 0 ? [points] : []
      })
    : []
  return {
    landing,
    // As written when it is a unit already, so a file reads back the same.
    direction:
      Math.abs(length - 1) < 1e-9
        ? direction
        : { x: direction.x / length, y: direction.y / length },
    doglegLength:
      isFiniteNumber(raw.doglegLength) && raw.doglegLength >= 0
        ? raw.doglegLength
        : 0,
    lines,
  }
}

function parseMLeaderContent(raw: unknown): MLeaderContent | undefined {
  if (!isRecord(raw)) return undefined
  const position = parseVec2(raw.position)
  if (!position) return undefined
  const angle = isFiniteNumber(raw.rotation) ? raw.rotation : 0
  if (raw.kind === "block") {
    if (typeof raw.blockId !== "string") return undefined
    const factor = (value: unknown) =>
      isFiniteNumber(value) && value !== 0 ? value : 1
    return {
      kind: "block",
      blockId: raw.blockId,
      position,
      scaleX: factor(raw.scaleX),
      scaleY: factor(raw.scaleY),
      rotation: angle,
    }
  }
  if (raw.kind !== "mtext" || typeof raw.contents !== "string") return undefined
  if (!isFiniteNumber(raw.height) || raw.height <= 0) return undefined
  return {
    kind: "mtext",
    position,
    contents: raw.contents,
    height: raw.height,
    width: isFiniteNumber(raw.width) && raw.width >= 0 ? raw.width : 0,
    rotation: angle,
    attachment: parseAttachment(raw.attachment) ?? "tl",
    lineSpacingStyle:
      raw.lineSpacingStyle === "exactly" ? "exactly" : "atLeast",
    lineSpacingFactor: clampLineSpacingFactor(
      isFiniteNumber(raw.lineSpacingFactor) ? raw.lineSpacingFactor : 1
    ),
    styleId:
      typeof raw.styleId === "string" ? raw.styleId : DEFAULT_TEXT_STYLE_ID,
  }
}

/** A style by its name, what else it says that does not read as the Standard's. */
function parseMLeaderStyle(raw: unknown): MLeaderStyleData | null {
  if (!isRecord(raw) || typeof raw.name !== "string") return null
  const base = STANDARD_MLEADER_STYLE
  const size = (value: unknown, fallback: number) =>
    isFiniteNumber(value) && value >= 0 ? value : fallback
  const flag = (value: unknown, fallback: boolean) =>
    typeof value === "boolean" ? value : fallback
  return {
    name: raw.name,
    content:
      raw.content === "none" || raw.content === "block" ? raw.content : "mtext",
    path: MLEADER_PATHS.find((p) => p === raw.path) ?? base.path,
    landing: flag(raw.landing, base.landing),
    landingGap: size(raw.landingGap, base.landingGap),
    dogleg: flag(raw.dogleg, base.dogleg),
    doglegLength: size(raw.doglegLength, base.doglegLength),
    arrowSize: size(raw.arrowSize, base.arrowSize),
    textStyleId:
      typeof raw.textStyleId === "string" ? raw.textStyleId : base.textStyleId,
    textHeight:
      isFiniteNumber(raw.textHeight) && raw.textHeight > 0
        ? raw.textHeight
        : base.textHeight,
    scale: isFiniteNumber(raw.scale) && raw.scale > 0 ? raw.scale : base.scale,
    annotative: flag(raw.annotative, base.annotative),
  }
}

function parseTableRowStyle(raw: unknown): TableRowStyle | null {
  if (!isRecord(raw)) return null
  const alignment = parseAttachment(raw.alignment)
  if (typeof raw.textStyleId !== "string" || !alignment) return null
  if (!isFiniteNumber(raw.textHeight) || raw.textHeight <= 0) return null
  return {
    textStyleId: raw.textStyleId,
    textHeight: raw.textHeight,
    alignment,
  }
}

function parseTableStyle(raw: unknown): TableStyleData | null {
  if (!isRecord(raw) || typeof raw.name !== "string") return null
  const data = parseTableRowStyle(raw.data)
  const title = parseTableRowStyle(raw.title)
  const header = parseTableRowStyle(raw.header)
  if (!data || !title || !header) return null
  const margin = (value: unknown) =>
    isFiniteNumber(value) && value >= 0 ? value : 0
  return {
    name: raw.name,
    horizontalMargin: margin(raw.horizontalMargin),
    verticalMargin: margin(raw.verticalMargin),
    ...(raw.flowsUp === true ? { flowsUp: true as const } : {}),
    ...(raw.titleSuppressed === true ? { titleSuppressed: true as const } : {}),
    ...(raw.headerSuppressed === true
      ? { headerSuppressed: true as const }
      : {}),
    data,
    title,
    header,
  }
}

/** A cell, whatever it holds that does not read dropped: an empty one at worst. */
function parseTableCell(raw: unknown): TableCell {
  if (!isRecord(raw)) return {}
  const block = isRecord(raw.block) ? raw.block : null
  const span = isRecord(raw.span) ? raw.span : null
  const alignment = parseAttachment(raw.alignment)
  const count = (value: unknown) =>
    Number.isInteger(value) && (value as number) >= 1 ? (value as number) : 1
  return {
    ...(typeof raw.text === "string" ? { text: raw.text } : {}),
    ...(block &&
    typeof block.blockId === "string" &&
    isFiniteNumber(block.scale) &&
    block.scale > 0
      ? {
          block: {
            blockId: block.blockId,
            scale: block.scale,
            autoFit: block.autoFit === true,
          },
        }
      : {}),
    ...(span && (count(span.columns) > 1 || count(span.rows) > 1)
      ? { span: { columns: count(span.columns), rows: count(span.rows) } }
      : {}),
    ...(raw.merged === true ? { merged: true as const } : {}),
    ...(alignment ? { alignment } : {}),
    ...(typeof raw.textStyleId === "string"
      ? { textStyleId: raw.textStyleId }
      : {}),
    ...(isFiniteNumber(raw.textHeight) && raw.textHeight > 0
      ? { textHeight: raw.textHeight }
      : {}),
    ...(isFiniteNumber(raw.rotation) ? { rotation: raw.rotation } : {}),
    ...(Number.isInteger(raw.flags) ? { flags: raw.flags as number } : {}),
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value)
}
