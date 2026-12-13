import { Vec3, add3, cross3, sub3 } from "./Vec3"
import { MODEL_TOLERANCE } from "./planarCurves"
import { BSplineCurve } from "./nurbs"
import {
  NurbsSurface,
  nurbsIsoCurve,
  nurbsSurfaceBreaks,
  nurbsSurfaceDomain,
  nurbsSurfaceFrame,
  nurbsSurfacePeriods,
} from "./nurbsSurfaces"
import {
  PatchPeriods,
  SurfacePatch,
  patchExtremes,
  patchLineHits,
  patchParams,
} from "./surfacePatches"
import { motionAt, motionStart, railBreaks } from "./railSweeps"
import type { SweepMotion } from "./solids"

/**
 * The surface of LOFT's solid along a path (`pathLofts.ts`), read as a
 * general sweep is (`railSweeps.ts`): the NURBS `net`, laid at the rail's
 * start, its `v` the rail's parameter, each row carried by the motion's
 * frame to its own `v`, `C(v) + R(v) (N(u, v) − C(v₀))`.
 */

/** The path loft's point at `(u, v)` and its derivatives: the net's, carried to `v`. */
export function pathLoftFrame(
  net: NurbsSurface,
  m: SweepMotion,
  u: number,
  v: number
): { p: Vec3; du: Vec3; dv: Vec3 } {
  const q = nurbsSurfaceFrame(net, u, v)
  const at = motionAt(m, v)
  const r = at.turn(sub3(q.p, motionStart(m)))
  return {
    p: add3(at.origin, r),
    du: at.turn(q.du),
    dv: add3(add3(at.velocity, cross3(at.omega, r)), at.turn(q.dv)),
  }
}

const patches = new WeakMap<
  NurbsSurface,
  { motion: SweepMotion; patch: SurfacePatch }
>()

/** The path loft as a patch of its parameters: the net's pieces, the rail's and the net's along `v`. */
function pathLoftPatch(net: NurbsSurface, m: SweepMotion): SurfacePatch {
  const found = patches.get(net)
  if (found && found.motion === m) return found.patch
  const d = nurbsSurfaceDomain(net)
  const breaks = nurbsSurfaceBreaks(net)
  const vBreaks = [
    ...new Set([...railBreaks(m.rail, d.v[0], d.v[1]), ...breaks.v]),
  ].sort((a, b) => a - b)
  const patch: SurfacePatch = {
    frame: (u, v) => pathLoftFrame(net, m, u, v),
    u: d.u,
    v: d.v,
    uBreaks: breaks.u,
    vBreaks,
  }
  patches.set(net, { motion: m, patch })
  return patch
}

/** Where its smooth pieces meet along each parameter: the net's, and the rail's along `v`. */
export function pathLoftBreaks(
  net: NurbsSurface,
  m: SweepMotion
): { readonly u: readonly number[]; readonly v: readonly number[] } {
  const patch = pathLoftPatch(net, m)
  return { u: patch.uBreaks, v: patch.vBreaks }
}

/** It closes only round its sections, as its net does: a path loft has its ends. */
export function pathLoftPeriods(net: NurbsSurface): PatchPeriods {
  return { u: nurbsSurfacePeriods(net, MODEL_TOLERANCE).u, v: null }
}

export function pathLoftParams(
  net: NurbsSurface,
  m: SweepMotion,
  q: Vec3,
  near: { u: number; v: number } | null,
  periods: PatchPeriods
): { u: number; v: number } {
  return patchParams(pathLoftPatch(net, m), net, m, q, near, periods)
}

export function pathLoftExtremes(
  net: NurbsSurface,
  m: SweepMotion,
  domain: { u: readonly [number, number]; v: readonly [number, number] }
): Vec3[] {
  return patchExtremes(pathLoftPatch(net, m), domain)
}

export function pathLoftLineHits(
  net: NurbsSurface,
  m: SweepMotion,
  o: Vec3,
  w: Vec3,
  from: number,
  to: number,
  tolerance: number,
  periods: PatchPeriods,
  params?: { u: number; v: number }[]
): number[] {
  return patchLineHits(
    pathLoftPatch(net, m),
    net,
    m,
    o,
    w,
    from,
    to,
    tolerance,
    periods,
    params
  )
}

/** The curve the path loft runs along `v` at `u`: its net's column, carried along the rail (`motionTrackPoint`). */
export function pathLoftTrack(net: NurbsSurface, u: number): BSplineCurve {
  return nurbsIsoCurve(net, "v", u)
}
