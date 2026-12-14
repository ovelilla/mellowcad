import { regionArea, regionPerimeter } from "../domain/regions"
import { primitiveInUcs } from "../domain/solids"
import { V, Vec2 } from "../geometry/Vec2"
import { Vec3, add3, sub3 } from "../geometry/Vec3"
import { isUpright, worldDirectionToUcs, worldPointToUcs } from "../domain/ucs"
import { ellipseAngleFromParam, normalizeDegrees } from "../geometry/primitives"
import { axesToWorld } from "../geometry/ocs"
import type { BlockInsertUi, BlocksView } from "./blockInsertOptions"
import {
  DocumentSettings,
  LengthUnit,
  formatAngle,
  formatLength,
  unitSuffix,
  VisualStyle,
} from "../domain/units"
import {
  ArrayKind,
  AttributeDefinitionEntity,
  BlockDefinition,
  BlockId,
  DimensionEntity,
  LeaderEntity,
  Entity,
  EntityId,
  EntityProperty,
  EntityType,
  MTextAttachment,
  MTextEntity,
  SolidSweep,
  TextEntity,
  arcEndPoint,
  arcLength,
  arcStartPoint,
  arcSweepAngle,
  circleArea,
  circleCircumference,
  ellipseEndPoint,
  ellipseMinorAxis,
  ellipseSemiMajor,
  ellipseSemiMinor,
  ellipseStartPoint,
  ellipseSweepParams,
  isFullEllipse,
  lineAngleDegrees,
  polylineArea,
  polylineLength,
  polyline3dLength,
  isFace3dEdgeVisible,
  polylineSegments,
  polylineConstantWidth,
  polylineWidth,
  splineArea,
  entityAxes,
  isLevelSpline,
  isPeriodicSpline,
  splineKnotParameterization,
  splineDataPoints,
  dimensionGeometry,
  dimensionMeasurementText,
  entityElevation,
  entityNormal,
  entityPointToWorld,
  entityLinetypeScale,
  entityThickness,
  hasThickness,
  isAnonymousBlock,
  lineEndZ,
  lineLength3d,
  lineStartZ,
  mtextLinePitch,
  mtextPlainText,
  planeAxes,
  textInsertionPoint,
  insertReflects,
  infiniteBase,
  infiniteDirection,
} from "../domain/entities"
import { objectArea } from "../domain/objectArea"
import type {
  ArrayParameters,
  AttributeDisplay,
  BlockLookup,
  DimensionKind,
  InsertEntity,
} from "../domain/entities"
import {
  arrayPlacement,
  pathArrayCount,
  pathArraySpacing,
  placeArrayPoint,
  placedLength,
} from "../domain/arrayEdits"
import { polarAngleBetween } from "../domain/arrays"
import { SnapType } from "./snapping/types"
import { SnapModeType } from "./SnapMode"
import type { ViewPreset } from "./tools/viewPresets"
import type { ViewCubeUi } from "./viewCube"
import {
  DynamicFieldKind,
  DynamicInputController,
  isContentField,
} from "./input/DynamicInput"
import { isCoordinateExpression } from "./input/coordinateInput"
import { CommandLineEntry, CommandSuggestion } from "./CommandLine"
import { SaveState } from "./Autosave"
import { EngineNames, EngineText, PromptSegment } from "./EngineText"
import {
  compareLayerNames,
  DEFAULT_LAYER_COLOR,
  Layer,
  LayerId,
} from "../domain/layers"
import {
  COLOR_BYLAYER,
  EntityColor,
  colorRgb,
  legacyColor,
} from "../domain/colors"
import { colorLabel } from "./colorLabels"
import type { HatchGradientName } from "../domain/hatchGradients"
import { Linetype, LinetypeId } from "../domain/linetypes"
import { Lineweight } from "../domain/lineweights"
import { TextStyle, TextStyleId } from "../domain/textStyles"
import {
  DEFAULT_DIM_STYLE,
  DimStyle,
  DimStyleId,
  overriddenDimStyle,
} from "../domain/dimStyles"

/**
 * The style dialog showing: STYLE's Text Style dialog or DIMSTYLE's
 * Dimension Style Manager.
 */
export type StyleDialog = "text" | "dimension"

/**
 * The Save Drawing As dialog's Files of type, in AutoCAD's order (desktop
 * dxf/d01): this engine's drawing where AutoCAD lists its DWG versions, then
 * the DXF versions it writes, R12 last.
 */
export const SAVE_FILE_TYPES = [
  "drawing",
  "dxf2018",
  "dxf2013",
  "dxf2010",
  "dxf2007",
  "dxf2004",
  "dxf2000",
  "dxfR12",
] as const

export type SaveFileType = (typeof SAVE_FILE_TYPES)[number]

/** DXF Options, the Saveas Options dialog's tab, kept for the session. */
export interface DxfSaveSettings {
  /** Format: ASCII (false) or BINARY. */
  readonly binary: boolean
  /** Decimal places of accuracy, 0 to 16. */
  readonly precision: number
  /** Select objects: the command asks which objects the file holds. */
  readonly selectObjects: boolean
}

/** What the Save Drawing As dialog opens on. */
export interface SaveAsDialog {
  /** SAVEAS, SAVE or DXFOUT: the command it belongs to. */
  readonly command: string
  readonly fileName: string
  readonly fileType: SaveFileType
  readonly dxf: DxfSaveSettings
}

/** The dialog's Save: the name and type chosen, and DXF Options as left. */
export interface SaveAsChoice {
  readonly fileName: string
  readonly fileType: SaveFileType
  readonly dxf: DxfSaveSettings
}

/**
 * Loft Settings' Surface control at cross sections, as LOFTNORMALS numbers
 * it: Ruled (0), Smooth Fit (1), Normal to (2 to 5) and Draft angles (6).
 */
export type LoftSurfaceControl = "ruled" | "smooth" | "normal" | "draft"

/** Normal to's list, in its order: LOFTNORMALS 2 to 5. */
export const LOFT_NORMALS_TO: readonly ["start", "end", "both", "all"] = [
  "start",
  "end",
  "both",
  "all",
]

export type LoftNormalTo = (typeof LOFT_NORMALS_TO)[number]

/** The continuity lists' entries. */
export type LoftContinuity = "G0" | "G1" | "G2"

/** What the Loft Settings dialog holds, and what its OK lofts with. */
export interface LoftSettings {
  readonly surface: LoftSurfaceControl
  readonly normalTo: LoftNormalTo
  /** The draft angles, in degrees, and their magnitudes. */
  readonly startAngle: number
  readonly endAngle: number
  readonly startMagnitude: number
  readonly endMagnitude: number
  /** Smooth Fit's continuity and bulge magnitude at each end. */
  readonly startContinuity: LoftContinuity
  readonly endContinuity: LoftContinuity
  readonly startBulge: number
  readonly endBulge: number
  /** Close surface or solid, and Periodic (smooth ends) under it. */
  readonly close: boolean
  readonly periodic: boolean
}

/**
 * LOFT's Loft Settings dialog (its Settings option), with what it opens on:
 * the drawing's LOFTNORMALS, LOFTANG1 and LOFTANG2, LOFTMAG1 and LOFTMAG2 and
 * LOFTPARAM, and the run's continuity and bulge (desktop loft/d01). The host
 * draws it and answers with `answerLoftSettings`.
 */
export interface LoftSettingsDialog {
  readonly settings: LoftSettings
  /** Whether Close surface or solid can be checked: three or more sections. */
  readonly canClose: boolean
  /** The ends whose continuity and bulge can be set: those at a point. */
  readonly tips: { readonly start: boolean; readonly end: boolean }
  /** AUPREC: the places an angle field shows. */
  readonly anglePrecision: number
}

/** Which of the Loft Settings dialog's controls take input, by what it holds. */
export interface LoftSettingsEnabled {
  readonly normalTo: boolean
  readonly draft: boolean
  readonly startTip: boolean
  readonly endTip: boolean
  /** An end's bulge magnitude: at a point, and not at G0 (desktop loft/d02). */
  readonly startBulge: boolean
  readonly endBulge: boolean
  /** Normal to's and Draft angles' own buttons. */
  readonly endsShaped: boolean
  readonly close: boolean
  readonly periodic: boolean
}

/**
 * The Loft Settings dialog's rules (desktop loft/d01): each choice's fields
 * take input only while it is chosen, the continuity lists only at an end
 * at a point and its bulge only off G0 (d02); Close only with three or
 * more sections, under Ruled or Smooth Fit, and while it is checked Normal
 * to and Draft angles cannot be chosen; Periodic only under Close with
 * Smooth Fit.
 */
export function loftSettingsEnabled(
  dialog: LoftSettingsDialog,
  settings: LoftSettings
): LoftSettingsEnabled {
  const smooth = settings.surface === "smooth"
  const close =
    dialog.canClose &&
    (settings.surface === "ruled" || settings.surface === "smooth")
  return {
    normalTo: settings.surface === "normal",
    draft: settings.surface === "draft",
    startTip: smooth && dialog.tips.start,
    endTip: smooth && dialog.tips.end,
    startBulge:
      smooth && dialog.tips.start && settings.startContinuity !== "G0",
    endBulge: smooth && dialog.tips.end && settings.endContinuity !== "G0",
    endsShaped: !(close && settings.close),
    close,
    periodic: close && settings.close && smooth,
  }
}

/**
 * The palettes, each a window of its own: Properties, the Layer Properties
 * Manager and Blocks.
 */
export const PALETTES = ["properties", "layers", "blocks"] as const

export type PaletteId = (typeof PALETTES)[number]

/**
 * Which palettes are open, each apart, as AutoCAD's are (OPMSTATE, the
 * layer manager's, BLOCKSPALETTE's). Modeless: nothing on the drawing closes
 * one, only its own Close, its trigger or its CLOSE command. Where and how
 * each shows (floating, docked) is the host's, kept on the device.
 */
export type PalettesUi = Readonly<Record<PaletteId, boolean>>

/**
 * An object type of the Properties palette's drop-down: an entity's, but an
 * array is a type of its own, its kind's, apart from the block references
 * (`Array (Rectangular)`, desktop properties/d06-2), and so is a MINSERT's
 * reference (`MInsert Block`, desktop minsert/d03).
 */
export type ObjectType =
  EntityType | `${ArrayKind}Array` | `${DimensionKind}Dimension` | "minsert"

/**
 * The type the Properties palette's drop-down files `entity` under: an array
 * by its kind, and a dimension by its kind, as AutoCAD's objects are of
 * different classes (`Rotated Dimension`, `Radial Dimension`, desktop d04).
 */
export function objectType(entity: Entity): ObjectType {
  if (entity.type === "insert" && entity.array)
    return `${entity.array.kind}Array`
  // `MInsert Block`, another class than a block reference (desktop
  // minsert/d03).
  if (entity.type === "insert" && entity.grid) return "minsert"
  if (entity.type === "dimension") return `${entity.kind}Dimension`
  return entity.type
}

/** One entry of the Properties palette's object type drop-down. */
export interface PropertiesFilterOption {
  /** The type it narrows the palette to; null is All. */
  readonly type: ObjectType | null
  /**
   * `All (6)`, `Line (5)`, `Array (Rectangular) (1)`; one object selected
   * alone, its type without the count, `Line`.
   */
  readonly label: string
}

/**
 * What the Properties palette shows and edits: the selection, narrowed to one
 * object type when its drop-down picks one ("modify the properties of a single
 * object type at a time"). Every value is the narrowed objects'; the ribbon's
 * drop-downs read the whole selection (`selectionLayerId` and its siblings).
 */
export interface PropertiesUi {
  /**
   * The drop-down's entry: the type picked, the only type when the selection
   * has one, or null for All.
   */
  readonly filter: ObjectType | null
  /**
   * All first when the selection mixes types, then each type, most objects
   * first; empty with nothing selected.
   */
  readonly filters: ReadonlyArray<PropertiesFilterOption>
  /** Geometric properties of the objects edited, or null with nothing selected. */
  readonly info: SelectionInfo | null
  /** As `selectionLayerId`, over the objects edited. */
  readonly layerId: LayerId | null
  readonly color: EntityColor | "ByLayer" | null
  readonly linetype: LinetypeId | "ByLayer" | null
  readonly lineweight: Lineweight | "ByLayer" | null
  /** The style shared by every edited text object, else null. */
  readonly textStyleId: TextStyleId | null
  /** The style shared by every edited dimension, else null. */
  readonly dimStyleId: DimStyleId | null
}

/**
 * What a selection edit applies to: the whole selection (the ribbon's
 * drop-downs) or the objects the Properties palette's type filter leaves.
 */
export type SelectionScope = "selection" | "properties"

/** A layer plus its live entity count, ready for the layer manager UI. */
export interface LayerInfo extends Layer {
  /** How many entities currently live on this layer. */
  readonly entityCount: number
}

/**
 * A style plus how many objects wear it, for the style managers. The count is
 * what lets the UI grey out a delete AutoCAD would refuse ("you cannot delete a
 * style that is current or in use").
 */
export interface TextStyleInfo extends TextStyle {
  readonly entityCount: number
}

export interface DimStyleInfo extends DimStyle {
  readonly entityCount: number
}

/** A block definition as the Blocks palette lists it. */
export interface BlockInfo {
  readonly id: BlockId
  readonly name: string
  /** How many references to it the drawing currently holds. */
  readonly referenceCount: number
}

/** One dynamic-input field, formatted for display by the UI. */
export interface DynamicInputFieldUi {
  readonly id: string
  readonly label: string
  readonly kind: DynamicFieldKind
  /** The text the user has typed (controlled by the UI). */
  readonly value: string
  /** Formatted live value shown as a placeholder when nothing is typed. */
  readonly placeholder: string
  /** Unit label shown after the field, e.g. `mm` or `°`. */
  readonly unitSuffix: string
  readonly active: boolean
}

/** Snapshot of the active dynamic-input session for the UI. */
export interface DynamicInputUi {
  /** Screen (CSS-pixel) position to anchor the floating input near. */
  readonly screen: Vec2
  /**
   * The dynamic prompt: the running command's question without its name,
   * `Specify first point:`; null when it names none. A line a command shows
   * above the question comes first, after it a `\n` (DIST's `Distance = …`).
   */
  readonly prompt: string | null
  readonly fields: ReadonlyArray<DynamicInputFieldUi>
  /**
   * How far below its place the box starts (CSS pixels): it clears the
   * tooltips the scene stacks under the cursor, a snap's name and Polar's
   * reading, which take AutoCAD's place there.
   */
  readonly clearance: number
}

/** Makes a property row typeable, the way AutoCAD's Properties palette is. */
export interface PropertyEdit {
  readonly property: EntityProperty
  /** Bare number to seed the input with (no unit). */
  readonly text: string
  /** Unit shown after the input, e.g. `mm` or `°`. */
  readonly unit: string
  /**
   * A value picked from a list (a polyline's Closed) rather than typed: each
   * choice's `value` is the text handed back, `text` the current one.
   */
  readonly choices?: ReadonlyArray<{
    readonly value: string
    readonly label: string
  }>
}

/** A single label/value line shown in the properties panel. */
export interface PropertyRow {
  /** Stable across languages, unlike the label: a React key. */
  readonly id: string
  readonly label: string
  readonly value: string
  /** Present when the value can be retyped to change the geometry. */
  readonly edit?: PropertyEdit
}

/** A titled group of related properties (e.g. "Geometry"). */
export interface PropertyGroup {
  readonly id: string
  readonly title: string
  readonly rows: ReadonlyArray<PropertyRow>
}

/**
 * Description of the current selection for the properties panel, modelled on
 * AutoCAD's Properties palette. `null` when nothing is selected.
 */
export interface SelectionInfo {
  /** Heading, e.g. "Line", "Circle" or "3 objects". */
  readonly title: string
  readonly count: number
  /** Rows of the palette's General section after its pickers (Thickness). */
  readonly general: ReadonlyArray<PropertyRow>
  readonly groups: ReadonlyArray<PropertyGroup>
}

/**
 * A keyword the running command offers, resolved into the command language:
 * AutoCAD's `[Close/Undo]`, one entry per word.
 */
export interface CommandOptionUi {
  /** The global keyword the tool receives, whatever was typed. */
  readonly id: string
  /** The word in the command language, its abbreviation in capitals. */
  readonly keyword: string
  readonly abbreviation: string
  /** What the chip and the prompt show, e.g. `Close` or `Erase: Yes`. */
  readonly label: string
}

/** Clean Screen: what it hides is the host's chrome, so the host hides it. */
export interface CleanScreenUi {
  /**
   * CLEANSCREENSTATE: the open palettes hidden. The ribbon it closes is
   * {@link RibbonUi.open}'s.
   */
  readonly active: boolean
  /**
   * The palettes opened while it is on, in the order they were: these show,
   * the others stay hidden until it is off.
   */
  readonly palettes: readonly PaletteId[]
}

/**
 * The ribbon, which the host draws: whether it shows, and what it shows that
 * the session keeps.
 */
export interface RibbonUi {
  /** RIBBONSTATE: shown (RIBBON), or closed (RIBBONCLOSE, Clean Screen). */
  readonly open: boolean
  /** The tab in front, by the host's id for it. */
  readonly tab: string
  /**
   * The member each drop-down shows and runs, by the host's ids for both; a
   * drop-down not listed shows its first. The session's, as AutoCAD keeps it
   * (Circle's list was Center, Radius again after a restart).
   */
  readonly members: Readonly<Record<string, string>>
  /**
   * The contextual tab the running command shows, or at `Command:` the
   * selection's, after the last tab, or null: AutoCAD's ribbon contextual tab
   * states, a command's tab while its variable says so (ARRAYCREATION), the
   * selection's while it holds what the rule asks. It takes the front as it opens; the tab
   * that was in front comes back as it closes, unless another was picked
   * meanwhile.
   */
  readonly contextual: ContextualTab | null
}

/** A ribbon contextual tab: which, and what its controls show. */
export interface ContextualTab {
  /**
   * Which tab: Array Creation for ARRAYRECT, ARRAYPOLAR or ARRAYPATH
   * (ARRAYCREATION 1, 2, 3); Hatch Creation for HATCH with the ribbon open
   * (HATCHCREATION 1); Text Editor while MTEXT's or TEXTEDIT's in-place
   * editor is open on a multiline text (AcTextEditorInProgress); Array at
   * `Command:` with one array selected (AcRectangularAssociativeArraySelected
   * and its polar and path twins); Hatch Editor at `Command:` with hatches
   * only selected (AcHatchSelected).
   */
  readonly id: ContextualTabId
  /** Each field's value as its prompt offers it, and whether it is greyed. */
  readonly fields: Readonly<
    Partial<Record<ContextualFieldId, ContextualFieldUi>>
  >
  /** Each toggle's state, lit while true. */
  readonly toggles: Readonly<Partial<Record<ContextualToggleId, boolean>>>
  /** A path array's Method (Divide or Measure); null on the others. */
  readonly method: "divide" | "measure" | null
  /**
   * Hatch Creation's pattern, the name in `HATCH_PATTERNS` HPNAME holds
   * (`SOLID` for a solid fill); null on the others.
   */
  readonly pattern: string | null
  /** Text Editor's style, the one the edited text wears; null on the others. */
  readonly textStyle: TextStyleId | null
  /** Text Editor's Justification, the edited text's; null on the others. */
  readonly attachment: MTextAttachment | null
}

/** The contextual tabs a command opens. */
export type ContextualTabId =
  | "arrayCreationRectangular"
  | "arrayCreationPolar"
  | "arrayCreationPath"
  | "hatchCreation"
  | "textEditor"
  | "arraySelectionRectangular"
  | "arraySelectionPolar"
  | "arraySelectionPath"
  | "hatchEditor"

/** A field of a contextual tab, by what it sets. */
export type ContextualFieldId =
  | "columns"
  | "columnSpacing"
  | "columnTotal"
  | "rows"
  | "rowSpacing"
  | "rowTotal"
  | "rowElevation"
  | "levels"
  | "levelSpacing"
  | "levelTotal"
  | "items"
  | "angleBetween"
  | "fillAngle"
  | "itemSpacing"
  | "hatchAngle"
  | "hatchScale"
  | "textHeight"

/** A toggle of a contextual tab. */
export type ContextualToggleId =
  | "associative"
  | "rotateItems"
  | "direction"
  | "alignItems"
  /** A path array's count worked out from the path (Measure's Fill entire path). */
  | "fillPath"

/** A field's value, written at the drawing's precision as its prompt's default is. */
export interface ContextualFieldUi {
  /** Empty where it varies. */
  readonly text: string
  readonly disabled: boolean
  /**
   * The objects it reads differ (Hatch Editor's hatches): AutoCAD's Angle
   * box reads `*VARIES*` then, its Scale box nothing.
   */
  readonly varies?: true
}

/**
 * What a contextual tab's control asks of the running command, as its prompt
 * would take it: a field's typed text, a toggle flipped, a path array's
 * Method, Hatch Creation's pattern (a name in `HATCH_PATTERNS`), its Type or
 * how its boundaries are given (Pick Points, Select), Text Editor's style or
 * Justification, or the tab's Close. On the selection's Array tab, the same
 * edits act on the array selected, as its Properties palette rows do; on
 * Hatch Editor a pattern, Type, Angle or Scale runs -HATCHEDIT on the hatches
 * selected, its prompts written, and Close is its CAncel.
 */
export type ContextualEdit =
  | { readonly field: ContextualFieldId; readonly text: string }
  | { readonly toggle: ContextualToggleId }
  | { readonly method: "divide" | "measure" }
  | { readonly pattern: string }
  | { readonly hatchType: "solid" | "pattern" }
  | { readonly boundary: "pick" | "select" }
  | { readonly textStyle: TextStyleId }
  | { readonly attachment: MTextAttachment }
  | { readonly close: true }

/** Snapshot of the command line (AutoCAD's `Command:` prompt) for the UI. */
export interface CommandLineUi {
  /** Whether the prompt is shown (AutoCAD's Ctrl+9). */
  readonly visible: boolean
  /** Whether the command history is expanded above the prompt (F2). */
  readonly historyOpen: boolean
  /**
   * The temporary prompt history: the last lines of the most recent command,
   * shown above the one-line prompt (CLIPROMPTLINES, 3).
   */
  readonly recent: ReadonlyArray<CommandLineEntry>
  /**
   * Text before the input: `Command:`, the running command's name and its
   * question, `LINE Specify next point or [Undo]:`, or its name alone when
   * it names no question, `PLINE [Close/Undo]:`.
   */
  readonly prompt: string
  /**
   * The same prompt in spans, the keyword list set apart, so a host can style
   * it without taking the text apart.
   */
  readonly promptSegments: ReadonlyArray<PromptSegment>
  /** The running command's name as the prompt shows it; null at rest. */
  readonly command: string | null
  /**
   * The question alone, as the history writes it once answered —
   * `Specify next point or [Undo]:` — in spans; null when there is none.
   */
  readonly question: ReadonlyArray<PromptSegment> | null
  /** The neutral prompt, `Command:`, which also heads each echoed command. */
  readonly idlePrompt: string
  /** What the user has typed so far, whether on the canvas or in the box. */
  readonly buffer: string
  /**
   * Whether Space types a space after what is typed rather than answering:
   * a prompt whose answer holds spaces (UCS's names). Elsewhere the command
   * line's Space is Enter.
   */
  readonly takesSpaces: boolean
  /** Scrollback: commands echoed, results and errors. */
  readonly lines: ReadonlyArray<CommandLineEntry>
  /**
   * The command window's Recent Commands: the commands run this session,
   * newest first, each once, by their names in the command language
   * (`CIRCLE`, `LINEA`); {@link CadEngine.runRecentCommand} runs one.
   */
  readonly recentCommands: ReadonlyArray<string>
  /** Autocomplete matches for the current buffer; empty when nothing typed. */
  readonly suggestions: ReadonlyArray<CommandSuggestion>
  /**
   * The command language's BCP 47 tag, for the `lang` of whatever shows the
   * prompts — English on an Arabic page, whose command language is global.
   */
  readonly lang: string
}

/** One of the overlapping objects offered by selection cycling. */
export interface SelectionCandidateUi {
  readonly id: EntityId
  /** Object type, as AutoCAD's Selection list box names them ("Line"). */
  readonly label: string
}

/**
 * AutoCAD's rollover tooltip (ROLLOVERTIPS 1): the object under the cursor at
 * `Command:`, its type and its Color, Layer and Linetype (desktop d20).
 */
export interface RolloverUi {
  readonly id: EntityId
  /** Where the cursor stood as it came over the object, in canvas pixels. */
  readonly at: Vec2
  /** The object's type, as the palette titles it ("Line"). */
  readonly title: string
  /** Its colour's name (ByLayer, Red, or the colour as stored). */
  readonly color: string
  /** The colour it shows, for the swatch. */
  readonly swatch: string
  readonly layer: string
  readonly linetype: string
}

/** Snapshot of selection cycling (AutoCAD's SELECTIONCYCLING) for the UI. */
export interface SelectionCyclingUi {
  readonly active: boolean
  /** Whether a click over a stack offers the Selection list box (value 2). */
  readonly showList: boolean
  /** Objects under the pick box, topmost first; the badge shows when > 1. */
  readonly candidates: ReadonlyArray<SelectionCandidateUi>
  /** The candidate a pick resolves to right now (Shift+Space walks these). */
  readonly currentId: EntityId | null
  /** Screen position of the open Selection list box, or null when closed. */
  readonly listAt: Vec2 | null
}

/**
 * AutoCAD's three shortcut menus of the drawing area (SHORTCUTMENU 11): Default
 * with no command and nothing selected, Edit with objects selected, Command
 * while a command offers options.
 */
export type ShortcutMenuMode = "default" | "edit" | "command"

/** A fixed entry of a shortcut menu; the host words it by this id. */
export type ShortcutMenuAction =
  | "repeat"
  | "cut"
  | "copy"
  | "copyBase"
  | "paste"
  | "undo"
  | "redo"
  | "pan"
  | "erase"
  | "move"
  | "copySelection"
  | "scale"
  | "rotate"
  | "deselectAll"
  | "properties"
  | "enter"
  | "cancel"

export type ShortcutMenuEntry =
  | { readonly kind: "action"; readonly action: ShortcutMenuAction }
  /** A keyword of the prompt, as its brackets show it. */
  | { readonly kind: "option"; readonly option: CommandOptionUi }
  | {
      readonly kind: "submenu"
      readonly submenu: "clipboard"
      readonly entries: ReadonlyArray<ShortcutMenuEntry>
    }
  /** Osnap Overrides: the object-snap menu Shift+right-click opens. */
  | { readonly kind: "snapOverrides" }
  /**
   * Dimension Style ▸ over a selection of dimensions: the table's styles, the
   * one they share marked (null when they differ).
   */
  | {
      readonly kind: "dimensionStyle"
      readonly styles: ReadonlyArray<{
        readonly id: DimStyleId
        readonly name: string
      }>
      readonly current: DimStyleId | null
    }

/** The shortcut menu a right-click opened on the drawing. */
export interface ShortcutMenuUi {
  readonly mode: ShortcutMenuMode
  /** Where it opened, in the canvas's pixels. */
  readonly at: Vec2
  /** Its entries in AutoCAD's order, in the groups a separator parts. */
  readonly groups: ReadonlyArray<ReadonlyArray<ShortcutMenuEntry>>
  /** The command Repeat runs, as the command line names it. */
  readonly repeat: string | null
}

/** Immutable snapshot of engine state consumed by the React UI. */
export interface EngineState {
  readonly activeToolId: string
  readonly tools: ReadonlyArray<{
    id: string
    label: string
    shortcut?: string
  }>
  readonly entityCount: number
  readonly selectionCount: number
  readonly scale: number
  /**
   * The view the viewport control names: the preset the camera looks along
   * (in the WCS, as -VIEW sets it), or `null` for a custom view.
   */
  readonly view: { readonly preset: ViewPreset | null }
  /** The ViewCube, already projected for the current camera and UCS. */
  readonly viewCube: ViewCubeUi
  /**
   * The ViewCube's UCS menu: the current UCS (the WCS, a saved one by name, or
   * neither — `*NO NAME*`) and the saved UCSs it can restore.
   */
  readonly ucsMenu: {
    readonly world: boolean
    readonly name: string | null
    readonly named: readonly string[]
  }
  /**
   * The cursor as the status bar reads it: in the current UCS, on the
   * elevation plane (AutoCAD's COORDS shows X, Y and Z).
   */
  readonly cursorUcs: Vec3 | null
  /**
   * `cursorUcs` as the status bar writes it, `1.5000, 2.0039, 0.0000`: each
   * value at LUPREC, a zero unsigned (Absolute, COORDS 1).
   */
  readonly coordinates: string | null
  readonly snap: { type: SnapType; point: Vec3 } | null
  readonly snapActive: boolean
  readonly snapEnabled: Readonly<Record<SnapType, boolean>>
  /**
   * The one-shot object-snap override forced for the next point (AutoCAD's
   * Shift+right-click), `"none"` to suppress snapping for it, or null when the
   * running snaps apply.
   */
  readonly snapOverride: SnapType | "none" | null
  /**
   * Screen position at which to pop the object-snap override menu, or null when
   * it is closed.
   */
  readonly snapOverrideMenu: Vec2 | null
  /** The shortcut menu a right-click opened, or null when it is closed. */
  readonly shortcutMenu: ShortcutMenuUi | null
  readonly orthoActive: boolean
  /** The dynamic UCS (AutoCAD's UCSDETECT / F6) on/off. */
  readonly dynamicUcsActive: boolean
  /** Polar tracking (AutoCAD's POLAR / F10) on/off. */
  readonly polarActive: boolean
  /** Polar tracking angle increment in degrees (e.g. 45). */
  readonly polarAngleStep: number
  readonly objectSnapTrackingActive: boolean
  readonly acquiredTrackingPoints: number
  /** Selection cycling: the badge, the candidate list and its settings. */
  readonly selectionCycling: SelectionCyclingUi
  /** The rollover tooltip, or null when the cursor is over no object at `Command:`. */
  readonly rollover: RolloverUi | null
  readonly gridVisible: boolean
  /** Snap mode (AutoCAD's SNAP / F9): the cursor is forced onto increments. */
  readonly snapModeActive: boolean
  /** Whether snap uses the rectangular lattice or polar distance increments. */
  readonly snapModeType: SnapModeType
  /** Snap lattice spacing in drawing units (AutoCAD's SNAPUNIT). */
  readonly snapSpacing: Vec2
  /** Polar snap distance increment (AutoCAD's POLARDIST). */
  readonly snapPolarDistance: number
  readonly dynamicInput: DynamicInputUi | null
  readonly documentUnit: LengthUnit
  readonly documentPrecision: number
  /** AUPREC: the decimal places angles are written with. */
  readonly documentAnglePrecision: number
  /** PDMODE: the figure points show. */
  readonly pointMode: number
  /** PDSIZE: their size, absolute above 0, else a percentage of the view. */
  readonly pointSize: number
  /** Global linetype scale (AutoCAD's LTSCALE). */
  readonly ltScale: number
  /** The current dimension style's overall scale (AutoCAD's DIMSCALE). */
  readonly dimScale: number
  /** Whether lineweights are drawn at real thickness (AutoCAD's LWDISPLAY). */
  readonly lwDisplay: boolean
  /** All layers with live entity counts, for the layer manager. */
  readonly layers: ReadonlyArray<LayerInfo>
  /** The layer new geometry is drawn on. */
  readonly currentLayerId: LayerId
  /** CECOLOR: the colour new objects take, a hex value or `"ByLayer"`. */
  readonly currentColor: EntityColor | "ByLayer"
  /**
   * The drawing's linetypes, sorted by name whatever the case, as AutoCAD's
   * Linetype Manager and -LINETYPE's `?` list them: what the linetype
   * drop-downs offer, each shown by its name (`linetypeDashes` draws its
   * sample).
   */
  readonly linetypes: readonly Linetype[]
  /** CELTYPE: the linetype new objects take, a linetype's name or `"ByLayer"`. */
  readonly currentLinetype: LinetypeId | "ByLayer"
  /** CELWEIGHT: the lineweight new objects take, in millimetres, or `"ByLayer"`. */
  readonly currentLineweight: Lineweight | "ByLayer"
  readonly canUndo: boolean
  readonly canRedo: boolean
  /**
   * The steps an undo takes back, the next first, as the Quick Access
   * Toolbar's Undo ▾ lists them: `Line`, `Group of commands`, `- Mark -`
   * (es `Linea`); the n-th is what `undoSteps(n)` takes back to.
   */
  readonly undoSteps: readonly string[]
  /** The steps a redo does again, the next first, as Redo ▾ lists them. */
  readonly redoSteps: readonly string[]
  /** Transparent auto-save lifecycle, drives the save button's spinner. */
  readonly saveState: SaveState
  /** Epoch millis of the last successful auto-save, or null if never saved. */
  readonly lastSavedAt: number | null
  /**
   * DWGNAME, as AutoCAD's title shows it: the file opened (`plan.dxf`) or
   * the one QSAVE, SAVEAS or DXFOUT last wrote the whole drawing to, its name
   * alone; a drawing with neither is a new one, named as AutoCAD names
   * each new drawing of a session (`Drawing1.dwg`, then `Drawing2.dwg`
   * after NEW; es `Dibujo1.dwg`).
   */
  readonly drawingName: string
  /** DWGTITLED: whether {@link drawingName} is a file's, not a new drawing's. */
  readonly drawingTitled: boolean
  /** The Properties palette: its type filter and what it edits. */
  readonly properties: PropertiesUi
  /**
   * The layer shared by every selected entity, or null when the selection is
   * empty or spans multiple layers. Drives the ribbon's layer drop-down.
   */
  readonly selectionLayerId: LayerId | null
  /**
   * The colour shared by every selected entity for the properties picker:
   * `"ByLayer"` when they all inherit their layer, a hex value when they share
   * one override, or null when the selection is empty or mixed.
   */
  readonly selectionColor: EntityColor | "ByLayer" | null
  /**
   * The linetype shared by every selected entity for the properties picker:
   * `"ByLayer"` when they all inherit their layer, a concrete id when they share
   * one override, or null when the selection is empty or mixed.
   */
  readonly selectionLinetype: LinetypeId | "ByLayer" | null
  /**
   * The lineweight shared by every selected entity, as
   * {@link selectionLinetype}: `"ByLayer"`, a millimetre value, or null.
   */
  readonly selectionLineweight: Lineweight | "ByLayer" | null
  /** Every text style with the number of objects using it (the STYLE table). */
  readonly textStyles: ReadonlyArray<TextStyleInfo>
  /** The style new text is created with. */
  readonly currentTextStyleId: TextStyleId
  /**
   * What the ribbon's Text Style list shows: the style the selected text
   * objects share, null when they differ, or the current one when no text
   * object is selected (`applyTextStyleControl`).
   */
  readonly textStyleControl: TextStyleId | null
  /** Every dimension style with its usage count (the DIMSTYLE table). */
  readonly dimStyles: ReadonlyArray<DimStyleInfo>
  /** The style new dimensions are created with. */
  readonly currentDimStyleId: DimStyleId
  /** The Dimension Style list's, as {@link textStyleControl}, over dimensions and leaders. */
  readonly dimStyleControl: DimStyleId | null
  /**
   * The style dialog showing, while STYLE or DIMSTYLE runs, or null. The
   * host draws it; closing it ends the command.
   */
  readonly styleDialog: StyleDialog | null
  /** Every block defined in the drawing (the Blocks palette's Current tab). */
  readonly blocks: ReadonlyArray<BlockInfo>
  /**
   * The Blocks palette's Options: what inserting from it asks and what it
   * takes from the fields (`setBlockInsertCheck`, `setBlockInsertValue`).
   */
  readonly blockInsert: BlockInsertUi
  /** How the Blocks palette shows the blocks (`setBlocksView`). */
  readonly blocksView: BlocksView
  /** Which palettes are open. */
  readonly palettes: PalettesUi
  /** Whether the Drawing Units dialog (UNITS) is showing. */
  readonly unitsDialog: boolean
  /** Whether the Point Style dialog (PTYPE) is showing. */
  readonly pointStyleDialog: boolean
  /**
   * The Save Drawing As dialog of SAVEAS, SAVE and DXFOUT, with what it
   * opens on, or null while it is not showing. The host draws it and answers
   * with `saveAs` or closes it with `setSaveAsDialog(false)`.
   */
  readonly saveAsDialog: SaveAsDialog | null
  /**
   * LOFT's Loft Settings dialog while it shows, or null. Its OK lofts with
   * what it holds and ends LOFT; its Cancel goes back to LOFT's options.
   */
  readonly loftSettingsDialog: LoftSettingsDialog | null
  /**
   * The task dialog `Properties - Locked objects`, with how many objects on a
   * locked layer an edit left out of the selection, or null while it is not
   * showing (desktop properties/d03-6).
   */
  readonly lockedObjectsDialog: { readonly removed: number } | null
  /**
   * The task dialog `Multiline Text - Unsaved Changes`: Escape in MTEXT's
   * editor, or TEXTEDIT's on an MTEXT, found changes (desktop text/d05-5).
   * Answered with `answerUnsavedText`.
   */
  readonly unsavedTextDialog: boolean
  /**
   * The task dialog `Multiline Text - Text Style Change`: a style picked in
   * Text Editor's gallery while the editor holds text (desktop, 2026-11-26).
   * Answered with `answerTextStyleChange`.
   */
  readonly textStyleChangeDialog: boolean
  /** Clean Screen (CLEANSCREENON / CLEANSCREENOFF, Ctrl+0). */
  readonly cleanScreen: CleanScreenUi
  /** The ribbon (RIBBON, RIBBONCLOSE, Clean Screen). */
  readonly ribbon: RibbonUi
  /** The view's visual style (VSCURRENT): the ribbon's Visual Styles gallery shows it. */
  readonly visualStyle: VisualStyle
  /** ATTMODE: what the Attribute Display drop-down shows. */
  readonly attributeDisplay: AttributeDisplay
  /** Whether UCSICON is on: the ribbon's UCS Icon toggle is lit while it is. */
  readonly ucsIconOn: boolean
  /**
   * Command options (keywords) the active tool currently offers — AutoCAD's
   * `[Close/Undo]` prompt. The UI renders these as hint chips near the dynamic
   * input; empty when the tool exposes none.
   */
  readonly commandOptions: ReadonlyArray<CommandOptionUi>
  /**
   * The dynamic prompt's option list, opened by the Down arrow: null while
   * shut. `marked` is the option Enter picks (AutoCAD's dot), the id of one of
   * `commandOptions`, or null before a second Down marks the first.
   */
  readonly commandOptionList: { readonly marked: string | null } | null
  /** The command prompt: what is typed, what it suggests and what it logged. */
  readonly commandLine: CommandLineUi
  /**
   * The engine's vocabulary for a host's menus and pickers — object snaps,
   * colours, ByLayer, linetypes — in the interface language. The same object
   * until the language changes.
   */
  readonly names: EngineNames
}

/**
 * Builds the layer manager view-model: every layer paired with the number of
 * entities living on it, sorted by name as AutoCAD's Layer Properties
 * Manager and Layers drop-down list them (`compareLayerNames`).
 */
export function buildLayerInfos(
  layers: ReadonlyArray<Layer>,
  entities: ReadonlyArray<Entity>
): LayerInfo[] {
  const counts = new Map<LayerId, number>()
  for (const entity of entities) {
    counts.set(entity.layerId, (counts.get(entity.layerId) ?? 0) + 1)
  }
  return [...layers].sort(compareLayerNames).map((layer) => ({
    ...layer,
    entityCount: counts.get(layer.id) ?? 0,
  }))
}

/** Counts how many objects of `type` wear each style id. */
function styleCounts(
  entities: ReadonlyArray<Entity>,
  type: "text" | "dimension"
): Map<string, number> {
  const counts = new Map<string, number>()
  for (const entity of entities) {
    if (!hasStyleOf(entity, type)) continue
    counts.set(entity.styleId, (counts.get(entity.styleId) ?? 0) + 1)
  }
  return counts
}

/** Whether `entity` takes a style from the table `type` names. */
export function hasStyleOf(
  entity: Entity,
  type: "text" | "dimension"
): entity is
  | TextEntity
  | MTextEntity
  | AttributeDefinitionEntity
  | DimensionEntity
  | LeaderEntity {
  return type === "text"
    ? entity.type === "text" ||
        entity.type === "mtext" ||
        entity.type === "attdef"
    : entity.type === "dimension" || entity.type === "leader"
}

export function buildTextStyleInfos(
  styles: ReadonlyArray<TextStyle>,
  entities: ReadonlyArray<Entity>
): TextStyleInfo[] {
  const counts = styleCounts(entities, "text")
  return styles.map((style) => ({
    ...style,
    entityCount: counts.get(style.id) ?? 0,
  }))
}

export function buildDimStyleInfos(
  styles: ReadonlyArray<DimStyle>,
  entities: ReadonlyArray<Entity>
): DimStyleInfo[] {
  const counts = styleCounts(entities, "dimension")
  return styles.map((style) => ({
    ...style,
    entityCount: counts.get(style.id) ?? 0,
  }))
}

/** The block catalogue, each entry with how many references the drawing holds. */
export function buildBlockInfos(
  blocks: ReadonlyArray<BlockDefinition>,
  entities: ReadonlyArray<Entity>
): BlockInfo[] {
  const counts = new Map<BlockId, number>()
  for (const entity of entities) {
    if (entity.type !== "insert") continue
    counts.set(entity.blockId, (counts.get(entity.blockId) ?? 0) + 1)
  }
  // No xref, as -INSERT's `?` lists none and INSERT refuses one (probes
  // xref/p09, p15); the desktop's palette unverified.
  return blocks
    .filter((block) => !isAnonymousBlock(block.name) && !block.xref)
    .map((block) => ({
      id: block.id,
      name: block.name,
      referenceCount: counts.get(block.id) ?? 0,
    }))
}

/**
 * The style shared by every selected object of `type`, or null when the
 * selection holds none of them or spans several styles — the same "or null when
 * mixed" rule the layer and colour pickers use.
 */
export function commonStyleId(
  entities: ReadonlyArray<Entity>,
  type: "text" | "dimension"
): string | null {
  let shared: string | null = null
  for (const entity of entities) {
    if (!hasStyleOf(entity, type)) continue
    if (shared === null) shared = entity.styleId
    else if (shared !== entity.styleId) return null
  }
  return shared
}

/**
 * What the ribbon's style list of `type` shows: the style the selected
 * objects of that type share (null when they differ), or `current` when the
 * selection holds none of them.
 */
export function styleControlId(
  entities: ReadonlyArray<Entity>,
  type: "text" | "dimension",
  current: string
): string | null {
  return entities.some((entity) => hasStyleOf(entity, type))
    ? commonStyleId(entities, type)
    : current
}

/** The palette's Gradient name of each gradient (ax26res 329). */
const GRADIENT_VALUES = {
  LINEAR: "gradientLinear",
  CYLINDER: "gradientCylinder",
  INVCYLINDER: "gradientInvCylinder",
  SPHERICAL: "gradientSpherical",
  HEMISPHERICAL: "gradientHemispherical",
  CURVED: "gradientCurved",
  INVSPHERICAL: "gradientInvSpherical",
  INVHEMISPHERICAL: "gradientInvHemispherical",
  INVCURVED: "gradientInvCurved",
} as const satisfies Record<HatchGradientName, string>

/** The rollover tooltip of `entity`, worded in the interface language. */
export function buildRolloverUi(
  entity: Entity,
  at: Vec2,
  layers: ReadonlyArray<Layer>,
  text: EngineText
): RolloverUi {
  const names = text.names()
  const layer = layers.find((candidate) => candidate.id === entity.layerId)
  return {
    id: entity.id,
    at,
    title: text.entityName(entity),
    // WHY the palette's words: the tooltip's for a numbered or true colour
    // is unverified (desktop colors/d01 saw the palette's).
    color: colorLabel(entity.color ?? COLOR_BYLAYER, names, "palette"),
    swatch: colorRgb(entity.color ?? layer?.color ?? DEFAULT_LAYER_COLOR),
    layer: layer?.name ?? "",
    linetype: entity.linetype ?? names.byLayer,
  }
}

/**
 * Names the objects under the pick box for the Selection list box, the way
 * AutoCAD lists them: by object type, in pick order (topmost first).
 */
export function buildSelectionCandidates(
  entities: ReadonlyArray<Entity>,
  text: EngineText
): SelectionCandidateUi[] {
  return entities.map((entity) => ({
    id: entity.id,
    label: text.entityName(entity),
  }))
}

/**
 * Presentation helpers: format the current dynamic-input session for the UI
 * (applying document units/precision). Kept apart from the runtime so
 * formatting policy never leaks into interaction logic.
 */
export function buildDynamicInputUi(
  controller: DynamicInputController,
  settings: DocumentSettings,
  text: EngineText,
  prompt: string | null = null,
  clearance = 0
): DynamicInputUi | null {
  const session = controller.getSession()
  const screen = controller.getScreen()
  if (!session || !screen) return null

  const fields = session.fields.map((field) => {
    const live = controller.getLive(field.id)
    const liveText = controller.getLiveText(field.id)
    return {
      id: field.id,
      label:
        field.label ??
        (field.prompt === undefined ? "" : text.prompt(field.prompt)),
      kind: field.kind,
      value: controller.getText(field.id),
      placeholder:
        liveText ??
        (live !== null ? formatFieldValue(field.kind, live, settings) : ""),
      unitSuffix:
        liveText !== null && controller.getText(field.id) === ""
          ? ""
          : fieldUnitSuffix(field.kind, settings),
      active: controller.getActiveFieldId() === field.id,
    }
  })

  // Coordinate mode — one unified box, consistent everywhere. The pre-start
  // point field is always a coordinate; while drawing, the Length/Angle display
  // collapses to a single "X,Y" box the moment the user types a coordinate
  // (comma / < / @ / #), exactly like AutoCAD's dimension-to-coordinate switch.
  // Showing the same single coordinate box for the first point and for the next
  // ones keeps the experience predictable: what you see before you start is what
  // you see while you draw.
  //
  // A free-text field is exempt: a comma is ordinary content there, not the
  // separator of a point.
  const typeable = fields.filter((f) => !isContentField(f.kind))
  const coordinate =
    typeable.find((f) => isCoordinateExpression(f.value)) ??
    typeable.find((f) => f.kind === "coordinate")
  if (coordinate) {
    return {
      screen,
      prompt,
      clearance,
      fields: [
        {
          ...coordinate,
          // The box says what it currently accepts: a cartesian point (`X,Y`)
          // or a polar one (`Dist<Ang`).
          label: text.coordinateLabel(coordinate.value.includes("<")),
          unitSuffix: "",
          // The "X,Y" / "Dist<Ang" label is the affordance; a placeholder
          // repeating it would only add visual noise.
          placeholder: "",
          active: true,
        },
      ],
    }
  }

  return { screen, prompt, clearance, fields }
}

function formatFieldValue(
  kind: DynamicFieldKind,
  value: number,
  settings: DocumentSettings
): string {
  switch (kind) {
    case "angle":
      return formatAngle(value, settings)
    case "distance":
    case "length":
      return formatLength(value, settings)
    case "number":
    case "coordinate":
    case "text":
    case "word":
    case "paragraphs":
      return String(value)
  }
}

function fieldUnitSuffix(
  kind: DynamicFieldKind,
  settings: DocumentSettings
): string {
  switch (kind) {
    case "angle":
      return "°"
    case "distance":
    case "length":
      return unitSuffix(settings.unit)
    case "number":
    case "coordinate":
    case "text":
    case "word":
    case "paragraphs":
      return ""
  }
}

/**
 * Builds the properties-panel description of the current selection, applying
 * the document's unit/precision so the UI stays a dumb renderer. Returns `null`
 * when nothing is selected. A single entity shows its full geometry; multiple
 * entities show a summary count broken down by type.
 */
export function buildSelectionInfo(
  entities: ReadonlyArray<Entity>,
  settings: DocumentSettings,
  text: EngineText,
  vertex = 0,
  blocks?: BlockLookup,
  dimStyles?: (id: DimStyleId) => DimStyle | undefined
): SelectionInfo | null {
  if (entities.length === 0) return null
  if (entities.length === 1) {
    return {
      ...singleEntityInfo(
        entities[0],
        settings,
        text,
        vertex,
        blocks,
        dimStyles
      ),
      general: generalRows(entities[0], settings, text),
    }
  }
  return multiEntityInfo(entities, text)
}

type RowId = Parameters<EngineText["propertyRow"]>[0]
type GroupId = Parameters<EngineText["propertyGroup"]>[0]

/**
 * The rows of the palette's General section that are no picker: Linetype
 * scale, which AutoCAD lists after Linetype (acopmRes 139), and Thickness,
 * last, for the types that have one.
 */
function generalRows(
  entity: Entity,
  settings: DocumentSettings,
  text: EngineText
): PropertyRow[] {
  const scale = formatLength(entityLinetypeScale(entity), settings)
  const rows: PropertyRow[] = [
    {
      id: "linetypeScale",
      label: text.propertyRow("linetypeScale"),
      value: scale,
      edit: { property: "linetypeScale", text: scale, unit: "" },
    },
  ]
  if (!hasThickness(entity)) return rows
  const thickness = formatLength(entityThickness(entity), settings)
  const unit = unitSuffix(settings.unit)
  return [
    ...rows,
    {
      id: "thickness",
      label: text.propertyRow("thickness"),
      value: `${thickness} ${unit}`,
      edit: { property: "thickness", text: thickness, unit },
    },
  ]
}

function singleEntityInfo(
  entity: Entity,
  settings: DocumentSettings,
  text: EngineText,
  vertex: number,
  blocks?: BlockLookup,
  dimStyles?: (id: DimStyleId) => DimStyle | undefined
): Omit<SelectionInfo, "general"> {
  const length = (value: number) =>
    `${formatLength(value, settings)} ${unitSuffix(settings.unit)}`
  const area = (value: number) =>
    `${formatLength(value, settings)} ${unitSuffix(settings.unit)}²`
  const coord = (value: number) => formatLength(value, settings)
  const degrees = (value: number) => `${formatAngle(value, settings)}°`
  // Coordinates read in the current UCS, as AutoCAD's palette shows them:
  // where the point is in space, whatever plane its object lies in.
  const at = (point: Vec2) =>
    worldPointToUcs(settings.ucs, entityPointToWorld(entity, point))

  const group = (id: GroupId, rows: PropertyRow[]): PropertyGroup => ({
    id,
    title: text.propertyGroup(id),
    rows,
  })
  const row = (id: RowId, value: string): PropertyRow => ({
    id,
    label: text.propertyRow(id),
    value,
  })
  const lengthRow = (
    id: RowId,
    property: EntityProperty,
    value: number
  ): PropertyRow => ({
    ...row(id, length(value)),
    edit: {
      property,
      text: formatLength(value, settings),
      unit: unitSuffix(settings.unit),
    },
  })
  const coordRow = (
    id: RowId,
    property: EntityProperty,
    value: number
  ): PropertyRow => ({
    ...row(id, coord(value)),
    edit: { property, text: formatLength(value, settings), unit: "" },
  })
  const angleRow = (
    id: RowId,
    property: EntityProperty,
    value: number
  ): PropertyRow => ({
    ...row(id, degrees(value)),
    edit: { property, text: formatAngle(value, settings), unit: "°" },
  })
  const title = (type: EntityType) => text.entity(type, 1)
  // An elevation along a normal of the object's own is its OCS one (DXF 38);
  // so is a level object's when the UCS is tilted, its plane then being no
  // height above the UCS's. Otherwise it is read above the UCS's XY plane.
  const planeRow = (id: RowId, property: EntityProperty) =>
    coordRow(
      id,
      property,
      planeAxes(entity) || !isUpright(settings.ucs)
        ? entityElevation(entity)
        : entityElevation(entity) - settings.ucs.origin.z
    )
  const planeRowAt = (property: EntityProperty, point: Vec2) =>
    coordRow("z", property, at(point).z)
  const normalRows = (): PropertyRow[] => {
    const normal = entityNormal(entity)
    return [
      row("normalX", coord(normal.x)),
      row("normalY", coord(normal.y)),
      row("normalZ", coord(normal.z)),
    ]
  }

  const countRow = (
    id: RowId,
    property: EntityProperty,
    value: number
  ): PropertyRow => ({
    ...row(id, String(value)),
    edit: { property, text: String(value), unit: "" },
  })
  const choiceRow = (
    id: RowId,
    property: EntityProperty,
    on: boolean,
    labels: readonly [off: string, on: string]
  ): PropertyRow => ({
    ...row(id, labels[on ? 1 : 0]),
    edit: {
      property,
      text: on ? "1" : "0",
      unit: "",
      choices: [
        { value: "0", label: labels[0] },
        { value: "1", label: labels[1] },
      ],
    },
  })
  const noYes = [text.propertyValue("no"), text.propertyValue("yes")] as const
  // An array's rows, as AutoCAD's palette shows them (desktop arrays/d13,
  // d07): no Block group; its base point read-only, moved alone by the
  // Base point option, which is not built (ARRAYS-D75); the rows of options
  // not built (a ring's or a path's Rows and Levels, Start offset, Fill
  // entire path) left out. Lengths in the drawing's units, the reference's scale in.
  const arrayGroups = (
    insert: InsertEntity,
    array: ArrayParameters
  ): PropertyGroup[] => {
    const place = arrayPlacement(insert, blocks?.(insert.blockId))
    const scaled = (value: number) => placedLength(place, value)
    const base = at(
      array.kind === "polar"
        ? placeArrayPoint(place, array.basePoint)
        : insert.position
    )
    const geometry: PropertyRow[] = [
      row("baseX", coord(base.x)),
      row("baseY", coord(base.y)),
      row("baseZ", coord(base.z)),
    ]
    switch (array.kind) {
      case "rectangular":
        return [
          group("geometry", geometry),
          group("misc", [
            countRow("columns", "arrayColumns", array.columns),
            lengthRow(
              "columnSpacing",
              "arrayColumnSpacing",
              scaled(array.colSpacing)
            ),
            countRow("rows", "arrayRows", array.rows),
            lengthRow(
              "rowSpacing",
              "arrayRowSpacing",
              scaled(array.rowSpacing)
            ),
            lengthRow(
              "rowElevationIncrement",
              "arrayRowElevation",
              scaled(array.rowElevation)
            ),
            countRow("levels", "arrayLevels", array.levels),
            lengthRow(
              "levelSpacing",
              "arrayLevelSpacing",
              scaled(array.levelSpacing)
            ),
            // The angle between the columns and the rows, 90 while the grid
            // has no Axis Angle grip to skew it (ARRAYS-D75).
            row("includedAxisAngle", degrees(90)),
          ]),
        ]
      case "polar": {
        const center = at(placeArrayPoint(place, array.center))
        return [
          group("geometry", [
            ...geometry,
            row("centerX", coord(center.x)),
            row("centerY", coord(center.y)),
            row("centerZ", coord(center.z)),
            lengthRow(
              "radius",
              "radius",
              scaled(V.distance(array.basePoint, array.center))
            ),
          ]),
          group("misc", [
            choiceRow(
              "direction",
              "arrayClockwise",
              array.clockwise !== insertReflects(insert),
              [
                text.propertyValue("counterClockwise"),
                text.propertyValue("clockwise"),
              ]
            ),
            countRow("items", "arrayItems", array.items),
            angleRow(
              "angleBetweenItems",
              "arrayAngleBetween",
              polarAngleBetween(array)
            ),
            angleRow("fillAngle", "arrayFillAngle", array.fill),
            choiceRow("rotateItems", "arrayRotateItems", array.rotate, noYes),
          ]),
        ]
      }
      case "path": {
        const measure = array.method === "measure"
        const spacing = scaled(pathArraySpacing(array))
        return [
          group("geometry", [
            ...geometry,
            row("pathLength", length(scaled(array.path.length))),
          ]),
          group("misc", [
            choiceRow("method", "arrayMethod", measure, [
              text.propertyValue("divide"),
              text.propertyValue("measure"),
            ]),
            countRow("items", "arrayItems", pathArrayCount(array)),
            // Divide's spacing is its even share of the path, derived
            // (**unverified** whether AutoCAD's palette takes it there).
            measure
              ? lengthRow("itemSpacing", "arrayItemSpacing", spacing)
              : row("itemSpacing", length(spacing)),
            choiceRow("alignItems", "arrayAlignItems", array.align, noYes),
          ]),
        ]
      }
    }
  }

  switch (entity.type) {
    case "line": {
      // Its ends by their own heights: a vertical line's plan cannot tell them apart.
      const start: Vec3 = { ...entity.start, z: lineStartZ(entity) }
      const end: Vec3 = { ...entity.end, z: lineEndZ(entity) }
      const from = worldPointToUcs(settings.ucs, start)
      const to = worldPointToUcs(settings.ucs, end)
      const delta = worldDirectionToUcs(settings.ucs, sub3(end, start))
      return {
        title: title("line"),
        count: 1,
        groups: [
          // AutoCAD's one Geometry group, in its order; the deltas, Length and
          // Angle are read-only, greyed there (desktop line/d16).
          group("geometry", [
            coordRow("startX", "startX", from.x),
            coordRow("startY", "startY", from.y),
            coordRow("startZ", "startZ", from.z),
            coordRow("endX", "endX", to.x),
            coordRow("endY", "endY", to.y),
            coordRow("endZ", "endZ", to.z),
            row("deltaX", length(delta.x)),
            row("deltaY", length(delta.y)),
            row("deltaZ", length(delta.z)),
            row("length", length(lineLength3d(entity))),
            row("angle", degrees(lineAngleDegrees(entity))),
          ]),
        ],
      }
    }
    case "circle": {
      const surface = circleArea(entity)
      return {
        title: title("circle"),
        count: 1,
        groups: [
          // AutoCAD's one Geometry group, in its order; Circumference and
          // Area set the radius, only the normal is greyed (desktop circle/d10).
          group("geometry", [
            coordRow("centerX", "centerX", at(entity.center).x),
            coordRow("centerY", "centerY", at(entity.center).y),
            coordRow("centerZ", "centerZ", at(entity.center).z),
            lengthRow("radius", "radius", entity.radius),
            lengthRow("diameter", "diameter", entity.radius * 2),
            lengthRow(
              "circumference",
              "circumference",
              circleCircumference(entity)
            ),
            {
              ...row("area", area(surface)),
              edit: {
                property: "area",
                text: formatLength(surface, settings),
                unit: `${unitSuffix(settings.unit)}²`,
              },
            },
            ...normalRows(),
          ]),
        ],
      }
    }
    case "arc": {
      const deg = (radians: number) =>
        normalizeDegrees((radians * 180) / Math.PI)
      const sweep = arcSweepAngle(entity)
      const start = at(arcStartPoint(entity))
      const end = at(arcEndPoint(entity))
      // The segment its chord closes: the sector less the triangle.
      const surface = (entity.radius ** 2 / 2) * (sweep - Math.sin(sweep))
      return {
        title: title("arc"),
        count: 1,
        groups: [
          // AutoCAD's one Geometry group, in its order; the ends, Total
          // angle, Arc length, Area and the normal greyed (desktop arc/d09).
          group("geometry", [
            row("startX", coord(start.x)),
            row("startY", coord(start.y)),
            row("startZ", coord(start.z)),
            coordRow("centerX", "centerX", at(entity.center).x),
            coordRow("centerY", "centerY", at(entity.center).y),
            coordRow("centerZ", "centerZ", at(entity.center).z),
            row("endX", coord(end.x)),
            row("endY", coord(end.y)),
            row("endZ", coord(end.z)),
            lengthRow("radius", "radius", entity.radius),
            angleRow("startAngle", "startAngle", deg(entity.startAngle)),
            angleRow("endAngle", "endAngle", deg(entity.endAngle)),
            row("totalAngle", degrees((sweep * 180) / Math.PI)),
            row("arcLength", length(arcLength(entity))),
            row("area", area(surface)),
            ...normalRows(),
          ]),
        ],
      }
    }
    case "ellipse": {
      const { start, sweep } = ellipseSweepParams(entity)
      const full = isFullEllipse(entity)
      const from = at(ellipseStartPoint(entity))
      const to = at(ellipseEndPoint(entity))
      // The axes as directions in the UCS, from the centre to their ends.
      const vector = (axis: Vec2) =>
        worldDirectionToUcs(
          settings.ucs,
          sub3(
            entityPointToWorld(entity, V.add(entity.center, axis)),
            entityPointToWorld(entity, entity.center)
          )
        )
      const major = vector(entity.majorAxis)
      const minor = vector(ellipseMinorAxis(entity))
      // Measured from the major axis, the frame the stored parameters live in.
      const axisAngle = (param: number) =>
        normalizeDegrees(
          (ellipseAngleFromParam(entity.ratio, param) * 180) / Math.PI
        )
      const surface = objectArea(entity)?.area ?? 0
      return {
        title: full ? title("ellipse") : text.propertyTitle("ellipticalArc"),
        count: 1,
        groups: [
          // AutoCAD's one Geometry group, for an ellipse and an arc alike, in
          // its order; the ends, the axis vectors and Area greyed (desktop
          // ellipse/d08). A whole ellipse's angles are read-only here: what
          // retyping one does there is unprobed.
          group("geometry", [
            row("startX", coord(from.x)),
            row("startY", coord(from.y)),
            row("startZ", coord(from.z)),
            coordRow("centerX", "centerX", at(entity.center).x),
            coordRow("centerY", "centerY", at(entity.center).y),
            coordRow("centerZ", "centerZ", at(entity.center).z),
            row("endX", coord(to.x)),
            row("endY", coord(to.y)),
            row("endZ", coord(to.z)),
            lengthRow("majorRadius", "majorRadius", ellipseSemiMajor(entity)),
            lengthRow("minorRadius", "minorRadius", ellipseSemiMinor(entity)),
            coordRow("radiusRatio", "radiusRatio", entity.ratio),
            ...(full
              ? [row("startAngle", degrees(0)), row("endAngle", degrees(360))]
              : [
                  angleRow("startAngle", "startAngle", axisAngle(start)),
                  angleRow("endAngle", "endAngle", axisAngle(start + sweep)),
                ]),
            row("majorAxisVectorX", coord(major.x + 0)),
            row("majorAxisVectorY", coord(major.y + 0)),
            row("majorAxisVectorZ", coord(major.z + 0)),
            row("minorAxisVectorX", coord(minor.x + 0)),
            row("minorAxisVectorY", coord(minor.y + 0)),
            row("minorAxisVectorZ", coord(minor.z + 0)),
            row("area", area(surface)),
          ]),
        ],
      }
    }
    case "polyline": {
      // AutoCAD's rows and groups (desktop pline/d08): the current vertex, its
      // point and the segment it starts; Area and Length read-only, greyed
      // there; Closed a Yes / No choice under Misc.
      const current = Math.min(vertex, entity.vertices.length - 1)
      const segments = polylineSegments(entity).length
      const [start, end] = polylineWidth(entity, current)
      const constant = polylineConstantWidth(entity)
      const yesNo = (closed: boolean) =>
        text.propertyValue(closed ? "yes" : "no")
      return {
        title: title("polyline"),
        count: 1,
        groups: [
          group("geometry", [
            {
              ...row("vertex", String(current + 1)),
              label: text.propertyRow("currentVertex"),
              edit: { property: "vertex", text: String(current + 1), unit: "" },
            },
            coordRow("vertexX", "vertexX", at(entity.vertices[current]).x),
            coordRow("vertexY", "vertexY", at(entity.vertices[current]).y),
            ...(current < segments
              ? [
                  lengthRow("startSegmentWidth", "startSegmentWidth", start),
                  lengthRow("endSegmentWidth", "endSegmentWidth", end),
                ]
              : []),
            // WHY blank where the widths vary: one value would be a lie
            // (**unverified** what AutoCAD's palette shows there).
            constant === null
              ? {
                  ...row("globalWidth", ""),
                  edit: {
                    property: "globalWidth",
                    text: "",
                    unit: unitSuffix(settings.unit),
                  },
                }
              : lengthRow("globalWidth", "globalWidth", constant),
            planeRow("elevation", "elevation"),
            // An open one's too, as if closed (d08: 104.8748 for an open one).
            row("area", area(polylineArea(entity))),
            row("length", length(polylineLength(entity))),
          ]),
          group("misc", [
            {
              ...row("closed", yesNo(entity.closed)),
              edit: {
                property: "closed",
                text: entity.closed ? "1" : "0",
                unit: "",
                choices: [
                  { value: "1", label: yesNo(true) },
                  { value: "0", label: yesNo(false) },
                ],
              },
            },
          ]),
        ],
      }
    }
    case "polyline3d": {
      // AutoCAD's rows (desktop 3dpoly/d02): the current vertex and its point,
      // Length in space read-only; Fit/Smooth (read-only None here: its
      // Quadratic and Cubic are not in the catalogs yet, 3dpoly's entry) and
      // Closed under Misc.
      const current = Math.min(vertex, entity.vertices.length - 1)
      const point = worldPointToUcs(settings.ucs, entity.vertices[current])
      const yesNo = (closed: boolean) =>
        text.propertyValue(closed ? "yes" : "no")
      return {
        title: title("polyline3d"),
        count: 1,
        groups: [
          group("geometry", [
            {
              ...row("vertex", String(current + 1)),
              label: text.propertyRow("currentVertex"),
              edit: { property: "vertex", text: String(current + 1), unit: "" },
            },
            coordRow("vertexX", "vertexX", point.x),
            coordRow("vertexY", "vertexY", point.y),
            coordRow("vertexZ", "vertexZ", point.z),
            row("length", length(polyline3dLength(entity))),
          ]),
          group("misc", [
            row("fitSmooth", text.propertyValue("fitNone")),
            {
              ...row("closed", yesNo(entity.closed)),
              edit: {
                property: "closed",
                text: entity.closed ? "1" : "0",
                unit: "",
                choices: [
                  { value: "1", label: yesNo(true) },
                  { value: "0", label: yesNo(false) },
                ],
              },
            },
          ]),
        ],
      }
    }
    case "face3d": {
      // ax26res's rows (18, 20–24, 49): the current corner, its point in the
      // UCS, and each edge Visible or Hidden, read-only here; their order and
      // group unverified (no desktop pass).
      const current = Math.min(vertex, 3)
      const point = worldPointToUcs(settings.ucs, entity.corners[current])
      const edge = (i: number) =>
        text.propertyValue(
          isFace3dEdgeVisible(entity, i) ? "edgeVisible" : "edgeHidden"
        )
      return {
        title: title("face3d"),
        count: 1,
        groups: [
          group("geometry", [
            {
              ...row("vertex", String(current + 1)),
              label: text.propertyRow("currentVertex"),
              edit: { property: "vertex", text: String(current + 1), unit: "" },
            },
            coordRow("vertexX", "vertexX", point.x),
            coordRow("vertexY", "vertexY", point.y),
            coordRow("vertexZ", "vertexZ", point.z),
            row("edge1", edge(0)),
            row("edge2", edge(1)),
            row("edge3", edge(2)),
            row("edge4", edge(3)),
          ]),
        ],
      }
    }
    case "polygonMesh": {
      // AutoCAD's groups and rows, in its order (desktop mesh/d02, d04;
      // ax26res 60–63, 92–95, 119, 305): the current vertex, a control
      // vertex, its point in the UCS; M and N closed, choices; the fitted
      // mesh's density, 0 unsmoothed; the vertex counts, read-only; the
      // smoothing, read-only here.
      const current = Math.min(vertex, entity.vertices.length - 1)
      const point = worldPointToUcs(settings.ucs, entity.vertices[current])
      const yesNo = (closed: boolean) =>
        text.propertyValue(closed ? "yes" : "no")
      const closedRow = (
        id: "meshMClosed" | "meshNClosed",
        closed: boolean
      ): PropertyRow => ({
        ...row(id, yesNo(closed)),
        edit: {
          property: id,
          text: closed ? "1" : "0",
          unit: "",
          choices: [
            { value: "1", label: yesNo(true) },
            { value: "0", label: yesNo(false) },
          ],
        },
      })
      const smooth = entity.smooth
      return {
        title: title("polygonMesh"),
        count: 1,
        groups: [
          group("geometry", [
            {
              ...row("vertex", String(current + 1)),
              label: text.propertyRow("currentVertex"),
              edit: { property: "vertex", text: String(current + 1), unit: "" },
            },
            coordRow("vertexX", "vertexX", point.x),
            coordRow("vertexY", "vertexY", point.y),
            coordRow("vertexZ", "vertexZ", point.z),
          ]),
          group("mesh", [
            closedRow("meshMClosed", entity.closedM),
            closedRow("meshNClosed", entity.closedN),
            row("meshMDensity", String(smooth?.mDensity ?? 0)),
            row("meshNDensity", String(smooth?.nDensity ?? 0)),
            row("meshMVertexCount", String(entity.m)),
            row("meshNVertexCount", String(entity.n)),
          ]),
          group("misc", [
            row(
              "fitSmooth",
              text.propertyValue(
                !smooth
                  ? "meshFitNone"
                  : smooth.kind === 5
                    ? "fitQuadratic"
                    : smooth.kind === 6
                      ? "fitCubic"
                      : "fitBezier"
              )
            ),
          ]),
        ],
      }
    }
    case "spline": {
      // AutoCAD's two groups and rows, in its order (desktop spline/d10-1 to
      // d10-3). Only the current point moves, X, Y and Z, as a 3D polyline's
      // vertex does: the method, degree, knots, closure, frame and weights
      // are SPLINEDIT's and CVSHOW's, not built; no toLerance is, so Fit
      // tolerance reads 0. Weight is the vertex's on a rational spline, −1 on
      // any other (desktop spline-knots/d01, d03).
      const fit = entity.method === "fit"
      const points = splineDataPoints(entity)
      const current = Math.min(vertex, points.length - 1)
      const point = at(points[current])
      const yesNo = (yes: boolean) => text.propertyValue(yes ? "yes" : "no")
      const axes = entityAxes(entity)
      const vector = (v: Vec3 | undefined) =>
        v
          ? worldDirectionToUcs(settings.ucs, axesToWorld(axes, v))
          : { x: 0, y: 0, z: 0 }
      const planar = isLevelSpline(entity)
      const weight = (w: number | undefined) =>
        w === undefined ? "-1" : coord(w)
      const tangentRows = (): PropertyRow[] => {
        const start = vector(entity.startTangent)
        const end = vector(entity.endTangent)
        return [
          row("startTangentVectorX", coord(start.x + 0)),
          row("startTangentVectorY", coord(start.y + 0)),
          row("startTangentVectorZ", coord(start.z + 0)),
          row("endTangentVectorX", coord(end.x + 0)),
          row("endTangentVectorY", coord(end.y + 0)),
          row("endTangentVectorZ", coord(end.z + 0)),
        ]
      }
      return {
        title: title("spline"),
        count: 1,
        groups: [
          group("dataPoints", [
            row(
              fit ? "numberOfFitPoints" : "numberOfControlPoints",
              String(points.length)
            ),
            {
              ...row(
                fit ? "currentFitPoint" : "currentControlPoint",
                String(current + 1)
              ),
              edit: { property: "vertex", text: String(current + 1), unit: "" },
            },
            coordRow(fit ? "fitPointX" : "controlPointX", "vertexX", point.x),
            coordRow(fit ? "fitPointY" : "controlPointY", "vertexY", point.y),
            coordRow(fit ? "fitPointZ" : "controlPointZ", "vertexZ", point.z),
            fit
              ? row(
                  "knotParameterization",
                  text.propertyValue(splineKnotParameterization(entity))
                )
              : row("weight", weight(entity.weights?.[current])),
            row("cvFrame", text.propertyValue("hide")),
          ]),
          group("misc", [
            row(
              "method",
              text.propertyValue(fit ? "fitPoints" : "controlVertices")
            ),
            row("degree", String(entity.degree)),
            row("closed", yesNo(entity.closed)),
            row("periodic", yesNo(isPeriodicSpline(entity))),
            row("planar", yesNo(planar)),
            ...(fit && !entity.closed ? tangentRows() : []),
            ...(fit ? [row("fitTolerance", coord(0))] : []),
            // One in no plane has no area (spline3d/s14).
            ...(entity.closed && planar
              ? [row("area", area(splineArea(entity)))]
              : []),
          ]),
        ],
      }
    }
    case "text": {
      // A justified text's point is its Text alignment, editable; Position
      // is then DXF 10, the baseline's left end, greyed (desktop text/d04-1).
      // A Left text shows Position alone, editable: whether AutoCAD greys
      // Text alignment rows for it was not seen.
      const justified = entity.justify !== "left"
      const insertion = at(textInsertionPoint(entity))
      return {
        title: title("text"),
        count: 1,
        groups: [
          group("text", [
            // Editing the contents belongs to an in-place editor, not a
            // numeric field, so it stays read-only here. The style is no
            // row: the palette puts its picker after the contents (Style).
            row("contents", entity.value),
            row("justify", text.justify(entity.justify)),
            lengthRow("height", "textHeight", entity.height),
            angleRow(
              "rotation",
              "rotation",
              normalizeDegrees((entity.rotation * 180) / Math.PI)
            ),
            ...(justified
              ? [
                  coordRow(
                    "textAlignmentX",
                    "positionX",
                    at(entity.position).x
                  ),
                  coordRow(
                    "textAlignmentY",
                    "positionY",
                    at(entity.position).y
                  ),
                  {
                    ...planeRowAt("positionZ", entity.position),
                    id: "textAlignmentZ",
                    label: text.propertyRow("textAlignmentZ"),
                  },
                ]
              : []),
          ]),
          group(
            "position",
            justified
              ? [
                  row("x", coord(insertion.x)),
                  row("y", coord(insertion.y)),
                  row("z", coord(insertion.z)),
                ]
              : [
                  coordRow("x", "positionX", at(entity.position).x),
                  coordRow("y", "positionY", at(entity.position).y),
                  planeRowAt("positionZ", entity.position),
                ]
          ),
        ],
      }
    }
    case "mtext": {
      return {
        title: title("mtext"),
        count: 1,
        groups: [
          group("text", [
            row("contents", mtextPlainText(entity.contents)),
            row("justify", text.justify(entity.attachment)),
            lengthRow("textHeight", "textHeight", entity.height),
            angleRow(
              "rotation",
              "rotation",
              normalizeDegrees((entity.rotation * 180) / Math.PI)
            ),
            {
              ...row("lineSpaceFactor", `${entity.lineSpacingFactor}x`),
              edit: {
                property: "lineSpaceFactor",
                text: String(entity.lineSpacingFactor),
                unit: "x",
              },
            },
            lengthRow(
              "lineSpaceDistance",
              "lineSpaceDistance",
              mtextLinePitch(entity)
            ),
            row("lineSpaceStyle", text.propertyValue(entity.lineSpacingStyle)),
            lengthRow("definedWidth", "definedWidth", entity.width),
          ]),
          group("position", [
            coordRow("x", "positionX", at(entity.position).x),
            coordRow("y", "positionY", at(entity.position).y),
            planeRowAt("positionZ", entity.position),
          ]),
        ],
      }
    }
    case "attdef": {
      const yesNo = (value: boolean) => text.propertyValue(value ? "yes" : "no")
      return {
        title: title("attdef"),
        count: 1,
        groups: [
          group("text", [
            row("tag", entity.tag),
            row("prompt", entity.prompt),
            row("value", entity.value),
            row("justify", text.justify(entity.justify)),
            lengthRow("height", "textHeight", entity.height),
            angleRow(
              "rotation",
              "rotation",
              normalizeDegrees((entity.rotation * 180) / Math.PI)
            ),
          ]),
          group("position", [
            coordRow("x", "positionX", at(entity.position).x),
            coordRow("y", "positionY", at(entity.position).y),
            planeRowAt("positionZ", entity.position),
          ]),
          group("misc", [
            row("invisible", yesNo(entity.modes.invisible)),
            row("constant", yesNo(entity.modes.constant)),
            row("verify", yesNo(entity.modes.verify)),
            row("preset", yesNo(entity.modes.preset)),
            row("lockPosition", yesNo(entity.modes.lockPosition)),
          ]),
        ],
      }
    }
    case "dimension": {
      // AutoCAD's title per kind and its groups, with the rows the model has
      // (desktop d04-1 to d04-7); no definition point is a row there. The
      // style's values, with what the dimension overrides of it (a DXF's
      // DSTYLE), are read-only: an edit there is an override AutoCAD keeps
      // on the object, which nothing here makes (DIMS-D3). The Dim style row
      // is the General section's picker, as the text's style is.
      const style = overriddenDimStyle(
        dimStyles?.(entity.styleId) ?? DEFAULT_DIM_STYLE,
        entity.overrides
      )
      const g = dimensionGeometry(entity, style)
      const textAt = at(g.textPoint)
      const plain = (value: number) => String(Number(value.toFixed(8)))
      const radial = entity.kind === "radius" || entity.kind === "diameter"
      return {
        title: text.propertyTitle(`${entity.kind}Dimension`),
        count: 1,
        groups: [
          group("misc", [row("annotative", text.propertyValue("no"))]),
          group("linesArrows", [
            row("arrowSize", plain(style.arrowSize)),
            ...(radial ? [row("centerMarkSize", plain(style.centerMark))] : []),
            row("extLineExt", plain(style.extensionBeyond)),
            row("extLineOffset", plain(style.extensionOffset)),
          ]),
          group("text", [
            row("textHeight", plain(style.textHeight)),
            row("textOffset", plain(style.textGap)),
            coordRow("textPositionX", "textPositionX", textAt.x),
            coordRow("textPositionY", "textPositionY", textAt.y),
            angleRow(
              "textRotation",
              "dimensionTextRotation",
              normalizeDegrees(((entity.textAngle ?? 0) * 180) / Math.PI)
            ),
            // Derived from the definition points, so greyed in AutoCAD's
            // palette too; it reads as the dimension draws it (d04-2: `40`).
            row("measurement", dimensionMeasurementText(entity, style)),
            {
              ...row("textOverride", entity.text ?? ""),
              edit: {
                property: "dimensionText",
                text: entity.text ?? "",
                unit: "",
              },
            },
          ]),
          group("fit", [row("dimScaleOverall", plain(style.scale))]),
          group("primaryUnits", [
            row("decimalSeparator", style.decimalSeparator),
            row(
              "suppressTrailingZeros",
              text.propertyValue(style.suppressTrailingZeros ? "yes" : "no")
            ),
            row("precision", (0).toFixed(style.decimals)),
          ]),
        ],
      }
    }
    case "hatch": {
      // AutoCAD's rows for a predefined, non-associative hatch, in its order
      // (desktop hatch/d05-1). Spacing, ISO pen width, Double and Background
      // color, greyed there for a predefined pattern, are not built.
      const no = text.propertyValue("no")
      const surface = objectArea(entity)?.area ?? 0
      const origin = at(entity.origin)
      const geometry = group("geometry", [
        planeRow("elevation", "elevation"),
        row("area", area(surface)),
        // One hatch: its own area (AutoCAD's sums a selection's).
        row("cumulativeArea", area(surface)),
      ])
      const { gradient } = entity
      if (gradient) {
        // WHY these rows, read-only, in this order: ax26res's own (322–329,
        // 1419), in the order of its ids; the palette of a gradient is
        // unverified (no desktop pass), as is how it shows a colour that is
        // no named one (here `r,g,b`).
        const names = text.names()
        const colorText = (color: string) =>
          colorLabel(legacyColor(color) ?? color, names, "palette")
        return {
          title: title("hatch"),
          count: 1,
          groups: [
            group("pattern", [
              row("type", text.propertyValue("gradient")),
              row(
                "gradientName",
                text.propertyValue(GRADIENT_VALUES[gradient.name])
              ),
              row("color1", colorText(gradient.colors[0])),
              row("color2", colorText(gradient.colors[1])),
              row(
                "gradientAngle",
                degrees(normalizeDegrees((gradient.angle * 180) / Math.PI))
              ),
              row(
                "centered",
                text.propertyValue(gradient.centered ? "yes" : "no")
              ),
              row("annotative", no),
              row("associative", no),
              row("islandDetectionStyle", text.propertyValue("outer")),
            ]),
            geometry,
          ],
        }
      }
      return {
        title: title("hatch"),
        count: 1,
        groups: [
          group("pattern", [
            // ax26res 84: User-defined, Predefined, Custom.
            row(
              "type",
              text.propertyValue(
                entity.patternType === "user"
                  ? "userDefined"
                  : entity.patternType === "custom"
                    ? "customPattern"
                    : "predefined"
              )
            ),
            // The pattern name is a picker in AutoCAD's palette, not a number,
            // so it stays read-only until there is one here.
            row("patternName", text.hatchPattern(entity.patternId)),
            row("annotative", no),
            angleRow(
              "angle",
              "patternAngle",
              normalizeDegrees((entity.patternAngle * 180) / Math.PI)
            ),
            // WHY read-only for a User-defined one: its lines are set by the
            // Spacing and Double rows, not built here, and what the palette
            // does with its Scale is unverified (no desktop pass).
            entity.patternType === "user"
              ? row("scale", coord(entity.patternScale))
              : coordRow("scale", "patternScale", entity.patternScale),
            coordRow("originX", "originX", origin.x),
            coordRow("originY", "originY", origin.y),
            row("associative", no),
            row("islandDetectionStyle", text.propertyValue("outer")),
          ]),
          geometry,
        ],
      }
    }
    case "solid2d": {
      // AutoCAD's rows (desktop solid2d/d01): the current vertex, 1 to 4 in
      // the order picked, its X and Y, and Elevation; Thickness under General.
      const current = Math.min(vertex, entity.corners.length - 1)
      return {
        title: title("solid2d"),
        count: 1,
        groups: [
          group("geometry", [
            {
              ...row("vertex", String(current + 1)),
              label: text.propertyRow("currentVertex"),
              edit: { property: "vertex", text: String(current + 1), unit: "" },
            },
            coordRow("vertexX", "vertexX", at(entity.corners[current]).x),
            coordRow("vertexY", "vertexY", at(entity.corners[current]).y),
            planeRow("elevation", "elevation"),
          ]),
        ],
      }
    }
    case "leader": {
      // AutoCAD's rows (desktop leader/d01): the current vertex, its X, Y and
      // Z; Type; Arrow and Arrow size; Text offset and Text pos vert; Dim
      // scale overall — the overrides of the style the leader keeps (DXF's
      // DSTYLE), editable as they are there. Dim style is General's picker.
      // Not built: Annotative, the other arrowheads, Dim line lineweight and
      // colour (DIMLWD, DIMCLRD).
      const style = dimStyles?.(entity.styleId) ?? DEFAULT_DIM_STYLE
      const own = entity.overrides ?? {}
      const plain = (value: number) => String(Number(value.toFixed(8)))
      const numberRow = (
        id: RowId,
        property: EntityProperty,
        value: number
      ): PropertyRow => ({
        ...row(id, plain(value)),
        edit: { property, text: plain(value), unit: "" },
      })
      const current = Math.min(vertex, entity.vertices.length - 1)
      const point = at(entity.vertices[current])
      const types = [
        text.propertyValue("lineWithNoArrow"),
        text.propertyValue("splineWithNoArrow"),
        text.propertyValue("lineWithArrow"),
        text.propertyValue("splineWithArrow"),
      ]
      const type = (entity.arrow ? 2 : 0) + (entity.spline ? 1 : 0)
      return {
        title: title("leader"),
        count: 1,
        groups: [
          group("geometry", [
            {
              ...row("vertex", String(current + 1)),
              label: text.propertyRow("currentVertex"),
              edit: { property: "vertex", text: String(current + 1), unit: "" },
            },
            coordRow("vertexX", "vertexX", point.x),
            coordRow("vertexY", "vertexY", point.y),
            planeRow("vertexZ", "elevation"),
          ]),
          group("misc", [
            {
              ...row("type", types[type]),
              edit: {
                property: "leaderType",
                text: String(type),
                unit: "",
                choices: types.map((label, value) => ({
                  value: String(value),
                  label,
                })),
              },
            },
            row("annotative", text.propertyValue("no")),
          ]),
          group("linesArrows", [
            row("arrow", text.propertyValue("closedFilled")),
            numberRow(
              "arrowSize",
              "leaderArrowSize",
              own.arrowSize ?? style.arrowSize
            ),
          ]),
          group("text", [
            numberRow(
              "textOffset",
              "leaderTextGap",
              own.textGap ?? style.textGap
            ),
            choiceRow("textPosVert", "leaderTextAbove", own.textAbove ?? true, [
              text.propertyValue("centered"),
              text.propertyValue("above"),
            ]),
          ]),
          group("fit", [
            numberRow(
              "dimScaleOverall",
              "leaderScale",
              own.scale ?? style.scale
            ),
          ]),
        ],
      }
    }
    // Their general rows alone: AutoCAD's palette has groups of their own
    // (desktop objects/d08–d11: a wipeout's and an image's Image Adjust,
    // Geometry and Misc, a table's Table, Geometry and Table Breaks, a
    // multileader's Misc, Leaders and Text), not built here.
    case "wipeout":
      return { title: title("wipeout"), count: 1, groups: [] }
    case "image":
      return { title: title("image"), count: 1, groups: [] }
    case "table":
      return { title: title("table"), count: 1, groups: [] }
    case "mleader":
      return { title: title("mleader"), count: 1, groups: [] }
    case "xline":
    case "ray": {
      // Geometry: Basepoint, Second point (the base plus its direction),
      // typeable, and the Direction vector, greyed (desktop xline/d02, d03).
      const base = infiniteBase(entity)
      const direction = infiniteDirection(entity)
      const from = worldPointToUcs(settings.ucs, base)
      const second = worldPointToUcs(settings.ucs, add3(base, direction))
      const along = worldDirectionToUcs(settings.ucs, direction)
      return {
        title: title(entity.type),
        count: 1,
        groups: [
          group("geometry", [
            coordRow("basePointX", "basePointX", from.x),
            coordRow("basePointY", "basePointY", from.y),
            coordRow("basePointZ", "basePointZ", from.z),
            coordRow("secondPointX", "secondPointX", second.x),
            coordRow("secondPointY", "secondPointY", second.y),
            coordRow("secondPointZ", "secondPointZ", second.z),
            row("directionVectorX", coord(along.x)),
            row("directionVectorY", coord(along.y)),
            row("directionVectorZ", coord(along.z)),
          ]),
        ],
      }
    }
    case "point": {
      // Geometry is its Position, Thickness under General (unverified on the
      // desktop: the palette as a circle's, circle/d10).
      const position = at(entity.position)
      return {
        title: title("point"),
        count: 1,
        groups: [
          group("geometry", [
            coordRow("positionX", "positionX", position.x),
            coordRow("positionY", "positionY", position.y),
            coordRow("positionZ", "positionZ", position.z),
          ]),
        ],
      }
    }
    case "insert": {
      if (entity.array) {
        return {
          title: text.entityName(entity),
          count: 1,
          groups: arrayGroups(entity, entity.array),
        }
      }
      // AutoCAD's sections and order (desktop blocks/d03-2, d03-3): Scale Z
      // is |X| here, never stored, so it reads but takes nothing; Annotative,
      // Block Unit and Unit factor are not built. A MINSERT's position rows
      // are its Insertion point, and Misc holds its grid (minsert/d03).
      const position = at(entity.position)
      const { grid } = entity
      return {
        title: text.entityName(entity),
        count: 1,
        groups: [
          group("geometry", [
            coordRow(
              grid ? "insertionPointX" : "positionX",
              "positionX",
              position.x
            ),
            coordRow(
              grid ? "insertionPointY" : "positionY",
              "positionY",
              position.y
            ),
            coordRow(
              grid ? "insertionPointZ" : "positionZ",
              "positionZ",
              position.z
            ),
            coordRow("scaleX", "insertScaleX", entity.scaleX),
            coordRow("scaleY", "insertScaleY", entity.scaleY),
            row("scaleZ", coord(Math.abs(entity.scaleX))),
          ]),
          // The block is chosen when the reference is inserted; swapping one
          // for another is BREPLACE, not a palette row.
          group("misc", [
            row("name", entity.blockId),
            angleRow(
              "rotation",
              "rotation",
              normalizeDegrees((entity.rotation * 180) / Math.PI)
            ),
            ...(grid
              ? [
                  countRow("minsertColumns", "minsertColumns", grid.columns),
                  lengthRow(
                    "minsertColumnSpacing",
                    "minsertColumnSpacing",
                    grid.columnSpacing
                  ),
                  countRow("minsertRows", "minsertRows", grid.rows),
                  lengthRow(
                    "minsertRowSpacing",
                    "minsertRowSpacing",
                    grid.rowSpacing
                  ),
                ]
              : []),
          ]),
          ...(entity.attributes
            ? [
                // Labelled by tag, which is the drawing's data, as AutoCAD's
                // Attributes section is; read-only (ATTEDIT's Missing).
                group(
                  "attributes",
                  entity.attributes.map((attribute, index) => ({
                    id: `attribute-${index}`,
                    label: attribute.tag,
                    value: attribute.value,
                  }))
                ),
              ]
            : []),
        ],
      }
    }
    case "region":
      // Greyed, as AutoCAD shows them (region/d02); its 3D Visualization's
      // Material is not built (no materials here).
      return {
        title: title("region"),
        count: 1,
        groups: [
          group("geometry", [
            row("area", area(regionArea(entity))),
            row("perimeter", length(regionPerimeter(entity))),
          ]),
        ],
      }
    case "solid3d": {
      // Its primitive's Geometry, typed as AutoCAD's palette takes it
      // (solid/d03, d05, g01: Rotation and Elliptical greyed), and its Solid
      // History; 3D Visualization's Material is not built.
      const primitive = entity.primitive
      const placed = primitive && primitiveInUcs(primitive, settings.ucs)
      // The rows its history holds, read-only (desktop sweeps/d04): AutoCAD's
      // edits and the rows not stored (Direction, Axis position) are Missing.
      const sweepRows = (sweep: SolidSweep): PropertyRow[] => {
        if (sweep.kind === "extrusion") {
          return [
            row("height", length(sweep.height)),
            row(
              "taperAngle",
              degrees(normalizeDegrees((sweep.taper * 180) / Math.PI))
            ),
          ]
        }
        if (sweep.kind === "sweep") {
          // In the desktop's order and words, the angles with no degree sign
          // (sweep/d01: AcOpmExtRes 398, 339–342), the scale and the length as
          // plain figures (`1`, `60` where LUPREC is 4; a fraction's digits
          // **unverified**).
          const figure = (value: number) =>
            coord(value)
              .replace(/(\.\d*?)0+$/, "$1")
              .replace(/\.$/, "")
          return [
            row(
              "profileRotation",
              formatAngle((sweep.rotation * 180) / Math.PI, settings)
            ),
            row("bank", text.propertyValue(sweep.bank ? "yes" : "no")),
            row(
              "twistAlongPath",
              formatAngle((sweep.twist * 180) / Math.PI, settings)
            ),
            row("scaleAlongPath", figure(sweep.scale)),
            row("sweepLength", figure(sweep.length)),
          ]
        }
        // A loft's rows (its surface's, its sections') are the desktop's to
        // show (**unverified**): its Solid type alone.
        if (sweep.kind === "loft") return []
        const axis = worldDirectionToUcs(settings.ucs, sweep.axis)
        return [
          row("angleOfRevolution", degrees((sweep.angle * 180) / Math.PI)),
          row("axisDirectionX", coord(axis.x)),
          row("axisDirectionY", coord(axis.y)),
          row("axisDirectionZ", coord(axis.z)),
        ]
      }
      const sizes = (): PropertyRow[] => {
        if (!primitive) return []
        const height = lengthRow(
          "height",
          "solidHeight",
          "height" in primitive ? primitive.height : 0
        )
        switch (primitive.kind) {
          case "box":
          case "wedge":
            return [
              lengthRow("length", "solidLength", primitive.length),
              lengthRow("width", "solidWidth", primitive.width),
              height,
              row("rotation", degrees(placed?.rotation ?? 0)),
            ]
          case "pyramid": {
            // Its radii as its Type reads them (d05: Circumscribed, 5).
            const read = (r: number) =>
              primitive.inscribed ? r : r * Math.cos(Math.PI / primitive.sides)
            return [
              row(
                "type",
                text.propertyValue(
                  primitive.inscribed ? "inscribed" : "circumscribed"
                )
              ),
              lengthRow("baseRadius", "baseRadius", read(primitive.radius)),
              lengthRow("topRadius", "topRadius", read(primitive.topRadius)),
              countRow("sides", "sides", primitive.sides),
              row("rotation", degrees(placed?.rotation ?? 0)),
              height,
            ]
          }
          case "cylinder":
          case "cone": {
            // Elliptical says which rows follow (d05).
            const across = primitive.radiusY
            const elliptical = row(
              "elliptical",
              text.propertyValue(across === undefined ? "no" : "yes")
            )
            if (across === undefined) {
              return primitive.kind === "cylinder"
                ? [
                    elliptical,
                    lengthRow("radius", "radius", primitive.radius),
                    height,
                  ]
                : [
                    elliptical,
                    lengthRow("baseRadius", "baseRadius", primitive.radius),
                    lengthRow("topRadius", "topRadius", primitive.topRadius),
                    height,
                  ]
            }
            const major = Math.max(primitive.radius, across)
            const minor = Math.min(primitive.radius, across)
            const rotation = row("rotation", degrees(placed?.rotation ?? 0))
            if (primitive.kind === "cylinder") {
              return [
                elliptical,
                lengthRow("majorRadius", "majorRadius", major),
                lengthRow("minorRadius", "minorRadius", minor),
                rotation,
                height,
              ]
            }
            const top = primitive.topRadius
            return [
              elliptical,
              lengthRow("baseMajorRadius", "baseMajorRadius", major),
              lengthRow("baseMinorRadius", "baseMinorRadius", minor),
              lengthRow("topMajorRadius", "topMajorRadius", top),
              lengthRow(
                "topMinorRadius",
                "topMinorRadius",
                (top * minor) / major
              ),
              rotation,
              height,
            ]
          }
          case "sphere":
            return [
              lengthRow("radius", "radius", primitive.radius),
              lengthRow("diameter", "diameter", primitive.radius * 2),
            ]
          case "torus":
            return [
              lengthRow("torusRadius", "torusRadius", primitive.radius),
              lengthRow("tubeRadius", "tubeRadius", primitive.tubeRadius),
            ]
        }
      }
      return {
        title: title("solid3d"),
        count: 1,
        groups: [
          ...(primitive && placed
            ? [
                group("geometry", [
                  row("solidType", text.propertyValue(primitive.kind)),
                  coordRow("positionX", "positionX", placed.position.x),
                  coordRow("positionY", "positionY", placed.position.y),
                  coordRow("positionZ", "positionZ", placed.position.z),
                  ...sizes(),
                ]),
              ]
            : entity.sweep
              ? [
                  group("geometry", [
                    row("solidType", text.propertyValue(entity.sweep.kind)),
                    ...sweepRows(entity.sweep),
                  ]),
                ]
              : []),
          group("solidHistory", [
            row("history", text.propertyValue("historyNone")),
            row("showHistory", text.propertyValue("no")),
          ]),
        ],
      }
    }
  }
}

function multiEntityInfo(
  entities: ReadonlyArray<Entity>,
  text: EngineText
): SelectionInfo {
  // No category of their own: AutoCAD lists the types in the drop-down, never
  // as rows, and shows General with what the objects share (desktop
  // properties/d06-1, d06-2); the shared geometry rows are Missing.
  return {
    title: text.propertyTitle("objects", entities.length),
    count: entities.length,
    general: [],
    groups: [],
  }
}
