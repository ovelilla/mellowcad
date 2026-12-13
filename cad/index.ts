/**
 * Public entry point for the framework-agnostic CAD system: what a host needs
 * to drive the engine, render its state and name its data, and nothing else.
 * Every name here is a semver promise, so the tools, the commands, the
 * runtime's parts and the geometry kernel stay behind it; a name joins only
 * when a host has a use for it. `cad/api.md` records the result.
 *
 * Layering (dependencies only point downwards):
 *
 *   adapters      → browser tech: canvas presenter, DOM events, localStorage
 *   application   → orchestration: runtime, tools, commands, snapping, aids
 *   scene         → neutral render description (display list)
 *   serialization → versioned drawing file format (plain data)
 *   domain        → CAD model: entities, document, units
 *   geometry      → pure math kernel
 *
 * The other public entry points are the languages, one module each
 * (`@mellowcad/engine/locales/es`). English is built in; any other is passed
 * explicitly (`new CadEngine(canvas, { locale: es })`), and `extendLocale`
 * lays a host's own words over one. Nothing else under `cad/` is public, and
 * `cad/entryPoints.test.ts` holds the app to that.
 * How a language is shaped, and what a host may leave out, is in
 * `cad/docs/languages.md`.
 *
 * Each `// @group` heads the exports below it in `cad/api.md`, the reference
 * the docs serve: a name joins the group a host would look for it in.
 */

// @group Engine
export { CadEngine } from "./adapters/CadEngine"
export type { CadEngineOptions } from "./adapters/CadEngine"

// @group Headless
export { CadDriver } from "./application/CadDriver"
export type {
  CadDriverOptions,
  PointerModifiers,
} from "./application/CadDriver"
export type { KeyedInLine, RefusedAnswer } from "./application/runtimeKeyIn"

// @group State
export type {
  EngineState,
  CommandOptionUi,
  DynamicInputUi,
  DynamicInputFieldUi,
  CommandLineUi,
  LayerInfo,
  TextStyleInfo,
  DimStyleInfo,
  BlockInfo,
  StyleDialog,
  PaletteId,
  PalettesUi,
  CleanScreenUi,
  RibbonUi,
  ContextualTab,
  ContextualTabId,
  ContextualFieldId,
  ContextualFieldUi,
  ContextualToggleId,
  ContextualEdit,
  PropertiesUi,
  PropertiesFilterOption,
  ObjectType,
  SelectionScope,
  SelectionInfo,
  PropertyGroup,
  PropertyRow,
  PropertyEdit,
  RolloverUi,
  SelectionCandidateUi,
  SelectionCyclingUi,
  ShortcutMenuAction,
  ShortcutMenuEntry,
  ShortcutMenuMode,
  ShortcutMenuUi,
  SaveAsDialog,
  SaveAsChoice,
  SaveFileType,
  DxfSaveSettings,
  LoftSurfaceControl,
  LoftNormalTo,
  LoftContinuity,
  LoftSettings,
  LoftSettingsDialog,
  LoftSettingsEnabled,
} from "./application/EngineState"
export type {
  BlockInsertUi,
  BlockInsertCheck,
  BlockInsertField,
  BlocksView,
} from "./application/blockInsertOptions"
export { BLOCKS_VIEWS } from "./application/blockInsertOptions"
export {
  PALETTES,
  SAVE_FILE_TYPES,
  LOFT_NORMALS_TO,
  loftSettingsEnabled,
} from "./application/EngineState"
export { saveFileName } from "./application/runtimeFiles"
export type {
  CommandLineEntry,
  CommandLineEntryKind,
  CommandSuggestion,
} from "./application/CommandLine"
export type { EngineNames, PromptSegment } from "./application/EngineText"
export type { DynamicFieldKind } from "./application/input/DynamicInput"
export type { SnapModeType } from "./application/SnapMode"
export { SnapType } from "./application/snapping/types"
export { ConstraintType } from "./application/constraints/types"
export { POLAR_ANGLE_MENU } from "./application/constraints/polarAngles"
export { POINT_FILTERS, type PointFilterName } from "./application/pointFilter"
export { VIEW_MENU, type ViewPreset } from "./application/tools/viewPresets"
export { ZOOM_MENU, type ZoomOption } from "./application/tools/zoomMenu"
export type { RibbonButton, UcsButton } from "./application/ribbonButtons"
export type {
  CompassLetter,
  ViewCubeFace,
  ViewCubePart,
  ViewCubeRoll,
  ViewCubeSide,
  ViewCubeTarget,
  ViewCubeUi,
} from "./application/viewCube"

// @group Commands
export { matchCommands } from "./application/CommandLine"
export type { CommandInfo } from "./application/CommandLine"
export { commandCatalog } from "./application/commandCatalog"

// @group Storage and files
export {
  createLocalStorageDrawingStore,
  readSavedDrawingSummary,
} from "./adapters/localStorageDrawingStore"
export { createMemoryDrawingStore } from "./adapters/memoryDrawingStore"
export type {
  DrawingStore,
  FileTransport,
  FileKind,
  OpenRequest,
  OpenedFile,
  Clipboard,
} from "./application/ports"
export type { DxfWriteOptions, WrittenDxf } from "./application/runtimeFiles"
export type { DxfVersion } from "./serialization/dxf/writeDxf"
export type { SaveState } from "./application/Autosave"
export type { DrawingSummary } from "./serialization/drawingSummary"

// @group Rendering
export { CanvasScenePresenter } from "./adapters/CanvasScenePresenter"
export {
  SvgScenePresenter,
  primitiveLength,
  themeCustomProperties,
  themePalette,
} from "./adapters/SvgScenePresenter"
export type {
  SvgDecorator,
  SvgDocumentOptions,
  SvgScenePresenterOptions,
} from "./adapters/SvgScenePresenter"
export type {
  Scene,
  ScenePrimitive,
  SceneGradient,
  StrokeStyle,
  CameraTransform,
  TextAlign,
} from "./scene/types"
export { THEME } from "./scene/theme"
export { buildDrawingPreview } from "./application/drawingPreview"
export type { DrawingPreviewOptions } from "./application/drawingPreview"

// @group Drawing model
export type {
  EntityId,
  EntityType,
  Entity,
  EntityProperty,
  BlockDefinition,
  Bounds,
  AttributeDisplay,
} from "./domain/entities"
export { entityDrawOrder } from "./domain/entities"
export type { DocumentReader } from "./domain/Document"
export {
  DEFAULT_LAYER_ID,
  INVALID_LAYER_NAME_CHARACTERS,
} from "./domain/layers"
export type { Layer, LayerId, LayerNameRefusal } from "./domain/layers"
export {
  STANDARD_COLORS,
  COLOR_BYLAYER,
  colorRgb,
  normalizeColor,
} from "./domain/colors"
export { colorLabel } from "./application/colorLabels"
export type { ColorLabelPlace } from "./application/colorLabels"
export type { EntityColor, ColorDef } from "./domain/colors"
export { LINETYPES, LINETYPE_BYLAYER, linetypeDashes } from "./domain/linetypes"
export type {
  Linetype,
  LinetypeElement,
  LinetypeId,
  LinetypeShape,
  LinetypeText,
} from "./domain/linetypes"
export { HATCH_PATTERNS } from "./domain/hatchPatterns"
export type {
  HatchPatternId,
  HatchPatternDef,
  HatchPatternLine,
  HatchPatternType,
} from "./domain/hatchPatterns"
export type { HatchGradient, HatchGradientName } from "./domain/hatchGradients"
export {
  LINEWEIGHTS,
  LINEWEIGHT_BYLAYER,
  lineweightLabel,
  lineweightPixels,
} from "./domain/lineweights"
export type { Lineweight } from "./domain/lineweights"
export type { TextStyle, TextStyleId } from "./domain/textStyles"
export type { DimStyle, DimStyleId } from "./domain/dimStyles"
export {
  LengthUnit,
  LENGTH_UNITS,
  LENGTH_PRECISIONS,
  formatLength,
  formatAngle,
  unitsSampleOutput,
} from "./domain/units"
export type { VisualStyle } from "./domain/units"
export { matchesWildcard } from "./shared/wildcard"
export type { Vec2 } from "./geometry/Vec2"
export type { Vec3 } from "./geometry/Vec3"

// @group Languages
export { engineText, type EngineText } from "./application/EngineText"
export type {
  CommandCatalog,
  CommandName,
  EngineCatalog,
  EngineLocale,
  InterfaceCatalog,
} from "./locales/types"
export { extendLocale } from "./locales/extend"
export type { LocaleOverrides } from "./locales/extend"

// @group Demos
export {
  DemoScript,
  demo,
  recordDemo,
  transcript,
} from "./application/DemoScript"
export type {
  DemoAction,
  DemoLayer,
  DemoOptions,
  DemoPrompt,
  DemoRecording,
  DemoStep,
  RecordOptions,
  TranscriptLine,
} from "./application/DemoScript"
