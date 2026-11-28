import { Vec3, add3, length3, scale3, sub3 } from "../geometry/Vec3"
import { arbitraryAxis, axesToWorld } from "../geometry/ocs"
import { MODEL_TOLERANCE, curveLength } from "../geometry/planarCurves"
import { facesPerimeter } from "../geometry/planarRegions"
import {
  PathPiece,
  SweepPath,
  pathEnd,
  pathReversed,
  pathStart,
} from "../geometry/pathSweeps"
import { PlanarProfile } from "../geometry/sweeps"
import {
  entityElevation,
  entityNormal,
  lineEndZ,
  lineStartZ,
} from "./elevation"
import { Entity } from "./entityTypes"
import { regionCurvesOf } from "./regions"

/**
 * What SWEEP can carry a profile along of an object (sweeps/s49–s51, s67):
 * a line, an arc, a circle or a polyline of segments and arcs, as a path;
 * `"later"` for one AutoCAD sweeps along that this kernel cannot yet (an
 * ellipse, a spline, a 3D polyline, a spline-fit polyline: the brief's phase
 * 7b), which SWEEP refuses as one it could not sweep; `"type"` for a curve
 * of no valid type (an XLINE: `Path object is not a valid type.` before
 * `The selected path curve is not valid.`, s67; a RAY taken alike,
 * **unverified**); null for what is no curve (a region, a solid, a text:
 * `The selected path curve is not valid.` alone, s49–s51; the other objects
 * taken alike, **unverified**).
 */
export function sweepPathOf(
  entity: Entity
): SweepPath | "later" | "type" | null {
  switch (entity.type) {
    case "line": {
      const start = { ...entity.start, z: lineStartZ(entity) }
      const end = { ...entity.end, z: lineEndZ(entity) }
      if (length3(sub3(end, start)) <= MODEL_TOLERANCE) return null
      return { pieces: [{ kind: "line", start, end }], closed: false }
    }
    case "arc":
    case "circle":
    case "polyline": {
      const curves = regionCurvesOf(entity)
      if (!curves) return null
      if (curves.some((c) => c.kind !== "line" && c.kind !== "arc")) {
        return "later"
      }
      const axes = arbitraryAxis(entityNormal(entity))
      if (!axes) return null
      const elevation = entityElevation(entity)
      const at = (p: { x: number; y: number }): Vec3 =>
        axesToWorld(axes, { x: p.x, y: p.y, z: elevation })
      const pieces: PathPiece[] = []
      for (const c of curves) {
        if (curveLength(c) <= MODEL_TOLERANCE) continue
        if (c.kind === "line") {
          pieces.push({ kind: "line", start: at(c.start), end: at(c.end) })
        } else if (c.kind === "arc") {
          const start = {
            x: c.center.x + c.radius * Math.cos(c.startAngle),
            y: c.center.y + c.radius * Math.sin(c.startAngle),
          }
          pieces.push({
            kind: "arc",
            center: at(c.center),
            axis: c.sweep > 0 ? axes.z : scale3(axes.z, -1),
            start: at(start),
            angle: Math.min(Math.abs(c.sweep), 2 * Math.PI),
          })
        }
      }
      if (pieces.length === 0) return null
      const path: SweepPath = { pieces, closed: false }
      const closed =
        entity.type === "circle" ||
        (entity.type === "polyline" && entity.closed) ||
        length3(sub3(pathEnd(path), pathStart(path))) <= MODEL_TOLERANCE
      return { pieces, closed }
    }
    case "ellipse":
    case "spline":
    case "polyline3d":
      return "later"
    case "xline":
    case "ray":
      return "type"
    default:
      return null
  }
}

/**
 * The path run from the end nearer `pick`, the point it was picked with,
 * in plan (s36–s38); a mode's find has none and is taken as picked at the WCS's
 * origin, in space (s40–s44: `Last` starts at the end nearer 0,0,0 of the
 * WCS, not of the UCS), a tie from the start (s23, s39). A closed path starts where it
 * was drawn, wherever it was picked (s60, s61).
 */
export function pathFrom(
  path: SweepPath,
  pick: Vec3,
  inPlan: boolean
): SweepPath {
  if (path.closed) return path
  const away = (p: Vec3) =>
    inPlan ? Math.hypot(p.x - pick.x, p.y - pick.y) : length3(sub3(p, pick))
  const toStart = away(pathStart(path))
  const toEnd = away(pathEnd(path))
  return toEnd < toStart - MODEL_TOLERANCE ? pathReversed(path) : path
}

/**
 * Where several profiles swept together are laid from: their bases weighed
 * by their perimeters (s66: circles of radius 5 and 2 at 0,0 and −20,0 laid
 * from −5.714, 5:2; other weights **unverified**), so that they move as one,
 * the first one's plane setting the turn. One profile's is its own base.
 */
export function commonBase(
  profiles: readonly { readonly profile: PlanarProfile; readonly base: Vec3 }[]
): Vec3 {
  if (profiles.length === 1) return profiles[0].base
  let weight = 0
  let sum: Vec3 = { x: 0, y: 0, z: 0 }
  for (const { profile, base } of profiles) {
    const w = facesPerimeter(profile.faces)
    weight += w
    sum = add3(sum, scale3(base, w))
  }
  return weight > 0 ? scale3(sum, 1 / weight) : profiles[0].base
}
