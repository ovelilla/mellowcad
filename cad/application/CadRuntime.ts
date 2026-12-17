import { Observable } from "../shared/Observable"
import { keyInLine, type KeyedInLine } from "./runtimeKeyIn"
import { Vec2, V } from "../geometry/Vec2"
import { Vec3, planar, sub3, vec3, withZ, zOf } from "../geometry/Vec3"
import { closestPointOnSegment } from "../geometry/primitives"
import { CadDocument } from "../domain/Document"
import {
  AttributeDisplay,
  BlockId,
  Bounds,
  Entity,
  EntityId,
  EntityProperty,
  closestOnEntity,
  entityPointToWorld,
  isPointMode,
  splineDataPoints,
  solid2dOutlinePolyline,
  wipeoutOutlinePolyline,
} from "../domain/entities"
import { COLOR_BYLAYER, EntityColor } from "../domain/colors"
import { Solid3dEntity } from "../domain/entityTypes"
import { solidViewEntities } from "../domain/solids"
import { facesAlong } from "../geometry/hiddenLines"
import { brepBox } from "../geometry/solids"
import {
  createLayer,
  DEFAULT_LAYER_COLOR,
  LayerId,
  LayerNameRefusal,
} from "../domain/layers"
import { LINETYPE_BYLAYER, LinetypeId } from "../domain/linetypes"
import { DimStyle, DimStyleId } from "../domain/dimStyles"
import { TextStyle, TextStyleId } from "../domain/textStyles"
import { LINEWEIGHT_BYLAYER, Lineweight } from "../domain/lineweights"
import {
  Ucs,
  isWorldUcs,
  ucsFromAxes,
  ucsPointToWorld,
  worldPointToUcs,
} from "../domain/ucs"
import { FaceAxes, faceAxesAt } from "../domain/solidFaceUcs"
import { subobjectEdgeEntities } from "../domain/solidSubobjects"
import { facesUnder, visibleSolids } from "./facePick"
import { glow } from "./tools/ghostLook"
import {
  DraftingModes,
  formatAngle,
  formatLength,
  LENGTH_PRECISIONS,
  LengthUnit,
  parseAngleDegrees,
  parseNumber,
  unitSuffix,
  ViewCubeSetting,
  withoutTrailingZeros,
  VisualStyle,
} from "../domain/units"
import {
  BLOCK_INSERT_OPTIONS,
  type BlockInsertCheck,
  type BlockInsertField,
  type BlockInsertOptions,
  type BlocksView,
  blockInsertUi,
  paletteInsert,
  typedBlockInsertValue,
} from "./blockInsertOptions"
import {
  DrawingFileError,
  ParsedDrawing,
  parseDrawingFile,
} from "../serialization/drawingFile"
import { DxfReadError } from "../serialization/dxf/dxfFormat"
import { isBlankDrawing } from "../serialization/drawingSummary"
import { Scene, ScenePrimitive } from "../scene/types"
import {
  EXTENTS_MARGIN_PX,
  Viewport,
  type ViewState,
  entitiesViewBounds,
  sameCamera,
} from "./Viewport"
import { UcsFrame } from "./ucsFrame"
import { planDistanceToEntity, screenDistanceToEntity } from "./viewPick"
import { orbitTarget, orbitView } from "./orbit"
import { Selection } from "./Selection"
import { SnapMode, SnapModeType } from "./SnapMode"
import { SelectionCycling } from "./SelectionCycling"
import { SnapEngine } from "./snapping/SnapEngine"
import { ConstructionGeometry, SnapResult, SnapType } from "./snapping/types"
import { ParallelReferenceEngine } from "./snapping/ParallelReference"
import {
  OSMODE_BITS,
  OSMODE_SUSPENDED,
  OSNAP_MENU_ANSWERS,
  OSNAP_MODES,
  OSNAP_MODE_IDS,
  osnapGlobalWord,
} from "./snapping/osnapModes"
import { ConstraintManager } from "./constraints/ConstraintManager"
import { ConstraintType } from "./constraints/types"
import { ObjectSnapTrackingEngine } from "./tracking/ObjectSnapTrackingEngine"
import { TrackingGuide, TrackingResult } from "./tracking/types"
import {
  DynamicField,
  DynamicInputController,
  DynamicInputSession,
  DynamicInputState,
  isContentField,
} from "./input/DynamicInput"
import {
  isCoordinateExpression,
  isPlanarCoordinate,
  parseCoordinate,
} from "./input/coordinateInput"
import {
  CLIPROMPTLINES,
  CommandDefinition,
  CommandInfo,
  CommandLineController,
  TOOL_COMMANDS,
  matchCommands,
  shortestName,
  temporaryPromptLines,
} from "./CommandLine"
import { matchKeywords, resolveKeyword } from "../i18n/keywords"
import type { EngineLocale, PromptId } from "../locales/types"
import {
  EngineText,
  type AnswerForm,
  type PromptSegment,
  engineText,
  promptString,
} from "./EngineText"
import { Command, CommandHistory, Step } from "./commands/Command"
import type { UndoHistory } from "./tools/Tool"
import {
  SessionSettingCommand,
  SetAttributeDisplayCommand,
  UpdateSettingsCommand,
} from "./commands/settingsCommands"
import { UCS_ANSWERS, type RibbonButton } from "./ribbonButtons"
import { ViewChangeCommand } from "./commands/viewCommands"
import {
  AddLayerCommand,
  RemoveLayerCommand,
  SetCurrentLayerCommand,
} from "./commands/layerCommands"
import { AddDimStyleCommand } from "./commands/dimStyleCommands"
import { AddTextStyleCommand } from "./commands/textStyleCommands"
import { NewDrawingCommand } from "./commands/entityCommands"
import {
  type ContextualTabSource,
  type HeldVariables,
  type Inquiry,
  MACRO_PAUSE,
  PointerInput,
  Tool,
  ToolContext,
} from "./tools/Tool"
import { MeasureTool } from "./tools/MeasureTool"
import { HatchEditTool } from "./tools/HatchEditTool"
import { InsertTool } from "./tools/InsertTool"
import { PolylineEditTool } from "./tools/PolylineEditTool"
import { SplineEditTool, splineConversion } from "./tools/SplineEditTool"
import { TextEditTool } from "./tools/TextEditTool"
import { AttEditTool } from "./tools/AttEditTool"
import { PasteTool } from "./tools/PasteTool"
import { SystemVariableTool } from "./tools/SystemVariableTool"
import { UnitsTool } from "./tools/UnitsTool"
import { PointStyleTool } from "./tools/PointStyleTool"
import { LoftTool } from "./tools/LoftTool"
import { StyleDialogTool } from "./tools/StyleDialogTool"
import { SaveAsTool } from "./tools/SaveAsTool"
import { formatVariable, systemVariableNamed } from "./systemVariables"
import { directionFromUcsHeading, headingInUcs } from "./tools/ucsHeading"
import { pointAtDistance } from "./tools/directDistance"
import { ViewPreset, currentViewPreset } from "./tools/viewPresets"
import { ZOOM_ANSWERS, type ZoomOption } from "./tools/zoomMenu"
import { DRAG_THRESHOLD_PX } from "./input/dragThreshold"
import { currentName } from "./tools/UcsTool"
import {
  CompassLetter,
  leavesCubeClick,
  ViewCubePart,
  ViewCubeRoll,
  ViewCubeSide,
  ViewCubeTarget,
  ViewCubeUi,
} from "./viewCube"
import {
  CubeContext,
  CubeDrag,
  goHome,
  homeFromView,
  moveCubeDrag,
  pickCompass,
  pickPart,
  rollCube,
  startCubeDrag,
  turnToAdjacent,
  viewCubeUi,
} from "./runtimeViewCube"
import { PointResolver } from "./PointResolver"
import { shareStructure } from "./shareStructure"
import { AutosaveService } from "./Autosave"
import {
  buildScene,
  CURSOR_TOOLTIP_ROW,
  PICK_BOX_PX,
  PolarGuideInput,
  type SceneInput,
} from "./SceneBuilder"
import {
  buildBlockInfos,
  buildDimStyleInfos,
  buildDynamicInputUi,
  buildLayerInfos,
  buildRolloverUi,
  buildSelectionCandidates,
  buildTextStyleInfos,
  CommandOptionUi,
  ContextualEdit,
  ContextualFieldId,
  ContextualFieldUi,
  ContextualTab,
  ContextualTabId,
  DxfSaveSettings,
  DynamicInputUi,
  EngineState,
  SaveAsChoice,
  LoftSettings,
  SaveAsDialog,
  ObjectType,
  RolloverUi,
  PaletteId,
  SelectionScope,
  ShortcutMenuAction,
  ShortcutMenuEntry,
  ShortcutMenuMode,
  StyleDialog,
  hasStyleOf,
  styleControlId,
} from "./EngineState"
import {
  buildShortcutMenu,
  rightClickResponse,
  SHORTCUT_MENU_COMMANDS,
} from "./runtimeShortcutMenu"
import {
  Clipboard,
  DrawingStore,
  EngineHost,
  FileKind,
  FileTransport,
  OpenedFile,
} from "./ports"
import { LayerPatch, nextLayerName, updateLayer } from "./runtimeLayers"
import { buildBlockPreview, purgeBlocks } from "./runtimeBlocks"
import { buildHatchSwatch } from "./drawingPreview"
import {
  CommandPrompt,
  commandPrompt,
  inDeclaredOrder,
  keywordChoicePrompt,
  offerOptions,
  optionKeywords,
  continuesLine,
  askedPrompt,
  registerCommands,
  toolCommand,
} from "./runtimeCommands"
import { defaultTools } from "./runtimeTools"
import {
  measuredField,
  measuredValue,
  measureOverlay,
  questionInstead,
  secondPointQuestion,
} from "./runtimeMeasure"
import { promptRefusal, questionInput, takesPoint2d } from "./promptRefusal"
import {
  type FilterAxis,
  type PointFilter,
  type PointFilterName,
  filterAxesNamed,
  filterPrompt,
  filteredPoint,
  missingAxes,
  takePoint,
  takeValue,
  withFilter,
} from "./pointFilter"
import { fragmentInUcs } from "./clipboard"
import {
  applyDrawingFile,
  autosaveText,
  copyToClipboard,
  DEFAULT_DXF_SETTINGS,
  DxfWriter,
  documentSnapshot,
  dxfErrorLines,
  dxfReportLines,
  dxfSaveLines,
  dxfSaveOptions,
  dxfWriteOptions,
  type DxfWriteOptions,
  loadDxfWriter,
  readClipboardFragment,
  saveFileName,
  readOpenedFile,
  withXrefLabels,
  selectAll,
  serializeDrawing,
  suggestedFileName,
  type WrittenDxf,
} from "./runtimeFiles"
import {
  buildPropertiesUi,
  commonSelectionColor,
  commonSelectionLayer,
  commonSelectionLinetype,
  commonSelectionLineweight,
  filterByType,
  setCurrentProperties,
  setSelectionColor,
  setSelectionLayer,
  setSelectionLinetype,
  setSelectionLineweight,
  setSelectionProperty,
} from "./runtimeProperties"
import {
  editSelectionTab,
  editHatchScale,
  hatchEditorAnswers,
  selectionContextualTab,
} from "./runtimeSelectionTabs"
import {
  newDimStyle,
  newTextStyle,
  removeDimStyle,
  removeTextStyle,
  setCurrentDimStyle,
  setCurrentTextStyle,
  setSelectionDimStyle,
  setSelectionTextStyle,
  updateDimStyle,
  updateTextStyle,
} from "./runtimeStyles"

export interface PointerEventData {
  readonly screen: Vec2
  readonly button: number
  readonly shiftKey: boolean
  readonly ctrlKey: boolean
  readonly altKey: boolean
}

export interface WheelEventData {
  readonly screen: Vec2
  /** How far the wheel turned, in pixels: a notch is 100 (see {@link WHEEL_NOTCH_FACTOR}). */
  readonly deltaY: number
}

export interface KeyEventData {
  readonly key: string
  readonly shiftKey: boolean
  readonly ctrlKey: boolean
  readonly altKey: boolean
}

export interface CadRuntimeOptions {
  /**
   * The language the engine speaks; English, built in, when left out. Passed
   * explicitly rather than read from anywhere global, so one process can run
   * engines in several languages side by side (the landing's build does).
   */
  readonly locale?: EngineLocale
  /**
   * The palettes open at the start: what the host remembers was open, as
   * AutoCAD reopens the palettes it closed with. A host lays them out before
   * the engine exists, so the engine adopts its answer. None when left out,
   * as "Drafting & Annotation" opens none (acad.cuix, `Display="no"`).
   */
  readonly palettes?: readonly PaletteId[]
}

/**
 * Wheel events closer together than this belong to the same zoom gesture:
 * notches 940 ms apart are one ZOOM Previous step and one undo step, 1000 ms
 * apart two (desktop view/d01, VIEW-D61).
 */
const WHEEL_BURST_MS = 1000

/**
 * What a notch of the wheel zooms, per {@link WHEEL_NOTCH_PX} of `deltaY`:
 * AutoCAD's VIEWSIZE goes 120 → 75.102 in and → 191.944 out at ZOOMFACTOR's
 * 60 (desktop view/d01). WHY by the pixel: a trackpad's many small events
 * then zoom in proportion (VIEW-D60).
 */
const WHEEL_NOTCH_FACTOR = 1.5978

/** A notch of the wheel in a Windows browser's `deltaY`. */
const WHEEL_NOTCH_PX = 100

/**
 * How far from the cursor a pick finds an object (screen px): the pick box
 * drawn. WHY no further: of what it finds a pick takes the newest, however
 * near the others lie (probes trim/p400–p403), so an object beyond the box
 * would be taken over the one under it. WHY not the snap aperture: AutoCAD's
 * pick box is PICKBOX, its own variable, and APERTURE (10) grew past it.
 */
const PICK_TOLERANCE_PX = PICK_BOX_PX

/**
 * Two clicks of the wheel button closer than this are a double-click. WHY a
 * time of our own: a browser fires `dblclick` for the primary button only and
 * does not tell the system's double-click time, so Windows' default stands in.
 */
const DOUBLE_CLICK_MS = 500

/**
 * The commands that keep what the last U or REDO did for the next REDO, and
 * what the undos took back for MREDO.
 */
const UNDO_COMMANDS = new Set(["U", "UNDO", "REDO", "MREDO"])

/** Keys pressed on their way to a combination, which shut no list. */
const MODIFIER_KEYS = new Set(["Shift", "Control", "Alt", "Meta", "AltGraph"])

/** A key pressed with no modifier, as the shortcut menu presses Enter and Esc. */
const plainKey = (key: string): KeyEventData => ({
  key,
  shiftKey: false,
  ctrlKey: false,
  altKey: false,
})

/** What a tool's context gives in the UCS plane's frame or in the WCS. */
type FramedPart =
  | "document"
  | "ucs"
  | "elevation"
  | "lastPoint"
  | "setLastPoint"
  | "pointAtDistance"
  | "viewport"
  | "solidSight"
  | "execute"
  | "pick"
  | "copyToClipboard"

/**
 * The application core of the CAD system — the imperative shell around the
 * functional pieces (geometry kernel, scene builder, commands). It contains no
 * references to React, the DOM, Canvas or localStorage — those live behind the
 * {@link EngineHost} and {@link DrawingStore} ports.
 */
export class CadRuntime extends Observable {
  readonly document: CadDocument = new CadDocument()
  readonly viewport: Viewport = new Viewport()
  readonly selection: Selection = new Selection()
  readonly snapping: SnapEngine = new SnapEngine()
  readonly snapMode: SnapMode = new SnapMode()
  readonly cycling: SelectionCycling = new SelectionCycling()
  readonly constraints: ConstraintManager = new ConstraintManager(this.viewport)
  readonly tracking: ObjectSnapTrackingEngine = new ObjectSnapTrackingEngine()
  readonly parallelRefs: ParallelReferenceEngine = new ParallelReferenceEngine()
  readonly dynamicInput: DynamicInputController = new DynamicInputController()
  readonly commandLine: CommandLineController = new CommandLineController()
  readonly history: CommandHistory = new CommandHistory(this.document)

  private readonly host: EngineHost
  private readonly resolver: PointResolver
  private readonly autosave: AutosaveService
  /** What a tool working in the UCS plane's frame sees; see {@link toolContext}. */
  private readonly frameContext: ToolContext
  /** What a tool working in the WCS sees. */
  private readonly worldContext: ToolContext
  private frameCache: UcsFrame | null = null
  /** UCSDETECT, a registry variable: here it lasts the session. */
  private ucsDetect = 1
  /**
   * The dynamic UCS the work plane lies in, on a solid's planar face: over
   * it at a drawing command's first point, `held` from that point to the
   * command's end ({@link detectFace}). `at` is the cursor's point on the
   * face, where the icon shows it until then.
   */
  private dynamicUcs: {
    readonly id: EntityId
    readonly face: number
    readonly axes: FaceAxes
    readonly ucs: Ucs
    readonly at: Vec3
    readonly held: boolean
  } | null = null
  /** Whether the running command has been given a point: the dynamic UCS is acquired only before. */
  private firstPointTaken = false

  private readonly tools = new Map<string, Tool>()
  private activeTool: Tool

  /** Every command by its global name, in registration order. */
  private readonly commands = new Map<string, CommandDefinition>()
  /** The commands as the command language lists them (drives autocomplete). */
  private commandInfos: CommandInfo[] = []

  private language: EngineText

  private currentSnap: SnapResult | null = null
  /** The marker a Tangent or Perpendicular finding nothing shows (`Tool.snapMarker`). */
  private snapMarker: { snap: SnapResult; deferred: boolean } | null = null
  private lastTracking: TrackingResult | null = null
  /** The tracking guides and Extensions the cursor was last on, for a snap found on them. */
  private pathGuides: readonly TrackingGuide[] = []
  private cursorWorld: Vec3 | null = null

  // Whether Shift is held, as the last pointer event or Shift key said. AutoCAD
  // uses Shift as a temporary Ortho override while specifying a point, and as
  // Remove while selecting; this feeds the resolver and the minus badge.
  private pointerShift = false
  /** Set while the box hands an unanswered Enter on to the drawing. */
  private enterFromBox = false
  /** A command-line answer is being committed through the box. */
  private answeringCommandLine = false
  /** Where the running command's lines start, its echo included. */
  private commandStart = 0
  /** The echo's place while `runCommand` starts the command it wrote. */
  private echoMark: number | null = null
  /** The command `runCommand` is starting, which names the tool it starts. */
  private starting: string | null = null
  /** Its name as echoed (`LINE` for `L`), which U and REDO say. */
  private startingName: string | null = null
  /**
   * A command whose tool starts once the host answers (PASTECLIP's read), as
   * it was asked; anything started, or Escape, meanwhile drops it
   * (CLIPBOARD-D9).
   */
  private waiting: WaitingStart | null = null
  /**
   * What the last U, UNDO or REDO did, which the next one answers by: how
   * many steps an undo took back, which REDO does again (AutoCAD's REDO
   * follows only the undo just before it); null after any other command.
   */
  private undoing:
    | { readonly undid: number; readonly bottom: boolean }
    | "bottom"
    | "redid"
    | null = null
  /**
   * The view as the running command found it, from when a tool that changes
   * it started (in it or transparently): what U puts back. Null otherwise.
   */
  private viewBefore: ViewState | null = null
  /**
   * Whether the history still holds what AutoCAD's own start puts beneath the
   * first command, which U takes back last, saying only `Everything has been
   * undone`. Once UNDO Control None or One drops it, taking back the last
   * command says so itself (acc/h2, h3).
   */
  private startSteps = true
  /** Whether the running tool is a ZOOM or PAN typed, which UNDO Combine joins. */
  private typedZoom = false
  /**
   * Whether the last step is a typed ZOOM's or PAN's or a wheel's, which the
   * next one joins.
   */
  private zoomCombines = false
  /** Set while the navigation bar starts its command. */
  private navigating = false
  /**
   * The command the running tool was started as, which heads its prompt:
   * `-LINETYPE`, not the tool's LINETYPE. Null for a tool started otherwise.
   */
  private startedAs: string | null = null
  /**
   * While a command typed by its whole name starts: a preselection's count
   * goes on a line of its own, not on the echo's.
   */
  private countOnOwnLine = false
  /** Set while an answer runs, so the prompt it answers is written once. */
  private answeringPrompt = false
  /**
   * An object snap given at the prompt (`_endp of`), written before the
   * answer it qualifies, on the same line.
   */
  private answerPrefix: string | null = null
  /**
   * The log's mark just after a prompt line a pick left bare, or a tool wrote
   * itself, while nothing has been written since: what the pick found goes on
   * that line, and a prompt AutoCAD asks without a new line follows it there.
   */
  private openLine: number | null = null
  /** How what is found is written on {@link openLine}: its prompt's answer form. */
  private openLineForm: AnswerForm = "spaced"
  /** Whether {@link openLine} is a ribbon macro's answer, which the next prompt continues. */
  private macroOpen = false
  /** The tool a `*` macro started, started again as it ends ({@link Tool.repeatsFromButton}). */
  private repeating: string | null = null
  /**
   * AutoCAD's DWGNAME: the file opened, or the one SAVEAS or DXFOUT last
   * wrote the whole drawing to; null for a new one. Save Drawing As offers
   * it (desktop point/d01: `plano-prueba.dwg` after opening
   * plano-prueba.dxf, DXFOUT `plano-prueba.dxf`).
   */
  private drawingName: string | null = null
  /**
   * The new drawings of this session, the one it started with first, which
   * number a new drawing's name as AutoCAD numbers them (`Drawing2.dwg`
   * after NEW).
   */
  private newDrawings = 1
  /** Undo ▾'s and Redo ▾'s rows, as of a revision of the history and a language. */
  private stepLists: {
    readonly revision: number
    readonly text: EngineText
    readonly undo: readonly string[]
    readonly redo: readonly string[]
  } | null = null
  /**
   * The answers a ribbon macro has still to type ({@link RibbonMacro}), and
   * the question a pause waits at until the user's answer moves it on.
   */
  private macro: {
    readonly tool: Tool
    readonly answers: readonly string[]
    readonly pausedAt?: PromptId | null
  } | null = null
  /** The log's mark after the prompt line a tool wrote while answering. */
  private reportedPrompt: number | null = null
  /** What the pick being answered found, for its prompt's line. */
  private pickFound: string[] | null = null
  /** `Select objects:`' Previous set, the last one a command was given. */
  private previousSet: readonly EntityId[] = []
  /** The cursor the running tool last asked for. */
  private toolCursor: string | null = null
  /**
   * The commands a transparent one (`'ZOOM`) interrupted, kept as they stood
   * to resume once it ends: a second where a variable nests (WORKSPACE-D6).
   */
  private readonly suspendedStack: SuspendedCommand[] = []

  /** The command the running transparent one interrupted, or null. */
  private get suspended(): SuspendedCommand | null {
    return this.suspendedStack.at(-1) ?? null
  }
  /**
   * A transparent command changed what AutoCAD regenerates for (`Regen
   * queued.`): `Regenerating model.` once the command it interrupted ends.
   */
  private regenQueued = false
  /** The history's depth when the regeneration was queued: see {@link undoTo}. */
  private regenQueuedAt = 0
  /** LASTPOINT, in the WCS: see {@link keepLastPoint}. */
  private lastPoint: Vec3 = vec3(0, 0, 0)
  /** The point a pick or FROM gave the answer running, in the WCS. */
  private pointGiven: Vec3 | null = null
  /** The coordinate typed for the answer running, in the WCS. */
  private pointTyped: Vec3 | null = null
  /** The tool put LASTPOINT where the answer running leaves it. */
  private lastPointSet = false
  /** CLIPROMPTLINES, program-wide: NEW and OPEN leave it. */
  private cliPromptLines = CLIPROMPTLINES
  /** OSMODE's bits for Node and Geometric Center, kept without a snap. */
  private osmodeUnmodelled = 0
  /** OSNAPZ, program-wide: OPEN and NEW leave it (probe osnapz/o02). */
  private osnapZ = 0
  /** The system variables kept outside the drawing's settings, by name. */
  private readonly heldVariables: HeldVariables

  // Magnetic crosshair: where to draw it (screen), positioned on the resolved
  // point so it clings to geometry. `null` means the pointer is off-canvas.
  private crosshairScreen: Vec2 | null = null

  // Last place the pointer was seen (screen), or null while it is off-canvas.
  // Lets a command started from the keyboard or a toolbar button pick up the
  // cursor's position without waiting for the next mouse move.
  private lastPointerScreen: Vec2 | null = null
  // Where the cursor last was on the drawing, kept off it: the heading a
  // number typed for a point is measured towards, as AutoCAD keeps it while
  // the mouse is over the command line.
  private heldCursorScreen: Vec2 | null = null
  // The pointer left the drawing with its cursor frozen (`pointerLeave`)
  // until it moves over it again. `updateSnap` still runs at the frozen
  // cursor on a refresh, so whatever there counts as the user resting (the
  // tracking and Parallel dwells, the rollover) must check this.
  private pointerFrozen = false

  /** While the aids are being set from the drawing, which they then already match. */
  private applyingDraftingModes = false
  /** Whether this host shows the UCS icon at all; UCSICON decides where. */
  private ucsIconShown = true
  // The style dialog STYLE or DIMSTYLE shows while it runs.
  private styleDialog: StyleDialog | null = null
  // Which palettes are open, each apart.
  private palettesOpen: Record<PaletteId, boolean>
  // The Blocks palette's Options: the program's, kept through NEW and OPEN.
  private blockInsert: BlockInsertOptions = BLOCK_INSERT_OPTIONS
  private blocksView: BlocksView = "large"
  // The Properties palette's object type filter; null is All.
  private propertiesFilter: ObjectType | null = null
  // The Properties palette's current vertex of a polyline (its Vertex row).
  private paletteVertex = 0
  // Whether the Drawing Units dialog (UNITS) is showing.
  private unitsDialog = false
  private pointStyleDialog = false
  // The Save Drawing As dialog of SAVEAS, SAVE and DXFOUT, null while closed.
  private saveAsDialog: SaveAsDialog | null = null
  // DXF Options, kept for the session as AutoCAD keeps them (x015, x020).
  private dxfSettings: DxfSaveSettings = DEFAULT_DXF_SETTINGS
  // The DXF writer, loaded as the dialog opens (a page that never saves one
  // never downloads it), and the DXF a Save waits to write after its set.
  private dxfWriter: DxfWriter | null = null
  private pendingDxf: { readonly choice: SaveAsChoice } | null = null
  // The Properties palette's task dialog for locked objects left out of an
  // edit, with how many: null while it is not showing.
  private lockedObjectsDialog: { readonly removed: number } | null = null
  // Whether MTEXT's editor asks `Do you want to save your text changes?`.
  private unsavedTextDialog = false
  // The style Text Editor's gallery picked while the editor held text, until
  // `Multiline Text - Text Style Change` is answered: null while it is not
  // showing.
  private textStyleChange: TextStyleId | null = null
  // Whether the command prompt is shown. Hiding it is purely visual: typing
  // still feeds the prompt, which reappears while there is text to show.
  private commandLineVisible = true
  // Whether the command history is expanded above the prompt (F2).
  private commandHistoryOpen = false
  // Clean Screen (CLEANSCREENSTATE, not saved), and the palettes opened
  // while it is on, which show again.
  private cleanScreen = false
  private cleanScreenPalettes: readonly PaletteId[] = []
  // The ribbon (RIBBONSTATE, not saved), the tab in front and the member each
  // drop-down shows, all the session's; whether it was open when Clean Screen
  // came on, which CLEANSCREENOFF puts back; and, while Clean Screen's step
  // runs or is replayed, whether the ribbon was open before it moved it (null
  // when it has not), for the ribbon's own step after it.
  private ribbonOpen = true
  private ribbonTab = "home"
  private ribbonMembers: Readonly<Record<string, string>> = {}
  private ribbonBeforeCleanScreen = true
  private ribbonMovedFrom: boolean | null = null
  // The contextual tab last shown, and the tab in front before it opened,
  // which comes back as it closes unless another was picked meanwhile.
  private ribbonContextual: ContextualTabId | null = null
  private ribbonTabBeforeContextual = "home"
  // Whether a menu macro runs (`menuGroup`), whose group holds the steps of
  // the commands it runs.
  private inMenuGroup = false

  private disposed = false
  private initializedView = false
  private pendingFit = false

  private panning = false
  private panFrom: Vec2 | null = null
  private lastPanScreen: Vec2 | null = null
  /** Whether this drag of the wheel button has taken its ZOOM Previous step. */
  private panPushed = false
  /** The view as the wheel button's press found it, which its step takes back. */
  private panBefore: ViewState | null = null
  /** The last click of the wheel button, which a second one makes a double. */
  private lastWheelButtonClick: { at: Vec2; time: number } | null = null
  /** A transparent orbit under way (Shift + the wheel button held). */
  private orbiting: {
    readonly last: Vec2
    readonly target: Vec3
    readonly before: ViewState
    /** The view's direction when it started: what solids' hidden lines follow till the release (`SceneInput.solidSight`). */
    readonly sight: Vec3
  } | null = null
  /** A drag on the ViewCube or its compass ring under way, the view it started from and its direction then. */
  private cubeDrag: { drag: CubeDrag; before: ViewState; sight: Vec3 } | null =
    null
  /** A press on the ViewCube not yet released, and where it last was. */
  private cubePress: { target: ViewCubeTarget; at: Vec2; last: Vec2 } | null =
    null
  /** The ViewCube as last projected, kept until the camera's axes or the UCS change. */
  private viewCubeCache: {
    readonly direction: Vec3
    readonly right: Vec3
    readonly settings: ViewCubeSetting
    readonly ucs: Ucs
    readonly ui: ViewCubeUi
  } | null = null
  /**
   * When the last wheel event arrived, to group a scroll burst as one view,
   * and the history as its step left it, which the next notch widens; null
   * when that notch made no step of its own.
   */
  private wheelBurst: { at: number; revision: number | null } | null = null

  // Where to pop the object-snap override menu (screen coords), or null when it
  // is closed. Opened with Shift+right-click during a point prompt.
  private snapOverrideMenu: Vec2 | null = null

  // The right button's press, answered on its release (see pointerUp), and the
  // shortcut menu that answer opened.
  private rightPress: Vec2 | null = null
  private shortcutMenu: { mode: ShortcutMenuMode; at: Vec2 } | null = null
  /** The dynamic prompt's option list: see {@link dynamicOptionKey}. */
  private optionList: { marked: string | null } | null = null

  // The click deferred while the Selection list box asks which of the
  // overlapping objects was meant; replayed once one is chosen.
  private cyclingList: PointerEventData | null = null
  /** The object the rollover tooltip describes, and where it came up. */
  private rollover: { readonly id: EntityId; readonly at: Vec2 } | null = null
  // A press held back because it may become that click (see pointerUp).
  private cyclingPress: PointerEventData | null = null

  // AutoCAD's FROM modifier (startFrom): asking its base point, then the
  // offset from `fromBase`, in the frame. The tool's own dynamic input is
  // parked while FROM asks and restored after.
  private fromPending = false
  private fromBase: Vec3 | null = null
  private fromParkedSession: DynamicInputSession | null = null
  /**
   * AutoCAD's point filters (`.X`, `.XY`…: pointFilterTyped), building a point
   * for `tool`'s question, its box in the place of the one `parked`.
   * `insideFrom`: typed at FROM's prompts, its point answers FROM; else FROM
   * typed at `(need …)` answers it (probes filters/f30, f55). `echo`: the
   * prompt it was typed at, which the point its `of` takes is written after.
   */
  private pointFilter: {
    readonly tool: Tool
    filter: PointFilter
    readonly insideFrom: boolean
    readonly parked: DynamicInputSession | null
    readonly echo: PromptSegment[] | null
  } | null = null
  /**
   * The first of the two points a distance or an angle is measured by, at a
   * question whose tool takes no point itself (FILLET's radius), in the
   * tool's coordinates: AutoCAD's input then asks ` Specify second point:`.
   * Only while that tool asks that question in that box; kept across a
   * transparent command. `first` null: an angle's two points started over.
   */
  private measuring: Measuring | null = null
  /**
   * The keywords AutoCAD asks to choose from (`CEnter or CLose?`) after an
   * answer that starts them all. Only while that tool asks that question.
   */
  private clarifying: {
    readonly tool: Tool
    readonly prompt: PromptId | null
    readonly ids: readonly string[]
    /** Asked after a global answer (`_S`), which it names in global words. */
    readonly global: boolean
  } | null = null

  private stateSnapshot: EngineState

  // Held as a field so a double-click can hand it the object directly.
  private readonly textEdit = new TextEditTool()
  // SPLINEDIT and PEDIT, held as fields for the double-click, share one
  // conversion precision for the session (splinedit/p152, PEDIT-D40).
  private readonly conversion = splineConversion()
  private readonly pedit = new PolylineEditTool(this.conversion)
  private readonly splineEdit = new SplineEditTool(this.conversion)
  // Held as a field so a double-click can hand it the block reference.
  private readonly attEdit = new AttEditTool()
  // Held as a field so the Blocks palette can name the block for it.
  private readonly insert = new InsertTool()
  // Held as a field so the runtime can hand it the fragment it read.
  private readonly paste = new PasteTool()
  // SETVAR's, held as a field so a variable typed by its name runs with its
  // memory (`typedByName`).
  private readonly setvar = new SystemVariableTool()

  private readonly files: FileTransport | null
  private readonly clipboard: Clipboard | null
  /**
   * What this session last copied. The browser clipboard may well refuse to be
   * read — not every engine exposes reading to a page, and the ones that do ask
   * the user — so copy-and-paste has to keep working from memory when the host
   * says no.
   */
  private clipboardFallback: string | null = null
  /**
   * The objects the drawing held as it was opened, which a session's "last
   * made" never names (`ToolContext.madeThisSession`). WHY ids, not a log of
   * what was made: undoing an erase of one brings back the opened object.
   */
  private openedIds: ReadonlySet<EntityId> = new Set()

  constructor(
    host: EngineHost,
    store: DrawingStore | null = null,
    files: FileTransport | null = null,
    clipboard: Clipboard | null = null,
    options: CadRuntimeOptions = {}
  ) {
    super()
    this.language = engineText(options.locale)
    this.palettesOpen = {
      properties: options.palettes?.includes("properties") ?? false,
      layers: options.palettes?.includes("layers") ?? false,
      blocks: options.palettes?.includes("blocks") ?? false,
    }
    this.host = host
    this.files = files
    this.clipboard = clipboard
    this.resolver = new PointResolver(
      () => this.frame.viewport,
      this.snapping,
      this.constraints,
      this.tracking,
      this.snapMode,
      () => this.frame.ucs,
      () => this.extensionGuides(),
      () => (this.osnapZ === 1 ? this.workPlaneZ() : null),
      () => this.activeTool.ignoresOrtho?.() === true
    )
    this.autosave = new AutosaveService(store, () =>
      autosaveText(this.document)
    )

    // The single surface tools may touch: read-only document + command bus.
    const doc = this.document
    const frame = () => this.frame
    // While an orbit is dragged, the direction it started from, carried into
    // the frame as a direction (SceneInput.solidSight).
    const worldSight = (): Vec3 =>
      this.orbiting?.sight ?? this.cubeDrag?.sight ?? this.viewport.direction
    const sightInFrame = (): Vec3 => {
      const sight = this.orbiting?.sight ?? this.cubeDrag?.sight
      if (!sight) return this.frame.viewport.direction
      return sub3(
        this.frame.pointToFrame(sight),
        this.frame.pointToFrame({ x: 0, y: 0, z: 0 })
      )
    }
    const lastPoint = () => this.lastPoint
    const shared: Omit<ToolContext, FramedPart> = {
      selection: this.selection,
      dynamicInput: this.dynamicInput,
      blocks: this.document.blockLookup(),
      undo: () => this.undoInCommand(),
      historyDepth: () => this.history.depth,
      undoTo: (depth) => this.undoTo(depth),
      undoHistory: this.undoHistory,
      pickTolerance: () =>
        this.viewport.screenToWorldDistance(PICK_TOLERANCE_PX),
      requestRender: () => this.host.requestRender(),
      setCursor: (cursor) => {
        this.toolCursor = cursor
        this.host.setCursor(cursor)
      },
      report: (text, kind = "info") => {
        if (kind === "gesture") {
          const bare = this.openLine === this.commandLine.mark()
          this.openLine = null
          if (
            !bare ||
            !this.commandLine.amendLast(
              ["prompt"],
              this.commandStart,
              () => text,
              "info"
            )
          ) {
            this.commandLine.write("info", text)
          }
          return
        }
        this.commandLine.write(
          kind,
          kind === "prompt" && this.suspended !== null
            ? this.text.transparentPrompt(text)
            : text
        )
        if (kind !== "prompt") return
        this.reportedPrompt = this.commandLine.mark()
        if (!this.answeringPrompt) {
          this.openLine = this.reportedPrompt
          this.openLineForm = "spaced"
        }
      },
      runsTransparently: () => this.suspended !== null,
      regenerate: (how) => {
        if (how === "view") {
          this.regenerateView()
          return
        }
        // WHY not for a view command: its step regenerates on U and REDO only
        // when its line of sight turned, whatever the run said (recordView).
        if (how !== "once" && !this.activeTool.changesView) {
          this.history.markRegenerated()
        }
        if (how === "silently") return
        if (this.suspended === null) {
          this.sayRegenerating()
          return
        }
        this.commandLine.write("info", this.text.message("regenQueued"))
        this.regenQueued = true
        this.regenQueuedAt = this.history.depth
      },
      answer: (text) => this.answerFound(text),
      previousSelection: () => this.previousSet,
      rememberSelection: (ids) => {
        this.previousSet = [...ids]
      },
      madeThisSession: (id) => !this.openedIds.has(id),
      writeFile: (text, extension) => {
        const name = suggestedFileName(
          (date) => this.text.fileName(date),
          extension
        )
        this.files?.save(text, name)
        return { name, written: this.files !== null }
      },
      setViewCubeVisible: (visible) => this.setViewCubeVisible(visible),
      inquiry: () => this.inquiry(),
      held: (name) => this.heldVariables[name],
      setCurrentTextStyle: (id) => this.setCurrentTextStyle(id),
      snapOverride: () => this.snapping.getOverride(),
      runningSnaps: {
        enabled: () => this.snapping.enabledTypes(),
        set: (types) => {
          for (const type of this.snapping.availableTypes()) {
            this.snapping.setEnabled(type, types.includes(type))
          }
          if (types.length > 0) this.snapping.setActive(true)
        },
      },
      snapMode: {
        spacing: () => this.snapMode.getSpacing(),
        // SNAP's change is the command's, which U takes back, as it takes
        // ORTHO's (rectang/p317).
        set: (on, spacing) => {
          const settings = this.document.getSettings()
          const moved =
            spacing !== undefined &&
            (spacing.x !== settings.snapUnit.x ||
              spacing.y !== settings.snapUnit.y)
          const patch: Partial<DraftingModes> = {
            ...(on !== settings.snapMode ? { snapMode: on } : {}),
            ...(moved ? { snapUnit: { x: spacing.x, y: spacing.y } } : {}),
          }
          if (Object.keys(patch).length > 0) {
            this.history.execute(new UpdateSettingsCommand(patch))
          }
          this.refreshSnapAtCursor()
        },
      },
      text: {
        message: (id, values) => this.text.message(id, values),
        feedback: (id, values) => this.text.feedback(id, values),
        hatchPatternListing: (id) => this.text.hatchPatternListing(id),
        dimVariableListing: (name, value) =>
          this.text.dimVariableListing(name, value),
        dimOverrideLine: (name, value) =>
          this.text.dimOverrideLine(name, value),
        resolveKeyword: (input, ids) =>
          resolveKeyword(
            input,
            this.text.keywords(toolCommand(this.activeTool), ids)
          ),
        keywordList: (ids) =>
          this.text.keywordList(
            ids.map((id) => this.text.keyword(toolCommand(this.activeTool), id))
          ),
        abbreviation: (id) =>
          this.text.abbreviation(toolCommand(this.activeTool), id),
        keyword: (id) => {
          const command = toolCommand(this.activeTool)
          return (
            this.text.keywordLabel(command, id) ??
            this.text.keyword(command, id)
          )
        },
        commandKeyword: (command, id) => this.text.keyword(command, id),
        transparentPrompt: (text) => this.text.transparentPrompt(text),
        commandName: () => this.commandName(),
        prompt: (id, keywords = []) => {
          const command = toolCommand(this.activeTool)
          return promptString(
            this.text.composePrompt(
              this.text.prompt(id),
              keywords.map(
                (keyword) =>
                  this.text.keywordLabel(command, keyword, id) ??
                  this.text.keyword(command, keyword, id)
              ),
              null,
              "spaced",
              this.text.promptTail(id)
            )
          )
        },
      },
      endCommand: () => {
        this.resetTracking()
        const again =
          this.repeating === this.activeTool.id ? this.repeating : null
        this.returnToNeutralTool()
        if (again !== null) this.setActiveTool(again)
      },
    }
    this.frameContext = {
      ...shared,
      get document() {
        return frame().document
      },
      get ucs() {
        return frame().ucs
      },
      get elevation() {
        return doc.getSettings().elevation
      },
      get lastPoint() {
        return frame().pointToFrame(lastPoint())
      },
      setLastPoint: (point) => {
        this.lastPoint = this.frame.pointToWorld(point)
        this.lastPointSet = this.answeringPrompt
      },
      pointAtDistance: (distance) =>
        this.atDistance(this.frame.pointToFrame(this.lastPoint), distance),
      get viewport() {
        return frame().viewport
      },
      get solidSight() {
        return sightInFrame()
      },
      execute: (command, step) =>
        this.executeTool(
          command.mapEntities((entity) => this.frame.entityToWorld(entity)),
          step
        ),
      pick: (world, tolerance) => this.pickEntity(world, tolerance),
      copyToClipboard: (entities, basePoint) =>
        this.copyToClipboard(
          entities.map((entity) => this.frame.entityToWorld(entity)),
          this.frame.pointToWorld(withZ(basePoint, zOf(basePoint)))
        ),
    }
    this.worldContext = {
      ...shared,
      document: this.document,
      get ucs() {
        return doc.getSettings().ucs
      },
      get elevation() {
        return doc.getSettings().elevation
      },
      get lastPoint() {
        return lastPoint()
      },
      setLastPoint: (world) => {
        this.lastPoint = world
        this.lastPointSet = this.answeringPrompt
      },
      pointAtDistance: (distance) =>
        this.frame.pointToWorld(
          this.atDistance(this.frame.pointToFrame(this.lastPoint), distance)
        ),
      viewport: this.viewport,
      get solidSight() {
        return worldSight()
      },
      execute: (command, step) => this.executeTool(command, step),
      pick: (world, tolerance) => {
        const hit = this.pickEntity(
          this.frame.pointToFrame(withZ(world, zOf(world))),
          tolerance
        )
        return hit && this.frame.entityToWorld(hit)
      },
      copyToClipboard: (entities, basePoint) =>
        this.copyToClipboard(entities, basePoint),
    }

    for (const tool of defaultTools(
      this.textEdit,
      this.insert,
      this.paste,
      this.attEdit,
      this.setvar,
      this.pedit,
      this.splineEdit
    )) {
      this.registerTool(tool)
    }
    // PTYPE runs while the Point Style dialog, which the host draws, shows.
    this.registerTool(
      new PointStyleTool((open) => this.setPointStyleDialog(open))
    )
    const held: Partial<HeldVariables> = this.runtimeVariables()
    for (const tool of this.tools.values()) {
      Object.assign(held, tool.heldVariables?.())
    }
    // Every name is someone's: setvar.test.ts reads each.
    this.heldVariables = held as HeldVariables
    this.activeTool = this.tools.get("select")!

    this.registerCommands()
    this.refreshCommandInfos()

    // The running snaps of a fresh AutoCAD: OSMODE 4133, Endpoint + Center +
    // Intersection + Extension. Everything else is turned on deliberately.
    for (const type of [
      SnapType.Midpoint,
      SnapType.Node,
      SnapType.Quadrant,
      SnapType.Insertion,
      SnapType.Perpendicular,
      SnapType.Tangent,
      SnapType.Nearest,
      SnapType.ApparentIntersection,
      SnapType.Parallel,
    ]) {
      this.snapping.setEnabled(type, false)
    }
    // AUTOSNAP 63 turns polar tracking on, at POLARANG's 90.
    this.constraints.setEnabled(ConstraintType.Polar, true)
    // ORTHOMODE, SNAPMODE and SNAPUNIT are the drawing's (rectang/p304): the
    // aids follow a drawing opened, NEW and U, and what an F key, the status
    // bar or Polar turning Ortho off changes is written back.
    this.document.subscribe(() => this.applyDraftingModes())
    const keepDraftingModes = () => {
      if (this.applyingDraftingModes) return
      this.document.setDraftingModes({
        orthoMode: this.constraints.isEnabled(ConstraintType.Ortho),
        snapMode: this.snapMode.isActive(),
        snapUnit: this.snapMode.getSpacing(),
      })
    }
    this.constraints.subscribe(keepDraftingModes)
    this.snapMode.subscribe(keepDraftingModes)

    // Rebuild the UI snapshot and redraw whenever any sub-model changes.
    const onModelChange = () => {
      this.invalidateState()
      this.host.requestRender()
    }
    this.document.subscribe(onModelChange)
    // Acquired tracking points are in the frame of the UCS they were taken in.
    let ucs = this.document.getSettings().ucs
    this.document.subscribe(() => {
      // WHY: a UCS change leaves LASTPOINT, as AutoCAD's console's -VIEW
      // does (probe view/p268); UCS sets it itself, and U and REDO of a UCS
      // run put it where the run says, one that changed no UCS too (probes
      // ucs/p163, p164, p166).
      const said =
        this.history.replaying?.command instanceof UpdateSettingsCommand
          ? this.history.replaying.command.lastPoint
          : undefined
      if (said) {
        this.lastPoint = this.history.replaying?.undone
          ? said.undone
          : said.redone
      }
      const next = this.document.getSettings().ucs
      if (next === ucs) return
      ucs = next
      this.resetTracking()
    })
    // A new selection shows every object again, as the palette's drop-down
    // starts at All.
    this.selection.subscribe(() => {
      this.propertiesFilter = null
      this.paletteVertex = 0
    })
    this.selection.subscribe(onModelChange)
    this.viewport.subscribe(onModelChange)
    this.snapping.subscribe(onModelChange)
    this.snapMode.subscribe(onModelChange)
    this.cycling.subscribe(onModelChange)
    this.constraints.subscribe(onModelChange)
    this.tracking.subscribe(onModelChange)
    this.parallelRefs.subscribe(onModelChange)
    this.dynamicInput.subscribe(onModelChange)
    this.commandLine.subscribe(onModelChange)
    this.history.subscribe(onModelChange)
    this.autosave.subscribe(() => this.invalidateState())

    this.stateSnapshot = this.buildState()

    // Bring back the last session's drawing (transparent, per-device) before
    // the first layout so the view can frame it (`pendingFit`).
    this.restoreFromStore()

    this.activeTool.onActivate?.(this.toolContext)

    // Start auto-saving on every subsequent document change.
    this.document.subscribe(() => this.autosave.schedule())
  }

  /** Returns a stable snapshot; identity only changes when state changes. */
  getState(): EngineState {
    return this.stateSnapshot
  }

  /**
   * The frame the pointer pipeline and the tools work in: the UCS plane's,
   * remade whenever the UCS changes.
   */
  private get frame(): UcsFrame {
    const ucs = this.dynamicUcs?.ucs ?? this.document.getSettings().ucs
    let frame = this.frameCache
    if (!frame || frame.source !== ucs) {
      frame = new UcsFrame(ucs, this.viewport, this.document)
      this.frameCache = frame
    }
    return frame
  }

  /** The context the active tool works in: the UCS plane's frame, or the WCS. */
  private get toolContext(): ToolContext {
    return this.activeTool.inWorld ? this.worldContext : this.frameContext
  }

  /** The language the engine speaks: its catalog, laid over English. */
  get text(): EngineText {
    return this.language
  }

  /**
   * Switches the language. The prompt, the keywords, the palettes and what is
   * drawn on the canvas follow at once; what the command line already shows
   * stays as it was written, as a scrollback does.
   */
  setLocale(locale: EngineLocale): void {
    this.language = engineText(locale)
    this.refreshCommandInfos()
    this.invalidateState()
    this.host.requestRender()
  }

  /** Every command the prompt accepts, in registration order. */
  listCommands(): CommandInfo[] {
    return [...this.commandInfos]
  }

  private refreshCommandInfos(): void {
    this.commandInfos = [...this.commands.values()].map((command) => {
      const [name, ...aliases] = this.text.commandNames(command.id)
      return {
        id: command.id,
        name,
        aliases,
        description:
          command.tool !== undefined
            ? this.text.tool(command.tool)
            : (this.text.description(command.id) ?? ""),
      }
    })
  }

  listTools(): Tool[] {
    return Array.from(this.tools.values())
  }

  registerTool(tool: Tool): void {
    this.tools.set(tool.id, tool)
  }

  /**
   * Starts `id` as a button does. Its command is echoed as AutoCAD's ribbon
   * macro `^C^C_line` echoes it, `Command: _line` (desktop line/d19), a mode
   * of another command's as that command (`_circle`, circle/d01), and it is a
   * command run Enter repeats (probes circle/p159, p191, p192), in a menu
   * group U names `LINE GROUP` (desktop workspace/d02). Its `^C^C` cancels
   * the running command first, `*Cancel*` written after its prompt, its own
   * too: Line pressed while LINE runs starts it anew, the segments drawn kept
   * (desktop 2026-11-27, the Spanish profile: `Precise punto siguiente o
   * [desHacer]: *Cancelado*`, then `Comando: _line`).
   */
  setActiveTool(id: string): void {
    const next = this.tools.get(id)
    if (next === undefined || id === "select") {
      this.switchTool(id)
      return
    }
    const command =
      next.buttonCommand ?? next.ribbonMacro?.()?.command ?? TOOL_COMMANDS[id]
    if (next.transparentMacro && command !== undefined) {
      this.runTransparentMacro(command)
      return
    }
    // WHY not in MTEXT's or TEXTEDIT's editor: its Escape asks about the
    // text (Unsaved Changes) or drops it, where another command started
    // keeps it (`onDeactivate`); what AutoCAD's `^C^C` does there is
    // unverified.
    if (this.activeTool.id !== "select" && !this.inTextEditor()) {
      this.cancelCommand()
    }
    // A command that no longer starts its tool (INSERT opens the Blocks
    // palette, the tool being -INSERT's), or another command of the tool's
    // (EATTEDIT), runs as its button's macro does.
    const definition = command && this.commands.get(command)
    if (
      definition &&
      (definition.tool === undefined || next.buttonCommand !== undefined)
    ) {
      this.menuGroup(null, (step) =>
        this.runCommandAs(`_${command}`, {
          echo: `_${command.toLowerCase()}`,
          step,
        })
      )
      return
    }
    this.repeating = next.repeatsFromButton ? id : null
    this.startEchoed(
      id,
      next.buttonEcho ?? `_${(command ?? id).toLowerCase()}`,
      command,
      true
    )
  }

  /**
   * A button whose macro is `'_id `: inside the running command as if typed
   * so, else the command itself, echoed as the macro is.
   */
  private runTransparentMacro(command: string): void {
    const echo = `'_${command.toLowerCase()}`
    if (
      this.menuGroup(null, (step) => this.runMacro(command, { echo, step }))
    ) {
      this.host.focusSurface()
    }
  }

  /**
   * Runs a chrome macro as AutoCAD's menus run one: a group U names after
   * `label`, or after the command as said when null — `LINE GROUP`, `Erase
   * GROUP`, and `GROUP Properties` when the command made no step of its own
   * (desktop workspace/d02–d05, e01). Whether it ran.
   */
  private menuGroup(
    label: string | null,
    run: (step: (said: string) => string) => boolean
  ): boolean {
    let named = label
    const depth = this.history.depth
    const waiting = this.waiting
    const outer = this.inMenuGroup
    this.inMenuGroup = true
    let ran = false
    try {
      ran = run((said) => {
        named ??= said
        return this.text.message("menuStep", { command: named })
      })
    } finally {
      this.inMenuGroup = outer
    }
    if (ran && named !== null && this.waiting !== waiting && this.waiting) {
      // Its command waits on the host: the group is its tool's step, or
      // this empty one if it starts none.
      this.waiting.emptyStep = this.text.message("emptyMenuStep", {
        command: named,
      })
    } else if (
      ran &&
      named !== null &&
      this.activeTool.id === "select" &&
      this.history.depth === depth
    ) {
      this.history.recordEmpty(
        this.text.message("emptyMenuStep", { command: named })
      )
    }
    return ran
  }

  /**
   * A macro that starts `'_command`: inside the running command as if typed
   * so — whatever its prompt takes, as a macro types no text there — and the
   * command itself at the Command prompt. Whether it started.
   */
  private runMacro(command: string, macro: Macro = {}): boolean {
    const typed = `'_${command}`
    return this.activeTool.id === "select"
      ? this.runCommandAs(typed, macro)
      : this.runTransparently(typed, false, macro.echo)
  }

  /**
   * Starts `id` echoed as a macro runs it (`_line`), and a run of `command`
   * (Enter repeats it, U names it) when given; from a menu (`menu`), in a
   * group U names `LINE GROUP`.
   */
  private startEchoed(
    id: string,
    echo: string,
    command?: string,
    menu = false
  ): void {
    this.echoMark = this.commandLine.mark()
    this.commandLine.write("command", echo)
    if (command !== undefined) {
      const [name] = this.text.commandNames(command)
      this.commandLine.pushHistory(name)
      this.startingName = menu
        ? this.text.message("menuStep", { command: name })
        : name
    }
    try {
      this.switchTool(id)
    } finally {
      this.echoMark = null
      this.startingName = null
    }
  }

  private switchTool(id: string | Tool): void {
    this.optionList = null
    // Text Style Change asks about the editor being left: it goes with it.
    this.textStyleChange = null
    if (this.suspended !== null) {
      // Ending a transparent command resumes the one it interrupted; starting
      // another ends them all.
      if (id === "select") {
        this.resume()
        return
      }
      while (this.suspended !== null) this.restoreSuspended()
    }
    const next = typeof id === "string" ? this.tools.get(id) : id
    if (!next || next === this.activeTool) return
    this.macro = null
    this.activeTool.onDeactivate?.(this.toolContext)
    // WHY: AutoCAD drops the selection as a command ends or is cancelled, so
    // the next one asks `Select objects:` (erase/p249–p251, desktop d10).
    if (
      this.activeTool.id !== "select" &&
      !this.activeTool.keepsSelection?.()
    ) {
      this.selection.clear()
    }
    if (this.regenQueued) {
      this.regenQueued = false
      this.sayRegenerating()
    }
    // A command is one undo step, closed only once its tool has committed
    // what it holds on deactivation, with what it did to the view.
    if (this.activeTool.id !== "select") this.recordView()
    const zoom = this.activeTool.id !== "select" && this.typedZoom
    this.history.endGroup(
      zoom ? { withLast: this.zoomCombines } : undefined,
      this.activeTool.layerSteps === true
    )
    if (this.typedZoom) this.zoomCombines = zoom
    this.history.nameCommand(next.id === "select" ? null : this.startingName)
    this.dynamicUcs = null
    this.firstPointTaken = false
    this.resetTracking()
    // An override left pending ends with its command (probe offset/p294).
    this.snapping.clearOverride()
    this.answerPrefix = null
    // FROM and a point filter end with their command: Escape at their prompts
    // cancels it, as the desktop's does (filters/d05).
    this.pointFilter = null
    this.fromPending = false
    this.fromBase = null
    this.fromParkedSession = null
    this.commandStart = this.echoMark ?? this.commandLine.mark()
    this.activeTool = next
    this.toolCursor = null
    this.startedAs = this.starting
    // A run that changes nothing is a step too (move/p07), a view left where
    // it was included (view/p364–p369), but for the undo commands' own.
    if (next.id !== "select") {
      this.history.beginGroup(
        !UNDO_COMMANDS.has(TOOL_COMMANDS[next.id] ?? next.id)
      )
    }
    // A tool started from a button is its command too.
    if (next.id !== "select" && this.starting === null) {
      this.commandStarts(TOOL_COMMANDS[next.id] ?? next.id)
    }
    this.viewBefore = next.changesView ? this.viewport.saveView() : null
    // Menu-started zooms and pans are never combined (UNDO's help, desktop
    // view/d03, d07).
    this.typedZoom =
      (next.id === "zoom" || next.id === "pan") && !this.navigating
    next.onActivate?.(this.toolContext)
    this.replayRestingPointer()
    this.invalidateState()
    // Give the drawing surface keyboard focus so Escape/shortcuts reach the
    // runtime even when the tool was picked from the toolbar (otherwise focus
    // stays on the button and Escape can't cancel the command or clear any
    // acquired object-snap-tracking references).
    this.host.focusSurface()
    this.host.requestRender()
    if (next.id !== "select") this.startMacro(next)
  }

  /** Types the ribbon macro `tool` runs, if any ({@link RibbonMacro}). */
  private startMacro(tool: Tool): void {
    const macro = tool.ribbonMacro?.()
    // A tool whose own command its button's macro answers (EXTRUDE's `_MO
    // _SO`) asks as typed when that command is typed or repeated: only the
    // chrome runs the macro (sweeps/p400). A mode typed by a name of its own
    // (CIRCLE2P) still runs it.
    const typedAsIs = macro && this.starting === macro.command
    const answers = (!typedAsIs && macro?.answers) || []
    this.macro = answers.length > 0 ? { tool, answers } : null
    this.feedMacro()
  }

  /** Types the macro's answers as its command asks, up to a pause or its end. */
  private feedMacro(): void {
    while (this.macro !== null && this.macro.pausedAt === undefined) {
      const { tool, answers } = this.macro
      const [next, ...rest] = answers
      if (next === undefined || this.activeTool !== tool) {
        this.macro = null
        return
      }
      if (next === MACRO_PAUSE) {
        this.macro = { tool, answers: rest, pausedAt: askedPrompt(tool) }
        return
      }
      this.macro = { tool, answers: rest }
      const before = this.commandLine.mark()
      this.submitText(next)
      // The desktop writes the prompt the answer opens on the answer's line,
      // `…: _2p Specify first end point of circle's diameter:` (desktop
      // circle/d01, d02). Not after a report the answer wrote on a line of
      // its own: SPLINE's `_fit` amends the open line, then `Current
      // settings:` stands alone and its prompt starts a line.
      if (
        this.commandLine.mark() === before + 1 &&
        this.commandLine.getLines().at(-1)?.kind === "prompt"
      ) {
        this.openLine = before + 1
        this.openLineForm = "spaced"
        this.macroOpen = true
      }
    }
  }

  /** After an answer: a macro's pause ends once its question has moved on. */
  private resumeMacro(): void {
    const macro = this.macro
    if (macro === null || macro.pausedAt === undefined) return
    // A transparent command's answers leave the pause waiting for the
    // suspended command's own.
    if (this.suspended !== null) return
    if (this.activeTool !== macro.tool) {
      this.macro = null
      return
    }
    if (askedPrompt(macro.tool) === macro.pausedAt) return
    this.macro = { tool: macro.tool, answers: macro.answers }
    this.feedMacro()
  }

  /**
   * Commands are usually started from the keyboard or a toolbar button, with
   * the mouse standing still. Replay the cursor's last known position through
   * the tool taking over so its prompt box appears and the drawing crosshair
   * takes over right away, instead of the new tool's native cursor sitting on
   * top of a stale crosshair until the mouse moves.
   */
  private replayRestingPointer(): void {
    if (!this.lastPointerScreen) return
    const resting: PointerEventData = {
      screen: this.lastPointerScreen,
      button: 0,
      shiftKey: false,
      ctrlKey: false,
      altKey: false,
    }
    this.updateSnap(resting.screen)
    this.activeTool.onPointerMove?.(this.movingInput(resting), this.toolContext)
    if (this.dynamicInput.isOpen()) {
      this.dynamicInput.setPosition(resting.screen)
    }
  }

  /**
   * Runs `command` transparently: the running command is kept as it stands —
   * its question, its box, its selection set and its undo step — while
   * `command`'s tool asks its own questions, headed `>>`.
   */
  private suspend(command: CommandDefinition, clear: boolean): void {
    const tool = command.makeTool?.() ?? this.registeredTool(command)
    if (!tool) return
    // A transparent command reads in the UCS: a face's under the cursor is
    // the interrupted one's first point's, which none was given yet.
    this.dropDynamicUcs()
    // What was typed was this answer, not the running command's.
    if (clear) this.dynamicInput.clearTexts()
    this.suspendedStack.push({
      tool: this.activeTool,
      startedAs: this.startedAs,
      commandStart: this.commandStart,
      input: this.dynamicInput.save(),
      selection: this.selection.toArray(),
      previousSet: this.previousSet,
      cursor: this.toolCursor,
      lastPoint: this.lastPoint,
      measuring: this.measuring,
      changesView: this.viewBefore !== null,
    })
    // WHY a set of its own: ZOOM Object asks `>>Select objects:` and
    // AutoCAD's MOVE still moves its own set after it.
    this.selection.clear()
    // WHY kept in `suspended`: `Resuming SCALE command.` asks the second of
    // two measuring points again, from the first (probe transforms/p204).
    this.measuring = null
    this.dynamicInput.close()
    this.commandStart = this.commandLine.mark()
    this.activeTool = tool
    this.startedAs = command.id
    // WHY an entry of its own in the running command's group: its Undo
    // takes a view change back with the segment before it (view/p360), and
    // U still takes the whole command back (p358). What the interrupted
    // command did to the view so far goes in first, so each entry undoes to
    // where the one before it left the view.
    if (this.viewBefore !== null) this.recordView()
    this.viewBefore = tool.changesView ? this.viewport.saveView() : null
    tool.onActivate?.(this.toolContext)
    this.replayRestingPointer()
    this.invalidateState()
    this.host.requestRender()
  }

  /**
   * The transparent command has ended: the one it interrupted asks its
   * question again, after `Resuming LINE command.`.
   */
  private resume(): void {
    this.restoreSuspended()
    this.writeResuming()
    this.activeTool.onAskAgain?.(this.toolContext)
    this.replayRestingPointer()
    this.invalidateState()
    this.host.focusSurface()
    this.host.requestRender()
  }

  /**
   * `Resuming LINE command.`, named as the running command was started; a
   * system variable typed by its name is SETVAR, which AutoCAD runs for it
   * (`Resuming SETVAR command.`, probes workspace/p118, p120).
   */
  private writeResuming(): void {
    if (this.activeTool.systemVariable !== undefined) {
      this.commandLine.write(
        "info",
        this.text.message("resumingCommand", {
          command: this.text.commandNames("SETVAR")[0],
        })
      )
      return
    }
    this.commandLine.write(
      "info",
      this.text.message("resumingCommand", { command: this.commandName() })
    )
  }

  /** The running command's name as its prompts are headed, in the command language. */
  private commandName(): string {
    const { command } = commandPrompt(
      this.activeTool,
      this.text,
      [],
      this.document.getSettings(),
      this.startedAs
    )
    return command ?? ""
  }

  /** Ends the transparent command and puts back the one it interrupted. */
  private restoreSuspended(): void {
    const suspended = this.suspendedStack.pop()
    if (suspended === undefined) return
    this.activeTool.onDeactivate?.(this.toolContext)
    this.recordView()
    this.viewBefore = suspended.changesView ? this.viewport.saveView() : null
    this.activeTool = suspended.tool
    this.startedAs = suspended.startedAs
    this.commandStart = suspended.commandStart
    this.selection.set(suspended.selection)
    this.previousSet = suspended.previousSet
    // WHY: AutoCAD 2023's console keeps LASTPOINT across a transparent
    // command — `@` after 'ID or 'DIST is still from the point before it.
    this.lastPoint = suspended.lastPoint
    this.measuring = suspended.measuring
    this.dynamicInput.restore(suspended.input)
    this.toolCursor = suspended.cursor
    if (suspended.cursor !== null) this.host.setCursor(suspended.cursor)
  }

  /**
   * A tool's change. WHY the Previous set loses what it erases for good:
   * after U brings an erased set back, `Select objects: P` finds none
   * (erase/p111, p234), while U of a MOVE leaves its set (p162).
   */
  private executeTool(command: Command, step?: string): void {
    if (step === undefined) this.history.execute(command)
    else {
      this.history.nameCommand(step)
      try {
        this.history.execute(command)
      } finally {
        this.history.nameCommand(null)
      }
    }
    if (this.previousSet.some((id) => !this.document.has(id))) {
      this.previousSet = this.previousSet.filter((id) => this.document.has(id))
    }
  }

  /** Ends whatever runs, the commands a transparent one interrupted too. */
  private endCommands(): void {
    while (this.suspended !== null) this.restoreSuspended()
    this.returnToNeutralTool()
  }

  /**
   * Returns to the neutral Select tool after a command ends. AutoCAD has no
   * persistent "select" mode: pressing Escape ends the running command and
   * drops you back into picking, so the user never has to explicitly switch
   * tools to select again. A no-op when Select is already active (so aborting a
   * box drag or grip edit keeps you in Select).
   */
  private returnToNeutralTool(): void {
    // A transparent command ending resumes the one it interrupted, which keeps
    // its repeat (Multiple Points through 'ZOOM).
    if (this.suspended === null) this.repeating = null
    this.switchTool("select")
  }

  /**
   * Builds the command table: one command per tool (using AutoCAD's names and
   * aliases) plus the editing/view commands that are not tools.
   */
  private registerCommands(): void {
    registerCommands(
      this,
      (id) => this.startTool(id),
      (definition) => this.registerCommand(definition)
    )
  }

  private registerCommand(definition: CommandDefinition): void {
    this.commands.set(definition.id, definition)
  }

  /**
   * Starts a tool from the command line. Typing a command that is already
   * running restarts it (AutoCAD behaviour), so drop to neutral first —
   * {@link setActiveTool} ignores a switch to the tool already active.
   */
  private startTool(id: string | Tool): void {
    if (this.activeTool.id === id) this.returnToNeutralTool()
    this.switchTool(id)
  }

  /** Replaces the text at the command prompt (typed on the canvas or the box). */
  setCommandLineText(text: string): void {
    // WHY: a right-to-left page isolates each command name in its prose with
    // invisible bidi controls (FSI…PDI); a name copied from there and pasted
    // here would match nothing. No key types one.
    this.commandLine.setBuffer(text.replace(/\p{Bidi_Control}/gu, ""))
    this.invalidateState()
  }

  /**
   * Runs what has been typed. An empty prompt repeats the last command, which
   * is how AutoCAD users chain repeated operations with Enter/Space. While a
   * command runs, what was typed answers its prompt: at a point prompt a point
   * modifier, then a keyword on offer — its abbreviation, its word, or `_` and
   * the global one —, or the box's value, and anything else is a wrong answer AutoCAD refuses
   * ({@link refuse}); a command name runs only at the Command prompt.
   */
  submitCommandLine(): void {
    const buffer = this.commandLine.getBuffer()
    const text = buffer.trim()
    this.commandLine.setBuffer("")
    const words = this.spaceEnded(null, text)
    if (words !== null) {
      this.submitText(words.answer)
      this.commandLine.setBuffer(words.rest)
      this.submitCommandLine()
      return
    }
    this.submitText(text !== "" && this.takesVerbatim() ? buffer : text)
  }

  /**
   * `text` cut at its first blank where the box's field (`fieldId`, else the
   * active one) ends its answer at a space, as AutoCAD's prompt does (an
   * AllowSpaces-off string, ATTDEF's tag): the answer, then what answers the
   * next question. Null where it takes the whole text.
   */
  private spaceEnded(
    fieldId: string | null,
    text: string
  ): { readonly answer: string; readonly rest: string } | null {
    const at = text.search(/\s/)
    if (at < 0) return null
    const id = fieldId ?? this.dynamicInput.getActiveFieldId()
    const field = this.dynamicInput
      .getSession()
      ?.fields.find((f) => f.id === id)
    if (!field?.endsAtSpace) return null
    return { answer: text.slice(0, at), rest: text.slice(at + 1).trimStart() }
  }

  /** {@link submitCommandLine} of `text`, typed or a macro's. */
  private submitText(text: string): void {
    if (text === "") {
      // Mid-command the command window's Enter is the prompt's Enter.
      if (this.activeTool.id !== "select") this.pressEnter()
      else this.repeatLastCommand()
      return
    }
    if (this.pointModifierFirst(text)) return
    // A free-text prompt reads its own keywords, as its box does
    // (`commitDynamicInput`): the runtime's looser match would take a
    // word's start as a keyword there.
    if (!this.takesText() && this.invokeToolOption(text)) return
    if (this.clarifyingWords() !== null) {
      this.answering(text, () => this.unclarified(false))
      return
    }
    if (this.transparentCommand(text)) return
    if (this.answering(text, () => this.answerPrompt(text))) return
    if (this.activeTool.id !== "select") {
      this.answering(text, () => this.refuse())
      return
    }
    this.runCommand(text)
  }

  /**
   * A command typed with an apostrophe mid-command (`'ZOOM`, `'Z`): one
   * AutoCAD runs transparently runs inside the running one; any other is
   * refused, saying why, and so is one inside itself (`'ZOOM` at ZOOM's
   * prompt) and one where it may not nest ({@link nests}). Not at a prompt
   * that takes text, where it is the text.
   */
  private transparentCommand(text: string): boolean {
    const typed = text.trim()
    if (!typed.startsWith("'") || this.activeTool.id === "select") return false
    if (this.takesText()) return false
    return this.runTransparently(typed, true)
  }

  /**
   * Runs `typed` (`'ZOOM`) inside the running command, or refuses it there.
   * `clear`: what was typed in the box was this answer, so it goes; `given`:
   * the echo of a macro, as it runs.
   */
  private runTransparently(
    typed: string,
    clear: boolean,
    given?: string
  ): boolean {
    const named = this.commandNamed(typed)
    const variable = named?.transparent ? undefined : this.variableNamed(typed)
    const command = variable ?? named
    if (!command) return false
    const echo =
      given ??
      (variable
        ? this.text.transparentCommand(variable.id)
        : this.commandEcho(typed, command))
    return this.answering(echo, () => {
      if (this.nests(command)) {
        if (command.tool === undefined && command.makeTool === undefined) {
          // One that asks nothing here (UNITS' dialog, STYLE's palette, a
          // read-only variable) runs in place, and the running command
          // resumes at once.
          if (clear) this.dynamicInput.clearTexts()
          command.run()
          this.writeResuming()
          this.activeTool.onAskAgain?.(this.toolContext)
          return true
        }
        this.suspend(command, clear)
        return true
      }
      if (!command.transparent) {
        this.commandLine.write("error", this.text.message("notTransparent"))
      }
      if (clear) this.dynamicInput.clearTexts()
      return this.refuse()
    })
  }

  /**
   * Whether the transparent `command` runs inside the running one
   * (WORKSPACE-D6): one at a time, but a variable, which nests in a
   * transparent command (`'ORTHOMODE` in a transparent ZOOM, probe
   * workspace/p119), and anything transparent at a variable's prompt
   * (`'ORTHOMODE`, `'_ZOOM` at a transparent AUPREC, p120, p411); never one
   * already running, and never the variable asked, which is a value there
   * (p410, p415).
   */
  private nests(command: CommandDefinition): boolean {
    if (!command.transparent) return false
    const asking = this.activeTool.systemVariable?.()
    if (asking !== undefined && command.id === asking) return false
    const tool = this.registeredTool(command)
    const running = [this.activeTool, ...this.suspendedStack.map((s) => s.tool)]
    if (tool !== undefined && running.includes(tool)) return false
    if (this.suspended === null) return true
    return (
      command.variable === true ||
      tool?.systemVariable !== undefined ||
      asking !== undefined
    )
  }

  private registeredTool(command: CommandDefinition): Tool | undefined {
    return command.tool === undefined ? undefined : this.tools.get(command.tool)
  }

  /**
   * The system variable `typed` names, an apostrophe before it or not: by
   * its own name in every language, `_` or `.` before it or not (`'_AREA`,
   * probes inquiry/p325, p359; `.ORTHOMODE`, workspace/p110), run by SETVAR
   * (WORKSPACE-D2).
   */
  private variableNamed(typed: string): CommandDefinition | undefined {
    const variable = systemVariableNamed(
      bareCommand(typed).replace(/^[_.]+/, "")
    )
    if (variable === undefined) return undefined
    const name = variable.name
    if (variable.set === undefined) {
      return {
        id: name,
        transparent: true,
        variable: true,
        run: () =>
          this.commandLine.write(
            "info",
            this.text.message("readOnlyVariable", {
              name,
              value: formatVariable(variable, this.toolContext),
            })
          ),
      }
    }
    const makeTool = () => this.setvar.typedByName(variable)
    return {
      id: name,
      transparent: true,
      variable: true,
      makeTool,
      run: () => this.startTool(makeTool()),
    }
  }

  /** A coordinate with a Z or `*` typed where the tool asks a 2D point. */
  private refusesOffPlane(text: string): boolean {
    if (this.asking() !== this.activeTool) return false
    if (!isCoordinateExpression(text) || isPlanarCoordinate(text)) return false
    const session = this.dynamicInput.isOpen()
      ? this.dynamicInput.getSession()
      : null
    const prompt = askedPrompt(this.activeTool)
    return takesPoint2d(
      questionInput({ tool: this.activeTool, prompt, session })
    )
  }

  /** Whether the box's field takes the command line's text untrimmed. */
  private takesVerbatim(): boolean {
    const id = this.dynamicInput.getActiveFieldId()
    return (
      this.dynamicInput.getSession()?.fields.find((field) => field.id === id)
        ?.verbatim === true
    )
  }

  /** Whether the box's field is a text, where Space is a character. */
  private takesFreeText(): boolean {
    const id = this.dynamicInput.getActiveFieldId()
    const field = this.dynamicInput
      .getSession()
      ?.fields.find((entry) => entry.id === id)
    return field?.kind === "paragraphs" || field?.freeText === true
  }

  /** Whether the question asked takes a space typed after something. */
  private takesSpaces(): boolean {
    const asked = this.asking().question?.()
    return typeof asked === "object" && asked?.takesSpaces === true
  }

  /** Whether the box asks for text, which takes whatever is typed. */
  private takesText(): boolean {
    return (this.dynamicInput.getSession()?.fields ?? []).some((field) =>
      isContentField(field.kind)
    )
  }

  /**
   * The command `typed` names in the command language, or by `_` and its
   * global name, an apostrophe before it or not.
   */
  private commandNamed(typed: string): CommandDefinition | undefined {
    // FROM before any command where a point is asked: Russian's ОТ is FROM
    // there and ОТРЕЗОК's alias at `Command:` (names/p03).
    if (this.wantsPoint() && this.namesFrom(bareCommand(typed))) {
      return this.commands.get("FROM")
    }
    const id = this.text.resolveCommand(bareCommand(typed))
    return id === null ? undefined : this.commands.get(id)
  }

  /**
   * How a command typed is echoed: by the command language's name, an alias
   * as typed with that name (`l LINE`, `'z 'ZOOM`). WHY a name or `_` and a
   * global one echoes the command language's name, not what was typed: the
   * landing's scripts type `_CIRCLE` so that a Spanish reader sees CIRCULO.
   */
  private commandEcho(typed: string, command: CommandDefinition): string {
    const [name] = this.text.commandNames(command.id)
    const bare = bareCommand(typed)
    const echoed = typed.startsWith("'")
      ? this.text.transparentCommand(name)
      : name
    return !bare.startsWith("_") && bare !== name.toUpperCase()
      ? `${typed} ${echoed}`
      : echoed
  }

  /**
   * Writes what AutoCAD answers to an answer the running command's question
   * cannot take — `Point or option keyword required.`, `*Invalid selection*`
   * and what it expects… —, after which the prompt asks again. Returns whether
   * it was refused, which the history writes as an answer.
   */
  private refuse(): boolean {
    // A point filter is gone after the prompt's refusal, which asks the
    // tool's question again (probes filters/f11, f12); FROM keeps asking.
    if (this.filterAsks()) this.endFilter()
    // FROM's questions are its own, with no keywords: `Invalid point.` (probe
    // line/p211).
    const asking = this.fromRuns() ? this.asking() : this.activeTool
    const lines = promptRefusal(
      {
        tool: asking,
        prompt: askedPrompt(asking),
        session: this.dynamicInput.isOpen()
          ? this.dynamicInput.getSession()
          : null,
        keywords:
          asking === this.activeTool
            ? offerOptions(asking, this.text).map((option) => option.keyword)
            : [],
        // WHY the tool's: at the second of two measuring points the console
        // still requires "two points".
        hasBase:
          (this.activeTool.getConstraintAnchor?.(this.toolContext) ?? null) !==
          null,
        keyword: (id, declared) => {
          const command = toolCommand(this.activeTool)
          const prompt = askedPrompt(this.activeTool)
          const word = this.text.keyword(command, id, prompt)
          return declared
            ? word
            : (this.text.keywordLabel(command, id, prompt) ?? word)
        },
      },
      this.text
    )
    if (lines === null) return false
    for (const line of lines) this.commandLine.write("error", line)
    if (asking === this.activeTool) asking.onAskAgain?.(this.toolContext)
    this.restartAngleMeasure()
    this.invalidateState()
    return true
  }

  /**
   * WHY: an angle's two points start over after a refusal at the second,
   * still asked ` Specify second point:`, where a number is the angle (probes
   * transforms/p136, p158). A distance keeps its first point (offset/p144).
   */
  private restartAngleMeasure(): void {
    const measuring = this.measuring
    if (this.measuringFrom() === null || measuring === null) return
    if (this.pointMeasuredField()?.kind !== "angle") return
    this.measuring = { ...measuring, first: null }
  }

  /**
   * Runs `run` as the answer to the running command's question and, once it
   * says the answer was taken, writes that question to the history with
   * `answer` after it — `Specify next point or [Undo]: 100`, a pick leaving it
   * bare — ahead of whatever answering it reported. Only the outermost answer
   * is written: a typed one reaches the box, and the box a keyword or Enter.
   */
  private answering(
    answer: string,
    run: () => boolean,
    picked = false
  ): boolean {
    if (this.answeringPrompt) return run()
    this.optionList = null
    const asking = this.asking()
    const { echo, answerForm } = this.currentPrompt()
    const prefix = this.answerPrefix
    const mark = this.commandLine.mark()
    const continues =
      this.openLine === mark &&
      (this.macroOpen || continuesLine(askedPrompt(asking)))
    const asked = this.setsLastPoint()
      ? {
          tool: this.activeTool,
          anchor: this.toolAnchor(),
          suspended: this.suspended,
          ucs: this.document.getSettings().ucs,
        }
      : null
    this.answeringPrompt = true
    this.pickFound = picked ? [] : null
    this.pointGiven = null
    this.pointTyped = null
    this.lastPointSet = false
    this.reportedPrompt = null
    let took: boolean
    let found: readonly string[] = []
    try {
      took = run()
    } finally {
      this.answeringPrompt = false
      found = this.pickFound ?? []
      this.pickFound = null
    }
    if (!took) return false
    this.macroOpen = false
    const reportedLast = this.reportedPrompt === this.commandLine.mark()
    // A LASTPOINT the tool set answering wins: a refusal of its own keeps it
    // (PLINE's `*Invalid*` arc end, pline/p38).
    if (asked !== null && !this.lastPointSet) this.keepLastPoint(asked)
    this.answerPrefix = null
    if (echo === null) {
      for (const text of found) this.commandLine.write("info", text)
      this.resumeMacro()
      return true
    }
    const given = [prefix, answer, ...found].filter((part) => part).join(" ")
    const line = this.text.answered(promptString(echo), given, answerForm)
    if (continues) {
      this.commandLine.amendBefore(mark, (last) => `${last} ${line}`)
    } else {
      this.commandLine.writeAt(mark, "prompt", line)
    }
    const written = this.commandLine.mark()
    this.openLine =
      (picked && given === "" && written === (continues ? mark : mark + 1)) ||
      reportedLast
        ? written
        : null
    this.openLineForm = reportedLast ? "spaced" : answerForm
    this.resumeMacro()
    return true
  }

  /**
   * Whether the question asked now sets LASTPOINT once answered: a point
   * does, as AutoCAD's input functions keep it, a distance, a window's
   * corner or a selection does not — unless the tool says otherwise.
   */
  private setsLastPoint(): boolean {
    const tool = this.activeTool
    const prompt = askedPrompt(tool)
    if (prompt === null) return false
    const own = tool.setsLastPoint?.() ?? null
    if (own !== null) return own
    const input = questionInput({
      tool,
      prompt,
      session: this.dynamicInput.isOpen()
        ? this.dynamicInput.getSession()
        : null,
    })
    return input === "point" || takesPoint2d(input)
  }

  /**
   * LASTPOINT after an answer to a question that sets it: the point picked
   * (or FROM's), else where the answer moved the tool's base — a length typed
   * along the cursor, LINE's Undo stepping back to the vertex before, as
   * AutoCAD 2023's console shows —, else the coordinate typed, which is all
   * an answer that ends the command leaves. A keyword that moves no base
   * keeps it (LINE's Close: the last point given). Nothing while a
   * transparent command starts or ends, which keeps it for the one it
   * interrupts, nor once the UCS changed, as UCS says itself where it goes.
   */
  private keepLastPoint(asked: {
    readonly tool: Tool
    readonly anchor: Vec2 | Vec3 | null
    readonly suspended: SuspendedCommand | null
    readonly ucs: Ucs
  }): void {
    if (this.suspended !== asked.suspended) return
    if (this.document.getSettings().ucs !== asked.ucs) return
    const anchor = this.activeTool === asked.tool ? this.toolAnchor() : null
    const moved =
      anchor !== null &&
      (asked.anchor === null || !samePlace(anchor, asked.anchor))
        ? this.frame.pointToWorld(withZ(anchor, zOf(anchor)))
        : null
    const point = this.pointGiven ?? moved ?? this.pointTyped
    if (point !== null) this.lastPoint = point
    if (point !== null && this.activeTool === asked.tool)
      this.holdDynamicUcs(point)
  }

  /**
   * The first point of a command the dynamic UCS serves: a face under it
   * holds the UCS there, its origin at the point, until the command ends
   * (desktop ucs/d11-3: the icon at the line's first point, its second off
   * the box still on the face's plane); off a face none is acquired after.
   */
  private holdDynamicUcs(point: Vec3): void {
    if (this.firstPointTaken || !DYNAMIC_UCS_TOOLS.has(this.activeTool.id)) {
      return
    }
    this.firstPointTaken = true
    const dyn = this.dynamicUcs
    if (!dyn) return
    this.dynamicUcs = {
      ...dyn,
      ucs: { ...dyn.ucs, origin: point },
      at: point,
      held: true,
    }
  }

  /**
   * The dynamic UCS (UCSDETECT, F6): at the first point of a command that
   * draws, the work plane lies on the planar face of a solid under the
   * cursor, laid as UCS Face lays it, its X kept while the cursor stays on
   * that face, its edges glowing blue (desktop ucs/d11-1, d11-2, d11-6: LINE
   * and BOX); never at a later prompt (d11-4) nor a command that draws
   * nothing (MOVE's base point, d11-5), nor on a curved face (About Aligning
   * the UCS Dynamically With Faces).
   */
  private detectFace(screen: Vec2): void {
    const dyn = this.dynamicUcs
    if (dyn?.held) return
    const engaged =
      this.ucsDetect === 1 &&
      !this.firstPointTaken &&
      this.suspended === null &&
      DYNAMIC_UCS_TOOLS.has(this.activeTool.id) &&
      this.wantsPoint()
    const hit = engaged
      ? facesUnder(
          visibleSolids(this.document),
          this.viewport.screenToFacing(screen),
          this.viewport.direction
        )[0]
      : undefined
    const solid = hit && this.document.get(hit.id)
    if (
      !hit ||
      solid?.type !== "solid3d" ||
      solid.brep.faces[hit.face]?.surface.kind !== "plane"
    ) {
      if (dyn) {
        this.dynamicUcs = null
        this.resetTracking()
      }
      return
    }
    // On the same face the UCS stays as it was and only the icon follows:
    // a frame remade per move would read every object again. Acquired
    // tracking points go with a face left, as with any UCS changed.
    if (dyn && dyn.id === hit.id && dyn.face === hit.face) {
      this.dynamicUcs = { ...dyn, at: hit.point }
      return
    }
    const axes = faceAxesAt(solid.brep, hit.face, hit.point)
    const ucs = axes && ucsFromAxes(axes.origin, axes.xAxis, axes.yAxis)
    this.dynamicUcs = ucs
      ? { id: hit.id, face: hit.face, axes, ucs, at: hit.point, held: false }
      : null
    this.resetTracking()
  }

  /** The face the dynamic UCS lies on, glowing by its edges until held (desktop ucs/d11-1). */
  private dynamicUcsOverlay(): ScenePrimitive[] {
    const dyn = this.dynamicUcs
    if (!dyn || dyn.held) return []
    const solid = this.frame.document.get(dyn.id)
    if (solid?.type !== "solid3d") return []
    return subobjectEdgeEntities(solid, {
      kind: "face",
      index: dyn.face,
    }).flatMap((edge) => glow(this.toolContext, edge))
  }

  /**
   * The coordinate typed in the box's `field`, in the WCS, read as the
   * prompt reads it ({@link typedFramePoint}). Null for anything else.
   */
  private typedPoint(field: DynamicField | undefined): Vec3 | null {
    if (!field || isContentField(field.kind)) return null
    const point = this.typedFramePoint(this.dynamicInput.getText(field.id))
    return point && this.frame.pointToWorld(point)
  }

  /**
   * A coordinate typed, in the frame, read as the prompt reads it: from
   * FROM's base at `<Offset>`, else from the tool's base when it has one,
   * relative by default (the tooltip's DYNPICOORDS; a bare one typed at the
   * command line comes with its `#`), from LASTPOINT otherwise.
   */
  private typedFramePoint(typed: string): Vec3 | null {
    const text = typed.trim()
    if (!isCoordinateExpression(text)) return null
    const base = this.fromBase ?? this.toolAnchor()
    const from =
      this.fromBase === null &&
      (this.activeTool.relativeFromLastPoint?.() ?? false)
        ? null
        : base
    return parseCoordinate(text, {
      lastPoint: from ?? this.frame.pointToFrame(this.lastPoint),
      relativeByDefault: base !== null,
      ucs: this.frame.ucs,
      elevation: this.document.getSettings().elevation,
    })
  }

  /**
   * The open box's field a point answers as its value — a distance or an
   * angle AutoCAD's input measures from points — or null.
   */
  private pointMeasuredField(): DynamicField | null {
    const session = this.dynamicInput.isOpen()
      ? this.dynamicInput.getSession()
      : null
    if (session === null) return null
    return measuredField(
      session,
      questionInput({
        tool: this.activeTool,
        prompt: askedPrompt(this.activeTool),
        session,
      })
    )
  }

  /**
   * Whether the runtime measures the point given at the question itself:
   * the tool takes no point there (it wants no snap), as FILLET's radius,
   * RECTANG's elevation or ARRAYPOLAR's fill angle. A tool that does takes
   * the point as a pick (CIRCLE's radius, POLYGON's, which it also turns by).
   */
  private measuresPoints(): boolean {
    return (
      !(this.activeTool.wantsSnap?.() ?? true) &&
      this.pointMeasuredField() !== null
    )
  }

  /**
   * Whether the question takes a point: the tool's, one measured, or the
   * pick an object snap override answers ({@link overridePicks}).
   */
  private wantsPoint(): boolean {
    return (
      (this.activeTool.wantsSnap?.() ?? true) ||
      this.measuresPoints() ||
      this.overridePicks()
    )
  }

  /**
   * Whether an object snap override holds at a question that takes no point
   * but takes one for its pick (`takesSnapOverride`: TRIM's object prompt,
   * probes trim/p259–p263), which then snaps as a point prompt does.
   */
  private overridePicks(): boolean {
    return (
      this.snapping.getOverride() !== null &&
      (this.activeTool.takesSnapOverride?.() ?? false)
    )
  }

  /** The first of two measuring points, while its question stands. */
  private measuringFrom(): Vec3 | null {
    return this.measuringStands() ? (this.measuring?.first ?? null) : null
  }

  /** Whether ` Specify second point:` stands, its first point or not. */
  private measuringStands(): boolean {
    const measuring = this.measuring
    if (measuring === null) return false
    if (
      measuring.tool !== this.activeTool ||
      measuring.session !== this.dynamicInput.getSession() ||
      measuring.prompt !== askedPrompt(this.activeTool)
    ) {
      this.measuring = null
      return false
    }
    return true
  }

  /**
   * The question as the prompt asks it: FROM's while it runs, the second
   * point while measuring.
   */
  private asking(): Tool {
    if (this.fromPending) return questionInstead(this.activeTool, "basePoint")
    if (this.fromBase) return questionInstead(this.activeTool, "fromOffset")
    return this.measuringStands()
      ? secondPointQuestion(this.activeTool)
      : this.activeTool
  }

  /** Whether FROM is asking its base point or its offset. */
  private fromRuns(): boolean {
    return this.fromPending || this.fromBase !== null
  }

  /** The point filter building a point for the running tool's question, or null. */
  private filtering(): CadRuntime["pointFilter"] {
    return this.pointFilter?.tool === this.activeTool ? this.pointFilter : null
  }

  /** Whether the point filter asks, not FROM typed at its `(need …)`. */
  private filterAsks(): boolean {
    const running = this.filtering()
    return running !== null && (running.insideFrom || !this.fromRuns())
  }

  /** Whether a point filter asks its `of`. */
  private filterOf(): boolean {
    return this.filterAsks() && this.pointFilter?.filter.of !== null
  }

  /** The prompt as it stands: the question asked, or which keyword was meant. */
  private currentPrompt(): CommandPrompt {
    const asking = this.asking()
    const asked = commandPrompt(
      asking,
      this.text,
      asking === this.activeTool ? offerOptions(asking, this.text) : [],
      this.document.getSettings(),
      this.startedAs,
      this.suspended !== null
    )
    const running = this.filterAsks() ? this.pointFilter : null
    const prompt =
      running === null
        ? asked
        : filterPrompt(
            asked,
            running.filter,
            running.echo,
            this.text,
            this.suspended !== null
          )
    const words = this.clarifyingWords()
    return words === null
      ? prompt
      : keywordChoicePrompt(prompt, this.text, words, this.suspended !== null)
  }

  /**
   * `Select objects:` (`Remove objects:`) alone in the dynamic tip at the
   * cursor, with no box to type in: AutoCAD shows it so with dynamic input on
   * (desktop solid-inquiry/d10), where no command opens a session of its own.
   */
  private selectionTip(prompt: string | null): DynamicInputUi | null {
    const screen = this.lastPointerScreen
    if (prompt === null || screen === null) return null
    const asked = askedPrompt(this.asking())
    if (asked !== "selectObjects" && asked !== "removeObjects") return null
    return { screen, prompt, fields: [], clearance: 0 }
  }

  /**
   * The dynamic prompt, headed by the running tool's lead line
   * ({@link Tool.dynamicPromptLead}).
   */
  private dynamicPrompt(question: string | null): string | null {
    if (question === null || this.asking() !== this.activeTool) return question
    if (this.clarifyingWords() !== null) return question
    const lead = this.activeTool.dynamicPromptLead?.(this.toolContext) ?? null
    return lead === null ? question : `${lead}\n${question}`
  }

  /** The words of the keywords AutoCAD asks to choose from, while it asks. */
  private clarifyingWords(): string[] | null {
    const clarifying = this.clarifying
    if (clarifying === null) return null
    if (
      clarifying.tool !== this.activeTool ||
      clarifying.prompt !== askedPrompt(this.activeTool)
    ) {
      this.clarifying = null
      return null
    }
    const offered = this.offeredKeywords()
    // WHY: Spanish AutoCAD asks `SIngle o SUbobject?` after `_S`
    // (erase/p130, p131).
    return clarifying.ids.flatMap((id) =>
      offered
        .filter((keyword) => keyword.id === id)
        .map(({ word, global }) => (clarifying.global ? global : word))
    )
  }

  /**
   * The keyword `typed` names among those on offer, run; or, when it starts
   * several, AutoCAD's `Ambiguous response, please clarify...` and the
   * question which one was meant, which any keyword on offer answers.
   */
  private answerKeyword(typed: string, ids: readonly string[]): boolean {
    return this.answering(typed.trim(), () => {
      if (ids.length === 1) {
        this.clarifying = null
        if (this.shortDoesNothing(typed, ids[0])) return true
        return this.invokeOption(ids[0], typed.trim())
      }
      this.commandLine.write("error", this.text.message("ambiguousResponse"))
      this.clarifying = {
        tool: this.activeTool,
        prompt: askedPrompt(this.activeTool),
        ids: inDeclaredOrder(this.activeTool, ids),
        global: typed.trim().startsWith("_"),
      }
      this.invalidateState()
      return true
    })
  }

  /** Whether `typed` stops short of the capitals of an option it does nothing for. */
  private shortDoesNothing(typed: string, id: string): boolean {
    const option = this.activeTool
      .commandOptions?.()
      .find((offered) => offered.id === id)
    return (
      option?.shortDoesNothing === true &&
      resolveKeyword(typed, this.offeredKeywords()) !== id
    )
  }

  /**
   * An answer to which keyword was meant that names none: Enter asks again
   * (`Invalid option keyword.`), anything else — a point, a pick — is the
   * prompt's own wrong answer, refused in its words, after which the prompt
   * asks again, as AutoCAD 2023's console does.
   */
  private unclarified(enter: boolean): boolean {
    if (enter) {
      this.commandLine.write("error", this.text.message("invalidOptionKeyword"))
      this.invalidateState()
      return true
    }
    this.clarifying = null
    return this.refuse()
  }

  /**
   * A point given at a question the runtime measures, in the tool's
   * coordinates: the value from the tool's base point or the first of two,
   * answered as if typed; or the first of two, after which the question asks
   * for the second.
   */
  private measurePoint(point: Vec3): boolean {
    const field = this.pointMeasuredField()
    const session = this.dynamicInput.getSession()
    if (field === null || session === null) return false
    const anchor =
      this.activeTool.getConstraintAnchor?.(this.toolContext) ?? null
    const from =
      this.measuringFrom() ??
      (anchor === null ? null : withZ(anchor, zOf(anchor)))
    if (from === null) {
      this.measuring = {
        tool: this.activeTool,
        session,
        prompt: askedPrompt(this.activeTool),
        first: point,
        cursor: point,
      }
      this.dynamicInput.clearTexts()
      this.invalidateState()
      return true
    }
    const measuring = this.measuringFrom() === null ? null : this.measuring
    this.measuring = null
    this.dynamicInput.setText(
      field.id,
      String(measuredValue(field, from, point, this.toolContext.ucs))
    )
    const took = this.commitBox(session, field)
    // WHY: a value the tool refused in its own words (OFFSET's zero, probe
    // offset/p140) asks ` Specify second point:` again from the same first.
    if (
      measuring !== null &&
      this.activeTool === measuring.tool &&
      this.dynamicInput.getSession() === session &&
      askedPrompt(this.activeTool) === measuring.prompt
    ) {
      this.measuring = { ...measuring, cursor: point }
      this.restartAngleMeasure()
    }
    return took
  }

  private measuringOverlay(): ScenePrimitive[] {
    const from = this.measuringFrom()
    if (from === null || this.measuring === null) return []
    return measureOverlay(
      this.toolContext.viewport,
      from,
      this.measuring.cursor
    )
  }

  /** The rubber band and the box's reading while the second point is asked. */
  private measureMove(point: Vec3): void {
    const from = this.measuringFrom()
    const field = this.pointMeasuredField()
    if (from === null || field === null || this.measuring === null) return
    this.measuring.cursor = point
    this.dynamicInput.setLive(
      field.id,
      measuredValue(field, from, point, this.toolContext.ucs)
    )
  }

  /** A point of the active tool's input, in the WCS. */
  private toolPointToWorld(point: Vec3): Vec3 {
    return this.activeTool.inWorld ? point : this.frame.pointToWorld(point)
  }

  /** A point of the frame as the active tool reads it. */
  private frameToTool(point: Vec3): Vec3 {
    return this.activeTool.inWorld ? this.frame.pointToWorld(point) : point
  }

  /**
   * What an answer found (`ToolContext.answer`): on the line of the prompt a
   * pick answers or left bare, after the command's echo for a set selected
   * before it (`Command: M MOVE 1 found`), else on a line of its own, as
   * after a typed answer.
   */
  private answerFound(text: string): void {
    if (this.pickFound !== null) {
      this.pickFound.push(text)
      return
    }
    // WHY only outside an answer: one being answered (a fence's Enter) found
    // it, and an earlier pick's line is no longer the one asking.
    if (!this.answeringPrompt) {
      const open = this.openLine === this.commandLine.mark()
      this.openLine = null
      if (
        open &&
        this.commandLine.amendLast(["prompt"], this.commandStart, (line) =>
          this.text.answered(line, text, this.openLineForm)
        )
      ) {
        return
      }
      if (
        !this.countOnOwnLine &&
        this.commandLine.amendLast(["command"], this.commandStart, (line) =>
          this.text.answered(line, text)
        )
      ) {
        return
      }
    }
    this.commandLine.write("info", text)
  }

  /**
   * A value typed at the command line while a prompt asks for one goes to that
   * prompt, as in AutoCAD, where a command name there is not a command but a
   * wrong answer. Coordinates typed in the command window are absolute: the
   * relative default is the dynamic-input tooltip's (DYNPICOORDS), so they
   * reach the box with its `#`. A `#` typed here is the prompt's wrong answer:
   * it is the tooltip's prefix, which the command window refuses even with
   * DYNMODE 3 (desktop d02, probes line/p15, p28). So is a Z or `*` where the
   * question takes a 2D point (pline/p18–p20, p137); the box keeps what it
   * reads, unverified on the desktop.
   */
  private answerPrompt(text: string): boolean {
    if (text.startsWith("#") && !this.takesText()) return false
    if (this.refusesOffPlane(text)) return false
    if (!this.dynamicInputHasField()) {
      // A point typed under an override found at a pick, as a box's is.
      const point = this.overridePicks() ? this.typedFramePoint(text) : null
      if (point !== null) {
        this.pickTyped(point)
        this.invalidateState()
        return true
      }
      const taken =
        this.activeTool.answerTyped?.(text, this.toolContext) ?? false
      if (taken) this.invalidateState()
      return taken
    }
    const id = this.dynamicInput.getActiveFieldId()
    const field = this.dynamicInput
      .getSession()
      ?.fields.find((f) => f.id === id)
    if (!field) return false
    const absolute =
      !isContentField(field.kind) &&
      isCoordinateExpression(text) &&
      !/^[@#*]/.test(text)
    const answer = absolute ? `#${text}` : text
    const session = this.dynamicInput.getSession()
    this.dynamicInput.setText(field.id, answer)
    this.answeringCommandLine = true
    try {
      this.commitDynamicInput()
    } finally {
      this.answeringCommandLine = false
    }
    // An answer the prompt did not take is dropped, as the command line drops
    // it, rather than left behind in the box.
    if (
      this.dynamicInput.getSession() === session &&
      this.dynamicInput.getText(field.id) === answer
    ) {
      this.dynamicInput.setText(field.id, "")
    }
    this.invalidateState()
    return true
  }

  /**
   * An object snap typed at a point prompt — END, MID, NON… or `_END` in any
   * language — forces that snap for the next point, as the Shift+right-click
   * menu does; FROM typed into the dynamic-input box starts FROM as it does at
   * the command line. Read before the prompt's keywords: AutoCAD 2023's
   * console takes `CEN` at PLINE's arc prompt as the snap, not `CEnter`, and
   * `CENTER` at ZOOM's as the snap, although it spells the `Center` keyword.
   */
  private pointModifier(text: string): boolean {
    const mode = this.objectSnapNamed(text)
    if (!this.wantsPoint()) {
      // An object snap alone where it answers a pick (TRIM's object prompt);
      // FROM and `<angle` have no point to give there.
      if (mode === null || !(this.activeTool.takesSnapOverride?.() ?? false)) {
        return false
      }
      this.setSnapOverride(OSNAP_MODES[mode], text.trim())
      return true
    }
    const axes = filterAxesNamed(text)
    if (axes !== null) return this.pointFilterTyped(text.trim(), axes)
    // A second one is the wrong answer of the override's `of`, which takes a
    // point, and neither holds after it (probe line/p162).
    if (mode !== null && this.snapping.getOverride() !== null) {
      return this.answering(text.trim(), () => {
        this.snapping.clearOverride()
        return this.refuse()
      })
    }
    // Not an answer: AutoCAD writes it on the line the pick that follows
    // answers, "Specify first point: _endp of".
    if (mode !== null) {
      this.setSnapOverride(OSNAP_MODES[mode], text.trim())
      return true
    }
    return this.answering(
      text.trim(),
      () =>
        this.angleOverride(text) || (this.namesFrom(text) && this.startFrom())
    )
  }

  /**
   * Whether `text` is FROM: its name or alias, `_` and its global name, or
   * `_FRO`, the global word 2027's console takes (probes line/p34, p154).
   */
  private namesFrom(text: string): boolean {
    const typed = text.trim().toUpperCase()
    return this.text.namesModifier("FROM", typed) || typed === "_FRO"
  }

  /**
   * {@link pointModifier}, read before the keywords; while AutoCAD asks which
   * keyword was meant, a snap's name is the prompt's wrong answer, as the
   * console refuses `CEN` at `CEnter or CLose?` although it starts `CEnter`.
   */
  private pointModifierFirst(text: string): boolean {
    if (this.clarifyingWords() === null) return this.pointModifier(text)
    if (!this.wantsPoint() || this.objectSnapNamed(text) === null) return false
    return this.answering(text.trim(), () => this.unclarified(false))
  }

  /** The object snap `text` names (`END`, `_endp`), or null. */
  private objectSnapNamed(text: string): string | null {
    return resolveKeyword(
      osnapGlobalWord(text),
      this.text.keywords("-OSNAP", OSNAP_MODE_IDS)
    )
  }

  /**
   * `<angle` typed at a point prompt that has a base point: AutoCAD's angle
   * override, "Angle Override: 30", locking the next point to that heading
   * from the base point (in the UCS) until it is given. A second one while it
   * holds is the prompt's wrong answer, and the first is gone after it: the
   * console's next length runs towards the cursor (probe line/p161).
   */
  private angleOverride(text: string): boolean {
    const match = /^<\s*(\S+)$/.exec(text.trim())
    if (!match) return false
    const degrees = parseAngleDegrees(match[1])
    if (degrees === null) return false
    // Answering the box needs no base point: DIMLINEAR's text angle has none
    // (probe dimensions/p130).
    const box = this.loneAngleField()
    if (box !== null && this.activeTool.answersAngleOverride?.() === true) {
      this.dynamicInput.setText(box.field.id, match[1])
      return this.commitBox(box.session, box.field)
    }
    if (this.toolAnchor() === null) return false
    if (this.resolver.hasAngleOverride()) {
      this.holdAngle(null)
      return this.refuse()
    }
    this.commandLine.write(
      "info",
      this.text.message("angleOverride", { angle: match[1] })
    )
    this.holdAngle(directionFromUcsHeading(this.frame.ucs, degrees))
    return true
  }

  /** The open box's field when it is one angle alone, or null. */
  private loneAngleField(): {
    session: DynamicInputSession
    field: DynamicField
  } | null {
    const session = this.dynamicInput.isOpen()
      ? this.dynamicInput.getSession()
      : null
    const [field, ...rest] = session?.fields ?? []
    return session && field?.kind === "angle" && rest.length === 0
      ? { session, field }
      : null
  }

  /** Sets or drops the angle override, the cursor's point read again under it. */
  private holdAngle(dir: Vec2 | null): void {
    this.resolver.setAngleOverride(dir)
    if (this.lastPointerScreen) this.updateSnap(this.lastPointerScreen)
    this.replayPointerMove()
    this.invalidateState()
    this.host.requestRender()
  }

  /**
   * Runs a command by name or alias in the command language, or by `_` and
   * its global name in any language (case-insensitive), reporting whether it
   * existed. Unknown names are echoed to the prompt rather than thrown, like a
   * real command line.
   */
  runCommand(text: string): boolean {
    return this.runCommandAs(text, null)
  }

  /**
   * Runs a command as {@link runCommand}, or as a menu or key macro runs it
   * (`macro`): echoed as given, when given.
   */
  private runCommandAs(text: string, macro: Macro | null): boolean {
    const typed = text.trim()
    if (bareCommand(typed) === "") return false
    const named = this.commandNamed(typed)
    // A command of the name runs, unless typed with an apostrophe and not
    // transparent: then the system variable of the name, as 2027's console
    // reads 'AREA and 'UCSICON at the Command prompt (WORKSPACE-D2; probes
    // inquiry/p324, ucs/p356, workspace/p164).
    const variable =
      named !== undefined && (!typed.startsWith("'") || named.transparent)
        ? undefined
        : this.variableNamed(typed)
    const command = variable ?? named
    if (!command || (command.modifier && !this.wantsPoint())) {
      // Named without its `_` or `.`: `_CEN` is `Unknown command "CEN".`
      // (probes line/p163, p211).
      const name = bareCommand(typed).replace(/^[_.]+/, "")
      this.commandLine.write(
        "error",
        this.text.message("unknownCommand", { name })
      )
      this.invalidateState()
      return false
    }
    const echo =
      macro?.echo ??
      (variable
        ? typed.startsWith("'")
          ? this.text.transparentCommand(variable.id)
          : variable.id
        : this.commandEcho(typed, command))
    const [name] = variable ? [echo] : this.text.commandNames(command.id)
    this.echoMark = this.commandLine.mark()
    this.commandLine.write("command", echo)
    // At the Command prompt an apostrophe runs a transparent command as any
    // other, and refuses the rest, as AutoCAD 2023's console does.
    if (typed.startsWith("'") && !command.transparent) {
      this.echoMark = null
      this.commandLine.write("error", this.text.message("notTransparent"))
      this.invalidateState()
      return false
    }
    this.commandLine.pushHistory(name)
    this.starting = command.id
    // U names a ZOOM typed with an apostrophe so (`ZOOM 'ZOOM`, acc/z24).
    const said =
      typed.startsWith("'") && !variable
        ? this.text.transparentCommand(name)
        : name
    const step = macro?.step?.(said) ?? said
    this.startingName = step
    this.commandStarts(command.id)
    // One run in place makes its steps here; a tool's, once it starts.
    if (this.activeTool.id === "select") this.history.nameCommand(step)
    // WHY: a name typed whole echoes nothing more, and AutoCAD counts a
    // preselection on the next line; an alias's expansion or a macro's echo
    // takes it (desktop erase/d11).
    this.countOnOwnLine = macro === null && echo === name
    try {
      command.run()
    } finally {
      this.echoMark = null
      this.starting = null
      this.startingName = null
      this.countOnOwnLine = false
      if (this.activeTool.id === "select") this.history.nameCommand(null)
    }
    this.invalidateState()
    this.host.focusSurface()
    return true
  }

  /**
   * `command` (its global name) starts: any but U, UNDO, REDO and MREDO,
   * even one that changes nothing (LIST, ID, ZOOM), leaves MREDO `Nothing to
   * redo` in AutoCAD 2023's console (acc/n6–n18), and a ZOOM after it is a
   * step of its own (acc/z25). It wins over a command still waiting on the
   * host, whose answer is then dropped.
   */
  private commandStarts(command: string): void {
    this.waiting = null
    if (UNDO_COMMANDS.has(command)) return
    this.undoing = null
    this.history.dropRedo()
    if (command !== "ZOOM" && command !== "PAN") this.zoomCombines = false
  }

  /** Repeats the last command, AutoCAD's Enter/Space at the neutral prompt. */
  repeatLastCommand(): boolean {
    const last = this.commandLine.getLastCommand()
    if (!last) return false
    return this.runCommand(last)
  }

  /**
   * A preset view chosen from the viewport controls, run as AutoCAD's menu
   * runs it (`'_-view _swiso`, desktop view/d06): echoed at the prompt,
   * fitting the extents, and an orthographic one aligning the UCS
   * (UCSORTHO); U names it `'-VIEW`.
   */
  applyViewPreset(preset: ViewPreset): boolean {
    return (
      this.runMacro("-VIEW", { echo: "'_-view" }) &&
      this.invokeToolOption(`_${preset.toLowerCase()}`)
    )
  }

  /**
   * The navigation bar's Pan and Orbit, which run AutoCAD's macros (`'_pan`,
   * `'_3dorbit`). A step U names as a menu's, `'PAN GROUP`, never joined
   * (desktop view/d07).
   */
  navigate(command: "PAN" | "3DORBIT"): boolean {
    return this.navigateAs(command, this.menuMacro())
  }

  /**
   * A member of the navigation bar's Zoom, its macro (`'_zoom _w`,
   * `'_zoom 2x`): ZOOM, then the member's answer typed at its first prompt.
   */
  zoom(option: ZoomOption): boolean {
    return this.navigateAs("ZOOM", this.menuMacro(), ZOOM_ANSWERS[option])
  }

  private menuMacro(): Macro {
    return { step: (said) => this.text.message("menuStep", { command: said }) }
  }

  private navigateAs(
    command: "PAN" | "ZOOM" | "3DORBIT",
    macro: Macro,
    answer?: string
  ): boolean {
    this.navigating = true
    let started: boolean
    try {
      started = this.runMacro(command, macro)
    } finally {
      this.navigating = false
    }
    if (!started) return false
    this.host.focusSurface()
    if (answer !== undefined) this.submitText(answer)
    return true
  }

  /** A click on a face, an edge or a corner of the ViewCube. */
  viewCubePick(part: ViewCubePart): void {
    this.cubeAction(() => pickPart(this.cubeContext, part))
  }

  /** A roll arrow of the ViewCube, offered in a face view. */
  viewCubeRoll(turn: ViewCubeRoll): void {
    this.cubeAction(() => rollCube(this.cubeContext, turn))
  }

  /** A triangle of the ViewCube: the face next to the one viewed. */
  viewCubeAdjacent(side: ViewCubeSide): void {
    this.cubeAction(() => turnToAdjacent(this.cubeContext, side))
  }

  /** The ViewCube's Home button (and its menu's Home). */
  viewCubeHome(): void {
    this.cubeAction(() => goHome(this.cubeContext))
  }

  /** The ViewCube menu's Set Current View as Home. */
  setHomeFromCurrentView(): void {
    homeFromView(this.cubeContext)
  }

  /** A letter of the ViewCube's compass. */
  compassPick(letter: CompassLetter): void {
    this.cubeAction(() => pickCompass(this.cubeContext, letter))
  }

  /**
   * A drag on the ViewCube (an orbit) or, with `ring`, on its compass (the
   * azimuth alone). One step of ZOOM Previous and one undo step for the whole
   * drag (VIEW-D64).
   */
  viewCubeDrag(
    phase: "start" | "move" | "end",
    screen: Vec2,
    ring = false
  ): void {
    if (phase === "start") {
      const before = this.viewport.saveView()
      this.cubeDrag = {
        drag: startCubeDrag(this.cubeContext, screen, ring),
        before,
        sight: this.viewport.direction,
      }
      return
    }
    if (!this.cubeDrag) return
    const { before } = this.cubeDrag
    this.cubeDrag = {
      drag: moveCubeDrag(this.cubeContext, this.cubeDrag.drag, screen),
      before,
      sight: this.cubeDrag.sight,
    }
    if (phase === "end") {
      this.cubeDrag = null
      this.cubeStep(before)
    }
  }

  /**
   * A press on the ViewCube, by what it landed on, at a point in the same
   * pixels its moves and release come in. Released where it was pressed it
   * is a click on that part or letter; moved out of the cube's drag
   * rectangle (`leavesCubeClick`) it drags, from the point it left it,
   * as AutoCAD orbits (desktop view/d10).
   */
  viewCubePress(target: ViewCubeTarget, screen: Vec2): void {
    this.cubePress = { target, at: screen, last: screen }
  }

  viewCubeMove(screen: Vec2): void {
    const press = this.cubePress
    if (!press) return
    press.last = screen
    if (this.cubeDrag) this.viewCubeDrag("move", screen)
    else if (leavesCubeClick(press.at, screen)) {
      this.viewCubeDrag("start", screen, !("part" in press.target))
    }
  }

  /** The press let go, at `screen`; `null` when the pointer was lost. */
  viewCubeRelease(screen: Vec2 | null): void {
    const press = this.cubePress
    this.cubePress = null
    if (!press) return
    if (this.cubeDrag) {
      this.viewCubeDrag("end", screen ?? press.last)
    } else if (screen !== null) {
      const { target } = press
      if ("part" in target) this.viewCubePick(target.part)
      else if ("letter" in target) this.compassPick(target.letter)
    }
  }

  /** One action of the ViewCube's, a step of its own. */
  private cubeAction(act: () => void): void {
    const before = this.viewport.saveView()
    act()
    this.cubeStep(before)
  }

  /**
   * What a ViewCube action leaves since `before`: ` Regenerating model.` and
   * a step U names `'.VIEWCUBEACTION`, joined with nothing; inside a command
   * it resumes it, an entry of its step (desktop view/d05, VIEW-D64).
   */
  private cubeStep(before: ViewState): void {
    this.viewGesture(before, {
      name: this.text.message("viewCubeStep"),
      regenerates: true,
      resumes: true,
    })
  }

  /** The read-only variables SETVAR reads from the runtime. */
  private inquiry(): Inquiry {
    const area = this.tools.get("measurearea")
    const dist = this.tools.get("measure")
    const { control, auto, combine, layer } = this.history.settings
    return {
      area: area instanceof MeasureTool ? area.lastArea() : 0,
      perimeter: area instanceof MeasureTool ? area.lastPerimeter() : 0,
      distance: dist instanceof MeasureTool ? dist.lastDistance() : 0,
      cleanScreenState: this.cleanScreen ? 1 : 0,
      ribbonState: this.ribbonOpen ? 1 : 0,
      undoControl:
        (control === "none" ? 0 : 1) +
        (control === "one" ? 2 : 0) +
        (auto ? 4 : 0) +
        (this.history.undoGroupOpen() ? 8 : 0) +
        (combine ? 16 : 0) +
        (layer ? 32 : 0),
    }
  }

  /** NAVVCUBE: shows or hides the ViewCube; saved in the drawing, never undone. */
  setViewCubeVisible(visible: boolean): void {
    const viewCube = this.document.getSettings().viewCube
    this.document.setViewCube({ ...viewCube, visible })
  }

  /**
   * The ViewCube's UCS menu: the WCS (`null`) or a saved UCS by name, run as
   * UCS World or UCS NAmed Restore, echoed and undone like them.
   */
  restoreUcs(name: string | null): boolean {
    if (!this.runCommand("_UCS")) return false
    if (name === null) return this.invokeToolOption("_World")
    if (!this.invokeToolOption("_NAmed")) return false
    if (!this.invokeToolOption("_Restore")) return false
    this.dynamicInput.setText("name", name)
    this.commitDynamicInput()
    return true
  }

  private get cubeContext(): CubeContext {
    return {
      viewport: this.viewport,
      document: this.document,
      selection: this.selection,
    }
  }

  /** The ViewCube's projection, rebuilt only when the camera's axes or the UCS change. */
  private viewCubeState(): ViewCubeUi {
    const { direction, right } = this.viewport
    const { ucs, viewCube } = this.document.getSettings()
    const cached = this.viewCubeCache
    if (
      cached &&
      cached.direction === direction &&
      cached.right === right &&
      cached.ucs === ucs &&
      cached.settings === viewCube
    ) {
      return cached.ui
    }
    const ui = viewCubeUi(this.cubeContext)
    this.viewCubeCache = { direction, right, ucs, settings: viewCube, ui }
    return ui
  }

  /**
   * What the prompt may suggest: FROM only where a point is asked, as at
   * `Command:` it is an unknown command — and in Russian its `ОТ` there is
   * ОТРЕЗОК's alias, which its row would run under FROM's description.
   */
  private suggestibleCommands(): CommandInfo[] {
    if (this.wantsPoint()) return this.commandInfos
    return this.commandInfos.filter(
      (info) => !this.commands.get(info.id)?.modifier
    )
  }

  /** Completes the prompt to the best autocomplete match (Tab). */
  completeCommandLine(): void {
    const [best] = matchCommands(
      this.suggestibleCommands(),
      this.commandLine.getBuffer(),
      1
    )
    if (!best) return
    this.setCommandLineText(best.name)
  }

  /** Walks previously run commands into the prompt (Arrow Up/Down). */
  recallCommand(direction: -1 | 1): void {
    this.commandLine.recall(direction)
    this.invalidateState()
  }

  /**
   * A key pressed in the command line's own field, which types its text
   * through `setCommandLineText`: whether the engine took the key. Unlike
   * on the drawing, Enter and Space with nothing typed answer the prompt,
   * the arrows recall at any prompt, and Escape only steps out: the typed
   * text, then the expanded history, then the field, to the drawing.
   */
  commandLineKey(key: string): boolean {
    const typed = this.commandLine.getBuffer()
    // A name that holds spaces (UCS's Save, desktop ucs/d05) takes one
    // after what is typed, and a text any (TEXT's `HELLO WORLD`, leading
    // spaces too, text/p155): the field types it.
    if (
      key === " " &&
      (this.takesFreeText() || (typed.trim() !== "" && this.takesSpaces()))
    ) {
      return false
    }
    if (key === "Enter" || key === " ") {
      this.submitCommandLine()
    } else if (key === "Tab" && typed !== "") {
      this.completeCommandLine()
    } else if (key === "ArrowUp" || key === "ArrowDown") {
      this.recallCommand(key === "ArrowUp" ? -1 : 1)
    } else if (key === "Escape") {
      if (typed !== "") this.setCommandLineText("")
      else if (this.commandHistoryOpen) this.setCommandHistoryOpen(false)
      else this.host.focusSurface()
    } else {
      return false
    }
    return true
  }

  /**
   * Types `line` in the command window, key by key, and presses Enter, as a
   * user typing there does: Space is Enter too, except in a text (TEXT's, an
   * attribute's value) and after the start of a name that holds spaces, so
   * one line can hold a command and its answers, as a line of an AutoCAD
   * script file can (`CIRCLE 50,25 10`). Stops at the first answer the
   * command window answers with an error, the rest of the line untyped.
   */
  keyIn(line: string): KeyedInLine {
    return keyInLine(
      line,
      this.commandLine,
      (text) => this.setCommandLineText(text),
      (key) => this.commandLineKey(key)
    )
  }

  /**
   * The command window's close button: Ctrl+9's hide, the running command
   * cancelled and `_commandlinehide` written. WHY Ctrl+9's macro: the
   * button's own is unread, and AutoCAD asks first (`Do you want to close
   * the Command Line window?`, desktop workspace/d04-1), which is Missing.
   * Hidden, the line shows only while something is typed: the button drops
   * that text, and the line goes with it.
   */
  closeCommandLine(): void {
    if (this.commandLineVisible) this.runCommandLineMacro()
    else this.setCommandLineText("")
  }

  /**
   * A pick in the command window's Recent Commands, which "reinitiates" the
   * command (the help's "To Work With Entering Commands"): the running one
   * cancelled, then `name` run as typed.
   */
  runRecentCommand(name: string): boolean {
    if (this.activeTool.id !== "select") this.cancelCommand()
    return this.runCommand(name)
  }

  /** Shows or hides the command prompt (AutoCAD's Ctrl+9). */
  toggleCommandLine(): void {
    this.commandLineVisible = !this.commandLineVisible
    if (!this.commandLineVisible) this.commandHistoryOpen = false
    this.invalidateState()
  }

  /**
   * Expands or collapses the command history above the prompt (F2, or the
   * arrow at the prompt's end). Expanding shows a hidden prompt too.
   */
  setCommandHistoryOpen(open: boolean): void {
    if (this.commandHistoryOpen === open) return
    this.commandHistoryOpen = open
    if (open) this.commandLineVisible = true
    this.invalidateState()
  }

  toggleCommandHistory(): void {
    this.setCommandHistoryOpen(!this.commandHistoryOpen)
  }

  /**
   * Clean Screen (CLEANSCREENON / CLEANSCREENOFF, Ctrl+0): hides the palette
   * panel and closes the ribbon, and keeps the Quick Access Toolbar, the
   * command line and the status bar. Off, the ribbon is as it was when it
   * came on, whatever RIBBON or RIBBONCLOSE did meanwhile (desktop
   * workspace/d11, d13). A host's switch: no undo step.
   */
  setCleanScreen(on: boolean): void {
    this.applyCleanScreen(on)
    this.ribbonMovedFrom = null
  }

  private applyCleanScreen(on: boolean): void {
    if (this.cleanScreen === on) return
    this.cleanScreen = on
    this.cleanScreenPalettes = []
    if (on) this.ribbonBeforeCleanScreen = this.ribbonOpen
    const ribbon = on ? false : this.ribbonBeforeCleanScreen
    if (ribbon !== this.ribbonOpen) {
      this.ribbonMovedFrom ??= this.ribbonOpen
      this.ribbonOpen = ribbon
    }
    this.invalidateState()
  }

  /**
   * The step of the ribbon's change a Clean Screen step made, run, undone or
   * redone: AutoCAD closes and opens the ribbon with RIBBONCLOSE and RIBBON,
   * steps of their own after it, which U names and leaves as they are; one
   * made by U drops what REDO would redo (desktop workspace/d10–d12). An
   * UNDO of several steps that leaves the ribbon as it found it makes none
   * (unprobed).
   */
  private recordRibbonStep(): void {
    const from = this.ribbonMovedFrom
    this.ribbonMovedFrom = null
    if (from === null || from === this.ribbonOpen) return
    const open = this.ribbonOpen
    const [name] = this.text.commandNames(open ? "RIBBON" : "RIBBONCLOSE")
    this.history.recordEmpty(name)
  }

  /**
   * RIBBON and RIBBONCLOSE: no echo, and a step U names as invoked that U
   * and REDO leave as they are — the ribbon stays as the command left it
   * (desktop workspace/d09). With Clean Screen on, RIBBON shows the ribbon
   * and Clean Screen stays (d12). Run by a menu's macro it is the menu's
   * empty step, `GROUP RIBBONCLOSE` (desktop 2026-11-27, the ribbon's own
   * Close).
   */
  ribbonStep(open: boolean): void {
    if (this.ribbonOpen !== open) {
      this.ribbonOpen = open
      this.invalidateState()
    }
    const [name] = this.text.commandNames(open ? "RIBBON" : "RIBBONCLOSE")
    this.history.recordEmpty(
      this.inMenuGroup
        ? this.text.message("emptyMenuStep", { command: name })
        : (this.startingName ?? name)
    )
  }

  /**
   * The ribbon's right-click menu's Close (AcWindows' RibbonMenuClose), a
   * macro as `^C^C_RibbonClose`: the running command cancelled and
   * `_RibbonClose` written, RIBBONCLOSE run (desktop 2026-11-26, rc-close:
   * `Specify next point or [Undo]: *Cancel*`, then `Command: _RibbonClose`).
   * A menu's step, as an accelerator's, U naming it `GROUP RIBBONCLOSE` and
   * leaving the ribbon closed (desktop 2026-11-27).
   */
  closeRibbon(): void {
    if (this.ribbonOpen) this.runAccelerator("RIBBONCLOSE", "_RibbonClose")
  }

  /**
   * The tool whose contextual tab shows: the running command's, also while a
   * transparent one runs inside it (its tab stays, as ARRAYCREATION does).
   */
  private contextualTool(): Tool {
    return this.suspendedStack[0]?.tool ?? this.activeTool
  }

  /**
   * A contextual tab opening takes the front (its rule's `Activate="True"`,
   * AcContextualTabSelectorRules.xaml); closing, it gives the front back to
   * the tab it took it from, unless another was picked meanwhile.
   */
  private followContextualTab(): void {
    const id = this.contextualSource()?.id ?? null
    if (id === this.ribbonContextual) return
    const was = this.ribbonContextual
    this.ribbonContextual = id
    if (was === null) this.ribbonTabBeforeContextual = this.ribbonTab
    if (id !== null) this.ribbonTab = id
    else if (this.ribbonTab === was) {
      this.ribbonTab = this.ribbonTabBeforeContextual
    }
  }

  /**
   * What the contextual tab shows: the running command's, or at `Command:`
   * the selection's (`selectionContextualTab`).
   */
  private contextualSource(): ContextualTabSource | null {
    const tool = this.contextualTool()
    if (tool.contextualTab) return tool.contextualTab(this.toolContext)
    return this.activeTool.id === "select" && this.suspendedStack.length === 0
      ? selectionContextualTab(this.document, this.selection.toArray())
      : null
  }

  /** The contextual tab's values, worded as the command's prompts write them. */
  private contextualTabUi(): ContextualTab | null {
    const source = this.contextualSource()
    if (!source) return null
    const settings = this.document.getSettings()
    const fields: Partial<Record<ContextualFieldId, ContextualFieldUi>> = {}
    for (const field of source.fields) {
      fields[field.id] = field.varies
        ? { text: "", disabled: field.disabled === true, varies: true }
        : {
            text:
              field.kind === "count"
                ? String(field.value)
                : withoutTrailingZeros(
                    field.kind === "angle"
                      ? formatAngle(field.value, settings)
                      : field.kind === "factor"
                        ? field.value.toFixed(4)
                        : formatLength(field.value, settings)
                  ),
            disabled: field.disabled === true,
          }
    }
    return {
      id: source.id,
      fields,
      toggles: source.toggles ?? {},
      method: source.method ?? null,
      pattern: source.pattern ?? null,
      textStyle: source.textStyle ?? null,
      attachment: source.attachment ?? null,
    }
  }

  /**
   * A contextual tab's control acting on the running command as its prompt
   * would take it (`Tool.editContextual`): no echo, as the tab's fields are
   * bound to the command's values, not typed at its prompt; a value its
   * prompt refuses changes nothing and says nothing, the box showing the
   * value again (desktop 2026-11-26, arr-zero, arr-abc: Columns 0 and `abc`
   * back to 5, no line written). Close ends the command as its prompt's eXit
   * or Enter does. Nothing while a transparent command runs inside it. At
   * `Command:`, the selection's tab (`editSelectionTab`).
   */
  editContextualTab(edit: ContextualEdit): void {
    if (this.suspendedStack.length > 0) return
    if (!this.activeTool.contextualTab) {
      if (this.activeTool.id !== "select") return
      const tab = selectionContextualTab(
        this.document,
        this.selection.toArray()
      )
      if (!tab) return
      if (tab.id === "hatchEditor") {
        this.editHatchSelection(edit)
        return
      }
      // A locked array is left out as the Properties palette leaves it, its
      // rows being the tab's (what AutoCAD's tab does there is unverified).
      if (
        editSelectionTab(
          this.document,
          this.editableIds("selection"),
          this.history,
          edit
        )
      ) {
        this.invalidateState()
        this.host.requestRender()
      }
      return
    }
    // A style picked with text in the editor is asked about first, as
    // AutoCAD's task dialog does; with the editor empty it applies at once
    // (desktop, 2026-11-26).
    if (
      "textStyle" in edit &&
      edit.textStyle !==
        this.activeTool.contextualTab?.(this.toolContext)?.textStyle &&
      (this.activeTool.editorHoldsText?.(this.toolContext) ?? false)
    ) {
      this.textStyleChange = edit.textStyle
      this.invalidateState()
      this.host.requestRender()
      return
    }
    this.applyContextualEdit(edit)
  }

  /**
   * A Hatch Editor control: `'_-hatchedit` run on the selected hatches as a
   * menu macro, its answers typed in turn (`hatchEditorAnswers`), a step U
   * names `'-HATCHEDIT GROUP` (desktop sel-hatch-ansi32); Scale sets the
   * scale with nothing written (`editHatchScale`); Close Hatch Editor
   * is its `^R^C^C_-HATCHEDIT _CA` (MM_1932), which drops them. After any
   * other the hatches stay selected and the tab open, as the desktop's did
   * after a pattern (sel-hatch-ansi32), where a command run here drops the
   * selection as it ends.
   */
  private editHatchSelection(edit: ContextualEdit): void {
    if ("close" in edit) {
      this.runMacroAnswering("-HATCHEDIT", "_-HATCHEDIT", "_CA")
      return
    }
    // Hatches all on a locked layer are left as the Properties palette leaves
    // them: -HATCHEDIT would ask for a set again, and the macro's answers
    // would land there (what AutoCAD's tab does then is unverified).
    if (this.editableIds("selection").length === 0) return
    const ids = this.selection.toArray()
    const tool = this.tools.get("hatchedit")
    const answers = hatchEditorAnswers(
      this.document,
      ids,
      edit,
      tool instanceof HatchEditTool ? tool.lastPatternUsed() : "ANSI31"
    )
    if ("field" in edit && edit.field === "hatchScale") {
      if (
        editHatchScale(
          this.document,
          this.editableIds("selection"),
          this.history,
          edit.text
        )
      ) {
        this.invalidateState()
        this.host.requestRender()
      }
      return
    }
    if (!answers) return
    this.runTransparentMacro("-HATCHEDIT")
    for (const answer of answers) {
      if (this.activeTool.id === "select") break
      this.setCommandLineText(answer)
      this.submitCommandLine()
    }
    if (this.activeTool.id !== "select") return
    this.selection.set(ids.filter((id) => this.document.get(id) !== undefined))
    this.invalidateState()
    this.host.requestRender()
  }

  /**
   * `Multiline Text - Text Style Change`'s answer: Yes applies the style
   * picked, No leaves the text as it was (desktop, 2026-11-26). Its `Always
   * change the text style` is not offered.
   */
  answerTextStyleChange(answer: "yes" | "no"): void {
    const style = this.textStyleChange
    if (style === null) return
    this.textStyleChange = null
    if (answer === "yes") this.applyContextualEdit({ textStyle: style })
    this.invalidateState()
  }

  private applyContextualEdit(edit: ContextualEdit): void {
    const context = this.toolContext
    // A field's value is refused as its prompt would refuse it, only the
    // words dropped. Nothing else is quieted: Close Hatch Creation is Enter,
    // and says `Unable to hatch the boundary.` as Enter does.
    const quiet =
      "field" in edit
        ? new Proxy(context, {
            get: (target, key) =>
              key === "report"
                ? (...[text, kind]: Parameters<ToolContext["report"]>) => {
                    if (kind !== "error") target.report(text, kind)
                  }
                : Reflect.get(target, key),
          })
        : context
    const outcome = this.activeTool.editContextual?.(edit, quiet) ?? "unhandled"
    if (outcome === "unhandled") return
    if (outcome === "end") {
      this.resetTracking()
      this.returnToNeutralTool()
    }
    this.invalidateState()
    this.host.requestRender()
  }

  /** The ribbon's tab in front: the host's choice, kept for the session. */
  setRibbonTab(tab: string): void {
    if (this.ribbonTab === tab) return
    this.ribbonTab = tab
    this.invalidateState()
  }

  /**
   * The member a ribbon drop-down shows and runs from now on, as the host
   * names both: the one last picked from its list, for the session.
   */
  setRibbonMember(dropDown: string, member: string): void {
    if (this.ribbonMembers[dropDown] === member) return
    this.ribbonMembers = { ...this.ribbonMembers, [dropDown]: member }
    this.invalidateState()
  }

  /**
   * The status bar's Clean Screen: no echo, and a step U names CLEANSCREENON
   * or CLEANSCREENOFF (desktop workspace/d01), the ribbon's after it.
   */
  toggleCleanScreen(): void {
    const on = !this.cleanScreen
    const command = on ? "CLEANSCREENON" : "CLEANSCREENOFF"
    const idle = this.activeTool.id === "select"
    if (idle) {
      this.commandStarts(command)
      this.history.nameCommand(this.text.commandNames(command)[0])
    }
    try {
      this.cleanScreenStep(on)
    } finally {
      if (idle) this.history.nameCommand(null)
    }
  }

  /**
   * CLEANSCREENON / CLEANSCREENOFF run: a step U names as invoked and U and
   * REDO toggle back, one that changes nothing too (probes workspace/p306,
   * p316). Program state, never the drawing's, so it marks nothing to save.
   */
  cleanScreenStep(on: boolean): void {
    this.history.execute(
      new SessionSettingCommand(
        (value: boolean) => this.applyCleanScreen(value),
        this.cleanScreen,
        on
      )
    )
    // Ctrl+0's macro is one group, the ribbon's change in it: U names it
    // `CLEANSCREENON GROUP` alone (desktop workspace/d04).
    if (this.inMenuGroup) this.ribbonMovedFrom = null
    else this.recordRibbonStep()
  }

  /**
   * acad.cuix's Delete key, `^C^C_erase;`: objects selected at the Command
   * prompt are erased by ERASE run as typed, so its echo carries the count, U
   * names it and Enter repeats it (desktop erase/d11). A grip edit under way
   * is a command, as for the right button, and keeps the key.
   */
  deleteSelection(): void {
    // acad.cuix's Delete, echoed `_.erase` (desktop erase/d11).
    if (this.deletes()) this.runCommandAs("_ERASE", { echo: "_.erase" })
  }

  private deletes(): boolean {
    return (
      !this.selection.isEmpty() &&
      this.activeTool.id === "select" &&
      !(this.activeTool.wantsSnap?.() ?? false)
    )
  }

  /**
   * NEW and QNEW: a blank drawing in place of this one, as one undo step (see
   * `NewDrawingCommand`), seen from the default view. A running command ends
   * first, as a menu's `^C^C` ends it in AutoCAD.
   */
  newDrawing(): void {
    this.endCommands()
    this.lastPoint = vec3(0, 0, 0)
    this.selection.clear()
    this.resetTracking()
    this.history.execute(new NewDrawingCommand())
    this.drawingName = null
    this.newDrawings += 1
    // WHY outside the command: AutoCAD's NEW opens another document, so
    // nothing takes the old one's unsaved values back, and undoing NEW here
    // brings the drawing back without them (RECTANG-D42).
    this.startDrawingValues()
    this.viewport.pushHistory()
    this.viewport.reset()
  }

  /**
   * What AutoCAD keeps per drawing without saving it (CIRCLERAD, OFFSETDIST,
   * HPNAME, UNDOCTL…) starts again with the drawing NEW makes or a file
   * opened (rectang/p301, p305, p309–p311, p314, p315; RECTANG-D41).
   */
  private startDrawingValues(): void {
    this.history.resetSettings()
    for (const tool of this.tools.values()) tool.onNewDrawing?.()
  }

  /**
   * Takes back the last command. `said`: as the U command, which writes what
   * it took back (see {@link takeBack}).
   */
  undo(said = false): void {
    // Undo with a command running ends it first, so what it drew goes as one
    // step: "Click Undo on the Quick Access toolbar to cancel the entire series
    // of line segments".
    if (this.activeTool.id !== "select") this.endCommands()
    if (this.history.settings.control === "none") {
      if (said) this.commandLine.write("info", this.text.message("uDisabled"))
      return
    }
    this.takeBack(1, said)
  }

  /**
   * A tool's own Undo ({@link ToolContext.undoTo}). Taking back the change
   * that queued a regeneration does it there and then, as the console's U
   * after 'LTSCALE writes `Regenerating model.` and nothing more once LINE
   * ends (line/p117).
   */
  private undoTo(depth: number): boolean {
    const taken = this.history.undoTo(depth).length > 0
    // WHY no ribbon step: inside the command, the step a Clean Screen there
    // made (the status bar's) goes back with it; unprobed.
    this.ribbonMovedFrom = null
    if (taken && this.regenQueued && this.regenQueuedAt > depth) {
      this.regenQueued = false
      this.sayRegenerating()
    }
    return taken
  }

  /** A tool's own step back (`ctx.undo`), the ribbon's as {@link undoTo}'s. */
  private undoInCommand(): boolean {
    const taken = this.history.undo() !== null
    this.ribbonMovedFrom = null
    return taken
  }

  /**
   * Takes back `count` steps, or back to the last mark (UNDO Back), stopping
   * at a mark, which goes, and at the start of a group UNDO BEgin opened,
   * which stays. `said`: writing what AutoCAD 2023's console writes — the
   * names on one line (`CIRCLE LINE`, `GROUP CIRCLE LINE`, then ` Regenerating
   * model.` once if one regenerated), then `Mark encountered`, `Start of Group
   * encountered.`, or, with nothing left, `Everything has been undone` — and
   * `Nothing to undo` when the last one already said so.
   */
  private takeBack(count: number | "mark", said: boolean): void {
    const names: string[] = []
    let regenerates = false
    let taken = 0
    let stop: "mark" | "group" | "bottom" | null = null
    while (count === "mark" || taken < count) {
      if (this.history.atUndoGroupStart()) {
        stop = "group"
        break
      }
      const step = this.history.undo()
      if (!step) {
        stop = "bottom"
        break
      }
      taken += 1
      if (step.kind === "mark") {
        stop = "mark"
        break
      }
      const name = this.stepName(step, true)
      if (name !== null) names.push(name)
      regenerates ||= step.regenerates
    }
    if (
      stop === null &&
      !this.startSteps &&
      !this.history.canUndo() &&
      !this.history.atUndoGroupStart()
    ) {
      stop = "bottom"
    }
    if (taken > 0) this.selection.clear()
    const nothing = taken === 0 && stop === "bottom" && this.reachedBottom()
    if (said) {
      if (names.length > 0) {
        const regen = this.text.message("regeneratingModel")
        const line = names.join(" ")
        this.commandLine.write(
          "info",
          regenerates && this.regenerationSaid() ? `${line} ${regen}` : line
        )
      }
      const ending =
        stop === "mark"
          ? "markEncountered"
          : stop === "group"
            ? "startOfGroup"
            : stop === "bottom"
              ? nothing
                ? "nothingToUndo"
                : "everythingUndone"
              : null
      if (ending) this.commandLine.write("info", this.text.message(ending))
    }
    // After `Everything has been undone`, as AutoCAD writes it (d10).
    this.recordRibbonStep()
    // An undo that finds nothing leaves REDO the one before it (acc/h3).
    if (nothing) return
    // Stopped at a group's start with nothing taken, REDO and MREDO find
    // `Nothing to redo` (acc/n26); at the bottom, REDO is refused.
    this.undoing =
      taken > 0 || stop === "group"
        ? { undid: taken, bottom: stop === "bottom" }
        : "bottom"
  }

  /**
   * Puts what the ending command did to the view into the open undo group,
   * from when a tool that changes it started (ZOOM, PAN, -PAN, -VIEW,
   * VPOINT, PLAN, 3DORBIT, typed or transparent), unless the view and ZOOM
   * Previous's list are where they were: the run is a step all the same.
   * The wheel, the wheel button and the ViewCube make steps of their own
   * ({@link viewGesture}). Returns whether it did.
   */
  private recordView(): boolean {
    const before = this.viewBefore
    this.viewBefore = null
    if (before === null) return false
    const after = this.viewport.saveView()
    if (sameView(before, after)) return false
    const change = new ViewChangeCommand(this.viewport, before, after)
    // WHY: U and REDO of a view step say `Regenerating model.` only when its
    // line of sight or twist turned: never after a ZOOM, nor after PLAN in plan or
    // -VIEW to the view shown, though their runs said it (view/p337, p339,
    // p349, p350, p369). A twist alone turns too (p386).
    if (change.turns()) this.history.markRegenerated()
    this.history.execute(change)
    return true
  }

  /**
   * The undo step of a view gesture made since `before` — a wheel burst, the
   * wheel button, the ViewCube —, which AutoCAD 2027 records as a command
   * (desktop view/d01, d02, d05): at the Command prompt a step of its own,
   * named, joined as typed ZOOMs are when it `combines`; inside a command an
   * entry of its step, which its Undo takes back with the segment before it
   * (as a transparent ZOOM's, VIEW-D43), or none where the running command
   * changes the view itself and takes it in its own. Whether it made one.
   */
  private viewGesture(before: ViewState, gesture: ViewGesture): boolean {
    const after = this.viewport.saveView()
    if (sameView(before, after)) return false
    const change = new ViewChangeCommand(this.viewport, before, after)
    if (this.activeTool.id !== "select") {
      if (gesture.regenerates) this.regenerateView()
      const recorded = this.viewBefore === null
      if (recorded) this.history.execute(change)
      if (gesture.resumes) {
        this.writeResuming()
        this.activeTool.onAskAgain?.(this.toolContext)
      }
      return recorded
    }
    this.undoing = null
    this.history.beginGroup()
    this.history.nameCommand(gesture.name)
    try {
      if (gesture.regenerates) this.regenerateView()
      this.history.execute(change)
      this.history.endGroup(
        gesture.combines ? { withLast: this.zoomCombines } : undefined
      )
    } finally {
      this.history.nameCommand(null)
    }
    this.zoomCombines = gesture.combines === true
    return true
  }

  /**
   * A view's own regeneration (3DORBIT's, the ViewCube's): `Regenerating
   * model.` at once, inside another command too, and on U and REDO whether
   * its line of sight turned or not (desktop view/d04, d05, VIEW-D62).
   */
  private regenerateView(): void {
    this.history.markRegenerated()
    this.sayRegenerating()
  }

  /**
   * WHY: AutoCAD says `Regenerating model.` — a run, its U, UNDO, REDO and
   * MREDO alike — only when 2D Wireframe is the style after it; in Hidden
   * or Conceptual REGEN, -VIEW, PLAN, ZOOM and -VPOINT are silent, and U
   * from Hidden back to 2D Wireframe speaks (solid-inquiry/p205–p207,
   * p214, p219, p220, desktop d01).
   */
  private regenerationSaid(): boolean {
    return this.document.getSettings().visualStyle === "2dWireframe"
  }

  private sayRegenerating(): void {
    if (this.regenerationSaid()) {
      this.commandLine.write("info", this.text.message("regeneratingModel"))
    }
  }

  /** Whether the last undo already said `Everything has been undone`. */
  private reachedBottom(): boolean {
    const undoing = this.undoing
    return (
      undoing === "bottom" ||
      (undoing !== null && typeof undoing === "object" && undoing.bottom)
    )
  }

  /**
   * Does again what the last undo took back. `said`: as the REDO command,
   * which only follows a U or UNDO that took something back, and does it all
   * again, writing what it did (see {@link doAgain}), as AutoCAD 2023's
   * console does (acc/s5, x1, x11, n19).
   */
  redo(said = false): void {
    const undoing = this.undoing
    if (said && this.history.settings.control === "none") {
      this.commandLine.write(
        "info",
        this.text.message("redoDisabled", { command: "redo" })
      )
      return
    }
    if (said && (undoing === null || typeof undoing === "string")) {
      const refused =
        undoing === "bottom" || (undoing === "redid" && this.history.canRedo())
      this.commandLine.write(
        "info",
        this.text.message(refused ? "redoMustFollowUndo" : "nothingToRedo")
      )
      return
    }
    this.doAgain(
      said && undoing !== null && typeof undoing === "object"
        ? undoing.undid
        : 1,
      said
    )
  }

  /**
   * MREDO: `count` of the steps the undos took back, all of them, or the
   * last undo's, done again whatever ran since among U, UNDO, REDO and
   * MREDO, as AutoCAD 2023's console does (acc/m1–m18, n1–n30). Last once
   * the last undo is done again says so; after an undo that found nothing,
   * nothing.
   */
  private redoMany(count: number | "all" | "last"): void {
    const undoing = this.undoing
    let steps: number
    if (count === "last") {
      if (undoing === "bottom") return
      if (undoing === null || typeof undoing === "string") {
        this.commandLine.write("info", this.text.message("alreadyRedone"))
        return
      }
      steps = undoing.undid
    } else steps = count === "all" ? Infinity : count
    // An undo that found nothing leaves MREDO `Everything has been redone`
    // (acc/n22, n27).
    if (!this.history.canRedo() && undoing === "bottom") {
      this.commandLine.write("info", this.text.message("everythingRedone"))
      return
    }
    this.doAgain(steps, true)
  }

  /**
   * Redoes up to `count` steps. `said`: writing their names on one line —
   * with ` Regenerating model.` after them while more is left to redo —,
   * then `Everything has been redone` and the regeneration on a line of its
   * own once nothing is (acc/m12, n2, n3, n19, n24), or `Nothing to redo`.
   */
  private doAgain(count: number, said: boolean): void {
    try {
      const names: string[] = []
      let regenerates = false
      let done = 0
      for (; done < count; done++) {
        const step = this.history.redo()
        if (!step) break
        const name = this.stepName(step, false)
        if (name !== null) names.push(name)
        regenerates ||= step.regenerates
      }
      if (done > 0) {
        this.selection.clear()
        this.undoing = "redid"
      }
      if (!said) return
      if (done === 0) {
        this.commandLine.write("info", this.text.message("nothingToRedo"))
        return
      }
      const all = !this.history.canRedo()
      const regen = this.text.message("regeneratingModel")
      regenerates &&= this.regenerationSaid()
      if (names.length > 0) {
        const line = names.join(" ")
        this.commandLine.write(
          "info",
          regenerates && !all ? `${line} ${regen}` : line
        )
      }
      if (!all) return
      this.commandLine.write("info", this.text.message("everythingRedone"))
      if (regenerates) this.commandLine.write("info", regen)
    } finally {
      // A REDO of a Clean Screen step moves the ribbon again, a step as its
      // U's is (by analogy with d10: unprobed).
      this.recordRibbonStep()
    }
  }

  /**
   * How U and REDO name a step: its command (`LINE`), consecutive ZOOMs or
   * a group with its commands, last first when taken back (`ZOOM 'ZOOM`,
   * `GROUP CIRCLE LINE`); an edit made outside a command by where it was
   * made (`CHPROP`, `Grip Edit`, `DROPGEOM GROUP`); a mark, or CECOLOR set
   * from a drop-down, nothing (desktop properties/d05-3).
   */
  private stepName(step: Step, undone: boolean): string | null {
    if (step.kind === "mark") return null
    const names = undone ? [...step.names].reverse() : step.names
    if (step.kind === "command") {
      return names.length > 0 ? names.join(" ") : step.name
    }
    return [this.text.message("undoGroup"), ...names].join(" ")
  }

  /**
   * A step as the Quick Access Toolbar's Undo and Redo lists name it
   * (desktop, 2026-11-25): the command that made it as U names it, without
   * the dash or apostrophe before it, its first letter capital and the rest
   * small (`Line` for `L` and `_LINE`, `Layer` for `-LAYER`, `Ltscale`; es
   * `Linea`, `Capa`), joined ZOOMs by the first (`Zoom`); a group UNDO BEgin
   * and End made `Group of commands` (acadres 4860), a mark `- Mark -`
   * (4861). One U names nothing (CECOLOR from a drop-down) is an empty row:
   * unverified.
   */
  private listedStep(step: Step): string {
    if (step.kind === "mark") return this.text.message("undoListMark")
    if (step.kind === "group") return this.text.message("undoListGroup")
    const name = (step.names[0] ?? step.name ?? "").replace(/^[-'._]+/, "")
    return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase()
  }

  /**
   * Undo ▾'s and Redo ▾'s rows, named again only when the history or the
   * language has changed: the state is built on every pointer move.
   */
  private quickAccessSteps(): {
    readonly undo: readonly string[]
    readonly redo: readonly string[]
  } {
    const { revision } = this.history
    const kept = this.stepLists
    if (kept?.revision === revision && kept.text === this.text) return kept
    this.stepLists = {
      revision,
      text: this.text,
      undo: this.history.undoable().map((step) => this.listedStep(step)),
      redo: this.history.redoable().map((step) => this.listedStep(step)),
    }
    return this.stepLists
  }

  /**
   * The Quick Access Toolbar's Undo, and the row of its list `count` down:
   * `_.undo` answered `count`, the running command cancelled first (desktop,
   * 2026-11-25: `*Cancel*`, `_.undo`, `…<1>: 1 LINE`; the third row `3`).
   */
  undoSteps(count: number): void {
    this.runStepsMacro("_UNDO", "_.undo", count)
  }

  /** Its Redo, and the row of its list `count` down: `_.mredo` answered `count`. */
  redoSteps(count: number): void {
    this.runStepsMacro("_MREDO", "_.mredo", count)
  }

  private runStepsMacro(command: string, echo: string, count: number): void {
    if (this.activeTool.id !== "select") this.cancelCommand()
    if (!this.runCommandAs(command, { echo })) return
    this.setCommandLineText(String(count))
    this.submitCommandLine()
  }

  /** UNDO's own operations, for its tool. */
  private readonly undoHistory: UndoHistory = {
    takeBack: (count) => this.takeBack(count, true),
    redo: (count) => this.redoMany(count),
    backStops: () => this.history.hasMark() || this.history.undoGroupOpen(),
    mark: () => {
      this.history.mark()
      this.undoing = null
    },
    begin: () => {
      this.history.openUndoGroup()
      this.undoing = null
    },
    end: () => {
      this.history.closeUndoGroup()
      this.undoing = null
    },
    settings: () => this.history.settings,
    configure: (changes) => {
      this.history.configure(changes)
      // What None and One drop leaves U `Nothing to undo` (acc/h1, k4).
      if (changes.control === "none" || changes.control === "one") {
        this.undoing = "bottom"
        this.startSteps = false
      }
    },
  }

  zoomIn(): void {
    this.viewport.pushHistory()
    this.viewport.zoomAt(this.viewportCenterScreen(), 1.2)
  }

  zoomOut(): void {
    this.viewport.pushHistory()
    this.viewport.zoomAt(this.viewportCenterScreen(), 1 / 1.2)
  }

  resetView(): void {
    this.viewport.pushHistory()
    this.viewport.reset()
  }

  /** AutoCAD's ZOOM Previous. Returns whether an earlier view existed. */
  zoomPrevious(): boolean {
    return this.viewport.restorePrevious()
  }

  zoomToFit(padding: number = EXTENTS_MARGIN_PX): void {
    this.viewport.pushHistory()
    const bounds = entitiesViewBounds(
      this.document.getEntities(),
      this.viewport,
      this.document.blockLookup()
    )
    if (!bounds) {
      this.viewport.reset()
      return
    }
    this.viewport.zoomToViewBounds(bounds.min, bounds.max, padding)
  }

  /** Frames a world rectangle: ZOOM Window, given its corners. */
  zoomToBounds(bounds: Bounds, padding = 0): void {
    this.viewport.pushHistory()
    this.viewport.zoomToBounds(bounds.min, bounds.max, padding)
  }

  /** Object snap, by F3 or the status bar. */
  toggleSnap(): void {
    this.toggleAid(() => this.snapping.toggleActive())
    this.echoAid("osnapMode", this.snapping.isActive())
  }

  setSnapEnabled(type: SnapType, enabled: boolean): void {
    this.snapping.setEnabled(type, enabled)
  }

  /** Opens the object-snap override menu at the given screen position. */
  private openSnapOverrideMenu(screen: Vec2): void {
    this.snapOverrideMenu = screen
    this.invalidateState()
    this.host.requestRender()
  }

  /**
   * Forces a single object snap (or `"none"`) for the next point — the choice
   * made in the override menu. Closes the menu and refreshes the snap at the
   * position it was opened so the forced marker shows immediately.
   */
  setSnapOverride(
    override: SnapType | "none",
    typed: string = OSNAP_MENU_ANSWERS[override].macro
  ): void {
    const at =
      this.snapOverrideMenu ?? this.shortcutMenu?.at ?? this.lastPointerScreen
    this.snapping.setOverride(override)
    const given = this.text.snapOverride(typed, OSNAP_MENU_ANSWERS[override].to)
    // At a point filter's `of`, on its line: `.X of _END of 99,1`.
    this.answerPrefix =
      this.filterOf() && this.answerPrefix !== null
        ? `${this.answerPrefix} ${given}`
        : given
    this.snapOverrideMenu = null
    this.shortcutMenu = null
    if (at) this.updateSnap(at)
    else this.invalidateState()
    this.host.requestRender()
    this.host.focusSurface()
  }

  /**
   * Tab at a point prompt: the next snap the objects under the cursor offer.
   * False when there is none to move to, so Tab keeps its other jobs.
   */
  cycleSnap(): boolean {
    if (!this.wantsPoint()) return false
    const at = this.lastPointerScreen
    if (at === null || !this.snapping.cycleNext()) return false
    this.updateSnap(at)
    this.host.requestRender()
    return true
  }

  /** Dismisses the override menu without forcing a snap. */
  closeSnapOverrideMenu(): void {
    if (this.snapOverrideMenu === null) return
    this.snapOverrideMenu = null
    this.invalidateState()
    this.host.requestRender()
    this.host.focusSurface()
  }

  /**
   * A right-click on the drawing, answered as AutoCAD's SHORTCUTMENU 11 does:
   * the Default or Edit menu with no command running, the Command menu while
   * the prompt offers options, otherwise Enter.
   */
  private rightClick(screen: Vec2): void {
    const response = rightClickResponse(
      this.activeTool.id === "select" &&
        !(this.activeTool.wantsSnap?.() ?? false),
      !this.selection.isEmpty(),
      this.fromRuns() ? 0 : offerOptions(this.activeTool, this.text).length
    )
    if (response === "enter") {
      this.pressEnter()
      return
    }
    this.shortcutMenu = { mode: response, at: screen }
    this.invalidateState()
    this.host.requestRender()
  }

  /** Dismisses the shortcut menu without choosing from it. */
  closeShortcutMenu(): void {
    if (this.shortcutMenu === null) return
    this.shortcutMenu = null
    this.invalidateState()
    this.host.requestRender()
    this.host.focusSurface()
  }

  /**
   * A fixed entry of the shortcut menu, chosen: what AutoCAD's item runs,
   * echoed as acad.cuix's macro (`_erase`) and, but for Undo, Redo, Repeat,
   * Enter and Cancel, in a group U names by the entry's label (`Erase
   * GROUP`, `GROUP Properties`; desktop workspace/d03, e01) and its key.
   */
  chooseShortcutMenuAction(action: ShortcutMenuAction): void {
    this.closeShortcutMenu()
    const command = SHORTCUT_MENU_COMMANDS[action]
    // An entry showing a key names the group by its label and that key,
    // glued: `PasteCtrl+V GROUP` (desktop clipboard/d05, e01).
    const label =
      this.text.message("shortcutMenuEntry", { entry: action }) +
      this.text.message("shortcutMenuEntryKey", { entry: action })
    if (action === "undo") this.runCommandAs("_U", {})
    else if (command !== undefined) {
      this.menuGroup(label, (step) =>
        this.runCommandAs(command, { echo: command.toLowerCase(), step })
      )
    } else if (action === "redo") this.runRedoMacro()
    // MM_1562 `'_pan`; the navigation bar's Pan writes `'PAN` (view/d07).
    else if (action === "pan") {
      this.menuGroup(label, (step) =>
        this.navigateAs("PAN", { echo: "'_pan", step })
      )
    } else if (action === "repeat") this.repeatLastCommand()
    else if (action === "enter") this.pressEnter()
    else if (action === "deselectAll") this.deselectAll(label)
    // Cancel is AutoCAD's ^C^C.
    else this.cancelCommand()
  }

  /**
   * The Edit menu's Deselect All, `^C^C^Pai_deselect ^P`: the menu's echo off,
   * so only its message, and a step U names `GROUP Deselect All` (desktop
   * workspace/d03, e01).
   */
  private deselectAll(label: string): void {
    this.commandStarts("AI_DESELECT")
    this.selection.clear()
    this.commandLine.write("info", this.text.message("everythingDeselected"))
    this.history.recordEmpty(
      this.text.message("emptyMenuStep", { command: label })
    )
    this.invalidateState()
  }

  /**
   * acad.cuix's Ctrl+Z: `_u` with no `^C^C`, so it is typed at the running
   * prompt — LINE's Undo keyword, a wrong point at its first point, and the
   * command goes on (desktop d09) — and at the Command prompt it runs U.
   */
  runUndoMacro(): void {
    this.setCommandLineText("_u")
    this.submitCommandLine()
  }

  /**
   * Help for the running command, or Help's start with none, as F1 (the
   * Function Key Reference) and the title bar's Help (acad.cuix `ID_Help`,
   * `'_help`, transparent) ask it of the host: a transparent command running
   * inside another is the one asked about. WHY nothing echoed where the
   * button's macro writes `'_help`: HELP is not a command here
   * (`docs/coverage/workspace.md`, F1), so the button does what F1 does.
   */
  help(): void {
    this.host.showHelp?.(
      this.activeTool.id === "select" ? null : toolCommand(this.activeTool)
    )
  }

  /** The command of the tooltip on screen, which F1 asks Help for; see `setTooltipHelp`. */
  private tooltipHelp: string | null = null

  /**
   * The command whose tooltip a host shows (a ribbon button's), or `null` once
   * it has gone: F1 then asks Help for it, before the running command's, as
   * the Function Key Reference's F1 "Displays Help for the active tooltip,
   * command, palette or dialog box" and the tooltip says `Press F1 for more
   * help`.
   */
  setTooltipHelp(command: string | null): void {
    this.tooltipHelp = command
  }

  /**
   * What a tool's button advertises: the typed alias of the command it runs
   * ("L", "AR", "TR"), else the tool's own hint.
   */
  private toolShortcut(tool: Tool): string | undefined {
    const command = tool.buttonCommand ?? TOOL_COMMANDS[tool.id]
    return (
      (command !== undefined
        ? shortestName(this.text.commandNames(command))
        : undefined) ?? tool.shortcut
    )
  }

  /**
   * An accelerator of acad.cuix's, `^C^C_qsave`: the running command
   * cancelled (a transparent one and the one it interrupted too), then
   * `command` run echoed as the macro writes it. At the Command prompt the
   * `^C^C` leaves the selection, which the command then acts on.
   */
  private runAccelerator(command: string, echo: string): void {
    if (this.activeTool.id !== "select") this.cancelCommand()
    // A menu group (`QSAVE GROUP`, `CLEANSCREENON GROUP`: desktop
    // workspace/d04, CLIPBOARD-D2), but OPEN's: the drawing it opens starts
    // its own history.
    if (command === "OPEN") {
      this.runCommandAs(`_${command}`, { echo })
      return
    }
    const [name] = this.text.commandNames(command)
    this.menuGroup(name, (step) =>
      this.runCommandAs(`_${command}`, { echo, step })
    )
  }

  /**
   * Ctrl+9, `^C^C_commandlinehide` or `^C^C_commandline` (ID_CmdLine). WHY
   * echoed with no command run: COMMANDLINE and COMMANDLINEHIDE are not built
   * as commands (workspace.md Missing), so the key writes its macro and
   * toggles the window itself.
   */
  private runCommandLineMacro(): void {
    if (this.activeTool.id !== "select") this.cancelCommand()
    this.commandLine.write(
      "command",
      this.commandLineVisible ? "_commandlinehide" : "_commandline"
    )
    this.toggleCommandLine()
  }

  /**
   * acad.cuix's Redo, behind Ctrl+Y and the shortcut menu's Redo:
   * `^C^C_mredo 1`, which cancels the running command and answers MREDO's
   * prompt with 1, both echoed as typed.
   */
  private runRedoMacro(): void {
    if (this.activeTool.id !== "select") this.cancelCommand()
    if (!this.runCommand("_MREDO")) return
    this.setCommandLineText("1")
    this.submitCommandLine()
  }

  /**
   * Dimension Style ▸ of the Edit menu, offered when every selected object is
   * a dimension (desktop d07-1): the table's styles, theirs marked.
   */
  private shortcutMenuDimensionStyle(): Extract<
    ShortcutMenuEntry,
    { kind: "dimensionStyle" }
  > | null {
    const selected = this.selection.toArray().map((id) => this.document.get(id))
    if (
      selected.length === 0 ||
      !selected.every((entity) => entity?.type === "dimension")
    ) {
      return null
    }
    const ids = new Set(
      selected.map((entity) =>
        entity?.type === "dimension" ? entity.styleId : ""
      )
    )
    return {
      kind: "dimensionStyle",
      styles: this.document
        .getDimStyles()
        .map((style) => ({ id: style.id, name: style.name })),
      current: ids.size === 1 ? [...ids][0] : null,
    }
  }

  /**
   * A style of the Edit menu's Dimension Style ▸, chosen: the selected
   * dimensions take it in one step, named as the drop-downs' edits are.
   */
  chooseShortcutMenuDimStyle(id: DimStyleId): void {
    this.closeShortcutMenu()
    this.outside(this.propertyStep("selection"), () =>
      setSelectionDimStyle(
        this.document,
        this.editableIds("selection", (e) => hasStyleOf(e, "dimension")),
        this.history,
        id
      )
    )
  }

  /** A keyword of the prompt, chosen from the Command menu. */
  chooseShortcutMenuOption(id: string): void {
    this.closeShortcutMenu()
    this.invokeToolOption(`_${id}`)
  }

  /**
   * A key for the dynamic prompt's option list, from the drawing or from the
   * box (whose own keys never reach {@link keyDown}); returns whether the list
   * took it. As AutoCAD's (desktop d11, and the help's "press the DOWN ARROW
   * key until a dot is displayed next to the option. Press Enter"): the first
   * Down opens it with nothing marked, Down and Up move the mark, Enter picks
   * the marked option as the Command menu does, Escape shuts it. Any other key
   * shuts it and goes on to its own step.
   */
  dynamicOptionKey(key: string): boolean {
    const options = this.offeredOptions()
    const list = this.optionList
    if (list === null) {
      if (key !== "ArrowDown" || !this.mayListOptions(options)) return false
      this.optionList = { marked: null }
    } else if (options.length === 0) {
      this.optionList = null
      return false
    } else if (key === "ArrowDown" || key === "ArrowUp") {
      const at = options.findIndex((option) => option.id === list.marked)
      const step = key === "ArrowDown" ? 1 : -1
      const next =
        at === -1
          ? step === 1
            ? 0
            : options.length - 1
          : (at + step + options.length) % options.length
      this.optionList = { marked: options[next].id }
    } else if (key === "Enter") {
      this.optionList = null
      // WHY nothing on an unmarked Enter: what AutoCAD does there is
      // unverified, and the prompt's own Enter would end LINE.
      if (list.marked !== null) this.invokeToolOption(`_${list.marked}`)
    } else if (key === "Escape") {
      this.optionList = null
    } else {
      if (!MODIFIER_KEYS.has(key)) {
        this.optionList = null
        this.invalidateState()
      }
      return false
    }
    this.invalidateState()
    this.host.requestRender()
    return true
  }

  /** The options the running question offers, as the chips show them. */
  private offeredOptions(): CommandOptionUi[] {
    return this.asking() === this.activeTool
      ? offerOptions(this.activeTool, this.text)
      : []
  }

  /**
   * Whether the Down arrow opens the option list: the box is up with its
   * chips, nothing is typed in it or at the command line, and no menu holds
   * the keys. A content field (TEXT's string) keeps its arrows.
   */
  private mayListOptions(options: readonly CommandOptionUi[]): boolean {
    if (
      options.length === 0 ||
      !this.dynamicInput.isOpen() ||
      this.dynamicInput.hasTypedText() ||
      this.commandLine.getBuffer() !== "" ||
      this.shortcutMenu !== null ||
      this.snapOverrideMenu !== null ||
      this.cyclingList !== null
    ) {
      return false
    }
    const id = this.dynamicInput.getActiveFieldId()
    const field = this.dynamicInput
      .getSession()
      ?.fields.find((f) => f.id === id)
    return field === undefined || !isContentField(field.kind)
  }

  /**
   * Enter at the prompt — a right-click with no menu to show, or the Command
   * menu's Enter: the same Enter as the keyboard's, in the box when it has a
   * field and on the drawing otherwise.
   */
  pressEnter(): void {
    this.shortcutMenu = null
    if (this.dynamicInputHasField()) this.commitDynamicInput()
    else this.keyDown(plainKey("Enter"))
    this.invalidateState()
    this.host.requestRender()
  }

  /**
   * The Command menu's Cancel, AutoCAD's ^C^C: the whole command ends, the
   * second cancel ending one a transparent command interrupted.
   */
  cancelCommand(): void {
    this.shortcutMenu = null
    this.endFrom()
    this.commandLine.setBuffer("")
    const nested = this.suspendedStack.length
    this.cancelOnce()
    for (let i = 0; i < nested; i++) this.cancelOnce()
    this.invalidateState()
    this.host.requestRender()
  }

  private cancelOnce(): void {
    if (this.dynamicInputHasField()) this.cancelDynamicInput()
    else this.keyDown(plainKey("Escape"))
  }

  /** Whether MTEXT's or TEXTEDIT's editor is open on its text. */
  private inTextEditor(): boolean {
    if (this.activeTool.hasUnsavedText === undefined) return false
    const id = this.dynamicInput.getActiveFieldId()
    const field = this.dynamicInput
      .getSession()
      ?.fields.find((f) => f.id === id)
    return field !== undefined && isContentField(field.kind)
  }

  private dynamicInputHasField(): boolean {
    const session = this.dynamicInput.getSession()
    return this.dynamicInput.isOpen() && (session?.fields.length ?? 0) > 0
  }

  /** The box's multi-line text field (MTEXT's in-place editor), if it is up. */
  private paragraphsField(): string | null {
    if (this.shortcutMenu !== null || this.commandLine.getBuffer() !== "") {
      return null
    }
    const id = this.dynamicInput.getActiveFieldId()
    const field = this.dynamicInput
      .getSession()
      ?.fields.find((f) => f.id === id)
    return field?.kind === "paragraphs" ? field.id : null
  }

  /**
   * The value field keys typed on the drawing go to: the box's active field
   * while one is up and nothing waits at the command line, or null. A content
   * field (TEXT's string) is left to the box itself, whose keys are its own.
   */
  private typingField(): string | null {
    if (
      this.shortcutMenu !== null ||
      this.snapOverrideMenu !== null ||
      this.cyclingList !== null ||
      this.commandLine.getBuffer() !== "" ||
      !this.dynamicInputHasField()
    ) {
      return null
    }
    const id = this.dynamicInput.getActiveFieldId()
    const field = this.dynamicInput
      .getSession()
      ?.fields.find((f) => f.id === id)
    return field && !isContentField(field.kind) ? field.id : null
  }

  /**
   * Starts AutoCAD's FROM modifier at a point prompt, answering it as the
   * menu's macro does, `_from`. FROM asks `Base point:` (picked, typed, or
   * found by an object snap), then `<Offset>:`, whose point answers the
   * prompt: `@20,0` from the base, a bare number a direct distance from it, a
   * bare `x,y` absolute at the command line and from the base in the tooltip
   * (LINE-D10), a pick where it is. Enter at either is the prompt's own Enter,
   * LASTPOINT left at the base (probes line/p34, p154, p164, p211).
   */
  startFrom(): boolean {
    if (!this.wantsPoint()) return false
    // At a point filter's `of`, FROM is its wrong answer (desktop
    // filters/d05); at `(need …)` its point answers the filter (f55).
    return this.answering("_from", () =>
      this.filterOf() ? this.refuse() : this.beginFrom()
    )
  }

  private beginFrom(): boolean {
    this.snapOverrideMenu = null
    this.shortcutMenu = null
    this.fromParkedSession = this.dynamicInput.isOpen()
      ? this.dynamicInput.getSession()
      : null
    this.fromPending = true
    this.fromBase = null
    this.openFromBox(() => this.commitFromBase())
    this.invalidateState()
    this.host.requestRender()
    this.host.focusSurface()
    return true
  }

  /** FROM's point box, open in the place of the tool's while FROM asks. */
  private openFromBox(commit: () => boolean, from?: Vec3): void {
    this.dynamicInput.open({
      fields: [{ id: "point", kind: "coordinate" }],
      commit: () => {},
      commitRaw: commit,
      ...(from && { directDistance: from }),
    })
    if (this.lastPointerScreen) {
      this.dynamicInput.setPosition(this.lastPointerScreen)
    }
  }

  /** FROM's base point, in the frame; LASTPOINT from now on (probe line/p164). */
  private takeFromBase(base: Vec3): void {
    this.pointGiven = this.frame.pointToWorld(base)
    this.fromPending = false
    this.fromBase = base
    this.snapping.clearOverride()
    this.openFromBox(() => this.commitFromOffset(), base)
  }

  private commitFromBase(): boolean {
    const typed = this.dynamicInput.getText("point")
    if (typed.trim() === "") return this.enterThroughFrom()
    const base = this.typedFramePoint(typed)
    if (!base) return false
    this.takeFromBase(base)
    return true
  }

  private commitFromOffset(): boolean {
    const typed = this.dynamicInput.getText("point")
    if (typed.trim() === "") return this.enterThroughFrom()
    const point = this.typedFramePoint(typed)
    if (!point) return false
    this.placePoint(point)
    return true
  }

  /**
   * Enter at `Base point:` or `<Offset>:`: the prompt's own Enter, LINE's
   * Continue at its first point, its end at the next (probes line/p34, p164,
   * p211).
   */
  private enterThroughFrom(): boolean {
    this.endFrom()
    this.pressEnter()
    return true
  }

  /**
   * Feeds a point to the active tool as if it had been picked there, or to
   * FROM or a point filter while they ask, the one typed last first.
   */
  private placePoint(point: Vec3, movedThere = false): void {
    if (this.filterAsks()) {
      this.filterPoint(point)
      return
    }
    if (this.fromPending) {
      this.takeFromBase(point)
      return
    }
    this.endFrom()
    // FROM typed at a filter's `(need …)`: its point answers the filter (f55).
    if (this.filtering() !== null) {
      this.filterPoint(point)
      return
    }
    this.pointGiven = this.frame.pointToWorld(point)
    const input = this.forTool({
      screen: this.frame.viewport.worldToScreen(point),
      world: point,
      snap: null,
      tracking: null,
      point,
      typed: true,
      button: 0,
      shiftKey: false,
      ctrlKey: false,
      altKey: false,
    })
    // A tool measuring a value reads it off where the pointer stands.
    if (movedThere) this.activeTool.onPointerMove?.(input, this.toolContext)
    this.activeTool.onPointerDown?.(input, this.toolContext)
    this.snapping.clearOverride()
    this.answerPrefix = null
    if (!(this.activeTool.retainsTrackingAfterPointerDown?.() ?? false)) {
      this.resetTracking()
    }
    this.host.requestRender()
  }

  /**
   * A point typed under an object snap override, found there as a pick would
   * be: `_END of 99,1` is 100,0 (probe line/p25), `_TAN to 10,0` at LINE's
   * first point defers its circle (p24), nothing there is refused (p36).
   */
  private pickTyped(point: Vec3): void {
    const screen = this.frame.viewport.worldToScreen(point)
    const pointer = this.lastPointerScreen
    this.updateSnap(screen)
    const input = this.buildPointerInput({
      screen,
      button: 0,
      shiftKey: false,
      ctrlKey: false,
      altKey: false,
    })
    this.pickAnswer(input)
    this.snapping.clearOverride()
    if (pointer) this.updateSnap(pointer)
  }

  /**
   * What a pick answers: a refusal where an object snap override found
   * nothing, FROM's base point while it asks one, else the prompt's point.
   */
  private pickAnswer(input: PointerInput): boolean {
    if (this.clarifyingWords() !== null) return this.unclarified(false)
    const missed = this.overrideMissed(input)
    if (missed !== null) {
      this.pointTyped = null
      this.commandLine.write(
        "error",
        this.text.message("snapNotFound", { snap: missed })
      )
      return this.refuse()
    }
    if (this.filtering() !== null) {
      this.placePoint(
        this.frame.pointToFrame(this.toolPointToWorld(input.point))
      )
      return true
    }
    if (this.fromPending) {
      this.takeFromBase(
        this.frame.pointToFrame(this.toolPointToWorld(input.point))
      )
      return true
    }
    // A pick at `<Offset>` places the point it is on.
    this.endFrom()
    // The preview followed the crosshair off a snap found from afar
    // (`movingInput`); the pick takes the snap, so the tool is moved there
    // first, for one placing what it last showed (a grip's second click).
    if (this.currentSnap && !this.snapHoldsCrosshair(this.currentSnap)) {
      this.activeTool.onPointerMove?.(input, this.toolContext)
    }
    this.pointGiven = this.toolPointToWorld(input.point)
    if (this.measuresPoints()) return this.measurePoint(input.point)
    this.activeTool.onPointerDown?.(input, this.toolContext)
    return true
  }

  /**
   * The object snap override that found nothing at the pick, which AutoCAD
   * refuses — `No Endpoint found for specified point.`, then the prompt's own
   * refusal, the override gone (probes line/p36, p156, p211) —, or null. Not
   * a Tangent or Perpendicular the tool works out itself (`defersSnap`):
   * LINE's first point (p24), CIRCLE's 2P and 3P (circle/p01); PLINE's start
   * point does not (pline/p29).
   */
  private overrideMissed(input: PointerInput): SnapType | null {
    const override = this.snapping.getOverride()
    if (override === null || override === "none" || input.snap !== null) {
      return null
    }
    if (
      (override === SnapType.Tangent || override === SnapType.Perpendicular) &&
      !this.fromRuns()
    ) {
      const entity = this.toolContext.pick(
        input.world,
        this.toolContext.pickTolerance()
      )
      if (this.activeTool.defersSnap?.(override, entity) ?? false) return null
    }
    return override
  }

  /** Leaves FROM, giving the tool back the dynamic input it had open. */
  private endFrom(): void {
    if (!this.fromRuns()) return
    this.fromPending = false
    this.fromBase = null
    if (this.fromParkedSession) this.dynamicInput.open(this.fromParkedSession)
    else this.dynamicInput.close()
    this.fromParkedSession = null
  }

  /**
   * The Point Filters menu's `.X` to `.YZ`, whose macros type them at the
   * prompt (acad.cuix's `.X `): as typed, `Specify first point: .XY of 1,2`
   * (desktop filters/d04).
   */
  choosePointFilter(filter: PointFilterName): void {
    this.snapOverrideMenu = null
    this.shortcutMenu = null
    this.pointModifierFirst(filter)
    this.invalidateState()
    this.host.requestRender()
    this.host.focusSurface()
  }

  /**
   * A point filter typed at a point prompt, `.X` to `.XYZ` (`axes`): the
   * next point gives those coordinates (`of`), and `(need …)` asks the rest,
   * in the UCS, until the point is whole and answers the prompt as a pick
   * there (probes filters/f01–f06, f19). Not an answer by itself: written on
   * the line the point it takes answers, as an object snap is. Refused where
   * the point it would build cannot be one ({@link filterRefusal}).
   */
  private pointFilterTyped(
    typed: string,
    axes: readonly FilterAxis[]
  ): boolean {
    const refusal = this.filterRefusal(axes)
    if (refusal === null) {
      this.beginFilter(typed, axes)
      return true
    }
    return this.answering(typed, () => {
      if (refusal === "z") {
        this.commandLine.write("error", this.text.message("zNotAllowed"))
      }
      this.snapping.clearOverride()
      if (this.resolver.hasAngleOverride()) this.holdAngle(null)
      return this.refuse()
    })
  }

  /**
   * Why a filter typed now is the prompt's wrong answer, or null: at another
   * filter's `of` or an object snap's (desktop filters/d05: `Invalid point.`;
   * at `(need …)` it replaces the one before, f57–f59), under an angle
   * override (f42, f47: neither holds after it), inside FROM typed at
   * `(need …)` (**unverified**), or naming Z at a 2D point's prompt, which
   * says `Z coordinates not allowed here.` first (f52, f53).
   */
  private filterRefusal(axes: readonly FilterAxis[]): "z" | "point" | null {
    if (this.filtering() !== null && !this.filterAsks()) return "point"
    if (this.filterOf() || this.snapping.getOverride() !== null) return "point"
    if (this.resolver.hasAngleOverride()) return "point"
    const planar =
      this.pointFilter?.filter.axes.length === 2 || this.asksPoint2d()
    return planar && axes.includes("z") ? "z" : null
  }

  /** Whether the running tool's question takes a 2D point: (need Y), not (need YZ) (f38, f39). */
  private asksPoint2d(): boolean {
    const session = this.fromRuns()
      ? this.fromParkedSession
      : this.dynamicInput.isOpen()
        ? this.dynamicInput.getSession()
        : null
    const prompt = askedPrompt(this.activeTool)
    return takesPoint2d(
      questionInput({ tool: this.activeTool, prompt, session })
    )
  }

  private beginFilter(typed: string, axes: readonly FilterAxis[]): void {
    const echo = this.currentPrompt().echo
    const running = this.filtering()
    const prompt: readonly FilterAxis[] = this.asksPoint2d()
      ? ["x", "y"]
      : ["x", "y", "z"]
    this.pointFilter = {
      tool: this.activeTool,
      filter: withFilter(running?.filter ?? null, prompt, axes),
      insideFrom: running?.insideFrom ?? this.fromRuns(),
      parked:
        running !== null
          ? running.parked
          : this.dynamicInput.isOpen()
            ? this.dynamicInput.getSession()
            : null,
      echo,
    }
    this.answerPrefix = this.text.snapOverride(typed, false)
    this.openFilterBox()
    this.invalidateState()
    this.host.requestRender()
    this.host.focusSurface()
  }

  /**
   * The filter's point box, in the place of the tool's as FROM's is. A number
   * at a `(need …)` asking one coordinate is that coordinate (f02, f28, f49),
   * elsewhere a direct distance (f08, f27, f29), from FROM's base at
   * `<Offset>` (f31).
   */
  private openFilterBox(): void {
    const running = this.pointFilter
    if (running === null) return
    const one =
      running.filter.of === null && missingAxes(running.filter).length === 1
    const from = running.insideFrom ? this.fromBase : null
    this.dynamicInput.open({
      fields: [{ id: "point", kind: "coordinate" }],
      commit: () => {},
      commitRaw: () => this.commitFilter(one),
      ...(one
        ? { directDistance: "typed" as const }
        : from !== null && { directDistance: from }),
    })
    if (this.lastPointerScreen) {
      this.dynamicInput.setPosition(this.lastPointerScreen)
    }
  }

  /**
   * What the filter's box takes: a coordinate, `@` from LASTPOINT, which its
   * points leave (f07, f26), a number where one coordinate is asked, or Enter,
   * the prompt's own (f09, f10).
   */
  private commitFilter(one: boolean): boolean {
    const running = this.pointFilter
    if (running === null) return false
    const typed = this.dynamicInput.getText("point").trim()
    if (typed === "") {
      this.endFilter()
      this.pressEnter()
      return true
    }
    const value =
      one && !isCoordinateExpression(typed) ? parseNumber(typed) : null
    if (value !== null) {
      this.filterTakes(takeValue(running.filter, value))
      return true
    }
    const point = this.typedFramePoint(typed)
    if (point === null) return false
    this.filterPoint(point)
    return true
  }

  /**
   * A point of the frame given to the filter, which takes its coordinates in
   * the UCS (filters/f19): the frame of a UCS turned about Z is the world's.
   */
  private filterPoint(point: Vec3): void {
    const running = this.pointFilter
    if (running === null) return
    const ucs = this.document.getSettings().ucs
    const given = worldPointToUcs(ucs, this.frame.pointToWorld(point))
    this.filterTakes(takePoint(running.filter, given))
  }

  /**
   * The filter with what a point or a value gave it: `(need …)` asked for
   * the rest, or the point whole given to the prompt. LASTPOINT stays where
   * it was until then (f26).
   */
  private filterTakes(filter: PointFilter): void {
    const running = this.pointFilter
    if (running === null) return
    this.pointGiven = null
    this.pointTyped = null
    this.snapping.clearOverride()
    const built = filteredPoint(filter)
    if (built === null) {
      running.filter = filter
      this.openFilterBox()
      this.invalidateState()
      this.host.requestRender()
      return
    }
    this.endFilter()
    const point = this.frame.pointToFrame(
      ucsPointToWorld(this.document.getSettings().ucs, built)
    )
    // FROM's base or offset when the filter was typed there; else the prompt's
    // point, measured where the question measures points (CIRCLE's radius,
    // OFFSET's distance: f36, f37).
    if (!this.fromRuns() && this.measuresPoints()) {
      this.measurePoint(this.frameToTool(point))
    } else {
      this.placePoint(point, true)
    }
  }

  /** Leaves the point filter, giving back the box it parked. */
  private endFilter(): void {
    const running = this.pointFilter
    if (running === null) return
    this.pointFilter = null
    if (running.parked) this.dynamicInput.open(running.parked)
    else this.dynamicInput.close()
  }

  /** Ortho, by F8 or the status bar. */
  toggleOrtho(): void {
    this.toggleAid(() => this.constraints.toggle(ConstraintType.Ortho))
    this.echoAid("orthoMode", this.constraints.isEnabled(ConstraintType.Ortho))
  }

  /** Polar tracking, by F10 or the status bar. */
  togglePolar(): void {
    this.toggleAid(() => this.constraints.toggle(ConstraintType.Polar))
    this.echoAid("polarMode", this.constraints.isEnabled(ConstraintType.Polar))
  }

  /** Sets the polar tracking angle increment, in degrees. */
  setPolarAngleStep(step: number): void {
    this.constraints.setPolarAngleStep(step)
  }

  /**
   * An angle chosen from the status bar's Polar menu: the increment set and
   * Polar turned on, writing nothing (desktop workspace/d01-m).
   */
  choosePolarAngle(step: number): void {
    this.setPolarAngleStep(step)
    this.toggleAid(() =>
      this.constraints.setEnabled(ConstraintType.Polar, true)
    )
  }

  /** Object snap tracking, by F11 or the status bar. */
  toggleObjectSnapTracking(): void {
    this.toggleAid(() => this.tracking.toggleActive())
    this.echoAid("otrackMode", this.tracking.isActive())
  }

  /** Drops every acquired object-snap-tracking reference (UI "Clear" button). */
  clearTracking(): void {
    this.resetTracking()
    this.host.requestRender()
  }

  /** The grid, by F7 or the status bar. */
  toggleGrid(): void {
    this.toggleAid(() => {
      const { gridMode } = this.document.getSettings()
      this.document.setDraftingModes({ gridMode: !gridMode })
    })
    this.echoAid("gridMode", this.document.getSettings().gridMode)
  }

  private draftingAids(): DraftingAids {
    return {
      grid: this.document.getSettings().gridMode,
      ortho: this.constraints.isEnabled(ConstraintType.Ortho),
      polar: this.constraints.isEnabled(ConstraintType.Polar),
      snap: this.snapMode.isActive(),
      osnap: this.snapping.isActive(),
      otrack: this.tracking.isActive(),
      cycling: this.cycling.getValue(),
      ducs: this.ucsDetect === 1,
    }
  }

  private setDraftingAids(aids: Partial<DraftingAids>): void {
    if (aids.grid !== undefined) {
      this.document.setDraftingModes({ gridMode: aids.grid })
    }
    // Ortho and Polar displace each other: whichever goes off goes first.
    for (const on of [false, true]) {
      if (aids.ortho === on)
        this.constraints.setEnabled(ConstraintType.Ortho, on)
      if (aids.polar === on)
        this.constraints.setEnabled(ConstraintType.Polar, on)
    }
    if (aids.snap !== undefined) this.snapMode.setActive(aids.snap)
    if (aids.osnap !== undefined) this.snapping.setActive(aids.osnap)
    if (aids.otrack !== undefined) this.tracking.setActive(aids.otrack)
    if (aids.cycling !== undefined) {
      this.cycling.setValue(aids.cycling)
      this.refreshCycling()
    }
    if (aids.ducs !== undefined) this.setUcsDetect(aids.ducs ? 1 : 0)
    this.refreshSnapAtCursor()
  }

  /**
   * A drafting aid toggled by its key or its status-bar button, recorded into
   * the last undo step as AutoCAD records the variable: LINE, F7, U takes the
   * line and the grid back; inside a command it is that command's step
   * (WORKSPACE-D100, desktop workspace/d01). Only what `change` changed is
   * put back, Ortho displaced by Polar included.
   */
  private toggleAid(change: () => void): void {
    const before = this.draftingAids()
    change()
    const after = this.draftingAids()
    const keys = (Object.keys(after) as (keyof DraftingAids)[]).filter(
      (key) => before[key] !== after[key]
    )
    if (keys.length === 0) return
    const only = (aids: DraftingAids): Partial<DraftingAids> =>
      Object.fromEntries(keys.map((key) => [key, aids[key]]))
    this.history.executeIntoLast(
      new SessionSettingCommand(
        (aids: Partial<DraftingAids>) => this.setDraftingAids(aids),
        only(before),
        only(after)
      )
    )
  }

  /** The aids as the drawing has them: every one set before any writes back. */
  private applyDraftingModes(): void {
    const { orthoMode, snapMode, snapUnit } = this.document.getSettings()
    this.applyingDraftingModes = true
    try {
      this.constraints.setEnabled(ConstraintType.Ortho, orthoMode)
      this.snapMode.setSpacing(snapUnit.x, snapUnit.y)
      this.snapMode.setActive(snapMode)
    } finally {
      this.applyingDraftingModes = false
    }
  }

  /**
   * What a drafting aid's key or status-bar button writes, ` <Ortho on>` (es
   * ` <Orto activado>`; desktop passes line/d10, d27, tables 33112 and 33113
   * for F3, 16646 and 4743 for selection cycling): at `Command:` on a line of
   * its own, inside a command after the prompt asking, which stays
   * (`Specify next point or [Undo]:  <Ortho off>`, desktop workspace/d01-2,
   * d01-3). OSNAP's and OTRACK's buttons by analogy with Grid's and Ortho's.
   */
  private echoAid(
    id:
      | "osnapMode"
      | "orthoMode"
      | "snapMode"
      | "polarMode"
      | "otrackMode"
      | "gridMode"
      | "selectionCyclingMode"
      | "dynamicUcsMode",
    on: boolean
  ): void {
    const text = this.text.message(id, { state: on ? "on" : "off" })
    const { echo, answerForm } = this.currentPrompt()
    if (this.activeTool.id === "select") this.commandLine.write("command", text)
    else if (echo === null) this.commandLine.write("info", text.trimStart())
    else {
      this.commandLine.write(
        "prompt",
        this.text.answered(promptString(echo), text, answerForm)
      )
    }
    this.invalidateState()
  }

  /** Snap mode, by F9 or the status bar. */
  toggleSnapMode(): void {
    this.toggleAid(() => this.snapMode.toggleActive())
    this.echoAid("snapMode", this.snapMode.isActive())
    this.refreshSnapAtCursor()
  }

  setSnapModeType(type: SnapModeType): void {
    this.snapMode.setType(type)
    this.refreshSnapAtCursor()
  }

  /** Sets the snap lattice spacing; `y` defaults to `x`. */
  setSnapSpacing(x: number, y?: number): void {
    this.snapMode.setSpacing(x, y)
    this.refreshSnapAtCursor()
  }

  /** Sets the polar snap increment (AutoCAD's POLARDIST). */
  setSnapPolarDistance(distance: number): void {
    this.snapMode.setPolarDistance(distance)
    this.refreshSnapAtCursor()
  }

  /**
   * Re-resolves the cursor after a drafting-mode change so the crosshair jumps
   * onto (or off) the lattice right away, without waiting for a mouse move.
   */
  private refreshSnapAtCursor(): void {
    if (this.lastPointerScreen) this.updateSnap(this.lastPointerScreen)
    this.host.requestRender()
  }

  /**
   * The system variables the runtime keeps outside the drawing's settings,
   * each program-wide but LASTPOINT, which is per drawing (rectang/p304,
   * workspace/p219).
   */
  private runtimeVariables(): Pick<
    HeldVariables,
    | "OSMODE"
    | "OSNAPZ"
    | "POLARANG"
    | "POLARDIST"
    | "SELECTIONCYCLING"
    | "UCSDETECT"
    | "CLIPROMPTLINES"
    | "LASTPOINT"
  > {
    return {
      OSMODE: {
        read: () =>
          this.snapping
            .enabledTypes()
            .reduce(
              (bits, type) => bits | OSMODE_BITS[type],
              this.osmodeUnmodelled |
                (this.snapping.isActive() ? 0 : OSMODE_SUSPENDED)
            ),
        write: (value) => {
          this.osmodeUnmodelled = value & (8 | 1024)
          for (const type of this.snapping.availableTypes()) {
            this.snapping.setEnabled(type, (value & OSMODE_BITS[type]) !== 0)
          }
          this.snapping.setActive((value & OSMODE_SUSPENDED) === 0)
        },
      },
      OSNAPZ: {
        read: () => this.osnapZ,
        write: (value) => {
          this.osnapZ = value
        },
      },
      POLARANG: {
        read: () => this.constraints.getPolarAngleStep(),
        write: (degrees) => this.setPolarAngleStep(degrees),
      },
      POLARDIST: {
        read: () => this.snapMode.getPolarDistance(),
        write: (distance) => this.setSnapPolarDistance(distance),
      },
      SELECTIONCYCLING: {
        read: () => this.cycling.getValue(),
        write: (value) => {
          this.cycling.setValue(value)
          this.refreshCycling()
          this.refreshSnapAtCursor()
        },
      },
      UCSDETECT: {
        read: () => this.ucsDetect,
        write: (value) => this.setUcsDetect(value),
      },
      CLIPROMPTLINES: {
        read: () => this.cliPromptLines,
        write: (count) => {
          this.cliPromptLines = count
          this.invalidateState()
        },
      },
      LASTPOINT: {
        read: () =>
          worldPointToUcs(this.document.getSettings().ucs, this.lastPoint),
        write: (point) => {
          this.lastPoint = ucsPointToWorld(
            this.document.getSettings().ucs,
            point
          )
        },
      },
    }
  }

  /**
   * The dynamic UCS (UCSDETECT), by F6 or the status bar: `<Dynamic UCS
   * on>` (desktop ucs/d11, the English profile's; in no string table).
   */
  toggleDynamicUcs(): void {
    this.toggleAid(() => this.setUcsDetect(this.ucsDetect === 1 ? 0 : 1))
    this.echoAid("dynamicUcsMode", this.ucsDetect === 1)
    this.refreshSnapAtCursor()
  }

  private setUcsDetect(value: number): void {
    this.ucsDetect = value
    // One held by a point given stays to the command's end: the tool keeps
    // that point in its frame.
    if (value !== 1) this.dropDynamicUcs()
    this.invalidateState()
  }

  /** The dynamic UCS over a face, while no point holds it. */
  private dropDynamicUcs(): void {
    if (!this.dynamicUcs || this.dynamicUcs.held) return
    this.dynamicUcs = null
    this.resetTracking()
  }

  /** Selection cycling (SELECTIONCYCLING), by F4 or the status bar. */
  toggleSelectionCycling(): void {
    this.toggleAid(() => {
      this.cycling.toggle()
      this.refreshCycling()
    })
    this.echoAid("selectionCyclingMode", this.cycling.isEnabled())
    this.refreshSnapAtCursor()
  }

  /** Whether a click over a stack offers the Selection list box (value 2). */
  setSelectionCyclingList(showList: boolean): void {
    this.cycling.setShowsList(showList)
  }

  /**
   * Hides the UCS icon for a host that draws its own chrome (the landing's
   * sketch) or none (a headless recording), leaving the drawing's UCSICON as is.
   */
  setUcsIconShown(shown: boolean): void {
    this.ucsIconShown = shown
    this.host.requestRender()
  }

  /**
   * Highlights the next object under the pick box (Shift+Space) and replays the
   * cursor through the active tool, so its rollover preview immediately shows
   * which object a click would now take. False when there is nothing to cycle.
   */
  cycleSelection(): boolean {
    if (!this.cycling.cycle()) return false
    this.replayPointerMove()
    this.host.requestRender()
    return true
  }

  /**
   * Takes the object chosen in the Selection list box: the click that opened
   * the list is replayed, now resolving to that object.
   */
  chooseCyclingCandidate(id: EntityId): void {
    const pending = this.cyclingList
    this.cyclingList = null
    this.cycling.setCurrent(id)
    if (pending) {
      this.dispatchPointerDown(pending)
      this.dispatchPointerUp(pending)
    }
    this.invalidateState()
    this.host.requestRender()
    this.host.focusSurface()
  }

  /** Previews a candidate while the pointer hovers its row in the list box. */
  previewCyclingCandidate(id: EntityId): void {
    this.cycling.setCurrent(id)
    this.host.requestRender()
  }

  /** Dismisses the Selection list box; the click that opened it is discarded. */
  closeCyclingList(): void {
    if (this.cyclingList === null) return
    this.cyclingList = null
    this.invalidateState()
    this.host.requestRender()
    this.host.focusSurface()
  }

  /**
   * The object a pick at `world`, a point of the frame, resolves to, as the
   * frame reads it. The topmost under the pick box unless the user cycled to
   * another of the objects it covers. A locked layer's objects count only at
   * `Command:` by default ({@link picksLocked}).
   */
  private pickEntity(
    world: Vec2,
    tolerance?: number,
    locked = this.picksLocked()
  ): Entity | null {
    const worldTolerance =
      tolerance ?? this.viewport.screenToWorldDistance(PICK_TOLERANCE_PX)
    const hits = this.pickAllAt(world, worldTolerance, locked)
    return this.cycling.isEnabled()
      ? this.cycling.choose(hits)
      : (hits[0] ?? null)
  }

  /**
   * Every object under the pick box at `world` (a point of the work plane, in
   * the frame), topmost first, as the frame reads it. Off the plan the box is
   * on the screen, where the objects are drawn at their own heights.
   */
  private pickAllAt(
    world: Vec2 | Vec3,
    worldTolerance: number,
    locked: boolean
  ): Entity[] {
    const { document, viewport } = this.frame
    const blocks = document.blockLookup()
    const { isolines, fillMode } = document.getSettings()
    const screen = viewport.worldToScreen(
      "z" in world ? world : withZ(world, this.workPlaneZ())
    )
    const shaded = this.shadedSolidPick(
      screen,
      viewport.worldToScreenDistance(worldTolerance)
    )
    // A 2D solid is found by its edges alone where it is drawn as its
    // outline: with FILLMODE off (solid2d/p10), off the plan, or tilted; a
    // wipeout off the plan or tilted, where it masks nothing.
    // Filled where the line of sight runs along its normal, either way: a
    // -Z one in plan too, or any in the frame of a UCS turned upside down.
    const squareOn = (entity: Entity) => {
      const n = entity.normal ?? { x: 0, y: 0, z: 1 }
      const v = viewport.direction
      return Math.abs(Math.abs(n.x * v.x + n.y * v.y + n.z * v.z) - 1) < 1e-9
    }
    const seen = (entity: Entity): Entity =>
      entity.type === "solid2d" && (!fillMode || !squareOn(entity))
        ? solid2dOutlinePolyline(entity)
        : entity.type === "wipeout" && (!viewport.isPlan || entity.normal)
          ? wipeoutOutlinePolyline(entity)
          : entity
    if (viewport.isPlan) {
      const perUnit = viewport.worldToScreenDistance(1)
      return document.pickAllBy(
        (entity) => {
          const pixels = shaded?.(entity)
          return pixels !== undefined
            ? pixels / perUnit
            : planDistanceToEntity(
                viewport,
                seen(entity),
                world,
                blocks,
                isolines
              )
        },
        worldTolerance,
        locked
      )
    }
    return document.pickAllBy(
      (entity) =>
        shaded?.(entity) ??
        screenDistanceToEntity(
          viewport,
          seen(entity),
          screen,
          blocks,
          isolines
        ),
      viewport.worldToScreenDistance(worldTolerance),
      locked
    )
  }

  /**
   * How far, in pixels, a pick at `screen` is from a solid in Hidden or
   * Conceptual: none from the one whose face is nearest the viewer under it,
   * else from the stretches of its lines the scene draws; undefined for
   * anything else, and in 2D Wireframe. WHY: there AutoCAD takes the solid
   * in front, never one by an edge a face hides (solid-inquiry/p314); the
   * snaps still find every edge (p313). The solids are the scene's, so
   * `solidViewEntities` answers from its memo.
   */
  private shadedSolidPick(
    screen: Vec2,
    reach: number
  ): ((entity: Entity) => number | undefined) | null {
    if (this.document.getSettings().visualStyle === "2dWireframe") return null
    const hidden = new Set(this.activeTool.hiddenEntityIds?.() ?? [])
    const solids = this.document
      .getEntities()
      .filter(
        (entity): entity is Solid3dEntity =>
          entity.type === "solid3d" &&
          !hidden.has(entity.id) &&
          this.document.getLayer(entity.layerId)?.visible !== false
      )
    if (solids.length === 0) return null
    const view = this.viewport
    const lines = solidViewEntities(solids, view.direction)
    const sight = view.screenToFacing(screen)
    // WHY: a solid whose box on the screen, grown by the reach, misses the
    // cursor can be neither in front nor near: measuring every solid's lines
    // on each pointer move cost 50 ms with 400 of them (VSD-03).
    const within = (solid: Solid3dEntity, by: number) => {
      const box = brepBox(solid.brep)
      if (!box) return true
      let [left, top, right, bottom] = [
        Infinity,
        Infinity,
        -Infinity,
        -Infinity,
      ]
      for (const x of [box.min.x, box.max.x])
        for (const y of [box.min.y, box.max.y])
          for (const z of [box.min.z, box.max.z]) {
            const at = view.worldToScreen({ x, y, z })
            left = Math.min(left, at.x)
            right = Math.max(right, at.x)
            top = Math.min(top, at.y)
            bottom = Math.max(bottom, at.y)
          }
      return (
        screen.x >= left - by &&
        screen.x <= right + by &&
        screen.y >= top - by &&
        screen.y <= bottom + by
      )
    }
    const near = new Set(
      solids.filter((solid) => within(solid, reach)).map((solid) => solid.id)
    )
    let front: EntityId | null = null
    let nearest = Number.NEGATIVE_INFINITY
    for (const solid of solids) {
      if (!near.has(solid.id)) continue
      const [first] = facesAlong(solid.brep, sight, view.direction)
      if (first && first.depth > nearest) {
        nearest = first.depth
        front = solid.id
      }
    }
    const drawn = new Map(solids.map((solid, i) => [solid.id, lines[i]]))
    return (entity) => {
      if (entity.type !== "solid3d") return undefined
      if (entity.id === front) return 0
      if (!near.has(entity.id)) return Number.POSITIVE_INFINITY
      const wires = drawn.get(entity.id)
      if (!wires) return undefined
      let best = Number.POSITIVE_INFINITY
      for (const wire of wires) {
        best = Math.min(best, screenDistanceToEntity(view, wire, screen))
      }
      return best
    }
  }

  /**
   * Whether a pick takes a locked layer's objects: at `Command:` it selects
   * them (desktop properties/d02-1), and a command may take them too
   * (`Tool.picksLocked`); otherwise a command's own pick passes over them,
   * each saying so in its words (`lockedObjectAt`).
   */
  private picksLocked(): boolean {
    return (
      this.activeTool.id === "select" ||
      this.activeTool.picksLocked?.() === true
    )
  }

  /**
   * The Z of the plane a point without one lies on, in the frame: ELEVATION
   * above the UCS's XY plane.
   */
  private workPlaneZ(): number {
    return this.frame.ucs.origin.z + this.document.getSettings().elevation
  }

  /**
   * The point of the work plane under a screen point, in the frame. Off the
   * plan it is where the line of sight meets the plane; seen edge-on there is
   * none, and the point of the plane facing the viewer through the origin is
   * the one a click gives (VPOINT 0,-1,0 in the WCS: 50.23,0,30.2 on
   * 50,0,30's pixel, desktop interaction3d/d08).
   */
  private screenToWork(screen: Vec2): Vec3 {
    const z = this.workPlaneZ()
    const { viewport } = this.frame
    const onPlane = viewport.screenToPlane(screen, z)
    if (onPlane) return withZ(onPlane, z)
    return viewport.screenToFacing(screen)
  }

  /**
   * Records what the pick box covers, for the badge and for Shift+Space. Only
   * while the active tool is choosing *objects*: during a point prompt the
   * badge would be noise, and AutoCAD cycles between objects, not points.
   */
  private refreshCycling(): void {
    const picking = !this.wantsPoint()
    if (!this.cycling.isEnabled() || !picking || this.cursorWorld === null) {
      this.cycling.clear()
      return
    }
    const tolerance = this.viewport.screenToWorldDistance(PICK_TOLERANCE_PX)
    this.cycling.observe(
      this.pickAllAt(this.cursorWorld, tolerance, this.picksLocked())
    )
  }

  /** Feeds the cursor's last known position through the active tool again. */
  private replayPointerMove(): void {
    if (!this.lastPointerScreen) return
    const resting: PointerEventData = {
      screen: this.lastPointerScreen,
      button: 0,
      shiftKey: this.pointerShift,
      ctrlKey: false,
      altKey: false,
    }
    const input = this.movingInput(resting)
    this.activeTool.onPointerMove?.(input, this.toolContext)
    this.measureMove(input.point)
  }

  setConstraintEnabled(type: ConstraintType, enabled: boolean): void {
    this.constraints.setEnabled(type, enabled)
  }

  /**
   * Creates a new layer and (by default) makes it the current one, as
   * -LAYER's Make does: one step of the Layer Properties Manager's. Returns
   * the new layer's id.
   */
  createLayer(
    name?: string,
    color: string = DEFAULT_LAYER_COLOR,
    makeCurrent = true
  ): LayerId {
    const layer = createLayer(
      name ??
        nextLayerName(this.document, (n) => this.text.defaultLayerName(n)),
      color
    )
    this.layerStep(new AddLayerCommand(layer, makeCurrent))
    return layer.id
  }

  /**
   * The Layer Properties Manager's New Layer: `Layer1` with the colour,
   * linetype and lineweight of `like` (the layer selected in it), or the
   * defaults with none, and the current layer kept (desktop d04-4).
   */
  newLayer(like?: LayerId): LayerId {
    const from = like === undefined ? undefined : this.document.getLayer(like)
    const layer = createLayer(
      nextLayerName(this.document, (n) => this.text.defaultLayerName(n)),
      from?.color,
      from?.linetype,
      from?.lineweight
    )
    this.layerStep(new AddLayerCommand(layer, false))
    return layer.id
  }

  /**
   * A change to a layer, one step of the Layer Properties Manager's. A name
   * AutoCAD refuses changes nothing and says why (`LayerNameRefusal`).
   */
  updateLayer(id: LayerId, patch: LayerPatch): LayerNameRefusal | null {
    return updateLayer(
      this.document,
      this.selection,
      (command, regenerates) => this.layerStep(command, regenerates),
      id,
      patch
    )
  }

  /**
   * Makes a layer current: CLAYER set from the Layers drop-down or the
   * Properties palette, a step U names `'CLAYER` (desktop d05-1), or from the
   * Layer Properties Manager (`manager`), one of its steps.
   */
  setCurrentLayer(id: LayerId, from: "control" | "manager" = "control"): void {
    const document = this.document
    if (id === document.getCurrentLayerId() || !document.getLayer(id)) return
    const command = new SetCurrentLayerCommand(id)
    if (from === "manager") this.layerStep(command)
    else this.executeOutside(command, this.text.transparentCommand("CLAYER"))
  }

  /**
   * Removes a layer if allowed (never the base layer `0`, the current layer, or
   * a layer that holds an object, in a block definition too), one step of the
   * Layer Properties Manager's. Returns whether it was removed.
   */
  removeLayer(id: LayerId): boolean {
    if (!this.document.canRemoveLayer(id)) return false
    this.layerStep(new RemoveLayerCommand(id))
    return true
  }

  /**
   * One of the Layer Properties Manager's edits: a step U names `'.-LAYER`,
   * which runs it so (desktop d04-2), joining the edits just before it
   * ({@link CommandHistory.executeLayerEdit}).
   */
  private layerStep(command: Command, regenerates = false): void {
    this.history.executeLayerEdit(
      command,
      this.text.message("layerManagerStep"),
      regenerates
    )
  }

  private executeOutside(command: Command, name: string): void {
    this.outside(name, () => this.history.execute(command))
  }

  /**
   * A change made from a bar or a palette: at `Command:` a step of its own,
   * named `name`; while a command runs it joins that command's step, as a
   * palette's change does.
   */
  private outside<T>(name: string, edit: () => T): T {
    if (this.activeTool.id !== "select") return edit()
    this.history.nameCommand(name)
    try {
      return edit()
    } finally {
      this.history.nameCommand(null)
    }
  }

  /**
   * What U and REDO name an edit of the selected objects made outside a
   * command: the title bar's drop-downs' `CHPROP` (desktop properties/d05-2,
   * d05-3b), the Properties palette's `Modify Property` (arrays/d20). WHY
   * the English words for the palette's in Spanish too: no Spanish palette
   * edit was probed (PROPS-D65).
   */
  private propertyStep(scope: SelectionScope): string {
    return this.text.message(
      scope === "selection" ? "changePropertiesStep" : "modifyPropertyStep"
    )
  }

  /**
   * The selected objects an edit applies to: all of them for the ribbon's
   * drop-downs, those the type filter leaves for the Properties palette.
   */
  private scopeIds(scope: SelectionScope): EntityId[] {
    const ids = this.selection.toArray()
    if (scope === "selection" || this.propertiesFilter === null) return ids
    const entities = ids
      .map((id) => this.document.get(id))
      .filter((entity): entity is Entity => entity !== undefined)
    return filterByType(entities, this.propertiesFilter).map(
      (entity) => entity.id
    )
  }

  /**
   * The objects of `scope` an edit from a palette or a drop-down changes: a
   * locked layer's are left unchanged and leave the selection, and a task
   * dialog says how many (desktop properties/d03-5, d03-6). Only the
   * palette's answer was probed; the drop-downs give the same (PROPS-D61).
   */
  private editableIds(
    scope: SelectionScope,
    takes: (entity: Entity) => boolean = () => true
  ): EntityId[] {
    // Only what the edit can change: a locked line is no text whose style a
    // pick left alone, so it neither leaves the selection nor is counted.
    const ids = this.scopeIds(scope).filter((id) => {
      const entity = this.document.get(id)
      return entity !== undefined && takes(entity)
    })
    const locked = ids.filter((id) => {
      const entity = this.document.get(id)
      return entity !== undefined && !this.document.isEntityEditable(entity)
    })
    if (locked.length === 0) return ids
    for (const id of locked) this.selection.remove(id)
    this.lockedObjectsDialog = { removed: locked.length }
    this.invalidateState()
    return ids.filter((id) => !locked.includes(id))
  }

  /** Closes the task dialog saying which locked objects an edit left out. */
  closeLockedObjectsDialog(): void {
    if (this.lockedObjectsDialog === null) return
    this.lockedObjectsDialog = null
    this.invalidateState()
  }

  setSelectionLayer(id: LayerId, scope: SelectionScope = "selection"): void {
    this.outside(this.propertyStep(scope), () =>
      setSelectionLayer(
        this.document,
        this.editableIds(scope),
        this.history,
        id
      )
    )
  }

  /**
   * The ribbon's layer drop-down: with objects selected it moves them to the
   * layer chosen, in one undo step, and the current layer stays; with nothing
   * selected it makes that layer current.
   */
  applyLayerControl(id: LayerId): void {
    if (this.selection.isEmpty()) this.setCurrentLayer(id)
    else this.setSelectionLayer(id)
  }

  setSelectionColor(
    color: EntityColor | typeof COLOR_BYLAYER,
    scope: SelectionScope = "selection"
  ): void {
    this.outside(this.propertyStep(scope), () =>
      setSelectionColor(
        this.document,
        this.editableIds(scope),
        this.history,
        color
      )
    )
  }

  setSelectionLinetype(
    linetype: LinetypeId | typeof LINETYPE_BYLAYER,
    scope: SelectionScope = "selection"
  ): void {
    this.outside(this.propertyStep(scope), () =>
      setSelectionLinetype(
        this.document,
        this.editableIds(scope),
        this.history,
        linetype
      )
    )
  }

  setSelectionLineweight(
    lineweight: Lineweight | typeof LINEWEIGHT_BYLAYER,
    scope: SelectionScope = "selection"
  ): void {
    this.outside(this.propertyStep(scope), () =>
      setSelectionLineweight(
        this.document,
        this.editableIds(scope),
        this.history,
        lineweight
      )
    )
  }

  /** Sets CECOLOR, the colour new objects take: a hex value or ByLayer. */
  setCurrentColor(color: EntityColor | typeof COLOR_BYLAYER): void {
    setCurrentProperties(this.document, this.history, { currentColor: color })
  }

  /** Sets CELTYPE, the linetype new objects take: a linetype or ByLayer. */
  setCurrentLinetype(linetype: LinetypeId | typeof LINETYPE_BYLAYER): void {
    setCurrentProperties(this.document, this.history, {
      currentLinetype: linetype,
    })
  }

  /** Sets CELWEIGHT, the lineweight new objects take: a standard value or ByLayer. */
  setCurrentLineweight(
    lineweight: Lineweight | typeof LINEWEIGHT_BYLAYER
  ): void {
    setCurrentProperties(this.document, this.history, {
      currentLineweight: lineweight,
    })
  }

  /**
   * The ribbon's Object Color drop-down, as its layer drop-down: with objects
   * selected it changes them, in one undo step; with nothing selected it sets
   * the current colour ("If no objects are selected, the drop-down lists …
   * display the current settings").
   */
  applyColorControl(color: EntityColor | typeof COLOR_BYLAYER): void {
    if (this.selection.isEmpty()) this.setCurrentColor(color)
    else this.setSelectionColor(color)
  }

  /** The Linetype drop-down: as {@link applyColorControl}, with CELTYPE. */
  applyLinetypeControl(linetype: LinetypeId | typeof LINETYPE_BYLAYER): void {
    if (this.selection.isEmpty()) this.setCurrentLinetype(linetype)
    else this.setSelectionLinetype(linetype)
  }

  /** The Lineweight drop-down: as {@link applyColorControl}, with CELWEIGHT. */
  applyLineweightControl(
    lineweight: Lineweight | typeof LINEWEIGHT_BYLAYER
  ): void {
    if (this.selection.isEmpty()) this.setCurrentLineweight(lineweight)
    else this.setSelectionLineweight(lineweight)
  }

  /** Retypes a geometry value of the one object the Properties palette edits. */
  setSelectionProperty(property: EntityProperty, text: string): boolean {
    // Stepping through the vertices changes nothing: no refusal.
    if (property === "vertex") {
      return this.setPaletteVertex(this.scopeIds("properties"), text)
    }
    return this.outside(this.propertyStep("properties"), () =>
      setSelectionProperty(
        this.document,
        this.editableIds("properties"),
        this.history,
        property,
        text,
        this.paletteVertex
      )
    )
  }

  /**
   * The polyline vertex the palette's Vertex row shows, or the spline's fit
   * or control point, as AutoCAD's palette steps through them: a number from
   * 1 to their count. No geometry changes, so nothing is undone.
   */
  private setPaletteVertex(ids: readonly EntityId[], text: string): boolean {
    const entity = ids.length === 1 ? this.document.get(ids[0]) : undefined
    const value = parseNumber(text)
    const count =
      entity?.type === "polyline" ||
      entity?.type === "polyline3d" ||
      entity?.type === "polygonMesh" ||
      entity?.type === "leader"
        ? entity.vertices.length
        : entity?.type === "spline"
          ? splineDataPoints(entity).length
          : entity?.type === "solid2d" || entity?.type === "face3d"
            ? entity.corners.length
            : 0
    if (value === null) return false
    const index = Math.round(value) - 1
    if (index < 0 || index >= count) return false
    this.paletteVertex = index
    this.invalidateState()
    return true
  }

  /** Updates the text of a dynamic-input field (defaults to the active one). */
  setDynamicInputText(text: string, fieldId?: string): void {
    const id = fieldId ?? this.dynamicInput.getActiveFieldId()
    if (!id) return
    const words = this.spaceEnded(id, text)
    if (words !== null) {
      // The space typed is the box's Enter, and the rest the next answer's
      // start (probe blocks/p313).
      this.dynamicInput.setText(id, words.answer)
      this.commitDynamicInput()
      if (words.rest !== "") this.setDynamicInputText(words.rest)
      this.invalidateState()
      return
    }
    this.optionList = null
    this.dynamicInput.setText(id, text)
    // A typed value hard-locks that field, so the tool's preview (rubber-band)
    // must recompute now — not only on the next pointer move — to reflect it.
    this.host.requestRender()
  }

  setActiveDynamicField(fieldId: string): void {
    this.dynamicInput.setActiveField(fieldId)
  }

  /**
   * A key pressed in a field of the dynamic input the host shows, by the
   * field's id (`EngineState.dynamicInput.fields`), whose text it types
   * through `setDynamicInputText`: whether the engine took the key. The
   * drawing's keys never reach the runtime from a field, so the field's
   * Enter, Space, Ctrl+Z and Tab are routed here as AutoCAD's box has them.
   * A Tab that moves to another field makes it the active one: the host
   * moves its focus there.
   */
  dynamicInputKey(
    fieldId: string,
    key: string,
    modifiers: {
      readonly shiftKey?: boolean
      readonly ctrlKey?: boolean
      readonly altKey?: boolean
    } = {}
  ): boolean {
    const fields = this.stateSnapshot.dynamicInput?.fields ?? []
    const field = fields.find((entry) => entry.id === fieldId)
    if (!field) return false
    const { shiftKey = false, ctrlKey = false, altKey = false } = modifiers
    // Enter breaks a paragraph, as in AutoCAD's editor; Ctrl+Enter closes it
    // and keeps the text.
    if (field.kind === "paragraphs") {
      if (key === "Enter" && ctrlKey) this.commitDynamicInput()
      else if (key === "Escape") this.cancelDynamicInput()
      else return false
      return true
    }
    const typed = field.value
    const value = field.kind !== "text"
    // A name or string that holds spaces takes one after what is typed, as
    // the command line does (desktop workspace/d06).
    const spaceEnters = value && !(this.takesSpaces() && typed.trim() !== "")
    // The Down arrow's option list takes its own keys first.
    if (!ctrlKey && !altKey && this.dynamicOptionKey(key)) return true
    if (key === "Enter" || (key === " " && spaceEnters)) {
      this.commitDynamicInput()
    } else if (
      value &&
      typed === "" &&
      ctrlKey &&
      !shiftKey &&
      key.toLowerCase() === "z"
    ) {
      // With nothing typed, the drawing's `_u` at the prompt, not the box's.
      this.runUndoMacro()
    } else if (key === "Escape") {
      this.cancelDynamicInput()
    } else if (key !== "Tab") {
      return false
    } else if (!shiftKey && typed === "" && this.cycleSnap()) {
      // While an object snap is shown and nothing is typed, Tab cycles the
      // snaps under the cursor.
    } else if (
      !shiftKey &&
      field.kind === "coordinate" &&
      typed.trim() !== "" &&
      !/[,<]/.test(typed)
    ) {
      // The first point's X, then Tab, then its Y: "Tab can replace the
      // comma".
      this.setDynamicInputText(`${typed},`, field.id)
    } else if (fields.length > 1) {
      // Between fields (Length and Angle), Shift+Tab backwards.
      const at = fields.indexOf(field)
      const step = shiftKey ? -1 : 1
      this.setActiveDynamicField(
        fields[(at + step + fields.length) % fields.length].id
      )
    } else {
      return false
    }
    return true
  }

  /**
   * Enter in the dynamic-input box. What is typed is submitted, an untyped
   * field beside it taking the cursor's reading (direct distance). With nothing
   * typed it is Enter at the Command prompt ("the actions required to complete
   * a command … are similar"): a form's defaults, else the default a session
   * reads from its empty text (LINE's Continue, CIRCLE's last radius), else the
   * drawing's Enter, which ends LINE. Never the readings alone: they only show
   * where the cursor is.
   */
  commitDynamicInput(): void {
    const session = this.dynamicInput.getSession()
    if (!session) return
    // A keyword typed into a value box answers the prompt, exactly as it does
    // at the command line. A free-text box holds content, never a keyword.
    const field = session.fields.find(
      (f) => f.id === this.dynamicInput.getActiveFieldId()
    )
    if (field && !isContentField(field.kind)) {
      const typed = this.dynamicInput.getText(field.id)
      if (this.pointModifierFirst(typed)) {
        this.dynamicInput.setText(field.id, "")
        return
      }
      const ids = matchKeywords(typed, this.offeredKeywords())
      if (ids.length > 0) {
        this.dynamicInput.setText(field.id, "")
        if (this.answerKeyword(typed, ids)) return
        // A word declared only to be refused (UCS's Face): the prompt's own
        // wrong answer, as any other.
        this.dynamicInput.setText(field.id, typed)
      }
    }
    if (this.clarifyingWords() !== null) {
      const typed = this.dynamicInput.typedAnswer()
      this.dynamicInput.clearTexts()
      this.answering(typed, () => this.unclarified(typed === ""))
      return
    }
    if (field && !isContentField(field.kind)) {
      if (this.transparentCommand(this.dynamicInput.getText(field.id))) return
    }
    this.answering(this.boxAnswer(field), () => this.commitBox(session, field))
  }

  /**
   * The box's answer as the history writes it: as typed, but a coordinate the
   * box reads from the prompt's base ({@link typedFramePoint}) with the `@` it
   * was read with — `5,-12` in COPY's tooltip is echoed `@5,-12` (desktop
   * move, after d02).
   */
  private boxAnswer(field: DynamicField | undefined): string {
    const typed = this.dynamicInput.typedAnswer()
    const relative =
      field !== undefined &&
      !isContentField(field.kind) &&
      this.dynamicInput.getText(field.id).trim() === typed &&
      isCoordinateExpression(typed) &&
      !/^[@#*]/.test(typed) &&
      (this.fromBase ?? this.toolAnchor()) !== null
    return relative ? `@${typed}` : typed
  }

  /**
   * A number typed in a point's box, at the command line or in the box:
   * AutoCAD's direct distance from the prompt's base, LASTPOINT where it has
   * none, towards the cursor (`pointAtDistance`), the same at every point
   * prompt, as AutoCAD 2023's console takes `5` at ID's, LINE's, CIRCLE's and
   * -PAN's first point (acc/dd1, dd5–dd7) and at 2P's second (dd17). Not
   * where the tool picks no point (ZOOM's factor), unless its box says where
   * from (`DynamicInputSession.directDistance`: a window's corners, wn1–wn6).
   */
  private directDistance(
    session: DynamicInputSession,
    field: DynamicField | undefined
  ): boolean {
    const lone = field?.kind === "coordinate" && session.fields.length === 1
    if (!field || !(lone || this.commandLinePoint(session))) return false
    const from = session.directDistance
    if (from === "typed") return false
    if (from === undefined && !(this.activeTool.wantsSnap?.() ?? true)) {
      return false
    }
    const text = this.dynamicInput.getText(field.id)
    const distance = isCoordinateExpression(text) ? null : parseNumber(text)
    if (distance === null) return false
    const anchor = from === undefined ? this.toolAnchor() : null
    const base =
      from !== undefined && from !== "lastPoint"
        ? from
        : anchor === null
          ? this.frame.pointToFrame(this.lastPoint)
          : withZ(anchor, zOf(anchor))
    // Under an angle override the cursor is held to that heading from the
    // anchor, so the distance runs along it (desktop rectang/d03), as LINE's
    // length does along its bent cursor.
    const held = anchor === null ? null : this.resolver.heldAngle()
    this.dynamicInput.clearTexts()
    const point = held
      ? this.alongHeld(base, held, distance)
      : this.atDistance(base, distance, anchor)
    // Under an object snap override the point is found as a pick there, as a
    // typed coordinate is: `_PER to 27` drops the foot onto what lies 27
    // along, defers it at LINE's first point, or is refused with nothing
    // there (probe line/p215); never the bare point 27 along.
    const override = this.snapping.getOverride()
    if (override !== null && override !== "none") this.pickTyped(point)
    else this.placePoint(point, true)
    return true
  }

  /** Whether the command line answers `session`'s point rather than its fields. */
  private commandLinePoint(session: DynamicInputSession): boolean {
    return this.answeringCommandLine && session.commandLinePoint === true
  }

  /**
   * The point `distance` from `base` along `dir`, on the side of the line the
   * cursor stands, as the resolver holds it there.
   */
  private alongHeld(base: Vec3, dir: Vec2, distance: number): Vec3 {
    const cursor =
      this.heldCursorScreen && this.screenToWork(this.heldCursorScreen)
    const side = cursor && V.dot(V.sub(cursor, base), dir) < 0 ? -1 : 1
    return withZ(V.add(base, V.scale(dir, side * distance)), zOf(base))
  }

  /**
   * The point `distance` from `base` towards the cursor's last place on the
   * drawing, in the frame (`pointAtDistance`). With the tool's `anchor`, the
   * cursor as the resolver bends it from there, Ortho and Polar included, as
   * LINE's length runs along its bent cursor (inquiry/p141, p170).
   */
  private atDistance(
    base: Vec3,
    distance: number,
    anchor: Vec2 | Vec3 | null = null
  ): Vec3 {
    const raw =
      this.heldCursorScreen && this.screenToWork(this.heldCursorScreen)
    const cursor =
      raw && anchor !== null
        ? this.resolver.resolve(raw, null, anchor, this.pointerShift).point
        : raw
    return pointAtDistance({ ucs: this.frame.ucs }, base, cursor, distance)
  }

  /** {@link commitDynamicInput}'s value, returning whether the prompt took it. */
  private commitBox(
    session: DynamicInputSession,
    field: DynamicField | undefined
  ): boolean {
    if (session.coordinateAsNumber === true && field) {
      // The `#` is the absolute prefix a command-line coordinate comes with.
      const typed = this.dynamicInput.getText(field.id).trim().replace(/^#/, "")
      const first = /^([^,@*<]+),/.exec(typed)
      if (first && isCoordinateExpression(typed)) {
        this.dynamicInput.setText(field.id, first[1])
      }
    }
    this.pointTyped = this.typedPoint(field)
    const values = this.dynamicInput.resolveValues()
    const override = this.snapping.getOverride()
    if (this.pointTyped !== null && override !== null && override !== "none") {
      this.dynamicInput.clearTexts()
      this.pickTyped(this.frame.pointToFrame(this.pointTyped))
    } else if (this.pointTyped !== null && this.pointMeasuredField() !== null) {
      // AutoCAD's distance and angle input take a point as a pick there: the
      // radius to `25,20`, OFFSET's first of two points.
      const point = this.frame.pointToFrame(this.pointTyped)
      this.dynamicInput.clearTexts()
      if (this.measuresPoints()) {
        const took = this.measurePoint(this.frameToTool(point))
        // The value was answered as typed, by the box's own commit.
        if (!took || this.measuring === null) return took
      } else {
        this.placePoint(point, true)
      }
    } else if (values && !this.commandLinePoint(session)) {
      const point =
        override !== null && override !== "none"
          ? (session.point?.(values, this.toolContext) ?? null)
          : null
      if (point === null) {
        session.commit(values, this.toolContext)
      } else {
        this.dynamicInput.clearTexts()
        this.pickTyped(this.frame.pointToFrame(this.toolPointToWorld(point)))
      }
    } else if (this.directDistance(session, field)) {
      // Given as a pick there, which LASTPOINT and the tool take as any other.
    } else if (!session.commitRaw?.(this.toolContext)) {
      // The numeric fields don't resolve and the session has no raw handler (or
      // it rejected the text, e.g. an incomplete coordinate): nothing to do,
      // unless nothing was typed — then the prompt has no default to give.
      if (!this.dynamicInput.hasTypedText()) {
        // The drawing's own Enter, which must not come back to the box.
        this.enterFromBox = true
        try {
          this.keyDown(plainKey("Enter"))
        } finally {
          this.enterFromBox = false
        }
        return true
      }
      if (field && !isContentField(field.kind)) {
        // A value the prompt cannot take is refused and asked again, as
        // AutoCAD's prompt refuses it, rather than left for the next keys to
        // run on from ("ndo" after U, then "_u" read as "ndo_u").
        this.dynamicInput.clearTexts()
        this.invalidateState()
        return this.refuse()
      }
      return false
    }
    // A tool that opened its next question in the commit may have filled it
    // (a default in the box), so only the session just answered is cleared.
    if (this.dynamicInput.getSession() === session) {
      this.dynamicInput.clearTexts()
    }
    // Committing a value places/edits a point, which consumes any acquired
    // object-snap-tracking references and the override — just like a click.
    this.resetTracking()
    this.snapping.clearOverride()
    // The point given is the next one's base, so the rubber band, Ortho and
    // Polar measure from it at once, where the cursor still stands: a length
    // typed next, mouse unmoved, runs towards the cursor, not on along the
    // last segment.
    if (this.lastPointerScreen && this.dynamicInput.isOpen()) {
      this.updateSnap(this.lastPointerScreen)
      this.replayPointerMove()
    }
    this.host.requestRender()
    return true
  }

  /**
   * Cancels dynamic input; the active tool aborts its in-progress operation.
   *
   * Escape also drops any acquired object-snap-tracking references, matching
   * AutoCAD (Esc ends the command *and* clears tracking acquisition). Because
   * the floating input steals keyboard focus while open, this is the Escape the
   * user actually hits, so tracking must be reset here too — not only on the
   * canvas keydown path.
   */
  cancelDynamicInput(): void {
    if (this.asksToSaveText() || this.escapesWithin()) return
    this.cancelInput()
  }

  /** The Escape that cancels the running command from its box. */
  private cancelInput(): void {
    this.resetTracking()
    this.snapping.clearOverride()
    this.answering(this.text.message("commandCancelled"), () => {
      this.clarifying = null
      this.activeTool.onKeyDown?.(plainKey("Escape"), this.toolContext)
      this.returnToNeutralTool()
      return true
    })
    this.host.requestRender()
    this.host.focusSurface()
  }

  /**
   * An Escape the running tool takes as a step back ({@link Tool.onEscape}),
   * the prompt it leaves answered `*Cancel*` where the tool says so.
   */
  private escapesWithin(): boolean {
    const tool = this.activeTool
    if (!tool.onEscape) return false
    let stepped: boolean | "cancelled" = false
    this.answering(this.text.message("commandCancelled"), () => {
      stepped = tool.onEscape?.(this.toolContext) ?? false
      return stepped === "cancelled"
    })
    if (stepped === false) return false
    this.resetTracking()
    this.snapping.clearOverride()
    this.invalidateState()
    this.host.focusSurface()
    this.host.requestRender()
    return true
  }

  /**
   * Escape in a multiline text editor holding changes: the command stays and
   * AutoCAD's task dialog asks (`Multiline Text - Unsaved Changes`, desktop
   * text/d05-5), answered by {@link answerUnsavedText}.
   */
  private asksToSaveText(): boolean {
    if (!(this.activeTool.hasUnsavedText?.(this.toolContext) ?? false)) {
      return false
    }
    this.unsavedTextDialog = true
    this.invalidateState()
    this.host.requestRender()
    return true
  }

  /**
   * The Loft Settings dialog's answer: OK with what it holds lofts and ends
   * LOFT, Cancel (null) asks LOFT's options again.
   */
  answerLoftSettings(choice: LoftSettings | null): void {
    const tool = this.activeTool
    if (!(tool instanceof LoftTool)) return
    const outcome = tool.answerSettings(choice, this.toolContext)
    if (outcome === "unhandled") return
    if (outcome === "end") {
      this.resetTracking()
      this.returnToNeutralTool()
    }
    this.invalidateState()
    this.host.requestRender()
    this.host.focusSurface()
  }

  /**
   * The Unsaved Changes dialog's answer: Yes keeps the text as Ctrl+Enter
   * does, No is the Escape it held back (nothing is made), Cancel goes back
   * to the editor as it was (desktop text/d05-5). Its `Always perform my
   * current choice` is not offered.
   */
  answerUnsavedText(answer: "yes" | "no" | "cancel"): void {
    if (!this.unsavedTextDialog) return
    this.unsavedTextDialog = false
    if (this.activeTool.hasUnsavedText?.(this.toolContext) ?? false) {
      if (answer === "yes") this.commitDynamicInput()
      else if (answer === "no") this.cancelInput()
    }
    this.invalidateState()
    this.host.requestRender()
  }

  /**
   * Invokes a command option (keyword) the active tool currently offers —
   * AutoCAD's `[Close/Undo]` prompt — named as a user types it: its
   * abbreviation or its word in the command language, or `_` and the global
   * one. The tool performs the action and reports whether the command continues
   * or has ended; on end we drop back to the neutral Select tool, like any
   * other completion. Returns whether it named an option, so callers can decide
   * whether to swallow it.
   */
  invokeToolOption(input: string): boolean {
    const ids = matchKeywords(input, this.offeredKeywords())
    return ids.length > 0 && this.answerKeyword(input, ids)
  }

  /** The keywords the active tool offers, in both of their languages. */
  private offeredKeywords() {
    // FROM's `Base point:` and `<Offset>:` take no keyword: `U` there is an
    // invalid point (probe line/p211).
    if (this.fromRuns()) return []
    return optionKeywords(
      this.activeTool,
      this.text,
      this.activeTool.commandOptions?.() ?? []
    )
  }

  private invokeOption(id: string, typed?: string): boolean {
    // A keyword answers the tool's question at a filter's prompts too
    // (f45, f46, f50).
    if (this.filterAsks()) this.endFilter()
    const outcome =
      this.activeTool.invokeOption?.(id, this.toolContext, typed) ?? "unhandled"
    if (outcome === "unhandled") return false
    if (outcome === "end") {
      this.resetTracking()
      this.returnToNeutralTool()
    }
    // Rebuild the UI state so the command-option chips reflect any toggle the
    // option flipped (e.g. Erase: No → Yes), not just the redrawn scene.
    this.invalidateState()
    this.host.requestRender()
    this.host.focusSurface()
    return true
  }

  setDocumentUnit(unit: LengthUnit): void {
    this.document.setUnit(unit)
  }

  setDocumentPrecision(precision: number): void {
    this.document.setPrecision(precision)
  }

  /**
   * The Drawing Units dialog's OK: the insertion scale's unit (INSUNITS) and
   * the length precision (LUPREC, 0 to 8 places, p300), in UNITS' step
   * (p307, p308), or the step of the command `'UNITS` interrupted.
   */
  applyDrawingUnits(unit: LengthUnit, precision: number): void {
    const settings = this.document.getSettings()
    const digits = Math.max(
      0,
      Math.min(LENGTH_PRECISIONS.length - 1, Math.round(precision))
    )
    const patch: { unit?: LengthUnit; precision?: number } = {}
    if (unit !== settings.unit) patch.unit = unit
    if (digits !== settings.precision) patch.precision = digits
    if (Object.keys(patch).length > 0) {
      this.executeOutside(
        new UpdateSettingsCommand(patch),
        this.text.commandNames("UNITS")[0]
      )
    }
  }

  /** Sets the global linetype scale (AutoCAD's LTSCALE). */
  setLtScale(ltScale: number): void {
    this.document.setLtScale(ltScale)
  }

  /**
   * A new dimension style copied from `basedOn`, current with `makeCurrent`:
   * a step of the Dimension Style Manager's. Unnamed, it is `Copy of ISO-25`.
   */
  createDimStyle(
    name?: string,
    basedOn?: DimStyleId,
    makeCurrent = true
  ): DimStyleId {
    const style = newDimStyle(this.document, name, basedOn, (base) =>
      this.text.copyName(base)
    )
    this.dimStyleStep(new AddDimStyleCommand(style, makeCurrent))
    return style.id
  }

  /** A change to a dimension style; a name in use is refused at the prompt. */
  updateDimStyle(id: DimStyleId, patch: Partial<Omit<DimStyle, "id">>): void {
    const refusal = updateDimStyle(
      this.document,
      (command) => this.dimStyleStep(command),
      id,
      patch
    )
    if (refusal !== null) this.refuseStyleName("dimension", patch.name)
  }

  setCurrentDimStyle(id: DimStyleId): void {
    setCurrentDimStyle(
      this.document,
      (command) => this.dimStyleStep(command),
      id
    )
  }

  /**
   * Removes a dimension style if allowed (never the base `ISO-25`, the current
   * style, or one still in use). Returns whether it was removed.
   */
  removeDimStyle(id: DimStyleId): boolean {
    return removeDimStyle(
      this.document,
      (command) => this.dimStyleStep(command),
      id
    )
  }

  /**
   * One of the Dimension Style Manager's edits, a step U names `DIMSTYLE`
   * (desktop d05; -DIMSTYLE's is `-DIMSTYLE`, p05). Made from the manager, it
   * joins DIMSTYLE's run; from elsewhere mid-command, that command's step.
   */
  private dimStyleStep(command: Command): void {
    this.executeOutside(command, this.text.commandNames("DIMSTYLE")[0])
  }

  /**
   * Puts the dimensions and leaders the Properties palette edits on style
   * `id`, or with `"selection"` every selected one, as the ribbon's list.
   */
  setSelectionDimStyle(
    id: DimStyleId,
    scope: SelectionScope = "properties"
  ): void {
    this.outside(this.propertyStep(scope), () =>
      setSelectionDimStyle(
        this.document,
        this.editableIds(scope, (e) => hasStyleOf(e, "dimension")),
        this.history,
        id
      )
    )
  }

  /**
   * The ribbon's Dimension Style list (AcDimensionStyleGallery), bound as its
   * Text Style list is ({@link applyTextStyleControl}): the selected
   * dimensions and leaders take the style, else it becomes current, a step
   * U names `'DIMSTYLE` (unverified on the desktop).
   */
  applyDimStyleControl(id: DimStyleId): void {
    if (this.selectionHolds("dimension")) {
      this.setSelectionDimStyle(id, "selection")
      return
    }
    setCurrentDimStyle(
      this.document,
      (command) =>
        this.executeOutside(command, this.text.transparentCommand("DIMSTYLE")),
      id
    )
  }

  /** Whether the selection holds an object that takes a style of `table`. */
  private selectionHolds(table: "text" | "dimension"): boolean {
    return this.selection.toArray().some((id) => {
      const entity = this.document.get(id)
      return entity !== undefined && hasStyleOf(entity, table)
    })
  }

  /**
   * A new text style copied from `basedOn`, current with `makeCurrent`: a step
   * of the Text Style dialog's. Unnamed, it is the dialog's `style1`.
   */
  createTextStyle(
    name?: string,
    basedOn?: TextStyleId,
    makeCurrent = true
  ): TextStyleId {
    const style = newTextStyle(this.document, name, basedOn, (n) =>
      this.text.defaultTextStyleName(n)
    )
    this.styleStep(new AddTextStyleCommand(style, makeCurrent))
    return style.id
  }

  /** A change to a text style; a name in use is refused at the prompt. */
  updateTextStyle(
    id: TextStyleId,
    patch: Partial<Omit<TextStyle, "id">>
  ): void {
    const refusal = updateTextStyle(
      this.document,
      (command) => this.styleStep(command),
      id,
      patch
    )
    if (refusal !== null) this.refuseStyleName("text", patch.name)
  }

  setCurrentTextStyle(id: TextStyleId): void {
    setCurrentTextStyle(this.document, (command) => this.styleStep(command), id)
  }

  /** Removes an unused text style. Returns whether it was removed. */
  removeTextStyle(id: TextStyleId): boolean {
    return removeTextStyle(
      this.document,
      (command) => this.styleStep(command),
      id
    )
  }

  /**
   * One of the Text Style dialog's edits, a step U names `STYLE` (desktop
   * d07; -STYLE's is `-STYLE`, text/p320). Made from the dialog, it joins
   * STYLE's run; mid-command, a TEXT's Style option, that command's step.
   */
  private styleStep(command: Command): void {
    this.executeOutside(command, this.text.commandNames("STYLE")[0])
  }

  /**
   * A rename onto a name another style has, any case: AutoCAD's words
   * (text/p323, p336; table 21392 with 26363 or 26367), at the prompt.
   */
  private refuseStyleName(
    table: "text" | "dimension",
    name: string | undefined
  ): void {
    this.commandLine.write(
      "error",
      this.text.message("styleNameInUse", { table, name: name?.trim() ?? "" })
    )
    this.commandLine.write("error", this.text.message("invalid"))
    this.commandLineVisible = true
    this.invalidateState()
  }

  /**
   * Puts the text objects the Properties palette edits on style `id`, or
   * with `"selection"` every selected one, as the ribbon's list.
   */
  setSelectionTextStyle(
    id: TextStyleId,
    scope: SelectionScope = "properties"
  ): void {
    this.outside(this.propertyStep(scope), () =>
      setSelectionTextStyle(
        this.document,
        this.editableIds(scope, (e) => hasStyleOf(e, "text")),
        this.history,
        id
      )
    )
  }

  /**
   * The ribbon's Text Style list (AcTextStyleCombo), bound to the selection's
   * effective property as the layer, colour, linetype and lineweight lists
   * are (AcWindows.resources.dll's BAML: `EffectiveProperties[TextStyle]`
   * beside `.Layer` and `[Color]`): with text objects selected they take the
   * style, a step U names `CHPROP` as those lists' edits; else the style
   * becomes current (TEXTSTYLE), a step U names `'TEXTSTYLE` as the layer
   * list's names `'CLAYER` — unverified on the desktop, as is what a pick
   * does with a selection that holds no text (here it sets TEXTSTYLE).
   */
  applyTextStyleControl(id: TextStyleId): void {
    if (this.selectionHolds("text")) {
      this.setSelectionTextStyle(id, "selection")
      return
    }
    setCurrentTextStyle(
      this.document,
      (command) =>
        this.executeOutside(command, this.text.transparentCommand("TEXTSTYLE")),
      id
    )
  }

  /**
   * Narrows the Properties palette to one object type of the selection, or
   * widens it to all with null ("modify the properties of a single object
   * type at a time"). The selection itself is kept.
   */
  setPropertiesFilter(type: ObjectType | null): void {
    if (this.propertiesFilter === type) return
    this.propertiesFilter = type
    this.invalidateState()
  }

  /**
   * The name New would give a style copied from `basedOn`, unmade: what the
   * Create New Dimension Style dialog's New Style Name (`Copy of ISO-25`,
   * d05-2) and New Text Style's Style Name (`style1`, d07-2) start with.
   */
  proposedStyleName(table: StyleDialog, basedOn?: string): string {
    return table === "dimension"
      ? newDimStyle(this.document, undefined, basedOn, (base) =>
          this.text.copyName(base)
        ).name
      : newTextStyle(this.document, undefined, basedOn, (n) =>
          this.text.defaultTextStyleName(n)
        ).name
  }

  /**
   * Shows or hides a style dialog. Closed, it ends the STYLE or DIMSTYLE run
   * it belongs to, resuming a command `'STYLE` interrupted.
   */
  setStyleDialog(dialog: StyleDialog | null): void {
    if (this.styleDialog === dialog) return
    this.styleDialog = dialog
    if (dialog === null && this.activeTool instanceof StyleDialogTool) {
      this.returnToNeutralTool()
    }
    this.invalidateState()
  }

  /**
   * Opens a palette (LAYER, PROPERTIES, BLOCKSPALETTE…), the others as they
   * are. With Clean Screen on it shows, as a palette opened then does, while
   * the ones Clean Screen hid stay hidden.
   */
  showPalette(id: PaletteId): void {
    if (this.cleanScreen && !this.cleanScreenPalettes.includes(id)) {
      this.cleanScreenPalettes = [...this.cleanScreenPalettes, id]
      this.invalidateState()
    }
    if (this.palettesOpen[id]) return
    this.palettesOpen = { ...this.palettesOpen, [id]: true }
    this.invalidateState()
  }

  /**
   * Closes one palette (its Close, LAYERCLOSE, PROPERTIESCLOSE), the others
   * as they are.
   */
  closePalette(id: PaletteId): void {
    if (!this.palettesOpen[id]) return
    this.palettesOpen = { ...this.palettesOpen, [id]: false }
    this.cleanScreenPalettes = this.cleanScreenPalettes.filter(
      (shown) => shown !== id
    )
    this.invalidateState()
  }

  /** A palette's trigger: closes it while it shows, else opens it. */
  togglePalette(id: PaletteId): void {
    if (this.paletteShows(id)) this.closePalette(id)
    else this.showPalette(id)
  }

  /** Open and not hidden by Clean Screen. */
  private paletteShows(id: PaletteId): boolean {
    return (
      this.palettesOpen[id] &&
      (!this.cleanScreen || this.cleanScreenPalettes.includes(id))
    )
  }

  /**
   * Shows or hides the Drawing Units dialog. Closed, it ends the UNITS run
   * it belongs to, resuming the command `'UNITS` interrupted (p303).
   */
  setUnitsDialog(open: boolean): void {
    if (this.unitsDialog === open) return
    this.unitsDialog = open
    if (!open && this.activeTool instanceof UnitsTool) {
      this.returnToNeutralTool()
    }
    this.invalidateState()
  }

  /**
   * Shows or hides the Point Style dialog (PTYPE). Closed, it ends the PTYPE
   * run it belongs to, resuming a command `'PTYPE` interrupted.
   */
  setPointStyleDialog(open: boolean): void {
    if (this.pointStyleDialog === open) return
    this.pointStyleDialog = open
    if (!open && this.activeTool instanceof PointStyleTool) {
      this.returnToNeutralTool()
    }
    this.invalidateState()
  }

  /**
   * The Point Style dialog's OK: PDMODE and PDSIZE, in PTYPE's step,
   * `Regenerating model.` written twice (desktop point/d01). A figure PDMODE
   * has none for changes nothing.
   */
  applyPointStyle(mode: number, size: number): void {
    if (!isPointMode(mode) || !Number.isFinite(size)) return
    const settings = this.document.getSettings()
    const patch: { pointMode?: number; pointSize?: number } = {}
    if (mode !== settings.pointMode) patch.pointMode = mode
    if (size !== settings.pointSize) patch.pointSize = size
    if (Object.keys(patch).length > 0) {
      this.executeOutside(
        new UpdateSettingsCommand(patch),
        this.text.commandNames("PTYPE")[0]
      )
      this.history.markRegenerated()
      // Once for each variable OK sets (desktop point/d01, PDSIZE changed);
      // an OK that changed nothing says nothing (unverified).
      this.sayRegenerating()
      this.sayRegenerating()
    }
  }

  /**
   * The status bar's Units: acad.cuix's `'_units` (ID_Units), transparent
   * inside a running command (WORKSPACE-D68). WHY not the application menu's
   * `^C^C_UNITS`: AutoCAD's status-bar Units is a menu of formats, no dialog,
   * so the button runs UNITS's own macro.
   */
  openDrawingUnits(): void {
    if (this.runMacro("UNITS", { echo: "'_units" })) this.host.focusSurface()
  }

  /**
   * The application menu's Drawing Utilities ▸ Units: the running command
   * cancelled, `_UNITS` echoed, a step U names `UNITS GROUP` (desktop
   * workspace/d05-4).
   */
  openDrawingUnitsFromMenu(): void {
    this.runAccelerator("UNITS", "_UNITS")
  }

  /**
   * A file button of the Quick Access Toolbar or the application menu:
   * acad.cuix's `^C^C` macro, the running command cancelled and the macro
   * echoed as each writes it, in a menu group (desktop clipboard/d08).
   */
  runFileButton(
    bar: "quickAccess" | "applicationMenu",
    button: "new" | "open" | "save" | "saveAs"
  ): void {
    const [command, echo] = FILE_BUTTON_MACROS[bar][button]
    this.runAccelerator(command, echo)
  }

  /**
   * A ribbon button that runs a command of its own rather than a tool, as its
   * acad.cuix macro types it: Text Style's and Dimension Style's `'_style`
   * and `'_dimstyle` (ID_Style, ID_Ddim), transparent inside a running
   * command, and the Properties panel's dialog launcher, `^C^C_properties`
   * or, with the palette shown, `^C^C_propertiesclose` (its `$M=` on
   * OPMSTATE), as Ctrl+1.
   */
  runRibbonButton(button: RibbonButton): void {
    switch (button) {
      case "properties": {
        const shown = this.paletteShows("properties")
        this.runAccelerator(
          shown ? "PROPERTIESCLOSE" : "PROPERTIES",
          shown ? "_propertiesclose" : "_properties"
        )
        return
      }
      case "textStyle":
      case "dimensionStyle":
        // A menu group, as every macro of the chrome: U names the group,
        // never the command before it (desktop workspace/d02–d05).
        this.runTransparentMacro(button === "textStyle" ? "STYLE" : "DIMSTYLE")
        return
      // The style lists' last entries, Manage Text Styles... and Manage
      // Dimension Styles...: `^C^C_STYLE` and `^C^C_DIMSTYLE`, not the
      // buttons' transparent macros (AcWindows.resources.dll's BAML).
      case "manageTextStyles":
        this.runAccelerator("STYLE", "_STYLE")
        return
      case "manageDimensionStyles":
        this.runAccelerator("DIMSTYLE", "_DIMSTYLE")
        return
      // Annotate › Dimensions' Update: ID_DimstyleA `^C^C_-dimstyle _apply`.
      case "dimensionUpdate":
        this.runMacroAnswering("-DIMSTYLE", "_-dimstyle", "_apply")
        return
      // View › Viewport Tools' UCS Icon (AcUcsiconToggleButton, no macro):
      // `_ucsicon` echoed, then `_off` or `_on` at its prompt, a step U names
      // `UCSICON GROUP` (UI Automation, research/ui/2026-11-24/block4).
      case "ucsIcon":
        this.runMacroAnswering(
          "UCSICON",
          "_ucsicon",
          this.document.getSettings().ucsIcon.visible ? "_off" : "_on"
        )
        return
      // Its View Cube (AcViewCubeToggleButton): no echo, NAVVCUBEDISPLAY
      // between 3 and 1, a step U names `'NAVVCUBEDISPLAY` (block4).
      case "viewCube":
        this.setVariableFromChrome(
          "NAVVCUBEDISPLAY",
          this.document.getSettings().viewCube.visible ? 1 : 3
        )
        return
      // 3D Tools' Extrude, Revolve, Loft and Sweep: ID_Extrude2
      // `^C^C^R_extrude;`, ID_Revolve2 `^C^C^R_revolve;`, ID_Loft2
      // `^C^C^R_loft;` and ID_Sweep2 `^C^C^R_sweep;`, which answer no MOde,
      // where the tools' own macro is 3D Modeling's Home (`_MO _SO`,
      // ID_Extrude).
      case "extrude":
      case "revolve":
      case "loft":
      case "sweep":
        this.runAccelerator(button.toUpperCase(), `_${button}`)
        return
      default:
        this.runMacroAnswering("UCS", "_ucs", UCS_ANSWERS[button])
    }
  }

  /**
   * A `^C^C` macro that answers its command's first prompt (`^C^C_ucs _w`):
   * the running command cancelled, the command echoed and run in a menu
   * group, then the answer typed, as the desktop writes it.
   */
  private runMacroAnswering(
    command: string,
    echo: string,
    answer: string
  ): void {
    this.runAccelerator(command, echo)
    if (this.activeTool.id === "select") return
    this.setCommandLineText(answer)
    this.submitCommandLine()
  }

  /**
   * A system variable a control of the chrome sets with no echo (the View
   * Cube toggle, the Attribute Display drop-down): a step U names as the
   * variable typed transparently, `'ATTMODE`, joining a running command's.
   */
  private setVariableFromChrome(name: string, value: number): void {
    const variable = systemVariableNamed(name)
    if (!variable || variable.type !== "integer" || !variable.set) return
    if (variable.read(this.toolContext) === value) return
    const change = variable.set(value, this.toolContext)
    if (change) this.executeOutside(change, `'${variable.name}`)
  }

  /**
   * The Visual Styles gallery (AcVisualStyleGalleryControl): a style picked
   * runs VSCURRENT with no echo, the running command cancelled, a step U
   * names `VSCURRENT GROUP` and regenerates on (`VSCURRENT GROUP
   * Regenerating model.` back into 2D Wireframe); the pick itself says
   * nothing, into 2D Wireframe neither (research/ui/2026-11-24/block4).
   */
  setVisualStyle(style: VisualStyle): void {
    if (this.activeTool.id !== "select") this.cancelCommand()
    if (this.document.getSettings().visualStyle === style) return
    const [name] = this.text.commandNames("VSCURRENT")
    // Marked before the step is pushed, which takes the mark with it.
    this.history.markRegenerated()
    this.executeOutside(
      new UpdateSettingsCommand({ visualStyle: style }),
      this.text.message("menuStep", { command: name })
    )
  }

  /**
   * The Attribute Display drop-down (AcATTMODEDataBoundDropDown) of Home's
   * and Insert's Block panels: ATTMODE set with no echo and no
   * regeneration said, a step U names `'ATTMODE` (block4). WHY not its
   * entries' `'_attdisp _n` macros (ID_AttdispNo/On/Of): the desktop's
   * drop-down echoes none of them.
   */
  setAttributeDisplay(display: AttributeDisplay): void {
    if (this.document.getSettings().attributeDisplay === display) return
    this.executeOutside(new SetAttributeDisplayCommand(display), "'ATTMODE")
  }

  purgeBlocks(ids?: readonly BlockId[]): number {
    return purgeBlocks(this.document, this.history, ids)
  }

  /**
   * Starts -INSERT with the block already chosen — the palette's "clicking
   * and placing them", which skips the name prompt and asks what the
   * palette's Options leave to ask, as when typed: by default the point
   * alone, at scale 1 and angle 0 (2027 help, Blocks Palette, Options).
   * WHY no echo: AutoCAD writes only -INSERT's point prompt, and U and REDO
   * name the step -INSERT (desktop d06-6, d06-9).
   */
  insertBlock(id: BlockId): void {
    const block = this.document.getBlock(id)
    // An xref is no block the palette offers, and -INSERT refuses its name.
    if (!block || block.xref) return
    const command = "-INSERT"
    this.starting = command
    this.startingName = this.text.commandNames(command)[0]
    this.commandStarts(command)
    try {
      this.startTool("insert")
    } finally {
      this.starting = null
      this.startingName = null
    }
    this.insert.beginInsert(
      id,
      this.toolContext,
      paletteInsert(this.blockInsert)
    )
    this.invalidateState()
    this.host.requestRender()
  }

  /** The Blocks palette's view: icons of a size, or a list. */
  setBlocksView(view: BlocksView): void {
    if (this.blocksView === view) return
    this.blocksView = view
    this.invalidateState()
  }

  /** Turns one of the Blocks palette's checks, or its Uniform Scale, on or off. */
  setBlockInsertCheck(check: BlockInsertCheck, on: boolean): void {
    if (this.blockInsert[check] === on) return
    this.blockInsert = { ...this.blockInsert, [check]: on }
    this.invalidateState()
  }

  /**
   * Types one of the Blocks palette's fields: false, and the field keeps its
   * value, where the text is no number (or no angle) or a scale is 0.
   */
  setBlockInsertValue(field: BlockInsertField, text: string): boolean {
    const next = typedBlockInsertValue(this.blockInsert, field, text)
    if (!next) return false
    this.blockInsert = next
    this.invalidateState()
    return true
  }

  /** Hatch Creation's swatch of a pattern, `size` px square (`buildHatchSwatch`). */
  buildHatchSwatch(pattern: string, size: number): Scene | null {
    return buildHatchSwatch(this.document, pattern, size)
  }

  buildBlockPreview(id: BlockId, width: number, height: number): Scene | null {
    return buildBlockPreview(this.document, id, width, height)
  }

  /**
   * Sets the current dimension style's overall scale (AutoCAD's DIMSCALE) — how
   * much bigger than their plotted size dimensions are drawn, so annotation
   * stays readable on a drawing made at 1:1.
   */
  setDimScale(scale: number): void {
    this.updateDimStyle(this.document.getCurrentDimStyleId(), { scale })
  }

  /**
   * Shows or hides real lineweight thickness (AutoCAD's LWDISPLAY, which U
   * puts back naming it, properties/p157b). WHY `LWDISPLAY` for the status
   * bar's button too: only the variable typed was probed.
   */
  toggleLineweightDisplay(): void {
    this.executeOutside(
      new UpdateSettingsCommand({
        lwDisplay: !this.document.getSettings().lwDisplay,
      }),
      "LWDISPLAY"
    )
  }

  /** Serialises the current drawing to a downloadable JSON string. */
  serializeDrawing(): string {
    return serializeDrawing(this.document)
  }

  /**
   * The drawing's name with this engine's extension (`plan.ecad.json` for a
   * plan.dxf opened), else a dated one, e.g. `drawing-2026-07-10.ecad.json`.
   */
  suggestedFileName(): string {
    return this.drawingName === null
      ? suggestedFileName((date) => this.text.fileName(date))
      : saveFileName(this.drawingName, "drawing")
  }

  /**
   * Writes the drawing out through the file transport (AutoCAD's QSAVE). Run
   * as a command, the save is a step of its own that U and REDO name and
   * regenerate for (`QSAVE Regenerating model.`, clipboard/p204, p205, p214):
   * a download always completes (CLIPBOARD-D2). One that wrote nothing is a
   * cancelled one, no step (Ctrl+S's `GROUP QSAVE`, desktop workspace/d04).
   */
  saveDrawingToFile(): void {
    if (!this.files) {
      this.reportFileError(this.text.message("saveUnavailable"))
      return
    }
    const fileName = this.suggestedFileName()
    this.files.save(this.serializeDrawing(), fileName)
    // A new drawing takes the name of the file written, as AutoCAD's QSAVE
    // of an untitled drawing names it through Save As.
    if (this.drawingName === null) {
      this.drawingName = fileName
      this.invalidateState()
    }
    if (this.startingName === null) return
    this.history.markRegenerated()
    this.history.recordEmpty(this.startingName)
  }

  /** Whether the host can write files: SAVEAS opens its dialog only then. */
  filesAvailable(): boolean {
    return this.files !== null
  }

  /**
   * Shows or hides SAVEAS's, SAVE's or DXFOUT's Save Drawing As dialog, on
   * the 2018 DXF type for DXFOUT and on this engine's drawing for the others
   * (desktop dxf/d01), with the session's DXF Options. Opening it loads the
   * DXF writer, so a Save never waits on it.
   */
  showSaveAsDialog(command: string, open: boolean): void {
    if (!open) {
      if (this.saveAsDialog === null) return
      this.saveAsDialog = null
      this.invalidateState()
      return
    }
    const fileType = command === "DXFOUT" ? "dxf2018" : "drawing"
    this.saveAsDialog = {
      command,
      fileType,
      fileName: saveFileName(this.suggestedFileName(), fileType),
      dxf: this.dxfSettings,
    }
    void loadDxfWriter().then(
      (writer) => {
        this.dxfWriter = writer
      },
      () => {}
    )
    this.invalidateState()
  }

  /**
   * The Save Drawing As dialog closed with Cancel or Escape: its command
   * ends, writing nothing (desktop dxf/d01: `Command: _DXFOUT`, then
   * `Command:`). Opening it is the commands' own.
   */
  setSaveAsDialog(open: boolean): void {
    if (open || this.saveAsDialog === null) return
    const tool = this.activeTool
    if (tool instanceof SaveAsTool && tool.atDialog()) {
      this.returnToNeutralTool()
      return
    }
    this.showSaveAsDialog("", false)
  }

  /**
   * The Save Drawing As dialog's Save: this engine's drawing, or a DXF of
   * the version chosen with DXF Options, which the session keeps. With
   * Select objects the command asks `Select objects:` first and the file
   * holds that set (desktop dxf/d01). A precision under 16 warns as AutoCAD
   * does (27480, x015), and what a DXF cannot hold is said.
   */
  async saveAs(choice: SaveAsChoice): Promise<void> {
    if (!this.atSaveAsDialog()) return
    const settled: SaveAsChoice = {
      ...choice,
      fileName: saveFileName(choice.fileName, choice.fileType),
    }
    if (choice.fileType !== "drawing") {
      let writer: DxfWriter
      try {
        writer = this.dxfWriter ?? (await loadDxfWriter())
      } catch {
        // The writer would not load: said where AutoCAD answers, the dialog
        // left open for another try.
        if (this.atSaveAsDialog()) {
          this.reportFileError(this.text.message("saveFailed"))
        }
        return
      }
      if (!this.atSaveAsDialog()) return
      this.dxfWriter = writer
    }
    // Options' OK keeps them, whatever type is saved.
    this.dxfSettings = dxfSaveOptions(choice).settings
    const tool = this.activeTool as SaveAsTool
    if (choice.fileType === "drawing") {
      this.files?.save(this.serializeDrawing(), settled.fileName)
      this.drawingName = settled.fileName
      this.invalidateState()
      this.history.markRegenerated()
      this.returnToNeutralTool()
      return
    }
    this.pendingDxf = { choice: settled }
    if (this.dxfSettings.selectObjects) {
      tool.selectObjects(this.toolContext)
      this.invalidateState()
      this.host.requestRender()
      return
    }
    this.writePendingDxf(null)
    this.returnToNeutralTool()
  }

  /** Whether SAVEAS's run is at its dialog, before any prompt. */
  private atSaveAsDialog(): boolean {
    const tool = this.activeTool
    return tool instanceof SaveAsTool && tool.atDialog()
  }

  /** Writes the DXF a Save chose: the whole drawing, or the set `ids` asked for. */
  private writePendingDxf(ids: readonly EntityId[] | null): void {
    const pending = this.pendingDxf
    this.pendingDxf = null
    if (!pending || !this.dxfWriter || !this.files) return
    const options = dxfSaveOptions(pending.choice)
    const objects = ids
      ?.map((id) => this.document.get(id))
      .filter((entity): entity is Entity => entity !== undefined)
    const { bytes, report } = this.dxfWriter.writeDxf(
      documentSnapshot(this.document),
      { ...options.write, ...(objects ? { objects } : {}) }
    )
    this.files.save(bytes, pending.choice.fileName)
    // Written whole, the drawing takes the DXF's name; Select objects' set
    // leaves it as it was (desktop dxf/d01).
    if (!objects) this.drawingName = pending.choice.fileName
    for (const line of dxfSaveLines(options.settings, report, this.text)) {
      this.commandLine.write("info", line)
    }
    this.history.markRegenerated()
    this.invalidateState()
  }

  /**
   * The drawing as a DXF, handed to the caller with no command: no dialog,
   * no line in the history, no undo step, the drawing's name and DXF Options
   * as they were. What DXFOUT would write of the drawing as it stands.
   */
  async writeDxf(options: DxfWriteOptions = {}): Promise<WrittenDxf> {
    // Read before the writer loads: what is drawn meanwhile is not in it.
    const drawing = documentSnapshot(this.document)
    const writer = this.dxfWriter ?? (await loadDxfWriter())
    this.dxfWriter = writer
    const { bytes, report } = writer.writeDxf(drawing, dxfWriteOptions(options))
    return { bytes, leftOut: report.leftOut }
  }

  /** The SAVEAS, SAVE or DXFOUT run: its dialog, and the set Select objects asks for. */
  saveAsTool(id: string, command: string): SaveAsTool {
    return new SaveAsTool(
      id,
      (open) => this.showSaveAsDialog(command, open),
      (ids) => this.writePendingDxf(ids)
    )
  }

  /**
   * Asks the transport for a file and opens it: AutoCAD's OPEN, a drawing or
   * a DXF, and DXFIN, a DXF alone (`kinds`). What a DXF holds that the model
   * has not is said at the command line. Never rejects: a cancelled pick is a
   * no-op and a bad file is reported at the command prompt, which is where
   * AutoCAD answers too, the drawing left as it was.
   */
  async openDrawingFromFile(
    kinds: readonly FileKind[] = ["drawing", "dxf"]
  ): Promise<void> {
    if (!this.files) {
      this.reportFileError(this.text.message("openUnavailable"))
      return
    }
    let file: OpenedFile | string | null
    try {
      file = await this.files.open({ kinds })
    } catch (error) {
      // The host's own report of a file it could not read, passed on.
      this.reportFileError(
        error instanceof Error ? error.message : this.text.message("openFailed")
      )
      return
    }
    if (file !== null) await this.openFile(file, kinds)
  }

  /**
   * Opens a file the host already holds, as OPEN opens the one it picks: a
   * file dropped on a page or handed over by another. Never rejects.
   */
  async openFile(
    file: OpenedFile | string,
    kinds: readonly FileKind[] = ["drawing", "dxf"]
  ): Promise<void> {
    try {
      const opened = await readOpenedFile(file, kinds)
      // A drawing file of another program's may hold an xref with no label.
      this.openParsed(withXrefLabels(opened.drawing, this.text))
      this.drawingName = typeof file === "string" ? null : file.name
      this.invalidateState()
      if (opened.kind === "dxf") {
        for (const line of dxfReportLines(opened.report, this.text)) {
          this.commandLine.write("info", line)
          this.commandLineVisible = true
        }
        this.invalidateState()
      }
    } catch (error) {
      if (error instanceof DxfReadError) {
        const name = typeof file === "string" ? null : file.name
        for (const line of dxfErrorLines(error, name, this.text)) {
          this.reportFileError(line)
        }
        return
      }
      // A file this build cannot read is worded by the catalog; any other
      // failure is the host's own report, passed on as it came.
      this.reportFileError(
        error instanceof DrawingFileError
          ? this.text.fileError(error.code)
          : error instanceof Error
            ? error.message
            : this.text.message("openFailed")
      )
    }
  }

  /**
   * Reports a file failure at the command prompt, revealing it when hidden —
   * hiding the prompt is only idle hiding, so feedback never vanishes into
   * nowhere (the same rule that makes typing bring it back).
   */
  private reportFileError(message: string): void {
    this.commandLine.write("error", message)
    this.commandLineVisible = true
    this.invalidateState()
  }

  /**
   * Puts a fragment of the drawing on the clipboard, for COPYCLIP / CUTCLIP /
   * COPYBASE. The system write is best effort: the session copy below is what
   * makes a paste work regardless of what the host allows.
   */
  private copyToClipboard(
    entities: readonly Entity[],
    basePoint: Vec2 | Vec3
  ): void {
    this.clipboardFallback = copyToClipboard(
      this.clipboard,
      this.document,
      entities,
      basePoint
    )
  }

  /**
   * AutoCAD's PASTECLIP. Reading is asynchronous, so the fragment is fetched
   * first and the placement tool is started with it already in hand, named
   * as the command was asked (U says `PASTECLIP`, clipboard/p104) — unless
   * another command or Escape came first. The fragment is laid in the UCS
   * (`fragmentInUcs`, desktop clipboard/d02).
   */
  async pasteFromClipboard(): Promise<void> {
    const waiting = this.awaitHost()
    const fragment = await readClipboardFragment(
      this.clipboard,
      this.clipboardFallback
    )
    if (!this.stillWaiting(waiting)) return
    if (!fragment) {
      // WHY nothing written: an empty clipboard says nothing; the run is
      // still a step, `PASTECLIP` typed, `GROUP PASTECLIP` from Ctrl+V
      // (desktop clipboard/d07).
      const step = waiting.emptyStep ?? waiting.step
      if (step !== null) this.history.recordEmpty(step)
      this.invalidateState()
      return
    }
    this.startAsAsked("paste", waiting)
    this.paste.begin(fragmentInUcs(fragment, this.frame.ucs), this.toolContext)
    this.host.requestRender()
  }

  /** The running command is to wait on the host: how it was asked, kept. */
  private awaitHost(): WaitingStart {
    this.waiting = {
      command: this.starting,
      step: this.startingName,
      echoMark: this.echoMark,
      emptyStep: null,
    }
    return this.waiting
  }

  /** Whether `waiting` stands now the host answered; it is over either way. */
  private stillWaiting(waiting: WaitingStart): boolean {
    if (this.waiting !== waiting) return false
    this.waiting = null
    return true
  }

  /** Starts `id` as `waiting` was asked, as `runCommand` starts a tool. */
  private startAsAsked(id: string, waiting: WaitingStart): void {
    this.starting = waiting.command
    this.startingName = waiting.step
    this.echoMark = waiting.echoMark
    try {
      this.startTool(id)
    } finally {
      this.starting = null
      this.startingName = null
      this.echoMark = null
    }
  }

  /**
   * Ctrl+A, acad.cuix's `^C^C_ai_selall`: the running command cancelled, the
   * macro echoed, and `c:ai_selall`'s `_.SELECT _ALL` between its `Selecting
   * objects...` and `done.` (clipboard/p122), in a step U names `AI_SELALL
   * GROUP` (p123). AI_SELALL is a Lisp routine, not a command here
   * (CLIPBOARD-D7).
   */
  selectAll(): void {
    if (this.activeTool.id !== "select") this.cancelCommand()
    this.commandStarts("AI_SELALL")
    selectAll(this.document, this.selection)
    // On the echo's line (desktop clipboard/d06-1).
    this.commandLine.write(
      "command",
      `_ai_selall ${this.text.message("selectingObjectsDone")}`
    )
    this.history.recordEmpty(
      this.text.message("menuStep", { command: "AI_SELALL" })
    )
    this.invalidateState()
    this.host.requestRender()
  }

  /**
   * Loads a drawing from file text, replacing the current document. Throws a
   * user-facing error when the text is not a valid MellowCAD drawing; the UI is
   * expected to surface it. On success the view frames the loaded geometry.
   */
  loadDrawing(text: string): void {
    this.openParsed(parseDrawingFile(text))
  }

  /** Replaces the drawing with one read from a file, as OPEN does. */
  private openParsed(parsed: ParsedDrawing): void {
    this.selection.clear()
    this.resetTracking()
    applyDrawingFile(this.document, parsed)
    this.openedIds = new Set(parsed.entities.map((entity) => entity.id))
    this.lastPoint = vec3(0, 0, 0)
    this.history.clear() // a loaded file is a fresh undo baseline
    this.startDrawingValues()
    this.undoing = null
    this.zoomToFit()
    this.autosave.saveNow() // mirror the opened file into this device's store
  }

  /** Restores the last auto-saved drawing for this device, if any. */
  private restoreFromStore(): void {
    const text = this.autosave.restore()
    if (!text) return
    try {
      const parsed = parseDrawingFile(text)
      const summary = {
        objects: parsed.entities.length,
        layers: parsed.layers.length,
      }
      if (isBlankDrawing(summary)) return
      applyDrawingFile(this.document, parsed)
      this.openedIds = new Set(parsed.entities.map((entity) => entity.id))
      this.autosave.markRestored()
      this.pendingFit = true
      this.invalidateState()
    } catch {
      // Corrupt or foreign auto-save entry — start fresh.
    }
  }

  /**
   * Builds the neutral scene for the current frame. Called by the host when it
   * is ready to draw; the runtime never touches a rendering technology.
   */
  buildScene(): Scene {
    const settings = this.document.getSettings()
    const { frame } = this
    const dynamic = this.dynamicUcs
    const preview =
      this.activeTool.previewUcs?.(this.toolContext) ??
      (dynamic ? { ...dynamic.ucs, origin: dynamic.at } : null)
    return buildScene({
      camera: this.viewport,
      lang: this.text.commandTag,
      aidCamera: frame.viewport,
      entities: this.document.getEntities(),
      layers: this.document.getLayers(),
      dimStyles: this.document.getDimStyles(),
      blocks: this.document.blockLookup(),
      selectedIds: new Set(
        this.activeTool.selectionGlows?.() === false
          ? []
          : this.selection.toArray()
      ),
      hiddenIds: new Set(this.activeTool.hiddenEntityIds?.() ?? []),
      fadedIds: new Set(
        this.activeTool.fadedEntityIds?.(this.toolContext) ?? []
      ),
      gridVisible: this.document.getSettings().gridMode,
      gridSpacing: this.snapMode.displaySpacing(),
      ucs: frame.ucs,
      ucsIcon:
        this.ucsIconShown && settings.ucsIcon.visible
          ? {
              atOrigin: settings.ucsIcon.atOrigin,
              world: isWorldUcs(settings.ucs),
              xLabel: this.text.feedback("ucsIconX"),
              yLabel: this.text.feedback("ucsIconY"),
              zLabel: this.text.feedback("ucsIconZ"),
              ...(preview ? { preview: frame.ucsToFrame(preview) } : {}),
            }
          : null,
      ltScale: settings.ltScale,
      linetypes: this.document.linetypeLookup(),
      textStyles: this.document.getTextStyles(),
      lwDisplay: settings.lwDisplay,
      fillMode: settings.fillMode,
      isolines: settings.isolines,
      pointMode: settings.pointMode,
      pointSize: settings.pointSize,
      wipeoutFrame: settings.wipeoutFrame,
      imageFrame: settings.imageFrame,
      visualStyle: settings.visualStyle,
      viewDirection: this.viewport.direction,
      solidSight: this.orbiting?.sight ?? this.cubeDrag?.sight,
      viewUp: this.viewport.up,
      attributeDisplay: settings.attributeDisplay,
      snap: this.currentSnap ?? this.snapMarker?.snap ?? null,
      snapDeferred: this.snapMarker?.deferred ?? false,
      snapLabel: this.snapLabel(),
      acquiredTrackingPoints: this.tracking.getAcquired(),
      tracking: this.sceneTracking(),
      parallelReferenceIds: this.parallelRefs.getAcquired(),
      toolOverlay: [
        ...this.dynamicUcsOverlay(),
        ...(this.activeTool.buildOverlay?.(this.toolContext) ?? []),
        ...this.measuringOverlay(),
      ],
      cursor: this.crosshairScreen
        ? { screen: this.crosshairScreen, pickbox: !this.wantsPoint() }
        : null,
      polar: this.polarGuideShown(),
      fromBase: this.fromBase,
      cyclingBadge: this.cycling.hasStack() ? this.crosshairScreen : null,
      removeBadge:
        this.pointerShift && this.shiftRemoves() ? this.crosshairScreen : null,
      cursorBadge: this.cursorBadge(),
      cyclingHighlight: this.cyclingHighlight(),
    })
  }

  private cursorBadge(): SceneInput["cursorBadge"] {
    const kind = this.activeTool.cursorBadge?.() ?? null
    const at = this.crosshairScreen
    return kind && at ? { at, kind } : null
  }

  /**
   * Whether Shift held shows the minus badge: with no command, over an
   * object that is selected, which a click would take out of the set. Not
   * over nothing nor an object not selected, nor at `Select objects:`, where
   * Shift still removes (desktop erase/d14-1 to d14-6).
   */
  private shiftRemoves(): boolean {
    if (this.activeTool.id !== "select" || this.wantsPoint()) return false
    if (this.crosshairScreen === null) return false
    const under = this.pickEntity(this.screenToWork(this.crosshairScreen))
    return under !== null && this.selection.has(under.id)
  }

  /**
   * The object the Selection list box is currently offering, drawn amber like
   * every other prominent "which object?" pick. Only while the list is open:
   * hovering a stack merely shows the badge, as in AutoCAD, and the tool's own
   * rollover preview keeps answering which object a click would take.
   */
  /** The rollover tooltip, while its object is still the one hovered at `Command:`. */
  private rolloverUi(): RolloverUi | null {
    const rollover = this.rollover
    if (
      rollover === null ||
      this.suspended !== null ||
      this.activeTool.rolloverEntityId?.() !== rollover.id
    ) {
      return null
    }
    const entity = this.document.get(rollover.id)
    return entity
      ? buildRolloverUi(
          entity,
          rollover.at,
          this.document.getLayers(),
          this.text
        )
      : null
  }

  private cyclingHighlight(): Entity | null {
    if (this.cyclingList === null) return null
    const id = this.cycling.getCurrentId()
    return (id !== null ? this.document.get(id) : undefined) ?? null
  }

  /**
   * The polar tracking vector to draw for the current cursor: an alignment line
   * through the tool's anchor along the engaged polar angle, plus an AutoCAD
   * "Polar: <dist> < <angle>°" readout. `null` unless polar tracking is on, the
   * active tool has a base point, and the cursor is locked to an angle. Object
   * snap and OTRACK take precedence, so it is hidden while either engages —
   * but for a snap found on the path itself (where it crosses an object),
   * whose path stays drawn up to that point.
   */
  private buildPolarGuide(): PolarGuideInput | null {
    const onPath = this.currentSnap?.transient ? this.currentSnap : null
    if ((this.currentSnap && !onPath) || this.lastTracking) return null
    // Shift temporarily forces Ortho, which suppresses polar tracking.
    if (this.pointerShift) return null
    if (this.cursorWorld === null) return null
    const anchor = this.toolAnchor()
    if (anchor === null) return null

    const settings = this.document.getSettings()
    const { ucs } = this.frame
    const context = this.resolver.constraintContext(
      this.cursorWorld,
      anchor,
      false
    )
    const up = this.constraints.polarAlongZ(context)
    if (up) {
      const rise = up.z - zOf(anchor)
      const label = this.text.feedback("polarZ", {
        distance: formatLength(Math.abs(rise), settings),
        unit: unitSuffix(settings.unit),
        axis: this.text.feedback(rise > 0 ? "zPositive" : "zNegative"),
      })
      return {
        origin: withZ(anchor, zOf(anchor)),
        point: withZ(up, up.z),
        label,
        alongZ: true,
      }
    }
    const ray = this.constraints.polarGuideRay(context)
    if (!ray) return null

    const point = onPath
      ? planar(onPath.point)
      : this.constraints.apply(context)
    const length = V.length(V.sub(point, anchor))
    const deg = headingInUcs(ucs, ray.dir)
    const label = this.text.feedback("polar", {
      distance: formatLength(length, settings),
      unit: unitSuffix(settings.unit),
      angle: formatAngle(deg, settings),
    })
    return { origin: anchor, point, label }
  }

  /**
   * Updates the view size (CSS pixels). On the first real layout the view is
   * initialised: either framing a restored drawing or centring the origin.
   */
  /**
   * Runs `work` with the view `width` × `height` pixels, as if the canvas
   * measured that, and gives the view its own size back after it, the
   * camera as `work` left it. What depends on pixels inside — a typed pick's
   * aperture, a zoom's framing — then reads alike on any screen.
   */
  withViewSize<T>(width: number, height: number, work: () => T): T {
    const own = { width: this.viewport.width, height: this.viewport.height }
    this.viewport.setSize(width, height)
    try {
      return work()
    } finally {
      this.viewport.setSize(own.width, own.height)
      this.invalidateState()
      this.host.requestRender()
    }
  }

  setViewSize(width: number, height: number): void {
    this.viewport.setSize(width, height)
    if (!this.initializedView && width > 1 && height > 1) {
      this.initializedView = true
      if (this.pendingFit && this.document.size > 0) {
        this.pendingFit = false
        this.zoomToFit()
      } else {
        this.viewport.reset()
      }
    }
    this.host.requestRender()
  }

  dispose(): void {
    // The last change is written, never dropped with its timer: AutoCAD's
    // CLOSE asks before it discards an edit, and with nothing to ask, the
    // store is the save.
    this.flushAutosave()
    this.disposed = true
    this.autosave.dispose()
    this.tracking.clear()
  }

  /** Writes a pending autosave now, as a page that is going away must. */
  flushAutosave(): void {
    this.autosave.flush()
  }

  isDisposed(): boolean {
    return this.disposed
  }

  /**
   * A button pressed on the drawing. Each step that takes the press returns,
   * so the order decides who gets a button: the open shortcut menu's dismissal
   * first, Shift+right before anything else reads the right button, the wheel
   * button's orbit and pan, the right button held for its release (it never
   * reaches a tool), and only then the left button.
   */
  pointerDown(e: PointerEventData): void {
    this.pointerFrozen = false
    // A press on the drawing collapses the expanded command history.
    if (this.commandHistoryOpen) this.setCommandHistoryOpen(false)

    // An open shortcut menu takes the press that dismisses it, as its backdrop
    // does on the page: nothing reaches the drawing.
    if (this.shortcutMenu !== null) {
      this.closeShortcutMenu()
      return
    }

    // Shift+right-click during a point prompt opens the object-snap override
    // menu (AutoCAD's temporary single-snap override), instead of panning.
    if (e.button === 2 && e.shiftKey && this.wantsPoint()) {
      this.openSnapOverrideMenu(e.screen)
      return
    }

    // Shift and the wheel button held orbit the view from inside any command,
    // AutoCAD's transparent 3DORBIT; the wheel button alone pans.
    if (e.button === 1 && e.shiftKey) {
      const before = this.viewport.saveView()
      this.viewport.pushHistory()
      this.orbiting = {
        before,
        sight: this.viewport.direction,
        last: e.screen,
        target: orbitTarget(
          this.viewport,
          this.document.getEntities(),
          this.document.blockLookup()
        ),
      }
      this.crosshairScreen = null
      this.host.setCursor("move")
      return
    }

    // The wheel button pans (MBUTTONPAN 1: "panning when you hold and drag
    // the button or wheel").
    if (e.button === 1) {
      this.panning = true
      this.panBefore = this.viewport.saveView()
      this.panFrom = e.screen
      this.lastPanScreen = e.screen
      this.crosshairScreen = null // native grab cursor takes over while panning
      this.host.setCursor("grabbing")
      return
    }

    // The right button is answered on its release, where Windows opens a
    // shortcut menu: one opened on the press would take that very release.
    if (e.button === 2) {
      this.rightPress = e.screen
      return
    }

    if (e.button !== 0) return
    this.pointerShift = e.shiftKey
    this.lastPointerScreen = e.screen
    this.updateSnap(e.screen)

    // With the Selection list box enabled, a click over a stack asks which
    // object was meant instead of picking the topmost one — AutoCAD's "click to
    // see a list of available objects, then click in the list to select". Not
    // when Shift+Space already singled one out: then the click takes it.
    // The press is only held here; the list opens on the release, or the press
    // is handed to the tool if this turns out to be a drag.
    if (this.cycling.showsList() && this.cycling.hasStack()) {
      if (this.cyclingList === null && !this.cycling.isResolved()) {
        this.cyclingPress = e
        return
      }
    }

    this.dispatchPointerDown(e)
  }

  private dispatchPointerDown(e: PointerEventData): void {
    const input = this.buildPointerInput(e)
    this.answering("", () => this.pickAnswer(input), true)
    // A one-shot snap override applies to exactly this pick; consume it now that
    // the point has been placed so the next point uses the running snaps again.
    this.snapping.clearOverride()
    // Acquired references are consumed by the point just placed, so they don't
    // accumulate across the drawing — unless this click merely *began* an edit
    // (grabbing a grip) that will place its point later and wants the acquired
    // tracking points available during the drag.
    if (!(this.activeTool.retainsTrackingAfterPointerDown?.() ?? false)) {
      this.resetTracking()
    }
    this.host.requestRender()
  }

  pointerMove(e: PointerEventData): void {
    this.pointerFrozen = false
    if (this.orbiting) {
      orbitView(
        this.viewport,
        {
          x: e.screen.x - this.orbiting.last.x,
          y: e.screen.y - this.orbiting.last.y,
        },
        this.orbiting.target
      )
      this.orbiting = { ...this.orbiting, last: e.screen }
      return
    }
    if (this.panning && this.lastPanScreen) {
      const delta = {
        x: e.screen.x - this.lastPanScreen.x,
        y: e.screen.y - this.lastPanScreen.y,
      }
      if (delta.x === 0 && delta.y === 0) return
      // One ZOOM Previous step per drag, taken when the view first moves (a
      // click takes its own as it is let go).
      if (!this.panPushed) {
        this.viewport.pushHistory()
        this.panPushed = true
      }
      this.lastPanScreen = e.screen
      this.viewport.panByScreen(delta)
      return
    }

    this.pointerShift = e.shiftKey
    this.lastPointerScreen = e.screen
    this.releaseHeldPressOnDrag(e)
    // WHY only here: the face under the pointer as it moves, never where a
    // command's start or an answer replays it, so a point typed without
    // moving is read in the UCS, as the console's, which has no cursor.
    this.detectFace(e.screen)
    this.updateSnap(e.screen)
    const input = this.movingInput(e)
    this.activeTool.onPointerMove?.(input, this.toolContext)
    this.measureMove(input.point)
    this.observeRollover()
    this.host.requestRender()
  }

  /**
   * Notes the object the rollover tooltip describes, and where the cursor
   * stood as it came over it: the tooltip stays there while the cursor moves
   * on the same object.
   */
  private observeRollover(): void {
    const id =
      this.suspended === null && !this.pointerFrozen
        ? (this.activeTool.rolloverEntityId?.() ?? null)
        : null
    if (id === (this.rollover?.id ?? null)) return
    this.rollover =
      id === null || this.crosshairScreen === null
        ? null
        : { id, at: this.crosshairScreen }
    this.invalidateState()
  }

  /**
   * Gives the running tool its cursor back after the wheel button: the
   * crosshair, or the one a view tool set (PAN's hand). WHY not its
   * `onActivate`: that starts it again, and PAN and 3DORBIT write their words
   * once (view/p200, p329).
   */
  private restoreToolCursor(): void {
    const crosshair = this.activeTool.usesCrosshair?.() ?? true
    this.host.setCursor(crosshair ? "none" : (this.toolCursor ?? "default"))
  }

  /**
   * Whether a click of the wheel button is the second of a double-click,
   * which is ZOOM Extents ("Double-click the wheel button") in any command,
   * as AutoCAD's mouse macro runs it: `'_.zoom` answered `_e`, a step U
   * names `'.ZOOM`, joined as a typed ZOOM (desktop view/d02).
   */
  private wheelButtonDouble(screen: Vec2): boolean {
    const now = Date.now()
    const last = this.lastWheelButtonClick
    if (
      last === null ||
      now - last.time > DOUBLE_CLICK_MS ||
      Math.hypot(screen.x - last.at.x, screen.y - last.at.y) >=
        DRAG_THRESHOLD_PX
    ) {
      this.lastWheelButtonClick = { at: screen, time: now }
      return false
    }
    this.lastWheelButtonClick = null
    const dotted = this.text.transparentCommand(
      `.${this.text.commandNames("ZOOM")[0]}`
    )
    if (this.runMacro("ZOOM", { echo: "'_.zoom", step: () => dotted })) {
      this.submitText("_e")
    }
    this.updateSnap(screen)
    this.host.requestRender()
    return true
  }

  /**
   * A press held back for the Selection list box turns out to be a drag (box
   * selection, a grip): hand it to the tool after all, so only a real click
   * ever opens the list.
   */
  private releaseHeldPressOnDrag(e: PointerEventData): void {
    const held = this.cyclingPress
    if (held === null) return
    const moved = Math.hypot(
      e.screen.x - held.screen.x,
      e.screen.y - held.screen.y
    )
    if (moved < DRAG_THRESHOLD_PX) return
    this.cyclingPress = null
    this.dispatchPointerDown(held)
  }

  pointerUp(e: PointerEventData): void {
    if (this.orbiting && e.button === 1) {
      const { before } = this.orbiting
      this.orbiting = null
      this.restoreToolCursor()
      // Desktop view/d02, e01: ` Regenerating model.` on release, and a step
      // U names `GROUP menu item Regenerating model.`.
      this.viewGesture(before, {
        name: this.text.message("menuItemStep"),
        regenerates: true,
      })
      return
    }
    if (this.panning && e.button === 1) {
      const from = this.panFrom
      const before = this.panBefore
      const pushed = this.panPushed
      this.panning = false
      this.panFrom = null
      this.panBefore = null
      this.lastPanScreen = null
      this.panPushed = false
      this.restoreToolCursor()
      const moved = from
        ? Math.hypot(e.screen.x - from.x, e.screen.y - from.y)
        : Infinity
      if (moved < DRAG_THRESHOLD_PX && this.wheelButtonDouble(e.screen)) return
      // WHY a click that never moved the view is a step too, with its ZOOM
      // Previous step (desktop view/d02).
      if (!pushed) this.viewport.pushHistory()
      if (before !== null) {
        this.viewGesture(before, {
          name: this.text.message("intelliPanStep"),
          combines: true,
        })
      }
      return
    }
    if (e.button === 2) {
      if (this.rightPress !== null) {
        this.rightPress = null
        this.rightClick(e.screen)
      }
      return
    }

    if (e.button !== 0) return
    // The press was held back for the Selection list box: the release opens it
    // rather than picking. Opening on the release (not the press) matters — a
    // menu opened on the press would be dismissed by this very release.
    if (this.cyclingPress !== null) {
      this.cyclingList = this.cyclingPress
      this.cyclingPress = null
      this.invalidateState()
      this.host.requestRender()
      return
    }
    // While the list is open the click belongs to it, not to the drawing.
    if (this.cyclingList !== null) return
    this.dispatchPointerUp(e)
  }

  private dispatchPointerUp(e: PointerEventData): void {
    this.pointerShift = e.shiftKey
    this.updateSnap(e.screen)
    const input = this.buildPointerInput(e)
    // As a pick (`pickAnswer`): a drag let go on a snap found from afar
    // places there, not where its preview followed the crosshair; then the
    // preview goes back to the crosshair.
    const far = this.currentSnap && !this.snapHoldsCrosshair(this.currentSnap)
    if (far) this.activeTool.onPointerMove?.(input, this.toolContext)
    this.activeTool.onPointerUp?.(input, this.toolContext)
    if (far) {
      this.activeTool.onPointerMove?.(this.movingInput(e), this.toolContext)
    }
    this.host.requestRender()
  }

  /**
   * A double-click on the drawing. Only meaningful at the neutral prompt, where
   * AutoCAD's DBLCLKEDIT opens the object for editing: a text, multiline text
   * or loose attribute definition opens for retyping, and a block reference
   * with attributes opens EATTEDIT. Returns whether the double-click was
   * consumed.
   */
  doubleClick(e: PointerEventData): boolean {
    if (this.activeTool.id !== "select") return false
    // A locked object is selected at Command:, never opened for editing.
    const at = this.screenToWork(e.screen)
    const hit = this.pickEntity(at, undefined, false)
    if (hit?.type === "insert" && (hit.attributes?.length ?? 0) > 0) {
      // `^C^C_eattedit` answered with the point picked, as AutoCAD writes it
      // (`Select a block: 40.004639,19.953271,0.000000`, desktop d04).
      this.attEdit.startOn()
      this.startEchoed(this.attEdit.id, "_eattedit", "EATTEDIT")
      const ucs = worldPointToUcs(this.frame.ucs, at)
      this.answering(
        [ucs.x, ucs.y, ucs.z].map((value) => value.toFixed(6)).join(","),
        () => {
          this.attEdit.beginEdit(hit, this.toolContext)
          return true
        }
      )
    } else if (hit?.type === "text" || hit?.type === "attdef") {
      // `^C^C_textedit` (DoubleClickRoot.cui; desktop text/d06).
      this.textEdit.startOn(hit, false)
      this.startEchoed(this.textEdit.id, "_textedit", "TEXTEDIT")
    } else if (hit?.type === "mtext") {
      // WHY TEXTEDIT under `_mtedit`: AutoCAD's macro runs MTEDIT, which is
      // not built here, so TEXTEDIT edits that one object as MTEDIT does —
      // no settings line, ended with the editor (desktop text/d06) — and
      // the run is TEXTEDIT's for U and Enter.
      this.textEdit.startOn(hit, true)
      this.startEchoed(this.textEdit.id, "_mtedit", "TEXTEDIT")
    } else if (
      hit?.type === "polyline" ||
      hit?.type === "polyline3d" ||
      hit?.type === "polygonMesh"
    ) {
      // `^C^C_pedit ` with the polyline selected (DoubleClickRoot.cui's
      // LWPOLYLINE and POLYLINE, a polygon mesh's DXF name too; on a mesh
      // **unverified** on the desktop): straight to its options, as a
      // polyline selected before PEDIT is (pedit/p37).
      this.pedit.startOn(hit.id)
      this.startEchoed(this.pedit.id, "_pedit", "PEDIT")
    } else if (hit?.type === "spline") {
      // `^C^C^R_splinedit ` with the spline selected (DoubleClickRoot.cui's
      // SPLINE, DC_0012): straight to its options, as a spline selected
      // before SPLINEDIT is (k121). `^R`'s echo is unverified.
      this.splineEdit.startOn(hit.id)
      this.startEchoed(this.splineEdit.id, "_splinedit", "SPLINEDIT")
    } else {
      return false
    }
    this.invalidateState()
    this.host.requestRender()
    return true
  }

  /**
   * The pointer leaves the drawing area. `frozen` is AutoCAD's, for a host
   * that owns the page: the crosshair, the rubber band, the snap marker and
   * the object hovered stay as the pointer left them, only the marker's tip
   * and the rollover tooltip going (desktop 2026-11-27: over the status bar,
   * a palette, the ribbon and the floating command line alike). Otherwise
   * everything that follows the cursor goes, as for an engine embedded in a
   * page, where a frozen crosshair would sit in a figure the reader scrolled
   * past.
   */
  pointerLeave(frozen = false): void {
    this.rollover = null
    this.pointerFrozen = frozen
    if (!frozen) this.dropDynamicUcs()
    if (!frozen) {
      this.currentSnap = null
      this.snapMarker = null
      this.cursorWorld = null
      this.crosshairScreen = null
      this.lastPointerScreen = null
    }
    this.tracking.observeHover(null, 0)
    // Opening the Selection list box takes the pointer off the canvas (its
    // backdrop covers it): those candidates are exactly what the user is about
    // to choose from, so they must survive.
    if (this.cyclingList === null) this.cycling.clear()
    this.cyclingPress = null
    this.host.setCursor("default")
    this.invalidateState()
    this.host.requestRender()
  }

  wheel(e: WheelEventData): void {
    // One continuous scroll is one gesture, so ZOOM Previous steps back to
    // where the scrolling started rather than one notch at a time, and U
    // takes it back whole as one INTELLIZOOM (desktop view/d01).
    const now = Date.now()
    const burst = this.wheelBurst
    const continues = burst !== null && now - burst.at < WHEEL_BURST_MS
    const before = this.viewport.saveView()
    if (!continues) this.viewport.pushHistory()
    this.viewport.zoomAt(
      e.screen,
      WHEEL_NOTCH_FACTOR ** (-e.deltaY / WHEEL_NOTCH_PX)
    )
    const widened =
      continues &&
      burst.revision === this.history.revision &&
      this.history.widenView(
        new ViewChangeCommand(this.viewport, before, this.viewport.saveView())
      )
    const recorded =
      widened ||
      this.viewGesture(before, {
        name: this.text.message("intelliZoomStep"),
        combines: true,
      })
    this.wheelBurst = {
      at: now,
      revision: recorded ? this.history.revision : null,
    }
    this.updateSnap(e.screen)
    this.host.requestRender()
  }

  /** A key let go: Shift's for the badge it shows, and the tool's (Ctrl's). */
  keyUp(e: KeyEventData): void {
    if (e.key === "Shift" && this.pointerShift) {
      this.pointerShift = false
      this.host.requestRender()
    }
    this.activeTool.onKeyUp?.(e, this.toolContext)
    this.observeRollover()
  }

  /**
   * Handles a key press. Returns `true` when the runtime consumed the key
   * (the host should call `preventDefault`).
   *
   * The order of the steps is the routing, and each step that consumes a key
   * hides it from every later one: a lasso's Space comes first, the
   * gesture's while the button is held. Escape on a menu, the function keys,
   * Shift+Space and the Ctrl combos are global aids, so they come next —
   * Shift+Space before the command line, which reads a bare space as Enter.
   * Then the value box, then the command-line buffer, then the tool. A step
   * inserted above the value box steals keys from running commands; one above
   * the command line steals them from typing. No key runs a keyword on its own.
   */
  keyDown(e: KeyEventData): boolean {
    // Shift alone redraws, so its badge shows before the mouse moves.
    if (e.key === "Shift" && !this.pointerShift) {
      this.pointerShift = true
      this.host.requestRender()
    }
    // Space with the button held cycles a lasso's mode (desktop erase/d04),
    // before it is Enter, a repeat or Shift+Space's cycling.
    if (e.key === " " && this.activeTool.cycleLasso?.(this.toolContext)) {
      this.invalidateState()
      this.host.requestRender()
      return true
    }
    // Escape first dismisses an open override menu (without cancelling the
    // command), so a single Escape closes the menu rather than ending drawing.
    if (e.key === "Escape" && this.snapOverrideMenu !== null) {
      this.closeSnapOverrideMenu()
      return true
    }
    if (e.key === "Escape" && this.shortcutMenu !== null) {
      this.closeShortcutMenu()
      return true
    }

    // Escape likewise dismisses the Selection list box, leaving the command and
    // the current selection alone.
    if (e.key === "Escape" && this.cyclingList !== null) {
      this.closeCyclingList()
      return true
    }

    // The expanded command history closes with Escape, which still goes on to
    // cancel whatever it would have cancelled.
    if (e.key === "Escape" && this.commandHistoryOpen) {
      this.setCommandHistoryOpen(false)
    }

    // Only a host that shows help takes F1.
    if (e.key === "F1" && this.host.showHelp) {
      if (this.tooltipHelp !== null) this.host.showHelp(this.tooltipHelp)
      else this.help()
      return true
    }

    // F2 expands the command history above the prompt, as AutoCAD's does for
    // the one-line command window it starts with.
    if (e.key === "F2") {
      this.toggleCommandHistory()
      return true
    }

    // F3 toggles Object snap, matching AutoCAD's shortcut.
    if (e.key === "F3") {
      this.toggleSnap()
      this.host.requestRender()
      return true
    }

    // F7 toggles the grid, matching AutoCAD's shortcut.
    if (e.key === "F7") {
      this.toggleGrid()
      this.host.requestRender()
      return true
    }

    // F8 toggles Ortho, matching AutoCAD's shortcut, and so does Ctrl+L,
    // acad.cuix's `^O` (MM_0005).
    if (
      e.key === "F8" ||
      (e.ctrlKey && !e.altKey && !e.shiftKey && e.key.toLowerCase() === "l")
    ) {
      this.toggleOrtho()
      this.host.requestRender()
      return true
    }

    // F9 toggles snap mode, matching AutoCAD's shortcut.
    if (e.key === "F9") {
      this.toggleSnapMode()
      return true
    }

    // F10 toggles Polar tracking, matching AutoCAD's shortcut.
    if (e.key === "F10") {
      this.togglePolar()
      this.host.requestRender()
      return true
    }

    // F11 toggles Object snap tracking, matching AutoCAD's shortcut.
    if (e.key === "F11") {
      this.toggleObjectSnapTracking()
      this.host.requestRender()
      return true
    }

    // F6 toggles the dynamic UCS (UCSDETECT), matching AutoCAD's shortcut.
    if (e.key === "F6") {
      this.toggleDynamicUcs()
      this.host.requestRender()
      return true
    }

    // F12 is not taken: dynamic input cannot be turned off here (DYNMODE is
    // Missing in docs/coverage/drafting-aids.md), so the key is the browser's.

    // Selection cycling. AutoCAD toggles it with Ctrl+W, which browsers reserve
    // for closing the tab and never deliver, so F4 is the shortcut we can
    // actually promise (F4 is free here; AutoCAD spends it on 3D object snap,
    // which does not exist yet: 3D Osnap is Missing in
    // docs/coverage/drafting-aids.md). Ctrl+W is still handled for the
    // browsers that do pass it through.
    if (e.key === "F4" || (e.ctrlKey && (e.key === "w" || e.key === "W"))) {
      this.toggleSelectionCycling()
      return true
    }

    // Shift+Space walks through the objects under the pick box while the badge
    // shows. Handled before the command prompt, which would otherwise take the
    // space as an Enter.
    if (e.key === " " && e.shiftKey && this.cycleSelection()) return true
    // Ctrl+Space walks the subobjects under the cursor (About Cycling Through
    // and Filtering Subobjects), before Space is Enter.
    if (
      e.key === " " &&
      e.ctrlKey &&
      this.activeTool.cycleSubobject?.(this.toolContext)
    ) {
      this.host.requestRender()
      return true
    }

    if (e.ctrlKey && (e.key === "z" || e.key === "Z")) {
      if (e.shiftKey) this.redo()
      else this.runUndoMacro()
      return true
    }
    if (e.ctrlKey && (e.key === "y" || e.key === "Y")) {
      this.runRedoMacro()
      return true
    }
    // AutoCAD's window shortcuts, acad.cuix's `^C^C` macros (ID_CmdLine,
    // ID_CleanScreen, ID_Modify). Chrome hands Ctrl+<digit> to the page first
    // and switches tabs or resets the zoom only when it is not prevented.
    if (e.ctrlKey && !e.altKey && e.key === "9") {
      this.runCommandLineMacro()
      return true
    }
    if (e.ctrlKey && !e.altKey && e.key === "0") {
      const on = !this.cleanScreen
      this.runAccelerator(
        on ? "CLEANSCREENON" : "CLEANSCREENOFF",
        on ? "_CleanScreenON" : "_CleanScreenOFF"
      )
      return true
    }
    // ID_Modify's macro, the Properties panel's dialog launcher's.
    if (e.ctrlKey && !e.altKey && e.key === "1") {
      this.runRibbonButton("properties")
      return true
    }

    // The file shortcuts, acad.cuix's `^C^C_qsave`, `^C^C_saveas` and
    // `^C^C_open` (ID_Save, ID_Saveas, ID_Open). Routed here rather than from
    // the UI so returning true suppresses the browser's own Save/Open dialogs
    // and so file access obeys the same order as every other shortcut.
    if (e.ctrlKey && !e.altKey && (e.key === "s" || e.key === "S")) {
      if (e.shiftKey) this.runAccelerator("SAVEAS", "_saveas")
      else this.runAccelerator("QSAVE", "_qsave")
      return true
    }
    if (e.ctrlKey && !e.altKey && (e.key === "o" || e.key === "O")) {
      this.runAccelerator("OPEN", "_open")
      return true
    }

    // The clipboard shortcuts, acad.cuix's `^C^C_copyclip`, `^C^C_copybase`,
    // `^C^C_cutclip`, `^C^C_pasteclip` (ID_Copyclip, ID_Copybase, ID_Cutclip,
    // ID_Pasteclip) and Ctrl+A's `^C^C_ai_selall`. Consuming them stops the
    // browser acting on the page's own (empty) selection instead. They are
    // deliberately *not* forwarded from a focused field — see
    // `CadEngine.onKeyDown`.
    if (e.ctrlKey && !e.altKey) {
      switch (e.key.toLowerCase()) {
        case "c":
          if (e.shiftKey) this.runAccelerator("COPYBASE", "_copybase")
          else this.runAccelerator("COPYCLIP", "_copyclip")
          return true
        case "x":
          // Ctrl+Shift+X is CUTBASE and Ctrl+Shift+V PASTEBLOCK, which do not
          // exist here; leave them to the browser rather than quietly doing
          // something else.
          if (e.shiftKey) break
          this.runAccelerator("CUTCLIP", "_cutclip")
          return true
        case "v":
          if (e.shiftKey) break
          this.runAccelerator("PASTECLIP", "_pasteclip")
          return true
        case "a":
          // Ctrl+Shift+A toggles groups (PICKSTYLE), not built here.
          if (e.shiftKey) break
          this.selectAll()
          return true
      }
    }

    // A keyword is typed and confirmed, as at AutoCAD's prompt: no key runs
    // one on its own. A letter run at once broke the muscle memory of `C`
    // Enter, whose Enter then repeated LINE after Close had ended it.
    if (!e.ctrlKey && !e.altKey && this.dynamicOptionKey(e.key)) return true

    const box = this.typingField()
    // WHY: Windows sends AltGr as Ctrl+Alt, so the `@` of `@10,0` arrives with
    // both held on a German, French or Spanish keyboard (AltGr+Q, +0, +2), as
    // do `{ [ \ | ~`: such a character is text, not a shortcut. A latin
    // letter or digit with Ctrl+Alt is a chord on a layout without AltGr.
    if (
      e.ctrlKey &&
      e.altKey &&
      e.key.length === 1 &&
      !/^[A-Za-z0-9 ]$/.test(e.key)
    ) {
      if (box !== null) {
        this.setDynamicInputText(this.dynamicInput.getText(box) + e.key, box)
      } else {
        this.commandLine.appendChar(e.key)
        this.invalidateState()
      }
      return true
    }
    // WHY: with a value box up, what is typed on the drawing goes into it, as
    // AutoCAD's dynamic input takes the keyboard wherever the cursor is. The
    // box takes focus back only after the next render, and a first key that
    // reached the command line split "100" into "1" there and "00" in the box.
    // Space and Enter are the box's Enter, which only ends the command when
    // nothing is typed and the prompt has no default to take; after a name
    // or a string that holds spaces Space is one (desktop workspace/d06).
    if (box !== null && !e.ctrlKey && !e.altKey) {
      const typed = this.dynamicInput.getText(box)
      const typesSpace = typed.trim() !== "" && this.takesSpaces()
      const space = e.key === " " && !e.shiftKey && !typesSpace
      if ((e.key === "Enter" || space) && !this.enterFromBox) {
        this.pressEnter()
        return true
      }
      if (e.key === "Backspace" && typed !== "") {
        this.setDynamicInputText(typed.slice(0, -1), box)
        return true
      }
      if (e.key.length === 1 && (e.key !== " " || typesSpace)) {
        this.setDynamicInputText(typed + e.key, box)
        return true
      }
    }
    // WHY: MTEXT's in-place editor holds the keyboard as AutoCAD's does: what
    // is typed on the drawing before it has focus back (after a Text Editor
    // control, or the corner's click) goes on where its text stopped, Enter a
    // new paragraph, never to the command line.
    const editor = this.paragraphsField()
    if (editor !== null && e.ctrlKey && !e.altKey && e.key === "Enter") {
      this.commitDynamicInput()
      return true
    }
    if (editor !== null && !e.ctrlKey && !e.altKey) {
      const typed = this.dynamicInput.getText(editor)
      if (e.key === "Enter" || e.key.length === 1) {
        this.setDynamicInputText(
          typed + (e.key === "Enter" ? "\n" : e.key),
          editor
        )
        return true
      }
      if (e.key === "Backspace") {
        this.setDynamicInputText(typed.slice(0, -1), editor)
        return true
      }
    }

    // Everything else typed on the drawing surface goes to the command prompt,
    // exactly like AutoCAD: names and aliases are entered as text and run with
    // Enter/Space. This is what makes multi-character aliases possible (A is
    // Arc, AR is the rectangular array), which single-key shortcuts could not
    // express — so there are no immediate one-key tool shortcuts any more.
    if (!e.ctrlKey && !e.altKey) {
      const typed = this.commandLine.getBuffer()

      if (e.key.length === 1 && e.key !== " ") {
        this.commandLine.appendChar(e.key)
        this.invalidateState()
        return true
      }

      if (e.key === "Backspace" && typed !== "") {
        this.commandLine.backspace()
        this.invalidateState()
        return true
      }

      if (e.key === "Tab" && typed === "" && this.cycleSnap()) return true

      if (e.key === "Tab" && typed !== "") {
        this.completeCommandLine()
        return true
      }

      // History recall only at the neutral prompt, so arrow keys stay free for
      // whatever a running command may want to do with them.
      if (
        (e.key === "ArrowUp" || e.key === "ArrowDown") &&
        this.activeTool.id === "select"
      ) {
        this.recallCommand(e.key === "ArrowUp" ? -1 : 1)
        return true
      }

      // A name that holds spaces takes one after what is typed (desktop
      // workspace/d06, ucs/d05); at its start Space is still Enter.
      if (e.key === " " && typed.trim() !== "" && this.takesSpaces()) {
        this.commandLine.appendChar(" ")
        this.invalidateState()
        return true
      }

      // Space is Enter at the command prompt (AutoCAD). With an empty prompt it
      // falls through, because tools use it to confirm a selection set.
      if ((e.key === "Enter" || e.key === " ") && typed.trim() !== "") {
        this.submitCommandLine()
        return true
      }

      // Repeating the last command, with Enter or Space, is only offered when
      // no command is running; mid-command Enter keeps its meaning
      // (accept/exit). A grip edit counts as a command, as it does for the
      // right button.
      if (
        (e.key === "Enter" || e.key === " ") &&
        this.activeTool.id === "select" &&
        !(this.activeTool.wantsSnap?.() ?? false) &&
        this.repeatLastCommand()
      ) {
        return true
      }

      // A first Escape clears a half-typed command; a second one cancels the
      // running command, so a typo never costs you the command in progress.
      if (e.key === "Escape" && typed !== "") {
        this.setCommandLineText("")
        return true
      }

      // WHY Backspace too: a Mac's Delete key reaches the browser as
      // Backspace, and with nothing typed it has nothing else to do here.
      if ((e.key === "Delete" || e.key === "Backspace") && this.deletes()) {
        this.deleteSelection()
        return true
      }
    }

    if (e.key === "Escape" && (this.asksToSaveText() || this.escapesWithin())) {
      return true
    }

    // Escape also drops any acquired tracking references, the one-shot snap
    // override and a read of the host still pending before the tool aborts.
    if (e.key === "Escape") {
      this.resetTracking()
      this.snapping.clearOverride()
      this.waiting = null
    }

    // Space is Enter mid-command, as at AutoCAD's prompt: it confirms a
    // selection set, takes a default or ends the command. Not Ctrl+Space,
    // subobject cycling's key, which does nothing where there is none to
    // cycle (FILLETEDGE's edge pick, desktop solid-edits/d04-e).
    const key =
      e.key === " " &&
      !e.shiftKey &&
      !e.ctrlKey &&
      this.activeTool.id !== "select"
        ? "Enter"
        : e.key
    if (key === "Enter" && this.clarifyingWords() !== null) {
      this.answering("", () => this.unclarified(true))
      return true
    }
    if (key === "Enter" || key === "Escape") {
      const atRest = this.currentPrompt().command === null
      let consumed = false
      this.answering(
        key === "Escape" ? this.text.message("commandCancelled") : "",
        () => {
          this.clarifying = null
          consumed = this.endKey({ ...e, key })
          return true
        }
      )
      // `Command: *Cancel*` at rest, where es writes `*Cancelar*`, and
      // `*Cancelado*` inside a command (desktop d08, d19, d27).
      if (key === "Escape" && atRest) {
        this.commandLine.write("command", this.text.message("cancel"))
        this.invalidateState()
      }
      return consumed
    }
    this.activeTool.onKeyDown?.(e, this.toolContext)
    this.observeRollover()
    this.host.requestRender()
    return false
  }

  /** Enter or Escape on the drawing, returning whether the tool kept it. */
  private endKey(e: KeyEventData): boolean {
    // Enter answers an override's `of` as it answers the prompt, and the
    // override goes with it (probe offset/p294).
    if (e.key === "Enter") this.snapping.clearOverride()
    // Enter is a command confirmation: a tool may consume it to advance its own
    // flow (e.g. MOVE confirming the selection set) and keep running. Only when
    // unhandled does it accept the default and drop to neutral, ending a
    // continuous command like OFFSET.
    if (e.key === "Enter" && this.activeTool.onEnter?.(this.toolContext)) {
      this.host.requestRender()
      return true
    }

    this.activeTool.onKeyDown?.(e, this.toolContext)
    // Escape and Enter both end the running command and drop back to neutral
    // select — Enter accepts the default "Exit" at a repeat prompt (AutoCAD's
    // OFFSET and similar continuous commands). From a focused dynamic-input box
    // Enter arrives here only when the box has no default to give.
    this.returnToNeutralTool()
    this.host.requestRender()
    return false
  }

  private buildPointerInput(
    e: PointerEventData,
    snap: SnapResult | null = this.currentSnap
  ): PointerInput {
    const world = this.screenToWork(e.screen)
    const anchor = this.toolAnchor()
    const resolved = this.resolver.resolve(
      world,
      snap,
      anchor,
      e.shiftKey,
      this.wantsPoint()
    )
    this.lastTracking = resolved.tracking
    return this.forTool({
      screen: e.screen,
      world,
      snap,
      tracking: resolved.tracking,
      point: resolved.point,
      button: e.button,
      shiftKey: e.shiftKey,
      ctrlKey: e.ctrlKey,
      altKey: e.altKey,
    })
  }

  /**
   * The pointer as a tool's preview reads it: as a pick, but where a snap
   * found from afar leaves the crosshair on the pointer, the crosshair's
   * point with no snap. AutoCAD's rubber band, its length and angle and a
   * length typed then follow the crosshair; only the pick takes the snap
   * (desktop line/d26-3, a Perpendicular; d27, a Center from the rim).
   */
  private movingInput(e: PointerEventData): PointerInput {
    const snap = this.currentSnap
    return this.buildPointerInput(
      e,
      snap && !this.snapHoldsCrosshair(snap) ? null : snap
    )
  }

  /**
   * Whether the cursor, with no snap, lies on an engaged polar path or an
   * object snap tracking guide from `anchor`.
   */
  private alignsWithoutSnap(cursor: Vec3, anchor: Vec2 | Vec3 | null): boolean {
    if (anchor === null) return false
    if (
      this.resolver.resolve(cursor, null, anchor, this.pointerShift).tracking
    ) {
      return true
    }
    if (this.pointerShift) return false
    const context = this.resolver.constraintContext(cursor, anchor, false)
    return (
      this.constraints.polarGuideRay(context) !== null ||
      this.constraints.polarAlongZ(context) !== null
    )
  }

  /**
   * Whether the crosshair sits on `snap`'s point: the magnet only pulls it
   * onto a point already under the aperture, never onto one found through
   * its object (the centre from the rim, a perpendicular foot).
   */
  private snapHoldsCrosshair(snap: SnapResult): boolean {
    return snap.screenDistance <= this.snapping.releaseTolerance
  }

  /**
   * Pointer input of the frame as the active tool reads it: as it is, or with
   * its points in the WCS for a tool that works there. A tracking guide's
   * direction stays in the UCS's plane.
   */
  private forTool(input: PointerInput): PointerInput {
    const { frame } = this
    if (!this.activeTool.inWorld || !frame.axes) return input
    const toWorld = (point: Vec3) => frame.pointToWorld(point)
    return {
      ...input,
      world: toWorld(input.world),
      point: toWorld(input.point),
      snap: input.snap && {
        ...input.snap,
        point: toWorld(input.snap.point),
        ...(input.snap.touch ? { touch: toWorld(input.snap.touch) } : {}),
      },
      tracking: input.tracking && {
        ...input.tracking,
        point: toWorld(input.tracking.point),
      },
    }
  }

  /**
   * Where a Tangent or Perpendicular override measures from at a prompt with
   * no base point: LASTPOINT where the tool says so (CIRCLE's centre,
   * circle/p343), else nothing. The snap's base only: Ortho and Polar keep
   * none.
   */
  private snapBase(override: SnapType | "none" | null): Vec3 | null {
    if (override !== SnapType.Tangent && override !== SnapType.Perpendicular) {
      return null
    }
    if (!(this.activeTool.snapsFromLastPoint?.() ?? false)) return null
    return this.frame.pointToFrame(this.lastPoint)
  }

  /** The active tool's constraint anchor, in the frame, with its Z when it has one. */
  private toolAnchor(): Vec2 | Vec3 | null {
    const anchor =
      this.measuringFrom() ??
      this.activeTool.getConstraintAnchor?.(this.toolContext) ??
      null
    if (anchor === null || !this.activeTool.inWorld) return anchor
    return this.frame.pointToFrame(withZ(anchor, zOf(anchor)))
  }

  /**
   * The alignment paths the cursor is on, out past the edge of the view, for
   * Intersection and Apparent Intersection to cross with objects: the engaged
   * polar path ("use polar tracking with Intersection and Apparent
   * Intersection object snaps to find where a polar alignment path intersects
   * another object"), and the OTRACK guides and Extensions it follows — the
   * same AutoTrack paths (**unverified**: the help names the polar one only).
   * WHY nothing else: the rubber band is not an object, and crossing it with
   * the drawing turned every line the cursor passed over into a snap.
   */
  private alignmentPaths(
    cursor: Vec3,
    anchor: Vec2 | Vec3 | null
  ): readonly ConstructionGeometry[] {
    const { viewport: view } = this.frame
    const reach = (from: Vec2) =>
      V.distance(from, cursor) +
      view.screenToWorldDistance(Math.hypot(view.width, view.height))
    const paths: ConstructionGeometry[] = []
    const ray =
      anchor === null || this.pointerShift
        ? null
        : this.constraints.polarGuideRay(
            this.resolver.constraintContext(cursor, anchor, false)
          )
    if (ray) {
      paths.push({
        kind: "segment",
        a: planar(ray.origin),
        b: V.add(ray.origin, V.scale(ray.dir, reach(ray.origin))),
      })
    }
    const guides = [
      ...this.resolver.engagedGuides(cursor, anchor, this.pointerShift),
      ...this.extensionsUnder(cursor),
    ]
    this.pathGuides = guides
    for (const guide of guides) {
      const origin = planar(guide.point.origin)
      const { dir } = guide
      const far = reach(origin)
      paths.push({
        kind: "segment",
        a:
          guide.kind === "extension"
            ? origin
            : V.sub(origin, V.scale(dir, far)),
        b: V.add(origin, V.scale(dir, far)),
      })
    }
    return paths
  }

  /** The Extensions the cursor lies on, within the aperture, ahead of their end. */
  private extensionsUnder(cursor: Vec3): TrackingGuide[] {
    const tolerance = this.frame.viewport.screenToWorldDistance(
      this.snapping.pixelTolerance
    )
    return this.extensionGuides().filter((guide) => {
      const offset = V.sub(cursor, guide.point.origin)
      return (
        V.dot(offset, guide.dir) > 0 &&
        Math.abs(V.cross(guide.dir, offset)) <= tolerance
      )
    })
  }

  /**
   * The tracking paths to draw: the engaged ones, or with a snap found where
   * they cross an object, the paths it lies on. An Extension reads as a
   * tracking path, but draws as the snap it is.
   */
  private sceneTracking(): TrackingResult | null {
    const snap = this.currentSnap
    if (!snap) return this.lastTracking
    if (!snap.transient || this.pathGuides.length === 0) return null
    return {
      point: snap.point,
      kind: "projection",
      guides: this.pathGuides,
      direction: this.pathGuides[0].dir,
    }
  }

  /** Extension's straight paths from the acquired ends, as tracking guides. */
  private extensionGuides(): TrackingGuide[] {
    return this.snapping
      .extensionLines(
        this.frame.document,
        this.tracking.getAcquired(),
        this.objectsBeingDrawn()
      )
      .map((line, i) => ({
        point: {
          id: `extension-${i}`,
          origin: line.origin,
          sourceType: SnapType.Endpoint,
          sourceIds: line.sourceIds,
          acquiredAt: 0,
        },
        dir: line.dir,
        angle: Math.atan2(line.dir.y, line.dir.x),
        kind: "extension",
      }))
  }

  /** What the running command already holds in the drawing, for the snaps and tracking. */
  private objectsBeingDrawn(): readonly Entity[] {
    return this.activeTool.objectsBeingDrawn?.(this.toolContext) ?? []
  }

  /** Clears acquired references and the cached guide so nothing lingers. */
  private resetTracking(): void {
    // A typed `<angle` holds for one point, like the references acquired for it.
    this.resolver.setAngleOverride(null)
    this.tracking.clear()
    this.parallelRefs.clear()
    this.lastTracking = null
  }

  /**
   * The marker a Tangent or Perpendicular that found nothing shows over the
   * object under the cursor, as the tool says (`Tool.snapMarker`), on the
   * object's point nearest the cursor: AutoCAD's Deferred Tangent where the
   * tool works it out (desktop circle/d03). The crosshair stays on the
   * pointer, as there.
   */
  private markerOver(
    kind: SnapType | "none" | null,
    cursor: Vec3
  ): { snap: SnapResult; deferred: boolean } | null {
    if (kind !== SnapType.Tangent && kind !== SnapType.Perpendicular) {
      return null
    }
    if (this.currentSnap || this.fromRuns()) return null
    const entity = this.pickEntity(cursor)
    const shown = entity && this.activeTool.snapMarker?.(kind, entity)
    if (!entity || !shown) return null
    const blocks = this.frame.document.blockLookup()
    const point = entityPointToWorld(
      entity,
      closestOnEntity(entity, cursor, blocks).point
    )
    return {
      snap: { type: kind, point, screenDistance: 0 },
      deferred: shown === "deferred",
    }
  }

  /** The polar path, its tip gone with the frozen cursor's (desktop 2026-11-27, polar-out). */
  private polarGuideShown(): PolarGuideInput | null {
    const guide = this.buildPolarGuide()
    return guide && this.pointerFrozen ? { ...guide, label: "" } : guide
  }

  /** The tooltip beside the snap marker: AutoCAD's `Deferred Tangent` for a deferred one (table 85). */
  private snapLabel(): string {
    if (this.pointerFrozen) return ""
    if (this.currentSnap) return this.text.snapFeedback(this.currentSnap.type)
    if (!this.snapMarker) return ""
    const { snap, deferred } = this.snapMarker
    if (!deferred) return this.text.snapFeedback(snap.type)
    return this.text.feedback(
      snap.type === SnapType.Tangent
        ? "deferredTangent"
        : "deferredPerpendicular"
    )
  }

  private updateSnap(screen: Vec2): void {
    const cursor = this.screenToWork(screen)
    this.cursorWorld = cursor
    this.heldCursorScreen = screen
    this.refreshCycling()
    const { frame } = this

    // Object snaps and snap-tracking only run while the active tool is actually
    // acquiring a point (AutoCAD shows running osnaps only during a point
    // prompt). While merely selecting, no snap is computed, so its marker can
    // never overlap a selection grip.
    if (this.wantsPoint()) {
      // Perpendicular/Tangent snaps measure from the point the tool is drawing
      // from, so hand the current constraint anchor to the snap engine.
      const anchor = this.toolAnchor()
      const construction = this.alignmentPaths(cursor, anchor)
      // Parallel osnap: acquire the line under the cursor (by dwell) so only
      // lines the user points at are offered as parallels — AutoCAD's workflow.
      // A refresh with the cursor frozen off the drawing is no dwell.
      if (!this.pointerFrozen) this.updateParallelAcquisition(anchor)
      const typed = this.snapping.getOverride()
      const implied =
        typed === null ? (this.activeTool.impliedSnap?.() ?? null) : null
      const override = typed ?? implied
      const measuredFrom = anchor ?? this.snapBase(override)
      const beingDrawn = this.objectsBeingDrawn()
      this.tracking.acquireEndpoints =
        override === SnapType.Extension ||
        (override === null &&
          this.snapping.isActive() &&
          this.snapping.isEnabled(SnapType.Extension))
      // An implied Tangent has no point to measure from: it finds nothing,
      // and the running snaps stay silent (desktop circle/d03).
      this.currentSnap =
        implied !== null
          ? null
          : this.snapping.resolve(
              screen,
              frame.document,
              frame.viewport,
              construction,
              measuredFrom,
              this.parallelRefs.getAcquired(),
              this.tracking.getAcquired(),
              beingDrawn
            )
      // Followed along one path to where another crosses it, the crossing is
      // the point, not the snap sliding with the cursor (Extension, Nearest…).
      if (
        this.currentSnap &&
        SnapEngine.slides(this.currentSnap.type) &&
        this.resolver.crossing(cursor, anchor, this.pointerShift)
      ) {
        this.currentSnap = null
      }
      // An engaged polar path, or a tracking guide, wins over a snap found
      // from afar: AutoCAD shows the path and its tooltip, no marker
      // (desktop line/d28-3, Polar over a Center from the rim).
      if (
        this.currentSnap &&
        !this.currentSnap.transient &&
        !this.snapHoldsCrosshair(this.currentSnap) &&
        this.alignsWithoutSnap(cursor, anchor)
      ) {
        this.currentSnap = null
      }
      this.snapMarker = this.markerOver(override, cursor)

      // Feed object snap tracking: acquire by hover, drop stale references.
      const epsilon = this.viewport.screenToWorldDistance(
        this.snapping.pixelTolerance
      )
      const acquiredFrom =
        this.tracking.acquireEndpoints &&
        !this.tracking.canAcquire(this.currentSnap)
          ? this.snapping.endpointUnder(
              screen,
              frame.document,
              frame.viewport,
              beingDrawn
            )
          : this.currentSnap
      this.tracking.observeHover(
        this.pointerFrozen ? null : acquiredFrom,
        epsilon,
        this.snapping.releaseTolerance
      )
      this.tracking.removeFarFrom(cursor, frame.viewport)
    } else {
      this.currentSnap = null
      this.snapMarker = null
      this.tracking.observeHover(null, 0)
      this.parallelRefs.clear()
    }

    // A view tool drives the pointer itself (PAN's hand cursor): no crosshair,
    // and the cursor it set must survive this pass.
    if (!(this.activeTool.usesCrosshair?.() ?? true)) {
      this.crosshairScreen = null
      this.invalidateState()
      return
    }

    // Park the magnetic crosshair on real geometry so it visibly clings to it,
    // and hide the OS cursor in its favour. It attracts to an object snap
    // (osnap wins over everything) or to an engaged tracking alignment — but
    // drawing constraints (Ortho/Polar) must NOT move the crosshair: they only
    // bend the rubber-band toward the point the tool will place. Keeping the
    // crosshair on the physical mouse otherwise is what AutoCAD does, so the
    // user always sees where the pointer really is — e.g. while reaching across
    // the Ortho axis for a tracking reference. While merely selecting (no point
    // prompt) it also follows the raw cursor.
    if (this.wantsPoint()) {
      if (this.currentSnap && this.snapHoldsCrosshair(this.currentSnap)) {
        this.crosshairScreen = frame.viewport.worldToScreen(
          this.currentSnap.point
        )
      } else {
        // No snap, or one found from afar, which leaves the crosshair where
        // the tool's moves are (`movingInput`): a guide's point, the lattice's
        // or the pointer.
        const resolved = this.resolver.resolve(
          cursor,
          null,
          this.toolAnchor(),
          this.pointerShift
        )
        if (resolved.tracking) {
          this.crosshairScreen = frame.viewport.worldToScreen(
            resolved.tracking.point
          )
        } else if (this.snapMode.isRectangular()) {
          // Snap mode moves the cursor itself onto the lattice, the way
          // AutoCAD's crosshair visibly jumps from increment to increment.
          this.crosshairScreen = frame.viewport.worldToScreen(
            this.snapMode.snapPoint(cursor, frame.ucs)
          )
        } else {
          this.crosshairScreen = screen
        }
      }
    } else {
      // No point prompt (e.g. merely selecting): the crosshair follows the raw
      // cursor, but a tool may still magnetically attract it onto its own
      // handles — the SelectTool clings to the grips of the selected objects,
      // exactly like AutoCAD, so they are easy to grab.
      const magnetic =
        this.activeTool.magneticCursor?.(screen, this.toolContext) ?? null
      this.crosshairScreen = magnetic ?? screen
    }
    this.host.setCursor("none")

    this.invalidateState()
  }

  /**
   * Acquires the line under the cursor as a Parallel reference (by dwell) so
   * only lines the user deliberately points at are offered as parallels — the
   * AutoCAD workflow. Runs only while Parallel is active (running or forced via
   * the override) and a base point exists; otherwise the acquisitions clear.
   */
  private updateParallelAcquisition(anchor: Vec2 | null): void {
    const cursor = this.cursorWorld
    const override = this.snapping.getOverride()
    const active =
      anchor !== null &&
      cursor !== null &&
      (override === SnapType.Parallel ||
        (override === null && this.snapping.isEnabled(SnapType.Parallel)))
    if (!active || cursor === null) {
      this.parallelRefs.clear()
      return
    }
    const tolerance = this.viewport.screenToWorldDistance(
      this.snapping.pixelTolerance
    )
    this.parallelRefs.observeHover(this.hoveredLineId(cursor, tolerance))
  }

  /** The nearest visible line within `worldTolerance` of the cursor, or null. */
  private hoveredLineId(cursor: Vec2, worldTolerance: number): EntityId | null {
    const { document, viewport } = this.frame
    const screen = viewport.isPlan
      ? null
      : viewport.worldToScreen(withZ(cursor, this.workPlaneZ()))
    let bestId: EntityId | null = null
    let bestDist = screen
      ? viewport.worldToScreenDistance(worldTolerance)
      : worldTolerance
    for (const entity of document.getEntities()) {
      if (entity.type !== "line") continue
      if (!document.isEntityVisible(entity)) continue
      const d = screen
        ? screenDistanceToEntity(viewport, entity, screen)
        : closestPointOnSegment(entity.start, entity.end, cursor).distance
      if (d <= bestDist) {
        bestDist = d
        bestId = entity.id
      }
    }
    return bestId
  }

  private viewportCenterScreen(): Vec2 {
    return { x: this.viewport.width / 2, y: this.viewport.height / 2 }
  }

  private invalidateState(): void {
    // WHY shared and skipped: one pointer move invalidates several sub-models,
    // and a rebuilt snapshot is new from top to bottom. Keeping what did not
    // change lets the UI re-render only the part that did — the cursor's
    // coordinates and the dynamic input — rather than the whole editor.
    this.followContextualTab()
    const next = shareStructure(this.stateSnapshot, this.buildState())
    if (next === this.stateSnapshot) return
    this.stateSnapshot = next
    this.emit()
  }

  private buildState(): EngineState {
    const snapEnabled = {} as Record<SnapType, boolean>
    for (const type of Object.values(SnapType)) {
      snapEnabled[type] = this.snapping.isEnabled(type)
    }
    const settings = this.document.getSettings()
    const selectedEntities = this.selection
      .toArray()
      .map((id) => this.document.get(id))
      .filter((entity): entity is Entity => entity !== undefined)
    const options = this.offeredOptions()
    const marked = this.optionList?.marked ?? null
    const prompt = this.currentPrompt()
    const cursorUcs = this.cursorWorld
      ? worldPointToUcs(
          this.frame.ucs,
          withZ(this.cursorWorld, this.workPlaneZ())
        )
      : null
    return {
      activeToolId: this.activeTool.id,
      tools: this.listTools().map((t) => ({
        id: t.id,
        label: this.text.tool(t.id),
        shortcut: this.toolShortcut(t),
      })),
      entityCount: this.document.size,
      selectionCount: this.selection.size,
      scale: this.viewport.scale,
      view: { preset: currentViewPreset(this.viewport) },
      viewCube: this.viewCubeState(),
      ucsMenu: {
        // WHY by name: a saved one is its name, `*TOP*` `Unnamed`, though
        // either may be the WCS's axes (desktop ucs/d03-3, d03-9).
        world: currentName(settings).kind === "world",
        name: settings.ucsName,
        named: settings.namedUcs.map((entry) => entry.name),
      },
      cursorUcs,
      coordinates: cursorUcs
        ? [cursorUcs.x, cursorUcs.y, cursorUcs.z]
            .map((value) => formatLength(value, settings))
            .join(", ")
        : null,
      snap: this.currentSnap
        ? {
            type: this.currentSnap.type,
            point: this.frame.pointToWorld(this.currentSnap.point),
          }
        : null,
      snapActive: this.snapping.isActive(),
      snapEnabled,
      snapOverride: this.snapping.getOverride(),
      snapOverrideMenu: this.snapOverrideMenu,
      shortcutMenu:
        this.shortcutMenu &&
        buildShortcutMenu(this.shortcutMenu.mode, this.shortcutMenu.at, {
          repeat: this.commandLine.getLastCommand(),
          options,
          takesPoint: this.wantsPoint(),
          dimensionStyle: this.shortcutMenuDimensionStyle(),
        }),
      orthoActive: this.constraints.isEnabled(ConstraintType.Ortho),
      dynamicUcsActive: this.ucsDetect === 1,
      polarActive: this.constraints.isEnabled(ConstraintType.Polar),
      polarAngleStep: this.constraints.getPolarAngleStep(),
      objectSnapTrackingActive: this.tracking.isActive(),
      acquiredTrackingPoints: this.tracking.getAcquired().length,
      rollover: this.rolloverUi(),
      selectionCycling: {
        active: this.cycling.isEnabled(),
        showList: this.cycling.showsList(),
        candidates: buildSelectionCandidates(
          this.cycling.getCandidates(),
          this.text
        ),
        currentId: this.cycling.getCurrentId(),
        listAt: this.cyclingList?.screen ?? null,
      },
      gridVisible: this.document.getSettings().gridMode,
      snapModeActive: this.snapMode.isActive(),
      snapModeType: this.snapMode.getType(),
      snapSpacing: this.snapMode.getSpacing(),
      snapPolarDistance: this.snapMode.getPolarDistance(),
      dynamicInput:
        buildDynamicInputUi(
          this.dynamicInput,
          settings,
          this.text,
          this.dynamicPrompt(prompt.dynamic),
          ((this.currentSnap || this.snapMarker ? 1 : 0) +
            (this.buildPolarGuide() ? 1 : 0)) *
            CURSOR_TOOLTIP_ROW
        ) ?? this.selectionTip(this.dynamicPrompt(prompt.dynamic)),
      documentUnit: settings.unit,
      documentPrecision: settings.precision,
      documentAnglePrecision: settings.anglePrecision,
      pointMode: settings.pointMode,
      pointSize: settings.pointSize,
      ltScale: settings.ltScale,
      dimScale:
        this.document.getDimStyle(this.document.getCurrentDimStyleId())
          ?.scale ?? 1,
      lwDisplay: settings.lwDisplay,
      layers: buildLayerInfos(
        this.document.getLayers(),
        this.document.getEntities()
      ),
      currentLayerId: this.document.getCurrentLayerId(),
      currentColor: settings.currentColor,
      linetypes: [...this.document.getLinetypes()].sort((a, b) =>
        a.name.toUpperCase() < b.name.toUpperCase() ? -1 : 1
      ),
      currentLinetype: settings.currentLinetype,
      currentLineweight: settings.currentLineweight,
      canUndo: this.history.canUndo(),
      canRedo: this.history.canRedo(),
      undoSteps: this.quickAccessSteps().undo,
      redoSteps: this.quickAccessSteps().redo,
      saveState: this.autosave.getState(),
      lastSavedAt: this.autosave.getLastSavedAt(),
      drawingName:
        this.drawingName ?? this.text.newDrawingName(this.newDrawings),
      drawingTitled: this.drawingName !== null,
      properties: buildPropertiesUi(
        selectedEntities,
        this.propertiesFilter,
        settings,
        this.text,
        this.paletteVertex,
        this.document.blockLookup(),
        (id) => this.document.getDimStyle(id)
      ),
      selectionLayerId: commonSelectionLayer(selectedEntities),
      selectionColor: commonSelectionColor(selectedEntities),
      selectionLinetype: commonSelectionLinetype(selectedEntities),
      selectionLineweight: commonSelectionLineweight(selectedEntities),
      textStyles: buildTextStyleInfos(
        this.document.getTextStyles(),
        this.document.getEntities()
      ),
      currentTextStyleId: this.document.getCurrentTextStyleId(),
      textStyleControl: styleControlId(
        selectedEntities,
        "text",
        this.document.getCurrentTextStyleId()
      ),
      dimStyles: buildDimStyleInfos(
        this.document.getDimStyles(),
        this.document.getEntities()
      ),
      currentDimStyleId: this.document.getCurrentDimStyleId(),
      dimStyleControl: styleControlId(
        selectedEntities,
        "dimension",
        this.document.getCurrentDimStyleId()
      ),
      styleDialog: this.styleDialog,
      blocks: buildBlockInfos(
        this.document.getBlocks(),
        this.document.getEntities()
      ),
      palettes: this.palettesOpen,
      blockInsert: blockInsertUi(this.blockInsert, settings),
      blocksView: this.blocksView,
      unitsDialog: this.unitsDialog,
      pointStyleDialog: this.pointStyleDialog,
      saveAsDialog: this.saveAsDialog,
      loftSettingsDialog:
        this.activeTool instanceof LoftTool
          ? this.activeTool.settingsDialog(this.toolContext)
          : null,
      lockedObjectsDialog: this.lockedObjectsDialog,
      unsavedTextDialog: this.unsavedTextDialog,
      textStyleChangeDialog: this.textStyleChange !== null,
      cleanScreen: {
        active: this.cleanScreen,
        palettes: this.cleanScreenPalettes,
      },
      ribbon: {
        open: this.ribbonOpen,
        tab: this.ribbonTab,
        members: this.ribbonMembers,
        contextual: this.contextualTabUi(),
      },
      visualStyle: settings.visualStyle,
      attributeDisplay: settings.attributeDisplay,
      ucsIconOn: settings.ucsIcon.visible,
      commandOptions: options,
      commandOptionList:
        this.optionList !== null &&
        options.length > 0 &&
        this.dynamicInput.isOpen()
          ? {
              marked: options.some((option) => option.id === marked)
                ? marked
                : null,
            }
          : null,
      commandLine: {
        visible: this.commandLineVisible,
        historyOpen: this.commandHistoryOpen,
        recent: temporaryPromptLines(
          this.commandLine.getLines(),
          this.cliPromptLines
        ),
        prompt: promptString(prompt.segments),
        promptSegments: prompt.segments,
        command: prompt.command,
        question: prompt.echo,
        idlePrompt: this.text.idlePrompt(),
        buffer: this.commandLine.getBuffer(),
        takesSpaces: this.takesSpaces(),
        lines: this.commandLine.getLines(),
        recentCommands: this.commandLine.getRecentCommands(),
        suggestions: matchCommands(
          this.suggestibleCommands(),
          this.commandLine.getBuffer()
        ),
        lang: this.text.commandTag,
      },
      names: this.text.names(),
    }
  }
}

/**
 * Each file button's command and echo: the QAT's macros are written in
 * lower case but for Save and Save As, the application menu's in capitals,
 * its Save `_QSave` (desktop clipboard/d08).
 */
const FILE_BUTTON_MACROS = {
  quickAccess: {
    new: ["QNEW", "_qnew"],
    open: ["OPEN", "_open"],
    save: ["QSAVE", "_QSAVE"],
    saveAs: ["SAVEAS", "_SAVEAS"],
  },
  applicationMenu: {
    new: ["NEW", "_NEW"],
    open: ["OPEN", "_OPEN"],
    save: ["QSAVE", "_QSave"],
    saveAs: ["SAVEAS", "_SAVEAS"],
  },
} as const

/**
 * How a menu or mouse macro runs its command: echoed as given, and the undo
 * step named from the name U would give it.
 */
interface Macro {
  readonly echo?: string
  readonly step?: (said: string) => string
}

/**
 * A command waiting on the host before its tool starts: what `runCommand`
 * started it as, and the empty step its menu group owes if it starts none.
 */
interface WaitingStart {
  readonly command: string | null
  readonly step: string | null
  readonly echoMark: number | null
  emptyStep: string | null
}

/** The drafting aids a key or the status bar toggles, as an undo puts them back. */
interface DraftingAids {
  readonly grid: boolean
  readonly ortho: boolean
  readonly polar: boolean
  readonly snap: boolean
  readonly osnap: boolean
  readonly otrack: boolean
  /** SELECTIONCYCLING, its sign on or off. */
  readonly cycling: number
  /** UCSDETECT. */
  readonly ducs: boolean
}

/**
 * The commands whose first point the dynamic UCS serves: those that draw an
 * object from a point. LINE and BOX are the desktop's (ucs/d11); the rest are
 * the help's "while creating an object", unverified one by one.
 */
const DYNAMIC_UCS_TOOLS: ReadonlySet<string> = new Set([
  "line",
  "polyline",
  "polyline3d",
  "xline",
  "ray",
  "point",
  "circle",
  "circlediameter",
  "circle2p",
  "circle3p",
  "arc",
  "arcsce",
  "arccse",
  "ellipse",
  "ellipsecenter",
  "ellipsearc",
  "spline",
  "splinefit",
  "splinecv",
  "rectangle",
  "polygon",
  "text",
  "mtext",
  "box",
  "wedge",
  "cylinder",
  "cone",
  "sphere",
  "torus",
  "pyramid",
])

/** How a view gesture's undo step is made ({@link CadRuntime.viewGesture}). */
interface ViewGesture {
  /** What U names it at the Command prompt. */
  readonly name: string
  /** Whether it joins the typed ZOOMs and PANs and wheel steps round it. */
  readonly combines?: boolean
  /** Whether it says `Regenerating model.`, as its U and REDO do. */
  readonly regenerates?: boolean
  /** Whether a command it ran inside resumes, saying so. */
  readonly resumes?: boolean
}

/** Whether two views, ZOOM Previous's lists with them, are the same. */
function sameView(a: ViewState, b: ViewState): boolean {
  return (
    sameCamera(a.camera, b.camera) &&
    a.previous.length === b.previous.length &&
    a.previous.every((camera, i) => sameCamera(camera, b.previous[i]))
  )
}

/** A command as typed, without the apostrophe that asks for it transparently. */
function bareCommand(typed: string): string {
  return typed.replace(/^'/, "").trim().toUpperCase()
}

/** Whether two of a tool's anchors are one point. */
function samePlace(a: Vec2 | Vec3, b: Vec2 | Vec3): boolean {
  return a.x === b.x && a.y === b.y && zOf(a) === zOf(b)
}

/** What a transparent command keeps of the one it interrupted. */
interface SuspendedCommand {
  readonly tool: Tool
  readonly startedAs: string | null
  readonly commandStart: number
  readonly input: DynamicInputState
  readonly selection: readonly EntityId[]
  readonly previousSet: readonly EntityId[]
  readonly cursor: string | null
  readonly lastPoint: Vec3
  readonly measuring: Measuring | null
  /** Whether the interrupted command changes the view (its `viewBefore`). */
  readonly changesView: boolean
}

interface Measuring {
  readonly tool: Tool
  readonly session: DynamicInputSession
  readonly prompt: PromptId | null
  readonly first: Vec3 | null
  cursor: Vec3
}
