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
import { EdgeTrace, curveTrace, edgeTrace, traceNearest } from "./brepCurves"
import { faceNormal } from "./brepQueries"
import {
  BSplineCurve,
  bsplinePoint,
  bsplineSegment,
  interpolateCubic,
} from "./nurbs"
import { nurbsSurfaceDomain, nurbsSurfacePoint } from "./nurbsSurfaces"
import { surfaceLevel } from "./surfaces"
import {
  Ball,
  RolledLoop,
  Section,
  arcSection,
  ballAt,
  ballOver,
  chordFoot,
  lineSection,
  sectionPoint,
  rolledLoop,
} from "./rollingBall"
import { FIT } from "./surfaceMeetings"
import { surfaceFrame } from "./faceDomains"
import { surfaceParams } from "./faceRegions"
import { PlanarCurve, curveMeetings } from "./planarCurves"
import { Axes3, arbitraryAxis, worldToAxes } from "./ocs"
import { normalizeAngle } from "./primitives"
import { extrusionBrep } from "./sweeps"
import { loopArea } from "./planarRegions"
import { SolidBooleanError, brepBoolean } from "./solidBooleans"
import { brepSliced, sizeTolerance } from "./solidEdits"
import {
  Brep,
  BrepCurve,
  BrepEdge,
  BrepFace,
  BrepSurface,
  Coedge,
  FaceDomain,
  brepAnchor,
  brepIsClosed,
  planarFace,
  unsigned0,
  unsignedDomain,
  unsignedNurbs,
} from "./solids"

/**
 * FILLETEDGE's and CHAMFEREDGE's edits of a solid's edges, as ACIS makes
 * them (filletedge/f01–f16, chamferedge/c01–c14): each edge taken gives way
 * to a face of its own — a cylinder or a plane along a straight edge between
 * planes or cylinders along it (f10), a torus or a cone round a circle
 * between faces turning about its axis (a plane, a cylinder, a cone, a
 * sphere, a torus: f04, f09) and, along any other edge, the NurbSurface a
 * rolling ball leaves (`rollingBall.ts`: round a closed one, f08, f11; past
 * an open one's ends, f14) —, the faces either side trimmed back to where it
 * touches them, and its ends closed where they meet a face across (an arc,
 * a line or, where it curves or lies off a circle's axis, the spline where
 * they cross: f01, f12, f14), the next edge's face (the cross section where
 * a chain of tangent edges runs on, an ellipse where two corners' fillets
 * meet, f03) or, three fillets at a corner, a sphere (f06). A face the edit
 * wears down to nothing goes (f05, f13: a radius as long as the face is
 * wide, or longer, the ball over its far edge). Nothing here is a boolean:
 * the topology is rebuilt round the edges, so a face tangent to the next
 * never needs a meeting found.
 */

/** A fillet of `radius`, or a chamfer `distance1` along the `base` face and `distance2` along the other. */
export type EdgeBlend =
  | { readonly kind: "fillet"; readonly radius: number }
  | {
      readonly kind: "chamfer"
      readonly base: number
      readonly distance1: number
      readonly distance2: number
    }

/** Where a face uses an edge: the face, the loop, the coedge's place in it. */
interface Use {
  readonly face: number
  readonly loop: number
  readonly index: number
}

/** The two faces of each edge, the one running it from start to end first. */
function edgeUses(brep: Brep): { along: Use | null; against: Use | null }[] {
  const uses = brep.edges.map(() => ({
    along: null as Use | null,
    against: null as Use | null,
  }))
  brep.faces.forEach((f, face) =>
    f.loops.forEach((l, loop) =>
      l.forEach((c, index) => {
        const u = uses[c.edge]
        if (c.reversed) u.against = { face, loop, index }
        else u.along = { face, loop, index }
      })
    )
  )
  return uses
}

/** An edge's axis when it is a circle: its centre and the normal it turns about. */
interface Round {
  readonly center: Vec3
  readonly normal: Vec3
}

/** Where a blend meets the faces either side in a cross-section, and the fillet's centre there. */
interface Cut {
  readonly at: Vec3
  readonly tangent: Vec3
  readonly onA: Vec3
  readonly onB: Vec3
  readonly center: Vec3
}

/** An edge taken, the face it becomes and how it meets its neighbours. */
interface Strip {
  readonly edge: number
  /** The face running the edge from its start to its end. */
  readonly a: number
  readonly b: number
  readonly round: Round | null
  readonly convex: boolean
  /** How far from the edge it touches A and B, across it. */
  readonly reachA: number
  readonly reachB: number
  /**
   * Whether the ball rolls along an edge with no closed form: round a closed
   * one ({@link Strip.rolledLoop}), along an open one ({@link Strip.rolledRun}).
   */
  readonly general: boolean
  cut(at: Vec3): Cut
  /**
   * Of a closed edge between faces with no closed form, the ball rolled
   * round it, its curves fitted within `fit`; null for any other edge, or
   * where the ball cannot roll round.
   */
  rolledLoop(fit: number): RolledLoop | null
  /**
   * Of an open edge between faces with no closed form, the ball rolled along
   * it and past its ends to the faces `across` its start and its end, there
   * cut off; null for any other edge, or where the ball cannot roll on.
   */
  rolledRun(
    fit: number,
    across: readonly [BrepSurface, BrepSurface]
  ): RolledRun | null
}

/** Where an open blend's run is cut off by a face across one of its ends. */
interface RunEnd {
  /** The run's parameter where its curve on A and on B leaves the face. */
  readonly uA: number
  readonly uB: number
  /** On the face across, from the curve on A to the curve on B. */
  readonly curve: BSplineCurve
}

/** An open edge's blend: its net past the edge's ends, cut off at its start and its end. */
interface RolledRun {
  readonly loop: RolledLoop
  readonly ends: readonly [RunEnd, RunEnd]
}

const key = (p: number, q: number) => (p < q ? `${p}:${q}` : `${q}:${p}`)

/**
 * The solid with `edges` filleted or chamfered (FILLETEDGE, CHAMFEREDGE).
 * Throws `SolidBooleanError`: "unsupported" for an edge or a corner not made
 * here (a fillet wider than a face beside an arc, a blend ending where two
 * others meet but a chamfer between planes, fillets of two radii meeting at
 * one), "failed" where the blend does not fit (a radius wider than the faces either side, an edge whose
 * faces are tangent).
 */
export function brepEdgesBlended(
  brep: Brep,
  edges: readonly number[],
  blend: EdgeBlend
): Brep {
  try {
    return rebuiltRound(brep, edges, blend)
  } catch (error) {
    if (!(error instanceof SolidBooleanError)) throw error
    const taken = [...new Set(edges)]
    const cut =
      blend.kind === "fillet" && taken.length === 1
        ? narrowFaceFillet(brep, taken[0], blend.radius)
        : null
    if (!cut) throw error
    return cut
  }
}

/** The blend made by rebuilding the topology round the edges taken. */
function rebuiltRound(
  brep: Brep,
  edges: readonly number[],
  blend: EdgeBlend
): Brep {
  const size = blend.kind === "fillet" ? blend.radius : blend.distance1
  if (
    !(size > 0) ||
    (blend.kind === "chamfer" && !(blend.distance2 > 0)) ||
    edges.length === 0
  ) {
    throw new SolidBooleanError("failed")
  }
  const tolerance = sizeTolerance(brep)
  const uses = edgeUses(brep)
  const taken = [...new Set(edges)]
  const strips = taken.map((e) => stripOf(brep, uses, e, blend))
  const vertices: Vec3[] = [...brep.vertices]
  const work: BrepEdge[] = brep.edges.map((e) => ({ ...e }))
  const bridges = new Map<string, number>()
  // The vertex each strip ends at on each side, at its start and its end.
  const contact = new Map<string, number>()
  const contactKey = (s: number, side: "a" | "b", end: "start" | "end") =>
    `${s}:${side}:${end}`
  const addVertex = (p: Vec3) => vertices.push(p) - 1
  const addEdge = (start: number, end: number, curve: BrepCurve) =>
    work.push({ start, end, curve }) - 1
  const bridge = (p: number, q: number, curve: BrepCurve) => {
    bridges.set(key(p, q), addEdge(p, q, curve))
  }
  // A strip's end of two edges, through a vertex on the edge between the
  // faces across (chamferedge/c16): the edges in order from `from`.
  const chains = new Map<string, { from: number; edges: number[] }>()
  // Each edge left whose end moves: where it was going, so it cannot turn.
  const moved = new Map<number, Vec3>()
  const moveEnd = (edge: number, from: number, to: number) => {
    const e = work[edge]
    if (!moved.has(edge)) {
      moved.set(edge, sub3(vertices[e.end], vertices[e.start]))
    }
    work[edge] = {
      ...e,
      start: e.start === from ? to : e.start,
      end: e.end === from ? to : e.end,
    }
  }
  const spheres: { center: Vec3; corner: Vec3; arcs: number[] }[] = []

  // Each end of an open blend with no closed form: the vertex, the edges
  // beside it on A and on B, the face across.
  const pending: {
    strip: number
    end: "start" | "end"
    v: number
    ea: number
    eb: number
    g: number
  }[] = []
  const openRuns = new Map<number, RolledRun>()

  const byVertex = new Map<number, { strip: number; end: "start" | "end" }[]>()
  strips.forEach((s, i) => {
    const e = brep.edges[s.edge]
    if (e.start === e.end) {
      // A whole circle: a ring between two circles, each from the seam.
      const cut = s.cut(brep.vertices[e.start])
      const qa = addVertex(cut.onA)
      const qb = addVertex(cut.onB)
      for (const end of ["start", "end"] as const) {
        contact.set(contactKey(i, "a", end), qa)
        contact.set(contactKey(i, "b", end), qb)
      }
      return
    }
    for (const end of ["start", "end"] as const) {
      const v = end === "start" ? e.start : e.end
      byVertex.set(v, [...(byVertex.get(v) ?? []), { strip: i, end }])
    }
  })

  for (const [v, ends] of byVertex) {
    const around = vertexStar(brep, v)
    const p = brep.vertices[v]
    if (!around && ends.length === 1 && blend.kind === "chamfer") {
      // A chamfer ending at a vertex of four planes, where two other
      // chamfers meet (chamferedge/c16: a box's corner chamfered on two
      // edges, then on the third) or at a pyramid's apex (c21): its plane
      // cut back by both planes across, the two lines meeting on the edge
      // between them, as ACIS's three planes meet in a point (985.75).
      const { strip: i, end } = ends[0]
      const s = strips[i]
      const at = brep.edges.flatMap((e, x) =>
        e.curve.kind !== "point" &&
        x !== s.edge &&
        (e.start === v || e.end === v)
          ? [x]
          : []
      )
      if (s.round || s.general || at.length !== 3) {
        throw new SolidBooleanError("unsupported")
      }
      const ea = at.find((x) => facesOf(uses, x).includes(s.a))
      const eb = at.find((x) => facesOf(uses, x).includes(s.b))
      const em = at.find((x) => x !== ea && x !== eb)
      if (ea === undefined || eb === undefined || em === undefined) {
        throw new SolidBooleanError("unsupported")
      }
      const g1 = facesOf(uses, ea).find((f) => f !== s.a)
      const g2 = facesOf(uses, eb).find((f) => f !== s.b)
      const across = facesOf(uses, em)
      if (
        g1 === undefined ||
        g2 === undefined ||
        g1 === g2 ||
        !across.includes(g1) ||
        !across.includes(g2) ||
        work[em].curve.kind !== "line"
      ) {
        throw new SolidBooleanError("unsupported")
      }
      const cut = s.cut(p)
      const t = cut.tangent
      const onPlane = (q: Vec3, face: number) => {
        const plane = brep.faces[face].surface
        if (plane.kind !== "plane") throw new SolidBooleanError("unsupported")
        const run = dot3(plane.normal, t)
        if (Math.abs(run) < 1e-9) throw new SolidBooleanError("unsupported")
        const level = dot3(plane.origin, plane.normal)
        return add3(q, scale3(t, (level - dot3(plane.normal, q)) / run))
      }
      const qa = onPlane(cut.onA, g1)
      const qb = onPlane(cut.onB, g2)
      const normal = cross3(t, sub3(cut.onB, cut.onA))
      const far = work[em].start === v ? work[em].end : work[em].start
      const down = sub3(vertices[far], p)
      const meets = dot3(normal, down)
      if (Math.abs(meets) < 1e-12) throw new SolidBooleanError("unsupported")
      // Past the edge's far end the planes meet off it, in another
      // topology (chamferedge/c24), not built; at that end within the
      // tolerance, there (c23), the edge collapsing to nothing.
      const along = dot3(normal, sub3(cut.onA, p)) / meets
      const reach = length3(down)
      if (!(along * reach > tolerance) || (along - 1) * reach > tolerance) {
        throw new SolidBooleanError("unsupported")
      }
      const k = Math.min(1, along)
      const va = addVertex(onEdge(vertices, work[ea], v, qa, tolerance))
      const vb = addVertex(onEdge(vertices, work[eb], v, qb, tolerance))
      const vm = addVertex(add3(p, scale3(down, k)))
      moveEnd(ea, v, va)
      moveEnd(eb, v, vb)
      moveEnd(em, v, vm)
      contact.set(contactKey(i, "a", end), va)
      contact.set(contactKey(i, "b", end), vb)
      const toM = addEdge(va, vm, { kind: "line" })
      const fromM = addEdge(vm, vb, { kind: "line" })
      bridges.set(key(va, vm), toM)
      bridges.set(key(vm, vb), fromM)
      chains.set(key(va, vb), { from: va, edges: [toM, fromM] })
      continue
    }
    if (!around) throw new SolidBooleanError("unsupported")
    if (ends.length === 1) {
      // One edge ends here: its faces cut back along the edges beside it,
      // an arc or a line across the face over the end.
      const { strip: i, end } = ends[0]
      const s = strips[i]
      const sideEdge = (face: number) =>
        around.edges.find(
          (x) => x !== s.edge && facesOf(uses, x).includes(face)
        )
      const ea = sideEdge(s.a)
      const eb = sideEdge(s.b)
      if (ea === undefined || eb === undefined) {
        throw new SolidBooleanError("unsupported")
      }
      const g = facesOf(uses, ea).find((f) => f !== s.a)
      if (g === undefined || !facesOf(uses, eb).includes(g)) {
        throw new SolidBooleanError("unsupported")
      }
      if (s.general) {
        // Cut off where its run crosses the faces across, both ends known.
        pending.push({ strip: i, end, v, ea, eb, g })
        continue
      }
      const across = brep.faces[g].surface
      const cut = s.cut(p)
      let qa: Vec3
      let qb: Vec3
      let curve: (from: Vec3, to: Vec3) => BrepCurve
      const throughAxis =
        s.round !== null &&
        across.kind === "plane" &&
        Math.abs(dot3(across.normal, s.round.normal)) <= 1e-9 &&
        Math.abs(dot3(sub3(s.round.center, across.origin), across.normal)) <=
          tolerance &&
        Math.abs(dot3(sub3(p, across.origin), across.normal)) <= tolerance
      if (s.round && !throughAxis) {
        // A circle's blend ending on a face not through its axis (filletedge/
        // f12, chamferedge/c12: a notch, a groove, a cut off the axis): its
        // section turned about the axis onto that face, where ACIS's
        // NurbCurve closes it, as a straight blend's carried along its edge.
        const { center, normal } = s.round
        const section = sectionPoints(blend, cut)
        const ends = [section(0), section(1)].map((q) =>
          turnedOnto(across, q, center, normal, 0, tolerance)
        )
        if (!ends[0] || !ends[1]) throw new SolidBooleanError("unsupported")
        const [ta, tb] = ends as [Turned, Turned]
        qa = ta.point
        qb = tb.point
        const fitted = fittedOpen((k) => {
          if (k === 0) return qa
          if (k === 1) return qb
          const guess = ta.angle + (tb.angle - ta.angle) * k
          return (
            turnedOnto(across, section(k), center, normal, guess, tolerance)
              ?.point ?? null
          )
        }, FIT * tolerance)
        if (!fitted) throw new SolidBooleanError("unsupported")
        curve = () => ({ kind: "spline", curve: unsignedNurbs(fitted) })
      } else if (across.kind !== "plane") {
        // A straight blend ending on a curved face (f01's second fillet,
        // on the first's cylinder): its section carried along the edge
        // onto that face, where ACIS's NurbCurve closes it.
        if (s.round) throw new SolidBooleanError("unsupported")
        const t = cut.tangent
        const section = sectionPoints(blend, cut)
        // Each contact line's end where it meets the edge beside it; in
        // between, the section's points carried along the edge from as far
        // as the ends were.
        const ends = [
          lineMeetsEdge(vertices, work[ea], v, section(0), t, tolerance),
          lineMeetsEdge(vertices, work[eb], v, section(1), t, tolerance),
        ]
        if (!ends[0] || !ends[1]) throw new SolidBooleanError("unsupported")
        ;[qa, qb] = ends as [Vec3, Vec3]
        const runA = dot3(sub3(qa, section(0)), t)
        const runB = dot3(sub3(qb, section(1)), t)
        const fitted = fittedOpen((k) => {
          if (k === 0) return qa
          if (k === 1) return qb
          const from = add3(section(k), scale3(t, runA + (runB - runA) * k))
          return alongOnto(across, from, t, tolerance)
        }, FIT * tolerance)
        if (!fitted) throw new SolidBooleanError("unsupported")
        curve = () => ({ kind: "spline", curve: unsignedNurbs(fitted) })
      } else if (s.round) {
        // A circle's end lies on a plane through its axis: the cross-section.
        qa = cut.onA
        qb = cut.onB
        curve = (from, to) => sectionCurve(blend, cut, from, to)
      } else {
        const t = cut.tangent
        const n = (across as Extract<BrepSurface, { kind: "plane" }>).normal
        const run = dot3(n, t)
        if (Math.abs(run) < 1e-9) throw new SolidBooleanError("unsupported")
        const level = dot3(
          (across as Extract<BrepSurface, { kind: "plane" }>).origin,
          n
        )
        const onPlane = (q: Vec3) =>
          add3(q, scale3(t, (level - dot3(n, q)) / run))
        qa = onPlane(cut.onA)
        qb = onPlane(cut.onB)
        const axis = onPlane(cut.center)
        curve = (from, to) =>
          blend.kind === "chamfer"
            ? { kind: "line" }
            : planeCylinderArc(axis, t, n, blend.radius, from, to)
      }
      const va = addVertex(onEdge(vertices, work[ea], v, qa, tolerance))
      const vb = addVertex(onEdge(vertices, work[eb], v, qb, tolerance))
      moveEnd(ea, v, va)
      moveEnd(eb, v, vb)
      contact.set(contactKey(i, "a", end), va)
      contact.set(contactKey(i, "b", end), vb)
      bridge(va, vb, curve(vertices[va], vertices[vb]))
      continue
    }
    if (ends.length === 2) {
      const [one, two] = ends.map((x) => ({ ...x, s: strips[x.strip] }))
      const shared = [one.s.a, one.s.b].filter((f) =>
        [two.s.a, two.s.b].includes(f)
      )
      if (shared.length !== 1) throw new SolidBooleanError("unsupported")
      const f = shared[0]
      const g1 = one.s.a === f ? one.s.b : one.s.a
      const g2 = two.s.a === f ? two.s.b : two.s.a
      const seam = around.edges.find(
        (x) => x !== one.s.edge && x !== two.s.edge
      )
      if (seam === undefined) throw new SolidBooleanError("unsupported")
      const seamFaces = facesOf(uses, seam)
      if (!seamFaces.includes(g1) || !seamFaces.includes(g2)) {
        throw new SolidBooleanError("unsupported")
      }
      const c1 = one.s.cut(p)
      const c2 = two.s.cut(p)
      const onF = (s: Strip, c: Cut) => (s.a === f ? c.onA : c.onB)
      const onG = (s: Strip, c: Cut) => (s.a === f ? c.onB : c.onA)
      const near = (x: Vec3, y: Vec3) => length3(sub3(x, y)) <= tolerance * 10
      let qf: Vec3
      let qs: Vec3
      let curve: BrepCurve
      const tangent =
        length3(cross3(c1.tangent, c2.tangent)) <= 1e-9 &&
        length3(
          cross3(
            faceNormal(brep, brep.faces[g1], p),
            faceNormal(brep, brep.faces[g2], p)
          )
        ) <= 1e-9
      if (tangent) {
        // A chain runs on: both cross-sections are one.
        if (!near(onF(one.s, c1), onF(two.s, c2))) {
          throw new SolidBooleanError("unsupported")
        }
        if (!near(onG(one.s, c1), onG(two.s, c2))) {
          throw new SolidBooleanError("unsupported")
        }
        qf = onF(one.s, c1)
        qs = onG(one.s, c1)
        curve = sectionCurve(blend, c1, qs, qf)
      } else {
        // Two corners meet (f03, c01): along each face's contact line to
        // where they cross, and down the edge between the others.
        if (one.s.round || two.s.round || !one.s.convex || !two.s.convex) {
          throw new SolidBooleanError("unsupported")
        }
        const plane = brep.faces[f].surface
        if (plane.kind !== "plane") throw new SolidBooleanError("unsupported")
        const met = linesMeet(
          onF(one.s, c1),
          c1.tangent,
          onF(two.s, c2),
          c2.tangent
        )
        const along = work[seam]
        const w = along.start === v ? along.end : along.start
        const sDir = sub3(brep.vertices[w], p)
        const down1 = linesMeet(onG(one.s, c1), c1.tangent, p, sDir)
        const down2 = linesMeet(onG(two.s, c2), c2.tangent, p, sDir)
        if (!met || !down1 || !down2 || !near(down1, down2)) {
          throw new SolidBooleanError("unsupported")
        }
        qf = met
        qs = down1
        if (blend.kind === "chamfer") {
          curve = { kind: "line" }
        } else {
          const x = linesMeet(c1.center, c1.tangent, c2.center, c2.tangent)
          if (!x) throw new SolidBooleanError("unsupported")
          curve = miterArc(x, c1.tangent, c2.tangent, blend.radius, qs, qf)
        }
      }
      const vf = addVertex(qf)
      const vs = addVertex(onEdge(vertices, work[seam], v, qs, tolerance))
      moveEnd(seam, v, vs)
      for (const x of [one, two]) {
        contact.set(contactKey(x.strip, x.s.a === f ? "a" : "b", x.end), vf)
        contact.set(contactKey(x.strip, x.s.a === f ? "b" : "a", x.end), vs)
      }
      bridge(vs, vf, curve)
      continue
    }
    // Three fillets at a corner of three planes: a sphere through the
    // corner's ball (f06).
    if (blend.kind !== "fillet" || ends.length !== 3) {
      throw new SolidBooleanError("unsupported")
    }
    const faces = around.faces
    const planes = faces.map((fi) => brep.faces[fi].surface)
    if (
      planes.some((s) => s.kind !== "plane") ||
      ends.some((x) => strips[x.strip].round || !strips[x.strip].convex)
    ) {
      throw new SolidBooleanError("unsupported")
    }
    const r = blend.radius
    const center = planesMeet(
      planes.map((s) => {
        const n = (s as Extract<BrepSurface, { kind: "plane" }>).normal
        const o = (s as Extract<BrepSurface, { kind: "plane" }>).origin
        return { normal: n, level: dot3(o, n) - r }
      })
    )
    if (!center) throw new SolidBooleanError("unsupported")
    const touch = new Map<number, number>()
    faces.forEach((fi, k) => {
      const n = (planes[k] as Extract<BrepSurface, { kind: "plane" }>).normal
      touch.set(fi, addVertex(add3(center, scale3(n, r))))
    })
    for (const { strip: i, end } of ends) {
      const s = strips[i]
      const va = touch.get(s.a)
      const vb = touch.get(s.b)
      if (va === undefined || vb === undefined) {
        throw new SolidBooleanError("unsupported")
      }
      // The ball's centre lies on each fillet's axis.
      const c = s.cut(p)
      if (length3(cross3(sub3(center, c.center), c.tangent)) > tolerance * 10) {
        throw new SolidBooleanError("unsupported")
      }
      contact.set(contactKey(i, "a", end), va)
      contact.set(contactKey(i, "b", end), vb)
      bridge(
        va,
        vb,
        circleArc(center, vertices[va], vertices[vb], c.tangent, r)
      )
    }
    spheres.push({
      center,
      corner: p,
      arcs: ends.map((x) => {
        const s = strips[x.strip]
        return bridges.get(key(touch.get(s.a)!, touch.get(s.b)!))!
      }),
    })
  }

  strips.forEach((s, i) => {
    const e = brep.edges[s.edge]
    if (!s.general || e.start === e.end) return
    const ends = (["start", "end"] as const).map((end) =>
      pending.find((x) => x.strip === i && x.end === end)
    )
    if (!ends[0] || !ends[1]) throw new SolidBooleanError("unsupported")
    const run = s.rolledRun(FIT * tolerance, [
      brep.faces[ends[0].g].surface,
      brep.faces[ends[1].g].surface,
    ])
    if (!run) throw new SolidBooleanError("unsupported")
    openRuns.set(i, run)
    ends.forEach((x, k) => {
      const { uA, uB, curve } = run.ends[k]
      const qa = bsplinePoint(run.loop.onA, uA)
      const qb = bsplinePoint(run.loop.onB, uB)
      const va = addVertex(onEdge(vertices, work[x!.ea], x!.v, qa, tolerance))
      const vb = addVertex(onEdge(vertices, work[x!.eb], x!.v, qb, tolerance))
      moveEnd(x!.ea, x!.v, va)
      moveEnd(x!.eb, x!.v, vb)
      contact.set(contactKey(i, "a", x!.end), va)
      contact.set(contactKey(i, "b", x!.end), vb)
      bridge(va, vb, { kind: "spline", curve: unsignedNurbs(curve) })
    })
  })

  // Each strip's contact edges: along its faces, as the edge ran.
  const contactEdges = strips.map((s, i) => {
    const e = brep.edges[s.edge]
    const make = (side: "a" | "b") => {
      const from = contact.get(contactKey(i, side, "start"))!
      const to = contact.get(contactKey(i, side, "end"))!
      const run = openRuns.get(i)
      if (run) {
        const curve = side === "a" ? run.loop.onA : run.loop.onB
        const [u0, u1] = run.ends.map((x) => (side === "a" ? x.uA : x.uB))
        if (!(u1 > u0)) throw new SolidBooleanError("failed")
        return addEdge(from, to, {
          kind: "spline",
          curve: unsignedNurbs(bsplineSegment(curve, u0, u1)),
        })
      }
      if (s.general) {
        const loop = s.rolledLoop(FIT * tolerance)
        if (!loop) throw new SolidBooleanError("unsupported")
        return addEdge(from, to, {
          kind: "spline",
          curve: unsignedNurbs(side === "a" ? loop.onA : loop.onB),
        })
      }
      if (!s.round) {
        const run = dot3(
          sub3(vertices[to], vertices[from]),
          sub3(brep.vertices[e.end], brep.vertices[e.start])
        )
        if (!(run > tolerance)) throw new SolidBooleanError("failed")
        return addEdge(from, to, { kind: "line" })
      }
      const p = vertices[from]
      const h = dot3(sub3(p, s.round.center), s.round.normal)
      const center = add3(s.round.center, scale3(s.round.normal, h))
      const radius = length3(sub3(p, center))
      if (!(radius > tolerance)) throw new SolidBooleanError("failed")
      return addEdge(from, to, {
        kind: "circle",
        center,
        normal: s.round.normal,
        radius,
      })
    }
    return { a: make("a"), b: make("b") }
  })

  const replaced = new Map<number, { a: number; b: number }>()
  strips.forEach((s, i) => replaced.set(s.edge, contactEdges[i]))
  const startOf = (c: Coedge) =>
    c.reversed ? work[c.edge].end : work[c.edge].start
  const endOf = (c: Coedge) =>
    c.reversed ? work[c.edge].start : work[c.edge].end
  const bridged = (loop: readonly Coedge[]): Coedge[] => {
    const out: Coedge[] = []
    loop.forEach((c, i) => {
      out.push(c)
      const next = loop[(i + 1) % loop.length]
      const from = endOf(c)
      const to = startOf(next)
      if (from === to) return
      const b = bridges.get(key(from, to))
      if (b === undefined) {
        const chain = chains.get(key(from, to))
        if (!chain) throw new SolidBooleanError("unsupported")
        const edges =
          chain.from === from ? chain.edges : [...chain.edges].reverse()
        let at = from
        for (const edge of edges) {
          const reversed = work[edge].start !== at
          out.push({ edge, reversed })
          at = reversed ? work[edge].start : work[edge].end
        }
        return
      }
      out.push({ edge: b, reversed: work[b].start !== from })
    })
    return out
  }

  const stripFaces: BrepFace[] = strips.map((s, i) => {
    const { a, b } = contactEdges[i]
    const closed = brep.edges[s.edge].start === brep.edges[s.edge].end
    const run = openRuns.get(i)
    if (run) {
      // An open edge's run, cut off at its ends by the faces across.
      const { u, v } = nurbsSurfaceDomain(run.loop.surface)
      return {
        surface: { kind: "nurbs", surface: run.loop.surface },
        loops: [
          bridged([
            { edge: a, reversed: true },
            { edge: b, reversed: false },
          ]),
        ],
        domain: unsignedDomain({ u, v }),
      }
    }
    if (s.general) {
      // ACIS's ring of a fillet round a closed edge: one face, cut across
      // at the edge's start by the ball's arc there, which it runs both
      // ways (filletedge/f08, f11: its loop [0, 1, 0, 2]).
      const loop = s.rolledLoop(FIT * tolerance)!
      const qa = work[a].start
      const qb = work[b].start
      const c0 = loop.first.center
      const seam = addEdge(
        qa,
        qb,
        c0 && blend.kind === "fillet"
          ? circleArc(
              c0,
              vertices[qa],
              vertices[qb],
              cross3(sub3(vertices[qa], c0), sub3(vertices[qb], c0)),
              blend.radius
            )
          : { kind: "line" }
      )
      const { u, v } = nurbsSurfaceDomain(loop.surface)
      return {
        surface: { kind: "nurbs", surface: loop.surface },
        loops: [
          [
            { edge: a, reversed: true },
            { edge: seam, reversed: false },
            { edge: b, reversed: false },
            { edge: seam, reversed: true },
          ],
        ],
        domain: unsignedDomain({ u, v }),
      }
    }
    const loops = closed
      ? [[{ edge: a, reversed: true }], [{ edge: b, reversed: false }]]
      : [
          bridged([
            { edge: a, reversed: true },
            { edge: b, reversed: false },
          ]),
        ]
    return stripFace(brep, s, blend, vertices, work, loops)
  })

  // Each arc as the strips do not run it.
  const runs = new Map<number, boolean>()
  for (const face of stripFaces) {
    for (const c of face.loops[0] ?? []) runs.set(c.edge, c.reversed)
  }
  const sphereFaces: BrepFace[] = spheres.map((corner) =>
    sphereFace(
      corner.center,
      corner.corner,
      (blend as Extract<EdgeBlend, { kind: "fillet" }>).radius,
      chained(
        corner.arcs.map((edge) => ({ edge, reversed: !runs.get(edge) })),
        work
      ),
      vertices,
      work
    )
  )

  const kept: BrepFace[] = brep.faces.map((f, fi) => ({
    ...f,
    loops: f.loops.map((l) =>
      bridged(
        l.map((c) => {
          const r = replaced.get(c.edge)
          if (!r) return c
          const s = strips.find((x) => x.edge === c.edge)!
          return { edge: s.a === fi ? r.a : r.b, reversed: c.reversed }
        })
      )
    ),
  }))

  for (const [edge, was] of moved) {
    const e = work[edge]
    if (e.curve.kind === "spline" || e.curve.kind === "swept") {
      // A curve that runs its whole domain is cut back to its new ends.
      work[edge] = { ...e, curve: curveBetween(e, vertices, tolerance) }
      continue
    }
    if (e.curve.kind !== "line") continue
    if (dot3(sub3(vertices[e.end], vertices[e.start]), was) < -tolerance) {
      throw new SolidBooleanError("failed")
    }
  }

  let result: Brep = {
    vertices,
    edges: work,
    faces: [...stripFaces, ...sphereFaces, ...kept],
  }
  result = collapsed(result, tolerance)
  clearOfTheFace(result, new Set(contactEdges.flatMap((c) => [c.a, c.b])))
  result = compacted(result)
  if (!brepIsClosed(result)) throw new SolidBooleanError("failed")
  keepsItsFaces(brep, result, tolerance)
  return result
}

/**
 * A spline's or a swept curve's edge cut back to its vertices, which have
 * moved along it: the piece of its curve between their parameters.
 */
function curveBetween(
  e: BrepEdge,
  vertices: readonly Vec3[],
  tolerance: number
): BrepCurve {
  const trace = curveTrace(vertices[e.start], vertices[e.end], e)
  const [a, b] = [vertices[e.start], vertices[e.end]].map((q) => {
    const near = traceNearest(trace, q)
    if (near.distance > tolerance * 10) {
      throw new SolidBooleanError("unsupported")
    }
    return near.t
  })
  if (!(b > a)) throw new SolidBooleanError("failed")
  const c = e.curve
  if (c.kind === "spline") {
    return { ...c, curve: bsplineSegment(c.curve, a, b) }
  }
  if (c.kind === "swept") return { ...c, span: [a, b] }
  return c
}

/**
 * A fillet on a straight convex edge between two planes whose ball no
 * longer fits one of them, a narrow face whose far side does not run beside
 * the edge (filletedge/f19, f20: a plate whose underside slopes or arches).
 * ACIS keeps the fillet the ball leaves where it fits at either end of the
 * edge, else the one rolled over the far edge there (f05's, which must then
 * lie as far at both ends), and cuts it by the faces beyond where they rise
 * over it: the corner it takes off, a prism between the faces at the
 * edge's ends, taken out of the solid (a boolean, so the cut is whatever
 * faces are there, as AutoCAD's). Null where the case is not this one; a
 * far edge running aslant at both ends, which ACIS rolls the ball along (a
 * NurbSurface, f19, f20), is refused ("unsupported").
 */
function narrowFaceFillet(
  brep: Brep,
  edge: number,
  radius: number
): Brep | null {
  const e = brep.edges[edge]
  if (e.curve.kind !== "line" || e.start === e.end) return null
  const uses = edgeUses(brep)
  const along = uses[edge].along
  const against = uses[edge].against
  if (!along || !against) return null
  const fa = brep.faces[along.face]
  const fb = brep.faces[against.face]
  if (fa.surface.kind !== "plane" || fb.surface.kind !== "plane") return null
  const tolerance = sizeTolerance(brep)
  const p0 = brep.vertices[e.start]
  const p1 = brep.vertices[e.end]
  const t = normalize3(sub3(p1, p0))
  if (!t) return null
  const na = fa.surface.normal
  const nb = fb.surface.normal
  const da = normalize3(cross3(na, t))
  const db = normalize3(cross3(nb, scale3(t, -1)))
  if (!da || !db || !(dot3(da, nb) < -1e-9)) return null
  const theta = Math.acos(Math.max(-1, Math.min(1, dot3(da, db))))
  const reach = radius / Math.tan(theta / 2)
  // Each face: how wide it is across at the edge's ends, along its side
  // edges there, and whether the contact line crosses its far side.
  const across = (use: Use, dir: Vec3) => {
    const face = brep.faces[use.face]
    if (face.loops.length !== 1) return null
    const loop = face.loops[0]
    const n = loop.length
    const sides = [loop[(use.index + n - 1) % n], loop[(use.index + 1) % n]]
    const widths: number[] = []
    for (const c of sides) {
      const x = brep.edges[c.edge]
      if (x.curve.kind !== "line") return null
      const v = x.start === e.start || x.start === e.end ? x.start : x.end
      const w = v === x.start ? x.end : x.start
      widths.push(dot3(sub3(brep.vertices[w], brep.vertices[v]), dir))
    }
    // A side edge running back over the edge's line (a wall the edge ends
    // against) is no narrow face's side.
    if (widths.some((w) => !(w > tolerance))) return null
    const plane = planarFace(brep, face, p0)
    const axes = arbitraryAxis(
      face.surface.kind === "plane" ? face.surface.normal : t
    )
    if (!axes) return null
    const flat = (q: Vec3) => {
      const r = worldToAxes(axes, sub3(q, p0))
      return { x: r.x, y: r.y }
    }
    const contact = {
      kind: "line" as const,
      start: flat(add3(p0, scale3(dir, reach))),
      end: flat(add3(p1, scale3(dir, reach))),
    }
    const crosses = plane.face.loops[0].some((curve, i) => {
      if (i === use.index || sides.includes(loop[i])) return false
      const { meetings, overlaps } = curveMeetings(contact, curve)
      return meetings.length > 0 || overlaps.length > 0
    })
    const narrow = reach - Math.min(...widths) > tolerance || crosses
    // How wide it is at its widest, along its far side.
    let widest = -Infinity
    loop.forEach((c, i) => {
      if (i === use.index) return
      const x = brep.edges[c.edge]
      const trace = curveTrace(brep.vertices[x.start], brep.vertices[x.end], x)
      for (let k = 0; k <= WIDEST_SAMPLES; k++) {
        const q = trace.point(
          trace.t0 + ((trace.t1 - trace.t0) * k) / WIDEST_SAMPLES
        )
        widest = Math.max(widest, dot3(sub3(q, p0), dir))
      }
    })
    return { widths, narrow, widest }
  }
  const sideA = across(along, da)
  const sideB = across(against, db)
  if (!sideA || !sideB || sideA.narrow === sideB.narrow) return null
  const [wide, wideNormal, narrow, narrowNormal, side] = sideA.narrow
    ? [db, nb, da, na, sideA]
    : [da, na, db, nb, sideB]
  // The planes across the edge's ends, each falling away from it as a
  // convex end's do: an edge ending against a wall (a step's riser) is not
  // this case, and the prism cut back to such a plane would keep the wrong
  // side.
  const ends: Extract<BrepSurface, { kind: "plane" }>[] = []
  for (const [v, sense] of [
    [e.start, -1],
    [e.end, 1],
  ] as const) {
    const around = vertexStar(brep, v)
    const g = around?.faces.find((f) => f !== along.face && f !== against.face)
    const plane = g === undefined ? null : brep.faces[g].surface
    if (
      !around ||
      around.faces.length !== 3 ||
      plane?.kind !== "plane" ||
      !(dot3(plane.normal, t) * sense > 1e-9)
    ) {
      return null
    }
    ends.push(plane)
  }
  // The corner's section at the edge's start: from the foot on the wide
  // face round the ball to the narrow one, or to its far edge.
  let foot: Vec3
  let center: Vec3
  let end: Vec3
  if (Math.max(...side.widths) - reach > -tolerance) {
    foot = add3(p0, scale3(wide, reach))
    end = add3(p0, scale3(narrow, reach))
    center = add3(foot, scale3(wideNormal, -radius))
  } else {
    const [w0, w1] = side.widths
    // The far edge as far at both ends, and the face nowhere wider (f19's
    // arch): one that widens between, or runs aslant, is not measured or is
    // ACIS's ball along it.
    if (Math.abs(w0 - w1) > tolerance || side.widest - w0 > tolerance) {
      throw new SolidBooleanError("unsupported")
    }
    end = add3(p0, scale3(narrow, w0))
    const u = sub3(scale3(wideNormal, -radius), scale3(narrow, w0))
    const b = dot3(wide, u)
    const disc = b * b - dot3(u, u) + radius * radius
    if (!(disc >= 0)) throw new SolidBooleanError("failed")
    foot = add3(p0, scale3(wide, -b + Math.sqrt(disc)))
    center = add3(foot, scale3(wideNormal, -radius))
  }
  // Out of the solid by as much again, beyond both faces.
  const m = reach
  const axes: Axes3 = { x: wide, y: cross3(t, wide), z: t }
  const flat = (q: Vec3) => ({ x: dot3(q, axes.x), y: dot3(q, axes.y) })
  const P = flat(end)
  const D = flat(add3(end, scale3(narrowNormal, m)))
  const B = flat(add3(p0, scale3(add3(wideNormal, narrowNormal), m)))
  const A = flat(add3(foot, scale3(wideNormal, m)))
  const F = flat(foot)
  const C = flat(center)
  const angle = (q: { x: number; y: number }) =>
    Math.atan2(q.y - C.y, q.x - C.x)
  const turn = normalizeAngle(angle(P) - angle(F) + Math.PI) - Math.PI
  const ring = [P, D, B, A, F]
  const area = ring.reduce((sum, q, i) => {
    const r = ring[(i + 1) % ring.length]
    return sum + q.x * r.y - r.x * q.y
  }, 0)
  const line = (a: typeof P, b: typeof P): PlanarCurve => ({
    kind: "line",
    start: a,
    end: b,
  })
  const loop: PlanarCurve[] =
    area > 0
      ? [
          line(P, D),
          line(D, B),
          line(B, A),
          line(A, F),
          { kind: "arc", center: C, radius, startAngle: angle(F), sweep: turn },
        ]
      : [
          {
            kind: "arc",
            center: C,
            radius,
            startAngle: angle(P),
            sweep: -turn,
          },
          line(F, A),
          line(A, B),
          line(B, D),
          line(D, P),
        ]
  const length = length3(sub3(p1, p0))
  const prism = extrusionBrep(
    { axes, elevation: dot3(p0, t) - m, faces: [{ loops: [loop] }] },
    scale3(t, length + 2 * m)
  )
  if (!prism) throw new SolidBooleanError("failed")
  // Cut back to the planes across the edge's ends, so it takes nothing
  // past them.
  let corner: Brep | null = prism
  for (const plane of ends) corner = corner && brepSliced(corner, plane).back
  if (!corner) throw new SolidBooleanError("failed")
  const result = brepBoolean("subtract", brep, corner)
  if (!result || !brepIsClosed(result)) throw new SolidBooleanError("failed")
  return result
}

/** How many places along each edge of a narrow face measure how wide it is. */
const WIDEST_SAMPLES = 16

/** The faces of an edge: the one running it along, then against. */
function facesOf(uses: ReturnType<typeof edgeUses>, edge: number): number[] {
  const u = uses[edge]
  return [u.along?.face, u.against?.face].filter(
    (f): f is number => f !== undefined
  )
}

/** The edges and faces at a vertex, when three of each meet there. */
function vertexStar(
  brep: Brep,
  v: number
): { edges: number[]; faces: number[] } | null {
  const edges: number[] = []
  brep.edges.forEach((e, i) => {
    if (e.curve.kind === "point") return
    if (e.start === v || e.end === v) edges.push(i)
  })
  const faces = new Set<number>()
  brep.faces.forEach((f, fi) => {
    for (const l of f.loops) {
      for (const c of l) {
        const e = brep.edges[c.edge]
        if (e.start === v || e.end === v) faces.add(fi)
      }
    }
  })
  if (edges.length !== 3 || faces.size !== 3) return null
  return { edges, faces: [...faces] }
}

/**
 * How an edge is blended: its faces, whether its corner is convex, how far
 * across each face the blend reaches. A straight edge between planes or
 * cylinders along it, a circle between faces turning about its axis, or,
 * filleted, any closed edge.
 */
function stripOf(
  brep: Brep,
  uses: ReturnType<typeof edgeUses>,
  edge: number,
  blend: EdgeBlend
): Strip {
  const e = brep.edges[edge]
  const u = uses[edge]
  if (!e || !u?.along || !u.against || u.along.face === u.against.face) {
    throw new SolidBooleanError("unsupported")
  }
  const a = u.along.face
  const b = u.against.face
  const fa = brep.faces[a]
  const fb = brep.faces[b]
  let round: Round | null = null
  let rolled = false
  let general: EdgeTrace | null = null
  let tangentAt: (p: Vec3) => Vec3
  if (e.curve.kind === "line") {
    const t = normalize3(sub3(brep.vertices[e.end], brep.vertices[e.start]))
    if (!t) throw new SolidBooleanError("failed")
    // A plane or a cylinder along the edge: the cross-section is the same
    // all along it, and the fillet a cylinder (filletedge/f10's groove).
    const along = (s: BrepSurface) =>
      s.kind === "plane" ||
      (s.kind === "cylinder" &&
        s.ratio === 1 &&
        length3(cross3(s.axis, t)) <= 1e-9)
    if (!along(fa.surface) || !along(fb.surface)) {
      throw new SolidBooleanError("unsupported")
    }
    rolled = fa.surface.kind !== "plane" || fb.surface.kind !== "plane"
    tangentAt = () => t
  } else if (e.curve.kind === "circle") {
    const c = e.curve
    if (!aboutAxis(fa.surface, c) || !aboutAxis(fb.surface, c)) {
      throw new SolidBooleanError("unsupported")
    }
    if (fa.surface.kind === "plane" && fb.surface.kind === "plane") {
      throw new SolidBooleanError("unsupported")
    }
    round = { center: c.center, normal: c.normal }
    tangentAt = (p) =>
      normalize3(cross3(c.normal, sub3(p, c.center))) ?? c.normal
    // Between a plane and a cylinder the cross-section is two lines, as
    // between two planes; elsewhere a face across it curves, so the ball
    // is placed against both surfaces themselves.
    const flat = (s: BrepSurface) => s.kind === "plane" || s.kind === "cylinder"
    rolled = !flat(fa.surface) || !flat(fb.surface)
  } else if (e.curve.kind !== "point") {
    // Any other edge: the ball rolled along it, where the surfaces' offsets
    // meet, once round a closed one (f08's boss on a cylinder, f11's slanted
    // cut of one), along an open one past its ends to the faces across
    // (f14's slanted bar on a box), or the chamfer's segment between its
    // feet (c10, c11, c13).
    // WHY: the ball is placed by the surfaces' levels as distances, and an
    // elliptical cylinder's or cone's is none (its gradient 1/ratio long
    // across): the fillet came off its face by half its radius, unseen.
    const distance = (x: BrepSurface) =>
      (x.kind !== "cylinder" && x.kind !== "cone") || x.ratio === 1
    if (
      blend.kind === "fillet" &&
      (!distance(fa.surface) || !distance(fb.surface))
    ) {
      throw new SolidBooleanError("unsupported")
    }
    const trace = edgeTrace(brep, e)
    general = trace
    rolled = true
    tangentAt = (p) =>
      normalize3(trace.derivative(paramNear(trace, p))) ?? { x: 1, y: 0, z: 0 }
  } else {
    throw new SolidBooleanError("unsupported")
  }
  const directions = (p: Vec3, along?: Vec3) => {
    const t = along ?? tangentAt(p)
    const na = faceNormal(brep, fa, p)
    const nb = faceNormal(brep, fb, p)
    return {
      t,
      na,
      nb,
      da: normalize3(cross3(na, t))!,
      db: normalize3(cross3(nb, scale3(t, -1)))!,
    }
  }
  const p0 = brep.vertices[e.start]
  const d0 = directions(p0)
  const bend = dot3(d0.da, d0.nb)
  // Faces tangent across the edge: nothing to round.
  if (Math.abs(bend) <= 1e-9) throw new SolidBooleanError("failed")
  const convex = bend < 0
  const theta = Math.acos(Math.max(-1, Math.min(1, dot3(d0.da, d0.db))))
  let reachA: number
  let reachB: number
  let offset = 0
  // A face too narrow for the ball, its far edge running beside this one,
  // parallel or about the same axis: ACIS rolls the ball over that edge, the
  // face gone (f05: 2.5 on a plate 2 thick, a cylinder through its far edge;
  // f13: 2.5 on a disk 2 thick, a torus through its other rim, and in a
  // corner, a step's foot or a boss's, the ball outside through the riser's
  // top edge).
  let over: { side: "a" | "b"; width: number; edge: number } | null = null
  const tolerance = sizeTolerance(brep)
  if (blend.kind === "fillet") {
    reachA = reachB = blend.radius / Math.tan(theta / 2)
    offset = blend.radius / Math.sin(theta / 2)
    if (!rolled) {
      const t = d0.t
      const length = length3(sub3(brep.vertices[e.end], p0))
      for (const [side, face, dir] of [
        ["a", fa, d0.da],
        ["b", fb, d0.db],
      ] as const) {
        const far = round
          ? farCoaxialEdge(brep, face, e, round, dir, tolerance)
          : farParallelEdge(brep, face, p0, t, dir, length, tolerance)
        if (far !== null && reachA - far.width > tolerance) {
          if (over) throw new SolidBooleanError("failed")
          over = { side, ...far }
        }
      }
    }
  } else if (blend.base === a) {
    reachA = blend.distance1
    reachB = blend.distance2
  } else if (blend.base === b) {
    reachA = blend.distance2
    reachB = blend.distance1
  } else {
    throw new SolidBooleanError("unsupported")
  }
  // In the section, the ball r from the wide face, inside it on a convex
  // corner and outside on a concave one, and r from the narrow face's far
  // edge.
  const overSection = (
    at: Vec3,
    d: ReturnType<typeof directions>,
    o: NonNullable<typeof over>
  ) => {
    const r = (blend as Extract<EdgeBlend, { kind: "fillet" }>).radius
    const sr = convex ? -r : r
    const [wide, wideNormal, narrow] =
      o.side === "b" ? [d.da, d.na, d.db] : [d.db, d.nb, d.da]
    const far = add3(at, scale3(narrow, o.width))
    const u = sub3(scale3(wideNormal, sr), scale3(narrow, o.width))
    const b = dot3(wide, u)
    const disc = b * b - dot3(u, u) + r * r
    if (!(disc >= 0)) throw new SolidBooleanError("failed")
    const foot = add3(at, scale3(wide, -b + Math.sqrt(disc)))
    return { far, foot, center: add3(foot, scale3(wideNormal, sr)) }
  }
  if (over && !convex) {
    // In a corner the ball lies outside, and r from the far edge: the face
    // beyond it must fall away from the ball, or the ball would cut into it
    // (a slot's ceiling over its floor).
    const o: NonNullable<typeof over> = over
    const { far, center } = overSection(p0, d0, o)
    const narrowFace = o.side === "a" ? a : b
    const beyond = facesOf(uses, o.edge).find((f) => f !== narrowFace)
    const away =
      beyond === undefined ? null : intoFace(brep, uses, o.edge, beyond, far)
    if (!away || dot3(away, sub3(center, far)) > tolerance) {
      throw new SolidBooleanError("failed")
    }
  }
  // `over`: the ball whose own arc passes over `at`, where the one in the
  // plane square to the edge runs back along its curve (`ballOver`).
  const ballThere = (at: Vec3, along?: Vec3, over = false): Ball | null => {
    const d = directions(at, along)
    const mid = normalize3(add3(d.da, d.db)) ?? d.da
    const r = (blend as Extract<EdgeBlend, { kind: "fillet" }>).radius
    return (over ? ballOver : ballAt)(
      [
        { surface: fa.surface, out: d.na },
        { surface: fb.surface, out: d.nb },
      ],
      convex ? -r : r,
      at,
      d.t,
      add3(at, scale3(mid, offset))
    )
  }
  // A chamfer's feet beside a curved face: each its distance from the
  // edge as a chord (chamferedge/c08, c09).
  const feetThere = (at: Vec3, along?: Vec3): [Vec3, Vec3] | null => {
    const d = directions(at, along)
    const fa0 = chordFoot(
      fa.surface,
      at,
      d.t,
      reachA,
      add3(at, scale3(d.da, reachA))
    )
    const fb0 = chordFoot(
      fb.surface,
      at,
      d.t,
      reachB,
      add3(at, scale3(d.db, reachB))
    )
    return fa0 && fb0 ? [fa0, fb0] : null
  }
  const sectionThere = (
    at: Vec3,
    along?: Vec3,
    over = false
  ): Section | null => {
    if (blend.kind === "chamfer") {
      const feet = feetThere(at, along)
      return feet && lineSection(feet[0], feet[1])
    }
    const ball = ballThere(at, along, over)
    return ball && arcSection(ball)
  }
  // A fillet whose ball square to the edge runs back, or is not found (at
  // the fold's rim that plane touches its centre's curve), is rolled again
  // with each ball over the edge's point.
  const retried = (made: object | "folded" | null) =>
    blend.kind === "fillet" && (made === "folded" || made === null)
  let loop: RolledLoop | null | undefined
  let run: RolledRun | null | undefined
  return {
    edge,
    a,
    b,
    round,
    convex,
    reachA,
    reachB,
    general: general !== null,
    rolledLoop(fit) {
      if (!general || e.start !== e.end) return null
      if (loop === undefined) {
        const trace = general
        const way = (t: number) => normalize3(trace.derivative(t)) ?? undefined
        const edgeMid = trace.point((trace.t0 + trace.t1) / 2)
        const roll = (over: boolean) =>
          rolledLoop(
            trace,
            (t) => sectionThere(trace.point(t), way(t), over),
            fit,
            // Out of the solid: towards the edge it replaces on a convex
            // corner, away from it on a concave one.
            (p, n) => dot3(n, sub3(edgeMid, p)) * (convex ? 1 : -1) > 0
          )
        let made = roll(false)
        if (retried(made)) made = roll(true)
        loop = made === "folded" ? null : made
      }
      return loop
    },
    rolledRun(fit, across) {
      if (!general || e.start === e.end) return null
      if (run === undefined) {
        const trace = general
        // Past its ends the edge runs on straight: only a guide, square to
        // which each section is placed between the surfaces themselves.
        const guide = (t: number): { p: Vec3; d: Vec3 } => {
          if (trace.angular || (t >= trace.t0 && t <= trace.t1)) {
            return { p: trace.point(t), d: trace.derivative(t) }
          }
          const t1 = t < trace.t0 ? trace.t0 : trace.t1
          const d = trace.derivative(t1)
          return { p: add3(trace.point(t1), scale3(d, t - t1)), d }
        }
        const roll = (over: boolean) =>
          rolledRun(
            trace,
            guide,
            (t) => {
              const g = guide(t)
              return sectionThere(g.p, normalize3(g.d) ?? undefined, over)
            },
            fit,
            across,
            convex,
            reachA + reachB + offset
          )
        let made = roll(false)
        if (retried(made)) made = roll(true)
        run = made === "folded" ? null : made
      }
      return run
    },
    cut(at) {
      const d = directions(at)
      const mid = normalize3(add3(d.da, d.db)) ?? d.da
      if (rolled && blend.kind === "chamfer") {
        const feet = feetThere(at)
        if (!feet) throw new SolidBooleanError("failed")
        return {
          at,
          tangent: d.t,
          onA: feet[0],
          onB: feet[1],
          center: scale3(add3(feet[0], feet[1]), 0.5),
        }
      }
      if (rolled) {
        const ball = ballThere(at)
        if (!ball) throw new SolidBooleanError("failed")
        return {
          at,
          tangent: d.t,
          onA: ball.feet[0],
          onB: ball.feet[1],
          center: ball.center,
        }
      }
      if (over) {
        const { far, foot, center } = overSection(at, d, over)
        return {
          at,
          tangent: d.t,
          onA: over.side === "b" ? foot : far,
          onB: over.side === "b" ? far : foot,
          center,
        }
      }
      return {
        at,
        tangent: d.t,
        onA: add3(at, scale3(d.da, reachA)),
        onB: add3(at, scale3(d.db, reachB)),
        center: add3(at, scale3(mid, offset)),
      }
    },
  }
}

/**
 * How far across a plane face its far edge lies from the edge of `length`
 * from `p` along `t`, measured along `dir`, and which edge it is: a straight
 * edge of the face parallel to the edge, both its ends as far, running its
 * whole length; null where it has none.
 */
function farParallelEdge(
  brep: Brep,
  face: BrepFace,
  p: Vec3,
  t: Vec3,
  dir: Vec3,
  length: number,
  tolerance: number
): { width: number; edge: number } | null {
  if (face.surface.kind !== "plane") return null
  let best: { width: number; edge: number } | null = null
  for (const loop of face.loops) {
    for (const c of loop) {
      const e = brep.edges[c.edge]
      if (e.curve.kind !== "line") continue
      const a = brep.vertices[e.start]
      const b = brep.vertices[e.end]
      const along = normalize3(sub3(b, a))
      if (!along || length3(cross3(along, t)) > 1e-9) continue
      const wa = dot3(sub3(a, p), dir)
      const wb = dot3(sub3(b, p), dir)
      if (Math.abs(wa - wb) > tolerance || !(wa > tolerance)) continue
      const ta = dot3(sub3(a, p), t)
      const tb = dot3(sub3(b, p), t)
      if (Math.min(ta, tb) > tolerance) continue
      if (Math.max(ta, tb) < length - tolerance) continue
      if (best === null || wa < best.width) best = { width: wa, edge: c.edge }
    }
  }
  return best
}

/**
 * The direction across `face` away from `edge` at its point `p`, square to
 * the edge: as a strip's faces are read, the edge's tangent turned by the
 * face's normal, against it where the face runs the edge backwards.
 */
function intoFace(
  brep: Brep,
  uses: ReturnType<typeof edgeUses>,
  edge: number,
  face: number,
  p: Vec3
): Vec3 | null {
  const trace = edgeTrace(brep, brep.edges[edge])
  const t = normalize3(trace.derivative(paramNear(trace, p)))
  if (!t) return null
  const n = faceNormal(brep, brep.faces[face], p)
  const along = uses[edge].along?.face === face
  return normalize3(cross3(n, along ? t : scale3(t, -1)))
}

/**
 * How far across a face its far edge lies from `edge`, a circle or an arc
 * about `round`'s axis, measured along `dir` in the section through the
 * axis at the edge's start: a circle or an arc of the face about the same
 * axis whose point in that section lies along `dir` (a disk's other rim
 * across its side, a boss's top rim above its foot), turning through the
 * edge's whole turn and no further (a half disk's lower rim, filletedge/f17:
 * the ball's torus is then the whole circle's, cut by the faces at the
 * ends), and which edge it is; null where it has none.
 */
function farCoaxialEdge(
  brep: Brep,
  face: BrepFace,
  edge: BrepEdge,
  round: Round,
  dir: Vec3,
  tolerance: number
): { width: number; edge: number } | null {
  const p = brep.vertices[edge.start]
  const off = sub3(p, round.center)
  const radial = normalize3(
    sub3(off, scale3(round.normal, dot3(off, round.normal)))
  )
  if (!radial) return null
  // Where a point lies round the axis, from the edge's start.
  const turn = (q: Vec3) => {
    const d = sub3(q, round.center)
    const a = Math.atan2(dot3(cross3(radial, d), round.normal), dot3(radial, d))
    return a < -1e-9 ? a + 2 * Math.PI : a
  }
  const span = (x: BrepEdge) => {
    const trace = curveTrace(brep.vertices[x.start], brep.vertices[x.end], x)
    return [x.start, x.end, null].map((v) =>
      turn(
        v === null ? trace.point((trace.t0 + trace.t1) / 2) : brep.vertices[v]
      )
    )
  }
  const whole = edge.start === edge.end
  const own = whole ? null : span(edge)
  let best: { width: number; edge: number } | null = null
  for (const loop of face.loops) {
    for (const c of loop) {
      const e = brep.edges[c.edge]
      if (e.curve.kind !== "circle" || (e.start === e.end) !== whole) continue
      if (own) {
        // The same turn: its ends round the axis where the edge's are, and
        // its middle too (not the rest of the circle between them).
        const theirs = span(e)
        const r = e.curve.radius
        const same = (x: number, y: number) =>
          Math.abs(Math.atan2(Math.sin(x - y), Math.cos(x - y))) * r <=
          tolerance
        const ends =
          (same(theirs[0], own[0]) && same(theirs[1], own[1])) ||
          (same(theirs[0], own[1]) && same(theirs[1], own[0]))
        if (!ends || !same(theirs[2], own[2])) continue
      }
      const { center, normal, radius } = e.curve
      if (
        length3(cross3(normal, round.normal)) > 1e-9 ||
        length3(cross3(sub3(center, round.center), round.normal)) > tolerance
      ) {
        continue
      }
      const w = sub3(add3(center, scale3(radial, radius)), p)
      const width = dot3(w, dir)
      if (length3(sub3(w, scale3(dir, width))) > tolerance) continue
      if (!(width > tolerance)) continue
      if (best === null || width < best.width) best = { width, edge: c.edge }
    }
  }
  return best
}

/**
 * Whether a surface turns about the circle's axis, so a ball rolled round
 * the circle meets it in a circle too: a plane square to it, a cylinder of
 * the circle's radius, a cone, a sphere or a torus on it.
 */
function aboutAxis(
  s: BrepSurface,
  c: Extract<BrepCurve, { kind: "circle" }>
): boolean {
  const onAxis = (q: Vec3, size: number) =>
    length3(cross3(sub3(q, c.center), c.normal)) <=
    MODEL_SLACK * Math.max(1, size)
  const along = (axis: Vec3) => length3(cross3(axis, c.normal)) <= 1e-9
  switch (s.kind) {
    case "plane":
      return (
        along(s.normal) &&
        Math.abs(dot3(sub3(c.center, s.origin), s.normal)) <=
          MODEL_SLACK * Math.max(1, c.radius)
      )
    case "cylinder":
      return (
        along(s.axis) &&
        s.ratio === 1 &&
        onAxis(s.origin, s.radius) &&
        Math.abs(s.radius - c.radius) <= MODEL_SLACK * Math.max(1, c.radius)
      )
    case "cone":
      return along(s.axis) && s.ratio === 1 && onAxis(s.apex, c.radius)
    case "sphere":
      return onAxis(s.center, s.radius)
    case "torus":
      return along(s.axis) && onAxis(s.center, s.majorRadius)
    default:
      return false
  }
}

/** Samples of an edge searched for the parameter nearest a point. */
const NEAR_SAMPLES = 64

/** The parameter of the edge's point nearest `p`: the nearest of its samples, then Newton. */
function paramNear(trace: EdgeTrace, p: Vec3): number {
  const { t0, t1 } = trace
  let t = t0
  let best = Infinity
  for (let k = 0; k <= NEAR_SAMPLES; k++) {
    const s = t0 + ((t1 - t0) * k) / NEAR_SAMPLES
    const d = length3(sub3(trace.point(s), p))
    if (d < best) [best, t] = [d, s]
  }
  for (let i = 0; i < 30; i++) {
    const d1 = trace.derivative(t)
    const sq = dot3(d1, d1)
    if (!(sq > 0)) break
    const step = dot3(sub3(p, trace.point(t)), d1) / sq
    t = Math.min(t1, Math.max(t0, t + step))
    if (Math.abs(step) <= 1e-15 * Math.max(1, Math.abs(t))) break
  }
  return t
}

/** How far a stored point may stray from a curve or a surface it lies on, as the kernel stores them. */
const MODEL_SLACK = 1e-6

/**
 * Where `q` lies on an edge from the vertex `v`: the edge's far vertex
 * itself where it falls there (the face beside worn away, f05), else `q`.
 * Throws "failed" past the edge's far end or off its line.
 */
function onEdge(
  vertices: readonly Vec3[],
  e: BrepEdge,
  v: number,
  q: Vec3,
  tolerance: number
): Vec3 {
  const far = e.start === v ? e.end : e.start
  const p = vertices[v]
  const w = vertices[far]
  if (e.curve.kind === "circle") {
    // An arc: how far round it from `v`, as a share of the way to `far`.
    const c = e.curve
    const off = sub3(q, c.center)
    if (
      Math.abs(dot3(off, c.normal)) > tolerance * 10 ||
      Math.abs(length3(off) - c.radius) > tolerance * 10
    ) {
      throw new SolidBooleanError("unsupported")
    }
    if (e.start === e.end) throw new SolidBooleanError("unsupported")
    const angle = (x: Vec3) => {
      const d = sub3(x, c.center)
      const ref = sub3(vertices[e.start], c.center)
      return Math.atan2(dot3(cross3(ref, d), c.normal), dot3(ref, d))
    }
    const turn = (x: Vec3) => {
      const a = angle(x)
      return a < -1e-12 ? a + 2 * Math.PI : a
    }
    const sweep = turn(vertices[e.end]) || 2 * Math.PI
    const at = turn(q)
    const fromV = (e.start === v ? at : sweep - at) * c.radius
    const total = sweep * c.radius
    if (fromV <= tolerance) throw new SolidBooleanError("failed")
    if (fromV - total > tolerance) throw new SolidBooleanError("failed")
    return Math.abs(fromV - total) <= tolerance ? w : q
  }
  if (e.start === e.end) throw new SolidBooleanError("unsupported")
  if (e.curve.kind === "ellipse") {
    // An ellipse's arc, which may grow past `v` too: the face across a
    // concave blend's end grows to close it (filletedge/f14: the box's side
    // up the slanted bar to the fillet, its arc with it).
    const round = curveTrace(vertices[e.start], vertices[e.start], {
      start: 0,
      end: 0,
      curve: e.curve,
    })
    const near = traceNearest(round, q)
    if (near.distance > tolerance * 10) {
      throw new SolidBooleanError("unsupported")
    }
    const trace = curveTrace(vertices[e.start], vertices[e.end], e)
    const sweep = trace.t1 - trace.t0
    const at = near.t - round.t0
    if (at > sweep) {
      // Off the arc: past `v` grows it, past its far end is refused.
      const pastStart = round.t1 - near.t
      const pastEnd = at - sweep
      if ((e.start === v) !== pastStart < pastEnd) {
        throw new SolidBooleanError("failed")
      }
      return q
    }
    if (length3(sub3(q, p)) <= tolerance) throw new SolidBooleanError("failed")
    return length3(sub3(q, w)) <= tolerance ? w : q
  }
  if (e.curve.kind !== "line") {
    // Any other open curve (a groove's meeting with a cylinder, f12): the
    // point must lie on it, past `v` and short of its far end.
    const trace = curveTrace(vertices[e.start], vertices[e.end], e)
    if (traceNearest(trace, q).distance > tolerance * 10) {
      throw new SolidBooleanError("unsupported")
    }
    if (length3(sub3(q, p)) <= tolerance) throw new SolidBooleanError("failed")
    return length3(sub3(q, w)) <= tolerance ? w : q
  }
  const d = sub3(w, p)
  const len = length3(d)
  const along = dot3(sub3(q, p), d) / (len * len)
  if (length3(cross3(sub3(q, p), d)) / len > tolerance * 10) {
    throw new SolidBooleanError("unsupported")
  }
  if (along * len <= tolerance) throw new SolidBooleanError("failed")
  if ((along - 1) * len > tolerance) throw new SolidBooleanError("failed")
  return Math.abs(along - 1) * len <= tolerance ? w : q
}

/**
 * A straight blend's cross-section at `cut`, from its foot on A (0) to its
 * foot on B (1): the fillet's arc round its centre, the chamfer's segment.
 */
function sectionPoints(blend: EdgeBlend, cut: Cut): (k: number) => Vec3 {
  if (blend.kind === "chamfer") {
    return (k) => add3(cut.onA, scale3(sub3(cut.onB, cut.onA), k))
  }
  const from = sub3(cut.onA, cut.center)
  const to = sub3(cut.onB, cut.center)
  const axis = normalize3(cross3(from, to)) ?? cut.tangent
  const turn = Math.atan2(dot3(cross3(from, to), axis), dot3(from, to))
  return (k) => {
    const a = turn * k
    const c = Math.cos(a)
    const sn = Math.sin(a)
    return add3(
      cut.center,
      add3(
        add3(scale3(from, c), scale3(cross3(axis, from), sn)),
        scale3(axis, dot3(axis, from) * (1 - c))
      )
    )
  }
}

/**
 * Where the line through `q` along `t` meets the edge from the vertex `v`:
 * a line's crossing, a circle's root lying on its arc (the line may lie in
 * the circle's plane, as a fillet's contact runs in the face the arc
 * bounds); null where it misses.
 */
function lineMeetsEdge(
  vertices: readonly Vec3[],
  e: BrepEdge,
  v: number,
  q: Vec3,
  t: Vec3,
  tolerance: number
): Vec3 | null {
  const on = (x: Vec3) => {
    try {
      return onEdge(vertices, e, v, x, tolerance)
    } catch {
      return null
    }
  }
  if (e.curve.kind === "line") {
    const a = vertices[e.start]
    const x = linesMeet(q, t, a, sub3(vertices[e.end], a))
    return x && on(x)
  }
  if (e.curve.kind !== "circle") return null
  const { center, normal, radius } = e.curve
  const run = dot3(t, normal)
  if (Math.abs(run) > 1e-9) {
    const x = add3(q, scale3(t, dot3(sub3(center, q), normal) / run))
    return on(x)
  }
  // |q + λt − c|² = r², the line in the circle's plane.
  const w = sub3(q, center)
  const b = dot3(w, t)
  const disc = b * b - (dot3(w, w) - radius * radius)
  if (disc < 0) return null
  const roots = [-b - Math.sqrt(disc), -b + Math.sqrt(disc)].sort(
    (x, y) => Math.abs(x) - Math.abs(y)
  )
  for (const l of roots) {
    const x = on(add3(q, scale3(t, l)))
    if (x) return x
  }
  return null
}

/** Newton steps that carry a point along a line onto a surface. */
const ONTO_STEPS = 40

/** The point where the line through `q` along `t` meets the surface nearest `q`, or null. */
function alongOnto(
  s: BrepSurface,
  q: Vec3,
  t: Vec3,
  tolerance: number
): Vec3 | null {
  let x = q
  for (let i = 0; i < ONTO_STEPS; i++) {
    const l = surfaceLevel(s, x)
    const run = dot3(l.gradient, t)
    if (!(Math.abs(run) > 1e-9)) return null
    const step = l.value / run
    x = sub3(x, scale3(t, step))
    if (Math.abs(step) <= 1e-3 * tolerance) {
      return Math.abs(surfaceLevel(s, x).value) <= tolerance ? x : null
    }
  }
  return null
}

/** Doublings of the reach past or short of an open edge's end before its blend is refused. */
const RUN_DOUBLINGS = 12

/** Places across a section read for the side of a face it lies on. */
const ACROSS = [0, 0.25, 0.5, 0.75, 1]

/**
 * The blend along the open edge `trace`, `at(t)` its section square to
 * `guide` at `t`: rolled from where its whole section lies past the face
 * across the edge's start to where it lies past the one across its end, as
 * ACIS's runs on until those faces cut it off (filletedge/f14, chamferedge/
 * c13: a slanted bar's ellipse on a box's top, ending on its side). Each end
 * cut where the net crosses that face, from its curve on A to its curve on
 * B, fitted within `fit`; `width` how far a section reaches from the edge.
 * Null where a section cannot be found, the faces do not cut the run off or
 * a crossing does not settle.
 */
function rolledRun(
  trace: EdgeTrace,
  guide: (t: number) => { p: Vec3; d: Vec3 },
  at: (t: number) => Section | null,
  fit: number,
  across: readonly [BrepSurface, BrepSurface],
  convex: boolean,
  width: number
): RolledRun | "folded" | null {
  const { t0, t1 } = trace
  const span = t1 - t0
  const bounds: { inner: number; outer: number; inside: number }[] = []
  for (const [k, sign] of [
    [0, -1],
    [1, 1],
  ] as const) {
    const end = k === 0 ? t0 : t1
    const g = across[k]
    // The side of the face across the solid lies on, read just inside.
    const inside = Math.sign(
      surfaceLevel(g, trace.point(end - sign * 1e-3 * span)).value
    )
    const speed = length3(guide(end).d)
    if (inside === 0 || !(speed > 0)) return null
    const sides = (t: number) => {
      const s = at(t)
      return (
        s &&
        ACROSS.map((v) => inside * surfaceLevel(g, sectionPoint(s, v)).value)
      )
    }
    const reach = (
      from: number,
      way: number,
      lies: (l: number) => boolean,
      most: number
    ) => {
      let step = Math.min(width / speed, most)
      for (let i = 0; i < RUN_DOUBLINGS; i++) {
        const l = sides(from + way * step)
        if (!l) return null
        if (l.every(lies)) return from + way * step
        if (step >= most) return null
        step = Math.min(step * 2, most)
      }
      return null
    }
    const outer = reach(end, sign, (l) => l < 0, Infinity)
    const inner = reach(end, -sign, (l) => l > 0, span / 2)
    if (outer === null || inner === null) return null
    bounds.push({ inner, outer, inside })
  }
  const range = { t0: bounds[0].outer, t1: bounds[1].outer }
  const middle = guide((range.t0 + range.t1) / 2).p
  const loop = rolledLoop(
    range,
    at,
    fit,
    // Out of the solid: towards the edge it replaces on a convex corner,
    // away from it on a concave one.
    (p, n) => dot3(n, sub3(middle, p)) * (convex ? 1 : -1) > 0,
    false
  )
  if (!loop || loop === "folded") return loop
  const ends = bounds.map(({ inner, outer, inside }, k) => {
    const g = across[k]
    // The net's run where its point across at `v` (0 on A) leaves the face.
    const crossing = (v: number): { u: number; p: Vec3 } | null => {
      const w = loop.flipped ? 1 - v : v
      const point = (u: number) => nurbsSurfacePoint(loop.surface, u, w)
      const u = rootBetween(
        (x) => inside * surfaceLevel(g, point(x)).value,
        inner,
        outer,
        1e-3 * fit
      )
      return u === null ? null : { u, p: point(u) }
    }
    const a = crossing(0)
    const b = crossing(1)
    if (!a || !b) return null
    const curve = fittedOpen((v) => {
      if (v === 0) return a.p
      if (v === 1) return b.p
      return crossing(v)?.p ?? null
    }, fit)
    return curve && { uA: a.u, uB: b.u, curve }
  })
  if (!ends[0] || !ends[1]) return null
  return { loop, ends: [ends[0], ends[1]] }
}

/**
 * Where `f` falls through zero between `a`, where it is above, and `b`,
 * where it is below, to within `tolerance` of it: the Illinois rule; null
 * where it is not so bracketed.
 */
function rootBetween(
  f: (x: number) => number,
  a: number,
  b: number,
  tolerance: number
): number | null {
  let fa = f(a)
  let fb = f(b)
  if (!(fa > 0) || !(fb < 0)) return null
  let side = 0
  for (let i = 0; i < 200; i++) {
    const c = (a * fb - b * fa) / (fb - fa)
    const fc = f(c)
    if (Math.abs(fc) <= tolerance) return c
    if (fc > 0) {
      a = c
      fa = fc
      if (side === 1) fb /= 2
      side = 1
    } else {
      b = c
      fb = fc
      if (side === -1) fa /= 2
      side = -1
    }
  }
  return null
}

/** A point turned about an axis onto a surface, and the angle it turned. */
interface Turned {
  readonly point: Vec3
  readonly angle: number
}

/** `q` turned by `angle` about the axis through `center` along the unit `normal`. */
function turnedBy(q: Vec3, center: Vec3, normal: Vec3, angle: number): Vec3 {
  const d = sub3(q, center)
  const along = scale3(normal, dot3(d, normal))
  const across = sub3(d, along)
  return add3(
    add3(center, along),
    add3(
      scale3(across, Math.cos(angle)),
      scale3(cross3(normal, across), Math.sin(angle))
    )
  )
}

/**
 * Where `q` turned about the axis through `center` along `normal` meets the
 * surface, Newton from the turn `guess`; null where it misses.
 */
function turnedOnto(
  s: BrepSurface,
  q: Vec3,
  center: Vec3,
  normal: Vec3,
  guess: number,
  tolerance: number
): Turned | null {
  let angle = guess
  for (let i = 0; i < ONTO_STEPS; i++) {
    const x = turnedBy(q, center, normal, angle)
    const l = surfaceLevel(s, x)
    const way = cross3(normal, sub3(x, center))
    const run = dot3(l.gradient, way)
    if (!(Math.abs(run) > 1e-9 * length3(way))) return null
    const step = l.value / run
    angle -= step
    if (Math.abs(step) * length3(way) <= 1e-3 * tolerance) {
      const point = turnedBy(q, center, normal, angle)
      return Math.abs(surfaceLevel(s, point).value) <= tolerance
        ? { point, angle }
        : null
    }
  }
  return null
}

/** Spans an open curve is first fitted with, and the most before it is refused. */
const OPEN_SPANS = 8
const MAX_OPEN_SPANS = 512

/**
 * The cubic through `at(k)` for `k` from 0 to 1, on that parameter, spans
 * halved until each one's middle lies within `fit` of the curve's; its
 * ends' derivatives read one-sided. Null where a point cannot be found or
 * it needs more than {@link MAX_OPEN_SPANS} spans.
 */
function fittedOpen(
  at: (k: number) => Vec3 | null,
  fit: number
): BSplineCurve | null {
  const h = 1e-4
  const nearEnds = [0, h, 2 * h, 1 - 2 * h, 1 - h, 1].map(at)
  if (nearEnds.some((x) => !x)) return null
  const [a0, a1, a2, b2, b1, b0] = nearEnds as Vec3[]
  const slope = (x: Vec3, y: Vec3, z: Vec3, sign: number) =>
    scale3(
      add3(add3(scale3(x, -3), scale3(y, 4)), scale3(z, -1)),
      sign / (2 * h)
    )
  const startWay = slope(a0, a1, a2, 1)
  const endWay = slope(b0, b1, b2, -1)
  let ks = Array.from({ length: OPEN_SPANS + 1 }, (_, i) => i / OPEN_SPANS)
  let points: Vec3[] = []
  for (const k of ks) {
    const x = at(k)
    if (!x) return null
    points.push(x)
  }
  for (;;) {
    const curve = interpolateCubic(points, ks, startWay, endWay)
    const split: number[] = []
    for (let i = 0; i + 1 < ks.length; i++) {
      const m = (ks[i] + ks[i + 1]) / 2
      const x = at(m)
      if (!x) return null
      if (length3(sub3(bsplinePoint(curve, m), x)) > fit) split.push(i)
    }
    if (split.length === 0) return curve
    if (ks.length + split.length > MAX_OPEN_SPANS) return null
    const nextKs: number[] = []
    const nextPoints: Vec3[] = []
    for (let i = 0; i < ks.length; i++) {
      nextKs.push(ks[i])
      nextPoints.push(points[i])
      if (split.includes(i)) {
        const m = (ks[i] + ks[i + 1]) / 2
        nextKs.push(m)
        nextPoints.push(at(m)!)
      }
    }
    ks = nextKs
    points = nextPoints
  }
}

/** Where two lines meet, or the point between them where they pass nearest; null when parallel. */
function linesMeet(p: Vec3, d: Vec3, q: Vec3, e: Vec3): Vec3 | null {
  const n = cross3(d, e)
  const nn = dot3(n, n)
  if (nn < 1e-18 * dot3(d, d) * dot3(e, e)) return null
  const w = sub3(q, p)
  const s = dot3(cross3(w, e), n) / nn
  const t = dot3(cross3(w, d), n) / nn
  const x = add3(p, scale3(d, s))
  const y = add3(q, scale3(e, t))
  return scale3(add3(x, y), 0.5)
}

/** The point on three planes `normal · x = level`, or null where they do not meet in one. */
function planesMeet(
  planes: readonly { normal: Vec3; level: number }[]
): Vec3 | null {
  const [p, q, r] = planes
  const det = dot3(cross3(p.normal, q.normal), r.normal)
  if (Math.abs(det) < 1e-9) return null
  const x = add3(
    add3(
      scale3(cross3(q.normal, r.normal), p.level),
      scale3(cross3(r.normal, p.normal), q.level)
    ),
    scale3(cross3(p.normal, q.normal), r.level)
  )
  return scale3(x, 1 / det)
}

/** The arc of the circle round `center` in the plane square to `normal` from `from` to `to`, the short way. */
function circleArc(
  center: Vec3,
  from: Vec3,
  to: Vec3,
  normal: Vec3,
  radius: number
): BrepCurve {
  const n = normalize3(cross3(sub3(from, center), sub3(to, center)))
  const unit = normalize3(normal)!
  return {
    kind: "circle",
    center: unsigned0(center),
    normal: unsigned0(n ?? unit),
    radius,
  }
}

/** The arc of an ellipse from `from` to `to`, the short way about its plane's normal. */
function ellipseArc(
  center: Vec3,
  majorAxis: Vec3,
  ratio: number,
  normal: Vec3,
  from: Vec3,
  to: Vec3
): BrepCurve {
  if (ratio > 1 - 1e-12) {
    return circleArc(center, from, to, normal, length3(majorAxis))
  }
  const x = normalize3(majorAxis)!
  const angle = (p: Vec3, n: Vec3) => {
    const y = cross3(n, x)
    const d = sub3(p, center)
    return Math.atan2(dot3(d, y) / ratio, dot3(d, x))
  }
  const sweep = (n: Vec3) => {
    const s = angle(to, n) - angle(from, n)
    return ((s % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)
  }
  const n = sweep(normal) <= Math.PI ? normal : scale3(normal, -1)
  return {
    kind: "ellipse",
    center: unsigned0(center),
    normal: unsigned0(n),
    majorAxis: unsigned0(majorAxis),
    ratio,
  }
}

/** Where a fillet's cylinder (axis through `axis` along `t`) meets a plane across it, from `from` to `to`. */
function planeCylinderArc(
  axis: Vec3,
  t: Vec3,
  n: Vec3,
  radius: number,
  from: Vec3,
  to: Vec3
): BrepCurve {
  const run = Math.abs(dot3(n, t))
  const minor = normalize3(cross3(t, n))
  if (run > 1 - 1e-12 || !minor) return circleArc(axis, from, to, n, radius)
  const major = normalize3(cross3(n, minor))!
  return ellipseArc(axis, scale3(major, radius / run), run, n, from, to)
}

/**
 * The cross-section where a blend ends square to its edge or runs on into
 * the next: the fillet's arc round its centre there, or the chamfer's line.
 */
function sectionCurve(
  blend: EdgeBlend,
  cut: Cut,
  from: Vec3,
  to: Vec3
): BrepCurve {
  if (blend.kind === "chamfer") return { kind: "line" }
  return circleArc(cut.center, from, to, cut.tangent, blend.radius)
}

/**
 * Where two fillets of one radius meet at a corner (f03): their cylinders,
 * whose axes cross at `x`, meet in an ellipse in the plane through `x`
 * halfway between the axes that holds the edge between the other faces.
 */
function miterArc(
  x: Vec3,
  t1: Vec3,
  t2: Vec3,
  radius: number,
  from: Vec3,
  to: Vec3
): BrepCurve {
  const planes = [sub3(t1, t2), add3(t1, t2)]
    .map((m) => normalize3(m))
    .filter((m): m is Vec3 => m !== null)
  const m = planes.reduce((best, q) =>
    Math.abs(dot3(q, sub3(from, x))) < Math.abs(dot3(best, sub3(from, x)))
      ? q
      : best
  )
  const run = Math.abs(dot3(m, t1))
  if (run < 1e-9) throw new SolidBooleanError("unsupported")
  const major = normalize3(sub3(t1, scale3(m, dot3(t1, m))))!
  return ellipseArc(x, scale3(major, radius / run), run, m, from, to)
}

/** Coedges put end to start. */
function chained(
  loop: readonly Coedge[],
  edges: readonly BrepEdge[]
): Coedge[] {
  if (loop.length === 0) return []
  const start = (c: Coedge) =>
    c.reversed ? edges[c.edge].end : edges[c.edge].start
  const end = (c: Coedge) =>
    c.reversed ? edges[c.edge].start : edges[c.edge].end
  const out = [loop[0]]
  const left = loop.slice(1)
  while (left.length > 0) {
    const at = end(out[out.length - 1])
    const i = left.findIndex((c) => start(c) === at)
    if (i < 0) throw new SolidBooleanError("failed")
    out.push(left.splice(i, 1)[0])
  }
  return out
}

/**
 * A strip's face: its surface where the blend lies, and the domain it spans
 * there, run so its outside faces out of the solid — towards the edge it
 * replaced on a convex corner, away from it on a concave one.
 */
function stripFace(
  brep: Brep,
  s: Strip,
  blend: EdgeBlend,
  vertices: readonly Vec3[],
  edges: readonly BrepEdge[],
  loops: Coedge[][]
): BrepFace {
  const e = brep.edges[s.edge]
  const trace = edgeTrace(brep, e)
  const mid = trace.point((trace.t0 + trace.t1) / 2)
  const cut = s.cut(mid)
  const outwards = (n: Vec3, at: Vec3) =>
    dot3(n, sub3(cut.at, at)) * (s.convex ? 1 : -1) > 0
  const p0 = brep.vertices[e.start]
  const c0 = s.cut(p0)
  if (blend.kind === "chamfer" && !s.round) {
    const n = normalize3(cross3(c0.tangent, sub3(c0.onB, c0.onA)))!
    const at = scale3(add3(cut.onA, cut.onB), 0.5)
    return {
      surface: {
        kind: "plane",
        origin: unsigned0(c0.onA),
        normal: unsigned0(outwards(n, at) ? n : scale3(n, -1)),
      },
      loops,
    }
  }
  let surface: BrepSurface
  if (!s.round) {
    surface = {
      kind: "cylinder",
      origin: unsigned0(c0.center),
      axis: unsigned0(c0.tangent),
      xAxis: unsigned0(normalize3(sub3(p0, c0.center))!),
      radius: (blend as Extract<EdgeBlend, { kind: "fillet" }>).radius,
      ratio: 1,
    }
  } else {
    const { center, normal } = s.round
    const level = (p: Vec3) => dot3(sub3(p, center), normal)
    const out = (p: Vec3) => sub3(sub3(p, center), scale3(normal, level(p)))
    const xAxis = normalize3(out(p0))!
    if (blend.kind === "fillet") {
      const h = level(c0.center)
      const major = length3(out(c0.center))
      if (!(major > MODEL_SLACK)) throw new SolidBooleanError("failed")
      surface = {
        kind: "torus",
        center: unsigned0(add3(center, scale3(normal, h))),
        axis: unsigned0(normal),
        xAxis: unsigned0(xAxis),
        majorRadius: major,
        minorRadius: blend.radius,
      }
    } else {
      const ra = length3(out(c0.onA))
      const rb = length3(out(c0.onB))
      const ha = level(c0.onA)
      const hb = level(c0.onB)
      if (
        Math.abs(ha - hb) <= MODEL_SLACK ||
        Math.abs(ra - rb) <= MODEL_SLACK
      ) {
        throw new SolidBooleanError("unsupported")
      }
      const h0 = ha - (ra * (hb - ha)) / (rb - ra)
      const wide = ra > rb ? ha : hb
      const axis = scale3(normal, wide > h0 ? 1 : -1)
      surface = {
        kind: "cone",
        apex: unsigned0(add3(center, scale3(normal, h0))),
        axis: unsigned0(axis),
        xAxis: unsigned0(xAxis),
        slope: Math.abs((rb - ra) / (hb - ha)),
        ratio: 1,
      }
    }
  }
  const domain = spanned(surface, s, brep, loops, vertices, edges)
  // Run so the outside is where the face faces out.
  const um = (domain.u[0] + domain.u[1]) / 2
  const vm = (domain.v[0] + domain.v[1]) / 2
  const { p, du, dv } = surfaceFrame(surface, um, vm)
  const n = cross3(du, dv)
  const sense =
    Math.sign(domain.u[1] - domain.u[0]) * Math.sign(domain.v[1] - domain.v[0])
  const outside = outwardsAt(s, brep, p, scale3(n, sense))
  return {
    surface,
    loops,
    domain: unsignedDomain(
      outside ? domain : { u: [domain.u[1], domain.u[0]], v: domain.v }
    ),
  }
}

/** Whether `n` at `p` of a strip's face points out of the solid, judged in the cross-section through `p`. */
function outwardsAt(s: Strip, brep: Brep, p: Vec3, n: Vec3): boolean {
  const e = brep.edges[s.edge]
  let at: Vec3
  if (s.round) {
    const { center, normal } = s.round
    const d = sub3(p, center)
    const radial = normalize3(sub3(d, scale3(normal, dot3(d, normal))))!
    const r = length3(sub3(brep.vertices[e.start], center))
    at = add3(center, scale3(radial, r))
  } else {
    const p0 = brep.vertices[e.start]
    const t = normalize3(sub3(brep.vertices[e.end], p0))!
    at = add3(p0, scale3(t, dot3(sub3(p, p0), t)))
  }
  return dot3(n, sub3(at, p)) * (s.convex ? 1 : -1) > 0
}

/** The parameters a strip's face spans on its surface, sampled along its loops. */
function spanned(
  surface: Exclude<BrepSurface, { kind: "plane" }>,
  s: Strip,
  brep: Brep,
  loops: readonly Coedge[][],
  vertices: readonly Vec3[],
  edges: readonly BrepEdge[]
): FaceDomain {
  const e = brep.edges[s.edge]
  const shape: Brep = { vertices, edges, faces: [] }
  const points: Vec3[] = []
  for (const loop of loops) {
    for (const c of loop) {
      const trace = edgeTrace(shape, edges[c.edge])
      for (let k = 0; k <= 16; k++) {
        points.push(trace.point(trace.t0 + ((trace.t1 - trace.t0) * k) / 16))
      }
    }
  }
  const p0 = brep.vertices[e.start]
  let near = surfaceParams(surface, s.cut(p0).onA)
  const us: number[] = []
  const vs: number[] = []
  for (const p of points) {
    const uv = surfaceParams(surface, p, near)
    us.push(uv.u)
    vs.push(uv.v)
    near = uv
  }
  let u: [number, number] = [Math.min(...us), Math.max(...us)]
  if (s.round) {
    // Round its axis as the edge runs, a whole turn for a whole circle.
    const trace = edgeTrace(brep, e)
    const sweep = e.start === e.end ? 2 * Math.PI : trace.t1 - trace.t0
    const turn = dot3(
      surface.kind === "cone" || surface.kind === "torus"
        ? surface.axis
        : s.round.normal,
      s.round.normal
    )
    const run: [number, number] = turn > 0 ? [0, sweep] : [-sweep, 0]
    // An end on a face off its axis may lie past the edge's (f12): each
    // sample's turn read nearest the run, as chained along the loops it
    // may come back a whole turn on.
    const off = (x: number) => Math.max(run[0] - x, 0, x - run[1])
    const near = us.map((x) =>
      [-2, -1, 0, 1, 2]
        .map((k) => x + 2 * Math.PI * k)
        .reduce((best, y) => (off(y) < off(best) ? y : best))
    )
    u =
      e.start === e.end
        ? run
        : [Math.min(run[0], ...near), Math.max(run[1], ...near)]
  }
  return { u, v: [Math.min(...vs), Math.max(...vs)] }
}

/** The sphere where three fillets meet at a corner, its X towards the corner, outwards. */
function sphereFace(
  center: Vec3,
  corner: Vec3,
  radius: number,
  loop: Coedge[],
  vertices: readonly Vec3[],
  edges: readonly BrepEdge[]
): BrepFace {
  const xAxis = normalize3(sub3(corner, center))!
  const helper =
    Math.abs(xAxis.z) < 0.9 ? { x: 0, y: 0, z: 1 } : { x: 1, y: 0, z: 0 }
  const axis = normalize3(cross3(xAxis, helper))!
  const surface: BrepSurface = {
    kind: "sphere",
    center: unsigned0(center),
    axis: unsigned0(axis),
    xAxis: unsigned0(xAxis),
    radius,
  }
  const shape: Brep = { vertices, edges, faces: [] }
  const us: number[] = []
  const vs: number[] = []
  for (const c of loop) {
    const trace = edgeTrace(shape, edges[c.edge])
    for (let k = 0; k <= 16; k++) {
      const uv = surfaceParams(
        surface,
        trace.point(trace.t0 + ((trace.t1 - trace.t0) * k) / 16),
        { u: 0, v: 0 }
      )
      us.push(uv.u)
      vs.push(uv.v)
    }
  }
  return {
    surface,
    loops: [loop],
    domain: unsignedDomain({
      u: [Math.min(...us), Math.max(...us)],
      v: [Math.min(...vs), Math.max(...vs)],
    }),
  }
}

/**
 * The B-rep with every edge worn down to nothing merged away, and a face
 * left between two edges along one line (f05: the side a fillet as wide as
 * it takes) dropped, its edges made one.
 */
function collapsed(brep: Brep, tolerance: number): Brep {
  const vertices = [...brep.vertices]
  let edges: BrepEdge[] = brep.edges.map((e) => ({ ...e }))
  let faces: BrepFace[] = brep.faces.map((f) => ({ ...f }))
  const gone = new Set<number>()
  const merge = (from: number, to: number) => {
    edges = edges.map((e) => ({
      ...e,
      start: e.start === from ? to : e.start,
      end: e.end === from ? to : e.end,
    }))
  }
  edges.forEach((e, i) => {
    // An arc worn to nothing too: a side edge cut back to its far end
    // where a face across was worn away (a groove's lip).
    if (
      (e.curve.kind !== "line" &&
        e.curve.kind !== "circle" &&
        e.curve.kind !== "ellipse") ||
      e.start === e.end
    ) {
      return
    }
    const now = edges[i]
    if (length3(sub3(vertices[now.end], vertices[now.start])) <= tolerance) {
      gone.add(i)
      merge(now.end, now.start)
    }
  })
  faces = faces.map((f) => ({
    ...f,
    loops: f.loops.map((l) => l.filter((c) => !gone.has(c.edge))),
  }))
  // A face of two coedges along the same line is no face; nor one between
  // two whole circles on one another (f13: a disk's side a fillet rolled
  // over its other rim wears away).
  const swap = new Map<number, { edge: number; flip: boolean }>()
  faces = faces.filter((f) => {
    if (f.loops.length === 2 && f.loops.every((l) => l.length === 1)) {
      const [[c], [d]] = f.loops
      const x = edges[c.edge]
      const y = edges[d.edge]
      if (
        x.curve.kind !== "circle" ||
        y.curve.kind !== "circle" ||
        x.start !== x.end ||
        y.start !== y.end ||
        length3(sub3(x.curve.center, y.curve.center)) > tolerance ||
        Math.abs(x.curve.radius - y.curve.radius) > tolerance ||
        length3(cross3(x.curve.normal, y.curve.normal)) > 1e-9
      ) {
        return true
      }
      // Their seams apart, the edges could not be made one.
      if (length3(sub3(vertices[x.start], vertices[y.start])) > tolerance) {
        throw new SolidBooleanError("unsupported")
      }
      merge(y.start, x.start)
      swap.set(d.edge, {
        edge: c.edge,
        flip: dot3(x.curve.normal, y.curve.normal) < 0,
      })
      gone.add(d.edge)
      return false
    }
    if (f.loops.length !== 1 || f.loops[0].length !== 2) return true
    const [c, d] = f.loops[0]
    const x = edges[c.edge]
    const y = edges[d.edge]
    const same =
      (x.start === y.start && x.end === y.end) ||
      (x.start === y.end && x.end === y.start)
    if (!same || x.start === x.end) return true
    if (x.curve.kind === "circle" && y.curve.kind === "circle") {
      // Two arcs of one circle through one middle (filletedge/f17: a half
      // disk's side, a fillet rolled over its lower rim): one arc.
      const middle = (e: BrepEdge) => {
        const t = curveTrace(vertices[e.start], vertices[e.end], e)
        return t.point((t.t0 + t.t1) / 2)
      }
      if (
        length3(sub3(x.curve.center, y.curve.center)) > tolerance ||
        Math.abs(x.curve.radius - y.curve.radius) > tolerance ||
        length3(cross3(x.curve.normal, y.curve.normal)) > 1e-9 ||
        length3(sub3(middle(x), middle(y))) > tolerance
      ) {
        return true
      }
    } else if (x.curve.kind !== "line" || y.curve.kind !== "line") {
      return true
    }
    // The other face of `d` takes `c`'s edge, run the way `d` was.
    swap.set(d.edge, { edge: c.edge, flip: x.start !== y.start })
    gone.add(d.edge)
    return false
  })
  faces = faces.map((f) => ({
    ...f,
    loops: f.loops.map((l) =>
      l.map((c) => {
        const s = swap.get(c.edge)
        return s ? { edge: s.edge, reversed: c.reversed !== s.flip } : c
      })
    ),
  }))
  return { vertices, edges, faces }
}

/**
 * Every contact edge on a flat face runs clear of the face's other edges
 * but at its ends. One that crosses another has reached another feature of
 * the face (a slot the fillet's width from a rim), which ACIS would cut the
 * blend by: refused ("failed"), not made as if the feature were not there.
 */
function clearOfTheFace(brep: Brep, contacts: ReadonlySet<number>): void {
  for (const face of brep.faces) {
    if (face.surface.kind !== "plane") continue
    const coedges = face.loops.flat()
    if (!coedges.some((c) => contacts.has(c.edge))) continue
    const curves = planarFace(brep, face).face.loops.flat()
    coedges.forEach((c, i) => {
      if (!contacts.has(c.edge)) return
      curves.forEach((other, j) => {
        if (j === i) return
        const { meetings, overlaps } = curveMeetings(curves[i], other)
        if (
          overlaps.some((o) => o.s1 - o.s0 > 1e-9) ||
          meetings.some((m) => m.s > 1e-7 && m.s < 1 - 1e-7)
        ) {
          throw new SolidBooleanError("failed")
        }
      })
    })
  }
}

/** The B-rep with only the vertices and edges its faces use, renumbered. */
function compacted(brep: Brep): Brep {
  const usedEdges = new Set<number>()
  for (const f of brep.faces) {
    for (const l of f.loops) for (const c of l) usedEdges.add(c.edge)
  }
  const edgeIndex = new Map<number, number>()
  const edges: BrepEdge[] = []
  const vertexIndex = new Map<number, number>()
  const vertices: Vec3[] = []
  const vertex = (v: number) => {
    let i = vertexIndex.get(v)
    if (i === undefined) {
      i = vertices.push(unsigned0(brep.vertices[v])) - 1
      vertexIndex.set(v, i)
    }
    return i
  }
  brep.edges.forEach((e, i) => {
    if (!usedEdges.has(i)) return
    edgeIndex.set(i, edges.length)
    edges.push({ ...e, start: vertex(e.start), end: vertex(e.end) })
  })
  return {
    vertices,
    edges,
    faces: brep.faces.map((f) => ({
      ...f,
      loops: f.loops.map((l) =>
        l.map((c) => ({ edge: edgeIndex.get(c.edge)!, reversed: c.reversed }))
      ),
    })),
  }
}

/**
 * Every planar face of the solid still turns its loops as it did, none
 * shrunk to nothing or turned over: what a blend too wide for a face does.
 */
function keepsItsFaces(before: Brep, after: Brep, tolerance: number): void {
  const about = brepAnchor(before)
  for (const face of after.faces) {
    if (face.surface.kind !== "plane") continue
    for (const loop of planarFace(after, face, about).face.loops) {
      if (Math.abs(loopArea(loop)) <= tolerance * tolerance) {
        throw new SolidBooleanError("failed")
      }
    }
  }
}

/** The faces either side of an edge, the one running it from start to end first. */
export function edgeFaces(brep: Brep, edge: number): number[] {
  return facesOf(edgeUses(brep), edge)
}

/**
 * The edges tangent to one another through `edge` (FILLETEDGE's Chain,
 * f02: the eight round a rounded block's top), in order along them: at each
 * end, the edge there that runs on along it.
 */
export function tangentChain(brep: Brep, edge: number): number[] {
  const tangentAt = (e: number, v: number) => {
    const ed = brep.edges[e]
    const t = edgeTrace(brep, ed)
    const d = t.derivative(ed.start === v ? t.t0 : t.t1)
    return normalize3(d)
  }
  const chain = [edge]
  const seen = new Set(chain)
  const walk = (from: number, v: number, push: (e: number) => void) => {
    let current = from
    let at = v
    for (;;) {
      const here = tangentAt(current, at)
      const next = brep.edges.findIndex(
        (e, i) =>
          !seen.has(i) &&
          e.curve.kind !== "point" &&
          (e.start === at || e.end === at) &&
          here !== null &&
          length3(cross3(here, tangentAt(i, at) ?? here)) <= 1e-9 &&
          tangentAt(i, at) !== null
      )
      if (next < 0) return
      seen.add(next)
      push(next)
      const e = brep.edges[next]
      at = e.start === at ? e.end : e.start
      current = next
    }
  }
  const e = brep.edges[edge]
  if (!e || e.curve.kind === "point") return []
  if (e.start === e.end) return chain
  walk(edge, e.end, (x) => chain.push(x))
  walk(edge, e.start, (x) => chain.unshift(x))
  return chain
}

/**
 * The edges of the two loops an edge lies in, the loop of its later face
 * first (FILLETEDGE's and CHAMFEREDGE's Loop: a box's top front edge offers
 * the front's, then with Next the top's, f03, c02).
 */
export function edgeLoops(brep: Brep, edge: number): number[][] {
  const out: { face: number; edges: number[] }[] = []
  brep.faces.forEach((f, face) => {
    for (const l of f.loops) {
      if (l.some((c) => c.edge === edge)) {
        out.push({ face, edges: l.map((c) => c.edge) })
      }
    }
  })
  return out.sort((a, b) => b.face - a.face).map((x) => x.edges)
}

/**
 * The face a chamfer's first distance runs across (CHAMFEREDGE's base): the
 * one face every edge lies on, of a lone edge its later face. ACIS's is
 * history: a primitive's own (chamferedge/c06: of a box's top right edge
 * the right, of a cylinder's rim the cap), and across an edge a boolean or
 * a cut made, the first solid's (c25–c28: a union's first operand, the
 * solid cut), whichever the view, the edge's sense or the faces' kinds;
 * `brepBoolean` lists the second solid's faces first so that it is the
 * later one. Null where the edges share no face (`Edges must belong to one
 * face.`).
 */
export function chamferBase(
  brep: Brep,
  edges: readonly number[]
): number | null {
  const uses = edgeUses(brep)
  let shared: number[] | null = null
  for (const e of edges) {
    const faces = facesOf(uses, e)
    shared = shared ? shared.filter((f) => faces.includes(f)) : faces
  }
  if (!shared || shared.length === 0) return null
  return Math.max(...shared)
}
