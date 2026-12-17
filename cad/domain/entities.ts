/**
 * Entities are the CAD domain model: real geometry in world coordinates, never
 * screen pixels, so a drawing is resolution- and zoom-independent. They are
 * immutable plain data operated on by the pure functions behind this barrel.
 *
 * The implementations live in the sibling modules re-exported below; those
 * modules import each other directly, never through this file.
 */

export type {
  EntityId,
  EntityType,
  LineEntity,
  CircleEntity,
  ArcEntity,
  EllipseEntity,
  SplineMethod,
  SplineEntity,
  PolylineEntity,
  PolylineWidth,
  PolylineFit,
  FitArcs,
  Polyline3dEntity,
  Polyline3dFit,
  Face3dEntity,
  PolygonMeshEntity,
  PolygonMeshSmoothing,
  WipeoutEntity,
  XlineEntity,
  RayEntity,
  ImageEntity,
  ImageReference,
  TableEntity,
  TableCell,
  TableCellBlock,
  TableOverrides,
  TableRowStyle,
  TableStyleData,
  MLeaderEntity,
  MLeaderBranch,
  MLeaderColor,
  MLeaderContent,
  MLeaderText,
  MLeaderBlockContent,
  MLeaderKept,
  MLeaderPath,
  MLeaderStyleData,
  TextJustify,
  TextEntity,
  MTextAttachment,
  LineSpacingStyle,
  MTextEntity,
  AttributeModes,
  AttributeDefinitionEntity,
  BlockAttribute,
  AttributeDisplay,
  DimensionKind,
  DimensionEntity,
  HatchLoop,
  HatchEntity,
  BlockId,
  BlockDefinition,
  XrefSource,
  BlockLookup,
  InsertEntity,
  InsertGrid,
  ArrayKind,
  ArrayParameters,
  ArrayPath,
  ArrayPathPiece,
  RectangularArray,
  PolarArray,
  PathLayout,
  RegionEntity,
  BoxPrimitive,
  WedgePrimitive,
  PyramidPrimitive,
  CylinderPrimitive,
  ConePrimitive,
  SpherePrimitive,
  TorusPrimitive,
  SolidPrimitive,
  SolidSweep,
  Solid3dEntity,
  PointEntity,
  Solid2dEntity,
  LeaderEntity,
  LeaderAnnotation,
  LeaderOverrides,
  Entity,
  Bounds,
} from "./entityTypes"
export { TEXT_JUSTIFICATIONS, MTEXT_ATTACHMENTS } from "./entityTypes"

export type { HatchOptions, InsertOptions } from "./entityFactories"

export { isPointMode, pointFigure, pointSize, withXAxisAngle } from "./points"
export {
  mapSolid2dCorners,
  pointInsideSolid2d,
  solid2dEdges,
  solid2dOutline,
  solid2dOutlinePolyline,
  withSolid2dCorner,
} from "./solids2d"
export {
  attachLeaderBlock,
  attachLeaderCopy,
  attachLeaderText,
  createLeader,
  detachLeader,
  dimLook,
  followAnnotation,
  leaderOffsetRead,
  leaderGeometry,
  leaderGripIndices,
  leaderHorizontal,
  leaderLook,
  leaderPathEntity,
  leaderSide,
  mapLeader,
  withLeaderOverride,
  withCopiedAssociations,
  samePlane,
  leaderInPlaneOf,
  stretchLeaderVertices,
  withLeaderVertex,
} from "./leaders"
export type { LeaderGeometry, LeaderLook, LeaderOptions } from "./leaders"
export type { PointFigure } from "./points"
export {
  MAX_DIVISIONS,
  curveWalk,
  divideDistances,
  measureDistances,
} from "./curveWalks"
export type { CurveStation, CurveWalk } from "./curveWalks"
export {
  nextEntityId,
  createLine,
  createCircle,
  createPoint,
  createSolid2d,
  createArc,
  createPolyline,
  createPolyline3d,
  createFace3d,
  createPolygonMesh,
  createWipeout,
  createXline,
  createRay,
  createImage,
  createHatch,
  createInsert,
  insertReflects,
  withInsertGrid,
  MAX_INSERT_GRID_COUNT,
  createBlockDefinition,
} from "./entityFactories"

export {
  MAX_BLOCK_NESTING,
  isAnonymousBlock,
  isXref,
  unresolvedXref,
  XREF_LABEL_HEIGHT,
  anonymousBlockName,
  findBlockNamed,
  blocksInUse,
  purgeableBlocks,
  insertGeometry,
  insertFlatGeometry,
  insertGridOffsets,
  insertAttributePoints,
} from "./blocks"

export type { AttributeDefinitionOptions } from "./attributes"
export {
  DEFAULT_ATTRIBUTE_MODES,
  createAttributeDefinition,
  attributeTag,
  attributeInput,
  attributePrompt,
  variableAttributes,
  blockAttribute,
  attributeShown,
  attributeDefinitionText,
} from "./attributes"

export type { EllipseOptions } from "./ellipses"
export {
  createEllipse,
  ellipseWithAxes,
  ellipseWithSpan,
  isFullEllipse,
  ellipseSemiMajor,
  ellipseSemiMinor,
  ellipseMinorAxis,
  ellipseRotation,
  ellipsePointAt,
  ellipseSweepParams,
  ellipseParamWithinSweep,
  ellipseStartPoint,
  ellipseEndPoint,
  ellipseMidpoint,
  ellipseLengthTable,
  ellipseQuadrantPoints,
  ellipseBounds,
  ellipseArea,
  ellipseParamAt,
  ellipseCut,
} from "./ellipses"
export type { EllipseLength, EllipsePiece } from "./ellipses"

export type { SplineLength, SplineOptions } from "./splines"
export {
  MAX_SPLINE_DEGREE,
  DEFAULT_SPLINE_DEGREE,
  createSpline,
  mapSplinePoints,
  splineCopy,
  splineWithPoint,
  splineDataPoints,
  splineCurve,
  splinePolyline,
  splineChords,
  splineStartPoint,
  splineEndPoint,
  splineLength,
  splineLengthTable,
  splineMidpoint,
  splineArea,
  splineBounds,
  closestPointOnSpline,
  isLevelSpline,
  isPeriodicSpline,
  splineKnotParameterization,
  splineWithoutFitData,
} from "./splines"

export {
  closestPointOnFace3d,
  face3dEdges,
  isFace3dEdgeVisible,
} from "./faces3d"

export {
  MIN_SURFACE_DENSITY,
  closestPointOnPolygonMesh,
  isPolygonMeshRefusal,
  isValidMeshSmoothing,
  polygonMeshDesmoothed,
  polygonMeshEdges,
  polygonMeshFaces,
  polygonMeshGrid,
  polygonMeshSmoothed,
} from "./polygonMeshes"
export type { PolygonMeshGrid, PolygonMeshSmoothRefusal } from "./polygonMeshes"

export {
  mapWipeoutVertices,
  pointInsideWipeout,
  wipeoutEdges,
  wipeoutOutlinePolyline,
  withWipeoutVertex,
} from "./wipeouts"

export {
  closestOnInfiniteLine,
  infiniteBase,
  infiniteDirection,
  infiniteLineAlong,
  infiniteLineBounds,
  infiniteLineClip,
  infiniteLineReaching,
  infiniteLineSpan,
  infinitePieceOf,
  infiniteParamNearest,
  infinitePointAt,
  isInfiniteLine,
  withInfinitePlacement,
} from "./infiniteLines"
export type { InfiniteLineEntity } from "./infiniteLines"

export type { ImageLabel } from "./images"
export {
  imageCentre,
  imageCornerDragged,
  imageCorners,
  imageEdges,
  imageLabel,
  imageLabelBox,
  imageScale,
  imageStretched,
  mapImage,
} from "./images"

export type { TableRowKind } from "./tables"
export {
  STANDARD_TABLE_STYLE,
  mapTable,
  tableCell,
  tableColumnCount,
  tableCorners,
  tableExploded,
  tableHeight,
  tableMargins,
  tableRowCount,
  tableRowKind,
  tableRowStyle,
  tableScaled,
  tableUp,
  tableWidth,
} from "./tables"

export {
  STANDARD_MLEADER_STYLE,
  createMLeader,
  mapMLeader,
  mleaderDoglegEnd,
  mleaderExploded,
  mleaderGeometry,
  mleaderGripped,
  mleaderLandingIndices,
  mleaderStretched,
  mleaderStretchPoints,
} from "./multileaders"
export type {
  MLeaderContentSource,
  MLeaderMaking,
  MLeaderTextSource,
} from "./multileaderPlacement"
export {
  mleaderFromPoints,
  mleaderPlacedBlock,
  mleaderPlacedText,
  mleaderSide,
  mleaderTextBox,
  mleaderTextFromMText,
  mleaderToContent,
  mleaderTopLineMiddle,
} from "./multileaderPlacement"

export type { HatchGeometry } from "./hatch"
export {
  hatchLoopFromEntity,
  hatchLoopsFromEntity,
  hatchLoopSegments,
  MAX_HATCH_LINES,
  hatchGeometry,
  hatchGradientFill,
  pointInsideHatch,
} from "./hatch"
export type { GradientFill, GradientStop } from "./hatchGradients"

export type { TextBox, TextOptions } from "./text"
export {
  createText,
  measureTextWidth,
  measureTextInk,
  MTEXT_LINE_SPACING_FACTOR,
  TEXT_FONT_CAP_RATIO,
  TEXT_LINE_SPACING_FACTOR,
  textAlong,
  textBaselinePoint,
  textBox,
  textWidth,
  textCorners,
  textInsertionPoint,
  textStartOffset,
} from "./text"

export type { MTextOptions, MTextLine, MTextLayout } from "./mtext"
export {
  createMText,
  MIN_LINE_SPACING_FACTOR,
  MAX_LINE_SPACING_FACTOR,
  clampLineSpacingFactor,
  mtextPlainText,
  mtextContents,
  mtextLinePitch,
  mtextLayout,
  mtextAlign,
  mtextToWorld,
  mtextFromWorld,
  mtextCorners,
  mtextLineTexts,
} from "./mtext"

export type {
  DimensionOptions,
  DimensionPoints,
  DimensionGeometry,
} from "./dimensions"
export {
  createDimension,
  mapDimensionPoints,
  dimensionAxisAngle,
  dimensionVertex,
  dimensionMeasurementUnit,
  dimensionMeasurement,
  dimensionMeasurementText,
  dimensionText,
  dimensionWithTextAt,
  dimensionGeometry,
} from "./dimensions"

export type { PolylineSegmentGeometry } from "./polylines"
export {
  polylineBulge,
  polylineWidth,
  polylineWidthAt,
  polylineConstantWidth,
  isWidePolyline,
  withPolylineWidths,
  polylineSegmentGeometries,
  polylineSegments,
  nearestPolylineSegment,
  fractionAlongSegment,
  polylineParamAt,
  polylineSpan,
  polylineLength,
  polylineArea,
  replacePolylineVertex,
  stretchPolylineVertices,
  insertPolylineVertex,
  removePolylineVertex,
  setPolylineBulge,
} from "./polylines"
export {
  polyline3dSegments,
  polyline3dLength,
  isLevelPolyline3d,
  closestPointOnPolyline3d,
  replacePolyline3dVertex,
  polyline3dParamAt,
  polyline3dSpan,
} from "./polylines3d"
export type { SplineFitKind } from "./polylineFits"
export {
  curveIndexOf,
  entityShape,
  polyline3dCurve,
  polyline3dFrame,
  polyline3dSplined,
  polylineCurve,
  polylineDecurved,
  polylineFitted,
  polylineFrame,
  polylineRefitted,
  polylineSplined,
  withFitParts,
} from "./polylineFits"
export type { PolylineOutline } from "./polylineOutline"
export { polylineOutline } from "./polylineOutline"

export {
  assignTextStyle,
  assignDimStyle,
  assignEntityLayer,
  assignEntityColor,
  assignEntityLinetype,
  entityLinetypeScale,
  withLinetypeScale,
  assignEntityLineweight,
  carryOverrides,
  carryPiece,
  matchEntityProperties,
} from "./entityOverrides"

export type { ThickEntity } from "./elevation"
export {
  hasThickness,
  entityElevation,
  entityThickness,
  lineStartZ,
  lineEndZ,
  lineLength3d,
  withElevation,
  withThickness,
  withDeltaZ,
  shiftEntityZ,
  scaleEntityZ,
  carryPlane,
  onPlaneOf,
  entityZAt,
  withLineZ,
  isLevel,
  coplanar,
  sharesTiltedPlane,
  linesPlaneNormal,
  entityNormal,
  isTilted,
  withNormal,
  entityAxes,
  planeAxes,
  readsInPlan,
  entityPointToWorld,
  worldToEntity,
  sameNormal,
  facesAlong,
  splineOnItsPlane,
} from "./elevation"

export type { Similarity3 } from "./entityTransforms"
export {
  translateEntity,
  stretchEntity,
  copyEntity,
  rotatePoint,
  rotateEntity,
  rotateEntityCopy,
  scalePoint,
  scaleEntity,
  scaleEntityCopy,
  mirrorPoint,
  mirrorEntity,
  mirrorEntityCopy,
  transformEntity,
  translation3,
  scaling3,
  rotationAboutZ,
  reflectionAcross,
  entityInOcs,
  entityFromOcs,
  turnedOver,
} from "./entityTransforms"

export {
  distanceToEntity,
  closestOnEntity,
  entityBounds,
  entityDrawOrder,
  entitiesBounds,
  tableGeometry,
  entityWithinRect,
  entityCrossesRect,
  regionEdgeAt,
} from "./entityQueries"

export { entityWorldBox, entitiesWorldBox } from "./worldBoxes"

export {
  lineMidpoint,
  lineLength,
  lineAngleDegrees,
  circleCircumference,
  circleArea,
  arcStartPoint,
  arcEndPoint,
  arcSweepAngle,
  arcMidpoint,
  arcLength,
} from "./entityMeasures"

export type { EntityProperty } from "./entityProperties"
export { applyEntityProperty, isZProperty } from "./entityProperties"

export type { PrimitiveInUcs } from "./solids"
export {
  createSolid,
  primitiveInUcs,
  solidArea,
  solidHasCurvedFaces,
  solidEdgeEntities,
  solidFaceEdgeEntities,
  solidFaceRegions,
} from "./solids"
