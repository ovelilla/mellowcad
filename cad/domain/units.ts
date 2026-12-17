import type { AttributeDisplay, TextJustify } from "./entityTypes"
import { COLOR_BYLAYER, EntityColor } from "./colors"
import { LINETYPE_BYLAYER, LinetypeId } from "./linetypes"
import { LINEWEIGHT_BYLAYER, Lineweight } from "./lineweights"
import { NamedUcs, OrthographicUcs, Ucs, WORLD_UCS } from "./ucs"
import { DEFAULT_TEXT_HEIGHT } from "./textStyles"
import {
  DEFAULT_HATCH_ANGLE,
  DEFAULT_HATCH_PATTERN_ID,
  DEFAULT_HATCH_SCALE,
} from "./hatchPatterns"
import { Vec2 } from "../geometry/Vec2"
import { Vec3 } from "../geometry/Vec3"

/**
 * Document-level unit configuration. One *world unit* equals one *document
 * unit*, so geometry is stored unit-agnostically and the unit is used for
 * display and for interpreting typed input (dynamic input, dimensions, ...).
 * The decimal precision controls how measurements are formatted.
 */
export enum LengthUnit {
  Millimeter = "mm",
  Centimeter = "cm",
  Meter = "m",
}

export interface DocumentSettings {
  readonly unit: LengthUnit
  readonly precision: number
  /** AUPREC: the decimal places angles are written with, apart from lengths'. */
  readonly anglePrecision: number
  /** Global linetype scale (AutoCAD's LTSCALE): multiplies every dash pattern. */
  readonly ltScale: number
  /** Whether lineweights are drawn at their real thickness (AutoCAD's LWDISPLAY). */
  readonly lwDisplay: boolean
  /** ATTMODE, which AutoCAD saves in the drawing. */
  readonly attributeDisplay: AttributeDisplay
  /** The current UCS (UCSORG, UCSXDIR), saved in the drawing. */
  readonly ucs: Ucs
  /** UCSNAME: the saved UCS the current one was restored from, until it changes. */
  readonly ucsName: string | null
  /** The orthographic UCS the current one was set as (`*TOP*`), until it changes. */
  readonly ucsOrthographic: OrthographicUcs | null
  /** The UCS table: every UCS saved by name. */
  readonly namedUcs: readonly NamedUcs[]
  /** The VIEW table: every view saved by name (-VIEW Save and Window). */
  readonly namedViews: readonly NamedView[]
  /** UCSICON: bit 1 shows the icon, bit 2 puts it at the origin when in view. */
  readonly ucsIcon: UcsIconSetting
  /** ELEVATION: the Z above the UCS's XY plane of a point given without one. */
  readonly elevation: number
  /** THICKNESS: the extrusion LINE, CIRCLE, ARC, PLINE and POLYGON give what they draw. */
  readonly thickness: number
  /** NAVVCUBEDISPLAY and the ViewCube's Home view, both saved in the drawing. */
  readonly viewCube: ViewCubeSetting
  /** CECOLOR: the colour new objects take, a hex value or ByLayer. */
  readonly currentColor: EntityColor | typeof COLOR_BYLAYER
  /** CELTYPE: the linetype new objects take, a linetype's name or ByLayer. */
  readonly currentLinetype: LinetypeId | typeof LINETYPE_BYLAYER
  /** CELTSCALE: the linetype scale new objects take as their own, above 0. */
  readonly currentLinetypeScale: number
  /** CELWEIGHT: the lineweight new objects take, in millimetres, or ByLayer. */
  readonly currentLineweight: Lineweight | typeof LINEWEIGHT_BYLAYER
  /** FILLMODE: whether wide polylines are drawn filled or as their outline. */
  readonly fillMode: boolean
  /** PLINEWID: the width PLINE starts with, the last one it was left at. */
  readonly polylineWidth: number
  /** FILLETRAD: the radius FILLET rounds with. */
  readonly filletRadius: number
  /** SPLINETYPE: PEDIT Spline's curve, 5 quadratic or 6 cubic. */
  readonly splineType: 5 | 6
  /** SPLINESEGS: PEDIT Spline's points per span, arcs through them when negative, never 0. */
  readonly splineSegments: number
  /** SURFTYPE: PEDIT Smooth surface's surface, 5 quadratic, 6 cubic or 8 Bezier. */
  readonly surfaceType: 5 | 6 | 8
  /** SURFU and SURFV: its density along M and N, 0 to 200 (under 2 smooths at 2). */
  readonly surfaceU: number
  readonly surfaceV: number
  /** ISOLINES: the lines drawn across each curved face of a solid, 0 to 2047. */
  readonly isolines: number
  /** VSCURRENT: how the view draws solids, saved in the drawing (its viewport's, visualstyle/v03). */
  readonly visualStyle: VisualStyle
  /** PDMODE: the figure every point object shows (0 a dot, 2 a plus, 3 a cross, 4 a tick; +32 a circle, +64 a square). */
  readonly pointMode: number
  /** PDSIZE: its size, absolute when positive, else a percentage of the view's height (0 is 5). */
  readonly pointSize: number
  /**
   * WIPEOUTFRAME: a wipeout's frame shown and plotted (1, a new drawing's),
   * hidden (0), or shown and not plotted (2); saved in the drawing.
   */
  readonly wipeoutFrame: 0 | 1 | 2
  /**
   * IMAGEFRAME: an image's frame shown and plotted (1, a new drawing's),
   * hidden (0), or shown and not plotted (2); saved in the drawing.
   */
  readonly imageFrame: 0 | 1 | 2
  /** FILLETRAD3D: the radius FILLETEDGE rounds with, the last one it made. */
  readonly filletRadius3d: number
  /**
   * LOFT's settings, saved in the drawing (the help; loft/l28, l31): LOFTNORMALS
   * 0 Ruled, 1 Smooth Fit, 2–5 normal to the start, end, both or all sections,
   * 6 the draft angles; LOFTANG1 and LOFTANG2 the draft angles (radians, in
   * `[0, 2π)`), LOFTMAG1 and LOFTMAG2 their magnitudes (≥ 0); LOFTPARAM's bits
   * 1 no twist, 2 align direction, 4 simplify, 8 close, 16 periodic.
   */
  readonly loftNormals: number
  readonly loftAngle1: number
  readonly loftAngle2: number
  readonly loftMagnitude1: number
  readonly loftMagnitude2: number
  readonly loftParam: number
  /** CHAMFERA: CHAMFER's first distance. */
  readonly chamferDistance1: number
  /** CHAMFERB: CHAMFER's second distance. */
  readonly chamferDistance2: number
  /** TEXTSIZE: the height TEXT, MTEXT and ATTDEF offer, the last one given. */
  readonly textSize: number
  /** TEXT's justification, the last one chosen, which AutoCAD saves too (rectang/p311). */
  readonly textJustify: TextJustify
  /**
   * TEXT's last rotation, the next one's `<default>`, in radians from the UCS
   * X axis. Per drawing and never saved (rectang/p311), but U takes it back
   * (text/p127), so it lives here and the file leaves it out.
   */
  readonly textRotation: number
  /**
   * HATCH's HPNAME as typed (`_ANSI31`, probe hatch/p248), HPSCALE and HPANG
   * (radians from the UCS X axis), which the next hatch takes. Per drawing and
   * never saved (rectang/p303), but U takes them back with the run that set
   * them (hatch/p242, p243), so they live here and the file leaves them out.
   */
  readonly hatchPatternName: string
  readonly hatchPatternScale: number
  readonly hatchPatternAngle: number
  /** ORTHOMODE (F8). */
  readonly orthoMode: boolean
  /** SNAPMODE (F9). */
  readonly snapMode: boolean
  /** SNAPUNIT: the snap lattice's X and Y spacing. */
  readonly snapUnit: Vec2
  /** GRIDMODE (F7). */
  readonly gridMode: boolean
}

/** The drafting aids AutoCAD saves in the drawing. */
export type DraftingModes = Pick<
  DocumentSettings,
  "orthoMode" | "snapMode" | "snapUnit" | "gridMode"
>

/** The visual styles built: AutoCAD's 2D Wireframe, Hidden and Conceptual. */
export type VisualStyle = "2dWireframe" | "hidden" | "conceptual"

export const VISUAL_STYLES: readonly VisualStyle[] = [
  "2dWireframe",
  "hidden",
  "conceptual",
]

export interface UcsIconSetting {
  readonly visible: boolean
  readonly atOrigin: boolean
}

export interface ViewCubeSetting {
  /**
   * NAVVCUBEDISPLAY 3 shown. Its bits are per kind of visual style, and OFF
   * clears the current one's: 2027 writes 1 under 2D Wireframe (view/p262).
   * With no visual styles here, one flag.
   */
  readonly visible: boolean
  /** The Home view, in the WCS, or `null` for the default "Top/Left/Front" one. */
  readonly home: SavedView | null
}

/** A view's orientation in the WCS: where it looks from and what it draws up. */
export interface SavedView {
  /** Unit vector from the target towards the viewer. */
  readonly direction: Vec3
  /** Unit vector square to it, drawn pointing up. */
  readonly up: Vec3
}

/**
 * A view saved by name, as AutoCAD's VIEW table keeps one: what Restore
 * brings back, whatever the window's size then.
 */
export interface NamedView {
  readonly name: string
  /** The WCS point at the view's centre, on the plane through the origin facing the viewer. */
  readonly center: Vec3
  /** The height and width it shows, in drawing units: Restore fits both. */
  readonly height: number
  readonly width: number
  /** Unit vector from the target towards the viewer. */
  readonly direction: Vec3
  /** Unit vector square to it, drawn pointing right: the twist. */
  readonly right: Vec3
  /** The UCS saved with it (UCSVIEW 1), `null` for a Window's, which saves none (view/x090). */
  readonly ucs: SavedViewUcs | null
  /** The visual style current when it was saved (solid-inquiry/p212). */
  readonly visualStyle: VisualStyle
}

/** A named view's UCS, with the name and orthographic kind it had then. */
export interface SavedViewUcs {
  readonly ucs: Ucs
  readonly name: string | null
  readonly orthographic: OrthographicUcs | null
}

export const DEFAULT_DOCUMENT_SETTINGS: DocumentSettings = {
  unit: LengthUnit.Millimeter,
  // WHY 2, not acadiso.dwt's LUPREC 4: a starting drawing's precision is the
  // template's choice, not a command's behaviour — every length's `<…>` and
  // report follows the drawing's precision as AutoCAD's follows LUPREC (not
  // LTSCALE's factor, `%.4f` always: properties/p234), and UNITS sets 4 for
  // AutoCAD's look.
  precision: 2,
  // AutoCAD's AUPREC starts at 0 in acadiso.dwt as in acad.dwt: `<90>`.
  anglePrecision: 0,
  ltScale: 1,
  // WHY on, where AutoCAD's LWDISPLAY starts at 0 (probe line/p204): with no
  // layouts or plotting here, the screen is the only place a lineweight shows.
  lwDisplay: true,
  attributeDisplay: "normal",
  ucs: WORLD_UCS,
  ucsName: null,
  ucsOrthographic: null,
  namedUcs: [],
  namedViews: [],
  ucsIcon: { visible: true, atOrigin: true },
  elevation: 0,
  thickness: 0,
  viewCube: { visible: true, home: null },
  currentColor: COLOR_BYLAYER,
  currentLinetype: LINETYPE_BYLAYER,
  currentLinetypeScale: 1,
  currentLineweight: LINEWEIGHT_BYLAYER,
  fillMode: true,
  polylineWidth: 0,
  // acadiso.dwt's FILLETRAD, CHAMFERA, CHAMFERB, TEXTSIZE, SNAPUNIT and
  // GRIDMODE (rectang/p302, p303, p304).
  filletRadius: 0,
  // Saved in the drawing: OPEN brings back what was set (pedit/p181).
  splineType: 6,
  splineSegments: 8,
  // Saved in the drawing: AutoCAD's DXF header holds them (mesh/f01).
  surfaceType: 6,
  surfaceU: 6,
  surfaceV: 6,
  // Saved in the drawing (solid/v02, v03).
  isolines: 4,
  visualStyle: "2dWireframe",
  // Saved in the drawing, 0 and 0 in acadiso.dwt (point/p01).
  pointMode: 0,
  pointSize: 0,
  wipeoutFrame: 1,
  imageFrame: 1,
  // Saved in the drawing (filletedge/f01: 1 at first; an OPEN keeps it).
  filletRadius3d: 1,
  loftNormals: 1,
  loftAngle1: Math.PI / 2,
  loftAngle2: Math.PI / 2,
  loftMagnitude1: 0,
  loftMagnitude2: 0,
  loftParam: 7,
  chamferDistance1: 0,
  chamferDistance2: 0,
  textSize: DEFAULT_TEXT_HEIGHT,
  textJustify: "left",
  textRotation: 0,
  hatchPatternName: DEFAULT_HATCH_PATTERN_ID,
  hatchPatternScale: DEFAULT_HATCH_SCALE,
  hatchPatternAngle: DEFAULT_HATCH_ANGLE,
  orthoMode: false,
  snapMode: false,
  snapUnit: { x: 10, y: 10 },
  gridMode: true,
}

export const LENGTH_UNITS: LengthUnit[] = [
  LengthUnit.Millimeter,
  LengthUnit.Centimeter,
  LengthUnit.Meter,
]

/**
 * LUPREC's choices as the Drawing Units dialog lists them in Decimal units,
 * indexed by the places they stand for: `0`, `0.0` … `0.00000000`.
 */
export const LENGTH_PRECISIONS: readonly string[] = Array.from(
  { length: 9 },
  (_, places) => (0).toFixed(places)
)

export function unitSuffix(unit: LengthUnit): string {
  return unit
}

export function formatLength(
  value: number,
  settings: DocumentSettings
): string {
  const text = value.toFixed(settings.precision)
  // AutoCAD writes a value that rounds to zero unsigned, where toFixed keeps
  // the sign: -0.00004 is 0.0000 (inquiry/p315), -0.4 at LUPREC 0 is 0 (p355).
  return /^-0(\.0*)?$/.test(text) ? text.slice(1) : text
}

/**
 * A formatted number without its trailing zeros: `6.00` as `6`, `4.50` as
 * `4.5`, `-0.00` as `0` — as MTEXT writes its heights and the arrays their
 * defaults (text/p202, arrays/p116).
 */
export function withoutTrailingZeros(value: string): string {
  if (!value.includes(".")) return value
  const trimmed = value.replace(/\.?0+$/, "")
  return trimmed === "-0" ? "0" : trimmed
}

export function formatAngle(
  degrees: number,
  settings: DocumentSettings
): string {
  return degrees.toFixed(settings.anglePrecision)
}

/**
 * The Drawing Units dialog's Sample Output ("an example of the current
 * settings for units and angles"): a point typed as X,Y,Z and one as
 * distance<angle,Z, written as the drawing writes them.
 */
export function unitsSampleOutput(
  settings: Pick<DocumentSettings, "precision" | "anglePrecision">
): readonly [string, string] {
  const length = (value: number) => value.toFixed(settings.precision)
  return [
    `${length(1.5)},${length(2.0039)},${length(0)}`,
    `${length(3)}<${(45).toFixed(settings.anglePrecision)},${length(0)}`,
  ]
}

/**
 * Parses a numeric measurement typed by the user. Accepts an optional leading
 * sign and either a dot or comma as the decimal separator, and the forms
 * {@link parseDecimalNumber} reads. Returns `null` when the text is empty or
 * not a finite number.
 */
export function parseNumber(text: string): number | null {
  return parseDecimalNumber(text.trim().replace(",", "."))
}

const DECIMAL = /^[+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i
const FRACTION = /^([+-]?)(?:(\d+)-)?(\d+)\/(\d+)$/

/**
 * A number as AutoCAD reads one in decimal units: a decimal (`.5`, `5.`,
 * `+5`), with an exponent (`1e1`), a fraction (`1/2`) or a whole number and a
 * fraction (`1-1/2`), probes line/p150, p165. WHY not `Number()`: it also
 * takes `0x10`, `0b1` and `0o7`, which AutoCAD refuses (p165).
 */
export function parseDecimalNumber(text: string): number | null {
  const t = text.trim()
  const fraction = FRACTION.exec(t)
  if (fraction) {
    const [, sign, whole, numerator, denominator] = fraction
    const value = Number(whole ?? 0) + Number(numerator) / Number(denominator)
    if (!Number.isFinite(value)) return null
    return sign === "-" ? -value : value
  }
  if (!DECIMAL.test(t)) return null
  const value = Number(t)
  return Number.isFinite(value) ? value : null
}

const UNSIGNED = /^(\d+(\.\d*)?|\.\d+)$/
const DEGREES_MINUTES = /^([+-]?)(\d+(?:\.\d*)?|\.\d+)d(?:(.+)')?$/i
const BEARING = /^([NS])(.+)([EW])$/i

/**
 * An angle typed with AUNITS 0, in degrees: a number (`30`, `1e1`), degrees
 * and minutes (`30d`, `30d30'`), radians (`0.5r`), grads (`50g`) or a
 * surveyor's bearing (`N45dE`), the forms AutoCAD 2027 reads (probe
 * line/p151). A bearing is a direction, counted from +X as any other angle.
 */
export function parseAngleDegrees(text: string): number | null {
  const t = text.trim()
  const bearing = BEARING.exec(t)
  if (bearing) {
    const angle = degreesAndMinutes(bearing[2]) ?? decimal(bearing[2])
    if (angle === null || angle < 0) return null
    const north = bearing[1].toUpperCase() === "N"
    const east = bearing[3].toUpperCase() === "E"
    return north
      ? east
        ? 90 - angle
        : 90 + angle
      : east
        ? 270 + angle
        : 270 - angle
  }
  const unit = t.slice(-1).toLowerCase()
  if (unit === "r" || unit === "g") {
    const value = decimal(t.slice(0, -1))
    if (value === null) return null
    return unit === "r" ? (value * 180) / Math.PI : value * 0.9
  }
  return degreesAndMinutes(t) ?? decimal(t)
}

function degreesAndMinutes(text: string): number | null {
  const match = DEGREES_MINUTES.exec(text)
  if (!match) return null
  const [, sign, degrees, minutes] = match
  if (minutes !== undefined && !UNSIGNED.test(minutes)) return null
  const value =
    Number(degrees) + (minutes === undefined ? 0 : Number(minutes) / 60)
  return sign === "-" ? -value : value
}

function decimal(text: string): number | null {
  return DECIMAL.test(text.trim()) ? parseDecimalNumber(text) : null
}
