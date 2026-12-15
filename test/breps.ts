import type { Brep } from "../cad/geometry/solids"
import { cross3, dot3, normalize3, scale3 } from "../cad/geometry/Vec3"
import { arbitraryAxis } from "../cad/geometry/ocs"
import { edgeTrace } from "../cad/geometry/brepCurves"
import { faceNormal } from "../cad/geometry/brepQueries"

/** How many shells the faces make: faces joined by the edges they share. */
export function shellCount(b: Brep): number {
  const parent = b.faces.map((_, i) => i)
  const find = (i: number): number =>
    parent[i] === i ? i : (parent[i] = find(parent[i]))
  const owner = new Map<number, number>()
  b.faces.forEach((f, i) => {
    for (const loop of f.loops) {
      for (const c of loop) {
        const j = owner.get(c.edge)
        if (j === undefined) owner.set(c.edge, i)
        else parent[find(i)] = find(j)
      }
    }
  })
  return new Set(b.faces.map((_, i) => find(i))).size
}

/**
 * Euler–Poincaré: V − E + F − (L − F) = 2 (S − G), even and no more than
 * twice the shells, V counted as if the boundary were pulled apart into a
 * manifold: a vertex once per umbrella, the fan of faces round it joined
 * across its edges. Where solids touch, the kernel makes one vertex of two
 * (the slanted box's corner on the box's face, solidBooleans.test.ts), or of
 * two points within its tolerance (a box's face reaching a cylinder's rim,
 * seed 6079 of booleans of any solids), and a face's loop may run through it
 * twice: counted once, it read a sound solid as broken. An apex's point loop
 * is an umbrella of its own, its edge of no length none. Solids touching
 * along a line share an edge of four faces (union/k09): pulled apart it is
 * two edges, each of the two faces that bound one wedge of solid round it,
 * which may part the shell in two.
 */
export function eulerHolds(b: Brep): boolean {
  const pair = wedges(b)
  // The ends of edges at a vertex, joined where a loop turns from one to
  // the next: each set left is an umbrella.
  const parent = new Map<string, string>()
  const find = (k: string): string => {
    const p = parent.get(k) ?? k
    if (p === k) return k
    const root = find(p)
    parent.set(k, root)
    return root
  }
  // Faces joined across the edges they share, each pulled apart.
  const shells = b.faces.map((_, i) => i)
  const shell = (i: number): number =>
    shells[i] === i ? i : (shells[i] = shell(shells[i]))
  const owner = new Map<string, number>()
  let loops = 0
  let edges = 0
  b.faces.forEach((face, fi) => {
    face.loops.forEach((loop, li) => {
      loops++
      const key = (ci: number) =>
        `${loop[ci].edge}/${pair.get(`${fi}:${li}:${ci}`) ?? 0}`
      loop.forEach((c, ci) => {
        const ni = (ci + 1) % loop.length
        const next = loop[ni]
        const arrive = `${key(ci)}:${c.reversed ? "start" : "end"}`
        const leave = `${key(ni)}:${next.reversed ? "end" : "start"}`
        parent.set(find(arrive), find(leave))
        const j = owner.get(key(ci))
        if (j === undefined) {
          owner.set(key(ci), fi)
          if (b.edges[c.edge].curve.kind !== "point") edges++
        } else shells[shell(fi)] = shell(j)
      })
    })
  })
  const umbrellas = new Set([...parent.keys()].map(find)).size
  const chi = umbrellas - edges + b.faces.length - (loops - b.faces.length)
  const count = new Set(b.faces.map((_, i) => shell(i))).size
  return chi % 2 === 0 && chi <= 2 * count
}

/**
 * Of each edge four faces share, which of its two wedges of solid each use
 * bounds (by face, loop and use), read round it at its middle as the kernel
 * checks it (`pinched` in cad/geometry/solidBooleans.ts).
 */
function wedges(b: Brep): Map<string, number> {
  const uses = b.edges.map(
    () => [] as { at: string; fi: number; reversed: boolean }[]
  )
  b.faces.forEach((face, fi) =>
    face.loops.forEach((loop, li) =>
      loop.forEach((c, ci) =>
        uses[c.edge].push({ at: `${fi}:${li}:${ci}`, fi, reversed: c.reversed })
      )
    )
  )
  const pair = new Map<string, number>()
  b.edges.forEach((edge, i) => {
    if (uses[i].length !== 4) return
    const trace = edgeTrace(b, edge)
    const t = (trace.t0 + trace.t1) / 2
    const m = trace.point(t)
    const along = normalize3(trace.derivative(t))!
    const { x, y } = arbitraryAxis(along)!
    const round = uses[i]
      .map((u) => {
        const n = faceNormal(b, b.faces[u.fi], m)
        const into = cross3(n, u.reversed ? scale3(along, -1) : along)
        return {
          at: u.at,
          angle: Math.atan2(dot3(into, y), dot3(into, x)),
          ahead: dot3(n, cross3(along, into)) < 0,
        }
      })
      .sort((p, q) => p.angle - q.angle)
    let wedge = 1
    round.forEach((p, k) => {
      if (!p.ahead) return
      pair.set(p.at, wedge)
      pair.set(round[(k + 1) % round.length].at, wedge)
      wedge++
    })
  })
  return pair
}
