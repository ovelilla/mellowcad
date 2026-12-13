import { Listener } from "../shared/Observable"
import { Vec2 } from "../geometry/Vec2"
import { Layer, LayerNameRefusal } from "../domain/layers"
import { AttributeDisplay, EntityId, EntityProperty } from "../domain/entities"
import { LengthUnit, VisualStyle } from "../domain/units"
import type { RibbonButton } from "../application/ribbonButtons"
import { Scene } from "../scene/types"
import { DimStyle } from "../domain/dimStyles"
import { TextStyle } from "../domain/textStyles"
import {
  CadRuntime,
  KeyEventData,
  PointerEventData,
} from "../application/CadRuntime"
import {
  ContextualEdit,
  EngineState,
  ObjectType,
  PaletteId,
  SaveAsChoice,
  LoftSettings,
  SelectionScope,
  ShortcutMenuAction,
  StyleDialog,
} from "../application/EngineState"
import {
  DrawingStore,
  EngineHost,
  FileKind,
  OpenedFile,
} from "../application/ports"
import { SnapModeType } from "../application/SnapMode"
import { SnapType } from "../application/snapping/types"
import type { PointFilterName } from "../application/pointFilter"
import { ConstraintType } from "../application/constraints/types"
import type { ViewPreset } from "../application/tools/viewPresets"
import type { ZoomOption } from "../application/tools/zoomMenu"
import type { PointerModifiers } from "../application/CadDriver"
import type { DxfWriteOptions, WrittenDxf } from "../application/runtimeFiles"
import type { KeyedInLine } from "../application/runtimeKeyIn"
import type {
  BlockInsertCheck,
  BlockInsertField,
  BlocksView,
} from "../application/blockInsertOptions"
import type {
  ViewCubeRoll,
  ViewCubeSide,
  ViewCubeTarget,
} from "../application/viewCube"
import { Bounds } from "../domain/entities"
import type { EngineLocale } from "../locales/types"
import { CanvasScenePresenter } from "./CanvasScenePresenter"
import { createBrowserFileTransport } from "./browserFileTransport"
import { createBrowserClipboard } from "./browserClipboard"

export interface CadEngineOptions {
  /**
   * Where the transparent autosave goes, and what the engine restores when it
   * starts. None by default: an engine never writes a drawing it was not given
   * a store for. The editor passes this device's,
   * `createLocalStorageDrawingStore()`; `null` is the same as leaving it out.
   */
  readonly store?: DrawingStore | null
  /**
   * What part of the page the engine may take keys, the wheel and the context
   * menu from. By default its canvas: the engine is **active** from a press or
   * a focus inside the scope until the next one outside it. Inactive, it hears
   * no keys, leaves the wheel to scroll the page and never takes focus. Active,
   * it hears keys aimed at the canvas or at the page body, and none of them
   * scrolls the page; fields inside the scope keep the editor's rule for
   * fields, and any other control there keeps its own keys. A host whose own
   * controls sit beside the canvas passes the element holding both.
   *
   * `"document"` gives the engine the whole page, as the editor needs: every
   * key reaches it wherever focus sits, the wheel always zooms, the native
   * context menu never opens and the cursor stays frozen where the mouse
   * left the canvas, as AutoCAD's does.
   */
  readonly scope?: HTMLElement | "document"
  /**
   * The language the engine speaks — its prompts, keywords, palettes and what
   * it draws on the canvas. English, built in, when left out.
   */
  readonly locale?: EngineLocale
  /**
   * The palettes open at the start, so the engine agrees with what the host
   * laid out before it existed (what this device remembers). None when left
   * out.
   */
  readonly palettes?: readonly PaletteId[]
  /**
   * Shows a command's help, AutoCAD's F1: the global name of the command
   * running, or `null` for the help's start. Without it F1 is the browser's.
   */
  readonly onHelp?: (command: string | null) => void
}

// WHY a thin adapter: it is the composition root, the one class that wires
// the DOM to the DOM-free runtime, a Canvas 2D presenter and the ports.
/**
 * The engine on a page. It owns its `<canvas>`: sizes the backing store to
 * the canvas's CSS box and the device's pixel ratio, draws a frame whenever
 * something changed, and takes the pointer, the wheel and the keys (from its
 * `scope`). Everything else is the host's: it shows {@link getState} in its
 * own chrome and calls the methods below. `CadDriver` is the same engine with
 * no browser.
 */
export class CadEngine {
  private readonly runtime: CadRuntime
  private readonly presenter = new CanvasScenePresenter()
  private readonly canvas: HTMLCanvasElement
  private readonly ctx: CanvasRenderingContext2D
  private readonly resizeObserver: ResizeObserver
  /** Null when the engine owns the whole document (`scope: "document"`). */
  private readonly scope: HTMLElement | null

  private dpr = 1
  private frame: number | null = null
  private disposed = false
  private activePointerId: number | null = null
  /** Always true for an engine that owns the document; see `scope`. */
  private active: boolean

  constructor(canvas: HTMLCanvasElement, options: CadEngineOptions = {}) {
    this.canvas = canvas
    const ctx = canvas.getContext("2d")
    if (!ctx) throw new Error("2D canvas context is not available")
    this.ctx = ctx
    const scope = options.scope ?? canvas
    this.scope = scope === "document" ? null : scope
    this.active =
      this.scope === null ||
      this.scope.contains(canvas.ownerDocument.activeElement)

    const host: EngineHost = {
      requestRender: () => this.scheduleFrame(),
      setCursor: (cursor) => {
        this.canvas.style.cursor = cursor
      },
      // A command that ends after the user has clicked away from an embedded
      // engine (a paste resolving late) must not pull them back into it.
      focusSurface: () => {
        if (this.active) this.canvas.focus()
      },
      ...(options.onHelp && { showHelp: options.onHelp }),
    }

    this.runtime = new CadRuntime(
      host,
      options.store ?? null,
      createBrowserFileTransport(canvas.ownerDocument),
      createBrowserClipboard(),
      { locale: options.locale, palettes: options.palettes }
    )

    this.attachEvents()
    this.resizeObserver = new ResizeObserver(this.onResize)
    this.resizeObserver.observe(canvas)
    this.syncSize()
  }

  /**
   * Calls `listener` after every change to the state, once per change, with
   * nothing: read the new state with {@link getState}. Returns the unsubscribe.
   */
  subscribe(listener: Listener): () => void {
    return this.runtime.subscribe(listener)
  }

  /**
   * The engine's state, an immutable snapshot: the same object until something
   * changes, and a changed one keeps every part that did not, so a host can
   * compare by identity (`useSyncExternalStore` takes it as it is).
   */
  getState(): EngineState {
    return this.runtime.getState()
  }

  /** Switches the language; what the command line already shows stays. */
  setLocale(locale: EngineLocale): void {
    this.runtime.setLocale(locale)
  }

  /**
   * Starts a tool as its button would, by its id in `state.tools` (`"line"`):
   * the running command ends, the tool's command starts and the command line
   * echoes it. `"select"` goes back to the Command prompt.
   */
  setActiveTool(id: string): void {
    this.runtime.setActiveTool(id)
  }

  /**
   * The Delete key: ERASE on what is selected at the Command prompt, one undo
   * step. Nothing happens while a command runs.
   */
  deleteSelection(): void {
    this.runtime.deleteSelection()
  }

  /**
   * NEW: an empty drawing in place of this one, the running command ended. It
   * is one undo step, so U brings the old drawing back.
   */
  newDrawing(): void {
    this.runtime.newDrawing()
  }

  /**
   * U: takes back the last step, a whole command or gesture, and writes what
   * it took back on the command line.
   */
  undo(): void {
    this.runtime.undo()
  }

  /**
   * REDO: does again what the last undo took back.
   */
  redo(): void {
    this.runtime.redo()
  }

  /**
   * The Quick Access Toolbar's Undo, or the row `count` down its list
   * (`EngineState.undoSteps`): UNDO answered `count`, echoed `_.undo` as
   * AutoCAD's button writes it, the running command cancelled first.
   */
  undoSteps(count: number): void {
    this.runtime.undoSteps(count)
  }

  /**
   * Its Redo, or the row `count` down its list (`EngineState.redoSteps`):
   * MREDO answered `count`, echoed `_.mredo`.
   */
  redoSteps(count: number): void {
    this.runtime.redoSteps(count)
  }

  /**
   * Asks the host for Help, as F1 does: the running command's page, or
   * Help's start with none (`CadEngineOptions.onHelp`; without it, nothing).
   */
  help(): void {
    this.runtime.help()
  }

  /**
   * The global name of the command whose tooltip shows (`"LINE"`), or `null`
   * once it has gone: F1 asks Help for it meanwhile, AutoCAD's "Help for the
   * active tooltip" (Function Key Reference).
   */
  setTooltipHelp(command: string | null): void {
    this.runtime.setTooltipHelp(command)
  }

  zoomIn(): void {
    this.runtime.zoomIn()
  }

  zoomOut(): void {
    this.runtime.zoomOut()
  }

  resetView(): void {
    this.runtime.resetView()
  }

  /**
   * ZOOM Extents: frames every object, `padding` screen pixels in from the
   * edges; the default view on an empty drawing.
   */
  zoomToFit(padding?: number): void {
    this.runtime.zoomToFit(padding)
  }

  zoomToBounds(bounds: Bounds, padding?: number): void {
    this.runtime.zoomToBounds(bounds, padding)
  }

  zoomPrevious(): boolean {
    return this.runtime.zoomPrevious()
  }

  toggleSnap(): void {
    this.runtime.toggleSnap()
  }

  /**
   * Turns one running object snap on or off (OSNAP's checkboxes); {@link toggleSnap}
   * switches them all, as F3 does.
   */
  setSnapEnabled(type: SnapType, enabled: boolean): void {
    this.runtime.setSnapEnabled(type, enabled)
  }

  setSnapOverride(override: SnapType | "none"): void {
    this.runtime.setSnapOverride(override)
  }

  closeSnapOverrideMenu(): void {
    this.runtime.closeSnapOverrideMenu()
  }

  closeShortcutMenu(): void {
    this.runtime.closeShortcutMenu()
  }

  chooseShortcutMenuAction(action: ShortcutMenuAction): void {
    this.runtime.chooseShortcutMenuAction(action)
  }

  chooseShortcutMenuOption(id: string): void {
    this.runtime.chooseShortcutMenuOption(id)
  }

  chooseShortcutMenuDimStyle(id: string): void {
    this.runtime.chooseShortcutMenuDimStyle(id)
  }

  toggleSelectionCycling(): void {
    this.runtime.toggleSelectionCycling()
  }

  /** The dynamic UCS (UCSDETECT), as F6 and its status-bar button toggle it. */
  toggleDynamicUcs(): void {
    this.runtime.toggleDynamicUcs()
  }

  setSelectionCyclingList(showList: boolean): void {
    this.runtime.setSelectionCyclingList(showList)
  }

  setUcsIconShown(shown: boolean): void {
    this.runtime.setUcsIconShown(shown)
  }

  chooseCyclingCandidate(id: EntityId): void {
    this.runtime.chooseCyclingCandidate(id)
  }

  previewCyclingCandidate(id: EntityId): void {
    this.runtime.previewCyclingCandidate(id)
  }

  closeCyclingList(): void {
    this.runtime.closeCyclingList()
  }

  toggleOrtho(): void {
    this.runtime.toggleOrtho()
  }

  togglePolar(): void {
    this.runtime.togglePolar()
  }

  setPolarAngleStep(step: number): void {
    this.runtime.setPolarAngleStep(step)
  }

  choosePolarAngle(step: number): void {
    this.runtime.choosePolarAngle(step)
  }

  toggleObjectSnapTracking(): void {
    this.runtime.toggleObjectSnapTracking()
  }

  clearTracking(): void {
    this.runtime.clearTracking()
  }

  toggleGrid(): void {
    this.runtime.toggleGrid()
  }

  toggleSnapMode(): void {
    this.runtime.toggleSnapMode()
  }

  /**
   * Whether snap mode steps on the rectangular lattice or by polar distance.
   */
  setSnapModeType(type: SnapModeType): void {
    this.runtime.setSnapModeType(type)
  }

  setSnapSpacing(x: number, y?: number): void {
    this.runtime.setSnapSpacing(x, y)
  }

  setSnapPolarDistance(distance: number): void {
    this.runtime.setSnapPolarDistance(distance)
  }

  /**
   * Turns Ortho or Polar tracking on or off; the two exclude each other.
   */
  setConstraintEnabled(type: ConstraintType, enabled: boolean): void {
    this.runtime.setConstraintEnabled(type, enabled)
  }

  /**
   * A new layer, current unless `makeCurrent` is false, as -LAYER's Make
   * does: one undo step. Unnamed, it is the next `Layer<n>`. Returns its id.
   */
  createLayer(name?: string, color?: string, makeCurrent?: boolean): string {
    return this.runtime.createLayer(name, color, makeCurrent)
  }

  /**
   * The Layer Properties Manager's New Layer: the next `Layer<n>`, with the
   * colour, linetype and lineweight of `like` or the defaults, the current
   * layer kept. Returns its id.
   */
  newLayer(like?: string): string {
    return this.runtime.newLayer(like)
  }

  updateLayer(
    id: string,
    patch: Partial<
      Pick<
        Layer,
        "name" | "color" | "linetype" | "lineweight" | "visible" | "locked"
      >
    >
  ): LayerNameRefusal | null {
    return this.runtime.updateLayer(id, patch)
  }

  /**
   * Makes a layer current, as the Layers drop-down does (CLAYER), or as the
   * Layer Properties Manager does with `"manager"`, which names the undo step
   * after it.
   */
  setCurrentLayer(id: string, from?: "control" | "manager"): void {
    this.runtime.setCurrentLayer(id, from)
  }

  /**
   * Deletes a layer, one undo step, unless it is layer `0`, the current layer
   * or holds an object (in a block definition too). Returns whether it went.
   */
  removeLayer(id: string): boolean {
    return this.runtime.removeLayer(id)
  }

  /**
   * The selection edits take a scope: the whole selection, as the ribbon's
   * drop-downs edit it, or `"properties"`, the objects the Properties
   * palette's type filter leaves.
   */
  setSelectionLayer(id: string, scope?: SelectionScope): void {
    this.runtime.setSelectionLayer(id, scope)
  }

  applyLayerControl(id: string): void {
    this.runtime.applyLayerControl(id)
  }

  /**
   * Gives the selected objects a colour, a hex value or `"ByLayer"`, in one
   * undo step.
   */
  setSelectionColor(color: string, scope?: SelectionScope): void {
    this.runtime.setSelectionColor(color, scope)
  }

  /** Starts the FROM point modifier (pick a base, then type an offset). */
  startFrom(): boolean {
    return this.runtime.startFrom()
  }

  /**
   * Types a point filter at the running point prompt (`.X`, `.XY`…), as the
   * Point Filters menu does: the next point gives those coordinates, and
   * `(need …)` asks for the rest.
   */
  choosePointFilter(filter: PointFilterName): void {
    this.runtime.choosePointFilter(filter)
  }

  /**
   * Gives the selected objects a linetype, the name of one the drawing has
   * (`state.linetypes`, any case) or `"ByLayer"`, in one undo step.
   */
  setSelectionLinetype(linetype: string, scope?: SelectionScope): void {
    this.runtime.setSelectionLinetype(linetype, scope)
  }

  setSelectionLineweight(
    lineweight: number | "ByLayer",
    scope?: SelectionScope
  ): void {
    this.runtime.setSelectionLineweight(lineweight, scope)
  }

  /** CECOLOR, CELTYPE and CELWEIGHT: what new objects take. */
  setCurrentColor(color: string): void {
    this.runtime.setCurrentColor(color)
  }

  setCurrentLinetype(linetype: string): void {
    this.runtime.setCurrentLinetype(linetype)
  }

  setCurrentLineweight(lineweight: number | "ByLayer"): void {
    this.runtime.setCurrentLineweight(lineweight)
  }

  /**
   * The Properties panel's drop-downs: the selection when there is one, else
   * the current property, as {@link applyLayerControl} does with the layer.
   */
  applyColorControl(color: string): void {
    this.runtime.applyColorControl(color)
  }

  applyLinetypeControl(linetype: string): void {
    this.runtime.applyLinetypeControl(linetype)
  }

  applyLineweightControl(lineweight: number | "ByLayer"): void {
    this.runtime.applyLineweightControl(lineweight)
  }

  /** Narrows the Properties palette to one object type, or to all with null. */
  setPropertiesFilter(type: ObjectType | null): void {
    this.runtime.setPropertiesFilter(type)
  }

  /** Retypes one geometry value of the one object the Properties palette edits. */
  setSelectionProperty(property: EntityProperty, text: string): boolean {
    return this.runtime.setSelectionProperty(property, text)
  }

  /**
   * The text of a field of the dynamic input (`state.dynamicInput.fields`),
   * the active one unless `fieldId` names another, as the user types it.
   */
  setDynamicInputText(text: string, fieldId?: string): void {
    this.runtime.setDynamicInputText(text, fieldId)
  }

  /**
   * Moves the dynamic input to another of its fields, as Tab does.
   */
  setActiveDynamicField(fieldId: string): void {
    this.runtime.setActiveDynamicField(fieldId)
  }

  /**
   * Answers the prompt's `[Close/Undo]` with a keyword typed as a user types
   * it: its letters or word in the command language, or `_` and the global word.
   * Returns whether the prompt offered it.
   */
  invokeToolOption(input: string): boolean {
    return this.runtime.invokeToolOption(input)
  }

  /**
   * A key in a field of the host's dynamic input, by the field's id: whether
   * the engine took it (prevent the browser's). After a Tab the host moves
   * focus to the field now active.
   */
  dynamicInputKey(
    fieldId: string,
    key: string,
    modifiers?: Omit<PointerModifiers, "button">
  ): boolean {
    return this.runtime.dynamicInputKey(fieldId, key, modifiers)
  }

  /**
   * Replaces what is typed at the prompt; what is typed on the drawing goes
   * there too. {@link commandLineKey} sends the keys that act on it.
   */
  setCommandLineText(text: string): void {
    this.runtime.setCommandLineText(text)
  }

  /**
   * Types `line` in the command window, key by key, and presses Enter, as a
   * user typing there does: Space is Enter too, except in a text and after
   * the start of a name that holds spaces, so one line holds a command and
   * its answers, as a line of an AutoCAD script file does
   * (`CIRCLE 50,25 10`). Two spaces are two Enters, and an Enter at
   * `Command:` repeats the last command. It stops at the first answer the
   * command window answers with an error, the rest of the line untyped. A
   * line break throws: type each line apart.
   */
  keyIn(line: string): KeyedInLine {
    return this.runtime.keyIn(line)
  }

  /**
   * Runs `work` with the view `width` × `height` CSS pixels, as if the
   * canvas measured that, and gives the view the canvas's size back after
   * it, the camera as `work` left it; nothing is drawn meanwhile. A pick
   * typed at `Select objects:` takes what is within a few pixels, so a
   * script typed inside picks the same objects on any screen.
   */
  withViewSize<T>(width: number, height: number, work: () => T): T {
    return this.runtime.withViewSize(width, height, work)
  }

  /**
   * The Command menu's Cancel, a menu macro's `^C^C`: the running command
   * ends, and one a transparent command interrupted with it, as Escape ends
   * each.
   */
  cancelCommand(): void {
    this.runtime.cancelCommand()
  }

  /**
   * Runs a command as typed at the prompt and confirmed: its name or alias in
   * the command language, or `_` and its global name in any (`_LINE`). Returns
   * false, writing the error on the command line, when no command has the name.
   */
  runCommand(name: string): boolean {
    return this.runtime.runCommand(name)
  }

  /** A preset view from the viewport controls, run as `'_-view _<preset>`. */
  applyViewPreset(preset: ViewPreset): boolean {
    return this.runtime.applyViewPreset(preset)
  }

  /** The navigation bar's Pan and Orbit, run as their macros. Transparent mid-command. */
  navigate(command: "PAN" | "3DORBIT"): boolean {
    return this.runtime.navigate(command)
  }

  /** A member of the navigation bar's Zoom, run as its macro (`'_zoom 2x`). Transparent mid-command. */
  zoom(option: ZoomOption): boolean {
    return this.runtime.zoom(option)
  }

  /**
   * A press on the ViewCube, by what it landed on; its moves and release
   * follow, in the same pixels. The engine tells a click from a drag.
   */
  viewCubePress(target: ViewCubeTarget, screen: Vec2): void {
    this.runtime.viewCubePress(target, screen)
  }

  viewCubeMove(screen: Vec2): void {
    this.runtime.viewCubeMove(screen)
  }

  /** The press let go, at `screen`; `null` when the pointer was lost (cancelled). */
  viewCubeRelease(screen: Vec2 | null): void {
    this.runtime.viewCubeRelease(screen)
  }

  viewCubeRoll(turn: ViewCubeRoll): void {
    this.runtime.viewCubeRoll(turn)
  }

  viewCubeAdjacent(side: ViewCubeSide): void {
    this.runtime.viewCubeAdjacent(side)
  }

  viewCubeHome(): void {
    this.runtime.viewCubeHome()
  }

  setHomeFromCurrentView(): void {
    this.runtime.setHomeFromCurrentView()
  }

  setViewCubeVisible(visible: boolean): void {
    this.runtime.setViewCubeVisible(visible)
  }

  /** The WCS (`null`) or a saved UCS, from the ViewCube's UCS menu. */
  restoreUcs(name: string | null): boolean {
    return this.runtime.restoreUcs(name)
  }

  /** A key in the host's command-line field: whether the engine took it (prevent the browser's). */
  commandLineKey(key: string): boolean {
    return this.runtime.commandLineKey(key)
  }

  /**
   * The command window's close button, as Ctrl+9 hides it: the running
   * command cancelled and `_commandlinehide` written.
   */
  closeCommandLine(): void {
    this.runtime.closeCommandLine()
  }

  /**
   * Runs a command of the command window's Recent Commands
   * (`state.commandLine.recentCommands`), cancelling the running one first.
   */
  runRecentCommand(name: string): boolean {
    return this.runtime.runRecentCommand(name)
  }

  toggleCommandLine(): void {
    this.runtime.toggleCommandLine()
  }

  toggleCommandHistory(): void {
    this.runtime.toggleCommandHistory()
  }

  setCleanScreen(on: boolean): void {
    this.runtime.setCleanScreen(on)
  }

  toggleCleanScreen(): void {
    this.runtime.toggleCleanScreen()
  }

  /**
   * Closes the ribbon from its own right-click menu, as AutoCAD's does: the
   * running command cancelled, `_RibbonClose` written and RIBBONCLOSE run.
   * RIBBON brings it back.
   */
  closeRibbon(): void {
    this.runtime.closeRibbon()
  }

  /** Brings a ribbon tab to the front, by the host's id for it (`state.ribbon.tab`). */
  setRibbonTab(tab: string): void {
    this.runtime.setRibbonTab(tab)
  }

  /**
   * The member a ribbon drop-down shows and runs from now on, by the host's
   * ids for both (`state.ribbon.members`): the one last picked from its list,
   * kept for the session, as AutoCAD keeps it.
   */
  setRibbonMember(dropDown: string, member: string): void {
    this.runtime.setRibbonMember(dropDown, member)
  }

  /**
   * A control of the running command's contextual tab
   * (`state.ribbon.contextual`) acting on it as its prompt would take the
   * value — a field's typed text, a toggle, a path array's Method — or the
   * tab's Close, which ends the command as its eXit does. A value its prompt
   * refuses is put back, nothing said. At `Command:`, the selection's tab
   * acts on the objects selected: Array's as its Properties row would, Hatch
   * Editor's through -HATCHEDIT, as AutoCAD's macros run it.
   */
  editContextualTab(edit: ContextualEdit): void {
    this.runtime.editContextualTab(edit)
  }

  /**
   * A ribbon button that runs a command rather than a tool, as its acad.cuix
   * macro does: Text Style (`'_style`) and Dimension Style (`'_dimstyle`),
   * transparent mid-command; their lists' Manage Text Styles... and Manage
   * Dimension Styles... (`^C^C_STYLE`, `^C^C_DIMSTYLE`); the Properties panel's dialog launcher,
   * PROPERTIES or PROPERTIESCLOSE as Ctrl+1; Annotate's Update
   * (`_-dimstyle _apply`); the UCS's buttons (`_ucs _w`, `_x`, …); and View's
   * UCS Icon and View Cube toggles. A tool's button is {@link setActiveTool}.
   */
  runRibbonButton(button: RibbonButton): void {
    this.runtime.runRibbonButton(button)
  }

  /**
   * The ribbon's Visual Styles gallery: the view's visual style, set as
   * VSCURRENT sets it, with no echo, a step U names `VSCURRENT GROUP`.
   */
  setVisualStyle(style: VisualStyle): void {
    this.runtime.setVisualStyle(style)
  }

  /**
   * The ribbon's Attribute Display drop-down: ATTMODE, with no echo, a step
   * U names `'ATTMODE`.
   */
  setAttributeDisplay(display: AttributeDisplay): void {
    this.runtime.setAttributeDisplay(display)
  }

  /**
   * A point of the state's screen space (the canvas's own pixels: the cursor,
   * the snap override menu, the cycling list) in the page's viewport, where a
   * popup anchored to it is positioned. The canvas does not start at the
   * page's corner, so the two differ.
   */
  clientFromScreen(screen: Vec2): Vec2 {
    const rect = this.canvas.getBoundingClientRect()
    return { x: screen.x + rect.left, y: screen.y + rect.top }
  }

  /** Returns keyboard focus to the drawing surface. */
  focusSurface(): void {
    this.canvas.focus()
  }

  /**
   * Whether the engine's own UI (the dynamic-input box) may take keyboard
   * focus away from `from`. The editor owns the page, so from anywhere but an
   * open menu or modal dialog, which keep their keys (an Escape there taken by
   * the box would end the command), or another field being typed in — the
   * command line, a palette's value: the next render took the rest of what
   * was typed there into the box. An embedded engine only while active, and
   * only from its canvas, its scope or the body — never from the rest of the
   * page, nor from a control beside the canvas that the user tabbed to.
   */
  mayTakeFocus(from: Element | null): boolean {
    if (from?.closest(MENU) || from?.closest(MODAL)) return false
    if (from?.closest(EDITABLE)) return false
    if (this.scope === null) return true
    return (
      this.active &&
      (from === null ||
        from === this.canvas ||
        from === this.scope ||
        from === this.canvas.ownerDocument.body)
    )
  }

  /**
   * The drawing's unit, which lengths are written in (`10.00 mm`): one
   * drawing unit is one of it, so nothing is rescaled.
   */
  setDocumentUnit(unit: LengthUnit): void {
    this.runtime.setDocumentUnit(unit)
  }

  /**
   * How many decimal places lengths are written with.
   */
  setDocumentPrecision(precision: number): void {
    this.runtime.setDocumentPrecision(precision)
  }

  applyDrawingUnits(unit: LengthUnit, precision: number): void {
    this.runtime.applyDrawingUnits(unit, precision)
  }

  setLtScale(ltScale: number): void {
    this.runtime.setLtScale(ltScale)
  }

  setDimScale(scale: number): void {
    this.runtime.setDimScale(scale)
  }

  createDimStyle(name?: string, basedOn?: string, makeCurrent = true): string {
    return this.runtime.createDimStyle(name, basedOn, makeCurrent)
  }

  updateDimStyle(id: string, patch: Partial<Omit<DimStyle, "id">>): void {
    this.runtime.updateDimStyle(id, patch)
  }

  /**
   * Makes a dimension style the one new dimensions take.
   */
  setCurrentDimStyle(id: string): void {
    this.runtime.setCurrentDimStyle(id)
  }

  removeDimStyle(id: string): boolean {
    return this.runtime.removeDimStyle(id)
  }

  setSelectionDimStyle(id: string): void {
    this.runtime.setSelectionDimStyle(id)
  }

  /**
   * The ribbon's Dimension Style list: with dimensions or leaders selected
   * they take the style, in one undo step; else it becomes current
   * (`state.dimStyleControl` is what the list shows).
   */
  applyDimStyleControl(id: string): void {
    this.runtime.applyDimStyleControl(id)
  }

  createTextStyle(name?: string, basedOn?: string, makeCurrent = true): string {
    return this.runtime.createTextStyle(name, basedOn, makeCurrent)
  }

  updateTextStyle(id: string, patch: Partial<Omit<TextStyle, "id">>): void {
    this.runtime.updateTextStyle(id, patch)
  }

  /**
   * Makes a text style the one new text takes.
   */
  setCurrentTextStyle(id: string): void {
    this.runtime.setCurrentTextStyle(id)
  }

  removeTextStyle(id: string): boolean {
    return this.runtime.removeTextStyle(id)
  }

  setSelectionTextStyle(id: string): void {
    this.runtime.setSelectionTextStyle(id)
  }

  /**
   * The ribbon's Text Style list, as its layer drop-down: with text objects
   * selected they take the style, in one undo step; else it becomes current
   * (`state.textStyleControl` is what the list shows).
   */
  applyTextStyleControl(id: string): void {
    this.runtime.applyTextStyleControl(id)
  }

  /** Shows or hides a style dialog; closed, its STYLE or DIMSTYLE run ends. */
  setStyleDialog(dialog: StyleDialog | null): void {
    this.runtime.setStyleDialog(dialog)
  }

  /** The name New would give a style copied from `basedOn`, unmade. */
  proposedStyleName(table: StyleDialog, basedOn?: string): string {
    return this.runtime.proposedStyleName(table, basedOn)
  }

  /** Opens a palette, the others as they are. */
  showPalette(id: PaletteId): void {
    this.runtime.showPalette(id)
  }

  /** Closes a palette, the others as they are: its Close. */
  closePalette(id: PaletteId): void {
    this.runtime.closePalette(id)
  }

  /** A palette's trigger: closes it while it shows, else opens it. */
  togglePalette(id: PaletteId): void {
    this.runtime.togglePalette(id)
  }

  setUnitsDialog(open: boolean): void {
    this.runtime.setUnitsDialog(open)
  }

  /** Shows or hides the Point Style dialog; closing it ends PTYPE. */
  setPointStyleDialog(open: boolean): void {
    this.runtime.setPointStyleDialog(open)
  }

  /**
   * The Loft Settings dialog's answer: OK with what it holds (LOFT lofts
   * with it and ends, no variable written), or null for Cancel (LOFT asks
   * its options again).
   */
  answerLoftSettings(choice: LoftSettings | null): void {
    this.runtime.answerLoftSettings(choice)
  }

  /** The Point Style dialog's OK: PDMODE and PDSIZE, one step. */
  applyPointStyle(mode: number, size: number): void {
    this.runtime.applyPointStyle(mode, size)
  }

  /** The Save Drawing As dialog's Cancel: SAVEAS, SAVE or DXFOUT ends, writing nothing. */
  setSaveAsDialog(open: boolean): void {
    this.runtime.setSaveAsDialog(open)
  }

  /**
   * The Save Drawing As dialog's Save: the drawing, or a DXF with DXF
   * Options, through the file transport. Resolves once written, or once
   * Select objects is asking for the set.
   */
  saveAs(choice: SaveAsChoice): Promise<void> {
    return this.runtime.saveAs(choice)
  }

  openDrawingUnits(): void {
    this.runtime.openDrawingUnits()
  }

  openDrawingUnitsFromMenu(): void {
    this.runtime.openDrawingUnitsFromMenu()
  }

  runFileButton(
    bar: "quickAccess" | "applicationMenu",
    button: "new" | "open" | "save" | "saveAs"
  ): void {
    this.runtime.runFileButton(bar, button)
  }

  closeLockedObjectsDialog(): void {
    this.runtime.closeLockedObjectsDialog()
  }

  answerUnsavedText(answer: "yes" | "no" | "cancel"): void {
    this.runtime.answerUnsavedText(answer)
  }

  /**
   * Answers `Multiline Text - Text Style Change`
   * (`state.textStyleChangeDialog`): Yes applies the style Text Editor's
   * gallery picked, No leaves the text as it was.
   */
  answerTextStyleChange(answer: "yes" | "no"): void {
    this.runtime.answerTextStyleChange(answer)
  }

  /**
   * Inserts a block as the Blocks palette's click does: -INSERT past its
   * name, asking what the palette's Options leave to ask
   * (`state.blockInsert`).
   */
  insertBlock(id: string): void {
    this.runtime.insertBlock(id)
  }

  /** The Blocks palette's view: icons of a size, or a list. */
  setBlocksView(view: BlocksView): void {
    this.runtime.setBlocksView(view)
  }

  /**
   * The Blocks palette's Options: whether the insertion point, the scale or
   * the rotation is asked when a block is inserted, and Scale's Uniform
   * Scale.
   */
  setBlockInsertCheck(check: BlockInsertCheck, on: boolean): void {
    this.runtime.setBlockInsertCheck(check, on)
  }

  /**
   * Types a value of the Blocks palette's Options — the insertion point's X,
   * Y and Z in the UCS, the scales, the angle in degrees — read as the
   * command line reads one. False, the value unchanged, where it is none.
   */
  setBlockInsertValue(field: BlockInsertField, text: string): boolean {
    return this.runtime.setBlockInsertValue(field, text)
  }

  /**
   * Deletes the block definitions named, or every one, that nothing in the
   * drawing uses: PURGE's Blocks, one undo step. Returns how many went.
   */
  purgeBlocks(ids?: readonly string[]): number {
    return this.runtime.purgeBlocks(ids)
  }

  /**
   * A block's thumbnail, framed in `width`×`height` pixels, as a scene for a
   * presenter. Null for an unknown or empty block.
   */
  buildBlockPreview(id: string, width: number, height: number): Scene | null {
    return this.runtime.buildBlockPreview(id, width, height)
  }

  /**
   * A swatch of a hatch pattern (a name in `HATCH_PATTERNS`), `size` px
   * square, as a scene for a presenter: Hatch Creation's gallery. Null for
   * a pattern this build has not.
   */
  buildHatchSwatch(pattern: string, size: number): Scene | null {
    return this.runtime.buildHatchSwatch(pattern, size)
  }

  toggleLineweightDisplay(): void {
    this.runtime.toggleLineweightDisplay()
  }

  /**
   * The drawing as the text of a drawing file: versioned JSON, in world
   * coordinates, what SAVE writes and {@link loadDrawing} reads.
   */
  serializeDrawing(): string {
    return this.runtime.serializeDrawing()
  }

  /**
   * The name SAVE gives the file, `drawing-<date>.ecad.json` with `drawing`
   * in the command language (`dibujo-` in Spanish).
   */
  suggestedFileName(): string {
    return this.runtime.suggestedFileName()
  }

  /**
   * Replaces the drawing with a drawing file's text, framed in the view, with
   * an empty undo history; the store is written at once. Throws an `Error`
   * whose message is for the user when the text is no drawing or is from a
   * newer version.
   */
  loadDrawing(text: string): void {
    this.runtime.loadDrawing(text)
  }

  /**
   * SAVE: hands the drawing file to the file transport, a download in the
   * browser.
   */
  saveDrawingToFile(): void {
    this.runtime.saveDrawingToFile()
  }

  /**
   * OPEN: asks the file transport for a file, a file picker in the browser,
   * and loads it — a drawing or a DXF; with `["dxf"]`, DXFIN, a DXF alone.
   * Never rejects: a cancelled pick does nothing and a bad file is reported on
   * the command line.
   */
  openDrawingFromFile(kinds?: readonly FileKind[]): Promise<void> {
    return this.runtime.openDrawingFromFile(kinds)
  }

  /**
   * Opens a file the host already holds, as OPEN opens the one it picks: a
   * file dropped on a page, or handed over by another page. Its name tells a
   * DXF, or its first group when it has none; what a DXF holds that the
   * model has not, or a file that is no drawing, is said on the command
   * line. Never rejects.
   */
  openFile(
    file: OpenedFile | string,
    kinds?: readonly FileKind[]
  ): Promise<void> {
    return this.runtime.openFile(file, kinds)
  }

  /**
   * The drawing as a DXF, handed back with no command: no Save Drawing As
   * dialog, no line on the command line, no undo step. What DXFOUT writes,
   * an AutoCAD 2018 ASCII DXF at 16 decimal places unless `options` say
   * otherwise, with what the file could not hold counted. Rejects for a
   * version it does not write.
   */
  writeDxf(options?: DxfWriteOptions): Promise<WrittenDxf> {
    return this.runtime.writeDxf(options)
  }

  /**
   * PASTECLIP: reads the clipboard and starts placing what was copied there.
   */
  pasteFromClipboard(): Promise<void> {
    return this.runtime.pasteFromClipboard()
  }

  /**
   * Ctrl+A: selects every object that can be, the running command ended.
   */
  selectAll(): void {
    this.runtime.selectAll()
  }

  /**
   * Stops listening to the page and drawing, and writes a change still
   * waiting for the store. Call it when the canvas goes away.
   */
  dispose(): void {
    this.disposed = true
    this.resizeObserver.disconnect()
    this.detachEvents()
    this.runtime.dispose()
  }

  private scheduleFrame(): void {
    if (this.frame !== null || this.disposed) return
    this.frame = requestAnimationFrame(() => {
      this.frame = null
      this.draw()
    })
  }

  private draw(): void {
    if (this.disposed) return
    this.presenter.draw(this.ctx, this.runtime.buildScene(), this.dpr)
  }

  // Resizing the backing store clears it, and ResizeObserver runs after layout
  // but before paint: left to the next animation frame, the redraw lands one
  // paint late and every resize of the side panel flashes an empty canvas.
  private onResize = (): void => {
    this.syncSize()
    if (this.frame !== null) cancelAnimationFrame(this.frame)
    this.frame = null
    this.draw()
  }

  private syncSize(): void {
    const rect = this.canvas.getBoundingClientRect()
    const cssWidth = Math.max(1, Math.round(rect.width))
    const cssHeight = Math.max(1, Math.round(rect.height))
    this.dpr = window.devicePixelRatio || 1

    this.canvas.width = Math.round(cssWidth * this.dpr)
    this.canvas.height = Math.round(cssHeight * this.dpr)
    this.runtime.setViewSize(cssWidth, cssHeight)
  }

  private attachEvents(): void {
    const c = this.canvas
    c.tabIndex = 0 // make the canvas focusable so it receives key events
    c.addEventListener("pointerdown", this.onPointerDown)
    c.addEventListener("pointermove", this.onPointerMove)
    c.addEventListener("pointerup", this.onPointerUp)
    c.addEventListener("pointerleave", this.onPointerLeave)
    c.addEventListener("dblclick", this.onDoubleClick)
    c.addEventListener("wheel", this.onWheel, { passive: false })
    // Suppress the native context menu at the document level, not just on the
    // canvas: once a menu at the cursor opens (the shortcut menu, or the
    // object-snap override menu on Shift+right-click) its
    // portalled backdrop sits over the canvas, so the OS `contextmenu` event —
    // which fires on right-button *release* on Windows — targets the backdrop,
    // not the canvas. A canvas-only listener would miss it and Windows' menu
    // would still pop. The document-level handler leaves editable fields alone.
    c.ownerDocument.addEventListener("contextmenu", this.onContextMenu)
    // Keyboard shortcuts (Escape, F8, Ctrl+Z, ...) listen at the document level
    // so they work regardless of which element holds focus. Relying on canvas
    // focus was fragile: acquiring a tracking point (or picking a tool from the
    // toolbar) leaves focus off the canvas, so Escape could not cancel the
    // command or clear tracking references. The handler skips keys aimed at the
    // dynamic-input box, which handles its own Enter/Escape.
    c.ownerDocument.addEventListener("keydown", this.onKeyDown)
    c.ownerDocument.addEventListener("keyup", this.onKeyUp)
    // A page closed or navigated away never unmounts its engine, so the
    // autosave's debounce would die with it: write it as the page goes.
    // `visibilitychange` is the last event a mobile browser reliably fires
    // before discarding a page; `pagehide` covers a desktop unload.
    c.ownerDocument.addEventListener(
      "visibilitychange",
      this.onVisibilityChange
    )
    c.ownerDocument.defaultView?.addEventListener("pagehide", this.onPageHide)
    if (this.scope) {
      // Capture, so a press whose own handler stops it still moves the user's
      // attention in or out of the embedded engine.
      c.ownerDocument.addEventListener("pointerdown", this.onPagePress, true)
      c.ownerDocument.addEventListener("focusin", this.onPageFocus)
    }
  }

  private detachEvents(): void {
    const c = this.canvas
    c.removeEventListener("pointerdown", this.onPointerDown)
    c.removeEventListener("pointermove", this.onPointerMove)
    c.removeEventListener("pointerup", this.onPointerUp)
    c.removeEventListener("pointerleave", this.onPointerLeave)
    c.removeEventListener("dblclick", this.onDoubleClick)
    c.removeEventListener("wheel", this.onWheel)
    c.ownerDocument.removeEventListener("contextmenu", this.onContextMenu)
    c.ownerDocument.removeEventListener("keydown", this.onKeyDown)
    c.ownerDocument.removeEventListener("keyup", this.onKeyUp)
    c.ownerDocument.removeEventListener(
      "visibilitychange",
      this.onVisibilityChange
    )
    c.ownerDocument.defaultView?.removeEventListener(
      "pagehide",
      this.onPageHide
    )
    c.ownerDocument.removeEventListener("pointerdown", this.onPagePress, true)
    c.ownerDocument.removeEventListener("focusin", this.onPageFocus)
  }

  private onVisibilityChange = (): void => {
    if (this.canvas.ownerDocument.visibilityState === "hidden") {
      this.runtime.flushAutosave()
    }
  }

  private onPageHide = (): void => {
    this.runtime.flushAutosave()
  }

  private onPagePress = (e: PointerEvent): void => {
    this.active = this.withinScope(e.target)
  }

  private onPageFocus = (e: FocusEvent): void => {
    this.active = this.withinScope(e.target)
  }

  private withinScope(target: EventTarget | null): boolean {
    return (
      this.scope !== null &&
      target instanceof Node &&
      this.scope.contains(target)
    )
  }

  /**
   * Which key targets an embedded engine hears while it is active: its canvas,
   * and the body — where focus falls when a focused field unmounts, as the
   * dynamic-input box does when OFFSET moves from its distance to picking.
   * Fields inside the scope are left to the editor's rule in `onKeyDown`; any
   * other control there (a button beside the canvas) keeps Enter, Space and Tab.
   */
  private hearsKeysFrom(target: HTMLElement | null): boolean {
    if (!this.active || target === null) return false
    if (target === this.canvas || target === this.scope) return true
    if (target === this.canvas.ownerDocument.body) return true
    return this.withinScope(target) && target.closest(EDITABLE) !== null
  }

  private screenFromEvent(e: PointerEvent | WheelEvent): Vec2 {
    const rect = this.canvas.getBoundingClientRect()
    return { x: e.clientX - rect.left, y: e.clientY - rect.top }
  }

  private pointerData(e: PointerEvent): PointerEventData {
    return {
      screen: this.screenFromEvent(e),
      button: e.button,
      shiftKey: e.shiftKey,
      ctrlKey: e.ctrlKey,
      altKey: e.altKey,
    }
  }

  private onPointerDown = (e: PointerEvent): void => {
    this.canvas.focus()
    // The wheel button's autoscroll and the right button's own press never
    // run: they pan and open the shortcut menu.
    if (e.button === 1 || e.button === 2) e.preventDefault()
    this.activePointerId = e.pointerId
    this.canvas.setPointerCapture(e.pointerId)
    this.runtime.pointerDown(this.pointerData(e))
  }

  private onPointerMove = (e: PointerEvent): void => {
    this.runtime.pointerMove(this.pointerData(e))
  }

  private onPointerUp = (e: PointerEvent): void => {
    this.runtime.pointerUp(this.pointerData(e))
    this.releasePointer(e.pointerId)
  }

  // AutoCAD's frozen cursor only where the engine owns the page: embedded in
  // one, its crosshair would stay in a figure the reader has moved past. And
  // only for a mouse: a finger or a pen lifted leaves too, after every tap.
  private onPointerLeave = (e: PointerEvent): void => {
    this.runtime.pointerLeave(this.scope === null && e.pointerType === "mouse")
  }

  private onDoubleClick = (e: MouseEvent): void => {
    const rect = this.canvas.getBoundingClientRect()
    this.runtime.doubleClick({
      screen: { x: e.clientX - rect.left, y: e.clientY - rect.top },
      button: e.button,
      shiftKey: e.shiftKey,
      ctrlKey: e.ctrlKey,
      altKey: e.altKey,
    })
  }

  private onWheel = (e: WheelEvent): void => {
    // WHY: AutoCAD zooms on every wheel turn over the drawing, but an engine
    // embedded in a page that scrolls would trap the scroll of anyone passing
    // over it. Until it is in use the wheel stays the page's.
    if (!this.active) return
    e.preventDefault()
    // WHY in pixels: the runtime zooms by the pixel (VIEW-D60), and Firefox
    // reports a mouse's notches in lines; a line is 100/3 px and a page the
    // view's height, as Chrome converts them.
    const unit =
      e.deltaMode === DOM_DELTA_LINE
        ? 100 / 3
        : e.deltaMode === DOM_DELTA_PAGE
          ? this.runtime.viewport.height
          : 1
    this.runtime.wheel({
      screen: this.screenFromEvent(e),
      deltaY: e.deltaY * unit,
    })
  }

  private onContextMenu = (e: MouseEvent): void => {
    // Right-click is Enter or AutoCAD's shortcut menu, and Shift+right-click
    // opens the object-snap override menu, so the native menu is never wanted
    // over the drawing surface or those menus. Editable fields keep their native menu (e.g. paste), and
    // so does the rest of a page the engine is only embedded in.
    const target = e.target as HTMLElement | null
    if (target?.closest(EDITABLE)) return
    if (this.scope && !this.withinScope(target)) return
    e.preventDefault()
  }

  // Unfiltered, unlike keydown: a Shift let go anywhere has stopped removing.
  private onKeyUp = (e: KeyboardEvent): void => {
    this.runtime.keyUp({
      key: e.key,
      shiftKey: e.shiftKey,
      ctrlKey: e.ctrlKey,
      altKey: e.altKey,
    })
  }

  private onKeyDown = (e: KeyboardEvent): void => {
    const target = e.target as HTMLElement | null
    // WHY: AutoCAD takes every key while its window has focus. Embedded in a
    // page, that would take the page's keyboard, so keys count only while the
    // engine is in use. The runtime's routing order is untouched: this, like
    // the field rule below, decides only whether a key reaches it at all.
    if (this.scope && !this.hearsKeysFrom(target)) return
    // A modal dialog (UNITS) takes every key, as AutoCAD's do: its lists'
    // arrows and letters must not reach the command prompt.
    if (target?.closest(MODAL)) return
    // So does an open menu or list: its arrows, Enter and letters are its
    // own, or the arrows would recall commands and the Enter that chose an
    // item would repeat the last one (an Enter picking a layer's linetype ran
    // the U typed before).
    if (target?.closest(MENU)) return
    // Keys typed into editable UI (the dynamic-input box) belong to that field,
    // which handles its own Enter/Escape/typing — don't hijack them here. Two
    // exceptions are global and must work wherever focus sits, as in AutoCAD:
    // function keys (F8 Ortho, F10 Polar, ...) and the global Ctrl shortcuts,
    // which also have to be swallowed so the browser's own action (its
    // Save/Open dialogs, switching tabs, resetting the zoom) never runs.
    const inEditable = !!target?.closest(EDITABLE)
    if (inEditable && !/^F\d+$/.test(e.key) && !isGlobalShortcut(e)) {
      return
    }
    const data: KeyEventData = {
      key: shortcutKey(e),
      shiftKey: e.shiftKey,
      ctrlKey: e.ctrlKey,
      altKey: e.altKey,
    }
    const consumed = this.runtime.keyDown(data)
    // A key the runtime passes on — Space confirming a selection set, an arrow
    // mid-command — does nothing in the editor, whose page cannot scroll. A
    // page an engine is embedded in can, and would, while the user draws.
    if (consumed || (this.scope && SCROLL_KEYS.has(e.key))) e.preventDefault()
  }

  private releasePointer(pointerId: number): void {
    if (this.activePointerId === pointerId) {
      try {
        this.canvas.releasePointerCapture(pointerId)
      } catch {
        // capture may already be gone; ignore
      }
      this.activePointerId = null
    }
  }
}

/** `WheelEvent.deltaMode`'s lines and pages (the class is the browser's, not Node's). */
const DOM_DELTA_LINE = 1
const DOM_DELTA_PAGE = 2

/** Elements whose keys and context menu belong to the text in them. */
const EDITABLE = 'input, textarea, select, [contenteditable="true"]'

/** A modal dialog, which keeps its keys to itself. */
const MODAL = '[role="dialog"][aria-modal="true"]'

/**
 * An open menu (the shortcut menu, the status bar's, the application menu)
 * or a drop-down's open list (a palette's Linetype, the ribbon's layers).
 */
const MENU = '[role="menu"], [role="listbox"]'

/** Keys whose default action scrolls the page. */
const SCROLL_KEYS = new Set([
  " ",
  "ArrowUp",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "PageUp",
  "PageDown",
  "Home",
  "End",
])

/**
 * Ctrl+S / Ctrl+O, the window shortcuts Ctrl+9 (command line), Ctrl+0
 * (Clean Screen) and Ctrl+1 (Properties), and Ctrl+L (Ortho, as F8 is taken
 * from a field). WHY Ctrl+L can be taken: Chrome does not reserve it, its
 * IDC_FOCUS_LOCATION being absent from `kReservedCommandIds`
 * (`chrome/browser/ui/accelerator_table.cc`, chromium 7f7e075), so the page
 * receives it first. The other Ctrl combos stay
 * unforwarded from editable fields on purpose (a global undo mid-draw desyncs
 * the running tool), but these are safe from anywhere and the browser must
 * not handle them.
 *
 * The clipboard shortcuts must **never** join this list: Ctrl+C / Ctrl+X /
 * Ctrl+V / Ctrl+A inside a dynamic-input box or a layer name belong to that
 * text, and taking them would break copying a value out of the drawing's own UI.
 */
function isGlobalShortcut(e: KeyboardEvent): boolean {
  if (!e.ctrlKey || e.altKey) return false
  return GLOBAL_CTRL_KEYS.has(shortcutKey(e).toLowerCase())
}

const GLOBAL_CTRL_KEYS = new Set(["s", "o", "9", "0", "1", "l"])

/**
 * The key a Ctrl combination names. WHY: with a layout that is not latin —
 * Arabic, Greek, Cyrillic — Ctrl+Z arrives with that layout's letter in
 * `e.key`, and a desktop accelerator, AutoCAD's included, does not depend on
 * the layout: the physical key (`e.code`) decides, as the platform's own
 * shortcuts do. Only under Ctrl — typed text is taken exactly as typed, so
 * LINE typed on an Arabic layout is an unknown command, as in AutoCAD.
 * Ctrl with Alt is Windows' AltGr, which types (`@` is AltGr+Q in German):
 * its key is the character, never the physical one.
 */
function shortcutKey(e: KeyboardEvent): string {
  if (
    !e.ctrlKey ||
    e.altKey ||
    e.key.length !== 1 ||
    /^[A-Za-z0-9]$/.test(e.key)
  ) {
    return e.key
  }
  const letter = /^Key([A-Z])$/.exec(e.code)?.[1]
  if (letter) return e.shiftKey ? letter : letter.toLowerCase()
  return /^Digit([0-9])$/.exec(e.code)?.[1] ?? e.key
}
