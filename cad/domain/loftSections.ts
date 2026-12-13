import { V } from "../geometry/Vec2"
import { Vec3, add3, cross3, scale3, sub3 } from "../geometry/Vec3"
import { arbitraryAxis, axesToWorld } from "../geometry/ocs"
import type { PlanarCurve } from "../geometry/planarCurves"
import type { LoftSection } from "../geometry/lofts"
import type { LoftPath } from "../geometry/pathLofts"
import { sweepPathOf } from "./sweepPaths"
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

/**
 * The path LOFT can run along of an object (loft/l69–l108): a line, an arc,
 * an elliptical arc (by its own angle, l108), a spline (by its knots, l86),
 * or a polyline or 3D polyline of one segment; `"later"` for a path AutoCAD
 * lofts along that this kernel cannot yet (a polyline of several segments,
 * whose stations ACIS reads on a fit of its own: l101's 2635.2059, where
 * MASSPROP says 2635.1580; a spline-fit polyline); `"type"` for what is no
 * curve (`Selected path curve is not a valid type.`: a solid, l69, l109).
 */
export function loftPathOf(entity: Entity): LoftPath | "later" | "type" {
  const path = sweepPathOf(entity)
  if (path === null || path === "type") return "type"
  if (path === "later" || path.pieces.length !== 1) return "later"
  const piece = path.pieces[0]
  switch (piece.kind) {
    case "line":
      return {
        rail: { kind: "line", start: piece.start, end: piece.end },
        range: [0, 1],
      }
    case "arc": {
      const majorAxis = sub3(piece.start, piece.center)
      return {
        rail: {
          kind: "ellipse",
          center: piece.center,
          majorAxis,
          minorAxis: cross3(piece.axis, majorAxis),
        },
        range: [0, piece.angle],
      }
    }
    case "rail":
      return {
        rail: piece.rail,
        range: [
          Math.min(piece.range[0], piece.range[1]),
          Math.max(piece.range[0], piece.range[1]),
        ],
      }
  }
}
