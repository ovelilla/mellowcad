import { readFileSync } from "node:fs"
import { createRequire } from "node:module"
import path from "node:path"
import { pathToFileURL } from "node:url"
import { gzipSync } from "node:zlib"
import { describe, expect, it } from "vitest"

/**
 * What a page pays for what it imports from the package, bundled and
 * minified as a host's bundler would. Measured from the source: the build is
 * one module per source file, and `dist` weighed the same (within 0.1 %).
 *
 * WHY tsdown's rolldown: it is already here, as the build's own bundler, so
 * the budgets need no dependency of their own (`size-limit` was ruled out).
 */

const KB = 1024

/** A page importing only this must stay this small: the package's islands. */
const ISLAND_MAX_BYTES = 1 * KB

/**
 * The engine a page drawing with `CadEngine` loads, gzipped: a ceiling at its
 * size when the package was cut, raised only on purpose: to 456 KB for
 * -LAYER (2026-11-15), to 457 KB for a hatch's own pattern lines
 * (2026-11-17), to 460 KB for gradient fills, to 462 KB for 3DFACE and
 * the 3D face (2026-11-17), to 465 KB for WIPEOUT and the wipeout, to
 * 469 KB for a DXF's images, to 475 KB for its tables and to 481 KB for its
 * multileaders (2026-11-19), to 487 KB for XLINE, RAY and their objects
 * (2026-11-20), to 489 KB for MINSERT and its grid (2026-11-21), to 491 KB
 * for index colours, whose palette every drawing now reads, and a
 * dimension's style overrides (2026-11-22), to 496 KB for 3DMESH, the polygon
 * mesh and PEDIT's mesh prompts (2026-11-22), to 500 KB for R12's DXF writer,
 * in the chunk Save Drawing As loads (2026-11-23), to 503 KB for an R12
 * hatch's xdata, written in that chunk and read in the one a DXF opens with
 * (2026-11-23), to 504 KB for the ribbon's state, RIBBON and RIBBONCLOSE in
 * every language (2026-11-24), to 505 KB for the title bar's new drawing's name, Help and the
 * Quick Access Toolbar's lists of steps in every language (2026-11-25), to 506 KB for the
 * command line's Recent Commands, the visual style's `(Fast)` in every language and AutoCAD's
 * grip colours (2026-11-26), to 507 KB for the ribbon's contextual tab (Array Creation's state,
 * the three array tools' answers to it; 2026-11-26), to 508 KB for HATCH's ribbon prompts in
 * every command language, Hatch Creation's answers and its gallery's swatches (2026-11-26), to
 * 509 KB for Text Editor's tab, MTEXT's and TEXTEDIT's answers to it and its Text Style Change
 * dialog (2026-11-26), to 510 KB for the selection's Array tab and ARRAYPATH's count toggle
 * (2026-11-27), to 511 KB for -HATCHEDIT in every command language and the selection's Hatch
 * Editor tab (2026-11-27), to 512 KB for the cursor frozen off the drawing
 * (2026-11-27), to 514 KB for UCS Face on a solid's faces (2026-11-27), to 515 KB
 * for the dynamic UCS (2026-11-27), to 516 KB for MOVE, ROTATE, SCALE and ERASE of a
 * solid's faces, edges and vertices (2026-11-27), to 519 KB for 3DMOVE and the 3D
 * gizmos (2026-11-27), to 520 KB for 3DROTATE (2026-11-27), to 521 KB for Hidden's
 * cuts where an edge crosses what hides it (2026-11-27), to 526 KB for SWEEP and its kernel
 * of swept paths (2026-11-28), to 531 KB for the general sweep, its surface and edges, and
 * EXTRUDE Path (2026-11-28), to 534 KB for the NURBS surface and the loft through
 * closed sections (2026-11-28), to 539 KB for LOFT and its variables (2026-11-29), to
 * 543 KB for the general meeting of two surfaces, marched (2026-11-29), to
 * 546 KB for faces lying on each other, a swept edge's span and the cheaper
 * mesh and rays of a sweep's or a NURBS's face (2026-11-30), to 547 KB for the
 * meetings through a pole or an apex and a plane's face measured on them
 * (2026-11-30), to 548 KB for SWEEP's corners beside an arc, a curved
 * profile's and one laid off the path (2026-11-30), to 549 KB for the loops
 * of a meeting sought between the seeds' grid lines (2026-11-30), to 551 KB
 * for a spline profile's corners, found past and cut at, and a meeting's
 * loop marched again from its flattest point (2026-11-30), to 552 KB for
 * SWEEP's square profile on a corner's inside beside an arc (2026-11-30), to
 * 553 KB for two extruded splines' faces lying on each other along a shared
 * stretch (2026-11-30), to 554 KB for the point a face's cut shares with a
 * marched edge, the cut round a torus' tube crossed on the meetings and the
 * point where two surfaces touch (2026-12-01), to 555 KB for an edge's
 * samples kept on its profile's branch and a marched edge's rule halved
 * round a pole (2026-12-01), to 556 KB for SWEEP's corner between two arcs
 * with the profile on its inside (2026-12-01), to 557 KB for a boolean
 * through a cone's apex measured once more and refused unless it closes
 * (2026-12-01), to 558 KB for a ball's face measured along its cusp and
 * SWEEP's corner between two arcs cut short as AutoCAD cuts it (2026-12-01),
 * to 559 KB for the neck by a node where two surfaces touch, measured on the
 * meeting's spline, and a meeting checked again once its nodes are in
 * (2026-12-01), to 560 KB for two cylinders' quartic fitted through its
 * bends, graded, and refused where their radii or axes lie a hair from
 * alike (2026-12-02), to 561 KB for a crossing hidden by a sample on the
 * surface, a sliver's point and two crossings of a ray's line within one
 * step of a spline (2026-12-03), to 562 KB for a meeting's point where its
 * spline gives way to it bounded by its distance from the edge's end
 * (2026-12-06), to 563 KB for an edge piece on the curve of the faces that
 * use it and a crossing sought within the first chord from a shared end
 * (2026-12-06), to 564 KB for a meeting's own curve kept where it runs
 * along a face's edge (2026-12-06), to 565 KB for an edge measured on its
 * spline by a touch of its faces inside its run, and two extruded splines
 * parted where they cross within a trace (2026-12-06), to 566 KB for a
 * meeting's stretch refused where it parts from a piece it would be taken
 * for by half a tolerance (2026-12-07), to 567 KB for a meeting's run graded
 * towards a touch beyond its end and each piece of its rule put back on its
 * chord (2026-12-08), to 568 KB for a meeting refused where it crosses
 * itself with no node (2026-12-09), to 570 KB for LOFT's POint, its words
 * in every command language and a face's loop run along a pinched row of
 * an open surface (2026-12-12), to 573 KB for FILLETEDGE's and CHAMFEREDGE's
 * blends beside curved faces, the rolling ball's NurbSurface among them
 * (2026-12-12), to 576 KB for their ends on a face across off a circle's
 * axis, the ball over a narrow face beside a circle or in a corner, its run
 * along an open edge past its ends and a contact checked clear of its
 * face's other edges (2026-12-13), to 579 KB for LOFT's Path, its surface
 * along a path and a swept edge whose point moves (2026-12-13), to 581 KB
 * for LOFT's Guides, their words in every command language and the sweep
 * that never turns (2026-12-13), to 582 KB for a chamfer cut back by two
 * planes across, a corner's third (2026-12-14), to 583 KB for the ball over
 * a narrow face beside an arc, and cut by the faces beyond it (2026-12-15),
 * to 584 KB for solids touching along a line, its edge one of four faces
 * (2026-12-15), to 585 KB for revolutions of splines lying on each other in
 * part (2026-12-15), to 588 KB for -VIEW's named views, in the drawing and
 * in a DXF's VIEW table (2026-12-17), to 595 KB for MLEADER, its three
 * orders, options and editor, and the placing of a multileader's content
 * (2026-12-17), to 597 KB for a plane through a cylinder in closed form,
 * its touch read on the face's own boundary, and a fillet's ball placed by
 * its own arc past its edge's centre of curvature (2026-12-17).
 */
const ENGINE_MAX_GZIP_BYTES = 597 * KB

/**
 * A language's catalog, gzipped, against English's, which the engine carries:
 * what the language adds to its own pages. WHY a ratio: both grow with every
 * command's prompts (English 6.7 KB and Spanish 7.3 KB on 2026-10-01, 24.0
 * and 28.5 KB by 2026-10-31), while a localized catalog runs as long as its
 * words do (Spanish and pt-BR 1.19 times English's); one far past that
 * carries something twice.
 */
const CATALOG_MAX_RATIO = 1.4

/**
 * The same, for a catalog whose letters UTF-8 writes in two bytes (Cyrillic,
 * Arabic). WHY: Russian runs 1.10 times English in characters, as French and
 * Italian do, but 1.53 in bytes and 1.41 gzipped (2026-11-13): its pages pay
 * for the script, as a landing pays for a script's font, not for anything
 * carried twice.
 */
const TWO_BYTE_CATALOG_MAX_RATIO = 1.6

/** Whether most of a catalog's letters are two bytes long in UTF-8. */
function twoByteScript(tag: string): boolean {
  const text = readFileSync(path.join(CAD, "locales", `${tag}.json`), "utf8")
  return Buffer.byteLength(text) > text.length * 1.2
}

const CAD = import.meta.dirname
const fromTsdown = createRequire(
  createRequire(path.join(CAD, "package.json")).resolve("tsdown")
)
const { rolldown } = (await import(
  pathToFileURL(fromTsdown.resolve("rolldown")).href
)) as typeof import("rolldown")

const CATALOGS = Object.keys(
  JSON.parse(readFileSync(path.join(CAD, "package.json"), "utf8")).exports
).flatMap((entry) => entry.match(/^\.\/locales\/(.+)$/)?.[1] ?? [])

/** A page that imports these names from the package and uses them. */
const importing = (...names: string[]) =>
  `import { ${names.join(", ")} } from "@mellowcad/engine"\nconsole.log(${names.join(", ")})`

/** A page that loads a language's catalog, as a host does for its pages. */
const loadingCatalog = (tag: string) =>
  `import * as catalog from ${JSON.stringify(path.join(CAD, "locales", `${tag}.ts`))}\nconsole.log(catalog)`

async function bundle(page: string) {
  const build = await rolldown({
    input: "page",
    platform: "browser",
    logLevel: "silent",
    resolve: { alias: { "@mellowcad/engine": path.join(CAD, "index.ts") } },
    plugins: [
      {
        name: "page",
        resolveId: (id) => (id === "page" ? id : null),
        load: (id) => (id === "page" ? page : null),
      },
    ],
  })
  const { output } = await build.generate({ format: "esm", minify: true })
  await build.close()
  const code = output
    .map((chunk) => ("code" in chunk ? chunk.code : ""))
    .join("")
  return { bytes: Buffer.byteLength(code), gzip: gzipSync(code).length }
}

describe("the package's weight on a page", () => {
  it.each(["matchCommands", "readSavedDrawingSummary"])(
    "keeps %s an island under 1 KB",
    async (name) => {
      expect((await bundle(importing(name))).bytes).toBeLessThan(
        ISLAND_MAX_BYTES
      )
    }
  )

  it("keeps the engine under its ceiling", async () => {
    expect((await bundle(importing("CadEngine"))).gzip).toBeLessThan(
      ENGINE_MAX_GZIP_BYTES
    )
  })

  it.each(CATALOGS.filter((tag) => tag !== "en"))(
    "keeps the %s catalog within its ratio of English's",
    async (tag) => {
      const [catalog, english] = await Promise.all(
        [tag, "en"].map(
          async (each) => (await bundle(loadingCatalog(each))).gzip
        )
      )
      expect(catalog / english).toBeLessThan(
        twoByteScript(tag) ? TWO_BYTE_CATALOG_MAX_RATIO : CATALOG_MAX_RATIO
      )
    }
  )
})
