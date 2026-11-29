import { V } from "../geometry/Vec2"
import { Vec3, add3, scale3 } from "../geometry/Vec3"
import { arbitraryAxis, axesToWorld } from "../geometry/ocs"
import type { PlanarCurve } from "../geometry/planarCurves"
import type { LoftSection } from "../geometry/lofts"
import { entityElevation, entityNormal } from "./elevation"
import type { Entity } from "./entityTypes"
import { closedLoop } from "./regionModeling"

/**
 * What LOFT takes as a cross section (loft/l26, l27, l29): a curve, open or
 * closed, or a region. AutoCAD refuses anything else as it is picked
 * (`Selected cross section is not a valid type.`: a solid, l29).
 */
const SECTION_TYPES: ReadonlySet<Entity["type"]> = new Set([
  "line",
  "arc",
  "circle",
  "ellipse",
  "polyline",
  "polyline3d",
  "spline",
  "region",
])

/**
 * The cross section an object is: a whole circle or ellipse, or a polygon
 * of straight sides, each in its own direction round (`lofts.ts`); `"open"`
 * for an open curve, which AutoCAD lofts into a surface (no such object
 * here); `"later"` for a closed one the kernel does not loft yet (a spline,
 * a polyline with arcs, a region with holes, a 3D polyline off a plane,
 * which AutoCAD lofts: l27); null for what LOFT does not take.
 */
export function loftSectionOf(
  entity: Entity
): LoftSection | "open" | "later" | null {
  if (!SECTION_TYPES.has(entity.type)) return null
  if (entity.type === "region") {
    const face = entity.faces.length === 1 ? entity.faces[0] : null
    if (!face || face.loops.length !== 1) return "later"
    return sectionOfLoop(
      face.loops[0],
      entityNormal(entity),
      entityElevation(entity)
    )
  }
  const loop = closedLoop(entity)
  if (loop === "open") return "open"
  if (loop === null) return "later"
  return sectionOfLoop(loop.curves, loop.normal, loop.elevation)
}

function sectionOfLoop(
  curves: readonly PlanarCurve[],
  normal: Vec3,
  elevation: number
): LoftSection | "later" {
  const axes = arbitraryAxis(normal)
  if (!axes || curves.length === 0) return "later"
  const at = (p: { x: number; y: number }) =>
    axesToWorld(axes, { x: p.x, y: p.y, z: elevation })
  const along = (d: { x: number; y: number }) =>
    add3(scale3(axes.x, d.x), scale3(axes.y, d.y))
  const whole = (sweep: number) =>
    Math.abs(Math.abs(sweep) - 2 * Math.PI) <= 1e-9
  if (curves.length === 1) {
    const c = curves[0]
    // A circle from its start angle, an ellipse from its major axis (its
    // first parameter, ACIS's start for both, l12, l19), run its way round.
    if (c.kind === "arc" && whole(c.sweep)) {
      const x = { x: Math.cos(c.startAngle), y: Math.sin(c.startAngle) }
      const y = V.perpendicular(x)
      const way = Math.sign(c.sweep)
      return {
        kind: "ellipse",
        center: at(c.center),
        majorAxis: along(V.scale(x, c.radius)),
        minorAxis: along(V.scale(y, c.radius * way)),
      }
    }
    if (c.kind === "ellipse" && whole(c.sweep) && c.startParam === 0) {
      const way = Math.sign(c.sweep)
      return {
        kind: "ellipse",
        center: at(c.center),
        majorAxis: along(c.majorAxis),
        minorAxis: along(V.scale(V.perpendicular(c.majorAxis), c.ratio * way)),
      }
    }
    return "later"
  }
  if (curves.some((c) => c.kind !== "line")) return "later"
  return {
    kind: "polygon",
    corners: curves.flatMap((c) => (c.kind === "line" ? [at(c.start)] : [])),
  }
}
