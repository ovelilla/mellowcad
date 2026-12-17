import {
  Vec3,
  add3,
  cross3,
  dot3,
  length3,
  normalize3,
  scale3,
  sub3,
} from "./Vec3"
import { Axes3, arbitraryAxis, worldToAxes } from "./ocs"
import {
  BSplineCurve,
  bsplineDomain,
  bsplinePoint,
  bsplineReversed,
  bsplineSegment,
  conicArcCurve,
} from "./nurbs"
import { MODEL_TOLERANCE, PlanarCurve, curveSweptArea } from "./planarCurves"
import {
  motionCloses,
  motionPoint,
  railDomain,
  railSweepExtremes,
  sweptEdgePoint,
  sweptEdgeVelocity,
  sweptPoint,
  trajectoryCurve,
  trajectoryRule,
} from "./railSweeps"
import { RegionFace } from "./planarRegions"
import { surfaceLevel } from "./surfaces"
import { curveTrace } from "./brepCurves"
import {
  pathLoftExtremes,
  pathLoftPeriods,
  pathLoftTrack,
} from "./pathLoftSurfaces"
import {
  NurbsSurface,
  isNurbsSurface,
  nurbsIsoCurve,
  nurbsSurfaceExtremes,
  nurbsSurfaceMapped,
  nurbsSurfacePeriods,
  nurbsSurfaceReversedU,
} from "./nurbsSurfaces"
import {
  FaceRegion,
  faceRegion,
  faceRegionMeasures,
  faceSamples,
  isoRuns,
  planeMeetingNodes,
  regionContains,
  surfaceParams,
} from "./faceRegions"
import {
  splitIsolines,
  surfacePoint,
  turnIsolines,
  turnedAbout,
} from "./faceDomains"

/**
 * A solid's boundary, as ACIS keeps one (docs/next-solids.md §3): its
 * vertices, its edges between them, and its faces, each a piece of a surface
 * bounded by loops of those edges. Every edge is shared by two faces, which
 * run it in opposite senses, so the boundary is closed. Nothing here is a
 * mesh: what is drawn is derived.
 */
export interface Brep {
  readonly vertices: readonly Vec3[]
  readonly edges: readonly BrepEdge[]
  readonly faces: readonly BrepFace[]
}

/** An edge from one vertex to another (indices), along its curve. */
export interface BrepEdge {
  readonly start: number
  readonly end: number
  readonly curve: BrepCurve
}

/**
 * The curve an edge lies on, which it runs from its start round to its end
 * counter-clockwise about the curve's `normal`; a whole circle or ellipse
 * starts and ends at one vertex (ACIS's, solid/c01). `point` is a cone's
 * apex: an edge of no length at one vertex, a face's loop round it (k01).
 *
 * - `circle`: `radius` round `center` in the plane normal to `normal`.
 * - `ellipse`: `majorAxis` from `center` to the end of its major axis, the
 *   minor `ratio` times as long (0 < ratio ≤ 1).
 * - `spline`: the NURBS over its whole domain, from its start to its end: a
 *   profile's spline swept, or its copy (x09: ACIS's edge of an extruded
 *   spline is the spline itself).
 * - `swept`: where a general sweep's `motion` carries the profile's `point`
 *   over its range (a side edge of SWEEP's along a spline: sweep/s83),
 *   exact where ACIS fits a NurbCurve to it; over `span` of the rail's
 *   parameter, within the range, where a boolean cut it (the motion itself
 *   is the face's: its range sets where the profile starts and the share of
 *   its scale and twist, so a piece keeps it whole). With `track`, the
 *   point moves across the profile's plane as it goes: `track` is its way in
 *   the rail's start frame, on the rail's parameter, and `point` where it
 *   starts — a corner of LOFT's sections along a path (`pathLofts.ts`).
 */
export type BrepCurve =
  | { readonly kind: "line" }
  | {
      readonly kind: "circle"
      readonly center: Vec3
      readonly normal: Vec3
      readonly radius: number
    }
  | {
      readonly kind: "ellipse"
      readonly center: Vec3
      readonly normal: Vec3
      readonly majorAxis: Vec3
      readonly ratio: number
    }
  | { readonly kind: "point" }
  | { readonly kind: "spline"; readonly curve: BSplineCurve }
  | {
      readonly kind: "swept"
      readonly motion: SweepMotion
      readonly point: Vec3
      readonly span?: readonly [number, number]
      readonly track?: BSplineCurve
    }

/**
 * A clamped spline whose ends are moved onto `a` and `b`. WHY: a marched
 * meeting's spline only comes within its fit of the corners it runs between
 * (`surfaceMeetings.ts`), and a plane's region closed by it is measured by
 * Green round its loops: open by that much, a slice's cap far from the
 * origin came out 6e-7 short (a twisted sweep cut across).
 */
function endsOnPoints(curve: BSplineCurve, a: Vec3, b: Vec3): BSplineCurve {
  const { degree, knots, controlPoints } = curve
  const n = knots.length
  const clamped =
    knots.slice(0, degree + 1).every((k) => k === knots[0]) &&
    knots.slice(n - degree - 1).every((k) => k === knots[n - 1])
  if (!clamped || controlPoints.length < 2) return curve
  const points = [...controlPoints]
  points[0] = a
  points[points.length - 1] = b
  return { ...curve, controlPoints: points }
}

/** The stretch of the rail's parameter a swept edge runs: its span, or its motion's whole range. */
export function sweptSpan(
  c: Extract<BrepCurve, { kind: "swept" }>
): readonly [number, number] {
  return c.span ?? c.motion.range
}

/** A face's use of an edge: along it, or against it when `reversed`. */
export interface Coedge {
  readonly edge: number
  readonly reversed: boolean
}

/**
 * A run of coedges end to end, closed. Seen from outside the solid, a face's
 * first loop turns counter-clockwise about its outward normal and its holes
 * clockwise, so the face is on every coedge's left.
 */
export type BrepLoop = readonly Coedge[]

/**
 * The surface a face lies on, its outside the plane's `normal` side or away
 * from the axis. `axis` and `xAxis` are unit and square; `xAxis` is where
 * ACIS starts the surface round (its seam, solid/c01), the Y axis
 * `axis × xAxis`, and an elliptical one is `ratio` times as wide along Y as
 * along X.
 *
 * - `plane`: through `origin`.
 * - `cylinder`: `radius` along X from the axis through `origin`.
 * - `cone`: widening from `apex` along `axis`, `slope` along X per unit along
 *   it (the tangent of its half angle there).
 * - `sphere`: `radius` round `center`, `axis` its north (solid/h01).
 * - `torus`: the circle `minorRadius` round, its centre `majorRadius` out
 *   from `center` in the plane square to `axis`, swept round it; the part
 *   that sweep leaves outside the axis (ρ ≥ 0). A negative `majorRadius`
 *   puts the circle's centre across the axis: a lemon; one under
 *   `minorRadius` an apple (r03, r05, r06).
 * - `extrusion`: the profile swept along the unit `direction` (an oblique
 *   EXTRUDE's, or a spline's: x02, x09's NurbSurface).
 * - `revolution`: the profile turned round the unit `axis` through
 *   `origin`, right-handed (an ellipse's or a spline's REVOLVE).
 * - `sweep`: the profile, laid at the start of the motion's rail, carried
 *   along it (`railSweeps.ts`): `u` the profile's own parameter, `v` the
 *   rail's — SWEEP's general sweep, which ACIS fits a NurbSurface to.
 * - `nurbs`: a tensor-product NURBS (`nurbsSurfaces.ts`), its outside where
 *   `∂u × ∂v` points: LOFT's between its sections (`lofts.ts`).
 * - `pathLoft`: the NURBS `net`, laid at the start of the motion's rail as a
 *   sweep's profile is, its `v` the rail's parameter, each row carried to
 *   its own `v` (`pathLofts.ts`): LOFT's along a path, which ACIS fits a
 *   NurbSurface to (loft/l70–l105). The motion neither scales nor twists.
 */
export type BrepSurface =
  | {
      readonly kind: "plane"
      readonly origin: Vec3
      readonly normal: Vec3
    }
  | {
      readonly kind: "cylinder"
      readonly origin: Vec3
      readonly axis: Vec3
      readonly xAxis: Vec3
      readonly radius: number
      readonly ratio: number
    }
  | {
      readonly kind: "cone"
      readonly apex: Vec3
      readonly axis: Vec3
      readonly xAxis: Vec3
      readonly slope: number
      readonly ratio: number
    }
  | {
      readonly kind: "sphere"
      readonly center: Vec3
      readonly axis: Vec3
      readonly xAxis: Vec3
      readonly radius: number
    }
  | {
      readonly kind: "torus"
      readonly center: Vec3
      readonly axis: Vec3
      readonly xAxis: Vec3
      readonly majorRadius: number
      readonly minorRadius: number
    }
  | {
      readonly kind: "extrusion"
      readonly profile: SweptCurve
      readonly direction: Vec3
    }
  | {
      readonly kind: "revolution"
      readonly profile: SweptCurve
      readonly origin: Vec3
      readonly axis: Vec3
    }
  | {
      readonly kind: "sweep"
      readonly profile: SweptCurve
      readonly motion: SweepMotion
    }
  | { readonly kind: "nurbs"; readonly surface: NurbsSurface }
  | {
      readonly kind: "pathLoft"
      readonly net: NurbsSurface
      readonly motion: SweepMotion
    }

/**
 * The curve a general sweep carries its profile along (`railSweeps.ts`): a
 * segment from `start` to `end` on `[0, 1]`, or an ellipse or a spline by
 * their own parameter, as a swept profile is read.
 */
export type RailCurve =
  | { readonly kind: "line"; readonly start: Vec3; readonly end: Vec3 }
  | SweptCurve

/**
 * How a general sweep carries its profile, laid at the rail's point at
 * `range[0]`, to `range[1]` (`range[0] < range[1]`): by the rail's frame,
 * scaled from 1 to `scale` and twisted from 0 to `twist` radians round the
 * tangent, right-handed, both linear in the rail's parameter. `fixed`: never
 * turned, each point running a copy of the rail (LOFT along one guide).
 */
export interface SweepMotion {
  readonly rail: RailCurve
  readonly range: readonly [number, number]
  readonly scale: number
  readonly twist: number
  readonly fixed?: true
}

/**
 * A profile a swept surface carries, by its own parameter: an ellipse's
 * `center + majorAxis cos t + minorAxis sin t` (a circle's when its axes are
 * as long and square), a spline's NURBS on its knots.
 */
export type SweptCurve =
  | {
      readonly kind: "ellipse"
      readonly center: Vec3
      readonly majorAxis: Vec3
      readonly minorAxis: Vec3
    }
  | { readonly kind: "spline"; readonly curve: BSplineCurve }

/**
 * Where on its surface a face made by a sweep lies: `u` from `u[0]` to `u[1]`
 * and `v` likewise, in the surface's own parameters (`surfacePoint`) — round
 * its axis and along it for a cylinder or a cone, round and over the tube for
 * a sphere or a torus, round the axis and along the profile for a revolution,
 * along the profile and the direction for an extrusion. The face's outside is
 * where `∂u × ∂v` points while both run their way: a range run backwards turns
 * it inwards, as a hole's wall faces its axis (r01, ACIS's `IsOuterNormal`).
 * A face without one is a primitive's: a whole turn round, between its loops.
 */
export interface FaceDomain {
  readonly u: readonly [number, number]
  readonly v: readonly [number, number]
}

export interface BrepFace {
  readonly surface: BrepSurface
  readonly loops: readonly BrepLoop[]
  readonly domain?: FaceDomain
}

/**
 * `v` with no -0, which a file cannot hold (it reads back 0): every point
 * and direction a solid stores passes here, so a round trip is exact.
 */
export function unsigned0(v: Vec3): Vec3 {
  return { x: v.x + 0, y: v.y + 0, z: v.z + 0 }
}

/** A domain with no -0, as {@link unsigned0}. */
export function unsignedDomain(d: FaceDomain): FaceDomain {
  return { u: [d.u[0] + 0, d.u[1] + 0], v: [d.v[0] + 0, d.v[1] + 0] }
}

/** A NURBS with no -0 in its points or its knots. */
export function unsignedNurbs(curve: BSplineCurve): BSplineCurve {
  return {
    ...curve,
    knots: curve.knots.map((k) => k + 0),
    controlPoints: curve.controlPoints.map(unsigned0),
  }
}

/**
 * The solid with flat faces through `vertices`: its edges `ends`, each run
 * from its first vertex to its second, and its faces the vertex cycles
 * `faces`, each counter-clockwise seen from outside — which the face's
 * coedges follow, along their edge or against it.
 */
export function polyhedronBrep(
  points: readonly Vec3[],
  ends: readonly (readonly [number, number])[],
  faces: readonly (readonly number[])[]
): Brep {
  const vertices = points.map(unsigned0)
  return {
    vertices,
    edges: ends.map(([start, end]) => ({
      start,
      end,
      curve: { kind: "line" },
    })),
    faces: faces.map((cycle) => {
      // Newell's normal: exact for a face along the axes, unbiased for any;
      // from its first corner, as far from the origin the products of the
      // coordinates would swamp the face's own size.
      const o = vertices[cycle[0]]
      let n: Vec3 = { x: 0, y: 0, z: 0 }
      cycle.forEach((a, i) => {
        n = add3(
          n,
          cross3(
            sub3(vertices[a], o),
            sub3(vertices[cycle[(i + 1) % cycle.length]], o)
          )
        )
      })
      return {
        surface: {
          kind: "plane",
          origin: vertices[cycle[0]],
          normal: unsigned0(normalize3(n) ?? n),
        },
        loops: [
          cycle.map((a, i) => {
            const b = cycle[(i + 1) % cycle.length]
            const along = ends.findIndex(([s, e]) => s === a && e === b)
            return along >= 0
              ? { edge: along, reversed: false }
              : {
                  edge: ends.findIndex(([s, e]) => s === b && e === a),
                  reversed: true,
                }
          }),
        ],
      }
    }),
  }
}

/**
 * The box with a corner at `corner` and sides `u`, `v` and `w`, which must
 * turn right-handed (`(u × v) · w > 0`). Its edges run as ACIS runs a box's
 * (solid/p01): the bottom's round the bottom face, the top's round the top,
 * the risers down; the bottom's come first, which in plan, where a top edge
 * hides one, is the edge AutoCAD finds (solid/s01, e07). The faces in ACIS's
 * order: top, bottom, then round from the side facing away from `v`.
 */
export function boxBrep(corner: Vec3, u: Vec3, v: Vec3, w: Vec3): Brep {
  const base = [
    corner,
    add3(corner, u),
    add3(add3(corner, u), v),
    add3(corner, v),
  ]
  return polyhedronBrep(
    [...base, ...base.map((p) => add3(p, w))],
    [
      [0, 3],
      [3, 2],
      [2, 1],
      [1, 0],
      [4, 5],
      [5, 6],
      [6, 7],
      [7, 4],
      [4, 0],
      [5, 1],
      [6, 2],
      [7, 3],
    ],
    // Each loop starts where ACIS's does (solid-edits/p244's MPDUMP): the
    // top's at the corner along u, a side's at its top corner going down.
    // UCS Face lays X along the first of two edges as near (ucs/p545, p550).
    [
      [5, 6, 7, 4],
      [2, 1, 0, 3],
      [4, 0, 1, 5],
      [7, 3, 0, 4],
      [6, 2, 3, 7],
      [5, 1, 2, 6],
    ]
  )
}

/**
 * The wedge on the base from `corner` along `u` and `v`, rising `w` over the
 * base's edge at `corner` along `v` and sloping down to the far edge along
 * `u`, right-handed as a box. ACIS builds it as that end triangle swept along
 * `v` (solid/w01): its vertices, edges, their sense and the faces — slope,
 * back, bottom, the far end, the near end — in ACIS's order, which decides
 * the edge found in plan where the slope hides a side of the base.
 */
export function wedgeBrep(corner: Vec3, u: Vec3, v: Vec3, w: Vec3): Brep {
  const a = corner
  const b = add3(a, u)
  const c = add3(b, v)
  const d = add3(a, v)
  const e = add3(a, w)
  const f = add3(d, w)
  return polyhedronBrep(
    [c, f, d, a, b, e],
    [
      [0, 1],
      [4, 0],
      [1, 2],
      [5, 1],
      [2, 0],
      [3, 2],
      [3, 4],
      [4, 5],
      [5, 3],
    ],
    [
      [0, 1, 5, 4],
      [1, 2, 3, 5],
      [2, 0, 4, 3],
      [1, 0, 2],
      [3, 4, 5],
    ]
  )
}

/**
 * The pyramid on the regular polygon `base`, its corners counter-clockwise
 * about `up`, rising to `apex`, or, given `top` (the top's corners over the
 * base's), its frustum. Its edges run as ACIS runs them (solid/y01, y02,
 * y09): the base's round the base face, the top's round the top, the slanted
 * ones from the apex or the top down.
 */
export function pyramidBrep(
  base: readonly Vec3[],
  apex: Vec3,
  top: readonly Vec3[] | null
): Brep {
  const n = base.length
  const next = (k: number) => (k + 1) % n
  const ends: [number, number][] = base.map((_, k) => [next(k), k])
  if (!top) {
    return polyhedronBrep(
      [...base, apex],
      [...ends, ...base.map((_, k): [number, number] => [n, k])],
      [base.map((_, k) => (n - k) % n), ...base.map((_, k) => [k, next(k), n])]
    )
  }
  return polyhedronBrep(
    [...base, ...top],
    [
      ...ends,
      ...top.map((_, k): [number, number] => [n + k, n + next(k)]),
      ...base.map((_, k): [number, number] => [n + k, k]),
    ],
    [
      base.map((_, k) => (n - k) % n),
      top.map((_, k) => n + k),
      ...base.map((_, k) => [k, next(k), n + next(k), n + k]),
    ]
  )
}

/**
 * A cylinder's, a cone's or a frustum's boundary: its base the circle or
 * ellipse round `center`, `rx` along `xAxis` and `ry` across, rising
 * `height` along `axis` to the same `topScale` times as wide, or to a point
 * when that is 0. As ACIS makes one (solid/c01, k01, c04): its seam, both
 * curves' vertex, along `xAxis`; the base's edge about −`axis`, the top's
 * about `axis`; the faces round, base, top; a point's edge at the apex.
 */
export function roundBrep(
  center: Vec3,
  axis: Vec3,
  xAxis: Vec3,
  rx: number,
  ry: number,
  height: number,
  topScale: number
): Brep {
  const top = add3(center, scale3(axis, height))
  const y = cross3(axis, xAxis)
  const ring = (at: Vec3, normal: Vec3, k: number): BrepCurve =>
    rx === ry
      ? { kind: "circle", center: at, normal, radius: rx * k }
      : {
          kind: "ellipse",
          center: at,
          normal,
          majorAxis: rx > ry ? scale3(xAxis, rx * k) : scale3(y, ry * k),
          ratio: Math.min(rx, ry) / Math.max(rx, ry),
        }
  const down = scale3(axis, -1)
  const pointed = topScale === 0
  let side: BrepSurface
  if (topScale === 1) {
    side = {
      kind: "cylinder",
      origin: center,
      axis,
      xAxis,
      radius: rx,
      ratio: ry / rx,
    }
  } else {
    // The apex is where the side, carried on, narrows to nothing: over the
    // base when the top is narrower, under it when wider (k02).
    const narrows = topScale < 1
    const reach = height / Math.abs(1 - topScale)
    side = {
      kind: "cone",
      apex: add3(center, scale3(axis, narrows ? reach : -reach)),
      axis: narrows ? down : axis,
      xAxis,
      slope: rx / reach,
      ratio: ry / rx,
    }
  }
  return mappedUnsigned({
    vertices: [
      add3(center, scale3(xAxis, rx)),
      pointed ? top : add3(top, scale3(xAxis, rx * topScale)),
    ],
    edges: [
      { start: 0, end: 0, curve: ring(center, down, 1) },
      {
        start: 1,
        end: 1,
        curve: pointed ? { kind: "point" } : ring(top, axis, topScale),
      },
    ],
    faces: [
      {
        surface: side,
        loops: [
          [{ edge: 0, reversed: true }],
          [{ edge: 1, reversed: !pointed }],
        ],
      },
      {
        surface: { kind: "plane", origin: center, normal: down },
        loops: [[{ edge: 0, reversed: false }]],
      },
      ...(pointed
        ? []
        : [
            {
              surface: { kind: "plane" as const, origin: top, normal: axis },
              loops: [[{ edge: 1, reversed: false }]],
            },
          ]),
    ],
  })
}

/**
 * A sphere's boundary: one face, closed on itself, with no loop, no edge and
 * no vertex (solid/h01's MPDUMP).
 */
export function sphereBrep(
  center: Vec3,
  axis: Vec3,
  xAxis: Vec3,
  radius: number
): Brep {
  return mappedUnsigned({
    vertices: [],
    edges: [],
    faces: [
      { surface: { kind: "sphere", center, axis, xAxis, radius }, loops: [] },
    ],
  })
}

/**
 * A torus' boundary: a doughnut's one face with no loop; an apple's or a
 * lemon's with a point's edge at each pole, where the tube meets the axis,
 * the north first; a vortex's both at its centre (r05's MPDUMP).
 */
export function torusBrep(
  center: Vec3,
  axis: Vec3,
  xAxis: Vec3,
  majorRadius: number,
  minorRadius: number
): Brep {
  const surface: BrepSurface = {
    kind: "torus",
    center,
    axis,
    xAxis,
    majorRadius,
    minorRadius,
  }
  if (majorRadius > minorRadius) {
    return mappedUnsigned({
      vertices: [],
      edges: [],
      faces: [{ surface, loops: [] }],
    })
  }
  const reach = Math.sqrt(
    Math.max(0, minorRadius * minorRadius - majorRadius * majorRadius)
  )
  const poles =
    reach === 0
      ? [center]
      : [add3(center, scale3(axis, reach)), add3(center, scale3(axis, -reach))]
  const last = poles.length - 1
  return mappedUnsigned({
    vertices: poles,
    edges: [
      { start: 0, end: 0, curve: { kind: "point" } },
      { start: last, end: last, curve: { kind: "point" } },
    ],
    faces: [
      {
        surface,
        loops: [[{ edge: 0, reversed: false }], [{ edge: 1, reversed: false }]],
      },
    ],
  })
}

/** `brep` with no -0 in any point or direction it holds. */
function mappedUnsigned(brep: Brep): Brep {
  return brepMapped(
    brep,
    (p) => p,
    (d) => d,
    false
  )
}

/** The vertex a coedge starts from, in its face's sense. */
export function coedgeStart(brep: Brep, coedge: Coedge): number {
  const { start, end } = brep.edges[coedge.edge]
  return coedge.reversed ? end : start
}

/**
 * The solid carried through a similarity: `point` maps a point, `direction`
 * a direction (the linear part, the scale left out). A reflection would turn
 * every face inside out: its loops are run backwards so each face keeps its
 * outside on the normal's side, and a circle or ellipse, still run from the
 * same vertex to the same one, turns about its mirrored normal reversed.
 */
export function brepMapped(
  brep: Brep,
  point: (p: Vec3) => Vec3,
  direction: (d: Vec3) => Vec3,
  reflects: boolean,
  scale = 1
): Brep {
  const at = (p: Vec3) => unsigned0(point(p))
  // A unit direction is kept to the bit when the map leaves it, as the
  // identity does when a solid is made.
  const unit = (d: Vec3) => {
    const turned = direction(d)
    const n = isUnit(turned) ? turned : (normalize3(turned) ?? d)
    return unsigned0(n)
  }
  const turn = (normal: Vec3) => {
    const n = unit(normal)
    return reflects ? unsigned0(scale3(n, -1)) : n
  }
  const curve = (c: BrepCurve): BrepCurve => {
    switch (c.kind) {
      case "line":
      case "point":
        return c
      case "circle":
        return {
          kind: "circle",
          center: at(c.center),
          normal: turn(c.normal),
          radius: c.radius * scale,
        }
      case "ellipse":
        return {
          kind: "ellipse",
          center: at(c.center),
          normal: turn(c.normal),
          majorAxis: unsigned0(scale3(direction(c.majorAxis), scale)),
          ratio: c.ratio,
        }
      case "spline":
        return { kind: "spline", curve: splineMapped(c.curve, at) }
      case "swept":
        return {
          ...c,
          motion: motion(c.motion),
          point: at(c.point),
          ...(c.track ? { track: splineMapped(c.track, at) } : {}),
        }
    }
  }
  const vector = (v: Vec3) => unsigned0(scale3(direction(v), scale))
  // One motion mapped once, so a face and its edges keep sharing it (its
  // frame's table is made once): mirrored, the twist turns the other way.
  const motions = new Map<SweepMotion, SweepMotion>()
  const motion = (m: SweepMotion): SweepMotion => {
    const found = motions.get(m)
    if (found) return found
    const rail: RailCurve =
      m.rail.kind === "line"
        ? { kind: "line", start: at(m.rail.start), end: at(m.rail.end) }
        : profile(m.rail)
    const mapped: SweepMotion = {
      rail,
      range: [m.range[0], m.range[1]],
      scale: m.scale,
      twist: reflects ? -m.twist : m.twist,
      ...(m.fixed ? { fixed: true as const } : {}),
    }
    motions.set(m, mapped)
    return mapped
  }
  const profile = (c: SweptCurve): SweptCurve =>
    c.kind === "ellipse"
      ? {
          kind: "ellipse",
          center: at(c.center),
          majorAxis: vector(c.majorAxis),
          minorAxis: vector(c.minorAxis),
        }
      : { kind: "spline", curve: splineMapped(c.curve, at) }
  const surface = (s: BrepSurface): BrepSurface => {
    switch (s.kind) {
      case "plane":
        return { kind: "plane", origin: at(s.origin), normal: unit(s.normal) }
      case "cylinder":
        return {
          ...s,
          origin: at(s.origin),
          axis: unit(s.axis),
          xAxis: unit(s.xAxis),
          radius: s.radius * scale,
        }
      case "cone":
        return {
          ...s,
          apex: at(s.apex),
          axis: unit(s.axis),
          xAxis: unit(s.xAxis),
        }
      case "sphere":
        return {
          ...s,
          center: at(s.center),
          axis: unit(s.axis),
          xAxis: unit(s.xAxis),
          radius: s.radius * scale,
        }
      case "torus":
        return {
          ...s,
          center: at(s.center),
          axis: unit(s.axis),
          xAxis: unit(s.xAxis),
          majorRadius: s.majorRadius * scale,
          minorRadius: s.minorRadius * scale,
        }
      case "extrusion": {
        // Mirrored, the profile runs backwards so `∂u × ∂v` still points out.
        const mapped = profile(s.profile)
        return {
          kind: "extrusion",
          profile: reflects ? sweptReversed(mapped) : mapped,
          direction: unit(s.direction),
        }
      }
      case "revolution":
        return {
          kind: "revolution",
          profile: profile(s.profile),
          origin: at(s.origin),
          axis: unit(s.axis),
        }
      case "sweep": {
        // Mirrored, the profile runs backwards so `∂u × ∂v` still points out.
        const mapped = profile(s.profile)
        return {
          kind: "sweep",
          profile: reflects ? sweptReversed(mapped) : mapped,
          motion: motion(s.motion),
        }
      }
      case "nurbs": {
        // Mirrored, it runs backwards along `u`, as a sweep's profile does.
        const mapped = nurbsSurfaceMapped(s.surface, at)
        return {
          kind: "nurbs",
          surface: reflects ? nurbsSurfaceReversedU(mapped) : mapped,
        }
      }
      case "pathLoft": {
        // Its net laid at the rail's start as a sweep's profile is: mapped
        // with it, and mirrored run backwards along `u`.
        const mapped = nurbsSurfaceMapped(s.net, at)
        return {
          kind: "pathLoft",
          net: reflects ? nurbsSurfaceReversedU(mapped) : mapped,
          motion: motion(s.motion),
        }
      }
    }
  }
  return {
    vertices: brep.vertices.map(at),
    edges: brep.edges.map((e) => ({ ...e, curve: curve(e.curve) })),
    faces: brep.faces.map((face) => ({
      surface: surface(face.surface),
      loops: reflects
        ? face.loops.map((loop) =>
            [...loop].reverse().map((c) => ({ ...c, reversed: !c.reversed }))
          )
        : face.loops,
      ...(face.domain
        ? {
            domain: unsignedDomain(
              domainMapped(face.surface, face.domain, reflects, scale)
            ),
          }
        : {}),
    })),
  }
}

function splineMapped(
  curve: BSplineCurve,
  point: (p: Vec3) => Vec3
): BSplineCurve {
  return unsignedNurbs({
    ...curve,
    controlPoints: curve.controlPoints.map(point),
  })
}

/** The profile run the other way: an ellipse's angle and a spline's knots mirrored. */
function sweptReversed(c: SweptCurve): SweptCurve {
  return c.kind === "ellipse"
    ? { ...c, minorAxis: unsigned0(scale3(c.minorAxis, -1)) }
    : { kind: "spline", curve: unsignedNurbs(bsplineReversed(c.curve)) }
}

/**
 * A face's domain through a similarity: lengths along an axis or a
 * direction scale; a reflection turns every angle round the other way (the
 * surface's Y is its axis × its X, mapped: `S'(u, v) = M S(−u, v)`), and an
 * extrusion's or a general sweep's profile, run backwards, takes its
 * parameter from the other end (a sweep's rail keeps its own).
 */
function domainMapped(
  s: BrepSurface,
  d: FaceDomain,
  reflects: boolean,
  scale: number
): FaceDomain {
  const lengthwise = s.kind === "cylinder" || s.kind === "cone"
  const v: [number, number] =
    lengthwise || s.kind === "extrusion"
      ? [d.v[0] * scale, d.v[1] * scale]
      : [d.v[0], d.v[1]]
  if (!reflects) return { u: [d.u[0], d.u[1]], v }
  if (s.kind === "extrusion" || s.kind === "sweep") {
    const c =
      s.profile.kind === "ellipse"
        ? 0
        : s.profile.curve.knots[0] +
          s.profile.curve.knots[s.profile.curve.knots.length - 1]
    return { u: [c - d.u[1], c - d.u[0]], v }
  }
  if (s.kind === "nurbs" || s.kind === "pathLoft") {
    const k = s.kind === "nurbs" ? s.surface.knotsU : s.net.knotsU
    const c = k[0] + k[k.length - 1]
    return { u: [c - d.u[1], c - d.u[0]], v }
  }
  return { u: [-d.u[1], -d.u[0]], v }
}

/** A planar face as a region of its plane: the plane's frame and the face's loops in it. */
export interface PlanarFace {
  /** The object coordinate system of the outward normal, DXF's arbitrary axis. */
  readonly axes: Axes3
  /** How far the plane lies from the origin along that normal. */
  readonly elevation: number
  readonly face: RegionFace
}

const WORLD: Axes3 = {
  x: { x: 1, y: 0, z: 0 },
  y: { x: 0, y: 1, z: 0 },
  z: { x: 0, y: 0, z: 1 },
}

/**
 * The face as the kernel's planar region in its plane: read in the OCS of its
 * outward normal, its outline is counter-clockwise and its holes clockwise,
 * as a region's are; a circle or an ellipse is an arc or an elliptical arc of
 * it, a whole one round from its vertex. What EXPLODE leaves of it
 * (solid/p09), and how its area is measured — then `about` a vertex of the
 * solid: a shoelace far from the origin loses a small face's area to
 * rounding.
 */
export function planarFace(
  brep: Brep,
  face: BrepFace,
  about: Vec3 = ORIGIN
): PlanarFace {
  const normal = face.surface.kind === "plane" ? face.surface.normal : WORLD.z
  const axes = arbitraryAxis(normal) ?? WORLD
  const flat = (p: Vec3) => {
    const q = worldToAxes(axes, sub3(p, about))
    return { x: q.x, y: q.y }
  }
  const loops = face.loops.map((loop) =>
    loop.map((coedge): PlanarCurve => {
      const { start, end, curve } = brep.edges[coedge.edge]
      const [from, to] = coedge.reversed ? [end, start] : [start, end]
      const a = flat(brep.vertices[from])
      const b = flat(brep.vertices[to])
      if (curve.kind === "line" || curve.kind === "point") {
        return { kind: "line", start: a, end: b }
      }
      if (curve.kind === "spline" || curve.kind === "swept") {
        const nurbs =
          curve.kind === "spline"
            ? curve.curve
            : trajectoryCurve(
                curve.motion,
                curve.point,
                ...sweptSpan(curve),
                curve.track
              )
        const { start: lo, end: hi } = bsplineDomain(nurbs)
        const mapped = splineMapped(nurbs, (p) => ({
          ...flat(p),
          z: 0,
        }))
        const flatCurve =
          curve.kind === "spline"
            ? endsOnPoints(
                mapped,
                { ...flat(brep.vertices[start]), z: 0 },
                { ...flat(brep.vertices[end]), z: 0 }
              )
            : mapped
        return coedge.reversed
          ? { kind: "spline", curve: flatCurve, from: hi, to: lo }
          : { kind: "spline", curve: flatCurve, from: lo, to: hi }
      }
      // Counter-clockwise in the face's plane when its normal and the
      // curve's agree, the coedge's own way.
      const turns =
        (dot3(curve.normal, axes.z) > 0 ? 1 : -1) * (coedge.reversed ? -1 : 1)
      const c = flat(curve.center)
      const angle = (p: { x: number; y: number }) =>
        Math.atan2(p.y - c.y, p.x - c.x)
      const sweep = (from: number, to: number) => {
        if (start === end) return turns * 2 * Math.PI
        const ccw =
          (((to - from) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)
        return turns > 0 ? ccw : ccw - 2 * Math.PI
      }
      if (curve.kind === "circle") {
        return {
          kind: "arc",
          center: c,
          radius: curve.radius,
          startAngle: angle(a),
          sweep: sweep(angle(a), angle(b)),
        }
      }
      const tip = worldToAxes(axes, curve.majorAxis)
      const major = { x: tip.x, y: tip.y }
      const size = Math.hypot(major.x, major.y)
      // The parameter of a point in the ellipse's own frame of the plane.
      const param = (p: { x: number; y: number }) => {
        const dx = p.x - c.x
        const dy = p.y - c.y
        const u = (dx * major.x + dy * major.y) / size
        const v = (-dx * major.y + dy * major.x) / size
        return Math.atan2(v / curve.ratio, u)
      }
      return {
        kind: "ellipse",
        center: c,
        majorAxis: major,
        ratio: curve.ratio,
        startParam: param(a),
        sweep: sweep(param(a), param(b)),
      }
    })
  )
  return {
    axes,
    elevation:
      face.surface.kind === "plane"
        ? dot3(sub3(face.surface.origin, about), axes.z)
        : 0,
    face: { loops },
  }
}

const ORIGIN: Vec3 = { x: 0, y: 0, z: 0 }

/**
 * The perimeter of the ellipse of semi-axes `a` and `b`, exact to the last
 * digits by the arithmetic-geometric mean (Gauss–Kummer): no closed form
 * exists, and a series or a sum of chords loses digits AREA shows.
 */
export function ellipsePerimeter(a: number, b: number): number {
  let x = Math.max(a, b)
  let y = Math.min(a, b)
  let sum = (x * x - y * y) / 2
  let weight = 0.5
  // The mean converges quadratically: a handful of steps reach the float's
  // last digit; the cap only bounds a degenerate input.
  for (let i = 0; i < AGM_STEPS && x - y > Number.EPSILON * x; i++) {
    const c = (x - y) / 2
    weight *= 2
    sum += weight * c * c
    ;[x, y] = [(x + y) / 2, Math.sqrt(x * y)]
  }
  const top = Math.max(a, b)
  return (2 * Math.PI * (top * top - sum)) / x
}

const AGM_STEPS = 64

/**
 * Where along `axis` from `origin` each of a round face's loops lies: a
 * circle's or ellipse's centre, an apex's point.
 */
export function loopHeights(
  brep: Brep,
  face: BrepFace,
  origin: Vec3,
  axis: Vec3
): number[] {
  return face.loops.map((loop) => {
    const edge = brep.edges[loop[0].edge]
    const at =
      edge.curve.kind === "circle" || edge.curve.kind === "ellipse"
        ? edge.curve.center
        : brep.vertices[edge.start]
    return dot3(sub3(at, origin), axis)
  })
}

/**
 * A plane face's spline edge as its region reads it, in the face's axes from
 * `about`: its own curve, and a chord from its vertex to each end of it.
 * WHY not its ends moved onto the vertices, as `planarFace` draws it: that
 * moves the end span whole, and an end 3.6e-8 off a vertex pooled with the
 * other solid's (two extruded splines leaving one end along one tangent)
 * moved a span 20 long, the cap 2.9e-8 off its area one way round and not
 * the other (the 7d-10's second reading). The chords close the loop by the
 * gap times its own length, not the span's. MASSPROP's moments read it so
 * too (`planeFaceMoments`).
 */
export function planeSplineEdge(
  brep: Brep,
  coedge: Coedge,
  flat: PlanarFace,
  about: Vec3
): readonly PlanarCurve[] {
  const { start, end, curve } = brep.edges[coedge.edge]
  if (curve.kind !== "spline") return []
  const toFlat = (p: Vec3) => {
    const q = sub3(p, about)
    return { x: dot3(q, flat.axes.x), y: dot3(q, flat.axes.y), z: 0 }
  }
  const own = splineMapped(curve.curve, toFlat)
  const { start: lo, end: hi } = bsplineDomain(own)
  const [from, to] = coedge.reversed ? [hi, lo] : [lo, hi]
  const [v0, v1] = coedge.reversed ? [end, start] : [start, end]
  return [
    { kind: "spline", curve: own, from, to },
    {
      kind: "line",
      start: toFlat(brep.vertices[v0]),
      end: bsplinePoint(own, from),
    },
    {
      kind: "line",
      start: bsplinePoint(own, to),
      end: toFlat(brep.vertices[v1]),
    },
  ]
}

/**
 * A plane face's area by Green, its swept edges along their exact
 * trajectories (`trajectoryRule`), its splines as `planeSplineEdge` reads
 * them, the rest as `planarFace` draws them: that draws a swept edge as a spline near it, and the walls beside the face
 * are measured on the trajectory itself.
 */
function planeFaceArea(
  brep: Brep,
  face: BrepFace,
  flat: PlanarFace,
  about: Vec3
): number {
  let area = 0
  face.loops.forEach((loop, i) =>
    loop.forEach((coedge, j) => {
      const c = brep.edges[coedge.edge].curve
      const met = planeMeetingNodes(brep, face, coedge)
      if (met) {
        for (const { p, d, w } of met) {
          const x = dot3(sub3(p, about), flat.axes.x)
          const y = dot3(sub3(p, about), flat.axes.y)
          area +=
            ((x * dot3(d, flat.axes.y) - y * dot3(d, flat.axes.x)) / 2) * w
        }
        return
      }
      if (c.kind === "spline") {
        for (const piece of planeSplineEdge(brep, coedge, flat, about)) {
          area += curveSweptArea(piece)
        }
        return
      }
      if (c.kind !== "swept") {
        area += curveSweptArea(flat.face.loops[i][j])
        return
      }
      const [t0, t1] = sweptSpan(c)
      const [from, to] = coedge.reversed ? [t1, t0] : [t0, t1]
      for (const { t, w } of trajectoryRule(c.motion, from, to)) {
        const d = sub3(sweptEdgePoint(c, t), about)
        const v = sweptEdgeVelocity(c, t)
        const x = dot3(d, flat.axes.x)
        const y = dot3(d, flat.axes.y)
        area += ((x * dot3(v, flat.axes.y) - y * dot3(v, flat.axes.x)) / 2) * w
      }
    })
  )
  return area
}

/**
 * The point a plane face's region is measured about: its first loop's first
 * vertex. WHY not the point the solid is measured about: Green's sum round a
 * loop that does not close, an ellipse ending a hair off the vertex its
 * line starts at, is off by the gap times its distance from the point
 * measured about. A bar of radius 1e-3 cut by a box's top and side, the
 * cut's vertex 1.6e-10 off its ellipse: its top's area 8.6e-10 off about the
 * bar's foot, 7 away, its volume 8e-5 of itself (the 7d-13's point 2).
 */
export function planeFacePoint(brep: Brep, face: BrepFace): Vec3 | null {
  const first = face.loops[0]?.[0]
  return first ? brep.vertices[coedgeStart(brep, first)] : null
}

/**
 * A face's area and its flux `∫ (x − about) · n dA` (three times the volume
 * it bounds with `about`): a plane's by its region, a cylinder's or cone's
 * between its loops' heights in closed form.
 */
function faceMeasures(
  brep: Brep,
  face: BrepFace,
  about: Vec3,
  need: "area" | "flux"
): { area: number; flux: number } {
  const s = face.surface
  if (s.kind !== "plane" && face.domain) {
    return faceRegionMeasures(brep, face, about, need)
  }
  switch (s.kind) {
    case "extrusion":
    case "revolution":
    case "sweep":
    case "nurbs":
    case "pathLoft":
      // Never without its domain (brepIsClosed).
      return { area: 0, flux: 0 }
    case "plane": {
      const own = planeFacePoint(brep, face) ?? about
      const flat = planarFace(brep, face, own)
      const area = planeFaceArea(brep, face, flat, own)
      return { area, flux: dot3(sub3(s.origin, about), flat.axes.z) * area }
    }
    case "cylinder": {
      const [t0, t1] = loopHeights(brep, face, s.origin, s.axis)
      const h = Math.abs(t1 - t0)
      const rx = s.radius
      const ry = s.radius * s.ratio
      return {
        area: ellipsePerimeter(rx, ry) * h,
        flux: 2 * Math.PI * rx * ry * h,
      }
    }
    case "cone": {
      // Measured from the face's own height, as `brepMoments` is: a cone all
      // but a cylinder has its apex far off (1.4e13 for a face 0.05 tall,
      // massProperties.test's seed 1644308971), and t1² − t0² from there
      // lost the face's height, its volume 1.8e-2 off. With R the radius
      // along X at the base, H the face's height and S its heights' sum from
      // there, t1² − t0² = H(2·base + S), and the flux, −πk²r(t1² − t0²)
      // (apex − about)·axis, is πrH(2R + kS)(R − k·e), e the base's height
      // over `about`.
      const base = Math.min(...loopHeights(brep, face, s.apex, s.axis))
      const origin = add3(s.apex, scale3(s.axis, base))
      const heights = loopHeights(brep, face, origin, s.axis)
      const h0 = Math.min(...heights)
      const h1 = Math.max(...heights)
      const k = s.slope
      const r = s.ratio
      const radius = k * base
      const height = h1 - h0
      const wide = 2 * radius + k * (h0 + h1)
      const e = dot3(sub3(origin, about), s.axis)
      return {
        area:
          ((height * wide) / 2) *
          ellipsePerimeter(Math.hypot(r, k * r), Math.hypot(1, k * r)),
        flux: Math.PI * r * height * wide * (radius - k * e),
      }
    }
    case "sphere":
      return {
        area: 4 * Math.PI * s.radius ** 2,
        flux: 4 * Math.PI * s.radius ** 3,
      }
    case "torus": {
      // Swept round the axis, the tube's arc on which ρ = R + r cos φ ≥ 0:
      // ∫ 2π ρ r dφ, and the flux of (R cos φ + r) over it (r05, r06).
      const R = s.majorRadius
      const r = s.minorRadius
      const half = tubeHalfAngle(R, r)
      const sin = Math.sin(half)
      return {
        area: 2 * Math.PI * r * (2 * R * half + 2 * r * sin),
        flux:
          2 *
          Math.PI *
          r *
          ((R * R + r * r) * 2 * sin +
            R * r * (half + sin * Math.cos(half)) +
            2 * r * R * half),
      }
    }
  }
}

/** How far round its tube a torus' face runs either way from its outside: π for a doughnut. */
export function tubeHalfAngle(major: number, minor: number): number {
  return Math.acos(Math.max(-1, Math.min(1, -major / minor)))
}

/**
 * How far a sphere or a torus reaches from its centre along each world axis,
 * a face with no edge to bound it (solid/h01, r01). A torus' tube circle,
 * kept where it lies outside the axis, reaches `R·s + r·cos(α − φ)` along a
 * direction at `α` to its plane (`s` = cos α), the most at `φ = α` when the
 * tube still runs there, else at its arc's end.
 */
export function closedSurfaceReach(surface: BrepSurface): Vec3 | null {
  if (surface.kind === "sphere") {
    const { radius } = surface
    return { x: radius, y: radius, z: radius }
  }
  if (surface.kind !== "torus") return null
  const { axis, majorRadius, minorRadius } = surface
  const half = tubeHalfAngle(majorRadius, minorRadius)
  // `s` from the axis' other two components: √(1 − t²) loses an axis
  // tilted 1e-11 off the world's.
  const along = (t: number, s: number) => {
    const alpha = Math.abs(Math.atan2(t, s))
    return (
      majorRadius * s +
      minorRadius * (alpha <= half ? 1 : Math.cos(alpha - half))
    )
  }
  return {
    x: along(axis.x, Math.hypot(axis.y, axis.z)),
    y: along(axis.y, Math.hypot(axis.x, axis.z)),
    z: along(axis.z, Math.hypot(axis.x, axis.y)),
  }
}

/** A box along the world's axes. */
export interface Box3 {
  readonly min: Vec3
  readonly max: Vec3
}

/** The smallest box holding every point. */
export function boxOfPoints(points: readonly Vec3[]): Box3 | null {
  if (points.length === 0) return null
  const min = { x: Infinity, y: Infinity, z: Infinity }
  const max = { x: -Infinity, y: -Infinity, z: -Infinity }
  for (const p of points) {
    min.x = Math.min(min.x, p.x)
    min.y = Math.min(min.y, p.y)
    min.z = Math.min(min.z, p.z)
    max.x = Math.max(max.x, p.x)
    max.y = Math.max(max.y, p.y)
    max.z = Math.max(max.z, p.z)
  }
  return { min, max }
}

/**
 * The points of `center + a cos t + b sin t`, `t` from `from` through
 * `sweep`, that bound it along the world's axes: its ends and where each
 * coordinate turns, `tan t = b_k / a_k`.
 */
export function ellipticalArcExtremes(
  center: Vec3,
  a: Vec3,
  b: Vec3,
  from: number,
  sweep: number
): Vec3[] {
  const at = (t: number) =>
    add3(center, add3(scale3(a, Math.cos(t)), scale3(b, Math.sin(t))))
  const points = [at(from), at(from + sweep)]
  for (const k of ["x", "y", "z"] as const) {
    const turn = Math.atan2(b[k], a[k])
    for (const t of [turn, turn + Math.PI]) {
      const into = sweep >= 0 ? t - from : from - t
      const reach = Math.abs(sweep)
      const past = ((into % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)
      if (past <= reach) points.push(at(t))
    }
  }
  return points
}

/**
 * The B-rep's exact box: its vertices (a cone's apex), its edges' circles
 * and ellipses where they turn, and a sphere's or a torus' reach (MASSPROP's
 * Bounding box, solid/m01–m04; a turned pyramid's is its corners', 6.6800).
 */
export function brepBox(brep: Brep): Box3 | null {
  // Worked out once per B-rep: the snaps ask for it on every pointer move.
  let box = brepBoxes.get(brep)
  if (box === undefined) {
    box = measuredBrepBox(brep)
    brepBoxes.set(brep, box)
  }
  return box
}

const brepBoxes = new WeakMap<Brep, Box3 | null>()

function measuredBrepBox(brep: Brep): Box3 | null {
  const points: Vec3[] = [...brep.vertices]
  for (const edge of brep.edges) {
    const c = edge.curve
    if (c.kind === "spline") {
      const { start, end } = bsplineDomain(c.curve)
      points.push(...curveExtremes((t) => bsplinePoint(c.curve, t), start, end))
      continue
    }
    if (c.kind === "swept") {
      const [a, b] = sweptSpan(c)
      points.push(...curveExtremes((t) => sweptEdgePoint(c, t), a, b))
      continue
    }
    if (c.kind !== "circle" && c.kind !== "ellipse") continue
    const start = brep.vertices[edge.start]
    const end = brep.vertices[edge.end]
    const major =
      c.kind === "circle"
        ? scale3(normalize3(sub3(start, c.center)) ?? WORLD.x, c.radius)
        : c.majorAxis
    const minor = scale3(
      cross3(c.normal, major),
      c.kind === "circle" ? 1 : c.ratio
    )
    const param = (p: Vec3) => {
      const d = sub3(p, c.center)
      return Math.atan2(
        dot3(d, minor) / dot3(minor, minor),
        dot3(d, major) / dot3(major, major)
      )
    }
    const from = param(start)
    const sweep =
      edge.start === edge.end
        ? 2 * Math.PI
        : (((param(end) - from) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)
    points.push(...ellipticalArcExtremes(c.center, major, minor, from, sweep))
  }
  for (const face of brep.faces) {
    const { surface, domain } = face
    if (domain && surface.kind !== "plane") {
      // A face a boolean trimmed reaches no further than its edges where
      // its surface would.
      const region = faceRegion(brep, face)
      points.push(
        ...domainExtremes(surface, domain).filter(
          (p) => !region || regionContains(region, surfaceParams(surface, p))
        )
      )
      continue
    }
    const reach = closedSurfaceReach(surface)
    if (!reach || !("center" in surface)) continue
    points.push(sub3(surface.center, reach), add3(surface.center, reach))
  }
  return boxOfPoints(points)
}

/** Samples a piece of curve is searched by for where a coordinate turns. */
const EXTREME_SAMPLES = 64

/**
 * The points of `f` on `[a, b]` where a world coordinate is greatest or
 * least: its ends and each turn, bracketed by {@link EXTREME_SAMPLES} samples
 * and closed in by golden sections. A smooth curve turns no more often than
 * that; what the sections leave is far under the model's tolerance.
 */
function curveExtremes(f: (t: number) => Vec3, a: number, b: number): Vec3[] {
  const ts = Array.from(
    { length: EXTREME_SAMPLES + 1 },
    (_, k) => a + ((b - a) * k) / EXTREME_SAMPLES
  )
  const ps = ts.map(f)
  const out = [ps[0], ps[ps.length - 1]]
  for (const k of ["x", "y", "z"] as const) {
    for (const sign of [1, -1]) {
      // The ends too: a turn just inside one is bracketed by it.
      for (let i = 0; i < ts.length; i++) {
        const here = sign * ps[i][k]
        const before = Math.max(0, i - 1)
        const after = Math.min(ts.length - 1, i + 1)
        if (here < sign * ps[before][k] || here < sign * ps[after][k]) continue
        let lo = ts[before]
        let hi = ts[after]
        for (let step = 0; step < 60; step++) {
          const m1 = hi - (hi - lo) / GOLDEN
          const m2 = lo + (hi - lo) / GOLDEN
          if (sign * f(m1)[k] > sign * f(m2)[k]) hi = m2
          else lo = m1
        }
        out.push(f((lo + hi) / 2))
      }
    }
  }
  return out
}

const GOLDEN = (1 + Math.sqrt(5)) / 2

/**
 * Where a swept face round an axis reaches furthest along each world axis
 * inside it: on the meridians where that axis' heading turns, each at its
 * own furthest. Its edges hold the rest.
 */
function domainExtremes(s: Curved, d: FaceDomain): Vec3[] {
  if (s.kind === "sweep") return railSweepExtremes(s.profile, s.motion, d)
  if (s.kind === "nurbs") return nurbsSurfaceExtremes(s.surface, d)
  if (s.kind === "pathLoft") return pathLoftExtremes(s.net, s.motion, d)
  if (s.kind !== "sphere" && s.kind !== "torus" && s.kind !== "revolution") {
    return []
  }
  const axis = s.axis
  let x: Vec3
  if (s.kind === "revolution") {
    // The profile's own meridian: its point furthest from the axis.
    const q = curveExtremes(
      (t) => surfacePoint(s, 0, t),
      d.v[0],
      d.v[1]
    ).reduce((far, p) => {
      const w = sub3(p, s.origin)
      const r = sub3(w, scale3(axis, dot3(w, axis)))
      return length3(r) > length3(far) ? r : far
    }, ORIGIN)
    x = normalize3(q) ?? arbitraryAxis(axis)!.x
  } else {
    x = s.xAxis
  }
  const y = cross3(axis, x)
  const thetas = [d.u[0], d.u[1]]
  for (const k of ["x", "y", "z"] as const) {
    const turn = Math.atan2(y[k], x[k])
    for (const base of [turn, turn + Math.PI]) {
      const lo = Math.min(d.u[0], d.u[1])
      const span = Math.abs(d.u[1] - d.u[0])
      const into = (((base - lo) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)
      if (into <= span) thetas.push(lo + into)
    }
  }
  return thetas.flatMap((u) =>
    curveExtremes((v) => surfacePoint(s, u, v), d.v[0], d.v[1])
  )
}

/**
 * The point a B-rep is placed and measured by: its first vertex, else the
 * centre of a sphere or a doughnut, which have none, or of a turned profile.
 */
export function brepAnchor(brep: Brep): Vec3 {
  if (brep.vertices.length > 0) return brep.vertices[0]
  for (const { surface } of brep.faces) {
    if ("center" in surface) return surface.center
    // A doughnut turned of a closed profile: its profile's centre.
    if (surface.kind === "revolution" || surface.kind === "extrusion") {
      const c = surface.profile
      return c.kind === "ellipse" ? c.center : c.curve.controlPoints[0]
    }
  }
  return ORIGIN
}

/**
 * The point a B-rep's volume and moments are measured about: the apex of a
 * cone of it that is one of its vertices, else its anchor. WHY: where another
 * solid's face passes within 1e-10–1e-7 of the apex, the faces round it
 * leave a pinhole there, the meeting crossing itself at the apex, and its
 * flux moves with the point measured about: a bar of 2 whose side passes
 * 1.1e-8 from a cone's apex, their union measured about the bar's first
 * vertex, came 2.9e-7 off, and exact about the apex (the 7d-10's second
 * reading, the bar first). About the pinhole itself it bounds no volume.
 */
export function brepMeasurePoint(brep: Brep): Vec3 {
  return measurePoint(brep, brep.faces, brep.vertices)
}

/** {@link brepMeasurePoint} of some of its faces, closed on their own, and their vertices. */
function measurePoint(
  brep: Brep,
  faces: readonly BrepFace[],
  vertices: readonly Vec3[]
): Vec3 {
  for (const face of faces) {
    if (face.surface.kind !== "cone") continue
    const apex = face.surface.apex
    for (const v of vertices) {
      if (length3(sub3(v, apex)) <= MODEL_TOLERANCE) return v
    }
  }
  return touchVertex(brep, faces) ?? brepAnchor({ vertices, edges: [], faces })
}

/** How near to parallel, as the sine of their angle, two faces' normals are at a vertex where they touch. */
const TOUCH_SINE = 1e-4

/**
 * A vertex where faces on two surfaces touch, their normals parallel there
 * and not along the edge they share from it: a node a boolean cut their
 * meeting at. WHY: within the tolerance round it the surfaces keep apart
 * or cross by less than it, the faces each end on the meeting as their own
 * surface reads it, and the pinhole left there is measured as at a cone's
 * apex: a bar a hair past tangent inside a ball, the bar first, their union
 * and difference came 7.5e-10 and 8.3e-10 off about a vertex of the bar's
 * cap, 1e-13 about the node. A smooth edge, faces tangent all along it (a
 * slot's side into its round end), is no touch: taken first, it left the
 * same union 1.3e-9 off (a second reading's finding).
 */
function touchVertex(brep: Brep, faces: readonly BrepFace[]): Vec3 | null {
  const users = new Map<number, BrepSurface[]>()
  for (const face of faces) {
    for (const loop of face.loops) {
      for (const { edge } of loop) {
        const list = users.get(edge)
        if (list) list.push(face.surface)
        else users.set(edge, [face.surface])
      }
    }
  }
  const parallel = (a: BrepSurface, b: BrepSurface, p: Vec3) => {
    const na = normalize3(surfaceLevel(a, p).gradient)
    const nb = normalize3(surfaceLevel(b, p).gradient)
    return na !== null && nb !== null && length3(cross3(na, nb)) <= TOUCH_SINE
  }
  for (const [index, surfaces] of users) {
    if (surfaces.length !== 2 || surfaces[0] === surfaces[1]) continue
    const [a, b] = surfaces
    const edge = brep.edges[index]
    if (edge.curve.kind === "point") continue
    const ends = [edge.start, edge.end].filter((v) =>
      parallel(a, b, brep.vertices[v])
    )
    if (ends.length === 0) continue
    const trace = curveTrace(
      brep.vertices[edge.start],
      brep.vertices[edge.end],
      edge
    )
    if (parallel(a, b, trace.point((trace.t0 + trace.t1) / 2))) continue
    return brep.vertices[ends[0]]
  }
  // Two curved faces that share no edge there touching at a vertex: a
  // hole's side and a bar tangent to it, each pinched to the point where
  // their surfaces touch. WHY: the ball holed by one rod and cut by another
  // tangent to it (7d-9), the result's touch neither face's edge, was
  // measured about its first vertex, wherever the input's face order put
  // it: 5e-9 off with the hole's face first, 1e-13 about either touch (open
  // by a sliver along the rods' common normal, which every point of their
  // tangent plane measures as nought). Planes are measured exactly about
  // any point, and a vertex where many meet (a pyramid's apex) cost the
  // pairs' square.
  const at = new Map<number, Map<BrepFace, Set<number>>>()
  for (const face of faces) {
    if (face.surface.kind === "plane") continue
    for (const loop of face.loops) {
      for (const { edge } of loop) {
        const { start, end } = brep.edges[edge]
        for (const v of [start, end]) {
          let own = at.get(v)
          if (!own) at.set(v, (own = new Map()))
          let edges = own.get(face)
          if (!edges) own.set(face, (edges = new Set()))
          edges.add(edge)
        }
      }
    }
  }
  for (const v of [...at.keys()].sort((x, y) => x - y)) {
    const list = [...at.get(v)!]
    if (list.length < 2) continue
    const p = brep.vertices[v]
    const normals = list.map(([f]) =>
      normalize3(surfaceLevel(f.surface, p).gradient)
    )
    for (let i = 0; i < list.length; i++) {
      for (let j = i + 1; j < list.length; j++) {
        const [[f, fe], [g, ge]] = [list[i], list[j]]
        const [nf, ng] = [normals[i], normals[j]]
        if (f.surface === g.surface || !nf || !ng) continue
        if (length3(cross3(nf, ng)) > TOUCH_SINE) continue
        if (![...fe].some((e) => ge.has(e))) return p
      }
    }
  }
  return null
}

/**
 * Its faces in the pieces that share no edge, each closed on its own, with
 * the point each is measured about ({@link brepMeasurePoint} of its own
 * vertices). WHY: two pieces each with a pinhole at a cone's apex were
 * measured about the first's, and the other's flux moved with the distance
 * between them: two unions of a bar and a cone 1,000 apart came 6.9e-5 off,
 * 8.3e-5 the other first (the 7d-12's second reading). Two pinholes in one
 * piece are still measured about the first.
 */
export function brepMeasureParts(
  brep: Brep
): readonly { readonly faces: readonly BrepFace[]; readonly about: Vec3 }[] {
  const root = brep.faces.map((_, i) => i)
  const find = (i: number): number => {
    while (root[i] !== i) i = root[i] = root[root[i]]
    return i
  }
  const user: number[] = new Array<number>(brep.edges.length).fill(-1)
  brep.faces.forEach((face, i) => {
    for (const loop of face.loops) {
      for (const { edge } of loop) {
        if (user[edge] < 0) user[edge] = i
        else root[find(i)] = find(user[edge])
      }
    }
  })
  const parts = new Map<number, BrepFace[]>()
  brep.faces.forEach((face, i) => {
    const r = find(i)
    const part = parts.get(r)
    if (part) part.push(face)
    else parts.set(r, [face])
  })
  if (parts.size <= 1) {
    return [{ faces: brep.faces, about: brepMeasurePoint(brep) }]
  }
  return [...parts.values()].map((faces) => {
    const own = new Set<number>()
    for (const face of faces) {
      for (const loop of face.loops) {
        for (const { edge } of loop) {
          own.add(brep.edges[edge].start)
          own.add(brep.edges[edge].end)
        }
      }
    }
    const vertices = [...own].sort((a, b) => a - b).map((v) => brep.vertices[v])
    return { faces, about: measurePoint(brep, faces, vertices) }
  })
}

/**
 * How far its faces, as measured, leave it open: the most its volume
 * changes as the point it is measured about moves within its box, as a
 * share of the volume (of 1 for less). Nought for a closed boundary measured
 * right. The flux about a point moves with the point by `∑ ∫ n dA`: a curved
 * face's from its samples, measured once; a plane's, a cheap face's, from
 * its flux about four points.
 */
export function brepOpening(brep: Brep): number {
  const box = brepBox(brep)
  if (!box) return 0
  const o = brepAnchor(brep)
  let at = 0
  let sum: Vec3 = { x: 0, y: 0, z: 0 }
  const unit = [
    { x: 1, y: 0, z: 0 },
    { x: 0, y: 1, z: 0 },
    { x: 0, y: 0, z: 1 },
  ]
  for (const face of brep.faces) {
    if (face.surface.kind !== "plane" && face.domain) {
      for (const { p, n, w } of faceSamples(brep, face, true)) {
        at += dot3(sub3(p, o), n) * w
        sum = add3(sum, scale3(n, w))
      }
      continue
    }
    const f0 = faceMeasures(brep, face, o, "flux").flux
    at += f0
    const [x, y, z] = unit.map(
      (d) => f0 - faceMeasures(brep, face, add3(o, d), "flux").flux
    )
    sum = add3(sum, { x, y, z })
  }
  let most = 0
  for (const x of [box.min.x, box.max.x]) {
    for (const y of [box.min.y, box.max.y]) {
      for (const z of [box.min.z, box.max.z]) {
        const moved = dot3(sub3({ x, y, z }, o), sum) / 3
        most = Math.max(most, Math.abs(moved))
      }
    }
  }
  return most / Math.max(1, Math.abs(at / 3))
}

/** The area of its whole boundary: AREA's Object of a solid (solid/p01). */
export function brepArea(brep: Brep): number {
  const about = brepAnchor(brep)
  return brep.faces.reduce(
    (sum, face) => sum + faceMeasures(brep, face, about, "area").area,
    0
  )
}

/**
 * The volume it encloses, by the divergence theorem: a third of the flux of
 * the position through its faces, a plane's its area times its distance
 * along its outward normal.
 */
export function brepVolume(brep: Brep): number {
  let sum = 0
  for (const { faces, about } of brepMeasureParts(brep)) {
    for (const face of faces)
      sum += faceMeasures(brep, face, about, "flux").flux
  }
  return sum / 3
}

/**
 * A wire drawn on a face: a segment, an arc `sweep` radians round `normal`
 * from `start` (a whole circle at 2π), or a profile's copy, as its NURBS.
 */
export type Wire =
  | { readonly kind: "line"; readonly start: Vec3; readonly end: Vec3 }
  | { readonly kind: "curve"; readonly curve: BSplineCurve }
  | {
      readonly kind: "arc"
      readonly center: Vec3
      readonly normal: Vec3
      readonly radius: number
      readonly start: Vec3
      readonly sweep: number
    }

/**
 * The parallels a sphere shows for ISOLINES `count`: 2⌊3n/8⌋ + 1, fitted to
 * what AutoCAD 2027 draws for every count probed, 1 to 56 (solid/d06–d08:
 * 3, 4 and 5 all show three, 8 and 10 seven, 16 thirteen).
 */
export function sphereParallels(count: number): number {
  return count <= 0 ? 0 : 2 * Math.floor((3 * count) / 8) + 1
}

/**
 * The isolines ISOLINES draws on a solid's curved faces in 2D Wireframe
 * (solid/d04, d06–d09): `count` rulings of a cylinder from its seam round, of
 * a cone from the side opposite; a sphere's `count` meridians from opposite
 * its X and its {@link sphereParallels}; a torus' `count` tube circles from
 * opposite its X and `count` parallels — round the tube from its inside for
 * a doughnut, spread over an apple's or a lemon's arc. None on a plane, nor
 * with ISOLINES 0.
 */
export function brepIsolines(brep: Brep, count: number): Wire[] {
  const out: Wire[] = []
  if (count <= 0) return out
  const turn = (k: number, from: number) => from + (2 * Math.PI * k) / count
  for (const face of brep.faces) {
    const s = face.surface
    if (s.kind === "plane") continue
    if (face.domain) {
      const region = faceRegion(brep, face)
      const runs: IsoRuns = region
        ? (along, at, from, to) => isoRuns(region, along, at, from, to)
        : (_along, _at, from, to) => [[from, to]]
      out.push(...domainIsolines(s, face.domain, count, runs, region))
      continue
    }
    if (
      s.kind === "extrusion" ||
      s.kind === "revolution" ||
      s.kind === "sweep" ||
      s.kind === "nurbs" ||
      s.kind === "pathLoft"
    ) {
      continue
    }
    const y = cross3(s.axis, s.xAxis)
    const way = (theta: number) =>
      add3(scale3(s.xAxis, Math.cos(theta)), scale3(y, Math.sin(theta)))
    const line = (a: Vec3, b: Vec3) =>
      out.push({ kind: "line", start: unsigned0(a), end: unsigned0(b) })
    const arc = (
      center: Vec3,
      normal: Vec3,
      radius: number,
      start: Vec3,
      sweep: number
    ) => {
      if (radius > 0) {
        out.push({
          kind: "arc",
          center: unsigned0(center),
          normal: unsigned0(normal),
          radius,
          start: unsigned0(start),
          sweep,
        })
      }
    }
    const circle = (center: Vec3, radius: number) =>
      arc(
        center,
        s.axis,
        radius,
        add3(center, scale3(s.xAxis, radius)),
        2 * Math.PI
      )
    switch (s.kind) {
      case "cylinder": {
        const [t0, t1] = loopHeights(brep, face, s.origin, s.axis)
        for (let k = 0; k < count; k++) {
          const theta = turn(k, 0)
          const side = add3(
            s.origin,
            add3(
              scale3(s.xAxis, s.radius * Math.cos(theta)),
              scale3(y, s.radius * s.ratio * Math.sin(theta))
            )
          )
          line(add3(side, scale3(s.axis, t0)), add3(side, scale3(s.axis, t1)))
        }
        break
      }
      case "cone": {
        const [t0, t1] = loopHeights(brep, face, s.apex, s.axis)
        const at = (t: number, theta: number) =>
          add3(
            s.apex,
            add3(
              scale3(s.axis, t),
              add3(
                scale3(s.xAxis, s.slope * t * Math.cos(theta)),
                scale3(y, s.slope * s.ratio * t * Math.sin(theta))
              )
            )
          )
        for (let k = 0; k < count; k++) {
          const theta = turn(k, Math.PI)
          line(at(t0, theta), at(t1, theta))
        }
        break
      }
      case "sphere": {
        const north = add3(s.center, scale3(s.axis, s.radius))
        for (let k = 0; k < count; k++) {
          arc(
            s.center,
            cross3(s.axis, way(turn(k, Math.PI))),
            s.radius,
            north,
            Math.PI
          )
        }
        const parallels = sphereParallels(count)
        for (let j = 1; j <= parallels; j++) {
          const latitude = -Math.PI / 2 + (Math.PI * j) / (parallels + 1)
          circle(
            add3(s.center, scale3(s.axis, s.radius * Math.sin(latitude))),
            s.radius * Math.cos(latitude)
          )
        }
        break
      }
      case "torus": {
        const R = s.majorRadius
        const r = s.minorRadius
        const doughnut = face.loops.length === 0
        const half = tubeHalfAngle(R, r)
        for (let k = 0; k < count; k++) {
          const u = way(turn(k, Math.PI))
          const center = add3(s.center, scale3(u, R))
          const start = add3(
            center,
            add3(
              scale3(u, r * Math.cos(half)),
              scale3(s.axis, -r * Math.sin(half))
            )
          )
          arc(
            center,
            cross3(u, s.axis),
            r,
            start,
            doughnut ? 2 * Math.PI : 2 * half
          )
        }
        for (let j = 0; j < count; j++) {
          const phi = doughnut
            ? turn(j, Math.PI)
            : -half + (2 * half * (j + 1)) / (count + 1)
          circle(
            add3(s.center, scale3(s.axis, r * Math.sin(phi))),
            R + r * Math.cos(phi)
          )
        }
        break
      }
    }
  }
  return out
}

type Curved = Exclude<BrepSurface, { kind: "plane" }>

/** The arc round `axis` through `start`, `sweep` radians, run forwards. */
function arcWire(
  center: Vec3,
  axis: Vec3,
  start: Vec3,
  sweep: number
): Wire | null {
  const radius = length3(sub3(start, center))
  if (!(radius > MODEL_TOLERANCE) || sweep === 0) return null
  return sweep > 0
    ? { kind: "arc", center, normal: axis, radius, start, sweep }
    : {
        kind: "arc",
        center,
        normal: scale3(axis, -1),
        radius,
        start,
        sweep: -sweep,
      }
}

/** The profile's piece from `from` to `to`, carried by `place`, as a NURBS. */
function profileWire(
  c: SweptCurve,
  from: number,
  to: number,
  place: (p: Vec3) => Vec3
): Wire {
  let curve: BSplineCurve
  if (c.kind === "ellipse") {
    curve = conicArcCurve(c.center, c.majorAxis, c.minorAxis, from, to - from)
  } else {
    const { start, end } = bsplineDomain(c.curve)
    const lo = Math.min(from, to)
    const hi = Math.max(from, to)
    curve = lo <= start && hi >= end ? c.curve : bsplineSegment(c.curve, lo, hi)
  }
  return {
    kind: "curve",
    curve: splineMapped(curve, (p) => unsigned0(place(p))),
  }
}

/**
 * A swept face's isolines: a cylinder's, a cone's, a sphere's or a torus'
 * round its axis by {@link turnIsolines}, and across it what the primitive of
 * its surface draws there within the face; a revolution's and an extrusion's
 * of a spline or an ellipse by {@link splitIsolines} both ways (sweeps/d02,
 * d03) — the profile's copies round the axis and circles along it; rulings
 * along the profile and its copies across; a general sweep's likewise, its
 * points' trajectories along the rail and the profile's copies across.
 */
function domainIsolines(
  s: Curved,
  d: FaceDomain,
  count: number,
  runs: IsoRuns,
  region: FaceRegion | null
): Wire[] {
  const out: Wire[] = []
  const add = (w: Wire | null) => {
    if (w) out.push(w)
  }
  const at = (u: number, v: number) => unsigned0(surfacePoint(s, u, v))
  const ruling = (u: number) => {
    for (const [a, b] of runs("v", u, d.v[0], d.v[1])) {
      add({ kind: "line", start: at(u, a), end: at(u, b) })
    }
  }
  const inside = (range: readonly [number, number], t: number) =>
    t > Math.min(...range) + 1e-9 && t < Math.max(...range) - 1e-9
  switch (s.kind) {
    case "cylinder":
    case "cone":
      for (const u of turnIsolines(turnRange(region, d, runs), count)) {
        ruling(u)
      }
      break
    case "sphere":
    case "torus": {
      const R = s.kind === "sphere" ? 0 : s.majorRadius
      const r = s.kind === "sphere" ? s.radius : s.minorRadius
      const y = cross3(s.axis, s.xAxis)
      const out3 = (u: number) =>
        add3(scale3(s.xAxis, Math.cos(u)), scale3(y, Math.sin(u)))
      for (const u of turnIsolines(turnRange(region, d, runs), count)) {
        for (const [a, b] of runs("v", u, d.v[0], d.v[1])) {
          add(
            arcWire(
              add3(s.center, scale3(out3(u), R)),
              cross3(out3(u), s.axis),
              at(u, a),
              b - a
            )
          )
        }
      }
      const across =
        s.kind === "sphere"
          ? Array.from(
              { length: sphereParallels(count) },
              (_, j) =>
                -Math.PI / 2 +
                (Math.PI * (j + 1)) / (sphereParallels(count) + 1)
            )
          : turnIsolines([Math.PI, 3 * Math.PI], count).map((phi) => {
              // Into the face's own range of the tube, a turn at a time.
              const lo = Math.min(...d.v)
              return (
                lo +
                ((((phi - lo) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI))
              )
            })
      const wholeTube = Math.abs(d.v[1] - d.v[0]) >= 2 * Math.PI - 1e-9
      for (const v of across) {
        if (!(s.kind === "torus" && wholeTube) && !inside(d.v, v)) continue
        for (const [a, b] of runs("u", v, d.u[0], d.u[1])) {
          add(
            arcWire(
              add3(s.center, scale3(s.axis, r * Math.sin(v))),
              s.axis,
              at(a, v),
              b - a
            )
          )
        }
      }
      break
    }
    case "revolution": {
      // WHY: a segment a hair off the axis' line or square is turned as a
      // spline of degree 1 (revolvedFace), where ACIS makes a cone: a cone's
      // rulings, no circles.
      const cone =
        s.profile.kind === "spline" &&
        s.profile.curve.degree === 1 &&
        s.profile.curve.controlPoints.length === 2
      const round = cone
        ? turnIsolines(d.u, count)
        : splitIsolines(
            d.u,
            count,
            Math.abs(d.u[1] - d.u[0]) >= 2 * Math.PI - 1e-9
          )
      for (const u of round) {
        for (const [a, b] of runs("v", u, d.v[0], d.v[1])) {
          add(
            profileWire(s.profile, a, b, (p) =>
              turnedAbout(p, s.origin, s.axis, u)
            )
          )
        }
      }
      // A spline of several spans is split by its knots' parameter, as one of
      // one span (p308's) was measured: unverified.
      const along = cone
        ? []
        : splitIsolines(d.v, count, closedOver(s.profile, d.v))
      for (const v of along) {
        for (const [a, b] of runs("u", v, d.u[0], d.u[1])) {
          const p = at(a, v)
          const center = add3(
            s.origin,
            scale3(s.axis, dot3(sub3(p, s.origin), s.axis))
          )
          add(arcWire(center, s.axis, p, b - a))
        }
      }
      break
    }
    case "extrusion": {
      // An ellipse extruded askew is ACIS's elliptical cylinder: rulings round
      // its angle, as a cylinder's (unverified askew).
      if (s.profile.kind === "ellipse") {
        for (const u of turnIsolines(d.u, count)) ruling(u)
        break
      }
      for (const u of splitIsolines(d.u, count, closedOver(s.profile, d.u))) {
        ruling(u)
      }
      for (const v of splitIsolines(d.v, count, false)) {
        for (const [a, b] of runs("u", v, d.u[0], d.u[1])) {
          add(
            profileWire(s.profile, a, b, (p) => add3(p, scale3(s.direction, v)))
          )
        }
      }
      break
    }
    case "sweep": {
      // ACIS's NurbSurface, split as an extruded spline's both ways: so
      // LOFT's along a guide draws on the desktop (none at ISOLINES 1 or 2,
      // at 8 the seam and four more round and four copies across, at 20
      // sixteen across); SWEEP's **unverified** (the desktop showed none).
      const m = s.motion
      const railClosed =
        motionCloses(m, MODEL_TOLERANCE) &&
        Math.abs(Math.abs(d.v[1] - d.v[0]) - (m.range[1] - m.range[0])) <= 1e-9
      for (const u of splitIsolines(d.u, count, closedOver(s.profile, d.u))) {
        const p = sweptPoint(s.profile, u)
        for (const [a, b] of runs("v", u, d.v[0], d.v[1])) {
          add({
            kind: "curve",
            curve: splineMapped(trajectoryCurve(m, p, a, b), unsigned0),
          })
        }
      }
      for (const v of splitIsolines(d.v, count, railClosed)) {
        for (const [a, b] of runs("u", v, d.u[0], d.u[1])) {
          add(profileWire(s.profile, a, b, (p) => motionPoint(m, p, v)))
        }
      }
      break
    }
    case "nurbs": {
      // Split as ACIS's other NurbSurfaces are, both ways (**unverified**
      // for a loft: no desktop pass drew one).
      const periods = nurbsSurfacePeriods(s.surface, MODEL_TOLERANCE)
      const whole = (r: readonly [number, number], period: number | null) =>
        period !== null && Math.abs(Math.abs(r[1] - r[0]) - period) <= 1e-9
      const piece = (curve: BSplineCurve, a: number, b: number) => {
        const lo = Math.min(a, b)
        const hi = Math.max(a, b)
        const { start, end } = bsplineDomain(curve)
        const cut =
          lo <= start + 1e-12 && hi >= end - 1e-12
            ? curve
            : bsplineSegment(curve, lo, hi)
        add({ kind: "curve", curve: splineMapped(cut, unsigned0) })
      }
      for (const u of splitIsolines(d.u, count, whole(d.u, periods.u))) {
        const iso = nurbsIsoCurve(s.surface, "v", u)
        for (const [a, b] of runs("v", u, d.v[0], d.v[1])) piece(iso, a, b)
      }
      for (const v of splitIsolines(d.v, count, whole(d.v, periods.v))) {
        const iso = nurbsIsoCurve(s.surface, "u", v)
        for (const [a, b] of runs("u", v, d.u[0], d.u[1])) piece(iso, a, b)
      }
      break
    }
    case "pathLoft": {
      // ACIS's NurbSurface, split as a loft's (**unverified**: no desktop
      // pass drew one): along `v` each column carried along the rail, along
      // `u` the section at that station.
      const m = s.motion
      const periods = pathLoftPeriods(s.net)
      const whole =
        periods.u !== null &&
        Math.abs(Math.abs(d.u[1] - d.u[0]) - periods.u) <= 1e-9
      for (const u of splitIsolines(d.u, count, whole)) {
        const track = pathLoftTrack(s.net, u)
        for (const [a, b] of runs("v", u, d.v[0], d.v[1])) {
          add({
            kind: "curve",
            curve: splineMapped(
              trajectoryCurve(m, track.controlPoints[0], a, b, track),
              unsigned0
            ),
          })
        }
      }
      for (const v of splitIsolines(d.v, count, false)) {
        const section = nurbsIsoCurve(s.net, "u", v)
        for (const [a, b] of runs("u", v, d.u[0], d.u[1])) {
          const lo = Math.min(a, b)
          const hi = Math.max(a, b)
          const { start, end } = bsplineDomain(section)
          const cut =
            lo <= start + 1e-12 && hi >= end - 1e-12
              ? section
              : bsplineSegment(section, lo, hi)
          add({
            kind: "curve",
            curve: splineMapped(cut, (p) => unsigned0(motionPoint(m, p, v))),
          })
        }
      }
      break
    }
  }
  return out
}

/**
 * The part of a turn a face spans round its axis: its domain's, or what a
 * boolean or a slice left of it, ruled the same (sweeps/d01). Read off its
 * boundary's angles: the gap between two of them that the face does not
 * reach is what it lacks of a turn. A loop round the axis keeps the turn.
 */
function turnRange(
  region: FaceRegion | null,
  d: FaceDomain,
  runs: IsoRuns
): readonly [number, number] {
  if (!region || region.loops.some((loop) => loop.winding.u !== 0)) return d.u
  const TURN = 2 * Math.PI
  const at: number[] = []
  for (const loop of region.loops) {
    for (const run of loop.runs) {
      const us =
        run.kind === "pole" ? [run.from, run.to] : run.samples.map((p) => p.u)
      for (const u of us) at.push((((u - d.u[0]) % TURN) + TURN) % TURN)
    }
  }
  if (at.length === 0) return d.u
  at.sort((a, b) => a - b)
  const gaps = at.map((a, k) => ({
    from: a,
    to: k + 1 < at.length ? at[k + 1] : at[0] + TURN,
  }))
  gaps.sort((a, b) => b.to - b.from - (a.to - a.from))
  const sign = d.u[1] >= d.u[0] ? 1 : -1
  for (const { from, to } of gaps) {
    if (to - from <= 1e-9) break
    const middle = d.u[0] + (from + to) / 2
    if (runs("v", middle, d.v[0], d.v[1]).length > 0) continue
    // Exactly the domain's when nothing was cut from it.
    if (TURN - (to - from) >= Math.abs(d.u[1] - d.u[0]) - 1e-9) return d.u
    const a = d.u[0] + to
    const b = d.u[0] + from + TURN
    return sign > 0 ? [a, b] : [b, a]
  }
  return d.u
}

/** Whether `range` of a swept curve runs it round to where it began: a seam. */
function closedOver(c: SweptCurve, range: readonly [number, number]): boolean {
  const span = Math.abs(range[1] - range[0])
  if (c.kind === "ellipse") return span >= 2 * Math.PI - 1e-9
  const { start, end } = bsplineDomain(c.curve)
  return (
    span >= end - start - 1e-9 &&
    length3(sub3(bsplinePoint(c.curve, start), bsplinePoint(c.curve, end))) <=
      MODEL_TOLERANCE
  )
}

/**
 * The runs of the line of a face's parameters `along` held at `at`, from
 * `from` to `to`, that lie inside the face: all of it on a face its domain
 * bounds, its pieces between the edges a boolean cut it by.
 */
type IsoRuns = (
  along: "u" | "v",
  at: number,
  from: number,
  to: number
) => (readonly [number, number])[]

/** Whether `p` lies on the face's surface, within `tolerance`. */
function onSurface(s: BrepSurface, p: Vec3, tolerance: number): boolean {
  switch (s.kind) {
    case "plane":
      return Math.abs(dot3(sub3(p, s.origin), s.normal)) <= tolerance
    case "cylinder":
    case "cone": {
      const base = s.kind === "cylinder" ? s.origin : s.apex
      const d = sub3(p, base)
      const t = dot3(d, s.axis)
      const r = s.kind === "cylinder" ? s.radius : s.slope * t
      const y = cross3(s.axis, s.xAxis)
      // On the ellipse of semi-axes r and r·ratio at that height.
      const u = dot3(d, s.xAxis)
      const v = dot3(d, y) / s.ratio
      return Math.abs(Math.hypot(u, v) - Math.abs(r)) <= tolerance
    }
    case "sphere":
      return Math.abs(length3(sub3(p, s.center)) - s.radius) <= tolerance
    case "extrusion":
    case "revolution":
    case "sweep":
    case "nurbs":
    case "pathLoft":
      // Its vertices are its profile's ends, swept: what brepIsClosed reads
      // of them is that its edges meet there.
      return true
    case "torus": {
      // At its distance ρ from the axis and z along it, on the tube's circle.
      const d = sub3(p, s.center)
      const z = dot3(d, s.axis)
      const rho = length3(sub3(d, scale3(s.axis, z)))
      return (
        Math.abs(Math.hypot(rho - s.majorRadius, z) - s.minorRadius) <=
        tolerance
      )
    }
  }
}

/** Whether `p` lies on the curve, within `tolerance`. */
function onCurve(c: BrepCurve, p: Vec3, tolerance: number): boolean {
  if (c.kind === "line" || c.kind === "point") return true
  if (c.kind === "swept") {
    return sweptSpan(c).some(
      (t) => length3(sub3(sweptEdgePoint(c, t), p)) <= tolerance
    )
  }
  if (c.kind === "spline") {
    const { start, end } = bsplineDomain(c.curve)
    return [start, end].some(
      (t) => length3(sub3(bsplinePoint(c.curve, t), p)) <= tolerance
    )
  }
  const d = sub3(p, c.center)
  if (Math.abs(dot3(d, c.normal)) > tolerance) return false
  if (c.kind === "circle") return Math.abs(length3(d) - c.radius) <= tolerance
  const a = length3(c.majorAxis)
  const b = a * c.ratio
  const x = scale3(c.majorAxis, 1 / a)
  const y = cross3(c.normal, x)
  const u = dot3(d, x)
  const v = dot3(d, y)
  // The residual over its gradient: the distance, to first order. The radial
  // reading hypot(u, v / ratio) − a is none, stretched 1 / ratio by the minor
  // axis: it failed a box's face nearly along an elliptical cylinder's axis,
  // whose ellipse runs 10⁴ times longer than wide, its vertices on it within
  // 4·10⁻⁷ (solidBooleans.test.ts), and a file would drop that solid.
  const f = (u / a) ** 2 + (v / b) ** 2 - 1
  const gradient = 2 * Math.hypot(u / (a * a), v / (b * b))
  return Math.abs(f) <= tolerance * gradient
}

const isUnit = (v: Vec3) => Math.abs(length3(v) - 1) <= 1e-9

/**
 * Whether the boundary closes: every index in range, every curve and
 * surface well formed, every loop running end to end, every vertex on its
 * edges' curves and on the surfaces of the faces round it, and every edge
 * used twice, once each way — an apex's once. What a solid read from a file
 * must be.
 */
export function brepIsClosed(brep: Brep): boolean {
  const { vertices, edges, faces } = brep
  const uses = edges.map(() => ({ along: 0, against: 0 }))
  const size = vertices.reduce(
    (m, p) => Math.max(m, Math.abs(p.x), Math.abs(p.y), Math.abs(p.z)),
    1
  )
  const tolerance = MODEL_TOLERANCE * size
  for (const edge of edges) {
    const a = vertices[edge.start]
    const b = vertices[edge.end]
    if (!a || !b) return false
    const c = edge.curve
    switch (c.kind) {
      case "line":
        if (edge.start === edge.end) return false
        break
      case "point":
        if (edge.start !== edge.end) return false
        break
      case "circle":
        if (!isUnit(c.normal) || !(c.radius > 0)) return false
        break
      case "ellipse":
        if (!isUnit(c.normal) || !(c.ratio > 0 && c.ratio <= 1)) return false
        if (!(length3(c.majorAxis) > 0)) return false
        if (Math.abs(dot3(c.majorAxis, c.normal)) > tolerance) return false
        break
      case "spline": {
        if (!isSpline(c.curve)) return false
        const { start, end } = bsplineDomain(c.curve)
        const near = (p: Vec3, t: number) =>
          length3(sub3(bsplinePoint(c.curve, t), p)) <= tolerance
        if (!near(a, start) || !near(b, end)) return false
        continue
      }
      case "swept": {
        if (!isMotion(c.motion) || !isFinitePoint(c.point)) return false
        if (c.track && !isSpline(c.track)) return false
        const [t0, t1] = sweptSpan(c)
        const [r0, r1] = c.motion.range
        if (
          t0 === t1 ||
          Math.min(t0, t1) < Math.min(r0, r1) - 1e-9 ||
          Math.max(t0, t1) > Math.max(r0, r1) + 1e-9
        ) {
          return false
        }
        const near = (p: Vec3, t: number) =>
          length3(sub3(sweptEdgePoint(c, t), p)) <= tolerance
        if (!near(a, t0) || !near(b, t1)) return false
        continue
      }
      default:
        return false
    }
    if (!onCurve(c, a, tolerance) || !onCurve(c, b, tolerance)) return false
  }
  for (const face of faces) {
    const s = face.surface
    const d = face.domain
    if (d) {
      const range = (r: readonly number[]) =>
        Array.isArray(r) &&
        r.length === 2 &&
        r.every(Number.isFinite) &&
        r[0] !== r[1]
      if (s.kind === "plane" || !range(d.u) || !range(d.v)) return false
    } else if (
      s.kind === "extrusion" ||
      s.kind === "revolution" ||
      s.kind === "sweep" ||
      s.kind === "nurbs" ||
      s.kind === "pathLoft"
    ) {
      return false
    }
    switch (s.kind) {
      case "plane":
        if (!isUnit(s.normal)) return false
        break
      case "extrusion":
        if (!isUnit(s.direction) || !isSweptCurve(s.profile)) return false
        break
      case "revolution":
        if (!isUnit(s.axis) || !isSweptCurve(s.profile)) return false
        break
      case "sweep":
        if (!isSweptCurve(s.profile) || !isMotion(s.motion)) return false
        break
      case "nurbs":
        if (!isNurbsSurface(s.surface)) return false
        break
      case "pathLoft":
        if (!isNurbsSurface(s.net) || !isMotion(s.motion)) return false
        if (s.motion.scale !== 1 || s.motion.twist !== 0) return false
        break
      case "cylinder":
      case "cone":
        if (!isUnit(s.axis) || !isUnit(s.xAxis) || !(s.ratio > 0)) return false
        if (Math.abs(dot3(s.axis, s.xAxis)) > 1e-9) return false
        if (!((s.kind === "cylinder" ? s.radius : s.slope) > 0)) return false
        break
      case "sphere":
      case "torus": {
        if (!isUnit(s.axis) || !isUnit(s.xAxis)) return false
        if (Math.abs(dot3(s.axis, s.xAxis)) > 1e-9) return false
        const sized =
          s.kind === "sphere"
            ? s.radius > 0
            : s.minorRadius > 0 &&
              s.majorRadius !== 0 &&
              s.majorRadius + s.minorRadius > 0
        if (!sized) return false
        // A face closed on itself has no loop: a sphere, a doughnut.
        const closed = s.kind === "sphere" || s.majorRadius > s.minorRadius
        if (!d && closed !== (face.loops.length === 0)) return false
        break
      }
      default:
        return false
    }
    for (const loop of face.loops) {
      if (loop.length === 0) return false
      for (let i = 0; i < loop.length; i++) {
        const coedge = loop[i]
        const use = uses[coedge.edge]
        if (!use) return false
        if (coedge.reversed) use.against++
        else use.along++
        const next = loop[(i + 1) % loop.length]
        if (!edges[next.edge]) return false
        const { start, end } = edges[coedge.edge]
        if ((coedge.reversed ? start : end) !== coedgeStart(brep, next)) {
          return false
        }
        if (!onSurface(s, vertices[start], tolerance)) return false
      }
    }
  }
  // An edge two solids touch along is used twice either way (`assembled`).
  return edges.every((edge, i) =>
    edge.curve.kind === "point"
      ? uses[i].along + uses[i].against === 1
      : uses[i].along === uses[i].against &&
        (uses[i].along === 1 || uses[i].along === 2)
  )
}

/** A NURBS well formed: its knots one more than its points and its degree, never falling, its weights positive. */
function isSpline(curve: BSplineCurve): boolean {
  const { degree, knots, controlPoints, weights } = curve
  if (!Number.isInteger(degree) || degree < 1) return false
  if (!Array.isArray(knots) || !Array.isArray(controlPoints)) return false
  if (controlPoints.length <= degree) return false
  if (knots.length !== controlPoints.length + degree + 1) return false
  if (
    !knots.every((k, i) => Number.isFinite(k) && (i === 0 || k >= knots[i - 1]))
  ) {
    return false
  }
  const { start, end } = bsplineDomain(curve)
  if (!(end > start)) return false
  if (
    weights &&
    (weights.length !== controlPoints.length || !weights.every((w) => w > 0))
  ) {
    return false
  }
  return controlPoints.every(
    (p) => Number.isFinite(p.x) && Number.isFinite(p.y) && Number.isFinite(p.z)
  )
}

function isFinitePoint(p: Vec3): boolean {
  return (
    !!p && Number.isFinite(p.x) && Number.isFinite(p.y) && Number.isFinite(p.z)
  )
}

/** A general sweep's motion well formed: its rail a curve, its range forwards and inside a spline's domain, its scale positive. */
function isMotion(m: SweepMotion): boolean {
  if (!m || !m.rail || !Array.isArray(m.range) || m.range.length !== 2) {
    return false
  }
  const rail = m.rail
  if (rail.kind === "line") {
    if (!isFinitePoint(rail.start) || !isFinitePoint(rail.end)) return false
    if (!(length3(sub3(rail.end, rail.start)) > 0)) return false
  } else if (!isSweptCurve(rail)) {
    return false
  }
  const [a, b] = m.range
  if (!Number.isFinite(a) || !Number.isFinite(b) || !(b > a)) return false
  if (rail.kind !== "ellipse") {
    const [lo, hi] = railDomain(rail)
    const slack = 1e-9 * Math.max(1, hi - lo)
    if (a < lo - slack || b > hi + slack) return false
  }
  return Number.isFinite(m.scale) && m.scale > 0 && Number.isFinite(m.twist)
}

function isSweptCurve(c: SweptCurve): boolean {
  return c.kind === "ellipse"
    ? length3(c.majorAxis) > 0 && length3(c.minorAxis) > 0
    : isSpline(c.curve)
}
