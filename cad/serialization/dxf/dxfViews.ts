import {
  add3,
  cross3,
  dot3,
  normalize3,
  scale3,
  sub3,
} from "../../geometry/Vec3"
import { arbitraryAxis } from "../../geometry/ocs"
import { normalizeDegrees } from "../../geometry/primitives"
import { NamedView, VisualStyle } from "../../domain/units"
import {
  ORTHOGRAPHIC_UCS,
  OrthographicUcs,
  ucsFromAxes,
} from "../../domain/ucs"
import { DxfRecord } from "./dxfSections"
import { int, num, point, str } from "./dxfValues"

/**
 * A view's 281, its render mode, as AutoCAD's DXFOUT writes it beside the
 * visual style's handle (348): 0 for 2D Wireframe, 2 for Hidden, 6 for
 * Conceptual (view/x090, x091).
 */
const RENDER_MODE: Readonly<Record<VisualStyle, number>> = {
  "2dWireframe": 0,
  hidden: 2,
  conceptual: 6,
}

/** The VISUALSTYLE objects' names AutoCAD gives the styles built here. */
const STYLE_NAMES: ReadonlyMap<string, VisualStyle> = new Map([
  ["2DWIREFRAME", "2dWireframe"],
  ["HIDDEN", "hidden"],
  ["CONCEPTUAL", "conceptual"],
])

/** A view as a VIEW record holds it: in its display coordinates, its twist in degrees. */
export interface DxfViewGeometry {
  /** The centre in the DCS, the target at the WCS's origin. */
  readonly center: { readonly x: number; readonly y: number }
  readonly twist: number
  readonly renderMode: number
  /** 79: 0, or Top to Right as 1 to 6. */
  readonly orthographic: number
}

/**
 * Where a VIEW record puts `view`: the twist is the turn from the line of
 * sight's arbitrary X (twist 0, what AutoCAD draws right) to the right of the
 * view, clockwise (a plan with the X at 45° is 315, view/x090's Twisted); the
 * centre, the view's right and up components of its point.
 */
export function dxfViewGeometry(view: NamedView): DxfViewGeometry {
  const n = view.direction
  const x0 = arbitraryAxis(n)?.x ?? { x: 1, y: 0, z: 0 }
  const turn = Math.atan2(dot3(cross3(x0, view.right), n), dot3(x0, view.right))
  const twist = normalizeDegrees((-turn * 180) / Math.PI)
  const up = cross3(n, view.right)
  const kind = view.ucs?.orthographic
  return {
    center: { x: dot3(view.center, view.right), y: dot3(view.center, up) },
    // A turn of a hair short of 0 is 0, not 360.
    twist: twist > 360 - 1e-9 ? 0 : twist,
    renderMode: RENDER_MODE[view.visualStyle],
    orthographic: kind ? ORTHOGRAPHIC_UCS.indexOf(kind) + 1 : 0,
  }
}

/**
 * The VIEW table's model-space views, as AutoCAD's DXFOUT writes them
 * (view/x090): the centre (10) in the DCS about the target (12), the height
 * (40) and width (41), the line of sight (11), the twist (50), the UCS (110 to
 * 112) when 72 says one is kept, named by its record's handle (345) and
 * orthographic by 79, and the visual style by its object's handle (348), else
 * by the render mode (281). One of no name, a name met before, no direction,
 * no size or a paper space view (70's bit 1) is skipped.
 */
export function dxfNamedViews(
  records: readonly DxfRecord[],
  ucsNames: ReadonlyMap<string, string>,
  styleNames: ReadonlyMap<string, string>
): NamedView[] {
  const out: NamedView[] = []
  for (const record of records) {
    const name = str(record, 2)?.trim()
    const n = normalize3(point(record, 11) ?? { x: 0, y: 0, z: 0 })
    const height = num(record, 40)
    const width = num(record, 41)
    const at = point(record, 10)
    if (
      !name ||
      !n ||
      !at ||
      height === undefined ||
      width === undefined ||
      !(height >= 0) ||
      !(width >= 0) ||
      !(height + width > 0) ||
      ((int(record, 70) ?? 0) & 1) !== 0 ||
      out.some((view) => view.name.toUpperCase() === name.toUpperCase())
    ) {
      continue
    }
    const x0 = arbitraryAxis(n)!.x
    const twist = ((num(record, 50) ?? 0) * Math.PI) / 180
    // Turned clockwise by the twist about the line of sight (Rodrigues).
    const right = add3(
      scale3(x0, Math.cos(twist)),
      scale3(cross3(n, x0), -Math.sin(twist))
    )
    const up = cross3(n, right)
    const target = point(record, 12) ?? { x: 0, y: 0, z: 0 }
    const onPlane = sub3(target, scale3(n, dot3(target, n)))
    const center = add3(onPlane, add3(scale3(right, at.x), scale3(up, at.y)))
    out.push({
      name,
      center,
      height,
      width,
      direction: n,
      right,
      ucs: viewUcs(record, ucsNames),
      visualStyle: visualStyle(record, styleNames),
    })
  }
  return out
}

function viewUcs(
  record: DxfRecord,
  ucsNames: ReadonlyMap<string, string>
): NamedView["ucs"] {
  if (int(record, 72) !== 1) return null
  const origin = point(record, 110)
  const x = point(record, 111)
  const y = point(record, 112)
  const ucs = origin && x && y ? ucsFromAxes(origin, x, y) : null
  if (!ucs) return null
  const handle = str(record, 345)?.trim().toUpperCase()
  const kind: OrthographicUcs | undefined =
    ORTHOGRAPHIC_UCS[(int(record, 79) ?? 0) - 1]
  return {
    ucs,
    name: (handle && ucsNames.get(handle)) ?? null,
    orthographic: kind ?? null,
  }
}

function visualStyle(
  record: DxfRecord,
  styleNames: ReadonlyMap<string, string>
): VisualStyle {
  const handle = str(record, 348)?.trim().toUpperCase()
  const named = handle && styleNames.get(handle)
  if (named) return STYLE_NAMES.get(named.toUpperCase()) ?? "2dWireframe"
  const mode = int(record, 281)
  const style = (Object.keys(RENDER_MODE) as VisualStyle[]).find(
    (key) => RENDER_MODE[key] === mode
  )
  return style ?? "2dWireframe"
}
