import { Vec3, add3, cross3, length3, scale3 } from "../geometry/Vec3"
import { Axes3, axesToWorld } from "../geometry/ocs"
import {
  Brep,
  BrepFace,
  BrepEdge,
  Wire,
  boxBrep,
  brepAnchor,
  brepArea,
  brepIsolines,
  brepMapped,
  planarFace,
  pyramidBrep,
  roundBrep,
  sphereBrep,
  sweptSpan,
  torusBrep,
  unsigned0,
  wedgeBrep,
} from "../geometry/solids"
import { arbitraryAxis, worldToAxes } from "../geometry/ocs"
import { viewLines } from "../geometry/hiddenLines"
import { trajectoryCurve } from "../geometry/railSweeps"
import { createRegion, regionEdgeEntities } from "./regions"
import { sweepMapped } from "./sweptSolids"
import {
  createArc,
  createCircle,
  createLine,
  createPoint,
} from "./entityFactories"
import { createEllipse } from "./ellipses"
import { createSpline } from "./splines"
import { BSplineCurve } from "../geometry/nurbs"
import { nextEntityId } from "./entityIds"
import { DEFAULT_LAYER_ID, LayerId } from "./layers"
import { withElevation, withNormal } from "./elevation"
import { Ucs, worldDirectionToUcs, worldPointToUcs } from "./ucs"
import { normalizeAngle, normalizeDegrees } from "../geometry/primitives"
import {
  Entity,
  EntityId,
  RegionEntity,
  Solid3dEntity,
  SolidPrimitive,
} from "./entityTypes"

/** The frame a primitive is made in: its X, the Y beside it, its normal. */
function primitiveFrame(primitive: SolidPrimitive): Axes3 {
  return {
    x: primitive.xAxis,
    y: cross3(primitive.normal, primitive.xAxis),
    z: primitive.normal,
  }
}

/** A point of the primitive's own frame, from its position. */
function framePoint(primitive: SolidPrimitive, p: Vec3): Vec3 {
  return add3(primitive.position, axesToWorld(primitiveFrame(primitive), p))
}

/** The solid a primitive describes, as the kernel's B-rep. */
export function primitiveBrep(primitive: SolidPrimitive): Brep {
  switch (primitive.kind) {
    case "box":
    case "wedge": {
      const { length, width, height } = primitive
      const corner = framePoint(primitive, {
        x: -length / 2,
        y: -width / 2,
        z: 0,
      })
      const { x, y, z } = primitiveFrame(primitive)
      return (primitive.kind === "box" ? boxBrep : wedgeBrep)(
        corner,
        scale3(x, length),
        scale3(y, width),
        scale3(z, height)
      )
    }
    case "pyramid": {
      const { sides, radius, topRadius, height } = primitive
      // The polygon's corners half a side either way of its X (solid/y01).
      const ring = (r: number, z: number) =>
        Array.from({ length: sides }, (_, k) => {
          const angle = (Math.PI * (2 * k + 1)) / sides
          return framePoint(primitive, {
            x: r * Math.cos(angle),
            y: r * Math.sin(angle),
            z,
          })
        })
      return pyramidBrep(
        ring(radius, 0),
        framePoint(primitive, { x: 0, y: 0, z: height }),
        topRadius > 0 ? ring(topRadius, height) : null
      )
    }
    case "cylinder":
    case "cone": {
      const { radius, height } = primitive
      const radiusY = primitive.radiusY ?? radius
      return roundBrep(
        primitive.position,
        primitive.normal,
        primitive.xAxis,
        radius,
        radiusY,
        height,
        primitive.kind === "cylinder"
          ? 1
          : primitive.topRadius / Math.max(radius, radiusY)
      )
    }
    case "sphere":
      return sphereBrep(
        primitive.position,
        primitive.normal,
        primitive.xAxis,
        primitive.radius
      )
    case "torus":
      return torusBrep(
        primitive.position,
        primitive.normal,
        primitive.xAxis,
        primitive.radius,
        primitive.tubeRadius
      )
  }
}

/** The solid `primitive` describes, which it keeps as its history. */
export function createSolid(
  primitive: SolidPrimitive,
  layerId: LayerId = DEFAULT_LAYER_ID,
  id: EntityId = nextEntityId()
): Solid3dEntity {
  return {
    id,
    type: "solid3d",
    layerId,
    brep: primitiveBrep(primitive),
    primitive: {
      ...primitive,
      position: unsigned0(primitive.position),
      xAxis: unsigned0(primitive.xAxis),
      normal: unsigned0(primitive.normal),
    },
  }
}

/**
 * The solid as `primitive` makes it, keeping its id, layer and overrides: a
 * grip's or the palette's edit of what made it (solid/g01).
 */
export function solidRemade(
  solid: Solid3dEntity,
  primitive: SolidPrimitive
): Solid3dEntity {
  return { ...solid, ...createSolid(primitive, solid.layerId, solid.id) }
}

/** A similarity of space: `rotation` (a reflection when left-handed), then `scale`, then `translation`. */
export interface SolidMap {
  readonly rotation: Axes3
  readonly scale: number
  readonly translation: Vec3
}

/**
 * The solid carried through `map`, keeping its id: its boundary and its
 * primitive. A primitive mirrored is still that primitive (solid/t01: a box's
 * Rotation 330 after a mirror across a level line; w06, y08), its axes
 * reflected, as the symmetry of each about its X allows.
 */
export function solidMapped(
  solid: Solid3dEntity,
  map: SolidMap
): Solid3dEntity {
  const { x, y, z } = map.rotation
  const reflects = length3(add3(cross3(x, y), scale3(z, -1))) > 1
  const direction = (d: Vec3) => axesToWorld(map.rotation, d)
  const point = (p: Vec3) =>
    add3(scale3(direction(p), map.scale), map.translation)
  const primitive = solid.primitive
  const sweep = solid.sweep
  return {
    ...solid,
    brep: brepMapped(solid.brep, point, direction, reflects, map.scale),
    ...(primitive
      ? { primitive: primitiveMapped(primitive, point, direction, map.scale) }
      : {}),
    ...(sweep ? { sweep: sweepMapped(sweep, direction, map.scale) } : {}),
  }
}

function primitiveMapped(
  primitive: SolidPrimitive,
  point: (p: Vec3) => Vec3,
  direction: (d: Vec3) => Vec3,
  scale: number
): SolidPrimitive {
  const placed = {
    position: unsigned0(point(primitive.position)),
    xAxis: unsigned0(direction(primitive.xAxis)),
    normal: unsigned0(direction(primitive.normal)),
  }
  switch (primitive.kind) {
    case "box":
    case "wedge":
      return {
        ...primitive,
        ...placed,
        length: primitive.length * scale,
        width: primitive.width * scale,
        height: primitive.height * scale,
      }
    case "pyramid":
      return {
        ...primitive,
        ...placed,
        radius: primitive.radius * scale,
        topRadius: primitive.topRadius * scale,
        height: primitive.height * scale,
      }
    case "cylinder":
    case "cone":
      return {
        ...primitive,
        ...placed,
        radius: primitive.radius * scale,
        ...(primitive.radiusY !== undefined
          ? { radiusY: primitive.radiusY * scale }
          : {}),
        ...(primitive.kind === "cone"
          ? { topRadius: primitive.topRadius * scale }
          : {}),
        height: primitive.height * scale,
      }
    case "sphere":
      return { ...primitive, ...placed, radius: primitive.radius * scale }
    case "torus":
      return {
        ...primitive,
        ...placed,
        radius: primitive.radius * scale,
        tubeRadius: primitive.tubeRadius * scale,
      }
  }
}

/** The solid's ByObject colour, linetype and lineweight on what is drawn or made of it. */
function dressed<T extends Entity>(solid: Solid3dEntity, piece: T): T {
  return {
    ...piece,
    ...(solid.color ? { color: solid.color } : {}),
    ...(solid.linetype ? { linetype: solid.linetype } : {}),
    ...(solid.lineweight !== undefined ? { lineweight: solid.lineweight } : {}),
  }
}

/**
 * An edge's curve as the object it draws as, of the solid's id, in the plane
 * of its normal: a line, a circle or arc, an ellipse or elliptical arc; a
 * whole one when it starts and ends at one vertex. An apex draws nothing.
 */
function edgeEntity(solid: Solid3dEntity, edge: BrepEdge): Entity | null {
  const from = solid.brep.vertices[edge.start]
  const to = solid.brep.vertices[edge.end]
  const curve = edge.curve
  const { layerId, id } = solid
  if (curve.kind === "point") return null
  if (curve.kind === "line") {
    return dressed(solid, createLine(from, to, layerId, id))
  }
  if (curve.kind === "spline") return splinePiece(solid, curve.curve)
  if (curve.kind === "swept") {
    const [a, b] = sweptSpan(curve)
    return splinePiece(
      solid,
      trajectoryCurve(curve.motion, curve.point, a, b, curve.track)
    )
  }
  const axes = arbitraryAxis(curve.normal)
  if (!axes) return null
  const c = worldToAxes(axes, curve.center)
  const center = { x: c.x, y: c.y }
  const whole = edge.start === edge.end
  const angle = (p: Vec3) => {
    const q = worldToAxes(axes, p)
    return normalizeAngle(Math.atan2(q.y - c.y, q.x - c.x))
  }
  let piece: Entity
  if (curve.kind === "circle") {
    piece = whole
      ? createCircle(center, curve.radius, layerId, id)
      : createArc(center, curve.radius, angle(from), angle(to), layerId, id)
  } else {
    const m = worldToAxes(axes, curve.majorAxis)
    const major = { x: m.x, y: m.y }
    const size = Math.hypot(major.x, major.y)
    const param = (p: Vec3) => {
      const q = worldToAxes(axes, p)
      const u = ((q.x - c.x) * major.x + (q.y - c.y) * major.y) / size
      const v = (-(q.x - c.x) * major.y + (q.y - c.y) * major.x) / size
      return normalizeAngle(Math.atan2(v / curve.ratio, u))
    }
    piece = createEllipse(center, major, curve.ratio, {
      layerId,
      id,
      ...(whole ? {} : { startParam: param(from), endParam: param(to) }),
    })
  }
  return dressed(solid, withNormal(withElevation(piece, c.z), curve.normal))
}

/** Its edge of index `index` as the object it draws as: null for an apex's. */
export function solidEdgeEntity(
  solid: Solid3dEntity,
  index: number
): Entity | null {
  const edge = solid.brep.edges[index]
  return edge ? edgeEntity(solid, edge) : null
}

/**
 * Its edges as the objects they draw as, of its own id: what it is snapped
 * by and what a command taking "the edge picked" reads (solid/s01, s10,
 * e07). A cone's apex is none: {@link solidApexes}.
 */
export function solidEdgeEntities(solid: Solid3dEntity): Entity[] {
  return solid.brep.edges.flatMap((edge) => edgeEntity(solid, edge) ?? [])
}

/**
 * The edges of each face in turn, as the objects they draw as: an edge once
 * for each face it bounds, a cone's apex or a spindle torus' pole a point, a
 * sphere or a donut torus nothing. What AutoCAD 2027's R12 writes of a solid
 * (probes dxf/x054–x057: a cylinder's two circles twice each, a cone's base
 * circle twice and its apex a POINT, a sphere and a donut an empty block, a
 * spindle or a lemon its two poles). A flat face's edges
 * are its region's, in its plane and round its loops (a box's LINEs each
 * with its face's 210); a curved face's are its edges' own, each in the
 * plane of its curve (a cylinder's bottom circle at -Z on its side too).
 */
export function solidFaceEdgeEntities(solid: Solid3dEntity): Entity[] {
  const { vertices, edges, faces } = solid.brep
  return faces.flatMap((face) => {
    if (face.surface.kind === "plane") {
      return regionEdgeEntities(faceRegion(solid, face))
    }
    return face.loops.flatMap((loop) =>
      loop.flatMap(({ edge: index }): Entity[] => {
        const edge = edges[index]
        if (edge.curve.kind === "point") {
          const at = vertices[edge.start]
          return [dressed(solid, createPoint(at, solid.layerId))]
        }
        const piece = edgeEntity(solid, edge)
        return piece ? [piece] : []
      })
    )
  })
}

/** A cone's apex, a vertex no edge runs to: an Endpoint (solid/s09, s10). */
export function solidApexes(solid: Solid3dEntity): Vec3[] {
  return solid.brep.edges
    .filter((edge) => edge.curve.kind === "point")
    .map((edge) => solid.brep.vertices[edge.start])
}

/**
 * A sphere's or a torus' centre, which Center finds from any isoline of it,
 * and only so: none with ISOLINES 0 (solid/s09, s10).
 */
export function solidCenters(solid: Solid3dEntity): Vec3[] {
  return solid.brep.faces.flatMap(({ surface }) =>
    surface.kind === "sphere" || surface.kind === "torus"
      ? [surface.center]
      : []
  )
}

/**
 * A NURBS of the solid as a spline of its id: its control points the
 * world's, as a spline's carry their own Z in the plane of its normal.
 */
function splinePiece(solid: Solid3dEntity, curve: BSplineCurve): Entity {
  return dressed(
    solid,
    createSpline("cv", curve.controlPoints, {
      degree: curve.degree,
      knotVector: curve.knots,
      ...(curve.weights ? { weights: curve.weights } : {}),
      layerId: solid.layerId,
      id: solid.id,
    })
  )
}

/** An isoline as the object it draws as, of the solid's id, in the plane of its normal. */
function wireEntity(solid: Solid3dEntity, wire: Wire): Entity {
  const { layerId, id } = solid
  if (wire.kind === "line") {
    return dressed(solid, createLine(wire.start, wire.end, layerId, id))
  }
  if (wire.kind === "curve") return splinePiece(solid, wire.curve)
  const axes = arbitraryAxis(wire.normal)!
  const c = worldToAxes(axes, wire.center)
  const s = worldToAxes(axes, wire.start)
  const from = Math.atan2(s.y - c.y, s.x - c.x)
  const center = { x: c.x, y: c.y }
  const piece =
    Math.abs(wire.sweep) >= 2 * Math.PI
      ? createCircle(center, wire.radius, layerId, id)
      : createArc(
          center,
          wire.radius,
          normalizeAngle(from),
          normalizeAngle(from + wire.sweep),
          layerId,
          id
        )
  return dressed(solid, withNormal(withElevation(piece, c.z), wire.normal))
}

/**
 * What the solid draws as and is picked by in 2D Wireframe: its edges and
 * the isolines ISOLINES draws on its curved faces (solid/d04, d06), these
 * snapped by nothing but a sphere's or a torus' Center (s09, s10). A plane
 * has none (d01).
 */
export function solidWireEntities(
  solid: Solid3dEntity,
  isolines: number
): Entity[] {
  return [...solidEdgeEntities(solid), ...solidIsolineEntities(solid, isolines)]
}

/** Its isolines alone, as the objects they draw as. */
export function solidIsolineEntities(
  solid: Solid3dEntity,
  isolines: number
): Entity[] {
  return brepIsolines(solid.brep, isolines).map((wire) =>
    wireEntity(solid, wire)
  )
}

/**
 * The last two solids and directions {@link solidViewEntities} answered, and
 * its answers: the scene asks in the WCS and a tool's highlight in the UCS's
 * frame, which with a tilted UCS reads other objects.
 */
let lastViews: readonly {
  readonly solids: readonly Solid3dEntity[]
  readonly direction: Vec3
  readonly lines: readonly (readonly Entity[])[]
}[] = []

/**
 * What the Hidden visual style draws of each solid seen along `toViewer`
 * (VIEWDIR): the stretches of its edges and of its curved faces' outlines no
 * face of any of them hides, as the objects they draw as, of its id; no
 * isolines (visualstyle/p02). The last answers are kept: a pan, a zoom or the
 * cursor moving asks the same again.
 */
export function solidViewEntities(
  solids: readonly Solid3dEntity[],
  toViewer: Vec3
): readonly (readonly Entity[])[] {
  const kept = lastViews.find(
    (last) =>
      last.solids.length === solids.length &&
      last.solids.every((solid, i) => solid === solids[i]) &&
      last.direction.x === toViewer.x &&
      last.direction.y === toViewer.y &&
      last.direction.z === toViewer.z
  )
  if (kept) return kept.lines
  const lines = viewLines(
    solids.map((solid) => solid.brep),
    toViewer
  ).map((found, i) =>
    found.filter((l) => l.visible).map((l) => wireEntity(solids[i], l.wire))
  )
  lastViews = [{ solids, direction: toViewer, lines }, ...lastViews.slice(0, 1)]
  return lines
}

/**
 * Whether a face of it is curved, which AutoCAD's EXPLODE leaves as a
 * SURFACE object (solid/c11, k06), none here.
 */
export function solidHasCurvedFaces(solid: Solid3dEntity): boolean {
  return solid.brep.faces.some((face) => face.surface.kind !== "plane")
}

/**
 * The points STRETCH catches it by (PRIM-D61): its vertices (solid/t03, t05;
 * a cone's apex, a frustum's corner, primitives/p412, p423) but a closed
 * circle's or ellipse's seam (p412: found, left), the centres of its circles
 * and ellipses (p425), a sphere's or a torus' centre (t06); a doughnut turned
 * of a spline or an ellipse, its profile's (**unverified**: no STRETCH probe
 * of one).
 */
export function solidStretchPoints(solid: Solid3dEntity): readonly Vec3[] {
  const { vertices, edges } = solid.brep
  const seams = new Set(
    edges
      .filter(
        ({ start, end, curve }) =>
          start === end && (curve.kind === "circle" || curve.kind === "ellipse")
      )
      .map(({ start }) => start)
  )
  const points = [
    ...vertices.filter((_, i) => !seams.has(i)),
    ...edges.flatMap(({ curve }) =>
      curve.kind === "circle" || curve.kind === "ellipse" ? [curve.center] : []
    ),
    ...solidCenters(solid),
  ]
  return points.length > 0 ? points : [brepAnchor(solid.brep)]
}

/**
 * EXPLODE's pieces: a region of each face, in the plane of its outward normal,
 * wearing the solid's layer and overrides (solid/p09).
 */
export function solidFaceRegions(solid: Solid3dEntity): RegionEntity[] {
  return solid.brep.faces.map((face) => faceRegion(solid, face))
}

function faceRegion(solid: Solid3dEntity, face: BrepFace): RegionEntity {
  const flat = planarFace(solid.brep, face)
  const region = dressed(solid, createRegion([flat.face], solid.layerId))
  return withNormal(withElevation(region, flat.elevation), flat.axes.z)
}

/** Its surface area: AREA's Object (solid/p01, `Area = 700.0000, Perimeter = 0.0000`). */
export function solidArea(solid: Solid3dEntity): number {
  return brepArea(solid.brep)
}

/** A primitive's placement as LIST and the palette read it in `ucs`. */
export interface PrimitiveInUcs {
  /** The centre of its base. */
  readonly position: Vec3
  /** Its normal, or null when it is the UCS's Z (LIST then leaves the line out, solid/p06). */
  readonly normal: Vec3 | null
  /** Degrees, its X's heading on the UCS's XY plane (solid/p13, t02, y07). */
  readonly rotation: number
}

export function primitiveInUcs(
  primitive: SolidPrimitive,
  ucs: Ucs
): PrimitiveInUcs {
  const normal = worldDirectionToUcs(ucs, primitive.normal)
  const along = worldDirectionToUcs(ucs, primitive.xAxis)
  const level =
    Math.abs(normal.x) <= TILT && Math.abs(normal.y) <= TILT && normal.z > 0
  // An X axis along the UCS's Z leaves two components of rounding noise,
  // whose angle is no rotation: AutoCAD writes 0 (list/p213).
  const ax = Math.abs(along.x) <= TILT ? 0 : along.x
  const ay = Math.abs(along.y) <= TILT ? 0 : along.y
  return {
    position: worldPointToUcs(ucs, primitive.position),
    normal: level ? null : normal,
    rotation: normalizeDegrees((Math.atan2(ay, ax) * 180) / Math.PI),
  }
}

const TILT = 1e-10
